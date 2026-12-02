# T014 Family Clinic — 安康家庭醫學診所 AN-KANG FAMILY CLINIC

## 1. 樣板介紹
本樣板為「全職設計視角」專案之 T014 號靜態網頁樣板，採用潔淨醫療白（`#ffffff`）、柔和冰藍（`#f4f8fc`）、醫療信任深藍（`#0f4c81`）、醫療亮藍（`#0284c7`）與高對比深岩灰文字（`#1e293b`），搭配 `Noto Sans TC` 與 `Plus Jakarta Sans` 呈現清晰易讀、值得信賴的社區家庭醫學診所形象。

## 2. 適合產業
家庭醫學診所、內兒科聯合診所、三高慢性病整合門診、健康檢查中心與社區預防醫學診所。

## 3. 版型說明
採用「左右分割 Split Layout」搭配頂部掛號電話／門診時間資訊列、浮動今日門診時段卡、快速分診導引列、圖示徽章科別網格、手機版右側滑出抽屜與門診時刻矩陣頁尾。

## 4. 12 頁檔案說明
- `index.html`：診所首頁（Split Hero＋今日門診卡、快速分診、六大科別、團隊與設備、口碑、CTA）
- `about.html`：診所創院理念與四位專科醫師團隊介紹
- `services.html`：六大核心醫療科別與健保／自費收費參考表
- `service-detail.html`：家庭醫學與三高慢性病整合門診四步驟詳解
- `portfolio.html`：高解析超音波、數位 X 光、心電圖與無障礙感控設備展示
- `reviews.html`：病患真實口碑牆（支援分類篩選）
- `faq.html`：掛號、慢箋、健檢空腹與無障礙設施 FAQ 手風琴
- `booking.html`：線上掛號預約表單（含展示用假送出提示）
- `process.html`：五步驟清楚就診流程指引
- `blog.html`：家庭醫師衛教專欄列表
- `blog-detail.html`：換季血壓波動與居家穩壓對策專欄內頁（含 Article JSON-LD）
- `contact.html`：交通位置、無障礙停車指引與線上聯絡表單

## 5. 如何修改品牌名稱
在所有 HTML 檔案中搜尋 `安康家庭醫學診所` 與 `AN-KANG FAMILY CLINIC`，替換為您的診所中英文名稱即可。

## 6. 如何替換圖片
所有圖片皆為遠端示意網址，請依 `assets/img/image-sources.md` 對照替換為診所實景拍攝或已授權之本地圖片路徑（例如 `assets/img/clinic-hero.jpg`）。

## 7. 圖片來源注意事項
本樣板內含之 Unsplash 圖片僅作為設計與排版示意使用，正式交付商業上線前請務必替換為診所自有影像或已取得商業授權之圖片。

## 8. 如何修改 LINE / 電話 / 地址
請於各頁頂部 `.utility-bar`、`<footer>` 及 `contact.html`、`booking.html` 中搜尋 `02-2715-8820`、`@ankangclinic` 與 `民生東路四段 88 號 1 樓`，替換為實際聯絡資訊。

## 9. 如何修改 Google Map
可於 `contact.html` 的診所資訊區塊旁嵌入診所地址對應的 Google Maps `<iframe>`。

## 10. 如何修改 SEO title / description
請於每個 HTML 檔案的 `<head>` 區塊修改 `<title>`、`<meta name="description">` 與 `og:*` 標籤，並更新 `index.html` 內的 `MedicalClinic` JSON-LD。

## 11. 如何修改 CTA
導覽列 `.nav-link--cta` 與各頁 `.btn--primary` 皆連結至 `booking.html` 或 `tel:0227158820`，可直接替換為診所實際使用的線上掛號系統網址。

## 12. ZIP 尚未打包說明
本樣板目前處於候選開發狀態（`hasZip: false`），尚未打包為發行用壓縮檔。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
