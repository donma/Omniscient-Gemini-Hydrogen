# GRIDBASE 格矩共創｜Coworking Space 靜態網頁樣板（T023）

## 1. 樣板介紹
本樣板為專為共享辦公空間、新創基地與企業商務中心設計的 12 頁全靜態商業網站，採用純白（`#ffffff`）與建築灰（`#f3f4f6`）搭配瑞士鈷藍（`#2563eb`），呈現瑞士國際主義網格與現代 Bento Grid 資訊編排。

## 2. 適合產業
- 共享辦公空間（Coworking Space）
- 商務中心與公司商業登記據點
- 新創加速器與設計共創空間

## 3. 版型說明
- **首頁 Hero**：建築採光 Bento 數據 Hero（左側主標與 3 項空間指標 + 右側實景與 24/7 門禁方塊）
- **導覽列**：瑞士網格貼頂導覽列 + 免費體驗日 CTA + 1180px 以下右側滑出抽屜選單
- **設施模組**：Light Bento Grid 設施矩陣（1Gbps 光纖、STC-42 隔音電話亭、8 間 4K 會議室）
- **頁尾**：四欄式捷運交通資訊頁尾（含捷運出口步行時間標示）

## 4. 12 頁檔案說明
- `index.html`：品牌首頁（含 `LocalBusiness` JSON-LD）
- `about.html`：空間採光理念、聲學分區與營運團隊
- `services.html`：座位與辦公室方案（含分類篩選與權益對照表）
- `service-detail.html`：會議室點數制度、人體工學家具與資安網路規格
- `portfolio.html`：進駐新創團隊聚落（含產業分類篩選）
- `reviews.html`：4.9 星會員滿意度指標與創辦人評價
- `faq.html`：常見問題（含手風琴展開互動）
- `booking.html`：免費體驗日與專人帶看預約表單（含模擬送出確認）
- `process.html`：四步驟快速入駐流程
- `blog.html`：社群誌與活動預告列表（含分類篩選）
- `blog-detail.html`：空間設計專題文章（含 `Article` JSON-LD）
- `contact.html`：捷運交通位置與企業包場洽詢表單

## 5. 如何修改品牌名稱
使用編輯器全域搜尋並替換 `GRIDBASE`、`格矩共創` 與 `.brand-mark` 內的 `GB` 縮寫，並同步更新各頁 `<title>`。

## 6. 如何替換圖片
所有圖片目前皆使用經驗證的 Unsplash `cowork` 攝影 URL，直接替換各 HTML 檔案中的 `<img src="...">` 與 `og:image` 即可；建議使用 1200px 寬以上之高採光橫式實景照。

## 7. 圖片來源注意事項
本樣板圖片僅作為設計示意。正式交付客戶前，請替換為客戶自有空間攝影作品或已取得商業授權之圖片（詳見 `assets/img/image-sources.md`）。

## 8. 如何修改聯絡資訊與電話
請於 `index.html`、`contact.html` 及各頁 `<footer>` 區塊中修改 `(02) 2765-8800` 與 `hello@gridbase.tw`。

## 9. 如何修改 Google Map 與捷運資訊
於 `contact.html` 與各頁 `.mrt-pill` 替換實際地址與捷運站名，或於 `contact.html` 嵌入 Google Maps `<iframe>`。

## 10. 如何修改 SEO title / description
每頁 `<head>` 皆獨立配置 `<title>`、`meta[name="description"]` 與 Open Graph 標籤，請依實際營運據點與城市區域調整。

## 11. 如何修改 CTA
主導覽列 `.nav-daypass-cta` 與右下角 `.floating-bar` 預設連結至 `booking.html`，可依需求改為外部表單或預約系統連結。

## 12. ZIP 尚未打包說明
目前 `template.json` 中 `"hasZip": false`，代表本樣板尚未打包為 `downloads/template-023-coworking-space.zip`，可直接以資料夾部署或於後續執行統一打包。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
