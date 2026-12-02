/* ==========================================================================
   LUMEN REEL STUDIO | 光幀製片廠 — Interactive Cinema Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('cinemaHeader');
  const drawer = document.getElementById('cinemaDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const drawerToggle = document.getElementById('drawerToggle');
  const drawerClose = document.getElementById('drawerClose');
  const backToTop = document.getElementById('backToTop');

  // 1. Header Scroll State & Floating Back-to-Top
  const handleScroll = () => {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
    }
    if (backToTop) {
      backToTop.classList.toggle('is-visible', y > 420);
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 2. Right Cinema Drawer
  const openDrawer = () => {
    if (!drawer || !backdrop) return;
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (drawerToggle) drawerToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    if (!drawer || !backdrop) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (drawerToggle) drawerToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  if (drawerToggle) drawerToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  // 3. 2.39:1 Widescreen Showreel Switcher (index.html)
  const reelTabs = document.querySelectorAll('.reel-tab[data-reel-img]');
  const heroImg = document.getElementById('showreelHeroImg');
  const heroTitle = document.getElementById('showreelHeroTitle');
  const heroSub = document.getElementById('showreelHeroSub');
  const heroTc = document.getElementById('showreelTimecode');

  if (reelTabs.length && heroImg) {
    reelTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        reelTabs.forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');

        const nextImg = tab.getAttribute('data-reel-img');
        const nextAlt = tab.getAttribute('data-reel-alt');
        const nextTitle = tab.getAttribute('data-reel-title');
        const nextSub = tab.getAttribute('data-reel-sub');
        const nextTc = tab.getAttribute('data-reel-tc');

        if (nextImg) heroImg.src = nextImg;
        if (nextAlt) heroImg.alt = nextAlt;
        if (nextTitle && heroTitle) heroTitle.innerHTML = nextTitle;
        if (nextSub && heroSub) heroSub.textContent = nextSub;
        if (nextTc && heroTc) heroTc.textContent = nextTc;
      });
    });
  }

  // 4. Production Pipeline Horizontal Accordion
  const pipelinePanels = document.querySelectorAll('.pipeline-panel');
  if (pipelinePanels.length) {
    pipelinePanels.forEach((panel) => {
      panel.addEventListener('click', () => {
        pipelinePanels.forEach((p) => p.classList.remove('is-active'));
        panel.classList.add('is-active');
      });
      panel.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pipelinePanels.forEach((p) => p.classList.remove('is-active'));
          panel.classList.add('is-active');
        }
      });
    });
  }

  // 5. Masonry Film Wall Category Filter (portfolio.html)
  const filterPills = document.querySelectorAll('.filter-pill[data-filter]');
  const masonryItems = document.querySelectorAll('.masonry-item[data-category]');

  if (filterPills.length && masonryItems.length) {
    filterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        filterPills.forEach((p) => p.classList.remove('is-active'));
        pill.classList.add('is-active');
        const cat = pill.getAttribute('data-filter');

        masonryItems.forEach((item) => {
          const itemCat = item.getAttribute('data-category');
          if (cat === 'all' || itemCat === cat) {
            item.classList.remove('is-hidden');
          } else {
            item.classList.add('is-hidden');
          }
        });
      });
    });
  }

  // 6. FAQ Accordion (faq.html)
  const faqItems = document.querySelectorAll('.faq-item');
  if (faqItems.length) {
    faqItems.forEach((item) => {
      const btn = item.querySelector('.faq-trigger');
      if (!btn) return;
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');
        faqItems.forEach((i) => {
          i.classList.remove('is-open');
          const b = i.querySelector('.faq-trigger');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  // 7. Booking & Contact Form Simulated Submission
  const cinemaForms = document.querySelectorAll('.js-cinema-form');
  cinemaForms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const feedback = form.querySelector('.form-feedback');
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = '製片組建檔中...';
      }
      setTimeout(() => {
        if (feedback) {
          feedback.classList.add('is-visible');
        }
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = submitBtn.getAttribute('data-default-label') || '送出製作需求';
        }
        form.reset();
      }, 450);
    });
  });
});
