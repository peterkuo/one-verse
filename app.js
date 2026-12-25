'use strict';

// One Verse — warm xuan-paper anthology deck with full-cycle Fisher-Yates shuffle,
// local bookmarks, #id deep linking, optional soft brush-turn chime, and 18-language shell.
const STORAGE_KEY = 'one-verse:state:v1';
const SCHEMA_VERSION = 1;
const ALL_VERSES = typeof VERSES !== 'undefined' ? VERSES : [];
const VERSE_BY_ID = new Map(ALL_VERSES.map(v => [v.id, v]));

let state = {
  schemaVersion: SCHEMA_VERSION,
  lang: '',
  sound: true,
  glossMode: false,
  deck: [],
  cursor: 0,
  bookmarks: []
};

let currentLang = 'zh-TW';
let activeVerseId = '';
let audioCtx = null;
let toastTimer = null;
let turnTimer = null;
let undoAction = null;

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or restricted private browsing failures.
  }
}

function clearStorage() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage access errors.
  }
}

function shuffledIds(avoidFirstId) {
  const arr = ALL_VERSES.map(v => v.id);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (avoidFirstId && arr.length > 1 && arr[0] === avoidFirstId) {
    const swap = 1 + Math.floor(Math.random() * (arr.length - 1));
    [arr[0], arr[swap]] = [arr[swap], arr[0]];
  }
  return arr;
}

function sanitizeDeck(deck) {
  if (!Array.isArray(deck) || deck.length !== ALL_VERSES.length) return null;
  const seen = new Set();
  for (const id of deck) {
    if (!VERSE_BY_ID.has(id) || seen.has(id)) return null;
    seen.add(id);
  }
  return deck.slice();
}

function loadState() {
  const saved = readStorage();
  if (saved) {
    if (typeof saved.lang === 'string' && (!saved.lang || Object.hasOwn(messages, saved.lang))) {
      state.lang = saved.lang;
    }
    if (typeof saved.sound === 'boolean') state.sound = saved.sound;
    if (typeof saved.glossMode === 'boolean') state.glossMode = saved.glossMode;
    if (Array.isArray(saved.bookmarks)) {
      const unique = [];
      const seen = new Set();
      for (const id of saved.bookmarks) {
        if (typeof id === 'string' && VERSE_BY_ID.has(id) && !seen.has(id)) {
          seen.add(id);
          unique.push(id);
        }
      }
      state.bookmarks = unique;
    }
    const cleanDeck = sanitizeDeck(saved.deck);
    if (cleanDeck) {
      state.deck = cleanDeck;
      if (Number.isInteger(saved.cursor) && saved.cursor >= 0 && saved.cursor < cleanDeck.length) {
        state.cursor = saved.cursor;
      }
    }
  }
  if (!state.deck.length && ALL_VERSES.length) {
    state.deck = shuffledIds();
    state.cursor = 0;
  }
}

function resolveLanguage() {
  const params = new URLSearchParams(location.search);
  const urlLang = matchLanguage(params.get('lang'));
  if (urlLang) return urlLang;
  if (state.lang && Object.hasOwn(messages, state.lang)) return state.lang;
  return detectLanguage(navigator.languages, navigator.language);
}

function glossKey(lang) {
  return lang === 'zh-TW' || lang === 'zh-CN' ? 'zh' : 'en';
}

function padIndex(n) {
  const width = Math.max(4, String(ALL_VERSES.length).length);
  return String(n).padStart(width, '0');
}

function showToast(text, onUndo) {
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  const undoBtn = document.getElementById('toastUndo');
  if (!toast || !toastText) return;
  if (toastTimer) clearTimeout(toastTimer);
  toastText.textContent = text;
  undoAction = typeof onUndo === 'function' ? onUndo : null;
  if (undoBtn) {
    undoBtn.hidden = !undoAction;
    undoBtn.textContent = messages[currentLang].bookmarkUndo;
  }
  toast.hidden = false;
  toastTimer = setTimeout(() => {
    toast.hidden = true;
    undoAction = null;
  }, undoAction ? 3600 : 1900);
}

// Gentle xuan-paper page whisper + distant wooden resonance (distinct from world-words)
function playPageSound() {
  if (!state.sound) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  try {
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    const now = audioCtx.currentTime;

    // Layer 1: soft low-frequency xuan-paper slide (115ms)
    const duration = 0.115;
    const frameCount = Math.max(1, Math.floor(audioCtx.sampleRate * duration));
    const buffer = audioCtx.createBuffer(1, frameCount, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < frameCount; i++) {
      const env = Math.sin(Math.PI * (i / frameCount));
      data[i] = (Math.random() * 2 - 1) * env * 0.16;
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1120, now);
    filter.frequency.exponentialRampToValueAtTime(760, now + duration);
    filter.Q.value = 1.05;

    const nGain = audioCtx.createGain();
    nGain.gain.setValueAtTime(0.001, now);
    nGain.gain.linearRampToValueAtTime(0.12, now + 0.02);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(audioCtx.destination);
    noise.start(now);
    noise.stop(now + duration + 0.01);

    // Layer 2: barely audible muted wooden chime overtone
    const osc = audioCtx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(392, now);
    osc.frequency.exponentialRampToValueAtTime(386, now + 0.19);
    const oGain = audioCtx.createGain();
    oGain.gain.setValueAtTime(0.0005, now);
    oGain.gain.linearRampToValueAtTime(0.022, now + 0.012);
    oGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.21);
    osc.connect(oGain);
    oGain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.22);
  } catch {
    // Softly ignore autoplay or audio hardware errors.
  }
}

function closeAudioQuietly() {
  if (!audioCtx) return;
  try {
    if (audioCtx.state !== 'closed') audioCtx.close().catch(() => {});
  } catch {}
  audioCtx = null;
}

function updateFeedbackLink() {
  const feedback = document.getElementById('feedback');
  if (!feedback) return;
  const rel = typeof RELEASE === 'string' ? RELEASE : 'v002';
  feedback.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?app=one-verse&v=' +
    encodeURIComponent(rel) + '&lang=' + encodeURIComponent(currentLang));
}

function renderCard(verse, animate) {
  if (!verse) return;
  const card = document.getElementById('card');
  const apply = () => {
    activeVerseId = verse.id;
    const t = messages[currentLang];
    const gk = glossKey(currentLang);
    const altKey = gk === 'zh' ? 'en' : 'zh';
    const deckPos = state.deck.indexOf(verse.id);
    const idxNum = deckPos >= 0 ? deckPos + 1 : 1;

    document.getElementById('cardIndex').textContent = padIndex(idxNum) + ' / ' + padIndex(ALL_VERSES.length);
    document.getElementById('cardForm').textContent = t['form_' + verse.form] || verse.form;

    const textEl = document.getElementById('verseText');
    textEl.replaceChildren();
    const totalChars = verse.lines.join('').length;
    const isJapaneseVerse = verse.form === 'haiku' || verse.form === 'waka';
    textEl.classList.toggle('is-haiku', verse.form === 'haiku');
    textEl.classList.toggle('is-waka', verse.form === 'waka');
    textEl.classList.toggle('is-long', !isJapaneseVerse && totalChars >= 22);
    for (const line of verse.lines) {
      const span = document.createElement('span');
      span.className = 'verse-line';
      span.textContent = line;
      textEl.append(span);
    }

    const readingEl = document.getElementById('verseReading');
    if (isJapaneseVerse && verse.reading) {
      readingEl.textContent = verse.reading;
      readingEl.hidden = false;
    } else {
      readingEl.hidden = true;
      readingEl.textContent = '';
    }

    const kigoEl = document.getElementById('verseKigo');
    if (isJapaneseVerse && verse.kigo) {
      const seasonLabel = t['season_' + verse.season] || verse.season;
      kigoEl.textContent = t.kigoPrefix + verse.kigo[gk] + ' · ' + seasonLabel;
      kigoEl.hidden = false;
    } else {
      kigoEl.hidden = true;
      kigoEl.textContent = '';
    }

    // Minimal mode leaves Chinese classics open to personal interpretation in zh-TW/zh-CN,
    // while always showing literal gloss for haiku/waka and for non-Chinese UI locales.
    const glossEl = document.getElementById('verseGloss');
    const altEl = document.getElementById('verseGlossAlt');
    const showPrimaryGloss = isJapaneseVerse || gk === 'en' || state.glossMode;
    if (showPrimaryGloss) {
      glossEl.textContent = verse.gloss[gk];
      glossEl.hidden = false;
    } else {
      glossEl.hidden = true;
      glossEl.textContent = '';
    }
    if (state.glossMode) {
      altEl.textContent = verse.gloss[altKey];
      altEl.hidden = false;
    } else {
      altEl.hidden = true;
      altEl.textContent = '';
    }

    // Mandatory attribution: author, era/year, and work title on every card
    document.getElementById('verseAuthor').textContent = verse.author[gk];
    document.getElementById('verseEra').textContent = verse.era[gk];
    document.getElementById('verseTitle').textContent = verse.title[gk];

    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
      searchBtn.setAttribute('href', 'https://www.google.com/search?q=' + encodeURIComponent(verse.query));
    }

    const isSaved = state.bookmarks.includes(verse.id);
    const bmBtn = document.getElementById('bookmarkBtn');
    if (bmBtn) {
      bmBtn.setAttribute('aria-pressed', String(isSaved));
      bmBtn.setAttribute('aria-label', isSaved ? t.bookmarkRemove : t.bookmarkAdd);
    }
  };

  const reduceMotion = typeof matchMedia === 'function' &&
    matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!animate || !card || reduceMotion) {
    apply();
    return;
  }
  if (turnTimer) clearTimeout(turnTimer);
  card.classList.add('is-turning');
  turnTimer = setTimeout(() => {
    apply();
    card.classList.remove('is-turning');
  }, 120);
}

function renderBookmarks() {
  const list = document.getElementById('bookmarkList');
  const empty = document.getElementById('bookmarkEmpty');
  const count = document.getElementById('bookmarkCount');
  if (!list || !empty || !count) return;

  const t = messages[currentLang];
  const gk = glossKey(currentLang);
  count.textContent = String(state.bookmarks.length);
  empty.hidden = state.bookmarks.length > 0;
  list.replaceChildren();

  for (const id of state.bookmarks) {
    const verse = VERSE_BY_ID.get(id);
    if (!verse) continue;
    const li = document.createElement('li');
    li.className = 'bookmark-item';

    const jump = document.createElement('button');
    jump.type = 'button';
    jump.className = 'bookmark-jump';
    const title = document.createElement('strong');
    title.textContent = verse.lines.join(' ');
    const sub = document.createElement('span');
    sub.textContent = verse.author[gk] + ' · ' + verse.era[gk] + ' · ' + verse.title[gk];
    jump.append(title, sub);
    jump.addEventListener('click', () => {
      const idx = state.deck.indexOf(id);
      if (idx >= 0) {
        state.cursor = idx;
        writeStorage();
      }
      renderCard(verse, true);
      updateHash(id);
      const dlg = document.getElementById('helpDialog');
      if (dlg?.open) dlg.close();
    });

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'bookmark-del';
    del.textContent = '×';
    del.setAttribute('aria-label', t.bookmarkRemoveLabel + ' ' + verse.lines[0]);
    del.addEventListener('click', () => removeBookmark(id));

    li.append(jump, del);
    list.append(li);
  }
}

function updatePrefsUI() {
  const t = messages[currentLang];
  const soundBtn = document.getElementById('soundToggle');
  if (soundBtn) {
    soundBtn.setAttribute('aria-pressed', String(state.sound));
    soundBtn.textContent = state.sound ? t.soundOn : t.soundOff;
  }
  const glossBtn = document.getElementById('glossToggle');
  if (glossBtn) {
    glossBtn.setAttribute('aria-pressed', String(state.glossMode));
    glossBtn.textContent = state.glossMode ? t.glossBoth : t.glossMinimal;
  }
}

function applyLanguage(lang) {
  currentLang = Object.hasOwn(messages, lang) ? lang : 'en';
  const t = messages[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.title = t.appName;

  const titleEl = document.getElementById('appTitle');
  if (titleEl) titleEl.textContent = t.appName;

  const versionEl = document.getElementById('version');
  if (versionEl && typeof RELEASE === 'string') {
    versionEl.textContent = RELEASE + ' · Beta';
  }

  for (const el of document.querySelectorAll('[data-text]')) {
    const key = el.dataset.text;
    if (key && Object.hasOwn(t, key)) {
      el.textContent = t[key];
    }
  }

  const langSelect = document.getElementById('language');
  if (langSelect) {
    langSelect.setAttribute('aria-label', t.language);
    langSelect.value = state.lang;
  }
  const helpBtn = document.getElementById('help');
  if (helpBtn) helpBtn.setAttribute('aria-label', t.help);
  const closeBtn = document.getElementById('close');
  if (closeBtn) closeBtn.setAttribute('aria-label', t.close);
  const otherApps = document.getElementById('otherApps');
  if (otherApps) otherApps.setAttribute('aria-label', t.otherAppsAria);

  updateFeedbackLink();
  updatePrefsUI();
  renderBookmarks();

  const currentVerse = VERSE_BY_ID.get(activeVerseId) || VERSE_BY_ID.get(state.deck[state.cursor]) || ALL_VERSES[0];
  renderCard(currentVerse, false);
}

function populateLanguageSelect() {
  const select = document.getElementById('language');
  if (!select) return;
  select.replaceChildren();
  const autoOpt = document.createElement('option');
  autoOpt.value = '';
  autoOpt.dataset.text = 'auto';
  autoOpt.textContent = messages[currentLang].auto;
  select.append(autoOpt);
  for (const [code, dict] of Object.entries(messages)) {
    const opt = document.createElement('option');
    opt.value = code;
    opt.textContent = dict.name;
    select.append(opt);
  }
}

function updateHash(id) {
  if (!id || !VERSE_BY_ID.has(id)) return;
  try {
    if (location.protocol !== 'file:') {
      history.replaceState(history.state, '', '#' + encodeURIComponent(id));
    } else {
      location.hash = encodeURIComponent(id);
    }
  } catch {
    // Ignore history restrictions.
  }
}

function drawNext() {
  if (!ALL_VERSES.length) return;
  const lastId = state.deck[state.cursor] || activeVerseId;
  let nextCursor = state.cursor + 1;
  if (nextCursor >= state.deck.length) {
    state.deck = shuffledIds(lastId);
    nextCursor = 0;
    showToast(messages[currentLang].cycleDone);
  }
  state.cursor = nextCursor;
  const nextVerse = VERSE_BY_ID.get(state.deck[state.cursor]) || ALL_VERSES[0];
  writeStorage();
  playPageSound();
  renderCard(nextVerse, true);
  updateHash(nextVerse.id);
}

function toggleBookmark() {
  if (!activeVerseId || !VERSE_BY_ID.has(activeVerseId)) return;
  const idx = state.bookmarks.indexOf(activeVerseId);
  if (idx >= 0) {
    removeBookmark(activeVerseId);
  } else {
    state.bookmarks.unshift(activeVerseId);
    writeStorage();
    renderBookmarks();
    renderCard(VERSE_BY_ID.get(activeVerseId), false);
    showToast(messages[currentLang].savedBookmark);
  }
}

function removeBookmark(id) {
  const idx = state.bookmarks.indexOf(id);
  if (idx < 0) return;
  state.bookmarks.splice(idx, 1);
  writeStorage();
  renderBookmarks();
  if (activeVerseId === id) {
    renderCard(VERSE_BY_ID.get(activeVerseId), false);
  }
  showToast(messages[currentLang].removedBookmark, () => {
    if (!state.bookmarks.includes(id) && VERSE_BY_ID.has(id)) {
      state.bookmarks.splice(Math.min(idx, state.bookmarks.length), 0, id);
      writeStorage();
      renderBookmarks();
      if (activeVerseId === id) {
        renderCard(VERSE_BY_ID.get(activeVerseId), false);
      }
    }
  });
}

function copyFallback(text) {
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

function buildShareURL(verse) {
  if (location.protocol === 'http:' || location.protocol === 'https:') {
    const url = new URL(location.href);
    url.hash = encodeURIComponent(verse.id);
    return url.href;
  }
  return 'https://peterkuo.github.io/one-verse/#' + encodeURIComponent(verse.id);
}

async function shareCurrentCard() {
  const verse = VERSE_BY_ID.get(activeVerseId);
  if (!verse) return;
  updateHash(verse.id);
  const url = buildShareURL(verse);
  const gk = glossKey(currentLang);
  const text = verse.lines.join(' ') + ' — ' + verse.author[gk] + ' ' + verse.title[gk];

  if (navigator.share) {
    try {
      await navigator.share({ title: messages[currentLang].appName, text, url });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(url);
      showToast(messages[currentLang].copied);
      return;
    } catch {
      // Fall through to execCommand fallback.
    }
  }
  if (copyFallback(url)) {
    showToast(messages[currentLang].copied);
  } else {
    showToast(messages[currentLang].shareFailed);
  }
}

function readHashVerse() {
  try {
    const raw = decodeURIComponent((location.hash || '').replace(/^#/, '')).trim();
    if (raw && VERSE_BY_ID.has(raw)) return VERSE_BY_ID.get(raw);
  } catch {
    // Ignore malformed hash.
  }
  return null;
}

function showErrorEscape() {
  const banner = document.getElementById('errorBanner');
  if (banner) banner.hidden = false;
}

function bindEvents() {
  document.getElementById('nextBtn')?.addEventListener('click', drawNext);
  document.getElementById('shareBtn')?.addEventListener('click', shareCurrentCard);
  document.getElementById('bookmarkBtn')?.addEventListener('click', toggleBookmark);

  document.getElementById('help')?.addEventListener('click', () => {
    renderBookmarks();
    const dlg = document.getElementById('helpDialog');
    if (dlg && !dlg.open) dlg.showModal();
  });

  document.getElementById('helpDialog')?.addEventListener('click', event => {
    const dlg = event.currentTarget;
    if (event.target === dlg) dlg.close();
  });

  document.getElementById('language')?.addEventListener('change', event => {
    const chosen = event.currentTarget.value;
    state.lang = chosen && Object.hasOwn(messages, chosen) ? chosen : '';
    writeStorage();
    applyLanguage(resolveLanguage());
  });

  document.getElementById('soundToggle')?.addEventListener('click', () => {
    state.sound = !state.sound;
    writeStorage();
    updatePrefsUI();
    if (state.sound) playPageSound();
  });

  document.getElementById('glossToggle')?.addEventListener('click', () => {
    state.glossMode = !state.glossMode;
    writeStorage();
    updatePrefsUI();
    const verse = VERSE_BY_ID.get(activeVerseId);
    if (verse) renderCard(verse, false);
  });

  document.getElementById('toastUndo')?.addEventListener('click', () => {
    if (typeof undoAction === 'function') {
      const fn = undoAction;
      undoAction = null;
      if (toastTimer) clearTimeout(toastTimer);
      document.getElementById('toast').hidden = true;
      fn();
    }
  });

  document.getElementById('errorReload')?.addEventListener('click', () => location.assign(location.href));
  document.getElementById('errorReset')?.addEventListener('click', () => {
    clearStorage();
    location.assign(location.href);
  });

  window.addEventListener('hashchange', () => {
    const target = readHashVerse();
    if (target && target.id !== activeVerseId) {
      const idx = state.deck.indexOf(target.id);
      if (idx >= 0) {
        state.cursor = idx;
        writeStorage();
      }
      renderCard(target, true);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && audioCtx && audioCtx.state === 'running') {
      audioCtx.suspend().catch(() => {});
    }
  });

  window.addEventListener('pagehide', closeAudioQuietly);

  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    const tag = event.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const dlg = document.getElementById('helpDialog');

    if (event.key === '?' || (event.shiftKey && event.key === '/')) {
      event.preventDefault();
      if (dlg?.open) dlg.close();
      else { renderBookmarks(); dlg?.showModal(); }
      return;
    }
    if (dlg?.open) return;

    if (event.key === 'ArrowRight' || event.key === ' ') {
      if (tag === 'BUTTON' || tag === 'A') return;
      event.preventDefault();
      drawNext();
    } else if (event.key === 'n' || event.key === 'N') {
      event.preventDefault();
      drawNext();
    } else if (event.key === 'b' || event.key === 'B') {
      event.preventDefault();
      toggleBookmark();
    } else if (event.key === 's' || event.key === 'S') {
      event.preventDefault();
      shareCurrentCard();
    }
  });

  window.addEventListener('error', showErrorEscape);
  window.addEventListener('unhandledrejection', showErrorEscape);
}

function init() {
  loadState();
  currentLang = resolveLanguage();
  populateLanguageSelect();

  const hashed = readHashVerse();
  if (hashed) {
    activeVerseId = hashed.id;
    const idx = state.deck.indexOf(hashed.id);
    if (idx >= 0) state.cursor = idx;
  } else {
    activeVerseId = state.deck[state.cursor] || ALL_VERSES[0]?.id || '';
  }

  applyLanguage(currentLang);
  bindEvents();
}

init();
