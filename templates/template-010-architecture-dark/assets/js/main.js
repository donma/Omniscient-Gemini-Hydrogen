/**
 * T010 Architecture Dark — Interactive Behaviors
 * Handles: Left Mobile Drawer, Case Study Index Hover Preview (01-08),
 * Portfolio Typology Filtering, FAQ Accordion, Mock Form Submissions, Back-to-Top.
 */

(function () {
  'use strict';

  /* 1. Left Mobile Navigation Drawer */
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const backdrop = document.querySelector('.drawer-backdrop');
  const drawerClose = document.querySelector('.drawer-close');

  function openDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.add('open');
    backdrop.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (menuToggle) menuToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });

  /* 2. Numbered Case Study Index (01-08) Hover & Click Preview */
  const caseRows = document.querySelectorAll('.case-row[data-title]');
  const previewImg = document.getElementById('case-preview-img');
  const previewCode = document.getElementById('case-preview-code');
  const previewYear = document.getElementById('case-preview-year');
  const previewTitle = document.getElementById('case-preview-title');
  const previewDesc = document.getElementById('case-preview-desc');
  const previewSpec = document.getElementById('case-preview-spec');

  function updatePreview(row) {
    caseRows.forEach(function (r) {
      r.classList.remove('is-active');
    });
    row.classList.add('is-active');

    if (previewImg && row.dataset.img) {
      previewImg.src = row.dataset.img;
      previewImg.alt = row.dataset.alt || row.dataset.title;
    }
    if (previewCode && row.dataset.code) previewCode.textContent = row.dataset.code;
    if (previewYear && row.dataset.year) previewYear.textContent = row.dataset.year;
    if (previewTitle && row.dataset.title) previewTitle.textContent = row.dataset.title;
    if (previewDesc && row.dataset.desc) previewDesc.textContent = row.dataset.desc;
    if (previewSpec && row.dataset.spec) previewSpec.textContent = row.dataset.spec;
  }

  if (caseRows.length > 0) {
    caseRows.forEach(function (row) {
      row.addEventListener('mouseenter', function () {
        updatePreview(row);
      });
      row.addEventListener('focus', function () {
        updatePreview(row);
      });
      row.addEventListener('click', function () {
        updatePreview(row);
      });
    });
  }

  /* 3. Portfolio / Blog Category Filter */
  const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  const filterTargets = document.querySelectorAll('[data-category]');

  if (filterBtns.length > 0 && filterTargets.length > 0) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = btn.dataset.filter;
        filterBtns.forEach(function (b) {
          b.classList.remove('active');
        });
        btn.classList.add('active');

        filterTargets.forEach(function (item) {
          if (filter === 'all' || item.dataset.category === filter) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  /* 4. FAQ Accordion */
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      const item = trigger.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      const icon = trigger.querySelector('.faq-icon');

      document.querySelectorAll('.faq-item').forEach(function (other) {
        other.classList.remove('open');
        const otherIcon = other.querySelector('.faq-icon');
        const otherBtn = other.querySelector('.faq-trigger');
        if (otherIcon) otherIcon.textContent = '+';
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        if (icon) icon.textContent = '−';
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* 5. Mock Architectural Consultation & Contact Forms */
  const forms = document.querySelectorAll('.js-arch-form');
  forms.forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const feedback = form.querySelector('.form-feedback');
      const nameInput = form.querySelector('[name="client_name"]');
      const clientName = nameInput ? nameInput.value.trim() : '貴賓';

      if (feedback) {
        feedback.innerHTML =
          '<strong>[已登錄建檔]</strong> 感謝 ' +
          clientName +
          '，您的建築委託需求已納入墨構建築事務所專案排程。主持建築師將於 2 個工作日內與您聯繫並安排基地初勘。';
        feedback.classList.add('show');
      }
      form.reset();
    });
  });

  /* 6. Back to Top */
  const backTopBtn = document.querySelector('.back-to-top');
  if (backTopBtn) {
    window.addEventListener(
      'scroll',
      function () {
        if (window.scrollY > 420) {
          backTopBtn.classList.add('visible');
        } else {
          backTopBtn.classList.remove('visible');
        }
      },
      { passive: true }
    );

    backTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
