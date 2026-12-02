# AEGIS CORE 曜盾資安戰情中心｜Cyber Security 靜態網頁樣板（T002）

## 1. 樣板介紹
本樣板為專為企業資安託管（MDR / SOC）、零信任網路架構服務商與合規顧問設計的 12 頁全靜態網站，採用深藍黑底色（`#050a14`）搭配科技網格線（`#162238`）、電光青（`#00e5ff`）與翠綠遙測色（`#10b981`）。

## 2. 適合產業
- 24/7 SOC 戰情監控中心、MSSP 資安託管商
- 零信任架構（ZTNA / PAM）與雲端安全服務商
- 紅隊演練、滲透測試與 ISO 27001 合規顧問公司

## 3. 版型說明
- **導覽列**：頂部黏滯式毛玻璃導覽列 + 即時 `SOC // ONLINE` 狀態徽章，1120px 以下自動切換右側行動抽屜
- **首頁 Hero**：左右分割即時威脅遙測 HUD（Split Threat Telemetry HUD Hero），含 MTTD/MTTR 數據與即時攔截日誌流
- **防禦矩陣**：表格式防禦矩陣卡片（Tabular Defense Matrix Cards）與 SLA 規格對照表
- **實戰案例**：附帶量化指標的資安事件應變案例卡（Incident Case Study Metric Cards）
- **頁尾**：四欄企業信任資訊與 ISO/IEC 27001、SOC 2、CSA STAR、FIRST 認證徽章

## 4. 12 頁檔案說明
- `index.html`：企業資安首頁（含 `Organization` JSON-LD）
- `about.html`：南港戰情中心介紹與核心資安團隊
- `services.html`：六大防禦矩陣模組與三層級 SLA 對照表
- `service-detail.html`：24/7 MDR 託管架構與三層自動圍堵機制詳解
- `portfolio.html`：6 筆跨產業實戰情資案例（含分類篩選互動）
- `reviews.html`：客戶續約率指標與企業資安長見證
- `faq.html`：技術串接、法規落地與健檢常見問題（含手風琴展開）
- `booking.html`：48 小時免費外部暴露面健檢與 Demo 預約表單
- `process.html`：14 天四階段零中斷 SOC 導入流程
- `blog.html`：威脅情資誌列表（含分類篩選）
- `blog-detail.html`：BYOVD 驅動提權攻擊技術報告（含 `Article` JSON-LD）
- `contact.html`：24/7 CSIRT 緊急通報專線、總部資訊與加密聯繫表單

## 5. 如何修改品牌名稱
於所有 HTML 檔案全域搜尋並替換 `AEGIS CORE` 與 `曜盾資安戰情中心`，並同步調整 `.brand-mark` 雙字母縮寫（預設 `A7`）。

## 6. 如何替換圖片
所有圖片皆採用經驗證之 Unsplash `tech` 攝影 URL，可直接替換各 HTML 中的 `<img src="...">` 與 `og:image`，建議使用 1200px 寬以上之橫式深色科技實景照。

## 7. 圖片來源注意事項
本樣板圖片僅作為設計示意。正式交付客戶前，請替換為客戶自有攝影作品或已取得商業授權之圖片（詳見 `assets/img/image-sources.md`）。

## 8. 如何修改電話 / 信箱 / 通報窗口
請於 `index.html`、`contact.html` 及各頁 `.drawer-footer` 與 `.site-footer` 中修改 `(02) 8758-4409` 與 `soc@aegiscore.tw`。

## 9. 如何修改戰情總部地址與地圖
請於 `contact.html` 與各頁頁尾更新「台北市南港區經貿二路 188 號 16 樓」，或依需求嵌入 Google Maps `<iframe>`。

## 10. 如何修改 SEO title / description
每頁 `<head>` 皆獨立設定 `<title>`、`<meta name="description">` 與 Open Graph 標籤，請依客戶實際產品線與服務地區調整。

## 11. 如何修改 CTA
主導覽列 `.nav-cta` 與 Hero 主按鈕預設導向 `booking.html`，可依需求改連至外部表單或 CRM 預約系統。

## 12. ZIP 尚未打包說明
目前 `template.json` 中 `"hasZip": false`，代表本樣板尚未打包為 `downloads/template-002-cyber-security.zip`，可直接以資料夾部署或於後續執行統一打包。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
