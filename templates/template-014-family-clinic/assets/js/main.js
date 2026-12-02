/**
 * T014 Family Clinic — 安康家庭醫學診所
 * Main Interactive Behaviors (Drawer, FAQ Accordion, Demo Form Submission, Filter Tabs)
 */
(function () {
  'use strict';

  // 1. Mobile Right Drawer
  const menuToggle = document.querySelector('[data-drawer-open]');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const closeBtn = document.querySelector('[data-drawer-close]');

  function openDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.focus();
    }
    document.body.style.overflow = '';
  }

  if (menuToggle) menuToggle.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  // 2. FAQ Accordion
  const faqButtons = document.querySelectorAll('.faq-question');
  faqButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const targetId = btn.getAttribute('aria-controls');
      const answer = targetId ? document.getElementById(targetId) : null;

      btn.setAttribute('aria-expanded', String(!expanded));
      if (answer) {
        answer.hidden = expanded;
      }
    });
  });

  // 3. Demo Form Submission (Online Booking & Contact)
  const demoForms = document.querySelectorAll('[data-demo-form]');
  demoForms.forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const feedback = form.querySelector('.form-feedback');
      const nameInput = form.querySelector('[name="patient_name"], [name="contact_name"]');
      const userName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : '貴賓';

      if (feedback) {
        feedback.hidden = false;
        feedback.textContent =
          '已收到 ' +
          userName +
          ' 的登記資料（靜態展示模式：實際看診預約請來電 02-2715-8820 或加入官方 LINE @ankangclinic 確認診號）。';
        feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      form.reset();
    });
  });

  // 4. Category Filter Buttons (Reviews / Blog)
  const filterGroups = document.querySelectorAll('[data-filter-group]');
  filterGroups.forEach(function (group) {
    const buttons = group.querySelectorAll('[data-filter]');
    const targetSelector = group.getAttribute('data-filter-group');
    const items = document.querySelectorAll(targetSelector + ' [data-category]');

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.getAttribute('data-filter');
        buttons.forEach(function (b) {
          b.classList.remove('btn--primary');
          b.classList.add('btn--outline');
        });
        btn.classList.remove('btn--outline');
        btn.classList.add('btn--primary');

        items.forEach(function (item) {
          const cat = item.getAttribute('data-category');
          if (filter === 'all' || cat === filter) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  });
})();
