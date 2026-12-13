/* =========================================================
   VIDEO BÀI GIẢNG — slide động + giọng đọc tiếng Việt (Web Speech API) + phụ đề
   Hai dạng dữ liệu:
   • ngắn:  { id, title, icon, scenes: [ { title, steps: [ { html, say } ] } ] }
   • dài (theo mục giáo trình):
       { id, title, icon, parts: [ { sec: "1.1", title, scenes: [ { title, kind, steps: [ { html, say, wait } ] } ] } ] }
       kind ∈ intro | hook | recall | concept | proof | summary | practice | recap
       wait = số giây video tự dừng (sau lời đọc) để học sinh tự làm
   ========================================================= */
(function () {
  const D = window.DSTT, { h } = D;
  const synth = window.speechSynthesis;
  let voices = [];
  function loadVoices() { voices = synth ? synth.getVoices() : []; }
  if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }
  D.viVoices = () => voices.filter((v) => /^vi/i.test(v.lang));

  const KIND = {
    intro: "🎬 Mở đầu", hook: "🎯 Ví dụ mở đầu", recall: "🔁 Gợi nhớ kiến thức cũ", concept: "📌 Khái niệm mới", proof: "✍️ Chứng minh",
    summary: "📋 Tóm tắt cần nhớ", practice: "🏋️ Luyện tập", recap: "🧭 Tổng ôn"
  };
  const CPS = 15; // ước lượng số ký tự đọc được mỗi giây ở tốc độ 1×
  const stepSec = (st) => Math.max(2.5, (st.say || "").length / CPS) + 0.8 + (st.wait || 0);

  D.flatVideo = function (video) {
    if (video._flat) return video._flat;
    const parts = video.parts || [{ sec: "", title: video.title, scenes: video.scenes }];
    const steps = []; let t = 0;
    parts.forEach((p, pi) => p.scenes.forEach((sc, si) => sc.steps.forEach((st, k) => {
      steps.push({ p, pi, sc, si, k, st, t0: t }); t += stepSec(st);
    })));
    video._flat = { parts, steps, total: t };
    return video._flat;
  };
  D.videoStats = (v) => { const f = D.flatVideo(v); return { parts: f.parts.length, steps: f.steps.length, sec: f.total }; };
  D.fmtMin = (sec) => (sec >= 3600 ? Math.floor(sec / 3600) + " giờ " + Math.round((sec % 3600) / 60) + " phút" : Math.max(1, Math.round(sec / 60)) + " phút");
  const fmt = (sec) => { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0"); };

  D.player = function (host, ch, video, onDone, startSec) {
    const { parts, steps, total } = D.flatVideo(video);
    const posKey = "dstt-vpos-" + ch + ":" + video.id;
    let idx = -1, playing = false, rate = 1, timer = null, waitIv = null, token = 0, muted = false, voiceName = localStorage.getItem("dstt-voice") || "";

    const el = h(`<div class="player">
      <div class="stage"><div class="scene-title"></div><span class="kind hidden"></span><div class="wm">AT ĐSTT — ${D.esc(video.title)}</div><div class="frags"></div>
        <div class="wait-ov hidden">⏸ Em hãy tự làm trước — còn <b>0</b>s <button data-a="skipwait">Tiếp ▶</button></div></div>
      <div class="subtitle"><span class="spk">💬</span><span class="sub">Nhấn ▶ để bắt đầu bài giảng.</span></div>
      <div class="controls">
        <button class="btn sm" data-a="prev" title="Bước trước (←)">⏮</button>
        <button class="btn sm" data-a="play" title="Phát / tạm dừng (Space)">▶ Phát</button>
        <button class="btn sm" data-a="next" title="Bước sau (→)">⏭</button>
        <div class="vbar" title="Bấm để tua">${parts.length > 1 ? parts.map((p) => `<s style="left:${(steps.find((x) => x.p === p).t0 / total) * 100}%"></s>`).join("") : ""}<i style="width:0"></i></div>
        <span class="vtime">0:00 / ${fmt(total)}</span>
        <select data-a="rate" title="Tốc độ"><option value="0.8">0.8×</option><option value="0.9">0.9×</option><option value="1" selected>1×</option><option value="1.15">1.15×</option><option value="1.3">1.3×</option><option value="1.5">1.5×</option></select>
        <button class="btn sm" data-a="mute" title="Bật/tắt giọng đọc">🔊</button>
        <select data-a="voice" title="Giọng đọc" style="max-width:170px"></select>
        <button class="btn sm" data-a="full" title="Toàn màn hình">⛶</button>
      </div></div>`);
    const frags = el.querySelector(".frags"), sub = el.querySelector(".sub"), bar = el.querySelector(".vbar"), fill = bar.querySelector("i"), vtime = el.querySelector(".vtime");
    const playBtn = el.querySelector('[data-a="play"]'), muteBtn = el.querySelector('[data-a="mute"]'), voiceSel = el.querySelector('[data-a="voice"]');
    const kindEl = el.querySelector(".kind"), waitOv = el.querySelector(".wait-ov");
    frags.style.cssText = "display:flex;flex-direction:column;gap:14px;max-height:100%;overflow:auto;flex:1;min-height:0";

    // mục lục
    const toc = h(`<details class="vtoc" ${parts.length > 1 ? "open" : ""}><summary>📑 Mục lục video (${parts.length > 1 ? parts.length + " mục" : video.scenes.length + " cảnh"} · ≈ ${D.fmtMin(total)})</summary><div class="toc-body">${parts.map((p, pi) => {
      const first = steps.findIndex((x) => x.pi === pi), last = steps.length - 1 - [...steps].reverse().findIndex((x) => x.pi === pi);
      const dur = (steps[last].t0 + stepSec(steps[last].st)) - steps[first].t0;
      return `<div class="tp" data-p="${pi}"><h4 data-go="${first}">${p.sec ? `<span class="mono" style="color:var(--cyan)">${D.esc(p.sec)}</span>` : ""} ${D.esc(p.title)}<span class="t">${fmt(steps[first].t0)} · ${Math.max(1, Math.round(dur / 60))}′</span></h4>${p.scenes.map((sc, si) => {
        const f = steps.findIndex((x) => x.pi === pi && x.si === si);
        return `<div class="ts" data-go="${f}" data-ps="${pi}:${si}">${KIND[sc.kind] ? KIND[sc.kind].split(" ")[0] : "▸"} ${D.esc(sc.title)}<span class="t">${fmt(steps[f].t0)}</span></div>`;
      }).join("")}</div>`;
    }).join("")}</div></details>`);

    function fillVoices() {
      const vi = D.viVoices();
      voiceSel.innerHTML = vi.length ? vi.map((v) => `<option value="${D.esc(v.name)}">${D.esc(v.name.replace("Microsoft ", "").replace(" - Vietnamese (Vietnam)", ""))}</option>`).join("") : `<option value="">(không có giọng Việt)</option>`;
      if (voiceName && vi.some((v) => v.name === voiceName)) voiceSel.value = voiceName;
      else { const pref = vi.find((v) => /HoaiMy|Natural|Online/i.test(v.name)) || vi[0]; if (pref) { voiceSel.value = pref.name; voiceName = pref.name; } }
      const warn = host.querySelector(".voice-warn") || document.querySelector(".voice-warn");
      if (warn) warn.classList.toggle("hidden", vi.length > 0);
    }
    fillVoices(); if (synth) synth.addEventListener?.("voiceschanged", fillVoices);

    function widgets(f) {
      f.querySelectorAll("[data-widget]").forEach((w) => {
        const t = w.dataset.widget;
        const o = { dark: true, mini: true, R: 2, S: 60, n: 3 };
        for (const [k, v] of Object.entries(w.dataset)) if (k !== "widget") o[k] = v !== "" && !isNaN(+v) ? +v : v;
        w.style.cssText = "max-width:240px;margin:0 auto";
        if (D.widgets[t]) D.widgets[t](w, o);
      });
    }

    function renderUpTo(i, animateLast) {
      const cur = steps[i];
      el.querySelector(".scene-title").textContent = (cur.p.sec ? "§" + cur.p.sec + " · " : "") + cur.sc.title.toUpperCase();
      const kd = KIND[cur.sc.kind]; kindEl.classList.toggle("hidden", !kd); if (kd) { kindEl.textContent = kd; kindEl.className = "kind k-" + cur.sc.kind; }
      frags.innerHTML = "";
      steps.forEach((s, j) => {
        if (s.pi === cur.pi && s.si === cur.si && j <= i) {
          const f = h(`<div class="frag">${s.st.html}</div>`);
          if (!(animateLast && j === i)) f.style.animation = "none";
          frags.appendChild(f); widgets(f);
        }
      });
      D.math(frags);
      // Công thức hiển thị rộng hơn khung (điện thoại hẹp): thu nhỏ chữ cho vừa, tối thiểu 60%; vẫn còn cuộn ngang dự phòng
      frags.querySelectorAll(".katex-display").forEach((k) => { const r = k.clientWidth / k.scrollWidth; if (r > 0 && r < 1) k.style.fontSize = Math.max(0.6, r * 0.97) + "em"; });
      requestAnimationFrame(() => { frags.scrollTop = frags.scrollHeight; });
      sub.textContent = cur.st.say;
      fill.style.width = (cur.t0 / total) * 100 + "%";
      vtime.textContent = fmt(cur.t0 / rate) + " / " + fmt(total / rate);
      toc.querySelectorAll(".ts").forEach((t) => t.classList.toggle("cur", t.dataset.ps === cur.pi + ":" + cur.si));
      toc.querySelectorAll(".tp").forEach((t) => t.classList.toggle("cur", +t.dataset.p === cur.pi));
      try { localStorage.setItem(posKey, i); } catch (e) { }
    }

    function speak(text, done) {
      const my = ++token;
      if (muted || !synth || !D.viVoices().length) {
        timer = setTimeout(() => my === token && done(), Math.max(2500, (text.length * 1000) / CPS / rate));
        return;
      }
      synth.cancel();
      const parts = text.match(/[^.!?;:]+[.!?;:]?/g) || [text];
      let k = 0;
      const next = () => {
        if (my !== token || !document.body.contains(el)) return;
        if (k >= parts.length) { done(); return; }
        const u = new SpeechSynthesisUtterance(parts[k++].trim());
        const v = voices.find((x) => x.name === voiceName) || D.viVoices()[0];
        if (v) u.voice = v; u.lang = "vi-VN"; u.rate = rate;
        u.onend = () => setTimeout(next, 120);
        u.onerror = () => setTimeout(next, 120);
        synth.speak(u);
      };
      next();
    }

    function stopAudio() { token++; clearTimeout(timer); clearInterval(waitIv); waitOv.classList.add("hidden"); if (synth) synth.cancel(); }

    function waitThen(sec, fn) {
      const my = token; let left = Math.round(sec);
      waitOv.classList.remove("hidden"); waitOv.querySelector("b").textContent = left;
      waitIv = setInterval(() => {
        if (my !== token) { clearInterval(waitIv); return; }
        left--; waitOv.querySelector("b").textContent = left;
        if (left <= 0) { clearInterval(waitIv); waitOv.classList.add("hidden"); fn(); }
      }, 1000);
      waitOv._skip = () => { clearInterval(waitIv); waitOv.classList.add("hidden"); fn(); };
    }

    function go(i, autoplay) {
      stopAudio();
      if (!document.body.contains(el)) return; // đã rời trang
      if (i < 0) i = 0;
      if (i >= steps.length) { finish(); return; }
      idx = i; renderUpTo(i, true);
      if (autoplay) {
        playing = true; playBtn.textContent = "⏸ Dừng";
        speak(steps[i].st.say, () => {
          const w = steps[i].st.wait;
          if (w) waitThen(w, () => go(idx + 1, true));
          else timer = setTimeout(() => go(idx + 1, true), 700);
        });
      }
    }
    function finish() {
      playing = false; playBtn.textContent = "↻ Xem lại"; idx = steps.length;
      fill.style.width = "100%"; vtime.textContent = fmt(total / rate) + " / " + fmt(total / rate);
      sub.textContent = "🎉 Hoàn thành bài giảng! Hãy chuyển sang Flashcard hoặc Luyện tập để ghi nhớ.";
      try { localStorage.removeItem(posKey); } catch (e) { }
      const k = ch + ":" + video.id;
      if (!D.S.videos[k]) { D.S.videos[k] = D.today(); D.save(); D.addXP(30); D.toast("🎬 +30 XP — đã xem xong video!"); D.confetti(40); onDone && onDone(); }
    }
    function toggle() {
      if (playing) { playing = false; stopAudio(); playBtn.textContent = "▶ Tiếp tục"; return; }
      if (idx >= steps.length || idx < 0) go(0, true); else go(idx, true);
    }

    el.addEventListener("click", (e) => {
      const a = e.target.closest("[data-a]")?.dataset.a; if (!a) return;
      if (a === "play") toggle();
      if (a === "next") go(Math.min(idx + 1, steps.length), playing);
      if (a === "prev") go(Math.max(idx - 1, 0), playing);
      if (a === "skipwait") waitOv._skip && waitOv._skip();
      if (a === "mute") { muted = !muted; muteBtn.textContent = muted ? "🔇" : "🔊"; if (playing) go(idx, true); }
      if (a === "full") { (document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen?.()); }
    });
    bar.addEventListener("click", (e) => {
      const r = bar.getBoundingClientRect(), t = ((e.clientX - r.left) / r.width) * total;
      let j = steps.findIndex((s) => s.t0 > t) - 1; if (j < 0) j = t > 0 ? steps.length - 1 : 0;
      go(j, playing);
    });
    toc.addEventListener("click", (e) => {
      const g = e.target.closest("[data-go]"); if (!g) return;
      go(+g.dataset.go, playing); el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    el.querySelector('[data-a="rate"]').onchange = (e) => { rate = +e.target.value; if (playing) go(idx, true); };
    voiceSel.onchange = () => { voiceName = voiceSel.value; localStorage.setItem("dstt-voice", voiceName); if (playing) go(idx, true); };

    const key = (e) => {
      if (!document.body.contains(el)) { document.removeEventListener("keydown", key); stopAudio(); return; }
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.code === "Space") { e.preventDefault(); toggle(); }
      if (e.key === "ArrowRight") go(Math.min(idx + 1, steps.length), playing);
      if (e.key === "ArrowLeft") go(Math.max(idx - 1, 0), playing);
    };
    document.addEventListener("keydown", key);

    host.appendChild(el); host.appendChild(toc);

    // điểm bắt đầu: mục được yêu cầu (#/c/0/video/v2/2.4) hoặc vị trí xem dở
    const saved = +localStorage.getItem(posKey);
    const fromSec = startSec ? steps.findIndex((s) => s.p.sec === startSec) : -1;
    if (fromSec >= 0) { go(fromSec, false); sub.textContent = "Nhấn ▶ để nghe giảng mục " + startSec + ". " + steps[fromSec].st.say; }
    else {
      frags.innerHTML = `<div style="text-align:center;margin:auto 0"><div style="font-size:64px">${video.icon || "🎬"}</div><h3>${D.esc(video.title)}</h3>
        <p style="color:#9fb0d6">${parts.length > 1 ? parts.length + " mục · " : video.scenes.length + " cảnh · "}${steps.length} bước · thời lượng ≈ ${D.fmtMin(total)} (ở tốc độ 1×)</p>
        ${saved > 0 && saved < steps.length ? `<button class="btn sm" data-resume="${saved}" style="background:#141d36;color:#e5ecff">⏯ Xem tiếp từ chỗ dừng (${fmt(steps[saved].t0)})</button>` : ""}
        <p style="color:#9fb0d6;font-size:13px">Nhấn ▶ hoặc phím Space để bắt đầu</p></div>`;
      frags.querySelector("[data-resume]")?.addEventListener("click", (e) => { e.stopPropagation(); go(+e.target.dataset.resume, true); });
    }
    return { stop: stopAudio };
  };
  D.stopAllAudio = () => { try { synth && synth.cancel(); } catch (e) { } };
})();
