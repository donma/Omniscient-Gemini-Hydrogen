# T002 Cyber Security — AI 設計與施工提示詞規格（AEGIS CORE 曜盾資安戰情中心）

本樣板不是一般 Hero + 三卡片 + FAQ + CTA 的公版結構。

## 1. 樣板一句話定位
專為 24/7 SOC 託管監控、零信任網路架構、紅隊演練與 ISO 27001 合規顧問打造的深藍黑科技網格網站，以即時威脅遙測 HUD Hero、表格式防禦矩陣與量化事件應變指標建立企業級信任。

## 2. 適合產業
- 企業資安服務商（MSSP / MDR / SOC 戰情中心）
- 零信任架構（ZTNA / PAM）與雲端安全（CNAPP）解決方案商
- 紅隊演練、滲透測試與 ISO 27001 / 金管會合規顧問機構

## 3. 不適合產業
- 餐飲美食、早午餐、花藝婚禮或親子娛樂品牌
- 追求軟性生活風格或極簡雜誌留白之消費性零售網站

## 4. 視覺方向
以「SOC 戰情指揮台 × 精密網格遙測」為視覺核心，結合 `JetBrains Mono` 等寬數據字體與 `Noto Sans TC` 繁體中文排版，展現冷靜、精準、可稽核的工程專業感。

## 5. 色彩策略
- 主背景：`#050a14`（深藍黑戰情底色）
- 網格與邊框：`#162238`（48px 科技網格線與結構分隔線）
- 次層表面：`#0d172a`（儀表板與矩陣卡片底面）
- 遙測強調色：`#00e5ff`（電光青主行動與遙測數據）與 `#10b981`（翠綠安全合規狀態）
- 文字高對比：`#f8fafc`（主標題與關鍵數據）與 `#cbd5e1`（次要內文）

## 6. 版型策略
採用「Dashboard Data 信任型」架構：頂部黏滯毛玻璃導覽列含即時 SOC 狀態燈號，接續左右分割遙測 HUD Hero、表格式防禦矩陣卡片（Tabular Defense Matrix Cards）、實戰情資指標卡（Incident Case Study Metric Cards），並以四欄企業信任與 ISO 徽章頁尾收尾。

## 7. Hero Pattern
`split-threat-telemetry-hud-hero`：左側呈現零信任定位標題、內嵌資安健檢／SOC 展示雙按鈕與 ISO 27001 / SOC 2 / NIST 合規條列；右側配置即時威脅遙測 HUD 面板，整合機房攝影、MTTD/MTTR 關鍵指標與模擬即時阻斷日誌流。

## 8. Navigation Pattern
`sticky-glass-top-bar-with-status-badge`：頂部黏滯式毛玻璃導覽列（`rgba(5,10,20,0.86)` + `backdrop-filter: blur(16px)`），左側標配脈動綠燈 `SOC // ONLINE` 狀態徽章，1120px 以下自動切換為高對比右側滑出行動抽屜。

## 9. Content Rhythm
`live-metrics-zero-trust-architecture-compliance-soc-demo`：先以即時偵測與隔離數據建立技術權威，再展開模組化防禦矩陣與實戰案例量化成效，最後引導企業申請 48 小時免費外部暴露面健檢。

## 10. 圖片風格要求
一律使用深色調機房伺服器、資安分析儀表板、微晶片硬體與程式矩陣視覺攝影，確保與 `#050a14` 深藍黑網格背景無縫融合。

## 11. 圖片數量要求
全站 12 頁共配置 25 次以上經過驗證之 `tech` 主題高畫質攝影圖，所有 `<img>` 皆具備完整繁體中文 `alt` 屬性。

## 12. 12 頁內容定位
1. `index.html`：戰情中心首頁（Split HUD Hero、防禦矩陣、實戰案例指標、健檢 CTA、Organization Schema）
2. `about.html`：南港 SOC 設施介紹、自研 SOAR 理念與三位核心資安指揮官
3. `services.html`：六大企業防禦矩陣卡片與三層級 SLA 規格對照表
4. `service-detail.html`：24/7 MDR 託管架構深度解析與三層自動圍堵機制
5. `portfolio.html`：6 筆橫跨半導體 OT、數位金融與 SaaS 的實戰情資案例（含分類篩選）
6. `reviews.html`：98% 續約率數據與金融／半導體／SaaS 資安長真實見證
7. `faq.html`：日誌落地台灣、紅隊不影響營運與健檢範圍等手風琴問答
8. `booking.html`：外部暴露面健檢與 SOC Demo 加密預約表單
9. `process.html`：14 天四階段零中斷 SOC 導入與紫隊驗收流程
10. `blog.html`：威脅情資誌列表（APT、Cloud、GRC 分類篩選）
11. `blog-detail.html`：BYOVD 驅動提權攻擊鏈技術報告（含 Article JSON-LD）
12. `contact.html`：24/7 CSIRT 緊急專線、南港戰情總部位置與加密聯繫表單

## 13. SEO 關鍵字策略
聚焦「企業資安託管」、「24/7 SOC 戰情中心」、「零信任架構導入」、「紅隊演練滲透測試」、「ISO 27001 資安顧問」等高意圖 B2B 搜尋關鍵字，並配置獨立 OG 標籤與結構化資料。

## 14. CTA 策略
`inline-security-audit-request-and-demo-trigger`：導覽列常駐「預約資安健檢」電光青按鈕，各防禦矩陣卡片與首頁底部橫幅皆直連 `booking.html` 申請 48 小時免費外部攻擊面盤點。

## 15. RWD 規則
1120px 以下切換為右側行動抽屜選單；980px 以下 Hero、雙欄圖文與三欄卡片自動收合為單欄或雙欄；680px 以下 HUD KPI 與表單轉為單欄垂直堆疊。

## 16. 可替換內容
品牌名稱（AEGIS CORE 曜盾資安）、南港地址與聯絡電話、SLA 回應分鐘數、方案參考費用、Unsplash 技術示意圖。

## 17. 禁止事項
禁止使用未經驗證或破損圖片 URL、禁止出現「建置中」字樣、禁止單頁出現多個 `<h1>`、禁止低對比灰字造成閱讀困難。

## 18. 與相似樣板的差異說明
相較於 `template-006`（AI SaaS 採用懸浮膠囊導覽與圓角漸層 Bento Grid）及 `template-008`（精品車商採用規格型錄牆），`template-002` 以深藍黑 48px 科技網格、即時 SOC 狀態徽章與嚴謹的表格式防禦矩陣為核心識別。
