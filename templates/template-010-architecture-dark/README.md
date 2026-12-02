# 墨構建築事務所 MONOLITH ARCH｜Architecture Dark 靜態網頁樣板（T010）

## 1. 樣板介紹
本樣板為專為建築師事務所、空間設計工作室與企業開發商設計的 12 頁全靜態商業網站，採用清水模深炭黑（`#121315`）搭配鋼鐵灰（`#a3a8ae`）與純淨白（`#f3f4f6`），結合藍圖網格 Hero、01–08 編號案例懸停預覽與分階段設計範疇表。

## 2. 適合產業
- 建築師事務所（Architecture Studio）
- 商業空間與企業總部規劃團隊
- 私人獨棟住宅自地自建、老屋結構再生團隊

## 3. 版型說明
- **首頁 Hero**：藍圖座標網格（Architectural Blueprint Index Hero）+ 遙測數據列
- **導覽列**：1px 網格分隔頂部導覽列 + `INDEX [08/36]` 計數器 + 1120px 以下左側滑出行動抽屜
- **案例索引**：`01`–`08` 編號列表搭配右側 Sticky Hover Preview 即時預覽窗格
- **範疇矩陣**：Phase 01–04 全階段建築設計交付清單表格
- **頁尾**：等寬字體經緯座標（`25.0375° N, 121.5512° E`）與獎項紀錄

## 4. 12 頁檔案說明
- `index.html`：品牌首頁（含 `Organization` JSON-LD）
- `about.html`：事務所哲學與核心主持建築師團隊
- `services.html`：住宅／商業／文化設計範疇與階段收費表
- `service-detail.html`：全案建築與清水模整合設計技術規格
- `portfolio.html`：01–08 完整建築索引資料庫（含類型篩選功能）
- `reviews.html`：已完工專案業主真實見證
- `faq.html`：設計費、工期與清水模養護常見問題（含手風琴展開互動）
- `booking.html`：建築委託諮詢表單（含防呆與模擬登錄回饋）
- `process.html`：四階段建築設計與駐地監造流程
- `blog.html`：空間論述與構造研究誌列表
- `blog-detail.html`：專論文章頁（含 `Article` JSON-LD）
- `contact.html`：事務所座標、聯絡管道與一般訊息表單

## 5. 如何修改品牌名稱
使用編輯器全域搜尋並替換 `墨構建築事務所` 與 `MONOLITH ARCH`，並同步更新各頁 `<title>` 與 `.brand-mark` 字母標記（`M/A`）。

## 6. 如何替換圖片
所有圖片目前皆使用經驗證的 Unsplash 建築攝影 URL，直接替換各 HTML 檔案中的 `<img src="...">`、`data-img` 與 `og:image` 即可；建議替換為 1200px 寬以上之橫式建築實景照。

## 7. 圖片來源注意事項
本樣板圖片僅作為設計示意。正式交付客戶前，請替換為事務所自有完工攝影作品或已取得商業授權之圖片（詳見 `assets/img/image-sources.md`）。

## 8. 如何修改聯絡方式與電話
請於 `index.html`、`contact.html` 及各頁 `.drawer-footer` 與 `.site-footer` 區塊中修改 `studio@monolith-arch.tw` 與 `(02) 2708-4920`。

## 9. 如何修改 Google Map 與座標
於 `contact.html` 與各頁頁尾的 `.footer-coord-box` 中替換經緯座標 `25.0375° N, 121.5512° E` 及台北市大安區地址，亦可依需求嵌入 Google Maps `<iframe>`。

## 10. 如何修改 SEO title / description
每頁 `<head>` 皆獨立配置 `<title>`、`<meta name="description">` 與 Open Graph 標籤，請依實際事務所名稱與服務地區關鍵字調整。

## 11. 如何修改 CTA
Hero 主按鈕與各案場卡片預設連結至 `booking.html`，可依需求改為外部表單或事務所預約系統網址。

## 12. ZIP 尚未打包說明
目前 `template.json` 中 `"hasZip": false`，代表本樣板尚未打包為 `downloads/template-010-architecture-dark.zip`，可直接以資料夾部署或於後續執行統一打包。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
