/* =========================================================
   APP — router + các trang
   ========================================================= */
(function () {
  const D = window.DSTT, { $, $$, h, esc, S } = D;
  const app = () => $("#app");
  let cleanups = [];
  const onLeave = (fn) => cleanups.push(fn);

  /* ---------- Thông tin toàn khóa ---------- */
  const COURSE = [
    { id: 0, code: "C0", title: "Kiến thức chuẩn bị", color: "#fb923c", outline: ["Nhóm – Vành – Trường", "Trường số phức", "Đa thức & phân thức"] },
    { id: 1, code: "C1", title: "Không gian vector hình học", color: "#2dd4bf", outline: ["Vector hình học", "Cơ sở Descartes – Tọa độ", "Công thức đại số các phép toán", "Đường thẳng và mặt phẳng"] },
    { id: 2, code: "C2", title: "Ma trận – Phương pháp khử Gauss", color: "#34d399", outline: ["Ma trận", "Các phép toán trên ma trận", "Phương pháp khử Gauss"] },
    { id: 3, code: "C3", title: "Không gian vector", color: "#fbbf24", outline: ["KGVT – KGVT con", "Cơ sở – Số chiều – Tọa độ", "Tổng – Tích – Thương"] },
    { id: 4, code: "C4", title: "Ánh xạ tuyến tính", color: "#f472b6", outline: ["Ánh xạ tuyến tính", "Ánh xạ tuyến tính và ma trận", "Không gian đối ngẫu"] },
    { id: 5, code: "C5", title: "Định thức", color: "#60a5fa", outline: ["Định thức", "Tính chất của định thức", "Tính định thức", "Ứng dụng của định thức"] }
  ];
  const TABS = [
    ["overview", "🗺️", "Tổng quan"], ["video", "🎬", "Video bài giảng"], ["theory", "📘", "Lý thuyết tóm tắt"], ["methods", "🧭", "Dạng bài & cách giải"],
    ["lab", "🧪", "Phòng thí nghiệm"], ["flash", "🃏", "Flashcard"], ["practice", "🎯", "Luyện tập 4 dạng"], ["giai", "🎥", "Video giải bài"], ["games", "⚡", "Mini game"], ["exam", "⏱️", "Đề kiểm tra"], ["pdf", "📄", "Tài liệu PDF"]
  ];
  // tab "Video giải bài" chỉ hiện ở chương đã có mục lục video giải (data/luyen-tap/cN-index.js — skill luyen-tap)
  const tabsOf = (C) => TABS.filter(([k]) => k !== "giai" || (C && C.giaiIdx));

  /* ---------- Top bar ---------- */
  D.refreshTop = function () {
    const lv = D.level();
    $("#chip-xp").innerHTML = `⚡ ${S.xp} XP<span class="lv"> · Lv${lv.lv}</span>`;
    $("#chip-streak").innerHTML = `🔥 ${D.streak()} ngày`;
    const m = Object.keys(S.mistakes).length; $("#nav-mistakes .nl").innerHTML = `Sổ lỗi sai${m ? ` <span class="pill bad">${m}</span>` : ""}`;
  };
  function setTheme(t) { document.documentElement.dataset.theme = t; S.theme = t; D.save(); $("#btn-theme").textContent = t === "dark" ? "🌙" : "☀️"; }

  /* =========================================================
     TRANG CHỦ
     ========================================================= */
  function pageHome() {
    const ready = Object.values(D.chapters).filter((c) => c.theory), lv = D.level();
    const sum = (k) => ready.reduce((a, c) => a + (c[k] || []).length, 0);
    const C = { videos: { length: sum("videos") }, theory: { length: sum("theory") }, methods: { length: sum("methods") }, mcq: { length: sum("mcq") }, tf: { length: sum("tf") }, short: { length: sum("short") }, essay: { length: sum("essay") }, flashcards: { length: sum("flashcards") }, lab: { length: sum("lab") } };
    const lastCh = ready.length ? Math.max(...ready.map((c) => c.id)) : 0;
    const okCount = Object.values(S.q).filter((r) => r.ok).length;
    const el = h(`<div>
      <section class="hero">
        <div>
          <span class="badge">● Đại học Đà Lạt · Sư phạm Toán · TN1105</span>
          <h1>Ôn tập <span class="grad">Đại số & Hình học giải tích 1</span></h1>
          <p class="muted" style="font-size:17px">Học qua video có giọng đọc, tóm tắt lý thuyết có mẹo nhớ, công cụ tương tác, flashcard lặp lại ngắt quãng, luyện tập đủ 4 dạng <b>trắc nghiệm · đúng/sai · trả lời ngắn · tự luận</b> và đề kiểm tra tính giờ.</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
            <a class="btn primary" href="#/c/${lastCh}/video">▶ Học Chương ${lastCh}</a>
            <a class="btn" href="#/c/0/practice">🎯 Luyện tập ngay</a>
            <a class="btn" href="#/de">📝 Bài tập mẫu — đề thi thử</a>
            <a class="btn ghost" href="#roadmap">Lộ trình học ↓</a>
          </div>
        </div>
        <div class="terminal"><div class="bar"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i><span>~/at-dstt — zsh</span></div><pre id="term"></pre></div>
      </section>
      <div class="grid g4">
        <div class="card stat"><div class="num" style="color:var(--cyan)">${S.xp}</div><div class="lbl">XP · Cấp ${lv.lv} — ${lv.title}</div><div class="progress" style="margin-top:8px"><i style="width:${(lv.cur / lv.need) * 100}%"></i></div></div>
        <div class="card stat"><div class="num" style="color:var(--amber)">🔥 ${D.streak()}</div><div class="lbl">ngày học liên tiếp</div></div>
        <div class="card stat"><div class="num" style="color:var(--green)">${okCount}</div><div class="lbl">câu hỏi đã làm đúng</div></div>
        <div class="card stat"><div class="num" style="color:var(--violet)">${Object.keys(S.badges).length}/${D.BADGES.length}</div><div class="lbl">huy hiệu đã mở khóa</div></div>
      </div>
      <div class="section-title" id="roadmap"><h2>🧭 Lộ trình 5 bước cho mỗi chương</h2><span class="mono">// học → nhớ → luyện → kiểm tra</span></div>
      <div class="roadmap">
        <div class="card"><div class="ico">🎬</div><h3>Xem video</h3><p class="muted">Slide động có giọng đọc; nắm “bức tranh lớn” trong 5–7 phút.</p></div>
        <div class="card"><div class="ico">📘</div><h3>Đọc tóm tắt</h3><p class="muted">Định nghĩa, định lý, <b>mẹo nhớ</b>, <b>bẫy hay gặp</b>; tự đánh dấu “đã nắm”.</p></div>
        <div class="card"><div class="ico">🃏</div><h3>Flashcard</h3><p class="muted">Hộp Leitner: thẻ nhớ kém sẽ quay lại thường xuyên hơn.</p></div>
        <div class="card"><div class="ico">🎯</div><h3>Luyện 4 dạng</h3><p class="muted">Trắc nghiệm, đúng/sai, trả lời ngắn, tự luận có gợi ý từng bước.</p></div>
        <div class="card"><div class="ico">⏱️</div><h3>Thi thử & sửa lỗi</h3><p class="muted">Đề tính giờ, chấm điểm; câu sai tự vào <b>Sổ lỗi sai</b>.</p></div>
      </div>
      <div class="section-title"><h2>📚 Các chương</h2><span class="mono">// giáo trình Tạ Lê Lợi — ĐH Đà Lạt</span></div>
      <div class="grid g3" id="chapters"></div>
      <div class="section-title"><h2>📝 Bài tập mẫu — đề thi thử & đề thi các năm</h2><span class="mono">// ${deMeta().t.length} đề thi thử · ${deMeta().g.length} đề thi thật</span></div>
      <a class="card chapter-card" href="#/de" style="--accent:#f59e0b;display:block"><div class="glow"></div><span class="code">ĐỀ THI THỬ & ĐỀ THI CÁC NĂM · TỰ LUẬN</span><h3>${deMeta().ex.length} đề tự luận: ${deMeta().t.length} đề thi thử phủ cả 6 chương${deMeta().g.length ? ` + ${deMeta().g.length} đề thi kết thúc học phần các năm` : ""}</h3>
        <p class="muted" style="margin:6px 0 0">Đề 1 là đề mẫu của giảng viên, ${deMeta().rt} cùng cấu trúc (90 phút, 6 câu) nhưng đổi nội dung và xáo thứ tự câu${deMeta().g.length ? `; ${deMeta().rg} chép nguyên văn đề thi kết thúc học phần các năm` : ""}. Mỗi đề có lời giải chi tiết + thang điểm, chế độ làm bài tính giờ có tự chấm, video giải chậm từng bước và file PDF lời giải soạn bằng LaTeX.</p></a>
      <div class="section-title"><h2>🧠 Bí kíp học để nhớ lâu</h2></div>
      <div class="grid g4">
        <div class="card"><h3>🔁 Gợi nhớ chủ động</h3><p class="muted">Đừng đọc lại — hãy <b>tự hỏi</b> rồi trả lời (flashcard, trắc nghiệm). Não nhớ cái nó phải “lôi ra”.</p></div>
        <div class="card"><h3>📅 Lặp lại ngắt quãng</h3><p class="muted">Ôn 1 ngày → 3 ngày → 1 tuần. Hộp Leitner làm việc này tự động.</p></div>
        <div class="card"><h3>🔀 Trộn dạng bài</h3><p class="muted">Luyện xen kẽ nhiều dạng giúp nhận diện “bài này dùng phương pháp nào” — kỹ năng quan trọng nhất khi thi.</p></div>
        <div class="card"><h3>🗣️ Kỹ thuật Feynman</h3><p class="muted">Sau mỗi video, tự giảng lại cho “một học sinh lớp 10”. Chỗ nào vấp là chỗ chưa hiểu.</p></div>
      </div>
    </div>`);
    const grid = el.querySelector("#chapters");
    COURSE.forEach((c) => {
      const ready = !!(D.chapters[c.id] && D.chapters[c.id].theory);
      const p = ready ? D.chapterProgress(c.id) : 0;
      const card = h(`<div class="card chapter-card ${ready ? "" : "locked"}" style="--accent:${c.color}"><div class="glow"></div>
        <span class="code">${c.code} ${ready ? "· SẴN SÀNG" : "· SẮP RA MẮT"}</span><h3>Chương ${c.id}. ${c.title}</h3>
        <ul>${c.outline.map((o) => `<li>${o}</li>`).join("")}</ul>
        <div style="margin-top:auto"><div class="progress"><i style="width:${p}%"></i></div><div class="muted mono" style="font-size:12px;margin-top:4px">${ready ? p + "% hoàn thành" : "🔒 đang biên soạn"}</div></div></div>`);
      if (ready) card.onclick = () => (location.hash = "#/c/" + c.id);
      grid.appendChild(card);
    });
    app().innerHTML = ""; app().appendChild(el);
    // terminal typing
    const lines = [
      ["k", "$ "], ["f", "at_dstt.on_tap"], ["", "(chuong="], ["s", ready.map((c) => c.id).join(",")], ["", ")\n"],
      ["s", `✔ ${C.videos.length} video bài giảng có giọng đọc\n`],
      ["s", `✔ ${C.theory.length} mục lý thuyết · ${C.methods.length} dạng bài\n`],
      ["s", `✔ ${C.mcq.length} trắc nghiệm · ${C.tf.length} đúng/sai · ${C.short.length} trả lời ngắn\n`],
      ["s", `✔ ${C.essay.length} bài tự luận có lời giải chi tiết\n`],
      ["s", `✔ ${C.flashcards.length} flashcard · ${C.lab.length} công cụ tương tác · 3 mini game\n`],
      ["k", "$ "], ["f", "at_dstt.streak"], ["", "()  "], ["c", `# 🔥 ${D.streak()} ngày — tiếp tục nào!\n`], ["k", "$ "]
    ];
    const term = el.querySelector("#term"); let li = 0, ci = 0, cur = null;
    const tick = () => {
      if (!document.body.contains(term)) return;
      if (li >= lines.length) { term.insertAdjacentHTML("beforeend", '<span class="cursor">&nbsp;</span>'); return; }
      if (!cur) { cur = document.createElement("span"); cur.className = lines[li][0]; term.appendChild(cur); }
      cur.textContent += lines[li][1][ci++];
      if (ci >= lines[li][1].length) { li++; ci = 0; cur = null; }
      setTimeout(tick, lines[li - 1] && lines[li - 1][0] === "s" && ci === 0 ? 120 : 18);
    };
    tick();
  }

  /* =========================================================
     TRANG CHƯƠNG
     ========================================================= */
  function pageChapter(ch, tab, sub) {
    const C = D.chapters[ch], meta = COURSE[ch];
    if (!C || !C.theory) {
      app().innerHTML = `<div class="card empty"><div style="font-size:54px">🛠️</div><h2>Chương ${ch}. ${meta ? meta.title : ""}</h2><p>Nội dung chương này đang được biên soạn. Hãy hoàn thành Chương 0 trước nhé!</p>
        ${meta ? `<ul style="display:inline-block;text-align:left">${meta.outline.map((o) => `<li>${o}</li>`).join("")}</ul>` : ""}<p><a class="btn primary" href="#/c/0">Về Chương 0</a></p></div>`;
      return;
    }
    tab = tab || "overview";
    const p = D.chapterProgress(ch);
    const el = h(`<div>
      <div class="ch-head"><div class="ring" style="--p:${p}"><span>${p}%</span></div>
        <div><div class="mono muted" style="font-size:12px">${C.code} · CHƯƠNG ${ch}</div><h1>${esc(C.title)}</h1><div class="muted">${esc(C.subtitle)}</div></div>
      </div>
      <div class="layout"><nav class="side">${tabsOf(C).map(([k, ic, nm], i) => `${k === "lab" || k === "exam" ? '<div class="sep"></div>' : ""}<a href="#/c/${ch}/${k}" class="${k === tab ? "active" : ""}">${ic} ${nm}${i < 10 ? `<span class="kbd">${i < 9 ? i + 1 : 0}</span>` : ""}</a>`).join("")}</nav>
      <section class="content" id="tab"></section></div></div>`);
    app().innerHTML = ""; app().appendChild(el);
    const T = el.querySelector("#tab");
    const fn = { overview: tabOverview, video: tabVideo, theory: tabTheory, methods: tabMethods, lab: tabLab, flash: tabFlash, practice: tabPractice, giai: tabGiai, games: tabGames, exam: tabExam, pdf: tabPdf }[tab] || tabOverview;
    fn(T, ch, C, sub);
    D.math(T);
  }

  /* ---------- Tổng quan ---------- */
  function tabOverview(T, ch, C) {
    T.innerHTML = `<div class="card"><h3>🎯 Mục tiêu chương</h3><ul class="goals">${C.goals.map((g) => `<li>${g}</li>`).join("")}</ul></div>
      <div class="section-title"><h2>🗺️ Bản đồ tư duy</h2><span class="mono">// bấm vào một ý để mở phần lý thuyết</span></div>
      <div class="mindmap"><div class="mm-center">${esc(C.mindmap.center)}</div>${C.mindmap.branches.map((b, i) => `<div class="mm-branch" style="--c:${b.color}"><h4>${b.name}</h4><ul>${b.items.map((it) => `<li data-br="${i}">${it}</li>`).join("")}</ul></div>`).join("")}</div>
      <div class="section-title"><h2>⚡ Bắt đầu nhanh</h2></div>
      <div class="grid g3">
        ${tabsOf(C).slice(1).map(([k, ic, nm]) => `<a class="card chapter-card" href="#/c/${ch}/${k}" style="--accent:var(--cyan)"><h3>${ic} ${nm}</h3><span class="muted" style="font-size:13.5px">${{ video: C.videos.length + " video có giọng đọc", theory: C.theory.length + " mục — mẹo nhớ & bẫy", methods: C.methods.length + " dạng bài có ví dụ", lab: (C.lab || []).map((l) => l.title).slice(0, 4).join(", ") + "…", flash: C.flashcards.length + " thẻ — hộp Leitner", practice: `${C.mcq.length} TN · ${C.tf.length} Đ/S · ${C.short.length} TLN · ${C.essay.length} TL`, giai: `${Object.keys(C.giaiIdx || {}).length} video giải chậm — nhiều cách, chỉ ra cách nhanh nhất khi thi`, games: "Thử thách 60s · Ghép cặp · Đúng/Sai siêu tốc", exam: "Đề tính giờ kiểu THPT 2025", pdf: "Bài giảng PDF & giáo trình gốc" }[k]}</span></a>`).join("")}
      </div>`;
    // mỗi nhánh có thể khai báo `t` = id mục lý thuyết tương ứng; nếu không có thì chia đều theo thứ tự
    const nb = C.mindmap.branches.length;
    $$("[data-br]", T).forEach((li) => (li.onclick = () => {
      const b = C.mindmap.branches[+li.dataset.br];
      const id = b.t || C.theory[Math.floor((+li.dataset.br * C.theory.length) / nb)]?.id || "";
      sessionStorage.setItem("dstt-open", id); location.hash = `#/c/${ch}/theory`;
    }));
  }

  /* ---------- Video ---------- */
  function tabVideo(T, ch, C, sub) {
    const [vid, sec] = (sub || "").split("/");
    const groups = [["🎓 Bài giảng đầy đủ theo từng mục", C.videos || []], ["⚡ Video ôn nhanh (5–7 phút)", C.quickVideos || []]].filter((g) => g[1].length);
    const all = groups.flatMap((g) => g[1]);
    T.innerHTML = `<div id="vgroups"></div><div id="pl"></div>
      <p class="voice-warn hidden">⚠️ Trình duyệt chưa có giọng đọc tiếng Việt nên video sẽ chạy kèm phụ đề, không có tiếng. Cách bật: máy tính dùng <b>Microsoft Edge</b> (có sẵn giọng HoaiMy/NamMinh) hoặc <b>Chrome</b>; điện thoại Android: Cài đặt → Quản lý chung → Ngôn ngữ → Chuyển văn bản thành giọng nói → chọn <b>Google</b> và tải dữ liệu giọng <b>Tiếng Việt</b>; iPhone: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Việt.</p>
      <p class="muted" style="font-size:13px">Phím tắt: <span class="mono">Space</span> phát/dừng · <span class="mono">← →</span> lùi/tiến một bước. Bấm vào <b>Mục lục</b> để nhảy tới từng mục nhỏ (1.1, 1.2…). Ở các bước 🏋️ luyện tập, video tự dừng vài giây để em tự làm trước. Xem hết video được +30 XP.</p>`;
    const vg = T.querySelector("#vgroups"), pl = T.querySelector("#pl");
    let cur = all.find((v) => v.id === vid) || all[0];
    const show = (startSec) => {
      D.stopAllAudio();
      vg.innerHTML = groups.map(([name, list]) => `<div class="video-group">${name}</div><div class="video-list">${list.map((v) => {
        const st = D.videoStats(v);
        return `<div class="card vitem ${v === cur ? "active" : ""}" data-v="${v.id}"><div class="vi">${v.icon}</div><div style="min-width:0"><div style="font-weight:700">${esc(v.title)}</div><div class="muted" style="font-size:12.5px">${st.parts > 1 ? st.parts + " mục · " : ""}${st.steps} bước · <span class="dur">≈ ${D.fmtMin(st.sec)}</span></div>${S.videos[ch + ":" + v.id] ? '<div class="seen">✔ đã xem</div>' : ""}</div></div>`;
      }).join("")}</div>`).join("");
      $$("[data-v]", vg).forEach((x) => (x.onclick = () => { cur = all.find((v) => v.id === x.dataset.v); history.replaceState(null, "", `#/c/${ch}/video/${cur.id}`); show(); pl.scrollIntoView({ behavior: "smooth" }); }));
      pl.innerHTML = ""; D.player(pl, ch, cur, () => show(), startSec);
      setTimeout(() => T.querySelector(".voice-warn")?.classList.toggle("hidden", D.viVoices().length > 0), 600);
    };
    show(sec); onLeave(D.stopAllAudio);
    if (sec) setTimeout(() => pl.scrollIntoView({ behavior: "smooth" }), 200);
  }

  /* ---------- Video giải bài (skill luyen-tap) ----------
     C.cach[id]   = HTML "Các cách giải · nên chọn · mẹo" (data/luyen-tap/cN-cach.js, tải sẵn)
     C.giaiIdx[id] = { title, steps, min } (data/luyen-tap/cN-index.js, sinh tự động)
     video: data/luyen-tap/cN/<id>.js → DSTT.giaiVideos["N/<id>"], chỉ tải khi mở */
  D.cachHTML = (ch, id) => { const c = ((D.chapters[ch] || {}).cach || {})[id]; return c ? `<div class="cg-box"><div class="cg-h">🔀 Các cách giải · Nên chọn cách nào khi thi · Mẹo</div>${c}</div>` : ""; };
  D.giaiBtn = (ch, id, label) => { const g = ((D.chapters[ch] || {}).giaiIdx || {})[id]; return g ? `<a class="btn sm" href="#/c/${ch}/giai/${id}">🎥 ${label || "Video giải"} · ${g.min} phút</a>` : ""; };
  const VER = (document.querySelector('script[src*="assets/js/app.js"]')?.src.split("?v=")[1]) || "";
  D.loadGiai = (ch, id) => new Promise((ok, no) => {
    const key = ch + "/" + id, G = (D.giaiVideos = D.giaiVideos || {});
    if (G[key]) return ok(G[key]);
    const s = document.createElement("script"); s.src = `data/luyen-tap/c${ch}/${id}.js?v=${VER}`;
    s.onload = () => (G[key] ? ok(G[key]) : no(new Error("thiếu dữ liệu"))); s.onerror = no; document.head.appendChild(s);
  });
  function tabGiai(T, ch, C, sub) {
    const idx = C.giaiIdx || {}, id = (sub || "").split("/")[0];
    const groups = [
      [`🧭 Ví dụ mẫu của ${C.methods.length} dạng bài`, C.methods.map((m, i) => ({ id: m.id, ico: "🧭", name: `Dạng ${i + 1} — ${m.tag}`, sub: m.title, q: m.example.q, back: `#/c/${ch}/methods`, goto: m.id }))],
      [`✍️ Bài tập tự luận (${C.essay.length} bài)`, C.essay.map((e) => ({ id: e.id, ico: "✍️", name: e.src, sub: (C.methods.find((m) => m.id === e.t) || {}).title || "", q: e.q, back: `#/c/${ch}/practice/essay/${e.id}` }))]
    ];
    const cur = groups.flatMap((g) => g[1]).find((x) => x.id === id);
    T.innerHTML = `<p class="muted">Mỗi video giải <b>một</b> bài thật chậm: đọc đề → nhận diện dạng → lý thuyết của <b>từng cách</b> (kể cả chương khác) → giải lần lượt từng cách → <b>chọn cách nhanh nhất khi thi</b> → mẹo &amp; bẫy. Video tự dừng ở các bước ⏸ để em làm trước.</p><div id="gplay"></div>` +
      groups.map(([name, list]) => `<div class="video-group">${name}</div><div class="video-list">${list.map((x) => {
        const g = idx[x.id];
        return `<a class="card vitem g-item ${x === cur ? "active" : ""}" href="#/c/${ch}/giai/${x.id}"><div class="vi">${x.ico}</div><div style="min-width:0"><div style="font-weight:700">${esc(x.name)}</div><div class="muted" style="font-size:12.5px">${x.sub}</div><div class="muted" style="font-size:12.5px">${g ? `${g.steps} bước · <span class="dur">≈ ${g.min} phút</span>` : "đang soạn"}</div>${S.videos[ch + ":g-" + x.id] ? '<div class="seen">✔ đã xem</div>' : ""}</div></a>`;
      }).join("")}</div>`).join("");
    if (!cur) return;
    const host = T.querySelector("#gplay");
    host.innerHTML = `<div class="card"><div class="q-head"><span class="qn">${esc(cur.name)}</span></div><div class="q-text">${cur.q}</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><a class="btn sm" href="${cur.back}" ${cur.goto ? `data-goto="${cur.goto}"` : ""}>📖 Lời giải bằng chữ</a>${C.cach && C.cach[cur.id] ? '<button class="btn sm" id="g-cach">🔀 Xem bảng các cách giải</button>' : ""}</div>
      <div class="hidden" id="g-cbox">${D.cachHTML(ch, cur.id)}</div></div><div id="gpl"><div class="card empty">⏳ Đang tải video…</div></div>`;
    const cb = host.querySelector("#g-cach");
    if (cb) cb.onclick = () => { const b = host.querySelector("#g-cbox"); b.classList.toggle("hidden"); D.math(b); cb.textContent = b.classList.contains("hidden") ? "🔀 Xem bảng các cách giải" : "🙈 Ẩn bảng các cách giải"; };
    const pl = host.querySelector("#gpl");
    D.loadGiai(ch, cur.id).then((v) => { if (!pl.isConnected) return; pl.innerHTML = ""; D.player(pl, ch, v, null); })
      .catch(() => { pl.innerHTML = `<div class="card empty">Video bài này chưa có.</div>`; });
    onLeave(D.stopAllAudio);
    setTimeout(() => host.scrollIntoView({ behavior: "smooth" }), 150);
  }

  /* ---------- Lý thuyết ---------- */
  const blkTitle = (b) => { const L = BT[b.type], ico = L.split(" ")[0], word = L.slice(ico.length + 1); if (!b.title) return L; return word.split(" / ").some((w) => b.title.toLowerCase().startsWith(w.toLowerCase())) ? ico + " " + b.title : L + " — " + b.title; };
  const BT = { def: "📌 Định nghĩa", thm: "⭐ Định lý / Mệnh đề", formula: "🧮 Công thức", ex: "✏️ Ví dụ", tip: "💡 Mẹo nhớ", warn: "⚠️ Bẫy / Lưu ý", note: "📝 Nhận xét" };
  function tabTheory(T, ch, C) {
    const open = sessionStorage.getItem("dstt-open"); sessionStorage.removeItem("dstt-open");
    T.innerHTML = `<div class="toolbar"><button class="btn sm" data-x="open">📂 Mở tất cả</button><button class="btn sm" data-x="close">📁 Thu gọn</button>
      <a class="btn sm" href="${C.lecturePdf}" target="_blank">⬇️ PDF bài giảng</a><button class="btn sm" data-x="print">🖨️ In trang này</button>
      <span class="muted">Đọc xong mục nào, bấm <b>“Đã nắm vững”</b> (+10 XP).</span></div>
      ${C.theory.map((s, i) => `<details class="theory-sec" id="${s.id}" ${(open ? open === s.id : i === 0) ? "open" : ""}><summary>${s.icon} <span>${i + 1}. ${s.title}</span>
        <span class="done-mark ${S.theory[ch + ":" + s.id] ? "ok" : ""}">${S.theory[ch + ":" + s.id] ? "✔ đã nắm" : "chưa học"}</span><span class="chev">▶</span></summary>
        <div class="body">${s.blocks.map((b) => `<div class="blk ${b.type}"><div class="bt">${blkTitle(b)}</div><div>${b.html}</div></div>`).join("")}
        <div><button class="btn sm ${S.theory[ch + ":" + s.id] ? "" : "green"}" data-done="${s.id}">${S.theory[ch + ":" + s.id] ? "✔ Đã nắm vững" : "✔ Đánh dấu đã nắm vững"}</button>
        <a class="btn sm ghost" href="#/c/${ch}/flash">🃏 Ôn bằng flashcard</a></div></div></details>`).join("")}`;
    T.querySelector('[data-x="open"]').onclick = () => $$("details", T).forEach((d) => (d.open = true));
    T.querySelector('[data-x="close"]').onclick = () => $$("details", T).forEach((d) => (d.open = false));
    T.querySelector('[data-x="print"]').onclick = () => { $$("details", T).forEach((d) => (d.open = true)); setTimeout(() => window.print(), 300); };
    $$("[data-done]", T).forEach((b) => (b.onclick = (ev) => {
      const k = ch + ":" + b.dataset.done; if (S.theory[k]) return;
      S.theory[k] = D.today(); D.save(); D.addXP(10, ev);
      b.textContent = "✔ Đã nắm vững"; b.classList.remove("green");
      const m = b.closest("details").querySelector(".done-mark"); m.textContent = "✔ đã nắm"; m.classList.add("ok");
    }));
    if (open) setTimeout(() => document.getElementById(open)?.scrollIntoView({ behavior: "smooth" }), 100);
  }

  /* ---------- Dạng bài ---------- */
  function tabMethods(T, ch, C) {
    T.innerHTML = `<p class="muted">Mỗi dạng gồm: <b>khi nào dùng</b> → <b>các bước</b> → <b>ví dụ mẫu</b> (tự làm trước rồi mới xem lời giải!) → luyện tập đúng dạng đó.</p>` +
      C.methods.map((m, i) => `<div class="card method" id="${m.id}"><div class="q-head"><span class="qn">DẠNG ${i + 1}</span><span class="tag">${m.tag}</span></div>
        <h3>${m.title}</h3><div class="muted" style="font-size:14.5px">🔎 <b>Nhận diện:</b> ${m.when}</div>
        <ol>${m.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
        <div class="example"><b>Ví dụ:</b> ${m.example.q}<div class="hidden ans" style="margin-top:6px">${m.example.d ? `<div class="detail-body" style="padding:0">${m.example.d}</div>` : "✅ " + m.example.a}${D.cachHTML(ch, m.id)}${D.kbHTML(ch, { t: m.id })}</div>
        <button class="btn sm reveal-btn">👀 Xem lời giải ví dụ</button></div>
        <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap"><a class="btn sm primary" href="#/c/${ch}/practice/all/${m.id}">🎯 Luyện dạng này</a>${D.giaiBtn(ch, m.id, "Video giải ví dụ")}
        ${m.related.map((r) => { const e = C.essay.find((x) => x.id === r); return e ? `<a class="btn sm" href="#/c/${ch}/practice/essay/${r}">${esc(e.src)}</a>` : ""; }).join("")}</div></div>`).join("");
    $$(".reveal-btn", T).forEach((b) => (b.onclick = () => { b.previousElementSibling.classList.remove("hidden"); D.math(b.previousElementSibling); b.remove(); }));
    const g = sessionStorage.getItem("dstt-goto"); sessionStorage.removeItem("dstt-goto");
    if (g) setTimeout(() => document.getElementById(g)?.scrollIntoView({ behavior: "smooth" }), 100);
  }

  /* ---------- Phòng thí nghiệm ---------- */
  // Danh sách công cụ lấy từ C.lab = [{ icon, title, desc, widget: "<tên trong D.widgets>", opts: {...} }]
  function tabLab(T, ch, C) {
    const labs = (C.lab || []).filter((l) => D.widgets[l.widget]);
    T.innerHTML = `<p class="muted">Thay đổi số liệu, quan sát kết quả ngay — cách nhanh nhất để “thấy” lý thuyết. Có thể dùng để <b>tự kiểm tra đáp án</b> bài tập.</p>
      <div class="lab-grid">${labs.map((l, i) => `<div class="card lab-card"><h3>${l.icon || "🧪"} ${l.title}</h3>${l.desc ? `<p class="muted" style="font-size:13.5px">${l.desc}</p>` : ""}<div id="w${i}"></div></div>`).join("") || '<div class="card empty">Chương này chưa có công cụ tương tác.</div>'}</div>`;
    labs.forEach((l, i) => D.widgets[l.widget](T.querySelector("#w" + i), Object.assign({}, l.opts || {})));
  }

  /* ---------- Flashcard (Leitner) ---------- */
  function tabFlash(T, ch, C) {
    const box = (i) => S.fc[ch + ":" + i] || 1;
    let queue = [], cur = null, flipped = false;
    function build(mode) {
      const idx = C.flashcards.map((_, i) => i);
      if (mode === "weak") queue = D.shuffle(idx.filter((i) => box(i) <= 2));
      else if (mode === "all") queue = D.shuffle(idx);
      else { // ưu tiên hộp thấp: hộp k xuất hiện với xác suất ~ 1/k
        queue = D.shuffle(idx.filter((i) => Math.random() < 1 / box(i) + 0.05));
        if (!queue.length) queue = D.shuffle(idx);
      }
      next();
    }
    T.innerHTML = `<div class="fc-wrap"><div>
        <div class="toolbar"><button class="btn sm primary" data-m="smart">🧠 Ôn thông minh</button><button class="btn sm" data-m="weak">🔥 Chỉ thẻ yếu</button><button class="btn sm" data-m="all">🔀 Tất cả</button><span class="muted" id="fc-left"></span></div>
        <div class="flash"><div class="inner"><div class="face front"><small>MẶT TRƯỚC · bấm để lật (Space)</small><div class="ft"></div></div><div class="face back"><small>ĐÁP ÁN</small><div class="bk"></div></div></div></div>
        <div style="display:flex;gap:10px;justify-content:center;margin-top:14px;flex-wrap:wrap">
          <button class="btn" data-r="0">😵 Chưa nhớ <span class="mono muted">(1)</span></button><button class="btn" data-r="1">🤔 Hơi nhớ <span class="mono muted">(2)</span></button><button class="btn green" data-r="2">😎 Nhớ chắc <span class="mono">(3)</span></button>
        </div></div>
      <div class="card"><h3>📦 Hộp Leitner</h3><p class="muted" style="font-size:13.5px">Nhớ chắc → thẻ lên hộp cao hơn (ít gặp lại). Chưa nhớ → về hộp 1.</p><div class="leitner"></div>
        <p class="muted" style="font-size:13px;margin-top:12px">Mẹo: trả lời <b>thành tiếng</b> trước khi lật thẻ. Gợi nhớ chủ động hiệu quả gấp nhiều lần đọc lại.</p></div></div>`;
    const flash = T.querySelector(".flash");
    function stats() {
      const cnt = [0, 0, 0, 0, 0]; C.flashcards.forEach((_, i) => cnt[box(i) - 1]++);
      T.querySelector(".leitner").innerHTML = cnt.map((c, i) => `<div><b>${c}</b>hộp ${i + 1}</div>`).join("");
      T.querySelector("#fc-left").textContent = `Còn ${queue.length + (cur !== null ? 1 : 0)} thẻ trong lượt`;
    }
    function next() {
      cur = queue.length ? queue.shift() : null; flipped = false; flash.classList.remove("flipped");
      if (cur === null) { T.querySelector(".ft").innerHTML = "🎉 Hết lượt! Chọn một chế độ để ôn tiếp."; T.querySelector(".bk").innerHTML = ""; stats(); return; }
      setTimeout(() => { T.querySelector(".ft").innerHTML = C.flashcards[cur].f; T.querySelector(".bk").innerHTML = C.flashcards[cur].b; D.math(flash); }, 150);
      stats();
    }
    function rate(r, ev) {
      if (cur === null) return;
      if (!flipped) { flip(); return; }
      const k = ch + ":" + cur; const b = box(cur);
      S.fc[k] = r === 2 ? Math.min(5, b + 1) : r === 1 ? b : 1; D.save();
      if (r === 0) queue.splice(Math.min(3, queue.length), 0, cur); // gặp lại sớm
      D.addXP(2, ev); next();
    }
    function flip() { if (cur === null) return; flipped = !flipped; flash.classList.toggle("flipped", flipped); }
    flash.onclick = flip;
    $$("[data-r]", T).forEach((b) => (b.onclick = (ev) => rate(+b.dataset.r, ev)));
    $$("[data-m]", T).forEach((b) => (b.onclick = () => build(b.dataset.m)));
    const key = (e) => { if (/INPUT|TEXTAREA/.test(e.target.tagName)) return; if (e.code === "Space") { e.preventDefault(); flip(); } if (["1", "2", "3"].includes(e.key)) rate(+e.key - 1); };
    document.addEventListener("keydown", key); onLeave(() => document.removeEventListener("keydown", key));
    build("smart");
  }

  /* =========================================================
     RENDER CÂU HỎI (dùng chung cho luyện tập, sổ lỗi sai, đề thi)
     ========================================================= */
  /* ---------- Kiến thức sử dụng + lời giải chi tiết ---------- */
  // C.sections = { "2.2": { title, t: "<id lý thuyết>", v: "<id video>" } }; method.kb = ["2.2", ...]; q.kb ghi đè; q.x / method.x = kiến thức ngoài giáo trình
  D.kbHTML = function (ch, q) {
    const C = D.chapters[ch], M = (C.methods || []).find((m) => m.id === q.t) || {};
    const kb = q.kb || M.kb || [], secs = C.sections || {};
    const chips = kb.map((k) => {
      const s = secs[k]; if (!s) return `<span class="kb-chip">${esc(k)}</span>`;
      return `<span class="kb-chip"><a href="#/c/${ch}/theory" data-open="${s.t}" title="Mở phần lý thuyết">§${k} ${s.title}</a>${s.v ? `<a class="vid" href="#/c/${ch}/video/${s.v}/${k}" title="Xem lại đoạn video bài giảng của mục này">🎬</a>` : ""}</span>`;
    }).join("");
    const dang = M.title ? `<div style="margin-top:6px;font-size:13.5px">🧭 Dạng bài: <a href="#/c/${ch}/methods" data-goto="${M.id}"><b>${M.title}</b></a></div>` : "";
    const x = q.x || M.x;
    return (chips || dang ? `<div class="kb-box"><div class="kb-h">📚 Kiến thức sử dụng (mục trong giáo trình)</div><div class="kb-list">${chips}</div>${dang}</div>` : "") +
      (x ? `<div class="x-box"><div class="x-h">🌍 Kiến thức ngoài giáo trình được dùng</div>${x}</div>` : "");
  };
  D.detailHTML = function (ch, q, open) {
    return `<details class="detail" ${open ? "open" : ""}><summary>📖 Lời giải chi tiết &amp; kiến thức sử dụng</summary><div class="detail-body">${q.idea ? `<div class="idea-box"><div class="i-h">🧠 Hướng suy nghĩ</div>${q.idea}</div>` : ""}${q.d || ""}${D.kbHTML(ch, q)}</div></details>`;
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-open],[data-goto]"); if (!a) return;
    if (a.dataset.open) sessionStorage.setItem("dstt-open", a.dataset.open);
    if (a.dataset.goto) sessionStorage.setItem("dstt-goto", a.dataset.goto);
  });

  const LET = ["A", "B", "C", "D"];
  D.parseAns = (s) => {
    s = String(s).trim().replace(/\s/g, "").replace(",", ".").replace("−", "-");
    if (/^[+-]?\d+\/\d+$/.test(s)) { const [a, b] = s.split("/"); return +a / +b; }
    if (/^[+-]?(\d+\.?\d*|\.\d+)$/.test(s)) return parseFloat(s);
    return NaN;
  };

  function qMCQ(ch, q, n, mode, onAns) {
    const st = D.qStat(ch, q.id);
    const perm = D.shuffle(q.o.map((_, i) => i)); // trộn thứ tự phương án mỗi lần hiển thị
    const el = h(`<div class="card q-card"><div class="q-head"><span class="qn">Câu ${n}</span><span>Trắc nghiệm</span>${st ? `<span class="pill ${st.ok ? "ok" : "bad"}">${st.ok ? "đã đúng" : "từng sai"}</span>` : ""}</div>
      <div class="q-text">${q.q}</div><div class="opts">${perm.map((oi, k) => `<button class="opt" data-i="${oi}"><span class="L">${LET[k]}.</span><span>${q.o[oi]}</span></button>`).join("")}</div></div>`);
    el.answer = null;
    $$(".opt", el).forEach((b) => (b.onclick = (ev) => {
      const i = +b.dataset.i;
      if (mode === "exam") { $$(".opt", el).forEach((x) => x.classList.remove("picked")); b.classList.add("picked"); el.answer = i; onAns && onAns(); return; }
      reveal(i, ev);
    }));
    function reveal(i, ev) {
      $$(".opt", el).forEach((x) => { const j = +x.dataset.i; x.disabled = true; if (j === q.a) x.classList.add("correct"); else if (j === i) x.classList.add("wrong"); });
      const ok = i === q.a;
      el.appendChild(h(`<div class="explain ${ok ? "" : "bad"}">${ok ? "✅ Chính xác!" : `❌ Chưa đúng — đáp án <b>${LET[perm.indexOf(q.a)]}</b>.`} ${q.e}${D.detailHTML(ch, q, true)}</div>`));
      D.math(el.lastChild);
      if (mode !== "review") D.record(ch, q.id, ok, 10, ev);
      onAns && onAns(ok);
    }
    el.grade = () => { const ok = el.answer === q.a; reveal(el.answer ?? -1); return ok ? 0.25 : 0; };
    return el;
  }

  function qTF(ch, q, n, mode, onAns) {
    const st = D.qStat(ch, q.id);
    const el = h(`<div class="card q-card"><div class="q-head"><span class="qn">Câu ${n}</span><span>Đúng / Sai</span>${st ? `<span class="pill ${st.ok ? "ok" : "bad"}">${st.ok ? "đã đúng" : "từng sai"}</span>` : ""}</div>
      <div class="q-text">${q.stem}</div>${q.items.map((it, i) => `<div class="tf-row" data-i="${i}"><span class="lab">${"abcd"[i]})</span><span>${it.s}</span><span class="tf-btns"><button data-v="1">Đúng</button><button data-v="0">Sai</button></span></div>`).join("")}
      ${mode === "exam" ? "" : '<button class="btn sm primary chk" style="margin-top:10px" disabled>Kiểm tra</button>'}</div>`);
    const pick = [null, null, null, null];
    $$(".tf-row", el).forEach((row) => $$("button", row).forEach((b) => (b.onclick = () => {
      if (el.done) return;
      const i = +row.dataset.i; pick[i] = b.dataset.v === "1";
      $$("button", row).forEach((x) => x.classList.toggle("on", x === b));
      const chk = el.querySelector(".chk"); if (chk) chk.disabled = pick.includes(null);
      onAns && mode === "exam" && onAns();
    })));
    function reveal(ev) {
      el.done = true; let c = 0;
      $$(".tf-row", el).forEach((row, i) => {
        const it = q.items[i], ok = pick[i] === it.a; if (ok) c++;
        $$("button", row).forEach((x) => { const v = x.dataset.v === "1"; if (v === it.a) x.classList.add("right"); else if (pick[i] === v) x.classList.add("wrongpick"); x.disabled = true; });
        row.appendChild(h(`<div class="tf-exp">${ok ? "✅" : "❌"} ${it.a ? "<b>Đúng</b>" : "<b>Sai</b>"}. ${it.e}</div>`));
      });
      D.math(el);
      el.querySelector(".chk")?.remove();
      el.appendChild(h(`<div class="explain ${c === 4 ? "" : "bad"}">Đúng ${c}/4 ý.${D.detailHTML(ch, q, true)}</div>`)); D.math(el.lastChild);
      if (mode !== "review") D.record(ch, q.id, c === 4, 20, ev);
      onAns && mode !== "exam" && onAns(c === 4);
      return c;
    }
    const chk = el.querySelector(".chk"); if (chk) chk.onclick = (ev) => reveal(ev);
    el.answered = () => !pick.includes(null) || pick.some((x) => x !== null);
    el.grade = () => { const c = reveal(); return [0, 0.1, 0.25, 0.5, 1][c]; };
    el.pick = pick;
    return el;
  }

  function qShort(ch, q, n, mode, onAns) {
    const st = D.qStat(ch, q.id);
    const el = h(`<div class="card q-card"><div class="q-head"><span class="qn">Câu ${n}</span><span>Trả lời ngắn</span>${st ? `<span class="pill ${st.ok ? "ok" : "bad"}">${st.ok ? "đã đúng" : "từng sai"}</span>` : ""}</div>
      <div class="q-text">${q.q}</div><div class="short-row"><input type="text" class="w100" placeholder="Đáp số" style="width:150px">
      ${mode === "exam" ? "" : '<button class="btn sm primary chk">Kiểm tra</button><button class="btn sm ghost giveup">Xem đáp án</button>'}
      <span class="muted" style="font-size:12.5px">Nhập số nguyên, thập phân (dấu . hoặc ,) hoặc phân số a/b</span></div></div>`);
    const inp = el.querySelector("input");
    function check(ev, giveup) {
      if (el.done) return; const v = D.parseAns(inp.value);
      if (!giveup && isNaN(v) && mode !== "exam") { D.toast("⚠️ Đáp số chưa đúng định dạng"); return; }
      el.done = true; inp.disabled = true;
      const ok = !giveup && Math.abs(v - q.ans) <= (q.tol ?? 1e-6);
      el.appendChild(h(`<div class="explain ${ok ? "" : "bad"}">${ok ? "✅ Chính xác!" : `❌ Đáp án: <b>${String(q.ans).replace(".", ",")}</b>.`} ${q.e}${D.detailHTML(ch, q, true)}</div>`));
      D.math(el.lastChild); el.querySelector(".chk")?.remove(); el.querySelector(".giveup")?.remove();
      if (mode !== "review") D.record(ch, q.id, ok, 15, ev);
      onAns && mode !== "exam" && onAns(ok);
      return ok;
    }
    el.querySelector(".chk")?.addEventListener("click", (ev) => check(ev));
    el.querySelector(".giveup")?.addEventListener("click", (ev) => check(ev, true));
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && mode !== "exam") check(e); });
    inp.addEventListener("input", () => mode === "exam" && onAns && onAns());
    el.answered = () => inp.value.trim() !== "";
    el.grade = () => (check() ? 0.5 : 0);
    return el;
  }

  function qEssay(ch, q, n) {
    const k = ch + ":" + q.id, notesKey = "dstt-note-" + k;
    const el = h(`<div class="card q-card" id="q-${q.id}"><div class="q-head"><span class="qn">${q.id.startsWith("e") ? "Bài " + q.id.slice(1) : "Bài " + n}</span><span class="pill src">${esc(q.src)}</span>
      ${S.essays[k] ? `<span class="pill ${S.essays[k] === "ok" ? "ok" : "bad"}">${S.essays[k] === "ok" ? "làm được" : "cần ôn lại"}</span>` : ""}</div>
      <div class="q-text">${q.q}</div>
      <details><summary class="muted" style="cursor:pointer;font-size:14px">📝 Nháp bài làm (tự lưu trên máy)</summary><textarea class="wfull" rows="5" style="width:100%;margin-top:6px" placeholder="Viết các bước giải của bạn ở đây...">${esc(localStorage.getItem(notesKey) || "")}</textarea></details>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn sm hint">💡 Gợi ý (${q.hints.length})</button><button class="btn sm violet showsol">📖 Xem lời giải</button>${D.giaiBtn(ch, q.id)}</div>
      <ul class="hint-list"></ul><div class="sol hidden">${q.idea ? `<div class="idea-box"><div class="i-h">🧠 Hướng suy nghĩ</div>${q.idea}</div>` : ""}${q.sol}${D.cachHTML(ch, q.id)}${D.kbHTML(ch, q)}</div>
      <div class="self-grade hidden"><span class="muted" style="font-size:13.5px">Tự đánh giá:</span><button class="btn sm green" data-g="ok">✅ Mình làm được</button><button class="btn sm" data-g="review">🔁 Cần ôn lại</button></div></div>`);
    let hi = 0;
    el.querySelector("textarea").addEventListener("input", (e) => localStorage.setItem(notesKey, e.target.value));
    el.querySelector(".hint").onclick = (ev) => {
      if (hi >= q.hints.length) { D.toast("Hết gợi ý rồi — thử xem lời giải nhé!"); return; }
      const li = h(`<li>${q.hints[hi++]}</li>`); el.querySelector(".hint-list").appendChild(li); D.math(li);
      ev.target.textContent = `💡 Gợi ý (${q.hints.length - hi})`;
    };
    el.querySelector(".showsol").onclick = (ev) => { const s = el.querySelector(".sol"); s.classList.toggle("hidden"); D.math(s); el.querySelector(".self-grade").classList.remove("hidden"); ev.target.textContent = s.classList.contains("hidden") ? "📖 Xem lời giải" : "🙈 Ẩn lời giải"; };
    $$("[data-g]", el).forEach((b) => (b.onclick = (ev) => {
      const was = S.essays[k]; S.essays[k] = b.dataset.g; D.touchDay(); D.save();
      if (b.dataset.g === "ok" && was !== "ok") D.addXP(20, ev); else D.checkBadges();
      D.toast(b.dataset.g === "ok" ? "✅ Tuyệt! Đã ghi nhận." : "🔁 Đã đánh dấu để ôn lại.");
    }));
    return el;
  }

  /* ---------- Luyện tập ---------- */
  function tabPractice(T, ch, C, sub) {
    const parts = (sub || "").split("/");
    let kind = ["mcq", "tf", "short", "essay", "all"].includes(parts[0]) ? parts[0] : "mcq";
    let topic = parts[1] && parts[1].startsWith("d") ? parts[1] : "";
    const focusEssay = kind === "essay" && parts[1] && !parts[1].startsWith("d") ? parts[1] : "";
    if (kind === "all") kind = C.mcq.some((q) => q.t === topic) ? "mcq" : C.short.some((q) => q.t === topic) ? "short" : C.tf.some((q) => q.t === topic) ? "tf" : "essay";
    let status = "all";
    const pool = { mcq: C.mcq, tf: C.tf, short: C.short, essay: C.essay };
    const NAMES = { mcq: "Trắc nghiệm", tf: "Đúng / Sai", short: "Trả lời ngắn", essay: "Tự luận" };
    T.innerHTML = `<div class="tabs">${Object.keys(NAMES).map((k) => `<button class="tab" data-k="${k}">${NAMES[k]}<span class="cnt">${pool[k].length}</span></button>`).join("")}</div>
      <div class="toolbar"><select class="inp" id="f-topic"><option value="">— Tất cả dạng bài —</option>${C.methods.map((m, i) => `<option value="${m.id}">Dạng ${i + 1}: ${m.title.replace(/\$[^$]*\$/g, "…")}</option>`).join("")}</select>
        <select class="inp" id="f-status"><option value="all">Mọi câu</option><option value="new">Chưa làm</option><option value="bad">Từng sai / cần ôn</option><option value="ok">Đã đúng</option></select>
        <button class="btn sm" id="f-shuffle">🔀 Trộn</button><button class="btn sm" id="f-10">🎲 10 câu ngẫu nhiên</button><span class="muted" id="f-info"></span></div><div id="qlist"></div>`;
    const list = T.querySelector("#qlist");
    let order = null;
    function statusOf(q) {
      if (kind === "essay") { const v = S.essays[ch + ":" + q.id]; return v === "ok" ? "ok" : v === "review" ? "bad" : "new"; }
      const r = D.qStat(ch, q.id); return !r ? "new" : r.ok ? "ok" : "bad";
    }
    function render() {
      $$(".tab", T).forEach((b) => b.classList.toggle("active", b.dataset.k === kind));
      T.querySelector("#f-topic").value = topic; T.querySelector("#f-status").value = status;
      let items = pool[kind].filter((q) => (!topic || q.t === topic) && (status === "all" || statusOf(q) === status));
      if (order) items = order.filter((q) => items.includes(q));
      const done = pool[kind].filter((q) => statusOf(q) === "ok").length;
      T.querySelector("#f-info").textContent = `${items.length} câu · đã đúng ${done}/${pool[kind].length}`;
      list.innerHTML = items.length ? "" : `<div class="card empty">Không có câu nào phù hợp bộ lọc.</div>`;
      items.forEach((q, i) => {
        const n = i + 1;
        const el = kind === "mcq" ? qMCQ(ch, q, n) : kind === "tf" ? qTF(ch, q, n) : kind === "short" ? qShort(ch, q, n) : qEssay(ch, q, n);
        list.appendChild(el);
      });
      D.math(list);
      if (focusEssay) setTimeout(() => document.getElementById("q-" + focusEssay)?.scrollIntoView({ behavior: "smooth" }), 150);
    }
    $$(".tab", T).forEach((b) => (b.onclick = () => { kind = b.dataset.k; order = null; render(); }));
    T.querySelector("#f-topic").onchange = (e) => { topic = e.target.value; render(); };
    T.querySelector("#f-status").onchange = (e) => { status = e.target.value; render(); };
    T.querySelector("#f-shuffle").onclick = () => { order = D.shuffle(pool[kind]); render(); };
    T.querySelector("#f-10").onclick = () => { order = D.shuffle(pool[kind]).slice(0, 10); topic = ""; status = "all"; render(); };
    render();
  }

  /* ---------- Mini game ---------- */
  function gen(ch) {
    const R = D.rand, pick = D.pick;
    const fmt = (a, b) => { if (b === 0) return `${a}`; const bs = Math.abs(b) === 1 ? "" : Math.abs(b); if (a === 0) return `${b < 0 ? "-" : ""}${bs}i`; return `${a}${b < 0 ? "-" : "+"}${bs}i`; };
    const nz = () => { let x = 0; while (!x) x = R(-4, 4); return x; };
    const uniq = (ans, ds) => { const s = [ans]; ds.forEach((d) => { if (!s.includes(d) && s.length < 4) s.push(d); }); let k = 1; while (s.length < 4) { const v = ans + "·" + k++; s.push(v); } return s; };
    const G = [
      () => { const n = R(5, 2099); const opts = ["1", "i", "-1", "-i"]; return { q: `$i^{${n}}=\\ ?$`, ans: opts[n % 4], opts }; },
      () => { const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [7, 24, 25], [9, 12, 15]]); const sa = pick([1, -1]), sb = pick([1, -1]); return { q: `$|${fmt(sa * a, sb * b)}|=\\ ?$`, ans: `${c}`, opts: [`${c}`, `${c + 1}`, `${a + b}`, `${c * c}`] }; },
      () => { const a = nz(), b = nz(), c = nz(), d = nz(); const t = fmt(a * c - b * d, a * d + b * c); return { q: `$(${fmt(a, b)})(${fmt(c, d)})=\\ ?$`, ans: t, opts: uniq(t, [fmt(a * c + b * d, a * d + b * c), fmt(a * c - b * d, a * d - b * c), fmt(a * c - b * d, -(a * d + b * c))]) }; },
      () => { const a = nz(), b = nz(); const t = `${a * a + b * b}`; return { q: `$(${fmt(a, b)})(${fmt(a, -b)})=\\ ?$`, ans: t, opts: uniq(t, [`${a * a - b * b}`, `${2 * a * b}`, `${a * a + b * b + 1}`]) }; },
      () => { const p = R(-3, 3), q = R(-4, 4), r = R(-5, 5), c = pick([-2, -1, 1, 2]); const v = c ** 3 + p * c * c + q * c + r; const poly = D.P.tex(D.P.parse(`x^3${p >= 0 ? "+" : ""}${p}x^2${q >= 0 ? "+" : ""}${q}x${r >= 0 ? "+" : ""}${r}`)); return { q: `Dư khi chia $${poly}$ cho $X${c < 0 ? "+" : "-"}${Math.abs(c)}$?`, ans: `${v}`, opts: uniq(`${v}`, [`${v + 2}`, `${-v}`, `${v - 1}`, `${v + 1}`]) }; },
      () => { const p = pick([5, 7, 11, 13]), a = R(2, p - 1); let inv = 1; while ((a * inv) % p !== 1) inv++; const t = `[${inv}]`; const ds = D.shuffle([...Array(p - 1).keys()].map((x) => `[${x + 1}]`).filter((x) => x !== t)).slice(0, 3); return { q: `$[${a}]^{-1}$ trong $\\mathbb Z_{${p}}$?`, ans: t, opts: [t, ...ds] }; },
      () => { const L = [["1", "0"], ["i", "\\frac{\\pi}{2}"], ["-1", "\\pi"], ["-i", "-\\frac{\\pi}{2}"], ["1+i", "\\frac{\\pi}{4}"], ["-1+i", "\\frac{3\\pi}{4}"], ["-1-i", "-\\frac{3\\pi}{4}"], ["1-i", "-\\frac{\\pi}{4}"], ["\\sqrt3+i", "\\frac{\\pi}{6}"], ["1+i\\sqrt3", "\\frac{\\pi}{3}"], ["-\\sqrt3+i", "\\frac{5\\pi}{6}"], ["-1-i\\sqrt3", "-\\frac{2\\pi}{3}"], ["\\sqrt3-i", "-\\frac{\\pi}{6}"]]; const [z, a] = pick(L); const ds = D.shuffle(L.map((x) => x[1]).filter((x) => x !== a)).slice(0, 3); return { q: `$\\arg(${z})=\\ ?$`, ans: `$${a}$`, opts: [`$${a}$`, ...ds.map((d) => `$${d}$`)] }; },
      () => { const n = R(3, 8), p = R(1, 24); const t = p % n === 0 ? `${n}` : "0"; return { q: `$\\omega_k$ là các căn bậc ${n} của 1. $\\sum_k \\omega_k^{${p}}=\\ ?$`, ans: t, opts: uniq(t, ["0", `${n}`, "1", "-1"]) }; },
      () => { const a = R(1, 6), b = R(1, 6); const t = `${a + b}`; return { q: `$\\deg P=${a},\\ \\deg Q=${b}$ ⇒ $\\deg(PQ)=\\ ?$`, ans: t, opts: uniq(t, [`${a * b}`, `${Math.max(a, b)}`, `${a + b + 1}`, `${a + b - 1}`]) }; },
      () => { const m = R(1, 6); const v = [[1, 0], [0, 1], [-1, 0], [0, -1]][m % 4].map((x) => x * 2 ** m); const t = fmt(v[0], v[1]); const k = 2 ** m; return { q: `$(1+i)^{${2 * m}}=\\ ?$`, ans: t, opts: uniq(t, [`${k}`, `${-k}`, fmt(0, k), fmt(0, -k)]) }; },
      () => { const n = R(2, 12); return { q: `Số nghiệm phức phân biệt của $z^{${n}}=${pick(["1", "-1", "i", "2+i", "-8"])}$?`, ans: `${n}`, opts: uniq(`${n}`, [`${n - 1}`, `${2 * n}`, "1", `${n + 1}`]) }; }
    ];
    // Chương 1: vector hình học
    const vt = (a) => `(${a.join(",")})`;
    const rv = () => [R(-3, 3), R(-3, 3), R(-3, 3)];
    const crs = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const frt = (n, d) => D.Fr.of(n).div(d).tex();
    const G1 = [
      () => { const u = rv(), v = rv(); const t = u[0] * v[0] + u[1] * v[1] + u[2] * v[2]; return { q: `$\\langle${vt(u)},${vt(v)}\\rangle=\\ ?$`, ans: `${t}`, opts: uniq(`${t}`, [`${-t}`, `${t + 1}`, `${t - 2}`, `${t + 3}`]) }; },
      () => { const [a, b, c, n] = pick([[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [4, 4, 7, 9], [2, 10, 11, 15], [6, 6, 7, 11]]); const s = () => pick([1, -1]); return { q: `$\\|${vt([s() * a, s() * b, s() * c])}\\|=\\ ?$`, ans: `${n}`, opts: uniq(`${n}`, [`${a + b + c}`, `${n * n}`, `${n + 1}`, `${n - 1}`]) }; },
      () => { const u = rv(), v = rv(); const c = crs(u, v); const t = vt(c); return { q: `$${vt(u)}\\times${vt(v)}=\\ ?$`, ans: t, opts: uniq(t, [vt(c.map((x) => -x)), vt([c[0], -c[1], c[2]]), vt([c[2], c[1], c[0]]), vt([c[0] + 1, c[1], c[2]])]) }; },
      () => { const i = R(1, 3); let j = R(1, 3); while (j === i) j = R(1, 3); const k = 6 - i - j; const sg = (j - i + 3) % 3 === 1 ? "" : "-"; const t = `${sg}\\vec e_${k}`; return { q: `$\\vec e_${i}\\times\\vec e_${j}=\\ ?$`, ans: t, opts: uniq(t, [`${sg ? "" : "-"}\\vec e_${k}`, `\\vec e_${i}`, "\\vec O", `-\\vec e_${i}`]) }; },
      () => { const u = rv(), v = rv(), w = rv(); const t = crs(u, v).reduce((s, x, k) => s + x * w[k], 0); return { q: `$\\left(${vt(u)},${vt(v)},${vt(w)}\\right)=\\ ?$`, ans: `${t}`, opts: uniq(`${t}`, [`${-t}`, `${t + 2}`, `${t - 1}`, `${Math.abs(t) + 5}`]) }; },
      () => { const n = pick([[1, 2, 2], [2, 1, 2], [2, -1, 2], [1, -2, 2], [2, 2, -1]]), d = R(-6, 6), p = rv(); const val = Math.abs(n[0] * p[0] + n[1] * p[1] + n[2] * p[2] + d); const t = frt(val, 3); return { q: `Khoảng cách từ $${vt(p)}$ đến $${n[0]}x${n[1] < 0 ? "-" : "+"}${Math.abs(n[1])}y${n[2] < 0 ? "-" : "+"}${Math.abs(n[2])}z${d < 0 ? "-" : "+"}${Math.abs(d)}=0$?`, ans: t, opts: uniq(t, [`${val}`, frt(val + 1, 3), frt(val, 9), frt(val + 3, 3)]) }; },
      () => { const a = R(-3, 3), b = pick([-3, -2, -1, 1, 2, 3]), c = R(-3, 3); const t = frt(-(a + 2 * c), b); return { q: `$(1,m,2)\\perp(${a},${b},${c})$ khi $m=\\ ?$`, ans: t, opts: uniq(t, [frt(a + 2 * c, b), frt(-(a + c), b), frt(-(2 * a + c), b), frt(-(a + 2 * c) + 1, b)]) }; },
      () => { const n = rv(); if (!n[0] && !n[1] && !n[2]) n[0] = 1; const d = R(-5, 5); const sg = (x, v) => (x === 0 ? "" : `${x < 0 ? "-" : "+"}${Math.abs(x) === 1 ? "" : Math.abs(x)}${v}`); let eq = sg(n[0], "x") + sg(n[1], "y") + sg(n[2], "z") + (d ? (d < 0 ? "-" : "+") + Math.abs(d) : ""); eq = eq.replace(/^\+/, ""); const t = vt(n); return { q: `Vector pháp của $${eq}=0$?`, ans: t, opts: uniq(t, [vt([n[0], n[1], d]), vt([n[1], n[2], d]), vt([n[0], -n[1], n[2]]), vt([d, n[1], n[2]])]) }; },
      () => { const n = [R(1, 3), R(-3, 3), R(-3, 3)], d1 = R(-4, 4), k = pick([1, 2, -1, 3]), kind = R(0, 2); let n2 = n.map((x) => k * x), d2 = kind === 0 ? k * d1 : k * d1 + pick([1, 2, -3]); if (kind === 2) n2 = [n2[0], n2[1] + 1, n2[2]]; const LB = ["trùng nhau $(P_1\\equiv P_2)$", "song song $(P_1\\parallel P_2)$", "cắt nhau $(P_1\\cap P_2=\\Delta)$", "chéo nhau $(P_1,P_2)$"]; const t = LB[kind]; const f = (m, d) => `${m[0]}x${m[1] < 0 ? "" : "+"}${m[1]}y${m[2] < 0 ? "" : "+"}${m[2]}z${d < 0 ? "" : "+"}${d}=0`; return { q: `Vị trí của $${f(n, d1)}$ và $${f(n2, d2)}$?`, ans: t, opts: LB }; }
    ];
    // Chương 2: ma trận – Gauss
    const pm = (M) => `\\begin{pmatrix}${M.map((r) => r.join("&")).join("\\\\")}\\end{pmatrix}`;
    const r2 = () => [[R(-3, 4), R(-3, 4)], [R(-3, 4), R(-3, 4)]];
    const mul2 = (A, B) => A.map((r) => [0, 1].map((k) => r[0] * B[0][k] + r[1] * B[1][k]));
    const G2 = [
      () => { const A = r2(), B = r2(); const t = pm(mul2(A, B)); return { q: `$${pm(A)}${pm(B)}=\\ ?$`, ans: t, opts: uniq(t, [pm(mul2(B, A)), pm(A.map((r, i) => r.map((x, j) => x * B[i][j]))), pm(mul2(A, B).map((r) => [r[1], r[0]]))]) }; },
      () => { const m = R(1, 5), n = R(1, 5), p = R(1, 5); const t = `${m}\\times${p}`; return { q: `$A$ cấp $${m}\\times${n}$, $B$ cấp $${n}\\times${p}$. Cấp của $AB$?`, ans: t, opts: uniq(t, [`${n}\\times${n}`, `${p}\\times${m}`, `${m}\\times${n}`, `${m + 1}\\times${p}`]) }; },
      () => { const [a, b, c, d] = pick([[2, 1, 3, 2], [3, 1, 5, 2], [1, 2, 1, 3], [2, 5, 1, 3], [4, 3, 1, 1], [5, 2, 2, 1], [3, 2, 4, 3]]); const t = pm([[d, -b], [-c, a]]); return { q: `$${pm([[a, b], [c, d]])}^{-1}=\\ ?$`, ans: t, opts: uniq(t, [pm([[a, -b], [-c, d]]), pm([[d, b], [c, a]]), pm([[-d, b], [c, -a]])]) }; },
      () => { const kind = R(1, 3); const u = [1, R(-2, 2), R(-2, 2)], v = [0, 1, R(-2, 2)]; let rows; if (kind === 3) rows = [u, v, [0, 0, pick([1, 2, -1, 3])]]; else if (kind === 2) { const a = R(1, 2), b = pick([-1, 1, 2]); rows = [u, v, u.map((x, i) => a * x + b * v[i])]; } else { const a = pick([2, -1, 3]), b = pick([-2, 2, -3]); rows = [u, u.map((x) => a * x), u.map((x) => b * x)]; } return { q: `$\\operatorname{rank}${pm(rows)}=\\ ?$`, ans: `${kind}`, opts: ["0", "1", "2", "3"] }; },
      () => { const A = [[R(-3, 5), R(-3, 5), R(-3, 5)], [R(-3, 5), R(-3, 5), R(-3, 5)]]; const T = [0, 1, 2].map((j) => [A[0][j], A[1][j]]); const t = pm(T); return { q: `$\\,{}^t${pm(A)}=\\ ?$`, ans: t, opts: uniq(t, [pm([A[1], A[0]]), pm([0, 1, 2].map((j) => [A[1][j], A[0][j]])), pm([[A[0][2], A[1][2]], [A[0][1], A[1][1]], [A[0][0], A[1][0]]])]) }; },
      () => { const n = R(3, 5), r = R(1, n), kind = R(0, 2); const rb = kind === 0 ? r + 1 : r, nn = kind === 1 ? r : n; const LB = ["Vô nghiệm $(\\operatorname{rank}A<\\operatorname{rank}(A|b))$", "Duy nhất nghiệm $(r=n)$", `Vô số nghiệm, bậc tự do $${nn - r}$`, `Vô số nghiệm, bậc tự do $${nn - r + 1}$`]; const t = kind === 0 ? LB[0] : kind === 1 ? LB[1] : r === nn ? LB[1] : LB[2]; return { q: `Hệ $Ax=b$ có $${nn}$ ẩn, $\\operatorname{rank}A=${r}$, $\\operatorname{rank}(A|b)=${rb}$. Kết luận?`, ans: t, opts: LB }; },
      () => { const k = pick([-3, -2, -1, 2, 3, 4]); const t = pm([[1, 0], [k, 1]]); return { q: `Ma trận sơ cấp cấp 2 của phép $D_2${k < 0 ? "-" : "+"}${Math.abs(k) === 1 ? "" : Math.abs(k)}D_1$?`, ans: t, opts: uniq(t, [pm([[1, k], [0, 1]]), pm([[1, 0], [-k, 1]]), pm([[k, 0], [0, 1]])]) }; },
      () => { const k = pick([-2, -1, 1, 2, 3]), n = R(2, 9); const t = pm([[1, n * k], [0, 1]]); return { q: `$${pm([[1, k], [0, 1]])}^{${n}}=\\ ?$`, ans: t, opts: uniq(t, [pm([[1, k ** n], [0, 1]]), pm([[n, n * k], [0, n]]), pm([[1, n + k], [0, 1]])]) }; }
    ];
    const g = pick(ch === 1 ? G1 : ch === 2 ? G2 : G)(); const ans = g.ans; const opts = D.shuffle(g.opts.map((o) => (o.includes("$") ? o : `$${o}$`)));
    return { q: g.q, opts, a: opts.indexOf(ans.includes("$") ? ans : `$${ans}$`) };
  }

  function tabGames(T, ch, C) {
    T.innerHTML = `<div class="tabs"><button class="tab active" data-g="rush">⚡ Thử thách 60 giây</button><button class="tab" data-g="match">🧩 Ghép cặp</button><button class="tab" data-g="tfr">✅❌ Đúng/Sai siêu tốc</button></div><div id="gm"></div>`;
    const host = T.querySelector("#gm"); let timers = [];
    const clear = () => { timers.forEach(clearInterval); timers = []; };
    onLeave(clear);
    const show = (g) => { clear(); $$(".tab", T).forEach((b) => b.classList.toggle("active", b.dataset.g === g)); ({ rush, match, tfr })[g](); };
    $$(".tab", T).forEach((b) => (b.onclick = () => show(b.dataset.g)));

    function intro(title, desc, best, start) {
      host.innerHTML = `<div class="card game-stage"><div style="font-size:54px">${title.split(" ")[0]}</div><h2>${title.split(" ").slice(1).join(" ")}</h2><p class="muted">${desc}</p><p class="mono">Kỷ lục: ${best}</p><button class="btn primary">Bắt đầu</button></div>`;
      host.querySelector("button").onclick = start;
    }
    function rush() {
      intro("⚡ Thử thách 60 giây", "Câu hỏi tính nhanh được sinh ngẫu nhiên vô hạn (" + (ch === 1 ? "tích vô hướng, tích hữu hướng, tích hỗn hợp, độ dài, khoảng cách, vị trí hai mặt phẳng" : ch === 2 ? "nhân ma trận, ma trận ngược cấp 2, chuyển vị, hạng, lũy thừa, ma trận sơ cấp, biện luận số nghiệm" : "số phức, căn của đơn vị, Horner, $\\mathbb Z_p$") + "…). Đúng liên tiếp để nhân combo!", (S.best.rush || 0) + " câu", () => {
        let score = 0, combo = 0, t = 60, cur;
        host.innerHTML = `<div class="card game-stage"><div class="mono"><span id="g-t">60</span>s · Điểm <b id="g-s">0</b> · Combo <b id="g-c">×1</b></div><div class="timerbar"><i style="width:100%"></i></div><div class="game-q"></div><div class="game-opts"></div></div>`;
        const next = () => {
          const gq = host.querySelector(".game-q"); if (!gq || t <= 0) return; // đã rời game hoặc hết giờ
          cur = gen(ch); gq.innerHTML = cur.q;
          const o = host.querySelector(".game-opts"); o.innerHTML = cur.opts.map((x, i) => `<button data-i="${i}">${x}</button>`).join("");
          D.math(host.querySelector(".game-stage"));
          $$("button", o).forEach((b) => (b.onclick = () => {
            if (+b.dataset.i === cur.a) { combo++; score++; b.style.borderColor = "var(--green)"; } else { combo = 0; b.style.borderColor = "var(--red)"; o.children[cur.a].style.borderColor = "var(--green)"; }
            host.querySelector("#g-s").textContent = score; host.querySelector("#g-c").textContent = "×" + (1 + Math.floor(combo / 3));
            setTimeout(next, +b.dataset.i === cur.a ? 180 : 700);
          }));
        };
        next();
        timers.push(setInterval(() => {
          t--; const tt = host.querySelector("#g-t"); if (!tt) return clear();
          tt.textContent = t; host.querySelector(".timerbar i").style.width = (t / 60) * 100 + "%";
          if (t <= 0) {
            clear(); const rec = score > (S.best.rush || 0); if (rec) { S.best.rush = score; D.save(); }
            D.addXP(score * 2);
            host.innerHTML = `<div class="card game-stage"><div class="score-big">${score}</div><p>câu đúng trong 60 giây ${rec ? "· 🏆 <b>KỶ LỤC MỚI!</b>" : ""}</p><p class="muted">+${score * 2} XP</p><button class="btn primary">Chơi lại</button></div>`;
            if (rec && score > 0) D.confetti();
            host.querySelector("button").onclick = rush;
          }
        }, 1000));
      });
      D.math(host);
    }
    function match() {
      intro("🧩 Ghép cặp", "Ghép mỗi biểu thức bên trái với kết quả đúng bên phải, càng nhanh càng tốt.", S.best.match ? S.best.match + " giây" : "chưa có", () => {
        const pairs = D.shuffle(C.match).slice(0, 6); const L = D.shuffle(pairs.map((p, i) => ({ i, t: p[0] }))), Rr = D.shuffle(pairs.map((p, i) => ({ i, t: p[1] })));
        let sel = null, done = 0, t0 = Date.now();
        host.innerHTML = `<div class="card"><div class="mono" style="margin-bottom:10px">⏱️ <span id="m-t">0</span>s · ${pairs.length} cặp</div><div class="match-board"><div class="match-col">${L.map((x) => `<div class="mtile" data-s="L" data-i="${x.i}"><span>${x.t}</span></div>`).join("")}</div><div class="match-col">${Rr.map((x) => `<div class="mtile" data-s="R" data-i="${x.i}"><span>${x.t}</span></div>`).join("")}</div></div></div>`;
        D.math(host);
        timers.push(setInterval(() => { const e = host.querySelector("#m-t"); if (e) e.textContent = Math.floor((Date.now() - t0) / 1000); }, 500));
        $$(".mtile", host).forEach((m) => (m.onclick = () => {
          if (m.classList.contains("done")) return;
          if (!sel || sel.dataset.s === m.dataset.s) { $$(".mtile.sel", host).forEach((x) => x.classList.remove("sel")); sel = m; m.classList.add("sel"); return; }
          if (sel.dataset.i === m.dataset.i) {
            [sel, m].forEach((x) => { x.classList.remove("sel"); x.classList.add("done"); }); done++; sel = null;
            if (done === pairs.length) {
              clear(); const sec = Math.round((Date.now() - t0) / 1000); const rec = !S.best.match || sec < S.best.match; if (rec) { S.best.match = sec; D.save(); }
              D.addXP(25); if (rec) D.confetti();
              host.insertAdjacentHTML("beforeend", `<div class="card game-stage" style="margin-top:12px"><h2>Hoàn thành trong ${sec} giây ${rec ? "🏆" : ""}</h2><p class="muted">+25 XP</p><button class="btn primary">Chơi lại</button></div>`);
              host.querySelector(".game-stage button").onclick = match;
            }
          } else { [sel, m].forEach((x) => { x.classList.add("shake"); setTimeout(() => x.classList.remove("shake", "sel"), 400); }); sel = null; }
        }));
      });
    }
    function tfr() {
      const all = []; C.tf.forEach((q) => q.items.forEach((it) => all.push({ stem: q.stem, ...it })));
      intro("✅❌ Đúng/Sai siêu tốc", `Phán đúng/sai từng mệnh đề trong 60 giây (phím ← = Đúng, → = Sai). Ngân hàng ${all.length} mệnh đề.`, (S.best.tfr || 0) + " câu", () => {
        let score = 0, t = 60, q; const bag = D.shuffle(all); let k = 0;
        host.innerHTML = `<div class="card game-stage"><div class="mono"><span id="g-t">60</span>s · Điểm <b id="g-s">0</b></div><div class="timerbar"><i style="width:100%"></i></div><div class="muted stem"></div><div class="game-q"></div><div class="game-opts"><button data-v="1">✅ Đúng</button><button data-v="0">❌ Sai</button></div><div class="fb muted" style="min-height:40px;margin-top:10px"></div></div>`;
        const next = () => { if (!host.querySelector(".stem")) return; q = bag[k++ % bag.length]; host.querySelector(".stem").innerHTML = q.stem; host.querySelector(".game-q").innerHTML = q.s; D.math(host.querySelector(".game-stage")); };
        const ans = (v) => { if (!q) return; const ok = v === q.a; if (ok) score++; host.querySelector("#g-s").textContent = score; const fb = host.querySelector(".fb"); fb.innerHTML = `${ok ? "✅" : "❌"} ${q.e}`; D.math(fb); next(); };
        $$(".game-opts button", host).forEach((b) => (b.onclick = () => ans(b.dataset.v === "1")));
        const key = (e) => { if (e.key === "ArrowLeft") ans(true); if (e.key === "ArrowRight") ans(false); };
        document.addEventListener("keydown", key);
        next();
        timers.push(setInterval(() => {
          t--; const tt = host.querySelector("#g-t"); if (!tt) { document.removeEventListener("keydown", key); return clear(); }
          tt.textContent = t; host.querySelector(".timerbar i").style.width = (t / 60) * 100 + "%";
          if (t <= 0) {
            clear(); document.removeEventListener("keydown", key);
            const rec = score > (S.best.tfr || 0); if (rec) { S.best.tfr = score; D.save(); } D.addXP(score * 2);
            host.innerHTML = `<div class="card game-stage"><div class="score-big">${score}</div><p>mệnh đề đúng ${rec ? "· 🏆 KỶ LỤC MỚI!" : ""}</p><button class="btn primary">Chơi lại</button></div>`;
            host.querySelector("button").onclick = tfr;
          }
        }, 1000));
        onLeave(() => document.removeEventListener("keydown", key));
      });
    }
    rush();
  }

  /* ---------- Đề kiểm tra ---------- */
  function tabExam(T, ch, C) {
    const hist = S.exams.filter((e) => e.ch === ch).slice(-5).reverse();
    T.innerHTML = `<div class="card"><h3>⏱️ Đề kiểm tra Chương ${ch}</h3>
      <p class="muted">Cấu trúc theo kiểu đề THPT 2025: <b>Phần I</b> trắc nghiệm (0,25đ/câu) · <b>Phần II</b> đúng/sai (đúng 1 ý 0,1đ; 2 ý 0,25đ; 3 ý 0,5đ; 4 ý 1đ) · <b>Phần III</b> trả lời ngắn (0,5đ/câu). Đề được trộn ngẫu nhiên mỗi lần.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn primary" data-e="full">📝 Đề chuẩn — 12 TN + 4 Đ/S + 6 TLN · 50 phút</button><button class="btn" data-e="quick">⚡ Đề nhanh — 6 TN + 2 Đ/S + 3 TLN · 20 phút</button></div>
      ${hist.length ? `<h4 style="margin-bottom:4px">Lịch sử gần đây</h4><table class="steps-table" style="width:auto"><tr><th>Ngày</th><th>Loại</th><th>Điểm</th><th>Thời gian</th></tr>${hist.map((e) => `<tr><td>${e.date}</td><td>${e.kind === "full" ? "Đề chuẩn" : "Đề nhanh"}</td><td><b>${e.score.toFixed(2)}</b></td><td>${Math.floor(e.sec / 60)}′${String(e.sec % 60).padStart(2, "0")}″</td></tr>`).join("")}</table>` : ""}</div>`;
    $$("[data-e]", T).forEach((b) => (b.onclick = () => start(b.dataset.e)));
    function start(kind) {
      const [nm, nt, ns, min] = kind === "full" ? [12, 4, 6, 50] : [6, 2, 3, 20];
      const M = D.shuffle(C.mcq).slice(0, nm), F = D.shuffle(C.tf).slice(0, nt), Sh = D.shuffle(C.short).slice(0, ns);
      let left = min * 60, t0 = Date.now(), submitted = false; const els = [];
      T.innerHTML = `<div class="exam-bar"><span class="clock">--:--</span><span class="muted" id="ex-prog"></span><span class="spacer"></span><button class="btn violet" id="ex-sub">📤 Nộp bài</button></div>
        <h3 class="part-title">PHẦN I. Trắc nghiệm nhiều lựa chọn</h3><div id="p1"></div><h3 class="part-title">PHẦN II. Đúng / Sai</h3><div id="p2"></div><h3 class="part-title">PHẦN III. Trả lời ngắn</h3><div id="p3"></div>`;
      const prog = () => { const a = els.filter((e) => (e.kind === "m" ? e.el.answer != null : e.el.answered())).length; T.querySelector("#ex-prog").textContent = `Đã làm ${a}/${els.length}`; };
      let n = 1;
      M.forEach((q) => { const el = qMCQ(ch, q, n++, "exam", prog); els.push({ kind: "m", el, q }); T.querySelector("#p1").appendChild(el); });
      F.forEach((q) => { const el = qTF(ch, q, n++, "exam", prog); els.push({ kind: "t", el, q }); T.querySelector("#p2").appendChild(el); });
      Sh.forEach((q) => { const el = qShort(ch, q, n++, "exam", prog); els.push({ kind: "s", el, q }); T.querySelector("#p3").appendChild(el); });
      D.math(T); prog();
      const clock = T.querySelector(".clock");
      const iv = setInterval(() => {
        if (!document.body.contains(clock)) return clearInterval(iv);
        left--; clock.textContent = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;
        if (left === 300) D.toast("⏰ Còn 5 phút!");
        if (left <= 0) { clearInterval(iv); submit(true); }
      }, 1000);
      onLeave(() => clearInterval(iv));
      T.querySelector("#ex-sub").onclick = () => { if (confirm("Nộp bài và chấm điểm?")) submit(false); };
      function submit(auto) {
        if (submitted) return; submitted = true; clearInterval(iv);
        let p1 = 0, p2 = 0, p3 = 0;
        els.forEach((e) => { const g = e.el.grade(); if (e.kind === "m") p1 += g; else if (e.kind === "t") p2 += g; else p3 += g; });
        const max = nm * 0.25 + nt + ns * 0.5, raw = p1 + p2 + p3, score = (raw / max) * 10, sec = Math.round((Date.now() - t0) / 1000);
        S.exams.push({ ch, kind, score, raw, max, sec, date: D.today() }); D.save();
        D.addXP(Math.round(score * 8)); if (score >= 8) D.confetti();
        T.querySelector(".exam-bar").innerHTML = `<span>${auto ? "⏰ Hết giờ — " : ""}Kết quả:</span><span class="clock" style="color:${score >= 8 ? "var(--green)" : score >= 5 ? "var(--amber)" : "var(--red)"}">${score.toFixed(2)} / 10</span><span class="muted">P.I ${p1.toFixed(2)} · P.II ${p2.toFixed(2)} · P.III ${p3.toFixed(2)} (thang ${max})</span><span class="spacer"></span><button class="btn primary" id="ex-again">Làm đề khác</button>`;
        T.querySelector("#ex-again").onclick = () => tabExam(T, ch, C);
        D.toast(score >= 8 ? "🏅 Xuất sắc!" : score >= 5 ? "👍 Khá tốt — xem lại các câu sai nhé." : "💪 Cố lên! Các câu sai đã vào Sổ lỗi sai.");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  }

  /* ---------- PDF ---------- */
  function tabPdf(T, ch, C) {
    T.innerHTML = `<div class="toolbar"><a class="btn primary" href="${C.lecturePdf}" target="_blank">⬇️ Bài giảng tóm tắt (PDF)</a><a class="btn" href="${encodeURI(C.sourcePdf)}" target="_blank">📕 Giáo trình gốc — ${esc(C.sourcePdf)}</a><a class="btn" href="${encodeURI("Bài tập 5 chương.pdf")}" target="_blank">📗 Bài tập 5 chương</a></div>
      <iframe class="pdf-frame" src="${C.lecturePdf}#view=FitH" title="Bài giảng"></iframe>`;
  }

  /* =========================================================
     SỔ LỖI SAI
     ========================================================= */
  function pageMistakes() {
    const keys = Object.keys(S.mistakes);
    const el = h(`<div><div class="section-title"><h2>📒 Sổ lỗi sai</h2><span class="mono">// làm lại đến khi đúng thì câu sẽ tự rời sổ</span></div><div id="ml"></div></div>`);
    app().innerHTML = ""; app().appendChild(el);
    const ml = el.querySelector("#ml");
    if (!keys.length) { ml.innerHTML = `<div class="card empty"><div style="font-size:54px">🧹</div><h3>Sổ đang trống!</h3><p>Câu nào bạn làm sai sẽ tự động được ghi vào đây để ôn lại.</p><a class="btn primary" href="#/c/0/practice">Đi luyện tập</a></div>`; return; }
    let n = 1;
    keys.forEach((k) => {
      const [ch, id] = k.split(":"); const C = D.chapters[+ch]; if (!C) return;
      const q = C.mcq.find((x) => x.id === id) || C.tf.find((x) => x.id === id) || C.short.find((x) => x.id === id); if (!q) return;
      const e = q.o ? qMCQ(+ch, q, n++) : q.items ? qTF(+ch, q, n++) : qShort(+ch, q, n++);
      e.querySelector(".q-head").insertAdjacentHTML("beforeend", `<span class="pill">Chương ${ch}</span><span class="pill">sai ngày ${S.mistakes[k]}</span>`);
      ml.appendChild(e);
    });
    D.math(ml);
  }

  /* =========================================================
     THÀNH TÍCH
     ========================================================= */
  function pageBadges() {
    D.checkBadges(); const lv = D.level();
    const el = h(`<div>
      <div class="grid g3"><div class="card stat"><div class="num" style="color:var(--cyan)">Lv ${lv.lv}</div><div class="lbl">${lv.title} · ${S.xp} XP</div><div class="progress" style="margin-top:8px"><i style="width:${(lv.cur / lv.need) * 100}%"></i></div><div class="muted mono" style="font-size:12px">${lv.need - lv.cur} XP nữa để lên cấp</div></div>
      <div class="card stat"><div class="num" style="color:var(--amber)">🔥 ${D.streak()}</div><div class="lbl">ngày liên tiếp · tổng ${S.days.length} ngày học</div></div>
      <div class="card stat"><div class="num" style="color:var(--green)">${Object.values(S.q).filter((r) => r.ok).length}</div><div class="lbl">câu đúng · kỷ lục 60s: ${S.best.rush || 0} · ghép cặp: ${S.best.match ? S.best.match + "s" : "—"}</div></div></div>
      <div class="section-title"><h2>🏆 Huy hiệu</h2><span class="mono">${Object.keys(S.badges).length}/${D.BADGES.length}</span></div>
      <div class="badge-grid">${D.BADGES.map((b) => `<div class="card ach ${S.badges[b.id] ? "" : "locked"}"><div class="ico">${b.ico}</div><b>${b.name}</b><div class="muted" style="font-size:13px">${b.desc}</div>${S.badges[b.id] ? `<div class="mono" style="font-size:11px;color:var(--green)">✔ ${S.badges[b.id]}</div>` : ""}</div>`).join("")}</div>
      <div class="section-title"><h2>💾 Dữ liệu học tập</h2></div>
      <div class="card"><p class="muted">Tiến độ được lưu trong trình duyệt (localStorage). Sao lưu để chuyển sang máy khác hoặc điện thoại.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" id="d-exp">⬇️ Xuất file tiến độ</button><label class="btn">⬆️ Nhập file tiến độ<input type="file" accept=".json" hidden id="d-imp"></label><button class="btn" id="d-reset" style="border-color:var(--red);color:var(--red)">🗑️ Xóa toàn bộ tiến độ</button></div></div></div>`);
    app().innerHTML = ""; app().appendChild(el);
    el.querySelector("#d-exp").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([D.exportData()], { type: "application/json" })); a.download = `dstt-tien-do-${D.today()}.json`; a.click(); };
    el.querySelector("#d-imp").onchange = (e) => { const f = e.target.files[0]; if (!f) return; f.text().then((t) => { try { D.importData(t); } catch (er) { alert("File không hợp lệ"); } }); };
    el.querySelector("#d-reset").onclick = () => { if (confirm("Xóa toàn bộ XP, huy hiệu, lịch sử làm bài? Không thể hoàn tác!")) D.resetAll(); };
  }

  /* =========================================================
     BÀI TẬP MẪU — đề thi thử tự luận 90 phút + đề thi thật các năm (E.goc, E.time, q.lbl) (data/de-thi/deK.js + deK-video.js)
     #/de · #/de/K · #/de/K/thi · #/de/K/video[/Câu n] · #/de/K/pdf
     ========================================================= */
  const DE_TABS = [["de", "📝", "Đề & lời giải"], ["thi", "⏱️", "Làm bài tính giờ"], ["video", "🎬", "Video giải chi tiết"], ["pdf", "📄", "PDF lời giải"]];
  // Đề thi thử (tự soạn, 6 câu / 6 chương) và đề thi thật các năm (E.goc = true, chép nguyên văn, số câu & thời gian theo bản gốc)
  function deRange(a) { return !a.length ? "" : a.length === 1 ? `Đề ${a[0].id}` : `Đề ${a[0].id}–${a[a.length - 1].id}`; }
  function deMeta() {
    const ex = D.exams || [], t = ex.filter((e) => !e.goc), g = ex.filter((e) => e.goc);
    return { ex, t, g, rt: deRange(t.filter((e) => e.id > 1)), rg: deRange(g) };
  }
  const deMin = (E) => E.time || 90;
  const fmtP = (p) => String(p).replace(".", ",");
  const chipCh = (ch) => `<span class="de-ch" style="--c:${COURSE[ch].color}" title="Chương ${ch}. ${esc(COURSE[ch].title)}">C${ch}</span>`;
  const deHist = (id) => ((S.de = S.de || {})[id] = S.de[id] || []);
  function deSolHTML(E, q, open) {
    const rub = `<table class="steps-table de-rub"><tr><th>Thang điểm</th><th>Điểm</th></tr>${q.rubric.map((r) => `<tr><td>${r[0]}</td><td class="mono">${fmtP(r[1])}</td></tr>`).join("")}<tr><td><b>Tổng câu ${q.n}</b></td><td class="mono"><b>${fmtP(q.pts)}</b></td></tr></table>`;
    const vid = E.video ? `<a class="btn sm" href="#/de/${E.id}/video/${encodeURIComponent("Câu " + q.n)}">🎬 Xem đoạn video giải câu ${q.n}</a>` : "";
    return `<details class="detail" ${open ? "open" : ""}><summary>📖 Lời giải chi tiết &amp; thang điểm</summary><div class="detail-body">
      <div class="idea-box"><div class="i-h">🧠 Hướng suy nghĩ</div>${q.idea}</div>${q.sol}${rub}
      ${D.kbHTML(q.ch, { kb: q.kb, x: q.x }).replace("Kiến thức sử dụng (mục trong giáo trình)", `Kiến thức sử dụng — Chương ${q.ch}. ${esc(COURSE[q.ch].title)}`)}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">${vid}<a class="btn sm ghost" href="#/c/${q.ch}/methods">🧭 Ôn dạng bài Chương ${q.ch}</a></div></div></details>`;
  }
  const deHead = (E, q) => `<div class="q-head"><span class="qn">Câu ${q.lbl || q.n}</span><span>${fmtP(q.pts)} điểm</span>${chipCh(q.ch)}<span class="de-topic">${esc(q.topic)}</span></div>`;

  function pageDeList() {
    const M = deMeta(), ex = M.ex, nCol = Math.max(6, ...ex.map((E) => E.q.length));
    const el = h(`<div>
      <div class="ch-head"><div class="ring" style="--p:100"><span>📝</span></div>
        <div><div class="mono muted" style="font-size:12px">BÀI TẬP MẪU · ĐỀ THI THỬ & ĐỀ THI CÁC NĂM</div><h1>Bài tập mẫu — ${ex.length} đề tự luận</h1>
        <div class="muted">Đề thi thử: 90 phút · 6 câu, mỗi câu kiểm tra một chương (0 → 5) · thứ tự chương được xáo giữa các đề${M.g.length ? ` — Đề thi các năm (${M.rg}): giữ nguyên số câu và thời gian của đề gốc` : ""}</div></div></div>
      <div class="card"><h3>🧩 Cấu trúc các đề</h3>
        <p class="muted" style="margin-top:0">Đề 1 chép nguyên văn từ đề mẫu của giảng viên; ${M.rt} soạn cùng cấu trúc, mỗi đề hỏi một nội dung khác nhau của từng chương${M.g.length ? `; ${M.rg} chép nguyên văn đề thi kết thúc học phần các năm (đề nào không ghi điểm thì thang điểm là gợi ý)` : ""}. Bảng cho biết <b>câu nào thuộc chương nào</b> (bấm vào ô để mở câu đó):</p>
        <div style="overflow-x:auto"><table class="steps-table de-grid"><tr><th>Đề</th>${Array.from({ length: nCol }, (_, i) => `<th>Câu ${i + 1}</th>`).join("")}</tr>
        ${ex.map((E) => `<tr><td><a href="#/de/${E.id}"><b>${E.id}</b></a></td>${E.q.map((q) => `<td><a href="#/de/${E.id}" data-q="${q.n}">${chipCh(q.ch)}<small>${fmtP(q.pts)}đ</small></a></td>`).join("")}${"<td></td>".repeat(nCol - E.q.length)}</tr>`).join("")}</table></div>
        <div class="de-legend">${COURSE.map((c) => `<span>${chipCh(c.id)} ${esc(c.title)}</span>`).join("")}</div></div>
      <div class="section-title"><h2>📚 Chọn đề</h2><span class="mono">// làm bài → tự chấm theo thang điểm → xem video giải</span></div>
      <div class="grid g3">${ex.map((E) => {
        const hs = deHist(E.id), best = hs.length ? Math.max(...hs.map((x) => x.score)) : null;
        const st = E.video ? D.videoStats(E.video) : null;
        return `<div class="card chapter-card de-card" style="--accent:${COURSE[E.q[0].ch].color}"><div class="glow"></div>
          <span class="code">${E.icon} ĐỀ SỐ ${E.id} · ${deMin(E)} PHÚT${E.goc ? " · ĐỀ THI THẬT" : ""}</span><h3>${esc(E.title)}</h3>
          <div class="muted" style="font-size:13px">${esc(E.src)}</div>
          <ul>${E.q.map((q) => `<li>Câu ${q.lbl || q.n} (${fmtP(q.pts)}đ) — C${q.ch}: ${esc(q.topic)}</li>`).join("")}</ul>
          <div class="de-btns"><a class="btn sm primary" href="#/de/${E.id}">📝 Đề & lời giải</a><a class="btn sm" href="#/de/${E.id}/thi">⏱️ Làm bài</a>${E.video ? `<a class="btn sm" href="#/de/${E.id}/video">🎬 Video · ${D.fmtMin(st.sec)}</a>` : ""}<a class="btn sm ghost" href="#/de/${E.id}/pdf">📄 PDF</a></div>
          <div class="muted mono" style="font-size:12px;margin-top:6px">${best == null ? "Chưa làm bài" : `Điểm tự chấm cao nhất: ${best.toFixed(2)} / 10 · ${hs.length} lần`}</div></div>`;
      }).join("")}</div></div>`);
    $$("[data-q]", el).forEach((a) => (a.onclick = () => sessionStorage.setItem("dstt-de-q", a.dataset.q)));
    app().innerHTML = ""; app().appendChild(el); D.math(el);
  }

  function pageDe(id, tab, sub) {
    const E = (D.exams || []).find((e) => String(e.id) === String(id));
    if (!E) return pageDeList();
    tab = tab || "de";
    const el = h(`<div>
      <div class="ch-head"><div class="ring" style="--p:100"><span>${E.icon}</span></div>
        <div><div class="mono muted" style="font-size:12px"><a href="#/de">BÀI TẬP MẪU</a> · ĐỀ SỐ ${E.id}</div><h1>${esc(E.title)} — Đại số &amp; HHGT 1</h1>
        <div class="muted">Thời gian ${deMin(E)} phút · ${E.q.length} câu tự luận · thang điểm 10 · ${esc(E.src)}</div></div></div>
      <div class="layout"><nav class="side">${DE_TABS.map(([k, ic, nm]) => `<a href="#/de/${E.id}/${k}" class="${k === tab ? "active" : ""}">${ic} ${nm}</a>`).join("")}<div class="sep"></div>
        ${(D.exams || []).map((x) => `<a href="#/de/${x.id}/${tab}" class="${x === E ? "active" : ""}" style="font-size:13px">${x.icon} Đề số ${x.id}</a>`).join("")}</nav>
      <section class="content" id="tab"></section></div></div>`);
    app().innerHTML = ""; app().appendChild(el);
    const T = el.querySelector("#tab");
    ({ de: deTabView, thi: deTabExam, video: deTabVideo, pdf: deTabPdf }[tab] || deTabView)(T, E, sub);
    D.math(T);
  }

  function deTabView(T, E) {
    T.innerHTML = `<div class="toolbar"><a class="btn primary" href="#/de/${E.id}/thi">⏱️ Làm bài ${deMin(E)} phút</a>${E.video ? `<a class="btn" href="#/de/${E.id}/video">🎬 Video giải</a>` : ""}<a class="btn ghost" href="#/de/${E.id}/pdf">📄 PDF lời giải</a><button class="btn ghost" id="de-all">📖 Mở / đóng mọi lời giải</button></div>
      <div class="card de-paper"><div class="de-paper-h"><b>ĐỀ SỐ ${E.id}</b><span class="muted">Thời gian làm bài: ${deMin(E)} phút — Không sử dụng tài liệu</span></div>
      ${E.q.map((q) => `<div class="de-pq"><b>Câu ${q.lbl || q.n} (${fmtP(q.pts)} điểm):</b> ${q.q}</div>`).join("")}<div class="muted" style="text-align:center;margin-top:8px">— HẾT —</div></div>
      <div class="section-title"><h2>📖 Lời giải chi tiết từng câu</h2><span class="mono">// hướng suy nghĩ → từng bước → đáp số → thang điểm</span></div>
      ${E.q.map((q) => `<div class="card q-card de-q" id="de-q${q.n}">${deHead(E, q)}<div class="q-text">${q.q}</div>${deSolHTML(E, q, false)}</div>`).join("")}`;
    T.querySelector("#de-all").onclick = () => { const ds = $$(".de-q details", T), open = !ds.every((d) => d.open); ds.forEach((d) => (d.open = open)); };
    const go = sessionStorage.getItem("dstt-de-q"); sessionStorage.removeItem("dstt-de-q");
    if (go) setTimeout(() => { const c = T.querySelector("#de-q" + go); if (c) { c.querySelector("details").open = true; D.math(c); c.scrollIntoView({ behavior: "smooth" }); } }, 150);
  }

  function deTabExam(T, E) {
    const KEY = "dstt-de-run-" + E.id, LIM = deMin(E) * 60;
    const hs = deHist(E.id).slice(-5).reverse();
    const intro = () => {
      T.innerHTML = `<div class="card"><h3>⏱️ Làm bài thi thử — Đề số ${E.id}</h3>
        <ol class="muted" style="line-height:1.7"><li>Chuẩn bị giấy nháp, làm bài <b>ra giấy</b> như thi thật (không dùng tài liệu, không dùng máy tính).</li><li>Đồng hồ đếm ngược <b>${deMin(E)} phút</b>; tải lại trang vẫn giữ giờ. Khi hết giờ bài tự nộp.</li><li>Nộp bài xong, lời giải và <b>thang điểm</b> hiện ra: đánh dấu các ý em làm đúng để tự chấm.</li></ol>
        <button class="btn primary" id="de-start">▶ Bắt đầu làm bài</button>
        ${hs.length ? `<h4 style="margin-bottom:4px">Lịch sử gần đây</h4><table class="steps-table" style="width:auto"><tr><th>Ngày</th><th>Điểm tự chấm</th><th>Thời gian</th></tr>${hs.map((x) => `<tr><td>${x.date}</td><td><b>${x.score.toFixed(2)}</b></td><td>${Math.floor(x.sec / 60)}′${String(x.sec % 60).padStart(2, "0")}″</td></tr>`).join("")}</table>` : ""}</div>`;
      T.querySelector("#de-start").onclick = () => { sessionStorage.setItem(KEY, Date.now()); run(); };
    };
    const run = () => {
      const t0 = +sessionStorage.getItem(KEY);
      T.innerHTML = `<div class="exam-bar"><span class="clock">${deMin(E)}:00</span><span class="muted">Đề số ${E.id} · làm ra giấy</span><span class="spacer"></span><button class="btn violet" id="de-sub">📤 Nộp bài &amp; tự chấm</button></div>
        ${E.q.map((q) => `<div class="card q-card">${deHead(E, q)}<div class="q-text">${q.q}</div><textarea class="inp de-note" data-n="${q.n}" rows="2" placeholder="Ghi đáp số / ý chính của em (không bắt buộc)"></textarea></div>`).join("")}`;
      D.math(T);
      const clock = T.querySelector(".clock");
      const tick = () => {
        const left = LIM - Math.floor((Date.now() - t0) / 1000);
        clock.textContent = `${String(Math.max(0, Math.floor(left / 60))).padStart(2, "0")}:${String(Math.max(0, left % 60)).padStart(2, "0")}`;
        if (left === 600) D.toast("⏰ Còn 10 phút — soát lại bài nhé!");
        if (left <= 0) { clearInterval(iv); grade(true); }
      };
      const iv = setInterval(() => { if (!document.body.contains(clock)) return clearInterval(iv); tick(); }, 1000); tick();
      onLeave(() => clearInterval(iv));
      T.querySelector("#de-sub").onclick = () => { if (confirm("Nộp bài và xem lời giải để tự chấm?")) { clearInterval(iv); grade(false); } };
    };
    const grade = (auto) => {
      const t0 = +sessionStorage.getItem(KEY), sec = Math.min(LIM, Math.round((Date.now() - t0) / 1000)); sessionStorage.removeItem(KEY);
      const notes = {}; $$(".de-note", T).forEach((x) => (notes[x.dataset.n] = x.value.trim()));
      T.innerHTML = `<div class="exam-bar"><span>${auto ? "⏰ Hết giờ — " : ""}Tự chấm:</span><span class="clock" id="de-score">0,00 / 10</span><span class="muted">${Math.floor(sec / 60)} phút ${sec % 60} giây</span><span class="spacer"></span><button class="btn primary" id="de-save">💾 Lưu điểm</button></div>
        <p class="muted">Đọc lời giải của từng câu rồi <b>tích vào các ý em làm đúng</b> trong thang điểm (ý đúng một phần thì bỏ qua hoặc chọn nửa điểm).</p>
        ${E.q.map((q) => `<div class="card q-card de-q">${deHead(E, q)}<div class="q-text">${q.q}</div>${notes[q.n] ? `<div class="callout">✍️ Bài làm của em: ${esc(notes[q.n])}</div>` : ""}
          <div class="de-grade">${q.rubric.map((r, i) => `<label class="de-gi"><select data-p="${r[1]}"><option value="0">0</option><option value="0.5">½</option><option value="1">✔</option></select><span>${r[0]}</span><b class="mono">${fmtP(r[1])}đ</b></label>`).join("")}</div>${deSolHTML(E, q, true)}</div>`).join("")}`;
      D.math(T);
      const sum = () => $$(".de-grade select", T).reduce((a, s) => a + s.value * s.dataset.p, 0);
      const show = () => { T.querySelector("#de-score").textContent = sum().toFixed(2).replace(".", ",") + " / 10"; };
      $$(".de-grade select", T).forEach((s) => (s.onchange = show));
      T.querySelector("#de-save").onclick = (e) => {
        const score = Math.round(sum() * 100) / 100; deHist(E.id).push({ date: D.today(), score, sec }); D.save();
        D.addXP(Math.round(score * 10)); if (score >= 8) D.confetti(); D.toast(`💾 Đã lưu ${score.toFixed(2)} điểm · +${Math.round(score * 10)} XP`);
        e.target.disabled = true; e.target.textContent = "✔ Đã lưu";
      };
    };
    if (sessionStorage.getItem(KEY)) run(); else intro();
  }

  function deTabVideo(T, E, sub) {
    if (!E.video) { T.innerHTML = `<div class="card empty"><div style="font-size:54px">🎬</div><h3>Video giải đề đang được biên soạn</h3></div>`; return; }
    const sec = sub ? decodeURIComponent(sub) : "";
    T.innerHTML = `<div id="pl"></div>
      <p class="voice-warn hidden">⚠️ Trình duyệt chưa có giọng đọc tiếng Việt nên video sẽ chạy kèm phụ đề, không có tiếng. Máy tính: dùng <b>Microsoft Edge</b> hoặc <b>Chrome</b>; điện thoại Android: cài dữ liệu giọng <b>Tiếng Việt</b> của Google; iPhone: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Việt.</p>
      <p class="muted" style="font-size:13px">Video giải chậm từng câu: đọc đề → nhận diện dạng → <b>dừng để em tự làm</b> → giải từng bước → thang điểm và bẫy. Dùng <b>Mục lục</b> để nhảy tới câu cần xem. Phím tắt: <span class="mono">Space</span> phát/dừng · <span class="mono">← →</span> lùi/tiến.</p>`;
    const pl = T.querySelector("#pl");
    D.player(pl, "de", E.video, null, sec); onLeave(D.stopAllAudio);
    setTimeout(() => T.querySelector(".voice-warn")?.classList.toggle("hidden", D.viVoices().length > 0), 600);
    if (sec) setTimeout(() => pl.scrollIntoView({ behavior: "smooth" }), 200);
  }

  function deTabPdf(T, E) {
    T.innerHTML = `<div class="toolbar"><a class="btn primary" href="${E.pdf}" target="_blank">⬇️ Đề &amp; lời giải chi tiết (PDF, soạn bằng LaTeX)</a><a class="btn" href="#/de/${E.id}">📝 Xem trên web</a></div>
      <iframe class="pdf-frame" src="${E.pdf}#view=FitH" title="Đề số ${E.id} — lời giải"></iframe>`;
  }

  /* =========================================================
     ROUTER
     ========================================================= */
  function route() {
    cleanups.forEach((f) => { try { f(); } catch (e) { } }); cleanups = []; D.stopAllAudio();
    const parts = (location.hash || "#/").slice(2).split("/");
    $$(".nav a, .dd-btn").forEach((a) => a.classList.remove("active"));
    if (parts[0] === "c") {
      const ch = +parts[1] || 0; pageChapter(ch, parts[2], parts.slice(3).join("/"));
      $(`.nav a[href="#/c/${ch}"]`)?.classList.add("active"); $(".dd-btn")?.classList.add("active");
    } else if (parts[0] === "mistakes") { pageMistakes(); $("#nav-mistakes").classList.add("active"); }
    else if (parts[0] === "badges") { pageBadges(); $('.nav a[href="#/badges"]').classList.add("active"); }
    else if (parts[0] === "de") { parts[1] ? pageDe(parts[1], parts[2], parts.slice(3).join("/")) : pageDeList(); $('.nav a[href="#/de"]')?.classList.add("active"); }
    else { pageHome(); $('.nav a[href="#/"]').classList.add("active"); }
    $(".nav").classList.remove("open"); $(".nav-dd")?.classList.remove("open"); $(".dd-btn")?.setAttribute("aria-expanded", "false");
    if (!location.hash.includes("/practice/essay/")) window.scrollTo(0, 0);
    D.refreshTop();
  }

  document.addEventListener("DOMContentLoaded", () => {
    setTheme(S.theme || "dark");
    $("#btn-theme").onclick = () => setTheme(S.theme === "dark" ? "light" : "dark");
    $(".menu-btn").onclick = () => $(".nav").classList.toggle("open");
    const dd = $(".nav-dd"), ddb = $(".dd-btn");
    ddb.onclick = (e) => { e.stopPropagation(); const o = dd.classList.toggle("open"); ddb.setAttribute("aria-expanded", o); };
    document.addEventListener("click", (e) => { if (!dd.contains(e.target)) { dd.classList.remove("open"); ddb.setAttribute("aria-expanded", "false"); } });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") { dd.classList.remove("open"); ddb.setAttribute("aria-expanded", "false"); } });
    document.addEventListener("keydown", (e) => {
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
      const m = location.hash.match(/^#\/c\/(\d+)/);
      if (m && /^[0-9]$/.test(e.key) && !/\/(flash|games|exam)/.test(location.hash)) {
        const i = e.key === "0" ? 9 : +e.key - 1; const tb = tabsOf(D.chapters[m[1]]); if (tb[i]) location.hash = `#/c/${m[1]}/${tb[i][0]}`;
      }
    });
    window.addEventListener("hashchange", route);
    D.touchDay(); route(); D.checkBadges();
  });
})();
