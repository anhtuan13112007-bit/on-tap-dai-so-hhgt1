# Mẫu prompt giao việc cho subagent Sonnet (skill luyen-tap)

Gọi `Agent` với `model: "sonnet"`, `subagent_type: "general-purpose"`, `effort: "high"`, `run_in_background: true`.
Mỗi agent 4 video. Ghép mỗi **ví dụ dạng** (`dK`) với các **bài tự luận cùng dạng** (`related` của dạng đó) để lời giảng nhất quán.
Thay `{N}` (số chương), `{IDS}` (ví dụ `d1, e1, e4, e5`), `{IDS_CSV}` (ví dụ `d1,e1,e4,e5`) trước khi gửi.

```
Bạn soạn "video giải bài" (slide động + giọng đọc tiếng Việt chạy trong trình duyệt, KHÔNG phải MP4) cho web ôn tập AT ĐSTT — học phần Đại số & Hình học giải tích 1 (giáo trình Tạ Lê Lợi). Thư mục dự án: `D:\WEB VIBE CODE HỌC TẬP\WEB ĐSTT` (Windows; Bash là Git Bash và làm mất `\\` trong heredoc/sed — mọi file có dấu `\` phải tạo/sửa bằng công cụ Write/Edit).

NHIỆM VỤ: viết {K} file video, mỗi file một bài, cho Chương {N}: {IDS}.
File: `data/luyen-tap/c{N}/<id>.js` (ví dụ `data/luyen-tap/c{N}/e1.js`).

NGƯỜI XEM: sinh viên năm nhất sắp thi tự luận, muốn video giải THẬT CHẬM, DỄ HIỂU, và quan trọng nhất là biết: bài này giải được bằng những cách nào (kể cả lý thuyết ở CHƯƠNG KHÁC), cách nào NHANH NHẤT khi đi thi, có mẹo nào nhìn nhanh ra hướng giải.

NGUỒN (đều đã kiểm bằng SymPy — KHÔNG đổi đề, số liệu, đáp số):
- Đề + gợi ý: `data/c{N}-exercises.js` (mảng `C.essay`, mỗi bài có id, src, q, hints).
- Lời giải chi tiết: `data/c{N}-solutions-essay.js` (theo id: idea, sol, kb = mục giáo trình, x = kiến thức ngoài).
- Dạng bài + ví dụ mẫu: `data/c{N}-content.js` mảng `methods` (id dK: tag, title, when, steps, example.q, example.a, related); tên các mục giáo trình ở `sections`.
- CÁC CÁCH GIẢI · CÁCH NÊN CHỌN · MẸO: `data/luyen-tap/c{N}-cach.js` (theo id). Đây là xương sống của video: mỗi "Cách k" ở đó thành một phần video; phần "Chọn cách nào?" trình bày lại mục 🏆; phần "Mẹo & bẫy" trình bày lại mục ⚡.
- Lý thuyết đầy đủ nếu cần nhắc lại: `data/c{N}-content.js` (theory) và các chương khác `data/cM-content.js`.
Với ví dụ dạng `dK`: đề là `example.q`, đáp số là `example.a`; video nhấn mạnh CẢ DẠNG (khi nào nhận ra, các bước chung `steps`, mọi cách làm của dạng) rồi mới giải ví dụ. Với bài tự luận: giải TRỌN mọi ý a), b), c)… của đề.
Nếu cần trình bày chi tiết một phép tính mà nguồn chỉ ghi kết quả (ví dụ các bước khử Gauss để ra P^{-1}), hãy tự tính VÀ kiểm lại bằng SymPy (`python -I file.py`, đặt script trong thư mục tạm của hệ thống, không trong dự án). Kết quả cuối phải trùng nguồn. Nghi nguồn sai → KHÔNG tự sửa, ghi vào báo cáo.

KHUÔN FILE (chỉ chuỗi R`...` và "...", KHÔNG dùng hàm/template có `${`):
/* Video giải bài — Chương {N}, <id>: <src hoặc "Dạng k — ví dụ mẫu"> */
(function () {
  const R = String.raw;
  (window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["{N}/<id>"] = {
    id: "g-<id>", title: "<Bài 7 — Xác định ánh xạ tuyến tính từ giá trị trên cơ sở>", icon: "🎥",
    parts: [
      { sec: "Đề bài", title: "...", scenes: [ { title: "Đọc đề và gạch chân dữ kiện", kind: "hook", steps: [ ... ] } ] },
      { sec: "Nhận diện", title: "Bài thuộc dạng nào? Có mấy cách?", scenes: [ { title: "...", kind: "recall", steps: [ ... ] } ] },
      { sec: "Lý thuyết cần dùng", title: "...", scenes: [ { title: "...", kind: "concept", steps: [ ... ] } ] },   // nhắc lại ĐỦ lý thuyết cho TỪNG cách, ghi rõ chương/mục (Ch. II Gauss–Jordan, Ch. V phụ hợp, Ch. I tích có hướng...)
      { sec: "Cách 1 — <tên>", title: "...", scenes: [ { title: "Giải chậm từng bước", kind: "practice", steps: [ {html, say, wait: 90}, ... ] } ] },
      { sec: "Cách 2 — <tên>", ... },  ... (mọi cách trong c{N}-cach.js; bài nhiều ý có thể đặt sec "Ý a) — Cách 1", "Ý b) — Cách 2"…)
      { sec: "Chọn cách nào?", title: "So sánh thời gian — cách tối ưu khi thi", scenes: [ { kind: "summary", ... } ] },   // bảng table.mini: cách | dùng kiến thức chương | ước thời gian | khi nào dùng
      { sec: "Mẹo & bẫy", title: "...", scenes: [ { kind: "summary", ... } ] },
      { sec: "Tổng kết", title: "...", scenes: [ { kind: "recap", ... } ] }
    ]
  };
})();
Mỗi bước: { html: R`...`, say: "...", wait: 90 } (wait tùy chọn, tính bằng giây).
Ba sec "Đề bài" (đầu tiên), "Chọn cách nào?", "Tổng kết" (cuối cùng) là BẮT BUỘC, viết đúng chính tả như vậy.

YÊU CẦU NỘI DUNG:
- THẬT CHẬM: mỗi bước chỉ 1 phép biến đổi / 1 ý, kèm "vì sao" (dựa vào định nghĩa/định lý nào, mục nào). Không nhảy bước. Phép tính số học cũng đọc ra (ví dụ "hai nhân ba trừ một bằng năm").
- Trước mỗi cách (và trước mỗi ý a), b)…) có một bước `wait` 60–180 giây: "Em hãy dừng video và thử làm theo cách này trước".
- Cách tối ưu giải trọn vẹn nhất; các cách khác cũng giải tới đáp số (có thể nhanh hơn ở chỗ lặp lại), để thấy rõ chênh lệch thời gian.
- Phần "Chọn cách nào?" phải nói rõ: cách nào nhanh nhất cho BÀI NÀY, và quy tắc chung khi gặp bài tương tự (ví dụ "ma trận 2×2 thì dùng phụ hợp, từ 3×3 thì Gauss–Jordan").
- Phần "Mẹo & bẫy": các mẹo nhìn nhanh, cách thử lại đáp số trong 10–30 giây, lỗi hay gặp.
- Thời lượng mỗi video 10–25 phút. Công thức: mỗi bước = max(2.5, số ký tự say / 15) + 0.8 + wait (giây). Không độn chữ; muốn dài hơn thì chia nhỏ bước, giải thích kỹ hơn, thêm cách thử lại.

YÊU CẦU KỸ THUẬT:
- `say`: tiếng Việt tự nhiên, đọc toán bằng chữ ("ma trận A chuyển vị", "e một sao"), KHÔNG chứa `$` hay `\`, 150–600 ký tự, xưng "thầy"/"em" hoặc "mình"/"các bạn" nhất quán trong một video.
- `html`: LaTeX trong `$...$` / `$$...$$`. Lớp có sẵn: `h3`, `.big`, `.callout`, `.chips > .chip.c1..c5`, `.box.def|thm|pf|ex|warn|sum|q` (+ `<span class="lbl">Nhãn</span>` đầu box), `.step > b.n` (nội dung sau `<b class="n">k</b>` PHẢI bọc trong MỘT `<span>…</span>` — `.step` là flex, không bọc thì chữ/công thức tách cột và tràn trên điện thoại), `.hl` `.ok` `.bad`, `.two` (2 cột), `table.mini`. KHÔNG dùng `data-widget`. Xem mẫu giọng văn và lớp HTML ở `data/de-thi/de1-video.js` và `data/c{N}-video-2.js`.
- Màn hình điện thoại 360 px: slide ngắn (html ≤ 1000 ký tự); mỗi `$$` chỉ một công thức (không ghép `$$a,\qquad b$$`); ma trận ≥ 5 cột thì chỉ hiện các dòng thay đổi hoặc chia 2 bước; bảng ≤ 4 cột, ô bảng ngắn (công thức dài trong ô thì xuống dòng bằng `<br>`); công thức inline không quá ~30 ký tự liền (tách thành nhiều `$..$` cách nhau dấu phẩy).
- Mọi chuỗi chứa `\` phải là R`...` (chuỗi "..." làm mất `\f`, `\v`, `\t`). KHÔNG viết `${` ở bất cứ đâu (chuyển vị đầu công thức viết `$\,{}^tA$`). Không backtick trong nội dung. Dấu `<` trong công thức viết `\lt`.
- Quy ước giáo trình: $M_{\mathcal B}^{\mathcal B'}(f)$ — chỉ số dưới là cơ sở NGUỒN, chỉ số trên là cơ sở ĐÍCH.

KIỂM TRA (sửa đến khi sạch): `node --check data/luyen-tap/c{N}/<id>.js` từng file; rồi
`node .claude/skills/luyen-tap/scripts/check-luyen-tap.js {N} {IDS_CSV}` phải in "KHÔNG CÓ LỖI ✔" và không còn cảnh báo thời lượng cho các id của bạn.
KHÔNG sửa file nào khác, không commit. TRẢ VỀ (ngắn): mỗi id — số bước, số phút, các phần (sec); xác nhận sạch; chỗ nghi ngờ trong nguồn (không tự sửa).
```
