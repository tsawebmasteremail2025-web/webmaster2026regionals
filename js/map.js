/* ==========================================================================
   Pathwise AI — Interactive Quest Map
   17 waypoints: Base Camp → 3 lands × (4 lessons + 1 trial) → Glitchmaw's Keep.
   The knight walks the path to the learner's next step, animated from where
   they stood on their last visit.
   ========================================================================== */
(function () {
  "use strict";
  const W = 1000, H = 640;
  const INK = 'stroke="var(--ink-line)" stroke-width="2.5" stroke-linejoin="round"';
  const strip = s => s.replace(/<svg[^>]*>|<\/svg>/g, "");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const COORDS = [
    [112, 562],                                                    // base camp
    [185, 540], [292, 560], [335, 470], [245, 432], [150, 372],    // Neuralwood Forest
    [232, 282], [350, 250], [450, 322], [560, 372], [652, 300],    // Promptforge Village
    [742, 402], [852, 362], [800, 272], [700, 212], [782, 150],    // Integrity Peaks
    [902, 122],                                                    // Glitchmaw's Keep
  ];

  function waypoints() {
    const D = window.MODULE_DATA, out = [{ kind: "camp", title: "Base Camp", sub: "Where every quest begins", href: "learn.html", done: true }];
    Object.keys(D).forEach(k => {
      const m = D[k];
      m.lessons.forEach((l, i) => out.push({
        kind: "lesson", mod: k, n: i + 1, title: l.title, sub: m.region + " · Lesson " + (i + 1),
        href: `module.html?m=${k}#lesson-${i + 1}`, done: Progress.isLessonDone(k, i),
      }));
      const q = Progress.get().quizzes[k];
      out.push({ kind: "trial", mod: k, title: m.trial.name, sub: m.region + " · Module quiz",
        href: `module.html?m=${k}#quiz`, done: !!(q && q.best / q.total >= Progress.PASS_RATIO) });
    });
    const won = !!(Progress.get().boss && Progress.get().boss.won);
    out.push({ kind: "keep", title: "Glitchmaw's Keep", sub: won ? "Dragon defeated!" : Progress.allModulesDone() ? "The gates are open. Face the dragon!" : "Clear all three lands to unseal the gates",
      href: "dragon.html", done: won });
    out.forEach((w, i) => { w.x = COORDS[i][0]; w.y = COORDS[i][1]; });
    return out;
  }

  // Smooth curve through the points (Catmull-Rom → cubic Bézier)
  function pathD(pts) {
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`;
    }
    return d;
  }

  function scenery() {
    let s = "";
    // land texture
    [[300, 120, 160, 60], [620, 560, 200, 50], [540, 120, 120, 40], [80, 280, 90, 40], [430, 560, 120, 40]].forEach(([x, y, rx, ry]) => s += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="var(--map-land-2)"/>`);
    // Data Lake + river
    s += `<path d="M168 206C228 262 196 330 296 360S412 470 452 640" fill="none" stroke="var(--ink-line)" stroke-width="20" stroke-linecap="round"/>
          <path d="M168 206C228 262 196 330 296 360S412 470 452 640" fill="none" stroke="var(--map-water)" stroke-width="15" stroke-linecap="round"/>
          <ellipse cx="112" cy="158" rx="92" ry="58" fill="var(--map-water)" ${INK}/>
          <path d="M70 150q10-6 20 0t20 0M120 176q10-6 20 0t20 0M88 130q8-5 16 0" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2.5" stroke-linecap="round"/>
          <text class="map-sub" x="112" y="232" text-anchor="middle">DATA LAKE</text>`;
    // mountains (behind the Peaks waypoints)
    s += Art.mountain(770, 250, 170, 140, "var(--far)") + Art.mountain(905, 290, 190, 170, "var(--far)") +
         Art.mountain(705, 300, 210, 150) + Art.mountain(830, 440, 300, 230) + Art.mountain(950, 470, 150, 120);
    // castle + dragon
    s += `<g transform="translate(846 18) scale(.55)">${Art.castle({ flag: "#7a1f2b" })}</g>`;
    s += `<g class="scene-dragon-fly"><g transform="translate(690 6) scale(.3)">${strip(Art.dragon())}</g></g>`;
    // forest
    [[58, 440, 1], [108, 478, .85], [226, 616, 1], [372, 612, .9], [410, 545, .95], [40, 352, .8], [322, 392, .8], [36, 500, .8]].forEach(([x, y, k]) => s += Art.tree(x, y, k));
    [[440, 470, .75], [150, 618, .75], [270, 500, .65], [95, 410, .7]].forEach(([x, y, k]) => s += Art.pine(x, y, k));
    // village
    s += Art.house(300, 205, .85) + Art.house(420, 196, .8, "var(--roof-2)") + Art.house(508, 270, .8) + Art.house(618, 438, .8, "var(--roof-2)") + Art.forge(474, 440, .8);
    // camp
    s += Art.tent(38, 616, .8);
    // compass rose
    s += `<g transform="translate(948 590)" opacity=".85"><circle r="30" fill="var(--bg-elev)" ${INK}/><path d="M0-26L6 0 0 26-6 0Z" fill="var(--brand-3)" ${INK}/><path d="M-26 0L0-5 26 0 0 5Z" fill="var(--text-faint)" stroke="var(--ink-line)" stroke-width="1.5"/>
          <text x="0" y="-33" text-anchor="middle" class="map-sub" style="font-size:12px">N</text></g>`;
    return s;
  }

  function labels() {
    const L = (x, y, a, b) => `<text class="map-label" x="${x}" y="${y}" text-anchor="middle">${a}</text><text class="map-sub" x="${x}" y="${y + 18}" text-anchor="middle">${b}</text>`;
    return L(300, 604, "Neuralwood Forest", "LAND I · AI FOUNDATIONS") +
      L(470, 150, "Promptforge Village", "LAND II · AI TOOLS &amp; TECHNIQUES") +
      L(862, 500, "Integrity Peaks", "LAND III · ETHICAL AI USE") +
      `<text class="map-label" x="988" y="212" text-anchor="end">Glitchmaw's Keep</text><text class="map-sub" x="988" y="230" text-anchor="end">FINAL BATTLE</text>` +
      `<text class="map-sub" x="70" y="526" text-anchor="middle">BASE CAMP</text>`;
  }

  function node(w, i, cur) {
    const status = w.done ? "completed" : i === cur ? "your next step" : "not started";
    const label = `${w.title}. ${w.sub}. ${status}.`;
    let g = "";
    if (i === cur) g += `<circle class="wp-pulse" cx="${w.x}" cy="${w.y}" r="20" fill="none" stroke="var(--gold)" stroke-width="4"/>`;
    const fill = w.done ? "var(--gold)" : i === cur ? "#ffffff" : "var(--bg-elev)";
    const accent = w.mod ? `var(--mod-${w.mod})` : "var(--mod-keep)";
    if (w.kind === "camp") {
      g += `<circle class="wp-dot" cx="${w.x}" cy="${w.y}" r="10" fill="var(--gold)" ${INK}/>`;
    } else if (w.kind === "lesson") {
      g += `<circle class="wp-dot" cx="${w.x}" cy="${w.y}" r="17" fill="${fill}" ${INK}/>
            <circle cx="${w.x}" cy="${w.y}" r="12" fill="none" stroke="${accent}" stroke-width="2.5" opacity="${w.done ? 0 : .9}"/>
            <text class="wp-text" x="${w.x}" y="${w.y + 5}" text-anchor="middle" fill="${w.done ? "#3a2400" : i === cur ? "#2b1d12" : "var(--text)"}">${w.done ? "✓" : w.n}</text>`;
    } else if (w.kind === "trial") {
      const x = w.x, y = w.y;
      g += `<path class="wp-dot" d="M${x} ${y - 24}L${x + 21} ${y - 16}V${y}C${x + 21} ${y + 14} ${x + 11} ${y + 22} ${x} ${y + 27}C${x - 11} ${y + 22} ${x - 21} ${y + 14} ${x - 21} ${y}V${y - 16}Z" fill="${w.done ? "var(--gold)" : accent}" ${INK}/>
            <text class="wp-text" x="${x}" y="${y + 6}" text-anchor="middle" fill="${w.done ? "#3a2400" : "#fff"}" style="font-size:17px">${w.done ? "✓" : "★"}</text>`;
    } else {
      g += `<circle class="wp-dot" cx="${w.x}" cy="${w.y}" r="19" fill="${w.done ? "var(--gold)" : "var(--mod-keep)"}" ${INK}/>
            <text class="wp-text" x="${w.x}" y="${w.y + 6}" text-anchor="middle" fill="#fff" style="font-size:18px">${w.done ? "♛" : Progress.allModulesDone() ? "⚔" : "🔒"}</text>`;
    }
    return `<a class="wp" href="${w.href}" data-i="${i}" aria-label="${esc(label)}">${g}</a>`;
  }

  function render(host) {
    const wps = waypoints();
    let cur = wps.findIndex((w, i) => i > 0 && !w.done);
    if (cur === -1) cur = wps.length - 1;
    const d = pathD(wps.map(w => [w.x, w.y]));
    const st = Progress.get();
    host.innerHTML = `<div class="map-frame"><div class="map-scroll" id="map-scroll">
      <svg viewBox="0 0 ${W} ${H}" role="group" aria-labelledby="map-title-svg" id="quest-map">
        <title id="map-title-svg">Quest map. Your knight's next step is ${esc(wps[cur].title)}.</title>
        <rect width="${W}" height="${H}" fill="var(--map-land)"/>
        ${scenery()}
        <path id="map-path" d="${d}" fill="none" stroke="var(--ink-line)" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${d}" fill="none" stroke="var(--path)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
        <path id="map-done" d="${d}" fill="none" stroke="var(--gold)" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 99999"/>
        <path d="${d}" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="2" stroke-dasharray="2 12" stroke-linecap="round"/>
        ${labels()}
        <g id="wps">${wps.map((w, i) => node(w, i, cur)).join("")}</g>
        <g class="map-knight" id="map-knight" aria-hidden="true"><g class="bob"><g transform="translate(-20 -60) scale(.44)">${strip(Art.knight(st.knight))}</g></g></g>
        <rect x="3" y="3" width="${W - 6}" height="${H - 6}" rx="14" fill="none" stroke="var(--surface-line)" stroke-width="6"/>
      </svg></div>
      <div class="map-tip" id="map-tip" role="tooltip"></div></div>
      <div class="map-legend" aria-hidden="true">
        <span><i style="background:var(--gold)"></i> Completed</span><span><i style="background:#fff"></i> Next step</span>
        <span><i style="background:var(--bg-elev)"></i> Not started</span><span><i style="background:var(--mod-foundations);border-radius:4px"></i> Trial (quiz)</span>
      </div>`;

    const path = host.querySelector("#map-path"), done = host.querySelector("#map-done"), kn = host.querySelector("#map-knight");
    const total = path.getTotalLength();
    // length along the path at each waypoint (path passes through every point)
    const lens = [0];
    const tmp = document.createElementNS("http://www.w3.org/2000/svg", "path");
    host.querySelector("svg").appendChild(tmp);
    for (let i = 1; i < wps.length; i++) { tmp.setAttribute("d", pathD(wps.slice(0, i + 1).map(w => [w.x, w.y]))); lens.push(tmp.getTotalLength()); }
    tmp.remove();

    const place = L => { const p = path.getPointAtLength(L); kn.setAttribute("transform", `translate(${(p.x + 24).toFixed(1)} ${(p.y + 6).toFixed(1)})`); done.setAttribute("stroke-dasharray", `${L} ${total}`); };
    let prev = 0;
    try { prev = Math.min(+localStorage.getItem("pathwise.mapPos") || 0, wps.length - 1); } catch (e) {}
    const from = lens[Math.min(prev, cur)], to = lens[cur];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || from === to) place(to);
    else {
      const dur = Math.min(3000, 500 + Math.abs(cur - prev) * 450), t0 = performance.now();
      place(from);
      setTimeout(function step(now) {
        const run = n => { const t = Math.min(1, (n - t0) / dur), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; place(from + (to - from) * e); if (t < 1) requestAnimationFrame(run); };
        requestAnimationFrame(run);
      }, 500);
    }
    try { localStorage.setItem("pathwise.mapPos", String(cur)); } catch (e) {}

    // keep the knight in view on narrow screens
    const sc = host.querySelector("#map-scroll");
    requestAnimationFrame(() => { if (sc.scrollWidth > sc.clientWidth) sc.scrollLeft = (wps[cur].x / W) * sc.scrollWidth - sc.clientWidth / 2; });

    // tooltips
    const tip = host.querySelector("#map-tip"), frame = host.querySelector(".map-frame");
    const show = a => {
      const w = wps[+a.dataset.i], r = a.getBoundingClientRect(), f = frame.getBoundingClientRect();
      tip.innerHTML = `${esc(w.title)}<small>${esc(w.sub)}${w.done ? " · ✓ Complete" : ""}</small>`;
      tip.style.left = Math.max(8, Math.min(f.width - 250, r.left - f.left + r.width / 2 - 110)) + "px";
      tip.style.top = (r.top - f.top - 62) + "px";
      tip.classList.add("show");
    };
    host.querySelectorAll(".wp").forEach(a => {
      a.addEventListener("mouseenter", () => show(a)); a.addEventListener("focus", () => show(a));
      a.addEventListener("mouseleave", () => tip.classList.remove("show")); a.addEventListener("blur", () => tip.classList.remove("show"));
    });
    return { current: wps[cur] };
  }

  window.QuestMap = { render, waypoints };
})();
