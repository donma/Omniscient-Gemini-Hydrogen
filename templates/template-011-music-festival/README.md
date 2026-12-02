# PULSAR 脈衝星音樂祭｜Music Festival 靜態網頁樣板（T011）

## 1. 樣板介紹
本樣板為專為大型戶外電音節、多舞台音樂祭與跨夜派對品牌設計的 12 頁全靜態商業網站，採用午夜黑（`#090612`）搭配電光紫（`#a855f7`）與霓虹洋紅（`#ec4899`），結合跑馬燈公告條、即時 JS 倒數海報 Hero、多舞台陣容篩選網格與早鳥購票黏性工具列。

## 2. 適合產業
- 大型戶外電音音樂祭（EDM / Techno / Bass）
- 多舞台獨立音樂節與跨夜派對品牌
- 潮流聲光展演與大型售票策展活動

## 3. 版型說明
- **首頁 Hero**：舞台海報雙欄排版 + 即時 JavaScript 倒數計時器（日/時/分/秒）
- **導覽列**：頂部無限捲動跑馬燈公告條 + 黏性購票導覽列 + 1240px 以下右側滑出行動抽屜
- **演出陣容**：多舞台海報網格 + 即時舞台分類篩選按鈕（全部 / 主舞台 / 地底電音 / 星空跨夜）
- **票券方案**：單日票、三日全通票、VVIP 露營套票分級卡片
- **頁尾設計**：合作贊助商橫條 + 接駁車時刻摘要 + 全站導覽連結

## 4. 12 頁檔案說明
- `index.html`：音樂祭主視覺首頁（含 `Organization` JSON-LD）
- `about.html`：品牌起源、三大舞台概念與製作團隊
- `services.html`：票券分級方案、VIP 露營與官方周邊
- `service-detail.html`：VVIP 黑曜石星空露營套票詳細權益
- `portfolio.html`：多舞台演出陣容海報牆（含舞台篩選互動）
- `reviews.html`：歷屆樂迷見證與媒體評價
- `faq.html`：入場須知與票務常見問題（手風琴互動）
- `booking.html`：線上購票登記表單（含必填驗證與模擬送出）
- `process.html`：交通接駁專車、捷運轉乘與無現金入場動線
- `blog.html`：活動快報與演出專訪列表
- `blog-detail.html`：主舞台雷射聲光解密專題（含 `Article` JSON-LD）
- `contact.html`：聯絡主辦、媒體公關與贊助招商表單

## 5. 如何修改品牌名稱
使用編輯器全域搜尋並替換 `PULSAR` 與 `脈衝星音樂祭`，並同步更新各頁 `<title>`、Logo 標誌與頁尾版權文字。

## 6. 如何替換圖片
全站所有圖片皆集中使用 Unsplash 高畫質現場攝影 URL，替換各頁 `<img src="...">` 與 `og:image` 即可；建議使用 1200px 寬以上之橫式暗調舞台或派對現場照。

## 7. 圖片來源注意事項
本樣板圖片僅作為設計示意。正式交付客戶前，請替換為客戶自有活動攝影或已取得商業授權之圖片（詳見 `assets/img/image-sources.md`）。

## 8. 如何修改 Line / IG / 電話
請於 `contact.html`、`index.html` 及各頁 `.drawer-footer` 與頁尾聯絡區塊中修改 `@pulsar.fest.tw`、`service@pulsarfest.tw` 與 `(02) 2588-2026`。

## 9. 如何修改 Google Map
於 `contact.html` 與 `process.html` 的場地交通區塊中替換「台北大佳河濱公園」地址文字，或嵌入實際活動場地的 Google Maps `<iframe>`。

## 10. 如何修改 SEO title / description
每頁 `<head>` 皆獨立配置 `<title>`、`<meta name="description">` 與 Open Graph 標籤，請依實際音樂祭名稱、年度與城市調整關鍵字。

## 11. 如何修改 CTA
導覽列 `.nav-ticket-btn`、底部 `.sticky-pass-bar` 與各票種按鈕預設導向 `booking.html`，可依專案需求改為 KKTIX、拓元或 FunNow 等外部售票網址。

## 12. ZIP 尚未打包說明
目前 `template.json` 中 `"hasZip": false`，代表本樣板尚未打包為 `downloads/template-011-music-festival.zip`，可直接以靜態資料夾部署或於後續執行統一打包。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
