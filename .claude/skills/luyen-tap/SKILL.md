---
name: luyen-tap
description: Làm "video giải bài" cho một chương của web AT ĐSTT (Đại số & Hình học giải tích 1) — mỗi bài tự luận trong "Luyện tập 4 dạng" và mỗi ví dụ mẫu trong "Dạng bài & cách giải" thành MỘT video riêng, giải thật chậm, trình bày NHIỀU CÁCH (kể cả lý thuyết chương khác), chỉ ra cách nhanh nhất khi thi và mẹo nhìn nhanh; kèm hộp chữ "Các cách giải · Nên chọn · Mẹo" dưới lời giải, kiểm tra web, cập nhật README, đẩy GitHub (Pages + Vercel tự cập nhật). Dùng khi người dùng gõ /luyen-tap N, "video giải bài chương N", "làm video luyện tập chương N".
argument-hint: "N (số chương 0–5)"
---

# luyen-tap — video giải bài + "các cách giải" cho Chương N

Người dùng: sinh viên sư phạm Toán, ôn **Đại số và Hình học giải tích 1** (giáo trình Tạ Lê Lợi; PDF `Chương 0.pdf` … `Chương 5.pdf`, `Bài tập 5 chương.pdf` ở thư mục gốc). Mọi nội dung tiếng Việt. **Mẫu chuẩn đã làm: Chương 4** — đọc `data/luyen-tap/c4-cach.js` và 2–3 file `data/luyen-tap/c4/*.js` (ví dụ `d10.js`, `e10.js`) trước khi làm chương khác.

`$ARGUMENTS` = số chương N (0..5). Trống → hỏi lại.

Yêu cầu gốc của người dùng (13/12/2026):
- Mỗi bài tự luận (`C.essay`: e*, lt*, x* — **tất cả**) và mỗi ví dụ mẫu của dạng bài (`C.methods[].example`, id `dK`) là **một video riêng**, giải **thật chậm, dễ hiểu**, **10–25 phút**.
- Vì cùng một dạng có nhiều lý thuyết (ví dụ ma trận nghịch đảo: Gauss–Jordan Ch. II hay phụ hợp Ch. V), video phải **nêu lý thuyết của nhiều cách (kể cả chương khác), giải bằng nhiều cách, chỉ ra cách tối ưu khi thi**, và **mẹo** làm nhanh / nhìn nhanh hướng giải.
- Có thêm **hộp chữ** "Các cách giải · Nên chọn · Mẹo" dưới lời giải trên web.
- Sonnet subagent **effort high** phụ giúp.

## Phân công

Mô hình chính: lập "bản đồ nhiều cách giải" `data/luyen-tap/cN-cach.js` (**toán + kiểm SymPy**), nối web, kiểm tra, README, commit, push, báo cáo.
Sonnet (`model: "sonnet"`, `subagent_type: "general-purpose"`, `effort: "high"`, `run_in_background: true`): viết video, **4 video / agent**, chạy song song. Mẫu prompt: [prompts.md](prompts.md) (thay `{N}`, `{K}`, id). Ghép mỗi `dK` với các bài `related` của nó trong cùng một agent; thêm 1–3 dòng "Ghi chú riêng cho nhóm này" (dạng gì, cách nào là trọng tâm, bẫy, lưu ý đề in sai đã biết). Không đoán kết quả khi agent chưa xong.

## 1. Bản đồ nhiều cách — `data/luyen-tap/cN-cach.js`

1. Đọc `data/cN-exercises.js` (essay), `data/cN-solutions-essay.js` (lời giải đã kiểm), `data/cN-content.js` (`methods`, `sections`). Mục `dstt-lab-conventions` trong memory liệt kê lỗi in của giáo trình đã biết — giữ nguyên đề, ghi chú.
2. Với **mỗi** id (14 ví dụ dạng + mọi bài tự luận) liệt kê 2–4 cách thật sự khác nhau, mỗi cách ghi: tên, **nguồn kiến thức (Ch. … §…)**, phép tính then chốt / kết quả trung gian, ⏱ ước thời gian khi thi. Sau đó 🏆 *Nên chọn khi thi* (cho bài này + quy tắc chung) và ⚡ *Mẹo nhìn nhanh & bẫy*. Gợi ý cách liên chương hay dùng:
   - nghịch đảo: $2\times2$ phụ hợp (Ch. V) · $\ge3$ Gauss–Jordan (Ch. II) · $(P\mid B)\to(I\mid P^{-1}B)$ không cần $P^{-1}$;
   - hạng / có nghiệm / đẳng cấu: định thức con (Ch. V) thay vì khử; Kronecker–Capelli; Cramer cho hệ nhỏ;
   - Ker của ma trận 3 cột hạng 2 = **tích có hướng** hai dòng (Ch. I); tập nghiệm hai mặt phẳng = giao tuyến;
   - đếm số chiều + một phần tử hiển nhiên (định lý số chiều) thay vì giải hệ; đa thức khác bậc thì ĐLTT; lập luận bậc;
   - $A^n$: chéo hóa / đa thức triệt tiêu $A^2-(\operatorname{tr}A)A+(\det A)I=O$ (ghi rõ ngoài giáo trình nếu dùng Cayley–Hamilton);
   - phép thử nhanh: thay lại, $\det$, vết, $A^2=I$, vector bất động.
   Bài chứng minh thuần lý thuyết chỉ có 1 hướng hợp lý → nói thẳng và đưa 2 cách **trình bày**, không bịa cách.
3. **Mọi** con số của cách thay thế kiểm bằng SymPy (script trong scratchpad, `python -I`).
4. Khuôn file: helper `K(n, tên, nguồn, nội dung, thời gian)`, `BEST(…)`, `MEO(…)` như `c4-cach.js`; `C.cach = { d1: …, e1: … }`. Chuỗi LaTeX là `R\`…\``, **không** `${` (chuyển vị: `$\,{}^tA$`), `<` trong công thức viết `\lt`.
5. `node --check` rồi `node .claude/skills/luyen-tap/scripts/check-luyen-tap.js N` → phải hết lỗi (KaTeX, thiếu mục); cảnh báo "chưa có video" là bình thường lúc này.

## 2. Video (giao Sonnet) — `data/luyen-tap/cN/<id>.js`

`(window.DSTT.giaiVideos = window.DSTT.giaiVideos || {})["N/<id>"] = { id: "g-<id>", title, icon: "🎥", parts: [...] }`. Phần bắt buộc: **"Đề bài"** (đầu) · "Nhận diện" · "Lý thuyết cần dùng" · **"Cách k — …"** (mỗi cách một phần) · **"Chọn cách nào?"** · "Mẹo & bẫy" · **"Tổng kết"** (cuối). Có `wait` 60–180 s trước mỗi cách/ý. Tạo thư mục `data/luyen-tap/cN/` trước khi giao.

## 3. Nối web (đã có sẵn từ Chương 4 — chỉ thêm dữ liệu)

- `index.html`: thêm 2 dòng **giữa** chú thích `LUYEN-TAP`: `data/luyen-tap/cN-cach.js?v=…` rồi `data/luyen-tap/cN-index.js?v=…`; tăng `?v=` trên **mọi** thẻ `link`/`script`.
- `cN-index.js` **sinh tự động**: `node .claude/skills/luyen-tap/scripts/check-luyen-tap.js N --index` (chạy lại sau khi mọi video xong).
- **Làm một phần chương** (ví dụ "một nửa", Ch. V đợt 1 ngày 14/12/2026 = e1–e12 + d2, d3, d5, d6, d7, d9): `cN-cach.js` chỉ cần các id của đợt; chạy checker **kèm danh sách id** (`check-luyen-tap.js N id1,id2,… --index`) — id ngoài danh sách được bỏ qua, còn `--index` luôn gom **mọi** video đã có trong `data/luyen-tap/cN/`. Đợt sau: **thêm** mục vào `C.cach` (không ghi đè), sửa dòng "Đợt …" ở đầu file.
- `app.js` (không cần sửa): tab **🎥 Video giải bài** `#/c/N/giai[/id]` chỉ hiện khi chương có `giaiIdx`; nút "🎥 Video giải · x phút" ở mỗi bài tự luận và mỗi dạng bài; hộp `D.cachHTML` dưới lời giải. Video tải lười khi mở (`D.loadGiai`).

## 4. Kiểm tra

```bash
node .claude/skills/luyen-tap/scripts/check-luyen-tap.js N --index     # KHÔNG CÓ LỖI ✔, không cảnh báo thời lượng
S="<scratchpad>/pt"; mkdir -p "$S" && cd "$S" && [ -d node_modules/puppeteer-core ] || npm i puppeteer-core@23 --silent
cd "<dự án>"; MSYS_NO_PATHCONV=1 NODE_PATH="$S/node_modules" node .claude/skills/luyen-tap/scripts/check-luyen-tap-site.js "<dự án dạng D:/...>" "$S/shots-lt" N
```
Chạy nền (≈ 10 phút: bấm qua từng bước mọi video, cả máy tính và điện thoại 360 px). Yêu cầu: `KHÔNG CÓ LỖI JS`, không dòng "CẦN SỬA" (slide tràn → giao lại agent hoặc tự sửa: tách `$$`, chia ma trận). Xem bằng Read ít nhất `m__c_N_giai_<id>.png` của 2 video và `m__c_N_practice_essay.png`.

## 5. README, GitHub, báo cáo

1. README: mục `## 🎥 Video giải bài (skill /luyen-tap)` — bảng chương × số video × tổng phút; cập nhật bảng tiến độ. (Giao Sonnet được; README dùng CRLF → sửa bằng Edit.)
2. `git config user.email` = `anhtuan13112007@gmail.com`. `git add data/luyen-tap index.html README.md` (+ `assets/` nếu đổi, `.claude/skills/luyen-tap` nếu đổi). Commit tiếng Việt, ví dụ `Video giải bài Chương N: X video (nhiều cách, cách tối ưu, mẹo) + hộp các cách giải`, kết thúc bằng dòng attribution theo hướng dẫn hệ thống. `git push origin main`.
3. Kiểm tra sau ~1–2 phút: `curl -sI https://anhtuan13112007-bit.github.io/on-tap-dai-so-hhgt1/data/luyen-tap/cN-index.js` và bản Vercel (`https://at-dstt.vercel.app/data/luyen-tap/cN-index.js`) trả 200.
4. Báo cáo ngắn: số video, tổng phút, cách liên chương nổi bật, nghi vấn trong nguồn, link `…/#/c/N/giai`.
