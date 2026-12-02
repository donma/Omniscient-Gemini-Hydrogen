# T013 Beauty Studio — 柔光肌研室 LUMIÈRE SKIN

## 1. 樣板介紹
本樣板為「全職設計視角」專案之 T013 號靜態網頁樣板，採用奶茶裸色（`#faf6f2`）、柔霧玫瑰褐（`#c89f81`）與濃縮咖啡字色（`#3a2e28`），搭配 `Noto Serif TC` 與 `Noto Sans TC` 呈現溫潤細緻的韓系皮膚管理品牌形象。

## 2. 適合產業
韓系皮膚管理工作室、敏弱肌修護中心、問題肌清粉刺專門店、芳療 SPA 與新娘護膚工作室。

## 3. 版型說明
採用「左右分割 Split Layout」與「拱門圓弧裁切卡片（Arched Photo Cards）」，搭配細緻襯線體頂部導覽列、右側預約膠囊按鈕、手機版右側滑出抽屜與 3 欄編輯米褐頁尾。

## 4. 12 頁檔案說明
- `index.html`：品牌首頁（Split Hero、理念、招牌療程、見證案例、預約 CTA）
- `about.html`：品牌理念與主理人管理師介紹
- `services.html`：六大皮膚管理療程選單與價格
- `service-detail.html`：招牌水潤微氣泡療程六步驟詳情
- `portfolio.html`：真實顧客肌底調理前後數據見證
- `reviews.html`：顧客真實五星口碑評價
- `process.html`：五階段完整護理體驗流程
- `faq.html`：常見問題互動手風琴
- `booking.html`：線上預約諮詢表單（含展示用假送出提示）
- `blog.html`：美肌專欄文章列表
- `blog-detail.html`：專欄文章內頁（含 Article JSON-LD）
- `contact.html`：交通位置與聯絡表單

## 5. 如何修改品牌名稱
在所有 HTML 檔案中搜尋 `柔光肌研室` 與 `LUMIÈRE SKIN`，替換為您的品牌中英文名稱即可。

## 6. 如何替換圖片
所有圖片皆為遠端示意網址，請依 `assets/img/image-sources.md` 對照替換為客戶自有攝影或已授權之本地圖片路徑（例如 `assets/img/hero.jpg`）。

## 7. 圖片來源注意事項
本樣板內含之 Unsplash 圖片僅作為設計與排版示意使用，正式交付商業上線前請務必替換為客戶自有影像或已取得商業授權之圖片。

## 8. 如何修改 LINE / IG / 電話
請於各頁 `<footer>` 及 `contact.html`、`faq.html` 中搜尋 `@lumiereskin` 與 `02-2708-8912`，替換為實際聯絡方式。

## 9. 如何修改 Google Map
可於 `contact.html` 的交通指引區塊中嵌入客戶店址對應的 Google Maps `<iframe>`。

## 10. 如何修改 SEO title / description
請於每個 HTML 檔案的 `<head>` 區塊修改 `<title>`、`<meta name="description">` 與 `og:*` 標籤，並更新 `index.html` 內的 `LocalBusiness` JSON-LD。

## 11. 如何修改 CTA
導覽列右側 `.nav-booking-pill` 與各頁 `.btn--primary` / `.btn--taupe` 皆連結至 `booking.html`，可直接修改文字或改為外部預約系統網址（如 Line 官方預約連結）。

## 12. ZIP 尚未打包說明
本樣板目前處於候選開發狀態（`hasZip: false`），尚未打包為發行用壓縮檔。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
