# MISTWOOD 霧森夜癒｜Night Spa 靜態網頁樣板（T009）

## 1. 樣板介紹
本樣板為專為深夜植物芳療館、頌缽音療空間與私人靜謐湯屋設計的 12 頁全靜態商業網站，採用深森林炭黑底（`#0b1410`）與墨綠表面（`#13221c`）搭配柔和鼠尾草綠（`#9db8a0`），結合全螢幕霧氣感官 Hero、居中分割導覽與垂直療程時間軸。

## 2. 適合產業
- 夜間限定 SPA 與舒眠芳療館
- 頌缽聲浴與冥想靜修空間
- 私人獨立湯屋與草本蒸氣會所

## 3. 版型說明
- **首頁 Hero**：100vh 霧氣植物感官全螢幕 Hero + `20:00 — 02:00` 靜謐營業徽章
- **導覽列**：居中品牌徽標雙側分割導覽（1220px 以下切換右側滑出抽屜選單）
- **療程區**：垂直療程時間軸（Vertical Ritual Timeline with Duration）
- **空間區**：全景獨立套房卡片（Sanctuary Suites Panoramic Cards）
- **頁尾**：禪意雙欄靜謐時段頁尾（Zen Two-Column Quiet-Hours Footer）

## 4. 12 頁檔案說明
- `index.html`：品牌首頁（含 `DaySpa` LocalBusiness JSON-LD）
- `about.html`：靜謐哲學、15 Lux 規範與療癒師團隊
- `services.html`：60 至 150 分鐘夜間療程時間軸與三款基底精油
- `service-detail.html`：招牌「暗夜玄武岩溫敷深層療程」深度解析
- `portfolio.html`：三間全隔音芳療套房全景展示
- `reviews.html`：賓客睡眠改善真實評價
- `faq.html`：常見問題（含手風琴展開互動）
- `booking.html`：深夜時段線上預約表單（含模擬送出確認）
- `process.html`：四階段夜間感官降噪體驗流程
- `blog.html`：霧森感官誌專欄列表
- `blog-detail.html`：岩蘭草夜間修復專題文章頁（含 `Article` JSON-LD）
- `contact.html`：大安區館址、交通指引與包場洽詢表單

## 5. 如何修改品牌名稱
使用編輯器全域搜尋並替換 `MISTWOOD` 與 `霧森夜癒`，並同步更新各頁 `<title>` 與頁尾版權宣告。

## 6. 如何替換圖片
所有圖片目前皆使用經驗證的 Unsplash 攝影 URL，直接替換各 HTML 檔案中的 `<img src="...">` 與 `og:image` 即可；建議替換為 1200px 寬以上之低光源深色調實景攝影。

## 7. 圖片來源注意事項
本樣板圖片僅作為設計示意。正式交付客戶前，請替換為客戶自有攝影作品或已取得商業授權之圖片（詳見 `assets/img/image-sources.md`）。

## 8. 如何修改 Line / IG / 電話
請於各頁 `.drawer-footer`、`.site-footer` 及 `contact.html` 中修改 `@mistwood.spa`、`@mistwood.taipei` 與 `(02) 2708-9412`。

## 9. 如何修改 Google Map
於 `contact.html` 的「Location & Hours」區塊中替換地址文字，或嵌入客戶專屬的 Google Maps `<iframe>` 嵌碼。

## 10. 如何修改 SEO title / description
每頁 `<head>` 皆獨立配置 `<title>`、`<meta name="description">` 與 Open Graph 標籤，請依實際門市名稱與地區關鍵字調整。

## 11. 如何修改 CTA
主導覽列 `.nav-cta-pill`、Hero 按鈕與右下角 `.floating-reserve` 預設連結至 `booking.html`，可依需求改為外部預約系統網址。

## 12. ZIP 尚未打包說明
目前 `template.json` 中 `"hasZip": false`，代表本樣板尚未打包為 `downloads/template-009-night-spa.zip`，可直接以資料夾部署或於後續執行統一打包。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
