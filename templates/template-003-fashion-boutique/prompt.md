# T003 Fashion Boutique — AI 設計與施工提示詞規格（MAISON NOIR 墨韻高訂時裝屋）

本樣板不是一般 Hero + 三卡片 + FAQ + CTA 的公版結構。

## 1. 樣板一句話定位
專為高級訂製時裝屋、設計師精品沙龍與膠囊服飾品牌打造的黑白灰極簡高對比網站，以不對稱雜誌封面 Hero、左側漢堡抽屜選單與錯落式季節畫冊驅動私密試裝預約轉換。

## 2. 適合產業
- 高級訂製服（Haute Couture / Bespoke Tailoring）
- 設計師選品店、極簡時裝品牌旗艦站
- 婚紗禮服訂製沙龍、私人衣櫥造型顧問

## 3. 不適合產業
- 大量 SKU 即時特賣電商、平價快時尚折扣平台
- 餐飲外送、醫療診所或 B2B 工程儀表板

## 4. 視覺方向
以「高級時裝雜誌編輯感 × 黑白單色階留白」為核心，結合 `Bodoni Moda` 襯線顯示字體、`Noto Serif TC` 中文襯線與 `Noto Sans TC` 內文，搭配極細邊框（Hairline Borders）與單色階攝影濾鏡，營造冷冽克制的精品張力。

## 5. 色彩策略
- 主背景：`#0a0a0a`（極致純黑 Pitch Black）
- 次層表面：`#121210`（深炭黑）與 `#1a1a17`（微抬升表面）
- 主文字高對比：`#f5f5f3`（雪花石膏白 Alabaster）與 `#cfcfc9`（次要淺灰）
- 輔助銀灰：`#9a9a95`（確保於 `#0a0a0a` 上維持 6.7:1 以上高對比度）
- 極細邊框：`rgba(245, 245, 243, 0.14)`

## 6. 版型策略
採用「不對稱雜誌封面 Hero」接續「錯落式季節畫冊（Staggered Lookbook Gallery with Captions）」、「雙欄邊框高訂服務（Editorial Two-Column Bespoke Tailoring）」、「左右分割工坊哲學」與「超大字標城市頁尾（Oversized Wordmark Footer）」。

## 7. Hero Pattern
`asymmetric-editorial-runway-cover`：左側為期刊編號、大型 `Bodoni Moda` 襯線主標、極簡宣言與雙底線行動呼籲，右側為 `3:4` 垂直高對比時裝封面人像與底端圖說。

## 8. Navigation Pattern
`minimal-spread-nav-with-left-hamburger`：頂部極簡展開式導覽列固定於頁面最上方，**左側**配置漢堡按鈕可開啟左側滑出全站目錄抽屜（Left Drawer），右側配置低調底線「預約私密試裝」CTA。

## 9. Content Rhythm
`seasonal-lookbook-capsule-collection-atelier-appointment`：先以封面建立美學高度，隨即進入季度 Lookbook 畫冊展示，再說明高訂與半訂製方案，最後透過哲學與時尚誌導向一對一沙龍預約。

## 10. 圖片風格要求
一律使用高對比黑白或低飽和灰階時裝人像、大衣結構特寫與精品陳列室攝影，並透過 CSS `grayscale(100%) contrast(1.08)` 統一視覺色調。

## 11. 圖片數量要求
全站 12 頁共配置 25 張以上經驗證的 `fashion` 主題高畫質攝影圖，所有 `<img>` 皆具備完整繁體中文 `alt` 屬性。

## 12. 12 頁內容定位
1. `index.html`：雜誌封面首頁（Hero、錯落季節畫冊、雙欄高訂服務、哲學與時尚誌、ClothingStore JSON-LD）
2. `about.html`：黑白極簡美學宣言與台北、巴黎三位工坊主理人介紹
3. `services.html`：全量身高級訂製、半訂製西裝、晚宴煙裝與五件式膠囊衣櫥方案
4. `service-detail.html`：代表作「建築感雙面羊毛長大衣」結構解剖與搭配建議
5. `portfolio.html`：完整季節畫冊（含大衣、煙裝、真絲分類篩選互動）
6. `reviews.html`：建築師、策展人與企業領袖等長期藏家真實見證
7. `faq.html`：試裝準備、製作期程、終身微調與海外取件手風琴問答
8. `booking.html`：一對一私密沙龍試裝預約表單（含模擬送出確認訊息）
9. `process.html`：36 處量身、白坯衣試穿、手工剖縫與建檔四階段高訂工藝
10. `blog.html`：時尚誌編輯筆記列表（含面料、剪裁、沙龍生活分類篩選）
11. `blog-detail.html`：Biella 420 克雙面羊毛深度專題（含 `Article` JSON-LD）
12. `contact.html`：台北仁愛旗艦沙龍地址、營業時間與商務／媒體洽詢表單

## 13. SEO 關鍵字策略
鎖定「台北高級訂製服」、「黑白極簡設計師品牌」、「仁愛路精品沙龍」、「雙面羊毛大衣訂製」、「私人衣櫥顧問」等高淨值搜尋詞彙，搭配完整 OG 標籤與結構化資料。

## 14. CTA 策略
`discreet-underline-private-fitting-cta`：全站避免高飽和螢光按鈕，改以精緻動態展開底線（Discreet Underline）與高對比黑白反轉按鈕引導貴賓前往 `booking.html`。

## 15. RWD 規則
1240px 以下隱藏桌機展開選單並強化左側漢堡抽屜；1024px 以下 Hero 與左右分割轉為單欄；768px 以下錯落式畫冊取消垂直位移並收合為單欄，超大頁尾字標自適應縮放不溢位。

## 16. 可替換內容
品牌中英文名稱（MAISON NOIR 墨韻高訂時裝屋）、台北旗艦地址與跨國城市據點、訂製方案 NT$ 價格、電話與社群帳號、Unsplash 示意攝影。

## 17. 禁止事項
禁止使用未經驗證或破損圖片連結、禁止出現「建置中」佔位字樣、禁止單頁出現多個 `<h1>`、禁止低對比深灰文字影響閱讀。

## 18. 與相似樣板的差異說明
相較於 `template-001`（黑金低光源酒吧以聚光酒單與右側抽屜為主）與 `template-012`（當代藝廊採桌機常駐左側垂直導覽軌），`template-003` 專注於純黑白灰極簡高訂時裝、左側漢堡展開選單、錯落式畫冊與超大字標城市頁尾。
