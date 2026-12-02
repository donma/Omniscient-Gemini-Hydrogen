/**
 * SUNNYFEST 陽光鄰里生活節 — Interactive Scripts (T024)
 * Handles: Left Mobile Drawer, Stage Timetable Tabs, Vendor Category Filter,
 * FAQ Accordion, and Free RSVP / Contact Form Submissions.
 */
(function () {
  'use strict';

  /* 1. Left Mobile Drawer */
  const toggleBtn = document.querySelector('[data-drawer-open]');
  const closeBtn = document.querySelector('[data-drawer-close]');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');

  function openDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.add('open');
    backdrop.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (toggleBtn) toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });

  /* 2. Stage Timetable Day Tabs */
  const dayBtns = document.querySelectorAll('[data-day-tab]');
  const dayPanels = document.querySelectorAll('[data-day-panel]');

  dayBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = btn.getAttribute('data-day-tab');
      dayBtns.forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      dayPanels.forEach(function (p) {
        p.classList.toggle('active', p.getAttribute('data-day-panel') === target);
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
    });
  });

  /* 3. Vendor / Blog Category Filter */
  const filterBtns = document.querySelectorAll('[data-filter-btn]');
  const filterItems = document.querySelectorAll('[data-filter-cat]');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const cat = btn.getAttribute('data-filter-btn');
      filterBtns.forEach(function (b) {
        b.classList.remove('active');
      });
      btn.classList.add('active');

      filterItems.forEach(function (item) {
        const itemCat = item.getAttribute('data-filter-cat');
        item.style.display = cat === 'all' || itemCat === cat ? '' : 'none';
      });
    });
  });

  /* 4. FAQ Accordion */
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      const icon = trigger.querySelector('.faq-icon');

      trigger.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.classList.toggle('open', !expanded);
      if (icon) icon.textContent = expanded ? '+' : '−';
    });
  });

  /* 5. Simulated Form Submission (RSVP / Contact) */
  const forms = document.querySelectorAll('[data-demo-form]');
  forms.forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const statusBox = form.querySelector('.form-status');
      const nameInput = form.querySelector('input[name="name"]');
      const userName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : '朋友';
      const msg = form.getAttribute('data-success-msg') || '已完成登記！';

      if (statusBox) {
        statusBox.textContent = userName + ' 您好，' + msg;
        statusBox.classList.add('success');
      }
      form.reset();
    });
  });
})();
