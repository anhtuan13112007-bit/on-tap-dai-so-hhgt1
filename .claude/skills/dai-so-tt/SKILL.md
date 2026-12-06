---
name: dai-so-tt
description: Làm tiếp web ôn tập "AT ĐSTT" (Đại số & Hình học giải tích 1, ĐH Đà Lạt) trong thư mục này — soạn trọn một chương (video có giọng đọc, lý thuyết tóm tắt, dạng bài, công cụ tương tác, flashcard, bài tập trắc nghiệm / đúng-sai / trả lời ngắn / tự luận, bài giảng LaTeX PDF), kiểm tra web, cập nhật README và đẩy lên GitHub. Dùng khi người dùng gõ /dai-so-tt, "đại-số-tt", "làm tiếp chương", "làm chương N" cho web ôn tập này.
argument-hint: "[số chương 0-5, bỏ trống = chương tiếp theo chưa làm]"
---

# dai-so-tt — làm tiếp một chương của web AT ĐSTT

Người dùng là sinh viên sư phạm Toán ĐH Đà Lạt, ôn môn **Đại số và Hình học giải tích 1** (giáo trình Tạ Lê Lợi). Mọi nội dung viết **tiếng Việt**. Chương 0 là **mẫu chuẩn**: chương mới phải đạt cùng chất lượng và cùng cấu trúc.

Đối số: `$ARGUMENTS` (số chương). Nếu trống thì chọn chương nhỏ nhất trong 1..5 chưa có `data/cN-content.js`. Nếu cả 6 chương đã xong, hỏi người dùng muốn bổ sung hay sửa gì.

## Phân công: việc nhẹ giao cho Sonnet (yêu cầu của người dùng)

Người dùng **cho phép và yêu cầu** giao các việc nhẹ cho subagent Sonnet để tiết kiệm: gọi công cụ Agent với `model: "sonnet"`, `subagent_type: "general-purpose"` và `effort` **bằng đúng mức nỗ lực của phiên hiện tại** (ví dụ phiên đang `medium` thì truyền `effort: "medium"`). Các việc độc lập thì gọi song song trong cùng một lượt rồi chờ kết quả (Yield); không tự đoán kết quả khi agent chưa xong.

| Giao cho Sonnet | Giữ ở mô hình chính |
|---|---|
| Đọc PDF giáo trình / file bài tập và **chép lại nguyên văn** (mục 0.3) | Giải toán, kiểm chứng SymPy, phát hiện lỗi in |
| Soạn, sửa, biên dịch `bai-giang/chuongN.tex` → PDF, sửa lỗi `!` trong log, xem trang PDF (mục 5) | Soạn dữ liệu `cN-*.js`, video, lời giải |
| Xem ảnh chụp màn hình và báo chỗ lỗi hiển thị (mục 6) | Viết widget, sửa JS/CSS |
| Cập nhật bảng/danh sách trong README (mục 7.1) | Quyết định cuối, commit, push, báo cáo |

Mỗi prompt giao việc phải **tự đủ** (agent không thấy hội thoại): đường dẫn tuyệt đối của file, việc cần làm, quy ước cần giữ (tiếng Việt; giữ nguyên đề và số liệu; không thêm gói LaTeX; không định nghĩa `\lg`; dùng Edit/Write thay vì sed khi có `\`), và dạng kết quả cần trả về. Với việc đọc PDF: yêu cầu chép **đầy đủ, nguyên văn** từng định nghĩa / định lý / chứng minh / ví dụ / bài tập kèm số trang, viết công thức bằng LaTeX, và **đánh dấu `[KHÔNG CHẮC]`** chỗ chữ mờ hoặc nghi in sai, thay vì tự sửa. Với PDF bài giảng: đưa sẵn nội dung toán (đáp số đã kiểm bằng SymPy, danh sách lỗi in) để agent chỉ trình bày, không tự giải lại.

Mô hình chính vẫn chịu trách nhiệm về tính đúng: **đối chiếu** chỗ `[KHÔNG CHẮC]` (tự mở đúng trang PDF đó), kiểm lại log biên dịch và xem ít nhất 1–2 trang PDF trước khi commit.

## 0. Nạp bối cảnh (đọc trước khi viết gì)

1. Đọc `README.md` (bảng tiến độ) và [reference.md](reference.md) — **schema dữ liệu bắt buộc**.
2. Đọc mẫu: `data/c0-content.js`, `data/c0-exercises.js`, `data/c0-solutions.js`, `data/c0-solutions-essay.js`, `data/c0-video-1.js` (đọc lướt đủ để bắt chước giọng văn, độ dài, kiểu mẹo nhớ / bẫy), `bai-giang/chuong0.tex` (khung LaTeX, macro `\vd`, `\loigiai`, môi trường `dn`, `dl`, `meo`, `bay`, `ct`, `dang`).
3. **Giao cho Sonnet** (song song 2 agent): một agent đọc **toàn bộ** PDF lý thuyết `Chương N.pdf` (Read với `pages`, tối đa 20 trang/lần), một agent đọc **toàn bộ** `Bài tập 5 chương.pdf` (14 trang) để lấy đúng phần bài tập của chương N (tiêu đề phần: "I. Không gian vector hình học", "II. Ma trận - Hệ phương trình tuyến tính", "III…", "IV…", "V…"). Mỗi agent ghi bản chép nguyên văn ra file `.md` trong scratchpad và trả về đường dẫn + danh sách chỗ `[KHÔNG CHẮC]`. Mô hình chính đọc các file `.md` đó, tự mở PDF đối chiếu những chỗ đáng ngờ.
4. Nếu chưa chắc một công thức, ký hiệu hay hình vẽ trong PDF (chữ mờ, mâu thuẫn): **hỏi người dùng** bằng AskUserQuestion thay vì đoán. Gom các câu hỏi lại, hỏi một lần.

## 1. Giải và kiểm chứng toán học TRƯỚC khi soạn

- Giải **mọi** bài tập của chương trong file bài tập. Kiểm chứng đáp số bằng **SymPy** (`python` có sẵn sympy): ma trận, định thức, hạng, nghịch đảo, hệ phương trình, khoảng cách, góc, tọa độ…
- **Giữ nguyên** đề bài, số liệu, đáp án gốc. Nếu phát hiện giáo trình in sai: KHÔNG tự sửa đề; thêm khối `warn` "Lưu ý về…" trên web + `bay` trong LaTeX, và báo người dùng ở cuối.
- Viết script kiểm tra vào thư mục scratchpad, không để trong dự án.

## 2. Soạn dữ liệu chương — `cN-content.js`, `cN-exercises.js`, `cN-solutions.js`, `cN-solutions-essay.js`, `cN-video-k.js`

Theo đúng schema trong reference.md. Mục tiêu tối thiểu (tương đương Chương 0):

| Phần | Số lượng gợi ý |
|---|---|
| `goals` | 4–6 mục tiêu |
| `mindmap` | 4–5 nhánh, mỗi nhánh có `t` trỏ tới id mục lý thuyết |
| `theory` | 6–10 mục; mỗi mục có def/thm/formula + ít nhất 1 `tip` (mẹo nhớ) và `warn` (bẫy) khi hợp lý |
| `methods` | 10–14 dạng bài (nhận diện, các bước, ví dụ có lời giải, `related` tới bài tự luận) |
| `sections` | **mọi** mục nhỏ của giáo trình (1.1, 1.2, …) → `t` (mục lý thuyết) + `v` (video bài giảng chứa mục đó) |
| `videos` (file `cN-video-k.js`) | **mỗi mục lớn một video dài 20–60 phút** (xem dưới) |
| `quickVideos` | 4–5 video ôn nhanh 5–7 phút, mỗi video 3–4 cảnh, mỗi cảnh 2–4 bước |
| `lab` | 4–6 công cụ tương tác (xem mục 3) |
| `flashcards` | 25–35 thẻ |
| `match` | 12–14 cặp, **vế phải không trùng nhau** |
| `mcq` | ≥ 30 câu, 4 phương án, có giải thích; không viết “cả A và B”, vì phương án được xáo thứ tự |
| `tf` | ≥ 12 câu × 4 ý (trộn đúng/sai, không để toàn Đúng) |
| `short` | ≥ 20 câu đáp số là **một số** (có `tol` nếu làm tròn) |
| `essay` | **mọi** bài trong file bài tập của chương (`src: "Bài k — Giáo trình"`, id `e1..`), các bài tập nằm trong phần lý thuyết (`lt1..`), và ≥ 5 bài bổ sung (`x1..`); mỗi bài có 2–3 `hints` và `sol` chi tiết |

Chuyển bài tự luận gốc thành trắc nghiệm, đúng/sai, trả lời ngắn khi phù hợp, và bổ sung bài mới cùng dạng.
Mọi `t` của câu hỏi phải trỏ tới một id có thật trong `methods`.

### Video bài giảng dài (yêu cầu của người dùng — bắt buộc)

Mỗi **mục lớn** của chương (ví dụ “1. Các cấu trúc đại số cơ bản”, “2. Trường số phức”) là **một video** trong file `data/cN-video-k.js`, dài **20–60 phút hoặc hơn**, giảng như cho **học sinh lớp 12**. Video gồm phần Mở đầu, rồi với **từng mục nhỏ** (1.1, 1.2, …) đi đúng 5 bước:

1. `hook`: ví dụ quen thuộc ở THPT;
2. `recall` + `concept`: dẫn tới khái niệm mới, gợi nhớ kiến thức THPT hoặc chương trước có liên quan;
3. `proof`: chứng minh dễ hiểu, **chỉ khi giáo trình có chứng minh**;
4. `summary`: tóm tắt cần nhớ;
5. `practice`: bài luyện tập theo đúng các **dạng bài** (`methods`), giải **chậm, chi tiết** từng bước, có `wait` để học sinh tự làm trước.

Cuối video có phần `recap` tổng ôn toàn bộ. Schema và lớp HTML: reference.md. Mẫu: `data/c0-video-1.js` … `c0-video-3.js`.

### Lời giải chi tiết (yêu cầu của người dùng — bắt buộc cho MỌI lời giải)

Mọi lời giải (ví dụ dạng bài, TN, Đ/S, TLN, tự luận, bài giảng trong video) phải: ghi **rất chi tiết từng bước** và **vì sao**; nêu **mục giáo trình** đã dùng (`kb`); nếu dùng kiến thức **ngoài giáo trình** (THPT, chương khác, mẹo) thì **giải thích rõ** trong `x`. Tự luận có thêm `idea` (hướng suy nghĩ). Ghi trong `cN-solutions.js` và `cN-solutions-essay.js` (schema ở reference.md). Đáp số phải khớp đáp án gốc và đã kiểm bằng SymPy.

Quy ước LaTeX trong chuỗi `R\`...\``: `$...$` inline, `$$...$$` display; dùng `\dfrac` khi cần, vectơ dùng `\vec{u}` (hoặc `\overrightarrow{AB}`); ma trận dùng `\begin{pmatrix}...\end{pmatrix}`. **Không** viết chuỗi `${` (sẽ bị hiểu là nội suy JS) và không dùng dấu backtick trong nội dung.

## 3. Công cụ tương tác (Phòng thí nghiệm + hình trong video)

Thêm widget mới vào `assets/js/widgets.js` dạng `W.ten = function (host, opt) {...}` (theo mẫu `W.division`, `W.euclid`). Tôn trọng `opt.dark`/`opt.mini` nếu widget dùng trong video (`<div data-widget="ten" data-a="1"></div>`). Dùng `D.Fr` (phân số BigInt chính xác) cho tính toán ma trận/Gauss để ra kết quả đúng tuyệt đối. Gợi ý theo chương:

- **C1 Vector hình học:** vẽ vectơ 2D/3D (phép chiếu đơn giản) và cộng vectơ; máy tính tích vô hướng / có hướng / hỗn tạp; khoảng cách và góc giữa điểm, đường, mặt; lập phương trình mặt phẳng qua 3 điểm.
- **C2 Ma trận – Gauss:** máy tính ma trận (cộng, nhân, chuyển vị, lũy thừa); **khử Gauss từng bước** (ghi phép biến đổi dòng); Gauss–Jordan tìm ma trận nghịch đảo; giải hệ, biện luận theo hạng.
- **C3 Không gian vector:** kiểm tra độc lập tuyến tính / hạng hệ vectơ; tìm cơ sở và số chiều của span; tọa độ theo cơ sở, ma trận chuyển cơ sở.
- **C4 Ánh xạ tuyến tính:** ma trận của ánh xạ theo cặp cơ sở; Ker / Im (cơ sở, số chiều, kiểm tra định lý số chiều); đổi cơ sở $P^{-1}AP$.
- **C5 Định thức:** Sarrus, khai triển Laplace từng bước, tính bằng Gauss (theo dõi dấu); quy tắc Cramer; ma trận phụ hợp và nghịch đảo.

Nếu cần tiện ích ma trận dùng chung, thêm vào `assets/js/core.js` (ví dụ `D.M`) — không phá các API hiện có (`D.Fr`, `D.P`, `D.Cx`).

## 4. Nối vào web

- `index.html`: thêm các thẻ `<script defer src="data/cN-....js?v=...">` theo thứ tự content → exercises → solutions → solutions-essay → video-1..k, **giữa** hai dòng chú thích `CHAPTER-DATA` (giữ thứ tự chương). Mỗi lần sửa CSS/JS/data, tăng `?v=` (ví dụ `?v=20270110a`) trên **mọi** thẻ `link`/`script` để điện thoại không dùng bản cũ.
- `assets/js/app.js`: mảng `COURSE` đã có đủ 6 chương; chỉ sửa `outline` nếu cần cho khớp giáo trình. Không cần sửa router.
- Sau khi thêm, chạy `node --check` cho mọi file JS đã sửa và chạy kiểm tra dữ liệu bằng node (xem reference.md, mục “Kiểm tra dữ liệu”).

## 5. Bài giảng PDF — `bai-giang/chuongN.tex`

**Giao cho Sonnet** (có thể chạy song song với mục 6 sau khi dữ liệu chương đã xong): đưa trong prompt đường dẫn `chuong(N-1).tex` làm khung, các file `data/cN-*.js` làm nguồn nội dung, danh sách đáp số đã kiểm SymPy và danh sách lỗi in; yêu cầu agent soạn, biên dịch 2 lần, sửa hết dòng `!`, xem 2–3 trang và báo số trang + cảnh báo còn lại. Mô hình chính kiểm lại log và xem 1–2 trang.

Sao chép khung từ `bai-giang/chuong0.tex` (preamble, macro, màu); nội dung gồm: Phần I tóm tắt lý thuyết, Phần II các dạng bài + ví dụ giải mẫu, Phần III bảng công thức, Phần IV đáp số nhanh bài tập chương. Không thêm gói LaTeX mới nếu chưa hỏi người dùng.
Biên dịch **2 lần**: `cd bai-giang && xelatex -interaction=nonstopmode chuongN.tex` (×2). Đọc `chuongN.log`, sửa mọi dòng bắt đầu bằng `!`; xem 2–3 trang PDF bằng Read để kiểm tra trình bày.
Lưu ý: không định nghĩa macro `\lg` (đã có sẵn trong LaTeX).

## 6. Kiểm tra web bằng trình duyệt

```bash
S="<scratchpad>/pt"; mkdir -p "$S" && cd "$S" && [ -d node_modules/puppeteer-core ] || npm i puppeteer-core@23 --silent
MSYS_NO_PATHCONV=1 NODE_PATH="$S/node_modules" node "<dự án>/.claude/skills/dai-so-tt/scripts/check-site.js" "<dự án dạng D:/...>" N "$S/shots"
```

Yêu cầu: `KHÔNG CÓ LỖI JS`, `katex-errors: 0`, `unrendered: []` ở mọi trang. Xem vài ảnh chụp (video, lý thuyết, lab, match, mobile_video) bằng Read để kiểm tra giao diện. Sửa đến khi sạch lỗi.

**Điện thoại (bắt buộc — người dùng học chủ yếu trên điện thoại):**

```bash
MSYS_NO_PATHCONV=1 NODE_PATH="$S/node_modules" node "<dự án>/.claude/skills/dai-so-tt/scripts/check-mobile.js" "<dự án dạng D:/...>" N "$S/shots-m"
node "<dự án>/.claude/skills/dai-so-tt/scripts/check-katex.js" N
```

Yêu cầu: mọi trang `tràn ngang: 0`, `khung cắt công thức: 0`, `.vlist hỏng: 0`, `katex-errors: 0`; check-katex báo `KHÔNG CÓ LỖI KaTeX`. Xem bằng Read ít nhất ảnh `m__c_N_methods.png`, `m__c_N_practice_mcq.png`, `m_video_step.png`: chỉ số, mũ, phân số, căn phải hiện đủ; chữ không bị cắt mép phải.
Mẹo shell trên máy này: Bash tool làm mất `\\` trong heredoc → viết script sửa file bằng Write rồi chạy; Git Bash đổi `#/c/0` thành đường dẫn → luôn đặt `MSYS_NO_PATHCONV=1`.

## 7. README và GitHub

1. Cập nhật bảng giữa `<!-- PROGRESS-TABLE -->` … `<!-- /PROGRESS-TABLE -->` trong `README.md`: trạng thái `✅ Hoàn thành` và số lượng thực tế (video: số bài giảng + thời lượng ước tính từ check-data.js, số video ôn nhanh; lý thuyết, dạng bài, TN, Đ/S, TLN, tự luận). Cập nhật mục Phòng thí nghiệm nếu có công cụ mới.
2. Commit bằng email của người dùng (đã cấu hình trong repo: `git config user.email` phải là `anhtuan13112007@gmail.com`; nếu khác thì đặt lại bằng `git config user.email anhtuan13112007@gmail.com` — chỉ cấu hình cục bộ cho repo này).
3. `git add` các file của chương (data, tex, pdf, js/css đã sửa, README) — không add file build LaTeX (.aux/.log/.out/.toc đã có trong .gitignore).
4. Commit message tiếng Việt, ví dụ `Chương N: <tên chương> — video, lý thuyết, dạng bài, lab, bài tập 4 dạng, bài giảng PDF`, kết thúc bằng dòng attribution theo hướng dẫn hệ thống (Co-Authored-By).
5. `git push origin main`. GitHub Pages tự cập nhật sau ~1 phút; kiểm tra `gh api repos/anhtuan13112007-bit/on-tap-dai-so-hhgt1/pages/builds/latest --jq .status` và `curl` tới `https://anhtuan13112007-bit.github.io/on-tap-dai-so-hhgt1/data/cN-content.js` trả 200. Nếu người dùng đã nối Vercel thì Vercel cũng tự deploy.

## 8. Báo cáo cuối (tiếng Việt, ngắn gọn)

- Đã làm chương nào, số lượng từng phần, công cụ tương tác mới.
- Kết quả kiểm tra (SymPy, trình duyệt, LaTeX — nêu cảnh báo còn lại nếu có).
- **Những chỗ nghi giáo trình in sai** (đã giữ nguyên đề, thêm lưu ý); thêm vào mục “Lỗi in trong giáo trình” của README.
- Link web + link repo; file đã tạo/sửa.
- Gợi ý chương tiếp theo: "Gõ `/dai-so-tt` để làm Chương N+1".
