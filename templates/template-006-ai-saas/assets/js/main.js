/**
 * Template 006: AI SaaS (NexFlow AI) — Interactive Scripts
 * Handles: Floating Navbar scroll state, Right Mobile Drawer,
 * Interactive Prompt Preview Console, Pricing Toggle, Portfolio/Blog Filter,
 * FAQ Accordion, and Demo/Contact/Newsletter Form Submissions.
 */

document.addEventListener('DOMContentLoaded', () => {
  /* 1. Floating Pill Navbar Scroll State */
  const pillNavbar = document.querySelector('.pill-navbar');
  if (pillNavbar) {
    const onScroll = () => {
      if (window.scrollY > 24) {
        pillNavbar.classList.add('scrolled');
      } else {
        pillNavbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* 2. Right Mobile Drawer */
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const closeBtn = document.getElementById('drawerCloseBtn');

  const openDrawer = () => {
    if (!drawer || !backdrop) return;
    drawer.classList.add('open');
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
  };

  const closeDrawer = () => {
    if (!drawer || !backdrop) return;
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  };

  if (menuBtn) menuBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  /* 3. Interactive Prompt Preview Console (index.html) */
  const promptTabs = document.querySelectorAll('.prompt-tab');
  const promptInputEl = document.getElementById('promptInputPreview');
  const promptOutputEl = document.getElementById('promptOutputPreview');
  const promptModelEl = document.getElementById('promptModelMeta');
  const promptLatencyEl = document.getElementById('promptLatencyMeta');

  const promptPresets = {
    support: {
      model: 'router: nexflow-agent-v4',
      latency: '142 ms · 99.4% confidence',
      prompt: '「協助分析近 24 小時 VIP 客戶的退款工單，自動比對物流異常紀錄並草擬補償方案，高風險案件轉交值班主管。」',
      output: `{
  "workflow": "vip-refund-triage",
  "tickets_scanned": 128,
  "auto_resolved": 114,
  "escalated_to_lead": 14,
  "action_plan": {
    "coupon_issued": "NT$300 物流延遲補償券",
    "crm_sync": "Salesforce & Zendesk 已同步",
    "sla_saved": "節省 18.5 小時人工審核"
  }
}`
    },
    rag: {
      model: 'router: hybrid-rag-rerank',
      latency: '188 ms · 0.6% hallucination',
      prompt: '「從 2026 Q3 財報 PDF 與內部採購規範中，整理亞太區雲端算力成本變化與異常項目，附上頁碼出處。」',
      output: `{
  "query_mode": "hybrid_vector_bm25",
  "sources_verified": [
    "Q3_Financial_Report.pdf#p14",
    "APAC_Infra_Policy_v3.docx#sec2"
  ],
  "summary": "亞太區 GPU 推論成本季減 23.4%，主因為導入 NexFlow 動態模型路由，將 62% 輕量請求分流至蒸餾模型。",
  "guardrail_check": "PASSED (100% grounded)"
}`
    },
    sql: {
      model: 'router: text2sql-readonly',
      latency: '115 ms · schema-validated',
      prompt: '「查詢過去 30 天高留存 SaaS 企業客戶的 API 呼叫峰值與超額告警次數，依 MRR 降冪排序前 5 名。」',
      output: `SELECT org_name, mrr_twd, peak_rpm, alert_count
FROM telemetry_monthly_rollup
WHERE retention_score >= 0.92
ORDER BY mrr_twd DESC
LIMIT 5;

-- Result: 5 rows returned (read-only sandbox)
-- Top 1: 星海金融科技 | MRR NT$480,000 | Peak 14,200 RPM`
    },
    code: {
      model: 'router: sec-code-reviewer',
      latency: '210 ms · AST verified',
      prompt: '「審查 PR #482 的 Webhook 簽章驗證邏輯，檢查是否存在時序攻擊風險並產出修復 Patch。」',
      output: `{
  "pr_id": "#482",
  "severity": "HIGH",
  "finding": "使用標準字串比對 (===) 驗證 HMAC 簽章，建議改用常數時間比對。",
  "suggested_patch": "crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))",
  "unit_test_generated": true
}`
    }
  };

  if (promptTabs.length && promptInputEl && promptOutputEl) {
    promptTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.getAttribute('data-preset');
        const data = promptPresets[key];
        if (!data) return;

        promptTabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');

        promptInputEl.textContent = data.prompt;
        promptOutputEl.textContent = data.output;
        if (promptModelEl) promptModelEl.textContent = data.model;
        if (promptLatencyEl) promptLatencyEl.textContent = data.latency;
      });
    });
  }

  /* 4. SDK Code Tabs (index.html / service-detail.html) */
  const sdkTabs = document.querySelectorAll('[data-sdk-tab]');
  const sdkPanels = document.querySelectorAll('[data-sdk-panel]');
  if (sdkTabs.length && sdkPanels.length) {
    sdkTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-sdk-tab');
        sdkTabs.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        sdkPanels.forEach((panel) => {
          panel.style.display = panel.getAttribute('data-sdk-panel') === target ? 'block' : 'none';
        });
      });
    });
  }

  /* 5. Pricing Billing Cycle Toggle (services.html) */
  const billingBtns = document.querySelectorAll('[data-billing]');
  const priceTargets = document.querySelectorAll('[data-monthly][data-annual]');
  if (billingBtns.length && priceTargets.length) {
    billingBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-billing');
        billingBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        priceTargets.forEach((el) => {
          el.textContent = el.getAttribute(mode === 'annual' ? 'data-annual' : 'data-monthly');
        });
      });
    });
  }

  /* 6. Category Filter (portfolio.html & blog.html) */
  const filterBtns = document.querySelectorAll('[data-filter]');
  const filterItems = document.querySelectorAll('[data-category]');
  if (filterBtns.length && filterItems.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-filter');
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        filterItems.forEach((item) => {
          const itemCat = item.getAttribute('data-category');
          if (cat === 'all' || itemCat === cat) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  /* 7. FAQ Accordion (faq.html) */
  const faqItems = document.querySelectorAll('.faq-item');
  if (faqItems.length) {
    faqItems.forEach((item) => {
      const btn = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      if (!btn || !answer) return;

      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        faqItems.forEach((other) => {
          other.classList.remove('open');
          const otherAns = other.querySelector('.faq-answer');
          if (otherAns) otherAns.style.maxHeight = null;
        });

        if (!isOpen) {
          item.classList.add('open');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    });
  }

  /* 8. Fake Form Submissions (Demo Booking, Contact, Newsletter) */
  const bindFakeForm = (formId, feedbackId, messageFn) => {
    const form = document.getElementById(formId);
    const feedback = document.getElementById(feedbackId);
    if (!form || !feedback) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      feedback.innerHTML = messageFn(formData);
      feedback.classList.add('visible');
      form.reset();
    });
  };

  bindFakeForm('demoBookingForm', 'demoBookingFeedback', (fd) => {
    const name = fd.get('name') || '貴賓';
    const company = fd.get('company') || '貴公司';
    return `<strong>預約已確認！</strong> 感謝 ${name}（${company}），我們的 AI 解決方案架構師將於 2 小時內寄送專屬沙盒測試金鑰與會議連結至您的信箱。`;
  });

  bindFakeForm('contactForm', 'contactFeedback', (fd) => {
    const name = fd.get('name') || '您好';
    return `<strong>訊息已送出！</strong> 感謝 ${name} 的聯繫，NexFlow AI 台北技術支援團隊已建立工單，將於 1 個工作日內回覆。`;
  });

  document.querySelectorAll('.newsletter-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const btn = form.querySelector('button[type="submit"]');
      if (btn) {
        const orig = btn.textContent;
        btn.textContent = '已訂閱電子報 ✓';
        if (input) input.value = '';
        setTimeout(() => {
          btn.textContent = orig;
        }, 3200);
      }
    });
  });
});
