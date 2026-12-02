# Template 015 — Brunch Cafe（麥日光 MATIN BAKERY & BRUNCH）

## 1. 樣板介紹
本樣板專為早午餐咖啡館、酸種麵包烘焙坊與全日早餐品牌打造，採用「晨間報刊雜誌（Morning Editorial Masthead）」排版語言，以明亮奶油色（`#fdf8ef`）、暖麥色（`#f5ead6`）、暖陶土橘（`#b85d38`）與深焙墨字（`#2c241e`）構成高對比閱讀體驗，完整建置 12 個獨立繁體中文 HTML 頁面。

## 2. 適合產業
- 早午餐餐廳與社區型咖啡館
- 手工酸種麵包、可頌與肉桂捲烘焙坊
- 重視產地履歷與生活雜誌感的輕食品牌

## 3. 版型說明
- **導覽列**：置中刊頭（Centered Masthead）搭配 11 項高對比繁體中文子選單；行動版於左側配置漢堡按鈕，點擊展開左側報刊目錄抽屜。
- **首頁節奏**：晨間餐桌 Hero → 報刊分欄早午餐單 → 料理故事跨頁特輯 → 晨光誌與空間索引 → 週末訂位與麵包預留 CTA → 咖啡郵戳頁尾。

## 4. 12 頁檔案說明
- `index.html`：晨間報刊首頁（含 `CafeOrCoffeeShop` JSON-LD）
- `about.html`：烘焙故事與三位主理團隊
- `services.html`：可篩選類別的四欄報刊式早午餐單
- `service-detail.html`：招牌酪梨水波蛋酸種食材與過敏原詳情
- `portfolio.html`：店內採光空間與早午餐料理跨頁寫真
- `reviews.html`：食客口碑與報刊剪報牆
- `faq.html`：可展開收合的常見問題手風琴
- `booking.html`：週末訂位與整顆酸種麵包預留表單
- `process.html`：六階段酸種烘焙工藝時間軸
- `blog.html`：晨光誌專欄索引
- `blog-detail.html`：單篇專欄深度文章（含 `Article` JSON-LD）
- `contact.html`：富錦街門市地址、Google Map 嵌入與外燴洽詢表單

## 5. 如何修改品牌名稱
在所有 HTML 檔案中搜尋 `麥日光` 與 `MATIN`，替換為您的品牌中文與英文名稱即可；頁首的發行期號條 `VOL. 15` 亦可依季節或分店名稱調整。

## 6. 如何替換圖片
圖片目前使用經過驗證的 Unsplash 早午餐與咖啡攝影 URL，您可以直接於各 HTML 檔案的 `<img>` 標籤更換 `src` 與 `alt` 屬性，或將實景照片放進 `assets/img/` 後改為相對路徑。

## 7. 圖片來源注意事項
本樣板內所有外部圖片僅作為設計版型示意，正式交付客戶上線前，請務必替換為客戶自有攝影作品或已取得商業授權之圖片（詳見 `assets/img/image-sources.md`）。

## 8. 如何修改 Line / IG / 電話
請至各頁面的 `<footer>` 區塊與 `contact.html` 中，修改 `02-2765-4318`、`hello@matinbrunch.tw`、`@matin.brunch` 與 `@matinbrunch` 為實際聯絡資訊，並同步更新 `index.html` 的 JSON-LD 結構化資料。

## 9. 如何修改 Google Map
開啟 `contact.html`，找到 `<div class="map-container">` 內的 `<iframe>`，將 `src` 中的經緯度參數 `q=25.0604,121.5594` 替換為目標門市地址或經緯度即可。

## 10. 如何修改 SEO title / description
每個 HTML 檔案的 `<head>` 皆已配置獨立的 `<title>`、`<meta name="description">` 與 Open Graph（`og:title`、`og:description`、`og:image`）標籤，可依實際門市商圈關鍵字調整。

## 11. 如何修改 CTA
主行動呼籲按鈕樣式為 `.btn-primary` 與 `.btn-outline`，可在 `index.html`、`services.html` 與 `service-detail.html` 中修改按鈕文字或連結目標。

## 12. ZIP 尚未打包說明
本樣板目前以未壓縮的完整靜態檔案目錄形式提供（`hasZip: false`），方便設計師直接開啟瀏覽器檢視與二次開發，待全系列定案後再統一打包為 ZIP。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
