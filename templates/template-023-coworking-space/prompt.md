# T023 Coworking Space — AI 設計與施工提示詞規格（GRIDBASE 格矩共創）

本樣板不是一般 Hero + 三卡片 + FAQ + CTA 的公版結構。

## 1. 樣板一句話定位
專為現代共享辦公空間、企業商務中心與新創聚落打造的瑞士網格白灰 Bento Grid 網站，透過建築採光數據 Hero、模組化設施方塊與免費體驗日（Day Pass）預約轉換企業進駐。

## 2. 適合產業
- 共享辦公空間（Coworking Space）、創客基地
- 企業商務中心（Serviced Office）、工商登記據點
- 新創加速器、設計與科技共創聚落

## 3. 不適合產業
- 低光源夜間酒吧、重度娛樂節慶或遊戲電競網站
- 傳統重工業製造業或高密度商品拍賣平台

## 4. 視覺方向
以「瑞士國際主義網格（Swiss Grid）× 北歐高採光建築感」為核心，結合 `Plus Jakarta Sans` 幾何無襯線體與 `Noto Sans TC`，展現精準、理性、高透明度的空間秩序。

## 5. 色彩策略
- 主背景：`#ffffff`（純淨建築白）
- 次層表面：`#f3f4f6`（建築冷灰）與 `#e5e7eb`（1px 網格分隔線）
- 主文字／深色錨點：`#111827`（瑞士炭黑）與 `#374151`（高對比次要文字）
- 主強調色：`#2563eb`（瑞士鈷藍）與 `#1d4ed8`（懸停深藍）

## 6. 版型策略
採用「不對稱 Bento 數據 Hero」接續「Light Swiss Bento Grid 設施矩陣（1Gbps 光纖、STC-42 隔音電話亭、4K 會議室）」、「三欄彈性席次方案」、「進駐新創團隊聚落」與「四欄捷運交通頁尾」。

## 7. Hero Pattern
`architectural-daylight-bento-stats-hero`：左側 7 欄展示主標、體驗日 CTA 與三項核心空間指標（1Gbps、12 間電話亭、820 坪）；右側 5 欄配置高採光實景照與 24/7 門禁／續約率方塊。

## 8. Navigation Pattern
`crisp-swiss-grid-top-nav-with-daypass-cta`：桌面版為貼頂 1px 細線分隔導覽列與瑞士鈷藍「免費體驗日」CTA；1180px 以下切換為右側滑出高對比行動抽屜選單（Right Mobile Drawer）。

## 9. Content Rhythm
`space-bento-amenities-desk-plans-community-tour`：先以建築數據與採光攝影建立專業信任，再展示 Bento 硬體設施、透明價格方案與鄰居團隊實績，最後引導預約免費體驗日。

## 10. 圖片風格要求
一律使用明亮自然採光、北歐木質與玻璃隔間之現代辦公室、團隊協作與極簡休憩區實景，避免昏暗燈光或雜亂桌面攝影。

## 11. 圖片數量要求
全站 12 頁共配置超過 20 張以上經驗證的 `cowork` 主題高畫質攝影圖（實際達 25+ 次引用），所有 `<img>` 皆具備完整繁體中文 `alt` 屬性。

## 12. 12 頁內容定位
1. `index.html`：Bento 數據首頁（Hero、設施矩陣、方案預覽、進駐團隊、社群誌、LocalBusiness Schema）
2. `about.html`：三面採光與 40dB/55dB 聲學分區理念、空間營運團隊
3. `services.html`：單日券、流動座、固定桌、獨立辦公室與工商登記（含分類篩選與權益比較表）
4. `service-detail.html`：會議室點數換算、人體工學家具與企業 VLAN 資安規格
5. `portfolio.html`：進駐科技、建築與金融科技團隊目錄（含產業分類篩選）
6. `reviews.html`：4.9 星會員評價數據儀表與真實創辦人回饋
7. `faq.html`：最短租期、水電全包、工商登記與押金手風琴問答
8. `booking.html`：免費體驗日（Day Pass）與顧問帶看預約表單
9. `process.html`：預約體驗、電子簽約、NFC 門禁開通與社群迎新四步驟流程
10. `blog.html`：工作場域觀察與每週創業者沙龍列表（含分類篩選）
11. `blog-detail.html`：4500K 晝光色溫與 STC-42 隔音亭專題文章（含 Article JSON-LD）
12. `contact.html`：信義區捷運市政府站交通指引、服務時間與企業洽詢表單

## 13. SEO 關鍵字策略
鎖定「台北共享辦公空間」、「信義區 Coworking Space」、「市政府站獨立辦公室」、「新創公司商業登記」、「免費體驗日 Day Pass」等高意圖搜尋詞彙。

## 14. CTA 策略
`book-free-day-pass-and-space-tour`：導覽列與右下角常駐「免費體驗日」按鈕直連 `booking.html`，各方案與文章結尾皆配置低門檻預約導流。

## 15. RWD 規則
1180px 以下切換為右側行動抽屜選單；1024px 以下 Bento 網格自動折疊為 6 欄／雙欄；768px 以下收合為單欄垂直堆疊並保持表單與表格橫向可讀性。

## 16. 可替換內容
空間品牌名稱（GRIDBASE 格矩共創）、台北信義區地址與捷運站名、NT$ 方案價格與點數規則、電話與信箱、Unsplash 示意攝影。

## 17. 禁止事項
禁止使用未經驗證或破損圖片連結、禁止低對比灰字、禁止多餘 `<h1>` 標籤、禁止出現「建置中」佔位文案。

## 18. 與相似樣板的差異說明
相較於 `template-006`（AI SaaS 採用深色夜幕背景與發光漸層 Bento）與 `template-014`（診所重視門診時刻表），`template-023` 採用純白與建築冷灰搭配瑞士鈷藍，聚焦採光空間指標、硬體聲學規格與體驗日轉換。
