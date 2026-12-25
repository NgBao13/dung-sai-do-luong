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
        return `<button class="${cls.join(" ")}" data-pidx="${idx}" type="button" title="Câu ${q.id}">${q.id}</button>`;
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
          </div>
          <button class="flag-btn ${isFlagged ? "flagged" : ""}" id="practiceFlagBtn" type="button">
            ${isFlagged ? "⭐ Đã đánh dấu" : "☆ Đánh dấu xem lại"}
          </button>
        </div>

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
      <h3 style="margin:0 0 8px">Lịch sử thi thử gần đây</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Thời gian</th><th>Đề thi</th><th>Điểm</th><th>Thời lượng</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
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
            <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
              <strong>Câu ${idx + 1} (Q${q.id} • Ch.${q.chapter})</strong>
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
  // TAB 4: REFERENCE TABLES & PART B
  // =========================================================
  function renderReferences() {
    const refContainer = document.getElementById("referenceContainer");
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

    const tcvnRows = DATA.references.tcvnSnippets
      .map(
        (r) => `<tr>
          <td><strong>${r.range}</strong></td>
          <td>${r.it}</td>
          <td>${r.deviations}</td>
        </tr>`
      )
      .join("");

    const partBRows = DATA.references.partBGuides
      .map(
        (r) => `<tr>
          <td style="width:26%"><strong>${r.ex}</strong></td>
          <td>${r.steps}</td>
        </tr>`
      )
      .join("");

    refContainer.innerHTML = `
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
        <h3>2. Trích bảng tra TCVN &amp; quy tắc nhớ nhanh</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Khoảng kích thước / Chủ đề</th><th>Giá trị IT / Quy tắc</th><th>Sai lệch cơ bản &amp; Chi tiết</th></tr></thead>
            <tbody>${tcvnRows}</tbody>
          </table>
        </div>
      </div>

      <div class="card ref-card">
        <h3>3. Phương pháp giải nhanh 9 bài tập tự luận (Part B)</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Dạng bài</th><th>Các bước giải chuẩn</th></tr></thead>
            <tbody>${partBRows}</tbody>
          </table>
        </div>
      </div>`;
  }

  // Initial render
  renderKnowledgePills();
  renderKnowledge();
  rebuildPracticeList();
  renderExamHistory();
  renderReferences();
  updateGlobalProgress();
})();
