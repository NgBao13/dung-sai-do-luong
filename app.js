(function () {
  "use strict";

  const DATA = window.COURSE_DATA;
  const STORAGE_KEY = "sm6059_quiz_state_v1";
  const LETTERS = ["a", "b", "c", "d"];

  const defaultState = () => ({
    theme: "light",
    practiceAnswers: {}, // { [questionId]: selectedIndex }
    flagged: {},         // { [questionId]: true }
    examHistory: []      // [{ date, title, correct, total, durationSec }]
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        theme: parsed.theme === "dark" ? "dark" : "light",
        practiceAnswers: parsed.practiceAnswers || {},
        flagged: parsed.flagged || {},
        examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : []
      };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  // Safely escape text, then turn stacked tolerance tokens like 80^{+0.10}_{0} into crisp HTML
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatMathText(text) {
    const escaped = escapeHtml(text);
    return escaped.replace(
      /(\d+)\^\{([^}]+)\}_\{([^}]+)\}/g,
      '<span class="tol"><span class="tol-base">$1</span><span class="tol-lims"><span>$2</span><span>$3</span></span></span>'
    );
  }

  // Theme handling
  const themeBtn = document.getElementById("themeToggleBtn");
  const themeIcon = document.getElementById("themeIcon");
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    themeIcon.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }
  themeBtn.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  });
  applyTheme();

  // Tab switching
  const tabBtns = Array.from(document.querySelectorAll(".nav-tab"));
  const tabPanels = Array.from(document.querySelectorAll(".tab-panel"));
  function switchTab(tabName) {
    tabBtns.forEach((b) => {
      const active = b.dataset.tab === tabName;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    tabPanels.forEach((p) => {
      p.classList.toggle("active", p.id === `tab-${tabName}`);
    });
  }
  tabBtns.forEach((btn) => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));

  // Global progress pill
  function updateGlobalProgress() {
    let correctCount = 0;
    let answeredCount = 0;
    DATA.questions.forEach((q) => {
      const ans = state.practiceAnswers[q.id];
      if (typeof ans === "number") {
        answeredCount++;
        if (ans === q.answerIndex) correctCount++;
      }
    });
    const el = document.getElementById("globalProgressText");
    el.textContent = `${correctCount} / ${DATA.questions.length} đúng (${answeredCount} đã làm)`;
  }

  // Lightbox modal
  const imageModal = document.getElementById("imageModal");
  const modalImage = document.getElementById("modalImage");
  const modalCaption = document.getElementById("modalCaption");
  function openImageModal(src, caption) {
    modalImage.src = src;
    modalCaption.textContent = caption || "";
    imageModal.classList.remove("hidden");
  }
  function closeImageModal() {
    imageModal.classList.add("hidden");
    modalImage.src = "";
  }
  document.getElementById("closeModalBtn").addEventListener("click", closeImageModal);
  document.getElementById("modalBackdrop").addEventListener("click", closeImageModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !imageModal.classList.contains("hidden")) closeImageModal();
  });

  // =========================================================
  // TAB 1: KNOWLEDGE SUMMARY
  // =========================================================
  let selectedKnowledgeChapter = "all";
  let knowledgeSearchQuery = "";

  const knowledgeChapterPills = document.getElementById("knowledgeChapterPills");
  const knowledgeContainer = document.getElementById("knowledgeContainer");
  const knowledgeSearchInput = document.getElementById("knowledgeSearchInput");

  function renderKnowledgePills() {
    const items = [{ id: "all", label: "Tất cả 6 chương" }].concat(
      DATA.chapters.map((c) => ({ id: String(c.id), label: `Chương ${c.id}` }))
    );
    knowledgeChapterPills.innerHTML = items
      .map(
        (it) =>
          `<button class="chip ${selectedKnowledgeChapter === it.id ? "active" : ""}" data-kchap="${it.id}">${it.label}</button>`
      )
      .join("");

    knowledgeChapterPills.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedKnowledgeChapter = btn.dataset.kchap;
        renderKnowledgePills();
        renderKnowledge();
      });
    });
  }

  function renderKnowledge() {
    const q = knowledgeSearchQuery.trim().toLowerCase();
    const filtered = DATA.chapters.filter((chap) => {
      if (selectedKnowledgeChapter !== "all" && String(chap.id) !== selectedKnowledgeChapter) return false;
      if (!q) return true;
      const blob = JSON.stringify(chap).toLowerCase();
      return blob.includes(q);
    });

    if (filtered.length === 0) {
      knowledgeContainer.innerHTML = `<div class="card chapter-card"><p class="muted">Không tìm thấy nội dung phù hợp với từ khóa "<strong>${escapeHtml(knowledgeSearchQuery)}</strong>".</p></div>`;
      return;
    }

    knowledgeContainer.innerHTML = filtered
      .map(
        (chap) => `
      <article class="card chapter-card">
        <div class="chapter-card-head">
          <div>
            <span class="chapter-badge">${chap.code} • ${chap.questionRange}</span>
            <h3>${chap.titleVi}</h3>
            <p class="chapter-en">${chap.titleEn}</p>
          </div>
          <button class="btn btn-outline btn-sm jump-practice-btn" data-chap="${chap.id}" type="button">
            Luyện tập Chương ${chap.id} →
          </button>
        </div>
        <p class="chapter-summary">${chap.summary}</p>
        <div class="knowledge-sections">
          ${chap.sections
            .map(
              (sec) => `
            <div class="k-section">
              <h4>${sec.heading}</h4>
              <ul>
                ${sec.points.map((pt) => `<li>${pt}</li>`).join("")}
              </ul>
              ${
                sec.formulas
                  ? `<div class="formula-list">
                      ${sec.formulas
                        .map(
                          (f) => `<div class="formula-box">
                            <span class="formula-label">${f.label}</span>
                            <span class="formula-expr">${f.expr}</span>
                          </div>`
                        )
                        .join("")}
                    </div>`
                  : ""
              }
            </div>`
            )
            .join("")}
        </div>
      </article>`
      )
      .join("");

    knowledgeContainer.querySelectorAll(".jump-practice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        practiceFilterChapter = btn.dataset.chap;
        practiceFilterStatus = "all";
        practiceCursor = 0;
        rebuildPracticeList();
        switchTab("practice");
      });
    });
  }

  knowledgeSearchInput.addEventListener("input", (e) => {
    knowledgeSearchQuery = e.target.value;
    renderKnowledge();
  });

  // =========================================================
  // TAB 2: PRACTICE MODE (65 QUESTIONS)
  // =========================================================
  let practiceFilterChapter = "all";
  let practiceFilterStatus = "all";
  let practiceShuffle = false;
  let practiceAutoExp = true;
  let practiceList = [...DATA.questions];
  let practiceCursor = 0;

  const practiceChapterFilters = document.getElementById("practiceChapterFilters");
  const practiceStatusFilters = document.getElementById("practiceStatusFilters");
  const practicePaletteGrid = document.getElementById("practicePaletteGrid");
  const practiceStage = document.getElementById("practiceStage");
  const practiceStatsInline = document.getElementById("practiceStatsInline");
  const paletteCountLabel = document.getElementById("paletteCountLabel");

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function renderPracticeFilters() {
    const chapItems = [{ id: "all", label: `Tất cả (${DATA.questions.length})` }].concat(
      DATA.chapters.map((c) => {
        const count = DATA.questions.filter((q) => q.chapter === c.id).length;
        return { id: String(c.id), label: `Ch.${c.id} (${count})` };
      })
    );
    practiceChapterFilters.innerHTML = chapItems
      .map(
        (it) =>
          `<button class="chip ${practiceFilterChapter === it.id ? "active" : ""}" data-pchap="${it.id}">${it.label}</button>`
      )
      .join("");
    practiceChapterFilters.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        practiceFilterChapter = btn.dataset.pchap;
        practiceCursor = 0;
        rebuildPracticeList();
      });
    });

    practiceStatusFilters.querySelectorAll(".chip").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.status === practiceFilterStatus);
      if (btn.dataset.status === "lecture") {
        const lecCount = DATA.questions.filter((q) => Boolean(q.lectureMatch)).length;
        btn.textContent = `Giống Lecture 📚 (${lecCount})`;
      }
    });
  }

  practiceStatusFilters.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      practiceFilterStatus = btn.dataset.status;
      practiceCursor = 0;
      rebuildPracticeList();
    });
  });

  document.getElementById("shufflePracticeChk").addEventListener("change", (e) => {
    practiceShuffle = e.target.checked;
    practiceCursor = 0;
    rebuildPracticeList();
  });

  document.getElementById("autoShowExpChk").addEventListener("change", (e) => {
    practiceAutoExp = e.target.checked;
    renderPracticeQuestion();
  });

  document.getElementById("resetPracticeBtn").addEventListener("click", () => {
    if (!confirm("Xóa toàn bộ đáp án đã chọn ở chế độ Luyện tập?")) return;
    state.practiceAnswers = {};
    saveState();
    practiceCursor = 0;
    rebuildPracticeList();
    updateGlobalProgress();
  });

  function rebuildPracticeList() {
    let list = DATA.questions.filter((q) => {
      if (practiceFilterChapter !== "all" && String(q.chapter) !== practiceFilterChapter) return false;
      const ans = state.practiceAnswers[q.id];
      if (practiceFilterStatus === "unanswered") return typeof ans !== "number";
      if (practiceFilterStatus === "wrong") return typeof ans === "number" && ans !== q.answerIndex;
      if (practiceFilterStatus === "flagged") return Boolean(state.flagged[q.id]);
      if (practiceFilterStatus === "lecture") return Boolean(q.lectureMatch);
      return true;
    });
    if (practiceShuffle) list = shuffleArray(list);
    practiceList = list;
    if (practiceCursor >= practiceList.length) practiceCursor = Math.max(0, practiceList.length - 1);

    renderPracticeFilters();
    renderPracticeStats();
    renderPracticePalette();
    renderPracticeQuestion();
  }

  function renderPracticeStats() {
    const scope = DATA.questions.filter(
      (q) => practiceFilterChapter === "all" || String(q.chapter) === practiceFilterChapter
    );
    let ok = 0;
    let err = 0;
    scope.forEach((q) => {
      const a = state.practiceAnswers[q.id];
      if (typeof a === "number") {
        if (a === q.answerIndex) ok++;
        else err++;
      }
    });
    const rem = scope.length - ok - err;
    practiceStatsInline.innerHTML = `
      <span>Tổng phạm vi: <strong>${scope.length}</strong></span>
      <span style="color:var(--success)">Đúng: ${ok}</span>
      <span style="color:var(--danger)">Sai: ${err}</span>
      <span class="muted">Chưa làm: ${rem}</span>
    `;
    paletteCountLabel.textContent = `${practiceList.length} câu`;
  }

  function renderPracticePalette() {
    if (practiceList.length === 0) {
      practicePaletteGrid.innerHTML = "";
      return;
    }
    practicePaletteGrid.innerHTML = practiceList
      .map((q, idx) => {
        const ans = state.practiceAnswers[q.id];
        const cls = ["pal-btn"];
        if (idx === practiceCursor) cls.push("current");
        if (typeof ans === "number") cls.push(ans === q.answerIndex ? "correct" : "wrong");
        if (state.flagged[q.id]) cls.push("flagged");
        if (q.lectureMatch) cls.push("has-lecture");
        const lecTitle = q.lectureMatch ? ` • ${q.lectureMatch.badge}` : "";
        return `<button class="${cls.join(" ")}" data-pidx="${idx}" type="button" title="Câu ${q.id}${escapeHtml(lecTitle)}">${q.id}</button>`;
      })
      .join("");

    practicePaletteGrid.querySelectorAll(".pal-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        practiceCursor = Number(btn.dataset.pidx);
        renderPracticePalette();
        renderPracticeQuestion();
      });
    });
  }

  function renderPracticeQuestion() {
    if (practiceList.length === 0) {
      practiceStage.innerHTML = `
        <div class="card question-card">
          <h3>Không có câu hỏi nào khớp bộ lọc hiện tại</h3>
          <p class="muted">Thử chọn "Tất cả" để xem lại toàn bộ câu hỏi trong chương.</p>
          <button class="btn btn-primary" id="clearFiltersBtn" type="button">Hiện tất cả câu hỏi</button>
        </div>`;
      const clr = document.getElementById("clearFiltersBtn");
      if (clr) {
        clr.addEventListener("click", () => {
          practiceFilterChapter = "all";
          practiceFilterStatus = "all";
          rebuildPracticeList();
        });
      }
      return;
    }

    const q = practiceList[practiceCursor];
    const selected = state.practiceAnswers[q.id];
    const isAnswered = typeof selected === "number";
    const isFlagged = Boolean(state.flagged[q.id]);

    practiceStage.innerHTML = `
      <div class="card question-card">
        <div class="q-header">
          <div class="q-tags">
            <span class="q-num-badge">Question ${q.id}</span>
            <span class="q-chap-badge">Chapter ${q.chapter} • ${escapeHtml(q.topic)}</span>
            ${
              q.lectureMatch
                ? `<span class="lecture-badge ${q.lectureMatch.status === "exact" ? "is-exact" : ""}">${escapeHtml(q.lectureMatch.badge)}</span>`
                : ""
            }
          </div>
          <button class="flag-btn ${isFlagged ? "flagged" : ""}" id="practiceFlagBtn" type="button">
            ${isFlagged ? "⭐ Đã đánh dấu" : "☆ Đánh dấu xem lại"}
          </button>
        </div>

        ${
          q.lectureMatch
            ? `<div class="lecture-note-bar ${q.lectureMatch.status === "exact" ? "is-exact" : ""}">
                <strong>Đối chiếu Lecture:</strong> ${formatMathText(q.lectureMatch.detail)}
              </div>`
            : ""
        }

        <p class="q-text">${formatMathText(q.question)}</p>

        ${
          q.image
            ? `<div class="q-figure-wrap">
                <img src="${q.image}" alt="Figure for Question ${q.id}" id="practiceFigureImg" />
                <p class="q-figure-hint">Nhấp vào hình để phóng to</p>
              </div>`
            : ""
        }

        <div class="options-list">
          ${q.options
            .map((opt, idx) => {
              const cls = ["option-btn"];
              if (isAnswered) {
                if (idx === q.answerIndex) cls.push("correct");
                else if (idx === selected) cls.push("wrong");
              }
              return `
                <button class="${cls.join(" ")}" data-opt-idx="${idx}" type="button">
                  <span class="option-letter">${LETTERS[idx]}</span>
                  <span>${formatMathText(opt)}</span>
                </button>`;
            })
            .join("")}
        </div>

        ${
          isAnswered && practiceAutoExp
            ? `<div class="explanation-box ${selected === q.answerIndex ? "is-correct" : "is-wrong"}">
                <strong>${selected === q.answerIndex ? "✅ Chính xác!" : `❌ Chưa đúng — Đáp án đúng là (${LETTERS[q.answerIndex].toUpperCase()}).`}</strong>
                <div style="margin-top:4px">${formatMathText(q.explanation)}</div>
              </div>`
            : ""
        }

        <div class="q-nav-footer">
          <button class="btn btn-outline" id="prevPracticeBtn" type="button" ${practiceCursor === 0 ? "disabled" : ""}>← Câu trước</button>
          <span class="muted">Đang xem ${practiceCursor + 1} / ${practiceList.length}</span>
          <button class="btn btn-primary" id="nextPracticeBtn" type="button" ${practiceCursor >= practiceList.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
        </div>
      </div>`;

    const figImg = document.getElementById("practiceFigureImg");
    if (figImg) {
      figImg.addEventListener("click", () => openImageModal(q.image, `Figure for Question ${q.id}`));
    }

    document.getElementById("practiceFlagBtn").addEventListener("click", () => {
      if (state.flagged[q.id]) delete state.flagged[q.id];
      else state.flagged[q.id] = true;
      saveState();
      renderPracticePalette();
      renderPracticeQuestion();
    });

    practiceStage.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.practiceAnswers[q.id] = Number(btn.dataset.optIdx);
        saveState();
        updateGlobalProgress();
        renderPracticeStats();
        renderPracticePalette();
        renderPracticeQuestion();
      });
    });

    document.getElementById("prevPracticeBtn").addEventListener("click", () => {
      if (practiceCursor > 0) {
        practiceCursor--;
        renderPracticePalette();
        renderPracticeQuestion();
      }
    });
    document.getElementById("nextPracticeBtn").addEventListener("click", () => {
      if (practiceCursor < practiceList.length - 1) {
        practiceCursor++;
        renderPracticePalette();
        renderPracticeQuestion();
      }
    });
  }

  // =========================================================
  // TAB 3: EXAM MODE
  // =========================================================
  let examSession = null;
  let examTimerId = null;

  const examSetupView = document.getElementById("examSetupView");
  const examActiveView = document.getElementById("examActiveView");
  const examResultView = document.getElementById("examResultView");
  const examHistoryBox = document.getElementById("examHistoryBox");
  const examTitleLabel = document.getElementById("examTitleLabel");
  const examProgressLabel = document.getElementById("examProgressLabel");
  const examTimerBadge = document.getElementById("examTimerBadge");
  const examPaletteGrid = document.getElementById("examPaletteGrid");
  const examQuestionStage = document.getElementById("examQuestionStage");

  function renderExamHistory() {
    if (state.examHistory.length === 0) {
      examHistoryBox.innerHTML = `<p class="muted">Chưa có lịch sử thi thử. Chọn một cấu hình đề ở trên để bắt đầu.</p>`;
      return;
    }
    const rows = state.examHistory
      .slice(0, 6)
      .map((h) => {
        const pct = Math.round((h.correct / h.total) * 100);
        return `<tr>
          <td>${escapeHtml(h.date)}</td>
          <td>${escapeHtml(h.title)}</td>
          <td><strong>${h.correct}/${h.total}</strong> (${pct}%)</td>
          <td>${Math.floor(h.durationSec / 60)}p ${h.durationSec % 60}s</td>
        </tr>`;
      })
      .join("");
    examHistoryBox.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin:0 0 8px">
        <h3 style="margin:0">Lịch sử thi thử gần đây</h3>
        <button class="btn btn-outline btn-sm" id="clearExamHistoryBtn" type="button">Xóa lịch sử</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Thời gian</th><th>Đề thi</th><th>Điểm</th><th>Thời lượng</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
    document.getElementById("clearExamHistoryBtn").addEventListener("click", () => {
      if (!confirm("Xóa toàn bộ lịch sử thi thử?")) return;
      state.examHistory = [];
      saveState();
      renderExamHistory();
    });
  }

  function startExam(preset) {
    let qs = [];
    let title = "";
    let durationSec = 3600;

    if (preset === "full") {
      qs = [...DATA.questions];
      title = "Đề chuẩn Full 65 câu";
      durationSec = 60 * 60;
    } else if (preset === "quick30") {
      qs = shuffleArray(DATA.questions).slice(0, 30);
      title = "Đề kiểm tra nhanh 30 câu";
      durationSec = 25 * 60;
    } else {
      const specialIds = new Set([6, 9, 10, 11, 15, 19, 20, 23, 25, 26, 27, 30, 36, 37, 39, 40, 43, 47, 50, 52, 54, 55, 58, 61, 62]);
      qs = DATA.questions.filter((q) => specialIds.has(q.id));
      title = "Đề chọn lọc (Hình vẽ & Tính toán)";
      durationSec = 25 * 60;
    }

    examSession = {
      title,
      questions: qs,
      answers: {},
      flagged: {},
      cursor: 0,
      totalSec: durationSec,
      remainingSec: durationSec
    };

    examSetupView.classList.add("hidden");
    examResultView.classList.add("hidden");
    examActiveView.classList.remove("hidden");

    examTitleLabel.textContent = title;
    updateExamTimerDisplay();
    if (examTimerId) clearInterval(examTimerId);
    examTimerId = setInterval(() => {
      if (!examSession) return;
      examSession.remainingSec--;
      updateExamTimerDisplay();
      if (examSession.remainingSec <= 0) {
        finishExam(true);
      }
    }, 1000);

    renderExamPalette();
    renderExamQuestion();
  }

  function updateExamTimerDisplay() {
    if (!examSession) return;
    const m = Math.floor(examSession.remainingSec / 60);
    const s = examSession.remainingSec % 60;
    examTimerBadge.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    examTimerBadge.classList.toggle("danger", examSession.remainingSec <= 120);
    const answered = Object.keys(examSession.answers).length;
    examProgressLabel.textContent = `Đã chọn: ${answered} / ${examSession.questions.length}`;
  }

  function renderExamPalette() {
    examPaletteGrid.innerHTML = examSession.questions
      .map((q, idx) => {
        const cls = ["pal-btn"];
        if (idx === examSession.cursor) cls.push("current");
        if (typeof examSession.answers[q.id] === "number") cls.push("answered-neutral");
        if (examSession.flagged[q.id]) cls.push("flagged");
        return `<button class="${cls.join(" ")}" data-eidx="${idx}" type="button">${idx + 1}</button>`;
      })
      .join("");
    examPaletteGrid.querySelectorAll(".pal-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        examSession.cursor = Number(btn.dataset.eidx);
        renderExamPalette();
        renderExamQuestion();
      });
    });
  }

  function renderExamQuestion() {
    const q = examSession.questions[examSession.cursor];
    const selected = examSession.answers[q.id];
    const isFlagged = Boolean(examSession.flagged[q.id]);

    examQuestionStage.innerHTML = `
      <div class="card question-card">
        <div class="q-header">
          <div class="q-tags">
            <span class="q-num-badge">Câu ${examSession.cursor + 1} / ${examSession.questions.length} (Q${q.id})</span>
            <span class="q-chap-badge">Chapter ${q.chapter}</span>
          </div>
          <button class="flag-btn ${isFlagged ? "flagged" : ""}" id="examFlagBtn" type="button">
            ${isFlagged ? "⭐ Đã đánh dấu" : "☆ Đánh dấu"}
          </button>
        </div>

        <p class="q-text">${formatMathText(q.question)}</p>

        ${
          q.image
            ? `<div class="q-figure-wrap">
                <img src="${q.image}" alt="Figure for Question ${q.id}" id="examFigureImg" />
                <p class="q-figure-hint">Nhấp vào hình để phóng to</p>
              </div>`
            : ""
        }

        <div class="options-list">
          ${q.options
            .map((opt, idx) => {
              const cls = ["option-btn"];
              if (selected === idx) cls.push("selected");
              return `
                <button class="${cls.join(" ")}" data-eopt="${idx}" type="button">
                  <span class="option-letter">${LETTERS[idx]}</span>
                  <span>${formatMathText(opt)}</span>
                </button>`;
            })
            .join("")}
        </div>

        <div class="q-nav-footer">
          <button class="btn btn-outline" id="prevExamBtn" type="button" ${examSession.cursor === 0 ? "disabled" : ""}>← Câu trước</button>
          <span class="muted">Đang làm ${examSession.cursor + 1} / ${examSession.questions.length}</span>
          <button class="btn btn-primary" id="nextExamBtn" type="button" ${examSession.cursor >= examSession.questions.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
        </div>
      </div>`;

    const fig = document.getElementById("examFigureImg");
    if (fig) fig.addEventListener("click", () => openImageModal(q.image, `Figure for Question ${q.id}`));

    document.getElementById("examFlagBtn").addEventListener("click", () => {
      if (examSession.flagged[q.id]) delete examSession.flagged[q.id];
      else examSession.flagged[q.id] = true;
      renderExamPalette();
      renderExamQuestion();
    });

    examQuestionStage.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        examSession.answers[q.id] = Number(btn.dataset.eopt);
        updateExamTimerDisplay();
        renderExamPalette();
        renderExamQuestion();
      });
    });

    document.getElementById("prevExamBtn").addEventListener("click", () => {
      if (examSession.cursor > 0) {
        examSession.cursor--;
        renderExamPalette();
        renderExamQuestion();
      }
    });
    document.getElementById("nextExamBtn").addEventListener("click", () => {
      if (examSession.cursor < examSession.questions.length - 1) {
        examSession.cursor++;
        renderExamPalette();
        renderExamQuestion();
      }
    });
  }

  function finishExam(autoSubmitted) {
    if (!examSession) return;
    if (!autoSubmitted) {
      const answered = Object.keys(examSession.answers).length;
      const msg = answered < examSession.questions.length
        ? `Bạn mới chọn ${answered}/${examSession.questions.length} câu. Xác nhận nộp bài?`
        : "Xác nhận nộp bài thi?";
      if (!confirm(msg)) return;
    }

    clearInterval(examTimerId);
    examTimerId = null;

    const spent = Math.max(1, examSession.totalSec - examSession.remainingSec);
    let correct = 0;
    const byChap = {};
    DATA.chapters.forEach((c) => (byChap[c.id] = { ok: 0, total: 0 }));

    examSession.questions.forEach((q) => {
      byChap[q.chapter].total++;
      if (examSession.answers[q.id] === q.answerIndex) {
        correct++;
        byChap[q.chapter].ok++;
      }
    });

    const total = examSession.questions.length;
    const score10 = ((correct / total) * 10).toFixed(2);
    const nowStr = new Date().toLocaleString("vi-VN");
    state.examHistory.unshift({
      date: nowStr,
      title: examSession.title,
      correct,
      total,
      durationSec: spent
    });
    state.examHistory = state.examHistory.slice(0, 15);
    saveState();
    renderExamHistory();

    examActiveView.classList.add("hidden");
    examResultView.classList.remove("hidden");

    const breakdownHtml = Object.entries(byChap)
      .filter(([, v]) => v.total > 0)
      .map(
        ([cid, v]) => `<div class="breakdown-item">
          <strong>Chương ${cid}</strong><br/>
          <span>${v.ok} / ${v.total} đúng (${Math.round((v.ok / v.total) * 100)}%)</span>
        </div>`
      )
      .join("");

    const reviewHtml = examSession.questions
      .map((q, idx) => {
        const chosen = examSession.answers[q.id];
        const isOk = chosen === q.answerIndex;
        const chosenText = typeof chosen === "number"
          ? `${LETTERS[chosen].toUpperCase()}. ${formatMathText(q.options[chosen])}`
          : "<em>Chưa trả lời</em>";
        return `
          <div class="card review-item" style="border-left:4px solid ${isOk ? "var(--success)" : "var(--danger)"}">
            <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center">
              <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
                <strong>Câu ${idx + 1} (Q${q.id} • Ch.${q.chapter})</strong>
                ${
                  q.lectureMatch
                    ? `<span class="lecture-badge ${q.lectureMatch.status === "exact" ? "is-exact" : ""}">${escapeHtml(q.lectureMatch.badge)}</span>`
                    : ""
                }
              </div>
              <span style="color:${isOk ? "var(--success)" : "var(--danger)"};font-weight:700">
                ${isOk ? "✅ Đúng" : "❌ Sai"}
              </span>
            </div>
            <p style="margin:8px 0">${formatMathText(q.question)}</p>
            <p style="margin:4px 0;font-size:0.9rem"><strong>Bạn chọn:</strong> ${chosenText}</p>
            <p style="margin:4px 0;font-size:0.9rem;color:var(--success)">
              <strong>Đáp án đúng:</strong> ${LETTERS[q.answerIndex].toUpperCase()}. ${formatMathText(q.options[q.answerIndex])}
            </p>
            <p style="margin:6px 0 0;font-size:0.87rem" class="muted">${formatMathText(q.explanation)}</p>
          </div>`;
      })
      .join("");

    examResultView.innerHTML = `
      <div class="card result-summary">
        <div class="score-hero">
          <div>
            <h2 style="margin:0 0 4px">Kết quả: ${escapeHtml(examSession.title)}</h2>
            <p class="muted" style="margin:0">Thời gian làm bài: ${Math.floor(spent / 60)} phút ${spent % 60} giây</p>
          </div>
          <div style="text-align:right">
            <div class="score-big">${score10} / 10</div>
            <div><strong>${correct} / ${total} câu đúng</strong> (${Math.round((correct / total) * 100)}%)</div>
          </div>
        </div>
        <div class="chapter-breakdown">${breakdownHtml}</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button class="btn btn-primary" id="newExamBtn" type="button">Thi đề khác</button>
          <button class="btn btn-outline" id="onlyWrongToggleBtn" type="button">Chỉ hiện câu làm sai</button>
        </div>
      </div>
      <div class="review-list" id="examReviewList">${reviewHtml}</div>`;

    document.getElementById("newExamBtn").addEventListener("click", () => {
      examSession = null;
      examResultView.classList.add("hidden");
      examSetupView.classList.remove("hidden");
    });

    let onlyWrong = false;
    document.getElementById("onlyWrongToggleBtn").addEventListener("click", (e) => {
      onlyWrong = !onlyWrong;
      e.target.textContent = onlyWrong ? "Hiện tất cả câu" : "Chỉ hiện câu làm sai";
      const items = document.querySelectorAll("#examReviewList .review-item");
      examSession.questions.forEach((q, idx) => {
        const isOk = examSession.answers[q.id] === q.answerIndex;
        items[idx].classList.toggle("hidden", onlyWrong && isOk);
      });
    });
  }

  document.querySelectorAll("[data-exam-preset]").forEach((btn) => {
    btn.addEventListener("click", () => startExam(btn.dataset.examPreset));
  });
  document.getElementById("submitExamBtn").addEventListener("click", () => finishExam(false));

  // =========================================================
  // TAB 4: WRITTEN EXERCISES (PART B)
  // =========================================================
  let selectedWrittenFilter = "all";
  let selectedWrittenLang = "both"; // "vi" | "en" | "both"
  const writtenPills = document.getElementById("writtenPills");
  const writtenContainer = document.getElementById("writtenContainer");
  const writtenLangSwitch = document.getElementById("writtenLangSwitch");

  if (writtenLangSwitch) {
    writtenLangSwitch.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedWrittenLang = btn.dataset.wlang;
        writtenLangSwitch.querySelectorAll(".chip").forEach((b) => {
          b.classList.toggle("active", b.dataset.wlang === selectedWrittenLang);
        });
        renderWrittenExercises();
      });
    });
  }

  function formatRichMath(htmlStr) {
    return String(htmlStr).replace(
      /(\d+)\^\{([^}]+)\}_\{([^}]+)\}/g,
      '<span class="tol"><span class="tol-base">$1</span><span class="tol-lims"><span>$2</span><span>$3</span></span></span>'
    );
  }

  function renderToleranceSvg(type) {
    if (type === "fit_ex1") {
      return `
      <div class="written-svg-wrap">
        <svg viewBox="0 0 460 195" width="460" height="195" aria-label="Biểu đồ miền dung sai Ø45 H8/e8">
          <line x1="55" y1="82" x2="430" y2="82" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="65" y1="15" x2="65" y2="178" stroke="#0f172a" stroke-width="1.4"/>
          <text x="30" y="86" font-size="12" fill="#0f172a" font-weight="700">0</text>
          <text x="15" y="24" font-size="11" fill="#475569">µm</text>
          <!-- H8: 0 to +39 -->
          <rect x="115" y="38" width="66" height="44" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
          <text x="148" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">H8</text>
          <text x="187" y="42" font-size="11" fill="#1d4ed8">+39</text>
          <text x="187" y="79" font-size="11" fill="#1d4ed8">0</text>
          <!-- e8: -50 to -89 -->
          <rect x="240" y="122" width="66" height="44" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.8"/>
          <text x="273" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#7f1d1d">e8</text>
          <text x="312" y="127" font-size="11" fill="#b91c1c">−50</text>
          <text x="312" y="165" font-size="11" fill="#b91c1c">−89</text>
          <!-- Smin & Smax indicators -->
          <line x1="181" y1="82" x2="236" y2="82" stroke="#64748b" stroke-dasharray="3,3"/>
          <line x1="181" y1="122" x2="240" y2="122" stroke="#64748b" stroke-dasharray="3,3"/>
          <text x="360" y="106" font-size="11" font-weight="700" fill="#15803d">Smin = 50 µm</text>
          <text x="360" y="148" font-size="11" font-weight="700" fill="#15803d">Smax = 128 µm</text>
          <text x="245" y="188" text-anchor="middle" font-size="11" fill="#475569">Đường kính danh nghĩa DN = Ø45 mm (Lắp lỏng)</text>
        </svg>
      </div>`;
    }
    if (type === "fit_ex2") {
      return `
      <div class="written-svg-wrap">
        <svg viewBox="0 0 460 190" width="460" height="190" aria-label="Biểu đồ miền dung sai Ø60 H7/f6">
          <line x1="55" y1="86" x2="430" y2="86" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="65" y1="15" x2="65" y2="170" stroke="#0f172a" stroke-width="1.4"/>
          <text x="30" y="90" font-size="12" fill="#0f172a" font-weight="700">0</text>
          <text x="15" y="24" font-size="11" fill="#475569">µm</text>
          <!-- H7: 0 to +30 -->
          <rect x="115" y="46" width="66" height="40" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
          <text x="148" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">H7</text>
          <text x="187" y="50" font-size="11" fill="#1d4ed8">+30</text>
          <text x="187" y="83" font-size="11" fill="#1d4ed8">0</text>
          <!-- f6: -30 to -49 -->
          <rect x="240" y="116" width="66" height="32" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.8"/>
          <text x="273" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#7f1d1d">f6</text>
          <text x="312" y="121" font-size="11" fill="#b91c1c">−30</text>
          <text x="312" y="148" font-size="11" fill="#b91c1c">−49</text>
          <text x="360" y="106" font-size="11" font-weight="700" fill="#15803d">Smin = 30 µm</text>
          <text x="360" y="138" font-size="11" font-weight="700" fill="#15803d">Smax = 79 µm</text>
          <text x="245" y="180" text-anchor="middle" font-size="11" fill="#475569">DN = Ø60 mm • Tiêu chuẩn: Ø60 H7/f6 (Lắp lỏng)</text>
        </svg>
      </div>`;
    }
    if (type === "gauge_ex3") {
      return `
      <div class="written-svg-wrap">
        <svg viewBox="0 0 500 205" width="500" height="205" aria-label="Biểu đồ miền dung sai calíp nút Ø52 H7">
          <line x1="55" y1="145" x2="475" y2="145" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="65" y1="15" x2="65" y2="190" stroke="#0f172a" stroke-width="1.4"/>
          <text x="28" y="149" font-size="11" font-weight="700" fill="#0f172a">0 (Dmin)</text>
          <!-- Hole H7: 0 to +30 -->
          <rect x="95" y="45" width="60" height="100" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
          <text x="125" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">H7</text>
          <text x="160" y="49" font-size="11" fill="#1d4ed8">+30 (Dmax)</text>
          <!-- GO gauge: +1.5 to +6.5, centered at z=+4 -->
          <rect x="245" y="122" width="64" height="18" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
          <text x="277" y="135" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">QUA (GO)</text>
          <line x1="230" y1="131" x2="320" y2="131" stroke="#15803d" stroke-dasharray="3,2"/>
          <text x="315" y="123" font-size="10.5" fill="#15803d">+6.5 µm</text>
          <text x="315" y="141" font-size="10.5" fill="#15803d">+1.5 µm (tâm z=+4)</text>
          <!-- Wear limit -3 -->
          <line x1="235" y1="160" x2="325" y2="160" stroke="#b91c1c" stroke-width="1.4" stroke-dasharray="4,3"/>
          <text x="330" y="164" font-size="10.5" fill="#b91c1c">Giới hạn mòn: −3 µm (y=3)</text>
          <!-- NO-GO gauge: +27.5 to +32.5 -->
          <line x1="155" y1="45" x2="455" y2="45" stroke="#64748b" stroke-dasharray="3,3"/>
          <rect x="365" y="36" width="76" height="18" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
          <text x="403" y="49" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">KHÔNG QUA</text>
          <text x="403" y="30" text-anchor="middle" font-size="10.5" fill="#b45309">+30 ± 2.5 µm (H=5)</text>
          <text x="260" y="195" text-anchor="middle" font-size="11" fill="#475569">Biểu đồ phân bố miền dung sai calíp nút làm việc kiểm lỗ Ø52 H7</text>
        </svg>
      </div>`;
    }
    if (type === "spline_ex4") {
      return `
      <div class="written-svg-wrap">
        <svg viewBox="0 0 520 190" width="520" height="190" aria-label="Biểu đồ miền dung sai then hoa D40 H7/js6 và b7 F8/js7">
          <!-- Left: D = 40 H7/js6 -->
          <line x1="30" y1="100" x2="245" y2="100" stroke="#0f172a" stroke-width="1.5"/>
          <text x="16" y="104" font-size="11" font-weight="700">0</text>
          <rect x="60" y="50" width="50" height="50" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
          <text x="85" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">H7</text>
          <text x="114" y="54" font-size="10" fill="#1d4ed8">+25</text>
          <rect x="145" y="84" width="50" height="32" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.6"/>
          <text x="170" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">js6</text>
          <text x="199" y="87" font-size="10" fill="#b91c1c">+8</text>
          <text x="199" y="118" font-size="10" fill="#b91c1c">−8</text>
          <text x="135" y="168" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">D = 40 H7/js6 (Trung gian)</text>

          <!-- Divider -->
          <line x1="260" y1="15" x2="260" y2="175" stroke="#cbd5e1" stroke-dasharray="4,4"/>

          <!-- Right: b = 7 F8/js7 -->
          <line x1="285" y1="120" x2="500" y2="120" stroke="#0f172a" stroke-width="1.5"/>
          <text x="271" y="124" font-size="11" font-weight="700">0</text>
          <rect x="315" y="42" width="50" height="44" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
          <text x="340" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">F8</text>
          <text x="369" y="46" font-size="10" fill="#1d4ed8">+35</text>
          <text x="369" y="87" font-size="10" fill="#1d4ed8">+13</text>
          <rect x="400" y="105" width="50" height="30" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.6"/>
          <text x="425" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">js7</text>
          <text x="454" y="109" font-size="10" fill="#b91c1c">+7.5</text>
          <text x="454" y="137" font-size="10" fill="#b91c1c">−7.5</text>
          <text x="392" y="168" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">b = 7 F8/js7 (Lắp lỏng)</text>
        </svg>
      </div>`;
    }
    return "";
  }

  function renderWrittenPills() {
    const matchCount = DATA.partBSolutions.filter((b) => b.lectureMatch && b.lectureMatch.status !== "none").length;
    const noneCount = DATA.partBSolutions.length - matchCount;
    const items = [
      { id: "all", label: `Tất cả (${DATA.partBSolutions.length} bài)` },
      { id: "lecture", label: `Giống Lecture 📚 (${matchCount})` },
      { id: "no-lecture", label: `Chưa có trong Lecture ⚠️ (${noneCount})` }
    ].concat(
      DATA.partBSolutions.map((b) => {
        const icon = !b.lectureMatch
          ? ""
          : b.lectureMatch.status === "exact"
            ? " 🎯"
            : b.lectureMatch.status === "none"
              ? " ⚠️"
              : " 📚";
        return { id: String(b.id), label: `Bài ${b.id}${icon}` };
      })
    );
    writtenPills.innerHTML = items
      .map(
        (it) =>
          `<button class="chip ${selectedWrittenFilter === it.id ? "active" : ""}" data-wid="${it.id}">${it.label}</button>`
      )
      .join("");
    writtenPills.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedWrittenFilter = btn.dataset.wid;
        renderWrittenPills();
        renderWrittenExercises();
      });
    });
  }

  function renderStepCard(st, langBadge) {
    return `
      <div class="w-step ${langBadge === "EN" ? "w-step-en" : ""}">
        <h4>${langBadge ? `<span class="lang-tag ${langBadge === "EN" ? "lang-en" : "lang-vi"}">${langBadge}</span> ` : ""}${st.heading}</h4>
        <ul>
          ${st.items.map((item) => `<li>${formatRichMath(item)}</li>`).join("")}
        </ul>
      </div>`;
  }

  function renderWrittenSolutionBody(ex) {
    if (selectedWrittenLang === "vi") {
      return ex.steps.map((st) => renderStepCard(st, "")).join("");
    }
    if (selectedWrittenLang === "en") {
      const stepsEn = ex.stepsEn || ex.steps;
      return stepsEn.map((st) => renderStepCard(st, "")).join("");
    }
    const stepsEn = ex.stepsEn || [];
    return ex.steps
      .map((stVi, idx) => {
        const stEn = stepsEn[idx];
        if (!stEn) return renderStepCard(stVi, "VI");
        return `
          <div class="bilingual-step-row">
            ${renderStepCard(stVi, "VI")}
            ${renderStepCard(stEn, "EN")}
          </div>`;
      })
      .join("");
  }

  function renderWrittenConclusion(ex) {
    if (selectedWrittenLang === "vi") {
      return `<div class="final-answer-box">✅ Kết luận: ${formatRichMath(ex.finalAnswer)}</div>`;
    }
    if (selectedWrittenLang === "en") {
      return `<div class="final-answer-box">✅ Final Answer: ${formatRichMath(ex.finalAnswerEn || ex.finalAnswer)}</div>`;
    }
    return `
      <div class="final-answer-box">
        <div>✅ <strong>Kết luận (VI):</strong> ${formatRichMath(ex.finalAnswer)}</div>
        ${ex.finalAnswerEn ? `<div style="margin-top:6px">🇬🇧 <strong>Final Answer (EN):</strong> ${formatRichMath(ex.finalAnswerEn)}</div>` : ""}
      </div>`;
  }

  function renderWrittenExercises() {
    const list = DATA.partBSolutions.filter((b) => {
      if (selectedWrittenFilter === "all") return true;
      if (selectedWrittenFilter === "lecture") return b.lectureMatch && b.lectureMatch.status !== "none";
      if (selectedWrittenFilter === "no-lecture") return !b.lectureMatch || b.lectureMatch.status === "none";
      return String(b.id) === selectedWrittenFilter;
    });

    const summaryBanner = `
      <div class="card lecture-summary-card">
        <div class="lecture-summary-title">📚 Đối chiếu bài tập Tự luận với Lecture</div>
        <p class="muted" style="margin:4px 0 0;font-size:0.9rem">
          <strong>8/9 bài</strong> (Bài 1, 2, 4, 5, 6, 7, 8, 9) có dạng giống bài tập/ví dụ trong Lecture — trong đó <strong>Bài 7 trùng nguyên bộ số liệu</strong> với <em>Exercise 02 (Ch.2, Slide 41)</em>.
          Riêng <strong>Bài 3 (tính calíp nút Ø52 H7/g6)</strong> chưa có bài tập mẫu giải trong Lecture.
        </p>
      </div>`;

    writtenContainer.innerHTML =
      summaryBanner +
      list
        .map((ex) => {
          const lm = ex.lectureMatch;
          const badgeClass = lm ? (lm.status === "exact" ? "is-exact" : lm.status === "none" ? "is-none" : "") : "";
          return `
      <article class="card written-card">
        <div class="written-head">
          <div>
            <div class="q-tags" style="margin-bottom:4px">
              <span class="chapter-badge" style="margin-bottom:0">Part B • Chapter ${ex.chapter}</span>
              ${lm ? `<span class="lecture-badge ${badgeClass}">${escapeHtml(lm.badge)}</span>` : ""}
            </div>
            <h3>${formatRichMath(ex.title)}</h3>
          </div>
        </div>

        ${
          lm
            ? `<div class="lecture-note-bar ${badgeClass}">
                <strong>Đối chiếu Lecture:</strong> ${formatMathText(lm.detail)}
              </div>`
            : ""
        }

        <p class="written-statement"><strong>Đề bài:</strong> ${formatMathText(ex.statement)}</p>

        ${
          ex.image
            ? `<div class="q-figure-wrap">
                <img src="${ex.image}" alt="Figure for Exercise ${ex.id}" class="written-fig-img" data-src="${ex.image}" data-cap="Hình minh họa Exercise ${ex.id}" />
                <p class="q-figure-hint">Nhấp vào hình để phóng to</p>
              </div>`
            : ""
        }

        <div class="written-steps">
          ${renderWrittenSolutionBody(ex)}
        </div>

        ${ex.diagramType ? renderToleranceSvg(ex.diagramType) : ""}

        ${renderWrittenConclusion(ex)}
      </article>`;
        })
        .join("");

    writtenContainer.querySelectorAll(".written-fig-img").forEach((img) => {
      img.addEventListener("click", () => openImageModal(img.dataset.src, img.dataset.cap));
    });
  }

  // =========================================================
  // TAB 5: REFERENCE TABLES & INTERACTIVE TCVN LOOKUP
  // =========================================================
  const T = window.TCVN_TABLES;
  let activeRefView = "lookup";
  let lookupState = { d: 45, hole: "H8", shaft: "e8", zLaplace: 2.5 };

  const refSubPills = document.getElementById("refSubPills");
  const refContainer = document.getElementById("referenceContainer");

  const REF_TABS = [
    { id: "lookup", label: "🔍 Tra nhanh lắp ghép" },
    { id: "it30", label: "📏 Bảng 3.0 (IT1–IT18)" },
    { id: "shafts", label: "🔩 Trục (Bảng 3.1 & 3.2)" },
    { id: "holes", label: "⭕ Lỗ (Bảng 3.3 & 3.4)" },
    { id: "chainGauge", label: "⛓️ Chuỗi & Calíp" },
    { id: "laplace", label: "📊 Hàm Laplace Φ(z)" },
    { id: "gdtBearingRa", label: "⚙️ GD&T, Ổ lăn & Dãy Ra" }
  ];

  function renderRefPills() {
    refSubPills.innerHTML = REF_TABS.map(
      (t) => `<button class="chip ${activeRefView === t.id ? "active" : ""}" data-reftab="${t.id}">${t.label}</button>`
    ).join("");
    refSubPills.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeRefView = btn.dataset.reftab;
        renderRefPills();
        renderReferences();
      });
    });
  }

  function fmtNum(v) {
    if (v === null || v === undefined) return "—";
    if (v > 0) return `+${v}`;
    return String(v);
  }

  function renderLookupView() {
    const d = Number(lookupState.d);
    const holeRes = lookupState.hole.trim() ? T.lookupZone(d, lookupState.hole) : null;
    const shaftRes = lookupState.shaft.trim() ? T.lookupZone(d, lookupState.shaft) : null;

    let holeCard = "";
    if (holeRes) {
      if (holeRes.error) {
        holeCard = `<div class="lookup-stat" style="border-color:var(--danger)"><h4>Lỗ ${escapeHtml(lookupState.hole)}</h4><p style="color:var(--danger);margin:0">${escapeHtml(holeRes.error)}</p></div>`;
      } else {
        const dMax = (d + holeRes.ES / 1000).toFixed(4).replace(/0+$/, "").replace(/\.$/, ".000");
        const dMin = (d + holeRes.EI / 1000).toFixed(4).replace(/0+$/, "").replace(/\.$/, ".000");
        holeCard = `<div class="lookup-stat">
          <h4>Lỗ Ø${d} ${escapeHtml(holeRes.zone)} <span class="muted">(${holeRes.range} mm)</span></h4>
          <div>ES = <strong>${fmtNum(holeRes.ES)} µm</strong> • EI = <strong>${fmtNum(holeRes.EI)} µm</strong></div>
          <div>TD = <strong>${holeRes.IT} µm</strong></div>
          <div class="muted">Dmax = ${dMax} mm • Dmin = ${dMin} mm</div>
          ${holeRes.note ? `<div style="font-size:0.8rem;color:var(--warning);margin-top:4px">${holeRes.note}</div>` : ""}
        </div>`;
      }
    }

    let shaftCard = "";
    if (shaftRes) {
      if (shaftRes.error) {
        shaftCard = `<div class="lookup-stat" style="border-color:var(--danger)"><h4>Trục ${escapeHtml(lookupState.shaft)}</h4><p style="color:var(--danger);margin:0">${escapeHtml(shaftRes.error)}</p></div>`;
      } else {
        const dMax = (d + shaftRes.es / 1000).toFixed(4).replace(/0+$/, "").replace(/\.$/, ".000");
        const dMin = (d + shaftRes.ei / 1000).toFixed(4).replace(/0+$/, "").replace(/\.$/, ".000");
        shaftCard = `<div class="lookup-stat">
          <h4>Trục Ø${d} ${escapeHtml(shaftRes.zone)} <span class="muted">(${shaftRes.range} mm)</span></h4>
          <div>es = <strong>${fmtNum(shaftRes.es)} µm</strong> • ei = <strong>${fmtNum(shaftRes.ei)} µm</strong></div>
          <div>Td = <strong>${shaftRes.IT} µm</strong></div>
          <div class="muted">dmax = ${dMax} mm • dmin = ${dMin} mm</div>
        </div>`;
      }
    }

    let fitCard = "";
    if (holeRes && shaftRes && !holeRes.error && !shaftRes.error) {
      const Smax = holeRes.ES - shaftRes.ei;
      const Smin = holeRes.EI - shaftRes.es;
      const Nmax = shaftRes.es - holeRes.EI;
      const Nmin = shaftRes.ei - holeRes.ES;
      const Tfit = holeRes.IT + shaftRes.IT;
      let fitType = "";
      let detail = "";
      if (Smin >= 0) {
        fitType = "Lắp lỏng (Clearance fit)";
        detail = `Smax = <strong>${Smax} µm</strong> • Smin = <strong>${Smin} µm</strong> • Sm = <strong>${(Smax + Smin) / 2} µm</strong>`;
      } else if (Nmin >= 0) {
        fitType = "Lắp chặt (Interference fit)";
        detail = `Nmax = <strong>${Nmax} µm</strong> • Nmin = <strong>${Nmin} µm</strong> • Nm = <strong>${(Nmax + Nmin) / 2} µm</strong>`;
      } else {
        fitType = "Lắp trung gian (Transition fit)";
        const Nm = (Nmax - Smax) / 2;
        const meanLabel = Nm >= 0 ? `Nm = ${Nm} µm` : `Sm = ${-Nm} µm`;
        detail = `Smax = <strong>${Smax} µm</strong> • Nmax = <strong>${Nmax} µm</strong> • <strong>${meanLabel}</strong>`;
      }
      fitCard = `<div class="lookup-stat" style="border-color:var(--primary);background:var(--primary-soft)">
        <h4>Kết quả lắp ghép Ø${d} ${escapeHtml(holeRes.zone)}/${escapeHtml(shaftRes.zone)}</h4>
        <div>Nhóm: <strong>${fitType}</strong></div>
        <div>${detail}</div>
        <div>Dung sai lắp ghép: <strong>T = ${Tfit} µm</strong></div>
      </div>`;
    }

    return `
      <div class="card ref-card lookup-box">
        <h3>Bộ tra nhanh TCVN 2244-99 &amp; Tính lắp ghép trụ trơn (0 &lt; D ≤ 500 mm)</h3>
        <div class="lookup-form">
          <div class="lookup-field">
            <label for="lkDia">Đường kính D (mm)</label>
            <input id="lkDia" type="number" min="0.5" max="500" step="any" value="${d}" />
          </div>
          <div class="lookup-field">
            <label for="lkHole">Miền lỗ (vd: H7, G7, F8)</label>
            <input id="lkHole" type="text" value="${escapeHtml(lookupState.hole)}" />
          </div>
          <div class="lookup-field">
            <label for="lkShaft">Miền trục (vd: f6, e8, p7, js6)</label>
            <input id="lkShaft" type="text" value="${escapeHtml(lookupState.shaft)}" />
          </div>
          <button class="btn btn-primary" id="runLookupBtn" type="button">Tra bảng &amp; Tính</button>
        </div>

        <div class="lookup-presets">
          <span class="muted" style="font-size:0.84rem">Mẫu trong đề ôn:</span>
          <button class="chip preset-fit" data-d="45" data-h="H8" data-s="e8" type="button">Ø45 H8/e8 (Bài 1)</button>
          <button class="chip preset-fit" data-d="60" data-h="H7" data-s="f6" type="button">Ø60 H7/f6 (Bài 2)</button>
          <button class="chip preset-fit" data-d="50" data-h="H6" data-s="p7" type="button">Ø50 H6/p7 (Q39)</button>
          <button class="chip preset-fit" data-d="180" data-h="G7" data-s="h7" type="button">Ø180 G7/h7 (Q40)</button>
          <button class="chip preset-fit" data-d="40" data-h="H7" data-s="js6" type="button">Ø40 H7/js6 (Bài 4)</button>
          <button class="chip preset-fit" data-d="7" data-h="F8" data-s="js7" type="button">7 F8/js7 (Bài 4)</button>
        </div>

        <div class="lookup-result-grid">
          ${holeCard}
          ${shaftCard}
          ${fitCard}
        </div>
      </div>`;
  }

  function renderTable30View() {
    const d = Number(lookupState.d);
    const headers = T.itGrades.map((g, i) => `<th>${g}<br/><span class="muted" style="font-weight:400">${i < 11 ? "µm" : "mm"}</span></th>`).join("");
    const rows = T.table30
      .map((r) => {
        const hi = d > r.min && d <= r.max ? "row-highlight" : "";
        return `<tr class="${hi}"><td>${r.label}</td>${r.vals.map((v) => `<td>${v}</td>`).join("")}</tr>`;
      })
      .join("");
    return `
      <div class="card ref-card">
        <h3>Bảng 3.0: Trị số dung sai tiêu chuẩn IT1 – IT18 (TCVN 2244-99)</h3>
        <p class="muted" style="margin:0 0 10px;font-size:0.86rem">Đơn vị: <code>IT1–IT11</code> tính bằng <strong>µm</strong>; <code>IT12–IT18</code> tính bằng <strong>mm</strong>. (Dòng tô sáng ứng với D = ${d} mm ở công cụ tra nhanh).</p>
        <div class="table-wrap">
          <table class="table-dense">
            <thead><tr><th>Khoảng KT (mm)</th>${headers}</tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>`;
  }

  function renderShaftTablesView() {
    const d = Number(lookupState.d);
    const h31 = T.table31Cols.map((c) => `<th>${c}</th>`).join("");
    const r31 = T.table31
      .map((row, idx) => {
        const [mn, mx, lbl] = T.sizeBands24[idx];
        const hi = d > mn && d <= mx ? "row-highlight" : "";
        return `<tr class="${hi}"><td>${lbl}</td>${row.map((v) => `<td>${fmtNum(v)}</td>`).join("")}</tr>`;
      })
      .join("");

    const h32 = T.table32Cols.map((c) => `<th>${c}</th>`).join("");
    const r32 = T.table32
      .map((row, idx) => {
        const [mn, mx, lbl] = T.sizeBands24[idx];
        const hi = d > mn && d <= mx ? "row-highlight" : "";
        return `<tr class="${hi}"><td>${lbl}</td>${row.map((v) => `<td>${fmtNum(v)}</td>`).join("")}</tr>`;
      })
      .join("");

    return `
      <div class="card ref-card">
        <h3>Bảng 3.1: Sai lệch cơ bản cho trục từ a đến k (đơn vị µm – TCVN 2244-99)</h3>
        <p class="muted" style="margin:0 0 10px;font-size:0.85rem">Cột <code>a..h</code> cho sai lệch trên <strong>es</strong>; cột <code>j, k</code> cho sai lệch dưới <strong>ei</strong>; miền <code>js = ±ITn/2</code>.</p>
        <div class="table-wrap">
          <table class="table-dense">
            <thead><tr><th>Khoảng KT (mm)</th>${h31}</tr></thead>
            <tbody>${r31}</tbody>
          </table>
        </div>
      </div>
      <div class="card ref-card">
        <h3>Bảng 3.2: Sai lệch cơ bản dưới ei cho trục từ m đến zc (đơn vị µm)</h3>
        <div class="table-wrap">
          <table class="table-dense">
            <thead><tr><th>Khoảng KT (mm)</th>${h32}</tr></thead>
            <tbody>${r32}</tbody>
          </table>
        </div>
      </div>`;
  }

  function renderHoleTablesView() {
    const d = Number(lookupState.d);
    const h33 = T.table33Cols.map((c) => `<th>${c}</th>`).join("");
    const r33 = T.table33
      .map((row, idx) => {
        const [mn, mx, lbl] = T.sizeBands24[idx];
        const hi = d > mn && d <= mx ? "row-highlight" : "";
        return `<tr class="${hi}"><td>${lbl}</td>${row.map((v) => `<td>${fmtNum(v)}</td>`).join("")}</tr>`;
      })
      .join("");

    const h34 = T.table34Cols.map((c) => `<th>${c}</th>`).join("");
    const r34 = T.table34
      .map((row, idx) => {
        const [mn, mx, lbl] = T.sizeBands24[idx];
        const hi = d > mn && d <= mx ? "row-highlight" : "";
        return `<tr class="${hi}"><td>${lbl}</td>${row.map((v) => `<td>${fmtNum(v)}</td>`).join("")}</tr>`;
      })
      .join("");

    return `
      <div class="card ref-card">
        <h3>Bảng 3.3: Sai lệch cơ bản cho lỗ từ A đến N (đơn vị µm – TCVN 2244-99)</h3>
        <p class="muted" style="margin:0 0 10px;font-size:0.85rem">Cột <code>A..H</code> cho <strong>EI</strong>; cột <code>J..N</code> cho <strong>ES</strong>. Với <code>K, M, N (≤ IT8)</code> lấy giá trị bảng <strong>cộng thêm Δ</strong> ở Bảng 3.4 (riêng M6 đoạn 250–315 mm lấy ES = −9 µm).</p>
        <div class="table-wrap">
          <table class="table-dense">
            <thead><tr><th>Khoảng KT (mm)</th>${h33}</tr></thead>
            <tbody>${r33}</tbody>
          </table>
        </div>
      </div>
      <div class="card ref-card">
        <h3>Bảng 3.4: Sai lệch cơ bản ES lỗ P đến ZC (&gt; IT7) và trị số hiệu chỉnh Δ (µm)</h3>
        <p class="muted" style="margin:0 0 10px;font-size:0.85rem">Với <code>P..ZC (≤ IT7)</code>: <strong>ES = (giá trị bảng) + Δ</strong>. Ví dụ <code>S6</code> đoạn 18–30 mm: <code>ES = −35 + 4 = −31 µm</code>.</p>
        <div class="table-wrap">
          <table class="table-dense">
            <thead><tr><th>Khoảng KT (mm)</th>${h34}</tr></thead>
            <tbody>${r34}</tbody>
          </table>
        </div>
      </div>`;
  }

  function renderChainGaugeView() {
    const r51 = T.table51.map((x) => `<td>${x.range}</td>`).join("");
    const v51 = T.table51.map((x) => `<td><strong>${x.i}</strong></td>`).join("");
    const r52 = T.table52.map((x) => `<td>Cấp ${x.grade}</td>`).join("");
    const v52 = T.table52.map((x) => `<td><strong>${x.a}</strong></td>`).join("");

    return `
      <div class="card ref-card">
        <h3>Bảng 5.1: Đơn vị dung sai i (µm) – Bài toán nghịch chuỗi kích thước</h3>
        <div class="table-wrap">
          <table class="table-dense">
            <thead><tr><th>Khoảng KT (mm)</th>${r51}</tr></thead>
            <tbody><tr><td>i (µm)</td>${v51}</tr></tbody>
          </table>
        </div>
      </div>
      <div class="card ref-card">
        <h3>Bảng 5.2: Hệ số chính xác a theo cấp chính xác IT5 – IT17</h3>
        <div class="table-wrap">
          <table class="table-dense">
            <thead><tr><th>Cấp chính xác</th>${r52}</tr></thead>
            <tbody><tr><td>Hệ số a</td>${v52}</tr></tbody>
          </table>
        </div>
      </div>
      <div class="card ref-card">
        <h3>Bảng công thức &amp; tra nhanh Calíp trơn (TCVN 4504-88 / GOST 24853-81)</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Loại calíp</th><th>Đầu QUA (GO) – Mới</th><th>Giới hạn mòn đầu QUA</th><th>Đầu KHÔNG QUA (NO-GO)</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>Calíp nút (kiểm lỗ)</strong></td>
                <td><code>Qmax = Dmin + z + H/2</code><br/><code>Qmin = Dmin + z − H/2</code></td>
                <td><code>Qmòn = Dmin − y</code></td>
                <td><code>KQmax = Dmax + H/2</code><br/><code>KQmin = Dmax − H/2</code></td>
              </tr>
              <tr>
                <td><strong>Calíp hàm (kiểm trục)</strong></td>
                <td><code>Qmax = dmax − z1 + H1/2</code><br/><code>Qmin = dmax − z1 − H1/2</code></td>
                <td><code>Qmòn = dmax + y1</code></td>
                <td><code>KQmax = dmin + H1/2</code><br/><code>KQmin = dmin − H1/2</code></td>
              </tr>
              <tr>
                <td><strong>Mốc bài ôn (50–80 mm, IT7)</strong></td>
                <td colspan="3"><code>H = 5 µm</code> (±H/2 = ±2.5 µm) • <code>z = 4 µm</code> • <code>y = 3 µm</code> (dùng trực tiếp trong Exercise 3: Ø52 H7)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>`;
  }

  function renderLaplaceView() {
    const zVal = Number(lookupState.zLaplace);
    const absZ = Math.min(4.09, Math.max(0, Math.abs(zVal)));
    const rowIdx = Math.min(40, Math.floor(absZ * 10 + 1e-9));
    const colIdx = Math.min(9, Math.round((absZ * 10 - rowIdx) * 10));
    const phiVal = T.laplaceRows[rowIdx].vals[colIdx];

    const cols = ["0.00","0.01","0.02","0.03","0.04","0.05","0.06","0.07","0.08","0.09"];
    const rows = T.laplaceRows
      .map((r, rIdx) => {
        const hi = rIdx === rowIdx ? "row-highlight" : "";
        return `<tr class="${hi}"><td>${r.z}</td>${r.vals.map((v, cIdx) => `<td style="${rIdx === rowIdx && cIdx === colIdx ? "font-weight:800;color:var(--primary);outline:2px solid var(--primary)" : ""}">${v}</td>`).join("")}</tr>`;
      })
      .join("");

    return `
      <div class="card ref-card lookup-box">
        <h3>Bảng giá trị hàm Laplace Φ(z) (Chương 2 – Phân bố chuẩn)</h3>
        <div class="lookup-form">
          <div class="lookup-field">
            <label for="lkZ">Tra nhanh z (0.00 – 4.09)</label>
            <input id="lkZ" type="number" min="0" max="4.09" step="0.01" value="${absZ.toFixed(2)}" />
          </div>
          <button class="btn btn-primary" id="runZBtn" type="button">Tra Φ(z)</button>
          <div class="lookup-stat" style="padding:8px 14px">
            <strong>Φ(${absZ.toFixed(2)}) = ${phiVal}</strong> &nbsp;•&nbsp; 2·Φ(z) = ${(Number(phiVal) * 200).toFixed(2)}%
          </div>
        </div>
        <div class="table-wrap">
          <table class="table-dense">
            <thead><tr><th>z</th>${cols.map((c) => `<th>${c}</th>`).join("")}</tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>`;
  }

  function renderGdtBearingRaView() {
    const gdtRows = DATA.references.gdtSymbols
      .map(
        (r) => `<tr>
          <td>${r.group}</td>
          <td>${r.datum}</td>
          <td class="gdt-sym">${r.symbol}</td>
          <td><strong>${r.name}</strong></td>
          <td>${r.note}</td>
        </tr>`
      )
      .join("");

    const bearingRows = T.bearingDecode
      .map((b) => `<tr><td><strong>${b.pos}</strong></td><td>${b.rule}</td><td>${b.detail}</td></tr>`)
      .join("");

    const raRows = T.raSeries
      .map((r) => `<tr><td><strong>${r.group}</strong></td><td>${r.ra5}</td><td>${r.ra10}</td><td>${r.ra20}</td><td style="font-size:0.8rem">${r.ra40}</td></tr>`)
      .join("");

    const partBRows = DATA.references.partBGuides
      .map((r) => `<tr><td style="width:26%"><strong>${r.ex}</strong></td><td>${r.steps}</td></tr>`)
      .join("");

    return `
      <div class="card ref-card">
        <h3>1. Bảng 12 ký hiệu dung sai hình học (GD&amp;T)</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Nhóm</th><th>Yêu cầu chuẩn</th><th>Ký hiệu</th><th>Tên chỉ tiêu</th><th>Ghi chú</th></tr></thead>
            <tbody>${gdtRows}</tbody>
          </table>
        </div>
      </div>
      <div class="card ref-card">
        <h3>2. Bảng giải mã ký hiệu Ổ lăn (TCVN 3776-83 – đọc từ phải sang trái)</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Vị trí chữ số</th><th>Ý nghĩa</th><th>Quy tắc tra</th></tr></thead>
            <tbody>${bearingRows}</tbody>
          </table>
        </div>
      </div>
      <div class="card ref-card">
        <h3>3. Dãy kích thước danh nghĩa tiêu chuẩn Ra5, Ra10, Ra20, Ra40 (Chương 1)</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Khoảng</th><th>Ra5</th><th>Ra10</th><th>Ra20</th><th>Ra40</th></tr></thead>
            <tbody>${raRows}</tbody>
          </table>
        </div>
      </div>
      <div class="card ref-card">
        <h3>4. Tóm tắt nhanh phương pháp giải 9 bài tập Part B</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Dạng bài</th><th>Các bước giải chuẩn</th></tr></thead>
            <tbody>${partBRows}</tbody>
          </table>
        </div>
      </div>`;
  }

  function renderReferences() {
    renderRefPills();
    if (activeRefView === "lookup") refContainer.innerHTML = renderLookupView();
    else if (activeRefView === "it30") refContainer.innerHTML = renderTable30View();
    else if (activeRefView === "shafts") refContainer.innerHTML = renderShaftTablesView();
    else if (activeRefView === "holes") refContainer.innerHTML = renderHoleTablesView();
    else if (activeRefView === "chainGauge") refContainer.innerHTML = renderChainGaugeView();
    else if (activeRefView === "laplace") refContainer.innerHTML = renderLaplaceView();
    else refContainer.innerHTML = renderGdtBearingRaView();

    const runBtn = document.getElementById("runLookupBtn");
    if (runBtn) {
      runBtn.addEventListener("click", () => {
        lookupState.d = document.getElementById("lkDia").value;
        lookupState.hole = document.getElementById("lkHole").value;
        lookupState.shaft = document.getElementById("lkShaft").value;
        renderReferences();
      });
      refContainer.querySelectorAll(".preset-fit").forEach((btn) => {
        btn.addEventListener("click", () => {
          lookupState.d = Number(btn.dataset.d);
          lookupState.hole = btn.dataset.h;
          lookupState.shaft = btn.dataset.s;
          renderReferences();
        });
      });
    }

    const zBtn = document.getElementById("runZBtn");
    if (zBtn) {
      zBtn.addEventListener("click", () => {
        lookupState.zLaplace = document.getElementById("lkZ").value;
        renderReferences();
      });
    }
  }

  // Initial render
  renderKnowledgePills();
  renderKnowledge();
  rebuildPracticeList();
  renderExamHistory();
  renderWrittenPills();
  renderWrittenExercises();
  renderReferences();
  updateGlobalProgress();
})();
