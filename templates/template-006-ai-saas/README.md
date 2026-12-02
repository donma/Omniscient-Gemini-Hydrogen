# Template 006｜AI SaaS（NexFlow AI 智流雲）使用說明

## 1. 樣板介紹
本樣板為「全職設計視角」專案之第 006 號作品（**AI SaaS**），以深空黑（`#07090f`）、電光靛紫至賽博青漸層（`#6366f1` → `#22d3ee`）與毛玻璃 Bento Grid 為核心設計語言，專為 AI 工作流平台、企業 SaaS 與開發者工具打造。

## 2. 適合產業
- 企業級 AI Agent 與工作流自動化平台
- RAG 知識庫、LLMOps 與模型路由服務
- 雲端 API 基礎設施與 B2B 科技軟體公司

## 3. 版型說明
- **導覽列**：懸浮膠囊型導覽列（Floating Pill Navbar）搭配右側行動版抽屜選單
- **首頁 Hero**：置中發光大標 + 4 種情境可切換的互動式 Prompt 預覽主控台
- **內容結構**：12 欄非對稱 Bento Grid 資訊方塊、ROI 數據卡片、SDK 程式頁籤與現代 SaaS 雙週報頁尾

## 4. 12 頁檔案說明
| 檔案名稱 | 頁面名稱 | 核心用途 |
|---|---|---|
| `index.html` | 首頁 | Prompt 互動預覽、Bento 核心模組、ROI 案例與 SDK 整合 |
| `about.html` | 關於團隊 | 研發總部介紹、規模指標與創辦團隊 |
| `services.html` | 解決方案 | 六大功能模組與月繳/年繳切換計費表 |
| `service-detail.html` | 方案詳情 | 旗艦 Agent Engine 四層架構與部署規格 |
| `portfolio.html` | 客戶案例 | 依產業分類篩選的企業自動化成果 |
| `reviews.html` | 客戶見證 | 企業技術主管實名評價與留存指標 |
| `faq.html` | 常見問題 | 資安、VPC、RAG 與計費手風琴問答 |
| `booking.html` | 預約 Demo | 14 天沙盒試用與架構師 Demo 預約表單 |
| `process.html` | 導入流程 | 4 週標準化企業上線時間軸 |
| `blog.html` | 技術專欄 | 依主題篩選的 AI 工程技術文章列表 |
| `blog-detail.html` | 專欄文章 | Hybrid RAG 架構深度長文（含 Article Schema） |
| `contact.html` | 聯絡我們 | 台北總部資訊與技術支援聯絡表單 |

## 5. 如何修改品牌名稱
在所有 `.html` 檔案中搜尋 `NexFlow AI` 與 `NexFlow AI 智流雲`，替換為您的品牌名稱，並同步更新 `.brand-mark` 內的 SVG 圖示即可。

## 6. 如何替換圖片
開啟各頁面 HTML，找到 `<img src="https://images.unsplash.com/...">` 標籤，將 `src` 替換為您存放於 `assets/img/` 的本地圖片或已授權圖片 URL，並保留語意化 `alt` 描述。

## 7. 圖片來源注意事項
本樣板目前使用之 Unsplash 圖片僅作為設計示意用途，正式交付客戶上線前，請務必替換為客戶自有攝影或已取得商業授權之圖片資源。詳細清單請見 `assets/img/image-sources.md`。

## 8. 如何修改 Line / IG / 電話
請於頁尾 `.footer-col`、`.footer-links` 以及 `contact.html` 中搜尋 `(02) 8789-4200`、`@nexflow-ai` 與 `https://line.me`，替換為實際聯絡方式。

## 9. 如何修改 Google Map
目前 `contact.html` 右側卡片呈現台北總部地址與環境圖；若需嵌入互動式地圖，可於該卡片內替換為 Google Maps `<iframe>` 嵌入碼（建議設定 `border-radius: 16px` 維持 Bento 圓角一致性）。

## 10. 如何修改 SEO title / description
每個 `.html` 檔案的 `<head>` 區塊皆包含獨立的 `<title>`、`<meta name="description">` 與 Open Graph（`og:title`、`og:description`）標籤；`index.html` 另含 `Organization` JSON-LD，`blog-detail.html` 含 `Article` JSON-LD，可直接依品牌資料修改。

## 11. 如何修改 CTA
全站主轉換按鈕皆導向 `booking.html`（預約 Demo 與 14 天試用）及 `contact.html`。您可在各頁面搜尋 `btn-primary` 調整文案或連結目標。

## 12. ZIP 尚未打包說明
依據專案規格，本樣板目前 `hasZip` 為 `false`，尚未打包為 `downloads/template-006-ai-saas.zip`。待最後統整階段將統一執行靜態資源壓縮打包。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
