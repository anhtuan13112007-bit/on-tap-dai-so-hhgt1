---
name: giai-de
description: Giải đề thi thử học phần Đại số & Hình học giải tích 1 (ĐH Đà Lạt) cho web AT ĐSTT — nhận một đề đầu vào (ảnh / PDF / văn bản) hoặc tự sinh đề mới cùng cấu trúc (6 câu tự luận, 90 phút, mỗi câu một chương 0→5, thứ tự chương xáo), giải và kiểm chứng SymPy, soạn lời giải chi tiết + thang điểm, video giải chậm có giọng đọc, PDF lời giải LaTeX, đưa vào mục "Bài tập mẫu" của web, cập nhật README và đẩy lên GitHub. Dùng khi người dùng gõ /giai-de, "giải đề", "thêm đề mẫu", "tạo đề thi thử" cho web này.
argument-hint: "[đường dẫn ảnh/PDF đề | số đề cần sinh thêm, bỏ trống = sinh 1 đề mới]"
---

# giai-de — thêm đề vào mục "Bài tập mẫu" của web AT ĐSTT

Người dùng: sinh viên sư phạm Toán ĐH Đà Lạt, ôn **Đại số và Hình học giải tích 1** (TN1105, giáo trình Tạ Lê Lợi; PDF lý thuyết `Chương 0.pdf` … `Chương 5.pdf`, bài tập `Bài tập 5 chương.pdf` ở thư mục gốc). Mọi nội dung viết **tiếng Việt**. Đề mẫu gốc: `data/de-thi/de1.js` (chép từ ảnh `de_mau.png` của người dùng). Các đề hiện có là **mẫu chuẩn** về độ dài, độ khó và cách trình bày — đọc `data/de-thi/de1.js` và `de3.js` trước khi viết.

Đối số `$ARGUMENTS`:
- **Đường dẫn ảnh/PDF/văn bản đề** → chép nguyên văn đề đó thành đề mới (id = số lớn nhất hiện có + 1), rồi giải.
- **Một số k** → tự sinh thêm k đề mới.
- **Trống** → tự sinh 1 đề mới.

## Quy tắc ra đề (khi tự sinh)

- 6 câu tự luận, **90 phút**, tổng **10 điểm** (mỗi câu 1–2 điểm, chia theo độ dài/độ khó); **mỗi câu một chương**, đủ 6 chương 0..5.
- **Thứ tự chương xáo**: so với các đề đã có, mỗi chương phải đứng ở vị trí câu **khác** (bảng đề × câu càng gần hình vuông Latin càng tốt; check-exams.js in bảng và cảnh báo trùng cột).
- **Nội dung khác nhau**: mỗi câu hỏi một chủ đề con chưa dùng ở các đề trước của cùng chương (xem `topic` của các đề cũ). Kho chủ đề gợi ý (đánh dấu cái đã dùng bằng cách đọc dữ liệu):
  - C0: Bézout/Euclid · số phức lượng giác, de Moivre, căn bậc n · Horner, nghiệm bội, phân tích ℝ/ℂ, số dư · nhóm/vành/trường · phương trình bậc 2 hệ số phức + phân thức đơn giản · nghiệm hữu tỉ + Viète · Cardano/Ferrari · tổng lũy thừa căn đơn vị.
  - C1: chéo nhau, khoảng cách, vuông góc chung · tứ diện, thể tích, hình chiếu, đối xứng · đường–mặt: giao, góc, hình chiếu · điểm–đường · hai mặt phẳng, mặt phân giác · đường cắt hai đường · chùm mặt phẳng.
  - C2: biện luận hệ · Gauss–Jordan + phương trình ma trận · hạng theo tham số · $A^n$, đa thức triệt tiêu · điều kiện có nghiệm, nghiệm tổng quát · ma trận giao hoán, $X^2=A$ · ma trận sơ cấp, dạng chuẩn PAQ.
  - C3: cơ sở + tọa độ · tổng & giao · hệ vector chứa tham số, bổ sung cơ sở · ma trận chuyển cơ sở · không gian con đa thức · không gian con ma trận, tổng trực tiếp · không gian thương.
  - C4: Im/Ker, $V=\operatorname{Im}\oplus\operatorname{Ker}$ · ma trận trong cặp cơ sở · ánh xạ trên đa thức · xác định từ cơ sở, đẳng cấu, $f^{-1}$ · đổi cơ sở $P^{-1}AP$, $f^n$ · cơ sở đối ngẫu · ánh xạ liên hợp.
  - C5: cấp n ba đường chéo · cấp n tách cột ($1+a_i$) · Cramer theo tham số · phụ hợp có tham số · $|i-j|$ · Vandermonde + $x$/$a$/$b$ · thể tích, Wronskian, hạng bằng tử thức.
- Độ khó và độ dài mỗi câu **bằng hoặc hơn** đề mẫu; số liệu chọn sao cho đáp số gọn (tìm bằng SymPy), mọi nội dung nằm trong giáo trình.

## Phân công (yêu cầu của người dùng)

Mô hình chính: chép/ra đề, **giải và kiểm chứng SymPy**, viết `data/de-thi/deK.js`, nối web, kiểm tra, README, commit, push, báo cáo.
Giao cho **subagent Sonnet** (`model: "sonnet"`, `subagent_type: "general-purpose"`, `effort: "high"` — người dùng yêu cầu high cho việc này), chạy song song, nền:
- **Video**: mỗi agent 1–2 đề, viết `data/de-thi/deK-video.js`.
- **PDF LaTeX**: mỗi agent 1–3 đề, viết và biên dịch `de-thi/deK.tex` → `de-thi/deK.pdf`.
- (Nếu đề đầu vào là ảnh mờ / PDF dài) một agent chép nguyên văn đề, đánh dấu `[KHÔNG CHẮC]`.
Prompt giao việc phải **tự đủ** — dùng nguyên mẫu ở [prompts.md](prompts.md), chỉ thay số đề. Không đoán kết quả khi agent chưa xong.

## 1. Chép / ra đề và giải

1. Đề đầu vào: đọc ảnh bằng Read; chép **nguyên văn** (giữ số liệu, ký hiệu, cách đánh số, điểm). Chỗ mờ / nghi in sai → hỏi người dùng (AskUserQuestion), không tự sửa. Nếu đề không đủ 6 chương thì vẫn giữ nguyên đề, ghi chú trong `src`.
   - **Đề thi thật** (số câu ≠ 6, thời gian ≠ 90 phút, hoặc một file chứa nhiều đề): mỗi đề thành một `deK.js` riêng với `goc: true`, `time` = số phút của bản gốc, `lbl: "I"`… nếu bản gốc đánh số La Mã (`n` vẫn là 1, 2, … và video dùng `sec: "Câu n"`). Đề gốc không ghi điểm → tự đặt thang điểm cộng 10 và ghi “thang điểm gợi ý” trong `src`. `ch` = chương chính của câu (nội suy đa thức → C5 §4.2). check-exams bỏ qua yêu cầu 6 câu/6 chương và bảng Latin cho đề `goc`; app.js đọc `time`, `lbl`, số câu từ dữ liệu. Không ghi tên trường trong `src`/PDF.
2. Giải **mọi** ý; kiểm chứng bằng SymPy (script trong scratchpad, không để trong dự án): định thức, hạng, nghiệm hệ, nghịch đảo, Ker/Im, khoảng cách, phân tích đa thức, phân thức…
3. Nếu đề gốc có lỗi (vô nghiệm bất thường, dữ kiện thừa/mâu thuẫn): giữ đề, thêm `<div class="callout">⚠️ Lưu ý về đề…</div>` trong lời giải và báo người dùng.

## 2. Dữ liệu — `data/de-thi/deK.js`

```js
(function () {
  const R = String.raw;
  const D = window.DSTT; D.exams = D.exams || [];
  const S = (...st) => `<ol class="step-list">${st.map((s) => `<li>${s}</li>`).join("")}</ol>`;  // các bước B1, B2…
  const A = (t) => `<div class="ans-line">${t}</div>`;                                                // đáp số
  const H = (t) => `<p style="margin:12px 0 4px"><b>${t}</b></p>`;                                    // tiêu đề ý a), b)
  const N = (t) => `<div class="callout">${t}</div>`;                                                 // mẹo / bẫy / lưu ý
  D.exams.push({
    id: K, title: "Đề số K", icon: "📐", src: "Nguồn đề…", time: 90, pdf: "de-thi/deK.pdf",
    q: [ { n: 1, pts: 1.5, ch: 0, topic: "Chủ đề ngắn", kb: ["3.3", "3.4"],   // kb = khóa trong DSTT.chapters[ch].sections
           q: R`Đề…`, idea: R`Hướng suy nghĩ…`, sol: H(R`a) …`) + S(R`bước… <span class="why">(vì sao)</span>`) + A(R`đáp số`),
           x: R`Kiến thức ngoài giáo trình (lớp mấy, công thức)…`,                          // tùy chọn
           rubric: [[R`Ý chấm`, 0.25], …] },                                                // cộng đúng bằng pts
         … 6 câu … ]
  });
})();
```

- Lời giải: **rất chi tiết từng bước và vì sao**, ghi mục giáo trình đã dùng, có bước **thử lại**; kiến thức THPT/chương khác giải thích trong `x`.
- LaTeX trong chuỗi `R\`…\``: **mọi** chuỗi có `\` (kể cả trong `rubric`) phải là `R\`…\`` — chuỗi `"…"` làm mất `\v`, `\f`, `\t`. **Không** viết `${` (chuyển vị đầu công thức: `$\,{}^tA$`), không dùng backtick trong nội dung, `<` trong công thức viết `\lt`.
- Nối vào `index.html`: thêm 2 thẻ `<script defer src="data/de-thi/deK.js?v=…">` và `deK-video.js` **giữa** hai dòng chú thích `EXAM-DATA`; tăng `?v=` trên **mọi** thẻ `link`/`script`. Không cần sửa `app.js` (trang `#/de` tự đọc `DSTT.exams`).
- Kiểm tra: `node --check data/de-thi/deK.js` rồi `node .claude/skills/giai-de/scripts/check-exams.js K` → phải “KHÔNG CÓ LỖI ✔” (trước khi có video chỉ còn cảnh báo “chưa có video”).

## 3. Video giải — `data/de-thi/deK-video.js` (giao Sonnet, mẫu prompt ở prompts.md)

`E.video = { id: "deK", title, icon, parts: [ {sec:"Mở đầu"…}, {sec:"Câu 1"…}, …, {sec:"Câu 6"…}, {sec:"Tổng kết"…} ] }`; mỗi câu 4 cảnh `hook` (đọc đề) → `recall` (nhận diện dạng, kiến thức) → `practice` (dừng `wait` để tự làm, rồi 8–16 bước nhỏ) → `summary` (thang điểm & bẫy). `say` không chứa `$`/`\`. Mỗi video 25–45 phút. Lớp HTML như video bài giảng (xem `.claude/skills/dai-so-tt/reference.md`). Trình phát: `D.player(host, "de", E.video, …)`; link tới đúng câu: `#/de/K/video/C%C3%A2u%203`.

## 4. PDF lời giải — `de-thi/deK.tex` (giao Sonnet)

Khung từ `de-thi/de1.tex` (preamble lấy từ `bai-giang/chuong5.tex`, không thêm gói, không định nghĩa `\lg`): trang 1 là đề (90 phút, 6 câu, điểm), sau đó mỗi câu: hướng suy nghĩ, lời giải đánh số, khung đáp số, bẫy, bảng thang điểm, kiến thức sử dụng. Biên dịch `cd de-thi && xelatex -interaction=nonstopmode deK.tex` **2 lần**, sửa mọi dòng `!`. Mô hình chính xem lại log và ít nhất 1 trang PDF.

## 5. Kiểm tra web

```bash
S="<scratchpad>/pt"; mkdir -p "$S" && cd "$S" && [ -d node_modules/puppeteer-core ] || npm i puppeteer-core@23 --silent
cd "<dự án>"; node .claude/skills/giai-de/scripts/check-exams.js            # mọi đề: điểm, chương, kb, KaTeX, video
MSYS_NO_PATHCONV=1 NODE_PATH="$S/node_modules" node .claude/skills/giai-de/scripts/check-exams-site.js "<dự án dạng D:/...>" "$S/shots-de" K
```

Yêu cầu: `KHÔNG CÓ LỖI JS`; mọi trang `tràn ngang: 0`, `khung cắt công thức: 0`, `katex-errors: 0`, `$ chưa render: 0` ở cả `pc` và `m` (điện thoại 360 px). Xem bằng Read ít nhất `m__de_K.png`, `m__de_K_video.png`, `pc__de.png`.

## 6. README, GitHub, báo cáo

1. README: cập nhật mục `## 📝 Bài tập mẫu` (bảng đề × câu × chương, chủ đề từng câu, số phút video) — giao Sonnet được.
2. `git config user.email` phải là `anhtuan13112007@gmail.com`. `git add` file đề, video, tex, pdf, index.html, README (không add .aux/.log/.out). Commit tiếng Việt, ví dụ `Bài tập mẫu: thêm Đề số K — lời giải, video giải, PDF LaTeX`, kết thúc bằng dòng attribution theo hướng dẫn hệ thống. `git push origin main`; kiểm tra `curl -sI https://anhtuan13112007-bit.github.io/on-tap-dai-so-hhgt1/data/de-thi/deK.js` trả 200 (Pages cập nhật sau ~1 phút).
3. Báo cáo ngắn: đề đã thêm (chương từng câu, chủ đề), kết quả kiểm tra, lỗi/nghi vấn trong đề gốc, link web `https://anhtuan13112007-bit.github.io/on-tap-dai-so-hhgt1/#/de/K`.
