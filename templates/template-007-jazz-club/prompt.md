# T007 Jazz Club — AI 設計與施工提示詞規格（VELVET BRASS 絲絨黃銅爵士俱樂部）

本樣板不是一般 Hero + 三卡片 + FAQ + CTA 的公版結構。

## 1. 樣板一句話定位
專為現場爵士俱樂部、復古黑膠沙龍與 Live House 打造的黑金絲絨舞台型網站，透過復古跑馬燈頁首、聚光海報 Hero 內嵌今夜時刻表、節目告示牌卡片與黑膠封套典藏牆驅動舞台席次訂位。

## 2. 適合產業
- 現場爵士俱樂部（Jazz Club / Listening Bar）
- 黑膠音樂沙龍與復古餐酒館
- 小型現場演奏廳（Live Music Venue）

## 3. 不適合產業
- 高亮度日間早午餐或親子餐廳
- B2B SaaS 儀表板、醫療診所或一般綜合電商

## 4. 視覺方向
以「暖鎢絲聚光燈 × 深絲絨地下室 × 復古音樂會海報」為美學核心，搭配 `Playfair Display` 歐式海報襯線體與 `Noto Serif TC` 中文標題，呈現 1950–1960 年代硬咆勃黃金時期的舞台張力。

## 5. 色彩策略
- 主背景：`#100d0b`（深絲絨黑）
- 次層表面：`#181310`（暖暗舞台底）與 `#211a15`（卡片表面）
- 主強調色：`#d99b26`（黃銅金）與 `#f2be54`（高光亮黃銅）
- 輔強調色：`#8c2d19`（酒紅色絲絨點綴）
- 文字高對比：`#f5efe6`（象牙白主文字）與 `#cfc2b0`（暖灰金次要文字）

## 6. 版型策略
以「復古海報邊框 Hero + 今夜節目表」開場，接續「音樂會告示牌卡片（Concert Billboard Lineup Cards）」、「黑膠封套滑出光碟典藏牆（Past Sessions Vinyl Sleeve Gallery）」與「雙欄聲學吧檯故事」，最終收束於「票根造型 Box Office 頁尾」。

## 7. Hero Pattern
`spotlight-stage-poster-hero-with-tonight-lineup`：雙層黃銅細線海報框內左側配置主標、雙按鈕與「今夜演出時刻表（Tonight's Lineup）」即時狀態卡，右側搭配薩克斯風聚光燈舞台海報攝影。

## 8. Navigation Pattern
`vintage-marquee-header-left-hamburger`：頂部配置酒紅底滾動演出快訊跑馬燈（Marquee），導覽列於 1120px 以下將漢堡按鈕固定於**左側**並從左側滑出高對比抽屜式選單。

## 9. Content Rhythm
`tonight-stage-schedule-vinyl-archive-table-reservation`：先用今夜節目表建立現場急迫感，再展開本週告示牌與黑膠錄音典藏，最後引導至舞台前排桌席預約。

## 10. 圖片風格要求
全面採用暖鎢絲低光源之薩克斯風、平台鋼琴、爵士吉他、復古麥克風與威士忌吧檯攝影，禁止明亮白底棚拍或冷色系電音霓虹圖。

## 11. 圖片數量要求
全站 12 頁共配置超過 25 處經驗證的 `jazz` 與 `bar` 主題高畫質攝影圖，所有 `<img>` 皆具備完整繁體中文 `alt` 屬性。

## 12. 12 頁內容定位
1. `index.html`：聚光海報首頁（今夜節目、本週告示牌、黑膠典藏、聲學吧檯、LocalBusiness Schema）
2. `about.html`：1998 年創立故事、聲學地下室理念與三位靈魂策展團隊
3. `services.html`：本月完整演出節目表與曲風分類篩選（硬咆勃／鋼琴三重奏／人聲／Jam）
4. `service-detail.html`：焦點專場編制、樂手名單與三級席次票價解析
5. `portfolio.html`：過往現場直刻黑膠封套典藏牆（含年份與編制篩選）
6. `reviews.html`：4.9 星樂迷、樂手與外籍聽眾口碑見證
7. `faq.html`：門票含飲品、候位、無閃光燈與 Jam Session 報名手風琴問答
8. `booking.html`：線上訂位購票表單（選日期、Set 場次、席次區域與模擬確認）
9. `process.html`：開門報到、點餐節奏、靜音無閃燈與獨奏掌聲四階段入場須知
10. `blog.html`：爵士專欄與黑膠導聆文章列表
11. `blog-detail.html`：地下室聲學與單點錄音專題文章（含 Article JSON-LD）
12. `contact.html`：安和路交通資訊、營業時間與包場／樂手檔期洽詢表單

## 13. SEO 關鍵字策略
鎖定「台北爵士酒吧」、「現場爵士演出」、「安和路 Jazz Club」、「黑膠聆聽酒吧」、「台北 Jam Session」等在地文化搜尋詞彙，搭配完整 OG 標籤與 Schema.org 結構化資料。

## 14. CTA 策略
`ticket-and-stage-front-table-booking`：導覽列右側常駐黃銅色「訂位購票」按鈕、Hero 主按鈕引導預訂舞台前排席次，票根頁尾右側副券區直連 `booking.html`。

## 15. RWD 規則
1120px 以下顯示左側漢堡鈕與左側滑入抽屜，節目與黑膠網格轉為雙欄；900px 以下 Hero 與圖文分割轉單欄；640px 以下時刻表與表單全面單欄化並確保觸控目標大於 44px。

## 16. 可替換內容
品牌名稱（VELVET BRASS 絲絨黃銅爵士俱樂部）、安和路地址與電話、演出節目表與樂手介紹、黑膠目錄編號、Unsplash 示意攝影。

## 17. 禁止事項
禁止使用未經授權或破損圖片連結、禁止出現「建置中」佔位字樣、禁止多餘 `<h1>` 標籤、禁止將行動版漢堡選單改放右側。

## 18. 與相似樣板的差異說明
相較於 `template-001`（現代黑金雞尾酒酒吧與點線酒單）及 `template-011`（黑紫戶外電音音樂祭），`template-007` 專注於室內復古海報排版、今夜 Set 時刻表、黑膠唱片封套與票根式 Box Office 頁尾。
