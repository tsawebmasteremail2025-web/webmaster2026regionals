# Knights of the Algorithm: AI Learning Portal

**TSA High School Webmaster 2027 · Theme: Artificial Intelligence (AI) learning portal**

Knights of the Algorithm is an interactive, gamified portal that teaches high school students (grades 9–12) how AI works, how to use AI tools effectively, and how to use AI ethically in school.

It is told as a quest. The student plays a knight who travels through three lands (Neuralwood Forest, Promptforge Village and Integrity Peaks), passes each land's trial, and then storms Glitchmaw's Keep to defeat **Glitchmaw, the Hallucination Dragon** in a final quiz battle. The site has a day theme and a night theme, and all art is original pixel art drawn in code.

## Required elements → where they are

| Requirement | Implementation |
|---|---|
| Educational module: fundamental AI concepts | `module.html?m=foundations`: 4 lessons + 3 labs (learning-type sorter, neuron tuner, "be the language model") + quiz |
| Educational module: practical AI tools/techniques | `module.html?m=tools`: 4 lessons + Prompt Builder Lab + Spot the Hallucination + quiz |
| Educational module: ethical AI usage | `module.html?m=ethics`: 4 lessons + Integrity Dilemmas + quiz |
| Gamification | XP, 8 knight ranks, 20 pixel-art heraldic badges (6 hidden map secrets with story scrolls), rank-up ceremony, campfire streaks, Armory gear unlocked by rank and land, Spellbook word checks, mini-boss trials (Tangleroot Treant, Mimic Chest, Shapeshifter; no hearts), healing elixirs for 5-in-a-row streaks, Champion celebration, boss battle plus the harder Glitchmaw Unbound (15 hits, 2 hearts, 20 s timer), Certificate of Knighthood |
| Progress tracking | `learn.html`: illustrated Quest Map with the knight's position on the road · `dashboard.html` (My Journey): rank, XP, per-land progress, Hall of Badges, quest log, export/import |
| Final challenge | `dragon.html`: unlocks when all three lands are cleared. 10 hits beat the dragon, 3 hearts to lose. Winning gives +200 XP, the Dragonslayer badge and the certificate. Includes a no-reward practice battle. |

## Pages
`index.html` · `learn.html` (Quest Map) · `module.html` · `dragon.html` · `dashboard.html` · `glossary.html` · `about.html` · `references.html`

## Tech
Hand-written HTML5, CSS3 and vanilla JavaScript. No frameworks, libraries or templates. Progress is stored in `localStorage`. No accounts, cookies or tracking.

```
css/styles.css        "Quest" design system (day/night tokens, plaques, scenes, battle, animations)
js/art.js             original pixel art: knight, dragon, castle, scenery, badges, scenes
js/map.js             interactive Quest Map
js/battle.js          Glitchmaw boss battle
js/progress.js        XP / rank / badge / streak / knight / boss engine
js/app.js             header, footer, day/night, sound effects (Web Audio), toasts, rank-up modal, confetti
js/modules-data.js    all lesson + quiz content
js/activities.js      the 6 interactive labs
js/module.js          lesson/quiz player
js/dashboard.js       dashboard
js/glossary.js        searchable glossary (Spellbook)
js/about.js           About page cast and live numbers
js/cards.js           land cards
assets/fonts/         local digits font and its license
assets/favicon.svg    site icon
docs/                 original signed checklist and AI reflection PDFs
```

## Run locally
For reliable progress saving across pages, serve the folder over HTTP (or use your hosted URL):

```bash
python3 -m http.server 8000
```

## Hosting
Works on GitHub Pages as is (Settings → Pages → deploy from this branch, root folder).
