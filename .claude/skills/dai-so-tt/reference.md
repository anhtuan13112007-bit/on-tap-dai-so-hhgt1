# Schema dữ liệu một chương (AT ĐSTT)

Mỗi chương có các file sau, nạp **theo đúng thứ tự** trong `index.html` (giữa hai dòng chú thích `CHAPTER-DATA`, mỗi thẻ có `?v=<phiên bản>` để trình duyệt điện thoại không dùng bản cũ trong bộ nhớ đệm):

| File | Nội dung |
|---|---|
| `data/cN-content.js` | khung chương, lý thuyết, dạng bài, **bảng mục `sections`**, `videos: []`, `quickVideos`, flashcard, lab, ghép cặp |
| `data/cN-exercises.js` | ngân hàng câu hỏi (mcq, tf, short, essay) |
| `data/cN-solutions.js` | lời giải chi tiết: `kb`/`x`/`example.d` cho dạng bài; `d` cho từng câu TN, Đ/S, TLN |
| `data/cN-solutions-essay.js` | lời giải chi tiết tự luận: `idea`, `sol` viết lại từng bước, `kb`, `x` |
| `data/cN-video-1.js` … `cN-video-k.js` | mỗi file một **video bài giảng dài** cho một mục lớn của chương (đẩy vào `C.videos`) |

## `data/cN-content.js`

```js
(function () {
  const R = String.raw;                       // giữ nguyên dấu \ của LaTeX
  window.DSTT = window.DSTT || { chapters: {} };
  window.DSTT.chapters[N] = {
    id: N, code: "CN", title: "Tên chương", subtitle: "Ý 1 · Ý 2 · Ý 3",
    color: "#a78bfa",                         // màu chương (C1 #a78bfa, C2 #34d399, C3 #fbbf24, C4 #f472b6, C5 #60a5fa)
    sourcePdf: "Chương N.pdf",                // PDF lý thuyết gốc (ở thư mục gốc)
    lecturePdf: "bai-giang/chuongN.pdf",
    sections: {                               // MỌI mục nhỏ của giáo trình → mục lý thuyết + video chứa nó
      "1.1": { title: "Tên mục 1.1", t: "t1", v: "bg1" },
      "1.2": { title: "...", t: "t2", v: "bg1" },
      "2.1": { title: "...", t: "t3", v: "bg2" }
    },
    goals: [R`...`],                          // HTML + LaTeX
    mindmap: { center: "Chương N", branches: [ { name, t: "t1", color, items: ["...", ...] } ] },
    lab: [ { icon: "🧮", title: "...", desc: R`...`, widget: "tenWidget", opts: { ... } } ],
    theory: [ { id: "t1", icon: "🧱", title: "...", blocks: [ { type, title, html } ] } ],
      // type ∈ def | thm | formula | ex | tip | warn | note
      // title bắt đầu bằng đúng chữ của loại (vd "Mẹo nhớ: ...", "Ví dụ") thì web tự bỏ nhãn trùng
    methods: [ { id: "d1", tag: "Ma trận", title: R`...`, when: R`...`, steps: [R`...`],
                 example: { q: R`...`, a: R`...` }, related: ["e3", "x1"] } ],
    videos: [],                               // video bài giảng dài nằm ở cN-video-k.js
    quickVideos: [ { id: "v1", title: "...", icon: "⚡", scenes: [            // video ôn nhanh 5–7 phút (định dạng cũ)
                { title: "Tên cảnh", steps: [ { html: R`...`, say: "Lời đọc tiếng Việt." } ] } ] } ],
    flashcards: [ { f: R`mặt trước`, b: R`mặt sau` } ],
    match: [ [R`vế trái`, R`vế phải`] ]     // vế phải phải khác nhau đôi một
  };
})();
```

## `data/cN-video-k.js` — video bài giảng dài (20–60 phút, một mục lớn)

```js
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[N];
  C.videos.push({
    id: "bg1", title: "1. Tên mục lớn", icon: "🧱",
    parts: [
      { sec: "Mở đầu", title: "...", scenes: [ { title: "Lời chào", kind: "intro", steps: [...] } ] },
      { sec: "1.1", title: "Tên mục 1.1", scenes: [               // sec phải là khóa có trong C.sections
        { title: "...", kind: "hook",     steps: [...] },          // ví dụ quen thuộc ở THPT
        { title: "...", kind: "recall",   steps: [...] },          // gợi nhớ kiến thức THPT / chương trước
        { title: "...", kind: "concept",  steps: [...] },          // khái niệm mới (định nghĩa, định lý)
        { title: "...", kind: "proof",    steps: [...] },          // CHỈ khi giáo trình có chứng minh — viết dễ hiểu
        { title: "...", kind: "summary",  steps: [...] },          // tóm tắt cần nhớ
        { title: "...", kind: "practice", steps: [...] }           // bài luyện theo đúng dạng bài, giải CHẬM từng bước
      ]},
      { sec: "Tổng ôn", title: "...", scenes: [ { title: "...", kind: "recap", steps: [...] } ] }
    ]
  });
})();
```

Mỗi bước: `{ html: R`...`, say: "Lời đọc.", wait: 8 }`.
- `say`: tiếng Việt **đọc thành tiếng được**, giọng thầy giảng cho học sinh lớp 12 (“a cộng i b”, “z ngang”, “phi trên hai”); **không** chứa `$` hay `\`.
- `wait` (giây, tùy chọn): dừng cho học sinh tự làm (“Em hãy dừng lại thử làm…”); trình phát hiện đếm ngược và nút “Tiếp ▶”.
- Thời lượng ước tính một bước = max(2,5; số ký tự `say` / 15) + 0,8 + `wait` giây. Một video cần ≥ 20 phút (check-data.js báo nếu thiếu).
- Lớp HTML dùng trong slide: `h3`, `.big`, `.callout`, `.chips > .chip.c1..c5`, `.box.def|thm|pf|ex|warn|sum|q` có `<span class="lbl">Nhãn</span>`, `.step > b.n`, `.hl/.ok/.bad`, `.two` (2 cột, tự xếp 1 cột trên điện thoại), `table.grid-t`, `table.mini`, `table.horner (td.hl)`, `<div data-widget="ten" data-a=".."></div>`.
- Lỗi in của giáo trình: dùng `.box.warn` “Lưu ý về giáo trình” ngay tại slide liên quan.
- Link tới đúng đoạn: `#/c/N/video/bg1/1.2` (trình phát nhảy tới mục 1.2).

## `data/cN-exercises.js`

```js
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[N];
  C.mcq   = [ { id: "m1", t: "d1", q: R`...`, o: [R`A`, R`B`, R`C`, R`D`], a: 1, e: R`giải thích ngắn` } ];   // a = chỉ số phương án đúng (0-3)
  C.tf    = [ { id: "tf1", t: "d2", stem: R`...`, items: [ { s: R`...`, a: true, e: R`...` } ×4 ] } ];
  C.short = [ { id: "s1", t: "d3", q: R`...`, ans: -1323, tol: 0.006, e: R`...` } ];                  // tol tùy chọn
  C.essay = [ { id: "e1", src: "Bài 1 — Giáo trình", t: "d1", q: R`...`, hints: [R`...`], sol: R`<p>...</p>` } ];
    // id: e1..ek (bài tập giáo trình, đúng số thứ tự), lt1.. (bài tập trong phần lý thuyết), x1.. (bổ sung)
})();
```

`id` phải **duy nhất trong chương** (tiến độ lưu theo `"N:id"`). `t` của mọi câu phải là id có trong `methods`.

## `data/cN-solutions.js` và `cN-solutions-essay.js` — lời giải chi tiết

Yêu cầu của người dùng: **mọi lời giải** phải chi tiết, ghi **mục kiến thức trong giáo trình** đã dùng, và **giải thích rõ** kiến thức ngoài giáo trình.

```js
(function () {
  const R = String.raw;
  const C = window.DSTT.chapters[N];
  const S = (...st) => `<ol class="step-list">${st.map((s) => `<li>${s}</li>`).join("")}</ol>`;  // bước B1, B2, …
  const A = (t) => `<div class="ans-line">${t}</div>`;                                                // dòng đáp số
  const X = { newton: R`<b>Nhị thức Newton (lớp 10):</b> ...` };   // kiến thức ngoài giáo trình, dùng lại nhiều lần
  const M = { d1: { kb: ["2.1", "2.2"], x: X.newton, d: S(R`...`, R`... <span class="why">(vì sao)</span>`) + A(R`...`) } };
  C.methods.forEach((m) => { const o = M[m.id]; if (o) { m.kb = o.kb; m.x = o.x; m.example.d = o.d; } });
  const Q = { m1: { d: S(...) + A(...) }, tf1: { d: ... }, s1: { d: ..., kb: ["3.5"] } };  // kb/x của câu ghi đè của dạng bài
  [...C.mcq, ...C.tf, ...C.short].forEach((q) => Object.assign(q, Q[q.id] || {}));
})();
```

- `kb`: mảng khóa của `C.sections` → web hiện chip “§2.3 Tên mục 🎬” (bấm mở lý thuyết / nhảy tới đoạn video) và link “Dạng bài”.
- `x`: HTML giải thích kiến thức ngoài giáo trình (ghi rõ học ở lớp mấy, công thức, vì sao dùng được).
- Câu hỏi: `d` = lời giải từng bước (hiện trong khung “📖 Lời giải chi tiết & kiến thức sử dụng” dưới phần giải thích).
- Tự luận: `idea` (🧠 Hướng suy nghĩ), `sol` viết lại bằng `S(...)`/`A(...)` (giữ nguyên **đáp số gốc**), `kb`, `x`.
- Dùng `H(R`a) $...$`)` cho tiêu đề ý có LaTeX — **luôn R`...`**, chuỗi `"..."` thường làm mất `\f`, `\v`, `\a` (lỗi KaTeX).

## Widget (assets/js/widgets.js)

```js
W.tenWidget = function (host, opt = {}) {
  const wrap = h(`<div> ...input... <button class="btn primary sm">Tính</button><div class="out"></div></div>`);
  function run() { /* tính bằng D.Fr / D.P / D.Cx ... */ out.innerHTML = `...$LaTeX$...`; D.math(out); }
  wrap.querySelector("button").onclick = run; run(); host.appendChild(wrap);
};
```

Lớp CSS có sẵn: `.field`, `.readout`, `.steps-table`, `input.w60/.w100/.wfull`, `.btn.primary.sm`. Ảnh SVG dùng `style="stroke:var(--cyan)"` (biến CSS không dùng được trong thuộc tính trình bày) và màu cố định khi `opt.dark`.

**Không bao giờ đặt tên class CSS trùng class nội bộ của KaTeX** (`.vlist`, `.mord`, `.base`, `.strut`, `.frac-line`, `.msupsub`…): trước đây `.vlist { display:grid }` làm mất chỉ số, phân số trên điện thoại. Danh sách video dùng `.video-list`.

## Kiểm tra dữ liệu

```bash
node ".claude/skills/dai-so-tt/scripts/check-data.js" N    # cấu trúc, video ≥ 20 phút, đủ mục, kb/d/idea, class .vlist
node ".claude/skills/dai-so-tt/scripts/check-katex.js" N   # biên dịch MỌI công thức (kể cả slide video) bằng KaTeX
```

check-data.js tự nạp mọi `data/cN-*.js` có trong `index.html` và báo: id trùng, `t` sai, `related` sai, `a` ngoài phạm vi, vế phải ghép cặp trùng, nhánh mindmap trỏ sai, widget không tồn tại, `say` chứa LaTeX, video thiếu mục / thiếu loại cảnh / ngắn hơn 20 phút, `kb` trỏ mục không có, câu thiếu `d`, tự luận thiếu `idea`.
