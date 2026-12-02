const FALLBACK_TEMPLATES = [
  {
    id: 'template-001',
    slug: 'luxury-bar',
    name: 'Luxury Bar',
    description: '適合酒吧、餐酒館與夜間活動品牌的黑金沉浸式網站。',
    industry: '酒吧',
    industryCategory: '餐飲甜點',
    colorTheme: '黑金低光源',
    backgroundMode: 'dark',
    layoutType: '大圖沉浸式 Hero',
    previewImage: 'assets/img/previews/template-001.jpg',
    demoUrl: 'templates/template-001-luxury-bar/index.html',
    zipUrl: 'downloads/template-001-luxury-bar.zip',
    hasZip: false,
    promptUrl: 'templates/template-001-luxury-bar/prompt.md',
    pageCount: 12,
    imageRich: true,
    tags: ['餐飲甜點', '酒吧', '深色底', '黑金色', '大圖沉浸式 Hero', '圖片豐富']
  },
  {
    id: 'template-006',
    slug: 'ai-saas',
    name: 'AI SaaS',
    description: '深色科技漸層搭配 Bento Grid 現代資訊方塊的 AI 軟體旗艦站。',
    industry: '人工智慧軟體',
    industryCategory: '科技商務',
    colorTheme: '深色科技漸層',
    backgroundMode: 'dark',
    layoutType: 'Bento Grid 現代資訊版',
    previewImage: 'assets/img/previews/template-006.jpg',
    demoUrl: 'templates/template-006-ai-saas/index.html',
    zipUrl: 'downloads/template-006-ai-saas.zip',
    hasZip: false,
    promptUrl: 'templates/template-006-ai-saas/prompt.md',
    pageCount: 12,
    imageRich: true,
    tags: ['科技商務', 'AI SaaS', '深色底', 'Bento Grid 現代資訊版', '圖片豐富']
  },
  {
    id: 'template-013',
    slug: 'beauty-studio',
    name: 'Beauty Studio',
    description: '奶茶色柔和視覺與左右分割信任架構的韓系美學皮膚管理網站。',
    industry: '皮膚管理與美容工作室',
    industryCategory: '美妝美業',
    colorTheme: '奶茶色柔和信任感',
    backgroundMode: 'light',
    layoutType: '左右分割 Split Layout',
    previewImage: 'assets/img/previews/template-013.jpg',
    demoUrl: 'templates/template-013-beauty-studio/index.html',
    zipUrl: 'downloads/template-013-beauty-studio.zip',
    hasZip: false,
    promptUrl: 'templates/template-013-beauty-studio/prompt.md',
    pageCount: 12,
    imageRich: true,
    tags: ['美妝美業', '淺色底', '左右分割 Split Layout', '圖片豐富']
  }
];

const TWELVE_PAGES = [
  { file: 'index.html', label: '首頁 (Home)' },
  { file: 'about.html', label: '關於我們 / 品牌故事' },
  { file: 'services.html', label: '服務項目 / 方案總覽' },
  { file: 'service-detail.html', label: '服務詳情 (Service Detail)' },
  { file: 'portfolio.html', label: '作品案例 / 空間展示' },
  { file: 'reviews.html', label: '客戶評價 / 見證回饋' },
  { file: 'faq.html', label: '常見問題 (FAQ)' },
  { file: 'booking.html', label: '線上預約 / 諮詢表單' },
  { file: 'process.html', label: '服務流程 / 合作步驟' },
  { file: 'blog.html', label: '專欄文章列表' },
  { file: 'blog-detail.html', label: '文章詳細內頁' },
  { file: 'contact.html', label: '聯絡我們 / 交通資訊' }
];

function getTemplateTags(template) {
  if (Array.isArray(template.tags)) {
    return template.tags;
  }
  if (template.tags && typeof template.tags === 'object') {
    return Object.values(template.tags).flat().filter(Boolean);
  }
  return [];
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function loadTemplates() {
  if (typeof TEMPLATES_DATA !== 'undefined' && Array.isArray(TEMPLATES_DATA) && TEMPLATES_DATA.length > 0) {
    return TEMPLATES_DATA;
  }
  try {
    const res = await fetch('data/templates.json');
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json) && json.length > 0) {
        return json;
      }
    }
  } catch (err) {
    // file:// 環境下若 fetch 受限則使用 fallback
  }
  return FALLBACK_TEMPLATES;
}

function openPromptModal(template) {
  const modalEl = document.getElementById('promptModal');
  if (!modalEl) return;
  const titleEl = document.getElementById('promptModalLabel');
  const contentEl = document.getElementById('promptModalContent');
  const rawLinkEl = document.getElementById('promptRawLink');

  titleEl.textContent = `${template.id.toUpperCase()}｜${template.name} 設計 Prompt`;
  rawLinkEl.href = template.promptUrl || '#';
  contentEl.textContent = '載入中...';

  const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
  modal.show();

  if (template.promptUrl) {
    fetch(template.promptUrl)
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error('load failed'))))
      .then((text) => {
        contentEl.textContent = text;
      })
      .catch(() => {
        contentEl.textContent =
          `【樣板定位】${template.description}\n` +
          `【產業分類】${template.industryCategory}（${template.industry}）\n` +
          `【視覺方向】${template.colorTheme}｜${template.backgroundMode === 'dark' ? '深色底' : '淺色底'}\n` +
          `【指定版型】${template.layoutType}\n` +
          `【完整檔案】若以 file:// 直接開啟受瀏覽器安全限制，請點擊下方「開啟 prompt.md 原檔」直接檢視完整 18 項設計規範。`;
      });
  }
}

function initGalleryPage(allTemplates) {
  const grid = document.getElementById('templatesGrid');
  if (!grid) return;

  const state = {
    bg: 'all',
    industry: 'all',
    layout: 'all',
    tag: 'all',
    search: '',
    view: 'grid'
  };

  const statCount = document.getElementById('statTemplateCount');
  const statPages = document.getElementById('statPageCount');
  if (statCount) statCount.textContent = allTemplates.length;
  if (statPages) statPages.textContent = allTemplates.length * 12;

  const bgChips = document.querySelectorAll('#bgFilterGroup .filter-chip');
  const industrySelect = document.getElementById('industrySelect');
  const layoutSelect = document.getElementById('layoutSelect');
  const searchInput = document.getElementById('searchInput');
  const hotTags = document.querySelectorAll('.hot-tags-bar .tag-pill');
  const resetBtn = document.getElementById('resetFiltersBtn');
  const gridBtn = document.getElementById('gridViewBtn');
  const listBtn = document.getElementById('listViewBtn');
  const resultCount = document.getElementById('resultCount');

  function render() {
    const q = state.search.trim().toLowerCase();
    const filtered = allTemplates.filter((item) => {
      if (item.isHidden) return false;
      if (state.bg !== 'all' && item.backgroundMode !== state.bg) return false;
      if (state.industry !== 'all' && item.industryCategory !== state.industry) return false;
      if (state.layout !== 'all' && item.layoutType !== state.layout) return false;
      const tags = getTemplateTags(item);
      if (state.tag !== 'all') {
        const matchTag =
          tags.includes(state.tag) ||
          item.industryCategory === state.tag ||
          item.layoutType === state.tag ||
          (state.tag === '深色底' && item.backgroundMode === 'dark') ||
          (state.tag === '淺色底' && item.backgroundMode === 'light');
        if (!matchTag) return false;
      }
      if (q) {
        const hay = [
          item.id,
          item.name,
          item.description,
          item.industry,
          item.industryCategory,
          item.colorTheme,
          item.layoutType,
          ...tags
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    resultCount.textContent = `顯示 ${filtered.length} / ${allTemplates.length} 套`;
    grid.classList.toggle('list-view', state.view === 'list');

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="alert alert-light border p-4 text-center w-100">找不到符合條件的樣板，請嘗試調整篩選條件或搜尋關鍵字。</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((tpl) => {
        const tags = getTemplateTags(tpl).slice(0, 4);
        const modeText = tpl.backgroundMode === 'dark' ? '深色底' : '淺色底';
        const modeClass = tpl.backgroundMode === 'dark' ? 'dark' : 'light';
        const zipLabel = tpl.hasZip ? '下載 ZIP' : 'ZIP 待打包';
        return `
          <article class="template-card">
            <div class="card-thumb">
              <img src="${escapeHtml(tpl.previewImage)}" alt="${escapeHtml(tpl.name)} 首頁縮圖" loading="lazy">
              <span class="card-id-badge">${escapeHtml(tpl.id.toUpperCase())}</span>
              <span class="card-mode-badge ${modeClass}">${modeText}</span>
            </div>
            <div class="card-body">
              <div class="card-meta-row">
                <span>${escapeHtml(tpl.industryCategory)}</span>
                <span>·</span>
                <span>${escapeHtml(tpl.colorTheme)}</span>
                <span>·</span>
                <span>${escapeHtml(tpl.layoutType)}</span>
              </div>
              <h3 class="card-title">${escapeHtml(tpl.name)}</h3>
              <p class="card-desc">${escapeHtml(tpl.description)}</p>
              <div class="card-specs">
                <span class="spec-badge">${tpl.pageCount || 12} Pages</span>
                <span class="spec-badge">Prompt</span>
                ${tpl.imageRich ? '<span class="spec-badge">圖片豐富</span>' : ''}
                <span class="spec-badge zip-pending">${zipLabel}</span>
              </div>
              <div class="card-tags">
                ${tags.map((t) => `<span class="card-tag">${escapeHtml(t)}</span>`).join('')}
              </div>
              <div class="card-actions">
                <a href="${escapeHtml(tpl.demoUrl)}" target="_blank" class="btn-action btn-preview">
                  <i class="bi bi-box-arrow-up-right"></i> 預覽網站
                </a>
                <a href="template-detail.html?id=${encodeURIComponent(tpl.id)}" class="btn-action btn-detail">
                  <i class="bi bi-info-circle"></i> 查看詳情
                </a>
                <button type="button" class="btn-action btn-prompt" data-prompt-id="${escapeHtml(tpl.id)}">
                  <i class="bi bi-terminal"></i> 查看 Prompt
                </button>
                <button type="button" class="btn-action btn-zip-disabled" disabled title="目前尚未打包 ZIP">
                  <i class="bi bi-file-earmark-zip"></i> ${zipLabel}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-prompt-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = allTemplates.find((t) => t.id === btn.dataset.promptId);
        if (target) openPromptModal(target);
      });
    });
  }

  bgChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      bgChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      state.bg = chip.dataset.bg;
      render();
    });
  });

  industrySelect.addEventListener('change', (e) => {
    state.industry = e.target.value;
    render();
  });

  layoutSelect.addEventListener('change', (e) => {
    state.layout = e.target.value;
    render();
  });

  searchInput.addEventListener('input', (e) => {
    state.search = e.target.value;
    render();
  });

  hotTags.forEach((pill) => {
    pill.addEventListener('click', () => {
      hotTags.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      state.tag = pill.dataset.tag;
      render();
    });
  });

  resetBtn.addEventListener('click', () => {
    state.bg = 'all';
    state.industry = 'all';
    state.layout = 'all';
    state.tag = 'all';
    state.search = '';
    bgChips.forEach((c) => c.classList.toggle('active', c.dataset.bg === 'all'));
    hotTags.forEach((p) => p.classList.toggle('active', p.dataset.tag === 'all'));
    industrySelect.value = 'all';
    layoutSelect.value = 'all';
    searchInput.value = '';
    render();
  });

  gridBtn.addEventListener('click', () => {
    state.view = 'grid';
    gridBtn.classList.add('active');
    listBtn.classList.remove('active');
    render();
  });

  listBtn.addEventListener('click', () => {
    state.view = 'list';
    listBtn.classList.add('active');
    gridBtn.classList.remove('active');
    render();
  });

  render();
}

function initDetailPage(allTemplates) {
  const root = document.getElementById('detailRoot');
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || 'template-001';
  const tpl = allTemplates.find((t) => t.id === id) || allTemplates[0];

  if (!tpl) {
    root.innerHTML = `<div class="alert alert-warning">找不到指定的樣板資料。</div>`;
    return;
  }

  document.title = `${tpl.name}｜樣板詳情｜全職設計視角`;
  const tags = getTemplateTags(tpl);
  const modeLabel = tpl.backgroundMode === 'dark' ? '深色底 (Dark Mode)' : '淺色底 (Light Mode)';
  const baseDir = tpl.demoUrl.replace(/index\.html$/, '');

  root.innerHTML = `
    <div class="mb-3">
      <a href="index.html" class="btn btn-outline-dark btn-sm"><i class="bi bi-arrow-left"></i> 返回樣板總覽</a>
    </div>
    <section class="detail-hero-box">
      <div>
        <img src="${escapeHtml(tpl.previewImage)}" alt="${escapeHtml(tpl.name)} 首頁大圖預覽" class="detail-preview-img">
      </div>
      <div class="d-flex flex-column justify-content-between">
        <div>
          <span class="badge bg-dark mb-2">${escapeHtml(tpl.id.toUpperCase())}</span>
          <h1 class="h2 fw-bold mb-2">${escapeHtml(tpl.name)}</h1>
          <p class="text-secondary mb-3">${escapeHtml(tpl.description)}</p>
          <ul class="list-unstyled small mb-3">
            <li class="mb-1"><strong>產業分類：</strong>${escapeHtml(tpl.industryCategory)}（${escapeHtml(tpl.industry)}）</li>
            <li class="mb-1"><strong>色系分類：</strong>${escapeHtml(tpl.colorTheme)}</li>
            <li class="mb-1"><strong>背景模式：</strong>${modeLabel}</li>
            <li class="mb-1"><strong>版型類型：</strong>${escapeHtml(tpl.layoutType)}</li>
          </ul>
          <div class="d-flex flex-wrap gap-1 mb-4">
            ${tags.map((t) => `<span class="card-tag">${escapeHtml(t)}</span>`).join('')}
          </div>
        </div>
        <div class="d-flex flex-wrap gap-2">
          <a href="${escapeHtml(tpl.demoUrl)}" target="_blank" class="btn btn-dark fw-bold">
            <i class="bi bi-box-arrow-up-right"></i> 預覽網站
          </a>
          <a href="${escapeHtml(tpl.promptUrl)}" target="_blank" class="btn btn-outline-success fw-bold">
            <i class="bi bi-terminal"></i> 查看 Prompt
          </a>
          <button type="button" class="btn btn-secondary" disabled>
            <i class="bi bi-file-earmark-zip"></i> ZIP 待打包
          </button>
        </div>
      </div>
    </section>

    <div class="detail-grid-2">
      <section class="detail-card">
        <h2 class="h5 fw-bold mb-3"><i class="bi bi-files"></i> 完整 12 頁頁面清單</h2>
        <ul class="pages-list">
          ${TWELVE_PAGES.map(
            (p) => `<li><a href="${escapeHtml(baseDir + p.file)}" target="_blank"><i class="bi bi-file-earmark-code"></i> ${escapeHtml(p.label)}</a></li>`
          ).join('')}
        </ul>
      </section>

      <section class="detail-card">
        <h2 class="h5 fw-bold mb-3"><i class="bi bi-diagram-3"></i> 適用產業與 SEO / 圖片規範</h2>
        <p class="small text-secondary mb-2"><strong>適用產業：</strong>適合 ${escapeHtml(tpl.industry)}、${escapeHtml(tpl.industryCategory)} 相關品牌、工作室或企業官網建置。</p>
        <p class="small text-secondary mb-2"><strong>SEO 結構說明：</strong>全站 12 頁皆具備獨立 <code>&lt;title&gt;</code>、<code>meta description</code>、Canonical placeholder、Open Graph 標籤、單一 <code>&lt;h1&gt;</code> 層級與語意化 HTML5（<code>header</code> / <code>main</code> / <code>section</code> / <code>article</code> / <code>footer</code>），並內建 LocalBusiness / Organization / Article JSON-LD Schema placeholder。</p>
        <div class="alert alert-warning small mb-0">
          <strong>圖片來源注意事項：</strong>本樣板內嵌之圖庫圖片僅作為視覺設計示意，詳細來源紀錄於 <code>${escapeHtml(baseDir)}assets/img/image-sources.md</code>。正式交付客戶上線前，請務必替換為客戶自有或已取得商業授權之圖片。
        </div>
      </section>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', async () => {
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(open));
    });
  }

  const allTemplates = await loadTemplates();
  initGalleryPage(allTemplates);
  initDetailPage(allTemplates);
});
