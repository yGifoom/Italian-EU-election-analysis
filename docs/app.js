"use strict";

(() => {
  // =========================================================================
  // Color-Blind-Safe Palette (Okabe-Ito + Cividis / Blue-Gold)
  // =========================================================================
  const PARTY_COLORS = {
    LEGA: "#009e73",
    PD: "#d55e00",
    M5S: "#e6b800",
    FI: "#56b4e9",
    FDI: "#005a9c",
    SVP: "#aa3377",
    PEU: "#7f8c8d",
    EV: "#6b8e78",
    SIN: "#8c6d62",
    OTHER: "#8b95a1",
  };

  const PARTY_NAMES = {
    LEGA: "Lega",
    PD: "Partito Democratico",
    M5S: "Movimento 5 Stelle",
    FI: "Forza Italia",
    FDI: "Fratelli d'Italia",
    SVP: "SVP",
    PEU: "+Europa",
    EV: "Europa Verde",
    SIN: "La Sinistra",
    OTHER: "Other lists",
  };

  const MAJOR_PARTIES = ["LEGA", "PD", "M5S", "FI", "FDI"];

  const STATUS_META = {
    0: { label: "Not elected", cls: "badge-none" },
    1: { label: "Elected & seated", cls: "badge-seated" },
    2: { label: "Elected · waived seat", cls: "badge-waived" },
    3: { label: "Replacement · seated", cls: "badge-repl" },
  };

  const MEP_STATUS_META = {
    elected_seated: { label: "Elected & seated", cls: "badge-seated" },
    waived_all: { label: "Waived all 5 seats", cls: "badge-waived" },
    multi_waived_partial: { label: "Took 1 seat · waived others", cls: "badge-waived" },
    replacement_seated: { label: "Replacement MEP · seated", cls: "badge-repl" },
  };

  // Perceptually uniform, color-blind-safe sequential stops
  const RAMPS = {
    blue: ["#edf4f9", "#c2dced", "#7eb6d9", "#2b7cb3", "#0b3b66"],
    cividis: ["#f6ecc8", "#d7c37c", "#839fa8", "#2d6d8e", "#0c2d52"],
    tealAmber: ["#d55e00", "#e69f00", "#ede9da", "#56b4e9", "#005a9c"],
    warmGold: ["#fdf6e2", "#f5d782", "#e6a62e", "#cc6c0a", "#7a3300"],
  };

  function hexToRgb(hex) {
    const h = hex.replace("#", "");
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }

  function interpRamp(rampKey, t) {
    const stops = RAMPS[rampKey] || RAMPS.blue;
    const clamped = Math.max(0, Math.min(1, Number.isFinite(t) ? t : 0));
    const scaled = clamped * (stops.length - 1);
    const i = Math.min(stops.length - 2, Math.floor(scaled));
    const f = scaled - i;
    const c0 = hexToRgb(stops[i]);
    const c1 = hexToRgb(stops[i + 1]);
    const r = Math.round(c0[0] + (c1[0] - c0[0]) * f);
    const g = Math.round(c0[1] + (c1[1] - c0[1]) * f);
    const b = Math.round(c0[2] + (c1[2] - c0[2]) * f);
    return `rgb(${r},${g},${b})`;
  }

  function rampGradientCss(rampKey) {
    return `linear-gradient(90deg, ${(RAMPS[rampKey] || RAMPS.blue).join(", ")})`;
  }

  function contrastText(rgbOrHex) {
    let r, g, b;
    if (rgbOrHex.startsWith("#")) {
      [r, g, b] = hexToRgb(rgbOrHex);
    } else {
      const m = rgbOrHex.match(/\d+/g);
      [r, g, b] = m ? m.map(Number) : [255, 255, 255];
    }
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return lum > 0.57 ? "#16212c" : "#ffffff";
  }

  const fmtInt = new Intl.NumberFormat("en-US");
  const fmtPct = (v, d = 1) => `${Number(v || 0).toFixed(d)}%`;
  const fmtShort = (n) => {
    if (n >= 1e6) return `${(n / 1e6).toFixed(2)}M`;
    if (n >= 1e3) return `${(n / 1e3).toFixed(1)}k`;
    return fmtInt.format(n);
  };

  function escHtml(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeText(s) {
    return String(s || "")
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase()
      .trim();
  }

  // =========================================================================
  // Application State
  // =========================================================================
  const state = {
    summary: null,
    regionCache: new Map(),
    muniIndex: null,
    muniIndexLoading: false,

    view: "party",
    subModes: {
      party: "winner",          // 'winner' | 'margin'
      local: "muni_win_reg",    // 'muni_win_reg' | 'pref_born_col'
      parliament: "birthplaces",// 'birthplaces' | 'retention' | 'effective'
      towny: "non_elected",     // 'non_elected' | 'non_mep' | 'domination'
      engagement: "pref_rate",  // 'pref_rate' | 'turnout'
    },
    localParty: "ALL",          // 'ALL' | 'LEGA' | 'PD' | 'M5S' | 'FI' | 'FDI'
    granularity: "regions",     // 'regions' | 'provinces' | 'colleges'
    showCollegeLines: false,

    activeRegionSlug: null,
    selectedMuniId: null,
    selectedProvCode: null,
    selectedCollegeId: null,
    selectedMepId: null,

    // Study deck states
    activeChapter: "leaders",
    treemapMode: "elected",     // 'elected' | 'seated'
    seatsMatrixMode: "exclMepUpper",
    domCollege: "ALL",
    tsCollege: "ALL",
    nativeMetric: "pref",
    nativeYear: "2019",
    scatterCollege: "ALL",

    // SVG viewBox animation
    currentVB: [0, 0, 800, 960],
    vbAnimId: null,
  };

  // DOM refs
  const els = {
    svg: document.getElementById("italy-svg"),
    layerBase: document.getElementById("layer-base"),
    layerMunis: document.getElementById("layer-munis"),
    layerColOutline: document.getElementById("layer-colleges-outline"),
    layerOverlays: document.getElementById("layer-overlays"),
    layerLabels: document.getElementById("layer-labels"),
    breadcrumbs: document.getElementById("map-breadcrumbs"),
    btnBackItaly: document.getElementById("btn-back-italy"),
    btnCollegeLines: document.getElementById("btn-college-lines"),
    loader: document.getElementById("map-loader"),
    legend: document.getElementById("map-legend"),
    hint: document.getElementById("map-hint"),
    tooltip: document.getElementById("map-tooltip"),
    inspector: document.getElementById("inspector-pane"),
    submodeSlot: document.getElementById("submode-slot"),
    granularitySlot: document.getElementById("granularity-slot"),
    searchInput: document.getElementById("global-search"),
    searchClear: document.getElementById("search-clear"),
    searchDropdown: document.getElementById("search-dropdown"),
  };

  const SVG_NS = "http://www.w3.org/2000/svg";
  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  // =========================================================================
  // Data Loading
  // =========================================================================
  async function loadSummary() {
    const res = await fetch("data/italy_summary.json");
    if (!res.ok) throw new Error("Failed to load italy_summary.json");
    state.summary = await res.json();
    // Build fast lookup maps
    state.regionBySlug = new Map(state.summary.regions.map((r) => [r.slug, r]));
    state.collegeById = new Map(state.summary.colleges.map((c) => [c.id, c]));
    state.provByCode = new Map(state.summary.provinces.map((p) => [p.code, p]));
    state.mepById = new Map(state.summary.meps.map((m) => [m.id, m]));
  }

  async function loadRegionPack(slug) {
    if (state.regionCache.has(slug)) return state.regionCache.get(slug);
    els.loader.classList.add("visible");
    try {
      const res = await fetch(`data/regions/${slug}.json`);
      if (!res.ok) throw new Error(`Failed to load region ${slug}`);
      const pack = await res.json();
      pack.muniById = new Map(pack.municipalities.map((m) => [m.id, m]));
      state.regionCache.set(slug, pack);
      return pack;
    } finally {
      els.loader.classList.remove("visible");
    }
  }

  async function ensureMuniIndex() {
    if (state.muniIndex || state.muniIndexLoading) return;
    state.muniIndexLoading = true;
    try {
      const res = await fetch("data/muni_index.json");
      if (res.ok) state.muniIndex = await res.json();
    } finally {
      state.muniIndexLoading = false;
    }
  }

  // =========================================================================
  // SVG ViewBox Smooth Animation
  // =========================================================================
  function computeRegionViewBox(bbox) {
    const [x0, y0, x1, y1] = bbox;
    const w = Math.max(12, x1 - x0);
    const h = Math.max(12, y1 - y0);
    const padFactor = 0.16;
    let pw = w * (1 + padFactor * 2);
    let ph = h * (1 + padFactor * 2);
    const targetAspect = 800 / 960;
    if (pw / ph > targetAspect) {
      ph = pw / targetAspect;
    } else {
      pw = ph * targetAspect;
    }
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    return [cx - pw / 2, cy - ph / 2, pw, ph];
  }

  function animateViewBox(target) {
    if (state.vbAnimId) cancelAnimationFrame(state.vbAnimId);
    const start = [...state.currentVB];
    const t0 = performance.now();
    const duration = 380;

    function tick(now) {
      const p = Math.min(1, (now - t0) / duration);
      const ease = 1 - Math.pow(1 - p, 3);
      const cur = start.map((s, i) => s + (target[i] - s) * ease);
      state.currentVB = cur;
      els.svg.setAttribute("viewBox", cur.map((n) => n.toFixed(2)).join(" "));
      if (p < 1) {
        state.vbAnimId = requestAnimationFrame(tick);
      } else {
        state.vbAnimId = null;
      }
    }
    state.vbAnimId = requestAnimationFrame(tick);
  }

  // =========================================================================
  // Coloring Logic for Every Map View (National & Municipality Levels!)
  // =========================================================================
  function getAreaColor(metrics) {
    const sm = state.subModes[state.view];
    if (state.view === "party") {
      if (sm === "winner") return PARTY_COLORS[metrics.winnerParty] || PARTY_COLORS.OTHER;
      return interpRamp("blue", metrics.marginPct / 40);
    }
    if (state.view === "local") {
      const lp = state.localParty;
      const loc = metrics.local[lp] || metrics.local.ALL;
      const val = sm === "muni_win_reg" ? loc.pctMuniBornReg : (loc.pctPrefBornCol ?? metrics.pctPrefBornCol);
      return interpRamp("tealAmber", val / 100);
    }
    if (state.view === "parliament") {
      if (sm === "birthplaces") {
        const cnt = metrics.parliament.mepBornCount;
        if (cnt === 0) return "url(#hatch-zero)";
        return interpRamp("blue", Math.min(1, 0.25 + Math.log1p(cnt) / Math.log1p(15) * 0.75));
      }
      if (sm === "retention") {
        // % of elected preferences going to someone who actually took that college seat
        return interpRamp("tealAmber", (metrics.parliament.electedToSeatedPct - 25) / 60);
      }
      // effective MEP share of total voters
      return interpRamp("blue", metrics.parliament.effectiveMepVoterPct / 40);
    }
    if (state.view === "towny") {
      if (sm === "non_elected") return interpRamp("cividis", (metrics.towny.nonElectedPrefPct - 20) / 55);
      if (sm === "non_mep") return interpRamp("cividis", (metrics.towny.nonMepPrefPct - 35) / 55);
      return interpRamp("warmGold", (metrics.towny.topCandDominancePct || 0) / 45);
    }
    if (state.view === "engagement") {
      if (sm === "pref_rate") return interpRamp("blue", metrics.prefRate / 105);
      return interpRamp("cividis", (metrics.turnoutPct - 35) / 40);
    }
    return "#cccccc";
  }

  function getMuniColor(m) {
    const sm = state.subModes[state.view];
    if (state.view === "party") {
      if (sm === "winner") return PARTY_COLORS[m.wp] || PARTY_COLORS.OTHER;
      return interpRamp("blue", m.mg / 50);
    }
    if (state.view === "local") {
      const lp = state.localParty;
      const rec = m.loc[lp];
      if (!rec) return "#e7e5dd";
      if (sm === "muni_win_reg") {
        // Binary CVD-safe Blue (Born in Region) vs Amber (Outsider)
        return rec[0] === 1 ? "#1565a0" : "#e69f00";
      }
      // % local preferences in this municipality (for ALL or chosen party)
      return interpRamp("tealAmber", rec[5] / 100);
    }
    if (state.view === "parliament") {
      if (sm === "birthplaces") {
        if (m.ep.mb > 0) return m.ep.mbs > 0 ? "#0b4f6c" : "#009e73";
        if (m.ep.eb > 0) return "#d55e00"; // Born & elected but waived all seats
        return "#eef0f2";
      }
      if (sm === "retention") {
        return interpRamp("tealAmber", (m.ep.es - 15) / 75);
      }
      return interpRamp("blue", m.ep.mv / 45);
    }
    if (state.view === "towny") {
      if (sm === "non_elected") return interpRamp("cividis", (m.tw.ne - 15) / 70);
      if (sm === "non_mep") return interpRamp("cividis", (m.tw.nm - 25) / 70);
      return interpRamp("warmGold", m.tw.dm / 60);
    }
    if (state.view === "engagement") {
      if (sm === "pref_rate") {
        const rate = m.vv > 0 ? (100 * m.pf) / m.vv : 0;
        return interpRamp("blue", rate / 120);
      }
      const turn = m.el > 0 ? (100 * m.vo) / m.el : 0;
      return interpRamp("cividis", (turn - 30) / 45);
    }
    return "#cccccc";
  }

  // =========================================================================
  // Sub-Controls & Legend Rendering
  // =========================================================================
  function renderSubControls() {
    const v = state.view;
    const sm = state.subModes[v];
    let html = "";

    if (v === "party") {
      html = `
        <span class="sub-label">Show on map</span>
        <div class="seg-control">
          <button class="seg-btn ${sm === "winner" ? "active" : ""}" data-sub="winner">Winning Party</button>
          <button class="seg-btn ${sm === "margin" ? "active" : ""}" data-sub="margin">Margin Over #2 (%)</button>
        </div>`;
    } else if (v === "local") {
      const partyChips = ["ALL", ...MAJOR_PARTIES]
        .map((code) => {
          const label = code === "ALL" ? "All Parties" : PARTY_NAMES[code];
          const dot = code === "ALL" ? "" : `<span class="party-dot" style="background:${PARTY_COLORS[code]}"></span>`;
          return `<button class="party-chip ${state.localParty === code ? "active" : ""}" data-lparty="${code}">${dot}${label}</button>`;
        })
        .join("");
      html = `
        <span class="sub-label">Metric</span>
        <div class="seg-control">
          <button class="seg-btn ${sm === "muni_win_reg" ? "active" : ""}" data-sub="muni_win_reg">#1 Candidate Born in Region</button>
          <button class="seg-btn ${sm === "pref_born_col" ? "active" : ""}" data-sub="pref_born_col">% Local-Born Preferences</button>
        </div>
        <span class="sub-label" style="margin-left:6px">Party</span>
        <div class="sub-group">${partyChips}</div>`;
    } else if (v === "parliament") {
      html = `
        <span class="sub-label">Representation lens</span>
        <div class="seg-control">
          <button class="seg-btn ${sm === "birthplaces" ? "active" : ""}" data-sub="birthplaces">MEP Birthplaces (Slide 30)</button>
          <button class="seg-btn ${sm === "retention" ? "active" : ""}" data-sub="retention">Elected → Seated Retention</button>
          <button class="seg-btn ${sm === "effective" ? "active" : ""}" data-sub="effective">Seated MEP Share of Voters</button>
        </div>`;
    } else if (v === "towny") {
      html = `
        <span class="sub-label">Towny lens</span>
        <div class="seg-control">
          <button class="seg-btn ${sm === "non_elected" ? "active" : ""}" data-sub="non_elected">Non-Elected Prefs (Slide 18)</button>
          <button class="seg-btn ${sm === "non_mep" ? "active" : ""}" data-sub="non_mep">Non-Parliament Prefs</button>
          <button class="seg-btn ${sm === "domination" ? "active" : ""}" data-sub="domination">Local #1 Domination</button>
        </div>`;
    } else if (v === "engagement") {
      html = `
        <span class="sub-label">Participation</span>
        <div class="seg-control">
          <button class="seg-btn ${sm === "pref_rate" ? "active" : ""}" data-sub="pref_rate">Preferences per 100 Votes</button>
          <button class="seg-btn ${sm === "turnout" ? "active" : ""}" data-sub="turnout">Voter Turnout (%)</button>
        </div>`;
    }

    els.submodeSlot.innerHTML = html;
    els.granularitySlot.style.display = state.activeRegionSlug ? "none" : "flex";

    els.submodeSlot.querySelectorAll("[data-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.subModes[state.view] = btn.dataset.sub;
        renderSubControls();
        recolorMap();
        renderLegend();
        renderInspector();
      });
    });

    els.submodeSlot.querySelectorAll("[data-lparty]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.localParty = btn.dataset.lparty;
        renderSubControls();
        recolorMap();
        renderLegend();
        renderInspector();
      });
    });
  }

  function renderLegend() {
    const v = state.view;
    const sm = state.subModes[v];
    const inRegion = Boolean(state.activeRegionSlug);
    let html = "";

    if (v === "party" && sm === "winner") {
      const items = ["LEGA", "PD", "M5S", "FI", "FDI", "SVP", "OTHER"]
        .map((c) => `<span class="legend-swatch"><span class="legend-box" style="background:${PARTY_COLORS[c]}"></span>${PARTY_NAMES[c]}</span>`)
        .join("");
      html = `
        <div class="legend-title">Winning Party List (Okabe–Ito Palette)</div>
        <div class="legend-swatches">${items}</div>
        <div class="legend-note">Colors verified distinguishable under protanopia, deuteranopia, and tritanopia.</div>`;
    } else if (v === "party" && sm === "margin") {
      html = `
        <div class="legend-title">Victory Margin (#1 minus #2 party)</div>
        <div class="legend-gradient-bar" style="background:${rampGradientCss("blue")}"></div>
        <div class="legend-ticks"><span>0% (tie)</span><span>20%</span><span>40%+ landslide</span></div>
        <div class="legend-note">Share of valid list votes separating the 1st and 2nd place parties.</div>`;
    } else if (v === "local") {
      const pLbl = state.localParty === "ALL" ? "All parties" : PARTY_NAMES[state.localParty];
      if (inRegion && sm === "muni_win_reg") {
        html = `
          <div class="legend-title">Most-Voted Candidate Born in Region? · ${pLbl}</div>
          <div class="legend-swatches">
            <span class="legend-swatch"><span class="legend-box" style="background:#1565a0"></span>Yes — born in this region</span>
            <span class="legend-swatch"><span class="legend-box" style="background:#e69f00"></span>No — outsider / national leader</span>
            <span class="legend-swatch"><span class="legend-box" style="background:#e7e5dd"></span>No preferences cast</span>
          </div>
          <div class="legend-note">Directly reproduces Presentation Slides 22–24 at municipality resolution.</div>`;
      } else {
        const title = sm === "muni_win_reg"
          ? `% Municipalities Where #1 Candidate Born in Region (${pLbl})`
          : inRegion
            ? `% of Preferences Going to Candidates Born in Region (${pLbl})`
            : `% of Preferences Going to Candidates Born in College (${pLbl})`;
        html = `
          <div class="legend-title">${title}</div>
          <div class="legend-gradient-bar" style="background:${rampGradientCss("tealAmber")}"></div>
          <div class="legend-ticks"><span>0% (outsiders)</span><span>50%</span><span>100% (local)</span></div>
          <div class="legend-note">${inRegion ? "Click any municipality to see its top candidate's birthplace." : "Click a region to inspect every municipality's binary local-vs-outsider map."}</div>`;
      }
    } else if (v === "parliament") {
      if (sm === "birthplaces") {
        if (inRegion) {
          html = `
            <div class="legend-title">Municipalities Producing Seated MEPs</div>
            <div class="legend-swatches">
              <span class="legend-swatch"><span class="legend-box" style="background:#0b4f6c"></span>Seated MEP (home college)</span>
              <span class="legend-swatch"><span class="legend-box" style="background:#009e73"></span>Seated MEP (other college)</span>
              <span class="legend-swatch"><span class="legend-box" style="background:#d55e00"></span>Elected, waived all seats</span>
              <span class="legend-swatch"><span class="legend-box" style="background:#eef0f2"></span>0 MEPs born here</span>
            </div>
            <div class="legend-note">Click highlighted municipalities or circles to inspect each MEP born there.</div>`;
        } else {
          html = `
            <div class="legend-title">Seated MEPs Born in Area (76 Total · Slide 30)</div>
            <div class="legend-swatches" style="margin-bottom:5px">
              <span class="legend-swatch"><span class="legend-box" style="background:repeating-linear-gradient(45deg,#ebe9e1,#ebe9e1 3px,#c5c2b6 3px,#c5c2b6 5px)"></span>0 MEPs born (6 regions!)</span>
              <span class="legend-swatch"><span class="legend-box" style="background:#d55e00;border-radius:50%"></span>Birthplace city bubble</span>
            </div>
            <div class="legend-gradient-bar" style="background:${rampGradientCss("blue")}"></div>
            <div class="legend-ticks"><span>1 MEP</span><span>5 MEPs</span><span>15 (Lombardia)</span></div>
            <div class="legend-note">Sardegna, Calabria, Basilicata, Abruzzo, Umbria &amp; Valle d'Aosta had 0 native-born MEPs.</div>`;
        }
      } else if (sm === "retention") {
        html = `
          <div class="legend-title">Elected → Actually Seated Retention (%)</div>
          <div class="legend-gradient-bar" style="background:${rampGradientCss("tealAmber")}"></div>
          <div class="legend-ticks"><span>25% (heavy waivers)</span><span>55%</span><span>85%+ retained</span></div>
          <div class="legend-note">Share of preferences for officially elected (E) candidates that went to someone who actually took that college's seat rather than waiving it.</div>`;
      } else {
        html = `
          <div class="legend-title">Preferences to Seated College MEPs ÷ Voters</div>
          <div class="legend-gradient-bar" style="background:${rampGradientCss("blue")}"></div>
          <div class="legend-ticks"><span>0%</span><span>20%</span><span>40%+</span></div>
          <div class="legend-note">Nationally, 76 actual MEPs entered Parliament backed by 5.26M preferences out of 27.65M voters.</div>`;
      }
    } else if (v === "towny") {
      if (sm === "non_elected") {
        html = `
          <div class="legend-title">Preferences to Non-Elected Candidates (Slide 18)</div>
          <div class="legend-gradient-bar" style="background:${rampGradientCss("cividis")}"></div>
          <div class="legend-ticks"><span>20% (Lombardia)</span><span>50%</span><span>75%+ (Nuoro / VdA)</span></div>
          <div class="legend-note">Higher = more preferences cast for candidates who did not win election (CODTIPOELETTO = N).</div>`;
      } else if (sm === "non_mep") {
        html = `
          <div class="legend-title">Preferences to Candidates Who Never Entered Parliament</div>
          <div class="legend-gradient-bar" style="background:${rampGradientCss("cividis")}"></div>
          <div class="legend-ticks"><span>35%</span><span>60%</span><span>85%+</span></div>
          <div class="legend-note">Includes both non-elected candidates AND leaders who waived all seats (Salvini, Meloni).</div>`;
      } else {
        html = `
          <div class="legend-title">Local #1 Candidate Domination Share</div>
          <div class="legend-gradient-bar" style="background:${rampGradientCss("warmGold")}"></div>
          <div class="legend-ticks"><span>5%</span><span>25%</span><span>50%+ single-candidate sweep</span></div>
          <div class="legend-note">Share of all preferences in the area captured by its single most-voted candidate.</div>`;
      }
    } else if (v === "engagement") {
      if (sm === "pref_rate") {
        html = `
          <div class="legend-title">Candidate Preferences per 100 Valid List Votes</div>
          <div class="legend-gradient-bar" style="background:${rampGradientCss("blue")}"></div>
          <div class="legend-ticks"><span>15 (low)</span><span>55</span><span>105+ (Sicily)</span></div>
          <div class="legend-note">Voters could cast up to 3 candidate preferences per ballot (values above 100 mean >1 preference per voter on average).</div>`;
      } else {
        html = `
          <div class="legend-title">Voter Turnout (% of Eligible Electors)</div>
          <div class="legend-gradient-bar" style="background:${rampGradientCss("cividis")}"></div>
          <div class="legend-ticks"><span>35%</span><span>55%</span><span>75%+</span></div>
          <div class="legend-note">National turnout on 26 May 2019: 56.1% (27.65M voters out of 49.30M eligible).</div>`;
      }
    }

    els.legend.innerHTML = html;
  }

  // =========================================================================
  // Map Rendering (National & Regional Municipality Drill-Down)
  // =========================================================================
  function renderBaseLayer() {
    els.layerBase.innerHTML = "";
    els.layerColOutline.innerHTML = "";
    els.layerLabels.innerHTML = "";

    const s = state.summary;
    const inRegion = Boolean(state.activeRegionSlug);

    // Always draw regions in background when drilled into a region, or draw active national granularity
    if (inRegion || state.granularity === "regions") {
      for (const r of s.regions) {
        const path = svgEl("path", {
          d: r.path,
          class: `map-region${inRegion && r.slug !== state.activeRegionSlug ? " dimmed" : ""}`,
          "data-slug": r.slug,
          fill: inRegion && r.slug === state.activeRegionSlug ? "#f8fafc" : getAreaColor(r.metrics),
        });
        path.addEventListener("mousemove", (e) => showAreaTooltip(e, r.name, `${state.collegeById.get(r.collegeId).name} College · ${fmtInt.format(r.muniCount)} comuni`, r.metrics));
        path.addEventListener("mouseleave", hideTooltip);
        path.addEventListener("click", () => enterRegion(r.slug));
        els.layerBase.appendChild(path);

        if (!inRegion) {
          const lbl = svgEl("text", { x: r.centroid[0], y: r.centroid[1], class: "region-label" });
          lbl.textContent = r.name.replace("Friuli Venezia Giulia", "Friuli V.G.").replace("Trentino-Alto Adige", "Trentino-A.A.").replace("Emilia-Romagna", "Emilia-R.");
          els.layerLabels.appendChild(lbl);
        }
      }
    } else if (state.granularity === "provinces") {
      for (const p of s.provinces) {
        const path = svgEl("path", {
          d: p.path,
          class: "map-province",
          "data-pcode": p.code,
          fill: getAreaColor(p.metrics),
        });
        path.addEventListener("mousemove", (e) => showAreaTooltip(e, `${p.name} (${p.sigla})`, `${p.regionName} · ${fmtInt.format(p.muniCount)} comuni`, p.metrics));
        path.addEventListener("mouseleave", hideTooltip);
        path.addEventListener("click", () => {
          state.selectedProvCode = p.code;
          state.selectedCollegeId = null;
          state.selectedMepId = null;
          renderBreadcrumbs();
          renderInspector();
        });
        path.addEventListener("dblclick", () => enterRegion(p.regionSlug));
        els.layerBase.appendChild(path);
      }
    } else if (state.granularity === "colleges") {
      for (const c of s.colleges) {
        const path = svgEl("path", {
          d: c.path,
          class: "map-college",
          "data-cid": c.id,
          fill: getAreaColor(c.metrics),
        });
        path.addEventListener("mousemove", (e) => showAreaTooltip(e, `${c.code} · ${c.name}`, `${c.itName} · ${c.seats} EU Parliament seats`, c.metrics));
        path.addEventListener("mouseleave", hideTooltip);
        path.addEventListener("click", () => {
          state.selectedCollegeId = c.id;
          state.selectedProvCode = null;
          state.selectedMepId = null;
          renderBreadcrumbs();
          renderInspector();
        });
        els.layerBase.appendChild(path);

        const lbl = svgEl("text", { x: c.centroid[0], y: c.centroid[1], class: "region-label", style: "font-size:12px" });
        lbl.textContent = `${c.code} · ${c.name} (${c.seats})`;
        els.layerLabels.appendChild(lbl);
      }
    }

    // College borders overlay
    if (state.showCollegeLines && !inRegion) {
      for (const c of s.colleges) {
        els.layerColOutline.appendChild(svgEl("path", { d: c.path, class: "college-outline" }));
      }
    }

    renderOverlays();
  }

  function renderOverlays() {
    els.layerOverlays.innerHTML = "";
    const showPins = state.view === "parliament" && state.subModes.parliament === "birthplaces";
    if (!showPins) return;

    const inRegion = Boolean(state.activeRegionSlug);
    const scaleFactor = inRegion ? (state.currentVB[2] / 800) : 1;
    const bps = inRegion
      ? state.summary.mepBirthplaces.filter((b) => b.regSlug === state.activeRegionSlug)
      : state.summary.mepBirthplaces;

    for (const bp of bps) {
      if (bp.mepCount === 0 && bp.electedCount === 0) continue;
      const count = bp.mepCount;
      const baseR = count > 0 ? Math.max(5.5, Math.min(18, 4.5 + Math.sqrt(count) * 4.2)) : 5;
      const r = inRegion ? baseR * Math.max(0.28, scaleFactor * 0.9) : baseR;
      const fill = count > 0 ? "#d55e00" : "#e69f00";

      const g = svgEl("g", { class: "mep-pin", transform: `translate(${bp.xy[0]},${bp.xy[1]})` });
      const circle = svgEl("circle", { r: r.toFixed(2), fill, "stroke-width": (inRegion ? Math.max(0.35, scaleFactor * 1.1) : 1.4).toFixed(2) });
      g.appendChild(circle);

      if (count >= 2 || inRegion) {
        const txt = svgEl("text", { "font-size": (r * 1.05).toFixed(2) });
        txt.textContent = String(count > 0 ? count : "W");
        g.appendChild(txt);
      }

      g.addEventListener("mousemove", (e) => {
        const names = bp.mepIds.slice(0, 6).map((id) => state.mepById.get(id)?.name).filter(Boolean);
        const extra = bp.mepIds.length > 6 ? ` +${bp.mepIds.length - 6} more` : "";
        showRawTooltip(
          e,
          `${bp.city} (${bp.prov})`,
          bp.reg,
          [
            ["Seated MEPs born here", `${bp.mepCount}`],
            ["Initially elected (E) born here", `${bp.electedCount}`],
            ...(names.length ? [["MEPs", names.join(", ") + extra]] : []),
          ]
        );
      });
      g.addEventListener("mouseleave", hideTooltip);
      g.addEventListener("click", (e) => {
        e.stopPropagation();
        jumpToMunicipality(bp.regSlug, bp.proCom);
      });

      els.layerOverlays.appendChild(g);
    }
  }

  async function renderRegionMunicipalities(slug) {
    const pack = await loadRegionPack(slug);
    if (state.activeRegionSlug !== slug) return; // stale async guard

    els.layerMunis.innerHTML = "";
    const frag = document.createDocumentFragment();
    const vbWidth = computeRegionViewBox(pack.bbox)[2];
    const strokeW = Math.max(0.14, (vbWidth / 800) * 0.65).toFixed(2);

    for (const m of pack.municipalities) {
      const path = svgEl("path", {
        d: m.d,
        class: `map-muni${state.selectedMuniId === m.id ? " selected" : ""}`,
        "data-mid": m.id,
        fill: getMuniColor(m),
        style: `stroke-width:${strokeW}`,
      });
      path.addEventListener("mousemove", (e) => showMuniTooltip(e, m, pack.name));
      path.addEventListener("mouseleave", hideTooltip);
      path.addEventListener("click", (e) => {
        e.stopPropagation();
        selectMunicipality(m.id);
      });
      frag.appendChild(path);
    }
    els.layerMunis.appendChild(frag);
    renderOverlays();
  }

  function recolorMap() {
    if (!state.summary) return;
    if (state.activeRegionSlug) {
      const pack = state.regionCache.get(state.activeRegionSlug);
      if (pack) {
        els.layerMunis.querySelectorAll(".map-muni").forEach((el) => {
          const m = pack.muniById.get(Number(el.dataset.mid));
          if (m) el.setAttribute("fill", getMuniColor(m));
        });
      }
      renderOverlays();
      return;
    }

    if (state.granularity === "regions") {
      els.layerBase.querySelectorAll(".map-region").forEach((el) => {
        const r = state.regionBySlug.get(el.dataset.slug);
        if (r) el.setAttribute("fill", getAreaColor(r.metrics));
      });
    } else if (state.granularity === "provinces") {
      els.layerBase.querySelectorAll(".map-province").forEach((el) => {
        const p = state.provByCode.get(Number(el.dataset.pcode));
        if (p) el.setAttribute("fill", getAreaColor(p.metrics));
      });
    } else {
      els.layerBase.querySelectorAll(".map-college").forEach((el) => {
        const c = state.collegeById.get(Number(el.dataset.cid));
        if (c) el.setAttribute("fill", getAreaColor(c.metrics));
      });
    }
    renderOverlays();
  }

  // =========================================================================
  // Navigation Transitions (Italy <-> Region <-> Municipality)
  // =========================================================================
  async function enterRegion(slug, muniIdToSelect = null) {
    const reg = state.regionBySlug.get(slug);
    if (!reg) return;
    state.activeRegionSlug = slug;
    state.selectedMuniId = muniIdToSelect;
    state.selectedProvCode = null;
    state.selectedCollegeId = null;
    state.selectedMepId = null;

    els.btnBackItaly.hidden = false;
    els.hint.textContent = "Click any municipality · Neighbor switches region";
    renderSubControls();
    renderBreadcrumbs();
    renderLegend();
    renderBaseLayer();
    animateViewBox(computeRegionViewBox(reg.bbox));

    await renderRegionMunicipalities(slug);
    if (muniIdToSelect) {
      highlightSelectedMuni();
    }
    renderBreadcrumbs();
    renderInspector();
  }

  function exitToItaly() {
    state.activeRegionSlug = null;
    state.selectedMuniId = null;
    state.selectedProvCode = null;
    state.selectedCollegeId = null;
    state.selectedMepId = null;

    els.layerMunis.innerHTML = "";
    els.btnBackItaly.hidden = true;
    els.hint.textContent = state.granularity === "regions"
      ? "Click any region to zoom into its municipalities"
      : state.granularity === "provinces"
        ? "Click province to inspect · Double-click for region"
        : "Click any college to inspect its seats";

    renderSubControls();
    renderBreadcrumbs();
    renderLegend();
    renderBaseLayer();
    animateViewBox([0, 0, 800, 960]);
    renderInspector();
  }

  function selectMunicipality(muniId) {
    state.selectedMuniId = state.selectedMuniId === muniId ? null : muniId;
    state.selectedMepId = null;
    highlightSelectedMuni();
    renderBreadcrumbs();
    renderInspector();
  }

  function highlightSelectedMuni() {
    els.layerMunis.querySelectorAll(".map-muni.selected").forEach((el) => el.classList.remove("selected"));
    if (state.selectedMuniId != null) {
      const target = els.layerMunis.querySelector(`.map-muni[data-mid="${state.selectedMuniId}"]`);
      if (target) {
        target.classList.add("selected");
        target.parentNode.appendChild(target); // raise to top
      }
    }
  }

  async function jumpToMunicipality(regSlug, muniId) {
    if (state.activeRegionSlug === regSlug) {
      state.selectedMuniId = muniId;
      highlightSelectedMuni();
      renderBreadcrumbs();
      renderInspector();
    } else {
      await enterRegion(regSlug, muniId);
    }
    document.querySelector(".workbench-card").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function jumpToMep(mepId) {
    const mep = state.mepById.get(mepId);
    if (!mep) return;
    state.view = "parliament";
    state.subModes.parliament = "birthplaces";
    syncViewPills();
    if (mep.birthRegSlug && mep.birthProCom) {
      await enterRegion(mep.birthRegSlug, mep.birthProCom);
    } else {
      renderSubControls();
      recolorMap();
      renderLegend();
    }
    state.selectedMepId = mepId;
    renderInspector();
    document.querySelector(".workbench-card").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderBreadcrumbs() {
    const parts = [];
    if (!state.activeRegionSlug && !state.selectedProvCode && !state.selectedCollegeId) {
      parts.push(`<span class="crumb-current">Italy (All 20 Regions)</span>`);
    } else {
      parts.push(`<button class="crumb-btn" id="bc-italy">Italy</button>`);
      if (state.activeRegionSlug) {
        const reg = state.regionBySlug.get(state.activeRegionSlug);
        const col = state.collegeById.get(reg.collegeId);
        parts.push(`<span class="crumb-sep">›</span><span class="crumb-sep">${escHtml(col.code)} · ${escHtml(col.name)}</span>`);
        if (state.selectedMuniId) {
          parts.push(`<span class="crumb-sep">›</span><button class="crumb-btn" id="bc-reg">${escHtml(reg.name)}</button>`);
          const pack = state.regionCache.get(state.activeRegionSlug);
          const m = pack?.muniById.get(state.selectedMuniId);
          if (m) parts.push(`<span class="crumb-sep">›</span><span class="crumb-current">${escHtml(m.n)} (${escHtml(m.sg)})</span>`);
        } else {
          parts.push(`<span class="crumb-sep">›</span><span class="crumb-current">${escHtml(reg.name)}</span>`);
        }
      } else if (state.selectedProvCode) {
        const p = state.provByCode.get(state.selectedProvCode);
        parts.push(`<span class="crumb-sep">›</span><span class="crumb-current">${escHtml(p.name)} (${escHtml(p.sigla)})</span>`);
      } else if (state.selectedCollegeId) {
        const c = state.collegeById.get(state.selectedCollegeId);
        parts.push(`<span class="crumb-sep">›</span><span class="crumb-current">${escHtml(c.code)} · ${escHtml(c.name)}</span>`);
      }
    }
    els.breadcrumbs.innerHTML = parts.join("");
    const bi = document.getElementById("bc-italy");
    if (bi) bi.addEventListener("click", exitToItaly);
    const br = document.getElementById("bc-reg");
    if (br) br.addEventListener("click", () => { state.selectedMuniId = null; highlightSelectedMuni(); renderBreadcrumbs(); renderInspector(); });
  }

  // =========================================================================
  // Hover Tooltips
  // =========================================================================
  function showRawTooltip(event, title, subtitle, rows) {
    els.tooltip.innerHTML = `
      <div class="tt-title">${escHtml(title)}</div>
      <div class="tt-sub">${escHtml(subtitle)}</div>
      ${rows.map(([k, v]) => `<div class="tt-row"><span class="tt-key">${escHtml(k)}</span><span class="tt-val">${escHtml(v)}</span></div>`).join("")}
    `;
    els.tooltip.classList.add("visible");
    positionTooltip(event);
  }

  function showAreaTooltip(event, title, subtitle, m) {
    const v = state.view;
    const sm = state.subModes[v];
    let rows = [];
    if (v === "party") {
      rows = [
        ["Winner", PARTY_NAMES[m.winnerParty] || m.winnerParty],
        ["Lead over #2", `+${fmtPct(m.marginPct)}`],
        ["Valid votes", fmtInt.format(m.validVotes)],
        ["Turnout", fmtPct(m.turnoutPct)],
      ];
    } else if (v === "local") {
      const lp = state.localParty;
      const loc = m.local[lp] || m.local.ALL;
      rows = [
        ["Comuni w/ local #1", `${fmtPct(loc.pctMuniBornReg)} (${fmtInt.format(loc.muniBornRegCount)}/${fmtInt.format(loc.muniTotal)})`],
        ["Prefs to college-born", fmtPct(loc.pctPrefBornCol ?? m.pctPrefBornCol)],
        ["Prefs to region-born", fmtPct(loc.pctPrefBornReg ?? m.pctPrefBornReg)],
      ];
    } else if (v === "parliament") {
      rows = [
        ["Seated MEPs born here", `${m.parliament.mepBornCount} (in ${m.parliament.muniWithMepCount} comuni)`],
        ["Elected → Seated retention", fmtPct(m.parliament.electedToSeatedPct)],
        ["Waived elected prefs", fmtShort(m.parliament.waivedElectedPrefs)],
        ["Seated MEP prefs / voters", fmtPct(m.parliament.effectiveMepVoterPct)],
      ];
    } else if (v === "towny") {
      rows = [
        ["Non-elected prefs (Slide 18)", fmtPct(m.towny.nonElectedPrefPct)],
        ["Non-Parliament prefs", fmtPct(m.towny.nonMepPrefPct)],
        ...(m.towny.topNonElected ? [["Top non-elected", `${m.towny.topNonElected.name} (${fmtPct(m.towny.topNonElected.sharePct)})`]] : []),
      ];
    } else {
      rows = [
        ["Prefs per 100 votes", `${m.prefRate.toFixed(1)}`],
        ["Total preferences", fmtInt.format(m.totalPrefs)],
        ["Voter turnout", fmtPct(m.turnoutPct)],
      ];
    }
    showRawTooltip(event, title, subtitle, rows);
  }

  function showMuniTooltip(event, m, regName) {
    const v = state.view;
    let rows = [];
    if (v === "party") {
      const winShare = m.vv > 0 && m.pv.length ? (100 * m.pv[0][1]) / m.vv : 0;
      rows = [
        ["Winning list", `${PARTY_NAMES[m.wp] || m.wp} (${fmtPct(winShare)})`],
        ["Margin over #2", `+${fmtPct(m.mg)}`],
        ["Voters", fmtInt.format(m.vo)],
      ];
    } else if (v === "local") {
      const rec = m.loc[state.localParty];
      if (rec) {
        rows = [
          ["#1 Candidate", `${rec[2]} (${fmtInt.format(rec[4])})`],
          ["Born in", `${rec[3]} (${rec[0] ? "Same region" : "Outside region"})`],
          ["Local-born pref share", fmtPct(rec[5])],
        ];
      } else {
        rows = [["Status", "No preferences cast for this party"]];
      }
    } else if (v === "parliament") {
      rows = [
        ["Seated MEPs born here", String(m.ep.mb)],
        ["Elected → Seated retention", fmtPct(m.ep.es)],
        ["Seated MEP prefs / total prefs", fmtPct(m.ep.mp)],
        ["Seated MEP prefs / voters", fmtPct(m.ep.mv)],
      ];
    } else if (v === "towny") {
      rows = [
        ["Non-elected prefs", fmtPct(m.tw.ne)],
        ["Non-Parliament prefs", fmtPct(m.tw.nm)],
        ["#1 Domination share", fmtPct(m.tw.dm)],
        ...(m.tw.tn ? [["Top non-elected", `${m.tw.tn[0]} (${fmtPct(m.tw.tn[3])})`]] : []),
      ];
    } else {
      const rate = m.vv > 0 ? (100 * m.pf) / m.vv : 0;
      const turn = m.el > 0 ? (100 * m.vo) / m.el : 0;
      rows = [
        ["Prefs per 100 votes", rate.toFixed(1)],
        ["Total preferences", fmtInt.format(m.pf)],
        ["Voter turnout", fmtPct(turn)],
      ];
    }
    showRawTooltip(event, `${m.n} (${m.sg})`, `${m.pr} · ${regName}`, rows);
  }

  function positionTooltip(e) {
    const pad = 14;
    const tw = els.tooltip.offsetWidth || 240;
    const th = els.tooltip.offsetHeight || 110;
    let x = e.clientX + pad;
    let y = e.clientY + pad;
    if (x + tw > window.innerWidth - 10) x = e.clientX - tw - pad;
    if (y + th > window.innerHeight - 10) y = e.clientY - th - pad;
    els.tooltip.style.left = `${Math.max(8, x)}px`;
    els.tooltip.style.top = `${Math.max(8, y)}px`;
  }

  function hideTooltip() {
    els.tooltip.classList.remove("visible");
  }

  // =========================================================================
  // Synchronized Right Inspector Panel
  // =========================================================================
  function renderInspector() {
    if (!state.summary) return;

    // 1. Municipality locked view
    if (state.activeRegionSlug && state.selectedMuniId != null) {
      const reg = state.regionBySlug.get(state.activeRegionSlug);
      const pack = state.regionCache.get(state.activeRegionSlug);
      const m = pack?.muniById.get(state.selectedMuniId);
      if (m) {
        renderMunicipalityInspector(m, reg);
        return;
      }
    }

    // 2. Region view
    if (state.activeRegionSlug) {
      const reg = state.regionBySlug.get(state.activeRegionSlug);
      const col = state.collegeById.get(reg.collegeId);
      renderAreaInspector(
        reg.name,
        `${col.code} · ${col.name} College (${col.seats} seats) · ${fmtInt.format(reg.muniCount)} municipalities`,
        "Region",
        reg.metrics,
        null
      );
      return;
    }

    // 3. Province view
    if (state.selectedProvCode != null) {
      const p = state.provByCode.get(state.selectedProvCode);
      renderAreaInspector(
        `${p.name} (${p.sigla})`,
        `${p.regionName} · ${fmtInt.format(p.muniCount)} municipalities`,
        "Province",
        p.metrics,
        { label: `Zoom into ${p.regionName} municipalities →`, onClick: () => enterRegion(p.regionSlug) }
      );
      return;
    }

    // 4. College view
    if (state.selectedCollegeId != null) {
      const c = state.collegeById.get(state.selectedCollegeId);
      renderAreaInspector(
        `${c.code} · ${c.name}`,
        `${c.itName} · ${c.seats} EU Parliament seats · ~${fmtInt.format(c.votersPerSeat)} voters/seat`,
        "Electoral College",
        c.metrics,
        null
      );
      return;
    }

    // 5. Default: All Italy
    renderAreaInspector(
      "Italy (All 20 Regions)",
      "26 May 2019 European Parliament Election · 7,915 municipalities · 76 seats",
      "National Overview",
      state.summary.meta.national,
      null
    );
  }

  function renderPartyBarsHtml(partyVotes, totalValid) {
    return `<ul class="bar-list">${partyVotes
      .slice(0, 6)
      .map(([code, cnt]) => {
        const pct = totalValid > 0 ? (100 * cnt) / totalValid : 0;
        return `<li class="bar-row">
          <span class="bar-name"><span class="party-dot" style="background:${PARTY_COLORS[code] || PARTY_COLORS.OTHER}"></span>${escHtml(PARTY_NAMES[code] || code)}</span>
          <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, pct * 1.65).toFixed(1)}%;background:${PARTY_COLORS[code] || PARTY_COLORS.OTHER}"></div></div>
          <span class="bar-pct">${fmtPct(pct)}</span>
        </li>`;
      })
      .join("")}</ul>`;
  }

  function renderMepCardsHtml(ids) {
    if (!ids || !ids.length) {
      return `<div class="callout-box"><strong>0 native-born MEPs.</strong> No elected candidate who took a seat in the 2019–2024 European Parliament was born in this area.</div>`;
    }
    return `<div class="cand-list">${ids
      .map((id) => {
        const m = state.mepById.get(id);
        if (!m) return "";
        const st = MEP_STATUS_META[m.status] || { label: m.status, cls: "badge-none" };
        const colNote = m.seatedCollege ? `Seated in College ${state.collegeById.get(m.seatedCollege).code}` : "Waived all 5 colleges";
        return `<div class="cand-row clickable" data-jump-mep="${m.id}">
          <div class="cand-left">
            <div class="cand-name">
              <span class="party-dot" style="background:${PARTY_COLORS[m.party] || PARTY_COLORS.OTHER}"></span>
              ${escHtml(m.name)}
              <span class="status-badge ${st.cls}">${st.label}</span>
            </div>
            <div class="cand-meta">Born in ${escHtml(m.birthCity)} (${escHtml(m.birthProv)}) · ${escHtml(colNote)}</div>
          </div>
          <div class="cand-right">
            <div class="cand-prefs">${fmtShort(m.totalPrefs)}</div>
            <div class="cand-meta">prefs</div>
          </div>
        </div>`;
      })
      .join("")}</div>`;
  }

  function renderAreaInspector(title, subtitle, eyebrow, m, actionBtn) {
    const v = state.view;
    let kpis = [];
    let bodyHtml = "";

    if (v === "party") {
      kpis = [
        { val: PARTY_NAMES[m.winnerParty] || m.winnerParty, lbl: "Winning list", cls: "accent-box" },
        { val: `+${fmtPct(m.marginPct)}`, lbl: `Lead over ${PARTY_NAMES[m.runnerUpParty] || m.runnerUpParty}` },
        { val: fmtShort(m.validVotes), lbl: "Valid list votes" },
        { val: fmtPct(m.turnoutPct), lbl: `Turnout (${fmtShort(m.voters)} voters)` },
      ];
      bodyHtml = `
        <div>
          <h3 class="insp-section-title">Leading Party Lists</h3>
          ${renderPartyBarsHtml(m.partyVotes, m.validVotes)}
        </div>
        ${m.topCandidates ? renderTopCandidatesBlock(m.topCandidates, "Top Voted Candidates") : ""}`;
    } else if (v === "local") {
      const lp = state.localParty;
      const loc = m.local[lp] || m.local.ALL;
      const pLbl = lp === "ALL" ? "All Parties" : PARTY_NAMES[lp];
      kpis = [
        { val: fmtPct(loc.pctMuniBornReg), lbl: `Comuni where #1 born in region (${pLbl})`, cls: "accent-box" },
        { val: `${fmtInt.format(loc.muniBornRegCount)} / ${fmtInt.format(loc.muniTotal)}`, lbl: "Municipalities with local #1" },
        { val: fmtPct(loc.pctPrefBornCol ?? m.pctPrefBornCol), lbl: "Prefs to college-born candidates" },
        { val: fmtPct(loc.pctPrefBornReg ?? m.pctPrefBornReg), lbl: "Prefs to region-born candidates" },
      ];
      // Breakdown across the 5 parties
      const partyRows = MAJOR_PARTIES.map((pc) => {
        const pl = m.local[pc];
        if (!pl) return "";
        return `<li class="bar-row">
          <span class="bar-name"><span class="party-dot" style="background:${PARTY_COLORS[pc]}"></span>${PARTY_NAMES[pc]}</span>
          <div class="bar-track"><div class="bar-fill" style="width:${pl.pctMuniBornReg}%;background:${PARTY_COLORS[pc]}"></div></div>
          <span class="bar-pct">${fmtPct(pl.pctMuniBornReg)}</span>
        </li>`;
      }).join("");
      bodyHtml = `
        <div>
          <h3 class="insp-section-title">Local #1 Candidate Share by Party (Slides 22–24)</h3>
          <ul class="bar-list">${partyRows}</ul>
        </div>
        <div class="callout-box">
          <strong>Why the gap?</strong> In 2019, Lega (Salvini, born in Milan) and Fratelli d'Italia (Meloni, born in Rome) ran their national leaders in all 5 colleges, pushing native-born #1 rates down sharply outside their home regions—while M5S and PD drew mostly local winners.
        </div>`;
    } else if (v === "parliament") {
      const p = m.parliament;
      const retainedPct = p.electedToSeatedPct;
      const waivedPct = p.waivedShareOfElectedPct;
      kpis = [
        { val: `${p.mepBornCount}`, lbl: `Actual seated MEPs born here (${p.muniWithMepCount} comuni)`, cls: p.mepBornCount === 0 ? "warn-box" : "accent-box" },
        { val: `${p.mepBornSameCollegeCount} / ${p.mepBornCount}`, lbl: "Born here & representing home college" },
        { val: fmtPct(retainedPct), lbl: "Elected (E) prefs → actually seated here" },
        { val: fmtPct(p.effectiveMepVoterPct), lbl: "Seated MEP prefs ÷ total voters" },
      ];
      const allBornIds = Array.from(new Set([...(p.mepBornIds || []), ...(p.electedBornIds || [])]));
      bodyHtml = `
        <div>
          <h3 class="insp-section-title">Elected Candidates → Who Actually Took the Seat</h3>
          <div class="stacked-bar" aria-label="Elected preferences split between seated and waived">
            <div class="stacked-seg" style="width:${retainedPct}%;background:#0b5375" title="Took seat in this college: ${fmtPct(retainedPct)}"></div>
            <div class="stacked-seg" style="width:${waivedPct}%;background:#d55e00" title="Waived this college seat: ${fmtPct(waivedPct)}"></div>
          </div>
          <div class="stacked-legend">
            <span><span class="party-dot" style="display:inline-block;background:#0b5375;margin-right:4px"></span>Seated in college: <strong>${fmtShort(p.seatedElectedPrefs)}</strong> (${fmtPct(retainedPct)})</span>
            <span><span class="party-dot" style="display:inline-block;background:#d55e00;margin-right:4px"></span>Waived seat: <strong>${fmtShort(p.waivedElectedPrefs)}</strong> (${fmtPct(waivedPct)})</span>
          </div>
        </div>
        <div>
          <h3 class="insp-section-title">Elected &amp; Seated MEPs Born Here (${allBornIds.length})</h3>
          ${allBornIds.length <= 18
            ? renderMepCardsHtml(allBornIds)
            : `<div class="callout-box"><strong>${p.mepBornCount} seated MEPs</strong> and <strong>${p.electedBornCount} initially elected leaders</strong> were born across Italy (${state.summary.meta.zeroMepRegions.length} regions had 0: ${state.summary.meta.zeroMepRegions.join(", ")}). Click any region or orange birthplace bubble on the map to list its MEPs.</div>`}
        </div>`;
    } else if (v === "towny") {
      const tw = m.towny;
      kpis = [
        { val: fmtPct(tw.nonElectedPrefPct), lbl: "Prefs to non-elected (Slide 18)", cls: "accent-box" },
        { val: fmtPct(tw.nonMepPrefPct), lbl: "Prefs to non-Parliament candidates" },
        { val: fmtPct(tw.topCandDominancePct || 0), lbl: "Single #1 candidate share" },
        { val: fmtShort(m.totalPrefs), lbl: "Total candidate preferences" },
      ];
      const tne = tw.topNonElected;
      bodyHtml = `
        ${tne ? `<div class="callout-box">
          <strong>Top non-elected candidate here:</strong> ${escHtml(tne.name)} (${PARTY_NAMES[tne.party] || tne.party}) won <strong>${fmtInt.format(tne.prefs)} preferences</strong> (${fmtPct(tne.sharePct)} of all preferences in this area) without obtaining a seat.
        </div>` : ""}
        ${m.topCandidates ? renderTopCandidatesBlock(m.topCandidates, "Top Candidates in Area") : ""}
        <div class="callout-box">
          <strong>Study takeaway:</strong> Even in regions with huge non-elected preference shares (like Sardinia at 66.1% non-elected / 81.8% non-MEP and Valle d'Aosta at 67.3%), preferences fragment across dozens of local contenders and rarely shift seat totals.
        </div>`;
    } else {
      kpis = [
        { val: `${m.prefRate.toFixed(1)}`, lbl: "Preferences per 100 valid votes", cls: "accent-box" },
        { val: fmtPct(m.turnoutPct), lbl: "Voter turnout" },
        { val: fmtShort(m.totalPrefs), lbl: "Total candidate preferences" },
        { val: fmtShort(m.electors), lbl: "Eligible electors" },
      ];
      bodyHtml = `
        <div>
          <h3 class="insp-section-title">Leading Party Lists</h3>
          ${renderPartyBarsHtml(m.partyVotes, m.validVotes)}
        </div>
        ${m.topCandidates ? renderTopCandidatesBlock(m.topCandidates, "Most Preferred Candidates") : ""}`;
    }

    els.inspector.innerHTML = `
      <div class="insp-header fade-in">
        <div class="insp-eyebrow">
          <span>${escHtml(eyebrow)}</span>
          ${actionBtn ? `<button class="crumb-btn" id="insp-action-btn">${escHtml(actionBtn.label)}</button>` : ""}
        </div>
        <h2 class="insp-title">${escHtml(title)}</h2>
        <p class="insp-subtitle">${escHtml(subtitle)}</p>
      </div>
      <div class="kpi-grid">
        ${kpis.map((k) => `<div class="kpi-box ${k.cls || ""}"><div class="kpi-val">${escHtml(k.val)}</div><div class="kpi-lbl">${escHtml(k.lbl)}</div></div>`).join("")}
      </div>
      ${bodyHtml}
    `;

    const ab = document.getElementById("insp-action-btn");
    if (ab && actionBtn) ab.addEventListener("click", actionBtn.onClick);
    els.inspector.querySelectorAll("[data-jump-mep]").forEach((el) => {
      el.addEventListener("click", () => jumpToMep(Number(el.dataset.jumpMep)));
    });
  }

  function renderTopCandidatesBlock(cands, heading) {
    return `<div>
      <h3 class="insp-section-title">${escHtml(heading)}</h3>
      <div class="cand-list">${cands
        .slice(0, 5)
        .map((c) => {
          const st = STATUS_META[c.status] || STATUS_META[0];
          const locBadge = c.bornInReg ? `<span class="status-badge badge-local">Born in region</span>` : `<span class="status-badge badge-outside">Born: ${escHtml(c.birth)}</span>`;
          return `<div class="cand-row">
            <div class="cand-left">
              <div class="cand-name">
                <span class="party-dot" style="background:${PARTY_COLORS[c.party] || PARTY_COLORS.OTHER}"></span>
                ${escHtml(c.name)}
              </div>
              <div class="cand-meta"><span class="status-badge ${st.cls}">${st.label}</span> ${locBadge}</div>
            </div>
            <div class="cand-right">
              <div class="cand-prefs">${fmtInt.format(c.prefs)}</div>
              <div class="cand-meta">${fmtPct(c.sharePct)}</div>
            </div>
          </div>`;
        })
        .join("")}</div>
    </div>`;
  }

  function renderMunicipalityInspector(m, reg) {
    const turn = m.el > 0 ? (100 * m.vo) / m.el : 0;
    const prefRate = m.vv > 0 ? (100 * m.pf) / m.vv : 0;
    const locAll = m.loc[state.localParty] || m.loc.ALL;

    let kpis = [];
    if (state.view === "parliament") {
      kpis = [
        { val: `${m.ep.mb}`, lbl: "Seated MEPs born in this comune", cls: m.ep.mb > 0 ? "accent-box" : "" },
        { val: fmtPct(m.ep.es), lbl: "Elected (E) prefs → actually seated" },
        { val: fmtPct(m.ep.mp), lbl: "All prefs → seated college MEPs" },
        { val: fmtPct(m.ep.mv), lbl: "Seated MEP prefs ÷ voters" },
      ];
    } else if (state.view === "local") {
      kpis = [
        { val: locAll ? (locAll[0] ? "Yes (Local)" : "No (Outsider)") : "—", lbl: `#1 born in ${reg.name}?`, cls: locAll && locAll[0] ? "accent-box" : "warn-box" },
        { val: locAll ? fmtPct(locAll[5]) : "—", lbl: "Prefs to region-born candidates" },
        { val: locAll ? locAll[3] : "—", lbl: "Birthplace of #1 candidate" },
        { val: fmtInt.format(m.pf), lbl: "Total preferences cast" },
      ];
    } else if (state.view === "towny") {
      kpis = [
        { val: fmtPct(m.tw.ne), lbl: "Non-elected prefs (Slide 18)", cls: "accent-box" },
        { val: fmtPct(m.tw.nm), lbl: "Non-Parliament prefs" },
        { val: fmtPct(m.tw.dm), lbl: "#1 candidate share of town prefs" },
        { val: fmtInt.format(m.pf), lbl: "Total preferences cast" },
      ];
    } else {
      kpis = [
        { val: PARTY_NAMES[m.wp] || m.wp, lbl: `Winner (+${fmtPct(m.mg)} margin)`, cls: "accent-box" },
        { val: fmtPct(turn), lbl: `Turnout (${fmtInt.format(m.vo)} / ${fmtInt.format(m.el)})` },
        { val: `${prefRate.toFixed(1)}`, lbl: "Prefs per 100 valid votes" },
        { val: fmtPct(m.ep.es), lbl: "Elected → seated retention" },
      ];
    }

    const bornBlock = m.ep.ml && m.ep.ml.length
      ? `<div><h3 class="insp-section-title">Elected / Seated MEPs Born in ${escHtml(m.n)}</h3>${renderMepCardsHtml(m.ep.ml)}</div>`
      : "";

    const townCands = (m.tc || []).map(([name, party, prefs, birth, bornReg, status]) => ({
      name,
      party,
      prefs,
      sharePct: m.pf > 0 ? (100 * prefs) / m.pf : 0,
      birth,
      bornInReg: bornReg === 1,
      status,
    }));

    const neCallout = m.tw.tn
      ? `<div class="callout-box"><strong>Top non-elected candidate in ${escHtml(m.n)}:</strong> ${escHtml(m.tw.tn[0])} (${PARTY_NAMES[m.tw.tn[1]] || m.tw.tn[1]}, born in ${escHtml(m.tw.tn[4])}) received <strong>${fmtInt.format(m.tw.tn[2])} preferences</strong> (${fmtPct(m.tw.tn[3])} of the town's preferences).</div>`
      : "";

    els.inspector.innerHTML = `
      <div class="insp-header fade-in">
        <div class="insp-eyebrow">
          <span>Municipality · ${escHtml(m.pr)} (${escHtml(m.sg)})</span>
          <button class="crumb-btn" id="insp-back-reg">← Back to ${escHtml(reg.name)}</button>
        </div>
        <h2 class="insp-title">${escHtml(m.n)}</h2>
        <p class="insp-subtitle">${escHtml(reg.name)} · ${fmtInt.format(m.vv)} valid list votes · ${fmtInt.format(m.pf)} candidate preferences</p>
      </div>
      <div class="kpi-grid">
        ${kpis.map((k) => `<div class="kpi-box ${k.cls || ""}"><div class="kpi-val">${escHtml(k.val)}</div><div class="kpi-lbl">${escHtml(k.lbl)}</div></div>`).join("")}
      </div>
      ${bornBlock}
      <div>
        <h3 class="insp-section-title">Party Vote Shares</h3>
        ${renderPartyBarsHtml(m.pv, m.vv)}
      </div>
      ${townCands.length ? renderTopCandidatesBlock(townCands, "Top Voted Candidates in Municipality") : ""}
      ${neCallout}
    `;

    document.getElementById("insp-back-reg")?.addEventListener("click", () => {
      state.selectedMuniId = null;
      highlightSelectedMuni();
      renderBreadcrumbs();
      renderInspector();
    });
    els.inspector.querySelectorAll("[data-jump-mep]").forEach((el) => {
      el.addEventListener("click", () => jumpToMep(Number(el.dataset.jumpMep)));
    });
  }

  // =========================================================================
  // Global Search (Regions + 78 MEPs/Leaders + All 7,915 Municipalities!)
  // =========================================================================
  function setupSearch() {
    els.searchInput.addEventListener("focus", ensureMuniIndex);
    els.searchInput.addEventListener("input", async () => {
      const q = normalizeText(els.searchInput.value);
      els.searchClear.classList.toggle("visible", q.length > 0);
      if (q.length < 2) {
        els.searchDropdown.classList.remove("open");
        return;
      }
      await ensureMuniIndex();
      const results = [];

      // 1. Regions
      for (const r of state.summary.regions) {
        if (normalizeText(r.name).includes(q)) {
          results.push({ type: "region", title: r.name, sub: `${r.muniCount} municipalities`, tag: "Region", onPick: () => enterRegion(r.slug) });
        }
      }
      // 2. MEPs & Elected leaders
      for (const m of state.summary.meps) {
        if (normalizeText(m.name).includes(q) || normalizeText(m.birthCity).includes(q)) {
          results.push({
            type: "mep",
            title: m.name,
            sub: `${PARTY_NAMES[m.party] || m.party} · Born ${m.birthCity} · ${fmtShort(m.totalPrefs)} prefs`,
            tag: m.isMep ? "MEP" : "Waived",
            onPick: () => jumpToMep(m.id),
          });
        }
      }
      // 3. Municipalities
      if (state.muniIndex) {
        const starts = [];
        const contains = [];
        for (const [id, name, sg, slug] of state.muniIndex) {
          const nn = normalizeText(name);
          if (nn.startsWith(q)) starts.push([id, name, sg, slug]);
          else if (nn.includes(q)) contains.push([id, name, sg, slug]);
          if (starts.length >= 10 && contains.length >= 10) break;
        }
        for (const [id, name, sg, slug] of [...starts, ...contains].slice(0, 12)) {
          const reg = state.regionBySlug.get(slug);
          results.push({
            type: "muni",
            title: `${name} (${sg})`,
            sub: reg ? reg.name : slug,
            tag: "Comune",
            onPick: () => jumpToMunicipality(slug, id),
          });
        }
      }

      if (!results.length) {
        els.searchDropdown.innerHTML = `<div class="search-item"><span class="si-sub">No matching region, MEP, or municipality.</span></div>`;
      } else {
        els.searchDropdown.innerHTML = results
          .slice(0, 14)
          .map(
            (r, idx) => `<button class="search-item" data-sidx="${idx}">
              <div><div class="si-title">${escHtml(r.title)}</div><div class="si-sub">${escHtml(r.sub)}</div></div>
              <span class="search-tag">${escHtml(r.tag)}</span>
            </button>`
          )
          .join("");
        els.searchDropdown.querySelectorAll("[data-sidx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const item = results[Number(btn.dataset.sidx)];
            els.searchDropdown.classList.remove("open");
            els.searchInput.value = item.title;
            els.searchClear.classList.add("visible");
            item.onPick();
          });
        });
      }
      els.searchDropdown.classList.add("open");
    });

    els.searchClear.addEventListener("click", () => {
      els.searchInput.value = "";
      els.searchClear.classList.remove("visible");
      els.searchDropdown.classList.remove("open");
      els.searchInput.focus();
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrap")) els.searchDropdown.classList.remove("open");
    });
  }

  // =========================================================================
  // Study Deep-Dive Charts (Chapters I–IV, Slides 5–39)
  // =========================================================================
  // Simple squarified treemap layout
  function layoutTreemap(items, x, y, w, h) {
    const total = items.reduce((s, d) => s + d.value, 0);
    if (!total || !items.length) return [];
    const sorted = [...items].sort((a, b) => b.value - a.value);
    const rects = [];

    function slice(list, rx, ry, rw, rh, sum) {
      if (!list.length) return;
      if (list.length === 1) {
        rects.push({ ...list[0], x: rx, y: ry, w: rw, h: rh });
        return;
      }
      // Binary balanced split for clean, readable aspect ratios
      let acc = 0;
      let splitIdx = 1;
      for (let i = 0; i < list.length - 1; i++) {
        acc += list[i].value;
        splitIdx = i + 1;
        if (acc >= sum * 0.45) break;
      }
      const left = list.slice(0, splitIdx);
      const right = list.slice(splitIdx);
      const leftSum = left.reduce((s, d) => s + d.value, 0);
      const frac = leftSum / sum;
      if (rw >= rh) {
        const lw = rw * frac;
        slice(left, rx, ry, lw, rh, leftSum);
        slice(right, rx + lw, ry, rw - lw, rh, sum - leftSum);
      } else {
        const lh = rh * frac;
        slice(left, rx, ry, rw, lh, leftSum);
        slice(right, rx, ry + lh, rw, rh - lh, sum - leftSum);
      }
    }
    slice(sorted, x, y, w, h, total);
    return rects;
  }

  function renderTreemap() {
    const wrap = document.getElementById("treemap-container");
    const foot = document.getElementById("treemap-footnote");
    const mode = state.treemapMode;
    const W = wrap.clientWidth || 1000;
    const H = wrap.clientHeight || 350;

    // Filter people by mode & group by party
    const people = state.summary.meps.filter((m) => (mode === "elected" ? m.isElected : m.isMep));
    const byParty = new Map();
    for (const p of people) {
      const val = mode === "elected" ? p.totalPrefs : (p.seatedCollegePrefs || p.totalPrefs);
      if (!byParty.has(p.party)) byParty.set(p.party, []);
      byParty.get(p.party).push({ ...p, value: val });
    }

    const partyGroups = [...byParty.entries()].map(([party, list]) => ({
      party,
      list,
      value: list.reduce((s, d) => s + d.value, 0),
    }));

    const partyRects = layoutTreemap(partyGroups, 0, 0, W, H);
    wrap.innerHTML = "";

    for (const pr of partyRects) {
      const subRects = layoutTreemap(pr.list, pr.x, pr.y, pr.w, pr.h);
      const bg = PARTY_COLORS[pr.party] || PARTY_COLORS.OTHER;
      const fg = contrastText(bg);
      for (const r of subRects) {
        const div = document.createElement("div");
        const waivedClass = mode === "elected" && r.status === "waived_all" ? " waived-hatch" : "";
        div.className = `tm-cell${waivedClass}`;
        div.style.left = `${r.x}px`;
        div.style.top = `${r.y}px`;
        div.style.width = `${r.w}px`;
        div.style.height = `${r.h}px`;
        div.style.backgroundColor = bg;
        div.style.color = fg;

        const shortDisplayName = (fullName) => {
          const parts = fullName.split(" ");
          return parts.length > 2 ? `${parts[0]} ${parts[parts.length - 1]}` : fullName;
        };
        if (r.w > 88 && r.h > 34) {
          const labelName = r.w < 130 ? shortDisplayName(r.name) : r.name;
          const tag = mode === "elected" && r.status === "waived_all" && r.w > 130 ? " · WAIVED" : mode === "seated" && r.status === "replacement_seated" && r.w > 135 ? " · REPL." : "";
          div.innerHTML = `<span class="tm-name">${escHtml(labelName)}${tag}</span>${r.h > 54 && r.w > 92 ? `<span class="tm-val">${fmtShort(r.value)} prefs</span>` : ""}`;
        } else if (r.w > 44 && r.h > 20) {
          const last = r.name.split(" ").slice(-1)[0];
          div.innerHTML = `<span class="tm-name" style="font-size:0.65rem;white-space:nowrap">${escHtml(last)}</span>`;
        }

        div.addEventListener("mousemove", (e) => {
          const st = MEP_STATUS_META[r.status]?.label || r.status;
          showRawTooltip(e, r.name, `${PARTY_NAMES[r.party] || r.party} · Born in ${r.birthCity} (${r.birthProv})`, [
            ["Status", st],
            [mode === "elected" ? "Total preferences (all colleges)" : "Seated college preferences", fmtInt.format(r.value)],
            ["Click", "Locate birthplace on Italy map"],
          ]);
        });
        div.addEventListener("mouseleave", hideTooltip);
        div.addEventListener("click", () => jumpToMep(r.id));
        wrap.appendChild(div);
      }
    }

    foot.innerHTML = mode === "elected"
      ? "<strong>Striped tiles waived all 5 seats:</strong> Matteo Salvini (2.36M prefs, 58.6% of Lega) and Giorgia Meloni (490k prefs, 40.5% of FdI) never entered the EU Parliament. Switch to <em>Actually Seated</em> to see the 13 replacements step in."
      : "<strong>After seat waivers:</strong> Lega shrinks dramatically without Salvini's 2.36M block, and 13 replacement candidates (combined 509k prefs) take seats vacated by Salvini, Meloni, Berlusconi (South/Islands) and Bartolo (Central).";
  }

  function renderPartyStackChart() {
    const box = document.getElementById("chart-party-stack");
    const parties = state.summary.parties.filter((p) => MAJOR_PARTIES.includes(p.code));
    const W = 560, H = 308, padL = 54, padR = 16, padT = 26, padB = 72;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxV = Math.max(...parties.map((p) => p.votes));
    const bw = (plotW / parties.length) * 0.62;
    const step = plotW / parties.length;

    let svg = `<svg viewBox="0 0 ${W} ${H}" aria-label="List votes, preferences, and top candidate per party">`;
    for (let i = 0; i <= 4; i++) {
      const val = (maxV / 4) * i;
      const y = padT + plotH - (val / maxV) * plotH;
      svg += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e4e2da" stroke-dasharray="3 3"/>`;
      svg += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#6e7d8b">${(val / 1e6).toFixed(1)}M</text>`;
    }

    parties.forEach((p, idx) => {
      const cx = padL + step * idx + step / 2;
      const x = cx - bw / 2;
      const hVotes = (p.votes / maxV) * plotH;
      const hPrefs = (p.prefs / maxV) * plotH;
      const top1 = p.topCandidates[0]?.prefs || 0;
      const hTop1 = (top1 / maxV) * plotH;
      const col = PARTY_COLORS[p.code];

      svg += `<rect x="${x}" y="${padT + plotH - hVotes}" width="${bw}" height="${hVotes}" rx="4" fill="${col}" fill-opacity="0.22" stroke="${col}" stroke-opacity="0.4"/>`;
      svg += `<rect x="${x}" y="${padT + plotH - hPrefs}" width="${bw}" height="${hPrefs}" rx="3" fill="${col}" fill-opacity="0.62"/>`;
      svg += `<rect x="${x}" y="${padT + plotH - hTop1}" width="${bw}" height="${hTop1}" rx="3" fill="${col}"/>`;
      svg += `<text x="${cx}" y="${padT + plotH - hVotes - 6}" text-anchor="middle" font-size="10" font-weight="700" fill="#16212c">${(p.votes / 1e6).toFixed(1)}M</text>`;
      if (hTop1 > 16) {
        svg += `<text x="${cx}" y="${padT + plotH - hTop1 / 2 + 4}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${contrastText(col)}">${p.top1SharePct}%</text>`;
      }
      svg += `<text x="${cx}" y="${padT + plotH + 17}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#16212c">${p.code}</text>`;
      svg += `<text x="${cx}" y="${padT + plotH + 30}" text-anchor="middle" font-size="9" fill="#6e7d8b">#1: ${escHtml((p.topCandidates[0]?.name || "").split(" ").slice(-1)[0])}</text>`;
    });

    // Legend
    svg += `<g transform="translate(${padL},${H - 12})" font-size="10" fill="#4a5968">
      <rect x="0" y="-9" width="11" height="10" rx="2" fill="#0b5375" fill-opacity="0.22" stroke="#0b5375"/><text x="15" y="0">List votes</text>
      <rect x="82" y="-9" width="11" height="10" rx="2" fill="#0b5375" fill-opacity="0.62"/><text x="97" y="0">All preferences</text>
      <rect x="190" y="-9" width="11" height="10" rx="2" fill="#0b5375"/><text x="205" y="0">#1 candidate share (% of party prefs)</text>
    </g></svg>`;
    box.innerHTML = svg;
  }

  function renderInequalityChart() {
    const box = document.getElementById("chart-inequality");
    const order = ["SVP", "LEGA", "FDI", "FI", "M5S", "PD"];
    const parties = order.map((c) => state.summary.parties.find((p) => p.code === c)).filter(Boolean);
    const W = 560, H = 290, padL = 74, padR = 24, padT = 22, padB = 46;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const rowH = plotH / parties.length;

    let svg = `<svg viewBox="0 0 ${W} ${H}" aria-label="Normalized preference concentration per party">`;
    for (let t = 0; t <= 5; t++) {
      const x = padL + (t / 5) * plotW;
      svg += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + plotH}" stroke="#e4e2da" stroke-dasharray="3 3"/>`;
      svg += `<text x="${x}" y="${padT + plotH + 16}" text-anchor="middle" font-size="10" fill="#6e7d8b">${(t * 0.2).toFixed(1)}</text>`;
    }

    parties.forEach((p, idx) => {
      const cy = padT + rowH * idx + rowH / 2;
      svg += `<line x1="${padL}" y1="${cy}" x2="${W - padR}" y2="${cy}" stroke="#eceae3" stroke-width="1.5"/>`;
      svg += `<text x="${padL - 10}" y="${cy + 4}" text-anchor="end" font-size="11" font-weight="700" fill="#16212c">${p.code}</text>`;
      for (const d of p.normDots) {
        const cx = padL + d * plotW;
        svg += `<circle cx="${cx.toFixed(1)}" cy="${cy}" r="2.6" fill="${PARTY_COLORS[p.code]}" fill-opacity="0.55"/>`;
      }
      // Median (Vermilion circle)
      const mx = padL + p.medianNorm * plotW;
      svg += `<circle cx="${mx.toFixed(1)}" cy="${cy}" r="5.5" fill="#d55e00" stroke="#ffffff" stroke-width="1.5"/>`;
      // 50% cumulative threshold (Deep Navy diamond)
      const tx = padL + p.cum50Threshold * plotW;
      svg += `<polygon points="${tx},${cy - 7} ${tx + 6.5},${cy} ${tx},${cy + 7} ${tx - 6.5},${cy}" fill="#0b3b66" stroke="#ffffff" stroke-width="1.5"/>`;
    });

    svg += `<g transform="translate(${padL},${H - 10})" font-size="10" fill="#4a5968">
      <circle cx="5" cy="-3" r="3" fill="#56b4e9"/><text x="13" y="0">Candidates</text>
      <circle cx="88" cy="-3" r="5" fill="#d55e00"/><text x="98" y="0">Median candidate</text>
      <polygon points="208,-9 214,-3 208,3 202,-3" fill="#0b3b66"/><text x="220" y="0">50% cumulative preferences threshold</text>
    </g></svg>`;
    box.innerHTML = svg;
  }

  function renderSeatsMatrix() {
    const wrap = document.getElementById("seats-matrix-wrap");
    const ns = state.summary.study.nonElectedSeats;
    const mat = ns[state.seatsMatrixMode];
    const maxV = state.seatsMatrixMode === "exclMepLower" ? 0.5 : 1.35;

    let html = `<table class="heatmap-table"><thead><tr><th class="row-head">Party</th>${ns.colleges.map((c) => `<th>${escHtml(c)}</th>`).join("")}</tr></thead><tbody>`;
    for (const pcode of ns.parties) {
      const vals = mat[pcode];
      html += `<tr><th class="row-head"><span class="party-dot" style="display:inline-block;background:${PARTY_COLORS[pcode]};margin-right:6px"></span>${PARTY_NAMES[pcode]}</th>`;
      for (const v of vals) {
        const bg = interpRamp("cividis", v / maxV);
        const fg = contrastText(bg);
        html += `<td style="background:${bg};color:${fg}">${v.toFixed(2)}</td>`;
      }
      html += `</tr>`;
    }
    html += `</tbody></table>
      <div class="legend-note" style="margin-top:8px">Values show estimated equivalent EU seats = (preferences to non-elected candidates) ÷ (voters per seat in college). Lower bound divides by 3 since voters may cast up to 3 preferences per ballot.</div>`;
    wrap.innerHTML = html;
  }

  function renderLocalDominationChart() {
    const box = document.getElementById("chart-local-dom");
    const ld = state.summary.study.localDomination;
    const filterCol = state.domCollege;
    const provIndices = [];
    ld.provinces.forEach((p, idx) => {
      if (filterCol === "ALL" || String(p.collegeId) === filterCol) provIndices.push(idx);
    });

    const cands = ld.candidates.slice(0, 18);
    const W = 580, padL = 148, padR = 14, padT = 22, padB = 12;
    const rowH = 16;
    const H = padT + cands.length * rowH + padB;
    const cellW = (W - padL - padR) / provIndices.length;
    const idxPos = new Map(provIndices.map((origIdx, pos) => [origIdx, pos]));
    const shortAxisName = (fullName) => {
      const p = fullName.split(" ");
      return p.length > 2 ? `${p[0]} ${p[p.length - 1]}` : fullName;
    };

    let svg = `<svg viewBox="0 0 ${W} ${H}" aria-label="Candidate preference share across provinces">`;
    // Background
    svg += `<rect x="${padL}" y="${padT}" width="${W - padL - padR}" height="${cands.length * rowH}" fill="#f6ecc8" rx="3"/>`;

    // College vertical separators when ALL
    if (filterCol === "ALL") {
      let lastC = ld.provinces[0].collegeId;
      provIndices.forEach((pIdx, pos) => {
        const c = ld.provinces[pIdx].collegeId;
        if (c !== lastC) {
          const x = padL + pos * cellW;
          svg += `<line x1="${x}" y1="${padT - 6}" x2="${x}" y2="${padT + cands.length * rowH}" stroke="#16212c" stroke-width="1" stroke-dasharray="3 2"/>`;
          lastC = c;
        }
      });
      // College labels
      const colRanges = new Map();
      provIndices.forEach((pIdx, pos) => {
        const c = ld.provinces[pIdx].collegeId;
        if (!colRanges.has(c)) colRanges.set(c, [pos, pos]);
        else colRanges.get(c)[1] = pos;
      });
      for (const [cid, [s, e]] of colRanges) {
        const cx = padL + ((s + e + 1) / 2) * cellW;
        svg += `<text x="${cx}" y="13" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4a5968">College ${state.collegeById.get(cid).code}</text>`;
      }
    } else {
      svg += `<text x="${padL + (W - padL - padR) / 2}" y="13" text-anchor="middle" font-size="10" font-weight="700" fill="#4a5968">${provIndices.length} Provinces in College ${state.collegeById.get(Number(filterCol)).code}</text>`;
    }

    cands.forEach((c, rIdx) => {
      const y = padT + rIdx * rowH;
      svg += `<text x="${padL - 6}" y="${y + 11.5}" text-anchor="end" font-size="9.8" font-weight="600" fill="#16212c">${escHtml(shortAxisName(c.name))}</text>`;
      for (const [origIdx, pct] of c.cells) {
        const pos = idxPos.get(origIdx);
        if (pos === undefined) continue;
        const fill = interpRamp("cividis", Math.min(1, pct / 42));
        svg += `<rect class="dom-cell" data-cname="${escHtml(c.name)}" data-pname="${escHtml(ld.provinces[origIdx].name)}" data-pct="${pct}" data-rslug="${ld.provinces[origIdx].regionSlug}" x="${(padL + pos * cellW).toFixed(2)}" y="${y}" width="${Math.max(1.6, cellW + 0.3).toFixed(2)}" height="${rowH - 1}" fill="${fill}"/>`;
      }
    });

    svg += `</svg><div class="legend-note" style="margin-top:8px">Hover any cell to inspect exact share · Click to open its region on the map. Peak outliers: Dorfmann (Bolzano 45.7%), Salvini (nationwide band), Ciocca (Pavia 28.4%).</div>`;
    box.innerHTML = svg;

    box.querySelectorAll(".dom-cell").forEach((cell) => {
      cell.addEventListener("mousemove", (e) => {
        showRawTooltip(e, cell.dataset.cname, `Province: ${cell.dataset.pname}`, [
          ["Share of province preferences", `${cell.dataset.pct}%`],
          ["Click", "Open province's region on Italy map"],
        ]);
      });
      cell.addEventListener("mouseleave", hideTooltip);
      cell.addEventListener("click", () => enterRegion(cell.dataset.rslug));
    });
  }

  function renderTimeSeriesChart() {
    const box = document.getElementById("chart-timeseries");
    const ts = state.summary.study.timeSeries;
    const key = state.tsCollege;
    const candSeries = ts.pCandBornCol[key] || ts.pCandBornCol.ALL;
    const prefSeries = ts.pPrefBornCol[key] || ts.pPrefBornCol.ALL;

    const W = 560, H = 324, padL = 46, padR = 36, padT = 26, padB = 62;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const xs = ts.years.map((_, i) => padL + (i / (ts.years.length - 1)) * plotW);
    const yMin = 0.2, yMax = 0.96;
    const yMap = (v) => padT + plotH - ((v - yMin) / (yMax - yMin)) * plotH;

    let svg = `<svg viewBox="0 0 ${W} ${H}" aria-label="1999 to 2019 European election native representation time series">`;
    [0.2, 0.4, 0.6, 0.8].forEach((tick) => {
      const y = yMap(tick);
      svg += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e4e2da" stroke-dasharray="3 3"/>`;
      svg += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="10" fill="#6e7d8b">${Math.round(tick * 100)}%</text>`;
    });

    // Highlight 2014 vertical marker
    svg += `<line x1="${xs[3]}" y1="${padT}" x2="${xs[3]}" y2="${padT + plotH}" stroke="#e69f00" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    svg += `<text x="${xs[3]}" y="${padT - 7}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#9a6400">2014 Peak</text>`;

    // Lines
    const pathCand = candSeries.map((v, i) => `${i === 0 ? "M" : "L"}${xs[i].toFixed(1)},${yMap(v).toFixed(1)}`).join("");
    const pathPref = prefSeries.map((v, i) => `${i === 0 ? "M" : "L"}${xs[i].toFixed(1)},${yMap(v).toFixed(1)}`).join("");
    const pathRatio = ts.prefVoteRatio.map((v, i) => `${i === 0 ? "M" : "L"}${xs[i].toFixed(1)},${yMap(v).toFixed(1)}`).join("");

    if (key === "ALL") {
      svg += `<path d="${pathRatio}" fill="none" stroke="#8b95a1" stroke-width="2" stroke-dasharray="5 4"/>`;
    }
    svg += `<path d="${pathCand}" fill="none" stroke="#d55e00" stroke-width="2.6"/>`;
    svg += `<path d="${pathPref}" fill="none" stroke="#0b5375" stroke-width="3"/>`;

    ts.years.forEach((yr, i) => {
      svg += `<text x="${xs[i]}" y="${padT + plotH + 17}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#16212c">${yr}</text>`;
      if (key === "ALL") {
        svg += `<text x="${xs[i]}" y="${padT + plotH + 29}" text-anchor="middle" font-size="8.8" fill="#6e7d8b">${(ts.votes[i] / 1e6).toFixed(1)}M votes</text>`;
      }
      svg += `<circle cx="${xs[i]}" cy="${yMap(candSeries[i])}" r="4.2" fill="#d55e00" stroke="#ffffff" stroke-width="1.5"/>`;
      svg += `<circle cx="${xs[i]}" cy="${yMap(prefSeries[i])}" r="4.8" fill="#0b5375" stroke="#ffffff" stroke-width="1.5"/>`;
      const lblBelow = prefSeries[i] <= candSeries[i];
      const lblY = lblBelow ? yMap(prefSeries[i]) + 16 : yMap(prefSeries[i]) - 10;
      svg += `<text x="${xs[i]}" y="${lblY}" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0b5375">${Math.round(prefSeries[i] * 100)}%</text>`;
    });

    svg += `<g transform="translate(${padL},${H - 10})" font-size="9.8" fill="#4a5968">
      <line x1="0" y1="-4" x2="16" y2="-4" stroke="#0b5375" stroke-width="3"/><text x="21" y="0">% Prefs to native-college candidates</text>
      <line x1="215" y1="-4" x2="231" y2="-4" stroke="#d55e00" stroke-width="2.6"/><text x="236" y="0">% Candidates native to college</text>
      ${key === "ALL" ? `<line x1="395" y1="-4" x2="411" y2="-4" stroke="#8b95a1" stroke-width="2" stroke-dasharray="4 3"/><text x="416" y="0">Prefs/Votes</text>` : ""}
    </g></svg>`;
    box.innerHTML = svg;
  }

  function renderNativeMatrix() {
    const wrap = document.getElementById("native-matrix-wrap");
    const st = state.summary.study;
    const key = `native${state.nativeYear}${state.nativeMetric === "pref" ? "Pref" : "Cand"}`;
    const mat = st[key];
    const rows = ["ALL", ...MAJOR_PARTIES];
    const cols = ["I · NW", "II · NE", "III · Ctr", "IV · Sth", "V · Isl", "Italy"];

    let html = `<table class="heatmap-table"><thead><tr><th class="row-head">Party</th>${cols.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>`;
    for (const r of rows) {
      const vals = mat[r];
      if (!vals) continue;
      const label = r === "ALL" ? "All Parties (Italy)" : PARTY_NAMES[r];
      const dot = r === "ALL" ? "" : `<span class="party-dot" style="display:inline-block;background:${PARTY_COLORS[r]};margin-right:6px"></span>`;
      html += `<tr><th class="row-head">${dot}${label}</th>`;
      vals.forEach((v, idx) => {
        const bg = interpRamp("tealAmber", (v - 0.15) / 0.85);
        const fg = contrastText(bg);
        html += `<td class="${idx === 5 ? "summary-col" : ""}" style="background:${bg};color:${fg}">${Math.round(v * 100)}%</td>`;
      });
      html += `</tr>`;
    }
    const legaPct = Math.round((st.native2019Pref.LEGA[5] || 0.52) * 100);
    html += `</tbody></table>
      <div class="legend-note" style="margin-top:8px">Notice Lega in 2019: 82% of candidates on the ballot were native to their college, yet only <strong>${legaPct}%</strong> of Lega preferences went to native candidates (30–38% outside North-West!) because Salvini absorbed votes nationwide.</div>`;
    wrap.innerHTML = html;
  }

  function renderScatterChart() {
    const box = document.getElementById("chart-scatter");
    const fc = state.scatterCollege;
    const pts = state.summary.scatterSample.filter((p) => fc === "ALL" || String(p[3]) === fc);
    const W = 560, H = 290, padL = 48, padR = 16, padT = 18, padB = 42;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const logMin = Math.log10(30), logMax = Math.log10(1.5e6);
    const xMap = (vo) => padL + ((Math.log10(Math.max(30, vo)) - logMin) / (logMax - logMin)) * plotW;
    const yMap = (mg) => padT + plotH - (Math.min(75, Math.max(0, mg)) / 75) * plotH;

    let svg = `<svg viewBox="0 0 ${W} ${H}" aria-label="Margin between top two parties vs municipality voters">`;
    [0, 20, 40, 60].forEach((t) => {
      const y = yMap(t);
      svg += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e4e2da" stroke-dasharray="3 3"/>`;
      svg += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="10" fill="#6e7d8b">${t}%</text>`;
    });
    [100, 1000, 10000, 100000, 1000000].forEach((v) => {
      const x = xMap(v);
      svg += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + plotH}" stroke="#e4e2da" stroke-dasharray="3 3"/>`;
      svg += `<text x="${x}" y="${padT + plotH + 15}" text-anchor="middle" font-size="9.5" fill="#6e7d8b">${fmtShort(v)}</text>`;
    });

    for (const [id, name, slug, cid, vo, mg, wp] of pts) {
      svg += `<circle class="sc-dot" data-id="${id}" data-name="${escHtml(name)}" data-slug="${slug}" data-vo="${vo}" data-mg="${mg}" data-wp="${wp}" cx="${xMap(vo).toFixed(1)}" cy="${yMap(mg).toFixed(1)}" r="2.8" fill="${PARTY_COLORS[wp] || PARTY_COLORS.OTHER}" fill-opacity="0.72" style="cursor:pointer"/>`;
    }
    svg += `<text x="${padL + plotW / 2}" y="${H - 8}" text-anchor="middle" font-size="10" fill="#6e7d8b">Voters in municipality (log scale) · Click any dot to open it on the map</text></svg>`;
    box.innerHTML = svg;

    box.querySelectorAll(".sc-dot").forEach((dot) => {
      dot.addEventListener("mousemove", (e) => {
        showRawTooltip(e, dot.dataset.name, state.regionBySlug.get(dot.dataset.slug)?.name || "", [
          ["Winner", PARTY_NAMES[dot.dataset.wp] || dot.dataset.wp],
          ["Margin over #2", `+${dot.dataset.mg}%`],
          ["Voters", fmtInt.format(Number(dot.dataset.vo))],
        ]);
      });
      dot.addEventListener("mouseleave", hideTooltip);
      dot.addEventListener("click", () => jumpToMunicipality(dot.dataset.slug, Number(dot.dataset.id)));
    });
  }

  function renderGtrendsChart() {
    const box = document.getElementById("chart-gtrends");
    const gt = state.summary.study.searchTrends;
    const W = 560, H = 290, padL = 42, padR = 16, padT = 18, padB = 50;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const xs = gt.dates.map((_, i) => padL + (i / (gt.dates.length - 1)) * plotW);
    const yMap = (v) => padT + plotH - (v / 100) * plotH;

    let svg = `<svg viewBox="0 0 ${W} ${H}" aria-label="Google Trends search interest around election day">`;
    [0, 25, 50, 75, 100].forEach((t) => {
      const y = yMap(t);
      svg += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e4e2da" stroke-dasharray="3 3"/>`;
      svg += `<text x="${padL - 7}" y="${y + 4}" text-anchor="end" font-size="10" fill="#6e7d8b">${t}</text>`;
    });

    // Election day line (index 9 = May 26)
    svg += `<line x1="${xs[9]}" y1="${padT}" x2="${xs[9]}" y2="${padT + plotH}" stroke="#16212c" stroke-width="1.2" stroke-dasharray="4 3"/>`;
    svg += `<text x="${xs[9] + 5}" y="${padT + 12}" font-size="9.5" font-weight="700" fill="#16212c">Election Day (May 26)</text>`;

    for (const pcode of MAJOR_PARTIES) {
      const col = PARTY_COLORS[pcode];
      const pLine = gt.partyPrograms[pcode].map((v, i) => `${i === 0 ? "M" : "L"}${xs[i].toFixed(1)},${yMap(v).toFixed(1)}`).join("");
      const lLine = gt.leaderPrograms[pcode].map((v, i) => `${i === 0 ? "M" : "L"}${xs[i].toFixed(1)},${yMap(v).toFixed(1)}`).join("");
      svg += `<path d="${pLine}" fill="none" stroke="${col}" stroke-width="2.4"/>`;
      svg += `<path d="${lLine}" fill="none" stroke="${col}" stroke-width="2" stroke-dasharray="5 4" stroke-opacity="0.9"/>`;
    }

    [0, 3, 6, 9, 12, 14].forEach((i) => {
      svg += `<text x="${xs[i]}" y="${padT + plotH + 16}" text-anchor="middle" font-size="9.5" fill="#4a5968">${gt.dates[i].replace(" (Vote)", "")}</text>`;
    });

    svg += `<g transform="translate(${padL},${H - 10})" font-size="9.5" fill="#4a5968">
      <line x1="0" y1="-4" x2="16" y2="-4" stroke="#16212c" stroke-width="2.4"/><text x="20" y="0">Solid: Party program</text>
      <line x1="138" y1="-4" x2="154" y2="-4" stroke="#16212c" stroke-width="2" stroke-dasharray="4 3"/><text x="158" y="0">Dashed: Leader search (Salvini, Meloni, Berlusconi)</text>
    </g></svg>`;
    box.innerHTML = svg;
  }

  function renderActiveChapter() {
    if (state.activeChapter === "leaders") {
      renderTreemap();
      renderPartyStackChart();
      renderInequalityChart();
    } else if (state.activeChapter === "towny") {
      renderSeatsMatrix();
      renderLocalDominationChart();
    } else if (state.activeChapter === "representation") {
      renderTimeSeriesChart();
      renderNativeMatrix();
    } else if (state.activeChapter === "why") {
      renderScatterChart();
      renderGtrendsChart();
    }
  }

  // =========================================================================
  // Wiring All Controls
  // =========================================================================
  function syncViewPills() {
    document.querySelectorAll("#view-pills .view-pill").forEach((btn) => {
      const active = btn.dataset.view === state.view;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  function bindEvents() {
    document.querySelectorAll("#view-pills .view-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.view;
        syncViewPills();
        renderSubControls();
        recolorMap();
        renderLegend();
        renderInspector();
      });
    });

    document.querySelectorAll("#granularity-control .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.granularity = btn.dataset.gran;
        state.selectedProvCode = null;
        state.selectedCollegeId = null;
        document.querySelectorAll("#granularity-control .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        els.hint.textContent = state.granularity === "regions"
          ? "Click any region to zoom into its municipalities"
          : state.granularity === "provinces"
            ? "Click province to inspect · Double-click for region"
            : "Click any college to inspect its seats";
        renderBreadcrumbs();
        renderBaseLayer();
        renderInspector();
      });
    });

    els.btnBackItaly.addEventListener("click", exitToItaly);
    els.btnCollegeLines.addEventListener("click", () => {
      state.showCollegeLines = !state.showCollegeLines;
      els.btnCollegeLines.classList.toggle("primary", state.showCollegeLines);
      renderBaseLayer();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.activeRegionSlug) {
        if (state.selectedMuniId != null) {
          state.selectedMuniId = null;
          highlightSelectedMuni();
          renderBreadcrumbs();
          renderInspector();
        } else {
          exitToItaly();
        }
      }
    });

    // Study chapter tabs
    document.querySelectorAll("#chapter-tabs .chapter-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.activeChapter = tab.dataset.chapter;
        document.querySelectorAll("#chapter-tabs .chapter-tab").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        document.querySelectorAll(".study-panel").forEach((p) => p.classList.toggle("active", p.id === `chapter-${state.activeChapter}`));
        renderActiveChapter();
      });
    });

    // Chapter I: Treemap mode
    document.querySelectorAll("#treemap-mode .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.treemapMode = btn.dataset.tm;
        document.querySelectorAll("#treemap-mode .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderTreemap();
      });
    });

    // Chapter II: Seats matrix & domination college filter
    document.querySelectorAll("#seats-matrix-mode .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.seatsMatrixMode = btn.dataset.sm;
        document.querySelectorAll("#seats-matrix-mode .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderSeatsMatrix();
      });
    });
    document.querySelectorAll("#dom-college-filter .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.domCollege = btn.dataset.dc;
        document.querySelectorAll("#dom-college-filter .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderLocalDominationChart();
      });
    });

    // Chapter III: Time series & native matrix
    document.querySelectorAll("#ts-college-filter .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tsCollege = btn.dataset.tc;
        document.querySelectorAll("#ts-college-filter .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderTimeSeriesChart();
      });
    });
    document.querySelectorAll("#native-metric-mode .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.nativeMetric = btn.dataset.nm;
        document.querySelectorAll("#native-metric-mode .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderNativeMatrix();
      });
    });
    document.querySelectorAll("#native-year-mode .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.nativeYear = btn.dataset.ny;
        document.querySelectorAll("#native-year-mode .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderNativeMatrix();
      });
    });

    // Chapter IV: Scatter college filter
    document.querySelectorAll("#scatter-college-filter .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.scatterCollege = btn.dataset.sc;
        document.querySelectorAll("#scatter-college-filter .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderScatterChart();
      });
    });

    window.addEventListener("resize", () => {
      if (state.activeChapter === "leaders" && state.summary) renderTreemap();
    });

    setupSearch();
  }

  // =========================================================================
  // Boot
  // =========================================================================
  async function init() {
    try {
      await loadSummary();
      bindEvents();
      renderSubControls();
      renderBreadcrumbs();
      renderLegend();
      renderBaseLayer();
      renderInspector();
      renderActiveChapter();
    } catch (err) {
      els.inspector.innerHTML = `<div class="insp-header"><h2 class="insp-title">Could not load election data</h2><p class="insp-subtitle">${escHtml(err.message)}</p></div>`;
      console.error(err);
    }
  }

  init();
})();
