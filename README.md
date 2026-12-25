# One Verse · 一句古詩 (`one-verse`)

- **Live site:** https://peterkuo.github.io/one-verse/
- **Public directory:** https://peterkuo.github.io/webApps/
- **Status:** `v001 · Beta`

A quiet, minimal xuan-paper card web app presenting **138 public-domain classical slices**:

- **48 Tang poetry couplets** (唐詩 — 王維、李白、杜甫、白居易、孟浩然、李商隱、杜牧、張繼、柳宗元、劉禹錫、韋應物、張若虛、崔顥、劉長卿、錢起、溫庭筠)
- **32 Song ci lines** (宋詞 — 蘇軾、辛棄疾、李清照、晏殊、柳永、歐陽修、秦觀、賀鑄、姜夔、蔣捷、范仲淹、晏幾道、王觀、張先)
- **24 Zhuangzi short passages** (莊子 — 〈逍遙遊〉、〈齊物論〉、〈養生主〉、〈人間世〉、〈德充符〉、〈大宗師〉、〈應帝王〉、〈秋水〉、〈達生〉、〈山木〉、〈知北遊〉、〈外物〉)
- **34 Edo-period classical haiku** (江戶俳句 — 松尾芭蕉、與謝蕪村、小林一茶、加賀千代女、向井去來、服部嵐雪、寶井其角), each annotated with original text, reading, literal gloss, and verified *kigo* (季語).

Zero preaching, zero commentary. Every card shows author, era/year, and work title. Zero accounts, zero uploads, zero external runtime CDNs.

## Features

- **Warm xuan-paper & Mincho typography:** Monospace counter (`001 / 138`), form label, generous breathing room, and mandatory bottom attribution bar (`author · era · title`).
- **One-hand bottom action dock:**
  - **抽下一句 / Draw next** — full-deck Fisher-Yates shuffle without repeats until all 138 slices are read, with a subtle optional page-turn sound.
  - **Google 深挖 ↗ / Explore on Google ↗** — opens a curated search query for the full poem text and historical background in a new tab.
  - **分享這一句 / Share this verse** — locks the card with a `#verse-id` URL hash so anyone opening the link lands directly on the same slice.
- **Minimal mode & bilingual literal gloss toggle inside `?`:** In `zh-TW` / `zh-CN`, Tang, Song, and Zhuangzi stay pure original text by default (while haiku always show reading, literal gloss, and *kigo*). Toggle bilingual literal gloss anytime without adding commentary.
- **Local bookmarks inside `?`:** Save favorites from the card corner and revisit, jump back to, or remove them (with Undo) inside the Help dialog. Saved strictly on your device.
- **18-language interface shell:** Full curated texts in Traditional Chinese and English, with controls, Help, sharing, and install instructions localized in 18 languages (including RTL Arabic).
- **Offline & portable:** Service Worker caching with separate browser/installed update modes, plus a single-file portable `offline.html` download (`Ctrl+S` / `⌘S`).

## Keyboard Shortcuts

- `Space` / `→` / `N` — Draw next verse
- `B` — Toggle bookmark
- `S` — Share current verse
- `?` — Open / close Help & Bookmarks
- `Esc` — Close Help dialog
- `Ctrl+S` / `⌘+S` — Download offline single-file HTML

## Add to Home Screen

- **iPhone / iPad (Safari):** Open the site, tap **Share** → **Add to Home Screen** → **Add**.
- **Android (Chrome):** Open the site, tap **⋮** → **Install** or **Add to Home screen**, and follow the prompts.

Installed apps update only when you open `?` and choose **Check for updates and install**. The standalone `offline.html` file never updates itself, even when online.

## Privacy

- All bookmarks, shuffle position, language choice, and preferences stay strictly in your browser's local storage.
- No login, no backend, no tracking of which verses you read or save, and no external runtime fonts/scripts/CDNs.
- The live GitHub Pages site counts anonymous online page views via [GoatCounter](https://www.goatcounter.com/help/privacy) at the fixed path `/one-verse/` (excluding URL parameters, `#id` fragments, offline files, and local previews).

## Development & Verification

```bash
node tools/icons.mjs
node tools/offline.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

Using the sibling `webapp-kit`:

```bash
node ../webapp-kit/tools/stability-lint.mjs one-verse
node ../webapp-kit/tools/stability-smoke.mjs one-verse
```

## License & Author

Licensed under the [MIT License](LICENSE).

Created by **TaiOne** — TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.
