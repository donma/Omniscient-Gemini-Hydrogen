/**
 * VOLTIX 伏特力體能研所｜Main Interactive Script
 */
(function () {
  'use strict';

  // Sticky Header Scroll State
  const header = document.querySelector('.site-header');
  const backToTop = document.querySelector('.back-to-top');

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle('scrolled', y > 24);
    }
    if (backToTop) {
      backToTop.classList.toggle('visible', y > 420);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Right Mobile Drawer Menu
  const menuToggle = document.querySelector('[data-menu-open]');
  const drawer = document.querySelector('.mobile-drawer');
  const backdrop = document.querySelector('.drawer-backdrop');
  const drawerClose = document.querySelector('[data-menu-close]');

  function openDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.add('open');
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
  }

  if (menuToggle) menuToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });

  // FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;
    btn.addEventListener('click', function () {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(function (other) {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Category Filter Buttons (Portfolio / Blog / Reviews)
  const filterGroups = document.querySelectorAll('[data-filter-group]');
  filterGroups.forEach(function (group) {
    const buttons = group.querySelectorAll('[data-filter]');
    const targetSelector = group.getAttribute('data-filter-group');
    const items = document.querySelectorAll(targetSelector);

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filterVal = btn.getAttribute('data-filter');
        buttons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        items.forEach(function (card) {
          const cat = card.getAttribute('data-category');
          if (filterVal === 'all' || cat === filterVal) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  });

  // Simulated Form Submission (Booking & Contact)
  const forms = document.querySelectorAll('[data-demo-form]');
  forms.forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const feedback = form.querySelector('.form-feedback');
      const nameInput = form.querySelector('[name="name"]');
      const userName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : '學員';
      if (feedback) {
        feedback.textContent =
          '已收到「' +
          userName +
          '」的預約／諮詢資料（靜態示範模式）。正式上線後將串接 Line 官方帳號與預約系統，專任體能教練將於 2 小時內與您聯繫。';
        feedback.classList.add('show');
      }
      form.reset();
    });
  });
})();
