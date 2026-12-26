globalThis.LRD = globalThis.LRD || (() => {
  const GUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;
  const API = location.origin + '/Panopto';
  const token = Math.random().toString(36).slice(2);

  const PROTECTION_BOXES = new Set(['encv', 'enca', 'pssh', 'tenc', 'sinf', 'schm', 'senc']);
  const CONTAINER_BOXES = new Set(['moov', 'trak', 'mdia', 'minf', 'stbl', 'mvex', 'moof', 'traf', 'edts', 'dinf']);

  const fourcc = (u8, p) => String.fromCharCode(u8[p], u8[p + 1], u8[p + 2], u8[p + 3]);

  function isProtectedMp4(buf) {
    const u8 = new Uint8Array(buf);
    const v = new DataView(buf);
    if (u8.length < 8 || !['ftyp', 'styp', 'moov', 'moof'].includes(fourcc(u8, 4))) return false;
    const walk = (start, end, depth) => {
      let p = start;
      while (p + 8 <= end) {
        let size = v.getUint32(p);
        const type = fourcc(u8, p + 4);
        let hdr = 8;
        if (size === 1) {
          if (p + 16 > end) return false;
          size = Number(v.getBigUint64(p + 8));
          hdr = 16;
        } else if (size === 0) {
          size = end - p;
        }
        if (size < hdr) return false;
        const boxEnd = Math.min(p + size, end);
        if (PROTECTION_BOXES.has(type)) return true;
        if (depth < 12) {
          if (CONTAINER_BOXES.has(type) && walk(p + hdr, boxEnd, depth + 1)) return true;
          if (type === 'stsd' && walk(p + hdr + 8, boxEnd, depth + 1)) return true;
        }
        p += size;
      }
      return false;
    };
    return walk(0, u8.length, 0);
  }

  async function range(url, a, b) {
    const r = await fetch(url, { credentials: 'omit', headers: { Range: `bytes=${a}-${b}` } });
    if (r.status !== 206) {
      try { r.body && r.body.cancel(); } catch (e) {}
      throw new Error(r.ok ? 'NO_RANGE' : 'HTTP_' + r.status);
    }
    const total = Number((r.headers.get('content-range') || '').split('/')[1]) || 0;
    return { buf: await r.arrayBuffer(), total };
  }

  async function probeMp4(url) {
    const first = await range(url, 0, 15);
    const total = first.total;
    let off = 0;
    let head = first.buf;
    for (let i = 0; i < 64 && off + 8 <= total; i++) {
      if (i > 0) head = (await range(url, off, Math.min(off + 15, total - 1))).buf;
      const u8 = new Uint8Array(head);
      const v = new DataView(head);
      let size = v.getUint32(0);
      const type = fourcc(u8, 4);
      let hdr = 8;
      if (size === 1) { size = Number(v.getBigUint64(8)); hdr = 16; }
      else if (size === 0) size = total - off;
      if (size < hdr) break;
      if (PROTECTION_BOXES.has(type)) return { total, protected: true };
      if (type === 'moov' || type === 'moof') {
        const n = Math.min(size, 32 * 1024 * 1024);
        const box = (await range(url, off, off + n - 1)).buf;
        return { total, protected: isProtectedMp4(box) };
      }
      off += size;
    }
    return { total, protected: false };
  }

  function domIds() {
    const out = [];
    document.querySelectorAll('a[href*="Viewer.aspx"], a[href*="Embed.aspx"]').forEach(a => {
      try {
        const id = new URL(a.href, location.href).searchParams.get('id');
        if (id && GUID.test(id) && !out.includes(id)) out.push(id);
      } catch (e) {}
    });
    return out;
  }

  function domFolder() {
    const re = /folderI[Dd](?:=|%3D|":|%22%3A)\s*(?:%22|")?([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i;
    for (const a of document.querySelectorAll('a[href*="olderID"], a[href*="olderId"], link[href*="olderID"]')) {
      const m = re.exec(a.getAttribute('href') || '');
      if (m) return m[1];
    }
    return null;
  }

  function context() {
    const path = location.pathname.toLowerCase();
    const q = new URLSearchParams(location.search);
    if (/\/pages\/(viewer|embed)\.aspx$/.test(path)) {
      const id = q.get('id') || q.get('ID');
      if (id && GUID.test(id)) return { mode: 'viewer', id: id.match(GUID)[0] };
    }
    const hash = decodeURIComponent(location.hash || '');
    const hm = /folderID=?"?([0-9a-f-]{36})/i.exec(hash);
    const qf = q.get('folderID') || q.get('folderId') || q.get('folderid');
    const folderId = (hm && hm[1]) || (qf && GUID.test(qf) ? qf.match(GUID)[0] : null);
    if (folderId) return { mode: 'folder', folderId };
    const ids = domIds();
    if (ids.length) return { mode: 'ids', ids };
    const df = domFolder();
    if (df) return { mode: 'folder', folderId: df };
    return null;
  }

  const parseDate = s => {
    const m = /\/Date\((-?\d+)/.exec(s || '');
    return m ? Number(m[1]) : (s ? Date.parse(s) || null : null);
  };

  const abs = u => (u ? new URL(u, location.origin).href : null);

  async function deliveryInfo(id) {
    const body = new URLSearchParams({
      deliveryId: id,
      isLiveNotes: 'false',
      refreshAuthCookie: 'true',
      isActiveBroadcast: 'false',
      isEditing: 'false',
      isKollectiveAgentInstalled: 'false',
      isEmbed: 'false',
      responseType: 'json'
    });
    const r = await fetch(API + '/Pages/Viewer/DeliveryInfo.aspx', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body
    });
    if (!r.ok) throw new Error('HTTP_' + r.status);
    const j = await r.json();
    if (j.ErrorCode || !j.Delivery) throw new Error(j.ErrorCode === 3 ? 'NO_ACCESS' : 'NOT_FOUND');
    return j.Delivery;
  }

  async function folderSessions(folderId) {
    const out = [];
    for (let page = 0; page < 10; page++) {
      const r = await fetch(API + '/Services/Data.svc/GetSessions', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          queryParameters: {
            query: null, sortColumn: 1, sortAscending: false, maxResults: 250, page,
            startDate: null, endDate: null, folderID: folderId, bookmarked: false,
            getFolderData: true, isSharedWithMe: false, isSubscriptionsPage: false,
            includeArchived: true, includeArchivedStateCount: true,
            sessionListOnlyArchived: false, includePlaylists: true
          }
        })
      });
      if (!r.ok) throw new Error('HTTP_' + r.status);
      const j = await r.json();
      const res = (j.d && j.d.Results) || [];
      res.forEach(x => {
        if (!x.DeliveryID) return;
        out.push({
          id: x.DeliveryID,
          name: x.SessionName || x.DeliveryName || x.DeliveryID,
          folder: x.FolderName || '',
          duration: x.Duration || 0,
          time: parseDate(x.StartTime),
          thumb: abs(x.ThumbUrl),
          archived: !!x.IsArchived,
          broadcast: !!x.IsBroadcast
        });
      });
      const total = (j.d && j.d.TotalNumber) || 0;
      if (res.length < 250 || out.length >= total) break;
    }
    return out;
  }

  async function sessionsFromIds(ids) {
    const out = [];
    for (const id of ids.slice(0, 40)) {
      try {
        const d = await deliveryInfo(id);
        const a = document.querySelector(`a[href*="${id}"] img, [id*="${id}"] img`);
        out.push({
          id,
          name: d.SessionName || id,
          folder: d.SessionGroupLongName || '',
          duration: d.Duration || 0,
          time: null,
          thumb: a ? a.src : null
        });
      } catch (e) {}
    }
    return out;
  }

  async function list() {
    const c = context();
    if (!c) throw new Error('NO_CONTEXT');
    if (c.mode === 'folder') return { mode: c.mode, sessions: await folderSessions(c.folderId) };
    if (c.mode === 'ids') return { mode: c.mode, sessions: await sessionsFromIds(c.ids) };
    const d = await deliveryInfo(c.id);
    return {
      mode: 'viewer',
      sessions: [{ id: c.id, name: d.SessionName || c.id, folder: d.SessionGroupLongName || '', duration: d.Duration || 0, time: null, thumb: null }]
    };
  }

  async function hlsFile(masterUrl) {
    const master = await (await fetch(masterUrl, { credentials: 'omit' })).text();
    if (/#EXT-X-KEY:(?!METHOD=NONE)/.test(master) || /#EXT-X-SESSION-KEY/.test(master)) return { protected: true };
    const lines = master.split(/\r?\n/);
    let best = null;
    lines.forEach((l, i) => {
      if (!l.startsWith('#EXT-X-STREAM-INF')) return;
      const bw = Number((/[,:]BANDWIDTH=(\d+)/.exec(l) || [])[1] || 0);
      const next = lines.slice(i + 1).find(x => x && !x.startsWith('#'));
      if (next && (!best || bw > best.bw)) {
        best = {
          bw,
          url: new URL(next, masterUrl).href,
          codecs: (/CODECS="([^"]+)"/.exec(l) || [])[1] || '',
          res: (/RESOLUTION=(\d+x\d+)/.exec(l) || [])[1] || ''
        };
      }
    });
    const variantUrl = best ? best.url : masterUrl;
    const variant = best ? await (await fetch(variantUrl, { credentials: 'omit' })).text() : master;
    if (/#EXT-X-KEY:(?!METHOD=NONE)/.test(variant)) return { protected: true };
    const map = /#EXT-X-MAP:URI="([^"]+)"/.exec(variant);
    const segs = variant.split(/\r?\n/).filter(l => l && !l.startsWith('#'));
    const files = new Set(segs.map(s => new URL(s, variantUrl).pathname));
    if (map) files.add(new URL(map[1], variantUrl).pathname);
    if (!segs.length || files.size !== 1) return { unsupported: true };
    const url = new URL(segs[0], variantUrl).href;
    return { url, codecs: best ? best.codecs : '', res: best ? best.res : '' };
  }

  const KIND = { DV: 'camera', SCREEN: 'screen', OBJECT: 'screen' };

  async function options(id) {
    const d = await deliveryInfo(id);
    const items = [];
    const pod = (d.PodcastStreams || [])[0];
    if (pod && pod.StreamUrl) {
      try {
        const p = await probeMp4(pod.StreamUrl);
        items.push({ kind: 'lecture', url: pod.StreamUrl, size: p.total, protected: p.protected, audio: true });
      } catch (e) {
        items.push({ kind: 'lecture', error: e.message });
      }
    }
    const seen = {};
    for (const s of d.Streams || []) {
      if (!s.StreamUrl) continue;
      const kind = KIND[(s.Tag || '').toUpperCase()] || (s.StreamType === 1 ? 'camera' : 'screen');
      seen[kind] = (seen[kind] || 0) + 1;
      const item = { kind, n: seen[kind] };
      try {
        if (/\.m3u8(\?|$)/i.test(s.StreamUrl)) {
          const h = await hlsFile(s.StreamUrl);
          if (h.protected) item.protected = true;
          else if (h.unsupported) item.error = 'UNSUPPORTED';
          else {
            const p = await probeMp4(h.url);
            Object.assign(item, { url: h.url, size: p.total, protected: p.protected, audio: /mp4a|ac-3|ec-3|opus/i.test(h.codecs), res: h.res });
          }
        } else {
          const p = await probeMp4(s.StreamUrl);
          Object.assign(item, { url: s.StreamUrl, size: p.total, protected: p.protected, audio: true });
        }
      } catch (e) {
        item.error = e.message;
      }
      items.push(item);
    }
    Object.keys(seen).forEach(k => { if (seen[k] === 1) items.forEach(i => { if (i.kind === k) delete i.n; }); });
    return {
      id,
      name: d.SessionName || id,
      folder: d.SessionGroupLongName || '',
      duration: d.Duration || 0,
      items
    };
  }

  return { token, context, list, options, isProtectedMp4 };
})();

if (globalThis.chrome && chrome.runtime && chrome.runtime.onMessage && !window.__lrdListening) {
  window.__lrdListening = true;
  chrome.runtime.onMessage.addListener((msg, sender, send) => {
    if (!msg || msg.lrd !== true) return;
    if (msg.cmd === 'ping') {
      const ctx = LRD.context();
      if (!ctx) return;
      send({ ok: true, token: LRD.token, ctx, host: location.host });
      return;
    }
    if (msg.token !== LRD.token) return;
    const job = msg.cmd === 'list' ? LRD.list() : msg.cmd === 'options' ? LRD.options(msg.id) : Promise.reject(new Error('UNKNOWN_CMD'));
    job.then(r => send({ ok: true, result: r }), e => send({ error: (e && e.message) || 'ERROR' }));
    return true;
  });
}
