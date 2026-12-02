# NOCTURNE 曜夜沙龍｜Luxury Bar 靜態網頁樣板（T001）

## 1. 樣板介紹
本樣板為專為高端雞尾酒吧、Speakeasy 與私人威士忌沙龍設計的 12 頁全靜態商業網站，採用黑曜石深底（`#0b0a09`）搭配暖金色調（`#d4af37`），結合全螢幕氛圍 Hero、點線酒單排版與水平包廂展示。

## 2. 適合產業
- 精品雞尾酒吧、Speakeasy 秘境酒吧
- 威士忌雪茄沙龍、高端餐酒館
- 私人會員制 Lounge、夜間活動品牌

## 3. 版型說明
- **首頁 Hero**：100vh 滿版低光源攝影 + 動態金色捲動提示（Scroll Cue）
- **導覽列**：頂部透明疊加導覽列 + 1120px 以下右側滑出行動抽屜
- **酒單區**：雙欄點線價格排版（Split Tasting Menu with Price Dots）
- **包廂區**：水平捲動聚光卡片（Horizontal Spotlight Lounge Spaces）
- **頁尾**：極簡置中家徽（Crest）與營業時間資訊

## 4. 12 頁檔案說明
- `index.html`：品牌首頁（含 `BarOrPub` / LocalBusiness JSON-LD）
- `about.html`：品牌故事與匠人團隊
- `services.html`：完整酒單與深夜佐酒料理
- `service-detail.html`：招牌調酒風味深度解析
- `portfolio.html`：空間與 VIP 包廂介紹
- `reviews.html`：賓客口碑與真實評價
- `faq.html`：常見問題（含手風琴展開互動）
- `booking.html`：線上訂位表單（含模擬送出確認訊息）
- `process.html`：調酒實驗室四階段工藝
- `blog.html`：夜生活誌專欄列表
- `blog-detail.html`：專題文章頁（含 `Article` JSON-LD）
- `contact.html`：交通位置、聯絡資訊與包場洽詢表單

## 5. 如何修改品牌名稱
使用編輯器全域搜尋並替換 `NOCTURNE` 與 `曜夜沙龍`，並同步更新各頁 `<title>` 與頁尾 `.footer-crest` 字母徽章。

## 6. 如何替換圖片
所有圖片目前皆使用經驗證的 Unsplash 攝影 URL，直接替換各 HTML 檔案中的 `<img src="...">` 與 `og:image` 即可；建議替換為 1200px 寬以上之橫式低光源實景照。

## 7. 圖片來源注意事項
本樣板圖片僅作為設計示意。正式交付客戶前，請替換為客戶自有攝影作品或已取得商業授權之圖片（詳見 `assets/img/image-sources.md`）。

## 8. 如何修改 Line / IG / 電話
請於 `index.html`、`contact.html` 及各頁 `.drawer-footer` 與 `.footer-social` 區塊中修改 `@nocturne.taipei` 與 `(02) 2720-8899`。

## 9. 如何修改 Google Map
於 `contact.html` 的「Salon Information」區塊中替換地址文字，或嵌入客戶專屬的 Google Maps `<iframe>` 嵌碼。

## 10. 如何修改 SEO title / description
每頁 `<head>` 皆獨立配置 `<title>`、`<meta name="description">` 與 Open Graph 標籤，請依實際門市名稱與地區關鍵字調整。

## 11. 如何修改 CTA
主導覽列 `.nav-cta` 與右下角 `.floating-reserve-bar` 預設連結至 `booking.html`，可依需求改為外部訂位系統（如 inline / FunNow）網址。

## 12. ZIP 尚未打包說明
目前 `template.json` 中 `"hasZip": false`，代表本樣板尚未打包為 `downloads/template-001-luxury-bar.zip`，可直接以資料夾部署或於後續執行統一打包。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
