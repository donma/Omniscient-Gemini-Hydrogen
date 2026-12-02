# Template 006｜AI SaaS（NexFlow AI 智流雲）設計與施工 Prompt

本樣板不是一般 Hero + 三卡片 + FAQ + CTA 的公版結構。

## 1. 樣板一句話定位
專為企業級 AI 工作流編排與開發者 SaaS 平台打造的深空發光 Bento Grid 現代資訊網站，以互動式 Prompt 預覽主控台與非對稱算力方塊展現產品技術力。

## 2. 適合產業
- AI SaaS 與智能代理編排平台
- 企業級 RAG 知識庫與 LLMOps 工具
- API 開發者基礎設施與雲端算力平台
- B2B 自動化與數據工作流軟體

## 3. 不適合產業
- 傳統餐飲、烘焙早午餐或實體零售門市
- 需要大量暖色生活感的居家或親子品牌
- 極簡黑白畫冊型時尚精品

## 4. 視覺方向
以深空黑（`#07090f`）為基底，搭配毛玻璃感 Bento 圓角卡片（`#111625`、`24px` 圓角）與 64px 極細科技網格底紋，透過頂部徑向發光光暈凸顯 AI 算力引擎的未來感與工程可信度。

## 5. 色彩策略
- 主背景：`#07090f`（深空黑）
- 卡片底色：`rgba(17, 22, 37, 0.72)` 搭配 `1px solid rgba(255, 255, 255, 0.08)`
- 主強調漸層：`#6366f1`（電光靛紫）至 `#22d3ee`（賽博青）
- 高對比文字：`#f8fafc`（主標）、`#cbd5e1`（內文）、`#94a3b8`（輔助說明），確保暗色背景閱讀無礙

## 6. 版型策略
採用 **Bento Grid 現代資訊版**（12 欄 CSS Grid 非對稱跨欄組合，如 7+5、4+8、6+6），將產品功能、SLA 指標、SDK 程式碼與客戶 ROI 案例封裝為獨立資訊方塊。

## 7. Hero Pattern
`centered-glow-prompt-preview-hero`：置中發光大標搭配雙膠囊 CTA，下方直接內嵌可切換 4 種真實企業情境（客服分流、財報 RAG、SQL 查詢、程式碼審查）的互動式 Prompt 預覽主控台。

## 8. Navigation Pattern
`floating-pill-navbar-with-cta`：桌機版採用懸浮膠囊導覽列（含「探索更多」下拉選單與「預約 Demo」漸層按鈕），行動版自動切換為高對比右側滑出式抽屜（Right Mobile Drawer），涵蓋全站 12 頁連結。

## 9. Content Rhythm
`interactive-bento-capabilities-workflow-pricing-api-docs`：互動 Prompt 控制台 → 非對稱 Bento 核心能力模組 → 客戶自動化 ROI 實證卡片 → SDK 多語言程式頁籤 → 雙膠囊轉換 CTA → 電子報與網站地圖頁尾。

## 10. 圖片風格要求
以深色調科技硬體、抽象 3D 神經網路、數據儀表板與現代化工程團隊協作空間為主，避免過於明亮或生活化的日常照片。

## 11. 圖片數量要求
全站 12 頁共配置超過 25 處實景/視覺圖片（均來自已驗證之 `tech` 與 `cowork` 圖庫），並皆附有語意化 `alt` 屬性與圓角裁切。

## 12. 12 頁內容定位
1. `index.html`：互動 Prompt Hero、Bento 功能矩陣、ROI 案例與 SDK 整合
2. `about.html`：台北研發總部願景、團隊規模數據與核心領導層介紹
3. `services.html`：六大 AI 模組 Bento 展示與月繳/年繳切換計費表
4. `service-detail.html`：Enterprise Agent Engine 四層防護架構與部署規格
5. `portfolio.html`：可依產業篩選（金融/電商/製造/軟體）的 ROI 案例集
6. `reviews.html`：CTO 與技術副總的實名星級見證與企業留存指標
7. `faq.html`：涵蓋資料隱私、VPC 部署、RAG 準確率與 BYOK 的手風琴問答
8. `booking.html`：14 天沙盒試用與架構師 Demo 預約表單（含即時回饋）
9. `process.html`：Day 1 至 Week 4 的標準化四階段企業導入路線圖
10. `blog.html`：可依主題篩選的工程技術專欄列表
11. `blog-detail.html`：Hybrid Search 與 Rerank 深度技術長文（含 `Article` JSON-LD）
12. `contact.html`：台北信義總部聯絡資訊與多通路技術支援表單

## 13. SEO 關鍵字策略
鎖定「企業級 AI 工作流」、「Hybrid RAG 知識庫」、「多模型動態路由」、「AI Agent 編排平台」、「SOC2 私有雲 AI」等高意圖 B2B 繁體中文關鍵字，於 `index.html` 埋設 `Organization` Schema，於 `blog-detail.html` 埋設 `Article` Schema。

## 14. CTA 策略
`dual-pill-start-free-and-book-demo`：全站貫徹雙膠囊按鈕策略，主按鈕引導「免費試用 / 預約 Demo」（`booking.html`），次按鈕引導「查看架構 / 聯絡團隊」，並於頁尾設置雙週報訂閱。

## 15. RWD 規則
- `> 1080px`：顯示完整懸浮膠囊導覽列與雙按鈕
- `<= 1080px`：隱藏桌機導覽連結，啟用漢堡按鈕與右側滑出式抽屜
- `<= 900px`：Prompt 預覽台改為上下堆疊，所有 Bento Grid 卡片統一為滿版 12 欄
- `<= 640px`：縮小 Hero 與卡片內距，表單改為單欄呈現

## 16. 可替換內容
品牌名稱（NexFlow AI 智流雲）、台北總部地址與電話、Bento 數據指標、定價方案金額、SDK 程式碼範例與客戶案例名稱皆可依實際客戶需求直接替換。

## 17. 禁止事項
- 禁止使用低對比灰字造成暗底閱讀困難
- 禁止使用未驗證或破圖的圖片網址
- 禁止在手機版出現水平捲軸溢位或導覽列折行崩壞

## 18. 與相似樣板的差異說明
本樣板採用懸浮膠囊導覽列、深空漸層發光光暈與圓角毛玻璃 Bento Grid 模組，並內建互動式 Prompt 預覽台；與 `template-002`（資安戰情室的嚴肅方正網格線條）及 `template-023`（共享空間的淺白瑞士極簡 Bento）在視覺語言與互動節奏上完全區隔。
