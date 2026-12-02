# APEX MOTORE 銳峰御車｜Premium Car 靜態網頁樣板（T008）

## 1. 樣板介紹
本樣板為專為歐洲頂級超跑展間、認證性能車經銷商與高階車體工藝中心設計的 12 頁全靜態商業網站，採用碳黑色（`#090a0c`）搭配拉絲金屬銀（`#d1d5db`）與煞車卡鉗紅（`#dc2626`），結合低角度頭燈遙測 Hero 與動態動力篩選目錄。

## 2. 適合產業
- 歐洲頂級超跑、限量性能車展間
- 外匯認證性能車進口與藏家顧問
- 車體 TPU 犀牛皮、陶瓷鍍膜與賽道後勤維修中心

## 3. 版型說明
- **首頁 Hero**：低角度頭燈攝影 + 右側遙測數據面板（馬力／零百加速／里程／紅線轉速）
- **導覽列**：頂部金屬規格快搜條 + 11 頁高對比導覽列 + 1260px 以下右側行動抽屜
- **車款目錄**：支援即時動力分類篩選與馬力／0–100 km/h／里程三聯徽章
- **工藝規格**：4 欄金屬漸層卡片展示 160 項鑑定、犀牛皮包覆、氣墊託運與恆溫託管
- **頁尾**：台北內湖旗艦展間、台中七期沙龍與 Service Bay 營業時間

## 4. 12 頁檔案說明
- `index.html`：品牌首頁（含 `AutoDealer` JSON-LD）
- `about.html`：品牌起源、微米級鑑定哲學與核心工程團隊
- `services.html`：完整旗艦現車目錄與即時篩選
- `service-detail.html`：2024 Porsche 911 GT3 RS 完整規格表與選配明細
- `portfolio.html`：台北、新竹、台中已交付限量車款實績
- `reviews.html`：層峰車主真實評價與見證
- `faq.html`：常見問題（含手風琴展開互動）
- `booking.html`：私人賞車與試駕預約表單（含模擬送出確認訊息）
- `process.html`：四階段標準化檢驗與交車流程
- `blog.html`：車壇誌技術專欄與市場分析列表
- `blog-detail.html`：9,000 RPM 自然進氣鑑定深度專題（含 `Article` JSON-LD）
- `contact.html`：雙展間據點資訊與線上業務洽詢表單

## 5. 如何修改品牌名稱
使用編輯器全域搜尋並替換 `APEX MOTORE` 與 `銳峰御車`，並同步更新各頁 `<title>` 與 `.brand-mark` 字母徽章。

## 6. 如何替換圖片
所有圖片目前皆使用經驗證的 Unsplash `car` 主題攝影 URL，直接替換各 HTML 中的 `<img src="...">` 與 `og:image` 即可。

## 7. 圖片來源注意事項
本樣板圖片僅作為設計示意。正式交付客戶前，請替換為客戶自有實車攝影或已取得商業授權之圖片（詳見 `assets/img/image-sources.md`）。

## 8. 如何修改 LINE / 電話 / 信箱
請於各頁 `.top-spec-bar`、`.site-footer`、`contact.html` 與 `.drawer-footer` 中修改 `(02) 2658-9988`、`@apexmotore` 與 `concierge@apexmotore.tw`。

## 9. 如何修改展間地址與 Google Map
於各頁頁尾與 `contact.html` 的展間卡片中替換地址文字，或嵌入客戶專屬的 Google Maps `<iframe>`。

## 10. 如何修改 SEO title / description
每頁 `<head>` 皆獨立配置 `<title>`、`<meta name="description">` 與 Open Graph 標籤，請依實際車商名稱與地區關鍵字調整。

## 11. 如何修改 CTA
主導覽列「預約私人試駕」與各車款卡片按鈕預設連結至 `booking.html` 或 `service-detail.html`，可依需求改為外部表單或 LINE 官方帳號連結。

## 12. ZIP 尚未打包說明
目前 `template.json` 中 `"hasZip": false`，代表本樣板尚未打包為 `downloads/template-008-premium-car.zip`，可直接以資料夾部署或於後續統一打包。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
