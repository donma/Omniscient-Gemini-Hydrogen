# Template 022 — Bookstore（紙頁書房｜PAPERLEAF BOOKSHOP）

## 1. 樣板介紹
本樣板專為獨立書店、知識策展空間、安靜閱讀室與獨立出版品牌打造，採用「Knowledge Hub 知識中心型」架構，以暖紙米白（`#f7f3eb`）、羊皮紙暖棕（`#ebe3d5`）、圖書館胡桃木棕（`#6b4423`）與深墨色（`#1f1b18`）建立高對比、溫潤且具書卷氣息的 12 頁繁體中文靜態網站。

## 2. 適合產業
- 獨立書店與主題策展選書空間
- 付費安靜閱讀室、文史資料庫與文化沙龍
- 獨立出版工作室、Zine 小誌檔案館

## 3. 版型說明
- **導覽列**：頂部閱讀室開放狀態條搭配 11 項高對比繁體中文導覽；行動版點擊「館藏目錄」由右側滑出抽屜選單。
- **首頁節奏**：Knowledge Hub 檢索與策展書架 Hero → 六大主題書架索引（含前端關鍵字／標籤篩選）→ 三階段策展導讀路徑 → 作者沙龍與 Zine 典藏卡片 → 書評專欄與讀者筆記 → 讀書會 CTA → 圖書館索引卡頁尾。

## 4. 12 頁檔案說明
- `index.html`：Knowledge Hub 首頁（含 `BookStore` JSON-LD）
- `about.html`：書店簡介、創立故事與三位策展選書人
- `services.html`：六大主題書架與即時篩選介面
- `service-detail.html`：本月專題書單規格表與套書方案
- `portfolio.html`：作者沙龍講座與獨立 Zine 典藏檔案
- `reviews.html`：讀者頁邊筆記與會員真實回饋
- `faq.html`：常見問題手風琴（閱讀席、代訂、寄賣、退費）
- `booking.html`：預約安靜閱讀席與沙龍講座表單（含假送出回饋）
- `process.html`：六步驟透明選書標準
- `blog.html`：長篇書評專欄列表
- `blog-detail.html`：單篇書評深度文章（含 `Article` JSON-LD）
- `contact.html`：溫州街門市聯絡資訊、Google Map 嵌入與線上詢書表單

## 5. 如何修改品牌名稱
在所有 HTML 檔案中搜尋 `紙頁書房` 與 `PAPERLEAF BOOKSHOP`，替換為目標書店之中英文名稱即可。

## 6. 如何替換圖片
目前所有 `<img>` 皆使用經 `verified_images.json` 驗證的 Unsplash `books` 系列圖片，您可直接更換 `src` 與 `alt`，或將自拍書店實景放入 `assets/img/` 後改為相對路徑。

## 7. 圖片來源注意事項
本樣板內所有外部攝影圖片僅供版型示意使用，正式商業上線前請務必替換為客戶自有攝影或已取得授權之圖片（詳見 `assets/img/image-sources.md`）。

## 8. 如何修改 Line / IG / 電話
請於各頁頁尾、`booking.html` 及 `contact.html` 中，將 `02-2365-8840`、`hello@paperleafbooks.tw`、`@paperleafbooks` 與 `@paperleaf.tw` 更新為實際聯絡資訊，並同步修改 `index.html` 內的 JSON-LD。

## 9. 如何修改 Google Map
開啟 `contact.html`，找到 `<div class="map-container">` 內的 `<iframe>`，將 `src` 中的經緯度 `q=25.0218,121.5335` 更改為實際門市座標或地址即可。

## 10. 如何修改 SEO title / description
每個 HTML 檔案的 `<head>` 皆已配置獨立的 `<title>`、`<meta name="description">` 與 Open Graph 標籤，可依各頁實際營運地區與關鍵字微調。

## 11. 如何修改 CTA
主要按鈕類別為 `.btn-primary`、`.btn-outline` 與 `.btn-warm`，可於 `index.html`、`services.html`、`service-detail.html` 等頁面修改文字與導向連結。

## 12. ZIP 尚未打包說明
本樣板目前以完整未壓縮靜態檔案目錄提供（`hasZip: false`），方便直接於瀏覽器檢視與二次客製開發，待全系列驗收完成後再統一打包。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
