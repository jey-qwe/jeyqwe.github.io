/* ==========================================================================
   JEYQWE // AI SYSTEMS — Brutalist Cyber-Editorial Edition
   - Interactive 3D Neural Manifold (Canvas 2D, monochrome bone/ice + ochre)
   - Ambient drifting crystalline glass shards (Ref #3 nod)
   - Registration bracket hub reticles & collision-free inverted plates
   - Project Detail Drawer, Interactive Ablation Explorer, Cmd+K Palette
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. LOAD SINGLE-SOURCE-OF-TRUTH DATA (from data.js)
     ------------------------------------------------------------------------ */
  const DATA = window.PORTFOLIO_DATA || {
    meta: { email: 'guylanken@gmail.com', githubHandle: 'jey-qwe', githubUrl: 'https://github.com/jey-qwe', cvPdfPath: null },
    projects: [],
    experiments: {},
    log: [],
    backdrops: [],
  };
  const META = DATA.meta;
  const PROJECT_LIST = DATA.projects || [];
  const PROJECTS = Object.fromEntries(PROJECT_LIST.map((p) => [p.id, p]));
  const EXPERIMENTS = DATA.experiments || {};
  const LOG_COLUMNS = DATA.log || [];

  const LOG_ICONS = {
    calendar:
      '<svg class="log-icon" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="2" y="3" width="12" height="11" stroke="currentColor" stroke-width="1.2"/><line x1="2" y1="6.5" x2="14" y2="6.5" stroke="currentColor" stroke-width="1.2"/><line x1="5" y1="1.5" x2="5" y2="4" stroke="currentColor" stroke-width="1.2"/><line x1="11" y1="1.5" x2="11" y2="4" stroke="currentColor" stroke-width="1.2"/></svg>',
    hex:
      '<svg class="log-icon" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><polygon points="8,1.5 14,5 14,11 8,14.5 2,11 2,5" stroke="currentColor" stroke-width="1.2"/><circle cx="8" cy="8" r="1.6" fill="currentColor"/></svg>',
    trend:
      '<svg class="log-icon" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><polyline points="2.5,12 6.5,8 9.5,10 13.5,4.5" stroke="currentColor" stroke-width="1.2"/><polyline points="10,4.5 13.5,4.5 13.5,8" stroke="currentColor" stroke-width="1.2"/></svg>',
  };

  // Render hero legend pills, Selected Work cards, and 03 // LOG from data.js
  function renderDynamicSections() {
    const heroLegendEl = document.getElementById('hero-legend');
    if (heroLegendEl) {
      const mobileBtn = document.getElementById('mobile-cycle-art-btn');
      const frag = document.createDocumentFragment();
      PROJECT_LIST.forEach((p, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'legend-item';
        btn.setAttribute('data-focus-node', p.id);
        const sqClass = p.archived ? 'is-ochre' : idx % 2 === 1 ? 'is-ice' : 'is-bone';
        btn.innerHTML = `<span class="legend-sq ${sqClass}"></span><span class="legend-label">${p.mobileLabel}</span>`;
        frag.appendChild(btn);
      });
      if (mobileBtn) heroLegendEl.insertBefore(frag, mobileBtn);
      else heroLegendEl.prepend(frag);
    }

    const workCountEl = document.getElementById('work-count');
    if (workCountEl) {
      workCountEl.textContent = `${PROJECT_LIST.length} ${PROJECT_LIST.length === 1 ? 'ENTRY' : 'ENTRIES'}`;
    }

    const workGridEl = document.getElementById('work-grid');
    if (workGridEl) {
      workGridEl.innerHTML = PROJECT_LIST.map((p, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const tagClass = p.tagTone === 'ochre' ? 'tag-ochre' : 'tag-bone';
        const metaTags = (p.cardMeta || []).map((m) => `<span>${m}</span>`).join('');
        return `
          <article class="work-card ${p.archived ? 'is-archived' : ''}" data-open-project="${p.id}" tabindex="0" role="button" aria-label="Open details for ${p.title}">
            <span class="card-cross cc-tl" aria-hidden="true">+</span>
            <span class="card-cross cc-br" aria-hidden="true">+</span>
            <div class="card-top">
              <span class="card-big-num">${num}</span>
              <span class="tag ${tagClass} mono">${p.tag}</span>
            </div>
            <div class="card-node-line mono">${p.kickerLine || `${p.nodeId}`}</div>
            <h3 class="card-title">${p.title}</h3>
            <p class="card-summary">${p.cardSummary || p.summary}</p>
            <div class="card-meta mono">${metaTags}</div>
            <div class="card-footer mono">
              <span class="card-action">OPEN DOSSIER <span class="arrow">↗</span></span>
              <button type="button" class="card-focus-btn" data-focus-node="${p.id}" title="Locate in 3D graph">LOCATE</button>
            </div>
          </article>`;
      }).join('');
    }

    const logGridEl = document.getElementById('log-grid');
    if (logGridEl) {
      logGridEl.innerHTML = LOG_COLUMNS.map((col) => {
        const iconSvg = LOG_ICONS[col.icon] || LOG_ICONS.hex;
        const rows = (col.items || [])
          .map(
            (it) => `
            <li class="log-item">
              <span class="log-date">${it.code}</span>
              <div class="log-body">
                <strong>${it.title}</strong>
                <span>${it.detail}</span>
              </div>
            </li>`
          )
          .join('');
        return `
          <div class="log-col">
            <div class="log-col-head mono">${iconSvg}<span>${col.title}</span></div>
            <ul class="log-list mono">${rows}</ul>
          </div>`;
      }).join('');
    }
  }
  renderDynamicSections();

  /* ------------------------------------------------------------------------
     3. GLOBAL UI HELPERS
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    toastEl.setAttribute('aria-hidden', 'false');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
      toastEl.setAttribute('aria-hidden', 'true');
    }, 2200);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`COPIED // ${label || text}`),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(`COPIED // ${label || text}`);
    } catch {
      showToast(`HANDLE // ${label || text}`);
    }
    document.body.removeChild(ta);
  }

  function smoothScrollTo(selector) {
    const target = document.querySelector(selector);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* Tactile brutalist monospace signal-decode scramble (subtle, respects reduced motion) */
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SCRAMBLE_GLYPHS = '01/_#[]+X';

  function decodeText(el, finalText, durationMs) {
    if (!el) return;
    if (prefersReducedMotion) {
      el.textContent = finalText;
      return;
    }
    const dur = durationMs || 220;
    const start = performance.now();
    if (el._decodeRaf) cancelAnimationFrame(el._decodeRaf);

    function tick(now) {
      const p = Math.min(1, (now - start) / dur);
      const lockedCount = Math.floor(p * finalText.length);
      let out = '';
      for (let i = 0; i < finalText.length; i++) {
        const ch = finalText[i];
        if (i < lockedCount || ch === ' ' || ch === '/' || ch === '·') {
          out += ch;
        } else {
          out += SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
        }
      }
      el.textContent = out;
      if (p < 1) {
        el._decodeRaf = requestAnimationFrame(tick);
      } else {
        el.textContent = finalText;
        el._decodeRaf = null;
      }
    }
    el._decodeRaf = requestAnimationFrame(tick);
  }

  /* Scroll-linked parallax CSS variable + sticky HUD + film-ruler scroll spine */
  const hudTop = document.querySelector('.hud-top');
  const scrollNotchEl = document.getElementById('scroll-notch');
  const rootStyle = document.documentElement.style;
  let scrollRaf = null;

  function updateHudScroll() {
    if (hudTop) hudTop.classList.toggle('is-scrolled', window.scrollY > 40);
    if (!scrollRaf) {
      scrollRaf = requestAnimationFrame(() => {
        const y = Math.min(window.innerHeight, window.scrollY);
        if (!prefersReducedMotion) rootStyle.setProperty('--scroll-y', `${y.toFixed(1)}px`);
        if (scrollNotchEl) {
          const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          const pct = Math.max(0, Math.min(100, (window.scrollY / maxScroll) * 100));
          scrollNotchEl.style.top = `${pct.toFixed(2)}%`;
        }
        scrollRaf = null;
      });
    }
  }
  window.addEventListener('scroll', updateHudScroll, { passive: true });
  updateHudScroll();

  /* Gentle mouse parallax drift on the hero atrium illustration */
  const heroSectionEl = document.getElementById('hero');
  if (heroSectionEl && !prefersReducedMotion) {
    heroSectionEl.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const nx = (e.clientX / window.innerWidth - 0.5) * -18;
      const ny = (e.clientY / window.innerHeight - 0.5) * -12;
      rootStyle.setProperty('--px', `${nx.toFixed(1)}px`);
      rootStyle.setProperty('--py', `${ny.toFixed(1)}px`);
    });
  }

  /* Interactive Layer Console Switches ([ART] / [MAP] / [DTH]) */
  const toggleArtBtn = document.getElementById('toggle-art-btn');
  const toggleGraphBtn = document.getElementById('toggle-graph-btn');
  const toggleDitherBtn = document.getElementById('toggle-dither-btn');

  function bindLayerToggle(btn, bodyClass, label) {
    if (!btn) return;
    btn.addEventListener('click', () => {
      const hidden = document.body.classList.toggle(bodyClass);
      const isOn = !hidden;
      btn.classList.toggle('is-on', isOn);
      btn.setAttribute('aria-pressed', String(isOn));
      showToast(`${label} // ${isOn ? 'ON' : 'OFF'}`);
    });
    return () => {
      btn.click();
    };
  }

  const flipArt = bindLayerToggle(toggleArtBtn, 'no-art', 'HERO ART');
  const flipGraph = bindLayerToggle(toggleGraphBtn, 'no-graph', '3D MANIFOLD');
  const flipDither = bindLayerToggle(toggleDitherBtn, 'no-dither', 'DITHER / SCAN');

  /* Live ASCII Cortex Mode ([ASC] / Shift+A) */
  const toggleAsciiBtn = document.getElementById('toggle-ascii-btn');
  let asciiMode = false;
  function flipAscii() {
    asciiMode = !asciiMode;
    if (toggleAsciiBtn) {
      toggleAsciiBtn.classList.toggle('is-on', asciiMode);
      toggleAsciiBtn.setAttribute('aria-pressed', String(asciiMode));
    }
    showToast(`ASCII CORTEX // ${asciiMode ? 'ON' : 'OFF'}`);
  }
  if (toggleAsciiBtn) toggleAsciiBtn.addEventListener('click', flipAscii);

  /* Live 3D Topology Switcher: WELL (Event Horizon) ↔ KNOT (Trefoil Loop) ↔ CAGE (Nested Void Polyhedron) */
  const GRAPH_SHAPES = ['well', 'knot', 'cage'];
  let graphShape = 'well';
  try {
    const savedShape = localStorage.getItem('jeyqwe_graph_shape');
    if (GRAPH_SHAPES.includes(savedShape)) graphShape = savedShape;
  } catch { /* ignore storage restrictions */ }
  const cycleShapeBtn = document.getElementById('cycle-shape-btn');
  function updateShapeLabel() {
    if (cycleShapeBtn) cycleShapeBtn.textContent = graphShape.toUpperCase();
  }
  updateShapeLabel();

  /* Live Hero Backdrop Deck (loaded from data.js, persisted in localStorage) */
  const HERO_BACKDROPS = DATA.backdrops;

  const cycleArtBtn = document.getElementById('cycle-art-btn');
  const mobileCycleArtBtn = document.getElementById('mobile-cycle-art-btn');
  const mobileArtLabel = document.getElementById('mobile-art-label');
  const plateUseBgBtn = document.getElementById('plate-use-bg-btn');

  let currentBgIdx = 0;
  try {
    const saved = localStorage.getItem('jeyqwe_hero_bg');
    const found = HERO_BACKDROPS.findIndex((b) => b.id === saved);
    if (found >= 0) currentBgIdx = found;
  } catch { /* ignore storage restrictions */ }

  function applyHeroBackdrop(idx, announce) {
    currentBgIdx = (idx + HERO_BACKDROPS.length) % HERO_BACKDROPS.length;
    const bg = HERO_BACKDROPS[currentBgIdx];
    rootStyle.setProperty('--hero-bg-image', bg.url);
    rootStyle.setProperty('--hero-bg-pos', bg.pos);
    rootStyle.setProperty('--hero-bg-filter', bg.filter);
    rootStyle.setProperty('--hero-bg-opacity', bg.opacity);

    if (cycleArtBtn) cycleArtBtn.textContent = bg.code;
    if (mobileArtLabel) mobileArtLabel.textContent = `BG ${bg.code}`;

    // Re-enable ART layer if user picks a specific backdrop
    if (document.body.classList.contains('no-art')) {
      document.body.classList.remove('no-art');
      if (toggleArtBtn) {
        toggleArtBtn.classList.add('is-on');
        toggleArtBtn.setAttribute('aria-pressed', 'true');
      }
    }

    try { localStorage.setItem('jeyqwe_hero_bg', bg.id); } catch { /* ignore */ }
    if (announce) showToast(`BG ${bg.code} // ${bg.label}`);
  }

  function cycleHeroBackdrop() {
    applyHeroBackdrop(currentBgIdx + 1, true);
  }

  applyHeroBackdrop(currentBgIdx, false);
  if (cycleArtBtn) cycleArtBtn.addEventListener('click', cycleHeroBackdrop);
  if (mobileCycleArtBtn) mobileCycleArtBtn.addEventListener('click', cycleHeroBackdrop);
  if (plateUseBgBtn) {
    plateUseBgBtn.addEventListener('click', () => {
      applyHeroBackdrop(3, true);
      smoothScrollTo('#hero');
    });
  }
  document.querySelectorAll('[data-set-hero]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyHeroBackdrop(Number(btn.getAttribute('data-set-hero')), true);
      smoothScrollTo('#hero');
    });
  });

  document.querySelectorAll('[data-scroll-to]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const target = el.getAttribute('data-scroll-to');
      if (target && target.startsWith('#')) {
        e.preventDefault();
        smoothScrollTo(target);
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. INTERACTIVE 3D NEURAL MANIFOLD + GLASS SHARDS (Canvas 2D)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('neural-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const tooltip = document.getElementById('graph-tooltip');
  const tooltipDot = document.getElementById('tooltip-dot');
  const tooltipTitle = document.getElementById('tooltip-title');
  const tooltipTag = document.getElementById('tooltip-tag');
  const tooltipDesc = document.getElementById('tooltip-desc');
  const tooltipMeta = document.getElementById('tooltip-meta');
  const hudCoords = document.getElementById('hud-coords');
  const hudGraphStats = document.getElementById('hud-graph-stats');
  const hudFps = document.getElementById('hud-fps');

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let isMobileViewport = window.innerWidth < 720;

  let nodes = [];
  let edges = [];
  let pulses = [];
  let shards = [];
  let shockwaves = [];
  let projected = [];

  const cam = {
    rotX: 0.22,
    rotY: -0.34,
    velX: 0,
    velY: 0,
    targetRotX: null,
    targetRotY: null,
    autoRotate: !prefersReducedMotion,
    dragging: false,
    dragMoved: false,
    lastX: 0,
    lastY: 0,
    idleTimer: 0,
    zoom: 1,
    focal: 640,
  };

  let pointer = { x: -9999, y: -9999, inside: false };
  let hoveredHub = null;
  let focusedHubId = null;
  let focusHighlightTimer = 0;

  function createRng(seed) {
    let s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function hexToRgba(hex, alpha) {
    const clean = hex.replace('#', '');
    const n = parseInt(clean, 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    return `rgba(${r},${g},${b},${alpha})`;
  }

  let hubCount = 0;

  // Dual-hemisphere 3D brain / cortex surface generator with gyri folding
  // hemi: -1 (left hemisphere) | +1 (right hemisphere)
  // u in [0,1] (polar sweep around medial/lateral arc), v in [0,1] (anterior/posterior)
  function sampleCortexPoint(hemi, ux, uy, uz, radialScale) {
    // Normalize unit direction within a single hemisphere lobe
    const len = Math.hypot(ux, uy, uz) || 1;
    let nx = ux / len;
    let ny = uy / len;
    let nz = uz / len;

    // Slight posterior widen / anterior taper along Z (+Z front, -Z back)
    const apTaper = 1.0 - 0.19 * nz;
    // Slightly flattened dorsal arch & flatter ventral underside (Canvas Y-down)
    const ventralFlatten = ny > 0 ? 0.64 : 1.0;
    // Subtle temporal lobe lateral bulge at lower mid-section
    const temporalEnv = Math.exp(-Math.pow((nz - 0.08) / 0.48, 2)) * Math.max(0, ny + 0.25);
    const temporalBulge = 0.22 * temporalEnv * (nx > 0 ? nx : 0);

    // Gentle organic sinusoidal folding (gyri-like surface displacement) on outer shell
    const outerMask = Math.max(0, Math.min(1, nx));
    const gyri =
      (0.082 * Math.sin(nz * 6.4 + ny * 3.2 + hemi * 0.6) * Math.cos(nx * 5.2 - nz * 2.5) +
        0.044 * Math.sin(ny * 8.1 + nz * 4.4)) *
      outerMask;

    const r = radialScale * (1.0 + gyri);
    // Elongated front-to-back lobes (az > ax, slightly flattened vertically)
    const localX = (nx > 0 ? nx * 1.04 : nx * 0.24) * apTaper * r + temporalBulge;
    const fissureGap = 0.26;
    const x = hemi * (fissureGap + localX);
    const y = (ny * 1.08 * ventralFlatten + 0.06 * Math.sin(nz * Math.PI)) * r - 0.06;
    const z = nz * 1.78 * r;

    return { x, y, z, medial: nx < 0.28 };
  }

  function buildShards(rng) {
    const shardCount = isMobileViewport ? 10 : 20;
    for (let i = 0; i < shardCount; i++) {
      shards.push({
        x: rng(),
        y: rng(),
        vx: (rng() - 0.5) * 0.008,
        vy: -0.004 - rng() * 0.008,
        size: 5 + rng() * 14,
        angle: rng() * Math.PI * 2,
        rotSpeed: (rng() - 0.5) * 0.25,
        alpha: 0.06 + rng() * 0.14,
        skew: 0.3 + rng() * 0.45,
      });
    }
  }

  function makeEdgeAdder() {
    const edgeSet = new Set();
    return function addEdge(a, b, kind, hubId) {
      if (a === b) return false;
      const key = a < b ? `${a}-${b}` : `${b}-${a}`;
      if (edgeSet.has(key)) return false;
      edgeSet.add(key);
      edges.push({ a, b, kind, hubId: hubId || null });
      return true;
    };
  }

  // SHAPE 01 (default): Gravitational Well / Event Horizon (Flamm's paraboloid + accretion ring)
  function buildGravityWell(rng) {
    const addEdge = makeEdgeAdder();
    const hubProjects = Object.values(PROJECTS);
    hubCount = hubProjects.length;

    // 1) Dynamic N-hub placement evenly orbiting the accretion ring
    hubProjects.forEach((p, idx) => {
      const ang = (idx / Math.max(1, hubCount)) * Math.PI * 2 + 0.52;
      const rOrbit = isMobileViewport ? 1.44 : 1.56;
      const px = Math.cos(ang) * rOrbit;
      const pz = Math.sin(ang) * rOrbit;
      const py = -0.34 + Math.sin(idx * 2.1 + 0.4) * 0.16;

      nodes.push({
        id: p.id,
        index: idx,
        isHub: true,
        clusterId: p.id,
        label: p.shortLabel,
        mobileLabel: p.mobileLabel,
        project: p,
        x: px,
        y: py,
        z: pz,
        baseX: px,
        baseY: py,
        baseZ: pz,
        color: p.hubColor,
        radius: 9,
        phase: rng() * Math.PI * 2,
        degree: 0,
      });
    });

    // 2) Flamm's paraboloid gravity funnel (dense curvature near throat, flat outer spacetime)
    const rings = isMobileViewport ? 6 : 8;
    const segs = isMobileViewport ? 12 : 16;
    const grid = [];

    for (let rIdx = 0; rIdx < rings; rIdx++) {
      const t = rIdx / (rings - 1);
      // Quadratic radial spacing concentrates rings around the plunging horizon throat
      const radius = 0.36 + Math.pow(t, 1.45) * 2.08;
      // Plunge downward (+Y) toward throat; outer rim flattens near -0.52
      const yBase = -0.68 + 2.18 / (1 + Math.pow(radius / 0.6, 1.85));
      const ringIndices = [];

      for (let s = 0; s < segs; s++) {
        // Gentle frame-dragging swirl near the inner throat
        const swirl = (1 - t) * 0.58;
        const ang = (s / segs) * Math.PI * 2 + swirl;
        const px = Math.cos(ang) * radius;
        const pz = Math.sin(ang) * radius;
        const py = yBase + Math.sin(ang * 2 + t * 3) * (0.045 * t);

        const idx = nodes.length;
        nodes.push({
          id: `well-${rIdx}-${s}`,
          index: idx,
          isHub: false,
          clusterId: null,
          label: '',
          x: px,
          y: py,
          z: pz,
          baseX: px,
          baseY: py,
          baseZ: pz,
          color: rIdx < 2 ? '#e8ecef' : '#9aa4ad',
          radius: rIdx < 2 ? 2.05 : 1.45 + (1 - t) * 0.55,
          phase: rng() * Math.PI * 2,
        });
        ringIndices.push(idx);
      }
      grid.push(ringIndices);
    }

    // Concentric orbital rings + radial meridian geodesics plunging into throat
    for (let rIdx = 0; rIdx < rings; rIdx++) {
      for (let s = 0; s < segs; s++) {
        const a = grid[rIdx][s];
        const b = grid[rIdx][(s + 1) % segs];
        addEdge(a, b, rIdx < 2 ? 'callosum' : 'mesh', null);
        if (rIdx < rings - 1) {
          addEdge(a, grid[rIdx + 1][s], 'callosum', null);
        }
      }
    }

    // Connect each orbiting project hub to its nearest funnel lattice nodes + inter-hub orbit
    const spokeLimit = isMobileViewport ? 5 : 8;
    for (let h = 0; h < hubCount; h++) {
      const hub = nodes[h];
      const satNames = hub.project.satellites || [];
      const near = [];
      for (let j = hubCount; j < nodes.length; j++) {
        const d = Math.hypot(hub.baseX - nodes[j].baseX, hub.baseY - nodes[j].baseY, hub.baseZ - nodes[j].baseZ);
        near.push({ j, d });
      }
      near.sort((a, b) => a.d - b.d);
      for (let k = 0; k < Math.min(spokeLimit, near.length); k++) {
        const target = nodes[near[k].j];
        addEdge(h, target.index, 'spoke', hub.id);
        if (!target.clusterId) {
          target.clusterId = hub.id;
          target.color = hub.color;
          target.radius = Math.max(target.radius, 2.2);
          if (k < satNames.length) target.label = satNames[k];
        }
      }
      if (hubCount > 1) addEdge(h, (h + 1) % hubCount, 'hub', null);
    }
  }

  // SHAPE 02 (switchable): Twisted (2,3) Trefoil / Möbius Torus Knot (Looped Transformer geometry)
  function buildTrefoilKnot(rng) {
    const addEdge = makeEdgeAdder();
    const hubProjects = Object.values(PROJECTS);
    hubCount = hubProjects.length;

    function knotPoint(t) {
      const R = 1.24;
      const rm = 0.56;
      const x = (R + rm * Math.cos(3 * t)) * Math.cos(2 * t);
      const z = (R + rm * Math.cos(3 * t)) * Math.sin(2 * t);
      const y = rm * Math.sin(3 * t) * 1.18;
      return { x, y, z };
    }

    // 1) Dynamic N-hub placement evenly spaced around the trefoil loop
    hubProjects.forEach((p, idx) => {
      const t = (idx / Math.max(1, hubCount)) * Math.PI * 2 + 0.35;
      const cp = knotPoint(t);
      const mag = Math.hypot(cp.x, cp.z) || 1;
      const px = cp.x + (cp.x / mag) * 0.24;
      const pz = cp.z + (cp.z / mag) * 0.24;
      const py = cp.y;

      nodes.push({
        id: p.id,
        index: idx,
        isHub: true,
        clusterId: p.id,
        label: p.shortLabel,
        mobileLabel: p.mobileLabel,
        project: p,
        x: px,
        y: py,
        z: pz,
        baseX: px,
        baseY: py,
        baseZ: pz,
        color: p.hubColor,
        radius: 9,
        phase: rng() * Math.PI * 2,
        degree: 0,
      });
    });

    // 2) Tubular twisted ribbon lattice along trefoil centerline
    const uSteps = isMobileViewport ? 22 : 34;
    const vSteps = isMobileViewport ? 3 : 4;
    const tubeR = 0.24;
    const rings = [];

    for (let u = 0; u < uSteps; u++) {
      const t = (u / uSteps) * Math.PI * 2;
      const p0 = knotPoint(t);
      const p1 = knotPoint(t + 0.01);
      // Tangent
      let tx = p1.x - p0.x, ty = p1.y - p0.y, tz = p1.z - p0.z;
      const tLen = Math.hypot(tx, ty, tz) || 1;
      tx /= tLen; ty /= tLen; tz /= tLen;
      // Frame normal via cross with up vector
      let nx = -tz, ny = 0, nz = tx;
      const nLen = Math.hypot(nx, ny, nz) || 1;
      nx /= nLen; ny /= nLen; nz /= nLen;
      const bx = ty * nz - tz * ny;
      const by = tz * nx - tx * nz;
      const bz = tx * ny - ty * nx;

      const ringIdx = [];
      for (let v = 0; v < vSteps; v++) {
        // Half-integer helical twist along the loop gives Möbius ribbon feel
        const phi = (v / vSteps) * Math.PI * 2 + t * 1.5;
        const c = Math.cos(phi), s = Math.sin(phi);
        const px = p0.x + (nx * c + bx * s) * tubeR;
        const py = p0.y + (ny * c + by * s) * tubeR;
        const pz = p0.z + (nz * c + bz * s) * tubeR;
        const idx = nodes.length;
        nodes.push({
          id: `knot-${u}-${v}`,
          index: idx,
          isHub: false,
          clusterId: null,
          label: '',
          x: px,
          y: py,
          z: pz,
          baseX: px,
          baseY: py,
          baseZ: pz,
          color: v === 0 ? '#e8ecef' : '#9aa4ad',
          radius: v === 0 ? 1.95 : 1.45,
          phase: rng() * Math.PI * 2,
        });
        ringIdx.push(idx);
      }
      rings.push(ringIdx);
    }

    for (let u = 0; u < uSteps; u++) {
      const nextU = (u + 1) % uSteps;
      for (let v = 0; v < vSteps; v++) {
        const a = rings[u][v];
        addEdge(a, rings[nextU][v], v === 0 ? 'callosum' : 'mesh', null);
        addEdge(a, rings[u][(v + 1) % vSteps], 'mesh', null);
      }
    }

    // Connect each hub to its nearest ribbon vertices
    const spokeLimit = isMobileViewport ? 5 : 8;
    for (let h = 0; h < hubCount; h++) {
      const hub = nodes[h];
      const satNames = hub.project.satellites || [];
      const near = [];
      for (let j = hubCount; j < nodes.length; j++) {
        const d = Math.hypot(hub.baseX - nodes[j].baseX, hub.baseY - nodes[j].baseY, hub.baseZ - nodes[j].baseZ);
        near.push({ j, d });
      }
      near.sort((a, b) => a.d - b.d);
      for (let k = 0; k < Math.min(spokeLimit, near.length); k++) {
        const target = nodes[near[k].j];
        addEdge(h, target.index, 'spoke', hub.id);
        if (!target.clusterId) {
          target.clusterId = hub.id;
          target.color = hub.color;
          target.radius = Math.max(target.radius, 2.2);
          if (k < satNames.length) target.label = satNames[k];
        }
      }
      if (hubCount > 1) addEdge(h, (h + 1) % hubCount, 'hub', null);
    }
  }

  // SHAPE 03 (switchable): Nested Void Cage (outer icosahedron + counter-rotating inner octahedron)
  function buildVoidCage(rng) {
    const addEdge = makeEdgeAdder();
    const hubProjects = Object.values(PROJECTS);
    hubCount = hubProjects.length;
    const PHI = (1 + Math.sqrt(5)) / 2;

    // 1) Dynamic N-hub placement orbiting around the outer cage equator/shell
    hubProjects.forEach((p, idx) => {
      const ang = (idx / Math.max(1, hubCount)) * Math.PI * 2 + 0.48;
      const r = 1.92;
      const px = Math.cos(ang) * r;
      const pz = Math.sin(ang) * r;
      const py = Math.sin(idx * 2.39996) * 0.68;
      nodes.push({
        id: p.id,
        index: idx,
        isHub: true,
        clusterId: p.id,
        label: p.shortLabel,
        mobileLabel: p.mobileLabel,
        project: p,
        x: px, y: py, z: pz,
        baseX: px, baseY: py, baseZ: pz,
        color: p.hubColor,
        radius: 9,
        phase: rng() * Math.PI * 2,
        degree: 0,
      });
    });

    // 2) Outer icosahedron (12 vertices + 30 razor edges)
    const rawIco = [
      [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
      [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
      [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
    ];
    const icoStart = nodes.length;
    const icoR = 1.62;
    rawIco.forEach((v, i) => {
      const len = Math.hypot(v[0], v[1], v[2]);
      const px = (v[0] / len) * icoR, py = (v[1] / len) * icoR, pz = (v[2] / len) * icoR;
      nodes.push({
        id: `ico-${i}`, index: nodes.length, isHub: false, cageLayer: 1,
        clusterId: null, label: '', x: px, y: py, z: pz, baseX: px, baseY: py, baseZ: pz,
        color: '#e8ecef', radius: 2.1, phase: rng() * Math.PI * 2,
      });
    });
    for (let i = 0; i < 12; i++) {
      for (let j = i + 1; j < 12; j++) {
        const d = Math.hypot(
          nodes[icoStart + i].baseX - nodes[icoStart + j].baseX,
          nodes[icoStart + i].baseY - nodes[icoStart + j].baseY,
          nodes[icoStart + i].baseZ - nodes[icoStart + j].baseZ
        );
        if (d < 1.82) addEdge(icoStart + i, icoStart + j, 'callosum', null);
      }
    }

    // 3) Inner counter-rotating octahedron (6 vertices + 12 edges)
    const rawOct = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
    const octStart = nodes.length;
    const octR = 0.88;
    rawOct.forEach((v, i) => {
      const px = v[0] * octR, py = v[1] * octR, pz = v[2] * octR;
      nodes.push({
        id: `oct-${i}`, index: nodes.length, isHub: false, cageLayer: -1,
        clusterId: null, label: '', x: px, y: py, z: pz, baseX: px, baseY: py, baseZ: pz,
        color: '#9aa4ad', radius: 1.9, phase: rng() * Math.PI * 2,
      });
    });
    for (let i = 0; i < 6; i++) {
      for (let j = i + 1; j < 6; j++) {
        const d = Math.hypot(
          nodes[octStart + i].baseX - nodes[octStart + j].baseX,
          nodes[octStart + i].baseY - nodes[octStart + j].baseY,
          nodes[octStart + i].baseZ - nodes[octStart + j].baseZ
        );
        if (d < 1.4) addEdge(octStart + i, octStart + j, 'mesh', null);
      }
    }

    // 4) Fine outer meridian ring shell (for airy architectural scale)
    const ringN = isMobileViewport ? 16 : 24;
    const ringStart = nodes.length;
    for (let i = 0; i < ringN; i++) {
      const a = (i / ringN) * Math.PI * 2;
      const px = Math.cos(a) * 2.15, py = Math.sin(a * 3) * 0.16, pz = Math.sin(a) * 2.15;
      nodes.push({
        id: `ring-${i}`, index: nodes.length, isHub: false, cageLayer: 0.5,
        clusterId: null, label: '', x: px, y: py, z: pz, baseX: px, baseY: py, baseZ: pz,
        color: '#9aa4ad', radius: 1.35, phase: rng() * Math.PI * 2,
      });
    }
    for (let i = 0; i < ringN; i++) {
      addEdge(ringStart + i, ringStart + ((i + 1) % ringN), 'mesh', null);
    }

    // 5) Connect each hub to nearest outer vertices + hub ring
    for (let h = 0; h < hubCount; h++) {
      const hub = nodes[h];
      const satNames = hub.project.satellites || [];
      const near = [];
      for (let j = hubCount; j < nodes.length; j++) {
        const d = Math.hypot(hub.baseX - nodes[j].baseX, hub.baseY - nodes[j].baseY, hub.baseZ - nodes[j].baseZ);
        near.push({ j, d });
      }
      near.sort((a, b) => a.d - b.d);
      for (let k = 0; k < Math.min(5, near.length); k++) {
        const target = nodes[near[k].j];
        addEdge(h, target.index, 'spoke', hub.id);
        if (!target.clusterId) {
          target.clusterId = hub.id;
          if (k < satNames.length) target.label = satNames[k];
        }
      }
      if (hubCount > 1) addEdge(h, (h + 1) % hubCount, 'hub', null);
    }
  }

  function buildGraph() {
    const rng = createRng(20270102);
    isMobileViewport = window.innerWidth < 720;
    nodes = [];
    edges = [];
    pulses = [];
    shards = [];
    shockwaves = [];

    if (graphShape === 'knot') {
      buildTrefoilKnot(rng);
    } else if (graphShape === 'cage') {
      buildVoidCage(rng);
    } else {
      buildGravityWell(rng);
    }

    nodes.forEach((n) => (n.degree = 0));
    edges.forEach((e) => {
      nodes[e.a].degree += 1;
      nodes[e.b].degree += 1;
    });

    buildShards(rng);

    if (hudGraphStats) {
      hudGraphStats.textContent = `${nodes.length}N · ${edges.length}E`;
    }
  }

  function setGraphShape(shape, announce) {
    if (!GRAPH_SHAPES.includes(shape)) return;
    graphShape = shape;
    try { localStorage.setItem('jeyqwe_graph_shape', shape); } catch { /* ignore */ }
    updateShapeLabel();
    buildGraph();
    if (announce) {
      const labels = { well: 'EVENT HORIZON WELL', knot: 'TREFOIL LOOP KNOT', cage: 'NESTED VOID CAGE' };
      showToast(`SHAPE // ${labels[shape] || shape.toUpperCase()}`);
    }
  }

  function cycleGraphShape() {
    const nextIdx = (GRAPH_SHAPES.indexOf(graphShape) + 1) % GRAPH_SHAPES.length;
    setGraphShape(GRAPH_SHAPES[nextIdx], true);
  }
  if (cycleShapeBtn) cycleShapeBtn.addEventListener('click', cycleGraphShape);

  /* ZEN Exhibition Mode (Shift+Z) */
  const toggleZenBtn = document.getElementById('toggle-zen-btn');
  const zenExitBtn = document.getElementById('zen-exit-btn');
  let zenMode = false;
  function flipZen() {
    zenMode = !zenMode;
    document.body.classList.toggle('is-zen', zenMode);
    if (toggleZenBtn) {
      toggleZenBtn.classList.toggle('is-on', zenMode);
      toggleZenBtn.setAttribute('aria-pressed', String(zenMode));
    }
    if (zenMode) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      closeProjectDrawer();
      closeCvModal();
      closePalette();
    }
    playTick(zenMode ? 420 : 280);
    if (!zenMode) showToast('ZEN // EXIT');
  }
  if (toggleZenBtn) toggleZenBtn.addEventListener('click', flipZen);
  if (zenExitBtn) zenExitBtn.addEventListener('click', flipZen);

  /* Synthesized Glacial Drone + Mechanical Relay Foley (Web Audio API, muted by default)
     If META.bgAudioPath is set (e.g. 'assets/bg-audio.mp3'), plays that file instead. */
  const toggleSoundBtn = document.getElementById('toggle-sound-btn');
  let soundOn = false;
  let audioCtx = null;
  let droneGain = null;
  let analyser = null;
  let waveBuf = null;
  let bgAudioEl = null;

  function ensureAudio() {
    if (META.bgAudioPath) {
      if (!bgAudioEl) {
        bgAudioEl = new Audio(META.bgAudioPath);
        bgAudioEl.loop = true;
        bgAudioEl.volume = 0.28;
      }
      return;
    }
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
      droneGain = audioCtx.createGain();
      droneGain.gain.value = 0.0;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 175;
      filter.Q.value = 2.4;

      // Detuned glacial sub-drone oscillators
      const o1 = audioCtx.createOscillator();
      const o2 = audioCtx.createOscillator();
      o1.type = 'sine';
      o2.type = 'triangle';
      o1.frequency.value = 55;     // A1 sub
      o2.frequency.value = 82.41;  // E2 fifth

      // Slow breathing LFO modulating filter cutoff
      const lfo = audioCtx.createOscillator();
      const lfoGain = audioCtx.createGain();
      lfo.type = 'sine';
      lfo.frequency.value = 0.07;
      lfoGain.gain.value = 65;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      const g2 = audioCtx.createGain();
      g2.gain.value = 0.26;

      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 128;
      waveBuf = new Uint8Array(analyser.frequencyBinCount);

      o1.connect(filter);
      o2.connect(g2);
      g2.connect(filter);
      filter.connect(droneGain);
      droneGain.connect(analyser);
      analyser.connect(audioCtx.destination);

      o1.start();
      o2.start();
      lfo.start();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  }

  function playTick(freq) {
    if (!soundOn || !audioCtx || audioCtx.state !== 'running') return;
    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq || 680, now);
      osc.frequency.exponentialRampToValueAtTime((freq || 680) * 0.42, now + 0.028);
      g.gain.setValueAtTime(0.024, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
      osc.connect(g);
      g.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.036);
    } catch { /* ignore */ }
  }

  function flipSound() {
    soundOn = !soundOn;
    if (toggleSoundBtn) {
      toggleSoundBtn.classList.toggle('is-on', soundOn);
      toggleSoundBtn.setAttribute('aria-pressed', String(soundOn));
    }
    if (soundOn) {
      ensureAudio();
      if (bgAudioEl) bgAudioEl.play().catch(() => {});
      if (droneGain && audioCtx) {
        droneGain.gain.cancelScheduledValues(audioCtx.currentTime);
        droneGain.gain.linearRampToValueAtTime(0.075, audioCtx.currentTime + 0.8);
      }
      playTick(540);
      showToast('AUDIO // ON');
    } else {
      if (bgAudioEl) bgAudioEl.pause();
      if (droneGain && audioCtx) {
        droneGain.gain.cancelScheduledValues(audioCtx.currentTime);
        droneGain.gain.linearRampToValueAtTime(0.0, audioCtx.currentTime + 0.4);
      }
      showToast('AUDIO // MUTED');
    }
  }
  if (toggleSoundBtn) toggleSoundBtn.addEventListener('click', flipSound);

  // Subtle click foley on rail toggles & shape switch
  [toggleArtBtn, toggleGraphBtn, toggleAsciiBtn, toggleDitherBtn, cycleShapeBtn, cycleArtBtn].forEach((b) => {
    if (b) b.addEventListener('click', () => playTick(620));
  });

  function resizeCanvas() {
    if (!canvas) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    const prevMobile = isMobileViewport;
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const minDim = Math.min(width, height);
    cam.focal = Math.max(420, minDim * 0.94);
    cam.zoom = width < 640 ? 0.8 : width < 1024 ? 0.92 : 1.04;

    if (prevMobile !== (window.innerWidth < 720)) {
      buildGraph();
    }
  }

  // Singularity vortex state (Hold Space to collapse; release for damped spring snap-back)
  let vortexHeld = false;
  let vortexVal = 0;
  let vortexVel = 0;

  function projectNode(node, sinY, cosY, sinX, cosX, timeSec) {
    // Subtle organic breathing motion
    const breathe = prefersReducedMotion ? 0 : 0.04;
    let nx = node.baseX + Math.sin(timeSec * 0.55 + node.phase) * breathe;
    let ny = node.baseY + Math.cos(timeSec * 0.48 + node.phase * 1.3) * breathe;
    let nz = node.baseZ + Math.sin(timeSec * 0.42 + node.phase * 0.7) * breathe;

    // Keplerian differential swirl on WELL (inner throat rings orbit faster than outer plane!)
    if (!prefersReducedMotion && !node.isHub) {
      if (graphShape === 'well') {
        const rHoriz = Math.hypot(nx, nz);
        const omega = 0.38 / Math.pow(rHoriz + 0.45, 1.35);
        const a = timeSec * omega;
        const ca = Math.cos(a), sa = Math.sin(a);
        const wx = nx * ca - nz * sa;
        const wz = nx * sa + nz * ca;
        nx = wx;
        nz = wz;
      } else if (graphShape === 'cage' && node.cageLayer) {
        // Counter-rotating inner octahedron vs outer icosahedron
        const a = timeSec * 0.24 * node.cageLayer;
        const ca = Math.cos(a), sa = Math.sin(a);
        const wx = nx * ca - nz * sa;
        const wz = nx * sa + nz * ca;
        nx = wx;
        nz = wz;
      }
    }

    // Hold-to-collapse singularity pull + subtle spiral swirl
    if (vortexVal > 0.002) {
      const pull = Math.max(0.14, 1 - vortexVal * 0.74);
      const swirl = vortexVal * 1.15 * (1 - Math.min(0.6, Math.hypot(nx, nz) * 0.22));
      const sc = Math.cos(swirl), ss = Math.sin(swirl);
      const rx = (nx * sc - nz * ss) * pull;
      const rz = (nx * ss + nz * sc) * pull;
      nx = rx;
      nz = rz;
      ny = ny * (1 - vortexVal * 0.42) + vortexVal * 0.14;
    }

    const x1 = nx * cosY - nz * sinY;
    const z1 = nx * sinY + nz * cosY;
    const y2 = ny * cosX - z1 * sinX;
    const z2 = ny * sinX + z1 * cosX;

    const cameraDist = 5.65;
    const depth = cameraDist + z2;
    const scale = (cam.focal * cam.zoom) / Math.max(1.2, depth * 1.45);
    const centerY = height * (isMobileViewport ? 0.41 : 0.45);

    let sx = width * 0.5 + x1 * scale;
    let sy = centerY + y2 * scale;

    // Lightweight cursor gravitational lensing (~5 FLOPs/vertex, <0.02ms/frame)
    if (pointer.inside && !cam.dragging && !prefersReducedMotion) {
      const dx = sx - pointer.x;
      const dy = sy - pointer.y;
      const distSq = dx * dx + dy * dy + 2600; // softened core avoids singularity spike
      if (distSq < 90000) {
        const lens = (118000 / distSq) * (1 - Math.min(1, Math.sqrt(distSq) / 300));
        const inv = 1 / Math.sqrt(distSq);
        sx += dx * inv * lens * 0.34;
        sy += dy * inv * lens * 0.34;
      }
    }

    return {
      x: sx,
      y: sy,
      z: z2,
      depth,
      scale,
      normDepth: Math.max(0, Math.min(1, 1 - (z2 + 2.8) / 5.6)),
    };
  }

  function spawnPulse(preferHubId) {
    if (!edges.length || prefersReducedMotion) return;
    let pool = edges;
    if (preferHubId) {
      const filtered = edges.filter((e) => e.hubId === preferHubId || e.kind === 'hub');
      if (filtered.length) pool = filtered;
    }
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    const hubRef = chosen.hubId ? PROJECTS[chosen.hubId] : null;
    pulses.push({
      edge: chosen,
      t: 0,
      speed: 0.4 + Math.random() * 0.45,
      reverse: Math.random() > 0.5,
      color: hubRef ? hubRef.hubColor : '#e8ecef',
    });
  }

  function findHoveredHub() {
    if (!pointer.inside || cam.dragging) return null;
    let best = null;
    let bestDist = Infinity;

    for (let i = 0; i < hubCount; i++) {
      const node = nodes[i];
      const p = projected[i];
      if (!node || !p) continue;
      const d = Math.hypot(pointer.x - p.x, pointer.y - p.y);
      const hitRadius = Math.max(40, node.radius * (p.scale / 110) * 3.6);
      if (d < hitRadius && d < bestDist) {
        best = { node, proj: p };
        bestDist = d;
      }
    }
    return best;
  }

  function updateTooltip(hoverInfo) {
    if (!tooltip) return;
    if (!hoverInfo) {
      tooltip.classList.remove('is-visible');
      tooltip.setAttribute('aria-hidden', 'true');
      return;
    }
    const proj = hoverInfo.node.project;
    tooltipDot.style.background = proj.hubColor;
    tooltipTitle.textContent = proj.shortLabel;
    tooltipTag.textContent = proj.tag;
    tooltipTag.className = `tooltip-tag ${proj.tagTone === 'ochre' ? 'is-ochre' : 'is-bone'}`;
    tooltipDesc.textContent = proj.summary;
    tooltipMeta.innerHTML = `<span>${hoverInfo.node.degree} EDGES</span><span>CLICK → DOSSIER</span>`;

    const pad = 16;
    const tipW = tooltip.offsetWidth || 250;
    const tipH = tooltip.offsetHeight || 110;
    let tx = pointer.x + 18;
    let ty = pointer.y - 16;
    if (tx + tipW + pad > window.innerWidth) tx = pointer.x - tipW - 18;
    if (ty + tipH + pad > window.innerHeight) ty = window.innerHeight - tipH - pad;
    if (ty < 72) ty = 72;

    tooltip.style.left = `${tx}px`;
    tooltip.style.top = `${ty}px`;
    tooltip.classList.add('is-visible');
    tooltip.setAttribute('aria-hidden', 'false');
  }

  function focusNodeInGraph(projectId) {
    const hub = nodes.find((n) => n.id === projectId);
    if (!hub) return;

    smoothScrollTo('#hero');
    focusedHubId = projectId;
    focusHighlightTimer = 4.2;

    const targetY = -Math.atan2(hub.baseX, hub.baseZ);
    const horiz = Math.hypot(hub.baseX, hub.baseZ);
    const targetX = Math.atan2(hub.baseY, horiz) * 0.65;
    cam.targetRotY = targetY;
    cam.targetRotX = Math.max(-0.9, Math.min(0.9, targetX));
    cam.velX = 0;
    cam.velY = 0;
    cam.idleTimer = 0;

    spawnPulse(projectId);
    spawnPulse(projectId);
  }

  function resetGraphView() {
    cam.targetRotX = 0.22;
    cam.targetRotY = -0.34;
    cam.velX = 0;
    cam.velY = 0;
    focusedHubId = null;
    focusHighlightTimer = 0;
    showToast('ORBIT RESET');
  }

  let lastTime = performance.now();
  let pulseAccumulator = 0;
  let hudUpdateAccumulator = 0;
  let frameCount = 0;
  let fpsTimer = 0;
  let currentFps = 60;

  function renderFrame(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    const timeSec = now / 1000;

    frameCount += 1;
    fpsTimer += dt;
    if (fpsTimer >= 0.5) {
      currentFps = Math.min(60, Math.round(frameCount / fpsTimer));
      frameCount = 0;
      fpsTimer = 0;
    }

    if (cam.targetRotX !== null && cam.targetRotY !== null) {
      let dy = cam.targetRotY - cam.rotY;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;
      const dx = cam.targetRotX - cam.rotX;

      cam.rotY += dy * Math.min(1, dt * 6);
      cam.rotX += dx * Math.min(1, dt * 6);

      if (Math.abs(dx) < 0.004 && Math.abs(dy) < 0.004) {
        cam.targetRotX = null;
        cam.targetRotY = null;
      }
    } else if (!cam.dragging) {
      cam.rotY += cam.velY;
      cam.rotX += cam.velX;
      cam.velY *= 0.92;
      cam.rotX *= 0.92;
      cam.rotX = Math.max(-1.05, Math.min(1.05, cam.rotX));

      cam.idleTimer += dt;
      if (cam.autoRotate && cam.idleTimer > 1.8 && !hoveredHub) {
        cam.rotY += dt * 0.1;
      }
    }

    if (focusHighlightTimer > 0) {
      focusHighlightTimer -= dt;
      if (focusHighlightTimer <= 0) focusedHubId = null;
    }

    const heroBottom = canvas ? canvas.getBoundingClientRect().bottom : 0;
    if (!ctx || heroBottom < -80) {
      requestAnimationFrame(renderFrame);
      return;
    }

    const sinY = Math.sin(cam.rotY);
    const cosY = Math.cos(cam.rotY);
    const sinX = Math.sin(cam.rotX);
    const cosX = Math.cos(cam.rotX);

    // Damped spring physics for Hold-Space singularity collapse
    const targetVortex = vortexHeld ? 1.0 : 0.0;
    const stiffness = vortexHeld ? 14 : 68;
    const damping = vortexHeld ? 6.5 : 7.8;
    vortexVel += ((targetVortex - vortexVal) * stiffness - vortexVel * damping) * dt;
    vortexVal += vortexVel * dt;
    if (!vortexHeld && Math.abs(vortexVal) < 0.001 && Math.abs(vortexVel) < 0.001) {
      vortexVal = 0;
      vortexVel = 0;
    }

    projected = nodes.map((n) => projectNode(n, sinY, cosY, sinX, cosX, timeSec));

    const activeHover = findHoveredHub();
    const activeHubId = activeHover ? activeHover.node.id : focusedHubId;
    if ((activeHover && activeHover.node.id) !== (hoveredHub && hoveredHub.node.id)) {
      hoveredHub = activeHover;
      if (hoveredHub) playTick(780);
      canvas.classList.toggle('is-hovering-hub', Boolean(hoveredHub));
    }
    updateTooltip(hoveredHub);

    pulseAccumulator += dt;
    if (pulseAccumulator > 0.7 && pulses.length < (isMobileViewport ? 4 : 8)) {
      pulseAccumulator = 0;
      spawnPulse(activeHubId);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    // Optional live ASCII density render mode for the 3D cortex (toggle via ASC / Shift+A)
    if (asciiMode) {
      const ASCII_RAMP = ' .:-=+*#%@';
      const cellW = isMobileViewport ? 9 : 11;
      const cellH = isMobileViewport ? 13 : 15;
      const cols = Math.max(10, Math.floor(width / cellW));
      const rows = Math.max(10, Math.floor(height / cellH));
      const buf = new Float32Array(cols * rows);

      function splat(px, py, energy) {
        const c = Math.floor(px / cellW);
        const r = Math.floor(py / cellH);
        if (c >= 0 && c < cols && r >= 0 && r < rows) {
          const i = r * cols + c;
          if (energy > buf[i]) buf[i] = energy;
        }
      }

      // Sample edges sparsely into ASCII grid
      for (let i = 0; i < edges.length; i++) {
        const e = edges[i];
        const pa = projected[e.a];
        const pb = projected[e.b];
        const isConn =
          activeHubId &&
          (e.hubId === activeHubId || nodes[e.a].id === activeHubId || nodes[e.b].id === activeHubId);
        const ePow = activeHubId ? (isConn ? 0.62 : 0.14) : e.kind === 'callosum' ? 0.42 : e.kind === 'hub' ? 0.48 : 0.28;
        const dist = Math.hypot(pb.x - pa.x, pb.y - pa.y);
        const steps = Math.min(28, Math.max(2, Math.floor(dist / 10)));
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          splat(pa.x + (pb.x - pa.x) * t, pa.y + (pb.y - pa.y) * t, ePow);
        }
      }

      // Sample traveling pulses
      for (let i = pulses.length - 1; i >= 0; i--) {
        const pulse = pulses[i];
        pulse.t += dt * pulse.speed;
        if (pulse.t >= 1) { pulses.splice(i, 1); continue; }
        const pa = pulse.reverse ? projected[pulse.edge.b] : projected[pulse.edge.a];
        const pb = pulse.reverse ? projected[pulse.edge.a] : projected[pulse.edge.b];
        splat(pa.x + (pb.x - pa.x) * pulse.t, pa.y + (pb.y - pa.y) * pulse.t, 0.98);
      }

      // Sample cortical nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const p = projected[i];
        const inAct = !activeHubId || n.id === activeHubId || n.clusterId === activeHubId;
        splat(p.x, p.y, n.isHub ? (inAct ? 1.0 : 0.45) : (inAct ? 0.65 + p.normDepth * 0.28 : 0.2));
      }

      ctx.font = `500 ${isMobileViewport ? 11 : 12.5}px "IBM Plex Mono", monospace`;
      ctx.textBaseline = 'top';
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const v = buf[r * cols + c];
          if (v < 0.08) continue;
          const ch = ASCII_RAMP[Math.min(ASCII_RAMP.length - 1, Math.floor(v * ASCII_RAMP.length))];
          ctx.fillStyle = v > 0.72 ? `rgba(232,236,239,${Math.min(1, v)})` : `rgba(154,164,173,${0.25 + v * 0.65})`;
          ctx.fillText(ch, c * cellW, r * cellH);
        }
      }

      // Crisp inverted ASCII hub callouts
      for (let h = 0; h < hubCount; h++) {
        const hn = nodes[h];
        const hp = projected[h];
        const isAct = activeHubId === hn.id;
        const tag = `[${String(h + 1).padStart(2, '0')}] ${isMobileViewport ? hn.id.toUpperCase() : hn.label.toUpperCase()}`;
        ctx.font = `600 ${isMobileViewport ? 9.5 : 10.5}px "IBM Plex Mono", monospace`;
        const tw = ctx.measureText(tag).width + 10;
        const bx = Math.max(8, Math.min(width - tw - 8, hp.x - tw * 0.5));
        const by = hp.y - 24;
        ctx.fillStyle = isAct ? '#e8ecef' : 'rgba(7,8,9,0.88)';
        ctx.fillRect(bx, by, tw, 16);
        ctx.strokeStyle = isAct ? '#e8ecef' : 'rgba(232,236,239,0.45)';
        ctx.lineWidth = 0.8;
        ctx.strokeRect(bx, by, tw, 16);
        ctx.fillStyle = isAct ? '#070809' : '#e8ecef';
        ctx.fillText(tag, bx + 5, by + 3);
      }

      // Live 24px hairline Web Audio waveform along bottom-center when SND is ON
    if (soundOn && analyser && waveBuf && !isMobileViewport) {
      analyser.getByteTimeDomainData(waveBuf);
      const waveW = 220;
      const wx0 = width * 0.5 - waveW * 0.5;
      const wy0 = height - 26;
      ctx.beginPath();
      for (let i = 0; i < waveBuf.length; i++) {
        const vx = wx0 + (i / (waveBuf.length - 1)) * waveW;
        const amp = (waveBuf[i] - 128) / 128;
        const vy = wy0 + amp * 20;
        if (i === 0) ctx.moveTo(vx, vy);
        else ctx.lineTo(vx, vy);
      }
      ctx.strokeStyle = 'rgba(232, 236, 239, 0.42)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Mini Black-Hole Cursor (desktop mouse over canvas, not dragging or hovering hub)
    const showLensCursor = pointer.inside && !isMobileViewport && !cam.dragging && !hoveredHub && !zenMode;
    if (canvas) canvas.classList.toggle('is-lens-cursor', showLensCursor);
    if (showLensCursor) {
      const coreR = vortexHeld ? 4.5 : 6.5;
      ctx.save();
      ctx.translate(pointer.x, pointer.y);

      // Pure obsidian singularity core + razor photon ring
      ctx.beginPath();
      ctx.arc(0, 0, coreR, 0, Math.PI * 2);
      ctx.fillStyle = '#050607';
      ctx.fill();
      ctx.strokeStyle = vortexHeld ? '#e8ecef' : 'rgba(232, 236, 239, 0.82)';
      ctx.lineWidth = vortexHeld ? 1.4 : 1.0;
      ctx.stroke();

      // Slowly rotating dashed accretion ring
      ctx.save();
      ctx.rotate(timeSec * (vortexHeld ? 3.2 : 0.85));
      ctx.setLineDash([4, 5]);
      ctx.beginPath();
      ctx.arc(0, 0, vortexHeld ? 12 : 15, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(232, 236, 239, ${vortexHeld ? 0.72 : 0.32})`;
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Outer subtle Einstein-lensing horizon + crosshair ticks on hold Space
      ctx.beginPath();
      ctx.arc(0, 0, vortexHeld ? 22 : 29, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(154, 164, 173, ${vortexHeld ? 0.42 : 0.16})`;
      ctx.lineWidth = 0.7;
      ctx.stroke();
      if (vortexHeld) {
        ctx.beginPath();
        ctx.moveTo(-10, 0); ctx.lineTo(-18, 0);
        ctx.moveTo(10, 0); ctx.lineTo(18, 0);
        ctx.moveTo(0, -10); ctx.lineTo(0, -18);
        ctx.moveTo(0, 10); ctx.lineTo(0, 18);
        ctx.strokeStyle = 'rgba(232, 236, 239, 0.6)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
      ctx.restore();
    }

    hudUpdateAccumulator += dt;
      if (hudUpdateAccumulator >= 0.16) {
        hudUpdateAccumulator = 0;
        if (hudCoords) {
          const rx = (cam.rotX >= 0 ? '+' : '') + cam.rotX.toFixed(2);
          const ry = (cam.rotY >= 0 ? '+' : '') + (cam.rotY % (Math.PI * 2)).toFixed(2);
          hudCoords.textContent = `RX ${rx} · RY ${ry} · ASC`;
        }
        if (hudFps) hudFps.textContent = `${currentFps}FPS`;
      }
      requestAnimationFrame(renderFrame);
      return;
    }

    // 0) Ambient drifting crystalline wireframe shards (Ref #3 glacial glass feel)
    for (let i = 0; i < shards.length; i++) {
      const sh = shards[i];
      if (!prefersReducedMotion) {
        sh.x += sh.vx * dt;
        sh.y += sh.vy * dt;
        sh.angle += sh.rotSpeed * dt;
        if (sh.y < -0.05) { sh.y = 1.05; sh.x = (sh.x + 0.37) % 1; }
        if (sh.x < -0.05) sh.x = 1.05;
        if (sh.x > 1.05) sh.x = -0.05;
      }
      const sx = sh.x * width;
      const sy = sh.y * height;
      const s = sh.size;

      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(sh.angle);
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.lineTo(s * sh.skew, 0);
      ctx.lineTo(0, s * 0.75);
      ctx.lineTo(-s * sh.skew * 0.65, -s * 0.15);
      ctx.closePath();
      ctx.fillStyle = hexToRgba('#9aa4ad', sh.alpha * 0.25);
      ctx.fill();
      ctx.strokeStyle = hexToRgba('#e8ecef', sh.alpha);
      ctx.lineWidth = 0.7;
      ctx.stroke();
      ctx.restore();
    }

    // Subtle architectural crosshair axes centered on manifold
    const cx = width * 0.5;
    const cy = height * (isMobileViewport ? 0.41 : 0.45);
    ctx.beginPath();
    ctx.setLineDash([3, 8]);
    ctx.moveTo(cx - 280, cy);
    ctx.lineTo(cx + 280, cy);
    ctx.moveTo(cx, cy - 220);
    ctx.lineTo(cx, cy + 220);
    ctx.strokeStyle = 'rgba(238,238,234,0.06)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.setLineDash([]);

    // Neutral silver atmospheric halo behind manifold
    const bgGlow = ctx.createRadialGradient(cx, cy, 12, cx, cy, Math.min(width, height) * 0.44);
    bgGlow.addColorStop(0, 'rgba(232, 236, 239, 0.08)');
    bgGlow.addColorStop(0.55, 'rgba(154, 164, 173, 0.025)');
    bgGlow.addColorStop(1, 'rgba(7, 8, 9, 0)');
    ctx.fillStyle = bgGlow;
    ctx.fillRect(0, 0, width, height);

    // Event Horizon core + tilted photon ring when WELL or CAGE shape is active
    if (graphShape === 'well' || graphShape === 'cage') {
      const eh = projectNode({ baseX: 0, baseY: graphShape === 'well' ? -0.08 : 0, baseZ: 0, phase: 0 }, sinY, cosY, sinX, cosX, timeSec);
      const ehR = Math.max(20, (isMobileViewport ? 28 : graphShape === 'cage' ? 30 : 42) * (eh.scale / 145));
      ctx.save();
      ctx.translate(eh.x, eh.y);
      ctx.beginPath();
      ctx.arc(0, 0, ehR, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(7, 8, 9, 0.96)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(232, 236, 239, 0.54)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Tilted razor-thin photon accretion ellipse
      ctx.rotate(-0.18 + Math.sin(cam.rotY) * 0.12);
      ctx.beginPath();
      ctx.ellipse(0, 0, ehR * 1.62, ehR * 0.34, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(232, 236, 239, 0.28)';
      ctx.lineWidth = 0.85;
      ctx.stroke();
      ctx.restore();
    }

    // Expanding gravitational ripple shockwaves (from releasing Space or double-clicking)
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.r += dt * sw.speed;
      sw.alpha -= dt * sw.decay;
      if (sw.alpha <= 0) { shockwaves.splice(i, 1); continue; }
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(232, 236, 239, ${sw.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.0;
      ctx.stroke();
    }

    // 1) Draw edges
    for (let i = 0; i < edges.length; i++) {
      const e = edges[i];
      const pa = projected[e.a];
      const pb = projected[e.b];
      const depthAvg = (pa.normDepth + pb.normDepth) * 0.5;

      const isConnected =
        activeHubId &&
        (e.hubId === activeHubId || nodes[e.a].id === activeHubId || nodes[e.b].id === activeHubId);

      let alpha;
      let color = '#9ca4a8';
      let lw = 0.65;

      if (activeHubId) {
        if (isConnected) {
          color = PROJECTS[activeHubId].hubColor;
          alpha = e.kind === 'hub' ? 0.55 : 0.28 + depthAvg * 0.36;
          lw = e.kind === 'spoke' || e.kind === 'hub' ? 1.1 : 0.85;
        } else {
          alpha = 0.03 + depthAvg * 0.025;
          lw = 0.5;
        }
      } else {
        if (e.kind === 'hub') {
          color = '#e8ecef';
          alpha = 0.2 + depthAvg * 0.15;
          lw = 0.95;
        } else if (e.kind === 'callosum') {
          color = '#9aa4ad';
          alpha = 0.13 + depthAvg * 0.18;
          lw = 0.8;
        } else if (e.kind === 'spoke') {
          const hubProj = e.hubId ? PROJECTS[e.hubId] : null;
          color = hubProj ? hubProj.hubColor : '#9aa4ad';
          alpha = 0.1 + depthAvg * 0.16;
          lw = 0.72;
        } else {
          alpha = 0.045 + depthAvg * 0.095;
          lw = 0.55;
        }
      }

      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.strokeStyle = hexToRgba(color, alpha);
      ctx.lineWidth = lw;
      ctx.stroke();
    }

    // 2) Signal pulses traveling along edges
    for (let i = pulses.length - 1; i >= 0; i--) {
      const pulse = pulses[i];
      pulse.t += dt * pulse.speed;
      if (pulse.t >= 1) {
        pulses.splice(i, 1);
        continue;
      }

      const pa = pulse.reverse ? projected[pulse.edge.b] : projected[pulse.edge.a];
      const pb = pulse.reverse ? projected[pulse.edge.a] : projected[pulse.edge.b];

      const headT = pulse.t;
      const tailT = Math.max(0, pulse.t - 0.24);
      const hx = pa.x + (pb.x - pa.x) * headT;
      const hy = pa.y + (pb.y - pa.y) * headT;
      const tx = pa.x + (pb.x - pa.x) * tailT;
      const ty = pa.y + (pb.y - pa.y) * tailT;

      const fade = Math.sin(headT * Math.PI);
      const dimmed = activeHubId && pulse.edge.hubId !== activeHubId && pulse.edge.kind !== 'hub';
      const intensity = dimmed ? fade * 0.2 : fade * 0.92;

      const grad = ctx.createLinearGradient(tx, ty, hx, hy);
      grad.addColorStop(0, hexToRgba(pulse.color, 0));
      grad.addColorStop(1, hexToRgba(pulse.color, intensity));

      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(hx, hy);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Tiny diamond pulse head
      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = hexToRgba('#e8ecef', intensity);
      ctx.fillRect(-2, -2, 4, 4);
      ctx.restore();
    }

    // Pre-compute hub label bounding boxes (zero satellite overlap & clean mobile separation)
    const hubLabelBoxes = [];
    for (let h = 0; h < hubCount; h++) {
      const hNode = nodes[h];
      const hp = projected[h];
      const baseScale = Math.max(0.75, Math.min(1.25, hp.scale / 150));
      const hr = hNode.radius * baseScale;
      const numPrefix = String(h + 1).padStart(2, '0');
      const labelText = isMobileViewport ? hNode.mobileLabel : hNode.label.toUpperCase();
      const subText = isMobileViewport
        ? (hNode.project.archived ? 'ARCHIVED' : hNode.id === 'ugc-eval' ? '0.5B HARNESS' : 'ACTIVE')
        : (hNode.project.archived ? `${numPrefix} // ARCHIVED` : hNode.id === 'ugc-eval' ? `${numPrefix} // 0.5B HARNESS` : `${numPrefix} // ACTIVE`);

      ctx.font = `700 ${isMobileViewport ? 10.5 : 13.5}px "Barlow Condensed", sans-serif`;
      const tw = ctx.measureText(labelText).width;
      ctx.font = '500 8.2px "IBM Plex Mono", monospace';
      const sw = ctx.measureText(subText).width;
      const bw = Math.max(tw, sw) + (isMobileViewport ? 12 : 16);

      if (isMobileViewport) {
        const cxLabel = Math.max(bw * 0.5 + 10, Math.min(width - bw * 0.5 - 10, hp.x));
        const by = hp.y + hr * 2.25 + 6;
        hubLabelBoxes.push({
          x1: cxLabel - bw * 0.5,
          y1: by - 11,
          x2: cxLabel + bw * 0.5,
          y2: by + 17,
          drawX: cxLabel,
          drawY: by,
          align: 'center',
          labelText,
          subText,
        });
      } else {
        const lx = hp.x + hr * 2.5 + 8;
        const flipLeft = lx + bw + 18 > width;
        const drawX = flipLeft ? hp.x - hr * 2.5 - 8 : lx;
        const ly = hp.y - 2;
        hubLabelBoxes.push({
          x1: flipLeft ? drawX - bw : drawX - 6,
          y1: ly - 15,
          x2: flipLeft ? drawX + 6 : drawX + bw,
          y2: ly + 20,
          drawX,
          drawY: ly,
          align: flipLeft ? 'right' : 'left',
          labelText,
          subText,
        });
      }
    }

    // Gentle horizontal separation pass on mobile so neighboring plates always keep a crisp gap
    if (isMobileViewport) {
      const gap = 8;
      for (let i = 0; i < hubLabelBoxes.length; i++) {
        for (let j = i + 1; j < hubLabelBoxes.length; j++) {
          const a = hubLabelBoxes[i];
          const b = hubLabelBoxes[j];
          const overlapY = Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1);
          if (overlapY > -4) {
            const left = a.drawX <= b.drawX ? a : b;
            const right = left === a ? b : a;
            const overlapX = left.x2 + gap - right.x1;
            if (overlapX > 0) {
              const shift = overlapX * 0.5;
              left.x1 -= shift; left.x2 -= shift; left.drawX -= shift;
              right.x1 += shift; right.x2 += shift; right.drawX += shift;
            }
          }
        }
      }
    }

    // 3) Sort & draw nodes back-to-front
    const drawOrder = nodes.map((_, i) => i).sort((a, b) => projected[b].z - projected[a].z);

    for (let k = 0; k < drawOrder.length; k++) {
      const idx = drawOrder[k];
      const node = nodes[idx];
      const p = projected[idx];
      const depthAlpha = 0.28 + p.normDepth * 0.72;

      if (!node.isHub) {
        const isInActive = activeHubId && node.clusterId === activeHubId;
        let alpha = depthAlpha * 0.55;
        let color = node.color;

        if (activeHubId) {
          if (isInActive) {
            alpha = 0.62 + p.normDepth * 0.35;
            color = PROJECTS[activeHubId].hubColor;
          } else {
            alpha = depthAlpha * 0.14;
          }
        }

        const s = Math.max(1.2, node.radius * (p.scale / 190));
        // Crisp square archival satellite markers
        ctx.fillStyle = hexToRgba(color, alpha);
        ctx.fillRect(p.x - s * 0.5, p.y - s * 0.5, s, s);

        if (isInActive && node.label && !isMobileViewport && p.normDepth > 0.28) {
          const sx = p.x + s + 6;
          const sy = p.y + 3;
          ctx.font = '400 9.5px "IBM Plex Mono", monospace';
          const sw = ctx.measureText(node.label).width;
          const pad = 12;
          const hitsHub = hubLabelBoxes.some(
            (b) => sx + sw + pad > b.x1 && sx - pad < b.x2 && sy + 8 > b.y1 && sy - 14 < b.y2
          );
          if (!hitsHub) {
            ctx.fillStyle = hexToRgba(color, 0.58 + p.normDepth * 0.3);
            ctx.fillText(node.label, sx, sy);
          }
        }
      } else {
        // HUB NODE: Brutalist corner-bracket reticle + diamond core + inverted plate on active
        const isActive = activeHubId === node.id;
        const isDimmed = activeHubId && !isActive;
        const baseScale = Math.max(0.75, Math.min(1.25, p.scale / 150));
        const r = node.radius * baseScale * (isActive ? 1.15 : 1);
        const nodeAlpha = isDimmed ? 0.3 : 1;

        // Subtle glacial halo
        const haloR = r * (isActive ? 4.4 : 3.2);
        const halo = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, haloR);
        halo.addColorStop(0, hexToRgba(node.color, (isActive ? 0.28 : 0.16) * nodeAlpha));
        halo.addColorStop(1, hexToRgba(node.color, 0));
        ctx.beginPath();
        ctx.arc(p.x, p.y, haloR, 0, Math.PI * 2);
        ctx.fillStyle = halo;
        ctx.fill();

        // Corner registration brackets [ ] around hub
        const br = r * 1.9;
        const bl = r * 0.72;
        ctx.strokeStyle = hexToRgba(node.color, (isActive ? 0.95 : 0.55) * nodeAlpha);
        ctx.lineWidth = isActive ? 1.4 : 1.0;
        ctx.beginPath();
        // TL
        ctx.moveTo(p.x - br, p.y - br + bl);
        ctx.lineTo(p.x - br, p.y - br);
        ctx.lineTo(p.x - br + bl, p.y - br);
        // TR
        ctx.moveTo(p.x + br - bl, p.y - br);
        ctx.lineTo(p.x + br, p.y - br);
        ctx.lineTo(p.x + br, p.y - br + bl);
        // BL
        ctx.moveTo(p.x - br, p.y + br - bl);
        ctx.lineTo(p.x - br, p.y + br);
        ctx.lineTo(p.x - br + bl, p.y + br);
        // BR
        ctx.moveTo(p.x + br - bl, p.y + br);
        ctx.lineTo(p.x + br, p.y + br);
        ctx.lineTo(p.x + br, p.y + br - bl);
        ctx.stroke();

        // Rotated diamond core
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(Math.PI / 4 + (prefersReducedMotion ? 0 : Math.sin(timeSec * 0.4 + node.phase) * 0.08));
        ctx.fillStyle = hexToRgba(node.color, (isActive ? 0.95 : 0.32) * nodeAlpha);
        ctx.strokeStyle = hexToRgba(node.color, 0.95 * nodeAlpha);
        ctx.lineWidth = 1.3;
        ctx.fillRect(-r * 0.65, -r * 0.65, r * 1.3, r * 1.3);
        ctx.strokeRect(-r * 0.65, -r * 0.65, r * 1.3, r * 1.3);
        ctx.fillStyle = hexToRgba(isActive ? '#070809' : '#e8ecef', 0.92 * nodeAlpha);
        ctx.fillRect(-r * 0.22, -r * 0.22, r * 0.44, r * 0.44);
        ctx.restore();

        // Stark archival label plate (inverted bone-white plate when active!)
        const box = hubLabelBoxes[idx];
        const subText = box.subText;

        if (isActive) {
          ctx.fillStyle = node.color;
          ctx.fillRect(box.x1, box.y1, box.x2 - box.x1, box.y2 - box.y1);
        } else {
          ctx.fillStyle = hexToRgba('#070809', 0.78 * nodeAlpha);
          ctx.fillRect(box.x1, box.y1, box.x2 - box.x1, box.y2 - box.y1);
          ctx.strokeStyle = hexToRgba(node.color, 0.28 * nodeAlpha);
          ctx.lineWidth = 0.8;
          ctx.strokeRect(box.x1, box.y1, box.x2 - box.x1, box.y2 - box.y1);
        }

        ctx.font = `700 ${isMobileViewport ? 10.5 : 13.5}px "Barlow Condensed", sans-serif`;
        ctx.textAlign = box.align;
        ctx.fillStyle = isActive ? '#070809' : hexToRgba('#e8ecef', 0.92 * nodeAlpha);
        ctx.fillText(box.labelText, box.drawX, box.drawY);

        ctx.font = '500 8.2px "IBM Plex Mono", monospace';
        ctx.fillStyle = isActive ? 'rgba(7,8,9,0.78)' : hexToRgba(node.color, 0.72 * nodeAlpha);
        ctx.fillText(subText, box.drawX, box.drawY + 11.5);
        ctx.textAlign = 'left';
      }
    }

    // Live 24px hairline Web Audio waveform along bottom-center when SND is ON
    if (soundOn && analyser && waveBuf && !isMobileViewport) {
      analyser.getByteTimeDomainData(waveBuf);
      const waveW = 220;
      const wx0 = width * 0.5 - waveW * 0.5;
      const wy0 = height - 26;
      ctx.beginPath();
      for (let i = 0; i < waveBuf.length; i++) {
        const vx = wx0 + (i / (waveBuf.length - 1)) * waveW;
        const amp = (waveBuf[i] - 128) / 128;
        const vy = wy0 + amp * 20;
        if (i === 0) ctx.moveTo(vx, vy);
        else ctx.lineTo(vx, vy);
      }
      ctx.strokeStyle = 'rgba(232, 236, 239, 0.42)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Mini Black-Hole Cursor (desktop mouse over canvas, not dragging or hovering hub)
    const showLensCursor = pointer.inside && !isMobileViewport && !cam.dragging && !hoveredHub && !zenMode;
    if (canvas) canvas.classList.toggle('is-lens-cursor', showLensCursor);
    if (showLensCursor) {
      const coreR = vortexHeld ? 4.5 : 6.5;
      ctx.save();
      ctx.translate(pointer.x, pointer.y);

      // Pure obsidian singularity core + razor photon ring
      ctx.beginPath();
      ctx.arc(0, 0, coreR, 0, Math.PI * 2);
      ctx.fillStyle = '#050607';
      ctx.fill();
      ctx.strokeStyle = vortexHeld ? '#e8ecef' : 'rgba(232, 236, 239, 0.82)';
      ctx.lineWidth = vortexHeld ? 1.4 : 1.0;
      ctx.stroke();

      // Slowly rotating dashed accretion ring
      ctx.save();
      ctx.rotate(timeSec * (vortexHeld ? 3.2 : 0.85));
      ctx.setLineDash([4, 5]);
      ctx.beginPath();
      ctx.arc(0, 0, vortexHeld ? 12 : 15, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(232, 236, 239, ${vortexHeld ? 0.72 : 0.32})`;
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Outer subtle Einstein-lensing horizon + crosshair ticks on hold Space
      ctx.beginPath();
      ctx.arc(0, 0, vortexHeld ? 22 : 29, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(154, 164, 173, ${vortexHeld ? 0.42 : 0.16})`;
      ctx.lineWidth = 0.7;
      ctx.stroke();
      if (vortexHeld) {
        ctx.beginPath();
        ctx.moveTo(-10, 0); ctx.lineTo(-18, 0);
        ctx.moveTo(10, 0); ctx.lineTo(18, 0);
        ctx.moveTo(0, -10); ctx.lineTo(0, -18);
        ctx.moveTo(0, 10); ctx.lineTo(0, 18);
        ctx.strokeStyle = 'rgba(232, 236, 239, 0.6)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
      ctx.restore();
    }

    hudUpdateAccumulator += dt;
    if (hudUpdateAccumulator >= 0.16) {
      hudUpdateAccumulator = 0;
      if (hudCoords) {
        const rx = (cam.rotX >= 0 ? '+' : '') + cam.rotX.toFixed(2);
        const ry = (cam.rotY >= 0 ? '+' : '') + (cam.rotY % (Math.PI * 2)).toFixed(2);
        hudCoords.textContent = `RX ${rx} · RY ${ry}`;
      }
      if (hudFps) {
        hudFps.textContent = `${currentFps}FPS`;
      }
    }

    requestAnimationFrame(renderFrame);
  }

  if (canvas) {
    canvas.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      cam.dragging = true;
      cam.dragMoved = false;
      cam.targetRotX = null;
      cam.targetRotY = null;
      cam.lastX = e.clientX;
      cam.lastY = e.clientY;
      cam.velX = 0;
      cam.velY = 0;
      canvas.classList.add('is-dragging');
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.inside = true;

      if (cam.dragging) {
        const dx = e.clientX - cam.lastX;
        const dy = e.clientY - cam.lastY;
        if (Math.hypot(dx, dy) > 3) cam.dragMoved = true;
        cam.lastX = e.clientX;
        cam.lastY = e.clientY;

        cam.velY = dx * 0.0052;
        cam.velX = dy * 0.0044;
        cam.rotY += cam.velY;
        cam.rotX = Math.max(-1.05, Math.min(1.05, cam.rotX + cam.velX));
        cam.idleTimer = 0;
      }
    });

    function endDrag(e) {
      if (!cam.dragging) return;
      cam.dragging = false;
      canvas.classList.remove('is-dragging');
      if (!cam.dragMoved) {
        const rect = canvas.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.inside = true;
        const hit = findHoveredHub();
        if (hit) openProjectDrawer(hit.node.id);
      }
      cam.idleTimer = 0;
    }

    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
    canvas.addEventListener('pointerleave', () => {
      pointer.inside = false;
      hoveredHub = null;
      updateTooltip(null);
      canvas.classList.remove('is-hovering-hub');
      canvas.classList.remove('is-lens-cursor');
    });

    // Double-click anywhere in the void to emit a gravity ripple + pulse cascade
    canvas.addEventListener('dblclick', (e) => {
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      shockwaves.push({ x: sx, y: sy, r: 8, speed: 290, alpha: 0.65, decay: 0.72 });
      for (let i = 0; i < 4; i++) spawnPulse(null);
      playTick(360);
    });

    buildGraph();
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    requestAnimationFrame(renderFrame);
  }

  /* ------------------------------------------------------------------------
     5. PROJECT DETAIL DRAWER
     ------------------------------------------------------------------------ */
  const drawer = document.getElementById('project-drawer');
  const drawerBackdrop = document.getElementById('project-drawer-backdrop');
  const drawerNodeId = document.getElementById('drawer-node-id');
  const drawerTag = document.getElementById('drawer-tag');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerSubtitle = document.getElementById('drawer-subtitle');
  const drawerMetrics = document.getElementById('drawer-metrics');
  const drawerSections = document.getElementById('drawer-sections');
  const drawerLocateBtn = document.getElementById('drawer-locate-btn');
  const drawerPrimaryLink = document.getElementById('drawer-primary-link');
  const closeDrawerBtn = document.getElementById('close-drawer-btn');
  let activeProjectId = null;

  function openProjectDrawer(projectId) {
    const p = PROJECTS[projectId];
    if (!p || !drawer) return;
    closeCvModal();
    closePalette();

    activeProjectId = projectId;
    decodeText(drawerNodeId, p.nodeId, 200);
    decodeText(drawerTag, p.tag, 260);
    drawerTag.className = `tag ${p.tagTone === 'ochre' ? 'tag-ochre' : 'tag-bone'}`;
    drawerTitle.textContent = p.title;
    drawerSubtitle.textContent = p.summary;

    drawerMetrics.innerHTML = p.metrics
      .map(
        (m) => `
        <div class="drawer-metric-box">
          <div class="drawer-metric-label">${m.label}</div>
          <div class="drawer-metric-value ${m.tone ? 'is-' + m.tone : ''}">${m.value}</div>
        </div>`
      )
      .join('');

    drawerSections.innerHTML = p.sections
      .map((sec) => {
        if (sec.type === 'paragraph') {
          return `<div class="drawer-sec"><h3>${sec.heading}</h3><p>${sec.body}</p></div>`;
        }
        if (sec.type === 'chips') {
          return `<div class="drawer-sec"><h3>${sec.heading}</h3><div class="agent-chips">${sec.items
            .map((item) => `<span class="agent-chip">${item}</span>`)
            .join('')}</div></div>`;
        }
        return `<div class="drawer-sec"><h3>${sec.heading}</h3><ul class="drawer-list ${
          sec.tone === 'ochre' ? 'is-ochre' : ''
        }">${sec.items.map((item) => `<li>${item}</li>`).join('')}</ul></div>`;
      })
      .join('');

    drawerPrimaryLink.textContent = p.primaryLabel;
    drawerPrimaryLink.href = p.primaryLink;
    if (p.isInternalLink) {
      drawerPrimaryLink.removeAttribute('target');
      drawerPrimaryLink.removeAttribute('rel');
      drawerPrimaryLink.onclick = (e) => {
        e.preventDefault();
        closeProjectDrawer();
        smoothScrollTo(p.primaryLink);
      };
    } else {
      drawerPrimaryLink.setAttribute('target', '_blank');
      drawerPrimaryLink.setAttribute('rel', 'noopener noreferrer');
      drawerPrimaryLink.onclick = null;
    }

    drawer.classList.add('is-open');
    drawerBackdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    drawerBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closeProjectDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawerBackdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawerBackdrop.setAttribute('aria-hidden', 'true');
  }

  if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeProjectDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeProjectDrawer);
  if (drawerLocateBtn) {
    drawerLocateBtn.addEventListener('click', () => {
      const targetId = activeProjectId;
      closeProjectDrawer();
      if (targetId) focusNodeInGraph(targetId);
    });
  }

  document.querySelectorAll('[data-open-project]').forEach((el) => {
    const id = el.getAttribute('data-open-project');
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-focus-node]')) return;
      openProjectDrawer(id);
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target.closest('[data-focus-node]')) return;
        e.preventDefault();
        openProjectDrawer(id);
      }
    });
  });

  document.querySelectorAll('[data-focus-node]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      focusNodeInGraph(btn.getAttribute('data-focus-node'));
    });
  });

  /* ------------------------------------------------------------------------
     6. INTERACTIVE EXPERIMENT & ABLATION EXPLORER (UGC-Eval ↔ Loop LM)
     ------------------------------------------------------------------------ */
  const ablationChart = document.getElementById('ablation-chart');
  const ablationSubtitle = document.getElementById('ablation-subtitle');
  const ablationStrip = document.getElementById('ablation-strip');
  const ablationThead = document.getElementById('ablation-thead');
  const ablationTbody = document.getElementById('ablation-tbody');
  const ablationToggleWrap = document.getElementById('ablation-metric-toggle');
  const ablationTakeawayText = document.getElementById('ablation-takeaway-text');
  const detailBadge = document.getElementById('detail-badge');
  const detailText = document.getElementById('detail-text');
  const expTabs = document.querySelectorAll('.exp-tab[data-exp-id]');

  let activeExpId = 'ugc-eval';
  let metricMode = 'happy';
  let selectedMethod = 'prefill_only';

  function getActiveRows() {
    const exp = EXPERIMENTS[activeExpId];
    if (!exp) return [];
    if (activeExpId === 'ugc-eval') return exp.rows;
    return metricMode === 'loss' ? exp.lossRows : exp.depthRows;
  }

  function updateAblationDetail(methodName) {
    selectedMethod = methodName;
    const rows = getActiveRows();
    const row = rows.find((d) => d.method === methodName) || rows[0];
    if (!row) return;

    if (detailBadge) {
      detailBadge.textContent = row.method;
      detailBadge.className = `detail-badge ${row.tone === 'ochre' ? 'is-ochre' : ''}`;
    }
    if (detailText) detailText.textContent = row.detail;

    document.querySelectorAll('.chart-row').forEach((el) => {
      el.classList.toggle('is-active', el.getAttribute('data-method') === row.method);
    });
    if (ablationTbody) {
      ablationTbody.querySelectorAll('tr').forEach((tr) => {
        tr.classList.toggle('is-selected', tr.getAttribute('data-method') === row.method);
      });
    }
  }

  function renderMetricToggleAndChrome() {
    const exp = EXPERIMENTS[activeExpId];
    if (!exp) return;

    if (ablationSubtitle) ablationSubtitle.textContent = exp.subtitle;
    if (ablationTakeawayText) {
      ablationTakeawayText.innerHTML = `<strong>Empirical takeaway:</strong> <em>${exp.takeaway}</em>`;
    }

    if (ablationToggleWrap) {
      ablationToggleWrap.innerHTML = Object.entries(exp.modes)
        .map(
          ([key, cfg]) =>
            `<button type="button" role="tab" aria-selected="${key === metricMode}" class="toggle-btn mono ${key === metricMode ? 'is-active' : ''}" data-metric-mode="${key}">${cfg.label}</button>`
        )
        .join('');
      ablationToggleWrap.querySelectorAll('.toggle-btn[data-metric-mode]').forEach((btn) => {
        btn.addEventListener('click', () => setMetricMode(btn.getAttribute('data-metric-mode')));
      });
    }

    if (ablationStrip) {
      const modeCfg = exp.modes[metricMode];
      ablationStrip.innerHTML =
        exp.meta
          .map(
            (m) => `<div class="strip-item"><span class="strip-label">${m.label}</span><span class="strip-value">${m.value}</span></div>`
          )
          .join('') +
        `<div class="strip-item"><span class="strip-label">ACTIVE VIEW</span><span class="strip-value strip-ice" id="ablation-mode-label">${modeCfg ? modeCfg.activeLabel : ''}</span></div>`;
    }

    expTabs.forEach((tab) => {
      const isAct = tab.getAttribute('data-exp-id') === activeExpId;
      tab.classList.toggle('is-active', isAct);
      tab.setAttribute('aria-selected', String(isAct));
    });
  }

  function renderTable() {
    if (!ablationThead || !ablationTbody) return;
    if (activeExpId === 'ugc-eval') {
      ablationThead.innerHTML =
        '<tr><th scope="col">METHOD</th><th scope="col">HAPPY PATH</th><th scope="col">MACRO F1</th><th scope="col">BROKEN JSON</th><th scope="col">STATUS</th></tr>';
      ablationTbody.innerHTML = EXPERIMENTS['ugc-eval'].rows
        .map((r) => {
          const pillCls = r.tone === 'bone' ? 'pill-bone' : 'pill-ochre';
          const hpCls = r.tone === 'bone' ? 'val-bone' : 'val-ochre';
          const f1Text = r.macroF1 !== null ? r.macroF1.toFixed(3) : 'n/a';
          const bjText = r.brokenJson !== null ? `${r.brokenJson.toFixed(1)}%` : 'n/a';
          return `<tr data-method="${r.method}"><td>${r.method}</td><td class="${hpCls}">${r.happyPath.toFixed(1)}%</td><td class="${r.macroF1 === null ? 'val-muted' : ''}">${f1Text}</td><td class="${r.brokenJson === null ? 'val-muted' : r.brokenJson > 50 ? 'val-ochre' : ''}">${bjText}</td><td><span class="tbl-pill ${pillCls}">${r.status}</span></td></tr>`;
        })
        .join('');
    } else {
      const rows = getActiveRows();
      const colLabel = metricMode === 'loss' ? 'CROSS-ENTROPY / VAL' : 'MEAN EXIT LOOPS';
      ablationThead.innerHTML = `<tr><th scope="col">SERIES</th><th scope="col">${colLabel}</th><th scope="col">CONTEXT</th><th scope="col">STATUS</th></tr>`;
      ablationTbody.innerHTML = rows
        .map((r) => {
          const pillCls = r.tone === 'bone' ? 'pill-bone' : 'pill-ochre';
          const vCls = r.tone === 'bone' ? 'val-bone' : 'val-ochre';
          return `<tr data-method="${r.method}"><td>${r.method}</td><td class="${vCls}">${r.display}</td><td>${r.sub}</td><td><span class="tbl-pill ${pillCls}">${r.status}</span></td></tr>`;
        })
        .join('');
    }

    ablationTbody.querySelectorAll('tr').forEach((tr) => {
      const m = tr.getAttribute('data-method');
      tr.addEventListener('click', () => updateAblationDetail(m));
      tr.addEventListener('mouseenter', () => updateAblationDetail(m));
    });
  }

  function renderAblationChart() {
    if (!ablationChart) return;
    renderMetricToggleAndChrome();

    const modeLabelEl = document.getElementById('ablation-mode-label');
    const exp = EXPERIMENTS[activeExpId];
    if (modeLabelEl && exp && exp.modes[metricMode]) {
      decodeText(modeLabelEl, exp.modes[metricMode].activeLabel, 200);
    }

    let scaleHeader = '';
    let rightHeader = '';
    let rowsHtml = '';
    let extraStrip = '';

    if (activeExpId === 'ugc-eval') {
      const isHappy = metricMode === 'happy';
      scaleHeader = isHappy
        ? '<span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span>'
        : '<span>0% BROKEN</span><span>25%</span><span>50%</span><span>75%</span><span>100% BROKEN</span>';
      rightHeader = isHappy ? 'HAPPY PATH' : 'BROKEN JSON';

      rowsHtml = exp.rows
        .map((d) => {
          if (isHappy) {
            const val = d.happyPath;
            const fillClass = d.tone === 'bone' ? 'is-bone' : val === 0 ? 'is-zero' : 'is-ochre';
            const valClass = d.tone === 'bone' ? 'is-bone' : 'is-ochre';
            const subNote =
              d.method === 'CMA-ES'
                ? 'EVAL (OVERFIT)'
                : d.macroF1 !== null
                  ? `MACRO F1: ${d.macroF1.toFixed(3)}`
                  : 'COLLAPSED';
            return `
              <div class="chart-row ${selectedMethod === d.method ? 'is-active' : ''}" data-method="${d.method}" tabindex="0">
                <div class="chart-method">
                  <span class="chart-method-name mono">${d.method}</span>
                  <span class="chart-method-sub mono ${d.tone === 'bone' ? 'is-bone' : 'is-ochre'}">${d.label}</span>
                </div>
                <div class="chart-track">
                  <div class="chart-fill ${fillClass}" data-target-width="${val}%"></div>
                  ${val === 0 ? '<span class="chart-track-note mono">0.0% — JSON generation collapsed</span>' : ''}
                </div>
                <div class="chart-value-col mono">
                  <div class="chart-value-primary ${valClass}">${val.toFixed(1)}%</div>
                  <div class="chart-value-secondary">${subNote}</div>
                </div>
              </div>`;
          }
          const broken = d.brokenJson;
          const hasBroken = broken !== null;
          const fillClass = d.tone === 'bone' ? 'is-bone' : 'is-ochre';
          const primaryLabel = hasBroken ? `${broken.toFixed(1)}%` : '17.1%';
          const primaryTone = hasBroken ? (broken > 50 ? 'is-ochre' : 'is-bone') : 'is-ochre';
          const secondaryLabel = hasBroken
            ? d.macroF1 !== null
              ? `F1: ${d.macroF1.toFixed(3)}`
              : 'F1: n/a (collapsed)'
            : 'eval happy · overfit';
          return `
            <div class="chart-row ${selectedMethod === d.method ? 'is-active' : ''}" data-method="${d.method}" tabindex="0">
              <div class="chart-method">
                <span class="chart-method-name mono">${d.method}</span>
                <span class="chart-method-sub mono ${d.tone === 'bone' ? 'is-bone' : 'is-ochre'}">${d.label}</span>
              </div>
              <div class="chart-track ${hasBroken ? '' : 'is-unreported'}">
                ${
                  hasBroken
                    ? `<div class="chart-fill ${fillClass}" data-target-width="${broken}%"></div>`
                    : `<span class="chart-track-note mono">broken JSON % not logged — eval happy path 17.1% (overfit)</span>`
                }
              </div>
              <div class="chart-value-col mono">
                <div class="chart-value-primary ${primaryTone}">${primaryLabel}</div>
                <div class="chart-value-secondary">${secondaryLabel}</div>
              </div>
            </div>`;
        })
        .join('');

      if (!isHappy) {
        extraStrip = `
          <div class="f1-mini-wrap">
            <div class="chart-method">
              <span class="chart-method-name mono">Macro F1 (logged)</span>
              <span class="chart-method-sub mono is-bone">prefill_only</span>
            </div>
            <div class="f1-pill-row">
              <div class="f1-meter" aria-hidden="true"><div class="f1-meter-fill"></div></div>
              <span class="f1-note-text mono">0.164 (only non-collapsed baseline with logged F1)</span>
            </div>
            <div class="chart-value-col mono">
              <div class="chart-value-primary is-bone">0.164</div>
              <div class="chart-value-secondary">max = 1.000</div>
            </div>
          </div>`;
      }
    } else {
      const isLoss = metricMode === 'loss';
      const maxVal = isLoss ? 2.4 : 4.0;
      const rows = getActiveRows();
      scaleHeader = isLoss
        ? '<span>0.0</span><span>0.6</span><span>1.2</span><span>1.8</span><span>2.4 CE</span>'
        : '<span>0.0</span><span>1.0</span><span>2.0</span><span>3.0</span><span>4.0 (Tmax)</span>';
      rightHeader = isLoss ? 'LOSS / CE' : 'MEAN LOOPS';

      rowsHtml = rows
        .map((d) => {
          const pct = Math.min(100, Math.max(0.8, (d.value / maxVal) * 100));
          const fillClass = d.tone === 'bone' ? 'is-bone' : 'is-ochre';
          const valClass = d.tone === 'bone' ? 'is-bone' : 'is-ochre';
          return `
            <div class="chart-row ${selectedMethod === d.method ? 'is-active' : ''}" data-method="${d.method}" tabindex="0">
              <div class="chart-method">
                <span class="chart-method-name mono">${d.method}</span>
                <span class="chart-method-sub mono ${d.tone === 'bone' ? 'is-bone' : 'is-ochre'}">${d.label}</span>
              </div>
              <div class="chart-track">
                <div class="chart-fill ${fillClass}" data-target-width="${pct.toFixed(1)}%"></div>
              </div>
              <div class="chart-value-col mono">
                <div class="chart-value-primary ${valClass}">${d.display}</div>
                <div class="chart-value-secondary">${d.sub}</div>
              </div>
            </div>`;
        })
        .join('');

      extraStrip = `
        <div class="f1-mini-wrap">
          <div class="chart-method">
            <span class="chart-method-name mono">Open Limitations</span>
            <span class="chart-method-sub mono is-ochre">LOGGED</span>
          </div>
          <div class="f1-pill-row">
            <span class="f1-note-text mono">Unresolved L=3, single seed, no KV-cache modeling; init/checkpointing bugs documented.</span>
          </div>
          <div class="chart-value-col mono">
            <div class="chart-value-primary is-ochre">L=2</div>
            <div class="chart-value-secondary">mod 23 · 20k</div>
          </div>
        </div>`;
    }

    ablationChart.innerHTML = `
      <div class="chart-axis-row mono">
        <span>${activeExpId === 'ugc-eval' ? 'METHOD' : 'SERIES'}</span>
        <div class="chart-scale-ticks">${scaleHeader}</div>
        <span style="text-align:right">${rightHeader}</span>
      </div>
      <div class="chart-rows">${rowsHtml}</div>
      ${extraStrip}
    `;

    requestAnimationFrame(() => {
      ablationChart.querySelectorAll('.chart-fill[data-target-width]').forEach((bar) => {
        bar.style.width = bar.getAttribute('data-target-width');
      });
    });

    ablationChart.querySelectorAll('.chart-row').forEach((rowEl) => {
      const m = rowEl.getAttribute('data-method');
      rowEl.addEventListener('mouseenter', () => updateAblationDetail(m));
      rowEl.addEventListener('click', () => updateAblationDetail(m));
      rowEl.addEventListener('focus', () => updateAblationDetail(m));
    });

    renderTable();
    const valid = getActiveRows();
    updateAblationDetail(valid.some((r) => r.method === selectedMethod) ? selectedMethod : valid[0].method);
  }

  function setMetricMode(mode) {
    metricMode = mode;
    renderAblationChart();
  }

  function setExperiment(expId) {
    if (!EXPERIMENTS[expId]) return;
    activeExpId = expId;
    metricMode = Object.keys(EXPERIMENTS[expId].modes)[0];
    selectedMethod = getActiveRows()[0].method;
    renderAblationChart();
  }

  expTabs.forEach((tab) => {
    tab.addEventListener('click', () => setExperiment(tab.getAttribute('data-exp-id')));
  });

  renderAblationChart();

  /* ------------------------------------------------------------------------
     7. CV MODAL (Printable to PDF)
     ------------------------------------------------------------------------ */
  const cvModal = document.getElementById('cv-modal');
  const cvBackdrop = document.getElementById('cv-modal-backdrop');
  const openCvBtn = document.getElementById('open-cv-btn');
  const footerCvBtn = document.getElementById('footer-cv-btn');
  const closeCvBtn = document.getElementById('close-cv-btn');
  const printCvBtn = document.getElementById('print-cv-btn');

  function openCvModal() {
    closeProjectDrawer();
    closePalette();
    if (!cvModal) return;
    cvModal.classList.add('is-open');
    cvBackdrop.classList.add('is-open');
    cvModal.setAttribute('aria-hidden', 'false');
    cvBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closeCvModal() {
    if (!cvModal) return;
    cvModal.classList.remove('is-open');
    cvBackdrop.classList.remove('is-open');
    cvModal.setAttribute('aria-hidden', 'true');
    cvBackdrop.setAttribute('aria-hidden', 'true');
  }

  function handleCvOpen() {
    if (META.cvPdfPath) {
      window.open(META.cvPdfPath, '_blank', 'noopener,noreferrer');
    } else {
      openCvModal();
    }
  }
  if (openCvBtn) openCvBtn.addEventListener('click', handleCvOpen);
  if (footerCvBtn) footerCvBtn.addEventListener('click', handleCvOpen);
  if (closeCvBtn) closeCvBtn.addEventListener('click', closeCvModal);
  if (cvBackdrop) cvBackdrop.addEventListener('click', closeCvModal);
  if (printCvBtn) printCvBtn.addEventListener('click', () => window.print());

  /* ------------------------------------------------------------------------
     8. COMMAND PALETTE (Cmd+K / Ctrl+K)
     ------------------------------------------------------------------------ */
  const palette = document.getElementById('command-palette');
  const paletteBackdrop = document.getElementById('palette-backdrop');
  const paletteInput = document.getElementById('palette-input');
  const paletteList = document.getElementById('palette-list');
  const openPaletteBtn = document.getElementById('open-palette-btn');
  const footerCmdBtn = document.getElementById('footer-cmd-btn');

  const COMMANDS = [
    { group: 'NAVIGATE', title: 'Neural Manifold (Hero)', meta: '#hero', tone: 'bone', run: () => smoothScrollTo('#hero') },
    { group: 'NAVIGATE', title: 'Selected Work Dossier', meta: '#work', tone: '', run: () => smoothScrollTo('#work') },
    { group: 'NAVIGATE', title: 'Ablation Explorer', meta: '#ablations', tone: '', run: () => smoothScrollTo('#ablations') },
    { group: 'NAVIGATE', title: '03 // Log (Events, Programs, Track)', meta: '#log', tone: '', run: () => smoothScrollTo('#log') },
    ...PROJECT_LIST.map((p) => ({
      group: 'INSPECT NODES',
      title: `Open: ${p.title}`,
      meta: p.archived ? 'ARCHIVED' : p.nodeId,
      tone: p.tagTone === 'ochre' ? 'ochre' : 'bone',
      run: () => openProjectDrawer(p.id),
    })),
    {
      group: 'EXPERIMENTS',
      title: 'EXP_01: UGC Eval Harness (0.5B)',
      meta: 'ABLATIONS',
      tone: 'ochre',
      run: () => { setExperiment('ugc-eval'); smoothScrollTo('#ablations'); },
    },
    {
      group: 'EXPERIMENTS',
      title: 'EXP_02: Loop Transformer (1.6M)',
      meta: 'EARLY EXIT',
      tone: 'bone',
      run: () => { setExperiment('loop-lm'); smoothScrollTo('#ablations'); },
    },
    { group: 'ACTIONS', title: `Copy Email (${META.email})`, meta: 'COPY', tone: '', run: () => copyText(META.email, META.email) },
    { group: 'ACTIONS', title: `Copy GitHub Handle (${META.githubHandle})`, meta: 'COPY', tone: 'bone', run: () => copyText(META.githubHandle, META.githubHandle) },
    { group: 'ACTIONS', title: 'Copy GitHub Profile URL', meta: 'COPY', tone: '', run: () => copyText(META.githubUrl, `github.com/${META.githubHandle}`) },
    { group: 'ACTIONS', title: `Open GitHub (${META.githubHandle})`, meta: 'EXTERNAL', tone: '', run: () => window.open(META.githubUrl, '_blank', 'noopener,noreferrer') },
    { group: 'ACTIONS', title: 'Open CV.PDF', meta: META.cvPdfPath ? 'PDF' : 'PRINT', tone: '', run: () => handleCvOpen() },
    { group: 'GRAPH', title: 'Reset 3D Graph Orbit', meta: 'CAMERA', tone: '', run: () => { smoothScrollTo('#hero'); resetGraphView(); } },
    { group: 'LAYERS', title: 'Toggle ASCII Cortex Mode [ASC]', meta: 'SHIFT+A', tone: 'bone', run: () => flipAscii() },
    { group: 'LAYERS', title: 'Toggle Zen Exhibition Mode [ZEN]', meta: 'SHIFT+Z', tone: 'bone', run: () => flipZen() },
    { group: 'LAYERS', title: 'Toggle Audio & UI Foley [SND]', meta: 'SHIFT+M', tone: '', run: () => flipSound() },
    { group: 'NAVIGATE', title: 'Secret Testroom (LAB // Lorenz & Sliders)', meta: 'lab.html', tone: 'ochre', run: () => { window.location.href = 'lab.html'; } },
    { group: 'LAYERS', title: 'Cycle 3D Shape: Well ↔ Knot ↔ Cage', meta: 'SHIFT+S', tone: 'bone', run: () => cycleGraphShape() },
    { group: 'LAYERS', title: 'Shape: Event Horizon Well (Default)', meta: 'WELL', tone: '', run: () => { setGraphShape('well', true); smoothScrollTo('#hero'); } },
    { group: 'LAYERS', title: 'Shape: Twisted Trefoil Knot (Loop LM)', meta: 'KNOT', tone: '', run: () => { setGraphShape('knot', true); smoothScrollTo('#hero'); } },
    { group: 'LAYERS', title: 'Shape: Nested Void Cage', meta: 'CAGE', tone: '', run: () => { setGraphShape('cage', true); smoothScrollTo('#hero'); } },
    { group: 'LAYERS', title: 'Toggle Hero Anime Backdrop [ART]', meta: 'LAYER', tone: 'bone', run: () => { if (flipArt) flipArt(); } },
    { group: 'LAYERS', title: `Cycle Hero Backdrop (01→${String(HERO_BACKDROPS.length).padStart(2, '0')})`, meta: 'SHIFT+B', tone: 'bone', run: () => cycleHeroBackdrop() },
    ...HERO_BACKDROPS.map((bg, i) => ({
      group: 'LAYERS',
      title: `Backdrop ${bg.code}: ${bg.label}`,
      meta: 'ART',
      tone: '',
      run: () => { applyHeroBackdrop(i, true); smoothScrollTo('#hero'); },
    })),
    { group: 'LAYERS', title: 'Toggle 3D Neural Manifold [MAP]', meta: 'LAYER', tone: '', run: () => { if (flipGraph) flipGraph(); } },
    { group: 'LAYERS', title: 'Toggle Dither & Scan Sweep [DTH]', meta: 'LAYER', tone: '', run: () => { if (flipDither) flipDither(); } },
    {
      group: 'GRAPH',
      title: 'Toggle Auto-Rotation',
      meta: 'MOTION',
      tone: '',
      run: () => {
        cam.autoRotate = !cam.autoRotate;
        showToast(cam.autoRotate ? 'AUTO-ROTATION // ON' : 'AUTO-ROTATION // PAUSED');
      },
    },
  ];

  let filteredCommands = COMMANDS.slice();
  let paletteIndex = 0;

  function renderPaletteList() {
    if (!paletteList) return;
    if (!filteredCommands.length) {
      paletteList.innerHTML = `<li class="palette-empty">NO MATCHING ENTRIES</li>`;
      return;
    }

    let html = '';
    let lastGroup = '';
    filteredCommands.forEach((cmd, i) => {
      if (cmd.group !== lastGroup) {
        lastGroup = cmd.group;
        html += `<li class="palette-group-label" role="presentation">${cmd.group}</li>`;
      }
      html += `
        <li class="palette-item ${i === paletteIndex ? 'is-active' : ''}" role="option" aria-selected="${i === paletteIndex}" data-cmd-idx="${i}">
          <div class="palette-item-left">
            <span class="palette-dot ${cmd.tone ? 'is-' + cmd.tone : ''}"></span>
            <span class="palette-title">${cmd.title}</span>
          </div>
          <span class="palette-meta">${cmd.meta}</span>
        </li>
      `;
    });
    paletteList.innerHTML = html;

    paletteList.querySelectorAll('.palette-item').forEach((item) => {
      const idx = Number(item.getAttribute('data-cmd-idx'));
      item.addEventListener('mouseenter', () => {
        paletteIndex = idx;
        updatePaletteHighlight();
      });
      item.addEventListener('click', () => executeCommand(idx));
    });
  }

  function updatePaletteHighlight() {
    if (!paletteList) return;
    paletteList.querySelectorAll('.palette-item').forEach((item) => {
      const idx = Number(item.getAttribute('data-cmd-idx'));
      const active = idx === paletteIndex;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
      if (active) item.scrollIntoView({ block: 'nearest' });
    });
  }

  function executeCommand(idx) {
    const cmd = filteredCommands[idx];
    if (!cmd) return;
    closePalette();
    cmd.run();
  }

  function openPalette() {
    if (!palette) return;
    closeProjectDrawer();
    closeCvModal();
    palette.classList.add('is-open');
    paletteBackdrop.classList.add('is-open');
    palette.setAttribute('aria-hidden', 'false');
    paletteBackdrop.setAttribute('aria-hidden', 'false');
    paletteInput.value = '';
    filteredCommands = COMMANDS.slice();
    paletteIndex = 0;
    renderPaletteList();
    requestAnimationFrame(() => paletteInput.focus());
  }

  function closePalette() {
    if (!palette) return;
    palette.classList.remove('is-open');
    paletteBackdrop.classList.remove('is-open');
    palette.setAttribute('aria-hidden', 'true');
    paletteBackdrop.setAttribute('aria-hidden', 'true');
  }

  if (paletteInput) {
    paletteInput.addEventListener('input', () => {
      const q = paletteInput.value.trim().toLowerCase();
      filteredCommands = q
        ? COMMANDS.filter(
            (c) =>
              c.title.toLowerCase().includes(q) ||
              c.group.toLowerCase().includes(q) ||
              c.meta.toLowerCase().includes(q)
          )
        : COMMANDS.slice();
      paletteIndex = 0;
      renderPaletteList();
    });

    paletteInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (filteredCommands.length) {
          paletteIndex = (paletteIndex + 1) % filteredCommands.length;
          updatePaletteHighlight();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (filteredCommands.length) {
          paletteIndex = (paletteIndex - 1 + filteredCommands.length) % filteredCommands.length;
          updatePaletteHighlight();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        executeCommand(paletteIndex);
      }
    });
  }

  if (openPaletteBtn) openPaletteBtn.addEventListener('click', openPalette);
  if (footerCmdBtn) footerCmdBtn.addEventListener('click', openPalette);
  if (paletteBackdrop) paletteBackdrop.addEventListener('click', closePalette);

  document.addEventListener('keydown', (e) => {
    const typing = document.activeElement === paletteInput || (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName));

    if (e.code === 'Space' && !typing && !e.repeat && window.scrollY < window.innerHeight * 0.65 &&
        !(palette && palette.classList.contains('is-open')) &&
        !(drawer && drawer.classList.contains('is-open')) &&
        !(cvModal && cvModal.classList.contains('is-open'))) {
      e.preventDefault();
      vortexHeld = true;
      playTick(220);
      return;
    }

    if (e.shiftKey && e.key.toLowerCase() === 'z' && !typing) {
      e.preventDefault();
      flipZen();
      return;
    }

    if (e.shiftKey && e.key.toLowerCase() === 'm' && !typing) {
      e.preventDefault();
      flipSound();
      return;
    }

    if (e.shiftKey && e.key.toLowerCase() === 's' && document.activeElement !== paletteInput) {
      e.preventDefault();
      cycleGraphShape();
      return;
    }

    if (e.shiftKey && e.key.toLowerCase() === 'a' && document.activeElement !== paletteInput) {
      e.preventDefault();
      flipAscii();
      return;
    }

    if (e.shiftKey && e.key.toLowerCase() === 'b' && document.activeElement !== paletteInput) {
      e.preventDefault();
      cycleHeroBackdrop();
      return;
    }

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (palette && palette.classList.contains('is-open')) closePalette();
      else openPalette();
      return;
    }

    if (e.key === 'Escape') {
      if (palette && palette.classList.contains('is-open')) closePalette();
      else if (cvModal && cvModal.classList.contains('is-open')) closeCvModal();
      else if (drawer && drawer.classList.contains('is-open')) closeProjectDrawer();
      else if (zenMode) flipZen();
    }
  });

  document.addEventListener('keyup', (e) => {
    if (e.code === 'Space' && vortexHeld) {
      vortexHeld = false;
      // Expanding release shockwave from manifold center
      shockwaves.push({
        x: width * 0.5,
        y: height * (isMobileViewport ? 0.41 : 0.45),
        r: 18,
        speed: 360,
        alpha: 0.72,
        decay: 0.78,
      });
      for (let i = 0; i < 4; i++) spawnPulse(null);
      playTick(480);
    }
  });
  window.addEventListener('blur', () => { vortexHeld = false; });
})();
