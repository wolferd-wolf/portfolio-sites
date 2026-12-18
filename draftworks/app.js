// Draft Works Co. — Interactive Controller & Architectural Drafting Canvas

document.addEventListener('DOMContentLoaded', () => {
  initDraftingCanvas();
  initScrollReveals();
  initHeaderScroll();
  initHeroPreview();
  initFeaturedPipelineCycle();
  initMobileMenu();
  initProjectFilters();
  initSpecDrawer();
  initScopeEstimator();
  initFaqAccordion();
  initContactForm();

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});

/**
 * Architectural Drafting Canvas
 * Subtle hairline grid with brass registration crosses illuminated by pointer proximity,
 * plus slow self-drawing technical arcs and dimension lines along the canvas margins.
 */
function initDraftingCanvas() {
  const canvas = document.getElementById('draftCanvas');
  const coordHud = document.getElementById('coordHud');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let rafId = null;
  let running = true;

  const pointer = { x: -999, y: -999, active: false };
  const traces = [];

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createTrace() {
    const isArc = Math.random() > 0.42;
    const edgeBand = Math.random() > 0.5 ? Math.random() * 0.28 : 0.72 + Math.random() * 0.28;
    const x = edgeBand * width;
    const y = (0.1 + Math.random() * 0.8) * height;

    if (isArc) {
      return {
        type: 'arc',
        x,
        y,
        r: 44 + Math.random() * 96,
        start: Math.random() * Math.PI * 2,
        sweep: (Math.random() > 0.5 ? 1 : -1) * (0.7 + Math.random() * 1.4),
        progress: 0,
        speed: 0.004 + Math.random() * 0.004,
        hold: 0,
        maxHold: 90 + Math.random() * 80,
        alpha: 0
      };
    }

    const angle = (Math.floor(Math.random() * 4) * Math.PI) / 4;
    const len = 80 + Math.random() * 160;
    return {
      type: 'line',
      x,
      y,
      x2: x + Math.cos(angle) * len,
      y2: y + Math.sin(angle) * len,
      progress: 0,
      speed: 0.005 + Math.random() * 0.005,
      hold: 0,
      maxHold: 80 + Math.random() * 70,
      alpha: 0
    };
  }

  resize();
  for (let i = 0; i < 6; i++) {
    const t = createTrace();
    t.progress = Math.random();
    traces.push(t);
  }

  window.addEventListener('resize', resize, { passive: true });

  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
    if (coordHud) {
      coordHud.textContent = `X ${String(Math.round(e.clientX)).padStart(4, '0')} · Y ${String(Math.round(e.clientY + window.scrollY)).padStart(4, '0')}`;
      coordHud.classList.add('is-visible');
    }
  }, { passive: true });

  document.addEventListener('pointerleave', () => {
    pointer.active = false;
    if (coordHud) coordHud.classList.remove('is-visible');
  });

  document.addEventListener('visibilitychange', () => {
    running = !document.hidden;
    if (running && !rafId) loop();
  });

  function drawGrid() {
    const step = 64;
    const scrollOffset = (window.scrollY * 0.18) % step;

    for (let x = step / 2; x < width; x += step) {
      for (let y = (step / 2) - scrollOffset; y < height; y += step) {
        let proximity = 0;
        if (pointer.active) {
          const dist = Math.hypot(x - pointer.x, y - pointer.y);
          if (dist < 180) proximity = 1 - dist / 180;
        }

        const size = 2.5 + proximity * 2.5;
        if (proximity > 0.05) {
          ctx.strokeStyle = `rgba(184, 131, 30, ${0.14 + proximity * 0.42})`;
          ctx.lineWidth = 1;
        } else {
          ctx.strokeStyle = 'rgba(24, 24, 22, 0.065)';
          ctx.lineWidth = 1;
        }

        ctx.beginPath();
        ctx.moveTo(x - size, y);
        ctx.lineTo(x + size, y);
        ctx.moveTo(x, y - size);
        ctx.lineTo(x, y + size);
        ctx.stroke();
      }
    }
  }

  function drawTraces() {
    for (let i = 0; i < traces.length; i++) {
      const t = traces[i];
      if (t.progress < 1) {
        t.progress = Math.min(1, t.progress + t.speed);
        t.alpha = Math.min(1, t.progress * 2.5);
      } else if (t.hold < t.maxHold) {
        t.hold += 1;
      } else {
        t.alpha -= 0.012;
        if (t.alpha <= 0) {
          traces[i] = createTrace();
          continue;
        }
      }

      const strokeAlpha = 0.22 * t.alpha;
      ctx.save();
      ctx.strokeStyle = `rgba(154, 107, 22, ${strokeAlpha})`;
      ctx.lineWidth = 1;

      if (t.type === 'arc') {
        ctx.beginPath();
        const end = t.start + t.sweep * t.progress;
        ctx.arc(t.x, t.y, t.r, t.start, end, t.sweep < 0);
        ctx.stroke();

        // Center crosshair tick
        ctx.strokeStyle = `rgba(24, 24, 22, ${0.12 * t.alpha})`;
        ctx.beginPath();
        ctx.moveTo(t.x - 4, t.y);
        ctx.lineTo(t.x + 4, t.y);
        ctx.moveTo(t.x, t.y - 4);
        ctx.lineTo(t.x, t.y + 4);
        ctx.stroke();
      } else {
        const cx = t.x + (t.x2 - t.x) * t.progress;
        const cy = t.y + (t.y2 - t.y) * t.progress;
        ctx.beginPath();
        ctx.moveTo(t.x, t.y);
        ctx.lineTo(cx, cy);
        ctx.stroke();

        // Endpoint drafting node
        ctx.fillStyle = `rgba(184, 131, 30, ${0.4 * t.alpha})`;
        ctx.fillRect(cx - 2, cy - 2, 4, 4);
      }
      ctx.restore();
    }
  }

  function loop() {
    if (!running) {
      rafId = null;
      return;
    }
    ctx.clearRect(0, 0, width, height);
    drawGrid();
    drawTraces();
    rafId = requestAnimationFrame(loop);
  }

  loop();
}

function initScrollReveals() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach((el) => obs.observe(el));
}

function initHeaderScroll() {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initHeroPreview() {
  const rows = document.querySelectorAll('#heroPreview .preview-row');
  const baysEl = document.getElementById('previewBays');
  const turnEl = document.getElementById('previewTurnaround');
  const utilText = document.getElementById('previewUtilText');
  const utilFill = document.getElementById('previewUtilFill');
  const syncText = document.getElementById('previewSyncText');
  if (!rows.length) return;

  let activeIdx = 0;
  let userInteracted = false;

  function selectRow(idx) {
    activeIdx = idx;
    rows.forEach((r, i) => r.classList.toggle('is-active', i === idx));
    const row = rows[idx];
    if (baysEl) baysEl.textContent = row.dataset.bay;
    if (turnEl) turnEl.textContent = row.dataset.turn;
    if (utilText) utilText.textContent = `${row.dataset.util}%`;
    if (utilFill) utilFill.style.width = `${row.dataset.util}%`;
  }

  rows.forEach((row, idx) => {
    row.addEventListener('click', () => {
      userInteracted = true;
      selectRow(idx);
    });
  });

  // Gentle autonomous cycle every 4.2s until the visitor clicks a row
  setInterval(() => {
    if (document.hidden || userInteracted) return;
    selectRow((activeIdx + 1) % rows.length);
  }, 4200);

  // Subtle sync counter
  let sec = 1;
  setInterval(() => {
    if (document.hidden || !syncText) return;
    sec = sec >= 12 ? 1 : sec + 1;
    syncText.textContent = sec <= 2 ? 'Live sync' : `Synced ${sec}s ago`;
  }, 1500);
}

function initFeaturedPipelineCycle() {
  const steps = document.querySelectorAll('#featuredFlow .flow-step');
  if (!steps.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let idx = 2;
  setInterval(() => {
    if (document.hidden) return;
    idx = (idx + 1) % steps.length;
    steps.forEach((s, i) => s.classList.toggle('is-highlight', i === idx));
  }, 3000);
}

function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (!btn || !drawer) return;

  const setOpen = (open) => {
    drawer.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
  };

  btn.addEventListener('click', () => setOpen(drawer.hidden));
  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });
}

function initProjectFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('active', isCurrent);
        b.setAttribute('aria-selected', String(isCurrent));
      });

      cards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const visible = filter === 'all' || categories.includes(filter);
        card.classList.toggle('is-hidden', !visible);
      });
    });
  });
}

function initSpecDrawer() {
  const backdrop = document.getElementById('specDrawerBackdrop');
  const drawer = document.getElementById('specDrawer');
  const closeBtn = document.getElementById('closeSpecDrawerBtn');
  const body = document.getElementById('specDrawerBody');
  const headerTitle = document.getElementById('specDrawerHeaderTitle');
  const triggers = document.querySelectorAll('.btn-open-spec');

  if (!backdrop || !drawer || !closeBtn || !body) return;

  const SPECS = {
    northline: {
      code: '01 · Northline Cold Logistics',
      title: 'Northline Freight Dispatch',
      summary: 'Dock scheduling and carrier check-in platform serving six cold-chain terminals. Replaced manual yard spreadsheets and cut average bay turnaround by 9 minutes.',
      metrics: [
        { value: '34 min', label: 'Avg bay turnaround' },
        { value: '180 ms', label: 'ERP sync latency' },
        { value: '42', label: 'Floor tablets active' },
        { value: '6', label: 'Regional terminals' }
      ],
      pipeline: [
        'QR gate arrival & manifest check',
        'Cold-zone bay matching & conflict rules',
        'Live Server-Sent Events dock board',
        'Idempotent ERP bill-of-lading writeback'
      ],
      stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Server-Sent Events', 'Docker']
    },
    kestrel: {
      code: '02 · Kestrel Diagnostics',
      title: 'Kestrel Lab Inventory',
      summary: 'Lot-tracking and cold-storage chain-of-custody web application for three clinical testing facilities with hardware barcode support and offline scan queuing.',
      metrics: [
        { value: '14,200', label: 'Reagent lots tracked' },
        { value: '0.18 s', label: 'Barcode lookup time' },
        { value: '3', label: 'Clinical labs' },
        { value: '100%', label: 'Audit trail coverage' }
      ],
      pipeline: [
        'USB/Bluetooth barcode scan capture',
        'Local IndexedDB lot verification',
        'Temperature & expiry threshold check',
        'Signed custody log sync to Postgres'
      ],
      stack: ['TypeScript', 'IndexedDB', 'PostgreSQL', 'Service Workers', 'REST API']
    },
    harborline: {
      code: '03 · Harborline Maritime',
      title: 'Harborline Billing Sync',
      summary: 'Idempotent reconciliation service bridging customs brokers, port authority feeds, and NetSuite across 14 ports. Flags duplicate detention and drayage charges automatically.',
      metrics: [
        { value: '68,400', label: 'Monthly line items' },
        { value: '99.94%', label: 'Auto-match rate' },
        { value: '14', label: 'Connected ports' },
        { value: '< 2 min', label: 'Exception alert SLA' }
      ],
      pipeline: [
        'EDI & webhook invoice ingestion',
        'SHA-256 deduplication ledger',
        'Contract rate-card variance check',
        'Automated NetSuite voucher posting'
      ],
      stack: ['Go', 'Redis Streams', 'PostgreSQL', 'NetSuite REST', 'Prometheus']
    },
    alder: {
      code: '04 · Alder & Co. Lighting',
      title: 'Alder & Co. Trade Portal',
      summary: 'B2B wholesale ordering storefront and submittal generator for commercial architects and lighting distributors with live warehouse inventory and tiered pricing.',
      metrics: [
        { value: '3,800', label: 'Catalog SKUs' },
        { value: '31%', label: 'Fewer quote emails' },
        { value: '0.4 s', label: 'Median page load' },
        { value: '480+', label: 'Active trade accounts' }
      ],
      pipeline: [
        'Distributor account & price-tier lookup',
        'Live warehouse stock reservation',
        'On-demand PDF submittal packet build',
        'Order handoff to fulfillment ERP'
      ],
      stack: ['TypeScript', 'HTML/CSS', 'PostgreSQL', 'PDFKit', 'Cloudflare']
    },
    meridian: {
      code: '05 · Meridian Grid Services',
      title: 'Meridian Field Telemetry',
      summary: 'Offline-first inspection web app and automated work-order router for distributed substation maintenance crews working in low-signal rural areas.',
      metrics: [
        { value: '190', label: 'Field technicians' },
        { value: '4.2 hrs', label: 'Saved per crew weekly' },
        { value: '0', label: 'Lost offline reports' },
        { value: '12 min', label: 'Urgent ticket routing' }
      ],
      pipeline: [
        'Offline photo & thermal form capture',
        'Background sync on signal recovery',
        'Severity rules & work-order triage',
        'Dispatch notification to maintenance lead'
      ],
      stack: ['TypeScript', 'PWA', 'IndexedDB', 'Node.js', 'Webhooks']
    }
  };

  function openDrawer(key) {
    const spec = SPECS[key] || SPECS.northline;
    headerTitle.textContent = spec.code;

    body.innerHTML = `
      <div>
        <h2 class="drawer-title" id="specDrawerTitle">${spec.title}</h2>
        <p class="drawer-summary">${spec.summary}</p>
      </div>

      <div>
        <div class="drawer-block-title">Measured outcomes</div>
        <div class="drawer-metrics">
          ${spec.metrics.map((m) => `
            <div class="drawer-metric">
              <span class="drawer-metric-val tabular">${m.value}</span>
              <span class="drawer-metric-lbl">${m.label}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div>
        <div class="drawer-block-title">System flow</div>
        <div class="flow-steps">
          ${spec.pipeline.map((step, i) => `
            <div class="flow-step">
              <span class="flow-num mono">${i + 1}</span>
              <div class="flow-name">${step}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div>
        <div class="drawer-block-title">Stack</div>
        <div class="drawer-stack">
          ${spec.stack.map((item) => `<span class="stack-tag">${item}</span>`).join('')}
        </div>
      </div>

      <a href="#contact" class="btn btn-primary btn-block" id="drawerStartBrief">Request similar build</a>
    `;

    const cta = document.getElementById('drawerStartBrief');
    if (cta) cta.addEventListener('click', closeDrawer);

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
    }, 280);
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => openDrawer(btn.dataset.project));
  });

  closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) closeDrawer();
  });
}

function initScopeEstimator() {
  const surfaceBtns = document.querySelectorAll('#surfaceOptions .option-btn');
  const addonInputs = document.querySelectorAll('#addonOptions input[type="checkbox"]');
  const cadenceBtns = document.querySelectorAll('#velocityOptions .cadence-btn');

  const titleEl = document.getElementById('summarySurfaceTitle');
  const descEl = document.getElementById('summarySurfaceDesc');
  const daysEl = document.getElementById('statSprintDays');
  const teamEl = document.getElementById('statTeamSize');
  const pctEl = document.getElementById('statSprintPct');
  const fillEl = document.getElementById('sprintBarFill');
  const listEl = document.getElementById('deliverablesList');
  const transferBtn = document.getElementById('transferScopeBtn');
  const contactScopeInput = document.getElementById('contactScope');

  if (!surfaceBtns.length || !daysEl) return;

  const SURFACE_META = {
    web: {
      title: 'Web platform or portal',
      desc: 'Custom frontend and data layer built for daily operational speed, clear typography, and straightforward handover.',
      deliverables: [
        'Responsive web application with clean semantic markup',
        'Design token stylesheet and component documentation'
      ]
    },
    automation: {
      title: 'Workflow automation',
      desc: 'Idempotent background services connecting ERPs, billing tools, and webhooks with clear monitoring.',
      deliverables: [
        'Event queue and API connector service in TypeScript or Go',
        'Idempotency ledger and automated integration test suite'
      ]
    },
    data: {
      title: 'Private data or edge tool',
      desc: 'Local-first browser tooling and document extraction designed for sensitive operational records.',
      deliverables: [
        'Client-side indexing and structured data extraction pipeline',
        'Self-hosted deployment configuration and access controls'
      ]
    },
    full: {
      title: 'End-to-end system',
      desc: 'Complete web application paired with background workflow automation and operational reporting.',
      deliverables: [
        'Customer or internal web platform plus backend API',
        'Automated ERP/CRM sync workers and deployment runbook'
      ]
    }
  };

  const ADDON_DELIVERABLES = {
    performance: 'Core Web Vitals and WCAG 2.2 AA verification pass',
    offline: 'Offline IndexedDB sync queue for field devices',
    observability: 'Dead-letter replay queue and failure alerting',
    analytics: 'Cookieless event tracking and deployment runbook'
  };

  let currentSurface = 'web';
  let baseDays = 14;
  let multiplier = 1.0;

  function render() {
    let addonDays = 0;
    const selectedAddons = [];
    addonInputs.forEach((input) => {
      if (input.checked) {
        addonDays += Number(input.dataset.days || 0);
        selectedAddons.push(input.value);
      }
    });

    const totalDays = Math.max(7, Math.round((baseDays + addonDays) * multiplier));
    const pct = Math.min(100, Math.round((totalDays / 30) * 100));
    const meta = SURFACE_META[currentSurface];

    titleEl.textContent = meta.title;
    descEl.textContent = meta.desc;
    daysEl.textContent = `${totalDays} days`;
    teamEl.textContent = multiplier < 1 ? '3 engineers' : '2 engineers';
    pctEl.textContent = `${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;

    const items = [
      ...meta.deliverables,
      ...selectedAddons.map((k) => ADDON_DELIVERABLES[k]).filter(Boolean)
    ];
    listEl.innerHTML = items.map((line) => `<li>${line}</li>`).join('');

    const cadenceLabel = multiplier < 1 ? 'Focused sprint' : 'Standard sprint';
    if (contactScopeInput) {
      contactScopeInput.value = `${meta.title} · ${cadenceLabel} (~${totalDays} days)`;
    }
  }

  surfaceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      surfaceBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentSurface = btn.dataset.surface;
      baseDays = Number(btn.dataset.days || 14);
      render();
    });
  });

  addonInputs.forEach((input) => input.addEventListener('change', render));

  cadenceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      cadenceBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      multiplier = Number(btn.dataset.multiplier || 1.0);
      render();
    });
  });

  if (transferBtn) {
    transferBtn.addEventListener('click', () => {
      const contact = document.getElementById('contact');
      if (contact) contact.scrollIntoView({ behavior: 'smooth' });
      const nameInput = document.getElementById('contactName');
      if (nameInput) setTimeout(() => nameInput.focus(), 400);
    });
  }

  render();
}

function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');
      items.forEach((other) => {
        other.classList.remove('active');
        const otherBtn = other.querySelector('.faq-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const successBox = document.getElementById('formSuccess');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    nameError.textContent = '';
    emailError.textContent = '';

    if (!nameInput.value.trim()) {
      nameError.textContent = 'Enter your name or company';
      valid = false;
    }

    const emailVal = emailInput.value.trim();
    if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      emailError.textContent = 'Enter a valid work email';
      valid = false;
    }

    if (!valid) return;

    successBox.hidden = false;
    form.reset();
  });
}
