/* ==========================================================================
   Knights of the Algorithm — Progress & Gamification Engine
   Stores learner progress in the browser (localStorage). No accounts,
   no servers, no personal data leaves the device.
   ========================================================================== */
(function () {
  "use strict";

  const STORAGE_KEY = "kota.progress.v1";

  /* ---- Module metadata (lesson counts drive progress math) ---- */
  const MODULES = {
    foundations: { title: "AI Foundations", short: "Foundations", region: "Neuralwood Forest", lessons: 4, color: "var(--mod-foundations)" },
    tools:       { title: "AI Tools & Techniques", short: "Tools", region: "Promptforge Village", lessons: 4, color: "var(--mod-tools)" },
    ethics:      { title: "Ethical AI Use", short: "Ethics", region: "Integrity Peaks", lessons: 4, color: "var(--mod-ethics)" },
  };

  const XP = { lesson: 50, activity: 40, quizCorrect: 20, quizPerfect: 50, module: 100, badge: 25, term: 5, boss: 200 };
  const PASS_RATIO = 0.8;          // 4 of 5: enough strikes to defeat a trial's mini-boss

  /* ---- Levels: knightly ranks ---- */
  const LEVELS = [
    { min: 0,    name: "Wanderer" },
    { min: 100,  name: "Page" },
    { min: 250,  name: "Squire" },
    { min: 450,  name: "Shieldbearer" },
    { min: 700,  name: "Knight" },
    { min: 1000, name: "Knight Captain" },
    { min: 1350, name: "Paladin" },
    { min: 1800, name: "Legend of the Realm" },
  ];

  /* ---- Badges ---- */
  const BADGES = [
    { id: "first-steps",   name: "The Journey Begins", desc: "Complete your first lesson.",                       icon: "spark",  hue: 40 },
    { id: "neuron-tuner",  name: "Neuron Tamer",       desc: "Beat the neuron challenge in Neuralwood Forest.",  icon: "neuron", hue: 130 },
    { id: "foundations",   name: "Warden of the Woods", desc: "Clear Neuralwood Forest (AI Foundations).",       icon: "shield", hue: 125 },
    { id: "prompt-pro",    name: "Prompt Smith",       desc: "Forge a prompt scoring 85+ in the Prompt Builder.", icon: "wand",   hue: 25 },
    { id: "fact-checker",  name: "Truth Seeker",       desc: "Catch every hallucination.",                        icon: "lens",   hue: 200 },
    { id: "toolsmith",     name: "Forge Champion",     desc: "Clear Promptforge Village (AI Tools & Techniques).", icon: "tool", hue: 20 },
    { id: "integrity",     name: "Honor Bound",        desc: "Make the right call in every integrity dilemma.",   icon: "scale",  hue: 270 },
    { id: "guardian",      name: "Guardian of the Peaks", desc: "Clear Integrity Peaks (Ethical AI Use).",        icon: "crown",  hue: 265 },
    { id: "quiz-whiz",     name: "Sharp Mind",         desc: "Pass any trial with a perfect score.",              icon: "star",   hue: 48 },
    { id: "perfectionist", name: "Flawless Knight",    desc: "Perfect scores on all three trials.",               icon: "crown",  hue: 210 },
    { id: "word-nerd",     name: "Keeper of Spells",   desc: "Prove you know 10 words in the Spellbook (glossary).", icon: "book", hue: 175 },
    { id: "streak-3",      name: "Campfire Streak",    desc: "Train on 3 days in a row.",                         icon: "flame",  hue: 15 },
    { id: "graduate",      name: "Dragonslayer",       desc: "Defeat Glitchmaw, the Hallucination Dragon.",       icon: "dragon", hue: 355 },
    /* Map secrets: one per area of the Quest Map (descriptions are hints, not spoilers) */
    { id: "lore-camp",     name: "Trailblazer",        desc: "A secret waits where every journey begins.",         icon: "flag",   hue: 35,  secret: true },
    { id: "lore-lake",     name: "Keeper of the Lake", desc: "Something glimmers in the Data Lake.",               icon: "wave",   hue: 195, secret: true },
    { id: "lore-oak",      name: "Friend of the Oak",  desc: "The oldest tree in Neuralwood has a story.",         icon: "oak",    hue: 110, secret: true },
    { id: "lore-forge",    name: "Forge Whisperer",    desc: "The Promptforge hides a smith's secret.",            icon: "anvil",  hue: 15,  secret: true },
    { id: "lore-peak",     name: "Summit Seeker",      desc: "Climb to the highest point of Integrity Peaks.",     icon: "peak",   hue: 250, secret: true },
    { id: "lore-keep",     name: "Dragon Lorekeeper",  desc: "Learn how Glitchmaw came to be.",                    icon: "scroll", hue: 340, secret: true },
    /* Legendary: not needed for "every badge" */
    { id: "unbound",       name: "Bane of the Unbound", desc: "Defeat Glitchmaw Unbound, the harder rematch.",     icon: "dragon", hue: 45,  legendary: true },
  ];
  const CORE_BADGES = BADGES.filter(b => !b.legendary);
  const SECRETS = ["camp", "lake", "oak", "forge", "peak", "keep"];

  /* ---- Armory gear: unlocked by rank, cleared lands, badges and battles ---- */
  const GEAR = {
    armor: [
      { v: "steel", name: "Steel" }, { v: "bronze", name: "Bronze", req: { rank: 2 } },
      { v: "verdant", name: "Verdant", req: { mod: "foundations" } }, { v: "ember", name: "Ember", req: { mod: "tools" } },
      { v: "obsidian", name: "Obsidian", req: { mod: "ethics" } }, { v: "gold", name: "Gold", req: { rank: 5 } },
      { v: "royal", name: "Dragonslayer", req: { boss: 1 } }, { v: "starlight", name: "Starlight", req: { champion: 1 } },
      { v: "dragonscale", name: "Dragonscale", req: { hard: 1 } },
    ],
    cape: [
      { v: "#c23b3b", name: "Crimson" }, { v: "#2f5fd0", name: "Royal blue" },
      { v: "#2e7d3a", name: "Forest green", req: { rank: 3 } }, { v: "#6a43c2", name: "Violet", req: { rank: 4 } },
      { v: "#e08a1e", name: "Amber", req: { rank: 6 } }, { v: "#2b2b3a", name: "Midnight", req: { rank: 7 } },
      { v: "#ff5a1f", name: "Dragonfire", req: { boss: 1 } }, { v: "#f2ecd8", name: "Legend white", req: { rank: 8 } },
    ],
    shield: [
      { v: "#2f5fd0", name: "Royal blue" }, { v: "#c23b3b", name: "Crimson" },
      { v: "#3a3a4a", name: "Iron", req: { rank: 3 } }, { v: "#2e7d3a", name: "Forest green", req: { mod: "foundations" } },
      { v: "#0f8a8a", name: "Teal", req: { mod: "tools" } }, { v: "#6a43c2", name: "Violet", req: { mod: "ethics" } },
      { v: "#d9a93a", name: "Gold", req: { champion: 1 } },
    ],
    crest: [
      { v: "star", name: "Star" }, { v: "cross", name: "Cross" },
      { v: "tree", name: "Tree", req: { mod: "foundations" } }, { v: "sun", name: "Sun", req: { mod: "tools" } },
      { v: "moon", name: "Moon", req: { mod: "ethics" } }, { v: "crown", name: "Crown", req: { rank: 5 } },
      { v: "book", name: "Book", req: { badge: "word-nerd" } }, { v: "flame", name: "Flame", req: { badge: "streak-3" } },
      { v: "dragon", name: "Dragon", req: { boss: 1 } },
    ],
    plume: [
      { v: "cape", name: "Match cape" }, { v: "#f4f1e6", name: "Snow white", req: { rank: 2 } },
      { v: "#3fbf6a", name: "Emerald", req: { secrets: 3 } }, { v: "#f3cd6a", name: "Gold", req: { rank: 6 } },
      { v: "#ff7a2f", name: "Phoenix", req: { secrets: 6 } },
    ],
  };
  const SLOT_NAMES = { armor: "armor", cape: "cape", shield: "shield", crest: "crest", plume: "plume" };

  /* ---- Storage (always guarded: private mode / blocked storage) ---- */
  function blank() {
    return { v: 1, xp: 0, name: "", knight: { armor: "steel", cape: "#c23b3b", shield: "#2f5fd0", crest: "star", plume: "cape" }, boss: { won: 0, attempts: 0 }, hard: { won: 0, attempts: 0 }, champion: 0, championSeen: 0, potions: 0, potionTrials: {}, secrets: {}, gearSeen: [], lessons: {}, activities: {}, quizzes: {}, modules: {}, badges: {}, terms: {}, days: [], log: [], created: Date.now() };
  }
  let memoryFallback = null;
  // Read only the expected fields. Bad or incomplete import codes must never
  // overwrite working progress or inject arbitrary values into the UI.
  function validatedSave(o) {
    const plain = v => v !== null && typeof v === "object" && !Array.isArray(v);
    const count = n => Number.isSafeInteger(n) && n >= 0;
    const stamp = n => count(n) && n <= 8640000000000000;
    const safeMap = (v, keys) => {
      if (!plain(v)) throw new Error("Invalid progress map");
      const entries = Object.entries(v);
      if (entries.some(([k, n]) => !stamp(n) || !/^[a-z0-9:-]+$/.test(k) || (keys && !keys.includes(k)))) throw new Error("Invalid progress entry");
      return Object.fromEntries(entries);
    };
    if (!plain(o) || o.v !== 1 || !count(o.xp)) throw new Error("Invalid progress version or XP");
    const b = blank();
    b.xp = o.xp;
    if (o.name !== undefined) {
      if (typeof o.name !== "string") throw new Error("Invalid name");
      b.name = o.name.slice(0, 60);
    }
    if (o.knight !== undefined) {
      if (!plain(o.knight)) throw new Error("Invalid knight");
      for (const slot of Object.keys(GEAR)) {
        if (o.knight[slot] === undefined) continue;
        if (!GEAR[slot].some(g => g.v === o.knight[slot])) throw new Error("Invalid gear");
        b.knight[slot] = o.knight[slot];
      }
    }
    for (const k of ["boss", "hard"]) {
      if (o[k] === undefined) continue;
      if (!plain(o[k]) || !stamp(o[k].won) || !count(o[k].attempts)) throw new Error("Invalid battle record");
      b[k] = { won: o[k].won, attempts: o[k].attempts };
    }
    for (const k of ["champion", "championSeen", "created"]) {
      if (o[k] === undefined) continue;
      if (!stamp(o[k])) throw new Error("Invalid date");
      b[k] = o[k];
    }
    if (o.potions !== undefined) {
      if (!count(o.potions) || o.potions > 3) throw new Error("Invalid potion count");
      b.potions = o.potions;
    }
    const modKeys = Object.keys(MODULES);
    const lessonKeys = modKeys.flatMap(k => Array.from({ length: MODULES[k].lessons }, (_, i) => k + ":" + i));
    const maps = {
      lessons: lessonKeys, activities: ["learn-sort", "neuron", "next-token", "prompt-builder", "hallucination", "dilemmas"],
      modules: modKeys, potionTrials: modKeys, badges: BADGES.map(x => x.id), secrets: SECRETS, terms: null,
    };
    for (const k of Object.keys(maps)) if (o[k] !== undefined) b[k] = safeMap(o[k], maps[k]);
    if (o.quizzes !== undefined) {
      if (!plain(o.quizzes)) throw new Error("Invalid quizzes");
      for (const [k, q] of Object.entries(o.quizzes)) {
        if (!modKeys.includes(k) || !plain(q) || !count(q.total) || q.total < 1 || !count(q.best) || q.best > q.total || !count(q.attempts) || (q.last !== undefined && (!count(q.last) || q.last > q.total))) throw new Error("Invalid quiz record");
        b.quizzes[k] = { best: q.best, total: q.total, attempts: q.attempts, last: q.last === undefined ? q.best : q.last };
      }
    }
    if (o.days !== undefined) {
      if (!Array.isArray(o.days) || !o.days.every(d => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d))) throw new Error("Invalid dates");
      b.days = [...new Set(o.days)];
    }
    if (o.log !== undefined) {
      if (!Array.isArray(o.log) || !o.log.every(e => plain(e) && stamp(e.t) && typeof e.label === "string" && count(e.xp))) throw new Error("Invalid activity log");
      b.log = o.log.slice(0, 60).map(e => ({ t: e.t, label: e.label, xp: e.xp }));
    }
    if (o.gearSeen === undefined || o.gearSeen === null) b.gearSeen = null;
    else {
      if (!Array.isArray(o.gearSeen) || !o.gearSeen.every(g => typeof g === "string")) throw new Error("Invalid gear record");
      b.gearSeen = o.gearSeen.slice();
    }
    return b;
  }
  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? validatedSave(JSON.parse(raw)) : memoryFallback || blank();
    } catch (e) { return memoryFallback || blank(); }
  }
  function save(s) {
    memoryFallback = s;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch (e) { /* storage unavailable */ }
  }

  let state = load();
  if (!state.gearSeen) state.gearSeen = unlockedGearIds();
  const queue = []; // events for UI: {type:'xp'|'badge'|'level', ...}

  function today() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function levelInfo(xp) {
    let idx = 0;
    for (let i = 0; i < LEVELS.length; i++) if (xp >= LEVELS[i].min) idx = i;
    const cur = LEVELS[idx], next = LEVELS[idx + 1];
    const into = xp - cur.min;
    const span = next ? next.min - cur.min : 1;
    return {
      level: idx + 1, name: cur.name, xp,
      nextName: next ? next.name : null,
      toNext: next ? next.min - xp : 0,
      pct: next ? Math.min(100, Math.round((into / span) * 100)) : 100,
      max: !next,
    };
  }

  function addXP(amount, label) {
    if (!amount) return;
    const before = levelInfo(state.xp).level;
    state.xp += amount;
    state.log.unshift({ t: Date.now(), label, xp: amount });
    state.log = state.log.slice(0, 60);
    const d = today();
    if (!state.days.includes(d)) state.days.push(d);
    queue.push({ type: "xp", amount, label });
    const after = levelInfo(state.xp);
    if (after.level > before) queue.push({ type: "level", info: after });
  }

  function streak() {
    if (!state.days.length) return 0;
    const set = new Set(state.days);
    let count = 0;
    const d = new Date();
    // streak can be "alive" if last activity was today or yesterday
    if (!set.has(fmt(d))) d.setDate(d.getDate() - 1);
    while (set.has(fmt(d))) { count++; d.setDate(d.getDate() - 1); }
    return count;
    function fmt(x) { return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); }
  }

  /* ---- Module progress ---- */
  function lessonsDone(mod) {
    const n = MODULES[mod].lessons; let c = 0;
    for (let i = 0; i < n; i++) if (state.lessons[mod + ":" + i]) c++;
    return c;
  }
  function quizPassed(mod) {
    const q = state.quizzes[mod];
    return !!(q && q.best / q.total >= PASS_RATIO);
  }
  function moduleProgress(mod) {
    const n = MODULES[mod].lessons;
    const steps = n + 1; // lessons + quiz
    const done = lessonsDone(mod) + (quizPassed(mod) ? 1 : 0);
    return { done, steps, pct: Math.round((done / steps) * 100), complete: done === steps, lessonsDone: lessonsDone(mod), quiz: state.quizzes[mod] || null };
  }
  function overall() {
    let done = 0, steps = 0;
    Object.keys(MODULES).forEach(m => { const p = moduleProgress(m); done += p.done; steps += p.steps; });
    steps += 1; if (state.boss && state.boss.won) done += 1; // the dragon is the final step
    return { done, steps, pct: Math.round((done / steps) * 100) };
  }

  /* ---- Badges ---- */
  function award(id) {
    if (state.badges[id]) return;
    const b = BADGES.find(x => x.id === id);
    if (!b) return;
    state.badges[id] = Date.now();
    queue.push({ type: "badge", badge: b });
    addXP(XP.badge, "Badge earned: " + b.name);
  }

  function evaluate() {
    // module completion bonuses
    Object.keys(MODULES).forEach(m => {
      if (moduleProgress(m).complete && !state.modules[m]) {
        state.modules[m] = Date.now();
        addXP(XP.module, "Module complete: " + MODULES[m].title);
      }
    });
    if (Object.keys(state.lessons).length >= 1) award("first-steps");
    if (state.modules.foundations) award("foundations");
    if (state.modules.tools) award("toolsmith");
    if (state.modules.ethics) award("guardian");
    if (state.activities["neuron"]) award("neuron-tuner");
    if (state.activities["prompt-builder"]) award("prompt-pro");
    if (state.activities["hallucination"]) award("fact-checker");
    if (state.activities["dilemmas"]) award("integrity");
    const qs = Object.values(state.quizzes);
    if (qs.some(q => q.best === q.total)) award("quiz-whiz");
    if (Object.keys(MODULES).every(m => state.quizzes[m] && state.quizzes[m].best === state.quizzes[m].total)) award("perfectionist");
    if (Object.keys(state.terms).length >= 10) award("word-nerd");
    if (streak() >= 3) award("streak-3");
    if (state.boss && state.boss.won) award("graduate");
    SECRETS.forEach(k => { if (state.secrets[k]) award("lore-" + k); });
    if (state.hard && state.hard.won) award("unbound");
    if (!state.champion && CORE_BADGES.every(b => state.badges[b.id])) {
      state.champion = Date.now();
      queue.push({ type: "champion" });
    }
    // newly unlocked Armory gear
    const fresh = unlockedGearIds().filter(g => !state.gearSeen.includes(g));
    if (fresh.length) {
      state.gearSeen = state.gearSeen.concat(fresh);
      queue.push({ type: "gear", items: fresh.map(g => { const [slot, v] = g.split("|"); return { slot, name: GEAR[slot].find(x => x.v === v).name }; }) });
    }
  }

  function gearUnlocked(req) {
    if (!req) return true;
    if (req.rank) return levelInfo(state.xp).level >= req.rank;
    if (req.mod) return moduleProgress(req.mod).complete;
    if (req.boss) return !!(state.boss && state.boss.won);
    if (req.hard) return !!(state.hard && state.hard.won);
    if (req.champion) return !!state.champion;
    if (req.badge) return !!state.badges[req.badge];
    if (req.secrets) return Object.keys(state.secrets || {}).length >= req.secrets;
    return false;
  }
  function reqText(req) {
    if (!req) return "Available from the start";
    if (req.rank) return "Reach rank " + req.rank + ": " + LEVELS[req.rank - 1].name;
    if (req.mod) return "Clear " + MODULES[req.mod].region;
    if (req.boss) return "Defeat Glitchmaw";
    if (req.hard) return "Defeat Glitchmaw Unbound";
    if (req.champion) return "Earn every badge";
    if (req.badge) return "Earn the " + BADGES.find(b => b.id === req.badge).name + " badge";
    if (req.secrets) return "Find " + req.secrets + " map secrets";
    return "";
  }
  function unlockedGearIds() {
    const out = [];
    Object.keys(GEAR).forEach(slot => GEAR[slot].forEach(g => { if (g.req && gearUnlocked(g.req)) out.push(slot + "|" + g.v); }));
    return out;
  }

  function commit() {
    evaluate();
    save(state);
    const events = queue.splice(0);
    document.dispatchEvent(new CustomEvent("progress:change", { detail: { events, state } }));
  }

  /* ---- Public actions ---- */
  function completeLesson(mod, idx, title) {
    const key = mod + ":" + idx;
    if (state.lessons[key]) return false;
    state.lessons[key] = Date.now();
    addXP(XP.lesson, "Lesson: " + (title || key));
    commit();
    return true;
  }
  function completeActivity(id, label) {
    if (state.activities[id]) return false;
    state.activities[id] = Date.now();
    addXP(XP.activity, "Activity: " + (label || id));
    commit();
    return true;
  }
  /* XP is only awarded for improving your best score, so retakes can't be farmed. */
  function recordQuiz(mod, correct, total) {
    const prev = state.quizzes[mod] || { best: 0, total, attempts: 0 };
    const gain = Math.max(0, correct - prev.best);
    const firstPerfect = correct === total && prev.best !== total;
    state.quizzes[mod] = { best: Math.max(prev.best, correct), total, attempts: prev.attempts + 1, last: correct };
    if (gain) addXP(gain * XP.quizCorrect, MODULES[mod].short + " quiz: +" + gain + " new correct");
    if (firstPerfect) addXP(XP.quizPerfect, MODULES[mod].short + " quiz: perfect score bonus");
    if (!state.days.includes(today())) state.days.push(today());
    commit();
    return { gain, firstPerfect };
  }
  function learnTerm(id, on) {
    if (on) {
      if (state.terms[id]) return;
      state.terms[id] = Date.now();
      addXP(XP.term, "Glossary term learned");
    } else {
      delete state.terms[id]; // un-marking never removes XP already earned
    }
    commit();
  }
  const allModulesDone = () => Object.keys(MODULES).every(m => moduleProgress(m).complete);
  function defeatDragon() {
    state.boss = Object.assign({ won: 0, attempts: 0 }, state.boss);
    if (!state.boss.won) { state.boss.won = Date.now(); addXP(XP.boss, "Defeated Glitchmaw the dragon!"); }
    commit();
  }
  function bossAttempt() { state.boss = Object.assign({ won: 0, attempts: 0 }, state.boss); state.boss.attempts++; save(state); }
  function hardAttempt() { state.hard = Object.assign({ won: 0, attempts: 0 }, state.hard); state.hard.attempts++; save(state); }
  function defeatHard() {
    state.hard = Object.assign({ won: 0, attempts: 0 }, state.hard);
    if (!state.hard.won) { state.hard.won = Date.now(); addXP(XP.boss, "Defeated Glitchmaw Unbound!"); }
    commit();
  }
  /* Healing elixirs: earned with 5 correct answers in a row, used in the Glitchmaw battles.
     A trial gives its elixir only once, so retaking a trial can't farm them. */
  const POTION_STREAK = 5, POTION_MAX = 3;
  function earnPotion(source) {
    state.potions = state.potions || 0;
    if (state.potions >= POTION_MAX) return false;
    state.potions++;
    queue.push({ type: "potion", source, count: state.potions });
    commit();
    return true;
  }
  function trialPotion(mod) {
    state.potionTrials = state.potionTrials || {};
    if (state.potionTrials[mod]) return "used";
    if (!earnPotion(MODULES[mod].region + " trial")) return "full";
    state.potionTrials[mod] = Date.now(); save(state);
    return "earned";
  }
  function usePotion() {
    if (!(state.potions > 0)) return false;
    state.potions--; save(state);
    document.dispatchEvent(new CustomEvent("progress:change", { detail: { events: [], state } }));
    return true;
  }
  /* Map secrets: returns true the first time a secret is found */
  function findSecret(id) {
    if (!SECRETS.includes(id) || state.secrets[id]) return false;
    state.secrets[id] = Date.now();
    commit();
    return true;
  }
  function setKnight(k) { state.knight = Object.assign({}, state.knight, k); save(state); document.dispatchEvent(new CustomEvent("knight:change")); }
  function setName(name) { state.name = String(name || "").slice(0, 60); save(state); }
  function reset() { state = blank(); memoryFallback = null; try { localStorage.removeItem(STORAGE_KEY); } catch (e) {} commit(); }
  function exportCode() { try { return btoa(unescape(encodeURIComponent(JSON.stringify(state)))); } catch (e) { return ""; } }
  function importCode(code) {
    try {
      const obj = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
      const candidate = validatedSave(obj);
      state = candidate;
      if (!state.gearSeen) state.gearSeen = unlockedGearIds();
      commit(); return true;
    } catch (e) { return false; }
  }

  window.Progress = {
    MODULES, BADGES, LEVELS, XP, PASS_RATIO,
    get: () => state,
    levelInfo: () => levelInfo(state.xp),
    moduleProgress, overall, streak,
    isLessonDone: (mod, i) => !!state.lessons[mod + ":" + i],
    isActivityDone: id => !!state.activities[id],
    isTermLearned: id => !!state.terms[id],
    completeLesson, completeActivity, recordQuiz, learnTerm, setName, setKnight, reset, exportCode, importCode,
    allModulesDone, defeatDragon, bossAttempt, defeatHard, hardAttempt,
    CORE_BADGES, SECRETS, GEAR, SLOT_NAMES, gearUnlocked, reqText, findSecret,
    isSecretFound: id => !!state.secrets[id],
    POTION_STREAK, POTION_MAX, earnPotion, trialPotion, usePotion,
    potions: () => state.potions || 0,
    trialPotionUsed: mod => !!(state.potionTrials || {})[mod],
    isChampion: () => !!state.champion,
    championPending: () => !!state.champion && !state.championSeen,
    markChampionSeen() { if (!state.championSeen) { state.championSeen = Date.now(); save(state); } },
  };
})();
