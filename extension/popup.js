const I18N = {
  tr: {
    settings: 'Ayarlar',
    back: 'Geri',
    servers: 'Panopto sunucuları',
    serversHelp: 'Eklenti yalnızca buraya eklediğin sitelerde çalışır. Okulunun Panopto adresini gir, Chrome bu site için izin isteyecek.',
    hostPlaceholder: 'okul.hosted.panopto.com',
    add: 'Ekle',
    addThis: h => `${h} sitesini ekle`,
    remove: 'Kaldır',
    noServers: 'Henüz sunucu eklenmedi.',
    invalidHost: 'Geçerli bir alan adı gir (ör. okul.hosted.panopto.com).',
    exists: 'Bu sunucu zaten ekli.',
    denied: 'İzin verilmedi, sunucu eklenmedi.',
    added: h => `${h} eklendi. Açık LMS sekmelerini bir kez yenile.`,
    removed: h => `${h} kaldırıldı.`,
    setupTitle: 'Panopto sunucunu ekle',
    setupText: 'Eklentinin çalışacağı Panopto adresini ayarlardan ekle.',
    setupBtn: 'Sunucu ekle',
    note: 'Kişisel çalışma içindir. Kayıtları paylaşma, içlerinde başkalarının görüntüsü ve sesi olabilir.',
    search: 'Derslerde ara…',
    refresh: '↻',
    refreshTitle: 'Yenile',
    all: n => `Hepsini indir (${n})`,
    allConfirm: n => `Emin misin? ${n} video`,
    allTitle: 'Listedeki her dersin ders videosunu indirir',
    count: n => `${n} kayıt`,
    noCtxTitle: 'Ders sayfası bulunamadı',
    noCtxText: 'Panopto\'da bir ders klasörü ya da video aç. Sayfa eklentiden önce açıldıysa yenile.',
    reloadTab: 'Sekmeyi yenile',
    reloadedTitle: 'Yenilendi',
    reloadedText: 'Sayfa yüklenince eklentiyi tekrar aç.',
    errorTitle: 'Bir sorun oldu',
    emptyTitle: 'Bu klasörde kayıt yok',
    emptyText: 'Başka bir ders klasörü aç.',
    noMatch: 'Aramayla eşleşen kayıt yok.',
    loading: 'Seçenekler hazırlanıyor…',
    kinds: { lecture: 'Ders videosu', camera: 'Kamera', screen: 'Ekran' },
    subs: { lecture: 'Tek dosya, sesli', camera: 'Sesli', cameraMute: 'Sessiz', screen: 'Sessiz', screenAudio: 'Sesli' },
    suffix: { lecture: 'Ders', camera: 'Kamera', screen: 'Ekran' },
    started: 'İndirme başladı',
    startedFile: f => `İndiriliyor: ${f}`,
    bulkProgress: (i, n) => `Sıraya alınıyor ${i}/${n}…`,
    bulkDone: (n, f) => f ? `${n} indirme başladı, ${f} başarısız` : `${n} indirme başladı`,
    noOptions: 'İndirilebilir akış bulunamadı.',
    errPrefix: 'Hata: ',
    errors: {
      PROTECTED: 'korumalı (şifreli) içerik, indirilemez',
      UNSUPPORTED: 'bu akış biçimi desteklenmiyor',
      NO_ACCESS: 'bu kayda erişim yok',
      NOT_FOUND: 'kayıt bulunamadı',
      NO_CONTEXT: 'sayfada ders bulunamadı',
      NO_RANGE: 'sunucu kısmi indirmeyi desteklemiyor',
      NO_BRIDGE: 'sekmeyi yenile',
      NO_RESPONSE: 'sayfa yanıt vermedi',
      UNKNOWN_CMD: 'bilinmeyen komut'
    },
    months: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara']
  },
  en: {
    settings: 'Settings',
    back: 'Back',
    servers: 'Panopto servers',
    serversHelp: 'The extension only runs on the sites you add here. Enter your school\'s Panopto address and Chrome will ask for permission for that site.',
    hostPlaceholder: 'school.hosted.panopto.com',
    add: 'Add',
    addThis: h => `Add ${h}`,
    remove: 'Remove',
    noServers: 'No servers added yet.',
    invalidHost: 'Enter a valid domain (e.g. school.hosted.panopto.com).',
    exists: 'This server is already added.',
    denied: 'Permission was not granted, server not added.',
    added: h => `${h} added. Reload any open LMS tabs once.`,
    removed: h => `${h} removed.`,
    setupTitle: 'Add your Panopto server',
    setupText: 'Add the Panopto address the extension should run on in settings.',
    setupBtn: 'Add server',
    note: 'For personal study only. Don\'t share recordings, they may contain other people\'s images and voices.',
    search: 'Search lectures…',
    refresh: '↻',
    refreshTitle: 'Refresh',
    all: n => `Download all (${n})`,
    allConfirm: n => `Sure? ${n} videos`,
    allTitle: 'Downloads the lecture video of every session in the list',
    count: n => n === 1 ? '1 recording' : `${n} recordings`,
    noCtxTitle: 'No lecture page found',
    noCtxText: 'Open a course folder or a video in Panopto. If the page was open before the extension, reload it.',
    reloadTab: 'Reload tab',
    reloadedTitle: 'Reloaded',
    reloadedText: 'Reopen the extension once the page has loaded.',
    errorTitle: 'Something went wrong',
    emptyTitle: 'No recordings in this folder',
    emptyText: 'Open another course folder.',
    noMatch: 'No recordings match your search.',
    loading: 'Preparing options…',
    kinds: { lecture: 'Lecture video', camera: 'Camera', screen: 'Screen' },
    subs: { lecture: 'Single file, with audio', camera: 'With audio', cameraMute: 'No audio', screen: 'No audio', screenAudio: 'With audio' },
    suffix: { lecture: 'Lecture', camera: 'Camera', screen: 'Screen' },
    started: 'Download started',
    startedFile: f => `Downloading: ${f}`,
    bulkProgress: (i, n) => `Queueing ${i}/${n}…`,
    bulkDone: (n, f) => f ? `${n} downloads started, ${f} failed` : `${n} downloads started`,
    noOptions: 'No downloadable stream found.',
    errPrefix: 'Error: ',
    errors: {
      PROTECTED: 'protected (encrypted) content, cannot be downloaded',
      UNSUPPORTED: 'this stream format is not supported',
      NO_ACCESS: 'no access to this recording',
      NOT_FOUND: 'recording not found',
      NO_CONTEXT: 'no lectures on this page',
      NO_RANGE: 'server does not support partial requests',
      NO_BRIDGE: 'reload the tab',
      NO_RESPONSE: 'page did not respond',
      UNKNOWN_CMD: 'unknown command'
    },
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  }
};


const P = {
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  server: '<rect x="3.5" y="4.5" width="17" height="6.5" rx="2"/><rect x="3.5" y="13" width="17" height="6.5" rx="2"/><path d="M7 7.75h.01M7 16.25h.01"/>',
  minus: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12h7"/>',
  plus: '<path d="M12 6v12M6 12h12"/>',
  back: '<path d="m14.5 6-6 6 6 6"/>',
  shield: '<path d="M12 3.5 5 6v5.5c0 4.2 3 7.7 7 9 4-1.3 7-4.8 7-9V6z"/><path d="m9.3 12.2 2 2 3.6-3.8"/>',
  logo: '<path d="M4.5 6.5A2.5 2.5 0 0 1 7 4h10a2.5 2.5 0 0 1 2.5 2.5v6A2.5 2.5 0 0 1 17 15H7a2.5 2.5 0 0 1-2.5-2.5z"/><path d="M10.6 7.4v4.2l3.6-2.1z" fill="currentColor" stroke="none"/><path d="M12 17.5v3.5M9.8 19l2.2 2.2 2.2-2.2"/>',
  lecture: '<path d="M3 9.5 12 5l9 4.5-9 4.5z"/><path d="M7 11.6v4.1c0 1.2 2.2 2.8 5 2.8s5-1.6 5-2.8v-4.1"/><path d="M21 9.5v5"/>',
  camera: '<rect x="3" y="6.5" width="12.5" height="11" rx="2.5"/><path d="m15.5 10.4 4.4-2.6c.5-.3 1.1.1 1.1.6v7.2c0 .5-.6.9-1.1.6l-4.4-2.6z"/>',
  screen: '<rect x="3" y="4.5" width="18" height="12" rx="2.2"/><path d="M9 20h6M12 16.5V20"/>',
  folder: '<path d="M3.5 7.5A2 2 0 0 1 5.5 5.5h3.6l2 2.2h7.4a2 2 0 0 1 2 2v7.8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
  refresh: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v4h-4"/>',
  all: '<path d="M12 4v10.5M7.8 10.6 12 14.8l4.2-4.2"/><path d="M5 17.5v.5A2 2 0 0 0 7 20h10a2 2 0 0 0 2-2v-.5"/>',
  down: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8v7.5M8.9 12.6 12 15.7l3.1-3.1"/>',
  check: '<circle cx="12" cy="12" r="8.5"/><path d="m8.4 12.3 2.4 2.4 4.8-5"/>',
  warn: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.8v5.2"/><circle cx="12" cy="16.2" r=".4" fill="currentColor"/>',
  lock: '<rect x="5.5" y="10.5" width="13" height="9.5" rx="2.2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  ring: '<circle cx="12" cy="12" r="8.5" opacity=".25"/><path d="M20.5 12A8.5 8.5 0 0 0 12 3.5"/>',
  chev: '<path d="m9.5 6 6 6-6 6"/>',
  play: '<path d="M8.5 6.6v10.8c0 .8.9 1.3 1.6.9l8.6-5.4c.6-.4.6-1.3 0-1.7l-8.6-5.4c-.7-.5-1.6 0-1.6.8z" fill="currentColor" stroke="none"/>',
  nolec: '<rect x="3" y="4.5" width="18" height="12" rx="2.2"/><path d="M9 20h6M12 16.5V20"/><path d="m10.4 8.6 3.2 3.2m0-3.2-3.2 3.2"/>',
  empty: '<path d="M3.5 7.5A2 2 0 0 1 5.5 5.5h3.6l2 2.2h7.4a2 2 0 0 1 2 2v7.8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><path d="M9.5 13.5h5"/>'
};

function svg(name, size, sw) {
  const s = size || 18;
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name]}</svg>`;
}

const $ = id => document.getElementById(id);
const body = $('body');
const foot = $('foot');
const tools = $('tools');
const q = $('q');
const allBtn = $('all');
const refreshBtn = $('refresh');

let lang = 'en';
let hosts = [];
let activeHost = null;
let target = null;
let sessions = [];
let lastState = null;
let allArmed = false;
let allTimer = null;
const optCache = new Map();

const store = {
  get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
};

const T = () => I18N[lang];
const errText = e => T().errors[e] || e;

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

function icon(name, size, sw, cls) {
  const s = el('span', cls);
  s.innerHTML = svg(name, size, sw);
  return s;
}

function fmtDur(s) {
  s = Math.round(s || 0);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const z = n => String(n).padStart(2, '0');
  return h ? `${h}:${z(m)}:${z(s % 60)}` : `${m}:${z(s % 60)}`;
}

function fmtDate(ms) {
  if (!ms) return '';
  const d = new Date(ms);
  return `${d.getDate()} ${T().months[d.getMonth()]} ${d.getFullYear()}`;
}

function fmtSize(b) {
  if (!b) return '';
  if (b >= 1e9) return (b / 1e9).toFixed(2) + ' GB';
  if (b >= 1e6) return Math.round(b / 1e6) + ' MB';
  return Math.max(1, Math.round(b / 1e3)) + ' KB';
}

function safe(s, max) {
  return String(s || '')
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .replace(/(\d):(\d)/g, '$1.$2')
    .replace(/\s*:\s*/g, ' - ')
    .replace(/\s*[\\/]\s*/g, ' - ')
    .replace(/[*?"<>|~]/g, '_')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^[.\s]+|[.\s]+$/g, '')
    .slice(0, max || 120)
    .trim() || 'lecture';
}

function setLang(l) {
  lang = I18N[l] ? l : 'en';
  document.documentElement.lang = lang;
  document.querySelector('.seg').dataset.v = lang;
  document.querySelectorAll('.seg button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === lang)));
  q.placeholder = T().search;
  refreshBtn.title = T().refreshTitle;
  refreshBtn.setAttribute('aria-label', T().refreshTitle);
  allBtn.title = T().allTitle;
  $('gear').title = T().settings;
  $('gear').setAttribute('aria-label', T().settings);
  $('note').innerHTML = svg('shield', 14, 1.9);
  $('note').appendChild(el('span', null, T().note));
  $('back').innerHTML = svg('back', 18, 2.2) + `<span>${T().back}</span>`;
  $('sheetTitle').textContent = T().settings;
  $('srvTitle').textContent = T().servers;
  $('srvHelp').textContent = T().serversHelp;
  $('hostIn').placeholder = T().hostPlaceholder;
  $('addBtn').textContent = T().add;
  if (document.body.classList.contains('sheet-open')) renderServers();
  store.set('lang', lang);
}

function sendTo(tabId, msg, timeout) {
  return new Promise(resolve => {
    const t = setTimeout(() => resolve({ error: 'NO_RESPONSE' }), timeout || 15000);
    try {
      chrome.tabs.sendMessage(tabId, Object.assign({ lrd: true }, msg), res => {
        clearTimeout(t);
        if (chrome.runtime.lastError) resolve({ error: 'NO_BRIDGE' });
        else resolve(res || { error: 'NO_RESPONSE' });
      });
    } catch (e) {
      clearTimeout(t);
      resolve({ error: 'NO_BRIDGE' });
    }
  });
}

const cmd = (name, extra, timeout) => sendTo(target.tabId, Object.assign({ cmd: name, token: target.token }, extra), timeout || 120000);

async function findTarget() {
  const [active] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (active) {
    const r = await sendTo(active.id, { cmd: 'ping' }, 2500);
    if (r.ok) return { tabId: active.id, token: r.token, ctx: r.ctx, active: true };
  }
  const tabs = (await chrome.tabs.query({})).filter(t => !active || t.id !== active.id);
  tabs.sort((a, b) => (b.lastAccessed || 0) - (a.lastAccessed || 0));
  const results = await Promise.all(tabs.slice(0, 40).map(async t => ({ t, r: await sendTo(t.id, { cmd: 'ping' }, 2500) })));
  const hit = results.find(x => x.r.ok);
  if (hit) return { tabId: hit.t.id, token: hit.r.token, ctx: hit.r.ctx, active: false };
  return { none: true, activeId: active && active.id };
}

function message(iconName, title, text, btnLabel, onClick) {
  tools.classList.add('hidden');
  $('course').classList.remove('on');
  body.innerHTML = '';
  const m = el('div', 'msg');
  m.appendChild(icon(iconName, 22, 1.7, 'mi'));
  m.appendChild(el('b', null, title));
  m.appendChild(document.createTextNode(text));
  if (btnLabel) {
    const btn = el('button', 'mb', btnLabel);
    btn.addEventListener('click', onClick);
    m.appendChild(document.createElement('br'));
    m.appendChild(btn);
  }
  body.appendChild(m);
}

function skeleton() {
  body.innerHTML = '';
  const l = el('div', 'list');
  for (let i = 0; i < 3; i++) l.appendChild(el('div', 'skel'));
  body.appendChild(l);
}

function filename(s, item, folder) {
  const course = safe(folder || s.folder || 'Lectures', 80);
  const n = item.n ? ' ' + item.n : '';
  return `${course}/${safe(s.name, 110)} - ${T().suffix[item.kind]}${n}.mp4`;
}

function startDownload(s, item, folder) {
  const name = filename(s, item, folder);
  return new Promise((resolve, reject) => {
    chrome.downloads.download({ url: item.url, filename: name, conflictAction: 'uniquify', saveAs: false }, id => {
      if (chrome.runtime.lastError || id == null) reject(new Error((chrome.runtime.lastError && chrome.runtime.lastError.message) || 'DOWNLOAD_FAILED'));
      else resolve(name);
    });
  });
}

async function getOptions(id) {
  if (optCache.has(id)) return optCache.get(id);
  const r = await cmd('options', { id });
  if (!r.ok) throw new Error(r.error || 'NO_RESPONSE');
  optCache.set(id, r.result);
  return r.result;
}

function setState(b, st, state) {
  if (state) b.dataset.s = state;
  else delete b.dataset.s;
  const name = state === 'busy' ? 'ring' : state === 'ok' ? 'check' : state === 'err' ? 'warn' : 'down';
  st.innerHTML = svg(name, 18, 1.8);
}

function optButton(s, item, folder) {
  const t = T();
  const b = el('button', 'opt');
  b.dataset.k = item.kind;
  b.appendChild(icon(item.kind, 17, 1.8, 'oi'));
  const lbl = el('span', 'lbl', t.kinds[item.kind] + (item.n ? ' ' + item.n : ''));
  let sub = t.subs[item.kind];
  if (item.kind === 'camera' && item.audio === false) sub = t.subs.cameraMute;
  if (item.kind === 'screen' && item.audio === true) sub = t.subs.screenAudio;
  if (item.res) sub += ' · ' + item.res.replace('x', '×');
  lbl.appendChild(el('small', null, sub));
  b.appendChild(lbl);
  const end = el('span', 'end', item.protected || item.error ? '' : fmtSize(item.size));
  const st = el('span', 'st');
  end.appendChild(st);
  b.appendChild(end);
  if (item.protected || item.error || !item.url) {
    b.disabled = true;
    st.innerHTML = svg(item.protected ? 'lock' : 'warn', 17, 1.8);
    b.title = errText(item.protected ? 'PROTECTED' : item.error || 'NOT_FOUND');
    return b;
  }
  setState(b, st, null);
  b.addEventListener('click', async () => {
    if (b.dataset.s === 'busy') return;
    setState(b, st, 'busy');
    try {
      const name = await startDownload(s, item, folder);
      setState(b, st, 'ok');
      foot.textContent = T().startedFile(name.split('/').pop());
    } catch (e) {
      setState(b, st, 'err');
      foot.textContent = T().errPrefix + errText(e.message);
    }
  });
  return b;
}

async function openRow(row, s) {
  const inner = row.querySelector('.opts-in');
  if (row.classList.contains('open')) {
    row.classList.remove('open');
    row.querySelector('.head').setAttribute('aria-expanded', 'false');
    return;
  }
  row.classList.add('open');
  row.querySelector('.head').setAttribute('aria-expanded', 'true');
  if (inner.dataset.loaded || inner.dataset.loading) return;
  inner.dataset.loading = '1';
  inner.innerHTML = '';
  inner.appendChild(icon('ring', 20, 2, 'loader'));
  foot.textContent = T().loading;
  try {
    const o = await getOptions(s.id);
    inner.innerHTML = '';
    const folder = s.folder || o.folder;
    const items = o.items.filter(i => i.url || i.protected || i.error);
    if (!items.length) inner.appendChild(el('div', 'optmsg', T().noOptions));
    items.forEach(i => inner.appendChild(optButton(s, i, folder)));
    inner.dataset.loaded = '1';
    if (foot.textContent === T().loading) foot.textContent = '';
  } catch (e) {
    inner.innerHTML = '';
    inner.appendChild(el('div', 'optmsg', T().errPrefix + errText(e.message)));
    foot.textContent = '';
  }
  delete inner.dataset.loading;
}

function sessionRow(s) {
  const row = el('div', 'row');
  const head = el('button', 'head');
  head.setAttribute('aria-expanded', 'false');
  const th = el('div', 'thumb');
  const ph = () => th.prepend(icon('play', 20, 1.8));
  if (s.thumb) {
    const img = document.createElement('img');
    img.src = s.thumb;
    img.alt = '';
    img.loading = 'lazy';
    img.referrerPolicy = 'no-referrer';
    img.onerror = () => { img.remove(); ph(); };
    th.appendChild(img);
  } else {
    ph();
  }
  if (s.duration) th.appendChild(el('span', 'dur', fmtDur(s.duration)));
  head.appendChild(th);
  const info = el('div', 'info');
  info.appendChild(el('div', 'title', s.name));
  const meta = fmtDate(s.time);
  if (meta) info.appendChild(el('div', 'meta', meta));
  head.appendChild(info);
  head.appendChild(icon('chev', 16, 2, 'chev'));
  row.appendChild(head);
  const fold = el('div', 'fold');
  const opts = el('div', 'opts');
  opts.appendChild(el('div', 'opts-in'));
  fold.appendChild(opts);
  row.appendChild(fold);
  head.addEventListener('click', () => openRow(row, s));
  return row;
}

function filtered() {
  const loc = lang === 'tr' ? 'tr' : 'en';
  const term = q.value.trim().toLocaleLowerCase(loc);
  if (!term) return sessions;
  return sessions.filter(s => s.name.toLocaleLowerCase(loc).includes(term));
}

function renderList() {
  const list = filtered();
  body.innerHTML = '';
  const l = el('div', 'list');
  if (!list.length) {
    const m = el('div', 'msg');
    m.style.margin = '0';
    m.textContent = T().noMatch;
    l.appendChild(m);
  }
  list.forEach(s => l.appendChild(sessionRow(s)));
  body.appendChild(l);
  disarmAll();
  allBtn.style.display = list.length > 1 ? '' : 'none';
  if (list.length === 1 && sessions.length === 1) {
    const row = l.querySelector('.row');
    if (row) openRow(row, list[0]);
  }
}

function render(state) {
  lastState = state;
  const t = T();
  switch (state.type) {
    case 'setup':
      message('server', t.setupTitle, t.setupText, t.setupBtn, () => openSheet());
      break;
    case 'none':
      message('nolec', t.noCtxTitle, t.noCtxText, state.activeId ? t.reloadTab : null, async () => {
        await chrome.tabs.reload(state.activeId);
        render({ type: 'reloaded' });
      });
      break;
    case 'reloaded':
      message('refresh', t.reloadedTitle, t.reloadedText);
      break;
    case 'error':
      message('warn', t.errorTitle, errText(state.error));
      break;
    case 'empty':
      message('empty', t.emptyTitle, t.emptyText);
      break;
    case 'list': {
      const folder = sessions.map(s => s.folder).find(Boolean) || '';
      $('course').classList.toggle('on', !!folder);
      $('courseName').textContent = folder;
      $('courseMeta').textContent = t.count(sessions.length);
      tools.classList.toggle('hidden', sessions.length < 2);
      renderList();
      break;
    }
  }
}

function disarmAll() {
  allArmed = false;
  clearTimeout(allTimer);
  allBtn.classList.remove('armed');
  allBtn.innerHTML = svg('all', 15, 2) + `<span>${T().all(filtered().length)}</span>`;
}

async function downloadAll() {
  const list = filtered();
  if (!allArmed) {
    allArmed = true;
    allBtn.classList.add('armed');
    allBtn.innerHTML = svg('all', 15, 2) + `<span>${T().allConfirm(list.length)}</span>`;
    allTimer = setTimeout(disarmAll, 4000);
    return;
  }
  clearTimeout(allTimer);
  allBtn.disabled = true;
  let ok = 0;
  let fail = 0;
  for (let i = 0; i < list.length; i++) {
    foot.textContent = T().bulkProgress(i + 1, list.length);
    try {
      const o = await getOptions(list[i].id);
      const pick = o.items.find(x => x.kind === 'lecture' && x.url && !x.protected) || o.items.find(x => x.audio && x.url && !x.protected);
      if (!pick) throw new Error('NOT_FOUND');
      await startDownload(list[i], pick, list[i].folder || o.folder);
      ok++;
    } catch (e) {
      fail++;
    }
  }
  allBtn.disabled = false;
  disarmAll();
  foot.textContent = T().bulkDone(ok, fail);
}

async function load() {
  foot.textContent = '';
  optCache.clear();
  refreshBtn.classList.add('spin');
  skeleton();
  hosts = await getHosts();
  if (!hosts.length) {
    refreshBtn.classList.remove('spin');
    return render({ type: 'setup' });
  }
  target = await findTarget();
  refreshBtn.classList.remove('spin');
  if (target.none) return render({ type: 'none', activeId: target.activeId });
  refreshBtn.classList.add('spin');
  const r = await cmd('list', {}, 60000);
  refreshBtn.classList.remove('spin');
  if (r.error) return render({ type: 'error', error: r.error });
  sessions = (r.result && r.result.sessions) || [];
  if (!sessions.length) return render({ type: 'empty' });
  render({ type: 'list' });
}


function bg(msg) {
  return new Promise(resolve => {
    try {
      chrome.runtime.sendMessage(Object.assign({ lrdBg: true }, msg), r => {
        if (chrome.runtime.lastError) resolve({ error: chrome.runtime.lastError.message });
        else resolve(r || { error: 'NO_RESPONSE' });
      });
    } catch (e) {
      resolve({ error: e.message });
    }
  });
}

async function getHosts() {
  const r = await bg({ cmd: 'hosts' });
  return (r && r.hosts) || [];
}

function parseHost(v) {
  let h = String(v || '').trim().toLowerCase();
  if (!h) return null;
  if (!/^[a-z]+:\/\//.test(h)) h = 'https://' + h;
  try {
    const u = new URL(h);
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
    const host = u.hostname.replace(/\.$/, '');
    if (!/^(?=.{4,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(host)) return null;
    return host;
  } catch (e) {
    return null;
  }
}

function smsg(text, kind) {
  const m = $('smsg');
  m.textContent = text || '';
  m.className = 'smsg' + (kind ? ' ' + kind : '');
}

function renderServers() {
  const t = T();
  const list = $('srvList');
  list.innerHTML = '';
  if (!hosts.length) {
    list.appendChild(el('div', 'srv empty', t.noServers));
  }
  hosts.forEach(h => {
    const row = el('div', 'srv');
    row.appendChild(icon('server', 15, 1.9, 'si'));
    row.appendChild(el('span', 'sh', h));
    const rm = el('button', 'rm');
    rm.type = 'button';
    rm.title = t.remove;
    rm.setAttribute('aria-label', `${t.remove}: ${h}`);
    rm.innerHTML = svg('minus', 19, 1.9);
    rm.addEventListener('click', () => removeHost(h));
    row.appendChild(rm);
    list.appendChild(row);
  });
  const wrap = $('suggestWrap');
  wrap.innerHTML = '';
  if (activeHost && /panopto/i.test(activeHost) && !hosts.includes(activeHost)) {
    const b = el('button', 'suggest');
    b.type = 'button';
    b.innerHTML = svg('plus', 15, 2.2);
    b.appendChild(el('span', null, t.addThis(activeHost)));
    b.addEventListener('click', () => addHost(activeHost));
    wrap.appendChild(b);
  }
}

async function addHost(raw) {
  const t = T();
  const h = parseHost(raw);
  if (!h) return smsg(t.invalidHost, 'err');
  if (hosts.includes(h)) return smsg(t.exists, 'err');
  smsg('');
  $('addBtn').disabled = true;
  let granted = false;
  try {
    granted = await chrome.permissions.request({ origins: [`https://${h}/*`] });
  } catch (e) {
    granted = false;
  }
  $('addBtn').disabled = false;
  if (!granted) return smsg(t.denied, 'err');
  await bg({ cmd: 'inject' });
  hosts = await getHosts();
  $('hostIn').value = '';
  renderServers();
  smsg(t.added(h), 'ok');
}

async function removeHost(h) {
  try {
    await chrome.permissions.remove({ origins: [`https://${h}/*`] });
  } catch (e) {}
  hosts = await getHosts();
  renderServers();
  smsg(T().removed(h));
}

async function openSheet() {
  document.body.classList.add('sheet-open');
  $('sheet').setAttribute('aria-hidden', 'false');
  smsg('');
  try {
    const [a] = await chrome.tabs.query({ active: true, currentWindow: true });
    activeHost = a && a.url && /^https:/.test(a.url) ? new URL(a.url).hostname : null;
  } catch (e) {
    activeHost = null;
  }
  hosts = await getHosts();
  renderServers();
}

function closeSheet() {
  const changed = document.body.dataset.hostsAtOpen !== hosts.join(',');
  document.body.classList.remove('sheet-open');
  $('sheet').setAttribute('aria-hidden', 'true');
  if (changed) load();
}

$('gear').addEventListener('click', () => {
  if (document.body.classList.contains('sheet-open')) return closeSheet();
  document.body.dataset.hostsAtOpen = hosts.join(',');
  openSheet();
});
$('back').addEventListener('click', closeSheet);
$('addForm').addEventListener('submit', e => {
  e.preventDefault();
  addHost($('hostIn').value);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && document.body.classList.contains('sheet-open')) {
    e.preventDefault();
    closeSheet();
  }
});
chrome.permissions.onAdded && chrome.permissions.onAdded.addListener(async () => {
  hosts = await getHosts();
  if (document.body.classList.contains('sheet-open')) renderServers();
});

$('logo').innerHTML = svg('logo', 18, 1.9);
$('gear').innerHTML = svg('gear', 16, 1.8);
$('courseIcon').innerHTML = svg('folder', 17, 1.8);
$('searchWrap').insertAdjacentHTML('afterbegin', svg('search', 15, 2));
refreshBtn.innerHTML = svg('refresh', 16, 2);

document.querySelectorAll('.seg button').forEach(b => b.addEventListener('click', () => {
  if (b.dataset.l === lang) return;
  setLang(b.dataset.l);
  foot.textContent = '';
  if (lastState) render(lastState);
}));
refreshBtn.addEventListener('click', load);
allBtn.addEventListener('click', downloadAll);
q.addEventListener('input', renderList);
document.body.addEventListener('scroll', () => document.body.classList.toggle('scrolled', document.body.scrollTop > 4), { passive: true });

(() => {
  const ui = (chrome.i18n && chrome.i18n.getUILanguage && chrome.i18n.getUILanguage()) || navigator.language || 'en';
  setLang(store.get('lang') || (/^tr/i.test(ui) ? 'tr' : 'en'));
  load();
})();
