/* ==========================================================================
   Template 015: Brunch Cafe (麥日光 MATIN) Main Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* 1. Left Mobile Navigation Drawer */
  const navToggle = document.querySelector('[data-nav-toggle]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  const backdrop = document.querySelector('[data-drawer-backdrop]');
  const drawerClose = document.querySelector('[data-drawer-close]');

  function openDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (navToggle) navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (navToggle) navToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  /* 2. FAQ Accordion */
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const isOpen = item.classList.contains('is-open');
      item.classList.toggle('is-open', !isOpen);
      trigger.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* 3. Category Filter Pills (Menu & Blog) */
  const filterGroups = document.querySelectorAll('[data-filter-group]');
  filterGroups.forEach((group) => {
    const pills = group.querySelectorAll('.filter-pill');
    const targetSelector = group.getAttribute('data-filter-target');
    const items = document.querySelectorAll(targetSelector);

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach((p) => p.classList.remove('is-active'));
        pill.classList.add('is-active');
        const category = pill.getAttribute('data-filter');

        items.forEach((item) => {
          const itemCat = item.getAttribute('data-category');
          if (category === 'all' || itemCat === category) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  });

  /* 4. Demo Form Submission (Booking / Preorder / Contact) */
  const demoForms = document.querySelectorAll('[data-demo-form]');
  demoForms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const feedback = form.querySelector('.form-feedback');
      const nameInput = form.querySelector('input[name="name"]');
      const guestName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : '貴賓';
      const formType = form.getAttribute('data-demo-form');

      if (feedback) {
        if (formType === 'booking') {
          feedback.textContent = `感謝 ${guestName}！我們已收到您的週末訂位／酸種預留申請（此為靜態展示表單，實際上線將串接訂位系統並發送簡訊通知）。`;
        } else {
          feedback.textContent = `謝謝 ${guestName} 的來信！麥日光晨間團隊將於 24 小時內回覆您的包場或合作洽詢（靜態展示模式）。`;
        }
        feedback.classList.add('is-visible');
      }
      form.reset();
    });
  });
});
