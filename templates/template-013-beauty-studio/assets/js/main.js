/**
 * T013 Beauty Studio — 柔光肌研室 LUMIÈRE SKIN
 * Interactive behaviors: mobile drawer, FAQ accordion, smooth scroll, demo form submission.
 */

(function () {
  'use strict';

  // 1. Mobile Slide-Over Drawer
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  const backdrop = document.querySelector('[data-drawer-backdrop]');
  const drawerClose = document.querySelector('[data-drawer-close]');

  function openDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', openDrawer);
  }
  if (drawerClose) {
    drawerClose.addEventListener('click', closeDrawer);
  }
  if (backdrop) {
    backdrop.addEventListener('click', closeDrawer);
  }
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeDrawer();
    }
  });

  // 2. FAQ Accordion
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      const item = trigger.closest('.faq-item');
      const panel = item ? item.querySelector('.faq-panel') : null;
      if (!item || !panel) return;

      const isOpen = item.classList.contains('is-open');
      // Close other open items in the same list for clean reading rhythm
      const list = item.closest('.faq-list');
      if (list) {
        list.querySelectorAll('.faq-item.is-open').forEach(function (openItem) {
          if (openItem !== item) {
            openItem.classList.remove('is-open');
            const openBtn = openItem.querySelector('.faq-trigger');
            const openPanel = openItem.querySelector('.faq-panel');
            if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
            if (openPanel) openPanel.style.maxHeight = null;
          }
        });
      }

      if (isOpen) {
        item.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
        panel.style.maxHeight = null;
      } else {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  // 3. Smooth Scroll for In-Page Anchors
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (event) {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        event.preventDefault();
        closeDrawer();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // 4. Demo Booking & Contact Form Submission (No Real Backend)
  const demoForms = document.querySelectorAll('[data-demo-form]');
  demoForms.forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const feedback = form.querySelector('.form-feedback');
      const nameInput = form.querySelector('[name="name"]');
      const clientName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : '貴賓';

      if (feedback) {
        const mode = form.getAttribute('data-demo-form');
        if (mode === 'booking') {
          feedback.textContent =
            '已收到 ' + clientName + ' 的預約諮詢申請！此為靜態展示表單，實際上線後將串接 LINE 官方帳號與預約系統確認時段。';
        } else {
          feedback.textContent =
            '感謝 ' + clientName + ' 的來信！我們已記錄您的諮詢內容（此為展示用假送出，正式交付可串接信箱或表單 API）。';
        }
        feedback.classList.add('is-visible');
      }
      form.reset();
    });
  });
})();
