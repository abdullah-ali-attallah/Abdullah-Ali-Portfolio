(() => {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const header = document.getElementById('navbar');
  const yearEl = document.getElementById('year');
  const backToTopBtn = document.getElementById('back-to-top');
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const toastEl = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');

  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  const navLinks = [...document.querySelectorAll('.primary-nav a[href^="#"]')];
  const trackedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  const darkHeaderSections = [
    ...document.querySelectorAll('[data-header-theme="dark"]'),
  ];

  // Dynamic Copyright Year
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Toast Notification
  let toastTimeout;
  function showToast(message) {
    if (!toastEl || !toastMsg) return;
    toastMsg.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2800);
  }

  // Mobile Drawer Control
  function setMobileMenu(isOpen) {
    if (!mobileToggle || !mobileDrawer) return;
    mobileToggle.classList.toggle('open', isOpen);
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.classList.toggle('open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    if (header) header.classList.toggle('drawer-open', isOpen);
    document.body.classList.toggle('no-scroll', isOpen);
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const open = !mobileDrawer.classList.contains('open');
      setMobileMenu(open);
    });

    mobileDrawer.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });
  }

  // One-Click Copy Email (Click & Keyboard)
  async function handleCopyEmail(trigger) {
    const email = trigger.getAttribute('data-email');
    if (!email) return;

    const cue = trigger.querySelector('.copy-cue, .email-copy-tag');
    const prevLabel = cue ? cue.textContent : '';

    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied: ${email}`);
      if (cue) {
        cue.textContent = 'COPIED ✓';
        setTimeout(() => {
          cue.textContent = prevLabel;
        }, 1800);
      }
    } catch {
      showToast(`Email: ${email}`);
    }
  }

  document.querySelectorAll('.copy-email-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => handleCopyEmail(trigger));
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleCopyEmail(trigger);
      }
    });
  });

  // Clean Text Selection Copy
  document.addEventListener('copy', (event) => {
    const activeEl = document.activeElement;
    if (
      activeEl &&
      (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA')
    ) {
      return;
    }

    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) return;

    const cleanText = selection
      .toString()
      .replace(/^\s*#{1,6}\s*/gm, '')
      .trim();

    if (cleanText && event.clipboardData) {
      event.clipboardData.setData('text/plain', cleanText);
      event.preventDefault();
    }
  });

  // Project Data (Preserved from portfolio & CV)
  const PROJECT_ORDER = [
    'meta-tagger',
    'cp-club',
    'portfolio',
    'hotel',
    'network',
    'library',
  ];

  const PROJECT_DATA = {
    'meta-tagger': {
      index: '01',
      category: 'JAVA & AI INTEGRATION • 2026',
      title: 'Smart Meta Tagger',
      desc: 'Developed a Java-based application that integrates AI APIs to analyze uploaded images and videos, automatically generating descriptions and metadata tags.',
      highlights: [
        'Integrated AI REST APIs for automated visual content analysis and tagging.',
        'Built SQLite database connectivity to manage user registration and authentication.',
        'Implemented secure logging and searchable history of generated media metadata.',
      ],
      tags: ['Java', 'REST API', 'SQLite', 'AI Models'],
    },
    'cp-club': {
      index: '02',
      category: 'FULL-STACK WEB • 2026',
      title: 'CP Club Website',
      desc: 'Built a dynamic website for the Competitive Programming Club to showcase events, resources, and announcements.',
      highlights: [
        'Developed PHP backend processing for dynamic event and announcement management.',
        'Crafted a responsive modern interface using HTML, CSS, and JavaScript.',
        'Organized training resources and contest updates for student members.',
      ],
      tags: ['PHP', 'JavaScript', 'HTML', 'CSS'],
    },
    portfolio: {
      index: '03',
      category: 'FRONT-END ARCHITECTURE • 2026',
      title: 'Personal Portfolio Website',
      desc: 'Designed and developed a responsive personal portfolio website to showcase software engineering projects, technical skills, and achievements.',
      highlights: [
        'Warm editorial monograph design with interactive slide-over project dossiers.',
        'Responsive layout engineered for seamless viewing across mobile and desktop.',
        'Integrated contact workflow and downloadable CV access.',
      ],
      tags: ['HTML', 'CSS', 'JavaScript'],
    },
    hotel: {
      index: '04',
      category: 'RELATIONAL DATABASE DESIGN • 2025',
      title: 'Hotel Management System Database',
      desc: 'Designed a comprehensive Entity-Relationship Diagram (ERD) and relational database system modeling full hotel operations.',
      highlights: [
        'Modeled entities including guests, rooms, reservations, payments, and employee shifts.',
        'Implemented SQL scripts featuring table creation, constraints, and data updates.',
        'Wrote complex analytical JOIN queries for reporting and reservation tracking.',
      ],
      tags: ['SQL', 'ERD Design', 'Relational Databases'],
    },
    network: {
      index: '05',
      category: 'NETWORK ARCHITECTURE • 2025',
      title: 'Enterprise Network Architecture Simulation',
      desc: 'Simulated a multi-branch corporate network topology linking regional locations using Cisco Packet Tracer.',
      highlights: [
        'Configured ISR4331 routers to interconnect multiple regional branch offices.',
        'Deployed DNS, DHCP, and wireless access points across network segments.',
        'Performed full ICMP routing validation for reliable cross-branch packet transfer.',
      ],
      tags: ['Cisco Packet Tracer', 'ISR4331 Routers', 'DNS / DHCP', 'ICMP'],
    },
    library: {
      index: '06',
      category: 'SYSTEMS PROGRAMMING • 2024',
      title: 'Library Management System',
      desc: 'Developed a library management system in C to handle books, users, and borrowing operations.',
      highlights: [
        'Engineered efficient data handling structures for book catalogs and user records.',
        'Implemented fast search functionality across book titles and IDs.',
        'Managed borrowing and return workflows with persistent record storage.',
      ],
      tags: ['C', 'Data Structures', 'File Handling'],
    },
  };

  // Project Year Filter Tabs
  const filterTabs = [...document.querySelectorAll('.filter-tab')];
  const archiveRows = [...document.querySelectorAll('.archive-row')];

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetYear = tab.getAttribute('data-filter');
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      archiveRows.forEach((row) => {
        const matches =
          targetYear === 'all' || row.getAttribute('data-year') === targetYear;
        row.classList.toggle('is-hidden', !matches);
        if (matches) {
          row.classList.add('visible');
        }
      });
    });
  });

  // Slide-Over Project Dossier Drawer
  const projectModal = document.getElementById('project-modal');
  const closeProjectModalBtn = document.getElementById('close-project-modal');
  const drawerPrevBtn = document.getElementById('drawer-prev');
  const drawerNextBtn = document.getElementById('drawer-next');
  let activeProjectIndex = 0;

  function renderProjectDrawer(key) {
    const data = PROJECT_DATA[key];
    if (!data || !projectModal) return;

    activeProjectIndex = PROJECT_ORDER.indexOf(key);
    document.getElementById('modal-category').textContent = data.category;
    document.getElementById('modal-index').textContent = data.index;
    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-desc').textContent = data.desc;
    document.getElementById('drawer-counter').textContent = `${
      data.index
    } / 0${PROJECT_ORDER.length}`;

    const listEl = document.getElementById('modal-list');
    listEl.innerHTML = data.highlights
      .map((item) => `<li>${item}</li>`)
      .join('');

    const tagsEl = document.getElementById('modal-tags');
    tagsEl.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join('');
  }

  function openProjectDrawer(key) {
    if (!projectModal) return;
    renderProjectDrawer(key);
    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }

  function closeProjectDrawer() {
    if (!projectModal) return;
    projectModal.classList.remove('open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  }

  archiveRows.forEach((row) => {
    const key = row.getAttribute('data-project');
    row.addEventListener('click', () => openProjectDrawer(key));
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectDrawer(key);
      }
    });
  });

  if (closeProjectModalBtn && projectModal) {
    closeProjectModalBtn.addEventListener('click', closeProjectDrawer);
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectDrawer();
    });
  }

  if (drawerPrevBtn) {
    drawerPrevBtn.addEventListener('click', () => {
      const nextIdx =
        (activeProjectIndex - 1 + PROJECT_ORDER.length) % PROJECT_ORDER.length;
      renderProjectDrawer(PROJECT_ORDER[nextIdx]);
    });
  }

  if (drawerNextBtn) {
    drawerNextBtn.addEventListener('click', () => {
      const nextIdx = (activeProjectIndex + 1) % PROJECT_ORDER.length;
      renderProjectDrawer(PROJECT_ORDER[nextIdx]);
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectDrawer();
      setMobileMenu(false);
    }
    if (projectModal?.classList.contains('open')) {
      if (e.key === 'ArrowRight') {
        const nextIdx = (activeProjectIndex + 1) % PROJECT_ORDER.length;
        renderProjectDrawer(PROJECT_ORDER[nextIdx]);
      } else if (e.key === 'ArrowLeft') {
        const prevIdx =
          (activeProjectIndex - 1 + PROJECT_ORDER.length) %
          PROJECT_ORDER.length;
        renderProjectDrawer(PROJECT_ORDER[prevIdx]);
      }
    }
  });

  // Formspree Async Submission
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const submitButton = contactForm.querySelector('button[type="submit"]');
      const originalHTML = submitButton.innerHTML;

      submitButton.disabled = true;
      submitButton.innerHTML = '<span>Sending...</span>';
      formStatus.textContent = 'Sending your message...';

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) throw new Error('Message could not be sent.');

        contactForm.reset();
        formStatus.textContent =
          'Thanks! Your message has been sent successfully.';
        showToast('Message sent successfully');
      } catch (error) {
        formStatus.textContent =
          error.message || 'Connection error. Please try again.';
      } finally {
        submitButton.disabled = false;
        submitButton.innerHTML = originalHTML;
      }
    });
  }

  // Smooth Anchor Navigation
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (event) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    });
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  // 60fps Scroll Loop: Active Nav, Dark-Section Header Inversion & Subtle Portrait Parallax
  const parallaxMediaNodes = [
    ...document.querySelectorAll('[data-parallax-media]'),
  ];

  let ticking = false;

  function updateScrollFrame() {
    ticking = false;
    const scrollY = window.scrollY;
    const vh = window.innerHeight;

    // Header scrolled state & dynamic dark/light theme detection
    if (header) {
      header.classList.toggle('scrolled', scrollY > 24);
      const probeY = header.offsetHeight + 4;
      const overDark = darkHeaderSections.some((sec) => {
        const rect = sec.getBoundingClientRect();
        return rect.top <= probeY && rect.bottom > probeY;
      });
      header.classList.toggle('on-dark', overDark);
    }

    // Active section indicator
    if (trackedSections.length) {
      const marker = scrollY + vh * 0.34;
      let currentSection = trackedSections[0];

      trackedSections.forEach((section) => {
        if (section.offsetTop <= marker) currentSection = section;
      });

      if (vh + scrollY >= document.documentElement.scrollHeight - 24) {
        currentSection = trackedSections[trackedSections.length - 1];
      }

      navLinks.forEach((link) => {
        const isCurrent =
          scrollY > 140 &&
          link.getAttribute('href') === `#${currentSection.id}`;
        link.classList.toggle('active', isCurrent);
      });
    }

    // Subtle portrait scroll parallax
    if (!prefersReducedMotion) {
      parallaxMediaNodes.forEach((frame) => {
        const rect = frame.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < vh) {
          const progress = (vh - rect.top) / (vh + rect.height) - 0.5;
          frame.style.setProperty(
            '--media-y',
            `${(progress * -24).toFixed(2)}px`
          );
        }
      });
    }
  }

  function requestScrollTick() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScrollFrame);
    }
  }

  window.addEventListener('scroll', requestScrollTick, { passive: true });
  window.addEventListener('resize', requestScrollTick, { passive: true });
  updateScrollFrame();

  // Staggered Scroll-Triggered Reveals
  const revealItems = [...document.querySelectorAll('.reveal')];
  archiveRows.forEach((row, index) => {
    row.style.transitionDelay = `${index * 0.055}s`;
  });

  if (prefersReducedMotion) {
    revealItems.forEach((el) => el.classList.add('visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            setTimeout(() => {
              entry.target.style.transitionDelay = '0s';
            }, 850);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  }
})();
