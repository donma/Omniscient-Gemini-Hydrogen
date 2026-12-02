# Template 019 — Home Decor（棲木軟裝｜KŌKI LIVING）

## 1. 樣板介紹
本樣板專為居家軟裝設計、空間陳設與生活選品品牌打造，採用「建築生活誌（Architectural Living Magazine）」編輯排版語言，融合暖白亞麻底色（`#f8f6f1`）、溫潤白橡木棕（`#7c6348`）與炭黑墨字（`#22201d`），完整建置 12 個可獨立運作且風格一致的繁體中文頁面。

## 2. 適合產業
- 居家軟裝設計工作室與陳設師
- 實木家具、天然亞麻織品與生活陶器選物店
- 老屋翻新與新成屋全室配置顧問

## 3. 版型說明
- **導覽列**：期刊期號條（Issue Strip）搭配 11 項高對比繁體中文導覽，行動版為左側滑出式雜誌目錄抽屜。
- **首頁節奏**：不對稱雜誌封面 Hero → 四個場域生活敘事 → 五色材質色票板 → 軟裝企劃章節 → 居家案例跨頁 → 屋主手記 → 諮詢預約。

## 4. 12 頁檔案說明
- `index.html`：雜誌封面首頁（含 `LocalBusiness` JSON-LD）
- `about.html`：品牌誌、設計哲學與三人策展團隊
- `services.html`：Chapter 01–03 軟裝企劃方案總覽
- `service-detail.html`：全室軟裝整合企劃交付清單與預算參考
- `portfolio.html`：跨頁式居家案例作品集
- `reviews.html`：入住半年後的屋主真實回饋
- `faq.html`：可展開收合的常見問題手風琴
- `booking.html`：預約軟裝諮詢表單（含前端假送出回饋）
- `process.html`：六階段軟裝落地流程
- `blog.html`：生活誌專欄列表
- `blog-detail.html`：單篇專欄深度文章（含 `Article` JSON-LD）
- `contact.html`：工作室地址、Google Map 嵌入與線上留言表單

## 5. 如何修改品牌名稱
在所有 HTML 檔案中搜尋 `棲木軟裝` 與 `KŌKI LIVING`，替換為您的品牌中文與英文名稱即可；頁首的 `ISSUE NO. 19` 期號條亦可依季節或專案名稱調整。

## 6. 如何替換圖片
圖片目前使用經過驗證的 Unsplash 居家空間攝影 URL，您可以直接於各 HTML 檔案中的 `<img>` 標籤更換 `src` 與 `alt` 屬性，或將客戶實景照片放進 `assets/img/` 後改為相對路徑。

## 7. 圖片來源注意事項
本樣板內所有外部圖片僅作為設計版型示意，正式交付客戶上線前，請務必替換為客戶自有攝影作品或已取得商業授權之圖片（詳見 `assets/img/image-sources.md`）。

## 8. 如何修改 Line / IG / 電話
請至各頁面的 `<footer>` 區塊與 `contact.html` 中，修改 `02-2368-4190`、`studio@kokiliving.tw`、`@kokiliving` 與 `@kokiliving.tw` 為實際聯絡資訊，並同步更新 `index.html` 的 JSON-LD 結構化資料。

## 9. 如何修改 Google Map
開啟 `contact.html`，找到 `<div class="map-container">` 內的 `<iframe>`，將 `src` 中的經緯度參數 `q=25.0273,121.5318` 替換為目標地址或經緯度即可。

## 10. 如何修改 SEO title / description
每個 HTML 檔案的 `<head>` 皆已配置獨立的 `<title>`、`<meta name="description">` 與 Open Graph（`og:title`、`og:description`、`og:image`）標籤，可依各頁實際服務地區與關鍵字調整。

## 11. 如何修改 CTA
主行動呼籲按鈕樣式為 `.btn-editorial` 與 `.btn-outline-editorial`，可在 `index.html`、`services.html` 與 `service-detail.html` 中修改按鈕文字或連結目標。

## 12. ZIP 尚未打包說明
本樣板目前以未壓縮的完整靜態檔案目錄形式提供（`hasZip: false`），方便設計師直接開啟瀏覽器檢視與二次開發，待全系列定案後再統一打包為 ZIP。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
