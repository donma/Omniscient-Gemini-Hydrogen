# VOLTIX 伏特力體能研所｜Fitness Coach 靜態網頁樣板（T004）

## 1. 樣板介紹
本樣板為專為一對一私人健身教練、肌力體能工作室與運動表現訓練中心設計的 12 頁全靜態商業網站，採用高對比深炭黑（`#111214`）搭配電光萊姆黃（`#c8ff00`）與純白字體，結合 `Bebas Neue` 窄體英文與 `Noto Sans TC` 繁體中文。

## 2. 適合產業
- 一對一私人健身教練工作室
- 肌力與體能訓練中心（Strength & Conditioning）
- 力量舉專項指導、運動傷害後功能重建工作室

## 3. 版型說明
- **首頁 Hero**：斜角分割動作攝影（Diagonal Split Action Hero）搭配 3 欄 KPI 數據條
- **導覽列**：頂部緊湊粗體導覽列 + 1200px 以下右側滑出行動抽屜選單
- **訓練課程**：編號分級卡片（01–04）搭配 5 格電光萊姆黃訓練強度條
- **學員蛻變**：前後對比量化數據條（Before → After）與分類篩選按鈕
- **頁尾**：雙列式訓練開放時段表與場館地址（Athletic Two-Row Schedule Footer）

## 4. 12 頁檔案說明
- `index.html`：品牌首頁（含 `ExerciseGym` LocalBusiness JSON-LD）
- `about.html`：駐館教練團隊與 160 坪訓練場館介紹
- `services.html`：四階分級訓練課程總覽與強度條
- `service-detail.html`：12 週體態重組三階段週期課表詳解
- `portfolio.html`：學員前後對比里程碑（支援分類篩選）
- `reviews.html`：4.9 星真實學員口碑評價
- `faq.html`：常見問題（含手風琴展開互動）
- `booking.html`：60 分鐘體能評估線上預約表單（含模擬送出確認訊息）
- `process.html`：四步驟科學化訓練推進流程
- `blog.html`：運動科學專欄列表
- `blog-detail.html`：專題文章頁（含 `Article` JSON-LD）
- `contact.html`：場館位置、交通資訊與線上諮詢表單

## 5. 如何修改品牌名稱
使用編輯器全域搜尋並替換 `VOLTIX LAB` 與 `伏特力體能研所`，並同步更新各頁 `<title>` 與頁首 `.brand-mark` 字母徽章。

## 6. 如何替換圖片
所有圖片目前皆使用經驗證的 Unsplash 攝影 URL，直接替換各 HTML 檔案中的 `<img src="...">` 與 `og:image` 即可；建議使用 1200px 寬以上之高對比橫式運動實景照。

## 7. 圖片來源注意事項
本樣板圖片僅作為設計示意。正式交付客戶前，請替換為客戶自有攝影作品或已取得商業授權之圖片（詳見 `assets/img/image-sources.md`）。

## 8. 如何修改 Line / IG / 電話
請於 `index.html`、`booking.html`、`contact.html` 及各頁 `.drawer-footer` 與 `.site-footer` 區塊中修改 `@voltixlab`、`@voltix.taipei` 與 `(02) 2577-8840`。

## 9. 如何修改 Google Map
於 `contact.html` 的「CLUB INFORMATION」區塊中替換地址文字，或嵌入客戶專屬的 Google Maps `<iframe>` 嵌碼。

## 10. 如何修改 SEO title / description
每頁 `<head>` 皆獨立配置 `<title>`、`<meta name="description">` 與 Open Graph 標籤，請依實際場館名稱與地區關鍵字調整。

## 11. 如何修改 CTA
主導覽列 `.nav-cta-btn` 與全站萊姆黃主要按鈕預設連結至 `booking.html`，可依需求改為外部預約系統或 LINE 官方帳號連結。

## 12. ZIP 尚未打包說明
目前 `template.json` 中 `"hasZip": false`，代表本樣板尚未打包為 `downloads/template-004-fitness-coach.zip`，可直接以資料夾部署或於後續執行統一打包。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
