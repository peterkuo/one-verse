# `one-verse` 專案規範

- 顯示名稱：繁體中文「一句古詩」、英文「One Verse」。
- 定位：沿用 `world-words` 極簡紙卡母版，換上溫潤米白宣紙＋明體排版與朱砂印泥點綴。收錄 1,060 則公領域經典短詩切片（306 則唐詩、189 則宋詞、52 則元曲、78 則詩經、38 則楚辭、100 則漢魏六朝詩、67 則莊子、34 則世說新語、132 則古典俳句與 64 則古典和歌；保留 v001 全部 138 則原 ID 與順序）。
- 嚴格紅線：
  - **絕不附說教賞析**：中文古典名句在繁／簡中預設保留留白原文，切換雙語僅提供克制直譯；古典俳句與和歌固定標註原文、讀音、直譯簡譯與季語。
  - **強制署名**：每張紙卡必顯示作者、朝代／年代與篇名。
  - **Google 深挖**：點「Google 深挖 ↗」直接搜尋全詩原文與寫作背景（由 `app.js` 動態透過 `setAttribute('href', ...)` 設定）。
- 當前狀態：`v003 · Beta`（`version.js` 保持標準格式 `const RELEASE = 'v003';`，畫面版號旁低調顯示 `· Beta`）。
- 嚴守 `../webapp-kit/docs/TASTE.md`：零廉價雞湯與說教、零滿屏 emoji、零外部執行期 CDN、零上傳隱私、主按鈕 ≥ 44×44px、桌機與手機直橫向零水平溢位。
- 資料保存：所有狀態（洗牌順序、書籤、語言、翻頁音效、雙語簡譯偏好）僅存本機 `localStorage`（鍵名 `one-verse:state:v1`，帶 `schemaVersion: 1`，全部讀寫包 `try/catch`）。
- 單檔離線版：`offline.html` 由 `node tools/offline.mjs` 產生，保留 `feedback` 與 `otherApps` 官方連結白名單，零外部資源請求。
- 發布流程：透過 `../webapp-kit/tools/publish-app.mjs one-verse --publish --auto-queue` 發布並投遞公開目錄佇列；建倉前須先通過 `../webapp-kit/tools/gh-throttle.mjs`。
- 詳見 `docs/HANDOFF.md`、`docs/KNOWLEDGE.md` 與 `docs/RIGHTS.md`。


維護「詩卡與出處」前、送驗與交付前，先讀 [知識庫第一層](docs/KNOWLEDGE.md) 的 `keep-one-verse` 及原決議。依 [驗收索引](tools/test-profile.json) 與前版獨立封存比對。缺件、衝突或改變真人取捨時，暫停相關自動改寫及放行，保留原始證據。 執行 `node --test tests/constitution.test.mjs`。指紋異動須核對前一份獨立封存與取代授權，不得為使測試通過而重建。
