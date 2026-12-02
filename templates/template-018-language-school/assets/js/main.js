/* ==========================================================================
   T018 Language School — Interactive Behaviors
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Right Mobile Drawer Navigation
  const toggleBtn = document.querySelector('[data-drawer-open]');
  const closeBtn = document.querySelector('[data-drawer-close]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  const backdrop = document.querySelector('[data-drawer-backdrop]');

  function openDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (toggleBtn) toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  // 2. Outcome-Driven Hero Interactive Level Selector
  const levelData = {
    a1: {
      meta: 'CEFR A1–A2 · 零基礎／初階啟航',
      title: '推薦方案：基礎紮根小班（每週 4 小時）',
      desc: '從自然發音與高頻生活句型起步，12 週建立敢開口的自信語感。',
      href: 'booking.html?level=a1'
    },
    b1: {
      meta: 'CEFR B1–B2 · 職場簡報／流利對話',
      title: '推薦方案：全外師實戰衝刺班（每週 6 小時）',
      desc: '聚焦商務會議、跨國簡報與即時應答，8 週突破口說卡關期。',
      href: 'booking.html?level=b1'
    },
    ielts: {
      meta: 'IELTS 6.5–8.0 / TOEFL 95+ · 留學檢定',
      title: '推薦方案：雙師高分保證營（每週 8 小時）',
      desc: '寫作批改＋考官一對一口說模擬，精準拉高弱科分數。',
      href: 'booking.html?level=ielts'
    },
    jlpt: {
      meta: 'JLPT N3–N1 · 日語檢定／日商就業',
      title: '推薦方案：日語文法與敬語專班（每週 4 小時）',
      desc: '系統拆解長難句與商務敬語，一次通過 N2／N1 門檻。',
      href: 'booking.html?level=jlpt'
    }
  };

  const levelTabs = document.querySelectorAll('[data-level-key]');
  const levelMeta = document.querySelector('[data-level-meta]');
  const levelTitle = document.querySelector('[data-level-title]');
  const levelDesc = document.querySelector('[data-level-desc]');
  const levelCta = document.querySelector('[data-level-cta]');

  levelTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-level-key');
      const info = levelData[key];
      if (!info) return;

      levelTabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');

      if (levelMeta) levelMeta.textContent = info.meta;
      if (levelTitle) levelTitle.textContent = info.title;
      if (levelDesc) levelDesc.textContent = info.desc;
      if (levelCta) levelCta.setAttribute('href', info.href);
    });
  });

  // 3. Pricing-First Billing Toggle (單期 vs 雙期 9 折)
  const billingBtns = document.querySelectorAll('[data-billing]');
  const priceEls = document.querySelectorAll('[data-price-single][data-price-bundle]');
  const periodEls = document.querySelectorAll('[data-period-label]');

  billingBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-billing');
      billingBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      priceEls.forEach((el) => {
        el.textContent = mode === 'bundle'
          ? el.getAttribute('data-price-bundle')
          : el.getAttribute('data-price-single');
      });

      periodEls.forEach((el) => {
        el.textContent = mode === 'bundle' ? '/ 雙期 24 週（9 折）' : '/ 單期 12 週';
      });
    });
  });

  // 4. Portfolio / Score Milestones Filter
  const filterBtns = document.querySelectorAll('[data-filter]');
  const filterCards = document.querySelectorAll('[data-category]');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      filterCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        card.style.display = (target === 'all' || cat === target) ? '' : 'none';
      });
    });
  });

  // 5. FAQ Accordion
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  // 6. Demo Form Submission (Booking & Contact)
  const demoForms = document.querySelectorAll('[data-demo-form]');
  demoForms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const feedback = form.querySelector('.form-feedback');
      if (feedback) {
        feedback.classList.add('is-visible');
        feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      form.reset();
    });
  });
});
