# 蒔花境 ATELIER FLORA｜Flower Wedding 靜態網頁樣板（T016）

## 1. 樣板介紹
本樣板為專為婚禮花藝設計工作室、莊園證婚策展團隊與客製捧花品牌打造的 12 頁全靜態商業網站，以米白花藝紙感（`#fbf9f5`）搭配暖亞麻（`#efeae1`）、鼠尾草綠（`#7f8e7e`）與乾燥玫瑰（`#8c6d62`），呈現浪漫高級的婚禮花藝美學。

## 2. 適合產業
- 婚禮花藝設計與空間佈置工作室
- 戶外莊園證婚與長桌晚宴花藝策展
- 新娘手綁捧花、胸花與花禮訂製品牌

## 3. 版型說明
- **首頁 Hero**：詩意襯線花藝畫布（Poetic Serif Overlay Floral Canvas）
- **導覽列**：極細邊框透明淺色頂部導覽列 + 右側滑出行動版抽屜
- **作品區**：有機 Masonry 婚禮花藝瀑布流（Organic Masonry Wedding Floral Gallery）
- **服務區**：分級式婚禮花藝方案表（Tiered Wedding Floral Package Editorial）
- **頁尾**：極簡植物印章（`AF` Monogram）與四欄工作室資訊頁尾

## 4. 12 頁檔案說明
- `index.html`：詩意花藝首頁（含 `LocalBusiness` JSON-LD）
- `about.html`：無花泥永續花藝哲學與主理團隊介紹
- `services.html`：三階婚禮花藝方案與單品捧花訂製總覽
- `service-detail.html`：招牌「莊園全場花藝策展」配置詳解
- `portfolio.html`：實景婚禮花藝作品牆（含分類篩選互動）
- `reviews.html`：四對新人真實婚禮回饋與見證
- `faq.html`：檔期、雨備、指定花材與餘花分享手風琴問答
- `booking.html`：婚期檔期洽詢表單（含模擬送出確認）
- `process.html`：四階段婚禮花藝籌備時程指南
- `blog.html`：花藝札記專欄列表（含分類篩選）
- `blog-detail.html`：台灣四季婚禮花材選購指南（含 `Article` JSON-LD）
- `contact.html`：大安區工作室位置、交通方式與商務聯繫表單

## 5. 如何修改品牌名稱
使用編輯器全域搜尋並替換 `ATELIER FLORA` 與 `蒔花境`，並同步更新頁尾 `.monogram-seal` 雙字母縮寫（預設為 `AF`）。

## 6. 如何替換圖片
所有圖片皆採用經驗證的 Unsplash `flower` 主題 URL，直接替換各 HTML 中的 `<img src="...">` 與 `og:image` 即可。

## 7. 圖片來源注意事項
本樣板圖片僅作為設計示意。正式交付客戶前，請替換為客戶自有婚禮實景攝影或已取得商業授權之圖片（詳見 `assets/img/image-sources.md`）。

## 8. 如何修改 Line / IG / 電話
請於 `contact.html`、`index.html` 及各頁頁尾中修改 `@atelierflora`、`@atelierflora.tw` 與 `+886-2-2706-5188`。

## 9. 如何修改 Google Map
於 `contact.html` 的工作室地址區塊中替換地址文字，或依需求嵌入 Google Maps `<iframe>`。

## 10. 如何修改 SEO title / description
每頁 `<head>` 皆獨立配置 `<title>`、`description` 與 Open Graph 標籤，請依實際工作室所在地與服務關鍵字調整。

## 11. 如何修改 CTA
頂部導覽列 `.header-cta` 與各頁按鈕預設連結至 `booking.html`，可依需求改為外部表單或 LINE 官方帳號連結。

## 12. ZIP 尚未打包說明
目前 `template.json` 中 `"hasZip": false`，代表本樣板尚未打包為 `downloads/template-016-flower-wedding.zip`，可直接部署靜態資料夾或於後續統一打包。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
