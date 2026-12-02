# Template 021 — Local Farm（山霧谷小農｜SHANWU VALLEY FARM）

## 1. 樣板介紹
本樣板專為在地小農、自然農法茶園、產地餐桌與食農教育品牌打造，採用大地亞麻底色（`#f5f2eb`）、縱谷砂色（`#e6e2d6`）、苔蘚綠（`#3d5a3c`）與泥土棕（`#8c5a3c`），結合 `Noto Serif TC` 與 `Noto Sans TC` 雙字體，建置 12 個風格一致且可獨立運行的繁體中文靜態頁面。

## 2. 適合產業
- 自然農法、有機認證小農與家庭農場
- 產地體驗旅遊、手揉茶工坊與食農教育基地
- 季節鮮採蔬果箱訂閱與餐廳契作供應商

## 3. 版型說明
- **導覽列**：上方為苔蘚綠經緯度與首頁章節錨點條（`Ch.01`–`Ch.04`），下方為 11 項高對比繁體中文導覽；手機版漢堡按鈕置於左側，點擊展開左側滑出抽屜。
- **首頁節奏**：地平線縱谷開場 Hero → `Chapter 01` 土壤與微生物 → `Chapter 02` 二十四節氣 → `Chapter 03` 農誌時間軸 → `Chapter 04` 產地行與旬味箱 → 手作等高線座標頁尾。

## 4. 12 頁檔案說明
- `index.html`：章節式長卷軸首頁（含 `LocalBusiness` JSON-LD）
- `about.html`：十年返鄉復耕故事與三位農人介紹
- `services.html`：產地行、鮮採箱、製茶工坊與主廚契作總覽
- `service-detail.html`：二十四節氣鮮採旬味箱詳細規格
- `portfolio.html`：支援四季篩選的節氣農誌時間軸
- `reviews.html`：合作主廚、茶室與訂閱家庭真實回饋
- `faq.html`：可展開收合的來訪與訂購常見問題手風琴
- `booking.html`：線上預約產地行表單（含前端假送出回饋）
- `process.html`：六階段自然農法耕作流程
- `blog.html`：縱谷風土專欄列表
- `blog-detail.html`：蜜香紅茶生態專欄全文（含 `Article` JSON-LD）
- `contact.html`：舞鶴台地聯絡資訊、Google Map 嵌入與留言表單

## 5. 如何修改品牌名稱
於所有 HTML 檔案中搜尋 `山霧谷小農` 與 `Shanwu Valley Farm`（或 `SHANWU VALLEY`），替換為您的農場中文與英文名稱即可。

## 6. 如何替換圖片
目前所有圖片皆使用經過驗證的 Unsplash 農場攝影 URL，您可直接修改各 HTML 中 `<img>` 的 `src` 與 `alt` 屬性，或將實景照片放入 `assets/img/` 後改為相對路徑。

## 7. 圖片來源注意事項
本樣板內所有外部圖片僅作為設計版型示意，正式交付客戶上線前，請務必替換為客戶自有攝影作品或已取得商業授權之圖片（詳見 `assets/img/image-sources.md`）。

## 8. 如何修改 Line / IG / 電話
請至各頁面的 `<footer>` 與 `contact.html` 中，修改 `03-887-4210`、`hello@shanwuvalley.tw`、`@shanwuvalley` 與 `@shanwuvalley.tw`，並同步更新 `index.html` 的 JSON-LD 結構化資料。

## 9. 如何修改 Google Map
開啟 `contact.html`，找到 `<div class="map-container">` 內的 `<iframe>`，將 `src` 中的經緯度 `q=23.4658,121.3512` 替換為實際農場地址或經緯度，並同步更新頁尾的座標文字。

## 10. 如何修改 SEO title / description
每個 HTML 檔案的 `<head>` 皆已配置獨立的 `<title>`、`<meta name="description">` 與 Open Graph 標籤，可依實際產區與作物關鍵字調整。

## 11. 如何修改 CTA
主要按鈕樣式為 `.btn-moss`、`.btn-soil` 與 `.btn-outline`，可在 `index.html`、`services.html` 與 `service-detail.html` 中修改按鈕文案與目標連結。

## 12. ZIP 尚未打包說明
本樣板目前以未壓縮的完整靜態檔案目錄形式提供（`hasZip: false`），方便設計師直接檢視與二次開發。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
