/* ==========================================================================
   Knights of the Algorithm — Final battle: Glitchmaw, the Hallucination Dragon
   A mixed review quiz as a boss fight. Each correct answer strikes the
   dragon (10 hits to win). Each wrong answer costs one of 3 hearts.
   Glitchmaw Unbound (unlocked by earning every badge) is the hard mode:
   new questions, 15 hits, 2 hearts and a timer on every question.
   ========================================================================== */
(function () {
  "use strict";
  const root = document.getElementById("battle-root");
  const B = window.BOSS_DATA, D = window.MODULE_DATA;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const HEART = (lost) => `<svg viewBox="0 0 24 22" class="${lost ? "lost" : ""}" aria-hidden="true"><path d="M12 21S2 14.5 2 7.5A5 5 0 0 1 12 5a5 5 0 0 1 10 2.5C22 14.5 12 21 12 21z" fill="#e0394b" stroke="var(--ink-line)" stroke-width="2"/><path d="M6 6.5a2.5 2.5 0 0 1 3-1" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".7"/></svg>`;
  const MODES = {
    normal:  { data: B, hits: 10, hearts: 3, timer: 0 },
    unbound: { data: B.hard, hits: 15, hearts: 2, timer: 20 },
  };
  let HITS = 10, MAX_HEARTS = 3;
  const sfx = n => UI.Sound.play(n);
  const wantsUnbound = new URLSearchParams(location.search).get("mode") === "unbound";

  function unboundCard() {
    const champ = Progress.isChampion(), st = Progress.get();
    const left = Progress.CORE_BADGES.filter(b => !st.badges[b.id]).length;
    return `<div class="card unbound-card${champ ? "" : " locked"}" style="margin-top:1.5rem">
      <div class="dragon-feature"><div class="dragon-art unbound">${Art.dragon()}</div><div>
      <p class="eyebrow">${champ ? (st.hard.won ? "Legendary · defeated" : "Legendary challenge unlocked") : "Legendary challenge · locked"}</p>
      <h2>${esc(B.hard.name)}</h2>
      <p class="lead">${champ ? "Glitchmaw has returned, darker and sneakier: harder questions, 15 strikes to win, only 2 hearts, and 20 seconds per question." : `Earn every badge in the realm to unlock this harder rematch. <strong>${left} badge${left === 1 ? "" : "s"} to go.</strong> Tip: some badges are hidden on the Quest Map.`}</p>
      ${champ ? `<button class="btn btn-primary" type="button" id="go-unbound">Face Glitchmaw Unbound ⚔</button>` : `<a class="btn btn-ghost" href="dashboard.html#b-h">See your badges</a>`}
      </div></div></div>`;
  }

  function gate() {
    const icons = { foundations: "shield", tools: "tool", ethics: "crown" }, hues = { foundations: 125, tools: 22, ethics: 265 };
    root.innerHTML = `<section class="container section-tight"><div class="card center" style="padding:clamp(1.5rem,4vw,2.5rem)">
      <p class="eyebrow" style="justify-content:center">The gates are sealed</p>
      <h2>Three seals guard Glitchmaw's Keep</h2>
      <p class="lead">Each seal breaks when you clear a land: finish its lessons and pass its trial. Break all three to face the dragon for real.</p>
      <div class="seal-row">${Object.keys(D).map(k => {
        const lit = Progress.moduleProgress(k).complete;
        return `<a class="seal ${lit ? "lit" : ""}" href="module.html?m=${k}" style="text-decoration:none"><div class="seal-disc">${Art.badge({ id: "seal-" + k, hue: hues[k], icon: icons[k] })}</div>${esc(D[k].region)}<br><small>${lit ? "✓ Seal broken" : Progress.moduleProgress(k).pct + "% cleared"}</small></a>`;
      }).join("")}</div>
      <div style="display:flex;gap:.7rem;justify-content:center;flex-wrap:wrap">
        <a class="btn btn-primary" href="learn.html">Return to the Quest Map</a>
        <button class="btn btn-ghost" type="button" id="practice">Practice battle (no rewards)</button>
      </div></div>${unboundCard()}</section>`;
    root.querySelector("#practice").addEventListener("click", () => intro(true));
  }

  function intro(practice, mode = "normal") {
    const M = MODES[mode], won = !!Progress.get().boss.won, ub = mode === "unbound";
    HITS = M.hits; MAX_HEARTS = M.hearts;
    if (ub) {
      root.innerHTML = `<section class="container section-tight"><div class="card unbound-card" style="padding:clamp(1.5rem,4vw,2.5rem)">
        <div class="dragon-feature"><div class="dragon-art unbound">${Art.dragon()}</div><div>
          <p class="eyebrow">Legendary battle${Progress.get().hard.won ? " · rematch for glory" : ""}</p>
          <h2>${esc(B.hard.name)}, ${esc(B.hard.title)}</h2>
          <p class="lead">Glitchmaw has learned new tricks: shortcuts, proxies, cloned voices and sneaky summaries. Only a true champion can stop it.</p>
          <ul style="font-weight:700;padding-left:1.2rem">
            <li>⚔ ${HITS} correct strikes win. The questions are new and harder.</li>
            <li>❤ Only ${MAX_HEARTS} hearts.</li>
            <li>⏳ ${M.timer} seconds per question. Running out of time counts as a miss.</li>
            <li><span class="potion-inline">${Art.potion()}</span> Healing elixirs: you carry <strong>${Progress.potions()}</strong>. Drink one to win back a heart or skip a question. Earn more with ${Progress.POTION_STREAK} right answers in a row.</li>
            <li>🏆 Win to earn the legendary <strong>Bane of the Unbound</strong> badge and <strong>Dragonscale</strong> armor.</li>
          </ul>
          <div style="display:flex;gap:.7rem;flex-wrap:wrap"><button class="btn btn-primary" type="button" id="start">Draw your sword ⚔</button><a class="btn btn-ghost" href="dragon.html">Back to the keep</a></div>
        </div></div></div></section>`;
      const sb = root.querySelector("#start"); sb.focus();
      sb.addEventListener("click", () => fight(false, "unbound"));
      return;
    }
    root.innerHTML = `<section class="container section-tight"><div class="card" style="padding:clamp(1.5rem,4vw,2.5rem)">
      <div class="dragon-feature">
        <div class="dragon-art">${Art.dragon()}</div>
        <div>
          <p class="eyebrow">${practice ? "Practice battle · no XP or badges" : won ? "Rematch · for glory" : "The final battle"}</p>
          <h2>${B.name}, ${B.title}</h2>
          <p class="lead">Glitchmaw grows stronger with every made-up fact, fake citation, and shortcut. Only a knight who understands AI, uses it wisely, and uses it honestly can defeat it.</p>
          <ul style="font-weight:700;padding-left:1.2rem">
            <li>⚔ Each correct answer strikes the dragon. ${HITS} strikes wins the battle.</li>
            <li>❤ Each wrong answer costs a heart. Lose all ${MAX_HEARTS} and you must retreat.</li>
            <li>📜 Questions come from all three lands. You'll see an explanation after every answer.</li>
            ${practice ? "" : `<li><span class="potion-inline">${Art.potion()}</span> Healing elixirs: you carry <strong>${Progress.potions()}</strong>. Drink one to win back a heart or skip a question. Earn more with ${Progress.POTION_STREAK} right answers in a row.</li>`}
          </ul>
          <button class="btn btn-primary" type="button" id="start">Draw your sword ⚔</button>
        </div>
      </div></div>${practice ? "" : unboundCard()}</section>`;
    const b = root.querySelector("#start"); b.focus();
    b.addEventListener("click", () => fight(practice, "normal"));
    const gu = root.querySelector("#go-unbound"); if (gu) gu.addEventListener("click", () => intro(false, "unbound"));
  }

  function fight(practice, mode = "normal") {
    const M = MODES[mode], ub = mode === "unbound", BD = M.data;
    HITS = M.hits; MAX_HEARTS = M.hearts;
    if (ub) Progress.hardAttempt(); else if (!practice) Progress.bossAttempt();
    const st = Progress.get(), L = Progress.levelInfo();
    // shuffle the questions AND each question's answers, so position and length give nothing away
    const qs = shuffle(BD.questions).map(q => {
      const order = shuffle(q.options.map((_, i) => i));
      return Object.assign({}, q, { options: order.map(i => q.options[i]), answer: order.indexOf(q.answer) });
    });
    const taunts = shuffle(BD.taunts);
    let hp = HITS, hearts = MAX_HEARTS, qi = 0, locked = false, timer = 0, streak = 0;

    root.innerHTML = `<section class="container section-tight">
      <div class="arena${ub ? " unbound" : ""}" id="arena">
        <div class="scene-wrap">${Art.scene("keep", { knight: st.knight })}</div>
        <div class="hud">
          <div class="hud-box"><strong>${esc(st.name || "Sir Knight")}</strong><span class="muted" style="font-size:.8rem;font-weight:800">${esc(L.name)}</span><div class="hearts" id="hearts" aria-label="Hearts"></div><span class="streak" id="streak"></span></div>
          <div class="hud-box boss-hp"><strong>${esc(BD.name)}</strong><div class="progress" role="progressbar" aria-label="Dragon health" aria-valuemin="0" aria-valuemax="${HITS}" id="hp-wrap"><span id="hp" style="width:100%"></span></div></div>
        </div>
        <div class="fighter f-hero" id="hero">${Art.knight(st.knight)}</div>
        <div class="fighter boss" id="boss">${Art.dragon()}</div>
      </div>
      <div class="card" style="margin-top:1.5rem" id="qcard"></div>
      <p class="visually-hidden" aria-live="assertive" id="announce"></p>
    </section>`;
    const $ = id => root.querySelector("#" + id);
    const hero = $("hero"), boss = $("boss"), arena = $("arena");

    function hud() {
      if (!root.contains(arena)) return;
      $("hearts").innerHTML = Array.from({ length: MAX_HEARTS }, (_, i) => HEART(i >= hearts)).join("");
      $("hearts").setAttribute("aria-label", `${hearts} of ${MAX_HEARTS} hearts left`);
      $("hp").style.width = (hp / HITS * 100) + "%";
      $("hp-wrap").setAttribute("aria-valuenow", hp);
      $("streak").innerHTML = practice ? `🔥 Streak ${streak}` : `🔥 Streak ${streak} / ${Progress.POTION_STREAK} · <span class="potion-inline">${Art.potion()}</span> ${Progress.potions()}`;
    }
    // Healing elixirs: drink one to win back a heart, or to skip a question you're stuck on.
    function potionBar() {
      if (practice) return "";
      const n = Progress.potions();
      return `<div class="potion-bar" id="potion-bar"><span class="potion-inline" aria-hidden="true">${Art.potion()}</span><strong>Elixirs: ${n}</strong>
        <button type="button" class="btn btn-ghost btn-sm" id="drink-heart"${n && hearts < MAX_HEARTS ? "" : " disabled"}>Drink: +1 heart</button>
        <button type="button" class="btn btn-ghost btn-sm" id="drink-skip"${n ? "" : " disabled"}>Drink: skip this question</button>
        ${n ? "" : `<span class="muted" style="font-size:.85rem">Get ${Progress.POTION_STREAK} right in a row to earn one.</span>`}</div>`;
    }
    function bindPotions() {
      const h = $("drink-heart"), k = $("drink-skip");
      if (h) h.addEventListener("click", () => {
        if (locked || hearts >= MAX_HEARTS || !Progress.usePotion()) return;
        hearts++; sfx("level"); popDamage("+❤", "hero"); hud();
        $("announce").textContent = `You drink an elixir and win back a heart. ${hearts} hearts.`;
        $("potion-bar").outerHTML = potionBar(); bindPotions();
      });
      if (k) k.addEventListener("click", () => {
        if (locked || !Progress.usePotion()) return;
        locked = true; clearInterval(timer); sfx("level");
        $("announce").textContent = "You drink an elixir and skip this question.";
        qi++; hud(); ask();
      });
    }
    function anim(el, cls, ms) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), ms); }
    function popDamage(text, side) {
      const d = document.createElement("div"); d.className = "dmg"; d.textContent = text;
      d.style.left = side === "boss" ? "62%" : "14%"; d.style.top = "30%";
      arena.appendChild(d); setTimeout(() => d.remove(), 1000);
    }

    function ask() {
      locked = false;
      const q = qs[qi % qs.length];
      $("qcard").innerHTML = `<div class="taunt"><b>${esc(BD.name)} roars:</b> “${esc(taunts[qi % taunts.length])}”</div>
        ${M.timer ? `<div class="q-timer" aria-hidden="true"><span id="q-timer-bar"></span></div><p class="visually-hidden" id="q-timer-text">You have ${M.timer} seconds.</p>` : ""}
        <h3 id="q-title" tabindex="-1">Strike ${HITS - hp + 1} of ${HITS} · ${esc(q.q)}</h3>
        <div style="display:grid;gap:.55rem;margin-top:1rem" role="group" aria-labelledby="q-title">
          ${q.options.map((o, j) => `<button type="button" class="choice" style="text-align:left;padding:.75rem 1rem" data-j="${j}"><strong>${j + 1}.</strong> ${esc(o)}</button>`).join("")}
        </div>
        <div class="feedback" id="fb" aria-live="polite"></div>
        <div id="next-wrap" style="margin-top:1rem"></div>${potionBar()}`;
      root.querySelectorAll("#qcard .choice").forEach(b => b.addEventListener("click", () => answer(+b.dataset.j)));
      bindPotions();
      $("q-title").focus({ preventScroll: true });
      if (M.timer) {
        const bar = $("q-timer-bar"), t0 = performance.now(), ms = M.timer * 1000;
        clearInterval(timer);
        timer = setInterval(() => {
          if (!document.body.contains(bar)) return clearInterval(timer);
          const left = Math.max(0, 1 - (performance.now() - t0) / ms);
          bar.style.width = (left * 100) + "%"; bar.classList.toggle("low", left < .3);
          if (left <= 0) { clearInterval(timer); answer(-1); }
        }, 100);
      }
    }

    function answer(j) {
      if (locked) return; locked = true; clearInterval(timer);
      const q = qs[qi % qs.length], right = j === q.answer;
      root.querySelectorAll("#qcard .choice").forEach((b, k) => { b.disabled = true; if (k === q.answer) b.classList.add("correct"); else if (k === j) b.classList.add("wrong"); });
      const fb = $("fb");
      if (right) {
        hp--; streak++;
        if (!practice && streak % Progress.POTION_STREAK === 0) Progress.earnPotion(ub ? "Glitchmaw Unbound" : "Glitchmaw battle"); anim(hero, "attack", 600); setTimeout(() => { anim(boss, "hurt", 500); popDamage("HIT!", "boss"); sfx("hit"); hud(); }, 260);
        fb.className = "feedback good"; fb.innerHTML = `<strong>Direct hit!</strong> ${esc(q.explain)}`;
        $("announce").textContent = `Correct. You strike Glitchmaw. ${hp} strikes left.`;
      } else {
        hearts--; streak = 0; anim(boss, "breathe", 950); sfx("fire"); setTimeout(() => { anim(hero, "hurt", 500); popDamage("−❤", "hero"); sfx("hurt"); hud(); }, 380);
        fb.className = "feedback bad"; fb.innerHTML = `<strong>${j < 0 ? "Too slow! " : ""}${esc(BD.name)}'s fire hits you!</strong> ${esc(q.explain)}`;
        $("announce").textContent = `Wrong. You lose a heart. ${hearts} hearts left.`;
      }
      qi++;
      const pb = $("potion-bar"); if (pb) pb.querySelectorAll("button").forEach(b => b.disabled = true);
      const over = hp <= 0 ? "win" : hearts <= 0 ? "lose" : null;
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "btn btn-primary";
      btn.textContent = over === "win" ? "Finish the dragon! ⚔" : over === "lose" ? "Retreat…" : "Next strike →";
      $("next-wrap").appendChild(btn);
      setTimeout(() => btn.focus({ preventScroll: true }), 50);
      btn.addEventListener("click", () => { btn.disabled = true; over ? end(over) : ask(); });
    }

    function end(result) {
      if (result === "win") {
        boss.classList.add("defeated"); sfx("win"); UI.confetti();
        const first = ub ? !Progress.get().hard.won : !practice && !Progress.get().boss.won;
        setTimeout(() => {
          if (ub) {
            $("qcard").innerHTML = `<div class="center">
              <div style="width:130px;margin:0 auto" class="modal-knight">${Art.knight(st.knight)}</div>
              <p class="eyebrow" style="justify-content:center">Legendary victory</p>
              <h2>Glitchmaw Unbound is defeated!</h2>
              <p class="lead">${first ? "No dragon in the realm can fool you now. You've earned the legendary <strong>Bane of the Unbound</strong> badge and <strong>Dragonscale</strong> armor in the Armory!" : "Another legendary win. The realm will sing of this for years."}</p>
              <div style="display:flex;gap:.7rem;justify-content:center;flex-wrap:wrap">
                <a class="btn btn-primary" href="dashboard.html#forge">Equip Dragonscale armor</a><button type="button" class="btn btn-ghost" id="again">Battle again</button></div></div>`;
            $("again").addEventListener("click", () => intro(false, "unbound"));
            $("qcard").querySelector(".btn").focus();
            Progress.defeatHard();
            return;
          }
          $("qcard").innerHTML = `<div class="center">
            <div style="width:130px;margin:0 auto" class="modal-knight">${Art.knight(st.knight)}</div>
            <p class="eyebrow" style="justify-content:center">${practice ? "Practice victory" : "Victory"}</p>
            <h2>Glitchmaw is defeated!</h2>
            <p class="lead">${practice
              ? "Great training! Clear all three lands to fight Glitchmaw for real and earn the Dragonslayer badge."
              : first ? "The realm is safe from hallucinations, at least for today. You've earned the <strong>Dragonslayer</strong> badge and your knighthood certificate!"
              : "Another glorious victory. The realm cheers your name!"}</p>
            <div style="display:flex;gap:.7rem;justify-content:center;flex-wrap:wrap">
              ${practice ? `<a class="btn btn-primary" href="learn.html">Back to the Quest Map</a>` : `<a class="btn btn-primary" href="dashboard.html#cert">Claim your certificate 📜</a><a class="btn btn-ghost" href="learn.html">Back to the Quest Map</a>`}
              <button type="button" class="btn btn-ghost" id="again">Battle again</button>
            </div></div>`;
          $("again").addEventListener("click", () => intro(practice));
          $("qcard").querySelector(".btn").focus();
          if (!practice) Progress.defeatDragon();
        }, 900);
      } else {
        $("qcard").innerHTML = `<div class="center">
          <p class="eyebrow" style="justify-content:center">Retreat!</p>
          <h2>${esc(BD.name)}'s lies overwhelmed you…</h2>
          <p class="lead">Every great knight falls before they win. Review the lands where you struggled, then return stronger. You landed ${HITS - hp} of ${HITS} strikes.</p>
          <div style="display:flex;gap:.7rem;justify-content:center;flex-wrap:wrap">
            <button type="button" class="btn btn-primary" id="again">Try again ⚔</button><a class="btn btn-ghost" href="learn.html">Back to the Quest Map</a>
          </div></div>`;
        $("again").addEventListener("click", () => intro(practice, mode));
        $("again").focus();
      }
    }

    document.addEventListener("keydown", function keys(e) {
      if (!document.body.contains(hero)) { document.removeEventListener("keydown", keys); return; }
      if (locked || e.target.closest("input, textarea")) return;
      const n = +e.key; if (n >= 1 && n <= 4) { const b = root.querySelector(`#qcard .choice[data-j="${n - 1}"]`); if (b) b.click(); }
    });
    hud(); ask();
  }

  if (wantsUnbound && Progress.isChampion()) intro(false, "unbound");
  else if (Progress.allModulesDone()) intro(false); else gate();
})();
