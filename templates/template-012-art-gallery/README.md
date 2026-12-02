# MOKU GALLERY 墨境當代藝廊｜Art Gallery 靜態網頁樣板（T012）

## 1. 樣板介紹
本樣板為專為當代藝術畫廊、私人美術館與策展顧問機構設計的 12 頁全靜態商業網站，採用炭灰展牆底色（`#18181b`）搭配藝廊黃銅金（`#d6b88d`），結合桌機常駐左側 240px 垂直導覽軌（Left Rail）與美術館圖錄式排版。

## 2. 適合產業
- 當代藝術畫廊（Contemporary Art Gallery）
- 私人美術館、藝術基金會展覽空間
- 企業藝術策展顧問、建築公共藝術團隊

## 3. 版型說明
- **導覽軌**：桌機版常駐左側 240px 垂直導覽軌；1024px 以下切換為頂部列搭配左側漢堡與左滑出抽屜
- **首頁 Hero**：策展圖版（Exhibition Plate）左文右框設計，呈現展期、策展人與作品實景
- **作品圖錄**：博物館說明牌（Placard）標註網格，完整列出編目號、媒材、尺寸與典藏狀態
- **頁尾**：與左側導覽軌對齊的精簡版權頁尾（Colophon）

## 4. 12 頁檔案說明
- `index.html`：藝廊首頁（含 `ArtGallery` / `LocalBusiness` JSON-LD）
- `about.html`：空間哲學與策展登錄團隊
- `services.html`：私人典藏、建築配置、委託創作與保存管理四大服務
- `service-detail.html`：當期特展《靜默的物質性》策展論述與展間動線
- `portfolio.html`：當期展覽作品圖錄（含媒材分類篩選互動）
- `reviews.html`：藏家與建築師合作評語
- `faq.html`：觀展與典藏常見問題（含手風琴展開互動）
- `booking.html`：私人鑑賞室預約表單（含模擬送出確認訊息）
- `process.html`：四階段典藏與布展流程
- `blog.html`：藝術評論與策展隨筆列表
- `blog-detail.html`：策展專論文章頁（含 `Article` JSON-LD）
- `contact.html`：台北大直展館地址、交通資訊與洽詢表單

## 5. 如何修改品牌名稱
使用編輯器全域搜尋並替換 `MOKU GALLERY`、`MOKU` 與 `墨境當代藝廊`，並同步更新各頁 `<title>` 與頁尾 `.colophon-title`。

## 6. 如何替換圖片
所有圖片目前皆使用經驗證的 Unsplash 攝影 URL，直接替換各 HTML 檔案中的 `<img src="...">` 與 `og:image` 即可；建議替換為 1200px 寬以上之展場實景與作品高解析圖檔。

## 7. 圖片來源注意事項
本樣板圖片僅作為設計示意。正式交付客戶前，請替換為客戶自有作品攝影或已取得商業授權之圖片（詳見 `assets/img/image-sources.md`）。

## 8. 如何修改 Line / IG / 電話
請於 `index.html`、`contact.html`、`booking.html` 及各頁頁尾 `.colophon-list` 區塊中修改 `@mokugallery.taipei`、`@mokugallery` 與 `(02) 2532-8812`。

## 9. 如何修改 Google Map
於 `contact.html` 的聯絡資訊區塊中替換大直展館地址文字，或嵌入客戶專屬的 Google Maps `<iframe>` 嵌碼。

## 10. 如何修改 SEO title / description
每頁 `<head>` 皆獨立配置 `<title>`、`<meta name="description">` 與 Open Graph 標籤，請依實際藝廊名稱與展覽主題調整。

## 11. 如何修改 CTA
左側導覽軌底部的 `.rail-cta` 與各頁主要按鈕預設連結至 `booking.html`，可依需求改為外部預約系統（如 Calendly / LINE 官方帳號）網址。

## 12. ZIP 尚未打包說明
目前 `template.json` 中 `"hasZip": false`，代表本樣板尚未打包為 `downloads/template-012-art-gallery.zip`，可直接以資料夾部署或於後續執行統一打包。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
