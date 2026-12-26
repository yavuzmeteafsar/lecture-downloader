const SCRIPT_ID = 'lrd-content';
const ORIGIN = /^https:\/\/([a-z0-9.-]+)\/\*$/i;

async function grantedOrigins() {
  const p = await chrome.permissions.getAll();
  return (p.origins || []).filter(o => ORIGIN.test(o) && !o.includes('*.') && o !== 'https://*/*');
}

let syncing = Promise.resolve();

function sync() {
  syncing = syncing.then(doSync, doSync);
  return syncing;
}

async function doSync() {
  const origins = await grantedOrigins();
  const existing = await chrome.scripting.getRegisteredContentScripts({ ids: [SCRIPT_ID] });
  if (!origins.length) {
    if (existing.length) await chrome.scripting.unregisterContentScripts({ ids: [SCRIPT_ID] });
    return origins;
  }
  const def = {
    id: SCRIPT_ID,
    matches: origins,
    js: ['content.js'],
    runAt: 'document_idle',
    allFrames: true,
    persistAcrossSessions: true
  };
  if (existing.length) await chrome.scripting.updateContentScripts([def]);
  else await chrome.scripting.registerContentScripts([def]);
  return origins;
}

async function injectOpen(origins) {
  if (!origins || !origins.length) return;
  let tabs = [];
  try { tabs = await chrome.tabs.query({ url: origins }); } catch (e) { return; }
  await Promise.all(tabs.map(async t => {
    try {
      await chrome.scripting.executeScript({ target: { tabId: t.id, allFrames: true }, files: ['content.js'] });
    } catch (e) {}
  }));
}

chrome.runtime.onInstalled.addListener(() => { sync().then(injectOpen); });
chrome.runtime.onStartup.addListener(() => { sync(); });
chrome.permissions.onAdded.addListener(p => {
  sync().then(() => injectOpen((p.origins || []).filter(o => ORIGIN.test(o))));
});
chrome.permissions.onRemoved.addListener(() => { sync(); });

chrome.runtime.onMessage.addListener((msg, sender, send) => {
  if (!msg || msg.lrdBg !== true) return;
  if (msg.cmd === 'hosts') {
    sync().then(o => send({ ok: true, hosts: o.map(x => x.match(ORIGIN)[1]) }), e => send({ error: e.message }));
    return true;
  }
  if (msg.cmd === 'inject') {
    sync().then(o => injectOpen(o)).then(() => send({ ok: true }), e => send({ error: e.message }));
    return true;
  }
});
