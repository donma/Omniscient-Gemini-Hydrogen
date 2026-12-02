# 全職設計視角（Fullsite Template Gallery）

> **開發聲明**：本專案之主展示站、24 套完整網站樣板（共 288 個 HTML 頁面）、CSS/RWD 系統、Vanilla JS 互動邏輯、中繼資料與自動化品質驗收腳本，**全部皆使用 Gemini Hydrogen（Gemini 4 Hydrogen (Medium)）開發與產出**。

---

## 1. 專案名稱與核心定位
- **專案名稱**：全職設計視角（Fullsite Template Gallery）
- **核心定位**：專為網頁設計師、接案工作者、業務團隊與中小企業打造的 **作品級完整網站樣板展示庫**。
- **核心價值**：**不是下載一個首頁，而是交付一整套可直接使用與修改的 12 頁完整網站。**

---

## 2. 開發模型與技術架構

### 2.1 生成與開發模型
- **Main Generation & Architecture Model**：**Gemini Hydrogen**（`Gemini 4 Hydrogen (Medium)`）
- **Development Date**：`2026-12-02`
- **Development Mode**：全專案 100% 由 **Gemini Hydrogen** 獨立設計與實作，透過差異化版型規劃（`data/layout-assignment.json`）逐套打造，未使用單一公版批次生成器。

### 2.2 純靜態前端技術棧
- **核心技術**：HTML5 + CSS3 + Vanilla JavaScript（ES6+）
- **外部 CDN**：Bootstrap 5.3、Bootstrap Icons 1.11、Google Fonts（`Noto Sans TC`、`Noto Serif TC`、`Playfair Display`、`Cormorant Garamond`、`Plus Jakarta Sans`、`Syne`、`Space Grotesk`、`JetBrains Mono`、`Bebas Neue`、`Rajdhani` 等）
- **零建置需求**：不使用 React、Vue、Angular、npm、Vite、Webpack 或任何後端資料庫，支援雙擊 `index.html` 直接於 `file://` 本機環境開啟與修改。

---

## 3. 專案規模與 24 套樣板總覽

- **樣板總數**：**24 套**（深色底 12 套 ＋ 淺色底 12 套）
- **頁面總數**：**24 套 × 12 頁 = 288 個獨立 HTML 頁面**
- **每套固定 12 頁**：
  `index.html`、`about.html`、`services.html`、`service-detail.html`、`portfolio.html`、`reviews.html`、`faq.html`、`booking.html`、`process.html`、`blog.html`、`blog-detail.html`、`contact.html`

### 3.1 深色底 12 套（Dark Mode）
| 編號 | 樣板名稱 | 資料夾 | 產業分類 | 視覺方向 | 指定版型 |
|---|---|---|---|---|---|
| T001 | Luxury Bar | `templates/template-001-luxury-bar` | 餐飲甜點 | 黑金低光源、夜生活 | 大圖沉浸式 Hero |
| T002 | Cyber Security | `templates/template-002-cyber-security` | 科技商務 | 深藍黑、科技網格 | Dashboard Data 信任型 |
| T003 | Fashion Boutique | `templates/template-003-fashion-boutique` | 零售商品 | 黑白灰精品、大圖留白 | Lookbook Gallery 型 |
| T004 | Fitness Coach | `templates/template-004-fitness-coach` | 美容健康 | 深色高對比、動態力量感 | 左右分割 Split Layout |
| T005 | Film Studio | `templates/template-005-film-studio` | 創意設計 | 黑色電影感、大圖作品 | Masonry 作品牆 |
| T006 | AI SaaS | `templates/template-006-ai-saas` | 科技商務 | 深色科技漸層 | Bento Grid 現代資訊版 |
| T007 | Jazz Club | `templates/template-007-jazz-club` | 餐飲甜點 | 黑金、復古爵士、舞台感 | 影音 / 氛圍導向 |
| T008 | Premium Car | `templates/template-008-premium-car` | 零售商品 | 黑銀速度感、精品車商 | 商品型 Grid Catalog |
| T009 | Night Spa | `templates/template-009-night-spa` | 美容健康 | 深綠黑、療癒夜間感 | 大圖沉浸式 Hero |
| T010 | Architecture Dark | `templates/template-010-architecture-dark` | 空間生活 | 黑灰建築、案例導向 | Case Study Index 案例索引型 |
| T011 | Music Festival | `templates/template-011-music-festival` | 活動組織 | 黑紫舞台、活動感 | Event Campaign 活動型 |
| T012 | Art Gallery | `templates/template-012-art-gallery` | 活動組織 | 深灰藝廊、左側導覽 | Left Rail 左側導覽型 |

### 3.2 淺色底 12 套（Light Mode）
| 編號 | 樣板名稱 | 資料夾 | 產業分類 | 視覺方向 | 指定版型 |
|---|---|---|---|---|---|
| T013 | Beauty Studio | `templates/template-013-beauty-studio` | 美妝美業 | 奶茶色、柔和、高信任感 | 左右分割 Split Layout |
| T014 | Family Clinic | `templates/template-014-family-clinic` | 美容健康 | 白藍信任、乾淨醫療感 | 左右分割 Split Layout |
| T015 | Brunch Cafe | `templates/template-015-brunch-cafe` | 餐飲甜點 | 明亮奶油色、生活感 | Magazine 雜誌式首頁 |
| T016 | Flower Wedding | `templates/template-016-flower-wedding` | 創意設計 | 米白花藝、浪漫高級 | Masonry 作品牆 |
| T017 | Organic Grocery | `templates/template-017-organic-grocery` | 零售商品 | 淺綠自然、有機健康 | 商品型 Grid Catalog |
| T018 | Language School | `templates/template-018-language-school` | 教育課程 | 明亮藍黃、教育感 | Pricing-first 方案導向型 |
| T019 | Home Decor | `templates/template-019-home-decor` | 空間生活 | 暖白自然、雜誌感 | Magazine 雜誌式首頁 |
| T020 | Pet Clinic | `templates/template-020-pet-clinic` | 寵物服務 | 白綠信任、溫暖專業 | 左右分割 Split Layout |
| T021 | Local Farm | `templates/template-021-local-farm` | 地方品牌 | 綠色大地、農產故事 | Storytelling 長卷軸 |
| T022 | Bookstore | `templates/template-022-bookstore` | 地方品牌 | 暖棕紙感、閱讀感 | Knowledge Hub 知識中心型 |
| T023 | Coworking Space | `templates/template-023-coworking-space` | 空間生活 | 白灰現代、開放空間 | Bento Grid 現代資訊版 |
| T024 | Community Festival | `templates/template-024-community-festival` | 活動組織 | 明亮高彩、節慶活動 | Event Campaign 活動型 |

---

## 4. 資料夾結構
```text
index.html                  # 主展示站首頁（支援搜尋、多維度篩選、Grid/List 切換）
template-detail.html        # 樣板詳情頁（透過 ?id=template-xxx 檢視 12 頁與 SEO 規格）
README.md                   # 專案總說明文件
final.report.md             # 施工驗收總報告
assets/
  css/gallery.css           # 主展示站樣式
  js/gallery.js             # 主展示站互動邏輯（含 getTemplateTags 容錯與 3 筆 fallback）
  js/data.js                # file:// 離線環境專用樣板資料（與 templates.json 同步）
  img/previews/             # 24 套樣板首頁 Edge 1440x2200 實拍縮圖
data/
  templates.json            # 24 套樣板正式 JSON 資料來源
  layout-assignment.json    # 24 套樣板防重複版型與差異化設計規劃
  quality-report.md         # 品質與自動化驗收紀錄
templates/
  template-001-luxury-bar/  # 各套獨立樣板資料夾（共 24 套，每套含 12 頁與完整文件）
downloads/
  .gitkeep                  # 預留未來 ZIP 打包輸出目錄（目前 hasZip=false）
```

---

## 5. 快速開始與修改指南

### 5.1 開啟主展示站
1. 直接雙擊根目錄 `index.html`，以 Microsoft Edge / Chrome / Firefox 開啟。
2. 可依 **背景模式**、**產業分類**、**版型類型**、**熱門標籤** 或 **關鍵字** 即時篩選樣板，並切換網格／列表檢視。
3. 點擊 **「預覽網站」** 可直接開啟該套樣板的 12 頁實作網站；點擊 **「查看詳情」** 可檢視完整 12 頁連結清單與 SEO Schema 說明；點擊 **「查看 Prompt」** 可檢視該樣板的 AI 設計規格書。

### 5.2 修改單一樣板
進入 `templates/template-xxx-slug/`，每套均包含：
- `assets/css/style.css` & `assets/css/responsive.css`：可直接調整色彩變數、字型與 RWD 斷點。
- `assets/js/main.js`：手機抽屜選單、FAQ 手風琴、分類篩選與表單模擬送出邏輯。
- `README.md` & `prompt.md`：記載該套樣板的品牌替換、圖片更換、Google Map 與 SEO 修改指南。
- `assets/img/image-sources.md`：記錄所有示意圖片網址與授權提醒。

### 5.3 更新 `data/templates.json` 與同步 `assets/js/data.js`
- 修改 `data/templates.json` 時，請確保 `tags` 欄位為字串陣列格式。
- 為確保 `file://` 本機直接開啟不受 CORS 限制，更新 `data/templates.json` 後請同步將陣列內容以 `const TEMPLATES_DATA = [...];` 寫入 `assets/js/data.js`。

### 5.4 ZIP 打包狀態說明
目前所有樣板的 `hasZip` 均為 `false`，主展示站與詳情頁按鈕顯示為 **「ZIP 待打包」**（`disabled`），不連結至不存在的壓縮檔。未來如需批次打包，可將壓縮檔輸出至 `downloads/template-xxx-slug.zip` 並將 `hasZip` 更新為 `true`。

---

## 6. 品質與驗收摘要
- **頁面完整性**：24 套 × 12 頁 = **288 頁**全數實作，無任何「建置中／Coming Soon」空殼，每頁皆為單一 `<h1>`、語意化 HTML5 與完整 SEO/OG/Schema 設定。
- **連結與圖片檢查**：288 頁內部 `.html` 連結 **0 錯誤**；全站共 **741 處** 圖片均經 HTTP 200 驗證並於 Microsoft Edge Headless（1440×2200）實測載入無破圖（`brokenCount: 0`）。
- **RWD 與對比**：桌機（1440px）與手機（390px）實測橫向溢出均為 **0**，繁體中文選單與漢堡抽屜皆具備高對比可讀性。

---

## 7. 授權與免責提醒
本專案所有樣板使用之 Unsplash 攝影圖庫照片僅作為視覺設計示意。正式交付客戶或商業上線前，請務必依各樣板 `assets/img/image-sources.md` 指引替換為客戶自有或已取得合法商業授權之圖片，並更新聯絡資訊、Canonical URL 與 Schema 資料。
