# T016 Flower Wedding — AI 設計與施工提示詞規格（蒔花境 ATELIER FLORA）

本樣板不是一般 Hero + 三卡片 + FAQ + CTA 的公版結構。

## 1. 樣板一句話定位
專為頂級婚禮花藝工作室、莊園證婚佈置團隊與客製新娘捧花品牌打造的米白紙感浪漫詩意網站，透過詩意襯線花藝畫布 Hero、有機 Masonry 作品瀑布流與分級式花藝策展編排，精準引導準新人完成婚期檔期洽詢。

## 2. 適合產業
- 婚禮花藝設計與空間佈置工作室
- 莊園／戶外證婚花藝策展團隊
- 新娘手綁捧花與花禮訂製品牌

## 3. 不適合產業
- 大量 SKU 即時特賣花束電商、平價節慶批發花市
- 暗黑工業風、硬體製造或 B2B 軟體儀表板

## 4. 視覺方向
以「米白花藝畫紙 × 鼠尾草綠與乾燥玫瑰」為核心美學，結合 `Cormorant Garamond` 優雅襯線顯示字體、`Noto Serif TC` 中文襯線標題與 `Noto Sans TC` 易讀內文，搭配極細邊框（Hairline Borders）與高對比深墨字色，呈現高級婚禮雜誌的靜謐浪漫氛圍。

## 5. 色彩策略
- 主背景：`#fbf9f5`（米白花藝紙 Ivory Floral Paper）
- 次層表面：`#efeae1`（暖亞麻紙 Linen）與 `#f6f2eb`（微抬升柔紙面）
- 鼠尾草綠點綴：`#7f8e7e`（視覺線條）與 `#485647`（高對比深鼠尾草文字）
- 乾燥玫瑰點綴：`#8c6d62`（裝飾）與 `#6b4f45`（高對比深玫瑰文字）
- 主文字高對比：`#2f2b28`（深濃縮墨色）與 `#5b534d`（次要灰褐）
- 極細邊框：`rgba(47, 43, 40, 0.14)`

## 6. 版型策略
採用「詩意襯線花藝畫布 Hero」接續「四大工作室亮點條」、「左右分割花藝哲學」、「有機 Masonry 婚禮花藝瀑布流（Organic Masonry Wedding Floral Gallery）」、「分級式婚禮花藝方案表（Tiered Wedding Floral Package Editorial）」、「新人見證」與「極簡植物印章頁尾（Minimal Botanical Monogram Footer）」。

## 7. Hero Pattern
`poetic-serif-overlay-floral-canvas`：滿版柔和花藝攝影搭配左側米白半透明漸層遮罩（Scrim），讓 `#2f2b28` 深墨色襯線主標與斜體副標在花海背景上保持極高對比度與壓花請柬般的詩意層次。

## 8. Navigation Pattern
`hairline-bordered-transparent-light-nav`：頂部極細底線透光淺色導覽列固定於視窗頂端，桌機版呈現品牌字標、11 項繁體中文全站導覽連結與「預約檔期洽詢」CTA；1240px 以下切換為右側滑出行動版抽屜（Right Mobile Drawer）。

## 9. Content Rhythm
`floral-poetry-masonry-real-weddings-bespoke-bouquets-inquiry`：以花藝詩意破題建立美學信任，隨即展示實景婚禮 Masonry 作品牆與透明分級方案，最後透過新人見證導向婚期空檔查詢。

## 10. 圖片風格要求
一律使用明亮柔霧、高質感自然光的白牡丹、庭園玫瑰、戶外證婚花門與燭光長桌花藝攝影，維持低飽和、輕盈且具空氣感的花藝視覺統一性。

## 11. 圖片數量要求
全站 12 頁共配置 25 次以上經驗證的 `flower` 主題高畫質攝影 `<img>` 元素，所有圖片皆具備完整繁體中文 `alt` 屬性。

## 12. 12 頁內容定位
1. `index.html`：詩意花藝首頁（Hero、Masonry 實景作品牆、分級方案、新人見證、LocalBusiness JSON-LD）
2. `about.html`：無花泥永續花藝哲學與三位主理花藝團隊介紹
3. `services.html`：三階婚禮花藝策展方案與單品捧花／胸花訂製總覽
4. `service-detail.html`：招牌「莊園全場花藝策展」證婚區與晚宴區配置詳解
5. `portfolio.html`：實景作品牆（含戶外證婚、長桌燭光、手綁捧花分類篩選）
6. `reviews.html`：陽明山莊園、大安老宅與淡水玻璃屋新人真實見證
7. `faq.html`：檔期預約、雨備應變、指定花材與餘花帶回手風琴問答
8. `booking.html`：婚禮檔期洽詢與一對一諮詢預約表單（含模擬送出回饋）
9. `process.html`：從初談、場勘提案、試樣到當日佈置的四階段籌備流程
10. `blog.html`：花藝札記專欄列表（含季節花材、捧花搭配、永續花藝篩選）
11. `blog-detail.html`：台灣四季婚禮花材選購指南專題（含 `Article` JSON-LD）
12. `contact.html`：台北大安區工作室地址、交通資訊與商務合作表單

## 13. SEO 關鍵字策略
鎖定「台北婚禮花藝設計」、「陽明山莊園證婚佈置」、「無花泥婚禮花藝」、「客製新娘手綁捧花」、「大安區花藝工作室」等高意圖搜尋詞彙，搭配完整 Open Graph 標籤與結構化資料。

## 14. CTA 策略
`wedding-date-availability-inquiry-cta`：以「預約婚禮檔期洽詢」、「查詢 2026–2027 婚期空檔」等低壓且具稀缺性（每月僅接 6 場）的行動呼籲引導新人前往 `booking.html`。

## 15. RWD 規則
1240px 以下隱藏桌機橫向選單並啟用右側滑出行動抽屜；1024px 以下 Masonry 瀑布流由 3 欄轉為 2 欄、分級方案轉為直式堆疊；768px 以下轉為單欄瀏覽並優化 Hero 遮罩可讀性。

## 16. 可替換內容
工作室中英文名稱（蒔花境 ATELIER FLORA）、大安區地址、方案 NT$ 起價、Instagram／LINE 帳號與 Unsplash 示意圖片。

## 17. 禁止事項
禁止使用未經驗證或破損圖片連結、禁止出現「建置中」佔位字樣、禁止單頁出現多個 `<h1>`、禁止低對比淺色文字影響閱讀。

## 18. 與相似樣板的差異說明
相較於 `template-005`（暗黑電影寬銀幕 Masonry）與 `template-013`（奶茶拱門卡片美容管理），`template-016` 採用米白花藝紙感底色、詩意襯線疊加 Hero、無框線不對稱有機花藝 Masonry 與極簡植物印章頁尾，專屬於高端婚禮花藝市場。
