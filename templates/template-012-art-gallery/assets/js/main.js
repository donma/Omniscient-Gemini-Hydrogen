/* ==========================================================================
   MOKU GALLERY 墨境當代藝廊 — Interactions
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Mobile Left Drawer Navigation */
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const drawerClose = document.querySelector('.drawer-close');

  function openDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    if (drawerClose) drawerClose.focus();
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('drawer-open');
    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.focus();
    }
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
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  /* 2. Museum Placard Artwork Filter (portfolio.html) */
  const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
  const placardCards = document.querySelectorAll('.placard-card[data-category]');

  if (filterButtons.length && placardCards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = btn.getAttribute('data-filter');
        filterButtons.forEach(function (b) {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');

        placardCards.forEach(function (card) {
          const cat = card.getAttribute('data-category');
          if (target === 'all' || cat === target) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /* 3. FAQ Accordion (faq.html) */
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  if (faqTriggers.length) {
    faqTriggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        const item = trigger.closest('.faq-item');
        const isOpen = item.classList.contains('is-open');
        item.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  }

  /* 4. Simulated Form Submission (booking.html & contact.html) */
  const forms = document.querySelectorAll('form[data-demo-form]');
  if (forms.length) {
    forms.forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const feedback = form.querySelector('.form-feedback');
        if (feedback) {
          feedback.classList.add('is-visible');
          feedback.focus();
        }
        form.reset();
      });
    });
  }
})();
