/**
 * AEGIS CORE｜曜盾資安戰情中心 (T002)
 * Main interactive scripts: Mobile Drawer, FAQ Accordion, Category Filters,
 * Simulated Form Submissions, and Live SOC Telemetry Feed Counter.
 */
(function () {
  'use strict';

  // 1. Mobile Navigation Drawer
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  const backdrop = document.querySelector('[data-drawer-backdrop]');
  const drawerClose = document.querySelector('[data-drawer-close]');

  function setDrawerState(isOpen) {
    if (!drawer || !backdrop) return;
    drawer.classList.toggle('open', isOpen);
    backdrop.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => setDrawerState(true));
  }
  if (drawerClose) {
    drawerClose.addEventListener('click', () => setDrawerState(false));
  }
  if (backdrop) {
    backdrop.addEventListener('click', () => setDrawerState(false));
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setDrawerState(false);
  });

  // 2. FAQ Accordion
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      if (!item) return;
      const willOpen = !item.classList.contains('open');
      item.classList.toggle('open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
      const icon = trigger.querySelector('.faq-icon');
      if (icon) icon.textContent = willOpen ? '−' : '+';
    });
  });

  // 3. Portfolio / Blog Category Filter
  const filterBtns = document.querySelectorAll('[data-filter-btn]');
  const filterCards = document.querySelectorAll('[data-category]');
  if (filterBtns.length && filterCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-filter-btn');
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        filterCards.forEach((card) => {
          const cat = card.getAttribute('data-category');
          card.style.display = target === 'all' || cat === target ? '' : 'none';
        });
      });
    });
  }

  // 4. Simulated Form Submission (Booking & Contact)
  const demoForms = document.querySelectorAll('[data-demo-form]');
  demoForms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const feedback = form.querySelector('.form-feedback');
      const refId = 'AEGIS-' + Math.floor(100000 + Math.random() * 900000);
      if (feedback) {
        feedback.innerHTML =
          '<strong>已建立資安受理工單（模擬送出）</strong>｜工單編號：<span class="mono">' +
          refId +
          '</span>。SOC 值班資安架構師將於 2 個工作小時內透過企業加密信箱與您聯繫。';
        feedback.classList.add('show');
      }
      form.reset();
    });
  });

  // 5. Subtle Telemetry Counter Update on HUD
  const blockedEl = document.querySelector('[data-telemetry-blocked]');
  if (blockedEl) {
    let count = 14829;
    setInterval(() => {
      count += Math.floor(Math.random() * 3) + 1;
      blockedEl.textContent = count.toLocaleString('en-US');
    }, 3500);
  }
})();
