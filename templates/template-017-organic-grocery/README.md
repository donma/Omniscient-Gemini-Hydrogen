# T017 Organic Grocery — 青禾有機市集 GREEN HARVEST

## 1. 樣板介紹
本樣板為「全職設計視角」專案之 T017 號靜態網頁樣板，採用有機淺綠（`#f6f8f2`）、鼠尾草綠（`#e9efe0`）、森林綠（`#2d6a4f`）與豐收琥珀（`#d97706`），搭配 `Plus Jakarta Sans` 與 `Noto Sans TC` 打造產地透明、高對比易讀的有機蔬果市集官網。

## 2. 適合產業
台灣有機農產市集、每週鮮採蔬菜箱訂閱品牌、無毒生鮮選物門市、小農契作零售電商。

## 3. 版型說明
採用「商品型 Grid Catalog」與「市集頂部快速分類條（Market Top Bar）」，搭配分類膠囊即時篩選、產地履歷標籤卡片、手機版右側滑出抽屜與牛皮紙綠門市取貨頁尾。

## 4. 12 頁檔案說明
- `index.html`：市集首頁（Fresh Harvest Banner、商品目錄、合作小農、鮮採箱訂閱 CTA）
- `about.html`：產地理念、保價契作與減塑循環承諾
- `services.html`：本週有機市集完整目錄與分類篩選
- `service-detail.html`：單品產地履歷規格表與主廚料理搭配
- `portfolio.html`：合作小農與草生栽培果園名錄
- `reviews.html`：訂閱會員與雙北家庭真實口碑評價
- `faq.html`：訂購、配送與退換貨常見問題手風琴
- `booking.html`：每週鮮採箱線上預約訂閱表單（含展示用假送出提示）
- `process.html`：從田間預冷到農藥快篩的五道品管流程
- `blog.html`：二十四節氣食譜與保鮮知識列表
- `blog-detail.html`：節氣食譜內頁（含 Article JSON-LD）
- `contact.html`：大台北門市自取點資訊與線上聯絡表單

## 5. 如何修改品牌名稱
在所有 HTML 檔案中搜尋 `青禾有機市集` 與 `GREEN HARVEST`，替換為您的品牌中英文名稱即可。

## 6. 如何替換圖片
所有圖片目前皆為遠端示意網址，請依 `assets/img/image-sources.md` 對照替換為客戶自有攝影或已授權之本地圖片路徑（例如 `assets/img/hero.jpg`）。

## 7. 圖片來源注意事項
本樣板內含之 Unsplash 圖片僅作為設計與排版示意使用，正式交付商業上線前請務必替換為客戶自有影像或已取得商業授權之圖片。

## 8. 如何修改 LINE / 電話 / 自取站點
請於各頁 `<footer>` 與 `contact.html` 中搜尋 `@greenharvest`、`02-2706-5188` 及大安、信義、板橋門市資訊進行修改。

## 9. 如何修改 Google Map
可於 `contact.html` 的門市取貨區塊中嵌入客戶門市對應的 Google Maps `<iframe>`。

## 10. 如何修改 SEO title / description
請於每個 HTML 檔案的 `<head>` 區塊修改 `<title>`、`meta[name="description"]` 與 `og:*` 標籤，並更新 `index.html` 內的 `GroceryStore` JSON-LD。

## 11. 如何修改 CTA
頂部「訂閱鮮採箱」按鈕與商品卡片 CTA 皆連結至 `booking.html` 或 `service-detail.html`，可直接更換為購物車或外部訂閱系統網址。

## 12. ZIP 尚未打包說明
本樣板目前處於候選開發狀態（`hasZip: false`），尚未打包為發行用壓縮檔。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
