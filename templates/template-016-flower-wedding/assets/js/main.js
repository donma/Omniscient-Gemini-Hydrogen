/* ==========================================================================
   T016 Flower Wedding — 蒔花境 ATELIER FLORA Interactive Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* 1. Right Mobile Drawer */
  const drawerToggle = document.querySelector('[data-drawer-open]');
  const drawerClose = document.querySelector('[data-drawer-close]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  const backdrop = document.querySelector('[data-drawer-backdrop]');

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

  /* 2. FAQ Accordion */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        const otherAns = other.querySelector('.faq-answer');
        const otherBtn = other.querySelector('.faq-question');
        if (otherAns) otherAns.style.maxHeight = null;
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* 3. Portfolio & Blog Category Filtering */
  const filterButtons = document.querySelectorAll('[data-filter-btn]');
  const filterTargets = document.querySelectorAll('[data-category]');

  if (filterButtons.length && filterTargets.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-filter-btn');
        filterButtons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');

        filterTargets.forEach((el) => {
          const cat = el.getAttribute('data-category');
          if (selected === 'all' || cat === selected) {
            el.style.display = '';
          } else {
            el.style.display = 'none';
          }
        });
      });
    });
  }

  /* 4. Static Form Submission Simulation */
  const forms = document.querySelectorAll('[data-floral-form]');
  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const feedback = form.querySelector('[data-form-feedback]');
      if (feedback) {
        feedback.classList.add('is-visible');
      }
      form.reset();
    });
  });
});
