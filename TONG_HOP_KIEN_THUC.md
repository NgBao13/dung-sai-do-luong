# Tổng Hợp Kiến Thức Môn Học: Dung Sai và Đo Lường Kỹ Thuật (SM6059)

**Tài liệu nguồn:** Giáo trình & Slide bài giảng *Tolerances and Engineering Measurement* (ĐH Công nghiệp Hà Nội — HaUI) và *Review Guide (SM6059)*.  
**Cấu trúc:** 6 Chương lý thuyết trọng tâm + Bảng ký hiệu GD&T + Phương pháp giải nhanh các dạng bài tập tự luận (Part B).

---

## Chương 1: Các Khái Niệm Cơ Bản Về Dung Sai Và Lắp Ghép (Basic Concepts of Tolerances and Fits)

### 1.1. Tính đổi lẫn chức năng (Functional Interchangeability)
- **Định nghĩa:** Tính đổi lẫn chức năng của một loạt chi tiết là khả năng các chi tiết có thể **thay thế cho nhau mà không cần lựa chọn hay gia công sửa chữa thêm**, nhưng vẫn đảm bảo chức năng làm việc của bộ phận máy.
- **Phân loại (2 loại):**
  1. **Đổi lẫn hoàn toàn (Complete interchangeability):** Mọi chi tiết trong loạt đều lắp lẫn trực tiếp mà không cần chọn lọc hay sửa chữa.
  2. **Đổi lẫn không hoàn toàn (Incomplete interchangeability):** Cần chọn lắp theo nhóm, điều chỉnh khâu bù, hoặc sửa chữa phụ khi lắp ráp (thường dùng khi dung sai yêu cầu quá nhỏ, chế tạo khó hoặc tốn kém).

### 1.2. Tiêu chuẩn hóa kích thước & hệ thống TCVN
- **Tiêu chuẩn Việt Nam (TCVN)** về dung sai và lắp ghép được xây dựng trên cơ sở **tiêu chuẩn quốc tế ISO**.
- **Dãy kích thước danh nghĩa tiêu chuẩn (Standard series of nominal sizes):** Dùng các dãy số ưu tiên **Ra5, Ra10, Ra20, Ra40** để thống nhất kích thước thiết kế, giảm số lượng dụng cụ cắt và dưỡng kiểm.

### 1.3. Kích thước, Sai lệch giới hạn và Dung sai
- Trong một mối ghép, bề mặt bao (**lỗ** — *hole*, ký hiệu chữ IN HOA) và bề mặt bị bao (**trục** — *shaft*, ký hiệu chữ thường) luôn có chung **kích thước danh nghĩa** ($D_N = d_N$).
- **Kích thước thực ($D_{th}, d_{th}$):** Kích thước đo được sau gia công. Chi tiết đạt yêu cầu khi:
  $$D_{\min} \le D_{th} \le D_{\max} \qquad \text{hoặc} \qquad d_{\min} \le d_{th} \le d_{\max}$$
- **Sai lệch giới hạn (Limit deviations)** — có thể mang dấu **dương (+), âm (−) hoặc bằng 0**:
  - **Lỗ:**
    $$ES = D_{\max} - D_N \qquad EI = D_{\min} - D_N$$
  - **Trục:**
    $$es = d_{\max} - d_N \qquad ei = d_{\min} - d_N$$
- **Dung sai kích thước (Tolerance)** — **luôn luôn dương ($> 0$)**:
  $$T_D = D_{\max} - D_{\min} = ES - EI > 0$$
  $$T_d = d_{\max} - d_{\min} = es - ei > 0$$
- **Biểu đồ miền dung sai:** Trục hoành biểu diễn **kích thước danh nghĩa** (đường không); trục tung biểu diễn **sai lệch giới hạn**.

### 1.4. Các nhóm lắp ghép (Types of Fits)
1. **Lắp lỏng (Clearance fit):** Miền dung sai lỗ luôn nằm trên miền dung sai trục ($D_{\min} \ge d_{\max}$).
   - Độ hở lớn nhất: $S_{\max} = D_{\max} - d_{\min} = ES - ei$
   - Độ hở nhỏ nhất: $S_{\min} = D_{\min} - d_{\max} = EI - es$
   - Độ hở trung bình: $S_m = \dfrac{S_{\max} + S_{\min}}{2}$
   - Dung sai lắp ghép: $T_S = S_{\max} - S_{\min} = T_D + T_d$
2. **Lắp chặt / Lắp có độ dôi (Interference fit):** Miền dung sai trục luôn nằm trên miền dung sai lỗ ($d_{\min} \ge D_{\max}$).
   - Độ dôi lớn nhất: $N_{\max} = d_{\max} - D_{\min} = es - EI$
   - Độ dôi nhỏ nhất: $N_{\min} = d_{\min} - D_{\max} = ei - ES$
   - Độ dôi trung bình: $N_m = \dfrac{N_{\max} + N_{\min}}{2}$
   - Dung sai lắp ghép: $T_N = N_{\max} - N_{\min} = T_D + T_d$
3. **Lắp trung gian (Transition fit):** Hai miền dung sai lỗ và trục giao nhau — khi lắp có thể tạo độ hở hoặc độ dôi.
   - Độ hở lớn nhất: $S_{\max} = ES - ei > 0$
   - Độ dôi lớn nhất: $N_{\max} = es - EI > 0$
   - Độ dôi trung bình: $N_m = \dfrac{N_{\max} - S_{\max}}{2}$
   - *Lưu ý quan trọng:* Nếu tính $N_m = \dfrac{N_{\max} - S_{\max}}{2} < 0$, mối ghép thực chất có **độ hở trung bình** $S_m = \dfrac{S_{\max} - N_{\max}}{2}$ (và ngược lại).
   - Dung sai lắp ghép: $T_{N,S} = N_{\max} + S_{\max} = T_D + T_d$
- **Phân loại lắp ghép theo hình dạng bề mặt tiếp xúc:**
  - Lắp ghép bề mặt trơn (trụ trơn, mặt phẳng).
  - **Lắp ghép ren (threaded joint):** Bề mặt xoắn ốc có prôfin tam giác hoặc hình thang (*helical surfaces with triangular or trapezoidal profiles*).
  - Lắp ghép truyền động bánh răng (tiếp xúc chu kỳ).

---

## Chương 2: Sai Số Gia Công Chi Tiết Cơ Khí (Machining Errors, GD&T & Surface Roughness)

### 2.1. Nguyên nhân và phân loại sai số gia công
- **Nguyên nhân gây sai số:** Sai số máy công cụ, dụng cụ cắt, biến dạng đàn hồi, rung động khi cắt và biến dạng nhiệt của hệ thống công nghệ (máy – gá – dao – chi tiết).
- **Phân loại sai số:**
  - **Sai số hệ thống cố định (Constant systematic error):** Không đổi cả về trị số và dấu trên toàn loạt (ví dụ: đồ gá chế tạo sai cố định khiến mọi chi tiết dịch chuyển cùng một lượng, hoặc dao khoan bị mài lệch tâm cố định).
  - **Sai số hệ thống biến đổi (Variable systematic error):** Thay đổi theo quy luật xác định theo thời gian (ví dụ: mòn dao, biến dạng nhiệt tăng dần).
  - **Sai số ngẫu nhiên (Random error):** Thay đổi bất thường về trị số và dấu (dao động lực cắt, rung động, độ cứng vững phôi không đều).
  - **Sai số thô (Gross error):** Do sơ suất chủ quan hoặc hỏng hóc bất thường.

### 2.2. Phân bố chuẩn (Gaussian) và xác suất phế phẩm
Khi nghiên cứu sai số kích thước loạt chi tiết, cần giải quyết **2 bài toán**:
1. Xác định **khoảng phân tán kích thước**: $W = X_{\max} - X_{\min} = 6\sigma$
2. Xác định **xác suất** kích thước rơi vào từng vùng trong khoảng $W$.

- **Kích thước trung bình loạt:** $d_m = \dfrac{d_1 + d_2 + \dots + d_N}{N}$
- **Hàm Laplace $\Phi(z)$:** Với $x = d - d_m$ là độ lệch so với trung bình, biến chuẩn hóa là $z = \dfrac{x}{\sigma}$.
  - Xác suất kích thước nằm trong $[x_1, x_2]$: $P = \Phi(z_2) - \Phi(z_1)$
  - Các mốc chuẩn thường gặp:
    - Trong $\pm \sigma$: $P = 2 \cdot \Phi(1) = 2 \cdot 0.3413 = \mathbf{68.26\%}$
    - Trong $\pm 2\sigma$: $P = \mathbf{95.44\%}$
    - Trong $\pm 3\sigma$: $P = \mathbf{99.73\%}$
- **Điều kiện không có phế phẩm:**
  - Nếu $6\sigma < IT$ (với tâm phân bố trùng tâm dung sai): **không có phế phẩm** (0%).
  - Nếu $6\sigma = IT$: tỷ lệ phế phẩm lý thuyết $\approx 0.27\%$.
  - Nếu $6\sigma > IT$: chắc chắn có phế phẩm; phế phẩm vượt giới hạn trên (lỗ nhỏ / trục to hơn $d_{\max}$) có thể sửa được (**repairable**), còn vượt giới hạn dưới (trục nhỏ hơn $d_{\min}$ / lỗ to hơn $D_{\max}$) là **phế phẩm hỏng không sửa được**.

### 2.3. Dung sai hình học (GD&T)
Khung dung sai chuẩn gồm các ô từ trái sang phải: `[ Ký hiệu | Giá trị dung sai (thêm Ø nếu trụ) | Chuẩn chính | Chuẩn phụ | ... ]`.

| Nhóm dung sai | Đặc trưng (Chuẩn) | Các chỉ tiêu & Ký hiệu |
|---|---|---|
| **Hình dạng (Form)** | **Không cần chuẩn** (*No datum needed*) | Độ thẳng (`—`), Độ phẳng (`▱`), Độ tròn (`○`), Độ trụ (`/○/`) |
| **Prôfin (Profile)** | Chuẩn tùy chọn | Prôfin đường (`⌒`), Prôfin mặt (`⌓`) |
| **Hướng (Orientation)** | **Bắt buộc có chuẩn** | Độ song song (`//`), Độ vuông góc (`⊥`), Độ nghiêng (`∠`) |
| **Vị trí (Location)** | **Bắt buộc có chuẩn** | Độ vị trí (`⌖`), **Độ đồng tâm / đồng trục (`◎`)**, Độ đối xứng (`≡`) |
| **Độ đảo (Runout)** | **Bắt buộc có trục chuẩn** (dùng cho chi tiết quay quanh trục: trục, bánh răng, mặt bích) | Độ đảo hướng kính / mặt đầu đơn (`↗`), Độ đảo toàn phần (`↗↗`) |

- *Lưu ý đọc ký hiệu bản vẽ (câu 25–27):* Mũi tên từ khung dung sai chỉ thẳng vào yếu tố bị kiểm tra (đường sinh, mặt đầu...). Giá trị ghi trong khung mặc định tính bằng **mm**. Chuẩn ghi ở ô thứ 3 trở đi và phải là yếu tố chuẩn riêng biệt (không tự tham chiếu chính mình, ví dụ `A-B` phải có gạch nối).

### 2.4. Độ nhám bề mặt (Surface Roughness — TCVN 2511-95)
- Được đánh giá trong phạm vi **chiều dài chuẩn $l$** (sampling length, mặc định thường là $0.8\text{ mm}$).
- Hai thông số phổ biến: **$R_a$** (sai lệch trung bình số học) và **$R_z$** (chiều cao nhấp nhô 10 điểm), đều có đơn vị **$\mu\text{m}$**.
- TCVN 2511-95 chia thành **14 cấp độ nhám** (cấp 1 đến cấp 14).

---

## Chương 3: Dung Sai Lắp Ghép Bề Mặt Trụ Trơn, Ổ Lăn, Then, Then Hoa & Ren

### 3.1. Hệ thống dung sai lắp ghép trụ trơn (TCVN 2244-99 & TCVN 2245)
- Công thức dung sai cơ bản: $T = a \cdot i$, với đơn vị dung sai $i = 0.45\sqrt[3]{d} + 0.001d$ ($\mu\text{m}$, $d$ tính bằng mm cho đoạn 1–500 mm).
- **20 cấp chính xác:** `IT01, IT0, IT1, IT2, ..., IT18`:
  - `IT1 – IT4`: Dụng cụ đo, calíp mẫu (gauges).
  - `IT5 – IT6`: Cơ khí chính xác cao.
  - **`IT7 – IT8`:** Dùng phổ biến nhất trong **chế tạo máy thông dụng** (*general mechanical engineering*).
  - `IT12 – IT18`: Kích thước tự do không lắp ghép.
- **Hai hệ thống lắp ghép:**
  - **Hệ thống lỗ cơ bản (`H`, $EI = 0$):** Dùng phổ biến nhất. Phân nhóm theo miền dung sai trục:
    - Lắp lỏng: `H/a` đến `H/h` (ví dụ `Ø10 H7/f7`, `Ø180 G7/h7`)
    - Lắp trung gian: `H/js` đến `H/n` (ví dụ `Ø30 H6/n5`, `H7/k6`)
    - Lắp chặt: `H/p` đến `H/z` (ví dụ `Ø50 H6/p7`)
  - **Hệ thống trục cơ bản (`h`, $es = 0$):** Chọn khi **một trục lắp với nhiều lỗ có đặc tính lắp ghép khác nhau**, hoặc khi **trục là chi tiết tiêu chuẩn** (như vòng ngoài ổ lăn, then bằng).
- **Ký hiệu lắp ghép trên bản vẽ lắp:** Ví dụ `Ø40 H7/f7` — **tử số (`H7`)** luôn là miền dung sai của **lỗ**, **mẫu số (`f7`)** luôn là miền dung sai của **trục**.
- **Chọn lắp ghép tiêu chuẩn cho mối ghép cố định (bánh răng, puly, bánh đà trên trục):** Lắp trung gian **`H7/k6`** ($N_m \approx 1 \div 5\ \mu\text{m}$) là phổ biến nhất.

### 3.2. Dung sai lắp ghép ổ lăn (Rolling Bearings — TCVN 3776-83)
- **Ký hiệu ổ lăn đọc từ phải sang trái:** Hai chữ số đầu bên phải chỉ **đường kính trong $d$**:
  - Với $d \ge 20\text{ mm}$: $d = (\text{2 số cuối}) \times 5$. Ví dụ ổ **`150212`** có 2 số cuối là `12` $\Rightarrow d = 12 \times 5 = \mathbf{60\text{ mm}}$.
  - Đặc biệt: `00 → 10 mm`, `01 → 12 mm`, `02 → 15 mm`, `03 → 17 mm`.
- **Hệ thống lắp ghép ổ lăn:**
  - Vòng trong + ngõng trục $\Rightarrow$ hệ thống **lỗ cơ bản** (trục chọn `k6, m6, js6...`).
  - Vòng ngoài + lỗ vỏ hộp $\Rightarrow$ hệ thống **trục cơ bản** (`H7, J7, G7...`).
- **Vị trí miền dung sai của ổ lăn:** Cả đường kính lỗ $d$ và đường kính ngoài $D$ của ổ lăn đều có miền dung sai nằm về **phía âm so với kích thước danh nghĩa** ($ES = 0, es = 0$).
- **Chọn lắp ghép theo dạng tải trọng:**
  - **Tải trọng cục bộ (local load):** Lực hướng kính có phương và trị số không đổi tác dụng lên một vùng nhỏ của rãnh lăn $\Rightarrow$ vòng chịu tải cục bộ cần chọn **lắp lỏng** (cho phép vòng xoay từ từ để mòn đều rãnh lăn).
  - **Tải trọng chu kỳ (circulating load):** Chọn **lắp chặt / có độ dôi**.

### 3.3. Mối ghép then bằng và then hoa
- **Then bằng (TCVN 2261-77):** Kích thước lắp ghép chính là **chiều rộng then $b$**, cả rãnh trục và rãnh bạc đều lắp theo **hệ thống trục cơ bản** (vì then là chi tiết tiêu chuẩn).
- **Then hoa (Spline joints):** Có **3 phương pháp đồng tâm (centering methods)**:
  1. Đồng tâm theo đường kính ngoài **$D$** (lắp ghép $D$ và $b$).
  2. Đồng tâm theo đường kính trong **$d$** (lắp ghép $d$ và $b$).
  3. Đồng tâm theo **mặt bên $b$** (lắp ghép $b$).
  - Ký hiệu chuẩn: `[Chữ cái đồng tâm] - Z × d × D[lắp] × b[lắp]`.

### 3.4. Dung sai lắp ghép ren (Threaded Fits)
- **Ký hiệu ren nhiều đầu mối:** Ví dụ **`M30×3(P1)`** là ren hệ mét **nhiều đầu mối**, đường kính danh nghĩa $30\text{ mm}$, **bước xoắn (lead) $P_h = 3\text{ mm}$**, **bước ren (pitch) $P = 1\text{ mm}$** $\Rightarrow$ số đầu mối $n = P_h / P = 3$ đầu mối (thêm `LH` nếu ren trái).
- **Đường kính trung bình biểu kiến ($d_2'$):**
  $$d_2' = d_{2th} + f_p + f_\alpha \qquad \text{(ren ngoài / bulông)}$$
  $$D_2' = D_{2th} - (f_p + f_\alpha) \qquad \text{(ren trong / đai ốc)}$$
  Trong đó với ren hệ mét góc đỉnh $60^\circ$:
  $$f_p = 1.732 \cdot \Delta P_n \ (\mu\text{m}), \qquad f_\alpha = 0.36 \cdot P \cdot \Delta(\alpha/2) \ (\mu\text{m})$$
  với $\Delta(\alpha/2) = \dfrac{|\Delta(\alpha/2)_{\text{left}}| + |\Delta(\alpha/2)_{\text{right}}|}{2}$ tính bằng **phút góc ($'$)**, $P$ tính bằng mm, $\Delta P_n$ tính bằng $\mu\text{m}$. Điều kiện đạt: $d_{2\min} \le d_2' \le d_{2\max}$.

---

## Chương 4: Dung Sai Truyền Động Bánh Răng (Gear Transmission Tolerances — TCVN 1067-84)

### 4.1. Bốn yêu cầu độ chính xác của truyền động bánh răng
1. **Độ chính xác động học (Kinematic accuracy):** Đảm bảo tỷ số truyền tức thời chính xác trong 1 vòng quay (ưu tiên cho truyền động phân độ, đo lường chính xác).
2. **Độ làm việc êm (Smooth / quiet operation):** Giảm rung động, va đập, tiếng ồn (ưu tiên hàng đầu cho **truyền động tốc độ cao** như **hộp số ô tô, động cơ máy bay**).
3. **Độ chính xác tiếp xúc mặt răng (Tooth contact accuracy):** Đảm bảo vết tiếp xúc đủ lớn theo chiều cao và chiều dài răng (ưu tiên cho truyền động **tải trọng lớn / công suất cao**).
4. **Khe hở mặt bên (Backlash $j_n$):** Cần thiết để chứa dầu bôi trơn, bù giãn nở nhiệt và sai số gia công – lắp ghép, tránh kẹt răng.

### 4.2. Cấp chính xác và ký hiệu theo TCVN 1067-84
- Chia làm **12 cấp chính xác** (1, 2, ..., 12), trong đó **cấp 1 chính xác nhất**, cấp 12 thô nhất (thường dùng cấp 6–9).
- **6 dạng đối tiếp mặt bên (khe hở cạnh răng):** `H, E, D, C, B, A` (khe hở tăng dần từ `H` đến `A`; `H` có $j_{n\min}=0$; `B` phổ biến nhất).
- **Đọc ký hiệu độ chính xác bánh răng:** Trình tự từ trái sang phải:
  `[Cấp chính xác động học] – [Cấp làm việc êm] – [Cấp tiếp xúc mặt răng][Dạng khe hở]`
  - Ví dụ **`7 – 8 – 8B`**: Động học cấp **7**, làm việc êm cấp **8**, tiếp xúc mặt răng cấp **8**, dạng đối tiếp (khe hở mặt bên) **B**.

---

## Chương 5: Chuỗi Kích Thước (Dimensional Chains)

### 5.1. Khái niệm và phân loại
- **Chuỗi kích thước:** Tập hợp các kích thước của một hoặc nhiều chi tiết nối tiếp nhau tạo thành một **vòng khép kín**.
- **Phân loại theo kết cấu:** **Chuỗi kích thước chi tiết** (*part dimensional chain*) và **chuỗi kích thước lắp ghép** (*assembly dimensional chain*). (Theo vị trí tương quan: chuỗi thẳng, chuỗi phẳng, chuỗi không gian).
- **Thành phần chuỗi:**
  - **Khâu thành phần ($A_i$):** Các khâu độc lập (gia công trực tiếp).
  - **Khâu khép kín ($A_\Sigma$):** Kích thước hình thành sau cùng phụ thuộc các khâu thành phần. **Mỗi chuỗi kích thước chỉ có duy nhất 1 khâu khép kín.**
  - **Khâu tăng (Increasing link):** Khi khâu này tăng, khâu khép kín **tăng** (và ngược lại).
  - **Khâu giảm (Decreasing link):** Khi khâu này tăng, khâu khép kín **giảm** (và ngược lại).

### 5.2. Bài toán thuận (Direct Problem) — Phương pháp đổi lẫn hoàn toàn (Cực đại – Cực tiểu)
Cho kích thước và dung sai các khâu thành phần, tìm $A_\Sigma$:
- **Kích thước danh nghĩa:**
  $$A_\Sigma = \sum A_{\text{tăng}} - \sum A_{\text{giảm}}$$
- **Sai lệch giới hạn:**
  $$ES_\Sigma = \sum ES_{\text{tăng}} - \sum EI_{\text{giảm}}$$
  $$EI_\Sigma = \sum EI_{\text{tăng}} - \sum ES_{\text{giảm}}$$
- **Dung sai khâu khép kín:**
  $$T_\Sigma = \sum_{i=1}^{n} T_i = ES_\Sigma - EI_\Sigma$$
  *(Bằng tổng dung sai của tất cả các khâu thành phần).*

### 5.3. Bài toán nghịch (Inverse Problem) — Phương pháp cùng cấp chính xác
Mục tiêu: Từ yêu cầu kỹ thuật ($A_\Sigma, T_\Sigma$) xác định dung sai cho các khâu thành phần, hoặc chuyển đổi kích thước thiết kế sang kích thước công nghệ.
1. Tính **hệ số chính xác trung bình**:
   $$a_m = \frac{T_\Sigma}{\sum_{i=1}^{n} i_i}$$
   (với $i_i$ tra từ Bảng 5.1 theo khoảng kích thước danh nghĩa của từng khâu).
2. Tra Bảng 5.2 chọn **cấp chính xác chung** gần với $a_m$.
3. Gán dung sai tiêu chuẩn cho $n-1$ khâu trước: quy ước **khâu tăng theo `H`**, **khâu giảm theo `h`**.
4. Khâu để lại sau cùng ($A_b$ — khâu bù) tính bằng phương pháp giải ngược để đảm bảo $T_b = T_\Sigma - \sum_{i \ne b} T_i$ và sai lệch khớp đúng phương trình chuỗi:
   - Nếu $A_b$ là khâu tăng: $ES_b = ES_\Sigma - \sum ES_{\text{tăng}\ne b} + \sum EI_{\text{giảm}}$; $EI_b = EI_\Sigma - \sum EI_{\text{tăng}\ne b} + \sum ES_{\text{giảm}}$
   - Nếu $A_b$ là khâu giảm: $ES_b = \sum EI_{\text{tăng}} - \sum ES_{\text{giảm}\ne b} - EI_\Sigma$; $EI_b = \sum ES_{\text{tăng}} - \sum EI_{\text{giảm}\ne b} - ES_\Sigma$

---

## Chương 6: Ghi Kích Thước Trên Bản Vẽ & Nguyên Tắc Đo Lường Cơ Bản

### 6.1. Nguyên tắc ghi kích thước trên bản vẽ kỹ thuật
- Phải ghi đầy đủ kích thước (kèm dung sai) cho **các bề mặt lắp ghép** và **các kích thước chức năng** của chi tiết (tức các khâu thành phần của chuỗi lắp ghép).
- **3 phương pháp ghi kích thước:**
  1. **Ghi nối tiếp (Chain / Series):** Các kích thước nối đuôi nhau; nhược điểm là nếu không khéo, khâu khép kín tích lũy sai số rất lớn.
  2. **Ghi song song / theo chuẩn chung (Datum / Parallel):** Tất cả kích thước xuất phát từ một chuẩn chung; **nhược điểm** là **sinh ra nhiều chuỗi và nhiều khâu khép kín, khiến dung sai của một số khâu khép kín có thể vượt quá yêu cầu**.
  3. **Ghi kết hợp (Combined):** Phối hợp ưu điểm của hai phương pháp trên — dùng phổ biến nhất.

### 6.2. Các phương pháp đo và 4 nguyên tắc đo lường
- **Phân loại phép đo:**
  - *Đo tiếp xúc* vs *Đo không tiếp xúc* (quang học, khí nén).
  - *Đo tuyệt đối* (đọc thẳng giá trị trên thang đo) vs *Đo so sánh* (số chỉ là độ lệch so với mẫu chuẩn khi chỉnh "0" — độ chính xác cao hơn).
  - **Đo trực tiếp** (đại lượng đo là đại lượng cần xác định) vs **Đo gián tiếp (Indirect measurement):** Đại lượng cần tìm được tính qua **quan hệ hàm số** với các đại lượng đo được; **quan hệ hàm số càng phức tạp thì độ chính xác càng thấp** (do tích lũy sai số).
- **4 nguyên tắc đo lường cơ bản:**
  1. **Nguyên tắc Abbe:** Vật đo và thước chuẩn phải bố trí **nối tiếp trên cùng một đường thẳng** để tránh sai số bậc 1 ($\Delta_1 \approx S\Delta\alpha$, chỉ còn sai số bậc 2 $\Delta_2 \approx L\Delta\alpha^2/2$ rất nhỏ).
  2. **Nguyên tắc chuỗi kích thước ngắn nhất.**
  3. **Nguyên tắc thống nhất chuẩn (Unified datum).**
  4. **Nguyên tắc kinh tế (Economy).**

---

## Phụ Lục: Lời Giải Chi Tiết 9 Bài Tập Tự Luận (Part B)

### Bài 1 (`Ø45 H8/e8`)
- Tra Bảng TCVN 2244-99 / 2245 đoạn $> 30 \div 50\text{ mm}$ ($IT8 = 39\ \mu\text{m}$):
  - **Lỗ `Ø45 H8`:** $EI = 0\ \mu\text{m}$, $ES = +39\ \mu\text{m} = +0.039\text{ mm}$ $\Rightarrow D_{\max} = 45.039\text{ mm}$, $D_{\min} = 45.000\text{ mm}$, $T_D = 39\ \mu\text{m}$.
  - **Trục `Ø45 e8`:** $es = -50\ \mu\text{m} = -0.050\text{ mm}$, $ei = -50 - 39 = -89\ \mu\text{m} = -0.089\text{ mm}$ $\Rightarrow d_{\max} = 44.950\text{ mm}$, $d_{\min} = 44.911\text{ mm}$, $T_d = 39\ \mu\text{m}$.
- **Nhóm & hệ thống lắp ghép:** Lắp lỏng (**clearance fit**) trong **hệ thống lỗ cơ bản** (vì $D_{\min} > d_{\max}$).
- **Thông số lắp ghép:**
  - $S_{\max} = ES - ei = 39 - (-89) = 128\ \mu\text{m}$
  - $S_{\min} = EI - es = 0 - (-50) = 50\ \mu\text{m}$
  - $S_m = \dfrac{128 + 50}{2} = 89\ \mu\text{m}$
  - $T_S = T_D + T_d = 39 + 39 = 78\ \mu\text{m}$

### Bài 2 (Cho $D_N = d_N = 60\text{ mm}, T_D = 30\ \mu\text{m}, T_d = 19\ \mu\text{m}, S_{\max} = 79\ \mu\text{m}$, hệ lỗ cơ bản)
- **Lỗ cơ bản:** $EI = 0$, $ES = +T_D = +30\ \mu\text{m} \Rightarrow D_{\max} = 60.030\text{ mm}, D_{\min} = 60.000\text{ mm}$.
- **Trục:** $S_{\max} = ES - ei \Rightarrow ei = 30 - 79 = -49\ \mu\text{m}$; $es = ei + T_d = -49 + 19 = -30\ \mu\text{m} \Rightarrow d_{\max} = 59.970\text{ mm}, d_{\min} = 59.951\text{ mm}$.
- **Nhóm lắp & thông số:** $S_{\min} = EI - es = 0 - (-30) = +30\ \mu\text{m} > 0 \Rightarrow$ **lắp lỏng**; $T_S = 30 + 19 = 49\ \mu\text{m}$; $S_m = 54.5\ \mu\text{m}$.
- **Ký hiệu tiêu chuẩn:** Tra đoạn $50 \div 80\text{ mm}$: $IT7 = 30\ \mu\text{m}$, $IT6 = 19\ \mu\text{m}$, $es = -30\ \mu\text{m}$ ứng với `f` $\Rightarrow$ **`Ø60 H7/f6`**.

### Bài 3 (Calíp nút làm việc cho `Ø52 H7/g6`)
- Calíp nút làm việc kiểm tra lỗ **`Ø52 H7`** ($D_{\min} = 52.000\text{ mm}, D_{\max} = 52.030\text{ mm}$, $IT7 = 30\ \mu\text{m}$).
- Tra bảng dung sai calíp trơn (TCVN 4504-88 / GOST 24853-81) đoạn $> 50 \div 80\text{ mm}$, cấp $IT7$: $H = 5\ \mu\text{m}$, $z = 4\ \mu\text{m}$, $y = 3\ \mu\text{m}$.
- **Kích thước đầu QUA (GO) của calíp nút:**
  - $Q_{\max} = D_{\min} + z + \dfrac{H}{2} = 52 + 0.004 + 0.0025 = 52.0065\text{ mm}$
  - $Q_{\min} = D_{\min} + z - \dfrac{H}{2} = 52 + 0.004 - 0.0025 = 52.0015\text{ mm}$
  - Hay viết gọn: $\varnothing 52^{+0.0065}_{+0.0015}\text{ mm}$ (hoặc $\varnothing 52.004 \pm 0.0025\text{ mm}$); giới hạn mòn $Q_{\text{mòn}} = D_{\min} - y = 51.997\text{ mm}$.

### Bài 4 (Mối ghép then hoa `D − 8 × 36 × 40 H7/js6 × 7 F8/js7`)
- **Ý nghĩa:** Đồng tâm theo đường kính ngoài **$D$**; số răng $Z = 8$; đường kính trong $d = 36\text{ mm}$; đường kính ngoài $D = 40\text{ mm}$ lắp `H7/js6` (yếu tố đồng tâm); chiều rộng răng/rãnh $b = 7\text{ mm}$ lắp `F8/js7` (yếu tố truyền mômen).
- **Yếu tố $D = 40\text{ H7/js6}$** (đoạn $30\div 50\text{ mm}$: $IT7 = 25\ \mu\text{m}, IT6 = 16\ \mu\text{m}$):
  - Lỗ `H7`: $ES = +25\ \mu\text{m}, EI = 0$ ($40.025 / 40.000\text{ mm}$, $T_D = 25\ \mu\text{m}$).
  - Trục `js6`: $es = +8\ \mu\text{m}, ei = -8\ \mu\text{m}$ ($40.008 / 39.992\text{ mm}$, $T_d = 16\ \mu\text{m}$).
  - Đặc tính: **Lắp trung gian** với $S_{\max} = 33\ \mu\text{m}, N_{\max} = 8\ \mu\text{m}, S_m = 12.5\ \mu\text{m}, T_{N,S} = 41\ \mu\text{m}$.
- **Yếu tố $b = 7\text{ F8/js7}$** (đoạn $6\div 10\text{ mm}$: $IT8 = 22\ \mu\text{m}, IT7 = 15\ \mu\text{m}$):
  - Lỗ `F8`: $EI = +13\ \mu\text{m}, ES = +35\ \mu\text{m}$ ($7.035 / 7.013\text{ mm}$, $T_B = 22\ \mu\text{m}$).
  - Trục `js7`: $\pm 7.5\ \mu\text{m}$ (theo chú thích TCVN 2244-99 cho phép làm tròn chẵn thành $\pm 7\ \mu\text{m}$: $7.007 / 6.993\text{ mm}$).
  - Đặc tính: **Lắp lỏng** với $S_{\max} = 42.5\ \mu\text{m}, S_{\min} = 5.5\ \mu\text{m}$ (hoặc $42$ và $6\ \mu\text{m}$ nếu lấy $\pm 7\ \mu\text{m}$).

### Bài 5 (Kiểm tra ren `M20×1.5 – 6H/6g`)
- $f_p = 1.732 \times 25 = 43.3\ \mu\text{m} = 0.0433\text{ mm}$.
- $\Delta(\alpha/2) = \dfrac{|+30'| + |-50'|}{2} = 40' \Rightarrow f_\alpha = 0.36 \times 1.5 \times 40 = 21.6\ \mu\text{m} = 0.0216\text{ mm}$.
- Đường kính trung bình biểu kiến: $d_2' = 18.920 + 0.0433 + 0.0216 = \mathbf{18.9849\text{ mm}}$.
- Miền giới hạn cho phép: $d_{2\max} = 19.026 - 0.032 = 18.994\text{ mm}$; $d_{2\min} = 19.026 - 0.032 - 0.140 = 18.854\text{ mm}$.
- Vì $18.854 \le 18.9849 \le 18.994\text{ mm}$ $\Rightarrow$ **Ren bulông ĐẠT yêu cầu**.

### Bài 6 (2000 chốt `Ø20^0_{-0.030}`, $\sigma = 6\ \mu\text{m}$, $\Phi(2.5) = 0.4938$)
- **a)** $T_d = 30\ \mu\text{m} < W = 6\sigma = 36\ \mu\text{m} \Rightarrow$ **Có phế phẩm**.
- **b)** $z = \dfrac{T_d/2}{\sigma} = \dfrac{15}{6} = 2.5 \Rightarrow P_{\text{đạt}} = 2\Phi(2.5) = 98.76\% \Rightarrow$ tỷ lệ phế phẩm $= 1.24\%$ ($\approx 25$ chi tiết). Do đối xứng: $0.62\%$ ($\approx 12\text{–}13$ chốt $> 20.000\text{ mm}$) **sửa được**; $0.62\%$ ($\approx 12\text{–}13$ chốt $< 19.970\text{ mm}$) **hỏng không sửa được**.

### Bài 7 (Xác suất lắp chặt $D = \varnothing 40^{+0.027}_{0}$ và $d = \varnothing 40^{+0.035}_{+0.018}$)
- Lắp chặt với *mọi trục* khi $D \le d_{\min} = 40.018\text{ mm}$.
- Với lỗ: $6\sigma = 27\ \mu\text{m} \Rightarrow \sigma = 4.5\ \mu\text{m}$, tâm $D_m = 40.0135\text{ mm} \Rightarrow z_2 = \dfrac{40.018 - 40.0135}{0.0045} = +1$.
- Trong phạm vi phân tán $[-3\sigma, +1\sigma]$: $P = \Phi(1) + \Phi(3) = 0.3413 + 0.4986 = \mathbf{83.99\%}$ *(nếu lấy $(-\infty, +1\sigma]$ là $0.5 + 0.3413 = 84.13\%$)*.

### Bài 8 (Bài toán thuận chuỗi kích thước)
- Trình tự gia công $A_1; A_2; A_3 \Rightarrow A_\Sigma$ là khâu khép kín ($A_\Sigma = A_1 - A_2 - A_3$): khâu tăng $A_1$, khâu giảm $A_2, A_3$.
- $A_\Sigma = 120 - 40 - 50 = \mathbf{30\text{ mm}}$.
- $ES_\Sigma = 0.20 - (-0.10 - 0.15) = \mathbf{+0.45\text{ mm}}$; $EI_\Sigma = 0 - (0 + 0.05) = \mathbf{-0.05\text{ mm}}$.
- $T_\Sigma = 0.45 - (-0.05) = \mathbf{0.50\text{ mm}}$ $\Rightarrow A_\Sigma = 30^{+0.45}_{-0.05}\text{ mm}$.

### Bài 9 (Bài toán nghịch chuỗi kích thước)
- Từ hình vẽ: $A_\Sigma = A_1 - (A_2 + A_3 + A_4) = 7^{+0.30}_{-0.10}\text{ mm}$ ($T_\Sigma = 400\ \mu\text{m}$); khâu tăng $A_1 = 85$, khâu giảm $A_2 = 20, A_3 = 30, A_4 = 28$.
- Tra Bảng 5.1: $i_1 = 2.17\ \mu\text{m}$; $i_2 = i_3 = i_4 = 1.31\ \mu\text{m} \Rightarrow \sum i = 6.10\ \mu\text{m}$.
- $a_m = 400 / 6.10 \approx 65.57 \Rightarrow$ Bảng 5.2 chọn **IT10** ($a = 64$).
- Gán theo quy ước (`H` cho tăng, `h` cho giảm): $A_1 = 85^{+0.14}_{0}\text{ mm}$; $A_2 = 20^{0}_{-0.084}\text{ mm}$; $A_3 = 30^{0}_{-0.084}\text{ mm}$.
- Tính khâu bù $A_4$ (khâu giảm):
  - $es_4 = EI_1 - (ES_2 + ES_3) - EI_\Sigma = 0 - 0 - (-0.10) = \mathbf{+0.10\text{ mm}}$
  - $ei_4 = ES_1 - (EI_2 + EI_3) - ES_\Sigma = 0.14 - (-0.084 - 0.084) - 0.30 = \mathbf{+0.008\text{ mm}}$
  - $T_4 = 0.10 - 0.008 = \mathbf{0.092\text{ mm}} \Rightarrow A_4 = 28^{+0.10}_{+0.008}\text{ mm}$.
