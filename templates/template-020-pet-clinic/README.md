# 暖森動物醫院 MORI VET CLINIC｜Pet Clinic 靜態網頁樣板（T020）

## 1. 樣板介紹
本樣板專為動物醫院、犬貓專科診所與 24 小時寵物急診中心設計，採用暖白（`#fcfdfb`）搭配鼠尾草綠（`#eef6f1`）與信任翠綠（`#15803d`），結合左右分割（Split Layout）版型、犬貓分科標籤與急診綠色通道指引。

## 2. 適合產業
- 犬貓專科動物醫院、綜合獸醫診所
- 24 小時寵物急診與重症加護中心
- 貓友善認證診所、寵物骨科復健中心

## 3. 版型說明
- **首頁 Hero**：左右分割暖陽攝影 + 24H 急診琥珀徽章 + 即時門診狀態浮動卡
- **導覽列**：圓角膠囊式導覽列 + 24H 急診分流膠囊 + 1240px 以下右側行動抽屜
- **分科區**：犬科 / 貓咪友善 / 24H 急診三標籤互動切換面板
- **康復與導覽**：真實術後康復故事與零恐懼院區空間雙標籤
- **頁尾**：鼠尾草綠看診時間、捷運路線與特約停車場折抵指引

## 4. 12 頁檔案說明
- `index.html`：醫院首頁（含 `VeterinaryCare` LocalBusiness JSON-LD）
- `about.html`：Fear Free 零恐懼理念與專科獸醫師團隊
- `services.html`：犬貓六大專科總覽與收費參考表
- `service-detail.html`：犬貓心臟超音波專科詳情
- `portfolio.html`：真實康復案例與零恐懼院區導覽
- `reviews.html`：Google 4.9 星飼主口碑見證
- `faq.html`：常見問題（含手風琴展開互動）
- `booking.html`：線上預約看診表單（含物種分流與急診紅線提醒）
- `process.html`：就診四步驟與急診檢傷分級表
- `blog.html`：犬貓照護百科專欄列表
- `blog-detail.html`：衛教專題文章頁（含 `Article` JSON-LD）
- `contact.html`：大安區地址、無障礙停車指引與諮詢表單

## 5. 如何修改品牌名稱
使用編輯器全域搜尋並替換 `暖森動物醫院` 與 `MORI VET CLINIC`，並同步更新各頁 `<title>` 與品牌字母標記 `.brand-mark`。

## 6. 如何替換圖片
所有圖片目前皆使用經驗證的 Unsplash `pet` 主題攝影 URL，直接替換各 HTML 中的 `<img src="...">` 與 `og:image` 即可；建議替換為院所實際診間與醫療團隊攝影。

## 7. 圖片來源注意事項
本樣板圖片僅作為設計示意。正式交付客戶前，請替換為客戶自有攝影作品或已取得商業授權之圖片（詳見 `assets/img/image-sources.md`）。

## 8. 如何修改 LINE / 電話 / 信箱
請於各頁導覽抽屜 `.drawer-footer`、`booking.html`、`contact.html` 及頁尾 `.site-footer` 中修改 `(02) 2708-5299`、`@morivet.tw` 與 `care@morivet.tw`。

## 9. 如何修改 Google Map 與停車指引
於 `contact.html` 的「院所資訊與交通方式」區塊及頁尾「地址與停車指引」欄位中替換實際地址，或嵌入客戶專屬的 Google Maps `<iframe>`。

## 10. 如何修改 SEO title / description
每頁 `<head>` 皆獨立配置 `<title>`、`<meta name="description">` 與 Open Graph 標籤，請依實際院所所在縣市與專科強項調整。

## 11. 如何修改 CTA
主導覽列「24H 急診分流」與右下角懸浮「線上預約看診」預設連結至 `booking.html`，可依需求改為外部掛號系統連結。

## 12. ZIP 尚未打包說明
目前 `template.json` 中 `"hasZip": false`，代表本樣板尚未打包為 `downloads/template-020-pet-clinic.zip`，可直接以資料夾部署或於後續執行統一打包。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
