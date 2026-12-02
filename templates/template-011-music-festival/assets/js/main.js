/**
 * PULSAR 脈衝星音樂祭 — Main Interactive Script (T011)
 */
(function () {
  'use strict';

  // 1. Sticky Header State
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Right Mobile Drawer
  const menuToggle = document.querySelector('[data-drawer-open]');
  const drawer = document.querySelector('.mobile-drawer');
  const backdrop = document.querySelector('.drawer-backdrop');
  const drawerClose = document.querySelector('[data-drawer-close]');

  function setDrawer(open) {
    if (!drawer || !backdrop) return;
    drawer.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (menuToggle) menuToggle.setAttribute('aria-expanded', String(open));
  }

  if (menuToggle) menuToggle.addEventListener('click', () => setDrawer(true));
  if (drawerClose) drawerClose.addEventListener('click', () => setDrawer(false));
  if (backdrop) backdrop.addEventListener('click', () => setDrawer(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setDrawer(false);
  });

  // 3. Live Kinetic Countdown (auto-targets upcoming festival weekend)
  const countdownRoot = document.querySelector('[data-countdown]');
  if (countdownRoot) {
    const daysEl = countdownRoot.querySelector('[data-unit="days"]');
    const hoursEl = countdownRoot.querySelector('[data-unit="hours"]');
    const minsEl = countdownRoot.querySelector('[data-unit="mins"]');
    const secsEl = countdownRoot.querySelector('[data-unit="secs"]');

    // Target: 42 days ahead from first load or fixed 2027-04-16T15:00:00+08:00 if in future
    const fixedTarget = new Date('2027-04-16T15:00:00+08:00').getTime();
    const fallbackTarget = Date.now() + 42 * 24 * 60 * 60 * 1000;
    const targetTime = fixedTarget > Date.now() ? fixedTarget : fallbackTarget;

    const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

    const tick = () => {
      const diff = Math.max(0, targetTime - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      if (daysEl) daysEl.textContent = pad(days);
      if (hoursEl) hoursEl.textContent = pad(hours);
      if (minsEl) minsEl.textContent = pad(mins);
      if (secsEl) secsEl.textContent = pad(secs);
    };

    tick();
    setInterval(tick, 1000);
  }

  // 4. Multi-Stage Lineup Filter Tabs
  const filterBtns = document.querySelectorAll('[data-stage-filter]');
  const lineupCards = document.querySelectorAll('[data-stage]');
  if (filterBtns.length && lineupCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-stage-filter');
        filterBtns.forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');

        lineupCards.forEach((card) => {
          const stage = card.getAttribute('data-stage');
          const show = selected === 'all' || stage === selected;
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  // 5. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        const btn = other.querySelector('.faq-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 6. Booking & Contact Form Mock Submission
  const forms = document.querySelectorAll('[data-mock-form]');
  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const statusBox = form.querySelector('.form-status');
      const requiredFields = form.querySelectorAll('[required]');
      let valid = true;

      requiredFields.forEach((field) => {
        if (!field.value.trim()) {
          valid = false;
        }
      });

      if (!statusBox) return;
      statusBox.className = 'form-status';

      if (!valid) {
        statusBox.classList.add('is-error');
        statusBox.textContent = '請完整填寫所有必填欄位後再送出。';
        return;
      }

      const mode = form.getAttribute('data-mock-form');
      statusBox.classList.add('is-success');
      if (mode === 'booking') {
        statusBox.textContent = '已收到您的購票登記（展示模式）！系統已模擬保留早鳥席次，正式上線可串接 KKTIX / Tixcraft 或金流 API。';
      } else {
        statusBox.textContent = '感謝您的來信（展示模式）！主辦團隊將於 24 小時內回覆贊助、媒體與演出合作洽詢。';
      }
      form.reset();
    });
  });

  // 7. Back to Top Button
  const topBtn = document.querySelector('[data-scroll-top]');
  if (topBtn) {
    topBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
