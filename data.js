/* ==========================================================================
   JEYQWE // SINGLE-SOURCE-OF-TRUTH DATA
   Edit THIS file to add projects, internships, experiments, log entries,
   or hero backdrops. The 3D cortex hubs, hero legend, Selected Work cards,
   project drawers, 03 // LOG, and Cmd+K palette all render from here.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  meta: {
    name: 'JeyQwe',
    email: 'guylanken@gmail.com',
    githubHandle: 'jey-qwe',
    githubUrl: 'https://github.com/jey-qwe',
    location: 'Semey, Kazakhstan',
    availability: 'Open to Remote Research Internships',
    education: 'Technical College — Software & Information Systems (Expected Graduation: 2027)',
    // Drop your compiled cv.pdf into the repo root and set this to 'cv.pdf'
    // to make the top-right CV.PDF button open the real PDF directly.
    cvPdfPath: null,
    // Optional: drop an ambient audio file (e.g. 'assets/bg-audio.mp3') to replace
    // the built-in synthesized glacial drone when the user toggles [SND].
    bgAudioPath: null,
  },

  /* ------------------------------------------------------------------------
     PROJECTS — Adding a 4th object here automatically creates:
       - A new dynamically placed hub node inside the 3D cortex manifold
       - A new legend button in the hero HUD
       - A new card in 01 // SELECTED WORK
       - A new dossier drawer + Cmd+K command entry

     Template for future additions (e.g., an internship or Project Equinox):
     {
       id: 'equinox',
       nodeId: 'NODE_04',
       title: 'Equinox',
       shortLabel: 'Equinox',
       mobileLabel: '04 EQUINOX',
       kickerLine: 'NODE_04 // EMBEDDED AI · ACTUATORS',
       tag: 'HARDWARE / FUTURE',
       tagTone: 'bone',          // 'bone' (#e8ecef solid) | 'ochre' (#9aa4ad muted/archived)
       hubColor: '#e8ecef',      // '#e8ecef' (active) | '#9aa4ad' (archived)
       archived: false,
       cardSummary: 'Concise factual summary with stack and numbers.',
       cardMeta: ['RUST', 'EMBEDDED', 'KINEMATICS'],
       summary: 'Short tooltip / drawer subtitle.',
       metrics: [{ label: 'STATUS', value: 'PLANNED', tone: 'bone' }],
       sections: [{ heading: 'OVERVIEW', type: 'paragraph', body: '...' }],
       satellites: ['ik-solver', 'servo-bus', 'edge-infer'],
       primaryLink: 'https://github.com/jey-qwe',
       primaryLabel: 'GITHUB / jey-qwe ↗',
     },
     ------------------------------------------------------------------------ */
  projects: [
    {
      id: 'looped-lm',
      nodeId: 'NODE_01',
      title: 'Loop Transformer (Early Exit)',
      shortLabel: 'Loop Transformer',
      mobileLabel: '01 LOOPED LM',
      kickerLine: 'NODE_01 // 1.6M · L=2 · Tmax=4 · MOD 23',
      tag: 'RESEARCH / IN PROGRESS',
      tagTone: 'bone',
      hubColor: '#e8ecef',
      archived: false,
      cardSummary:
        '1.6M looped Transformer (PyTorch, Colab, 20k steps) with Ouro-style entropy-regularized early exit. ≥2 loops cut on_eq CE 0.6346 → 0.0009 (1.5865 val loss; min 1.568); gate_q adapted to difficulty (2.877 vs 2.519) but lagged static_T=2 efficiency (2.668 vs 2.0 loops).',
      cardMeta: ['1.5865 VAL LOSS', 'PYTORCH', 'COLAB'],
      summary:
        '1.6M-parameter looped Transformer (L=2, Tmax=4) with Ouro-style entropy-regularized early-exit gating; 20k steps on mod 23 in PyTorch / Google Colab.',
      metrics: [
        { label: 'VAL LOSS (MIN)', value: '1.5865 (1.568)', tone: 'bone' },
        { label: 'ON_EQ CE', value: '0.6346 → 0.0009', tone: 'bone' },
        { label: 'GATE_Q VS STATIC', value: '2.668 VS 2.0 LOOPS', tone: '' },
        { label: 'STACK', value: 'PYTORCH · COLAB', tone: '' },
      ],
      sections: [
        {
          heading: 'SYSTEM & RESULTS',
          type: 'paragraph',
          body: 'Implemented a 1.6M-parameter looped Transformer (L=2, Tmax=4) with entropy-regularized early-exit gating inspired by Ouro (arXiv:2510.25741); trained 20k steps on modular arithmetic (mod 23) in Google Colab.',
        },
        {
          heading: 'MEASURED OUTCOMES',
          type: 'list',
          items: [
            '≥2 loops cut on_eq cross-entropy 0.6346 → 0.0009 (val_loss 1.5865; min 1.568); off_eq stayed near 2.12',
            'gate_q (q=0.5) adapted to difficulty (mean exit 2.877 on_eq vs 2.519 off_eq) but spent 2.668 mean loops vs 2.0 for static_T=2 (val_loss 1.5869)',
            'Decision: logged init/checkpointing bugs & open limitations (unresolved L=3, single seed, no KV-cache modeling)',
          ],
        },
      ],
      satellites: [
        '1.6m-params', 'early-exit', 'gate-q-0.5', 'mod-23',
        'ouro-2510', 'val-1.5865', 'static-t2', 'colab-20k',
      ],
      primaryLink: 'https://github.com/jey-qwe/loop-transformer',
      primaryLabel: 'REPO / loop-transformer ↗',
    },
    {
      id: 'ugc-eval',
      nodeId: 'NODE_02',
      title: 'UGC Eval Harness',
      shortLabel: 'ugc-eval-harness',
      mobileLabel: '02 UGC-EVAL',
      kickerLine: 'NODE_02 // QWEN2.5-0.5B · 6-REGIME EVAL',
      tag: 'EMPIRICAL / NEGATIVE RESULT',
      tagTone: 'ochre',
      hubColor: '#e8ecef',
      archived: false,
      cardSummary:
        '6-regime eval protocol (PyTorch, Transformers, pycma, NumPy/SciPy; calib_n=30, eval_n=70). On Qwen2.5-0.5B, prefill_only hit 97.1% vs 0.0% contrastive SVD (broken JSON 14.3% → 2.9%, Macro-F1 0.115 → 0.164, latency 893 → 551 ms); CMA-ES overfit to 17.1% eval Happy Path.',
      cardMeta: ['97.1% VS 0.0%', '0.164 F1', '551 MS'],
      summary:
        'Reproducible 6-regime eval protocol on Qwen2.5-0.5B (Colab T4, fp16; calib_n=30, eval_n=70): prefill_only 97.1% vs 0.0% contrastive SVD.',
      metrics: [
        { label: 'HAPPY PATH', value: '85.7% → 97.1%', tone: 'bone' },
        { label: 'MACRO-F1', value: '0.115 → 0.164', tone: 'bone' },
        { label: 'MEAN LATENCY', value: '893 → 551 MS', tone: '' },
        { label: 'SVD / CMA-ES', value: '0.0% / 17.1%', tone: 'ochre' },
      ],
      sections: [
        {
          heading: 'PROTOCOL',
          type: 'paragraph',
          body: 'Reproducible 6-regime evaluation protocol isolating baseline, assistant prefill, paired difference-in-means SVD null-space projection, and CMA-ES per-layer calibration under disjoint splits (calib_n=30, eval_n=70). Stack: PyTorch, Transformers, pycma, NumPy/SciPy.',
        },
        {
          heading: 'MEASURED OUTCOMES (QWEN2.5-0.5B, FP16)',
          type: 'list',
          tone: 'ochre',
          items: [
            'prefill_only raised Happy Path 85.7% → 97.1% (+11.4 pp), cut broken JSON 14.3% → 2.9%, raised Macro-F1 0.115 → 0.164 (+42.6%), and cut latency 893 ms → 551 ms (−38.3%)',
            'At 0.0% baseline FRR on 0.5B, contrastive SVD collapsed JSON to 0.0% (0.000 F1)',
            'CMA-ES overfit from 100.0% calib JSON to 17.1% eval Happy Path (vs −57.1 pp B-FRR, 60.0% → 2.9%, in synthetic unit-test validation)',
          ],
        },
      ],
      satellites: [
        'qwen2.5-0.5b', 'svd-nullspace', 'prefill-only', 'broken-json',
        'macro-f1', 'cma-es-17.1', 'eval-n-70', 'calib-n-30',
      ],
      primaryLink: 'https://github.com/jey-qwe/ugc-eval-harness',
      primaryLabel: 'REPO / ugc-eval-harness ↗',
    },
    {
      id: 'nocturne',
      nodeId: 'NODE_03',
      title: 'Nocturne & trinity-engram-core',
      shortLabel: 'Nocturne / trinity-engram-core',
      mobileLabel: '03 NOCTURNE',
      kickerLine: 'NODE_03 // RUST MCP · 4-AGENT HARNESS',
      tag: 'ARCHIVED / POST-AUDIT',
      tagTone: 'ochre',
      hubColor: '#9aa4ad',
      archived: true,
      cardSummary:
        'Post-mortem audit of 4-agent harness (katib, muezzin, haq_ai, mahoraga; 80/20 context budgeting). Archived after finding test-set leakage, reward hacking, and non-stationary baselines. Core kept: Rust JSON-RPC 2.0 MCP server (O(1) lookup), async Python client, FAISS & FastMCP Router.',
      cardMeta: ['RUST O(1) MCP', 'FAISS', 'FASTMCP'],
      summary:
        'Post-mortem audit of 4-agent harness (archived) + Rust JSON-RPC 2.0 MCP server (O(1) lookup), async Python client, FAISS & FastMCP Router.',
      metrics: [
        { label: 'AUDIT STATUS', value: 'ARCHIVED', tone: 'ochre' },
        { label: 'ENGRAM CORE', value: 'RUST O(1) MCP', tone: '' },
        { label: 'RETRIEVAL', value: 'FAISS · QDRANT', tone: '' },
        { label: 'ROUTING', value: 'FASTMCP · OLLAMA', tone: '' },
      ],
      sections: [
        {
          heading: 'POST-MORTEM AUDIT: NOCTURNE',
          type: 'paragraph',
          body: 'Audited an earlier 4-agent memory harness with typed memory cards and strict 80/20 context-window budgeting. Identified test-set leakage, reward hacking in self-labeling, and non-stationary baselines. Decision: archived to prioritize deterministic eval infrastructure first.',
        },
        {
          heading: 'AUDITED AGENT ROSTER',
          type: 'chips',
          items: ['katib', 'muezzin', 'haq_ai', 'mahoraga'],
        },
        {
          heading: 'RETAINED ENGINEERING SYSTEMS',
          type: 'list',
          tone: 'ochre',
          items: [
            'trinity-engram-core: episodic memory MCP server in Rust over JSON-RPC 2.0 with O(1) hash-map lookup + async Python client and FAISS vector retrieval',
            'FastMCP Router: centralized Python FastMCP server with capability-based agent authorization and hybrid routing between local Ollama models and cloud APIs',
          ],
        },
      ],
      satellites: [
        'katib', 'muezzin', 'haq-ai', 'mahoraga',
        'rust-o1-mcp', 'json-rpc-2', 'faiss-vec', 'fastmcp',
      ],
      primaryLink: 'https://github.com/jey-qwe',
      primaryLabel: 'GITHUB / jey-qwe ↗',
    },
  ],

  /* ------------------------------------------------------------------------
     EXPERIMENTS & ABLATIONS (Section 02 — Dual-experiment switcher)
     ------------------------------------------------------------------------ */
  experiments: {
    'ugc-eval': {
      label: 'EXP_01 // UGC-EVAL (0.5B)',
      subtitle: 'ugc-eval-harness · Qwen2.5-0.5B · eval_n=70 · calib_n=30',
      meta: [
        { label: 'MODEL', value: 'Qwen2.5-0.5B' },
        { label: 'EVAL SPLIT', value: 'eval_n = 70' },
        { label: 'CALIB SPLIT', value: 'calib_n = 30' },
      ],
      modes: {
        happy: { label: 'Happy Path %', activeLabel: 'HAPPY PATH %' },
        failure: { label: 'Failure Mode / Macro F1', activeLabel: 'BROKEN JSON % / MACRO F1' },
      },
      takeaway:
        'SVD null-space projection collapsed JSON generation at 0.5B scale; prefill-only preserved structural integrity.',
      rows: [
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
      ],
    },

    'loop-lm': {
      label: 'EXP_02 // LOOP TRANSFORMER (1.6M)',
      subtitle: 'loop-transformer · L=2 · Tmax=4 · mod 23 · 20k steps (Colab)',
      meta: [
        { label: 'PARAMS', value: '1.6M (L=2, Tmax=4)' },
        { label: 'TASK', value: 'mod 23 · 20k steps' },
        { label: 'BEST VAL LOSS', value: '1.5865 (min 1.568)' },
      ],
      modes: {
        loss: { label: 'Loss / CE', activeLabel: 'LOSS / CROSS-ENTROPY' },
        depth: { label: 'Exit Depth (Loops)', activeLabel: 'MEAN EXIT LOOPS (MAX=4)' },
      },
      takeaway:
        'gate_q adapted loop count to difficulty (2.877 on_eq vs 2.519 off_eq), yet spent 2.668 mean loops vs 2.0 for static_T=2 at ~1.587 val loss; L=3, single seed, and KV-cache modeling remain open.',
      lossRows: [
        {
          method: 'on_eq (≥2 loops)',
          label: 'TARGET · CONVERGED',
          tone: 'bone',
          value: 0.0009,
          display: '0.0009',
          sub: 'from 0.6346 CE',
          status: 'CONVERGED',
          detail: 'Moving to ≥2 loops dropped on_eq cross-entropy from 0.6346 → 0.0009 (val_loss 1.5865, min 1.568).',
        },
        {
          method: 'on_eq (baseline)',
          label: 'INITIAL CE',
          tone: 'ochre',
          value: 0.6346,
          display: '0.6346',
          sub: 'pre ≥2 loops',
          status: 'BASELINE',
          detail: 'Pre-recurrence on_eq cross-entropy before increasing recurrent loop depth to ≥2 passes.',
        },
        {
          method: 'val_loss (gate_q)',
          label: 'EARLY EXIT',
          tone: 'bone',
          value: 1.5865,
          display: '1.5865',
          sub: 'min 1.568',
          status: 'LOGGED',
          detail: 'Entropy-regularized early-exit gate_q (q=0.5) reached 1.5865 val loss (min 1.568) across 20k steps.',
        },
        {
          method: 'val_loss (static_T=2)',
          label: 'FIXED DEPTH',
          tone: 'bone',
          value: 1.5869,
          display: '1.5869',
          sub: '2.0 fixed loops',
          status: 'BENCHMARK',
          detail: 'static_T=2 matched val_loss (1.5869) with 2.0 fixed loops vs 2.668 mean loops for gate_q.',
        },
        {
          method: 'off_eq',
          label: 'NON-TARGET · NEAR 2.12',
          tone: 'ochre',
          value: 2.12,
          display: '~2.12',
          sub: 'plateau',
          status: 'PLATEAU',
          detail: 'off_eq cross-entropy stayed near 2.12 while on_eq collapsed to 0.0009 under ≥2 recurrent loops.',
        },
      ],
      depthRows: [
        {
          method: 'gate_q · on_eq',
          label: 'HARDER SPLIT',
          tone: 'bone',
          value: 2.877,
          display: '2.877',
          sub: 'of Tmax=4',
          status: 'ADAPTIVE',
          detail: 'gate_q (q=0.5) allocated 2.877 mean exit loops on on_eq — 0.358 loops deeper than off_eq.',
        },
        {
          method: 'gate_q · mean',
          label: 'OVERALL AVG',
          tone: 'ochre',
          value: 2.668,
          display: '2.668',
          sub: '+0.668 vs static',
          status: 'HIGHER COST',
          detail: 'Average compute of 2.668 loops vs 2.000 for static_T=2 at nearly identical val_loss (1.5865 vs 1.5869).',
        },
        {
          method: 'gate_q · off_eq',
          label: 'EASIER SPLIT',
          tone: 'bone',
          value: 2.519,
          display: '2.519',
          sub: 'of Tmax=4',
          status: 'ADAPTIVE',
          detail: 'gate_q exited earlier on off_eq (2.519 mean loops vs 2.877 on_eq), confirming difficulty sensitivity.',
        },
        {
          method: 'static_T=2',
          label: 'FIXED BASELINE',
          tone: 'bone',
          value: 2.0,
          display: '2.000',
          sub: 'val 1.5869',
          status: 'EFFICIENT',
          detail: 'Static 2-loop baseline matched val loss (1.5869) at strictly 2.000 loops per pass.',
        },
      ],
    },
  },

  /* ------------------------------------------------------------------------
     SECTION 03 // LOG (Pragmatic Track — easily add internships/events here)
     ------------------------------------------------------------------------ */
  log: [
    {
      title: 'EVENTS & HUBS',
      icon: 'calendar',
      items: [
        { code: '2026', title: 'GITEX AI Kazakhstan 2026', detail: 'Student Delegate Pass' },
        { code: 'HUB', title: 'Semey Hub', detail: 'AI Creator Workshop' },
        { code: 'LAB', title: 'Abai IT Valley', detail: 'Practical training' },
      ],
    },
    {
      title: 'PROGRAMS',
      icon: 'hex',
      items: [
        { code: 'DEV', title: 'NVIDIA Developer Program', detail: 'Member' },
        { code: 'GDG', title: 'Google Developer Groups', detail: 'Community member' },
        { code: 'KZ', title: 'Astana Hub', detail: 'Ecosystem participant' },
      ],
    },
    {
      title: 'NEXT TRACK',
      icon: 'trend',
      items: [
        { code: 'JP', title: 'EJU Course 2', detail: 'Japanese exam preparation' },
        { code: 'DSA', title: 'LeetCode + Math / Systems', detail: 'Algorithms, linear algebra & low-level ML practice' },
        { code: '2027', title: 'Remote Research Internships', detail: 'Open · Semey, Kazakhstan' },
      ],
    },
  ],

  /* ------------------------------------------------------------------------
     HERO BACKDROP DECK (persisted in localStorage, Shift+B cycles)
     ------------------------------------------------------------------------ */
  backdrops: [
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
      id: 'singularity',
      code: '02/04',
      label: 'SINGULARITY',
      url: "url('assets/bg-singularity.jpg')",
      pos: '50% 48%',
      filter: 'grayscale(100%) contrast(1.12) brightness(0.78)',
      opacity: '0.58',
    },
    {
      id: 'conservatory',
      code: '03/04',
      label: 'CONSERVATORY',
      url: "url('assets/bg-conservatory.jpg')",
      pos: '50% 38%',
      filter: 'grayscale(100%) contrast(1.08) brightness(0.74)',
      opacity: '0.52',
    },
    {
      id: 'blossom',
      code: '04/04',
      label: 'BLOSSOM',
      url: "url('assets/bg-blossom.jpg')",
      pos: '50% 45%',
      filter: 'grayscale(100%) contrast(1.08) brightness(0.76)',
      opacity: '0.52',
    },
  ],
};
