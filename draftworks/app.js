/**
 * Draft Works Studio — Interactive Client Controller
 * Kinetic Architectural Blueprint & Autonomous Drafting Engine Edition
 * Zero-dependency, accessible, 60fps high-performance canvas & UI animations.
 *
 * Palette Specifications:
 *   - 80% White Canvas (#FFFFFF, #FAFAFB)
 *   - 10% Deep Black Typography & Architecture (#0B0C0E)
 *   - 10% Golden Yellow Accent (#E5A910)
 */

document.addEventListener('DOMContentLoaded', () => {
  initKineticDraftingEngine();
  initProjectSpecDrawer();
  initProjectFilters();
  initFaqAccordion();
  initScopeEstimator();
  initContactForm();
  initMobileMenu();
  initSmoothScroll();
  initYear();
});

/**
 * 1. Autonomous Kinetic Architectural Blueprint Drafting Engine
 * An ambient, interactive drafting table representing the creative engineering core of Draft Works.
 * Features:
 *   - Subtle architectural coordinate grid with precision millimeter markings
 *   - 4 autonomous kinetic drafting automata plotting golden ratio spirals, bezier curves,
 *     circuit bus traces, and dimension calipers
 *   - Dynamic inter-node measurement chords (<-- 184.2mm -->)
 *   - Interactive cursor drafting crosshairs with live telemetry coordinates
 *   - Click-to-drop architectural compass expansion rings
 *   - Full reduced-motion and pause controls
 */
function initKineticDraftingEngine() {
  const canvas = document.getElementById('draftingCanvas') || document.getElementById('koiBackgroundCanvas');
  const toggleBtn = document.getElementById('toggleDraftingBtn') || document.getElementById('toggleKoiBtn');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = window.devicePixelRatio || 1;

  let isPaused = false;
  let animationFrameId = null;
  const compassBlooms = [];
  const maxBlooms = 16;

  // Live Cursor Telemetry
  const cursor = {
    x: -3000,
    y: -3000,
    active: false,
    idleTimer: null
  };

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  window.addEventListener('mousemove', (e) => {
    cursor.x = e.clientX;
    cursor.y = e.clientY;
    cursor.active = true;
    clearTimeout(cursor.idleTimer);
    cursor.idleTimer = setTimeout(() => {
      cursor.active = false;
      cursor.x = -3000;
      cursor.y = -3000;
    }, 2800);
  }, { passive: true });

  window.addEventListener('click', (e) => {
    if (isPaused) return;
    spawnCompassBloom(e.clientX, e.clientY);
  }, { passive: true });

  function spawnCompassBloom(x, y) {
    if (compassBlooms.length >= maxBlooms) compassBlooms.shift();
    compassBlooms.push({
      x,
      y,
      radius: 4,
      maxRadius: 72,
      alpha: 0.55,
      speed: 1.4,
      ticks: 12
    });
  }

  /**
   * Autonomous Drafting Automata Class
   */
  class DraftingAutomata {
    constructor(cfg) {
      this.id = cfg.id;
      this.label = cfg.label;
      this.type = cfg.type; // 'spiral' | 'bezier' | 'bus' | 'caliper'
      this.x = cfg.x;
      this.y = cfg.y;
      this.vx = (Math.random() - 0.5) * 0.9;
      this.vy = (Math.random() - 0.5) * 0.9;
      this.color = cfg.color || '#E5A910';
      this.accent = cfg.accent || '#0B0C0E';
      this.angle = Math.random() * Math.PI * 2;
      this.history = [];
      this.maxHistory = cfg.maxHistory || 32;
      this.timer = Math.random() * 100;
      this.phase = Math.random() * Math.PI * 2;
    }

    update(w, h, mouse) {
      this.timer += 0.02;
      this.phase += 0.025;

      // Organic wandering wander trajectory
      this.angle += (Math.sin(this.timer) * 0.03) + (Math.cos(this.timer * 0.6) * 0.02);
      this.x += Math.cos(this.angle) * 0.95;
      this.y += Math.sin(this.angle) * 0.95;

      // Soft margin bounce
      const pad = 60;
      if (this.x < pad) { this.x = pad; this.angle = Math.PI - this.angle; }
      if (this.x > w - pad) { this.x = w - pad; this.angle = Math.PI - this.angle; }
      if (this.y < pad) { this.y = pad; this.angle = -this.angle; }
      if (this.y > h - pad) { this.y = h - pad; this.angle = -this.angle; }

      // Gentle mouse deflection
      if (mouse.active) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 140 && dist > 1) {
          this.x += (dx / dist) * 1.8;
          this.y += (dy / dist) * 1.8;
        }
      }

      // Record path history
      this.history.unshift({ x: this.x, y: this.y, phase: this.phase });
      if (this.history.length > this.maxHistory) {
        this.history.pop();
      }
    }

    render(ctx) {
      if (this.history.length < 2) return;

      // 1. Draw Type-Specific Technical Drafting Graphics
      if (this.type === 'spiral') {
        this.renderSpiral(ctx);
      } else if (this.type === 'bezier') {
        this.renderBezierChords(ctx);
      } else if (this.type === 'bus') {
        this.renderCircuitTrace(ctx);
      } else if (this.type === 'caliper') {
        this.renderCaliperBounds(ctx);
      }

      // 2. Draw Precision Technical Cursor Head (Crosshair & Node)
      ctx.save();
      ctx.translate(this.x, this.y);

      // Rotating Outer Compass Ring
      ctx.strokeStyle = 'rgba(229, 169, 16, 0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.stroke();

      // Precision Reticle Crosshairs
      ctx.strokeStyle = this.accent;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-14, 0); ctx.lineTo(-4, 0);
      ctx.moveTo(4, 0); ctx.lineTo(14, 0);
      ctx.moveTo(0, -14); ctx.lineTo(0, -4);
      ctx.moveTo(0, 4); ctx.lineTo(0, 14);
      ctx.stroke();

      // Golden Center Core Diamond
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.moveTo(0, -3.5);
      ctx.lineTo(3.5, 0);
      ctx.lineTo(0, 3.5);
      ctx.lineTo(-3.5, 0);
      ctx.closePath();
      ctx.fill();

      // Floating Technical Readout Pill
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillStyle = '#64748B';
      const coordStr = `${this.label} [${Math.round(this.x)}, ${Math.round(this.y)}]`;
      ctx.fillText(coordStr, 16, -10);

      ctx.restore();
    }

    renderSpiral(ctx) {
      ctx.save();
      ctx.strokeStyle = 'rgba(229, 169, 16, 0.28)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      const turns = 2.4;
      for (let a = 0; a < Math.PI * 2 * turns; a += 0.18) {
        const r = (a / (Math.PI * 2 * turns)) * 38;
        const sx = this.x + Math.cos(a + this.phase) * r;
        const sy = this.y + Math.sin(a + this.phase) * r;
        if (a === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();

      // Concentric Radius Reference Ring
      ctx.strokeStyle = 'rgba(11, 12, 14, 0.08)';
      ctx.setLineDash([2, 4]);
      ctx.beginPath();
      ctx.arc(this.x, this.y, 42, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    renderBezierChords(ctx) {
      ctx.save();
      ctx.strokeStyle = 'rgba(11, 12, 14, 0.22)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(this.history[0].x, this.history[0].y);

      for (let i = 1; i < this.history.length - 2; i += 2) {
        const xc = (this.history[i].x + this.history[i + 1].x) / 2;
        const yc = (this.history[i].y + this.history[i + 1].y) / 2;
        ctx.quadraticCurveTo(this.history[i].x, this.history[i].y, xc, yc);
      }
      ctx.stroke();

      // Tangent Control Vector Line
      if (this.history.length > 8) {
        const p0 = this.history[0];
        const p4 = this.history[6];
        ctx.strokeStyle = 'rgba(229, 169, 16, 0.45)';
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p4.x, p4.y);
        ctx.stroke();

        ctx.fillStyle = '#E5A910';
        ctx.fillRect(p4.x - 2, p4.y - 2, 4, 4);
      }
      ctx.restore();
    }

    renderCircuitTrace(ctx) {
      ctx.save();
      ctx.strokeStyle = 'rgba(229, 169, 16, 0.35)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let i = 0; i < this.history.length - 1; i++) {
        const p1 = this.history[i];
        const p2 = this.history[i + 1];
        if (i === 0) ctx.moveTo(p1.x, p1.y);
        // Orthogonal 45-degree chamfered routing
        const midX = (p1.x + p2.x) / 2;
        ctx.lineTo(midX, p1.y);
        ctx.lineTo(p2.x, p2.y);
      }
      ctx.stroke();

      // Glowing Data Bus Packets
      const packetIdx = Math.floor((this.phase * 4) % this.history.length);
      const packet = this.history[packetIdx];
      if (packet) {
        ctx.fillStyle = '#E5A910';
        ctx.shadowColor = 'rgba(229, 169, 16, 0.6)';
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(packet.x, packet.y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    renderCaliperBounds(ctx) {
      ctx.save();
      const bw = 54;
      const bh = 38;
      ctx.strokeStyle = 'rgba(11, 12, 14, 0.12)';
      ctx.setLineDash([4, 4]);
      ctx.strokeRect(this.x - bw / 2, this.y - bh / 2, bw, bh);

      // Dimension Extension Arrows
      ctx.strokeStyle = 'rgba(229, 169, 16, 0.65)';
      ctx.setLineDash([]);
      ctx.lineWidth = 1;
      const dimY = this.y + bh / 2 + 10;
      ctx.beginPath();
      ctx.moveTo(this.x - bw / 2, dimY);
      ctx.lineTo(this.x + bw / 2, dimY);
      // Left and right tick caps
      ctx.moveTo(this.x - bw / 2, dimY - 3); ctx.lineTo(this.x - bw / 2, dimY + 3);
      ctx.moveTo(this.x + bw / 2, dimY - 3); ctx.lineTo(this.x + bw / 2, dimY + 3);
      ctx.stroke();

      ctx.font = '8px "JetBrains Mono", monospace';
      ctx.fillStyle = '#E5A910';
      ctx.fillText(`W: ${bw}.0mm`, this.x - 16, dimY + 9);
      ctx.restore();
    }
  }

  // 4 Autonomous Drafting Automata
  const automata = [
    new DraftingAutomata({ id: 'alpha', label: 'α-SPIRAL', type: 'spiral', x: width * 0.25, y: height * 0.32, color: '#E5A910', accent: '#0B0C0E' }),
    new DraftingAutomata({ id: 'beta', label: 'β-SPLINE', type: 'bezier', x: width * 0.75, y: height * 0.28, color: '#0B0C0E', accent: '#E5A910' }),
    new DraftingAutomata({ id: 'gamma', label: 'γ-CIRCUIT', type: 'bus', x: width * 0.35, y: height * 0.72, color: '#E5A910', accent: '#0B0C0E' }),
    new DraftingAutomata({ id: 'delta', label: 'δ-CALIPER', type: 'caliper', x: width * 0.80, y: height * 0.68, color: '#C68A05', accent: '#0B0C0E' })
  ];

  // Motion Toggle
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      isPaused = !isPaused;
      canvas.classList.toggle('fx-off', isPaused);
      toggleBtn.classList.toggle('paused', isPaused);
      toggleBtn.setAttribute('aria-pressed', (!isPaused).toString());

      const textEl = toggleBtn.querySelector('.drafting-toggle-text') || toggleBtn.querySelector('.koi-toggle-text');
      if (textEl) {
        textEl.textContent = isPaused ? 'Drafting: Paused' : 'Drafting: Active';
      }
    });
  }

  // Draw Millimeter Coordinate Architectural Grid
  function drawArchitecturalGrid() {
    const step = 56;
    ctx.save();
    ctx.strokeStyle = 'rgba(11, 12, 14, 0.035)';
    ctx.lineWidth = 0.8;

    // Grid Lines
    for (let x = 0; x < width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Major Modular Crosshair Registration Marks
    const majorStep = step * 4;
    ctx.strokeStyle = 'rgba(229, 169, 16, 0.22)';
    ctx.lineWidth = 1;
    for (let x = majorStep; x < width; x += majorStep) {
      for (let y = majorStep; y < height; y += majorStep) {
        ctx.beginPath();
        ctx.moveTo(x - 4, y); ctx.lineTo(x + 4, y);
        ctx.moveTo(x, y - 4); ctx.lineTo(x, y + 4);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // Draw Interactive Cursor Crosshair & Measurement Rays
  function drawCursorDraftingTool() {
    if (!cursor.active) return;
    ctx.save();
    ctx.translate(cursor.x, cursor.y);

    // Dynamic Reticle Ring
    ctx.strokeStyle = 'rgba(229, 169, 16, 0.55)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.stroke();

    // Crosshair Lines
    ctx.strokeStyle = 'rgba(11, 12, 14, 0.35)';
    ctx.beginPath();
    ctx.moveTo(-24, 0); ctx.lineTo(-6, 0);
    ctx.moveTo(6, 0); ctx.lineTo(24, 0);
    ctx.moveTo(0, -24); ctx.lineTo(0, -6);
    ctx.moveTo(0, 6); ctx.lineTo(0, 24);
    ctx.stroke();

    // Live Technical Telemetry Coordinates
    ctx.font = '9px "JetBrains Mono", monospace';
    ctx.fillStyle = '#0B0C0E';
    ctx.fillText(`[ ${Math.round(cursor.x)} , ${Math.round(cursor.y)} ]`, 18, 14);

    ctx.restore();

    // Snap Ray to Closest Automata Node
    let closestNode = null;
    let minDist = 220;
    for (let i = 0; i < automata.length; i++) {
      const d = Math.hypot(automata[i].x - cursor.x, automata[i].y - cursor.y);
      if (d < minDist) {
        minDist = d;
        closestNode = automata[i];
      }
    }

    if (closestNode) {
      ctx.save();
      ctx.strokeStyle = 'rgba(229, 169, 16, 0.38)';
      ctx.setLineDash([3, 4]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cursor.x, cursor.y);
      ctx.lineTo(closestNode.x, closestNode.y);
      ctx.stroke();

      // Midpoint measurement callout
      const mx = (cursor.x + closestNode.x) / 2;
      const my = (cursor.y + closestNode.y) / 2;
      ctx.font = '8px "JetBrains Mono", monospace';
      ctx.fillStyle = '#E5A910';
      ctx.fillText(`${Math.round(minDist)}px`, mx + 4, my - 4);
      ctx.restore();
    }
  }

  // Draw Inter-Node Architectural Dimension Chords
  function drawInterNodeChords() {
    ctx.save();
    for (let i = 0; i < automata.length; i++) {
      for (let j = i + 1; j < automata.length; j++) {
        const n1 = automata[i];
        const n2 = automata[j];
        const dist = Math.hypot(n1.x - n2.x, n1.y - n2.y);
        if (dist < 260) {
          const alpha = (1 - dist / 260) * 0.28;
          ctx.strokeStyle = `rgba(11, 12, 14, ${alpha})`;
          ctx.setLineDash([2, 4]);
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.stroke();

          // Midpoint Dimension Node
          const mx = (n1.x + n2.x) / 2;
          const my = (n1.y + n2.y) / 2;
          ctx.fillStyle = `rgba(229, 169, 16, ${alpha * 2})`;
          ctx.fillRect(mx - 1.5, my - 1.5, 3, 3);
        }
      }
    }
    ctx.restore();
  }

  // Draw Click Compass Blooms
  function drawCompassBlooms() {
    for (let b = compassBlooms.length - 1; b >= 0; b--) {
      const bloom = compassBlooms[b];
      bloom.radius += bloom.speed;
      bloom.alpha -= 0.009;

      if (bloom.alpha <= 0 || bloom.radius >= bloom.maxRadius) {
        compassBlooms.splice(b, 1);
        continue;
      }

      ctx.save();
      ctx.translate(bloom.x, bloom.y);

      // Expanding Compass Circle
      ctx.strokeStyle = `rgba(229, 169, 16, ${bloom.alpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, bloom.radius, 0, Math.PI * 2);
      ctx.stroke();

      // Compass Degree Radial Ticks
      for (let t = 0; t < bloom.ticks; t++) {
        const ang = (t / bloom.ticks) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * (bloom.radius - 3), Math.sin(ang) * (bloom.radius - 3));
        ctx.lineTo(Math.cos(ang) * (bloom.radius + 3), Math.sin(ang) * (bloom.radius + 3));
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  // 60fps Main Render Loop
  function loop() {
    ctx.clearRect(0, 0, width, height);

    // 1. Grid
    drawArchitecturalGrid();

    // 2. Chords between nodes
    drawInterNodeChords();

    // 3. Automata nodes update & render
    for (let i = 0; i < automata.length; i++) {
      if (!isPaused) {
        automata[i].update(width, height, cursor);
      }
      automata[i].render(ctx);
    }

    // 4. Compass Blooms
    drawCompassBlooms();

    // 5. Interactive Cursor Crosshair
    drawCursorDraftingTool();

    animationFrameId = requestAnimationFrame(loop);
  }

  loop();
}

/**
 * 2. Architectural Project Specification Drawer Controller
 * Provides deep technical inspection into each of Draft Works' production systems.
 */
function initProjectSpecDrawer() {
  const backdrop = document.getElementById('specDrawerBackdrop');
  const drawer = document.getElementById('specDrawer');
  const closeBtn = document.getElementById('closeSpecDrawerBtn');
  const body = document.getElementById('specDrawerBody');
  const headerTitle = document.getElementById('specDrawerHeaderTitle');
  const openButtons = document.querySelectorAll('.btn-open-spec, .spec-action-btn');

  if (!backdrop || !drawer || !closeBtn || !body) return;

  const PROJECT_SPECS = {
    astra: {
      title: "Astra AI — Cloud AI Studio",
      tag: "FLAGSHIP PRODUCT",
      category: "Edge AI / Cloud Groq LPU Inference",
      summary: "High-polish, single-file browser studio combining cloud Groq LPU inference with local model execution. Built with zero build steps, bespoke editorial typography, live token velocity meters, and total privacy isolation.",
      metrics: [
        { label: "Lighthouse Score", value: "100/100" },
        { label: "Token Velocity", value: "120–160 tok/s" },
        { label: "Build Overhead", value: "0 KB (Zero-Build)" },
        { label: "Data Retention", value: "0-Cloud Storage" }
      ],
      architecture: [
        { step: "User Prompt Ingress", detail: "Browser DOM Event" },
        { step: "WGSL Compute Shader", detail: "WebGPU Local Matrix" },
        { step: "Groq Fastlane Bridge", detail: "148 tok/s Stream" },
        { step: "Confidential Egress", detail: "Zero External Telemetry" }
      ],
      stack: ["Vanilla JS (ESNext)", "Marked.js", "Groq Cloud LPUs", "WebGPU Compute", "Tailwind CSS CDN", "PWA Manifest"],
      demoUrl: "https://wolferd-wolf.github.io/Astra.ai/",
      repoUrl: "https://github.com/wolferd-wolf/Astra.ai.git"
    },
    minicpm: {
      title: "MiniCPM Web",
      tag: "VISION AI PLATFORM",
      category: "Client-Side Multimodal Reasoning",
      summary: "On-device multimodal vision-language engine operating entirely within the user's browser. Allows image reasoning, OCR, and document analysis with zero cloud compute and zero external data ingress.",
      metrics: [
        { label: "WGSL VRAM", value: "840 MB Footprint" },
        { label: "Token Latency", value: "42 ms / frame" },
        { label: "Server Cost", value: "$0.00 / query" },
        { label: "Data Egress", value: "0 KB Transferred" }
      ],
      architecture: [
        { step: "Camera / Image Input", detail: "Local Video Stream" },
        { step: "Vision Encoder", detail: "INT4 Quantized Model" },
        { step: "WebGPU WGSL Kernel", detail: "Hardware Accelerated" },
        { step: "Structured OCR Output", detail: "Local JSON Parsing" }
      ],
      stack: ["WebGPU (WGSL)", "Transformers.js", "MiniCPM-V 2.6", "WebAssembly", "Canvas2D Shaders"],
      demoUrl: "https://wolferd-wolf.github.io/Minicpm-web/",
      repoUrl: "https://github.com/wolferd-wolf"
    },
    cad: {
      title: "Claude-to-Onshape",
      tag: "CAD AUTOMATION",
      category: "Parametric Mechanical Engineering Bridge",
      summary: "Full-stack generative mechanical engineering bridge. Translates unstructured natural language specifications into verified parametric 3D models and feature trees via Onshape cloud REST endpoints.",
      metrics: [
        { label: "Constraint Match", value: "99.8% Converged" },
        { label: "Feature Tree Synth", value: "< 1.4s Latency" },
        { label: "B-Rep Synthesis", value: "Verified Solid" },
        { label: "API Protocol", value: "Onshape REST" }
      ],
      architecture: [
        { step: "Spec Prompt Input", detail: "Unstructured Language" },
        { step: "Constraint AST Solver", detail: "Geometric Validation" },
        { step: "Feature Tree Builder", detail: "Parametric B-Rep" },
        { step: "Cloud CAD Endpoint", detail: "Onshape Document API" }
      ],
      stack: ["TypeScript", "Node.js", "Onshape REST API", "AST Geometric Solver", "OAuth 2.0 PKCE"],
      demoUrl: "https://github.com/wolferd-wolf/Claude-to-onshape",
      repoUrl: "https://github.com/wolferd-wolf/Claude-to-onshape"
    },
    omarchy: {
      title: "Omarchy Web OS",
      tag: "INTERFACE CRAFT",
      category: "Virtualized Window Canvas & Process Host",
      summary: "Experimental browser-based operating canvas featuring movable window hierarchies, localized process scheduling, and persistent application sandboxes designed for multi-tasking power users.",
      metrics: [
        { label: "Compositor Rate", value: "60.0 FPS Stable" },
        { label: "State Sync Latency", value: "< 0.8 ms" },
        { label: "Process Isolation", value: "Web Workers" },
        { label: "Storage Engine", value: "IndexedDB State" }
      ],
      architecture: [
        { step: "Canvas Viewport", detail: "Hardware Layer" },
        { step: "Process Virtualizer", detail: "Priority Scheduler" },
        { step: "Window Manager", detail: "Z-Index Hierarchy" },
        { step: "Persistent Sandbox", detail: "IndexedDB Local Sync" }
      ],
      stack: ["Vanilla TypeScript", "Web Workers", "IndexedDB", "CSS Subgrid", "Hardware Compositor"],
      demoUrl: "https://github.com/wolferd-wolf/omarchy-web",
      repoUrl: "https://github.com/wolferd-wolf/omarchy-web"
    },
    mesh: {
      title: "Self-Healing Automation Mesh",
      tag: "WORKFLOW AUTOMATION",
      category: "Autonomous Multi-Service Event Orchestration",
      summary: "Continuous autonomous orchestration loop built for enterprise workflows. Features automatic credential rotation, API rate-limit avoidance, and self-debugging retry mechanisms across multi-service syncs.",
      metrics: [
        { label: "Event Delivery", value: "100% Guaranteed" },
        { label: "Failover Speed", value: "< 120 ms" },
        { label: "Dead-Letter Queue", value: "Auto-Replayed" },
        { label: "Idempotency Ledger", value: "SHA-256 Hashes" }
      ],
      architecture: [
        { step: "Webhook Ingress", detail: "Signature Verified" },
        { step: "Idempotent Filter", detail: "Deduplication Key" },
        { step: "Circuit Breaker", detail: "Exponential Jitter" },
        { step: "State Reconciliation", detail: "Idempotent Ledger" }
      ],
      stack: ["Node.js / Bun", "Redis Event Queues", "Webhook Signatures", "HMAC Crypto", "Exponential Retry"],
      demoUrl: "#estimator",
      repoUrl: "#contact"
    }
  };

  function openDrawer(projectId) {
    const spec = PROJECT_SPECS[projectId] || PROJECT_SPECS.astra;
    headerTitle.textContent = `${spec.tag} // SPECIFICATION`;

    body.innerHTML = `
      <div class="drawer-tag-strip">
        <span class="tag">${spec.tag}</span>
        <span class="tag">${spec.category}</span>
      </div>

      <h2 class="drawer-project-title">${spec.title}</h2>
      <p class="drawer-project-summary">${spec.summary}</p>

      <div>
        <div class="drawer-section-heading">Verified Technical Metrics</div>
        <div class="drawer-metrics-grid">
          ${spec.metrics.map(m => `
            <div class="drawer-metric-item">
              <span class="drawer-metric-val">${m.value}</span>
              <span class="drawer-metric-lbl">${m.label}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="drawer-topology-box">
        <div class="drawer-section-heading">Architectural Dataflow</div>
        <div class="mini-schematic">
          ${spec.architecture.map((a, idx) => `
            <span class="m-node ${idx === spec.architecture.length - 1 ? 'gold' : ''}">${a.step}</span>
            ${idx < spec.architecture.length - 1 ? '<span class="m-arrow">&rarr;</span>' : ''}
          `).join('')}
        </div>
      </div>

      <div>
        <div class="drawer-section-heading">Engineered Stack</div>
        <div class="drawer-stack-list">
          ${spec.stack.map(s => `<span class="drawer-stack-pill">${s}</span>`).join('')}
        </div>
      </div>

      <div class="drawer-actions">
        ${spec.demoUrl.startsWith('http') ? `
          <a href="${spec.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-block">
            <span>Launch Live Production Deployment</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </a>
        ` : `
          <a href="${spec.demoUrl}" class="btn btn-primary btn-block">
            <span>Commission Similar Engineering Mesh</span>
          </a>
        `}
        ${spec.repoUrl.startsWith('http') ? `
          <a href="${spec.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-block">
            <span>Inspect Git Source Repository</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
            </svg>
          </a>
        ` : ''}
      </div>
    `;

    backdrop.hidden = false;
    drawer.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add('active');
      drawer.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }

  function closeDrawer() {
    backdrop.classList.remove('active');
    drawer.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
      backdrop.hidden = true;
      drawer.hidden = true;
    }, 320);
  }

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projId = btn.getAttribute('data-project');
      openDrawer(projId);
    });
  });

  closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) {
      closeDrawer();
    }
  });
}

/**
 * 2. Hero Interactive Showcase Tabs (Spec vs Topology Visualizer)
 */
function initHeroTabs() {
  const btnSpec = document.getElementById('tabBtnSpec');
  const btnTopology = document.getElementById('tabBtnTopology');
  const tabSpec = document.getElementById('heroTabSpec');
  const tabTopology = document.getElementById('heroTabTopology');
  const footerText = document.getElementById('heroTerminalFooterText');

  if (!btnSpec || !btnTopology || !tabSpec || !tabTopology) return;

  btnSpec.addEventListener('click', () => {
    btnSpec.classList.add('active');
    btnTopology.classList.remove('active');
    tabSpec.style.display = 'block';
    tabTopology.style.display = 'none';
    if (footerText) {
      footerText.innerHTML = 'Telemetry: 142.8 tokens/s &bull; GPU Shader Active &bull; Zero Egress';
    }
  });

  btnTopology.addEventListener('click', () => {
    btnTopology.classList.add('active');
    btnSpec.classList.remove('active');
    tabTopology.style.display = 'block';
    tabSpec.style.display = 'none';
    if (footerText) {
      footerText.innerHTML = 'System Architecture: Zero-Cloud Ingress &bull; WebGPU Compute &bull; 24/7 Mesh';
    }
  });
}

/**
 * 3. Animated 8x8 Pixel Brandmark Canvas
 * Cycles between Drafting Compass, Studio D, Diamond, and Spark.
 */
function initBrandPixelCanvas() {
  const brandCanvases = [
    document.getElementById('brandPixelCanvas'),
    document.getElementById('footerPixelCanvas')
  ].filter(Boolean);

  if (brandCanvases.length === 0) return;

  const patterns = [
    // 0: Drafting Compass
    [
      [0,0,0,1,1,0,0,0],
      [0,0,1,0,0,1,0,0],
      [0,0,1,0,0,1,0,0],
      [0,1,1,1,1,1,1,0],
      [0,1,0,0,0,0,1,0],
      [1,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,1],
      [1,0,0,0,0,0,0,1]
    ],
    // 1: Studio "D"
    [
      [1,1,1,1,1,0,0,0],
      [1,1,0,0,0,1,0,0],
      [1,1,0,0,0,0,1,0],
      [1,1,0,0,0,0,1,0],
      [1,1,0,0,0,0,1,0],
      [1,1,0,0,0,0,1,0],
      [1,1,0,0,0,1,0,0],
      [1,1,1,1,1,0,0,0]
    ],
    // 2: Precision Diamond
    [
      [0,0,0,1,1,0,0,0],
      [0,0,1,1,1,1,0,0],
      [0,1,1,0,0,1,1,0],
      [1,1,0,0,0,0,1,1],
      [1,1,0,0,0,0,1,1],
      [0,1,1,0,0,1,1,0],
      [0,0,1,1,1,1,0,0],
      [0,0,0,1,1,0,0,0]
    ],
    // 3: Golden Spark
    [
      [0,0,0,1,0,0,0,0],
      [0,0,0,1,0,0,0,0],
      [0,0,1,1,1,0,0,0],
      [1,1,1,1,1,1,1,0],
      [0,0,1,1,1,0,0,0],
      [0,0,0,1,0,0,0,0],
      [0,0,0,1,0,0,0,0],
      [0,0,0,0,0,0,0,0]
    ]
  ];

  let currentPattern = 0;
  let nextPattern = 1;
  let morphProgress = 0;

  function renderBrandmarks() {
    morphProgress += 0.015;
    if (morphProgress >= 1) {
      morphProgress = 0;
      currentPattern = nextPattern;
      nextPattern = (nextPattern + 1) % patterns.length;
    }

    brandCanvases.forEach(canvas => {
      const ctx = canvas.getContext('2d');
      const size = canvas.width;
      const pixelSize = size / 8;
      ctx.clearRect(0, 0, size, size);

      const pA = patterns[currentPattern];
      const pB = patterns[nextPattern];

      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const valA = pA[r][c];
          const valB = pB[r][c];
          const alpha = valA * (1 - morphProgress) + valB * morphProgress;

          if (alpha > 0.05) {
            ctx.fillStyle = `rgba(229, 169, 16, ${Math.min(1.0, alpha * 1.1)})`;
            ctx.fillRect(c * pixelSize, r * pixelSize, pixelSize - 0.5, pixelSize - 0.5);
          }
        }
      }
    });

    requestAnimationFrame(renderBrandmarks);
  }

  renderBrandmarks();
}

/**
 * 4. Project Category Filtering
 */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category') || '';
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = card.classList.contains('project-featured') ? 'grid' : 'flex';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/**
 * 5. Technical FAQ Accordion
 */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');

  items.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      items.forEach(i => {
        i.classList.remove('active');
        const t = i.querySelector('.faq-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        item.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/**
 * 6. Scope & Sprint Estimator
 */
function initScopeEstimator() {
  const surfaceBtns = document.querySelectorAll('#surfaceOptions .option-btn');
  const addonCheckboxes = document.querySelectorAll('#addonOptions input[type="checkbox"]');
  const velocityBtns = document.querySelectorAll('#velocityOptions .velocity-btn');

  const summarySurfaceTitle = document.getElementById('summarySurfaceTitle');
  const summarySurfaceDesc = document.getElementById('summarySurfaceDesc');
  const statSprintDays = document.getElementById('statSprintDays');
  const statCraftIndex = document.getElementById('statCraftIndex');
  const deliverablesList = document.getElementById('deliverablesList');
  const contactScopeInput = document.getElementById('contactScope');
  const transferScopeBtn = document.getElementById('transferScopeBtn');

  if (!summarySurfaceTitle || !statSprintDays) return;

  const surfaceConfigs = {
    web: {
      title: 'Bespoke Web Platform',
      desc: 'Production-grade custom web system with dedicated design tokens, semantic accessibility, and verified sub-second response times.',
      baseDays: 14,
      deliverables: [
        'Complete responsive frontend codebase with zero third-party framework lock-in',
        'Custom typography and design token configuration (DESIGN.md)',
        '100/100 Core Web Vitals performance optimization pass',
        'Semantic WCAG 2.2 AA accessibility verification'
      ]
    },
    automation: {
      title: 'Workflow Automation Mesh',
      desc: 'Resilient event-driven automation loop connecting APIs, orchestrating multi-step workflows, and preventing data synchronization drops.',
      baseDays: 10,
      deliverables: [
        'Autonomous event listener and webhook dispatcher architecture',
        'Idempotent state reconciliation and error recovery routines',
        'Secure token vaulting with zero plain-text credential persistence',
        'Automated operational telemetry and failure-alerting webhooks'
      ]
    },
    ai: {
      title: 'Edge AI / WebGPU Studio',
      desc: 'Browser-resident inference architecture running sub-1B models and vision networks locally with zero cloud telemetry overhead.',
      baseDays: 16,
      deliverables: [
        'WebGPU WGSL shader pipeline for client-side model weight execution',
        'Zero-cloud privacy architecture ensuring local customer data retention',
        'Dual-lane cloud LPU fallback router for complex generative requests',
        'Live token velocity metering and memory buffer optimization'
      ]
    },
    full: {
      title: 'Full Studio Engagement',
      desc: 'Holistic agency delivery combining flagship frontend craft, custom autonomous background loops, and integrated AI capabilities.',
      baseDays: 24,
      deliverables: [
        'Complete end-to-end bespoke web platform and design system',
        'Custom workflow automation pipeline and third-party API integration',
        'Integrated edge or cloud AI inference interface with sub-second feedback',
        '30-day post-launch optimization sprint and continuous state monitoring'
      ]
    }
  };

  let activeSurface = 'web';
  let activeMultiplier = 1.0;

  function updateEstimate() {
    const config = surfaceConfigs[activeSurface] || surfaceConfigs.web;
    let totalDays = config.baseDays;
    const deliverables = [...config.deliverables];

    addonCheckboxes.forEach(cb => {
      if (cb.checked) {
        const addonDays = parseInt(cb.getAttribute('data-days'), 10) || 0;
        totalDays += addonDays;

        if (cb.value === 'edge-gpu') {
          deliverables.push('Client-side WebGPU acceleration module');
        } else if (cb.value === 'self-healing') {
          deliverables.push('Self-healing error retry and fallback engine');
        } else if (cb.value === 'analytics') {
          deliverables.push('Cookieless privacy-compliant event analytics');
        }
      }
    });

    const calculatedDays = Math.max(7, Math.round(totalDays * activeMultiplier));

    summarySurfaceTitle.textContent = config.title;
    summarySurfaceDesc.textContent = config.desc;
    statSprintDays.textContent = `${calculatedDays} Days`;
    statCraftIndex.textContent = activeMultiplier < 1 ? '99.2%' : '99.8%';

    if (deliverablesList) {
      deliverablesList.innerHTML = '';
      deliverables.slice(0, 5).forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        deliverablesList.appendChild(li);
      });
    }

    if (contactScopeInput) {
      const cadenceLabel = activeMultiplier < 1 ? 'Accelerated Sprint' : 'Standard Sprint';
      contactScopeInput.value = `${config.title} (${cadenceLabel}: ~${calculatedDays} Days)`;
    }
  }

  surfaceBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      surfaceBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeSurface = btn.getAttribute('data-surface');
      updateEstimate();
    });
  });

  addonCheckboxes.forEach(cb => {
    cb.addEventListener('change', updateEstimate);
  });

  velocityBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      velocityBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeMultiplier = parseFloat(btn.getAttribute('data-multiplier'));
      updateEstimate();
    });
  });

  if (transferScopeBtn) {
    transferScopeBtn.addEventListener('click', () => {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
        const nameInput = document.getElementById('contactName');
        if (nameInput) setTimeout(() => nameInput.focus(), 500);
      }
    });
  }

  updateEstimate();
}

/**
 * 7. Contact Form Submission & Validation
 */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const formSuccess = document.getElementById('formSuccess');
  const submitBtn = document.getElementById('submitBtn');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    if (!nameInput.value.trim()) {
      nameError.textContent = 'Please provide your name or organization.';
      nameError.style.display = 'block';
      nameInput.style.borderColor = '#DC2626';
      isValid = false;
    } else {
      nameError.style.display = 'none';
      nameInput.style.borderColor = '';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      emailError.textContent = 'Please enter a valid business email address.';
      emailError.style.display = 'block';
      emailInput.style.borderColor = '#DC2626';
      isValid = false;
    } else {
      emailError.style.display = 'none';
      emailInput.style.borderColor = '';
    }

    if (isValid) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Transmitting Specification...</span>';

      setTimeout(() => {
        form.reset();
        submitBtn.style.display = 'none';
        formSuccess.hidden = false;
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 700);
    }
  });
}

/**
 * 8. Mobile Menu Drawer
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  const links = document.querySelectorAll('.mobile-nav-link');

  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', !isExpanded);
    drawer.hidden = isExpanded;
    drawer.classList.toggle('open', !isExpanded);
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      toggleBtn.setAttribute('aria-expanded', 'false');
      drawer.hidden = true;
      drawer.classList.remove('open');
    });
  });
}

/**
 * 9. Smooth Anchor Scrolling
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/**
 * 10. Dynamic Year in Footer
 */
function initYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}
