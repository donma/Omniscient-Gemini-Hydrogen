# LUMEN REEL 光幀製片廠｜Film Studio 靜態網頁樣板（T005）

## 1. 樣板介紹
本樣板為專為電影製片廠、商業廣告製作公司與導演工作室設計的 12 頁全靜態網站，採用電影黑（`#08080a`）搭配暖鎢絲琥珀金（`#e5a93c`）與銀鹽顆粒邊框，呈現專業片場與後製暗房的視覺張力。

## 2. 適合產業
- 商業廣告製片廠、品牌微電影團隊
- 劇情短片與紀錄片製作公司
- 調光後製實驗室與跨國協拍製片組

## 3. 版型說明
- **首頁 Hero**：`2.39:1` 變形寬銀幕 Showreel 放映框 + 四組卷軸互動切換與時間碼 HUD
- **導覽列**：角落固定式電影導覽列（Corner-Pinned Cinema Nav）+ 右側滑出電影索引抽屜
- **製片流程區**：五階段水平手風琴製片管線（Production Pipeline Horizontal Accordion）
- **作品展示區**：變比例 Masonry 影像作品牆（2.39:1 / 16:9 / 4:3 / 3:4 / 1:1）
- **頁尾**：仿電影片尾字幕滾動風格頁尾（Film-Credits-Roll Style Footer）

## 4. 12 頁檔案說明
- `index.html`：放映廳首頁（含 `Organization` JSON-LD）
- `about.html`：創廠理念、三位主創團隊與南港 420㎡ 隔音影棚
- `services.html`：六大影像製作與後製服務總覽
- `service-detail.html`：旗艦商業廣告製作規格與三級預算對照
- `portfolio.html`：支援類別篩選的不規則 Masonry 影像作品牆
- `reviews.html`：品牌行銷總監與國際監製真實口碑
- `faq.html`：製作週期、雙軌構圖與版權授權手風琴問答
- `booking.html`：劇本提交與專案洽詢表單（含模擬送出確認）
- `process.html`：五階段製片管線與 ACEScct 色彩科學說明
- `blog.html`：導演筆記與片場技術文章列表
- `blog-detail.html`：變形寬銀幕光學專題長文（含 `Article` JSON-LD）
- `contact.html`：南港影棚交通與一般聯繫表單

## 5. 如何修改品牌名稱
使用編輯器全域搜尋並替換 `LUMEN REEL` 與 `光幀製片廠`，並同步更新各頁 `<title>` 與 `.credits-footer`。

## 6. 如何替換圖片
所有圖片皆使用經驗證的 Unsplash 電影攝影 URL，直接替換各 HTML 中的 `<img src="...">` 與 `og:image` 即可。

## 7. 圖片來源注意事項
本樣板圖片僅作為設計示意。正式交付客戶前，請替換為客戶自有作品劇照或已取得商業授權之圖片（詳見 `assets/img/image-sources.md`）。

## 8. 如何修改 Line / IG / 電話
請於 `contact.html`、`index.html` 及各頁 `.drawer-footer` 與 `.credits-footer` 中替換 `(02) 2788-2390`、`producer@lumenreel.tw` 與 `@lumenreel.tw`。

## 9. 如何修改 Google Map
可於 `contact.html` 的「STUDIO HQ」卡片內加入客戶實際影棚的 Google Maps `<iframe>` 嵌碼。

## 10. 如何修改 SEO title / description
每頁 `<head>` 皆獨立設定 `<title>`、`<meta name="description">` 與 Open Graph 標籤，請依實際製片廠城市與主力業務調整。

## 11. 如何修改 CTA
右上角「提交劇本」與右下角懸浮「專案洽詢」按鈕預設連結至 `booking.html`，可依需求改為外部表單或 Line 官方帳號。

## 12. ZIP 尚未打包說明
目前 `template.json` 中 `"hasZip": false`，代表本樣板尚未打包為 `downloads/template-005-film-studio.zip`，可直接以資料夾部署或於後續執行統一打包。

## 13. 生成資訊
本樣板由以下模型輔助產生：
- Model: Gemini 4 Hydrogen (Medium)
- Date: 2026-12-02
- Operator: AI-assisted static template generation
