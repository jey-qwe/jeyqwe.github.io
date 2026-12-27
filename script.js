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
     1. CANONICAL PROJECT DATA (strictly grounded in provided facts)
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    'looped-lm': {
      id: 'looped-lm',
      nodeId: 'NODE_01',
      title: 'Looped Language Models',
      shortLabel: 'Looped Language Models',
      mobileLabel: '01 LOOPED LM',
      tag: 'RESEARCH / IN PROGRESS',
      tagTone: 'bone',
      hubColor: '#eeeeea',
      archived: false,
      summary: 'Research project exploring looped/recurrent transformer architectures (trained on Google Colab).',
      metrics: [
        { label: 'STATUS', value: 'IN PROGRESS', tone: 'bone' },
        { label: 'COMPUTE', value: 'GOOGLE COLAB', tone: '' },
        { label: 'ARCHITECTURE', value: 'LOOPED / RECURRENT', tone: '' },
        { label: 'DOMAIN', value: 'LANGUAGE MODELING', tone: '' },
      ],
      sections: [
        {
          heading: 'RESEARCH DIRECTION',
          type: 'paragraph',
          body: 'Investigating weight-tied, looped/recurrent transformer blocks that trade iterative compute depth for parameter count—studying how repeated latent passes behave under accessible training budgets on Google Colab.',
        },
        {
          heading: 'FOCUS AREAS',
          type: 'list',
          items: [
            'Recurrent block iteration dynamics and training stability',
            'Parameter efficiency relative to standard feed-forward depth',
            'Reproducible experiment scripts sized for Google Colab runs',
          ],
        },
      ],
      satellites: [
        'recurrent-depth', 'weight-tying', 'colab-runtime', 'latent-loop',
        'attn-block', 'grad-flow', 'scaling-notes', 'ckpt-eval',
      ],
      clusterPos: { x: -1.42, y: -0.36, z: 0.58 },
      primaryLink: 'https://github.com/jey-qwe',
      primaryLabel: 'GITHUB / jey-qwe ↗',
    },
    'ugc-eval': {
      id: 'ugc-eval',
      nodeId: 'NODE_02',
      title: 'ugc-eval-harness',
      shortLabel: 'ugc-eval-harness',
      mobileLabel: '02 UGC-EVAL',
      tag: 'EMPIRICAL / NEGATIVE RESULT',
      tagTone: 'ochre',
      hubColor: '#c6d5d9', // Pale glacial silver active hub; negative-result tag uses ochre
      archived: false,
      summary: 'Empirical evaluation harness testing SVD null-space projection on Qwen2.5-0.5B.',
      metrics: [
        { label: 'MODEL', value: 'Qwen2.5-0.5B', tone: '' },
        { label: 'SPLITS', value: 'eval=70 / calib=30', tone: '' },
        { label: 'PREFILL ONLY', value: '97.1% HAPPY PATH', tone: 'bone' },
        { label: 'NULL-SPACE', value: '100.0% BROKEN JSON', tone: 'ochre' },
      ],
      sections: [
        {
          heading: 'EMPIRICAL SUMMARY',
          type: 'paragraph',
          body: 'Controlled evaluation comparing prefill-only prompting against SVD null-space projection variants and CMA-ES optimization on Qwen2.5-0.5B (eval_n=70, calib_n=30).',
        },
        {
          heading: 'KEY LOGGED RESULTS',
          type: 'list',
          tone: 'ochre',
          items: [
            'prefill_only: 97.1% Happy Path, 0.164 Macro F1, 2.9% broken JSON',
            'nullspace_only: 0.0% Happy Path, 100.0% broken JSON',
            'nullspace_uniform: 0.0% Happy Path, 100.0% broken JSON',
            'CMA-ES: 17.1% eval Happy Path (overfit)',
          ],
        },
        {
          heading: 'TAKEAWAY',
          type: 'paragraph',
          body: 'SVD null-space projection collapsed JSON generation at 0.5B scale; prefill-only preserved structural integrity.',
        },
      ],
      satellites: [
        'qwen2.5-0.5b', 'svd-nullspace', 'prefill-only', 'broken-json',
        'macro-f1', 'cma-es-overfit', 'eval-n-70', 'calib-n-30',
      ],
      clusterPos: { x: 1.38, y: -0.28, z: 0.45 },
      primaryLink: '#ablations',
      primaryLabel: 'OPEN ABLATIONS ↓',
      isInternalLink: true,
    },
    'nocturne': {
      id: 'nocturne',
      nodeId: 'NODE_03',
      title: 'Nocturne & trinity-engram-core',
      shortLabel: 'Nocturne / trinity-engram-core',
      mobileLabel: '03 NOCTURNE',
      tag: 'ARCHIVED',
      tagTone: 'ochre',
      hubColor: '#d4933a', // Raw archival ochre for archived system
      archived: true,
      summary: 'Multi-agent system (katib, muezzin, haq ai, mahoraga) with a Rust binary core and async Python client.',
      metrics: [
        { label: 'STATUS', value: 'ARCHIVED', tone: 'ochre' },
        { label: 'CORE', value: 'RUST BINARY', tone: '' },
        { label: 'CLIENT', value: 'ASYNC PYTHON', tone: '' },
        { label: 'AGENTS', value: '4 SPECIALIZED', tone: '' },
      ],
      sections: [
        {
          heading: 'SYSTEM ARCHITECTURE',
          type: 'paragraph',
          body: 'Multi-agent orchestration architecture pairing a low-level Rust binary core (trinity-engram-core) with an asynchronous Python client layer for coordinating specialized agent roles.',
        },
        {
          heading: 'AGENT ROSTER',
          type: 'chips',
          items: ['katib', 'muezzin', 'haq ai', 'mahoraga'],
        },
        {
          heading: 'NOTES',
          type: 'list',
          tone: 'ochre',
          items: [
            'Rust binary core handles low-level engram/runtime primitives',
            'Async Python client interfaces orchestration and agent execution',
            'Archived after exploration phase; lessons carried into current ML systems work',
          ],
        },
      ],
      satellites: [
        'katib', 'muezzin', 'haq-ai', 'mahoraga',
        'rust-binary', 'async-python', 'engram-core', 'ipc-bridge',
      ],
      clusterPos: { x: 0.04, y: 1.06, z: -0.92 },
      primaryLink: 'https://github.com/jey-qwe',
      primaryLabel: 'GITHUB / jey-qwe ↗',
    },
  };

  /* ------------------------------------------------------------------------
     2. ABLATION DATA (ugc-eval-harness on Qwen2.5-0.5B, eval_n=70, calib_n=30)
     ------------------------------------------------------------------------ */
  const ABLATION_DATA = [
    {
      method: 'prefill_only',
      label: 'BASELINE · INTACT',
      tone: 'bone',
      happyPath: 97.1,
      macroF1: 0.164,
      brokenJson: 2.9,
      status: 'INTACT',
      detail: '97.1% Happy Path · 0.164 Macro F1 · 2.9% broken JSON — preserved structural JSON integrity at 0.5B scale.',
    },
    {
      method: 'nullspace_only',
      label: 'COLLAPSED',
      tone: 'ochre',
      happyPath: 0.0,
      macroF1: null,
      brokenJson: 100.0,
      status: 'COLLAPSED',
      detail: '0.0% Happy Path · 100.0% broken JSON · Macro F1 n/a (generation collapsed under SVD null-space projection).',
    },
    {
      method: 'nullspace_uniform',
      label: 'COLLAPSED',
      tone: 'ochre',
      happyPath: 0.0,
      macroF1: null,
      brokenJson: 100.0,
      status: 'COLLAPSED',
      detail: '0.0% Happy Path · 100.0% broken JSON · Macro F1 n/a (uniform projection similarly collapsed JSON formatting).',
    },
    {
      method: 'CMA-ES',
      label: 'OVERFIT',
      tone: 'ochre',
      happyPath: 17.1,
      macroF1: null,
      brokenJson: null,
      status: 'OVERFIT',
      detail: '17.1% eval Happy Path (overfit) · broken JSON & Macro F1 not logged separately for this run.',
    },
  ];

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

  /* Scroll-linked parallax CSS variable + sticky HUD state */
  const hudTop = document.querySelector('.hud-top');
  const rootStyle = document.documentElement.style;
  let scrollRaf = null;

  function updateHudScroll() {
    if (hudTop) hudTop.classList.toggle('is-scrolled', window.scrollY > 40);
    if (!prefersReducedMotion && !scrollRaf) {
      scrollRaf = requestAnimationFrame(() => {
        const y = Math.min(window.innerHeight, window.scrollY);
        rootStyle.setProperty('--scroll-y', `${y.toFixed(1)}px`);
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

  /* Live 4-Artwork Hero Backdrop Deck (persisted in localStorage) */
  const HERO_BACKDROPS = [
    {
      id: 'jellyfish',
      code: '01/04',
      label: 'JELLYFISH',
      url: "url('assets/bg-jellyfish.jpg')",
      pos: '50% 34%',
      filter: 'grayscale(100%) contrast(1.08) brightness(0.76)',
      opacity: '0.56',
    },
    {
      id: 'monolith',
      code: '02/04',
      label: 'MONOLITH',
      url: "url('assets/bg-monolith.jpg')",
      pos: '48% 58%',
      filter: 'grayscale(62%) contrast(1.1) brightness(0.78)',
      opacity: '0.58',
    },
    {
      id: 'window',
      code: '03/04',
      label: 'WINDOW',
      url: "url('assets/bg-window.jpg')",
      pos: '50% 24%',
      filter: 'grayscale(100%) contrast(1.08) brightness(0.74)',
      opacity: '0.5',
    },
    {
      id: 'atrium',
      code: '04/04',
      label: 'ATRIUM',
      url: "url('assets/hero-muse.jpg')",
      pos: '50% 24%',
      filter: 'grayscale(100%) contrast(1.1) brightness(0.84)',
      opacity: '0.54',
    },
  ];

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
      applyHeroBackdrop(1, true);
      smoothScrollTo('#hero');
    });
  }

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

  function buildGraph() {
    const rng = createRng(20261228);
    isMobileViewport = window.innerWidth < 720;
    nodes = [];
    edges = [];
    pulses = [];
    shards = [];

    const hubOrder = ['looped-lm', 'ugc-eval', 'nocturne'];

    hubOrder.forEach((id, idx) => {
      const p = PROJECTS[id];
      nodes.push({
        id: p.id,
        index: idx,
        isHub: true,
        clusterId: p.id,
        label: p.shortLabel,
        mobileLabel: p.mobileLabel,
        project: p,
        x: p.clusterPos.x,
        y: p.clusterPos.y,
        z: p.clusterPos.z,
        baseX: p.clusterPos.x,
        baseY: p.clusterPos.y,
        baseZ: p.clusterPos.z,
        color: p.hubColor,
        radius: 9,
        phase: rng() * Math.PI * 2,
        degree: 0,
      });
    });

    edges.push({ a: 0, b: 1, kind: 'hub', hubId: null });
    edges.push({ a: 1, b: 2, kind: 'hub', hubId: null });
    edges.push({ a: 0, b: 2, kind: 'hub', hubId: null });

    const perCluster = isMobileViewport ? 12 : 24;
    const outerRingCount = isMobileViewport ? 6 : 12;

    hubOrder.forEach((id, hubIdx) => {
      const hub = nodes[hubIdx];
      const satNames = PROJECTS[id].satellites;

      for (let i = 0; i < perCluster; i++) {
        const u = rng();
        const v = rng();
        const theta = u * 2 * Math.PI;
        const phi = Math.acos(2 * v - 1);
        const shell = i < 8 ? 0.42 + rng() * 0.48 : 0.78 + rng() * 0.78;

        const sx = hub.baseX + Math.sin(phi) * Math.cos(theta) * shell * 1.15;
        const sy = hub.baseY + Math.sin(phi) * Math.sin(theta) * shell * 0.88;
        const sz = hub.baseZ + Math.cos(phi) * shell * 1.05;

        const nodeIdx = nodes.length;
        nodes.push({
          id: `${id}-sat-${i}`,
          index: nodeIdx,
          isHub: false,
          clusterId: id,
          label: i < satNames.length ? satNames[i] : '',
          x: sx,
          y: sy,
          z: sz,
          baseX: sx,
          baseY: sy,
          baseZ: sz,
          color: hub.color,
          radius: i < 6 ? 2.4 + rng() * 1.0 : 1.3 + rng() * 1.1,
          phase: rng() * Math.PI * 2,
        });

        if (i < (isMobileViewport ? 7 : 11)) {
          edges.push({ a: hubIdx, b: nodeIdx, kind: 'spoke', hubId: id });
        }
      }
    });

    for (let i = 0; i < outerRingCount; i++) {
      const t = (i / outerRingCount) * Math.PI * 2;
      const rx = 2.45 + (rng() - 0.5) * 0.45;
      const ry = 1.48 + (rng() - 0.5) * 0.35;
      const rz = 1.75 + (rng() - 0.5) * 0.5;
      const sx = Math.cos(t) * rx;
      const sy = Math.sin(t * 2) * 0.62 + (rng() - 0.5) * 0.4;
      const sz = Math.sin(t) * rz;

      nodes.push({
        id: `bridge-${i}`,
        index: nodes.length,
        isHub: false,
        clusterId: null,
        label: '',
        x: sx,
        y: sy,
        z: sz,
        baseX: sx,
        baseY: sy,
        baseZ: sz,
        color: '#8f9aa0',
        radius: 1.2 + rng() * 0.9,
        phase: rng() * Math.PI * 2,
      });
    }

    const edgeSet = new Set(edges.map((e) => (e.a < e.b ? `${e.a}-${e.b}` : `${e.b}-${e.a}`)));
    const maxDist = isMobileViewport ? 1.32 : 1.06;

    for (let i = 3; i < nodes.length; i++) {
      const candidates = [];
      for (let j = i + 1; j < nodes.length; j++) {
        const d = Math.hypot(
          nodes[i].baseX - nodes[j].baseX,
          nodes[i].baseY - nodes[j].baseY,
          nodes[i].baseZ - nodes[j].baseZ
        );
        if (d < maxDist) candidates.push({ j, d });
      }
      candidates.sort((c1, c2) => c1.d - c2.d);
      const limit = Math.min(2, candidates.length);
      for (let k = 0; k < limit; k++) {
        const j = candidates[k].j;
        const key = `${i}-${j}`;
        if (!edgeSet.has(key)) {
          edgeSet.add(key);
          const sameCluster = nodes[i].clusterId && nodes[i].clusterId === nodes[j].clusterId;
          edges.push({
            a: i,
            b: j,
            kind: sameCluster ? 'cluster' : 'mesh',
            hubId: sameCluster ? nodes[i].clusterId : null,
          });
        }
      }
    }

    nodes.forEach((n) => (n.degree = 0));
    edges.forEach((e) => {
      nodes[e.a].degree += 1;
      nodes[e.b].degree += 1;
    });

    // Subtle drifting crystalline glass shards (Ref #3 atmospheric nod)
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

    if (hudGraphStats) {
      hudGraphStats.textContent = `${nodes.length}N · ${edges.length}E`;
    }
  }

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

  function projectNode(node, sinY, cosY, sinX, cosX, timeSec) {
    const breathe = prefersReducedMotion ? 0 : 0.04;
    const nx = node.baseX + Math.sin(timeSec * 0.55 + node.phase) * breathe;
    const ny = node.baseY + Math.cos(timeSec * 0.48 + node.phase * 1.3) * breathe;
    const nz = node.baseZ + Math.sin(timeSec * 0.42 + node.phase * 0.7) * breathe;

    const x1 = nx * cosY - nz * sinY;
    const z1 = nx * sinY + nz * cosY;
    const y2 = ny * cosX - z1 * sinX;
    const z2 = ny * sinX + z1 * cosX;

    const cameraDist = 5.65;
    const depth = cameraDist + z2;
    const scale = (cam.focal * cam.zoom) / Math.max(1.2, depth * 1.45);
    const centerY = height * (isMobileViewport ? 0.41 : 0.45);

    return {
      x: width * 0.5 + x1 * scale,
      y: centerY + y2 * scale,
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
      color: hubRef ? hubRef.hubColor : '#eeeeea',
    });
  }

  function findHoveredHub() {
    if (!pointer.inside || cam.dragging) return null;
    let best = null;
    let bestDist = Infinity;

    for (let i = 0; i < 3; i++) {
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

    projected = nodes.map((n) => projectNode(n, sinY, cosY, sinX, cosX, timeSec));

    const activeHover = findHoveredHub();
    const activeHubId = activeHover ? activeHover.node.id : focusedHubId;
    if ((activeHover && activeHover.node.id) !== (hoveredHub && hoveredHub.node.id)) {
      hoveredHub = activeHover;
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
      ctx.fillStyle = hexToRgba('#c6d5d9', sh.alpha * 0.25);
      ctx.fill();
      ctx.strokeStyle = hexToRgba('#eeeeea', sh.alpha);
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

    // Glacial silver atmospheric halo behind manifold
    const bgGlow = ctx.createRadialGradient(cx, cy, 12, cx, cy, Math.min(width, height) * 0.44);
    bgGlow.addColorStop(0, 'rgba(198, 213, 217, 0.09)');
    bgGlow.addColorStop(0.55, 'rgba(198, 213, 217, 0.02)');
    bgGlow.addColorStop(1, 'rgba(7, 8, 9, 0)');
    ctx.fillStyle = bgGlow;
    ctx.fillRect(0, 0, width, height);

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
          color = '#eeeeea';
          alpha = 0.22 + depthAvg * 0.16;
          lw = 1.0;
        } else if (e.kind === 'spoke') {
          const hubProj = e.hubId ? PROJECTS[e.hubId] : null;
          color = hubProj ? hubProj.hubColor : '#c6d5d9';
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
      ctx.fillStyle = hexToRgba('#eeeeea', intensity);
      ctx.fillRect(-2, -2, 4, 4);
      ctx.restore();
    }

    // Pre-compute hub label bounding boxes (zero satellite overlap & clean mobile separation)
    const hubLabelBoxes = [];
    for (let h = 0; h < 3; h++) {
      const hNode = nodes[h];
      const hp = projected[h];
      const baseScale = Math.max(0.75, Math.min(1.25, hp.scale / 150));
      const hr = hNode.radius * baseScale;
      const labelText = isMobileViewport ? hNode.mobileLabel : hNode.label.toUpperCase();
      const subText = isMobileViewport
        ? (hNode.project.archived ? 'ARCHIVED' : hNode.id === 'ugc-eval' ? '0.5B HARNESS' : 'ACTIVE')
        : (hNode.project.archived ? '03 // ARCHIVED' : hNode.id === 'ugc-eval' ? '02 // 0.5B HARNESS' : '01 // ACTIVE');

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
      for (let i = 0; i < 3; i++) {
        for (let j = i + 1; j < 3; j++) {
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
        ctx.fillStyle = hexToRgba(isActive ? '#070809' : '#eeeeea', 0.92 * nodeAlpha);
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
        ctx.fillStyle = isActive ? '#070809' : hexToRgba('#eeeeea', 0.92 * nodeAlpha);
        ctx.fillText(box.labelText, box.drawX, box.drawY);

        ctx.font = '500 8.2px "IBM Plex Mono", monospace';
        ctx.fillStyle = isActive ? 'rgba(7,8,9,0.78)' : hexToRgba(node.color, 0.72 * nodeAlpha);
        ctx.fillText(subText, box.drawX, box.drawY + 11.5);
        ctx.textAlign = 'left';
      }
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
     6. INTERACTIVE ABLATION EXPLORER
     ------------------------------------------------------------------------ */
  const ablationChart = document.getElementById('ablation-chart');
  const ablationModeLabel = document.getElementById('ablation-mode-label');
  const detailBadge = document.getElementById('detail-badge');
  const detailText = document.getElementById('detail-text');
  const ablationTbody = document.getElementById('ablation-tbody');
  const toggleButtons = document.querySelectorAll('.toggle-btn[data-metric-mode]');

  let metricMode = 'happy';
  let selectedMethod = 'prefill_only';

  function updateAblationDetail(methodName) {
    selectedMethod = methodName;
    const row = ABLATION_DATA.find((d) => d.method === methodName);
    if (!row) return;

    if (detailBadge) {
      detailBadge.textContent = row.method;
      detailBadge.className = `detail-badge ${row.tone === 'ochre' ? 'is-ochre' : ''}`;
    }
    if (detailText) {
      detailText.textContent = row.detail;
    }

    document.querySelectorAll('.chart-row').forEach((el) => {
      el.classList.toggle('is-active', el.getAttribute('data-method') === methodName);
    });
    if (ablationTbody) {
      ablationTbody.querySelectorAll('tr').forEach((tr) => {
        tr.classList.toggle('is-selected', tr.getAttribute('data-method') === methodName);
      });
    }
  }

  function renderAblationChart() {
    if (!ablationChart) return;
    const isHappy = metricMode === 'happy';
    if (ablationModeLabel) {
      decodeText(ablationModeLabel, isHappy ? 'HAPPY PATH %' : 'BROKEN JSON % / MACRO F1', 220);
    }

    const scaleHeader = isHappy
      ? '<span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span>'
      : '<span>0% BROKEN</span><span>25%</span><span>50%</span><span>75%</span><span>100% BROKEN</span>';

    const rowsHtml = ABLATION_DATA.map((d) => {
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
          </div>
        `;
      } else {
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
          </div>
        `;
      }
    }).join('');

    const macroF1Strip = isHappy
      ? ''
      : `
        <div class="f1-mini-wrap">
          <div class="chart-method">
            <span class="chart-method-name mono">Macro F1 (logged)</span>
            <span class="chart-method-sub mono is-bone">prefill_only</span>
          </div>
          <div class="f1-pill-row">
            <div class="f1-meter" aria-hidden="true">
              <div class="f1-meter-fill"></div>
            </div>
            <span class="f1-note-text mono">0.164 (only non-collapsed baseline with logged F1)</span>
          </div>
          <div class="chart-value-col mono">
            <div class="chart-value-primary is-bone">0.164</div>
            <div class="chart-value-secondary">max = 1.000</div>
          </div>
        </div>
      `;

    ablationChart.innerHTML = `
      <div class="chart-axis-row mono">
        <span>METHOD</span>
        <div class="chart-scale-ticks">${scaleHeader}</div>
        <span style="text-align:right">${isHappy ? 'HAPPY PATH' : 'BROKEN JSON'}</span>
      </div>
      <div class="chart-rows">${rowsHtml}</div>
      ${macroF1Strip}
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

    updateAblationDetail(selectedMethod);
  }

  function setMetricMode(mode) {
    metricMode = mode;
    toggleButtons.forEach((btn) => {
      const active = btn.getAttribute('data-metric-mode') === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    renderAblationChart();
  }

  toggleButtons.forEach((btn) => {
    btn.addEventListener('click', () => setMetricMode(btn.getAttribute('data-metric-mode')));
  });

  if (ablationTbody) {
    ablationTbody.querySelectorAll('tr').forEach((tr) => {
      const m = tr.getAttribute('data-method');
      tr.addEventListener('click', () => updateAblationDetail(m));
      tr.addEventListener('mouseenter', () => updateAblationDetail(m));
    });
  }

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

  if (openCvBtn) openCvBtn.addEventListener('click', openCvModal);
  if (footerCvBtn) footerCvBtn.addEventListener('click', openCvModal);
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
    { group: 'INSPECT NODES', title: 'Open: Looped Language Models', meta: 'NODE_01', tone: 'bone', run: () => openProjectDrawer('looped-lm') },
    { group: 'INSPECT NODES', title: 'Open: ugc-eval-harness', meta: 'NODE_02', tone: 'ochre', run: () => openProjectDrawer('ugc-eval') },
    { group: 'INSPECT NODES', title: 'Open: Nocturne & trinity-engram-core', meta: 'ARCHIVED', tone: 'ochre', run: () => openProjectDrawer('nocturne') },
    {
      group: 'ABLATIONS',
      title: 'Switch Chart: Happy Path %',
      meta: 'VIEW',
      tone: 'bone',
      run: () => { setMetricMode('happy'); smoothScrollTo('#ablations'); },
    },
    {
      group: 'ABLATIONS',
      title: 'Switch Chart: Failure Mode / Macro F1',
      meta: 'VIEW',
      tone: 'ochre',
      run: () => { setMetricMode('failure'); smoothScrollTo('#ablations'); },
    },
    { group: 'ACTIONS', title: 'Copy GitHub Handle (jey-qwe)', meta: 'COPY', tone: 'bone', run: () => copyText('jey-qwe', 'jey-qwe') },
    { group: 'ACTIONS', title: 'Copy GitHub Profile URL', meta: 'COPY', tone: '', run: () => copyText('https://github.com/jey-qwe', 'github.com/jey-qwe') },
    { group: 'ACTIONS', title: 'Open GitHub (jey-qwe)', meta: 'EXTERNAL', tone: '', run: () => window.open('https://github.com/jey-qwe', '_blank', 'noopener,noreferrer') },
    { group: 'ACTIONS', title: 'Open CV.PDF Preview', meta: 'PRINT', tone: '', run: () => openCvModal() },
    { group: 'GRAPH', title: 'Reset 3D Graph Orbit', meta: 'CAMERA', tone: '', run: () => { smoothScrollTo('#hero'); resetGraphView(); } },
    { group: 'LAYERS', title: 'Toggle Hero Anime Backdrop [ART]', meta: 'LAYER', tone: 'bone', run: () => { if (flipArt) flipArt(); } },
    { group: 'LAYERS', title: 'Cycle Hero Backdrop (01→04)', meta: 'SHIFT+B', tone: 'bone', run: () => cycleHeroBackdrop() },
    { group: 'LAYERS', title: 'Backdrop 01: Jellyfish', meta: 'ART', tone: '', run: () => { applyHeroBackdrop(0, true); smoothScrollTo('#hero'); } },
    { group: 'LAYERS', title: 'Backdrop 02: Monolith', meta: 'ART', tone: '', run: () => { applyHeroBackdrop(1, true); smoothScrollTo('#hero'); } },
    { group: 'LAYERS', title: 'Backdrop 03: Window', meta: 'ART', tone: '', run: () => { applyHeroBackdrop(2, true); smoothScrollTo('#hero'); } },
    { group: 'LAYERS', title: 'Backdrop 04: Atrium', meta: 'ART', tone: '', run: () => { applyHeroBackdrop(3, true); smoothScrollTo('#hero'); } },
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
    }
  });
})();
