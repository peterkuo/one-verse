# One Verse · 一句古詩 (`one-verse`)

- **Live site:** https://peterkuo.github.io/one-verse/
- **Public directory:** https://peterkuo.github.io/webApps/
- **Status:** `v003 · Beta`

A quiet, minimal xuan-paper card web app presenting **1,060 public-domain classical slices** (preserving all 138 original v001 entries and `#id` anchors in order):

- **306 Tang poetry couplets** (唐詩)
- **189 Song ci lines** (宋詞)
- **52 Yuan qu slices** (元曲)
- **78 Shijing slices** (詩經 — 《國風》《小雅》《大雅》)
- **38 Chuci slices** (楚辭 — 《離騷》《九歌》《九章》《漁父》《九辯》等)
- **100 Han-Wei-Six Dynasties verse slices** (漢魏六朝詩 — 《古詩十九首》、漢魏樂府、陶淵明、謝靈運、南北朝民歌等)
- **67 Zhuangzi short passages** (莊子 — 內外雜篇)
- **34 Shishuo Xinyu short passages** (世說新語)
- **132 classical haiku** (江戶至近代公領域古典俳句 — 松尾芭蕉、與謝蕪村、小林一茶、加賀千代女、正岡子規、夏目漱石、芥川龍之介、種田山頭火等；作者均於 1951 年以前辭世), each annotated with original text, reading, literal gloss, and verified *kigo* (季語).
- **64 classical seasonal waka** (萬葉至近代公領域古典和歌 — 《萬葉集》《古今和歌集》《小倉百人一首》《新古今和歌集》、良寬、正岡子規、與謝野晶子、石川啄木等；均附讀音、直譯與季語).

Zero preaching, zero commentary. Every card shows author, era/year, and work title. Zero accounts, zero uploads, zero external runtime CDNs.

## Features

- **Warm xuan-paper & Mincho typography:** 4-digit monospace counter (`0001 / 1060`), form label, generous breathing room, and mandatory bottom attribution bar (`author · era · title`).
- **One-hand bottom action dock:**
  - **抽下一句 / Draw next** — full-deck Fisher-Yates shuffle without repeats until all 1,060 slices are read, with a subtle optional page-turn sound.
  - **Google 深挖 ↗ / Explore on Google ↗** — opens a curated search query for the full poem text and historical background in a new tab.
  - **分享這一句 / Share this verse** — copies the full verse quote, attribution, and a `#verse-id` deep link so anyone opening it lands directly on the same slice.
- **Previous verse & non-destructive jumps:** Step back through your recent reading history (`←` / `P` or the subtle back button beside the counter). Opening a bookmark or `#id` link never overwrites your shuffle progress.
- **Minimal mode, collections & preferences inside `?`:** Language selector, collection filter (All / Chinese Poetry / Pre-Qin & Classics / Haiku & Waka), Japanese romanization toggle, and bilingual literal gloss toggle stay neatly inside `?` so the main stage stays quiet.
- **Local bookmarks inside `?`:** Save favorites from the bottom attribution bar and revisit, jump back to, or remove them (with Undo) inside the Help dialog. Saved strictly on your device.
- **18-language interface shell:** Full curated texts in Traditional Chinese and English, with controls, Help, sharing, and install instructions localized in 18 languages (including RTL Arabic).
- **Offline & portable:** Service Worker caching with separate browser/installed update modes, plus a single-file portable `offline.html` download (`Ctrl+S` / `⌘S`).

## Keyboard Shortcuts

- `Space` / `→` / `N` — Draw next verse
- `←` / `P` — Previous verse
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
