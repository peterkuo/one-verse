import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import { fixedHTML } from './history.mjs';
import { offlineHTML } from './offline.mjs';
import { isAllowedPreviewFile } from './preview.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const req = createRequire(import.meta.url);
const { messages, detectLanguage } = req('../locales.js');
const { VERSES } = req('../verses.js');
const read = file => readFileSync(file, 'utf8').replaceAll('\r\n', '\n');

test('one-verse dataset has >= 1000 unique attested entries preserving v001 IDs with mandatory attribution and kigo', () => {
  assert.ok(Array.isArray(VERSES) && VERSES.length >= 1000, 'Expected >= 1000 verses, got ' + VERSES?.length);
  const ids = new Set();
  const texts = new Set();
  const allowedForms = new Set(['tang', 'song', 'yuan', 'shijing', 'chuci', 'hanwei', 'zhuangzi', 'shishuo', 'haiku', 'waka']);
  const counts = { tang: 0, song: 0, yuan: 0, shijing: 0, chuci: 0, hanwei: 0, zhuangzi: 0, shishuo: 0, haiku: 0, waka: 0 };
  const norm = lines => lines.join('').replace(/[\s，。？！、；：「」『』（）—…·,.!?;:'"’“”《》]/g, '');
  const banned = ['加油吧', '正能量', '人生啟發', '告訴我們', '其實你', '你要學會', '成功秘訣', '幸福其實'];
  for (const v of VERSES) {
    assert.match(v.id, /^[a-z0-9-]+$/);
    assert.ok(!ids.has(v.id), 'Duplicate id: ' + v.id);
    const key = norm(v.lines);
    assert.ok(!texts.has(key), 'Duplicate verse text: ' + key);
    ids.add(v.id);
    texts.add(key);
    assert.ok(allowedForms.has(v.form), v.id + ' invalid form: ' + v.form);
    counts[v.form]++;
    assert.ok(Array.isArray(v.lines) && v.lines.length >= 1 && v.lines.every(s => typeof s === 'string' && s.trim()), v.id + ' lines');
    assert.ok(v.author?.zh?.trim() && v.author?.en?.trim(), v.id + ' author');
    assert.ok(v.era?.zh?.trim() && v.era?.en?.trim(), v.id + ' era');
    assert.ok(v.title?.zh?.trim() && v.title?.en?.trim(), v.id + ' title');
    assert.ok(v.gloss?.zh?.trim() && v.gloss?.en?.trim(), v.id + ' gloss');
    assert.ok(v.query?.trim(), v.id + ' query');
    for (const b of banned) assert.ok(!v.gloss.zh.includes(b), v.id + ' banned gloss phrase: ' + b);
    if (v.form === 'haiku') {
      assert.equal(v.lines.length, 3, v.id + ' haiku must have 3 lines');
      assert.ok(v.reading?.trim(), v.id + ' haiku reading');
      assert.ok(v.kigo?.zh?.trim() && v.kigo?.en?.trim(), v.id + ' haiku kigo');
      assert.ok(['spring', 'summer', 'autumn', 'winter'].includes(v.season), v.id + ' haiku season');
    }
    if (v.form === 'waka') {
      assert.equal(v.lines.length, 5, v.id + ' waka must have 5 lines');
      assert.ok(v.reading?.trim(), v.id + ' waka reading');
      assert.ok(v.kigo?.zh?.trim() && v.kigo?.en?.trim(), v.id + ' waka kigo');
      assert.ok(['spring', 'summer', 'autumn', 'winter'].includes(v.season), v.id + ' waka season');
    }
  }
  assert.ok(counts.tang >= 200, 'tang count ' + counts.tang);
  assert.ok(counts.song >= 120, 'song count ' + counts.song);
  assert.ok(counts.yuan >= 40, 'yuan count ' + counts.yuan);
  assert.ok(counts.shijing >= 50, 'shijing count ' + counts.shijing);
  assert.ok(counts.chuci >= 30, 'chuci count ' + counts.chuci);
  assert.ok(counts.hanwei >= 80, 'hanwei count ' + counts.hanwei);
  assert.ok(counts.zhuangzi >= 50, 'zhuangzi count ' + counts.zhuangzi);
  assert.ok(counts.shishuo >= 30, 'shishuo count ' + counts.shishuo);
  assert.ok(counts.haiku >= 100, 'haiku count ' + counts.haiku);
  assert.ok(counts.waka >= 50, 'waka count ' + counts.waka);
  // Original v001 anchors must keep their exact opening indices so old #id links never break
  assert.equal(VERSES[0].id, 'wangwei-zhongnan');
  assert.equal(VERSES[137].id, 'kikaku-meigetsu');
});

test('manual update instructions require a visible update control', () => {
  const page = read('index.html');
  assert.match(page, /id="update"[^>]*hidden[^>]*>[^<]*<\/button>\s*<p[^>]*data-text="browserUpdates"/);
  assert.match(read('style.css'), /#update\[hidden\]\s*\{\s*display:\s*none/);
  assert.match(page, /id="offline"[\s\S]*?<\/a>\s*<p[^>]*data-text="downloadHelp"/);
  assert.doesNotMatch(read('offline.html'), /data-text="(?:updates|browserUpdates|downloadHelp)"/);
});

test('18 languages, complete labels and primary language fallback', () => {
  assert.equal(Object.keys(messages).length, 18);
  const countStr = String(VERSES.length);
  for (const [lang, t] of Object.entries(messages)) {
    assert.equal(detectLanguage([lang]), lang);
    for (const field of Object.keys(messages.en)) assert.ok(t[field]?.trim(), lang + ' ' + field);
    assert.ok(t.guideShuffle.includes(countStr), lang + ' guideShuffle must match corpus count ' + countStr);
    for (const [, field] of read('index.html').matchAll(/data-text="([^"]+)"/g)) assert.ok(t[field], field);
  }
  assert.equal(detectLanguage(['pl-PL', 'pt-BR']), 'en');
  assert.equal(detectLanguage(['zh-Hant-CN']), 'zh-TW');
  assert.equal(detectLanguage(['zh-Hans-HK']), 'zh-CN');
  assert.equal(detectLanguage([], 'fr-CA'), 'fr');
});

test('one portable file with same version and full license', () => {
  const html = read('offline.html');
  assert.equal(html, offlineHTML(), 'Rebuild with node tools/offline.mjs');
  assert.ok(html.includes(read('LICENSE').trimEnd()));
  assert.match(read('version.js').trim(), /^const RELEASE = 'v(?:\d{3}|[1-9]\d{3,})';$/);
  assert.ok(html.includes(read('version.js').trim()));
  const stripped = html
    .replace(/<a id="feedback" href="https:\/\/peterkuo\.github\.io\/webApps\/feedback\/\?[^"]*" target="_blank" rel="noopener noreferrer" data-text="feedback">[^<]*<\/a>/g, '')
    .replace(/<a id="otherApps" href="https:\/\/peterkuo\.github\.io\/webApps\/" target="_blank" rel="noopener noreferrer" data-text="otherApps">[^<]*<\/a>/g, '')
    .replace(/<a id="searchBtn" class="btn btn-secondary" href="#search" target="_blank" rel="noopener noreferrer">/g, '<a id="searchBtn" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">');
  assert.doesNotMatch(stripped, /(?:href|src)\s*=|goatcounter|google-site-verification/i);
  assert.match(html, /id="feedback" href="https:\/\/peterkuo\.github\.io\/webApps\/feedback\/\?app=one-verse&amp;v=v\d+&amp;lang=en"/);
  assert.match(html, /id="otherApps" href="https:\/\/peterkuo\.github\.io\/webApps\/"/);
  assert.doesNotMatch(read('style.css'), /@import\b|url\(/i);
  assert.match(read('index.html'), /href="\.\/offline\.html" download="one-verse\.html"/);
});

test('keyboard shortcuts trigger the download link', () => {
  let keydown, calls = 0;
  runInNewContext(read('download.js'), { document: {
    addEventListener(type, fn) { if (type === 'keydown') keydown = fn; },
    getElementById(id) { assert.equal(id, 'offline'); return { click() { calls++; } }; }
  } });
  for (const [ctrlKey, metaKey] of [[false, true], [true, false], [false, false]]) {
    keydown({ ctrlKey, metaKey, key: 's', cancelable: true, preventDefault() {} });
  }
  assert.equal(calls, 2);
});

test('cache and home screen assets are local', () => {
  const files = new Set();
  const self = { registration: { scope: 'https://example.org/one-verse/' }, addEventListener() {} };
  runInNewContext(read('sw.js') + '\nfor (const f of files) seen.add(f);',
    { self, seen: files, importScripts() {}, RELEASE: 'v002' });
  for (const f of files) assert.ok(f.startsWith('./') && existsSync(f), f);
  for (const [, url] of read('index.html').matchAll(/(?:href|src)="(\.\/[^"]+)"/g)) assert.ok(files.has(url), url);
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.equal(manifest.scope, './');
  assert.equal(manifest.start_url, './');
  for (const icon of manifest.icons) assert.ok(files.has(icon.src), icon.src);
});

test('Help distinguishes browser and installed updates from fixed offline files', () => {
  const page = read('index.html');
  const file = read('offline.html');
  assert.match(page, /id="update".*data-text="checkUpdate"/);
  assert.match(page, /id="update"[\s\S]*?data-text="browserUpdates"[\s\S]*?id="offline"[\s\S]*?data-text="downloadHelp"/);
  assert.match(file, /data-text="fixedVersion"/);
  assert.doesNotMatch(file, /data-text="updates"|serviceWorker|location\.reload|id="offline"|id="update"|\bfetch\(/);
  for (const t of Object.values(messages)) {
    for (const key of ['checking', 'latest', 'updated', 'updateFailed', 'checkUpdate']) assert.ok(t[key]?.trim());
    assert.ok(t.updates.includes(t.checkUpdate) && t.downloadHelp.includes('HTML'));
    assert.ok(t.updates && t.browserUpdates && t.updates !== t.browserUpdates && t.fixedVersion.includes('HTML'));
  }
  assert.equal(messages['zh-TW'].checkUpdate, '檢查更新並安裝');
  assert.match(page, /<dialog\b(?:(?!<\/dialog>)[\s\S])*id="update"/);
  assert.match(messages['zh-TW'].fixedVersion, /即使連網也不會自動更新/);
});

test('a download keeps the blank HTML for the displayed release', async () => {
  const file = read('offline.html');
  for (const match of [true, false]) {
    const link = { href: './offline.html' };
    const urls = [];
    runInNewContext(read('version.js') + '\n' + read('download.js'), {
      document: { getElementById: () => link, addEventListener() {} },
      installedMode: true, window: { caches: {} }, navigator: { serviceWorker: { ready: Promise.resolve({ scope: 'https://example.org/app/' }) } },
      caches: { match: async (url, options) => {
        assert.equal(options.cacheName, 'webapp:https://example.org/app/:manual');
        return new Response(match ? file : file.replace(read('version.js').trim(), "const RELEASE = 'other';"));
      } },
      URL: { createObjectURL(blob) { urls.push(blob); return 'blob:snapshot'; } }
    });
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(link.href, match ? 'blob:snapshot' : './offline.html');
    if (match) assert.equal(await urls[0].text(), file);
  }
});

test('reserve extra space below the top inset', () => {
  assert.match(read('index.html'), /viewport-fit=cover/);
  const css = read('style.css');
  assert.match(css, /calc\(env\(safe-area-inset-top,\s*0px\) \+ var\(--top-gap\)\)/);
  assert.match(css, /--top-gap:\s*[1-9]\d*px/);
});

test('localized public directory names', () => {
  const names = JSON.parse(read('tools/directory-names.json'));
  assert.deepEqual(Object.keys(names).sort(), Object.keys(messages).sort());
  validateDirectoryNames(names, 'one-verse');
});

test('one public GoatCounter visit, isolated from private URLs and offline use', () => {
  const entry = 'https://peterkuo.github.io/one-verse/';
  const code = read('site.js').split('// Count public page visits only.')[1].split('// End page count.')[0];
  function simulate(url, online = true, frame = false) {
    const hits = [], handlers = new Set();
    const document = {
      visibilityState: 'hidden', title: 'private',
      addEventListener: (_, fn) => handlers.add(fn),
      removeEventListener: (_, fn) => handlers.delete(fn)
    };
    const self = {};
    runInNewContext(code.slice(code.indexOf('\n')), {
      location: new URL(url), navigator: { onLine: online }, window: { self, top: frame ? {} : self },
      document, fetch: (u, options) => { hits.push([new URL(u), options]); return Promise.reject(Error('blocked')); }
    });
    assert.equal(hits.length, 0);
    document.visibilityState = 'visible';
    for (let i = 0; i < 2; i++) for (const fn of handlers) fn();
    return hits;
  }
  for (const suffix of ['?lang=ja#basho-furuike', 'index.html']) {
    const hits = simulate(entry + suffix);
    assert.equal(hits.length, 1);
    const [[u, options]] = hits;
    assert.equal(u.origin + u.pathname, 'https://taione.goatcounter.com/count');
    assert.deepEqual([...u.searchParams.keys()], ['p', 't', 'rnd']);
    assert.equal(u.searchParams.get('p'), '/one-verse/');
    assert.equal(u.searchParams.get('t'), 'one-verse');
    assert.equal(options.credentials, 'omit');
    assert.equal(options.referrerPolicy, 'origin');
  }
  for (const addr of ['file:///one-verse/index.html', 'http://localhost/one-verse/',
    'https://example.org/one-verse/', entry + 'other.html', entry + 'offline.html']) {
    assert.equal(simulate(addr).length, 0);
  }
  assert.equal(simulate(entry, false).length, 0);
  assert.equal(simulate(entry, true, true).length, 0);
});

test('history stays on demand, separate from offline files and automatic upgrades', () => {
  const page = read('index.html'), worker = read('sw.js');
  assert.match(page, /<dialog\b[^>]*aria-labelledby="guide"[\s\S]*?id="versions"[\s\S]*?<\/dialog>/);
  assert.match(page, /src="\.\/versions\.js"/);
  assert.ok(worker.includes("'./versions.js'"));
  assert.doesNotMatch(worker, /\.\/history\//);
  assert.doesNotMatch(read('offline.html'), /id="versions"|\.\/history\/|src="\.\/versions\.js"/);
});

test('archive index is valid and builder refuses networked or unlicensed copies', () => {
  const rows = JSON.parse(read('history/index.json'));
  assert.ok(Array.isArray(rows));
  assert.deepEqual(readdirSync('history').sort(), ['index.json', ...rows.map(r => r.version + '.html')].sort());
  const html = read('offline.html'), license = read('LICENSE');
  const version = html.match(/const RELEASE = '(v\d+)';/)[1];
  assert.match(fixedHTML(html, version, license), /Content-Security-Policy/);
  assert.throws(() => fixedHTML(html + 'fetch(url)', version, license));
  assert.throws(() => fixedHTML(html, version, ''));
  assert.throws(() => fixedHTML(html + 'localStorage.clear()', version, license));
});

test('preview server allows every local asset referenced by index.html and sw.js', () => {
  const files = new Set();
  const self = { registration: { scope: 'https://example.org/one-verse/' }, addEventListener() {} };
  runInNewContext(read('sw.js') + '\nfor (const f of files) seen.add(f);',
    { self, seen: files, importScripts() {}, RELEASE: 'v002' });
  for (const [, url] of read('index.html').matchAll(/(?:href|src)="(\.\/[^"]+)"/g)) files.add(url);
  for (const f of files) {
    if (f === './') continue;
    const rel = f.replace(/^\.\//, '');
    assert.ok(isAllowedPreviewFile(rel), 'preview.mjs must allow ' + rel);
  }
});

test('interactive controls with ids in index.html are wired in scripts', () => {
  const html = read('index.html');
  const scripts = readdirSync('.').filter(f => f.endsWith('.js') && f !== 'sw.js').map(read).join('\n');
  const dialogFormCloseIds = new Set(
    [...html.matchAll(/<form[^>]*method="dialog"[^>]*>[\s\S]*?<\/form>/gi)]
      .flatMap(m => [...m[0].matchAll(/<button\b[^>]*\bid="([^"]+)"/gi)].map(b => b[1]))
  );
  for (const [, tag, id] of html.matchAll(/<(button|select|input)\b[^>]*\bid="([^"]+)"/gi)) {
    if (dialogFormCloseIds.has(id)) continue;
    const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const wired = new RegExp(`(['"\`#])${escaped}\\b`).test(scripts);
    assert.ok(wired, `Orphan <${tag} id="${id}"> in index.html is never referenced by any script`);
  }
});

test('v003 regression guards: prev history, cursor preservation, rich share text, minimal topbar', () => {
  const html = read('index.html');
  const app = read('app.js');
  // Language selector moved into Help dialog; bookmark button in bottom attribution bar
  assert.match(html, /<dialog\b[\s\S]*?id="language"[\s\S]*?<\/dialog>/);
  assert.doesNotMatch(html, /<header class="topbar">[\s\S]*?id="language"[\s\S]*?<\/header>/);
  assert.match(html, /<footer class="card-attr">[\s\S]*?id="bookmarkBtn"[\s\S]*?<\/footer>/);
  // Previous verse control and collection/reading preferences exist
  assert.match(html, /id="prevBtn"/);
  assert.match(html, /id="collectionSelect"/);
  assert.match(html, /id="readingToggle"/);
  // Desktop clipboard copies quote + URL, not bare URL
  assert.match(app, /const clipboardText = quote \+ '\\n' \+ url;/);
  assert.match(app, /navigator\.clipboard\?\.writeText[\s\S]*?writeText\(clipboardText\)/);
  assert.match(app, /copyFallback\(clipboardText\)/);
  // Offline search guard exists
  assert.match(app, /navigator\.onLine === false/);
});

import '../tests/constitution.test.mjs';
