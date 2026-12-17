/* ==========================================================================
   Knights of the Algorithm — Original pixel-art library
   Every sprite on the site (knight, dragon, castle, scenery, badges) is
   original pixel art, drawn by the team as text grids and code, then turned
   into crisp SVG squares at runtime. No image files, sprite sheets or game
   assets are used. Colors come from CSS custom properties, so every sprite
   repaints itself for the day and night themes, and the knight's armor uses
   classic palette swapping.
   ========================================================================== */
(function () {
  "use strict";
  const INK = "#22172a";                        // sprite outline color
  let uid = 0;
  const id = p => p + "-" + (++uid);
  const dk = (c, p = 30) => `color-mix(in srgb, ${c}, #160d1e ${p}%)`;
  const lt = (c, p = 35) => `color-mix(in srgb, ${c}, #ffffff ${p}%)`;
  const SVG_ATTR = 'shape-rendering="crispEdges"';

  /* ---------- Pixel engine ---------- */
  // A palette value is a color string or { c: color, cls: "class-name" }.
  function paint(v) {
    const c = typeof v === "object" ? v.c : v;
    const cls = typeof v === "object" && v.cls ? ` class="${v.cls}"` : "";
    return (/^(#|rgb|hsl)/.test(c) ? `fill="${c}"` : `style="fill:${c}"`) + cls;
  }
  // Turn text rows into merged <rect> runs. "." or " " = transparent.
  function px(rows, pal, u = 1, ox = 0, oy = 0) {
    let s = "";
    const ov = u * .06;
    for (let y = 0; y < rows.length; y++) {
      const row = rows[y];
      let x = 0;
      while (x < row.length) {
        const ch = row[x];
        if (!pal[ch]) { x++; continue; }
        let e = x + 1;
        while (e < row.length && row[e] === ch) e++;
        // a hair of overlap hides anti-aliasing seams between rows when scaled
        s += `<rect x="${+(ox + x * u).toFixed(2)}" y="${+(oy + y * u).toFixed(2)}" width="${+((e - x) * u + ov).toFixed(2)}" height="${+(u + ov).toFixed(2)}" ${paint(pal[ch])}/>`;
        x = e;
      }
    }
    return s;
  }

  // A small raster canvas for drawing bigger sprites from shapes.
  class Grid {
    constructor(w, h) { this.w = w; this.h = h; this.a = new Array(w * h).fill(""); }
    ok(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h; }
    get(x, y) { return this.ok(x, y) ? this.a[y * this.w + x] : ""; }
    set(x, y, k) { if (this.ok(x, y)) this.a[y * this.w + x] = k; return this; }
    rect(x, y, w, h, k) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) this.set(i, j, k); return this; }
    ell(cx, cy, rx, ry, k) {
      for (let j = Math.floor(cy - ry - 1); j <= cy + ry + 1; j++)
        for (let i = Math.floor(cx - rx - 1); i <= cx + rx + 1; i++) {
          const dx = (i + .5 - cx) / rx, dy = (j + .5 - cy) / ry;
          if (dx * dx + dy * dy <= 1) this.set(i, j, k);
        }
      return this;
    }
    poly(pts, k) {
      const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
      for (let j = Math.floor(Math.min(...ys)); j <= Math.max(...ys); j++)
        for (let i = Math.floor(Math.min(...xs)); i <= Math.max(...xs); i++) {
          const px_ = i + .5, py = j + .5;
          let inside = false;
          for (let a = 0, b = pts.length - 1; a < pts.length; b = a++) {
            const [xa, ya] = pts[a], [xb, yb] = pts[b];
            if ((ya > py) !== (yb > py) && px_ < (xb - xa) * (py - ya) / (yb - ya) + xa) inside = !inside;
          }
          if (inside) this.set(i, j, k);
        }
      return this;
    }
    line(x0, y0, x1, y1, k, r = 0) {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2 || 1;
      for (let t = 0; t <= n; t++) {
        const x = Math.round(x0 + (x1 - x0) * t / n), y = Math.round(y0 + (y1 - y0) * t / n);
        if (r) this.rect(x - r, y - r, r * 2 + 1, r * 2 + 1, k); else this.set(x, y, k);
      }
      return this;
    }
    stamp(rows, x, y) { rows.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== "." && ch !== " ") this.set(x + i, y + j, ch); })); return this; }
    // Rim shading: cells of `from` whose neighbour (dx,dy) is empty become `to`.
    rim(from, to, dx, dy) {
      const hits = [];
      for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++)
        if (from.includes(this.get(x, y)) && !this.get(x + dx, y + dy)) hits.push([x, y]);
      hits.forEach(([x, y]) => this.set(x, y, to));
      return this;
    }
    outline(k = "o") {
      const hits = [];
      for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++)
        if (!this.get(x, y) && (this.get(x + 1, y) || this.get(x - 1, y) || this.get(x, y + 1) || this.get(x, y - 1))) hits.push([x, y]);
      hits.forEach(([x, y]) => this.set(x, y, k));
      return this;
    }
    rows() { const r = []; for (let y = 0; y < this.h; y++) r.push(this.a.slice(y * this.w, y * this.w + this.w).map(c => c || ".").join("")); return r; }
    svg(pal, u = 1, ox = 0, oy = 0) { return px(this.rows(), pal, u, ox, oy); }
  }

  /* ---------- Heraldic crests (5x5) for the knight's shield ---------- */
  const CREST = {
    star:  ["..Y..", ".YYY.", "YYYYY", ".YYY.", ".Y.Y."],
    crown: ["Y.Y.Y", "YYYYY", "YyYyY", "YYYYY", "....."],
    sun:   ["Y.Y.Y", ".YYY.", "YYYYY", ".YYY.", "Y.Y.Y"],
    tree:  ["..Y..", ".YYY.", "YYYYY", "..Y..", "..Y.."],
    moon:  [".YYY.", "YY...", "YY...", "YY...", ".YYY."],
    cross: ["..Y..", "..Y..", "YYYYY", "..Y..", "..Y.."],
    book:  ["YY.YY", "YYyYY", "YYyYY", "YYyYY", "..y.."],
    flame: ["..Y..", ".YY..", ".YYY.", "YYyYY", ".YYY."],
    dragon:["Y..Y.", "YYYYY", ".YyYY", "YYYY.", "Y.Y.."],
  };
  // Armor palettes (palette swapping). a/b are used by the Armory swatches.
  const ARMOR = {
    steel:    { a: "#c9d3de", b: "#8e9cae", h: "#f4f8fc", d: "#5a6578" },
    gold:     { a: "#f3cd6a", b: "#c8952c", h: "#fff3c4", d: "#85560f" },
    bronze:   { a: "#d9a273", b: "#a8693f", h: "#f6d6b6", d: "#68391d" },
    obsidian: { a: "#6f7690", b: "#474d66", h: "#a8b0cc", d: "#262a3b" },
    verdant:  { a: "#6fbf73", b: "#3f8a4f", h: "#c4f0b8", d: "#1f4f2e" },
    ember:    { a: "#f08a4b", b: "#b8502a", h: "#ffd0a8", d: "#6e2a14" },
    royal:    { a: "#d84a4a", b: "#9a2632", h: "#ffd27a", d: "#561421" },
    starlight:{ a: "#e9ecff", b: "#a9b2ee", h: "#ffffff", d: "#5a62b8" },
    dragonscale:{ a: "#3fb59a", b: "#23786a", h: "#ffe08a", d: "#123f3a" },
  };

  /* ---------- The knight (25 x 35 pixels, drawn at 4 units = 100 x 140) ---------- */
  const K_CAPE = [
    "..ooooooooooooo..",
    ".oCCCCCCCCCCCCCo.",
    ".oCCCCCCCCCCCCCo.",
    "oCCCCCCCCCCCCCCCo",
    "oCcCCCCCCCCCCCcCo",
    "oCcCCCCCCCCCCCcCo",
    "oCcCCCCCCCCCCCcCo",
    "oCcCCCCCCCCCCCcCo",
    "oCcCCCCCCCCCCCcCo",
    "oCcCCCCCCCCCCCcCo",
    "oCcCCCCCCCCCCCcCo",
    "oCcCCCCCCCCCCCcCo",
    "oCccCCCCCCCCCccCo",
    "occcCCCCCCCCCccco",
    "occcCcCCCCCcCccco",
    "oocccocCCCcoccooo",
    "..ooo.ooooo.ooo..",
  ];
  const K_BODY = [
    "...........ooo",
    "..........oPPPo",
    ".........oPPpPo",
    ".........oPpPPo",
    "........ooooooooo",
    ".......oAAAAhAAAAo",
    "......oAAAAAhAAAAao",
    "......oAAAAAhAAAAao",
    "......oVVVVVVVVVVVo",
    "......oAAVAAhAAVAao",
    "......oaAAAAhAAAaao",
    ".......oaaaahaaaao",
    "....oooo.odddddo.oooo",
    "...ohAAAoAAAhAAAoAhAAo",
    "...oAAAaoAAAhAAAoAAAao",
    "...oaaaaoAAAhAAAoaaaao",
    "....oAaoAAAAhAAAAoaAo",
    "....oAaoAAAAhAAAAoaAo",
    "....oaaoBBBBGBBBBoaao",
    "......oaAAAAhAAAAao",
    "......oaaaaaoaaaaao",
    ".......oAhAo.oAhAo",
    ".......oAhAo.oAhAo",
    ".......oaAao.oaAao",
    ".......oAhAo.oAhAo",
    ".......oAhAo.oAhAo",
    "......oBBBBo.oBBBBo",
    ".....oBBBBbo.oBBBBbo",
    ".....oooooo...oooooo",
  ];
  const K_SWORD = [
    ".....................o",
    "....................oEo",
    "....................oEeo",
    "....................oEeo",
    "....................oEeo",
    "....................oEeo",
    "....................oEeo",
    "....................oEeo",
    "....................oEeo",
    "....................oEeo",
    "....................oEeo",
    "....................oEeo",
    "....................oEeo",
    "....................oEeo",
    "....................oEeo",
    "....................oEeo",
    "....................oEeo",
    "....................oEeo",
    "...................oGGGGo",
    "...................oggggo",
    "...................oAAhAo",
    "...................oaAAao",
    "....................oBBo",
    "....................oGGo",
    ".....................oo",
  ];
  const K_SHIELD = [
    "ooooooooooo",
    "oGGGGGGGGGo",
    "oGLLSSSSSGo",
    "oGLSSSSSSGo",
    "oGSSSSSSSGo",
    "oGSSSSSSSGo",
    "oGSSSSSSSGo",
    "oGSSSSSSsGo",
    "oGsSSSSSsGo",
    ".oGsSSSsGo.",
    ".oGssSssGo.",
    "..oGsssGo..",
    "...oGGGo...",
    "....ooo....",
  ];
  function knight(o = {}) {
    const k = Object.assign({ armor: "steel", cape: "#c23b3b", shield: "#2f5fd0", crest: "star", plume: null }, o);
    const ar = ARMOR[k.armor] || ARMOR.steel;
    const plume = k.plume && k.plume !== "cape" ? k.plume : k.cape;
    const pal = {
      o: INK, A: ar.a, a: ar.b, h: ar.h, d: ar.d, V: "#141020",
      P: plume, p: dk(plume, 35), C: k.cape, c: dk(k.cape, 30),
      B: "#6b4425", b: "#4a2c17", G: "#f3cd6a", g: "#b8862a", E: "#f4f8fc", e: "#a7b4c5",
      S: k.shield, s: dk(k.shield, 28), L: lt(k.shield, 35), Y: "#ffe08a", y: "#d9a93a",
    };
    const U = 4;
    return `<svg class="knight-svg" viewBox="0 0 100 140" ${SVG_ATTR} aria-hidden="true" style="overflow:visible">
      <g class="k-shadow" fill="rgba(0,0,0,.22)"><rect x="16" y="132" width="68" height="4"/><rect x="24" y="136" width="52" height="4"/></g>
      <g class="k-cape">${px(K_CAPE, pal, U, 4 * U, 17 * U)}</g>
      <g class="k-body">${px(K_BODY, pal, U, 0, 5 * U)}</g>
      <g class="k-sword">${px(K_SWORD, pal, U, 0, 2 * U)}</g>
      <g class="k-shield">${px(K_SHIELD, pal, U, 0, 17 * U)}${px(CREST[k.crest] || [], pal, U, 3 * U, 20 * U)}</g>
    </svg>`;
  }

  /* ---------- The dragon: Glitchmaw (60 x 44 pixels at 4 units) ---------- */
  const DRAGON_PAL = {
    o: INK, D: "var(--dragon)", d: dk("var(--dragon)", 30), L: lt("var(--dragon)", 22),
    b: "var(--dragon-belly)", B: dk("var(--dragon-belly)", 22),
    w: "var(--dragon-wing)", x: dk("var(--dragon-wing)", 22), W: "var(--dragon-wing-2)", X: dk("var(--dragon-wing-2)", 30),
    H: "var(--dragon-horn)", h: dk("var(--dragon-horn)", 28), T: "#fffbe8", Y: "#fff7c2", K: "#1d1626", R: "#5a1020",
  };
  function dragonLayers() {
    const W = 60, H = 44;
    // back wing
    const wb = new Grid(W, H).poly([[36, 23], [41, 1], [46, 9], [52, 3], [54, 14], [59, 12], [50, 28], [40, 27]], "W");
    wb.line(37, 22, 41, 2, "X").line(38, 23, 52, 4, "X").line(40, 25, 59, 12, "X").outline();
    // tail
    const tl = new Grid(W, H);
    [[44, 33, 4], [48, 34, 3.6], [52, 33, 3.2], [55, 30, 2.8], [57, 26, 2.4], [57, 22, 2], [56, 19, 1.6]].forEach(([x, y, r]) => tl.ell(x, y, r, r, "D"));
    tl.poly([[54, 18], [56, 11], [59, 17]], "H");
    tl.rim(["D"], "d", 0, 1).outline();
    // back leg
    const lb = new Grid(W, H).rect(42, 33, 6, 7, "d").rect(40, 39, 9, 3, "d");
    lb.set(40, 42, "T").set(43, 42, "T").set(46, 42, "T").outline();
    // body + neck
    const bd = new Grid(W, H).ell(36, 31, 13, 9, "D");
    bd.poly([[22, 32], [30, 23], [27, 15], [21, 11], [15, 13], [17, 21], [19, 30]], "D");
    bd.rim(["D"], "d", 0, 1).rim(["D"], "L", 0, -1);
    bd.ell(30, 34, 8.5, 5, "b").poly([[18, 29], [21, 21], [19, 15], [16, 16], [17, 22]], "b");
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (bd.get(x, y) === "b" && y % 2 === 0) bd.set(x, y, "B");
    [[27, 15], [31, 19], [35, 22], [40, 22], [45, 23]].forEach(([x, y]) => bd.poly([[x - 2, y + 1], [x + 1, y - 3], [x + 2, y + 1]], "H"));
    bd.outline();
    // front leg
    const lf = new Grid(W, H).rect(24, 34, 6, 6, "D").rect(21, 39, 10, 3, "D").rim(["D"], "d", 1, 0);
    lf.set(21, 42, "T").set(24, 42, "T").set(27, 42, "T").outline();
    // head (skull, horns, eye) and jaw
    const hd = new Grid(W, H);
    hd.poly([[15, 8], [19, 0], [20, 8]], "H").poly([[19, 9], [25, 3], [23, 10]], "H").rim(["H"], "h", 1, 0);
    hd.poly([[1, 11], [6, 7], [14, 5], [21, 6], [24, 11], [23, 16], [17, 18], [2, 16]], "D");
    hd.rim(["D"], "L", 0, -1).rim(["D"], "d", 0, 1);
    hd.stamp(["ooooo", "oYYYo", ".YKY.", "..o.."], 11, 8);
    hd.set(4, 11, "o").set(5, 11, "o");
    hd.outline();
    hd.set(4, 17, "T").set(7, 17, "T").set(10, 17, "T").set(13, 17, "T");
    const jw = new Grid(W, H).poly([[3, 17], [17, 17], [21, 15], [20, 19], [14, 21], [5, 20]], "D");
    jw.rim(["D"], "b", 0, 1).outline().set(6, 16, "T").set(9, 16, "T").set(12, 16, "T");
    // front wing
    const wf = new Grid(W, H).poly([[31, 25], [30, 0], [36, 8], [43, 1], [46, 12], [54, 9], [45, 26], [36, 28]], "w");
    wf.line(32, 24, 30, 1, "x").line(33, 24, 43, 2, "x").line(35, 26, 54, 9, "x").rim(["w"], "x", 0, 1).outline();
    return { wb, tl, lb, bd, lf, hd, jw, wf };
  }
  function fire() {
    const g = new Grid(42, 22);
    for (let x = 0; x < 42; x++) {
      const t = x / 41;                                 // 0 = far tip, 1 = mouth
      const half = 1.5 + 9 * Math.sin(Math.PI * Math.min(1, (1 - t) * 1.25)) * (0.55 + 0.45 * t);
      const wob = ((x * 7) % 5) - 2;
      for (let y = 0; y < 22; y++) {
        const d = Math.abs(y - 11 - wob * 0.4);
        if (d <= half) g.set(x, y, d < half * 0.35 ? "y" : d < half * 0.7 ? "f" : "F");
      }
    }
    return g.svg({ y: "#fff3a8", f: "#ffb02e", F: "#e8431f" }, 4, -160, 36);
  }
  function dragon() {
    const L = dragonLayers(), P = DRAGON_PAL, U = 4;
    return `<svg class="dragon-svg" viewBox="0 0 240 176" ${SVG_ATTR} aria-hidden="true" style="overflow:visible">
      <g fill="rgba(0,0,0,.22)"><rect x="72" y="170" width="140" height="4"/><rect x="88" y="174" width="108" height="3"/></g>
      ${L.wb.svg(P, U)}${L.tl.svg(P, U)}${L.lb.svg(P, U)}${L.bd.svg(P, U)}${L.lf.svg(P, U)}
      <g class="d-head">${L.hd.svg(P, U)}<g class="d-jaw">${L.jw.svg(P, U)}</g></g>
      ${L.wf.svg(P, U)}
      <g class="d-fire" opacity="0">${fire()}</g>
    </svg>`;
  }

  /* ---------- Buildings & props (drawn at an origin; use transform) ---------- */
  const WIN = { c: "var(--window)", cls: "win" };
  function castle(o = {}) {
    const g = new Grid(48, 45);
    g.rect(3, 15, 8, 30, "S").rect(37, 15, 8, 30, "S");                  // towers
    g.rect(10, 24, 28, 21, "S");                                         // wall
    for (let x = 10; x < 38; x += 3) g.rect(x, 22, 2, 2, "S");           // battlements
    g.rect(17, 11, 14, 34, "S");                                         // keep
    for (let x = 17; x < 31; x += 3) g.rect(x, 9, 2, 2, "S");
    // stone texture + right-side shade
    for (let y = 0; y < 45; y++) for (let x = 0; x < 48; x++) {
      if (g.get(x, y) !== "S") continue;
      if ((y % 4 === 1 && (x + (y >> 2) * 3) % 6 === 0) || (y % 4 === 3 && (x + (y >> 2) * 3) % 6 === 3)) g.set(x, y, "k");
    }
    g.rim(["S", "k"], "k", 1, 0);
    // roofs
    g.poly([[1.5, 16], [7, 2], [12.5, 16]], "R").poly([[35.5, 16], [41, 2], [46.5, 16]], "R");
    g.rim(["R"], "r", 1, 0);
    // gate
    g.rect(21, 35, 6, 10, "g").ell(24, 35.5, 3, 3, "g");
    for (let x = 22; x < 27; x += 2) g.rect(x, 33, 1, 12, "p");
    g.rect(21, 39, 6, 1, "p");
    // windows
    [[23, 15, 2, 3], [6, 20, 2, 3], [40, 20, 2, 3], [13, 29, 2, 3], [33, 29, 2, 3], [6, 30, 2, 3], [40, 30, 2, 3]].forEach(([x, y, w, h]) => g.rect(x, y, w, h, "Y"));
    g.outline();
    // flag poles + flags (drawn after outline so they stay thin)
    const flag = o.flag || "var(--roof)";
    const poles = [[7, 0, 2], [41, 0, 2], [24, 2, 7]];
    let s = g.svg({ S: "var(--stone)", k: "var(--stone-dark)", R: "var(--roof)", r: dk("var(--roof)", 25), g: "#2a1d18", p: "#6b5a4a", Y: WIN, o: INK }, 4, 4, -6);
    poles.forEach(([x, y, h]) => { s += `<rect x="${4 + x * 4}" y="${-6 + (y - 4) * 4}" width="4" height="${(h + 4) * 4}" fill="${INK}"/>`; });
    s += `<g class="flag">` + poles.map(([x, y]) => px(["FFFF", "FFF.", "FFFF"], { F: flag }, 4, 8 + x * 4, -6 + (y - 4) * 4)).join("") + `</g>`;
    return `<g class="castle">${s}</g>`;
  }
  const TREE = [
    "....oooo....",
    "..ooLLLGoo..",
    ".oLLLLGGGGo.",
    ".oLLLGGGGGo.",
    "oLLLGGGGGGGo",
    "oLLGGGGGGGgo",
    "oLGGGGGGGGgo",
    "oGGGGGGGGggo",
    "oGGGGGGGgggo",
    ".oGGGGGgggo.",
    ".oggGGggggo.",
    "..ooggggoo..",
    "....oTto....",
    "....oTto....",
    "....oTto....",
    "...oTTtto...",
    "...oooooo...",
  ];
  const PINE = [
    ".....o.....",
    "....oQo....",
    "...oQPPo...",
    "...oQPPpo..",
    "..oQPPPPpo.",
    "..ooQPPpoo.",
    "...oQPPPo..",
    "..oQPPPPpo.",
    ".oQPPPPPPpo",
    ".oooQPPpooo",
    "..oQPPPPpo.",
    ".oQPPPPPPpo",
    "oQPPPPPPppo",
    "ooooooooooo",
    "....oTto...",
    "....oTto...",
    "....oooo...",
  ];
  const TREE_PAL = { o: INK, L: "var(--leaf-2)", G: "var(--leaf)", g: dk("var(--leaf)", 28), T: "var(--trunk)", t: dk("var(--trunk)", 30),
    Q: lt("var(--pine)", 22), P: "var(--pine)", p: dk("var(--pine)", 30) };
  function tree(x, y, s = 1) { return `<g transform="translate(${x} ${y}) scale(${s})">${px(TREE, TREE_PAL, 3, -18, -37)}</g>`; }
  function pine(x, y, s = 1) { return `<g transform="translate(${x} ${y}) scale(${s})">${px(PINE, TREE_PAL, 3, -16.5, -39)}</g>`; }
  const HOUSE = [
    "......oo......",
    ".....oRRo.....",
    "....oRRRro....",
    "...oRRRRRro...",
    "..oRRRRRRRro..",
    ".oRRRRRRRRRro.",
    "oooooooooooooo",
    ".owwwwwwwwwWo.",
    ".owYYwwwwYYWo.",
    ".owYYooooYYWo.",
    ".owwwoBbowwWo.",
    ".owwwoBbowwWo.",
    ".owwwoBbowwWo.",
    ".oooooooooooo.",
  ];
  function house(x, y, s = 1, roof = "var(--roof)") {
    const pal = { o: INK, R: roof, r: dk(roof, 25), w: "var(--wall)", W: dk("var(--wall)", 14), Y: WIN, B: "#6b4425", b: "#4a2c17" };
    return `<g transform="translate(${x} ${y}) scale(${s})">${px(HOUSE, pal, 3, -21, -38)}</g>`;
  }
  function forge(x, y, s = 1) {
    const g = new Grid(26, 18);
    g.rect(15, 0, 4, 8, "S");                                  // chimney
    g.poly([[0, 8], [10, 1], [20, 8]], "R").rim(["R"], "r", 1, 0);
    g.rect(2, 8, 17, 10, "S").rim(["S"], "k", 1, 0);
    g.rect(7, 11, 6, 7, "g").ell(10, 11.5, 3, 2.5, "g").rect(8, 13, 4, 5, "F");
    g.rect(21, 13, 5, 2, "M").rect(22, 15, 3, 3, "M");          // anvil
    g.outline();
    const pal = { S: "var(--stone)", k: "var(--stone-dark)", R: "var(--roof-2)", r: dk("var(--roof-2)", 25), g: "#2a1d18", F: { c: "#ff9a3c", cls: "forge-glow" }, M: "#55606e", o: INK };
    const smoke = `<g class="smoke"><rect x="16" y="-72" width="10" height="10" style="fill:var(--smoke)"/><rect x="22" y="-88" width="12" height="12" style="fill:var(--smoke)"/><rect x="14" y="-104" width="14" height="14" style="fill:var(--smoke)"/></g>`;
    return `<g transform="translate(${x} ${y}) scale(${s})">${smoke}${g.svg(pal, 3, -36, -58)}</g>`;
  }
  function tent(x, y, s = 1) {
    const g = new Grid(32, 16);
    g.poly([[0, 16], [10, 3], [20, 16]], "R").rim(["R"], "r", 1, 0).poly([[8, 16], [10, 8], [12, 16]], "g");
    g.rect(10, 0, 1, 3, "o").rect(11, 0, 3, 2, "Y");
    g.rect(23, 14, 7, 2, "B");                                  // logs
    g.outline();
    const fireRows = ["..F..", ".FfF.", "FfyfF", ".FyF."];
    const flame = `<g class="campfire">${px(fireRows, { F: "#e8431f", f: "#ffb02e", y: "#fff3a8" }, 3, 39, -30)}</g>`;
    return `<g transform="translate(${x} ${y}) scale(${s})">${g.svg({ R: "var(--roof)", r: dk("var(--roof)", 25), g: "#2a1d18", Y: "#f3cd6a", B: "#6b4425", o: INK }, 3, -30, -44)}${flame}</g>`;
  }
  function mountain(x, y, w, h, fill = "var(--mountain)") {
    const u = 6, gw = Math.max(6, Math.round(w / u)), gh = Math.max(5, Math.round(h / u));
    const seed = (w * 7 + h * 13) % 97, rnd = i => Math.abs(Math.sin(seed * 9.13 + i * 3.7)) % 1;
    const cx = gw / 2 + 1 + (rnd(1) - .5) * gw * .14;                 // apex, a little off-centre
    const ext = Math.round(gh * .4);                                // roots reach below the base so hills overlap them
    const pts = [[-ext * .6, gh + 1 + ext]];
    // left ridge with a shoulder, apex, right ridge with a notch
    pts.push([cx * .35, gh * (.55 + rnd(2) * .12)], [cx * .55, gh * (.42 + rnd(3) * .1)], [cx * .72, gh * (.3 + rnd(4) * .08)]);
    pts.push([cx - 1, 1], [cx, 0], [cx + 1.2, 1.4]);
    const rx = gw + 2 - cx;
    pts.push([cx + rx * .3, gh * (.28 + rnd(5) * .08)], [cx + rx * .45, gh * (.36 + rnd(6) * .06)], [cx + rx * .62, gh * (.33 + rnd(7) * .1)], [cx + rx * .85, gh * (.62 + rnd(8) * .1)], [gw + 2 + ext * .6, gh + 1 + ext]);
    const off = Math.ceil(ext * .6) + 1;
    const g = new Grid(gw + 3 + off * 2, gh + 2 + ext).poly(pts.map(([px_, py]) => [px_ + off, py]), "M");
    const cap = Math.max(2, Math.round(gh * .3)), cxg = cx + off;
    for (let yy = 0; yy < gh + 2 + ext; yy++) for (let xx = 0; xx < gw + 3 + off * 2; xx++) {
      if (!g.get(xx, yy)) continue;
      const edge = cap - ((xx * 5 + seed) % 3);                     // ragged snow line
      if (yy < edge) g.set(xx, yy, xx > cxg + 1 ? "n" : "N");
      else if (xx > cxg + (yy - edge) * .15) g.set(xx, yy, "m");    // shaded east face
    }
    // a few rock creases running down from the ridge
    [[-.18, .5], [.22, .62], [.05, .8]].forEach(([dx, len], i) => {
      let px_ = Math.round(cxg + dx * gw), top = cap + 1 + i;
      for (let yy = top; yy < top + gh * len * .55; yy++) { if (g.get(px_, yy) === "M" || g.get(px_, yy) === "m") g.set(px_, yy, "r"); if (yy % 2) px_ += dx < 0 ? -1 : 1; }
    });
    g.outline();
    return `<g transform="translate(${x} ${y})">${g.svg({ M: fill, m: dk(fill, 18), r: dk(fill, 32), N: "var(--snow)", n: dk("var(--snow)", 12), o: INK }, u, -(gw / 2 + 1 + off) * u, -(gh + 2) * u)}</g>`;
  }
  /* A rocky hill with terraces and a stone stair, for the castle to stand on.
     (x, y) is the centre of the flat top; w and h are its size in scene units. */
  function crag(x, y, w, h) {
    const u = 6, gw = Math.round(w / u), gh = Math.round(h / u);
    const g = new Grid(gw, gh);
    const tiers = [[.16, 0, .84], [.08, .3, .92], [0, .62, 1]];      // [left, top, right] as fractions
    tiers.forEach(([l, t, r]) => g.rect(Math.round(gw * l), Math.round(gh * t), Math.round(gw * (r - l)), gh, "R"));
    for (let yy = 0; yy < gh; yy++) for (let xx = 0; xx < gw; xx++) {
      if (g.get(xx, yy) !== "R") continue;
      if (!g.get(xx, yy - 1) || !g.get(xx, yy - 2)) g.set(xx, yy, g.get(xx, yy - 1) ? "g" : "G");   // grass caps
      else if (xx > gw * .6) g.set(xx, yy, "r");
      if ((yy % 4 === 2 && (xx + yy) % 7 < 3) && g.get(xx, yy) !== "G" && g.get(xx, yy) !== "g") g.set(xx, yy, "k");
    }
    // a zig-zag stone stair climbing the front face
    let sx = Math.round(gw * .32);
    for (let yy = gh - 1, dir = 1; yy > 1; yy--) {
      g.rect(sx, yy, 3, 1, (gh - yy) % 2 ? "S" : "s");
      sx += dir; if (sx > gw * .6 || sx < gw * .28) dir = -dir;
    }
    g.outline();
    return `<g class="crag">${g.svg({ R: "var(--stone-dark)", r: dk("var(--stone-dark)", 22), k: dk("var(--stone-dark)", 38), G: "var(--hill-2)", g: dk("var(--hill-2)", 18), S: "var(--stone)", s: dk("var(--stone)", 15), o: INK }, u, x - gw * u / 2, y)}</g>`;
  }
  function cloud(x, y, s = 1) {
    const g = new Grid(20, 8).ell(10, 5, 9, 3, "c").ell(7, 3.5, 4, 3.5, "c").ell(12, 3, 5, 3.2, "c").rim(["c"], "C", 0, 1);
    return `<g transform="translate(${x} ${y}) scale(${s})"><g class="cloud">${g.svg({ c: "var(--cloud)", C: dk("var(--cloud)", 10) }, 5, -50, -30)}</g></g>`;
  }

  /* ---------- Landscape scenes (banners) ---------- */
  function sky(W, H) {
    const bands = 7, bh = Math.ceil(H * .75 / bands);
    let s = "";
    for (let i = 0; i < bands; i++) s += `<rect x="0" y="${i * bh}" width="${W}" height="${i === bands - 1 ? H - i * bh : bh}" style="fill:color-mix(in srgb, var(--sky-1), var(--sky-2) ${Math.round(i / (bands - 1) * 100)}%)"/>`;
    let stars = "";
    for (let i = 0; i < 60; i++) {
      const r1 = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1, r2 = Math.abs(Math.sin(i * 78.233) * 12345.678) % 1;
      const x = Math.round(r1 * W / 4) * 4, y = Math.round(r2 * H * .55 / 4) * 4;
      stars += i % 6 === 0
        ? `<g style="animation-delay:${(i % 7) * .4}s"><rect x="${x - 4}" y="${y}" width="12" height="4"/><rect x="${x}" y="${y - 4}" width="4" height="12"/></g>`
        : `<rect x="${x}" y="${y}" width="4" height="4" style="animation-delay:${(i % 7) * .4}s"/>`;
    }
    const u = 8, cx = W * .66, cy = H * .17;
    const sun = new Grid(13, 13).ell(6.5, 6.5, 6.5, 6.5, "s").ell(6.5, 6.5, 4.6, 4.6, "S").rim(["S"], "L", -1, -1);
    const moon = new Grid(11, 11).ell(5.5, 5.5, 5.5, 5.5, "M").ell(8, 4, 4.6, 4.6, "").set(3, 6, "m").set(4, 8, "m").set(2, 4, "m");
    const glow = id("glow");
    return `${s}
      <defs><linearGradient id="${glow}" x1="0" y1="0" x2="0" y2="1"><stop offset=".2" stop-color="#ff9a52" stop-opacity="0"/><stop offset=".72" stop-color="#ff7a45" stop-opacity=".85"/><stop offset="1" stop-color="#ffcf6b" stop-opacity=".9"/></linearGradient></defs>
      <rect class="sky-glow" width="${W}" height="${H}" fill="url(#${glow})"/>
      <g class="stars" fill="#fff">${stars}</g>
      <g class="sun-arc"><g class="sun">${sun.svg({ s: "rgba(255,230,128,.45)", S: "var(--sun-core)", L: lt("var(--sun-core)", 45) }, u, cx - 52, cy - 52)}</g></g>
      <g class="moon-arc"><g class="moon">${moon.svg({ M: "#f4f1dc", m: "#d6d0b4" }, u, cx - 44, cy - 44)}</g></g>`;
  }
  function hills(W, H, layer) {
    const y = { 3: .62, 2: .72, 1: .84 }[layer];
    const amp = { 3: 30, 2: 26, 1: 18 }[layer];
    const step = 12, n = 6;
    let d = `M0 ${H}`;
    for (let x = 0; x <= W; x += step) {
      const seg = Math.min(n - 1, Math.floor(x / (W / n)));
      const t = (x - seg * W / n) / (W / n);
      const dir = seg % 2 ? 1 : -.6;
      const yy = Math.round((H * y - amp * dir * Math.sin(Math.PI * t)) / 6) * 6;
      d += `V${yy}H${Math.min(W, x + step)}`;
    }
    d += `V${H}Z`;
    return `<path d="${d}" fill="var(--hill-${layer})"/>`;
  }
  function fireflies(W, H, n = 14) {
    let s = '<g class="fireflies">';
    for (let i = 0; i < n; i++) s += `<rect x="${(i * 137) % W}" y="${Math.round(H * .6 + (i * 53) % (H * .35))}" width="5" height="5" style="animation-delay:${(i % 6) * .7}s"/>`;
    return s + "</g>";
  }
  const strip = svg => svg.replace(/<svg[^>]*>|<\/svg>/g, "");

  /* kind: hero | foundations | tools | ethics | keep | plain */
  function scene(kind = "plain", o = {}) {
    const W = 1600, H = o.h || 520;
    let fg = "", mid = "";
    const knightAt = (x, s) => `<g transform="translate(${x} ${H * .9 - 140 * s}) scale(${s})" class="scene-knight">${strip(knight(Object.assign({}, o.knight)))}</g>`;
    const road = (pts) => `<path d="${pts}" fill="none" stroke="var(--path)" stroke-width="26" stroke-linecap="square" stroke-linejoin="miter"/>`;
    if (kind === "hero") {
      mid = mountain(980, H * .64, 360, 210, "var(--far)") + mountain(1420, H * .66, 300, 170, "var(--far)") +
        crag(1275, H * .6 - 14, 270, H * .16) +
        `<g transform="translate(1180 ${H * .6 - 175}) scale(.95)">${castle()}</g>` +
        `<g class="scene-dragon-fly"><g transform="translate(1250 ${H * .12}) scale(.42)">${strip(dragon())}</g></g>`;
      fg = road(`M300 ${H}L420 ${H * .92}L560 ${H * .87}L760 ${H * .83}L960 ${H * .8}L1160 ${H * .76}`) +
        pine(40, H * .78, 1.7) + tree(140, H * .8, 1.7) + tree(250, H * .86, 1.25) + pine(1530, H * .84, 1.9) + pine(1440, H * .9, 1.4) + tree(1350, H * .94, 1.3) +
        house(820, H * .76, 1.1) + house(915, H * .745, .9, "var(--roof-2)") +
        knightAt(560, .95);
    } else if (kind === "foundations") {
      mid = pine(120, H * .7, 1.5) + pine(260, H * .68, 1.8) + tree(420, H * .72, 1.5) + pine(1180, H * .7, 1.7) + tree(1320, H * .72, 1.6) + pine(1480, H * .7, 1.9);
      fg = tree(60, H * .92, 1.8) + pine(1540, H * .95, 1.6) + tree(1400, H * .94, 1.3) + knightAt(240, .8);
    } else if (kind === "tools") {
      mid = house(300, H * .73, 1.6) + house(470, H * .71, 1.3, "var(--roof-2)") + forge(1150, H * .74, 1.7) + house(1380, H * .72, 1.5) + tree(1520, H * .74, 1.4);
      fg = tree(70, H * .94, 1.5) + knightAt(240, .8);
    } else if (kind === "ethics") {
      mid = mountain(250, H * .74, 520, 300) + mountain(620, H * .74, 420, 230, "var(--far)") + mountain(1150, H * .74, 560, 330) + mountain(1450, H * .74, 380, 220, "var(--far)");
      fg = pine(1500, H * .95, 1.4) + knightAt(240, .8);
    } else if (kind === "keep") {
      mid = mountain(300, H * .7, 420, 200, "var(--far)") + crag(1082, H * .66 + 2, 290, H * .14) + `<g transform="translate(980 ${H * .66 - 175}) scale(1.05)">${castle({ flag: "#7a1f2b" })}</g>` +
        `<g class="scene-dragon-fly"><g transform="translate(640 ${H * .2}) scale(.5)">${strip(dragon())}</g></g>`;
      fg = pine(80, H * .94, 1.6) + knightAt(260, .8);
    }
    const clouds = cloud(260, H * .2, 1.2) + cloud(700, H * .12, .9) + cloud(1100, H * .26, 1);
    return `<svg class="scene" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" ${SVG_ATTR} aria-hidden="true" focusable="false" style="--sink:${Math.round(H * .72)}px;--drift:${Math.round(W * .1)}px">
      ${sky(W, H)}<g class="clouds">${clouds}</g>${hills(W, H, 3)}${mid}${hills(W, H, 2)}${hills(W, H, 1)}${fg}${fireflies(W, H)}</svg>`;
  }

  /* ---------- Heraldic badge art (16 x 16 pixel shields) ---------- */
  const SHIELD16 = [
    ".oooooooooooooo.",
    "oGGGGGGGGGGGGGGo",
    "oGllllllllllllGo",
    "oGllllllllllllGo",
    "oGllllllllllllGo",
    "oGllllllllllllGo",
    "oGllllllllllllGo",
    "oGFFFFFFFFFFFFGo",
    "oGFFFFFFFFFFFFGo",
    "oGFFFFFFFFFFFFGo",
    ".oGFFFFFFFFFFGo.",
    ".oGgFFFFFFFFgGo.",
    "..oGgFFFFFFgGo..",
    "...oGGFFFFGGo...",
    "....ooGGGGoo....",
    "......oooo......",
  ];
  const GLYPH = {
    spark:  ["...#...", "...#...", "..###..", "#######", "..###..", "...#...", "...#..."],
    neuron: ["##...##", "##...##", "..+.+..", "...#...", "..+.+..", "##...##", "##...##"],
    cube:   ["..#####", ".#+++##", "#####+#", "#+++#+#", "#+++#+#", "#+++##.", "#####.."],
    wand:   ["....#.#", ".....#.", "....#.#", "...#...", "..#....", ".#.....", "#......"],
    lens:   [".###...", "#+++#..", "#+++#..", "#+++#..", ".###...", "....##.", ".....##"],
    tool:   ["#######", "#######", "...#...", "...#...", "...#...", "...#...", "..###.."],
    scale:  ["...#...", "#######", "#..#..#", "#..#..#", "###+###", "...#...", ".#####."],
    shield: ["#######", "#+#####", "#######", "#######", ".#####.", "..###..", "...#..."],
    star:   ["...#...", "..###..", "#######", ".#####.", "..###..", ".##.##.", "#.....#"],
    crown:  ["#..#..#", "##.#.##", "#######", "#+#+#+#", "#######", ".......", "......."],
    book:   ["###.###", "#+#.#+#", "###.###", "#+#.#+#", "###.###", "#######", "...#..."],
    flame:  ["...#...", "..##...", "..###..", ".####..", ".##+##.", "##+++##", ".#####."],
    dragon: ["....#.#", "...####", "..##+##", "#######", "###....", "######.", ".#####."],
    sword:  ["...#...", "...#...", "...#...", "...#...", ".#####.", "...#...", "..###.."],
    flag:   ["#......", "####...", "#####..", "####...", "#......", "#......", "#......"],
    wave:   [".......", ".##..##", "#..##..", ".......", ".##..##", "#..##..", "......."],
    oak:    ["..###..", ".#####.", "###+###", ".#####.", "...#...", "...#...", "..###.."],
    anvil:  ["#######", ".#####.", "...#...", "..###..", ".#####.", "#######", "......."],
    peak:   ["...#...", "..###..", "..#+#..", ".##+##.", ".#####.", "###.###", "#######"],
    scroll: [".#####.", "#+...+#", ".#####.", ".#+++#.", ".#####.", "#+...+#", ".#####."],
  };
  function badge(b) {
    const pal = { o: INK, G: "#f3cd6a", g: "#c8952c", l: `hsl(${b.hue} 68% 56%)`, F: `hsl(${b.hue} 64% 42%)`, "#": "#ffffff", "+": `hsl(${b.hue} 60% 30%)` };
    return `<svg viewBox="0 0 64 64" ${SVG_ATTR} aria-hidden="true">${px(SHIELD16, pal, 4)}${px(GLYPH[b.icon] || [], pal, 4, 18, 14)}</svg>`;
  }

  function logo() {
    const pal = { o: INK, G: "#f3cd6a", g: "#c8952c", l: "#3f72e0", F: "#2f5fd0", "#": "#ffffff", "+": "#1d3f99" };
    return `<svg class="logo-mark" viewBox="0 0 64 64" ${SVG_ATTR} aria-hidden="true">${px(SHIELD16, pal, 4)}${px(GLYPH.sword, pal, 4, 18, 14)}</svg>`;
  }

  window.Art = { knight, dragon, castle, crag, tree, pine, house, forge, tent, mountain, cloud, scene, badge, logo, px, Grid, CREST, ARMOR, INK, strip };
})();
