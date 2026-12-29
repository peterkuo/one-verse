# 專案交接（one-verse）

## v004 · 詩卡與出處（定案追溯）

只補定案依據與驗收索引，未變更產品。見 [知識庫第一層](KNOWLEDGE.md) 的 `keep-one-verse` 與 [驗收範圍](../tools/test-profile.json)。相關修改先對照原例、邊界和恢復步驟。裝置能力另驗，索引不代表實機通過。


## 目標與使用情境
- **產品定位**：純靜態單頁極簡紙卡 App「一句古詩」（One Verse），沿用 `world-words` 紙卡母版架構，換上溫潤米白宣紙＋明體排版與朱砂印泥點綴。收錄 **1,060 則**公領域經典短詩切片：唐詩 306、宋詞 189、元曲 52、詩經 78、楚辭 38、漢魏六朝詩 100、莊子 67、世說新語 34、古典俳句 132（江戶至近代公領域，均標季語）、古典和歌 64（萬葉至近代公領域，均標季語）；完整保留 v001 既有 138 則原 ID 與順序。
- **裝置優先順序**：一般全裝置工具（手機單手拇指優先，兼顧平板、手機橫向與桌機鍵盤滑鼠）。
- **核心操作**：頂部極簡單行（左品牌與版號、右 `?`）；紙卡頂部為低調「上一句」回退鈕（`←` / `P`，支援 30 筆瀏覽歷史）＋4 位數等寬編號（`0001 / 1060`，`min-width: 11.5ch` 零換行零抖動）＋文體標籤；中央明體排版原文（中文古典名句繁／簡中預設留白，俳句與和歌附讀音、直譯簡譯與季語，羅馬拼音可於 `?` 開關）；底部強制署名（作者 · 朝代／年代 · 篇名）右側配置單手拇指友善朱砂書籤按鈕；底部單手三鍵：「抽下一句」（整副洗牌不重複＋可開關翻頁音效，點開書籤或 `#id` 連結不覆寫抽牌進度）、「Google 深挖 ↗」（直搜全詩原文與寫作背景開新分頁，離線狀態具友善提示）、「分享這一句」（桌機與行動裝置皆附完整詩文、署名與 `#id` 深層連結）；本機書籤、語言選擇、閱讀選集（全部／中國詩詞／先秦子史／俳句與和歌）與偏好收進「？」。

## 使用者已確認的偏好、專案例外及原因
- 使用者明確授權：「一鍵短句／訊息子彈，都只有一百多句太少了。至少一千句吧」「8 案全部直接開工」。本次由專屬對話全程自主升級至 `v002 · Beta`、驗收、提交、推送、投遞公開目錄佇列並收尾。
- 標記為 `v003 · Beta`（`version.js` 嚴格保持 `const RELEASE = 'v003';`，頁首與版本區視覺呈現 `v003 · Beta`）。
- 絕不附說教賞析，保留隨人解釋的留白；繁／簡中預設「留白模式」，切換「雙語」可檢視中英直譯。
- 分享按鈕歸類（R053）：屬於「帶 `#id` 參數內容卡／互動分享型」，因此將「分享這一句」置於主頁底部拇指區。

## 檔案分工、資料保存、版本與快取機制
- `index.html` / `style.css` / `app.js`：宣紙明體主畫面、CSS Design Tokens、4 位數等寬編號防抖動、和歌 5 行 `.is-waka` 版型、洗牌與書籤互動邏輯、快捷鍵與錯誤逃生條。
- `verses.js`：1,060 則公領域古典短詩切片（約 794 KB；前 138 則完全保留 v001 原 ID 與順序）。
- `locales.js`：18 語系完整介面字典（含 10 種文體標籤 `form_*` 與 `1060` 筆數同步）。
- `site.js` / `sw.js` / `download.js` / `versions.js` / `version.js`：沿用 `webapp-kit` 標準手動／瀏覽器雙快取隔離、GoatCounter（`/one-verse/`）與歷史版本按需載入架構。
- `history/v001.html` & `history/index.json`：已封存前版 `v001`（commit `05aee5f5eb14559ee114677b0d362a1ed62b7021`）。
- `localStorage`：單一鍵 `one-verse:state:v1`（`schemaVersion: 1`），儲存 `{ lang, sound, glossMode, showReading, collection, deck, cursor, bookmarks }`，全包 `try/catch`。舊版存檔無損升級（預設 `collection: 'all'`、`showReading: true`），舊書籤保留。

## 單檔離線版產生與驗收、授權和素材來源
- `offline.html`（約 942 KB）由 `node tools/offline.mjs` 產生，內嵌 CSS、JS、`verses.js` 與 MIT `LICENSE`，保留 `#feedback` 與 `#otherApps` 兩個官方連結，零外部執行期 CDN。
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
- 發布狀態：`v001` 首版 `aac4017` 與 CI 修正 `05aee5f` 已封存於 `history/v001.html`；`v002 · Beta` 待本次推送後由 `publish-app.mjs` 同步公開目錄佇列。

## 已測項目與結果、實機待測項目
- 自動化測試（2026-12-26，`v003 · Beta` 依 `docs/REVIEW.md` Top 3 與關鍵 Bug 修繕）：
  - 修繕內容：
    1. 修復書籤跳轉、`hashchange` 與 `#id` 進場覆寫 `state.cursor` 的進度破壞 Bug；補上 30 筆 session 歷史堆疊、`#prevBtn` 回退按鈕與鍵盤 `←` / `P` 上一句快捷鍵。
    2. 修復「分享這一句」桌機剪貼簿僅複製裸網址的問題，改為完整複製「詩句全文＋署名＋`#id` 網址」（同步更新 18 語系提示）。
    3. 離線狀態點擊「Google 深挖 ↗」加入 `navigator.onLine === false` 友善 Toast 防呆與樣式提示。
    4. 主頁頂部減法與人體工學：將 `<select id="language">` 移入「？」偏好設定、將 `#bookmarkBtn` 移至卡片底端署名列 `.card-attr` 右側拇指區，並在「？」新增「閱讀選集（全部／中國詩詞／先秦子史／俳句與和歌）」與「日文羅馬拼音顯示切換」；`#toast` 升級 `popover="manual"` 避開 `<dialog>` 遮罩覆蓋（R098）。
  - `node --test tools/verify.mjs`：**16/16 PASS**（含 v003 回歸測試、18 語系完整度與 `offline.html` 一致性）。
  - `node ../webapp-kit/tools/stability-lint.mjs one-verse --strict`：**PASS（0 error(s), 0 warn(s)）**。
  - `node ../webapp-kit/tools/stability-smoke.mjs one-verse`：**PASS（5/5 gates）**。
- 實機待測：iPhone / iPad Safari 與 Android Chrome 加入主畫面、宣紙翻頁音效體感、單手長時間拇指舒適度。

## 已知限制與下一步
- 轉正式版（移除 `Beta` 標記）前，依規範須先執行 5 角色黑盒假人驗貨（Persona QA）。
- 實機待測：iPhone / iPad Safari 與 Android Chrome 加入主畫面、宣紙翻頁音效體感、單手長時間拇指舒適度。

- 2026-12-27 (v004): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
