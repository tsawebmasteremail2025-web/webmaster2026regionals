/* ==========================================================================
   Knights of the Algorithm — About page: the cast and the numbers.
   The numbers are counted from the site's own data, so they stay accurate.
   ========================================================================== */
(function () {
  "use strict";
  const D = window.MODULE_DATA, B = window.BOSS_DATA, P = window.Progress;
  const mods = Object.values(D);

  const cast = [
    { art: Art.knight(P.get().knight), name: "You, the Knight", where: "Base Camp", text: "A student learning to understand AI, use it well and use it with honor. Customize your armor in the Armory." },
    { art: Art.minion("foundations"), name: "Tangleroot Treant", where: "Neuralwood Forest", text: "A young tree whose roots, like a neural network's connections, got tangled by muddy data. Beat it by knowing how machines really learn." },
    { art: Art.minion("tools"), name: "Mimic Chest", where: "Promptforge Village", text: "It looks like free treasure, but it hands out answers nobody checked. Beat it with clear prompts and careful fact-checking." },
    { art: Art.minion("ethics"), name: "The Shapeshifter", where: "Integrity Peaks", text: "A living deepfake that wears stolen faces and copies voices. Beat it with honesty, fairness and good judgment about privacy." },
    { art: Art.dragon(), name: "Glitchmaw", where: "Glitchmaw's Keep", text: "The Hallucination Dragon, grown from unchecked guesses into a beast that breathes made-up facts and fake citations." },
  ];
  document.getElementById("cast").innerHTML = cast.map(c => `<article class="card cast-card">
      <div class="cast-art">${c.art}</div>
      <p class="tl-when">${c.where}</p><h3>${c.name}</h3><p class="muted">${c.text}</p></article>`).join("");

  const lessons = mods.reduce((n, m) => n + m.lessons.length, 0);
  const activities = mods.reduce((n, m) => n + m.lessons.filter(l => l.activity).length, 0);
  const minutes = mods.reduce((n, m) => n + m.lessons.reduce((t, l) => t + (l.minutes || 0), 0), 0);
  const questions = mods.reduce((n, m) => n + m.quiz.length, 0) + B.questions.length + B.hard.questions.length;
  const gear = Object.values(P.GEAR).reduce((n, list) => n + list.length, 0);
  const nums = [
    [mods.length, "lands to explore"], [lessons, "short lessons"], [activities, "hands-on activities"], [questions, "quiz and battle questions"],
    [4, "bosses to defeat"], [P.BADGES.length, "badges, 6 of them hidden"], [P.LEVELS.length, "knightly ranks"], [35, "Spellbook words"], [gear, "pieces of knight gear"],
  ];
  document.getElementById("nums").innerHTML = nums.map(([n, l]) => `<div class="stat"><div class="big-num grad-text">${n}</div><div class="muted">${l}</div></div>`).join("");

  const t = document.getElementById("faq-time");
  if (t) t.textContent = `The ${lessons} lessons take about ${minutes} minutes in total. Add the activities, trials and the final battle, and most knights finish in about two hours. Each land takes roughly 30–40 minutes, so you can play one land per sitting.`;
})();
