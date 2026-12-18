/* ==========================================================================
   Knights of the Algorithm — Module player (lessons, activities, quiz)
   URL: module.html?m=foundations#lesson-1  |  #quiz
   ========================================================================== */
(function () {
  "use strict";
  const params = new URLSearchParams(location.search);
  const modKey = params.get("m");
  const mod = Object.prototype.hasOwnProperty.call(window.MODULE_DATA, modKey) ? window.MODULE_DATA[modKey] : null;
  const root = document.getElementById("module-root");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  if (!mod) {
    root.innerHTML = `<section class="container section center"><h1>Module not found</h1><p class="lead">That learning module doesn't exist.</p><a class="btn btn-primary" href="learn.html">Browse modules</a></section>`;
    return;
  }

  document.title = mod.region + ": " + mod.title + " | Knights of the Algorithm";
  document.body.style.setProperty("--accent", `var(--mod-${modKey})`);
  const keys = Object.keys(window.MODULE_DATA);
  const nextMod = keys[keys.indexOf(modKey) + 1];
  const N = mod.lessons.length;

  root.innerHTML = `
    <header class="page-head">
      <div class="scene-wrap">${Art.scene(modKey, { knight: Progress.get().knight })}</div>
      <div class="container"><div class="head-panel">
      <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="learn.html">Quest Map</a> / <span aria-current="page">${esc(mod.region)}</span></nav>
      <p class="eyebrow" style="color:var(--accent)">${mod.land} · Module ${mod.num}: ${esc(mod.title)}</p>
      <h1>${esc(mod.region)}</h1>
      <p class="lead">${esc(mod.story)}</p>
    </div></div></header>
    <div class="container module-layout">
      <aside class="module-sidebar" aria-label="Module contents">
        <div class="card">
          <div class="progress-label"><span>Land cleared</span><span id="mp-pct">0%</span></div>
          <div class="progress"><span id="mp-bar" style="background:var(--accent)"></span></div>
          <ol class="lesson-nav" id="lesson-nav"></ol>
        </div>
        <div class="card" style="margin-top:1rem">
          <h3 style="font-size:1rem">⚔ Your quest goals</h3>
          <ul style="padding-left:1.1rem;margin:0;font-size:.9rem;color:var(--text-muted)">${mod.outcomes.map(o => `<li>${esc(o)}</li>`).join("")}</ul>
        </div>
      </aside>
      <section id="stage" aria-live="polite" tabindex="-1"></section>
    </div>`;

  const nav = document.getElementById("lesson-nav");
  const stage = document.getElementById("stage");

  function current() {
    const h = location.hash;
    if (h === "#quiz") return N;
    const m = /^#lesson-(\d+)$/.exec(h);
    if (m) return Math.min(Math.max(+m[1] - 1, 0), N - 1);
    // default: first unfinished lesson
    for (let i = 0; i < N; i++) if (!Progress.isLessonDone(modKey, i)) return i;
    return N;
  }

  function renderNav(idx) {
    const q = Progress.get().quizzes[modKey];
    const qDone = q && q.best / q.total >= Progress.PASS_RATIO;
    nav.innerHTML = mod.lessons.map((l, i) => `<li class="${Progress.isLessonDone(modKey, i) ? "done" : ""}">
        <button type="button" data-step="${i}" ${i === idx ? 'aria-current="step"' : ""}><span class="ln-dot"><span>${i + 1}</span></span><span>${esc(l.title)}</span></button></li>`).join("") +
      `<li class="trial ${qDone ? "done" : ""}"><button type="button" data-step="${N}" ${idx === N ? 'aria-current="step"' : ""}><span class="ln-dot"><span>★</span></span><span>Trial: ${esc(mod.trial.boss.name)}${q ? ` · best ${q.best}/${q.total}` : ""}</span></button></li>`;
    nav.querySelectorAll("button").forEach(b => b.addEventListener("click", () => go(+b.dataset.step)));
    const p = Progress.moduleProgress(modKey);
    document.getElementById("mp-pct").textContent = p.pct + "%";
    document.getElementById("mp-bar").style.width = p.pct + "%";
  }

  function go(i) {
    location.hash = i === N ? "quiz" : "lesson-" + (i + 1);
  }

  function renderLesson(i) {
    const l = mod.lessons[i];
    const done = Progress.isLessonDone(modKey, i);
    const act = l.activity && window.ACTIVITIES[l.activity];
    stage.innerHTML = `<article class="lesson card" style="padding:clamp(1.3rem,4vw,2.4rem)">
      <div class="lesson-head">
        <span class="pill accent">Lesson ${i + 1} of ${N}</span>
        <span class="pill">⏱ ${l.minutes} min</span>
        <span class="pill">+${Progress.XP.lesson} XP</span>
        ${act ? `<span class="pill">🛡 Training +${Progress.XP.activity} XP</span>` : ""}
        ${done ? '<span class="pill ok">✓ Completed</span>' : ""}
      </div>
      <h2 id="lesson-title" tabindex="-1">${esc(l.title)}</h2>
      <div class="lesson-body">${l.html}</div>
      ${act ? `<section class="activity" aria-labelledby="act-title"><div class="activity-head"><h3 id="act-title">🛡 Training: ${esc(act.title)}</h3>
        <span class="activity-status ${Progress.isActivityDone(l.activity) ? "done" : ""}" id="act-status">${Progress.isActivityDone(l.activity) ? "✓ Completed" : "+" + Progress.XP.activity + " XP"}</span></div><div id="act-body"></div></section>` : ""}
      <div class="takeaways"><h4>🔑 Key takeaways</h4><ul>${l.takeaways.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
      <div class="lesson-actions">
        ${i > 0 ? `<button type="button" class="btn btn-ghost" id="prev">← Previous</button>` : `<a class="btn btn-ghost" href="learn.html">← Quest Map</a>`}
        <button type="button" class="btn btn-primary" id="next">${done ? (i === N - 1 ? "Face the trial →" : "Next lesson →") : (i === N - 1 ? "Complete & face the trial →" : "Complete & continue →")}</button>
      </div></article>`;
    if (act) {
      act.render(stage.querySelector("#act-body"), () => {
        if (Progress.completeActivity(l.activity, act.title)) {
          const s = stage.querySelector("#act-status"); s.textContent = "✓ Completed"; s.classList.add("done");
        }
      });
    }
    const prev = stage.querySelector("#prev");
    if (prev) prev.addEventListener("click", () => go(i - 1));
    stage.querySelector("#next").addEventListener("click", () => {
      Progress.completeLesson(modKey, i, l.title);
      go(i + 1);
    });
  }

  /* ---------- The trial: a mini-boss battle, one question at a time ----------
     No hearts here: a wrong answer only means the mini-boss dodges, and you see
     the explanation. Scoring and XP work exactly like a normal 5-question quiz.
     Five right answers in a row earns a healing elixir for the Glitchmaw battles. */
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function renderQuiz() {
    const T = mod.trial, Bo = T.boss, prev = Progress.get().quizzes[modKey];
    const total = mod.quiz.length, need = Math.ceil(total * Progress.PASS_RATIO);
    stage.innerHTML = `<article class="lesson card quiz" style="padding:clamp(1.3rem,4vw,2.4rem);--accent:var(--mod-${modKey})">
      <div class="lesson-head"><span class="pill accent">Module Quiz · Mini-boss</span><span class="pill">${total} questions</span><span class="pill">+${Progress.XP.quizCorrect} XP per new correct</span><span class="pill">Pass: ${need}/${total}</span>
      ${prev ? `<span class="pill ok">Best: ${prev.best}/${prev.total}</span>` : ""}</div>
      <div class="trial-intro">
        <div class="trial-boss-art">${Art.minion(modKey)}</div>
        <div>
          <p class="eyebrow">${esc(mod.region)} · Trial</p>
          <h2 id="lesson-title" tabindex="-1">${esc(T.name)}</h2>
          <p>${esc(T.intro)}</p>
          <ul class="trial-rules">
            <li>⚔ Each right answer strikes the ${esc(Bo.name)}. ${need} strikes defeat it, so get at least ${need} of the ${total} questions right to win the trial.</li>
            <li>🛡 No hearts in trials. A wrong answer just shows you the explanation.</li>
            <li><span class="potion-inline">${Art.potion()}</span> Get ${Progress.POTION_STREAK} right in a row to earn a <strong>healing elixir</strong> for the Glitchmaw battles${Progress.trialPotionUsed(modKey) ? " (you already earned this trial's elixir)" : ""}.</li>
          </ul>
          <div class="lesson-actions" style="justify-content:flex-start"><button type="button" class="btn btn-primary" id="begin-trial">Begin the trial ⚔</button><button type="button" class="btn btn-ghost" id="prev">← Last lesson</button></div>
        </div>
      </div></article>`;
    stage.querySelector("#prev").addEventListener("click", () => go(N - 1));
    stage.querySelector("#begin-trial").addEventListener("click", trialFight);
  }

  function trialFight() {
    const T = mod.trial, Bo = T.boss, st = Progress.get();
    const qs = mod.quiz.map(q => { const o = shuffle(q.options.map((_, i) => i)); return Object.assign({}, q, { options: o.map(i => q.options[i]), answer: o.indexOf(q.answer) }); });
    const total = qs.length, need = Math.ceil(total * Progress.PASS_RATIO), taunts = shuffle(Bo.taunts);
    let qi = 0, correct = 0, streak = 0, best = 0, locked = false;
    stage.innerHTML = `<article class="lesson card quiz trial-battle" style="padding:clamp(1rem,3vw,1.6rem);--accent:var(--mod-${modKey})">
      <div class="arena mini" id="arena">
        <div class="scene-wrap">${Art.scene(modKey, { knight: st.knight, h: 460 })}</div>
        <div class="hud">
          <div class="hud-box"><strong>${esc(st.name || "Sir Knight")}</strong><span class="streak" id="streak" aria-live="off"></span></div>
          <div class="hud-box boss-hp"><strong>${esc(Bo.name)}</strong><div class="progress" role="progressbar" aria-label="${esc(Bo.name)} health" aria-valuemin="0" aria-valuemax="${need}" id="hp-wrap"><span id="hp" style="width:100%"></span></div></div>
        </div>
        <div class="fighter f-hero" id="hero">${Art.knight(st.knight)}</div>
        <div class="fighter boss mini m-${modKey}" id="boss">${Art.minion(modKey)}</div>
      </div>
      <div id="qcard" style="margin-top:1.2rem"></div>
      <p class="visually-hidden" aria-live="assertive" id="announce"></p></article>`;
    const $ = id => stage.querySelector("#" + id), hero = $("hero"), boss = $("boss"), arena = $("arena");
    const anim = (el, cls, ms) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), ms); };
    const pop = (text, side, bad) => { const d = document.createElement("div"); d.className = "dmg" + (bad ? " miss" : ""); d.textContent = text; d.style.left = side === "boss" ? "64%" : "14%"; d.style.top = "30%"; arena.appendChild(d); setTimeout(() => d.remove(), 1000); };
    function hud() {
      if (!stage.contains(arena)) return;
      const hp = Math.max(0, need - correct);              // the mini-boss falls after ${need} hits
      $("hp").style.width = (hp / need * 100) + "%";
      $("hp-wrap").setAttribute("aria-valuenow", hp);
      boss.classList.toggle("stunned", hp === 0 && qi < total);
      $("streak").innerHTML = `🔥 Streak ${streak} / ${Progress.POTION_STREAK} · <span class="potion-inline">${Art.potion()}</span> ${Progress.potions()}`;
    }
    function ask() {
      locked = false;
      const q = qs[qi];
      $("qcard").innerHTML = `<div class="taunt"><b>${esc(Bo.name)}:</b> “${esc(taunts[qi % taunts.length])}”</div>
        <h3 id="q-title" tabindex="-1">Question ${qi + 1} of ${total} · ${esc(q.q)}</h3>
        <div style="display:grid;gap:.55rem;margin-top:1rem" role="group" aria-labelledby="q-title">
          ${q.options.map((o, j) => `<button type="button" class="choice" style="text-align:left;padding:.75rem 1rem" data-j="${j}"><strong>${j + 1}.</strong> ${esc(o)}</button>`).join("")}
        </div>
        <div class="feedback" id="fb" aria-live="polite"></div><div id="next-wrap" style="margin-top:1rem"></div>`;
      stage.querySelectorAll("#qcard .choice").forEach(b => b.addEventListener("click", () => answer(+b.dataset.j)));
      $("q-title").focus({ preventScroll: true });
    }
    function answer(j) {
      if (locked) return; locked = true;
      const q = qs[qi], right = j === q.answer;
      stage.querySelectorAll("#qcard .choice").forEach((b, k) => { b.disabled = true; if (k === q.answer) b.classList.add("correct"); else if (k === j) b.classList.add("wrong"); });
      const fb = $("fb");
      if (right) {
        correct++; streak++; best = Math.max(best, streak);
        anim(hero, "attack", 600); setTimeout(() => { if (!stage.contains(arena)) return; anim(boss, "hurt", 500); pop("HIT!", "boss"); UI.Sound.play("hit"); hud(); }, 260);
        const downNow = correct === need && qi + 1 < total, finisher = correct > need;
        fb.className = "feedback good"; fb.innerHTML = `<strong>${finisher ? "Finishing blow!" : "Direct hit!"}</strong> ${esc(q.explain)}${downNow ? ` <strong>The ${esc(Bo.name)} is down! Answer the last question to finish the trial.</strong>` : ""}`;
        $("announce").textContent = `Correct. You strike the ${Bo.name}. Streak ${streak}.`;
      } else {
        streak = 0;
        anim(boss, "dodge", 600); setTimeout(() => { if (!stage.contains(arena)) return; pop("MISS", "boss", true); UI.Sound.play("hurt"); hud(); }, 200);
        fb.className = "feedback bad"; fb.innerHTML = `<strong>${esc(Bo.miss)}</strong> ${esc(q.explain)}`;
        $("announce").textContent = `Not quite. ${Bo.miss} Streak reset.`;
      }
      qi++;
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "btn btn-primary";
      btn.textContent = qi < total ? "Next question →" : "See the result ⚔";
      $("next-wrap").appendChild(btn);
      setTimeout(() => btn.focus({ preventScroll: true }), 50);
      btn.addEventListener("click", () => qi < total ? ask() : finish());
    }
    function finish() {
      const pass = correct >= need;
      Progress.recordQuiz(modKey, correct, total);
      const potion = best >= Progress.POTION_STREAK ? Progress.trialPotion(modKey) : null;
      const p = Progress.moduleProgress(modKey);
      if (pass) { boss.classList.add("defeated"); UI.Sound.play("win"); } else UI.Sound.play("hurt");
      if (correct === total) UI.confetti();
      $("qcard").innerHTML = `<div class="quiz-result" id="quiz-result">
        <div class="big-num grad-text" style="font-size:3rem">${correct}/${total}</div>
        <h3>${correct === total ? "Flawless victory! 🎉" : pass ? "Trial passed! ⚔" : "Not yet, brave knight."}</h3>
        <p>${esc(pass ? Bo.win : Bo.lose)}</p>
        ${potion === "earned" ? `<p class="potion-note"><span class="potion-inline">${Art.potion()}</span> <strong>${Progress.POTION_STREAK} in a row! You earned a healing elixir.</strong> Use it in the Glitchmaw battles.</p>`
          : potion === "full" ? `<p class="potion-note"><span class="potion-inline">${Art.potion()}</span> ${Progress.POTION_STREAK} in a row! Your satchel is full (${Progress.POTION_MAX} elixirs), so use one in battle first.</p>` : ""}
        <p class="muted">${p.complete ? (nextMod ? `${esc(mod.region)} is cleared! The road to ${esc(window.MODULE_DATA[nextMod].region)} is open.` : Progress.allModulesDone() ? "All three lands are cleared. The gates of Glitchmaw's Keep are open!" : `${esc(mod.region)} is cleared! Finish the other lands to unseal Glitchmaw's Keep.`) : pass ? "Finish any remaining lessons to clear this land." : `You need ${need} correct to pass. Review the explanations, then try again.`}</p>
        <div style="display:flex;gap:.6rem;justify-content:center;flex-wrap:wrap">
          <button type="button" class="${pass ? "btn btn-ghost" : "btn btn-primary"}" id="retake">${pass ? "↺ Retake the trial" : "↺ Try again"}</button>
          ${p.complete && nextMod ? `<a class="btn btn-primary" href="module.html?m=${nextMod}">Travel to ${esc(window.MODULE_DATA[nextMod].region)} →</a>` : ""}
          ${p.complete && !nextMod ? `<a class="btn btn-primary" href="${Progress.allModulesDone() ? "dragon.html" : "learn.html"}">${Progress.allModulesDone() ? "Face the dragon →" : "Back to the map →"}</a>` : ""}
          ${!p.complete && pass ? `<a class="btn btn-primary" href="learn.html">Back to the map →</a>` : ""}
        </div></div>`;
      $("retake").addEventListener("click", () => { renderQuiz(); focusTitle(); });
      $("quiz-result").setAttribute("tabindex", "-1"); $("quiz-result").focus({ preventScroll: true });
      $("quiz-result").scrollIntoView({ behavior: "smooth", block: "center" });
    }
    hud(); ask();
    arena.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function focusTitle() { const t = document.getElementById("lesson-title"); if (t) t.focus({ preventScroll: true }); }

  function route(scroll) {
    const idx = current();
    renderNav(idx);
    idx === N ? renderQuiz() : renderLesson(idx);
    if (scroll) { window.scrollTo({ top: root.querySelector(".module-layout").offsetTop - 90, behavior: "smooth" }); focusTitle(); }
  }
  window.addEventListener("hashchange", () => route(true));
  document.addEventListener("progress:change", () => renderNav(current()));
  route(false);
})();
