/* ==========================================================================
   MISTWOOD 霧森夜癒 — Interactive Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const backToTop = document.querySelector('.back-to-top');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const backdrop = document.querySelector('.drawer-backdrop');
  const drawerClose = document.querySelector('.drawer-close');

  // Sticky glass header & back-to-top visibility
  const handleScroll = () => {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 36);
    }
    if (backToTop) {
      backToTop.classList.toggle('is-visible', y > 420);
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
  const toggleDrawer = (open) => {
    if (!drawer || !backdrop) return;
    drawer.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (mobileToggle) mobileToggle.addEventListener('click', () => toggleDrawer(true));
  if (drawerClose) drawerClose.addEventListener('click', () => toggleDrawer(false));
  if (backdrop) backdrop.addEventListener('click', () => toggleDrawer(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggleDrawer(false);
  });

  // FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Simulated Booking / Contact Form Submission
  const forms = document.querySelectorAll('[data-spa-form]');
  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const feedback = form.querySelector('.form-feedback');
      const nameInput = form.querySelector('input[name="guest_name"]');
      const guestName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : '貴賓';
      if (feedback) {
        feedback.innerHTML = `<strong>已收到您的靜謐預約請求</strong><br>${guestName} 您好，夜間芳療管家將於 30 分鐘內透過 LINE 或電話與您確認席次與專屬精油配方。（此為靜態展示表單，無實際扣款）`;
        feedback.classList.add('is-visible');
      }
      form.reset();
    });
  });
});
