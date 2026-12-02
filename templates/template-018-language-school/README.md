# T018 Language School — 晴空語學學院 SKYWARD ACADEMY

## 1. 樣板介紹
本樣板為「全職設計視角」專案之 T018 號靜態網頁樣板，採用教育皇家藍（`#1d4ed8`）、陽光黃（`#f59e0b`）與晨光淺灰白（`#f8fafc`），搭配 `Plus Jakarta Sans` 與 `Noto Sans TC` 打造明快專業的現代語言學院官網。

## 2. 適合產業
雅思／托福／多益檢定補習班、日語檢定學院、成人小班制英語會話中心、商務外語培訓機構。

## 3. 版型說明
採用「Pricing-first 方案導向型」結構，首頁即配置互動式語言程度選擇器與 3 階透明學費比較表（支援單期／雙期切換），搭配右側滑出抽屜選單與四大校區頁尾。

## 4. 12 頁檔案說明
- `index.html`：品牌首頁（分級互動 Hero、三階學費方案、分數跨越榜單、教學法與預約 CTA）
- `about.html`：辦學理念、三大教學支柱與中外師資介紹
- `services.html`：完整學費方案比較與分科課程矩陣
- `service-detail.html`：IELTS 雅思高分實戰營 12 週課綱詳情
- `portfolio.html`：可依 IELTS / JLPT / TOEIC 篩選的學員高分榜單
- `reviews.html`：Google 4.9 星學員真實回饋
- `faq.html`：費用、補課、教材與重修保證手風琴問答
- `booking.html`：線上免費程度測驗預約表單（含展示用假送出回饋）
- `process.html`：5 階段系統化學習地圖
- `blog.html`：語言學習與檢定專欄列表
- `blog-detail.html`：專欄文章內頁（含 Article JSON-LD）
- `contact.html`：四大校區位置與聯絡表單

## 5. 如何修改品牌名稱
在所有 HTML 檔案中搜尋 `晴空語學學院` 與 `SKYWARD ACADEMY`，替換為您的學院中英文名稱即可。

## 6. 如何替換圖片
所有圖片皆為遠端示意網址，請依 `assets/img/image-sources.md` 對照替換為實際教室與師資攝影（例如 `assets/img/campus.jpg`）。

## 7. 圖片來源注意事項
本樣板內含之 Unsplash 圖片僅作為設計與排版示意使用，正式交付商業上線前請務必替換為客戶自有影像或已取得商業授權之圖片。

## 8. 如何修改 LINE / IG / 電話
請於各頁 `<footer>` 及 `contact.html` 中搜尋 `@skyward-edu` 與 `02-2775-8820`，替換為實際客服資訊。

## 9. 如何修改 Google Map
可於 `contact.html` 的校區資訊卡片下方嵌入各分校對應的 Google Maps `<iframe>`。

## 10. 如何修改 SEO title / description
請於每個 HTML 檔案的 `<head>` 區塊修改 `<title>`、`<meta name="description">` 與 `og:*` 標籤，並更新 `index.html` 內的 `Organization` JSON-LD。

## 11. 如何修改 CTA
導覽列右側 `.nav-placement-btn` 與各頁 `.btn--primary` / `.btn--yellow` 皆連結至 `booking.html`，可直接替換為外部預約系統網址（如 Calendly 或官方 LINE 預約表單）。

## 12. ZIP 尚未打包說明
本樣板目前處於候選開發狀態（`hasZip: false`），尚未打包為發行用壓縮檔。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
