/* ==========================================================================
   Pathwise AI — Original vector art library
   Every illustration on the site (knight, dragon, castle, landscapes, map
   props, badges) is hand-coded SVG drawn by the Pathwise team. Colors come
   from CSS custom properties, so the same art repaints itself for day and
   night themes.
   ========================================================================== */
(function () {
  "use strict";
  const INK = 'stroke="var(--ink-line)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  let uid = 0;
  const id = p => p + "-" + (++uid);

  /* ---------- Heraldic crests (drawn around 0,0, ~18px) ---------- */
  const CREST = {
    star:   '<path d="M0-9l2.6 5.6 6.1.7-4.5 4.2 1.2 6L0 4.5-5.4 7.5l1.2-6-4.5-4.2 6.1-.7z"/>',
    crown:  '<path d="M-8 5l-1.5-10 5 4.5L0-7l4.5 6.5 5-4.5L8 5z"/><rect x="-8" y="6" width="16" height="3" rx="1"/>',
    sun:    '<circle r="4.5"/><path d="M0-10v3M0 7v3M-10 0h3M7 0h3M-7-7l2 2M5 5l2 2M-7 7l2-2M5-5l2-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    tree:   '<path d="M0-10l7 9h-4l5 7H-8l5-7h-4z"/><rect x="-1.5" y="6" width="3" height="4"/>',
    moon:   '<path d="M3-9a9 9 0 1 0 6 13A7 7 0 0 1 3-9z"/>',
    cross:  '<path d="M-2.5-9h5v6.5H9v5H2.5V9h-5V2.5H-9v-5h6.5z"/>',
  };
  const ARMOR = {
    steel:  { a: "#c9d3de", b: "#93a1b2" },
    gold:   { a: "#f3cd6a", b: "#c8952c" },
    bronze: { a: "#d9a273", b: "#a8693f" },
    obsidian:{ a: "#6f7690", b: "#474d66" },
  };

  /* ---------- The knight ---------- */
  function knight(o = {}) {
    const k = Object.assign({ armor: "steel", cape: "#c23b3b", shield: "#2f5fd0", crest: "star", plume: null }, o);
    const ar = ARMOR[k.armor] || ARMOR.steel;
    const plume = k.plume || k.cape;
    return `<svg class="knight-svg" viewBox="0 0 100 140" aria-hidden="true" style="overflow:visible">
      <ellipse class="k-shadow" cx="50" cy="133" rx="27" ry="4.5" fill="rgba(0,0,0,.22)"/>
      <path d="M35 52 Q27 92 22 122 Q50 128 78 122 Q73 92 65 52 Z" fill="${k.cape}" ${INK}/>
      <path d="M30 104 Q50 110 70 104" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="3"/>
      <rect x="38" y="96" width="10" height="26" rx="3" fill="${ar.a}" ${INK}/>
      <rect x="52" y="96" width="10" height="26" rx="3" fill="${ar.a}" ${INK}/>
      <rect x="35" y="117" width="14" height="10" rx="3.5" fill="#5a3b24" ${INK}/>
      <rect x="51" y="117" width="14" height="10" rx="3.5" fill="#5a3b24" ${INK}/>
      <rect x="32" y="53" width="36" height="47" rx="11" fill="${ar.a}" ${INK}/>
      <path d="M38 57h24v39l-12 8-12-8z" fill="${k.shield}" ${INK}/>
      <g transform="translate(50 74) scale(.6)" fill="#ffe08a" color="#ffe08a">${CREST[k.crest] || ""}</g>
      <rect x="33" y="84" width="34" height="6" rx="2" fill="#6b4425" ${INK}/>
      <rect x="46" y="83" width="8" height="8" rx="1.5" fill="#f3cd6a" ${INK}/>
      <rect x="65" y="56" width="11" height="27" rx="5.5" fill="${ar.b}" ${INK}/>
      <g class="k-sword">
        <path d="M72.5 66V20l3-6 3 6v46z" fill="#eef3f8" ${INK}/>
        <path d="M75.5 22v42" stroke="rgba(0,0,0,.15)" stroke-width="1.5"/>
        <rect x="66" y="63" width="19" height="4.5" rx="2" fill="#f3cd6a" ${INK}/>
        <rect x="73" y="67" width="5" height="10" rx="1.5" fill="#6b4425" ${INK}/>
        <circle cx="75.5" cy="79" r="3" fill="#f3cd6a" ${INK}/>
        <circle cx="75.5" cy="72" r="5" fill="${ar.b}" ${INK}/>
      </g>
      <path d="M33 31Q33 17 50 17Q67 17 67 31V50Q50 57 33 50Z" fill="${ar.a}" ${INK}/>
      <path d="M50 17V53" stroke="${ar.b}" stroke-width="3"/>
      <rect x="37" y="33" width="26" height="4.5" rx="2.2" fill="#1e1a2e"/>
      <circle cx="42" cy="44" r="1.3" fill="#1e1a2e"/><circle cx="46" cy="46" r="1.3" fill="#1e1a2e"/>
      <circle cx="54" cy="46" r="1.3" fill="#1e1a2e"/><circle cx="58" cy="44" r="1.3" fill="#1e1a2e"/>
      <path class="k-plume" d="M49 18C51 5 66 1 80 10C71 9 63 11 58 21Z" fill="${plume}" ${INK}/>
      <g class="k-shield">
        <path d="M12 60H42V79Q42 97 27 105Q12 97 12 79Z" fill="${k.shield}" ${INK}/>
        <path d="M16 64H38V79Q38 94 27 100Q16 94 16 79Z" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"/>
        <g transform="translate(27 80)" fill="#ffe08a" color="#ffe08a">${CREST[k.crest] || ""}</g>
      </g>
    </svg>`;
  }

  /* ---------- The dragon: Glitchmaw ---------- */
  function dragon(o = {}) {
    const fid = id("fire");
    return `<svg class="dragon-svg" viewBox="0 0 240 170" aria-hidden="true" style="overflow:visible">
      <defs><linearGradient id="${fid}" x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stop-color="#fff3a8"/><stop offset=".45" stop-color="#ffb02e"/><stop offset="1" stop-color="#e8431f" stop-opacity=".1"/></linearGradient></defs>
      <ellipse cx="140" cy="160" rx="70" ry="7" fill="rgba(0,0,0,.22)"/>
      <path d="M128 76L150 8L166 40L188 18L194 58L218 48L186 100Z" fill="var(--dragon-wing-2)" ${INK}/>
      <path d="M176 118C204 126 224 106 228 80" fill="none" stroke="var(--ink-line)" stroke-width="17" stroke-linecap="round"/>
      <path d="M176 118C204 126 224 106 228 80" fill="none" stroke="var(--dragon)" stroke-width="12" stroke-linecap="round"/>
      <path d="M228 66L238 84L226 92L218 80Z" fill="var(--dragon)" ${INK}/>
      <path d="M150 128q14 0 18 18h-26q-2-12 8-18z" fill="var(--dragon)" ${INK}/>
      <path d="M144 146l-3 5M152 146l0 6M160 146l3 5" stroke="var(--ink-line)" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="138" cy="110" rx="50" ry="33" fill="var(--dragon)" ${INK}/>
      <ellipse cx="124" cy="118" rx="30" ry="19" fill="var(--dragon-belly)" ${INK}/>
      <path d="M104 112h40M102 120h42M106 128h34" stroke="rgba(0,0,0,.18)" stroke-width="2"/>
      <path d="M108 128q12 2 12 20H96q-2-14 12-20z" fill="var(--dragon)" ${INK}/>
      <path d="M98 148l-3 5M106 148v6M114 148l3 5" stroke="var(--ink-line)" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M150 80l6-10 4 11M166 84l7-9 3 12M178 92l8-7 1 12" fill="var(--dragon-belly)" ${INK}/>
      <path d="M118 98C100 86 92 70 92 52L110 50C110 66 118 80 130 90Z" fill="var(--dragon)" ${INK}/>
      <path d="M95 62l-8-4 8-3M98 74l-8-2 7-5" fill="var(--dragon-belly)" ${INK}/>
      <g class="d-head">
        <path d="M104 30L118 14L112 34Z" fill="var(--dragon-horn)" ${INK}/>
        <path d="M96 30L102 10L104 32Z" fill="var(--dragon-horn)" ${INK}/>
        <path d="M108 38C92 30 64 34 44 46C36 51 37 60 46 62L74 64C90 68 106 64 112 54C115 47 113 41 108 38Z" fill="var(--dragon)" ${INK}/>
        <path class="d-jaw" d="M48 62L76 64C86 66 96 64 102 60C96 72 80 76 62 74C52 73 46 68 48 62Z" fill="var(--dragon)" ${INK}/>
        <path d="M52 63l3 5 3-5M62 64l3 5 3-5M72 64l3 5 3-5" fill="#fff" stroke="var(--ink-line)" stroke-width="1.5" stroke-linejoin="round"/>
        <ellipse cx="84" cy="45" rx="8" ry="6.5" fill="#fff7c2" ${INK}/>
        <ellipse class="d-pupil" cx="83" cy="45" rx="2" ry="5" fill="#1e1a2e"/>
        <path d="M74 37L94 41" stroke="var(--ink-line)" stroke-width="4" stroke-linecap="round"/>
        <circle cx="50" cy="51" r="2" fill="var(--ink-line)"/>
        <path d="M66 34C72 26 80 26 86 30" fill="none" stroke="rgba(0,0,0,.15)" stroke-width="2"/>
      </g>
      <path d="M116 82L132 18L152 50L170 28L176 66L198 60L162 104Z" fill="var(--dragon-wing)" ${INK}/>
      <path d="M132 18L140 86M170 28L156 90M198 60L162 98" stroke="rgba(0,0,0,.2)" stroke-width="2.5"/>
      <g class="d-fire" opacity="0">
        <path d="M46 56C20 36 -10 44 -50 30C-28 52 -40 60 -70 66C-36 72 -28 82 -54 98C-14 86 16 82 46 64Z" fill="url(#${fid})"/>
        <path d="M44 58C24 50 4 54 -18 48C-6 60 -14 66 -30 70C-8 72 10 70 44 62Z" fill="#fff6c8" opacity=".85"/>
      </g>
    </svg>`;
  }

  /* ---------- Buildings & props (drawn at an origin; use transform) ---------- */
  function castle(o = {}) {
    const flag = o.flag || "var(--roof)";
    return `<g class="castle">
      <rect x="20" y="62" width="32" height="108" fill="var(--stone)" ${INK}/>
      <rect x="148" y="62" width="32" height="108" fill="var(--stone)" ${INK}/>
      <path d="M14 64L36 14L58 64Z" fill="var(--roof)" ${INK}/>
      <path d="M142 64L164 14L186 64Z" fill="var(--roof)" ${INK}/>
      <rect x="40" y="92" width="120" height="78" fill="var(--stone)" ${INK}/>
      <path d="M40 92v-10h12v10h12v-10h12v10h12v-10h12v10h12v-10h12v10h12v-10h12v10" fill="var(--stone)" ${INK}/>
      <rect x="72" y="40" width="56" height="130" fill="var(--stone)" ${INK}/>
      <path d="M72 40v-11h11v11h11v-11h12v11h11v-11h11v11" fill="var(--stone)" ${INK}/>
      <path d="M100 29V2" stroke="var(--ink-line)" stroke-width="2.5"/>
      <path class="flag" d="M100 3h22l-6 6 6 6h-22z" fill="${flag}" ${INK}/>
      <path d="M36 14V-6M164 14V-6" stroke="var(--ink-line)" stroke-width="2"/>
      <path class="flag" d="M36-5h14l-4 4 4 4H36zM164-5h14l-4 4 4 4h-14z" fill="${flag}" stroke="var(--ink-line)" stroke-width="1.5"/>
      <path d="M84 170v-34a16 16 0 0 1 32 0v34z" fill="#2a1d18" ${INK}/>
      <path d="M90 140v30M100 136v34M110 140v30M86 150h28M86 160h28" stroke="#6b5a4a" stroke-width="2"/>
      <path d="M93 70v-8a7 7 0 0 1 14 0v8z" fill="var(--window)" ${INK}/>
      <path d="M30 98v-7a6 6 0 0 1 12 0v7zM158 98v-7a6 6 0 0 1 12 0v7z" fill="var(--window)" ${INK}/>
      <path d="M52 120v-6a5 5 0 0 1 10 0v6zM138 120v-6a5 5 0 0 1 10 0v6z" fill="var(--window)" ${INK}/>
      <path d="M78 60h10M110 100h12M46 140h14M150 130h14M26 120h10M160 150h12" stroke="var(--stone-dark)" stroke-width="2"/>
    </g>`;
  }
  function tree(x, y, s = 1) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-6" width="8" height="22" rx="2" fill="var(--trunk)" ${INK}/>
      <circle cx="0" cy="-20" r="17" fill="var(--leaf)" ${INK}/><circle cx="-11" cy="-10" r="11" fill="var(--leaf)" ${INK}/><circle cx="11" cy="-10" r="11" fill="var(--leaf)" ${INK}/>
      <circle cx="-5" cy="-25" r="6" fill="var(--leaf-2)"/></g>`;
  }
  function pine(x, y, s = 1) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3.5" y="0" width="7" height="12" fill="var(--trunk)" ${INK}/>
      <path d="M0-46L16-18H8L22 2H-22L-8-18H-16Z" fill="var(--pine)" ${INK}/><path d="M0-40L-8-24" stroke="var(--leaf-2)" stroke-width="3" stroke-linecap="round"/></g>`;
  }
  function house(x, y, s = 1, roof = "var(--roof)") {
    return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-20" y="-24" width="40" height="28" fill="var(--wall)" ${INK}/>
      <path d="M-26-22L0-46L26-22Z" fill="${roof}" ${INK}/><rect x="-5" y="-12" width="10" height="16" rx="1" fill="#6b4425" ${INK}/>
      <rect x="-16" y="-17" width="8" height="8" fill="var(--window)" ${INK}/><rect x="8" y="-17" width="8" height="8" fill="var(--window)" ${INK}/></g>`;
  }
  function forge(x, y, s = 1) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <g class="smoke"><circle cx="14" cy="-62" r="6" fill="var(--smoke)"/><circle cx="20" cy="-74" r="8" fill="var(--smoke)"/><circle cx="12" cy="-88" r="9" fill="var(--smoke)"/></g>
      <rect x="8" y="-56" width="12" height="22" fill="var(--stone)" ${INK}/>
      <rect x="-26" y="-26" width="52" height="30" fill="var(--stone)" ${INK}/>
      <path d="M-32-24L0-44L32-24Z" fill="var(--roof-2)" ${INK}/>
      <path d="M-12 4v-14a12 12 0 0 1 24 0v14z" fill="#2a1d18" ${INK}/>
      <path class="forge-glow" d="M-8 4v-10a8 8 0 0 1 16 0v10z" fill="#ff9a3c"/>
      <path d="M30 4h20l-3-6h-14z M34-2v-6h12v6" fill="#55606e" ${INK}/></g>`;
  }
  function tent(x, y, s = 1) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 4L0-36L30 4Z" fill="var(--roof)" ${INK}/><path d="M0-36L-8 4h16z" fill="#2a1d18" ${INK}/>
      <path d="M0-36v-12" stroke="var(--ink-line)" stroke-width="2.5"/><path d="M0-48h12l-3 3 3 3H0" fill="#f3cd6a" stroke="var(--ink-line)" stroke-width="1.5"/>
      <g transform="translate(46 0)"><path d="M-10 4l20-6M-10-2l20 6" stroke="#6b4425" stroke-width="4" stroke-linecap="round"/>
      <path class="campfire" d="M0-20C6-12 8-6 4 0H-4C-8-6-4-12 0-20Z" fill="#ffb02e" stroke="#e8431f" stroke-width="2"/></g></g>`;
  }
  function mountain(x, y, w, h, fill = "var(--mountain)") {
    const cap = h * .28;
    return `<g transform="translate(${x} ${y})"><path d="M${-w / 2} 0L0 ${-h}L${w / 2} 0Z" fill="${fill}" ${INK}/>
      <path d="M${-w * .14} ${-h + cap}L0 ${-h}L${w * .14} ${-h + cap}L${w * .05} ${-h + cap * .8}L0 ${-h + cap * 1.1}L${-w * .06} ${-h + cap * .8}Z" fill="var(--snow)" ${INK}/>
      <path d="M0 ${-h}L${w / 2} 0H${w * .1}Z" fill="rgba(0,0,0,.13)"/></g>`;
  }
  function cloud(x, y, s = 1) {
    return `<g class="cloud" transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="46" ry="16" fill="var(--cloud)"/><circle cx="-16" cy="-10" r="18" fill="var(--cloud)"/><circle cx="12" cy="-16" r="22" fill="var(--cloud)"/></g>`;
  }

  /* ---------- Landscape scenes (banners) ---------- */
  function sky(W, H) {
    const g = id("sky");
    let stars = "";
    for (let i = 0; i < 60; i++) {
      const x = (i * 263.7) % W, y = (i * 97.3) % (H * .55), r = (i % 5 === 0) ? 2 : 1.1;
      stars += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r}" style="animation-delay:${(i % 7) * .4}s"/>`;
    }
    return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky-1)"/><stop offset="1" style="stop-color:var(--sky-2)"/></linearGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#${g})"/>
      <g class="stars" fill="#fff">${stars}</g>
      <g class="sun"><circle cx="${W * .82}" cy="${H * .22}" r="${H * .16}" fill="#ffe680" opacity=".35"/><circle cx="${W * .82}" cy="${H * .22}" r="${H * .1}" fill="#ffd34d"/></g>
      <g class="moon"><circle cx="${W * .82}" cy="${H * .2}" r="${H * .085}" fill="#f4f1dc"/><circle cx="${W * .82 + H * .04}" cy="${H * .2 - H * .02}" r="${H * .075}" fill="var(--sky-1)"/></g>`;
  }
  function hills(W, H, layer) {
    const y = { 3: .62, 2: .72, 1: .84 }[layer];
    const amp = { 3: 30, 2: 26, 1: 18 }[layer];
    let d = `M0 ${H}V${H * y}`;
    const n = 6;
    for (let i = 0; i < n; i++) {
      const x1 = (W / n) * (i + .5), x2 = (W / n) * (i + 1);
      d += `Q${x1} ${H * y - amp * (i % 2 ? 1 : -.6)} ${x2} ${H * y}`;
    }
    d += `V${H}Z`;
    return `<path d="${d}" fill="var(--hill-${layer})"/>`;
  }
  function fireflies(W, H, n = 14) {
    let s = '<g class="fireflies">';
    for (let i = 0; i < n; i++) s += `<circle cx="${(i * 137) % W}" cy="${H * .6 + (i * 53) % (H * .35)}" r="2.6" style="animation-delay:${(i % 6) * .7}s"/>`;
    return s + "</g>";
  }

  /* kind: hero | foundations | tools | ethics | keep | plain */
  function scene(kind = "plain", o = {}) {
    const W = 1600, H = o.h || 520;
    let fg = "", mid = "";
    const knightAt = (x, s) => `<g transform="translate(${x} ${H * .9 - 140 * s}) scale(${s})" class="scene-knight">${knight(Object.assign({}, o.knight)).replace(/<svg[^>]*>|<\/svg>/g, "")}</g>`;
    if (kind === "hero") {
      mid = mountain(980, H * .64, 360, 210, "var(--far)") + mountain(1220, H * .64, 300, 170, "var(--far)") +
        `<g transform="translate(1180 ${H * .6 - 175}) scale(.95)">${castle()}</g>` +
        `<g class="scene-dragon-fly"><g transform="translate(1250 ${H * .12}) scale(.42)">${dragon().replace(/<svg[^>]*>|<\/svg>/g, "")}</g></g>`;
      fg = pine(40, H * .78, 1.7) + tree(140, H * .8, 1.7) + tree(250, H * .86, 1.25) + pine(1530, H * .84, 1.9) + pine(1440, H * .9, 1.4) + tree(1350, H * .94, 1.3) + house(860, H * .78, 1.1) + house(940, H * .77, .9, "var(--roof-2)") +
        `<path d="M300 ${H}C420 ${H * .9} 520 ${H * .86} 760 ${H * .8}C900 ${H * .76} 1040 ${H * .74} 1150 ${H * .7}" fill="none" stroke="var(--path)" stroke-width="26" stroke-linecap="round"/>` +
        knightAt(560, .95);
    } else if (kind === "foundations") {
      mid = pine(120, H * .7, 1.5) + pine(260, H * .68, 1.8) + tree(420, H * .72, 1.5) + pine(1180, H * .7, 1.7) + tree(1320, H * .72, 1.6) + pine(1480, H * .7, 1.9);
      fg = tree(60, H * .92, 1.8) + pine(1540, H * .95, 1.6) + tree(1400, H * .94, 1.3) + knightAt(240, .8);
    } else if (kind === "tools") {
      mid = house(300, H * .73, 1.6) + house(470, H * .71, 1.3, "var(--roof-2)") + `<g>${forge(1150, H * .74, 1.7)}</g>` + house(1380, H * .72, 1.5) + tree(1520, H * .74, 1.4);
      fg = tree(70, H * .94, 1.5) + knightAt(240, .8);
    } else if (kind === "ethics") {
      mid = mountain(250, H * .74, 520, 300) + mountain(620, H * .74, 420, 230, "var(--far)") + mountain(1150, H * .74, 560, 330) + mountain(1450, H * .74, 380, 220, "var(--far)");
      fg = pine(1500, H * .95, 1.4) + knightAt(240, .8);
    } else if (kind === "keep") {
      mid = mountain(300, H * .7, 420, 200, "var(--far)") + `<g transform="translate(980 ${H * .66 - 175}) scale(1.05)">${castle({ flag: "#7a1f2b" })}</g>` +
        `<g class="scene-dragon-fly"><g transform="translate(640 ${H * .2}) scale(.5)">${dragon().replace(/<svg[^>]*>|<\/svg>/g, "")}</g></g>`;
      fg = pine(80, H * .94, 1.6) + knightAt(260, .8);
    }
    const clouds = cloud(260, H * .2, 1.2) + cloud(700, H * .12, .9) + cloud(1100, H * .26, 1);
    return `<svg class="scene" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      ${sky(W, H)}<g class="clouds">${clouds}</g>${hills(W, H, 3)}${mid}${hills(W, H, 2)}${hills(W, H, 1)}${fg}${fireflies(W, H)}</svg>`;
  }

  /* ---------- Heraldic badge art ---------- */
  const GLYPH = {
    spark: '<path d="M32 17l3.6 9.4L45 30l-9.4 3.6L32 43l-3.6-9.4L19 30l9.4-3.6z"/>',
    neuron: '<circle cx="33" cy="31" r="5"/><circle cx="21" cy="22" r="3"/><circle cx="21" cy="40" r="3"/><circle cx="44" cy="31" r="3"/><path d="M23.5 23.5l6 5M23.5 38.5l6-5M38 31h3" stroke="#fff" stroke-width="2.5" fill="none"/>',
    cube: '<path d="M32 18l11 6.5v13L32 44l-11-6.5v-13z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M21 24.5l11 6.5 11-6.5M32 31v13" fill="none" stroke="#fff" stroke-width="3"/>',
    wand: '<path d="M33 18l-2 20h4z" /><rect x="25" y="37" width="14" height="4" rx="2"/><rect x="30.5" y="41" width="3" height="6" rx="1"/>',
    lens: '<circle cx="30" cy="29" r="8.5" fill="none" stroke="#fff" stroke-width="3.5"/><path d="M36.5 35.5l7 7" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
    tool: '<path d="M22 42l12-12" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M30 20h14v8l-5 4h-4l-5-4z"/>',
    scale: '<path d="M32 18v24M24 43h16M21 23h22" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M21 23l-4.5 9h9zM43 23l-4.5 9h9z"/>',
    shield: '<path d="M32 17l11 4.5v8c0 7-4.8 12.4-11 14.5-6.2-2.1-11-7.5-11-14.5v-8z"/>',
    star: '<path d="M32 17l4.3 8.8 9.7 1.4-7 6.8 1.7 9.6-8.7-4.6-8.7 4.6 1.7-9.6-7-6.8 9.7-1.4z"/>',
    crown: '<path d="M20 40l-1.5-15 8 6.5 5.5-10 5.5 10 8-6.5L44 40z"/><rect x="20" y="41" width="24" height="4" rx="2"/>',
    book: '<path d="M19 21h10a3 3 0 0 1 3 3v20a3 3 0 0 0-3-3H19zM45 21H35a3 3 0 0 0-3 3v20a3 3 0 0 1 3-3h10z"/>',
    flame: '<path d="M32 16c1 7 9 10 9 18a9 9 0 0 1-18 0c0-5 3-7 4-11 1 3 2 4 4 5 1-4 0-8 1-12z"/>',
    dragon: '<path d="M18 36c4-10 14-14 24-10l4-6 1 8c3 2 4 6 2 9l-6-2c-3 4-9 6-15 5l-4 5-1-6c-3 0-5-1-5-3z"/><circle cx="41" cy="29" r="1.6" fill="currentColor"/>',
  };
  function badge(b) {
    const g = id("bg-" + b.id);
    return `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl(${b.hue} 70% 58%)"/><stop offset="1" stop-color="hsl(${b.hue} 65% 38%)"/></linearGradient></defs>
      <path d="M32 3L56 11V30C56 45 46 56 32 61C18 56 8 45 8 30V11Z" fill="#f3cd6a" stroke="#6b4a10" stroke-width="2"/>
      <path d="M32 8L51 14.5V30C51 42 43 51 32 55.5C21 51 13 42 13 30V14.5Z" fill="url(#${g})"/>
      <path d="M32 8L51 14.5V22C40 20 24 20 13 22V14.5Z" fill="rgba(255,255,255,.18)"/>
      <g fill="#fff" style="color:hsl(${b.hue} 60% 35%)">${GLYPH[b.icon] || ""}</g></svg>`;
  }

  function logo() {
    return `<svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 2L36 7V19C36 29 29 36 20 39C11 36 4 29 4 19V7Z" fill="#f3cd6a" stroke="#6b4a10" stroke-width="1.5"/>
      <path d="M20 5.5L33 9.6V19C33 27 27.5 32.6 20 35.4C12.5 32.6 7 27 7 19V9.6Z" fill="#2f5fd0"/>
      <path d="M11 27C15 25 16 21 20 20S26 15 29 12" fill="none" stroke="#f6e6b8" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="1 4.2"/>
      <path d="M25.5 8.5l3.5 3.5-3.5 3.5" fill="none" stroke="#f3cd6a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }

  window.Art = { knight, dragon, castle, tree, pine, house, forge, tent, mountain, cloud, scene, badge, logo, CREST, ARMOR, INK };
})();
