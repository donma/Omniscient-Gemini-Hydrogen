# SUNNYFEST 陽光鄰里生活節｜Community Festival 靜態網頁樣板（T024）

## 1. 樣板介紹
本樣板為專為社區嘉年華、親子手作市集與戶外草地生活節設計的 12 頁全靜態活動網站，採用暖白底（`#fffdf7`）搭配珊瑚橘（`#ff6b4a`）、陽光黃（`#fbbf24`）與天空藍（`#0ea5e9`）高飽和色塊，結合左側行動抽屜導覽、雙日舞台時刻表與免費工作坊報名表單。

## 2. 適合產業
- 社區鄰里生活節、草地野餐音樂祭
- 親子手作市集、假日小農鮮果市集
- 地方創生園遊會、公益親子共學嘉年華

## 3. 版型說明
- **首頁 Hero**：高彩拼貼色塊海報橫幅（Playful Color-Block Banner）+ 多圖疊加卡片
- **導覽列**：桌面版活力膠囊導覽列（含「免費報名」亮點標示）+ 1180px 以下**左側**行動漢堡選單
- **分區與工作坊**：依珊瑚橘、陽光黃、天空藍色彩編碼的主題分區卡
- **舞台時刻表**：支援 Day 1 / Day 2 切換的雙日活動時間表
- **頁尾**：彩色紙屑條紋裝飾、捷運步行交通資訊與協辦夥伴徽章

## 4. 12 頁檔案說明
- `index.html`：生活節首頁（含 `Organization` JSON-LD）
- `about.html`：市集緣起、三大核心理念與籌備團隊
- `services.html`：四大色塊活動區域與現場環保／親子設施指南
- `service-detail.html`：親子葉脈拓印、蜂蠟布等工作坊詳情
- `portfolio.html`：參展小農與手作職人攤位品牌（含分類篩選）
- `reviews.html`：親子家庭、攤主與毛孩飼主參與回饋
- `faq.html`：常見問題（含手風琴展開互動）
- `booking.html`：免費報名 RSVP 與工作坊預約表單（含模擬送出確認）
- `process.html`：入園交通與現場動線 4 步驟指南
- `blog.html`：市集花絮與小農專訪文章列表
- `blog-detail.html`：零垃圾永續成果專題文章（含 `Article` JSON-LD）
- `contact.html`：主辦單位聯絡資訊與攤位／志工洽詢表單

## 5. 如何修改品牌與活動名稱
使用編輯器全域搜尋並替換 `SUNNYFEST` 與 `陽光鄰里生活節`，並同步更新各頁 `<title>` 與品牌圓角徽章 `SF`。

## 6. 如何替換圖片
所有圖片皆使用經驗證的 Unsplash 攝影 URL，直接替換各 HTML 檔案中的 `<img src="...">` 與 `og:image` 即可；建議替換為 1200px 寬以上之明亮戶外市集實景照。

## 7. 圖片來源注意事項
本樣板圖片僅作為設計示意。正式交付客戶前，請替換為客戶自有攝影作品或已取得商業授權之圖片（詳見 `assets/img/image-sources.md`）。

## 8. 如何修改 Line / IG / 電話
請於 `index.html` 頁尾與 `contact.html` 聯絡資訊卡片中修改 `@sunnyfest.taipei`、`(02) 2358-6699` 與 `hello@sunnyfest.example.tw`。

## 9. 如何修改 Google Map 與交通資訊
於 `index.html` 頁尾 `.transit-pills`、`process.html` 及 `contact.html` 中修改活動公園地址與鄰近捷運站出口說明。

## 10. 如何修改 SEO title / description
每頁 `<head>` 皆獨立配置 `<title>`、`<meta name="description">` 與 Open Graph 標籤，請依實際活動名稱與城市地點調整。

## 11. 如何修改 CTA
導覽列 `.nav-highlight`、Hero 按鈕與頁尾行動呼籲預設連結至 `booking.html`，可依需求改為 Accupass 或其他外部報名系統網址。

## 12. ZIP 尚未打包說明
目前 `template.json` 中 `"hasZip": false`，代表本樣板尚未打包為 `downloads/template-024-community-festival.zip`，可直接以資料夾部署或於後續執行統一打包。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
