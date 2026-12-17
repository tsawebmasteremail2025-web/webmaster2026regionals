/* Knights of the Algorithm — My Journey (dashboard) */
(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const D = window.MODULE_DATA;

  function timeAgo(t) {
    const s = (Date.now() - t) / 1000;
    if (s < 60) return "just now";
    if (s < 3600) return Math.floor(s / 60) + "m ago";
    if (s < 86400) return Math.floor(s / 3600) + "h ago";
    return Math.floor(s / 86400) + "d ago";
  }

  /* ---------- The Armory: gear unlocks with progress ---------- */
  const crestSVG = v => `<svg viewBox="0 0 5 5" shape-rendering="crispEdges">${Art.px(Art.CREST[v] || [], { Y: "currentColor", y: "currentColor" }, 1)}</svg>`;
  function buildForge() {
    const k = Progress.get().knight;
    const look = {
      armor: v => `background:linear-gradient(135deg, ${Art.ARMOR[v].a} 50%, ${Art.ARMOR[v].b} 50%)`,
      cape: v => `background:${v}`, shield: v => `background:${v}`,
      crest: () => `background:var(--bg-elev-2);color:var(--brand-2)`,
      plume: v => v === "cape" ? `background:linear-gradient(135deg, ${k.cape} 50%, var(--bg-elev-2) 50%)` : `background:${v}`,
    };
    Object.keys(Progress.GEAR).forEach(slot => {
      const cur = k[slot] || (slot === "plume" ? "cape" : "");
      $("sw-" + slot).innerHTML = Progress.GEAR[slot].map(g => {
        const open = Progress.gearUnlocked(g.req), how = Progress.reqText(g.req);
        const label = open ? `${g.name} ${slot}` : `${g.name} ${slot}, locked. ${how}`;
        return `<button type="button" class="swatch${open ? "" : " locked"}" data-k="${slot}" data-v="${g.v}" data-how="${esc(how)}" data-name="${esc(g.name)}" aria-label="${esc(label)}" title="${esc(open ? g.name : g.name + " (locked): " + how)}" aria-pressed="${cur === g.v}"${open ? "" : ' aria-disabled="true"'} style="${look[slot](g.v)}">${slot === "crest" ? crestSVG(g.v) : ""}${open ? "" : '<span class="lock" aria-hidden="true">🔒</span>'}</button>`;
      }).join("");
    });
    document.querySelectorAll(".swatch").forEach(b => b.addEventListener("click", () => {
      const hint = $("forge-hint");
      if (b.classList.contains("locked")) {
        hint.innerHTML = `🔒 <strong>${esc(b.dataset.name)}</strong> is locked. To unlock it: ${esc(b.dataset.how)}.`;
        UI.Sound.play("hurt"); return;
      }
      Progress.setKnight({ [b.dataset.k]: b.dataset.v });
      document.querySelectorAll(`.swatch[data-k="${b.dataset.k}"]`).forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      hint.textContent = `Equipped: ${b.dataset.name} ${b.dataset.k}.`;
      UI.Sound.play("click"); paintKnight();
      if (b.dataset.k === "cape") { const pl = document.querySelector('.swatch[data-k="plume"][data-v="cape"]'); if (pl) pl.style.background = `linear-gradient(135deg, ${b.dataset.v} 50%, var(--bg-elev-2) 50%)`; }
    }));
    const nm = $("k-name"); nm.value = Progress.get().name || "";
    nm.oninput = () => { Progress.setName(nm.value); paintNames(); };
  }
  function paintKnight() {
    const svg = UI.knightSVG();
    $("forge-preview").innerHTML = svg; $("stage").innerHTML = svg;
  }
  function paintNames() {
    const n = Progress.get().name;
    $("dash-greet").textContent = n ? n + "'s Journey" : "My Journey";
    $("cert-name").textContent = n || "Your Name";
  }

  function render() {
    const st = Progress.get(), L = Progress.levelInfo();
    paintNames(); paintKnight();

    $("d-level").textContent = L.level;
    $("d-lname").textContent = L.name;
    $("d-xp").textContent = L.xp.toLocaleString() + " XP";
    $("d-pct").textContent = L.pct + "%";
    $("d-lvlbar").style.width = L.pct + "%";
    $("d-lvlbar-wrap").setAttribute("aria-valuenow", L.pct);
    $("d-next").innerHTML = L.max ? "Highest rank reached. You are a Legend of the Realm!" : `<strong>${L.toNext} XP</strong> until you become a ${esc(L.nextName)}`;

    const lessonTotal = Object.values(Progress.MODULES).reduce((s, m) => s + m.lessons, 0);
    $("s-lessons").textContent = Object.keys(st.lessons).length + "/" + lessonTotal;
    $("s-potions").textContent = Progress.potions() + "/" + Progress.POTION_MAX;
    document.querySelectorAll("#s-potions + span .potion-inline").forEach(el => el.innerHTML = Art.potion());
    $("s-badges").textContent = Progress.CORE_BADGES.filter(b => st.badges[b.id]).length + "/" + Progress.CORE_BADGES.length;
    $("s-streak").textContent = Progress.streak() + " 🔥";
    const days = new Set(st.days), row = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      row.push(`<span class="${days.has(k) ? "on" : ""}">${"SMTWTFS"[d.getDay()]}</span>`);
    }
    $("streak-days").innerHTML = row.join("");
    const qs = Object.values(st.quizzes);
    $("s-quiz").textContent = qs.length ? Math.round(qs.reduce((s, q) => s + q.best / q.total, 0) / qs.length * 100) + "%" : "–";

    $("overall-pill").textContent = Progress.overall().pct + "% of the journey";
    const won = !!st.boss.won, open = Progress.allModulesDone();
    $("mod-progress").innerHTML = Object.keys(D).map(k => {
      const p = Progress.moduleProgress(k), q = p.quiz;
      return `<div class="module-card card" data-module="${k}" style="padding:1.1rem">
        <span class="mc-num">${D[k].land}</span>
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:.5rem"><h3 style="font-size:1.05rem">${esc(D[k].region)}</h3><strong style="color:var(--accent)">${p.pct}%</strong></div>
        <div class="progress" style="margin:.4rem 0 .7rem"><span style="width:${p.pct}%"></span></div>
        <p class="muted" style="font-size:.86rem;margin-bottom:.8rem">${esc(D[k].title)}<br>${p.lessonsDone}/${D[k].lessons.length} lessons · Trial ${q ? `best ${q.best}/${q.total}` : "not taken"}</p>
        <a class="btn btn-ghost btn-sm" href="module.html?m=${k}">${p.complete ? "Revisit" : p.done ? "Continue" : "Enter"} →</a></div>`;
    }).join("") + `<div class="module-card card" data-module="keep" style="padding:1.1rem">
        <span class="mc-num">Final battle</span>
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:.5rem"><h3 style="font-size:1.05rem">Glitchmaw's Keep</h3><strong style="color:var(--accent)">${won ? "♛" : open ? "⚔" : "🔒"}</strong></div>
        <div class="progress" style="margin:.4rem 0 .7rem"><span style="width:${won ? 100 : 0}%"></span></div>
        <p class="muted" style="font-size:.86rem;margin-bottom:.8rem">${won ? "Dragon defeated!" : open ? "The gates are open." : "Clear all three lands to unseal."}<br>Attempts: ${st.boss.attempts || 0}${Progress.isChampion() ? `<br>Glitchmaw Unbound: ${st.hard.won ? "defeated ♛" : "awaits you"}` : ""}</p>
        <a class="btn ${open && !won ? "btn-primary" : "btn-ghost"} btn-sm" href="${Progress.isChampion() && !st.hard.won ? "dragon.html?mode=unbound" : "dragon.html"}">${Progress.isChampion() && !st.hard.won ? "Face the Unbound" : won ? "Rematch" : open ? "Face the dragon" : "View the keep"} →</a></div>`;

    $("badges").innerHTML = Progress.BADGES.map(b => {
      const got = st.badges[b.id];
      return `<div class="badge ${got ? "earned" : "locked"}" role="img" aria-label="${esc(b.name)} badge, ${got ? "earned" : "locked"}: ${esc(b.desc)}">
        <div class="badge-icon">${Art.badge(b)}</div><h4>${esc(b.name)}</h4>${b.secret ? '<span class="pill badge-tag">Map secret</span>' : b.legendary ? '<span class="pill badge-tag legend">Legendary</span>' : ""}<p>${got ? "Earned " + new Date(got).toLocaleDateString() : esc(b.desc)}</p></div>`;
    }).join("");

    $("log").innerHTML = st.log.length
      ? st.log.slice(0, 25).map(e => `<li><span>${esc(e.label)}<br><time datetime="${new Date(e.t).toISOString()}">${timeAgo(e.t)}</time></span><span class="xp">+${e.xp} XP</span></li>`).join("")
      : `<li><span>Your quest log is empty. <a href="module.html?m=foundations#lesson-1">Begin your first lesson →</a></span></li>`;

    // Certificate
    const grad = !!st.badges.graduate;
    $("cert-box").style.opacity = grad ? "1" : ".6";
    $("cert-seal").innerHTML = Art.badge(Progress.BADGES.find(b => b.id === "graduate"));
    $("cert-seal").style.filter = grad ? "none" : "grayscale(1)";
    $("cert-meta").textContent = grad ? "Knighted " + new Date(st.badges.graduate).toLocaleDateString() + " · " + L.xp + " XP · Rank: " + L.name : "";
    const ctl = $("cert-controls");
    if (grad) {
      ctl.innerHTML = `<button type="button" class="btn btn-primary" id="print">🖨 Print or save as PDF</button>
        <p style="font-size:.85rem;margin-top:.6rem;color:#5f4a32">Tip: set your knight's name in the Armory above. It appears on the certificate.</p>`;
      $("print").addEventListener("click", () => window.print());
    } else {
      const left = Object.keys(D).filter(k => !Progress.moduleProgress(k).complete).map(k => D[k].region);
      ctl.innerHTML = `<p class="pill">🔒 Sealed: ${left.length ? "clear " + left.map(esc).join(", ") + ", then " : ""}defeat Glitchmaw to unlock</p>`;
    }
  }

  // data tools
  $("export").addEventListener("click", () => {
    const code = Progress.exportCode(), fb = $("data-fb");
    const fallback = () => { $("import-box").hidden = false; $("import-code").value = code; fb.className = "feedback"; fb.textContent = "Copy the code from the box above."; };
    try { navigator.clipboard.writeText(code).then(() => { fb.className = "feedback good"; fb.textContent = "Progress code copied to clipboard."; }, fallback); } catch (e) { fallback(); }
  });
  $("import").addEventListener("click", () => { $("import-box").hidden = !$("import-box").hidden; if (!$("import-box").hidden) $("import-code").focus(); });
  $("import-go").addEventListener("click", () => {
    const fb = $("data-fb");
    if (Progress.importCode($("import-code").value)) { fb.className = "feedback good"; fb.textContent = "Progress loaded!"; $("import-box").hidden = true; buildForge(); render(); }
    else { fb.className = "feedback bad"; fb.textContent = "That code didn't work. Check that you copied all of it."; }
  });
  $("reset").addEventListener("click", () => {
    if (confirm("Reset ALL progress? This permanently deletes your XP, badges, knight, and trial scores from this browser.")) {
      Progress.reset(); try { localStorage.removeItem("kota.mapPos"); } catch (e) {} buildForge(); render();
    }
  });

  document.addEventListener("progress:change", () => { buildForge(); render(); });
  buildForge();
  render();
})();
