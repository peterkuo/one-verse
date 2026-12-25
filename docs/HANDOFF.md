# 專案交接（one-verse）

## 目標與使用情境
- **產品定位**：純靜態單頁極簡紙卡 App「一句古詩」（One Verse），沿用 `world-words` 紙卡母版架構，換上溫潤米白宣紙＋明體排版與朱砂印泥點綴。收錄 138 則公領域經典短詩切片（48 則唐詩、32 則宋詞、24 則莊子、34 則江戶古典俳句）。
- **裝置優先順序**：一般全裝置工具（手機單手拇指優先，兼顧平板、手機橫向與桌機鍵盤滑鼠）。
- **核心操作**：頂部等寬編號（`001 / 138`）＋文體標籤＋朱砂書籤按鈕；中央明體排版原文（唐宋莊預設留白，俳句一律顯示讀音、直譯簡譯與季語）；底部強制署名（作者 · 朝代／年代 · 篇名）；底部單手三鍵：「抽下一句」（整副洗牌不重複＋可開關翻頁音效）、「Google 深挖 ↗」（直搜全詩原文與寫作背景開新分頁）、「分享這一句」（URL hash `#id` 鎖定該卡）；本機書籤與偏好收進「？」。

## 使用者已確認的偏好、專案例外及原因
- 首版由總控全權授權直接開工、驗收、本機提交、發布 GitHub Pages、投遞公開目錄佇列並收尾。
- 標記為 `v001 · Beta`（`version.js` 嚴格保持 `const RELEASE = 'v001';`，頁首與版本區視覺呈現 `v001 · Beta`）。
- 絕不附說教賞析，保留隨人解釋的留白；繁／簡中預設「留白模式」，切換「雙語」可檢視中英直譯。
- 分享按鈕歸類（R053）：屬於「帶 `#id` 參數內容卡／互動分享型」，因此將「分享這一句」置於主頁底部拇指區。

## 檔案分工、資料保存、版本與快取機制
- `index.html` / `style.css` / `app.js`：宣紙明體主畫面、CSS Design Tokens、洗牌與書籤互動邏輯、快捷鍵與錯誤逃生條。
- `verses.js`：138 則公領域古典短詩切片（48 唐詩 + 32 宋詞 + 24 莊子 + 34 江戶俳句）。
- `locales.js`：18 語系完整介面字典與 `matchLanguage` / `detectLanguage`。
- `site.js` / `sw.js` / `download.js` / `versions.js` / `version.js`：沿用 `webapp-kit` 標準手動／瀏覽器雙快取隔離、GoatCounter（`/one-verse/`）與歷史版本按需載入架構。
- `localStorage`：單一鍵 `one-verse:state:v1`（`schemaVersion: 1`），儲存 `{ lang, sound, glossMode, deck, cursor, bookmarks }`，全包 `try/catch`。

## 單檔離線版產生與驗收、授權和素材來源
- `offline.html` 由 `node tools/offline.mjs` 產生，內嵌 CSS、JS、`verses.js` 與 MIT `LICENSE`，保留 `#feedback` 與 `#otherApps` 兩個官方連結，零外部執行期 CDN。
- `tools/history.mjs` 嚴格限制 `localStorage.(getItem|setItem|removeItem)(` 直接呼叫並加入 CSP 沙盒。
- 授權與權利細節見 `docs/RIGHTS.md`。

## 本次更新的通用偏好與範本同步狀態
- 開工查核（2026-12-25）：已讀 `C:\projects\webApp\AGENTS.md`、`webapp-kit\AGENTS.md`、`webapp-kit\START.md`、`webapp-kit\docs\TASTE.md`，並對齊 `world-words` 母版。
- 適用項目已全數於首版一次納入（純文字 `by TaiOne`、意見許願箱連結、18 語系、`viewport-fit=cover` + `--top-gap`、零外部 CDN、穩定性底線）。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- 待 `publish-app.mjs one-verse --sync --queue` 投遞箱登記後回寫結果（見下方最新狀態）。

## 本機預覽、測試、建置及發布指令
```powershell
node tools/icons.mjs
node tools/offline.mjs
node --test tools/verify.mjs
node tools/preview.mjs
node ../webapp-kit/tools/stability-lint.mjs one-verse
node ../webapp-kit/tools/stability-smoke.mjs one-verse
```

## GitHub 儲存庫、分支、Pages 來源、正式網址
- 儲存庫：`https://github.com/peterkuo/one-verse`（公開、分支 `main`、GitHub Pages 來源 `main /`）
- 正式網址：`https://peterkuo.github.io/one-verse/`
- 發布狀態：首版 `aac4017` 已推送，GitHub Pages 建置完成（`status: built`）；同時修復範本繼承之 `tools/smoke.mjs` URL 參數錯誤，並由 GitHub Actions 驗證雲端 `Post-deploy Pages smoke check`。

## 已測項目與結果、實機待測項目
- 自動化測試（2026-12-25）：
  - `node --test tools/verify.mjs`：**15/15 PASS**（含 138 則公領域切片唯一性與強制署名／俳句季語驗證、18 語系完整度與數量一致性、離線單檔一致性、SW 預快取、`preview.mjs` 放行清單、GoatCounter 隱私隔離、歷史封存拒絕連網／未授權檔、無孤兒互動控件）。
  - `node ../webapp-kit/tools/stability-lint.mjs one-verse --strict`：**PASS（0 error(s), 0 warn(s)）**。
  - `node ../webapp-kit/tools/stability-smoke.mjs one-verse`：**PASS（5/5 gates）**。
  - 無頭 Edge CDP 深度功能驗收與截圖視覺抽檢：**PASS（0 errors）**——驗證 `#wangwei-zhongnan` 唐詩留白模式、`#basho-furuike` 俳句原文／讀音／季語／簡譯、`#zhuangzi-hudie` 外語自動直譯、雙語切換、書籤新增／刪除／復原、138 張整副洗牌零重複與跨輪防連抽、主按鈕 ≥ 44×44px、桌機（1280×800）／手機直向（390×844）／橫向（844×390）／`de`／`ar`（RTL）零水平溢位、`file://offline.html#basho-furuike` 正常互動；桌機與手機截圖確認宣紙明體排版清晰克制。
- 實機待測：iPhone / iPad Safari 與 Android Chrome 加入主畫面、宣紙翻頁音效體感、單手長時間拇指舒適度。

## 已知限制與下一步
- 轉正式版（移除 `Beta` 標記）前，依規範須先執行 5 角色黑盒假人驗貨（Persona QA）。
- 實機待測：iPhone / iPad Safari 與 Android Chrome 加入主畫面、宣紙翻頁音效體感、單手長時間拇指舒適度。
