/* =========================================================
   CORE — tiện ích, lưu tiến độ, XP, huy hiệu, toán học (phân số, đa thức, số phức)
   ========================================================= */
(function () {
  const D = (window.DSTT = window.DSTT || { chapters: {} });

  /* ---------- DOM helpers ---------- */
  D.$ = (s, r = document) => r.querySelector(s);
  D.$$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  D.h = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  D.esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  D.shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  D.pick = (a) => a[Math.floor(Math.random() * a.length)];
  D.rand = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  D.today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };

  D.math = function (el) {
    if (!el || !window.renderMathInElement) return;
    try {
      window.renderMathInElement(el, {
        delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
        throwOnError: false, strict: false
      });
    } catch (e) { console.warn(e); }
  };
  D.tex = (s, display) => { try { return katex.renderToString(s, { throwOnError: false, displayMode: !!display }); } catch (e) { return D.esc(s); } };

  /* ---------- Store ---------- */
  const KEY = "dstt-progress-v1";
  const blank = () => ({ xp: 0, days: [], q: {}, theory: {}, videos: {}, fc: {}, essays: {}, exams: [], best: {}, badges: {}, mistakes: {}, theme: "dark" });
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { S = blank(); }
  D.S = S;
  D.save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
  D.resetAll = () => { localStorage.removeItem(KEY); location.reload(); };
  D.exportData = () => JSON.stringify(S);
  D.importData = (txt) => { const o = JSON.parse(txt); localStorage.setItem(KEY, JSON.stringify(Object.assign(blank(), o))); location.reload(); };

  D.touchDay = () => { const t = D.today(); if (!S.days.includes(t)) { S.days.push(t); D.save(); } };
  D.streak = () => {
    const set = new Set(S.days); let n = 0; const d = new Date();
    if (!set.has(D.today())) d.setDate(d.getDate() - 1);
    for (;;) {
      const k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      if (set.has(k)) { n++; d.setDate(d.getDate() - 1); } else break;
    }
    return n;
  };

  /* ---------- Level & XP ---------- */
  const TITLES = ["Tân binh", "Học viên chăm chỉ", "Thợ săn số phức", "Kỵ sĩ đa thức", "Pháp sư ma trận", "Hiệp sĩ vectơ", "Đại sư định thức", "Huyền thoại ĐSTT"];
  D.level = () => { const lv = Math.floor(S.xp / 250) + 1; return { lv, title: TITLES[Math.min(lv - 1, TITLES.length - 1)], cur: S.xp % 250, need: 250 }; };
  D.addXP = (n, ev) => {
    if (!n) return;
    const before = D.level().lv;
    S.xp += n; D.touchDay(); D.save();
    if (ev && ev.clientX) {
      const p = D.h(`<div class="xp-pop">+${n} XP</div>`); p.style.left = ev.clientX + "px"; p.style.top = ev.clientY - 20 + "px";
      document.body.appendChild(p); setTimeout(() => p.remove(), 1000);
    }
    const after = D.level();
    if (after.lv > before) { D.toast(`🎉 Lên cấp ${after.lv}: <b>${after.title}</b>!`); D.confetti(); }
    D.checkBadges(); D.refreshTop && D.refreshTop();
  };

  /* ---------- Toast & confetti ---------- */
  D.toast = (html, ms = 3200) => {
    let w = D.$(".toast-wrap"); if (!w) { w = D.h('<div class="toast-wrap"></div>'); document.body.appendChild(w); }
    const t = D.h(`<div class="toast">${html}</div>`); w.appendChild(t); setTimeout(() => t.remove(), ms);
  };
  D.confetti = (n = 70) => {
    const cols = ["#22d3ee", "#a78bfa", "#34d399", "#fbbf24", "#f472b6", "#60a5fa"];
    for (let i = 0; i < n; i++) {
      const c = document.createElement("div"); c.className = "confetti";
      c.style.left = Math.random() * 100 + "vw"; c.style.background = D.pick(cols);
      c.style.animationDelay = Math.random() * .6 + "s"; c.style.animationDuration = 1.8 + Math.random() * 1.6 + "s";
      document.body.appendChild(c); setTimeout(() => c.remove(), 4200);
    }
  };

  /* ---------- Question records ---------- */
  // record(ch, id, ok, xp, ev): ghi kết quả; chỉ cộng XP lần đầu làm đúng
  D.record = (ch, id, ok, xp, ev) => {
    const k = ch + ":" + id; const r = S.q[k] || { ok: false, tries: 0, wrong: 0 };
    r.tries++; const firstOk = ok && !r.ok;
    if (ok) { r.ok = true; delete S.mistakes[k]; } else { r.wrong++; S.mistakes[k] = D.today(); }
    S.q[k] = r; D.touchDay(); D.save();
    if (firstOk) D.addXP(xp, ev); else D.checkBadges();
    return firstOk;
  };
  D.qStat = (ch, id) => S.q[ch + ":" + id];

  /* ---------- Chapter progress ---------- */
  D.chapterProgress = (ch) => {
    const C = D.chapters[ch]; if (!C || !C.theory) return 0;
    const vids = C.videos.filter((v) => S.videos[ch + ":" + v.id]).length / Math.max(1, C.videos.length);
    const th = C.theory.filter((t) => S.theory[ch + ":" + t.id]).length / Math.max(1, C.theory.length);
    const items = [...C.mcq, ...C.tf, ...C.short];
    const qs = items.filter((q) => (S.q[ch + ":" + q.id] || {}).ok).length / Math.max(1, items.length);
    const es = C.essay.filter((e) => S.essays[ch + ":" + e.id] === "ok").length / Math.max(1, C.essay.length);
    return Math.round(100 * (0.2 * vids + 0.2 * th + 0.4 * qs + 0.2 * es));
  };

  /* ---------- Badges ---------- */
  D.BADGES = [
    { id: "start", ico: "🚀", name: "Khởi động", desc: "Nhận những điểm XP đầu tiên", test: () => S.xp > 0 },
    { id: "video1", ico: "🎬", name: "Khán giả chăm chú", desc: "Xem hết 1 video bài giảng", test: () => Object.keys(S.videos).length >= 1 },
    { id: "videoAll", ico: "🍿", name: "Cày phim học thuật", desc: "Xem hết mọi video của một chương", test: () => Object.entries(D.chapters).some(([ch, C]) => C.videos && C.videos.every((v) => S.videos[ch + ":" + v.id])) },
    { id: "theory", ico: "📘", name: "Mọt sách", desc: "Đánh dấu đã học mọi mục lý thuyết của một chương", test: () => Object.entries(D.chapters).some(([ch, C]) => C.theory && C.theory.every((t) => S.theory[ch + ":" + t.id])) },
    { id: "q10", ico: "🎯", name: "Xạ thủ", desc: "Làm đúng 10 câu hỏi", test: () => Object.values(S.q).filter((r) => r.ok).length >= 10 },
    { id: "q40", ico: "🏹", name: "Bách phát bách trúng", desc: "Làm đúng 40 câu hỏi", test: () => Object.values(S.q).filter((r) => r.ok).length >= 40 },
    { id: "essay5", ico: "✍️", name: "Cây bút tự luận", desc: "Tự chấm “làm được” 5 bài tự luận", test: () => Object.values(S.essays).filter((v) => v === "ok").length >= 5 },
    { id: "essay20", ico: "🖋️", name: "Bậc thầy trình bày", desc: "Tự chấm “làm được” 20 bài tự luận", test: () => Object.values(S.essays).filter((v) => v === "ok").length >= 20 },
    { id: "fc", ico: "🧠", name: "Trí nhớ thép", desc: "Đưa 15 flashcard lên hộp 4 trở lên", test: () => Object.values(S.fc).filter((b) => b >= 4).length >= 15 },
    { id: "streak3", ico: "🔥", name: "Lửa nhỏ", desc: "Học 3 ngày liên tiếp", test: () => D.streak() >= 3 },
    { id: "streak7", ico: "🌋", name: "Núi lửa", desc: "Học 7 ngày liên tiếp", test: () => D.streak() >= 7 },
    { id: "exam8", ico: "🏅", name: "Thi tốt", desc: "Đạt ≥ 8 điểm bài kiểm tra", test: () => S.exams.some((e) => e.score >= 8) },
    { id: "exam10", ico: "👑", name: "Điểm 10 tuyệt đối", desc: "Đạt 10 điểm bài kiểm tra", test: () => S.exams.some((e) => e.score >= 9.999) },
    { id: "rush15", ico: "⚡", name: "Tia chớp", desc: "Thử thách 60 giây: ≥ 15 câu đúng", test: () => (S.best.rush || 0) >= 15 },
    { id: "match", ico: "🧩", name: "Ghép nhanh như gió", desc: "Ghép cặp xong dưới 45 giây", test: () => S.best.match && S.best.match <= 45 },
    { id: "clean", ico: "🧹", name: "Dọn sạch lỗi sai", desc: "Sửa hết sổ lỗi sai (sau khi đã từng sai ≥ 5 câu)", test: () => Object.values(S.q).filter((r) => r.wrong).length >= 5 && Object.keys(S.mistakes).length === 0 },
    { id: "lv5", ico: "💎", name: "Cấp 5", desc: "Đạt 1000 XP", test: () => S.xp >= 1000 }
  ];
  D.checkBadges = () => {
    D.BADGES.forEach((b) => {
      if (!S.badges[b.id]) {
        let ok = false; try { ok = b.test(); } catch (e) { }
        if (ok) { S.badges[b.id] = D.today(); D.save(); D.toast(`${b.ico} Huy hiệu mới: <b>${b.name}</b>`); }
      }
    });
  };

  /* =========================================================
     TOÁN: Phân số (BigInt), Đa thức, Số phức
     ========================================================= */
  const babs = (a) => (a < 0n ? -a : a);
  const bgcd = (a, b) => { a = babs(a); b = babs(b); while (b) { [a, b] = [b, a % b]; } return a; };
  class Fr {
    constructor(n, d = 1n) {
      n = BigInt(n); d = BigInt(d); if (d === 0n) throw new Error("Chia cho 0");
      if (d < 0n) { n = -n; d = -d; } const g = bgcd(n, d) || 1n; this.n = n / g; this.d = d / g;
    }
    static of(x) {
      if (x instanceof Fr) return x;
      if (typeof x === "bigint") return new Fr(x);
      if (typeof x === "number") {
        if (Number.isInteger(x)) return new Fr(BigInt(x));
        const s = x.toString(); const k = (s.split(".")[1] || "").length; return new Fr(BigInt(Math.round(x * 10 ** k)), 10n ** BigInt(k));
      }
      return Fr.parse(String(x));
    }
    static parse(s) {
      s = s.trim().replace(",", ".");
      if (/^[+-]?\d+\/\d+$/.test(s)) { const [a, b] = s.split("/"); return new Fr(BigInt(a), BigInt(b)); }
      if (/^[+-]?\d*\.\d+$/.test(s) || /^[+-]?\d+\.?$/.test(s)) return Fr.of(parseFloat(s));
      throw new Error("Số không hợp lệ: " + s);
    }
    add(o) { o = Fr.of(o); return new Fr(this.n * o.d + o.n * this.d, this.d * o.d); }
    sub(o) { o = Fr.of(o); return new Fr(this.n * o.d - o.n * this.d, this.d * o.d); }
    mul(o) { o = Fr.of(o); return new Fr(this.n * o.n, this.d * o.d); }
    div(o) { o = Fr.of(o); return new Fr(this.n * o.d, this.d * o.n); }
    neg() { return new Fr(-this.n, this.d); }
    isZero() { return this.n === 0n; }
    eq(o) { o = Fr.of(o); return this.n === o.n && this.d === o.d; }
    num() { return Number(this.n) / Number(this.d); }
    toString() { return this.d === 1n ? this.n.toString() : this.n + "/" + this.d; }
    tex() { if (this.d === 1n) return this.n.toString(); const s = this.n < 0n ? "-" : ""; return `${s}\\frac{${babs(this.n)}}{${this.d}}`; }
  }
  D.Fr = Fr;

  /* Đa thức: mảng hệ số Fr, chỉ số = bậc */
  const P = {};
  P.trim = (a) => { a = a.slice(); while (a.length && a[a.length - 1].isZero()) a.pop(); return a; };
  P.deg = (a) => P.trim(a).length - 1; // -1 cho đa thức 0
  P.zero = () => [];
  P.parse = (str) => {
    let s = String(str).replace(/\s+/g, "").replace(/[Xx]/g, "x").replace(/\*\*/g, "^").replace(/·|\*/g, "").replace(/−/g, "-");
    if (!s) throw new Error("Đa thức rỗng");
    if (!/^[+-]/.test(s)) s = "+" + s;
    const terms = s.match(/[+-][^+-]+/g); if (!terms || terms.join("") !== s) throw new Error("Không đọc được đa thức");
    const out = [];
    for (const t of terms) {
      const m = t.match(/^([+-])(\d+(?:[.,]\d+)?(?:\/\d+)?)?(x(?:\^(\d+))?)?$/);
      if (!m || (!m[2] && !m[3])) throw new Error("Hạng tử lỗi: " + t);
      let c = m[2] ? Fr.parse(m[2]) : new Fr(1n); if (m[1] === "-") c = c.neg();
      const e = m[3] ? (m[4] ? parseInt(m[4]) : 1) : 0;
      while (out.length <= e) out.push(new Fr(0n));
      out[e] = out[e].add(c);
    }
    return P.trim(out);
  };
  P.add = (a, b) => { const n = Math.max(a.length, b.length), r = []; for (let i = 0; i < n; i++) r.push((a[i] || new Fr(0n)).add(b[i] || new Fr(0n))); return P.trim(r); };
  P.sub = (a, b) => { const n = Math.max(a.length, b.length), r = []; for (let i = 0; i < n; i++) r.push((a[i] || new Fr(0n)).sub(b[i] || new Fr(0n))); return P.trim(r); };
  P.mul = (a, b) => { if (!a.length || !b.length) return []; const r = Array(a.length + b.length - 1).fill(0).map(() => new Fr(0n)); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] = r[i + j].add(x.mul(y)); })); return P.trim(r); };
  P.scale = (a, c) => P.trim(a.map((x) => x.mul(c)));
  P.mono = (c, e) => { const r = Array(e + 1).fill(0).map(() => new Fr(0n)); r[e] = Fr.of(c); return r; };
  P.divmod = (a, b, steps) => {
    a = P.trim(a); b = P.trim(b); if (!b.length) throw new Error("Chia cho đa thức 0");
    let q = [], r = a.slice();
    while (r.length && P.deg(r) >= P.deg(b)) {
      const e = P.deg(r) - P.deg(b), c = r[r.length - 1].div(b[b.length - 1]);
      const t = P.mono(c, e); q = P.add(q, t);
      const sub = P.mul(t, b); const nr = P.sub(r, sub);
      if (steps) steps.push({ r, t, sub, nr });
      r = nr;
    }
    return { q: P.trim(q), r: P.trim(r) };
  };
  P.evalAt = (a, c) => { c = Fr.of(c); let v = new Fr(0n); for (let i = a.length - 1; i >= 0; i--) v = v.mul(c).add(a[i]); return v; };
  P.monic = (a) => { a = P.trim(a); if (!a.length) return a; return P.scale(a, new Fr(1n).div(a[a.length - 1])); };
  P.tex = (a, v = "X") => {
    a = P.trim(a); if (!a.length) return "0";
    let s = "";
    for (let e = a.length - 1; e >= 0; e--) {
      const c = a[e]; if (c.isZero()) continue;
      const neg = c.n < 0n, ab = neg ? c.neg() : c;
      let cs = ab.tex(); if (e > 0 && ab.eq(1)) cs = "";
      const xs = e === 0 ? "" : e === 1 ? v : `${v}^{${e}}`;
      s += (s ? (neg ? " - " : " + ") : (neg ? "-" : "")) + cs + xs;
    }
    return s;
  };
  D.P = P;

  /* Số phức (số thực double) */
  const Cx = (re, im = 0) => ({ re, im });
  Cx.add = (a, b) => Cx(a.re + b.re, a.im + b.im);
  Cx.sub = (a, b) => Cx(a.re - b.re, a.im - b.im);
  Cx.mul = (a, b) => Cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
  Cx.div = (a, b) => { const d = b.re * b.re + b.im * b.im; return Cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); };
  Cx.abs = (a) => Math.hypot(a.re, a.im);
  Cx.arg = (a) => Math.atan2(a.im, a.re);
  Cx.polar = (r, t) => Cx(r * Math.cos(t), r * Math.sin(t));
  Cx.sqrt = (a) => Cx.polar(Math.sqrt(Cx.abs(a)), Cx.arg(a) / 2);
  Cx.cbrt = (a) => Cx.polar(Math.cbrt(Cx.abs(a)), Cx.arg(a) / 3);
  Cx.fmt = (a, k = 4) => {
    const r = (x) => { const v = +x.toFixed(k); return Object.is(v, -0) ? 0 : v; };
    const re = r(a.re), im = r(a.im);
    if (im === 0) return String(re);
    if (re === 0) return (im === 1 ? "" : im === -1 ? "-" : im) + "i";
    return re + (im < 0 ? " - " : " + ") + (Math.abs(im) === 1 ? "" : Math.abs(im)) + "i";
  };
  D.Cx = Cx;

  /* Ma trận phân số chính xác (Chương 2+): mảng hàng, mỗi phần tử là Fr */
  const M = {};
  const F0 = () => new Fr(0n), F1 = () => new Fr(1n);
  M.parse = (s) => {
    const rows = String(s).trim().split(/\s*(?:\n|;)\s*/).filter((r) => r.trim() !== "");
    const A = rows.map((r) => r.replace(/[()\[\]|]/g, " ").trim().split(/[\s,]+/).filter((x) => x !== "").map((x) => Fr.parse(x)));
    if (!A.length || !A[0].length) throw new Error("Ma trận rỗng");
    if (A.some((r) => r.length !== A[0].length)) throw new Error("Các dòng phải có cùng số phần tử");
    return A;
  };
  M.size = (A) => [A.length, A[0] ? A[0].length : 0];
  M.clone = (A) => A.map((r) => r.slice());
  M.zero = (m, n) => Array.from({ length: m }, () => Array.from({ length: n }, F0));
  M.eye = (n) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? F1() : F0())));
  M.add = (A, B) => { if (A.length !== B.length || A[0].length !== B[0].length) throw new Error("Hai ma trận phải cùng cấp"); return A.map((r, i) => r.map((x, j) => x.add(B[i][j]))); };
  M.sub = (A, B) => M.add(A, M.scale(B, -1));
  M.scale = (A, k) => A.map((r) => r.map((x) => x.mul(k)));
  M.mul = (A, B) => {
    if (A[0].length !== B.length) throw new Error(`Không nhân được: số cột của ma trận trái (${A[0].length}) ≠ số dòng của ma trận phải (${B.length})`);
    return A.map((r) => B[0].map((_, k) => r.reduce((s, x, j) => s.add(x.mul(B[j][k])), F0())));
  };
  M.T = (A) => A[0].map((_, j) => A.map((r) => r[j]));
  M.pow = (A, k) => { if (A.length !== A[0].length) throw new Error("Lũy thừa chỉ định nghĩa cho ma trận vuông"); let R = M.eye(A.length); for (let i = 0; i < k; i++) R = M.mul(R, A); return R; };
  M.eq = (A, B) => A.length === B.length && A.every((r, i) => r.every((x, j) => x.eq(B[i][j])));
  /* TeX; sep = chỉ số cột đặt vạch dọc (ma trận mở rộng); hl = {r,c} tô màu phần tử trụ */
  M.tex = (A, o = {}) => {
    const n = A[0].length, sep = o.sep || [];
    const spec = Array.from({ length: n }, (_, j) => "r" + (sep.includes(j + 1) && j + 1 < n ? "|" : "")).join("");
    const body = A.map((r, i) => r.map((x, j) => (o.hl && o.hl.some(([r, c]) => r === i && c === j) ? `{\\color{#f59e0b}\\boldsymbol{${x.tex()}}}` : x.tex())).join("&")).join("\\\\");
    return `\\left(\\begin{array}{${spec}}${body}\\end{array}\\right)`;
  };
  const co = (k, first) => { // hệ số trong nhãn phép biến đổi: "+ 2D_1", "- \frac12 D_1"
    const neg = k.n < 0n, a = neg ? k.neg() : k;
    return (neg ? "-" : first ? "" : "+") + (a.eq(1) ? "" : a.tex());
  };
  M.opTex = (op, L = "D") => {
    if (op.t === "swap") return `${L}_{${op.i + 1}}\\leftrightarrow ${L}_{${op.j + 1}}`;
    if (op.t === "scale") return `${co(op.k, true)}${L}_{${op.i + 1}}`;
    return `${L}_{${op.i + 1}}${co(op.k, false)}${L}_{${op.j + 1}}`;
  };
  M.apply = (A, op) => {
    const B = M.clone(A);
    if (op.t === "swap") [B[op.i], B[op.j]] = [B[op.j], B[op.i]];
    else if (op.t === "scale") B[op.i] = B[op.i].map((x) => x.mul(op.k));
    else B[op.i] = B[op.i].map((x, c) => x.add(op.k.mul(B[op.j][c])));
    return B;
  };
  /* Thuật toán Gauss (giáo trình 2.9): trả về các bước {ops, A}; cols = số cột tham gia chọn trụ (mặc định tất cả);
     jordan = true: chuẩn hóa trụ về 1 và khử cả phía trên (dạng bậc thang rút gọn) */
  M.gauss = (A0, o = {}) => {
    let A = M.clone(A0); const m = A.length, nc = o.cols || A[0].length, steps = [], pivots = [];
    let k = 0;
    for (let j = 0; j < nc && k < m; j++) {
      let p = -1; for (let i = k; i < m; i++) if (!A[i][j].isZero()) { p = i; break; }
      if (p < 0) continue;
      if (p !== k) { const op = { t: "swap", i: k, j: p }; A = M.apply(A, op); steps.push({ ops: [op], A, why: `Đưa phần tử khác 0 lên vị trí trụ (dòng ${k + 1}, cột ${j + 1})` }); }
      if (o.jordan && !A[k][j].eq(1)) { const op = { t: "scale", i: k, k: F1().div(A[k][j]) }; A = M.apply(A, op); steps.push({ ops: [op], A, why: `Chia dòng ${k + 1} cho trụ để trụ bằng 1` }); }
      const ops = [];
      for (let i = o.jordan ? 0 : k + 1; i < m; i++) {
        if (i === k || A[i][j].isZero()) continue;
        const op = { t: "add", i, j: k, k: A[i][j].div(A[k][j]).neg() }; ops.push(op); A = M.apply(A, op);
      }
      if (ops.length) steps.push({ ops, A, why: `Khử các phần tử ${o.jordan ? "khác" : "phía dưới"} trụ ở cột ${j + 1}` });
      pivots.push([k, j]); k++;
    }
    return { steps, R: A, pivots, rank: pivots.length };
  };
  M.rank = (A) => M.gauss(A).rank;
  M.inv = (A) => {
    const n = A.length; if (n !== A[0].length) throw new Error("Chỉ ma trận vuông mới có thể khả nghịch");
    const G = M.gauss(A.map((r, i) => r.concat(M.eye(n)[i])), { cols: n, jordan: true });
    if (G.rank < n) return null;
    return G.R.map((r) => r.slice(n));
  };
  /* Định thức (Chương 5) */
  M.minor = (A, i, j) => A.filter((_, r) => r !== i).map((r) => r.filter((_, c) => c !== j)); // bỏ dòng i, cột j
  M.det = (A) => { // khử Gauss (mục 3.1): đổi chỗ dòng đổi dấu, cộng bội dòng không đổi
    const n = A.length; if (!n || n !== A[0].length) throw new Error("Định thức chỉ định nghĩa cho ma trận vuông");
    let B = M.clone(A), s = F1();
    for (let k = 0; k < n; k++) {
      let p = -1; for (let i = k; i < n; i++) if (!B[i][k].isZero()) { p = i; break; }
      if (p < 0) return F0();
      if (p !== k) { [B[p], B[k]] = [B[k], B[p]]; s = s.neg(); }
      for (let i = k + 1; i < n; i++) if (!B[i][k].isZero()) { const t = B[i][k].div(B[k][k]); B[i] = B[i].map((x, c) => x.sub(t.mul(B[k][c]))); }
      s = s.mul(B[k][k]);
    }
    return s;
  };
  M.cof = (A, i, j) => { const d = A.length === 1 ? F1() : M.det(M.minor(A, i, j)); return (i + j) % 2 ? d.neg() : d; }; // phần phụ đại số
  M.adj = (A) => A.map((_, i) => A.map((_, j) => M.cof(A, j, i))); // adj(A) = ᵗ(ã_ij)
  D.M = M;

  /* Nhận diện góc đẹp: trả TeX dạng kπ/n */
  D.angleTex = (t) => {
    for (const n of [1, 2, 3, 4, 6, 12]) {
      const k = (t * n) / Math.PI;
      if (Math.abs(k - Math.round(k)) < 1e-9) {
        const kk = Math.round(k); if (kk === 0) return "0";
        const g = (function g(a, b) { return b ? g(b, a % b) : Math.abs(a); })(kk, n); const a = kk / g, b = n / g;
        const sgn = a < 0 ? "-" : "", A = Math.abs(a);
        return b === 1 ? `${sgn}${A === 1 ? "" : A}\\pi` : `${sgn}\\frac{${A === 1 ? "" : A}\\pi}{${b}}`;
      }
    }
    return t.toFixed(4);
  };
  /* Nhận diện số đẹp: căn bậc 2 của số nguyên nhỏ */
  D.niceTex = (x) => {
    if (Math.abs(x - Math.round(x)) < 1e-9) return String(Math.round(x));
    for (let d = 2; d <= 12; d++) { const v = x * d; if (Math.abs(v - Math.round(v)) < 1e-9) return `${v < 0 ? "-" : ""}\\frac{${Math.abs(Math.round(v))}}{${d}}`; }
    const s = x * x;
    for (let d = 1; d <= 4; d++) { const v = s * d * d; if (Math.abs(v - Math.round(v)) < 1e-7 && Math.round(v) < 1000) { const n = Math.round(v); return `${x < 0 ? "-" : ""}${d === 1 ? `\\sqrt{${n}}` : `\\frac{\\sqrt{${n}}}{${d}}`}`; } }
    return x.toFixed(4);
  };
})();
