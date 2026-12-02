# MAISON NOIR 墨韻高訂時裝屋｜Fashion Boutique 靜態網頁樣板（T003）

## 1. 樣板介紹
本樣板為專為高級訂製服、設計師精品店與極簡時裝品牌設計的 12 頁全靜態商業網站，採用極致純黑底（`#0a0a0a`）搭配雪花石膏白（`#f5f5f3`）與冷銀灰（`#9a9a95`），展現黑白灰精品留白與時裝雜誌編輯美學。

## 2. 適合產業
- 高級訂製時裝屋（Haute Couture / Bespoke Tailoring）
- 設計師服飾品牌、極簡精品選品店
- 私人衣櫥顧問、婚紗與晚宴禮服沙龍

## 3. 版型說明
- **首頁 Hero**：不對稱雜誌封面結構（Asymmetric Editorial Runway Cover）
- **導覽列**：頂部極簡展開導覽列 + **左側**漢堡按鈕與左側滑出全站抽屜
- **畫冊區**：錯落式季節畫冊（Staggered Lookbook Gallery with Captions）
- **服務區**：雙欄極細邊框高訂服務表（Editorial Two-Column Bespoke Tailoring）
- **頁尾**：超大滿版 `MAISON NOIR` 字標與台北、東京、巴黎、米蘭城市據點

## 4. 12 頁檔案說明
- `index.html`：雜誌封面首頁（含 `ClothingStore` / LocalBusiness JSON-LD）
- `about.html`：品牌黑白哲學與三位工坊主理人介紹
- `services.html`：四重訂製服務總覽與價格區間
- `service-detail.html`：代表作「建築感雙面羊毛長大衣」細節解析
- `portfolio.html`：季節畫冊（含大衣、煙裝、真絲分類篩選）
- `reviews.html`：建築師、策展人與藏家真實見證
- `faq.html`：訂製期程、修改規範與海外服務手風琴問答
- `booking.html`：私密沙龍試裝預約表單（含模擬送出確認）
- `process.html`：四階段 36 道高訂工藝流程
- `blog.html`：時尚誌編輯筆記列表（含分類篩選）
- `blog-detail.html`：雙面羊毛深度專題（含 `Article` JSON-LD）
- `contact.html`：台北旗艦位置、聯絡資訊與商務洽詢表單

## 5. 如何修改品牌名稱
使用編輯器全域搜尋並替換 `MAISON NOIR` 與 `墨韻高訂時裝屋`，並同步更新頁尾 `.footer-wordmark` 超大字標。

## 6. 如何替換圖片
所有圖片目前皆使用經驗證的 Unsplash `fashion` 主題 URL，直接替換各 HTML 中的 `<img src="...">` 與 `og:image` 即可；CSS `.editorial-img` 預設套用黑白灰階濾鏡，可依需求於 `assets/css/style.css` 調整。

## 7. 圖片來源注意事項
本樣板圖片僅作為設計示意。正式交付客戶前，請替換為客戶自有形象攝影或已取得商業授權之圖片（詳見 `assets/img/image-sources.md`）。

## 8. 如何修改 Line / IG / 電話
請於 `contact.html`、`booking.html` 及各頁 `.left-drawer` 與 `.footer-cities` 區塊中修改 `@maisonnoir.taipei` 與 `+886-2-2708-9410`。

## 9. 如何修改 Google Map
於 `contact.html` 的旗艦沙龍資訊區塊中替換地址文字，或嵌入客戶專屬的 Google Maps `<iframe>`。

## 10. 如何修改 SEO title / description
每頁 `<head>` 皆獨立配置 `<title>`、`description` 與 Open Graph 標籤，請依實際門市名稱與地區關鍵字微調。

## 11. 如何修改 CTA
主導覽列右側 `.header-cta` 與各頁底線 CTA 預設連結至 `booking.html`，可依需求改為外部預約系統網址。

## 12. ZIP 尚未打包說明
目前 `template.json` 中 `"hasZip": false`，代表本樣板尚未打包為 `downloads/template-003-fashion-boutique.zip`，可直接以資料夾部署或於後續執行統一打包。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
