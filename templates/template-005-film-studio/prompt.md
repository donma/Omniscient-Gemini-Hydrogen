# T005 Film Studio — AI 設計與施工提示詞規格（LUMEN REEL 光幀製片廠）

本樣板不是一般 Hero + 三卡片 + FAQ + CTA 的公版結構。

## 1. 樣板一句話定位
專為電影製片廠、商業廣告公司與導演工作室打造的電影黑與暖鎢絲琥珀金網站，以 2.39:1 寬銀幕 Showreel 放映框、五階段水平手風琴製片管線與變比例 Masonry 劇照牆驅動劇本提交與專案洽詢。

## 2. 適合產業
- 商業廣告製片廠（Commercial Production House）
- 電影與劇情短片製作公司、導演工作室
- 後製調光實驗室（Color Grading Lab）、跨國協拍團隊

## 3. 不適合產業
- 明亮親子教育、生活選品電商、醫療診所
- 高密度文字公告型政府機關網站

## 4. 視覺方向
以「3200K 鎢絲燈 × 35mm 銀鹽底片顆粒」為核心美學，結合 `Syne` 幾何顯示字體與 `Noto Sans TC` 繁體中文，在深邃電影黑底上呈現觀景窗準星、時間碼（Timecode）與片尾字幕滾動秩序。

## 5. 色彩策略
- 主背景：`#08080a`（Cinema Black 電影黑）
- 次層表面：`#101014` 與 `#15151b`（暗房工作站表面）
- 主強調色：`#e5a93c`（Warm Tungsten Amber 暖鎢絲琥珀金）與 `#f4c668`
- 邊框質感：`rgba(224, 228, 236, 0.16)`（銀鹽細線邊框）與全域 4% SVG 膠捲顆粒紋理
- 高對比文字：`#f5f4f0` 主文字與 `#cbc8c0` 次要文字

## 6. 版型策略
首頁依序採用「2.39:1 寬銀幕放映框 Hero」、「四格攝影硬體指標帶」、「五階段水平手風琴製片管線（Production Pipeline Horizontal Accordion）」、「變比例 Masonry 作品牆（Variable-Aspect Masonry Film Wall）」、「導演中心制雙欄圖文」與「電影片尾字幕風格頁尾（Film-Credits-Roll Style Footer）」。

## 7. Hero Pattern
`cinematic-widescreen-showreel-frame`：以 `2.39:1` 變形寬銀幕比例搭配上下遮幅黑邊、角落觀景窗準星、REC 紅點與時間碼 HUD，下方提供四組可互動切換的 Showreel 卷軸標籤。

## 8. Navigation Pattern
`corner-pinned-cinema-nav-right-drawer`：左上角固定製片廠片幅徽章品牌識別，右上角配置精簡高對比全站導覽列與「選單」按鈕，平板與手機版或點擊按鈕可滑出右側電影索引抽屜（Right Cinema Drawer）。

## 9. Content Rhythm
`showreel-masonry-directors-production-gear-inquiry`：先以寬銀幕作品集震撼建立專業信任，接著拆解五階段工業製片能力與不規則劇照牆，最後透過導演哲學與製作規格導流至劇本提交表單。

## 10. 圖片風格要求
一律採用高對比、暗調片場、電影放映機光束、場記板、電影攝影機鏡頭與調光暗房實景攝影，嚴禁白底棚拍與過飽和螢光插畫。

## 11. 圖片數量要求
全站 12 頁共配置超過 25 張經驗證的 `film` 主題高畫質攝影圖，所有 `<img>` 皆具備完整繁體中文 `alt` 屬性。

## 12. 12 頁內容定位
1. `index.html`：放映廳首頁（2.39:1 Showreel 切換、水平製片手風琴、Masonry 劇照牆、Organization JSON-LD）
2. `about.html`：創廠精神、三位核心導演/攝影/調光主創與南港 420㎡ 隔音影棚介紹
3. `services.html`：商業廣告、劇情微電影、MV、紀錄片、DaVinci 調光與跨國協拍六大服務
4. `service-detail.html`：旗艦商業廣告製作規格、ARRI ALEXA 35 技術配置與三級預算參考
5. `portfolio.html`：支援類別篩選（商業廣告/劇情短片/職人紀錄/MV）的不規則 Masonry 影像作品牆
6. `reviews.html`：精品腕錶、電動車、音樂廠牌與東京監製的四篇深度客戶口碑
7. `faq.html`：製作週期、無劇本洽詢、2.39:1 與 9:16 雙軌構圖、肖像配樂授權問答手風琴
8. `booking.html`：專案需求與劇本提交表單（含模擬送出確認與 NDA 保密說明）
9. `process.html`：五階段製片管線互動手風琴與 ACEScct 色彩管理科學說明
10. `blog.html`：導演筆記專欄列表（變形鏡頭光學、鎢絲燈減法布光、Halation 顆粒建立）
11. `blog-detail.html`：專題長文《為何在 2026 年我們仍堅持 2.39:1 變形寬銀幕？》（含 Article JSON-LD）
12. `contact.html`：南港影棚交通與卸貨碼頭資訊、製片組直通電話及一般聯繫表單

## 13. SEO 關鍵字策略
聚焦「台北商業廣告製片廠」、「品牌微電影製作」、「2.39:1 變形鏡頭拍攝」、「DaVinci Resolve 調光室」、「台北隔音攝影棚」等在地商業製片搜尋意圖。

## 14. CTA 策略
`director-treatment-and-script-submission-cta`：全站右上角與右下角懸浮列固定引導「提交劇本 / 專案洽詢」至 `booking.html`，各服務與流程頁皆設有直接洽詢入口。

## 15. RWD 規則
1260px 以下切換為右側電影抽屜選單；1024px 以下寬銀幕改為 16:9 並將水平手風琴轉為垂直展開，Masonry 作品牆轉為雙欄；768px 以下收合為單欄閱讀體驗。

## 16. 可替換內容
品牌名稱（LUMEN REEL 光幀製片廠）、南港影棚地址與電話、導演與攝影指導名單、作品牆劇照與預算區間。

## 17. 禁止事項
禁止使用未經授權或破損圖片連結、禁止出現「建置中」佔位字樣、禁止單頁多個 `<h1>`、禁止低對比文字影響暗底可讀性。

## 18. 與相似樣板的差異說明
相較於 `template-003`（極簡黑白時裝畫冊）、`template-010`（建築極簡索引列）與 `template-016`（米白婚禮花藝瀑布流），`template-005` 採用電影黑與暖鎢絲琥珀金、2.39:1 寬銀幕放映框與電影片尾字幕頁尾，專屬呈現影像製片廠的導演視野。
