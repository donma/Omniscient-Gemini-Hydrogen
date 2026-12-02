/**
 * MAISON NOIR｜墨韻高訂時裝屋 (T003)
 * Interactive Scripts: Left Drawer, Scroll Header, FAQ Accordion,
 * Lookbook/Journal Filters, Form Simulation, Reveal Observer
 */
document.addEventListener('DOMContentLoaded', () => {
  /* 1. Sticky Header Scroll State */
  const header = document.querySelector('.site-header');
  const onScroll = () => {
    if (!header) return;
    if (window.scrollY > 24) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 2. Left Slide-Out Navigation Drawer */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const leftDrawer = document.getElementById('leftDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');

  const openDrawer = () => {
    if (!leftDrawer || !drawerBackdrop) return;
    leftDrawer.classList.add('is-open');
    drawerBackdrop.classList.add('is-open');
    leftDrawer.setAttribute('aria-hidden', 'false');
    hamburgerBtn?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    if (!leftDrawer || !drawerBackdrop) return;
    leftDrawer.classList.remove('is-open');
    drawerBackdrop.classList.remove('is-open');
    leftDrawer.setAttribute('aria-hidden', 'true');
    hamburgerBtn?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  hamburgerBtn?.addEventListener('click', openDrawer);
  drawerCloseBtn?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && leftDrawer?.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  /* 3. FAQ Accordion */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        const otherPanel = other.querySelector('.faq-panel');
        const otherTrigger = other.querySelector('.faq-trigger');
        if (otherPanel) otherPanel.style.maxHeight = null;
        if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        panel.style.maxHeight = `${panel.scrollHeight}px`;
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* 4. Category Filter (Portfolio Lookbook / Blog Journal) */
  const filterBtns = document.querySelectorAll('[data-filter]');
  const filterTargets = document.querySelectorAll('[data-category]');

  if (filterBtns.length && filterTargets.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-filter');
        filterBtns.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');

        filterTargets.forEach((el) => {
          const itemCat = el.getAttribute('data-category');
          if (category === 'all' || itemCat === category) {
            el.style.display = '';
          } else {
            el.style.display = 'none';
          }
        });
      });
    });
  }

  /* 5. Booking & Contact Form Simulation */
  const forms = document.querySelectorAll('.js-editorial-form');
  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const statusBox = form.querySelector('.form-status');
      const submitBtn = form.querySelector('button[type="submit"]');
      if (!statusBox) return;

      const originalText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = '資料傳送中...';
      }

      setTimeout(() => {
        statusBox.classList.add('is-visible');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
        form.reset();
      }, 450);
    });
  });

  /* 6. Intersection Reveal */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }
});
