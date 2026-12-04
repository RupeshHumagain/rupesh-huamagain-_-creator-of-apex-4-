(() => {
  const VENTURES = [
    {
      id: 'apex',
      index: '01',
      category: 'company',
      categoryLabel: 'Technology Company',
      title: 'Apex',
      summary:
        'A technology company focused on building useful digital products, software, and AI-powered businesses.',
      details:
        'Apex serves as the umbrella venture uniting product engineering, applied AI research, and digital business execution. Designed to incubate practical software tools, consumer mobile experiences, and operational platforms with global reach.',
      focusAreas: [
        'Practical AI-powered software for everyday workflows',
        'Scalable consumer and business product incubation',
        'Bridging product design with disciplined business strategy',
      ],
      attributes: ['Digital products', 'Software', 'AI-powered businesses'],
      image: './assets/images/venture_apex_studio_1796357461301.jpg',
      imageAlt: 'Apex technology company studio workstation displaying geometric software layers',
    },
    {
      id: 'shadow-suspects',
      index: '02',
      category: 'games',
      categoryLabel: 'Mobile Game',
      title: 'Shadow Suspects',
      summary: 'A multiplayer social-deduction mobile game.',
      details:
        'Built around tension, observation, and fast-paced social interaction, Shadow Suspects challenges players to read motives, coordinate objectives, and uncover hidden roles in quick mobile sessions.',
      focusAreas: [
        'Real-time multiplayer social deduction loops',
        'Compact mobile-first session pacing',
        'Atmospheric nocturnal visual direction',
      ],
      attributes: ['Multiplayer', 'Social deduction', 'Mobile'],
      image: './assets/images/venture_shadow_suspects_1796357463271.jpg',
      imageAlt: 'Shadow Suspects nocturnal architectural hall illustration',
    },
    {
      id: 'checkmate-swipe',
      index: '03',
      category: 'games',
      categoryLabel: 'Mobile Game',
      title: 'Checkmate Swipe',
      summary: 'A modern chess-inspired mobile gaming experience.',
      details:
        'Checkmate Swipe reimagines tactical chess decisions for intuitive touch play, emphasizing rapid pattern recognition, clean visual clarity, and engaging progression on mobile.',
      focusAreas: [
        'Touch-native gesture interaction model',
        'Tactical board clarity without visual clutter',
        'Accessible entry for casual and strategic players',
      ],
      attributes: ['Chess-inspired', 'Mobile gaming'],
      image: './assets/images/venture_checkmate_swipe_1796357462916.jpg',
      imageAlt: 'Sculptural titanium and matte black chess pieces on a dark slate board',
    },
    {
      id: 'drop-treck',
      index: '04',
      category: 'commerce',
      categoryLabel: 'Shopping Intelligence',
      title: 'Drop Treck',
      summary:
        'A platform designed to track price drops and help people time their purchases.',
      details:
        'Drop Treck brings clarity to online shopping by monitoring price fluctuations over time, surfacing genuine discounts, and helping buyers purchase at the right moment without guesswork.',
      focusAreas: [
        'Historical price trend visibility and drop signals',
        'Focused purchase-timing alerts for online shoppers',
        'Clean comparison across commerce listings',
      ],
      attributes: ['Price tracking', 'E-commerce', 'Shopping'],
      image: './assets/images/venture_drop_treck_1796357463636.jpg',
      imageAlt: 'Isometric studio display showing translucent price trend analytics cards',
    },
    {
      id: 'apex-os',
      index: '05',
      category: 'company',
      categoryLabel: 'Company Management Platform',
      title: 'Apex OS',
      summary:
        'A centralized platform for managing company finances, employees, projects, applications, and business analytics.',
      details:
        'Apex OS is conceived as an integrated internal operating environment connecting financial tracking, team coordination, project execution, application oversight, and clear operational analytics in one workspace.',
      focusAreas: [
        'Unified visibility across finances, people, and projects',
        'Application portfolio tracking in a single workspace',
        'Decision-ready business analytics without fragmented tools',
      ],
      attributes: ['Finances', 'Projects', 'Business analytics'],
      image: './assets/images/venture_apex_os_1796357463913.jpg',
      imageAlt: 'Sleek dark-mode operational analytics and financial grids on hardware display',
    },
  ];

  const SUN_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>';
  const MOON_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>';
  const CHECK_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
  const ARROW_SVG =
    '<svg class="venture-row-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"></path></svg>';

  const STORAGE_KEY = 'portfolio-theme';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Theme Management
  function applyTheme(theme) {
    const root = document.documentElement;
    const isDark = theme === 'dark';
    root.classList.toggle('dark', isDark);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#110e0e' : '#fafafa');
    }

    const btn = document.getElementById('theme-toggle');
    const icon = document.getElementById('theme-toggle-icon');
    const label = document.getElementById('theme-toggle-label');
    if (btn && icon && label) {
      btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      icon.innerHTML = isDark ? SUN_SVG : MOON_SVG;
      label.textContent = isDark ? 'Light mode' : 'Dark mode';
    }

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage restrictions
    }
  }

  function initTheme() {
    let initial = 'dark';
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        initial = saved;
      }
    } catch {
      // Ignore storage restrictions
    }
    applyTheme(initial);

    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
        applyTheme(next);
      });
    }
  }

  // 2. Scroll Progress Bar
  function initScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;

    let ticking = false;
    const update = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      {passive: true},
    );
    update();
  }

  // 3. Typewriter Tagline
  function initTypewriter() {
    const el = document.getElementById('typewriter-text');
    if (!el) return;
    const fullText = 'Think Beyond. Build Bigger.';
    if (prefersReducedMotion) {
      el.textContent = fullText;
      return;
    }

    el.textContent = '';
    let idx = 0;
    const timer = window.setInterval(() => {
      idx += 1;
      el.textContent = fullText.slice(0, idx);
      if (idx >= fullText.length) {
        window.clearInterval(timer);
      }
    }, 45);
  }

  // 4. Mobile Menu
  function initMobileMenu() {
    const toggle = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-nav');
    if (!toggle || !drawer) return;

    const menuIcon = toggle.querySelector('.menu-icon');
    const closeIcon = toggle.querySelector('.close-icon');

    const setOpen = (open) => {
      drawer.classList.toggle('hidden', !open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      if (menuIcon && closeIcon) {
        menuIcon.classList.toggle('hidden', open);
        closeIcon.classList.toggle('hidden', !open);
      }
    };

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    drawer.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', () => setOpen(false));
    });
  }

  // 5. Scroll Reveal Animations
  function initScrollReveal() {
    const nodes = document.querySelectorAll('.reveal-on-scroll');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }

    document.documentElement.classList.add('js-reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {threshold: 0.08, rootMargin: '0px 0px -20px 0px'},
    );

    nodes.forEach((n) => observer.observe(n));
  }

  // 6. Ventures Interactive Spotlight & Modal
  function initVentures() {
    let activeFilter = 'all';
    let activeId = VENTURES[0].id;

    const filterBtns = document.querySelectorAll('[data-filter]');
    const indexList = document.getElementById('venture-index-list');
    const countLabel = document.getElementById('venture-count-label');
    const prevBtn = document.getElementById('venture-prev');
    const nextBtn = document.getElementById('venture-next');
    const openModalBtn = document.getElementById('open-spotlight-modal');

    const spotlightImg = document.getElementById('spotlight-image');
    const spotlightFallback = document.getElementById('spotlight-fallback');
    const spotlightFallbackTitle = document.getElementById('spotlight-fallback-title');
    const spotlightFallbackCat = document.getElementById('spotlight-fallback-cat');
    const spotlightCounter = document.getElementById('spotlight-counter');
    const spotlightKicker = document.getElementById('spotlight-kicker');
    const spotlightTitle = document.getElementById('spotlight-title');
    const spotlightSummary = document.getElementById('spotlight-summary');
    const spotlightDetails = document.getElementById('spotlight-details');
    const spotlightAttrs = document.getElementById('spotlight-attrs');

    const getVisible = () =>
      activeFilter === 'all' ? VENTURES : VENTURES.filter((v) => v.category === activeFilter);

    const render = () => {
      const visible = getVisible();
      if (!visible.some((v) => v.id === activeId) && visible[0]) {
        activeId = visible[0].id;
      }
      const activeIdx = Math.max(
        0,
        visible.findIndex((v) => v.id === activeId),
      );
      const current = visible[activeIdx] || visible[0];
      if (!current) return;

      if (countLabel) {
        countLabel.textContent = `${String(visible.length).padStart(2, '0')} ${visible.length === 1 ? 'Project' : 'Projects'}`;
      }

      if (spotlightCounter) {
        spotlightCounter.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(visible.length).padStart(2, '0')}`;
      }

      if (spotlightImg && spotlightImg instanceof HTMLImageElement) {
        spotlightImg.classList.add('switching');
        window.setTimeout(() => {
          spotlightImg.src = current.image;
          spotlightImg.alt = current.imageAlt;
          spotlightImg.classList.remove('hidden');
          if (spotlightFallback) spotlightFallback.classList.add('hidden');
          spotlightImg.classList.remove('switching');
        }, 120);

        spotlightImg.onerror = () => {
          spotlightImg.classList.add('hidden');
          if (spotlightFallback) spotlightFallback.classList.remove('hidden');
          if (spotlightFallbackTitle) spotlightFallbackTitle.textContent = current.title;
          if (spotlightFallbackCat) spotlightFallbackCat.textContent = current.categoryLabel;
        };
      }

      if (spotlightKicker) {
        spotlightKicker.textContent = `${current.index} · ${current.categoryLabel}`;
      }
      if (spotlightTitle) spotlightTitle.textContent = current.title;
      if (spotlightSummary) spotlightSummary.textContent = current.summary;
      if (spotlightDetails) spotlightDetails.textContent = current.details;
      if (spotlightAttrs) spotlightAttrs.textContent = current.attributes.join(' · ');

      if (prevBtn && nextBtn) {
        const hideArrows = visible.length <= 1;
        prevBtn.classList.toggle('hidden', hideArrows);
        nextBtn.classList.toggle('hidden', hideArrows);
      }

      if (indexList) {
        indexList.innerHTML = '';
        visible.forEach((v) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `venture-row-btn${v.id === current.id ? ' active' : ''}`;
          btn.innerHTML = `
            <div class="venture-thumb">
              <img src="${v.image}" alt="" aria-hidden="true" referrerpolicy="no-referrer" />
            </div>
            <div class="venture-row-meta">
              <span class="venture-row-kicker tabular-nums">${v.index} · ${v.categoryLabel}</span>
              <span class="venture-row-title">${v.title}</span>
              <span class="venture-row-summary">${v.summary}</span>
            </div>
            ${ARROW_SVG}
          `;
          btn.addEventListener('click', () => {
            activeId = v.id;
            render();
          });
          indexList.appendChild(btn);
        });
      }
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextFilter = btn.getAttribute('data-filter') || 'all';
        activeFilter = nextFilter;
        filterBtns.forEach((b) => {
          const selected = b === btn;
          b.classList.toggle('active', selected);
          b.setAttribute('aria-selected', String(selected));
        });
        render();
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const visible = getVisible();
        if (visible.length <= 1) return;
        const idx = visible.findIndex((v) => v.id === activeId);
        const nextIdx = (idx - 1 + visible.length) % visible.length;
        activeId = visible[nextIdx].id;
        render();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const visible = getVisible();
        if (visible.length <= 1) return;
        const idx = visible.findIndex((v) => v.id === activeId);
        const nextIdx = (idx + 1) % visible.length;
        activeId = visible[nextIdx].id;
        render();
      });
    }

    // Venture Brief Modal
    const modal = document.getElementById('venture-modal');
    const closeBtn = document.getElementById('close-venture-modal');
    const ctaBtn = document.getElementById('venture-modal-cta');
    const modalKicker = document.getElementById('venture-modal-kicker');
    const modalTitle = document.getElementById('venture-modal-title');
    const modalImg = document.getElementById('venture-modal-img');
    const modalSummary = document.getElementById('venture-modal-summary');
    const modalDetails = document.getElementById('venture-modal-details');
    const modalFocus = document.getElementById('venture-modal-focus');
    const modalAttrs = document.getElementById('venture-modal-attrs');

    const closeModal = () => {
      if (modal) modal.classList.add('hidden');
    };

    const openModal = (venture) => {
      if (!modal) return;
      if (modalKicker) modalKicker.textContent = `${venture.index} · ${venture.categoryLabel}`;
      if (modalTitle) modalTitle.textContent = venture.title;
      if (modalImg && modalImg instanceof HTMLImageElement) {
        modalImg.src = venture.image;
        modalImg.alt = venture.imageAlt;
      }
      if (modalSummary) modalSummary.textContent = venture.summary;
      if (modalDetails) modalDetails.textContent = venture.details;
      if (modalFocus) {
        modalFocus.innerHTML = venture.focusAreas
          .map((area) => `<li><span class="dash" aria-hidden="true">—</span><span>${area}</span></li>`)
          .join('');
      }
      if (modalAttrs) modalAttrs.textContent = venture.attributes.join(' · ');
      modal.classList.remove('hidden');
    };

    if (openModalBtn) {
      openModalBtn.addEventListener('click', () => {
        const current = VENTURES.find((v) => v.id === activeId) || VENTURES[0];
        openModal(current);
      });
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (ctaBtn) ctaBtn.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });

    render();
  }

  // 7. Connect Hub (Mode Switch, Copy Buttons, Direct Message)
  function initConnectHub() {
    const modeButtons = document.querySelectorAll('[data-connect-mode]');
    const hubPanel = document.getElementById('connect-hub-panel');
    const msgPanel = document.getElementById('connect-message-panel');

    const setMode = (mode) => {
      const showHub = mode === 'hub';
      if (hubPanel) hubPanel.classList.toggle('hidden', !showHub);
      if (msgPanel) msgPanel.classList.toggle('hidden', showHub);

      modeButtons.forEach((btn) => {
        if (!btn.hasAttribute('role')) return;
        const active = btn.getAttribute('data-connect-mode') === mode;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });
    };

    modeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-connect-mode') || 'hub';
        setMode(mode);
      });
    });

    // Copy buttons
    document.querySelectorAll('[data-copy-value]').forEach((btn) => {
      const originalHtml = btn.innerHTML;
      btn.addEventListener('click', async () => {
        const val = btn.getAttribute('data-copy-value') || '';
        const copiedLabel = btn.getAttribute('data-copied-label');
        try {
          await navigator.clipboard.writeText(val);
          if (copiedLabel) {
            btn.innerHTML = `${CHECK_SVG}<span class="copy-btn-text" style="color:var(--primary)">${copiedLabel}</span>`;
          } else {
            btn.innerHTML = `<span style="color:var(--primary);display:inline-flex;width:0.95rem;height:0.95rem">${CHECK_SVG}</span>`;
          }
          window.setTimeout(() => {
            btn.innerHTML = originalHtml;
          }, 2000);
        } catch {
          // Ignore clipboard unavailability
        }
      });
    });

    // Email Composer Form
    const form = document.getElementById('connect-message-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameEl = document.getElementById('connect-name');
        const subjEl = document.getElementById('connect-subject');
        const msgEl = document.getElementById('connect-message');

        const senderName = nameEl instanceof HTMLInputElement ? nameEl.value.trim() : '';
        const subject = subjEl instanceof HTMLInputElement ? subjEl.value.trim() : '';
        const message = msgEl instanceof HTMLTextAreaElement ? msgEl.value.trim() : '';

        const mailSubject = encodeURIComponent(
          subject || `Portfolio Inquiry${senderName ? ` from ${senderName}` : ''}`,
        );
        const mailBody = encodeURIComponent(
          `${senderName ? `From: ${senderName}\n\n` : ''}${message}`,
        );
        window.location.href = `mailto:huamagainrupesh@gmail.com?subject=${mailSubject}&body=${mailBody}`;
      });
    }
  }

  // 8. Printable CV Modal
  function initCvModal() {
    const modal = document.getElementById('cv-modal');
    const closeBtn = document.getElementById('close-cv-modal');
    const printBtn = document.getElementById('print-cv-btn');
    const list = document.getElementById('cv-ventures-list');

    if (list) {
      list.innerHTML = VENTURES.map(
        (v) => `
          <div class="cv-venture-item">
            <div class="cv-venture-head">
              <h4>${v.title}</h4>
              <span>${v.categoryLabel}</span>
            </div>
            <p>${v.summary}</p>
          </div>
        `,
      ).join('');
    }

    const openCv = () => {
      if (modal) modal.classList.remove('hidden');
    };
    const closeCv = () => {
      if (modal) modal.classList.add('hidden');
    };

    document.querySelectorAll('[data-open-cv]').forEach((btn) => {
      btn.addEventListener('click', openCv);
    });

    if (closeBtn) closeBtn.addEventListener('click', closeCv);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeCv();
      });
    }

    if (printBtn) {
      printBtn.addEventListener('click', () => {
        document.body.classList.add('printing-cv');
        window.print();
        window.setTimeout(() => {
          document.body.classList.remove('printing-cv');
        }, 500);
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeCv();
    });
  }

  // 9. Footer Year
  function initFooterYear() {
    const yearEl = document.getElementById('footer-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function initAll() {
    initTheme();
    initScrollProgress();
    initTypewriter();
    initMobileMenu();
    initScrollReveal();
    initVentures();
    initConnectHub();
    initCvModal();
    initFooterYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
