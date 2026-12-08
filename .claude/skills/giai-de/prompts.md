# Mẫu prompt giao việc cho subagent Sonnet (skill giai-de)

Gọi `Agent` với `model: "sonnet"`, `subagent_type: "general-purpose"`, `effort: "high"`, `run_in_background: true`. Thay `{K}` (và `{K2}` nếu giao 2 đề) trước khi gửi.

## A. Video giải đề

```
Bạn soạn "video giải đề" (slide động + giọng đọc tiếng Việt, không phải MP4) cho web ôn tập AT ĐSTT (Đại số & Hình học giải tích 1, ĐH Đà Lạt). Thư mục dự án: `D:\WEB VIBE CODE HỌC TẬP\WEB ĐSTT` (Windows; Bash là Git Bash; với nội dung có dấu `\` hãy dùng công cụ Write/Edit, KHÔNG dùng heredoc/sed vì Bash làm mất `\\`).

NHIỆM VỤ: tạo `data/de-thi/de{K}-video.js` — video giải THẬT CHẬM, CHI TIẾT đề số {K}. Nguồn (đề, hướng suy nghĩ, lời giải, đáp số, thang điểm — ĐÃ KIỂM TRA BẰNG SYMPY): `data/de-thi/de{K}.js`. KHÔNG tự giải lại hay đổi số liệu/đáp số; chỉ trình bày lại chậm hơn, chia nhỏ từng phép tính, giải thích "vì sao".
Mẫu giọng văn và lớp HTML: `data/de-thi/de1-video.js` (video giải đề đã có) và `data/c5-video-4.js`; mục "data/cN-video-k.js" trong `.claude/skills/dai-so-tt/reference.md`.

KHUÔN FILE:
(function () {
  const R = String.raw;
  const E = window.DSTT.exams.find((e) => e.id === {K});
  E.video = { id: "de{K}", title: "Giải chi tiết Đề số {K}", icon: "🎬", parts: [
    { sec: "Mở đầu", title: "Cấu trúc đề và chiến lược 90 phút", scenes: [ {title:"Lời chào", kind:"intro", steps:[...]}, {title:"Phân bổ thời gian", kind:"summary", steps:[...]} ]},
    { sec: "Câu 1", title: "<topic>", scenes: [
      { title: "Đọc đề", kind: "hook", steps: [...] },
      { title: "Nhận diện dạng & kiến thức cần dùng", kind: "recall", steps: [...] },
      { title: "Giải từng bước", kind: "practice", steps: [...] },      // bước đầu wait 120–240 s "Em hãy dừng lại tự làm trước"
      { title: "Thang điểm & bẫy hay gặp", kind: "summary", steps: [...] } ]},
    ... "Câu 2" … "Câu 6" (sec đúng chuỗi "Câu n"),
    { sec: "Tổng kết", title: "Tổng ôn cả đề", scenes: [ { title: "Những điều cần nhớ", kind: "recap", steps: [...] } ] } ] };
})();
Mỗi bước: { html: R`...`, say: "...", wait: 120 } (wait tùy chọn, giây).

YÊU CẦU: "Giải từng bước" 8–16 bước/câu, mỗi bước 1–2 phép biến đổi + vì sao; wait riêng trước mỗi ý a), b), c) (60–150 s). `say` tiếng Việt đọc được, đọc toán bằng chữ, KHÔNG có `$` hay `\`, 150–600 ký tự. `html`: LaTeX trong `$...$`/`$$...$$`; lớp `h3`, `.big`, `.callout`, `.chips > .chip.c1..c5`, `.box.def|thm|pf|ex|warn|sum|q` + `<span class="lbl">`, `.step > b.n`, `.hl/.ok/.bad`, `.two`, `table.mini`; KHÔNG dùng `data-widget`. Slide ngắn cho điện thoại: ma trận rộng (≥ 6 cột) chỉ hiện dòng thay đổi hoặc chia 2 bước; mỗi `$$` một công thức. Mọi chuỗi LaTeX là R`...`; KHÔNG viết `${` (chuyển vị: `$\,{}^tA$`), không backtick trong nội dung, `<` viết `\lt`. Video 25–45 phút (bước = max(2.5, ký tự say/15) + 0.8 + wait giây), không độn chữ.

KIỂM TRA (sửa đến khi sạch): `node --check data/de-thi/de{K}-video.js`; `node ".claude/skills/giai-de/scripts/check-exams.js" {K}` phải in "KHÔNG CÓ LỖI ✔".
KHÔNG sửa file khác, không commit. TRẢ VỀ: đường dẫn file, số bước + thời lượng (theo check-exams), xác nhận sạch, chỗ nghi ngờ trong lời giải gốc (không tự sửa).
```

## B. PDF lời giải LaTeX

```
Bạn soạn file LaTeX lời giải chi tiết cho đề thi thử số {K} môn Đại số & Hình học giải tích 1 (ĐH Đà Lạt) của web AT ĐSTT. Thư mục dự án: `D:\WEB VIBE CODE HỌC TẬP\WEB ĐSTT` (Bash là Git Bash, làm mất `\\` trong heredoc/sed — tạo/sửa .tex bằng Write/Edit).

NHIỆM VỤ: tạo `de-thi/de{K}.tex`, biên dịch ra `de-thi/de{K}.pdf`. Khung: sao chép từ `de-thi/de1.tex` (cùng preamble, môi trường, bố cục) — KHÔNG thêm gói, KHÔNG định nghĩa `\lg`.
NGUỒN (đã kiểm SymPy — chỉ trình bày, KHÔNG giải lại, KHÔNG đổi đề/số liệu/đáp số): `data/de-thi/de{K}.js` — mảng `q` 6 câu: `n`, `pts`, `ch`, `topic`, `q` (đề), `idea`, `sol` (HTML: `<ol class="step-list"><li>` bước, `<div class="ans-line">` đáp số, `<p><b>` tiêu đề ý, `<span class="why">` vì sao, `<div class="callout">` ghi chú), `kb` (mục giáo trình — tên mục ở `sections` của `data/cN-content.js`), `x`, `rubric` [mô tả, điểm].
CẤU TRÚC: trang 1 = đề ("AT ĐSTT — ĐỀ THI THỬ HỌC PHẦN ĐẠI SỐ VÀ HÌNH HỌC GIẢI TÍCH 1", "ĐỀ SỐ {K}", "Thời gian làm bài: 90 phút — Không sử dụng tài liệu", nguồn `src`, 6 câu "Câu n (x,x điểm):" nguyên văn, "— HẾT —"), `\newpage`; rồi mỗi câu một `\section*{Câu n (x,x điểm) — topic}`: Hướng suy nghĩ; Lời giải (enumerate); khung đáp số; bẫy/ghi chú; bảng thang điểm (Nội dung | Điểm, dòng tổng); Kiến thức sử dụng (Chương N, §mục tên mục); Kiến thức ngoài giáo trình nếu có.
HTML→LaTeX: `<b>`→`\textbf`, `<i>`→`\textit`, `⇒`→`$\Rightarrow$`, `✓`→`\checkmark`, bỏ emoji, `\lt`/`\gt`→`<`/`>`.
BIÊN DỊCH: `cd de-thi && xelatex -interaction=nonstopmode de{K}.tex` 2 LẦN; sửa mọi dòng `!` trong log, sửa overfull > 20pt; xem trang 1 và một trang lời giải bằng Read (pages).
KHÔNG sửa file khác, không commit. TRẢ VỀ: đường dẫn PDF, số trang, cảnh báo còn lại, chỗ nghi ngờ trong nguồn.
```
