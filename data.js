// Dữ liệu tổng hợp kiến thức và bộ 65 câu hỏi trắc nghiệm môn Dung sai & Đo lường kỹ thuật (SM6059 - HaUI)
window.COURSE_DATA = {
  meta: {
    courseCode: "SM6059",
    courseNameEn: "Tolerances and Engineering Measurement",
    courseNameVi: "Dung sai và Đo lường kỹ thuật",
    university: "Hanoi University of Industry (HaUI)",
    totalQuestions: 65,
    totalChapters: 6
  },

  chapters: [
    {
      id: 1,
      code: "Chapter 1",
      titleVi: "Các khái niệm cơ bản về dung sai và lắp ghép",
      titleEn: "Basic concepts of tolerances and fits",
      questionRange: "Câu 1 – 12",
      summary: "Tính đổi lẫn chức năng, tiêu chuẩn hóa dãy kích thước Ra, kích thước giới hạn, sai lệch giới hạn (ES, EI, es, ei), dung sai và công thức tính các nhóm lắp ghép (lỏng, chặt, trung gian).",
      sections: [
        {
          heading: "1. Tính đổi lẫn chức năng & Tiêu chuẩn TCVN",
          points: [
            "<strong>Tính đổi lẫn chức năng (Functional interchangeability):</strong> Khả năng các chi tiết trong loạt thay thế cho nhau <em>không cần lựa chọn hay gia công sửa chữa thêm</em> mà vẫn đảm bảo chức năng của bộ phận máy.",
            "<strong>Phân loại (2 loại):</strong> Đổi lẫn hoàn toàn (Complete) và đổi lẫn không hoàn toàn (Incomplete).",
            "<strong>Cơ sở TCVN:</strong> Hệ thống dung sai lắp ghép Việt Nam (TCVN) được xây dựng trên cơ sở <strong>tiêu chuẩn quốc tế ISO</strong>.",
            "<strong>Dãy kích thước danh nghĩa tiêu chuẩn:</strong> Sử dụng dãy số ưu tiên <code>Ra5, Ra10, Ra20, Ra40</code> để thống nhất kích thước thiết kế."
          ]
        },
        {
          heading: "2. Kích thước, Sai lệch giới hạn và Dung sai",
          points: [
            "Trong một mối ghép, lỗ (enclosing surface) và trục (enclosed surface) luôn có cùng <strong>kích thước danh nghĩa</strong> (<code>DN = dN</code>).",
            "Điều kiện nghiệm thu chi tiết sau gia công: <code>Dmin ≤ Dth ≤ Dmax</code> (hoặc <code>dmin ≤ dth ≤ dmax</code>).",
            "<strong>Sai lệch giới hạn</strong> có thể âm (−), dương (+) hoặc bằng 0; <strong>Dung sai (TD, Td) luôn dương (&gt; 0)</strong>.",
            "Biểu đồ miền dung sai: Trục hoành biểu diễn <strong>kích thước danh nghĩa</strong> (đường 0); trục tung biểu diễn <strong>sai lệch giới hạn</strong>."
          ],
          formulas: [
            { label: "Sai lệch giới hạn lỗ", expr: "ES = Dmax − DN ;   EI = Dmin − DN" },
            { label: "Sai lệch giới hạn trục", expr: "es = dmax − dN ;   ei = dmin − dN" },
            { label: "Dung sai kích thước (> 0)", expr: "TD = Dmax − Dmin = ES − EI ;   Td = dmax − dmin = es − ei" }
          ]
        },
        {
          heading: "3. Các nhóm lắp ghép & phân loại theo bề mặt",
          points: [
            "<strong>Lắp lỏng (Clearance fit):</strong> Miền dung sai lỗ nằm trên trục. Có <code>Smax = ES − ei</code>, <code>Smin = EI − es</code>, <code>TS = Smax − Smin = TD + Td</code>.",
            "<strong>Lắp chặt / Có độ dôi (Interference fit):</strong> Miền dung sai trục nằm trên lỗ. Có <code>Nmax = es − EI</code>, <code>Nmin = ei − ES</code>, <code>TN = TD + Td</code>.",
            "<strong>Lắp trung gian (Transition fit):</strong> Hai miền dung sai giao nhau. Nếu <code>Nm = (Nmax − Smax)/2 &lt; 0</code> thì mối ghép có <strong>độ hở trung bình</strong> <code>Sm = (Smax − Nmax)/2</code>.",
            "<strong>Theo hình dạng bề mặt ghép:</strong> Lắp ghép bề mặt trơn (trụ, phẳng), lắp ghép ren (bề mặt xoắn ốc prôfin tam giác hoặc hình thang), lắp ghép truyền động bánh răng (tiếp xúc chu kỳ)."
          ],
          formulas: [
            { label: "Lắp lỏng", expr: "Smax = ES − ei ;  Smin = EI − es ;  TS = TD + Td" },
            { label: "Lắp chặt", expr: "Nmax = es − EI ;  Nmin = ei − ES ;  TN = TD + Td" },
            { label: "Lắp trung gian", expr: "Nm = (Nmax − Smax)/2 ;  Sm = (Smax − Nmax)/2 ;  TN,S = Nmax + Smax = TD + Td" }
          ]
        }
      ]
    },
    {
      id: 2,
      code: "Chapter 2",
      titleVi: "Sai số gia công chi tiết cơ khí, GD&T và Độ nhám",
      titleEn: "Machining errors of mechanical parts",
      questionRange: "Câu 13 – 30",
      summary: "Nguyên nhân & phân loại sai số gia công, phân bố chuẩn Gaussian & hàm Laplace tính xác suất phế phẩm, ký hiệu dung sai hình học (GD&T) và thông số nhám bề mặt Ra, Rz.",
      sections: [
        {
          heading: "1. Nguyên nhân và phân loại sai số gia công",
          points: [
            "<strong>Nguyên nhân:</strong> Sai số máy công cụ, dụng cụ cắt, biến dạng đàn hồi, rung động khi cắt và biến dạng nhiệt của hệ thống công nghệ.",
            "<strong>Sai số hệ thống cố định (Constant systematic):</strong> Mọi chi tiết trong loạt bị dịch chuyển cùng một lượng không đổi (ví dụ: đồ gá chế tạo sai cố định).",
            "<strong>Sai số hệ thống biến đổi (Variable systematic):</strong> Thay đổi theo quy luật theo thời gian (mòn dao, biến dạng nhiệt tăng dần).",
            "<strong>Sai số ngẫu nhiên (Random):</strong> Thay đổi bất thường (dao động lực cắt, rung động, độ cứng phôi không đều)."
          ]
        },
        {
          heading: "2. Phân bố chuẩn (Gaussian) & Bài toán xác suất phế phẩm",
          points: [
            "Hai bài toán cần giải quyết khi nghiên cứu sai số loạt: (1) Xác định <strong>khoảng phân tán W</strong>, (2) Xác định <strong>xác suất</strong> kích thước rơi vào từng vùng trong W.",
            "Đường phân bố chuẩn đối xứng qua kích thước trung bình <code>dm</code>; càng gần tâm tần suất xuất hiện càng cao.",
            "Xác suất chuẩn: <code>±σ → 68.26%</code>; <code>±2σ → 95.44%</code>; <code>±3σ → 99.73%</code>.",
            "<strong>Không có phế phẩm</strong> khi khoảng phân tán nhỏ hơn dung sai: <code>6σ &lt; IT</code> (tâm trùng tâm dung sai)."
          ],
          formulas: [
            { label: "Khoảng phân tán & Trung bình", expr: "W = Xmax − Xmin = 6σ ;   dm = (d1 + d2 + … + dN) / N" },
            { label: "Hàm Laplace chuẩn hóa", expr: "z = x / σ  (với x = d − dm) ;   P(x1..x2) = Φ(z2) − Φ(z1)" }
          ]
        },
        {
          heading: "3. Dung sai hình học (GD&T) & Cách đọc khung dung sai",
          points: [
            "<strong>Hình dạng (Form — không cần chuẩn):</strong> Độ thẳng (<code>—</code>), Độ phẳng (<code>▱</code>), Độ tròn (<code>○</code>), Độ trụ (<code>/○/</code>).",
            "<strong>Hướng (Orientation — bắt buộc có chuẩn):</strong> Song song (<code>//</code>), Vuông góc (<code>⊥</code>), Nghiêng (<code>∠</code>).",
            "<strong>Vị trí (Location — bắt buộc có chuẩn):</strong> Vị trí (<code>⌖</code>), <strong>Đồng tâm / đồng trục (<code>◎</code>)</strong>, Đối xứng (<code>≡</code>).",
            "<strong>Độ đảo (Runout — bắt buộc có trục chuẩn):</strong> Dùng cho chi tiết quay quanh trục (trục, bánh răng, mặt bích): Độ đảo đơn (<code>↗</code>), Độ đảo toàn phần (<code>↗↗</code>).",
            "<strong>Quy tắc đọc khung dung sai:</strong> Ô 1 = Ký hiệu; Ô 2 = Giá trị dung sai (mặc định đơn vị <strong>mm</strong>); Ô 3 = Chuẩn (phải tách biệt với yếu tố được gán dung sai; nhiều chuẩn nối bằng gạch nối <code>A-B</code>)."
          ]
        },
        {
          heading: "4. Độ nhám bề mặt (TCVN 2511-95)",
          points: [
            "Đánh giá trong phạm vi <strong>chiều dài chuẩn l (sampling length)</strong>, mặc định 0.8 mm.",
            "Thông số <code>Ra</code> và <code>Rz</code> tính bằng đơn vị <strong>µm</strong>.",
            "TCVN 2511-95 quy định <strong>14 cấp độ nhám</strong> (từ cấp 1 đến cấp 14)."
          ]
        }
      ]
    },
    {
      id: 3,
      code: "Chapter 3",
      titleVi: "Dung sai lắp ghép trụ trơn, ổ lăn, then, then hoa và ren",
      titleEn: "Cylindrical fits, bearings, keys, splines & threads",
      questionRange: "Câu 31 – 47",
      summary: "20 cấp chính xác TCVN 2244-99, hệ thống lỗ/trục cơ bản, tra bảng tính độ hở/độ dôi, ký hiệu & lắp ghép ổ lăn TCVN 3776-83, then bằng, then hoa 3 phương pháp đồng tâm và ren nhiều đầu mối.",
      sections: [
        {
          heading: "1. Hệ thống dung sai lắp ghép trụ trơn (TCVN 2244-99)",
          points: [
            "Số cấp chính xác: <strong>20 cấp</strong> (<code>IT01, IT0, IT1 … IT18</code>). Cấp <strong>IT7, IT8</strong> dùng phổ biến trong <strong>chế tạo máy thông dụng</strong>.",
            "<strong>Hệ thống trục cơ bản (h, es=0):</strong> Chọn khi <em>một trục lắp với nhiều lỗ khác nhau</em> hoặc khi <em>trục là chi tiết tiêu chuẩn</em>.",
            "<strong>Ký hiệu bản vẽ lắp (vd: Ø40 H7/f7):</strong> Tử số (<code>H7</code>) là miền dung sai của <strong>lỗ</strong>; mẫu số (<code>f7</code>) là miền dung sai của <strong>trục</strong>.",
            "<strong>Phân nhóm trong hệ lỗ cơ bản:</strong> Lắp lỏng <code>H/a..H/h</code>; Lắp trung gian <code>H/js..H/n</code>; Lắp chặt <code>H/p..H/z</code>.",
            "Mối ghép cố định (bánh răng, puly, bánh đà trên trục) thường chọn lắp trung gian <strong><code>H7/k6</code></strong> (<code>Nm ≈ 1 ÷ 5 µm</code>)."
          ],
          formulas: [
            { label: "Độ chính xác tiêu chuẩn", expr: "T = a · i ;   i = 0.45·∛d + 0.001·d  (µm, d: mm)" }
          ]
        },
        {
          heading: "2. Ổ lăn (TCVN 3776-83), Then bằng & Then hoa",
          points: [
            "<strong>Ký hiệu ổ lăn (đọc từ phải sang trái):</strong> Hai số cuối chỉ đường kính lỗ <code>d = 2 số cuối × 5</code> (với d ≥ 20 mm). Vd: <code>150212 → 12 × 5 = 60 mm</code>.",
            "<strong>Lắp ghép ổ lăn:</strong> Vòng trong + trục theo hệ <em>lỗ cơ bản</em>; <strong>vòng ngoài + lỗ vỏ theo hệ trục cơ bản</strong>.",
            "Miền dung sai của cả <code>d</code> và <code>D</code> của ổ lăn đều nằm về <strong>phía âm</strong> của kích thước danh nghĩa (<code>ES = 0, es = 0</code>).",
            "Vòng chịu <strong>tải trọng cục bộ (local load)</strong> dùng <strong>lắp lỏng</strong> để vòng xoay chậm tránh mòn cục bộ.",
            "<strong>Then bằng:</strong> Kích thước lắp ghép chính là <strong>chiều rộng then b</strong>, lắp theo <strong>hệ trục cơ bản</strong>.",
            "<strong>Then hoa:</strong> Có <strong>3 phương pháp đồng tâm</strong>: theo đường kính ngoài <code>D</code>, theo đường kính trong <code>d</code>, và theo mặt bên <code>b</code>."
          ]
        },
        {
          heading: "3. Dung sai ren (TCVN / ISO)",
          points: [
            "<strong>Ký hiệu ren nhiều đầu mối:</strong> Vd <code>M30×3(P1)</code> = ren hệ mét nhiều đầu mối, d = 30 mm, bước xoắn (lead) = 3 mm, bước ren (pitch) = 1 mm ⇒ <strong>3 đầu mối</strong> (3 starts).",
            "Đánh giá chất lượng ren ngoài qua đường kính trung bình biểu kiến <code>d2' = d2th + fp + fα</code> (so với <code>[d2min, d2max]</code>)."
          ],
          formulas: [
            { label: "Sai số quy đổi bước & góc ren mét", expr: "fp = 1.732·ΔPn (µm) ;   fα = 0.36·P·Δ(α/2) (µm)" }
          ]
        }
      ]
    },
    {
      id: 4,
      code: "Chapter 4",
      titleVi: "Dung sai truyền động bánh răng",
      titleEn: "Gear Transmission Tolerances",
      questionRange: "Câu 48 – 50",
      summary: "4 chỉ tiêu độ chính xác bánh răng, 12 cấp chính xác theo TCVN 1067-84, 6 dạng đối tiếp mặt bên H–A và cách đọc ký hiệu truyền động bánh răng.",
      sections: [
        {
          heading: "1. 4 yêu cầu đối với truyền động bánh răng",
          points: [
            "<strong>1. Độ chính xác động học:</strong> Truyền động chính xác, phân độ.",
            "<strong>2. Độ làm việc êm (Smooth/quiet operation):</strong> Yêu cầu hàng đầu cho <strong>truyền động tốc độ cao</strong> (hộp số ô tô, động cơ máy bay).",
            "<strong>3. Độ chính xác tiếp xúc mặt răng:</strong> Truyền động tải nặng, công suất lớn.",
            "<strong>4. Khe hở mặt bên (Backlash):</strong> Chứa dầu bôi trơn, bù giãn nở nhiệt và sai số gia công – lắp ghép."
          ]
        },
        {
          heading: "2. TCVN 1067-84 & Ký hiệu bánh răng",
          points: [
            "<strong>12 cấp chính xác:</strong> Từ cấp 1 đến cấp 12, trong đó <strong>cấp 1 chính xác nhất</strong>.",
            "<strong>6 dạng đối tiếp (khe hở):</strong> <code>H, E, D, C, B, A</code> (tăng dần; <code>H</code> có khe hở nhỏ nhất = 0, <code>B</code> phổ biến nhất).",
            "<strong>Ký hiệu chuẩn (ví dụ <code>7 – 8 – 8B</code>):</strong> Từ trái sang phải là <em>Cấp động học 7 – Cấp làm việc êm 8 – Cấp tiếp xúc 8, dạng khe hở B</em>."
          ]
        }
      ]
    },
    {
      id: 5,
      code: "Chapter 5",
      titleVi: "Chuỗi kích thước",
      titleEn: "Dimensional Chains",
      questionRange: "Câu 51 – 62",
      summary: "Định nghĩa vòng khép kín, phân loại theo kết cấu, phân biệt khâu tăng/khâu giảm/khâu khép kín duy nhất, công thức giải bài toán thuận và bài toán nghịch cùng cấp chính xác.",
      sections: [
        {
          heading: "1. Khái niệm và phân loại chuỗi kích thước",
          points: [
            "<strong>Chuỗi kích thước:</strong> Tập hợp các kích thước của một hoặc nhiều chi tiết nối tiếp nhau tạo thành một <strong>vòng khép kín</strong>.",
            "<strong>Theo kết cấu:</strong> Chuỗi kích thước <strong>chi tiết</strong> (trên 1 chi tiết) và chuỗi kích thước <strong>lắp ghép</strong> (nhiều chi tiết).",
            "<strong>Số khâu khép kín:</strong> Mỗi chuỗi kích thước chỉ có <strong>duy nhất 1 khâu khép kín (AΣ)</strong>.",
            "<strong>Khâu tăng:</strong> Khi tăng nó thì khâu khép kín tăng. <strong>Khâu giảm:</strong> Khi tăng nó thì khâu khép kín giảm (và ngược lại)."
          ]
        },
        {
          heading: "2. Bài toán thuận (Cực đại – Cực tiểu)",
          points: [
            "Dung sai khâu khép kín bằng <strong>tổng dung sai của tất cả các khâu thành phần</strong>.",
            "Chú ý khi tính <code>ESΣ</code> phải lấy <code>ΣES_tăng − ΣEI_giảm</code> (lấy sai lệch DƯỚI của khâu giảm!)."
          ],
          formulas: [
            { label: "Kích thước danh nghĩa", expr: "AΣ = ΣA_inc − ΣA_dec" },
            { label: "Sai lệch giới hạn", expr: "ESΣ = ΣES_inc − ΣEI_dec ;   EIΣ = ΣEI_inc − ΣES_dec" },
            { label: "Dung sai khâu khép kín", expr: "TΣ = ΣTi = ESΣ − EIΣ" }
          ]
        },
        {
          heading: "3. Bài toán nghịch (Cùng cấp chính xác)",
          points: [
            "Dùng để <strong>xác định độ chính xác chế tạo chi tiết từ yêu cầu kỹ thuật của máy</strong> hoặc <strong>chuyển đổi kích thước thiết kế sang kích thước công nghệ</strong>.",
            "Tính hệ số chính xác trung bình: <code>am = TΣ / Σi</code>.",
            "Gán cấp chính xác chung cho <code>n − 1</code> khâu (khâu tăng chọn <code>H</code>, khâu giảm chọn <code>h</code>), khâu cuối cùng giải ngược để đảm bảo chuỗi."
          ],
          formulas: [
            { label: "Hệ số chính xác trung bình", expr: "am = TΣ / Σi" }
          ]
        }
      ]
    },
    {
      id: 6,
      code: "Chapter 6",
      titleVi: "Ghi kích thước bản vẽ và Nguyên tắc đo lường cơ bản",
      titleEn: "Dimensioning & Fundamental Principles of Measurement",
      questionRange: "Câu 63 – 65",
      summary: "Nguyên tắc ghi kích thước chức năng/lắp ghép, nhược điểm của ghi kích thước song song theo chuẩn chung, phân loại phép đo và đặc điểm đo gián tiếp, nguyên tắc Abbe.",
      sections: [
        {
          heading: "1. Ghi kích thước trên bản vẽ kỹ thuật",
          points: [
            "Phải ghi kích thước kèm dung sai cho <strong>các bề mặt lắp ghép</strong> và <strong>các kích thước chức năng</strong> của chi tiết.",
            "<strong>Ghi nối tiếp (Chain):</strong> Khâu khép kín tích lũy dung sai lớn.",
            "<strong>Nhược điểm của ghi song song / theo chuẩn chung (Datum):</strong> Sinh ra <strong>nhiều chuỗi và nhiều khâu khép kín</strong>, dẫn đến dung sai của một số khâu khép kín có thể <strong>vượt quá yêu cầu</strong>.",
            "<strong>Ghi kết hợp (Combined):</strong> Phối hợp cả hai cách, được sử dụng rộng rãi nhất."
          ]
        },
        {
          heading: "2. Phép đo và 4 nguyên tắc đo lường",
          points: [
            "<strong>Đo gián tiếp (Indirect measurement):</strong> Các đại lượng đo được liên hệ với đại lượng cần tìm qua <strong>quan hệ hàm số</strong>; quan hệ hàm số <strong>càng phức tạp thì độ chính xác càng thấp</strong>.",
            "<strong>Đo so sánh:</strong> Số chỉ là độ lệch so với mẫu chuẩn khi chỉnh 0 (độ chính xác cao hơn đo tuyệt đối).",
            "<strong>4 nguyên tắc đo lường cơ bản:</strong> (1) Nguyên tắc Abbe (vật đo và thước chuẩn đặt thẳng hàng tránh sai số bậc 1), (2) Chuỗi kích thước ngắn nhất, (3) Thống nhất chuẩn, (4) Kinh tế."
          ]
        }
      ]
    }
  ],

  references: {
    gdtSymbols: [
      { group: "Hình dạng (Form)", datum: "Không cần chuẩn", symbol: "—", name: "Độ thẳng (Straightness)", note: "Kiểm tra đường sinh hoặc đường tâm" },
      { group: "Hình dạng (Form)", datum: "Không cần chuẩn", symbol: "▱", name: "Độ phẳng (Flatness)", note: "Kiểm tra bề mặt phẳng" },
      { group: "Hình dạng (Form)", datum: "Không cần chuẩn", symbol: "○", name: "Độ tròn (Circularity)", note: "Kiểm tra mặt cắt ngang tròn" },
      { group: "Hình dạng (Form)", datum: "Không cần chuẩn", symbol: "/○/", name: "Độ trụ (Cylindricity)", note: "Kết hợp độ tròn + độ thẳng đường sinh" },
      { group: "Hướng (Orientation)", datum: "Bắt buộc chuẩn", symbol: "//", name: "Độ song song (Parallelism)", note: "Giữa mặt/đường tâm với chuẩn" },
      { group: "Hướng (Orientation)", datum: "Bắt buộc chuẩn", symbol: "⊥", name: "Độ vuông góc (Perpendicularity)", note: "Góc 90° so với chuẩn" },
      { group: "Hướng (Orientation)", datum: "Bắt buộc chuẩn", symbol: "∠", name: "Độ nghiêng (Angularity)", note: "Góc nghiêng xác định so với chuẩn" },
      { group: "Vị trí (Location)", datum: "Bắt buộc chuẩn", symbol: "⌖", name: "Độ vị trí (Position)", note: "Vị trí tâm lỗ, trục" },
      { group: "Vị trí (Location)", datum: "Bắt buộc chuẩn", symbol: "◎", name: "Độ đồng tâm / đồng trục (Concentricity)", note: "Câu 23 trong bộ ôn tập" },
      { group: "Vị trí (Location)", datum: "Bắt buộc chuẩn", symbol: "≡", name: "Độ đối xứng (Symmetry)", note: "Đối xứng qua mặt chuẩn" },
      { group: "Độ đảo (Runout)", datum: "Bắt buộc trục chuẩn", symbol: "↗", name: "Độ đảo đơn (Circular runout)", note: "Cho chi tiết quay (trục, bánh răng, mặt bích)" },
      { group: "Độ đảo (Runout)", datum: "Bắt buộc trục chuẩn", symbol: "↗↗", name: "Độ đảo toàn phần (Total runout)", note: "Kiểm soát toàn bề mặt khi quay quanh chuẩn" }
    ],
    tcvnSnippets: [
      { range: "30 – 50 mm (Q39)", it: "IT6 = 16 µm, IT7 = 25 µm", deviations: "H6: EI=0, ES=+16 µm | p7: ei=+26 µm, es=+51 µm" },
      { range: "120 – 180 mm (Q40)", it: "IT7 = 40 µm", deviations: "G7 (160–180): EI=+14 µm, ES=+54 µm | h7: es=0, ei=−40 µm" },
      { range: "Nhóm lắp ghép hệ H", it: "Lắp lỏng: H/a..H/h", deviations: "Trung gian: H/js..H/n | Lắp chặt: H/p..H/z" },
      { range: "Ổ lăn (TCVN 3776-83)", it: "d ≥ 20mm: d = 2 số cuối × 5", deviations: "00→10, 01→12, 02→15, 03→17 | Miền d & D nằm phía âm" },
      { range: "Bánh răng (TCVN 1067-84)", it: "12 cấp (1 chính xác nhất)", deviations: "6 dạng khe hở H,E,D,C,B,A (tăng dần) | Vd: 7-8-8B" }
    ],
    partBGuides: [
      { ex: "Bài 1 (Ø45 H8/e8)", steps: "Tra TCVN 2245 đoạn 30–50mm → tìm ES, EI, es, ei → tính Dmax, Dmin, dmax, dmin, TD, Td, Smax, Smin, Sm, TS và vẽ biểu đồ miền dung sai." },
      { ex: "Bài 2 (DN=60, TD=30, Td=19, Smax=79 µm)", steps: "Hệ lỗ ⇒ EI=0, ES=+30 µm. Từ Smax = ES − ei ⇒ ei = 30 − 79 = −49 µm; es = −49 + 19 = −30 µm ⇒ Smin = 30 µm. Tra bảng được Ø60 H7/f6." },
      { ex: "Bài 3 (Calíp nút Ø52 H7/g6)", steps: "Calíp nút kiểm lỗ H7: Đầu QUA kiểm Dmin (có miền dung sai chế tạo + lượng mòn), đầu KHÔNG QUA kiểm Dmax." },
      { ex: "Bài 4 (Then hoa D - 8×36×40 H7/js6 × 7 F8/js7)", steps: "Đồng tâm theo D, Z=8 răng, d=36, D=40 H7/js6, b=7 F8/js7. Tra bảng cho D=40 và b=7, tính Smax, Nmax từng yếu tố." },
      { ex: "Bài 5 (Ren M20×1.5 - 6H/6g)", steps: "fp = 1.732·25 = 43.3 µm; Δ(α/2) = (30+50)/2 = 40' ⇒ fα = 0.36·1.5·40 = 21.6 µm ⇒ d2' = 18.920 + 0.0433 + 0.0216 = 18.9849 mm ∈ [18.854, 18.994] → Đạt." },
      { ex: "Bài 6 (2000 chốt Ø20^0_-0.030, σ=6 µm)", steps: "IT = 30 µm < 6σ = 36 µm ⇒ có phế phẩm. z = 15/6 = 2.5 ⇒ tỷ lệ hỏng = 1 − 2·Φ(2.5) = 1.24% (≈25 chi tiết: ~12–13 sửa được, ~12–13 hỏng hẳn)." },
      { ex: "Bài 7 (Xác suất lắp chặt D & d)", steps: "Lắp chặt với MỌI trục khi D < dmin = 40.018 mm. Với 6σ = 27 ⇒ σ = 4.5 µm, tâm 40.0135 ⇒ z = +1 ⇒ P = 0.5 + Φ(1) = 84.13%." },
      { ex: "Bài 8 & 9 (Chuỗi kích thước thuận & nghịch)", steps: "Bài 8: AΣ là khâu khép kín (gia công sau A1, A2, A3), xác định tăng/giảm và áp dụng công thức thuận. Bài 9: am = TΣ/Σi, gán cấp chính xác cho A1,A2,A3 (tăng H, giảm h), tính ngược A4." }
    ]
  },

  questions: [
    // Chapter 1 (Q1–Q12)
    {
      id: 1,
      chapter: 1,
      topic: "Tính đổi lẫn chức năng",
      question: "Functional interchangeability of a batch of parts is the ability of the parts to:",
      options: [
        "Replace one another without selection or further modification while still ensuring the function of the machine unit.",
        "Be machined on the same machine tool with the same cutting conditions.",
        "Be made from the same material.",
        "Have the same nominal size as the mating parts."
      ],
      answerIndex: 0,
      explanation: "Theo Chương 1, tính đổi lẫn chức năng (functional interchangeability) là khả năng các chi tiết thay thế cho nhau không cần chọn lọc hay gia công sửa chữa thêm mà vẫn đảm bảo chức năng làm việc của bộ phận máy."
    },
    {
      id: 2,
      chapter: 1,
      topic: "Phân loại tính đổi lẫn",
      question: "Functional interchangeability is classified into:",
      options: [
        "Geometric and physical–mechanical interchangeability.",
        "Internal and external interchangeability.",
        "Complete and incomplete functional interchangeability.",
        "Absolute and relative interchangeability."
      ],
      answerIndex: 2,
      explanation: "Tính đổi lẫn chức năng được chia thành 2 loại: đổi lẫn hoàn toàn (complete) và đổi lẫn không hoàn toàn (incomplete functional interchangeability)."
    },
    {
      id: 3,
      chapter: 1,
      topic: "Dãy kích thước danh nghĩa",
      question: "The standard series of nominal sizes used to unify dimensions is:",
      options: [
        "The series IT01, IT0, IT1, …, IT18.",
        "The series Ra5, Ra10, Ra20, Ra40.",
        "The series of fundamental deviations A to ZC.",
        "The series of 14 surface roughness grades."
      ],
      answerIndex: 1,
      explanation: "Để thống nhất kích thước danh nghĩa, tiêu chuẩn sử dụng dãy số ưu tiên Ra5, Ra10, Ra20, Ra40 (IT01..IT18 là cấp chính xác, A..ZC là sai lệch cơ bản)."
    },
    {
      id: 4,
      chapter: 1,
      topic: "Cơ sở tiêu chuẩn TCVN",
      question: "The Vietnamese National Standards (TCVN) on tolerances and fits are developed on the basis of:",
      options: [
        "Russian standards (GOST).",
        "Japanese standards (JIS).",
        "German standards (DIN).",
        "International ISO standards."
      ],
      answerIndex: 3,
      explanation: "Hệ thống Tiêu chuẩn Việt Nam (TCVN) về dung sai và lắp ghép hiện hành được xây dựng trên cơ sở tiêu chuẩn quốc tế ISO."
    },
    {
      id: 5,
      chapter: 1,
      topic: "Sai lệch giới hạn dưới của lỗ",
      question: "The lower limit deviation of a hole is calculated as:",
      options: [
        "EI = Dmax − DN",
        "EI = DN − Dmin",
        "EI = Dmin − DN",
        "EI = Dmax − Dmin"
      ],
      answerIndex: 2,
      explanation: "Sai lệch giới hạn dưới của lỗ là hiệu giữa kích thước giới hạn nhỏ nhất và kích thước danh nghĩa: EI = Dmin − DN (còn ES = Dmax − DN)."
    },
    {
      id: 6,
      chapter: 1,
      topic: "Đánh giá kích thước thực",
      question: "A shaft has nominal size dN = 32 mm, es = −0.025 mm, ei = −0.050 mm. After machining, the measured size is dth = 31.970 mm. Conclusion:",
      options: [
        "The shaft is acceptable because 31.950 ≤ dth ≤ 31.975.",
        "The shaft is rejected because dth is smaller than dmin.",
        "The shaft is rejected because dth is larger than dmax.",
        "There is not enough data to decide."
      ],
      answerIndex: 0,
      explanation: "Ta có dmax = 32 + (−0.025) = 31.975 mm; dmin = 32 + (−0.050) = 31.950 mm. Vì 31.950 ≤ 31.970 ≤ 31.975 nên trục đạt yêu cầu.",
      lectureMatch: {
        status: "same",
        badge: "📚 Giống Lecture • Ch.1 Slide 22",
        detail: "Cùng dạng với Example 1 & Example 2 (Chapter 1 – Slide 22): cho kích thước danh nghĩa, es, ei và kích thước đo thực tế để kết luận chi tiết đạt hay không."
      }
    },
    {
      id: 7,
      chapter: 1,
      topic: "Dấu của dung sai",
      question: "The dimensional tolerance of a part is always:",
      options: [
        "Negative.",
        "Zero.",
        "Negative, positive or zero.",
        "Positive."
      ],
      answerIndex: 3,
      explanation: "Dung sai T = Dmax − Dmin = ES − EI luôn là giá trị dương (> 0), khác với sai lệch giới hạn có thể âm, dương hoặc bằng 0."
    },
    {
      id: 8,
      chapter: 1,
      topic: "Đặc trưng chung của mối ghép",
      question: "In a fit, the enclosing surface (hole) and the enclosed surface (shaft) always have the same:",
      options: [
        "Tolerance.",
        "Nominal size (DN = dN).",
        "Upper limit deviation.",
        "Actual size."
      ],
      answerIndex: 1,
      explanation: "Hai chi tiết lắp ghép với nhau luôn có chung kích thước danh nghĩa (DN = dN), còn dung sai, sai lệch và kích thước thực có thể khác nhau."
    },
    {
      id: 9,
      chapter: 1,
      topic: "Độ hở nhỏ nhất",
      question: "The minimum clearance of a clearance fit is calculated as:",
      options: [
        "Smin = ES − ei",
        "Smin = es − EI",
        "Smin = ei − ES",
        "Smin = EI − es"
      ],
      answerIndex: 3,
      explanation: "Độ hở nhỏ nhất bằng kích thước nhỏ nhất của lỗ trừ kích thước lớn nhất của trục: Smin = Dmin − dmax = EI − es."
    },
    {
      id: 10,
      chapter: 1,
      topic: "Dung sai lắp ghép",
      question: "The tolerance of a clearance fit (clearance tolerance) equals:",
      options: [
        "TS = TD + Td",
        "TS = Smax + Smin",
        "TS = TD − Td",
        "TS = Smax / Smin"
      ],
      answerIndex: 0,
      explanation: "Dung sai độ hở TS = Smax − Smin = (ES − ei) − (EI − es) = (ES − EI) + (es − ei) = TD + Td."
    },
    {
      id: 11,
      chapter: 1,
      topic: "Lắp trung gian khi Nm < 0",
      question: "For a transition fit, if Nm = (Nmax − Smax)/2 turns out negative, then:",
      options: [
        "The fit is an interference fit.",
        "The calculation is wrong, because Nm cannot be negative.",
        "The fit has a mean clearance Sm = (Smax − Nmax)/2.",
        "The parts cannot be assembled."
      ],
      answerIndex: 2,
      explanation: "Trong lắp trung gian, nếu Nm = (Nmax − Smax)/2 < 0 tức là Smax > Nmax, khi đó mối ghép có độ hở trung bình Sm = (Smax − Nmax)/2."
    },
    {
      id: 12,
      chapter: 1,
      topic: "Mối ghép ren theo hình dạng bề mặt",
      question: "By the shape of the mating surfaces, a threaded joint is a fit of:",
      options: [
        "Plain cylindrical surfaces.",
        "Helical surfaces with triangular or trapezoidal profiles.",
        "Flat surfaces.",
        "Gear-tooth surfaces in periodic contact."
      ],
      answerIndex: 1,
      explanation: "Theo hình dạng bề mặt tiếp xúc, mối ghép ren là lắp ghép các bề mặt xoắn ốc (helical surfaces) có prôfin tam giác hoặc hình thang."
    },

    // Chapter 2 (Q13–Q30)
    {
      id: 13,
      chapter: 2,
      topic: "Nguyên nhân sai số gia công",
      question: "The causes of errors in the machining process include:",
      options: [
        "The tolerances and deviations specified on the drawing.",
        "Machine-tool errors, elastic deformation, vibration during cutting and thermal deformation of the manufacturing system.",
        "The required accuracy grade and roughness grade of the part.",
        "The dimensioning method used on the drawing."
      ],
      answerIndex: 1,
      explanation: "Sai số gia công phát sinh từ sai số máy công cụ, dụng cụ cắt, biến dạng đàn hồi, rung động khi cắt và biến dạng nhiệt của hệ thống công nghệ."
    },
    {
      id: 14,
      chapter: 2,
      topic: "Phân loại sai số",
      question: "A fixture is made with a constant error, so every part in the batch is displaced by the same amount. This error is a:",
      options: [
        "Random error",
        "Variable systematic error",
        "Gross error",
        "Constant systematic error"
      ],
      answerIndex: 3,
      explanation: "Đồ gá sai cố định làm tất cả chi tiết dịch chuyển cùng một lượng không đổi về trị số và dấu → đây là sai số hệ thống cố định (constant systematic error)."
    },
    {
      id: 15,
      chapter: 2,
      topic: "Khoảng phân tán kích thước",
      question: "The dimensional dispersion range of a batch of machined parts is:",
      options: [
        "W = Xmax − Xmin",
        "W = Xmax + Xmin",
        "W = (Xmax + Xmin) / 2",
        "W = Xmax / Xmin"
      ],
      answerIndex: 0,
      explanation: "Khoảng phân tán kích thước W của loạt chi tiết là hiệu giữa kích thước lớn nhất và nhỏ nhất trong loạt: W = Xmax − Xmin (= 6σ theo phân bố chuẩn)."
    },
    {
      id: 16,
      chapter: 2,
      topic: "Hai bài toán nghiên cứu sai số",
      question: "When studying the dimensional errors of a batch of machined parts, two problems must be solved:",
      options: [
        "Determining the tolerance and accuracy grade of the dimension.",
        "Determining the causes of the errors and how to eliminate them.",
        "Determining the nominal size and the actual size.",
        "Determining the dispersion range W and the probability of sizes falling in each zone of that range."
      ],
      answerIndex: 3,
      explanation: "Theo giáo trình Chương 2, khi nghiên cứu sai số kích thước loạt chi tiết phải giải quyết 2 bài toán: xác định khoảng phân tán W và xác định xác suất kích thước rơi vào từng vùng trong W."
    },
    {
      id: 17,
      chapter: 2,
      topic: "Kích thước trung bình loạt",
      question: "The mean size dm of a batch of N parts is calculated as:",
      options: [
        "dm = (dmax − dmin) / 2",
        "dm = (d1 + d2 + … + dN) / N",
        "dm = dN + es",
        "dm = 6σ"
      ],
      answerIndex: 1,
      explanation: "Kích thước trung bình số học của loạt N chi tiết là dm = (d1 + d2 + … + dN) / N."
    },
    {
      id: 18,
      chapter: 2,
      topic: "Đường phân bố chuẩn (Gaussian)",
      question: "The normal (Gaussian) distribution curve of machined sizes has the following characteristic:",
      options: [
        "The farther a size is from the centre, the more frequently it occurs.",
        "It is not symmetrical about the mean size.",
        "It is symmetrical about the mean size; the closer to the centre, the higher the frequency.",
        "All sizes occur with the same frequency."
      ],
      answerIndex: 2,
      explanation: "Đường phân bố chuẩn có dạng hình chuông đối xứng qua giá trị trung bình; kích thước càng gần tâm thì tần suất xuất hiện càng cao."
    },
    {
      id: 19,
      chapter: 2,
      topic: "Xác suất trong khoảng ±σ",
      question: "The probability that a part size falls within ±σ of the mean size is:",
      options: [
        "95.44%",
        "99.73%",
        "50%",
        "68.26%"
      ],
      answerIndex: 3,
      explanation: "P(−σ..+σ) = 2 · Φ(1) = 2 × 0.3413 = 0.6826 = 68.26%. (Còn ±2σ là 95.44%, ±3σ là 99.73%)."
    },
    {
      id: 20,
      chapter: 2,
      topic: "Điều kiện không có phế phẩm",
      question: "In which case does the machining method produce no defective parts?",
      options: [
        "6σ < IT",
        "6σ > IT",
        "6σ = 2·IT",
        "σ > IT"
      ],
      answerIndex: 0,
      explanation: "Khi tâm phân bố trùng tâm dung sai và khoảng phân tán thực tế W = 6σ nhỏ hơn dung sai IT (6σ < IT), toàn bộ chi tiết nằm gọn trong miền dung sai nên không có phế phẩm."
    },
    {
      id: 21,
      chapter: 2,
      topic: "Đặc điểm dung sai hình dạng",
      question: "Form tolerances (straightness, flatness, roundness, cylindricity) have the following characteristic:",
      options: [
        "A datum is mandatory.",
        "No datum is needed.",
        "They apply only to rotating parts.",
        "They apply only to holes."
      ],
      answerIndex: 1,
      explanation: "Nhóm dung sai hình dạng (độ thẳng, độ phẳng, độ tròn, độ trụ) đánh giá bản thân yếu tố hình học nên không cần yếu tố chuẩn (no datum is needed)."
    },
    {
      id: 22,
      chapter: 2,
      topic: "Đặc điểm dung sai hướng",
      question: "Orientation tolerances (parallelism, perpendicularity, angularity) have the following characteristic:",
      options: [
        "No datum is needed.",
        "They apply only to flat surfaces.",
        "They control the orientation of a feature relative to a datum, so a datum is mandatory.",
        "They apply only to axes."
      ],
      answerIndex: 2,
      explanation: "Dung sai hướng (song song, vuông góc, nghiêng) quy định vị trí góc của một yếu tố so với yếu tố khác nên bắt buộc phải có chuẩn (datum is mandatory)."
    },
    {
      id: 23,
      chapter: 2,
      topic: "Ký hiệu GD&T",
      question: "The symbol “◎” in a tolerance frame on a drawing denotes:",
      options: [
        "Roundness.",
        "Radial runout.",
        "Cylindricity.",
        "Concentricity (coaxiality)."
      ],
      answerIndex: 3,
      explanation: "Ký hiệu ◎ (hai vòng tròn đồng tâm) biểu thị độ đồng tâm / đồng trục (Concentricity / coaxiality)."
    },
    {
      id: 24,
      chapter: 2,
      topic: "Ứng dụng dung sai độ đảo",
      question: "Runout tolerances are mainly used to control:",
      options: [
        "Parts rotating about a datum axis, such as shafts, gears and flanges.",
        "Flat plate-like parts.",
        "The positions of holes in a plate.",
        "Surface roughness."
      ],
      answerIndex: 0,
      explanation: "Dung sai độ đảo (runout) được đo khi cho chi tiết quay quanh trục chuẩn, chủ yếu dùng cho trục, bánh răng, mặt bích."
    },
    {
      id: 25,
      chapter: 2,
      topic: "Đọc bản vẽ GD&T",
      question: "Choose the option that corresponds to the statement: the straightness deviation of the generatrix of datum surface A does not exceed 0.02 mm.",
      image: "assets/q25.png",
      options: [
        "Figure a",
        "Figure b",
        "Figure c",
        "Figure d"
      ],
      answerIndex: 2,
      explanation: "Hình c có chuẩn A gắn trên bề mặt trụ ngoài và khung dung sai độ thẳng [— | 0,02] có mũi tên chỉ thẳng vào đường sinh của đúng mặt trụ A đó. (Hình a chỉ vào lỗ côn, hình b chỉ mặt đầu B, hình d dùng ký hiệu độ nghiêng ∠ 0,05)."
    },
    {
      id: 26,
      chapter: 2,
      topic: "Giải thích ký hiệu GD&T",
      question: "Interpret the tolerance symbol in the figure:",
      image: "assets/q26.png",
      options: [
        "The straightness deviation of the generatrix of cylindrical surface A must not exceed 0.05 mm.",
        "The straightness of the generatrix of cylindrical surface B must not exceed 0.05 µm.",
        "The permissible flatness error of the generatrix of cylindrical surface B is 0.05 mm.",
        "The flatness deviation of the generatrix of cylindrical surface A must not exceed 0.05 µm."
      ],
      answerIndex: 0,
      explanation: "Khung [— | 0,05] là độ thẳng (không phải độ phẳng), mũi tên chỉ vào đường sinh mặt trụ A (B là mặt đầu), và giá trị dung sai trên bản vẽ luôn tính bằng mm."
    },
    {
      id: 27,
      chapter: 2,
      topic: "Quy tắc ghi khung dung sai",
      question: "Choose the correctly specified symbol:",
      image: "assets/q27.png",
      options: [
        "Figure a",
        "Figure b",
        "Figure c",
        "Figure d"
      ],
      answerIndex: 0,
      explanation: "Hình a ghi đúng thứ tự khung chuẩn [Ký hiệu | Giá trị 0,02 | Chuẩn A], với chuẩn A đặt trên lỗ trong và mũi tên dung sai chỉ vào mặt trụ ngoài. (Hình b đảo lộn ô A và 0,02; hình c tự quy chiếu chuẩn B trên chính mặt được gán dung sai; hình d ghi AB thiếu gạch nối)."
    },
    {
      id: 28,
      chapter: 2,
      topic: "Chiều dài chuẩn độ nhám",
      question: "Surface roughness is evaluated within:",
      options: [
        "The whole length of the part.",
        "The sampling length l.",
        "Any single point on the surface.",
        "The perimeter of a cross-section."
      ],
      answerIndex: 1,
      explanation: "Độ nhám bề mặt được đánh giá trong phạm vi chiều dài chuẩn l (sampling length l, mặc định thường là 0.8 mm) để tách khỏi sai lệch hình dạng vĩ mô và độ sóng."
    },
    {
      id: 29,
      chapter: 2,
      topic: "Đơn vị độ nhám Ra, Rz",
      question: "The unit of the roughness parameters Ra and Rz is:",
      options: [
        "mm",
        "cm",
        "µm",
        "nm"
      ],
      answerIndex: 2,
      explanation: "Hai thông số độ nhám phổ biến Ra và Rz đều được tính bằng micrômét (µm)."
    },
    {
      id: 30,
      chapter: 2,
      topic: "Biến chuẩn hóa Laplace z",
      question: "When calculating the probability that a part size falls within (x1 to x2) using P = Φ(z2) − Φ(z1), the value z is found from:",
      options: [
        "z = σ/x",
        "z = x/σ, where x is the deviation from the mean size",
        "z = x·σ",
        "z = x/(6σ)"
      ],
      answerIndex: 1,
      explanation: "Khi tra bảng hàm Laplace Φ(z), biến chuẩn hóa được tính bằng z = x/σ, trong đó x = d − dm là độ lệch so với kích thước trung bình."
    },

    // Chapter 3 (Q31–Q47)
    {
      id: 31,
      chapter: 3,
      topic: "Số cấp chính xác TCVN 2244-99",
      question: "According to TCVN 2244-99, dimensional accuracy is divided into:",
      options: [
        "12 grades",
        "14 grades",
        "18 grades",
        "20 grades"
      ],
      answerIndex: 3,
      explanation: "TCVN 2244-99 chia độ chính xác kích thước thành 20 cấp chính xác: IT01, IT0, IT1, IT2, …, IT18."
    },
    {
      id: 32,
      chapter: 3,
      topic: "Phạm vi ứng dụng IT7 – IT8",
      question: "Tolerance grades IT7 and IT8 are commonly used in:",
      options: [
        "Master gauges and measuring instruments.",
        "General mechanical engineering.",
        "Non-fitting dimensions.",
        "High-precision mechanical engineering."
      ],
      answerIndex: 1,
      explanation: "Cấp IT7 và IT8 là các cấp dung sai thông dụng nhất trong ngành chế tạo máy thông thường (general mechanical engineering)."
    },
    {
      id: 33,
      chapter: 3,
      topic: "Khi nào chọn hệ trục cơ bản",
      question: "The shaft-basis system is chosen when:",
      options: [
        "Any ordinary plain cylindrical fit is required.",
        "The hole is a purchased standard part.",
        "One shaft mates with several holes with different fit characteristics, or the shaft is a standard part.",
        "The fit has low accuracy requirements."
      ],
      answerIndex: 2,
      explanation: "Hệ thống trục cơ bản (h) được chọn khi một trục lắp với nhiều lỗ có đặc tính lắp khác nhau (như trục truyền, thanh chốt), hoặc trục là chi tiết tiêu chuẩn (vòng ngoài ổ lăn, then bằng)."
    },
    {
      id: 34,
      chapter: 3,
      topic: "Đọc ký hiệu lắp ghép",
      question: "In the fit designation Ø40 H7/f7 on an assembly drawing, the numerator H7 is:",
      options: [
        "The tolerance zone of the hole.",
        "The tolerance zone of the shaft.",
        "The accuracy grade of the fit.",
        "The fundamental deviation of the shaft."
      ],
      answerIndex: 0,
      explanation: "Trong ký hiệu phân số H7/f7 trên bản vẽ lắp, tử số (chữ IN HOA H7) luôn chỉ miền dung sai của lỗ, còn mẫu số (chữ thường f7) là miền dung sai của trục."
    },
    {
      id: 35,
      chapter: 3,
      topic: "Nhóm lắp chặt hệ lỗ cơ bản",
      question: "In the hole-basis system, the group of interference fits consists of the fits:",
      options: [
        "H/a to H/h",
        "H/js to H/n",
        "H/p to H/z",
        "H/a to H/z"
      ],
      answerIndex: 2,
      explanation: "Trong hệ lỗ cơ bản: H/a..H/h là lắp lỏng; H/js..H/n là lắp trung gian; H/p..H/z (p đến zc) là lắp chặt (interference fits)."
    },
    {
      id: 36,
      chapter: 3,
      topic: "Nhận dạng nhóm lắp ghép Ø10 H7/f7",
      question: "Which group of fits does the fit Ø10 H7/f7 belong to?",
      options: [
        "Clearance fit in the hole-basis system",
        "Interference fit in the hole-basis system",
        "Transition fit in the hole-basis system",
        "Transition fit in the shaft-basis system"
      ],
      answerIndex: 0,
      explanation: "Lỗ cơ bản là H7; trục f nằm trong đoạn a..h → đây là lắp lỏng trong hệ thống lỗ cơ bản (Clearance fit in the hole-basis system)."
    },
    {
      id: 37,
      chapter: 3,
      topic: "Nhận dạng nhóm lắp ghép Ø30 H6/n5",
      question: "Which group of fits does the fit Ø30 H6/n5 belong to?",
      options: [
        "Transition fit in the hole-basis system",
        "Interference fit in the hole-basis system",
        "Clearance fit in the hole-basis system",
        "Transition fit in the shaft-basis system"
      ],
      answerIndex: 0,
      explanation: "Lỗ cơ bản là H6; trục n nằm trong nhóm js..n → đây là lắp trung gian trong hệ thống lỗ cơ bản (Transition fit in the hole-basis system)."
    },
    {
      id: 38,
      chapter: 3,
      topic: "Chọn lắp ghép cố định phổ biến",
      question: "The transition fit most commonly used for fixed joints such as gears, pulleys and flywheels on shafts (Nm ≈ 1 to 5 µm) is:",
      options: [
        "H7/n6",
        "H7/js6",
        "H7/f7",
        "H7/k6"
      ],
      answerIndex: 3,
      explanation: "Lắp trung gian H7/k6 (có Nm ≈ 1 ÷ 5 µm) được dùng phổ biến nhất để lắp cố định bánh răng, puly, bánh đà lên trục (kết hợp với then)."
    },
    {
      id: 39,
      chapter: 3,
      topic: "Tra bảng tính độ dôi Ø50 H6/p7",
      question: "Determine the limit interferences of the fit Ø50 H6/p7.",
      options: [
        "Nmax = 51 µm; Nmin = 10 µm",
        "Nmax = 62 µm; Nmin = 16 µm",
        "Nmax = 62 µm; Nmin = 13 µm",
        "Nmax = 51 µm; Nmin = 7 µm"
      ],
      answerIndex: 0,
      explanation: "Tra TCVN 2244-99 cho đoạn 40–50 mm: IT6 = 16 µm, IT7 = 25 µm. Do đó H6: EI=0, ES=+16 µm; trục p7 có ei=+26 µm, es = 26+25 = +51 µm. Vậy Nmax = es − EI = 51 − 0 = 51 µm; Nmin = ei − ES = 26 − 16 = 10 µm.",
      lectureMatch: {
        status: "same",
        badge: "📚 Giống Lecture • Ch.3 (1st) Slide 29–30",
        detail: "Cùng dạng tra bảng tìm sai lệch giới hạn & tính độ dôi giới hạn với Question 1 (Ø40 H7/f7, Ch.3 1st – Slide 29–30) và ví dụ Ch.1 (Slide 37)."
      }
    },
    {
      id: 40,
      chapter: 3,
      topic: "Tra bảng tính độ hở Ø180 G7/h7",
      question: "Determine the limit clearances of the fit Ø180 G7/h7.",
      options: [
        "Smax = 94 µm; Smin = 14 µm",
        "Smax = 84 µm; Smin = 15 µm",
        "Smax = 100 µm; Smin = 14 µm",
        "Smax = 86 µm; Smin = 15 µm"
      ],
      answerIndex: 0,
      explanation: "Tra TCVN 2244-99 cho đoạn 160–180 mm: IT7 = 40 µm. Lỗ G7: EI = +14 µm, ES = 14+40 = +54 µm; trục h7: es = 0, ei = −40 µm. Vậy Smax = ES − ei = 54 − (−40) = 94 µm; Smin = EI − es = 14 − 0 = 14 µm.",
      lectureMatch: {
        status: "same",
        badge: "📚 Giống Lecture • Ch.3 (1st) Slide 29–30",
        detail: "Cùng dạng tra bảng tìm sai lệch giới hạn & tính độ hở giới hạn với Question 1 (Ø40 H7/f7, Ch.3 1st – Slide 29–30) và ví dụ Ch.1 (Slide 33)."
      }
    },
    {
      id: 41,
      chapter: 3,
      topic: "Hệ thống lắp ghép vòng ngoài ổ lăn",
      question: "The fit between the outer ring of a rolling bearing and the housing bore is made in the:",
      options: [
        "Shaft-basis system.",
        "Hole-basis system.",
        "Any system.",
        "Heavy interference fit."
      ],
      answerIndex: 0,
      explanation: "Ổ lăn là chi tiết tiêu chuẩn: vòng ngoài (mặt trụ ngoài D) lắp với lỗ vỏ hộp theo hệ thống trục cơ bản; còn vòng trong (lỗ d) lắp với trục theo hệ thống lỗ cơ bản."
    },
    {
      id: 42,
      chapter: 3,
      topic: "Vị trí miền dung sai ổ lăn",
      question: "The tolerance zones of the bore diameter d and outer diameter D of a rolling bearing lie:",
      options: [
        "On the positive side of the nominal size.",
        "Symmetrically about the nominal size.",
        "On the negative side of the nominal size.",
        "Depending on the accuracy class of the bearing."
      ],
      answerIndex: 2,
      explanation: "Đặc biệt so với lỗ H thông thường, cả đường kính trong d và đường kính ngoài D của ổ lăn đều có miền dung sai nằm về phía âm của kích thước danh nghĩa (ES = 0 và es = 0)."
    },
    {
      id: 43,
      chapter: 3,
      topic: "Đọc ký hiệu đường kính trong ổ lăn",
      question: "A rolling bearing is designated 150212. The bore diameter of its inner ring is:",
      options: [
        "12 mm",
        "60 mm",
        "15 mm",
        "50 mm"
      ],
      answerIndex: 1,
      explanation: "Theo TCVN 3776-83 đọc từ phải sang trái, hai chữ số cuối là 12 (≥ 04) nên đường kính trong d = 12 × 5 = 60 mm.",
      lectureMatch: {
        status: "exact",
        badge: "🎯 Trùng mã Lecture • Ch.3 (1st) Slide 42",
        detail: "Trùng chính xác ký hiệu ổ lăn 150212 với Example trong Chapter 3 (1st) – Slide 42."
      }
    },
    {
      id: 44,
      chapter: 3,
      topic: "Chọn lắp ghép ổ lăn chịu tải cục bộ",
      question: "A bearing ring under local loading (a radial force of constant direction and magnitude acting on a small portion of the raceway) should be fitted with:",
      options: [
        "A heavy interference fit.",
        "A clearance fit.",
        "A light interference fit.",
        "A transition fit with a large mean interference."
      ],
      answerIndex: 1,
      explanation: "Vòng chịu tải cục bộ luôn chỉ chịu lực trên một vùng nhỏ rãnh lăn nên cần chọn lắp lỏng (clearance fit) để vòng có thể xoay chậm từng chút dưới rung động, giúp mòn đều chu vi rãnh lăn."
    },
    {
      id: 45,
      chapter: 3,
      topic: "Mối ghép then bằng",
      question: "In a parallel key joint, the main fitting dimension is:",
      options: [
        "The key height h.",
        "The key length l.",
        "The key width b, fitted in the shaft-basis system.",
        "The shaft diameter d."
      ],
      answerIndex: 2,
      explanation: "Theo TCVN 2261-77, trong mối ghép then bằng, bề mặt lắp ghép chính là hai mặt bên chiều rộng then b và cả rãnh trục lẫn rãnh bạc đều lắp theo hệ thống trục cơ bản."
    },
    {
      id: 46,
      chapter: 3,
      topic: "Đồng tâm mối ghép then hoa",
      question: "How many centering methods are there for spline joints?",
      options: [
        "1 method: on the outer diameter D.",
        "2 methods: on D and on d.",
        "4 methods.",
        "3 methods: on D, on d and on the side faces b."
      ],
      answerIndex: 3,
      explanation: "Mối ghép then hoa có 3 phương pháp đồng tâm: đồng tâm theo đường kính ngoài D, theo đường kính trong d, và theo các mặt bên b."
    },
    {
      id: 47,
      chapter: 3,
      topic: "Ký hiệu ren nhiều đầu mối",
      question: "A thread designated M30×3(P1) is:",
      options: [
        "A single-start thread, pitch 3 mm, tolerance grade 1.",
        "A left-hand thread, diameter 30 mm, pitch 1 mm.",
        "A multi-start thread with lead 3 mm and pitch 1 mm, i.e. 3 starts.",
        "A trapezoidal thread, diameter 30 mm, pitch 3 mm."
      ],
      answerIndex: 2,
      explanation: "M30×3(P1) là ký hiệu ren hệ mét nhiều đầu mối: đường kính danh nghĩa 30 mm, bước xoắn (lead) Ph = 3 mm, bước ren (pitch) P = 1 mm ⇒ số đầu mối n = 3/1 = 3."
    },

    // Chapter 4 (Q48–Q50)
    {
      id: 48,
      chapter: 4,
      topic: "Yêu cầu bánh răng tốc độ cao",
      question: "High-speed gear drives (automobile gearboxes, aircraft engines) mainly require:",
      options: [
        "Kinematic accuracy.",
        "Smooth (quiet) operation.",
        "Tooth-contact accuracy.",
        "The largest backlash."
      ],
      answerIndex: 1,
      explanation: "Truyền động bánh răng tốc độ cao (hộp số ô tô, động cơ máy bay) yêu cầu quan trọng nhất là độ làm việc êm (smooth/quiet operation) để giảm va đập, rung động và tiếng ồn."
    },
    {
      id: 49,
      chapter: 4,
      topic: "Cấp chính xác bánh răng TCVN 1067-84",
      question: "According to TCVN 1067-84, the manufacturing accuracy of gears is specified in:",
      options: [
        "20 grades, grade 1 being the least accurate.",
        "12 grades, grade 12 being the most accurate.",
        "12 grades, grade 1 being the most accurate.",
        "14 grades, grade 14 being the most accurate."
      ],
      answerIndex: 2,
      explanation: "TCVN 1067-84 quy định 12 cấp chính xác cho bánh răng (từ 1 đến 12), trong đó cấp 1 là chính xác nhất và cấp 12 là thô nhất."
    },
    {
      id: 50,
      chapter: 4,
      topic: "Đọc ký hiệu bánh răng 7-8-8B",
      question: "The gear accuracy designation “7 − 8 − 8B” means:",
      options: [
        "Smooth-operation grade 7, kinematic grade 8, contact grade 8, backlash type B.",
        "Contact grade 7, smooth-operation grade 8, kinematic grade 8, backlash tolerance b.",
        "Overall accuracy grade 7, roughness grade 8, backlash type B.",
        "Kinematic grade 7, smooth-operation grade 8, contact grade 8, backlash type B."
      ],
      answerIndex: 3,
      explanation: "Thứ tự đọc ký hiệu từ trái sang phải: [Động học] − [Làm việc êm] − [Tiếp xúc][Dạng khe hở]. Do đó 7 − 8 − 8B là: động học cấp 7, làm việc êm cấp 8, tiếp xúc mặt răng cấp 8, dạng khe hở mặt bên B.",
      lectureMatch: {
        status: "exact",
        badge: "🎯 Trùng ký hiệu Lecture • Ch.4 Slide 29",
        detail: "Trùng chính xác ký hiệu 7–8–8B.TCVN 1067-84 tại Chapter 4 – Slide 29 (Slide 31–36 có thêm Example 1 & Practice A chọn cấp chính xác)."
      }
    },

    // Chapter 5 (Q51–Q62)
    {
      id: 51,
      chapter: 5,
      topic: "Định nghĩa chuỗi kích thước",
      question: "A dimensional chain is:",
      options: [
        "A set of dimensions of one or more parts that follow one another and form a closed loop.",
        "The set of all dimensions on a part drawing.",
        "The standard series of nominal sizes.",
        "A set of dimensions with the same accuracy grade."
      ],
      answerIndex: 0,
      explanation: "Chuỗi kích thước là tập hợp các kích thước của một hoặc nhiều chi tiết nối tiếp nhau tạo thành một vòng khép kín."
    },
    {
      id: 52,
      chapter: 5,
      topic: "Nhận diện chuỗi kích thước chi tiết",
      question: "Which figure shows a part dimensional chain?",
      image: "assets/q52.png",
      options: [
        "Figure a",
        "Figure b",
        "Figure c",
        "Figure d"
      ],
      answerIndex: 0,
      explanation: "Hình a biểu diễn đầy đủ một vòng khép kín các kích thước A1, A2, A3, A4, A5 trên cùng một chi tiết trục bậc (chuỗi kích thước chi tiết). Hình b là chuỗi lắp ghép trên máy tiện; hình c bị hở vòng (thiếu A5); hình d là chuỗi kích thước góc."
    },
    {
      id: 53,
      chapter: 5,
      topic: "Định nghĩa khâu giảm",
      question: "A decreasing link in a dimensional chain is a component link that:",
      options: [
        "Makes the closing link increase when it increases.",
        "Depends on the other links.",
        "Has the smallest nominal size.",
        "Makes the closing link decrease when it increases, and vice versa."
      ],
      answerIndex: 3,
      explanation: "Khâu giảm là khâu thành phần mà khi kích thước của nó tăng lên thì khâu khép kín giảm đi (và ngược lại)."
    },
    {
      id: 54,
      chapter: 5,
      topic: "Xác định khâu tăng/giảm trên hình",
      question: "Given the part dimensional chain shown in the figure, where A1, A2, A3, A4 are the component links. Which statement is correct?",
      image: "assets/q54.png",
      options: [
        "A4 is an increasing component link.",
        "A5 is an increasing component link.",
        "A5 is a decreasing component link.",
        "A1 is an increasing component link."
      ],
      answerIndex: 0,
      explanation: "Đề bài cho A1, A2, A3, A4 là các khâu thành phần ⇒ A5 là khâu khép kín (A5 = A4 − A1 − A2 − A3). Do đó A4 là khâu tăng (tăng A4 làm tăng A5), còn A1, A2, A3 là các khâu giảm."
    },
    {
      id: 55,
      chapter: 5,
      topic: "Kích thước danh nghĩa khâu khép kín",
      question: "The nominal size of the closing link in a linear dimensional chain is:",
      options: [
        "AΣ = ΣAinc + ΣAdec",
        "AΣ = ΣAinc − ΣAdec",
        "AΣ = ΣAdec − ΣAinc",
        "AΣ = ΣAi / n"
      ],
      answerIndex: 1,
      explanation: "Kích thước danh nghĩa của khâu khép kín trong chuỗi thẳng bằng tổng kích thước các khâu tăng trừ tổng kích thước các khâu giảm: AΣ = ΣAinc − ΣAdec."
    },
    {
      id: 56,
      chapter: 5,
      topic: "Dung sai khâu khép kín",
      question: "The tolerance of the closing link in a linear dimensional chain (maximum–minimum method) equals:",
      options: [
        "The tolerance of the largest component link.",
        "The difference between the tolerances of the increasing and decreasing links.",
        "The sum of the tolerances of all component links.",
        "The mean of the tolerances of the component links."
      ],
      answerIndex: 2,
      explanation: "Theo phương pháp đổi lẫn hoàn toàn (cực đại – cực tiểu), dung sai khâu khép kín bằng tổng dung sai của tất cả các khâu thành phần: TΣ = ΣTi."
    },
    {
      id: 57,
      chapter: 5,
      topic: "Ứng dụng bài toán nghịch",
      question: "The inverse problem of a dimensional chain is typically used to:",
      options: [
        "Verify calculation results or assembly requirements.",
        "Calculate the datum error of a machined dimension.",
        "Determine the accuracy of machine parts from the technical requirements of the machine; convert design dimensions into manufacturing dimensions.",
        "Determine the machining sequence of the surfaces."
      ],
      answerIndex: 2,
      explanation: "Bài toán nghịch dùng để tính dung sai chế tạo cho các khâu thành phần từ yêu cầu kỹ thuật của máy, hoặc chuyển đổi kích thước thiết kế sang kích thước công nghệ."
    },
    {
      id: 58,
      chapter: 5,
      topic: "Hệ số chính xác trung bình am",
      question: "When solving the inverse problem by the common accuracy grade method, the mean accuracy coefficient is calculated as:",
      options: [
        "am = TΣ / Σi",
        "am = Σi / TΣ",
        "am = TΣ · Σi",
        "am = TΣ / n"
      ],
      answerIndex: 0,
      explanation: "Công thức xác định hệ số chính xác trung bình am trong phương pháp cùng cấp chính xác là am = TΣ / Σi."
    },
    {
      id: 59,
      chapter: 5,
      topic: "Số lượng khâu khép kín",
      question: "How many closing links does each dimensional chain have?",
      options: [
        "Two.",
        "As many as the decreasing links.",
        "Several, depending on the machining sequence.",
        "Only one."
      ],
      answerIndex: 3,
      explanation: "Mỗi chuỗi kích thước chỉ có duy nhất một khâu khép kín (Only one)."
    },
    {
      id: 60,
      chapter: 5,
      topic: "Phân loại chuỗi theo kết cấu",
      question: "By structure, dimensional chains are classified into:",
      options: [
        "Part dimensional chains and assembly dimensional chains.",
        "Linear, planar and spatial dimensional chains.",
        "Direct chains and inverse chains.",
        "Chains with increasing links and chains with decreasing links."
      ],
      answerIndex: 0,
      explanation: "Phân loại theo kết cấu gồm chuỗi kích thước chi tiết và chuỗi kích thước lắp ghép. (Còn thẳng/phẳng/không gian là phân loại theo vị trí tương quan)."
    },
    {
      id: 61,
      chapter: 5,
      topic: "Sai lệch giới hạn trên của khâu khép kín",
      question: "The upper limit deviation of the closing link in a linear dimensional chain is calculated as:",
      options: [
        "ESΣ = ΣESinc − ΣESdec",
        "ESΣ = ΣESinc − ΣEIdec",
        "ESΣ = ΣEIinc − ΣESdec",
        "ESΣ = ΣESinc + ΣEIdec"
      ],
      answerIndex: 1,
      explanation: "Để khâu khép kín đạt giá trị lớn nhất, khâu tăng lấy ES và khâu giảm lấy EI: ESΣ = ΣESinc − ΣEIdec."
    },
    {
      id: 62,
      chapter: 5,
      topic: "Tính toán bài toán thuận chuỗi kích thước",
      question: "A dimensional chain consists of the increasing link A1 = 80^{+0.10}_{0} and two decreasing links A2 = 30^{+0.05}_{−0.05}, A3 = 20^{0}_{−0.10}. The closing link AΣ is:",
      options: [
        "AΣ = 30^{+0.15}_{−0.15}",
        "AΣ = 30^{+0.05}_{−0.25}",
        "AΣ = 30^{+0.25}_{−0.05}",
        "AΣ = 130^{+0.25}_{−0.05}"
      ],
      answerIndex: 2,
      explanation: "AΣ = 80 − (30 + 20) = 30 mm. ESΣ = 0.10 − (−0.05 + (−0.10)) = +0.25 mm. EIΣ = 0 − (0.05 + 0) = −0.05 mm. Vậy AΣ = 30^{+0.25}_{−0.05}.",
      lectureMatch: {
        status: "same",
        badge: "📚 Giống Lecture • Ch.5 Slide 21–24, 33",
        detail: "Cùng dạng bài toán thuận chuỗi kích thước thẳng với Example 1 (Slide 21–24) và Exercise 1 (Slide 33) trong Chapter 5."
      }
    },

    // Chapter 6 (Q63–Q65)
    {
      id: 63,
      chapter: 6,
      topic: "Nguyên tắc ghi kích thước bản vẽ",
      question: "According to the basic dimensioning principles, dimensions (with tolerances) must be given for:",
      options: [
        "Only the overall dimensions of the part.",
        "The mating surfaces and the functional dimensions of the part.",
        "Only the dimensions that are easy to measure.",
        "All dimensions with the same tolerance."
      ],
      answerIndex: 1,
      explanation: "Theo nguyên tắc cơ bản của ghi kích thước, phải ghi kích thước kèm dung sai cho các bề mặt lắp ghép (mating surfaces) và các kích thước chức năng (functional dimensions) của chi tiết."
    },
    {
      id: 64,
      chapter: 6,
      topic: "Nhược điểm ghi kích thước theo chuẩn chung",
      question: "The disadvantage of datum (parallel) dimensioning is that:",
      options: [
        "The tolerance of the single closing link is very large.",
        "The dimensions cannot be inspected.",
        "Each dimension must use a different datum.",
        "There are many chains and many closing links, and the tolerance of some closing links may exceed the requirement."
      ],
      answerIndex: 3,
      explanation: "Ghi kích thước theo phương pháp song song (cùng 1 chuẩn) tạo ra nhiều chuỗi kích thước và nhiều khâu khép kín khác nhau, khiến dung sai của một số khâu khép kín có thể vượt quá yêu cầu."
    },
    {
      id: 65,
      chapter: 6,
      topic: "Đặc điểm phép đo gián tiếp",
      question: "Indirect measurement has the following characteristic:",
      options: [
        "The measured quantity is itself the quantity to be determined.",
        "There is no measuring force between the measuring tip and the part.",
        "The reading is the deviation from the master used when setting “0”.",
        "The measured quantities have a functional relationship with the quantity to be determined; the more complex the relationship, the lower the accuracy."
      ],
      answerIndex: 3,
      explanation: "Trong đo gián tiếp, đại lượng cần xác định được tính thông qua quan hệ hàm số với các đại lượng đo trực tiếp; quan hệ hàm số càng phức tạp thì sai số tích lũy càng lớn (độ chính xác càng thấp)."
    }
  ],

  partBSolutions: [
    {
      id: 1,
      chapter: 3,
      title: "Exercise 1: Mối ghép trụ trơn Ø45 H8/e8",
      lectureMatch: {
        status: "same",
        badge: "📚 Giống Lecture • Ch.3 (1st) Slide 29–30",
        detail: "Giống hoàn toàn dạng bài với Question 1 (Ø40 H7/f7) ở Chapter 3 (1st) – Slide 29–30, và ví dụ tính độ hở/độ dôi ở Chapter 1 – Slide 33, 37."
      },
      statement: "A plain cylindrical fit is designated as Ø45 H8/e8. Required: a) Look up the limit deviations, and calculate the limits of size and the tolerances of the hole and the shaft. b) Draw the tolerance zone diagram; state the group of fit and the system of fits. c) Calculate the maximum clearance, minimum clearance, mean clearance and the fit tolerance.",
      diagramType: "fit_ex1",
      steps: [
        {
          heading: "a) Tra bảng sai lệch giới hạn, tính kích thước giới hạn & dung sai",
          items: [
            "Kích thước danh nghĩa <code>DN = dN = 45 mm</code> (khoảng <strong>&gt; 30 đến 50 mm</strong>). Tra TCVN 2244-99 (Bảng 3.0): <code>IT8 = 39 µm</code>.",
            "<strong>Lỗ Ø45 H8 (Bảng 3.3):</strong> <code>EI = 0 µm</code>, <code>ES = +39 µm = +0.039 mm</code> ⇒ <code>Dmax = 45.039 mm</code>, <code>Dmin = 45.000 mm</code>, dung sai <code>TD = ES − EI = 39 µm = 0.039 mm</code>.",
            "<strong>Trục Ø45 e8 (Bảng 3.1):</strong> <code>es = −50 µm = −0.050 mm</code>, <code>ei = es − IT8 = −50 − 39 = −89 µm = −0.089 mm</code> ⇒ <code>dmax = 44.950 mm</code>, <code>dmin = 44.911 mm</code>, dung sai <code>Td = es − ei = 39 µm = 0.039 mm</code>."
          ]
        },
        {
          heading: "b) Nhóm lắp ghép, hệ thống lắp ghép & Biểu đồ miền dung sai",
          items: [
            "Vì miền dung sai lỗ <code>H8</code> (<code>0..+39 µm</code>) nằm hoàn toàn phía trên miền dung sai trục <code>e8</code> (<code>−89..−50 µm</code>), hay <code>Dmin = 45.000 &gt; dmax = 44.950</code> ⇒ đây là <strong>lắp lỏng (clearance fit)</strong>.",
            "Lỗ có sai lệch cơ bản là <code>H</code> (<code>EI = 0</code>) ⇒ lắp ghép thuộc <strong>hệ thống lỗ cơ bản (hole-basis system)</strong>."
          ]
        },
        {
          heading: "c) Độ hở giới hạn, độ hở trung bình và dung sai lắp ghép",
          items: [
            "<code>Smax = ES − ei = 39 − (−89) = 128 µm = 0.128 mm</code>",
            "<code>Smin = EI − es = 0 − (−50) = 50 µm = 0.050 mm</code>",
            "<code>Sm = (Smax + Smin) / 2 = (128 + 50) / 2 = 89 µm = 0.089 mm</code>",
            "<code>TS = Smax − Smin = TD + Td = 39 + 39 = 78 µm = 0.078 mm</code>"
          ]
        }
      ],
      finalAnswer: "Lỗ Ø45^{+0.039}_{0}, Trục Ø45^{-0.050}_{-0.089} • Lắp lỏng hệ lỗ cơ bản • Smax = 128 µm, Smin = 50 µm, Sm = 89 µm, TS = 78 µm.",
      stepsEn: [
        {
          heading: "a) Limit deviations, limits of size and tolerances",
          items: [
            "Nominal diameter: <code>DN = dN = 45 mm</code> (size range <strong>&gt; 30 to 50 mm</strong>). From TCVN 2244-99 (Table 3.0): <code>IT8 = 39 µm</code>.",
            "<strong>Hole Ø45 H8 (Table 3.3):</strong> <code>EI = 0 µm</code>, <code>ES = +39 µm = +0.039 mm</code> ⇒ <code>Dmax = 45 + 0.039 = 45.039 mm</code>, <code>Dmin = 45.000 mm</code>, tolerance <code>TD = ES − EI = 39 µm = 0.039 mm</code>.",
            "<strong>Shaft Ø45 e8 (Table 3.1):</strong> <code>es = −50 µm = −0.050 mm</code>, <code>ei = es − IT8 = −50 − 39 = −89 µm = −0.089 mm</code> ⇒ <code>dmax = 45 − 0.050 = 44.950 mm</code>, <code>dmin = 45 − 0.089 = 44.911 mm</code>, tolerance <code>Td = es − ei = 39 µm = 0.039 mm</code>."
          ]
        },
        {
          heading: "b) Tolerance zone diagram, group of fit and system of fits",
          items: [
            "Since the hole tolerance zone <code>H8</code> (<code>0 to +39 µm</code>) lies completely above the shaft tolerance zone <code>e8</code> (<code>−89 to −50 µm</code>), i.e., <code>Dmin = 45.000 mm &gt; dmax = 44.950 mm</code> ⇒ this is a <strong>clearance fit</strong>.",
            "The hole has fundamental deviation <code>H</code> (<code>EI = 0</code>) ⇒ the fit belongs to the <strong>hole-basis system</strong>."
          ]
        },
        {
          heading: "c) Limit clearances, mean clearance and fit tolerance",
          items: [
            "Maximum clearance: <code>Smax = ES − ei = 39 − (−89) = 128 µm = 0.128 mm</code>.",
            "Minimum clearance: <code>Smin = EI − es = 0 − (−50) = 50 µm = 0.050 mm</code>.",
            "Mean clearance: <code>Sm = (Smax + Smin) / 2 = (128 + 50) / 2 = 89 µm = 0.089 mm</code>.",
            "Fit tolerance: <code>TS = Smax − Smin = TD + Td = 39 + 39 = 78 µm = 0.078 mm</code>."
          ]
        }
      ],
      finalAnswerEn: "Hole Ø45^{+0.039}_{0} mm, Shaft Ø45^{-0.050}_{-0.089} mm • Clearance fit in hole-basis system • Smax = 128 µm, Smin = 50 µm, Sm = 89 µm, TS = 78 µm."
    },
    {
      id: 2,
      chapter: 3,
      title: "Exercise 2: Tìm sai lệch & ký hiệu lắp ghép tiêu chuẩn (DN = 60 mm)",
      lectureMatch: {
        status: "same",
        badge: "📚 Giống Lecture • Ch.1 Slide 43–45 & Ch.3",
        detail: "Giống trực tiếp Exercise 1–3 (Chapter 1 – Slide 43–45), Question 2 (Chapter 3 1st – Slide 31) và Example (Chapter 3 2nd – Slide 10); đề ôn tập chỉ hỏi thêm ý c tra bảng chọn ký hiệu lắp ghép chuẩn."
      },
      statement: "A hole-basis fit has DN = dN = 60 mm, TD = 30 µm, Td = 19 µm and a maximum clearance Smax = 79 µm. Required: a) Determine the limit deviations and the limits of size of the hole and the shaft. b) Draw the tolerance zone diagram and state the group of fit; calculate Smin and the fit tolerance. c) Using the tables, state the corresponding standard fit designation.",
      diagramType: "fit_ex2",
      steps: [
        {
          heading: "a) Xác định sai lệch giới hạn và kích thước giới hạn",
          items: [
            "Lắp ghép thuộc <strong>hệ thống lỗ cơ bản (H)</strong> ⇒ lỗ có <code>EI = 0 µm</code>, <code>ES = +TD = +30 µm = +0.030 mm</code>.",
            "Kích thước giới hạn lỗ: <code>Dmax = 60.030 mm</code>, <code>Dmin = 60.000 mm</code>.",
            "Từ <code>Smax = ES − ei ⇒ ei = ES − Smax = 30 − 79 = −49 µm = −0.049 mm</code>.",
            "<code>es = ei + Td = −49 + 19 = −30 µm = −0.030 mm</code>.",
            "Kích thước giới hạn trục: <code>dmax = 60 − 0.030 = 59.970 mm</code>, <code>dmin = 60 − 0.049 = 59.951 mm</code>."
          ]
        },
        {
          heading: "b) Nhóm lắp ghép, Smin và dung sai lắp ghép",
          items: [
            "<code>Smin = EI − es = 0 − (−30) = +30 µm = 0.030 mm &gt; 0</code> ⇒ mối ghép thuộc nhóm <strong>lắp lỏng (clearance fit)</strong>.",
            "Dung sai lắp ghép: <code>TS = TD + Td = 30 + 19 = 49 µm</code> (kiểm tra: <code>79 − 30 = 49 µm</code>); <code>Sm = (79 + 30)/2 = 54.5 µm</code>."
          ]
        },
        {
          heading: "c) Tra bảng xác định ký hiệu lắp ghép tiêu chuẩn",
          items: [
            "Trong khoảng kích thước <strong>&gt; 50 đến 80 mm</strong> (Bảng 3.0): <code>TD = 30 µm</code> ứng với <code>IT7</code>, <code>Td = 19 µm</code> ứng với <code>IT6</code>.",
            "Tra Bảng 3.1 (đoạn 50–65 mm): trục có sai lệch trên <code>es = −30 µm</code> là miền <code>f</code>.",
            "Vậy ký hiệu lắp ghép tiêu chuẩn là: <strong>Ø60 H7/f6</strong>."
          ]
        }
      ],
      finalAnswer: "ES=+30 µm, EI=0; es=−30 µm, ei=−49 µm • Lắp lỏng (Smin = 30 µm, TS = 49 µm) • Ký hiệu: Ø60 H7/f6.",
      stepsEn: [
        {
          heading: "a) Limit deviations and limits of size",
          items: [
            "The fit is in the <strong>hole-basis system (H)</strong> ⇒ <code>EI = 0 µm</code>, <code>ES = +TD = +30 µm = +0.030 mm</code>.",
            "Limits of size of the hole: <code>Dmax = 60 + 0.030 = 60.030 mm</code>, <code>Dmin = 60.000 mm</code>.",
            "From <code>Smax = ES − ei ⇒ ei = ES − Smax = 30 − 79 = −49 µm = −0.049 mm</code>.",
            "Upper deviation of the shaft: <code>es = ei + Td = −49 + 19 = −30 µm = −0.030 mm</code>.",
            "Limits of size of the shaft: <code>dmax = 60 − 0.030 = 59.970 mm</code>, <code>dmin = 60 − 0.049 = 59.951 mm</code>."
          ]
        },
        {
          heading: "b) Group of fit, minimum clearance and fit tolerance",
          items: [
            "Minimum clearance: <code>Smin = EI − es = 0 − (−30) = +30 µm = 0.030 mm &gt; 0</code> ⇒ the fit belongs to the <strong>clearance fit</strong> group.",
            "Fit tolerance: <code>TS = TD + Td = 30 + 19 = 49 µm = 0.049 mm</code> (check: <code>Smax − Smin = 79 − 30 = 49 µm</code>); mean clearance: <code>Sm = (79 + 30) / 2 = 54.5 µm</code>."
          ]
        },
        {
          heading: "c) Standard fit designation from tables",
          items: [
            "For nominal size range <strong>&gt; 50 to 80 mm</strong> (Table 3.0): <code>TD = 30 µm</code> corresponds to <code>IT7</code>, and <code>Td = 19 µm</code> corresponds to <code>IT6</code>.",
            "From Table 3.1 (range 50–65 mm): the shaft with upper deviation <code>es = −30 µm</code> has fundamental deviation <code>f</code>.",
            "Therefore, the corresponding standard fit designation is: <strong>Ø60 H7/f6</strong>."
          ]
        }
      ],
      finalAnswerEn: "ES = +30 µm, EI = 0; es = −30 µm, ei = −49 µm • Clearance fit (Smin = 30 µm, TS = 49 µm) • Standard designation: Ø60 H7/f6."
    },
    {
      id: 3,
      chapter: 3,
      title: "Exercise 3: Tính calíp nút làm việc kiểm tra lỗ Ø52 H7/g6",
      lectureMatch: {
        status: "none",
        badge: "⚠️ Chưa có bài mẫu trong Lecture",
        detail: "Trong các slide Lecture Chapter 3 (1st & 2nd) chưa có bài tập mẫu tính toán kích thước calíp nút làm việc; đây là bài cần tự luyện thêm quy trình tra TCVN 4504."
      },
      statement: "In large-batch production, the fit Ø52 H7/g6 is used. Required: a) Draw the tolerance zone diagram of the working plug gauge. b) Determine the dimension of the GO end of the working plug gauge.",
      diagramType: "gauge_ex3",
      steps: [
        {
          heading: "a) Thông số lỗ & Bảng dung sai calíp (Biểu đồ ở dưới)",
          items: [
            "Calíp nút làm việc (working plug gauge) dùng để kiểm tra <strong>lỗ Ø52 H7</strong> (khoảng <strong>&gt; 50 đến 80 mm</strong>, <code>IT7 = 30 µm</code>).",
            "Kích thước giới hạn của lỗ: <code>Dmin = 52.000 mm</code> (<code>EI = 0</code>), <code>Dmax = 52.030 mm</code> (<code>ES = +30 µm</code>).",
            "Tra bảng dung sai calíp trơn (TCVN 4504-88 / GOST 24853-81) đoạn 50–80 mm, cấp <code>IT7</code>: dung sai chế tạo calíp <code>H = 5 µm</code> (<code>±H/2 = ±2.5 µm</code>), lượng dịch tâm đầu QUA <code>z = 4 µm</code>, giới hạn mòn cho phép <code>y = 3 µm</code>."
          ]
        },
        {
          heading: "b) Kích thước đầu QUA (GO end) của calíp nút làm việc",
          items: [
            "Kích thước danh nghĩa chế tạo đầu QUA: <code>Q_tb = Dmin + z = 52.000 + 0.004 = 52.004 mm</code>.",
            "Giới hạn lớn nhất đầu QUA mới: <code>Q_max = Dmin + z + H/2 = 52 + 0.004 + 0.0025 = 52.0065 mm</code> (<code>+6.5 µm</code>).",
            "Giới hạn nhỏ nhất đầu QUA mới: <code>Q_min = Dmin + z − H/2 = 52 + 0.004 − 0.0025 = 52.0015 mm</code> (<code>+1.5 µm</code>).",
            "Giới hạn mòn đầu QUA: <code>Q_mòn = Dmin − y = 52 − 0.003 = 51.997 mm</code> (<code>−3 µm</code>). Đầu KHÔNG QUA (NO-GO): <code>52.030 ± 0.0025 mm</code>."
          ]
        }
      ],
      finalAnswer: "Đầu QUA (GO): Ø52^{+0.0065}_{+0.0015} mm (hay 52.004 ± 0.0025 mm); giới hạn mòn: 51.997 mm.",
      stepsEn: [
        {
          heading: "a) Hole parameters and plug gauge tolerances (diagram below)",
          items: [
            "A working plug gauge is used to inspect the hole <strong>Ø52 H7</strong> (nominal size range <strong>&gt; 50 to 80 mm</strong>, <code>IT7 = 30 µm</code>).",
            "Limits of size of the hole: <code>Dmin = 52.000 mm</code> (<code>EI = 0</code>), <code>Dmax = 52.030 mm</code> (<code>ES = +30 µm</code>).",
            "From the plain gauge tolerance table (TCVN 4504-88 / GOST 24853-81, range 50–80 mm, <code>IT7</code>): gauge manufacturing tolerance <code>H = 5 µm</code> (<code>±H/2 = ±2.5 µm</code>), GO-end centre offset <code>z = 4 µm</code>, wear allowance <code>y = 3 µm</code>."
          ]
        },
        {
          heading: "b) Dimension of the GO end of the working plug gauge",
          items: [
            "Mean manufacturing size of the GO end: <code>GO_mean = Dmin + z = 52.000 + 0.004 = 52.004 mm</code>.",
            "Maximum limit of new GO end: <code>GO_max = Dmin + z + H/2 = 52 + 0.004 + 0.0025 = 52.0065 mm</code> (<code>+6.5 µm</code>).",
            "Minimum limit of new GO end: <code>GO_min = Dmin + z − H/2 = 52 + 0.004 − 0.0025 = 52.0015 mm</code> (<code>+1.5 µm</code>).",
            "Wear limit of GO end: <code>GO_wear = Dmin − y = 52 − 0.003 = 51.997 mm</code> (<code>−3 µm</code>). (For reference, NO-GO end: <code>52.030 ± 0.0025 mm</code>.)"
          ]
        }
      ],
      finalAnswerEn: "GO end dimension: Ø52^{+0.0065}_{+0.0015} mm (or 52.004 ± 0.0025 mm); wear limit: 51.997 mm."
    },
    {
      id: 4,
      chapter: 3,
      title: "Exercise 4: Mối ghép then hoa D − 8 × 36 × 40 H7/js6 × 7 F8/js7",
      lectureMatch: {
        status: "same",
        badge: "📚 Giống Lecture • Ch.3 (2nd) Slide 22",
        detail: "Giống hoàn toàn cấu trúc đề và các yêu cầu với Exercise 1 & 2 (D - 6 × 21 × 25 H7/js7 × 5 F8/js7) ở Chapter 3 (2nd) – Slide 22."
      },
      statement: "A spline joint is designated as D − 8 × 36 × 40 H7/js6 × 7 F8/js7. Required: a) Explain the meaning of the designation. b) Look up the limit deviations, and calculate the limits of size and the tolerances of the fitting elements. c) Draw the tolerance zone diagram and determine the fit characteristics of each fitting element.",
      diagramType: "spline_ex4",
      steps: [
        {
          heading: "a) Giải thích ý nghĩa ký hiệu",
          items: [
            "<code>D</code>: Phương pháp đồng tâm theo <strong>đường kính ngoài D</strong> (2 yếu tố lắp ghép là <code>D</code> và <code>b</code>).",
            "<code>8</code>: Số răng then hoa <code>Z = 8</code>; <code>36</code>: Đường kính trong danh nghĩa <code>d = 36 mm</code> (không tham gia lắp ghép đồng tâm).",
            "<code>40 H7/js6</code>: Đường kính ngoài <code>D = 40 mm</code>, lỗ then hoa miền <code>H7</code> lắp với trục then hoa miền <code>js6</code>.",
            "<code>7 F8/js7</code>: Chiều rộng răng/rãnh <code>b = 7 mm</code>, lỗ then hoa miền <code>F8</code> lắp với trục then hoa miền <code>js7</code>."
          ]
        },
        {
          heading: "b) Tra sai lệch, tính kích thước giới hạn & dung sai từng yếu tố",
          items: [
            "<strong>1. Yếu tố D = 40 H7/js6</strong> (khoảng &gt; 30–50 mm: <code>IT7 = 25 µm</code>, <code>IT6 = 16 µm</code>):<br>• Lỗ <code>40 H7</code>: <code>ES = +25 µm, EI = 0</code> ⇒ <code>Dmax = 40.025 mm, Dmin = 40.000 mm, TD = 25 µm</code>.<br>• Trục <code>40 js6</code>: <code>es = +8 µm, ei = −8 µm</code> ⇒ <code>dmax = 40.008 mm, dmin = 39.992 mm, Td = 16 µm</code>.",
            "<strong>2. Yếu tố b = 7 F8/js7</strong> (khoảng &gt; 6–10 mm: <code>IT8 = 22 µm</code>, <code>IT7 = 15 µm</code>):<br>• Lỗ <code>7 F8</code> (Bảng 3.3): <code>EI = +13 µm</code>, <code>ES = 13 + 22 = +35 µm</code> ⇒ <code>Bmax = 7.035 mm, Bmin = 7.013 mm, TB = 22 µm</code>.<br>• Trục <code>7 js7</code>: <code>±7.5 µm</code> (theo chú thích 2 Bảng 3.2 TCVN, có thể làm tròn chẵn xuống <code>±7 µm</code>) ⇒ <code>bmax = 7.0075 mm, bmin = 6.9925 mm, Tb = 15 µm</code> (hoặc <code>7.007 / 6.993 mm, Tb = 14 µm</code>)."
          ]
        },
        {
          heading: "c) Đặc tính lắp ghép của mỗi yếu tố",
          items: [
            "<strong>Theo D = 40 H7/js6:</strong> Miền dung sai giao nhau ⇒ <strong>Lắp trung gian (transition fit)</strong>.<br><code>Smax = 25 − (−8) = 33 µm</code>; <code>Nmax = 8 − 0 = 8 µm</code>; <code>Sm = (33 − 8)/2 = 12.5 µm</code>; <code>TN,S = 25 + 16 = 41 µm</code>.",
            "<strong>Theo b = 7 F8/js7:</strong> Lỗ <code>F8</code> nằm hoàn toàn trên trục <code>js7</code> ⇒ <strong>Lắp lỏng (clearance fit)</strong>.<br><code>Smax = 35 − (−7.5) = 42.5 µm</code>; <code>Smin = 13 − 7.5 = 5.5 µm</code>; <code>Sm = 24 µm</code>; <code>TS = 37 µm</code> (nếu làm tròn <code>±7 µm</code>: <code>Smax = 42 µm, Smin = 6 µm, TS = 36 µm</code>)."
          ]
        }
      ],
      finalAnswer: "D = 40 H7/js6: Lắp trung gian (Smax = 33 µm, Nmax = 8 µm) • b = 7 F8/js7: Lắp lỏng (Smax = 42.5 µm, Smin = 5.5 µm).",
      stepsEn: [
        {
          heading: "a) Meaning of the spline designation",
          items: [
            "<code>D</code>: Centring method by the <strong>major diameter D</strong> (the two fitting elements are <code>D</code> and <code>b</code>).",
            "<code>8</code>: Number of splines <code>Z = 8</code>; <code>36</code>: Nominal minor diameter <code>d = 36 mm</code> (non-centring).",
            "<code>40 H7/js6</code>: Major diameter <code>D = 40 mm</code>, hub (hole) tolerance zone <code>H7</code> fitted with shaft tolerance zone <code>js6</code>.",
            "<code>7 F8/js7</code>: Spline width <code>b = 7 mm</code>, hub slot tolerance zone <code>F8</code> fitted with shaft spline tolerance zone <code>js7</code>."
          ]
        },
        {
          heading: "b) Limit deviations, limits of size and tolerances of fitting elements",
          items: [
            "<strong>1. Major diameter D = 40 H7/js6</strong> (range &gt; 30 to 50 mm: <code>IT7 = 25 µm</code>, <code>IT6 = 16 µm</code>):<br>• Hub <code>40 H7</code>: <code>ES = +25 µm, EI = 0</code> ⇒ <code>Dmax = 40.025 mm, Dmin = 40.000 mm, TD = 25 µm</code>.<br>• Shaft <code>40 js6</code>: <code>es = +8 µm, ei = −8 µm</code> ⇒ <code>dmax = 40.008 mm, dmin = 39.992 mm, Td = 16 µm</code>.",
            "<strong>2. Spline width b = 7 F8/js7</strong> (range &gt; 6 to 10 mm: <code>IT8 = 22 µm</code>, <code>IT7 = 15 µm</code>):<br>• Hub <code>7 F8</code> (Table 3.3): <code>EI = +13 µm</code>, <code>ES = 13 + 22 = +35 µm</code> ⇒ <code>Bmax = 7.035 mm, Bmin = 7.013 mm, TB = 22 µm</code>.<br>• Shaft <code>7 js7</code>: <code>±7.5 µm</code> (or rounded to even <code>±7 µm</code> per TCVN Table 3.2 note) ⇒ <code>bmax = 7.0075 mm, bmin = 6.9925 mm, Tb = 15 µm</code> (or <code>7.007 / 6.993 mm, Tb = 14 µm</code>)."
          ]
        },
        {
          heading: "c) Fit characteristics of each fitting element",
          items: [
            "<strong>For D = 40 H7/js6:</strong> The tolerance zones overlap ⇒ <strong>Transition fit</strong>.<br><code>Smax = 25 − (−8) = 33 µm</code>; <code>Nmax = 8 − 0 = 8 µm</code>; <code>Sm = (33 − 8) / 2 = 12.5 µm</code>; <code>TN,S = 25 + 16 = 41 µm</code>.",
            "<strong>For b = 7 F8/js7:</strong> The hole zone <code>F8</code> lies completely above the shaft zone <code>js7</code> ⇒ <strong>Clearance fit</strong>.<br><code>Smax = 35 − (−7.5) = 42.5 µm</code>; <code>Smin = 13 − 7.5 = 5.5 µm</code>; <code>Sm = 24 µm</code>; <code>TS = 37 µm</code> (if rounded <code>±7 µm</code>: <code>Smax = 42 µm, Smin = 6 µm, TS = 36 µm</code>)."
          ]
        }
      ],
      finalAnswerEn: "D = 40 H7/js6: Transition fit (Smax = 33 µm, Nmax = 8 µm) • b = 7 F8/js7: Clearance fit (Smax = 42.5 µm, Smin = 5.5 µm)."
    },
    {
      id: 5,
      chapter: 3,
      title: "Exercise 5: Kiểm tra đường kính trung bình biểu kiến ren M20×1.5 – 6H/6g",
      lectureMatch: {
        status: "same",
        badge: "📚 Giống Lecture • Ch.3 (2nd) Slide 87–92",
        detail: "Giống hoàn toàn dạng bài tính d2′ và kiểm tra ren bulông với Exercise 1 (Example 4.3: M24×2 – 7H/6g, Slide 87–91) và Exercise 2 (M20×2 7H/6e, Slide 92) ở Chapter 3 (2nd)."
      },
      statement: "A metric threaded joint is designated as M20×1.5 – 6H/6g. Inspection of the bolt thread gives: d2th = 18.920 mm; cumulative pitch error ΔPn = 25 µm; half-angle errors Δ(α/2)left = +30′, Δ(α/2)right = −50′. For the M20×1.5 – 6g thread: d2 = 19.026 mm; es = −32 µm; Td2 = 140 µm. Required: a) Determine the virtual pitch diameter d2′ of the bolt thread. b) Check whether the bolt thread is acceptable.",
      steps: [
        {
          heading: "a) Tính đường kính trung bình biểu kiến d2′ của ren bulông",
          items: [
            "Lượng bù sai số bước ren (ren hệ mét α = 60°): <code>fp = 1.732 · ΔPn = 1.732 × 25 = 43.3 µm = 0.0433 mm</code>.",
            "Sai số nửa góc prôfin trung bình: <code>Δ(α/2) = (|+30′| + |−50′|) / 2 = 80′ / 2 = 40′</code>.",
            "Lượng bù sai số góc prôfin (P = 1.5 mm): <code>fα = 0.36 · P · Δ(α/2) = 0.36 × 1.5 × 40 = 21.6 µm = 0.0216 mm</code>.",
            "Đường kính trung bình biểu kiến: <code>d2′ = d2th + fp + fα = 18.920 + 0.0433 + 0.0216 = 18.9849 mm</code>."
          ]
        },
        {
          heading: "b) Kiểm tra điều kiện đạt yêu cầu của ren bulông",
          items: [
            "<code>d2max = d2 + es = 19.026 + (−0.032) = 18.994 mm</code>.",
            "<code>ei = es − Td2 = −32 − 140 = −172 µm = −0.172 mm ⇒ d2min = 19.026 − 0.172 = 18.854 mm</code>.",
            "Kiểm tra điều kiện <code>d2min ≤ d2′ ≤ d2max</code>: ta có <code>18.854 ≤ 18.9849 ≤ 18.994 mm</code> ⇒ Thỏa mãn!"
          ]
        }
      ],
      finalAnswer: "d2′ = 18.9849 mm ∈ [18.854, 18.994] mm ⇒ Ren bulông ĐẠT yêu cầu.",
      stepsEn: [
        {
          heading: "a) Virtual pitch diameter d2′ of the bolt thread",
          items: [
            "Pitch error compensation (metric thread, α = 60°): <code>fp = 1.732 · ΔPn = 1.732 × 25 = 43.3 µm = 0.0433 mm</code>.",
            "Mean half-angle error: <code>Δ(α/2) = (|+30′| + |−50′|) / 2 = 80′ / 2 = 40′</code>.",
            "Profile half-angle error compensation (pitch P = 1.5 mm): <code>fα = 0.36 · P · Δ(α/2) = 0.36 × 1.5 × 40 = 21.6 µm = 0.0216 mm</code>.",
            "Virtual pitch diameter: <code>d2′ = d2th + fp + fα = 18.920 + 0.0433 + 0.0216 = 18.9849 mm</code>."
          ]
        },
        {
          heading: "b) Acceptability check of the bolt thread",
          items: [
            "Maximum limit of pitch diameter: <code>d2max = d2 + es = 19.026 + (−0.032) = 18.994 mm</code>.",
            "Lower deviation: <code>ei = es − Td2 = −32 − 140 = −172 µm = −0.172 mm ⇒ d2min = 19.026 − 0.172 = 18.854 mm</code>.",
            "Check condition <code>d2min ≤ d2′ ≤ d2max</code>: since <code>18.854 ≤ 18.9849 ≤ 18.994 mm</code>, the condition is satisfied."
          ]
        }
      ],
      finalAnswerEn: "d2′ = 18.9849 mm ∈ [18.854, 18.994] mm ⇒ The bolt thread is ACCEPTABLE."
    },
    {
      id: 6,
      chapter: 2,
      title: "Exercise 6: Tính tỷ lệ phế phẩm theo phân bố chuẩn (2000 chốt)",
      lectureMatch: {
        status: "extended",
        badge: "📚 Mở rộng từ Lecture • Ch.2 Slide 28–35, 40",
        detail: "Dựa trên lý thuyết so sánh 6σ với IT và tỷ lệ phế phẩm Ppp = Ppp1 + Ppp2 (Chapter 2 – Slide 28–31) cùng dạng tra bảng Laplace ở Example 01 (2,000 trục, Slide 33–35) và Exercise 01 (3,000 lỗ, Slide 40); đề ôn phát triển thêm phần phân loại phế phẩm sửa được / hỏng hẳn."
      },
      statement: "A batch of 2000 pins of size Ø20^{0}_{−0.030} mm is machined. The sizes follow a normal distribution with standard deviation σ = 6 µm; the centre of distribution coincides with the centre of the tolerance zone. Given Φ(2.5) = 0.4938. Required: a) Compare the dispersion range with the tolerance and comment on the possibility of defective parts. b) Calculate the defect rate and the number of defective pins; state how many defects are repairable and how many are not.",
      steps: [
        {
          heading: "a) So sánh khoảng phân tán W với dung sai Td",
          items: [
            "Dung sai kích thước chốt: <code>Td = es − ei = 0 − (−0.030) = 0.030 mm = 30 µm</code>.",
            "Khoảng phân tán loạt gia công: <code>W = 6σ = 6 × 6 = 36 µm</code>.",
            "Vì <code>W = 36 µm &gt; Td = 30 µm</code> (<code>6σ &gt; IT</code>) ⇒ <strong>Chắc chắn có phế phẩm xuất hiện</strong>."
          ]
        },
        {
          heading: "b) Tính tỷ lệ phế phẩm và phân loại sửa được / hỏng hẳn",
          items: [
            "Do tâm phân bố trùng tâm miền dung sai (<code>dm = 19.985 mm</code>), khoảng lệch nửa dung sai so với tâm là <code>x = ±Td/2 = ±15 µm</code>.",
            "Biến chuẩn hóa Laplace: <code>z = x / σ = 15 / 6 = 2.5</code>.",
            "Tỷ lệ sản phẩm đạt: <code>P_đạt = Φ(2.5) − Φ(−2.5) = 2 · Φ(2.5) = 2 × 0.4938 = 0.9876 = 98.76%</code>.",
            "Tỷ lệ phế phẩm: <code>P_hỏng = 1 − 0.9876 = 0.0124 = 1.24%</code> ⇒ Tổng số chốt phế phẩm: <code>2000 × 1.24% = 24.8 ≈ 25 chốt</code>.",
            "Vì chốt là bề mặt trục đối xứng hai phía:<br>• Phế phẩm vượt <code>dmax = 20.000 mm</code> (trục to hơn quy định): chiếm <code>0.62%</code> ⇒ <code>12.4 ≈ 12–13 chốt</code> <strong>sửa được</strong> (tiện/mài bớt).<br>• Phế phẩm nhỏ hơn <code>dmin = 19.970 mm</code> (trục quá nhỏ): chiếm <code>0.62%</code> ⇒ <code>12.4 ≈ 12–13 chốt</code> <strong>hỏng không sửa được</strong>."
          ]
        }
      ],
      finalAnswer: "6σ = 36 µm > Td = 30 µm (có phế phẩm) • Tỷ lệ hỏng: 1.24% (~25 chốt: ~12–13 sửa được, ~12–13 hỏng hẳn).",
      stepsEn: [
        {
          heading: "a) Compare dispersion range W with tolerance Td",
          items: [
            "Pin dimensional tolerance: <code>Td = es − ei = 0 − (−0.030) = 0.030 mm = 30 µm</code>.",
            "Dispersion range of the machining process: <code>W = 6σ = 6 × 6 = 36 µm</code>.",
            "Since <code>W = 36 µm &gt; Td = 30 µm</code> (<code>6σ &gt; IT</code>) ⇒ <strong>Defective parts will certainly occur</strong>."
          ]
        },
        {
          heading: "b) Defect rate and number of repairable / non-repairable pins",
          items: [
            "Because the centre of distribution coincides with the centre of the tolerance zone (<code>dm = 19.985 mm</code>), the half-tolerance limits from the mean are <code>x = ±Td/2 = ±15 µm</code>.",
            "Standardized Laplace variable: <code>z = x / σ = 15 / 6 = 2.5</code>.",
            "Proportion of acceptable pins: <code>P_ok = Φ(2.5) − Φ(−2.5) = 2 · Φ(2.5) = 2 × 0.4938 = 0.9876 = 98.76%</code>.",
            "Total defect rate: <code>P_defect = 1 − 0.9876 = 0.0124 = 1.24%</code> ⇒ Number of defective pins: <code>N_defect = 2000 × 1.24% = 24.8 ≈ 25 pins</code>.",
            "For external shafts (pins), defects on the two tails:<br>• Oversize defects (<code>d &gt; dmax = 20.000 mm</code>): <code>0.62%</code> ⇒ <code>12.4 ≈ 12–13 pins</code> are <strong>repairable</strong> (can be re-machined).<br>• Undersize defects (<code>d &lt; dmin = 19.970 mm</code>): <code>0.62%</code> ⇒ <code>12.4 ≈ 12–13 pins</code> are <strong>non-repairable (scrap)</strong>."
          ]
        }
      ],
      finalAnswerEn: "6σ = 36 µm > Td = 30 µm (defects occur) • Defect rate: 1.24% (~25 pins: ~12–13 repairable, ~12–13 non-repairable)."
    },
    {
      id: 7,
      chapter: 2,
      title: "Exercise 7: Tính phần trăm lỗ tạo lắp chặt với mọi trục",
      lectureMatch: {
        status: "exact",
        badge: "🎯 Trùng đề & số liệu Lecture • Ch.2 Slide 41",
        detail: "Trùng khớp nguyên bộ số liệu D = Ø40^{+0.027}_{0} và d = Ø40^{+0.035}_{+0.018} với Exercise 02 (Chapter 2 – Slide 41); còn Example 02 (Slide 36–39) là bài toán chiều ngược lại trên cùng cặp kích thước này."
      },
      statement: "A batch of holes of size D = Ø40^{+0.027}_{0} mm is fitted with a batch of shafts of size d = Ø40^{+0.035}_{+0.018} mm. The hole sizes follow a normal distribution, the dispersion range equals the tolerance (6σ = TD) and the centre of distribution coincides with the centre of the tolerance zone. Given Φ(1) = 0.3413; Φ(3) = 0.4986. Determine the percentage of holes that give an interference fit when assembled with any shaft of the batch.",
      steps: [
        {
          heading: "1. Điều kiện để lỗ lắp chặt với MỌI trục trong loạt",
          items: [
            "Trục có kích thước từ <code>dmin = 40.018 mm</code> đến <code>dmax = 40.035 mm</code>.",
            "Để một lỗ <code>D</code> bất kỳ luôn tạo độ dôi (<code>d &gt; D</code>) khi lắp với <strong>mọi trục</strong> trong loạt, kích thước lỗ phải nhỏ hơn kích thước nhỏ nhất của trục: <code>D ≤ dmin = 40.018 mm</code>."
          ]
        },
        {
          heading: "2. Chuẩn hóa Laplace và tính xác suất",
          items: [
            "Lỗ có <code>TD = 27 µm</code>, mà <code>6σ = TD = 27 µm ⇒ σ = 27 / 6 = 4.5 µm = 0.0045 mm</code>.",
            "Tâm phân bố kích thước lỗ: <code>Dm = 40 + (0.027 + 0)/2 = 40.0135 mm</code> (biên phân bố từ <code>−3σ</code> đến <code>+3σ</code>, tức <code>40.000..40.027 mm</code>).",
            "Độ lệch từ tâm tới ngưỡng <code>dmin = 40.018 mm</code>: <code>x2 = 40.018 − 40.0135 = +0.0045 mm = +4.5 µm ⇒ z2 = 4.5 / 4.5 = +1</code>.",
            "Với cận trái tại biên phân bố <code>z1 = −3</code> (theo dữ kiện đề cho <code>Φ(3) = 0.4986</code>):<br><code>P(−3 ≤ z ≤ +1) = Φ(1) − Φ(−3) = Φ(1) + Φ(3) = 0.3413 + 0.4986 = 0.8399 = 83.99%</code>.",
            "<em>(Ghi chú: Nếu lấy cận trái về −∞ của phân bố chuẩn lý thuyết thì P = 0.5 + Φ(1) = 84.13%.)</em>"
          ]
        }
      ],
      finalAnswer: "83.99% số lỗ lắp chặt với mọi trục (theo [−3σ, +1σ] với Φ(1)+Φ(3); hoặc 84.13% nếu tính đuôi −∞).",
      stepsEn: [
        {
          heading: "1. Condition for an interference fit with ANY shaft of the batch",
          items: [
            "The shaft sizes range from <code>dmin = 40.018 mm</code> to <code>dmax = 40.035 mm</code>.",
            "For a hole <code>D</code> to always give an interference fit (<code>d &gt; D</code>) with <strong>any shaft</strong> in the batch, the hole size must satisfy: <code>D ≤ dmin = 40.018 mm</code>."
          ]
        },
        {
          heading: "2. Laplace standardization and percentage calculation",
          items: [
            "Hole tolerance: <code>TD = 27 µm</code>. Given <code>6σ = TD = 27 µm ⇒ σ = 27 / 6 = 4.5 µm = 0.0045 mm</code>.",
            "Centre of distribution of the holes: <code>Dm = 40 + (0.027 + 0) / 2 = 40.0135 mm</code> (dispersion limits from <code>−3σ</code> to <code>+3σ</code>, i.e., <code>40.000 to 40.027 mm</code>).",
            "Deviation from the centre to the threshold <code>dmin = 40.018 mm</code>: <code>x2 = 40.018 − 40.0135 = +0.0045 mm = +4.5 µm ⇒ z2 = 4.5 / 4.5 = +1</code>.",
            "Taking the left distribution boundary at <code>z1 = −3</code> (using the given <code>Φ(3) = 0.4986</code>):<br><code>P(−3 ≤ z ≤ +1) = Φ(1) − Φ(−3) = Φ(1) + Φ(3) = 0.3413 + 0.4986 = 0.8399 = 83.99%</code>.",
            "<em>(Note: If the left tail is integrated to −∞, P = 0.5 + Φ(1) = 84.13%.)</em>"
          ]
        }
      ],
      finalAnswerEn: "83.99% of holes give an interference fit with any shaft (over [−3σ, +1σ] using Φ(1)+Φ(3); or 84.13% for (−∞, +1])."
    },
    {
      id: 8,
      chapter: 5,
      title: "Exercise 8: Giải bài toán thuận chuỗi kích thước",
      lectureMatch: {
        status: "same",
        badge: "📚 Giống Lecture • Ch.5 Slide 21–24, 33",
        detail: "Giống hoàn toàn bài toán thuận tìm khâu khép kín với Example 1 (Slide 21–24) và Exercise 1 (Slide 33) trong Chapter 5."
      },
      statement: "Given the dimensional chain shown in the figure, where A1 = 120^{+0.20}_{0} mm; A2 = 40^{0}_{−0.10} mm; A3 = 50^{+0.05}_{−0.15} mm. The machining sequence of the links is A1; A2; A3. Determine the nominal size, limit deviations and tolerance of link AΣ.",
      image: "assets/ex8.png",
      steps: [
        {
          heading: "1. Xác định khâu khép kín, khâu tăng, khâu giảm",
          items: [
            "Trình tự gia công là <code>A1; A2; A3</code> ⇒ khâu hình thành sau cùng <code>AΣ</code> là <strong>khâu khép kín</strong>.",
            "Từ hình vẽ chuỗi kích thước: <code>A1 = A2 + A3 + AΣ ⇒ AΣ = A1 − (A2 + A3)</code>.",
            "Do đó: <strong>khâu tăng</strong> là <code>A1</code>; các <strong>khâu giảm</strong> là <code>A2, A3</code>."
          ]
        },
        {
          heading: "2. Tính kích thước danh nghĩa, sai lệch giới hạn và dung sai AΣ",
          items: [
            "Kích thước danh nghĩa: <code>AΣ = A1 − (A2 + A3) = 120 − (40 + 50) = 30 mm</code>.",
            "Sai lệch giới hạn trên: <code>ESΣ = ES1 − (EI2 + EI3) = 0.20 − (−0.10 + (−0.15)) = 0.20 − (−0.25) = +0.45 mm</code>.",
            "Sai lệch giới hạn dưới: <code>EIΣ = EI1 − (ES2 + ES3) = 0 − (0 + 0.05) = −0.05 mm</code>.",
            "Dung sai khâu khép kín: <code>TΣ = ESΣ − EIΣ = 0.45 − (−0.05) = 0.50 mm</code> (kiểm tra: <code>T1 + T2 + T3 = 0.20 + 0.10 + 0.20 = 0.50 mm</code>)."
          ]
        }
      ],
      finalAnswer: "AΣ = 30^{+0.45}_{−0.05} mm; TΣ = 0.50 mm.",
      stepsEn: [
        {
          heading: "1. Identify closing link, increasing links and decreasing links",
          items: [
            "The machining sequence is <code>A1; A2; A3</code> ⇒ the last formed dimension <code>AΣ</code> is the <strong>closing link</strong>.",
            "From the dimensional chain figure: <code>A1 = A2 + A3 + AΣ ⇒ AΣ = A1 − (A2 + A3)</code>.",
            "Therefore: the <strong>increasing link</strong> is <code>A1</code>; the <strong>decreasing links</strong> are <code>A2</code> and <code>A3</code>."
          ]
        },
        {
          heading: "2. Nominal size, limit deviations and tolerance of AΣ",
          items: [
            "Nominal size: <code>AΣ = A1 − (A2 + A3) = 120 − (40 + 50) = 30 mm</code>.",
            "Upper limit deviation: <code>ESΣ = ES1 − (EI2 + EI3) = 0.20 − (−0.10 + (−0.15)) = 0.20 − (−0.25) = +0.45 mm</code>.",
            "Lower limit deviation: <code>EIΣ = EI1 − (ES2 + ES3) = 0 − (0 + 0.05) = −0.05 mm</code>.",
            "Tolerance of the closing link: <code>TΣ = ESΣ − EIΣ = 0.45 − (−0.05) = 0.50 mm</code> (verification: <code>T1 + T2 + T3 = 0.20 + 0.10 + 0.20 = 0.50 mm</code>)."
          ]
        }
      ],
      finalAnswerEn: "AΣ = 30^{+0.45}_{−0.05} mm; TΣ = 0.50 mm."
    },
    {
      id: 9,
      chapter: 5,
      title: "Exercise 9: Giải bài toán nghịch chuỗi kích thước (cùng cấp chính xác)",
      lectureMatch: {
        status: "same",
        badge: "📚 Giống Lecture • Ch.5 Slide 30–32, 34",
        detail: "Giống hoàn toàn bài toán nghịch (để lại khâu A4 tính cuối cùng) với Example 2 (Slide 30–32) và Exercise 2 (Slide 34) trong Chapter 5."
      },
      statement: "Given the dimensional chain shown in the figure, where A1 = 85 mm; A2 = 20 mm; A3 = 30 mm; A4 = 28 mm; AΣ = 7^{+0.30}_{−0.10} mm. The machining sequence of the links is A1; A2; A3; A4. Solve the dimensional chain (link A4 is the link left to be calculated) to determine the limit deviations and tolerances of the component links.",
      image: "assets/ex9.png",
      steps: [
        {
          heading: "1. Phân loại các khâu trong chuỗi",
          items: [
            "Từ hình vẽ: <code>A1 = A2 + A3 + AΣ + A4 ⇒ AΣ = A1 − (A2 + A3 + A4)</code> (kiểm tra: <code>85 − 20 − 30 − 28 = 7 mm</code>).",
            "Khâu khép kín: <code>AΣ = 7^{+0.30}_{−0.10} mm ⇒ TΣ = 0.30 − (−0.10) = 0.40 mm = 400 µm</code>.",
            "<strong>Khâu tăng:</strong> <code>A1 = 85 mm</code>. <strong>Khâu giảm:</strong> <code>A2 = 20 mm, A3 = 30 mm, A4 = 28 mm</code> (trong đó <code>A4</code> là khâu để lại tính sau cùng)."
          ]
        },
        {
          heading: "2. Chọn cấp chính xác chung (Bảng 5.1 & Bảng 5.2)",
          items: [
            "Tra Bảng 5.1 giá trị đơn vị dung sai <code>i</code>:<br>• <code>A1 = 85 mm</code> (&gt; 80–120): <code>i1 = 2.17 µm</code><br>• <code>A2 = 20 mm</code> (&gt; 18–30): <code>i2 = 1.31 µm</code><br>• <code>A3 = 30 mm</code> (&gt; 18–30): <code>i3 = 1.31 µm</code><br>• <code>A4 = 28 mm</code> (&gt; 18–30): <code>i4 = 1.31 µm</code><br>⇒ <code>Σi = 2.17 + 3 × 1.31 = 6.10 µm</code>.",
            "Hệ số chính xác trung bình: <code>am = TΣ / Σi = 400 / 6.10 ≈ 65.57</code>.",
            "Tra Bảng 5.2: giá trị gần nhất với 65.57 là <code>a = 64</code> ⇒ chọn cấp chính xác chung là <strong>cấp 10 (IT10)</strong>."
          ]
        },
        {
          heading: "3. Gán dung sai tiêu chuẩn cho A1, A2, A3 & tính ngược khâu bù A4",
          items: [
            "Quy ước: khâu tăng tra theo <code>H</code>, khâu giảm tra theo <code>h</code> (Bảng 3.0 cho IT10):<br>• <code>A1 = 85 H10</code> (&gt; 80–120, IT10 = 140 µm) ⇒ <code>A1 = 85^{+0.14}_{0} mm</code>, <code>T1 = 0.140 mm</code>.<br>• <code>A2 = 20 h10</code> (&gt; 18–30, IT10 = 84 µm) ⇒ <code>A2 = 20^{0}_{−0.084} mm</code>, <code>T2 = 0.084 mm</code>.<br>• <code>A3 = 30 h10</code> (&gt; 18–30, IT10 = 84 µm) ⇒ <code>A3 = 30^{0}_{−0.084} mm</code>, <code>T3 = 0.084 mm</code>.",
            "Tính khâu bù <code>A4</code> (là <strong>khâu giảm</strong>):<br>• <code>es4 = EI1 − (ES2 + ES3) − EIΣ = 0 − (0 + 0) − (−0.10) = +0.100 mm</code>.<br>• <code>ei4 = ES1 − (EI2 + EI3) − ESΣ = 0.14 − (−0.084 − 0.084) − 0.30 = 0.14 + 0.168 − 0.30 = +0.008 mm</code>.<br>• <code>T4 = es4 − ei4 = 0.100 − 0.008 = 0.092 mm</code>.",
            "Kiểm tra lại: <code>T1 + T2 + T3 + T4 = 0.140 + 0.084 + 0.084 + 0.092 = 0.400 mm = TΣ</code> (chính xác tuyệt đối)."
          ]
        }
      ],
      finalAnswer: "A1 = 85^{+0.14}_{0} (T1=0.14); A2 = 20^{0}_{−0.084} (T2=0.084); A3 = 30^{0}_{−0.084} (T3=0.084); A4 = 28^{+0.100}_{+0.008} mm (T4=0.092 mm).",
      stepsEn: [
        {
          heading: "1. Classify the links of the dimensional chain",
          items: [
            "From the figure: <code>A1 = A2 + A3 + AΣ + A4 ⇒ AΣ = A1 − (A2 + A3 + A4)</code> (check: <code>85 − 20 − 30 − 28 = 7 mm</code>).",
            "Closing link: <code>AΣ = 7^{+0.30}_{−0.10} mm ⇒ TΣ = 0.30 − (−0.10) = 0.40 mm = 400 µm</code>.",
            "<strong>Increasing link:</strong> <code>A1 = 85 mm</code>. <strong>Decreasing links:</strong> <code>A2 = 20 mm, A3 = 30 mm, A4 = 28 mm</code> (where <code>A4</code> is the link left to be calculated)."
          ]
        },
        {
          heading: "2. Select the common accuracy grade (Tables 5.1 & 5.2)",
          items: [
            "From Table 5.1, tolerance unit <code>i</code> for each link:<br>• <code>A1 = 85 mm</code> (&gt; 80–120): <code>i1 = 2.17 µm</code><br>• <code>A2 = 20 mm</code> (&gt; 18–30): <code>i2 = 1.31 µm</code><br>• <code>A3 = 30 mm</code> (&gt; 18–30): <code>i3 = 1.31 µm</code><br>• <code>A4 = 28 mm</code> (&gt; 18–30): <code>i4 = 1.31 µm</code><br>⇒ <code>Σi = 2.17 + 3 × 1.31 = 6.10 µm</code>.",
            "Mean accuracy coefficient: <code>am = TΣ / Σi = 400 / 6.10 ≈ 65.57</code>.",
            "From Table 5.2: the nearest standard value to 65.57 is <code>a = 64</code> ⇒ select the common accuracy grade as <strong>IT10 (Grade 10)</strong>."
          ]
        },
        {
          heading: "3. Assign standard tolerances to A1, A2, A3 & solve for A4",
          items: [
            "Convention: assign <code>H</code> to increasing links and <code>h</code> to decreasing links (Table 3.0 for IT10):<br>• <code>A1 = 85 H10</code> (&gt; 80–120, IT10 = 140 µm) ⇒ <code>A1 = 85^{+0.14}_{0} mm</code>, <code>T1 = 0.140 mm</code>.<br>• <code>A2 = 20 h10</code> (&gt; 18–30, IT10 = 84 µm) ⇒ <code>A2 = 20^{0}_{−0.084} mm</code>, <code>T2 = 0.084 mm</code>.<br>• <code>A3 = 30 h10</code> (&gt; 18–30, IT10 = 84 µm) ⇒ <code>A3 = 30^{0}_{−0.084} mm</code>, <code>T3 = 0.084 mm</code>.",
            "Solve for the remaining link <code>A4</code> (a <strong>decreasing link</strong>):<br>• <code>es4 = EI1 − (ES2 + ES3) − EIΣ = 0 − (0 + 0) − (−0.10) = +0.100 mm</code>.<br>• <code>ei4 = ES1 − (EI2 + EI3) − ESΣ = 0.14 − (−0.084 − 0.084) − 0.30 = 0.14 + 0.168 − 0.30 = +0.008 mm</code>.<br>• <code>T4 = es4 − ei4 = 0.100 − 0.008 = 0.092 mm</code>.",
            "Verification: <code>T1 + T2 + T3 + T4 = 0.140 + 0.084 + 0.084 + 0.092 = 0.400 mm = TΣ</code>."
          ]
        }
      ],
      finalAnswerEn: "A1 = 85^{+0.14}_{0} (T1=0.14); A2 = 20^{0}_{−0.084} (T2=0.084); A3 = 30^{0}_{−0.084} (T3=0.084); A4 = 28^{+0.100}_{+0.008} mm (T4=0.092 mm)."
    }
  ]
};
