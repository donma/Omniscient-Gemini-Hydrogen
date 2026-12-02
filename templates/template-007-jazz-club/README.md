# VELVET BRASS 絲絨黃銅爵士俱樂部｜Jazz Club 靜態網頁樣板（T007）

## 1. 樣板介紹
本樣板為專為現場爵士俱樂部、黑膠聆聽酒吧與小型 Live Stage 設計的 12 頁全靜態網站，採用深絲絨黑（`#100d0b`）搭配黃銅金（`#d99b26`）與酒紅色（`#8c2d19`），呈現復古海報、今夜舞台時刻表與黑膠封套典藏視覺。

## 2. 適合產業
- 現場爵士俱樂部（Jazz Club）
- 黑膠聆聽沙龍（Listening Bar）
- 復古音樂餐酒館、小型演奏廳

## 3. 版型說明
- **導覽與跑馬燈**：酒紅底演出快訊跑馬燈 + 1120px 以下左側漢堡按鈕與左側滑出抽屜選單
- **首頁 Hero**：雙層黃銅海報框，內嵌「今夜演出時刻表（Tonight's Lineup）」與聚光舞台主視覺
- **節目告示牌**：三欄音樂會海報卡片，支援風格分類即時篩選
- **黑膠典藏牆**：1:1 唱片封套搭配懸停滑出黑膠圓盤互動效果
- **票根式頁尾**：仿實體門票撕線與副券（Admit One）設計的 Box Office 頁尾

## 4. 12 頁檔案說明
- `index.html`：首頁（含 `LocalBusiness` JSON-LD）
- `about.html`：俱樂部起源故事與策展團隊
- `services.html`：本月演出節目表與曲風篩選
- `service-detail.html`：焦點專場編制、曲目與席次票價
- `portfolio.html`：過往現場黑膠典藏室
- `reviews.html`：樂迷口碑與媒體見證
- `faq.html`：常見問題（手風琴展開互動）
- `booking.html`：線上訂位購票表單（含模擬送出提示）
- `process.html`：入場須知與現場聆聽禮儀四步驟
- `blog.html`：爵士專欄列表
- `blog-detail.html`：專欄文章內頁（含 `Article` JSON-LD）
- `contact.html`：交通位置、營業時間與包場／演出洽詢表單

## 5. 如何修改品牌名稱
使用編輯器全域搜尋並替換 `VELVET BRASS` 與 `絲絨黃銅爵士俱樂部`，並同步更新 `.brand-crest` 縮寫 `VB` 與各頁 `<title>`。

## 6. 如何替換圖片
所有圖片皆使用經驗證的 Unsplash 攝影 URL，直接替換 HTML 中的 `<img src="...">` 與 `og:image` 即可，建議維持暖色低光源舞台或酒吧實景照。

## 7. 圖片來源注意事項
本樣板圖片僅作為設計示意。正式交付客戶前，請替換為客戶自有攝影作品或已取得商業授權之圖片（詳見 `assets/img/image-sources.md`）。

## 8. 如何修改電話 / 信箱 / 地址
請於 `contact.html`、各頁 `.drawer-footer` 與 `.box-office-footer` 中修改 `(02) 2708-1998`、`boxoffice@velvetbrass.tw` 與 `台北市大安區安和路一段 88 號 B1`。

## 9. 如何修改演出節目與時刻表
於 `index.html` 的 `.tonight-board` 與 `services.html` 的 `.billboard-card` 區塊更新演出日期、Set 時間與票價即可。

## 10. 如何修改 SEO title / description
每頁 `<head>` 皆獨立配置 `<title>`、`<meta name="description">` 與 Open Graph 標籤，請依實際場館所在地與品牌詞調整。

## 11. 如何修改訂位 CTA
頁首 `.header-cta` 與票根頁尾按鈕預設連結至 `booking.html`，可依客戶需求改為外部售票平台（如 KKTIX / Accupass）連結。

## 12. ZIP 尚未打包說明
目前 `template.json` 中 `"hasZip": false`，代表本樣板尚未打包為 `downloads/template-007-jazz-club.zip`，可直接以資料夾部署或於後續執行統一打包。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
