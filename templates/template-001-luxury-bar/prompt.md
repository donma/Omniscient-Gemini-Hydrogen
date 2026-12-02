# T001 Luxury Bar — AI 設計與施工提示詞規格（NOCTURNE 曜夜沙龍）

本樣板不是一般 Hero + 三卡片 + FAQ + CTA 的公版結構。

## 1. 樣板一句話定位
專為高端 Speakeasy 酒吧、餐酒館與私人夜間沙龍打造的黑金低光源（12 Lux）沉浸式網站，以全螢幕氛圍 Hero、點線分隔品飲酒單與水平聚光包廂導覽驅動線上訂位轉換。

## 2. 適合產業
- 精品雞尾酒吧（Craft Cocktail Bar / Speakeasy）
- 威士忌雪茄沙龍、高端餐酒館（Bistro & Lounge）
- 私人會員制俱樂部、夜間藝術酒會空間

## 3. 不適合產業
- 明亮親子餐廳、早午餐咖啡廳、平價快餐連鎖
- 醫療診所、B2B 企業軟體或高資訊密度電商平台

## 4. 視覺方向
以「2700K 琥珀微光 × 黑曜石建築感」為核心，結合 `Cormorant Garamond` 襯線大標與 `Noto Serif TC` 中文標題，營造低調奢華、節制留白且具夜間儀式感的視覺張力。

## 5. 色彩策略
- 主背景：`#0b0a09`（黑曜石深底）
- 次層表面：`#161412`（暖炭黑表面）
- 主強調色：`#d4af37`（暖金／拉絲黃銅）與 `#ecd179`（高光香檳金）
- 文字高對比：`#f5f0e6`（象牙白主文字）與 `#c5bdb0`（次要灰金文字）

## 6. 版型策略
採用「全螢幕大圖沉浸 Hero」接續「品牌哲學雙欄對比」、「雙欄點線價格酒單（Split Tasting Menu with Price Dots）」與「水平滑動聚光包廂卡片（Horizontal Spotlight Lounge Spaces）」，最後以極簡置中家徽頁尾收束。

## 7. Hero Pattern
`fullscreen-atmosphere-hero-with-scroll-cue`：100vh 滿版暗調吧檯攝影搭配徑向暗角遮罩，置中展示襯線主標、雙按鈕行動呼籲與底部動態金色細線捲動提示（Scroll Cue）。

## 8. Navigation Pattern
`transparent-overlay-top-nav-right-drawer`：桌面版為頂部透明疊加導覽列（捲動後轉為毛玻璃深黑底與金線下緣），行動裝置與平板則由右側滑入高對比抽屜式選單（Right Mobile Drawer）。

## 9. Content Rhythm
`atmosphere-signature-cocktails-private-lounge-events-booking`：先建立空間氛圍認同，再呈現經典酒單與價格，接著引導至私密包廂選擇與工藝背書，最終導向線上訂位。

## 10. 圖片風格要求
一律使用低光源、暖琥珀色調、深色背景之雞尾酒特寫、吧檯陳列與絲絨沙發包廂攝影，避免高飽和霓虹色或白底棚拍圖。

## 11. 圖片數量要求
全站 12 頁共配置超過 25 張經驗證的 `bar` 主題高畫質攝影圖，所有 `<img>` 皆具備完整繁體中文 `alt` 屬性。

## 12. 12 頁內容定位
1. `index.html`：沉浸式首頁（Hero、哲學、點線酒單、水平包廂、工藝/日誌/口碑導覽、LocalBusiness Schema）
2. `about.html`：品牌起源、12 Lux 空間哲學與三位靈魂匠人團隊
3. `services.html`：完整季節創作調酒、珍稀威士忌、無酒精特調與搭酒套餐
4. `service-detail.html`：招牌調酒「曜夜煙燻古典」風味解析與搭餐建議
5. `portfolio.html`：黑金主吧檯、絲絨暗房與金庫私人酒窖空間與低消說明
6. `reviews.html`：4.9 星真實賓客評價與企業包場見證
7. `faq.html`：低消規範、Dress Code、開瓶費、包廂訂金手風琴問答
8. `booking.html`：線上席次與包廂預約表單（含防呆與確認訊息）
9. `process.html`：4,000 RPM 離心澄清、台灣肖楠木冷燻、72 小時老冰等四階段工藝
10. `blog.html`：夜生活誌品飲專欄與黑膠爵士活動列表
11. `blog-detail.html`：冬季茶酒萃取深度專題（含 Article JSON-LD）
12. `contact.html`：信義區地址、營業時間、聯絡管道與私人包場洽詢表單

## 13. SEO 關鍵字策略
鎖定「台北奢華酒吧」、「信義區 Speakeasy」、「私人包廂酒吧」、「威士忌品飲沙龍」、「台北深夜微醺調酒」等高轉換在地搜尋詞彙，搭配 OG 標籤與結構化資料。

## 14. CTA 策略
`floating-gold-reservation-bar-and-hero-booking`：Hero 雙按鈕引導訂位與鑑賞酒單，頁面右下角常駐金色「線上訂位」懸浮膠囊與回頂部按鈕，所有包廂卡片皆直連 `booking.html`。

## 15. RWD 規則
1120px 以下切換為右側滑出抽屜選單；900px 以下雙欄酒單與圖文區塊收合為單欄；640px 以下水平包廂軌道維持 86vw 滑動體驗並最佳化表單單欄輸入。

## 16. 可替換內容
品牌中英文名稱（NOCTURNE 曜夜沙龍）、台北市地址與捷運資訊、酒單品項與 NT$ 價格、電話與 LINE/IG 帳號、Unsplash 示意攝影。

## 17. 禁止事項
禁止使用未經授權或破損圖片連結、禁止出現「建置中」佔位字樣、禁止多餘 `<h1>` 標籤、禁止低對比灰字影響夜間閱讀。

## 18. 與相似樣板的差異說明
相較於 `template-007`（爵士俱樂部以舞台節目表與演出陣容為主軸）及 `template-015`（早午餐以明亮雜誌網格呈現），`template-001` 專注於黑金低光源私密酒吧氛圍、點線價格酒單與 VIP 包廂訂位轉換。
