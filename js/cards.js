/* Knights of the Algorithm — region cards (home + quest map pages) */
(function () {
  "use strict";
  function render(el, opts = {}) {
    const D = window.MODULE_DATA;
    let html = Object.keys(D).map(k => {
      const m = D[k], p = Progress.moduleProgress(k);
      const mins = m.lessons.reduce((s, l) => s + l.minutes, 0);
      const label = p.complete ? "Revisit" : p.done ? "Continue" : "Enter";
      return `<article class="card card-hover module-card" data-module="${k}">
        <div class="mc-art" data-scene="${k}" data-h="420"></div>
        <div class="mc-body">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:.5rem">
            <span class="mc-num">${m.land} · Module ${m.num}</span>
            ${p.complete ? '<span class="pill ok">✓ Cleared</span>' : ""}
          </div>
          <h3>${m.region}</h3>
          <p class="muted" style="margin:0;font-size:.95rem"><strong style="color:var(--text)">${m.title}:</strong> ${m.tagline}</p>
          <div class="meta-row"><span class="pill accent">${m.lessons.length} lessons</span><span class="pill">⏱ ~${mins} min</span><span class="pill">★ 1 trial</span></div>
          <div>
            <div class="progress-label"><span>${p.done} of ${p.steps} steps</span><span>${p.pct}%</span></div>
            <div class="progress"><span style="width:${p.pct}%"></span></div>
          </div>
          <div class="mc-foot"><a class="btn btn-primary btn-sm" href="module.html?m=${k}" aria-label="${label} ${m.region}, ${m.title}">${label} ${m.region.split(" ")[0]} →</a></div>
        </div></article>`;
    }).join("");
    if (opts.keep) {
      const open = Progress.allModulesDone(), won = !!Progress.get().boss.won;
      html += `<article class="card card-hover module-card ${open ? "" : "locked"}" data-module="keep">
        <div class="mc-art" data-scene="keep" data-h="420"></div>
        <div class="mc-body">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:.5rem">
            <span class="mc-num">Final battle</span>${won ? '<span class="pill ok">♛ Victory</span>' : open ? '<span class="pill gold">Open!</span>' : '<span class="pill">🔒 Sealed</span>'}
          </div>
          <h3>Glitchmaw's Keep</h3>
          <p class="muted" style="margin:0;font-size:.95rem">Face <strong style="color:var(--text)">Glitchmaw, the Hallucination Dragon</strong>, in a final review battle that mixes questions from all three lands.</p>
          <div class="meta-row"><span class="pill accent">14 battle questions</span><span class="pill">3 hearts</span><span class="pill">+200 XP</span></div>
          <div class="mc-foot"><a class="btn ${open ? "btn-primary" : "btn-ghost"} btn-sm" href="dragon.html">${won ? "Rematch →" : open ? "Face the dragon →" : "View the keep →"}</a></div>
        </div></article>`;
    }
    el.innerHTML = html;
    const k = Progress.get().knight;
    el.querySelectorAll("[data-scene]").forEach(s => { s.innerHTML = Art.scene(s.dataset.scene, { knight: k, h: +s.dataset.h }); });
  }
  window.ModuleCards = { render };
})();
