/* ==========================================================================
   Knights of the Algorithm — Site shell: header, footer, day/night, sound, celebrations
   ========================================================================== */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const page = document.body.dataset.page || "";

  /* ---------- Icons ---------- */
  const ICON = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    soundOn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    soundOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>',
  };
  const SHIELD_CHIP = '<svg viewBox="0 0 30 32" aria-hidden="true"><path d="M15 1L28 5V15C28 23 22 29 15 31C8 29 2 23 2 15V5Z" fill="#f0bd45" stroke="#8a5a00" stroke-width="2"/></svg>';

  const NAV = [
    ["index.html", "Home", "home"],
    ["learn.html", "Quest Map", "learn"],
    ["dashboard.html", "My Journey", "dashboard"],
    ["glossary.html", "Spellbook", "glossary"],
    ["about.html", "About", "about"],
    ["references.html", "References", "references"],
  ];

  /* ---------- Storage helpers ---------- */
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

  /* ---------- Day / night ---------- */
  // With no saved choice, the realm follows the real clock: day 7am–7pm.
  const clockTheme = () => { const h = new Date().getHours(); return h >= 7 && h < 19 ? "light" : "dark"; };
  let twilightTimer = 0;
  function applyTheme(t, animate) {
    const html = document.documentElement;
    if (animate) {                       // a warm dusk glow sweeps the sky while the sun sets or rises
      html.classList.remove("twilight"); void html.offsetWidth; html.classList.add("twilight");
      clearTimeout(twilightTimer); twilightTimer = setTimeout(() => html.classList.remove("twilight"), 2000);
    }
    html.setAttribute("data-theme", t);
    const btn = $("#theme-toggle");
    if (btn) {
      btn.innerHTML = t === "dark" ? ICON.sun : ICON.moon;
      const label = t === "dark" ? "It's night in the realm. Switch to day" : "It's day in the realm. Switch to night";
      btn.setAttribute("aria-label", label); btn.title = label;
    }
  }
  const initialTheme = get("kota.theme") || clockTheme();
  document.documentElement.setAttribute("data-theme", initialTheme);

  /* ---------- Sound (synthesized with Web Audio; no audio files) ---------- */
  const Sound = (function () {
    let ctx = null, on = get("kota.sound") === "on";
    function ac() { if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C(); } return ctx; }
    function tone(freq, start, dur, type = "square", vol = .08) {
      const c = ac(); if (!c) return;
      const o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.value = freq;
      g.gain.setValueAtTime(vol, c.currentTime + start);
      g.gain.exponentialRampToValueAtTime(.0001, c.currentTime + start + dur);
      o.connect(g).connect(c.destination); o.start(c.currentTime + start); o.stop(c.currentTime + start + dur + .02);
    }
    function noise(dur, vol = .2, cutoff = 900) {
      const c = ac(); if (!c) return;
      const len = c.sampleRate * dur, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      f.type = "lowpass"; f.frequency.value = cutoff; g.gain.value = vol; s.buffer = buf;
      s.connect(f).connect(g).connect(c.destination); s.start();
    }
    const fx = {
      coin: () => { tone(988, 0, .08); tone(1319, .08, .22); },
      badge: () => { [659, 784, 988, 1319].forEach((f, i) => tone(f, i * .08, .2, "triangle", .1)); },
      level: () => { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * .11, .25, "square", .07)); },
      hit: () => { noise(.18, .35, 2400); tone(180, 0, .15, "sawtooth", .06); },
      fire: () => noise(.8, .28, 700),
      hurt: () => { tone(220, 0, .15, "sawtooth", .08); tone(150, .12, .25, "sawtooth", .08); },
      win: () => { [523, 523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i * .13, .3, "square", .07)); },
      click: () => tone(660, 0, .05, "triangle", .05),
    };
    return {
      get on() { return on; },
      toggle() { on = !on; set("kota.sound", on ? "on" : "off"); if (on) { ac(); fx.coin(); } return on; },
      play(name) { if (!on || !fx[name]) return; try { fx[name](); } catch (e) {} },
    };
  })();

  /* ---------- Header / footer ---------- */
  function buildHeader() {
    const header = document.createElement("header");
    header.className = "site-header";
    const links = NAV.map(([href, label, key]) => {
      const cur = key === page || (key === "learn" && (page === "module" || page === "dragon"));
      return `<a href="${href}"${cur ? ' aria-current="page"' : ""}>${label}</a>`;
    }).join("");
    header.innerHTML = `
      <div class="container">
        <a class="logo" href="index.html" aria-label="Knights of the Algorithm home">${Art.logo()}<span class="logo-text"><small>Knights of the</small><span class="grad-text">Algorithm</span></span></a>
        <nav class="nav" id="site-nav" aria-label="Main">${links}</nav>
        <div class="header-tools">
          <a class="xp-chip" href="dashboard.html" id="xp-chip">
            <span class="lvl">${SHIELD_CHIP}<b id="chip-lvl">1</b></span><span><span id="chip-xp">0</span> XP<span class="xp-label"> · <span id="chip-name">Wanderer</span></span></span>
          </a>
          <button class="icon-btn" id="sound-toggle" type="button"></button>
          <button class="icon-btn" id="theme-toggle" type="button"></button>
          <button class="icon-btn menu-toggle" id="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav">${ICON.menu}</button>
        </div>
      </div>`;
    document.body.prepend(header);

    const skip = document.createElement("a");
    skip.className = "skip-link"; skip.href = "#main"; skip.textContent = "Skip to main content";
    document.body.prepend(skip);

    $("#theme-toggle").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      set("kota.theme", next); applyTheme(next, true); Sound.play("click");
    });
    const sb = $("#sound-toggle");
    const paintSound = () => { sb.innerHTML = Sound.on ? ICON.soundOn : ICON.soundOff; const l = Sound.on ? "Sound effects on. Turn off" : "Sound effects off. Turn on"; sb.setAttribute("aria-label", l); sb.title = l; sb.setAttribute("aria-pressed", String(Sound.on)); };
    sb.addEventListener("click", () => { Sound.toggle(); paintSound(); });
    paintSound();

    const mt = $("#menu-toggle"), nav = $("#site-nav");
    mt.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      mt.setAttribute("aria-expanded", String(open));
      mt.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { nav.classList.remove("open"); mt.setAttribute("aria-expanded", "false"); mt.focus(); } });
    applyTheme(initialTheme);
  }

  function buildFooter() {
    const f = document.createElement("footer");
    f.className = "site-footer";
    f.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <a class="logo" href="index.html">${Art.logo()}<span class="logo-text"><small>Knights of the</small>Algorithm</span></a>
            <p style="margin-top:1rem;max-width:40ch;color:#e3ecd9">A free, interactive quest that helps high school students understand AI, use it well, and use it with honor.</p>
          </div>
          <div><h4>The Realm</h4><ul>
            <li><a href="module.html?m=foundations">Neuralwood Forest</a></li>
            <li><a href="module.html?m=tools">Promptforge Village</a></li>
            <li><a href="module.html?m=ethics">Integrity Peaks</a></li>
            <li><a href="dragon.html">Glitchmaw's Keep</a></li></ul></div>
          <div><h4>Explore</h4><ul>
            <li><a href="learn.html">Quest Map</a></li>
            <li><a href="dashboard.html">My Journey</a></li>
            <li><a href="glossary.html">Spellbook (Glossary)</a></li>
            <li><a href="learn.html#educators">For Educators</a></li></ul></div>
          <div><h4>Project</h4><ul>
            <li><a href="about.html">About</a></li>
            <li><a href="references.html">References &amp; Copyright</a></li>
            <li><a href="work-log.html">Work Log</a></li></ul></div>
        </div>
        <div class="footer-bottom">
          <span>&copy; ${new Date().getFullYear()} Knights of the Algorithm · Created for the TSA High School Webmaster event.</span>
          <span>Progress is saved only in your browser. No account, no tracking.</span>
        </div>
      </div>`;
    document.body.appendChild(f);
  }

  /* ---------- XP chip ---------- */
  function updateChip() {
    if (!window.Progress) return;
    const L = Progress.levelInfo();
    const s = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    s("chip-lvl", L.level); s("chip-xp", L.xp.toLocaleString()); s("chip-name", L.name);
    const chip = $("#xp-chip");
    if (chip) chip.setAttribute("aria-label", `Rank ${L.level}, ${L.name}, ${L.xp} XP. Open My Journey`);
  }

  /* ---------- Toasts ---------- */
  let stack;
  function toast(title, msg, iconHTML) {
    if (!stack) {
      stack = document.createElement("div");
      stack.className = "toast-stack"; stack.setAttribute("role", "status"); stack.setAttribute("aria-live", "polite");
      document.body.appendChild(stack);
    }
    const t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = `<div class="toast-icon">${iconHTML || "XP"}</div><div><strong></strong><span></span></div>`;
    t.querySelector("strong").textContent = title;
    t.querySelector("span").textContent = msg;
    stack.appendChild(t);
    setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 320); }, 3800);
  }

  /* ---------- Confetti: gold coins & sparks ---------- */
  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = document.createElement("canvas"); c.id = "confetti"; document.body.appendChild(c);
    const ctx = c.getContext("2d"); const dpr = window.devicePixelRatio || 1;
    c.width = innerWidth * dpr; c.height = innerHeight * dpr; ctx.scale(dpr, dpr);
    const colors = ["#f0bd45", "#ffe08a", "#d99a1e", "#c23b3b", "#2f5fd0", "#2e7d3a"];
    const parts = Array.from({ length: 150 }, (_, i) => ({
      x: innerWidth / 2 + (Math.random() - .5) * 240, y: innerHeight / 2.6,
      vx: (Math.random() - .5) * 15, vy: Math.random() * -15 - 4, r: Math.random() * 6 + 4,
      c: colors[(Math.random() * colors.length) | 0], coin: i % 3 === 0, a: Math.random() * Math.PI, va: (Math.random() - .5) * .3,
    }));
    let frame = 0;
    (function tick() {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      parts.forEach(p => {
        p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
        if (p.coin) { ctx.scale(Math.abs(Math.cos(p.a * 2)) + .2, 1); ctx.beginPath(); ctx.fillStyle = "#f0bd45"; ctx.strokeStyle = "#8a5a00"; ctx.lineWidth = 1.5; ctx.arc(0, 0, p.r, 0, 7); ctx.fill(); ctx.stroke(); }
        else { ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); }
        ctx.restore();
      });
      if (++frame < 160) requestAnimationFrame(tick); else c.remove();
    })();
  }

  /* ---------- Rank-up modal ---------- */
  function knightSVG() { return Art.knight(window.Progress ? Progress.get().knight : {}); }
  /* Popups wait in a queue, so a rank-up, a secret and a celebration never pile on top of each other. */
  const modalQueue = [];
  let modalShowing = false;
  function modal(o) { modalQueue.push(o); if (!modalShowing) nextModal(); }
  function nextModal() {
    const o = modalQueue.shift();
    if (!o) { modalShowing = false; return; }
    modalShowing = true;
    const back = document.createElement("div");
    back.className = "modal-backdrop";
    const btns = (o.buttons || [{ label: "Onward! ⚔", primary: true }]).map((b, i) =>
      b.href ? `<a class="btn ${b.primary ? "btn-primary" : "btn-ghost"}" href="${b.href}" data-i="${i}">${b.label}</a>`
             : `<button class="btn ${b.primary ? "btn-primary" : "btn-ghost"}" type="button" data-i="${i}">${b.label}</button>`).join("");
    back.innerHTML = `<div class="modal ${o.cls || ""}" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      ${o.art ? `<div class="modal-knight">${o.art}</div>` : ""}
      ${o.kicker ? `<p class="big-level">${o.kicker}</p>` : ""}
      <h2 id="modal-title" style="font-size:1.8rem">${o.title}</h2>
      <div class="modal-body">${o.body || ""}</div>
      <div class="modal-actions">${btns}</div></div>`;
    document.body.appendChild(back);
    const focusables = () => [...back.querySelectorAll("a, button")];
    const prev = document.activeElement;
    focusables()[0].focus();
    const close = () => { back.remove(); if (prev && prev.focus && document.body.contains(prev)) prev.focus({ preventScroll: true }); setTimeout(nextModal, 250); };
    back.querySelectorAll("[data-i]").forEach(el => el.addEventListener("click", () => { const b = (o.buttons || [])[+el.dataset.i]; if (b && b.onClick) b.onClick(); close(); }));
    back.addEventListener("click", e => { if (e.target === back) close(); });
    back.addEventListener("keydown", e => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") { const f = focusables(), i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); }
    });
    if (o.confetti) confetti();
    if (o.sound) Sound.play(o.sound);
  }
  const gearList = items => items.map(g => `<li>${g.name} ${g.slot}</li>`).join("");
  function levelModal(info, gear) {
    modal({
      art: knightSVG(), kicker: `Rank ${info.level} unlocked`, title: `Arise, ${info.name}!`, confetti: true, sound: "level",
      body: `<p class="muted">${info.max ? "You've reached the highest rank in the realm. Legendary!" : `${info.toNext} XP until you become a <strong>${info.nextName}</strong>.`}</p>` +
        (gear && gear.length ? `<div class="unlock-box"><strong>New gear in the Armory</strong><ul>${gearList(gear)}</ul></div>` : ""),
      buttons: gear && gear.length ? [{ label: "Onward! ⚔", primary: true }, { label: "Visit the Armory", href: "dashboard.html#forge" }] : undefined,
    });
  }
  function championModal() {
    if (window.Progress) Progress.markChampionSeen();
    modal({
      cls: "champion", art: knightSVG(), kicker: "Every badge earned", title: "Champion of the Realm!", confetti: true, sound: "win",
      body: `<p>You've collected every badge in the realm. The bards are already writing songs about you.</p>
        <div class="unlock-box"><strong>Your rewards</strong><ul><li>Starlight armor</li><li>Gold shield</li><li>A new challenge: <strong>Glitchmaw Unbound</strong>, a harder rematch with new questions and a timer</li></ul></div>`,
      buttons: [{ label: "Face Glitchmaw Unbound ⚔", primary: true, href: "dragon.html?mode=unbound" }, { label: "Visit the Armory", href: "dashboard.html#forge" }],
    });
  }

  /* ---------- Progress events → UI ---------- */
  document.addEventListener("progress:change", e => {
    updateChip();
    const events = e.detail.events || [];
    let lvl = null, champ = false, gear = [];
    events.forEach((ev, i) => {
      setTimeout(() => {
        if (ev.type === "xp") { toast("+" + ev.amount + " XP", ev.label); Sound.play("coin"); }
        if (ev.type === "potion") { toast("Healing elixir earned!", `5 right in a row! You now carry ${ev.count} of ${Progress.POTION_MAX}. Use them in the Glitchmaw battles.`, Art.potion()); Sound.play("badge"); }
        if (ev.type === "badge") { toast("Badge earned!", ev.badge.name + ": " + (ev.badge.secret ? "You found a secret of the realm." : ev.badge.desc), Art.badge(ev.badge)); Sound.play("badge"); }
      }, Math.min(i, 8) * 350);
      if (ev.type === "level") lvl = ev.info;
      if (ev.type === "champion") champ = true;
      if (ev.type === "gear") gear = gear.concat(ev.items);
    });
    const wait = Math.min(events.length, 4) * 350 + 300;      // popups never wait long, so a quick page change can't swallow them
    if (lvl) setTimeout(() => levelModal(lvl, gear), wait);
    else if (gear.length) setTimeout(() => toast("New gear unlocked!", gear.map(g => g.name + " " + g.slot).join(", ") + ". Find it in the Armory.", '<span aria-hidden="true" style="font-size:1.3rem">⚔</span>'), wait);
    if (champ) setTimeout(championModal, wait + 100);
  });

  /* ---------- Reveal on scroll ---------- */
  function reveals() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(el => el.classList.add("in")); return; }
    const io = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .12 });
    els.forEach(el => io.observe(el));
  }

  /* ---------- Paint any [data-scene] banner ---------- */
  function scenes() {
    const k = window.Progress ? Progress.get().knight : {};
    document.querySelectorAll("[data-scene]").forEach(el => { el.innerHTML = Art.scene(el.dataset.scene, { knight: k, h: +el.dataset.h || undefined }); });
  }

  /* ---------- Boot ---------- */
  buildHeader();
  buildFooter();
  updateChip();
  scenes();
  reveals();
  document.addEventListener("knight:change", scenes);
  // If the celebration was missed (page changed too soon), show it on the next page.
  if (window.Progress && Progress.championPending()) setTimeout(() => { if (Progress.championPending()) championModal(); }, 700);

  window.UI = { toast, confetti, badgeSVG: Art.badge, knightSVG, Sound, $, modal };
})();
