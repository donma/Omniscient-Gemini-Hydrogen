/* ==========================================================================
   APEX MOTORE 銳峰御車 — Interactive Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const backToTop = document.querySelector('.back-to-top');

  // Scroll state for sticky metallic bar and back-to-top button
  const handleScroll = () => {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('scrolled', y > 24);
    }
    if (backToTop) {
      backToTop.classList.toggle('visible', y > 360);
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Right Mobile Drawer
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const drawer = document.querySelector('.mobile-drawer');
  const backdrop = document.querySelector('.drawer-backdrop');
  const closeBtn = document.querySelector('.drawer-close');

  const setDrawerOpen = (isOpen) => {
    if (!drawer || !backdrop) return;
    drawer.classList.toggle('open', isOpen);
    backdrop.classList.toggle('open', isOpen);
    drawer.setAttribute('aria-hidden', String(!isOpen));
    if (menuBtn) menuBtn.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  if (menuBtn) menuBtn.addEventListener('click', () => setDrawerOpen(true));
  if (closeBtn) closeBtn.addEventListener('click', () => setDrawerOpen(false));
  if (backdrop) backdrop.addEventListener('click', () => setDrawerOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setDrawerOpen(false);
  });

  // Fleet Catalog Filter (by powertrain/category + keyword search)
  const filterPills = document.querySelectorAll('.filter-pill');
  const vehicleCards = document.querySelectorAll('.vehicle-card[data-category]');
  const filterCountEl = document.querySelector('.filter-count');
  const topSearchForm = document.querySelector('.top-spec-search');
  const topSearchInput = topSearchForm ? topSearchForm.querySelector('input') : null;

  let activeCategory = 'all';
  let activeQuery = '';

  const applyFleetFilter = () => {
    if (!vehicleCards.length) return;
    let visibleCount = 0;

    vehicleCards.forEach((card) => {
      const cat = card.dataset.category || '';
      const text = (card.textContent || '').toLowerCase();
      const matchCat = activeCategory === 'all' || cat === activeCategory;
      const matchQuery = !activeQuery || text.includes(activeQuery.toLowerCase());
      const show = matchCat && matchQuery;
      card.classList.toggle('is-hidden', !show);
      if (show) visibleCount += 1;
    });

    if (filterCountEl) {
      filterCountEl.textContent = `顯示 ${visibleCount} 部認證旗艦車款`;
    }
  };

  if (filterPills.length && vehicleCards.length) {
    filterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        filterPills.forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        activeCategory = pill.dataset.filter || 'all';
        applyFleetFilter();
      });
    });
  }

  // Top metallic bar spec search
  if (topSearchForm && topSearchInput) {
    const params = new URLSearchParams(window.location.search);
    const initialQ = params.get('q');
    if (initialQ && vehicleCards.length) {
      topSearchInput.value = initialQ;
      activeQuery = initialQ.trim();
      applyFleetFilter();
    }

    topSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = topSearchInput.value.trim();
      if (vehicleCards.length) {
        activeQuery = q;
        applyFleetFilter();
        const catalog = document.getElementById('fleet-catalog');
        if (catalog) catalog.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = q ? `services.html?q=${encodeURIComponent(q)}#fleet-catalog` : 'services.html#fleet-catalog';
      }
    });
  }

  // FAQ Accordion
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.contains('open');
      item.classList.toggle('open', !isOpen);
      trigger.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  // Simulated Form Submission (Booking & Contact)
  const forms = document.querySelectorAll('form[data-demo-form]');
  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const feedback = form.querySelector('.form-feedback');
      const nameInput = form.querySelector('input[name="name"]');
      const nameVal = nameInput ? nameInput.value.trim() : '貴賓';
      if (feedback) {
        feedback.textContent = `感謝 ${nameVal} 的預約與洽詢！APEX MOTORE 專屬車庫顧問將於 2 小時內與您聯繫確認細節。（此為靜態展示表單，無實際送出後端資料）`;
        feedback.classList.add('visible');
      }
      form.reset();
    });
  });
});
