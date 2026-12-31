/* ══════════════════════════════════════════════════════════════
   sw.js — 독서 캘린더 오프라인(홈 화면 앱) 지원
   · 화면(HTML)·스크립트·뉴스·한자 자료는 네트워크 우선 → 끊겼을 때만
     저장본 (온라인이면 새 버전·새 신문이 바로 반영된다)
   · 글꼴·아이콘·표지 그림은 캐시 우선 + 첫 요청 때 런타임 캐시
   · 구글 시트·드라이브 백업, ar-proxy, 도서관·검색 API 같은 cross-origin
     API 는 캐시하지 않고 그대로 통과시킨다.
   · 앱 내용을 바꿔도 위 전략이면 새 버전이 반영된다. 프리캐시 목록이나
     규칙 자체를 바꿀 때만 아래 CACHE 이름의 버전을 올린다.
   ══════════════════════════════════════════════════════════════ */
const CACHE = 'reading-calendar-v10';

const BASE = new URL('./', self.location.href).href;
const abs = u => new URL(u, BASE).href;

/* 설치할 때 받아 두는 파일 — 앱을 여는 데 필요한 전부 */
const CORE = [
  './',
  './index.html',
  './manifest.json',
  './news-data.js',
  './hanja-data.js',
  './hanja-huneum.js',
  './hanja8-data.js',
  './hanzi-strokes8.js',
  './fonts/Jua-Regular.ttf',
  './fonts/MaShanZheng-Regular.ttf',
  './fonts/YujiBoku-subset.woff',
  './fonts/MapoPeacefullA.woff',
  './icon-32.png',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './news-assets/patjuk-bowl.svg'
];

const SHELL_KEY = abs('./index.html');

/* 캐시 키는 쿼리(?v=…)를 뺀 주소로 맞춘다 */
const keyOf = url => url.origin + url.pathname;

/* ── 설치: 핵심 파일을 받아 둔다 ─────────────────────────── */
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(CORE.map(async u => {
      const url = abs(u);
      try {
        const res = await fetch(new Request(url, { cache: 'reload' }));
        if (res && res.ok) await c.put(url, res);
      } catch (err) { /* 한 파일이 실패해도 설치는 계속 */ }
    }));
    await self.skipWaiting();
  })());
});

/* ── 활성화: 옛 캐시 정리 + 바로 제어 ────────────────────── */
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    /* ⚠ psy6742.github.io 아래 모든 앱이 Cache Storage 를 함께 쓴다 —
       이 앱 접두사('reading-calendar-')가 붙은 옛 캐시만 지운다 (다른 앱 캐시는 건드리지 않는다) */
    await Promise.all(keys.filter(k => k.indexOf('reading-calendar-') === 0 && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

/* ── 요청 처리 ──────────────────────────────────────────── */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // 외부: 캐시하지 않는다.
  // 표지 그림·CDN 글꼴·Google Fonts 스타일은 캐시 우선,
  // API(구글 시트·드라이브·책 검색·도서관·사전 등)는 그대로 통과하되 오프라인엔 조용한 빈 응답
  if (url.origin !== self.location.origin) {
    const dest = req.destination || '';
    if (dest === 'image' || dest === 'font' || dest === 'style') {
      e.respondWith(crossOriginAsset(req, dest));
      return;
    }
    if (dest === 'script') {
      // JSONP(callback=…) 책 검색만 조용히 받아 준다. CDN 스크립트·모듈은 건드리지 않는다
      let cb = '';
      try { cb = new URL(req.url).searchParams.get('callback') || ''; } catch (e) {}
      if (!cb) return;
    }
    e.respondWith(crossOriginPass(req, dest));
    return;
  }

  // 같은 주소의 그림·아이콘·글꼴: 캐시 우선
  const dest = req.destination || '';
  if (dest === 'image' || dest === 'font') {
    e.respondWith(cacheFirst(req, url));
    return;
  }

  // HTML·JS·CSS·그 밖: 네트워크 우선 → 실패 시 캐시
  e.respondWith(networkFirst(req, url));
});

/* 네트워크 우선 — 온라인이면 새 파일을 받아 캐시를 갈아 끼우고, 끊기면 캐시 */
async function networkFirst(req, url) {
  const key = keyOf(url);
  const isNav = req.mode === 'navigate';
  const c = await caches.open(CACHE);
  try {
    const res = await fetch(req);
    if (res && res.ok) {
      const copy = res.clone();
      c.put(key, copy).catch(() => {});
      if (isNav) c.put(SHELL_KEY, res.clone()).catch(() => {});
    }
    return res;
  } catch (err) {
    let hit = await c.match(key);
    if (!hit && isNav) hit = await c.match(SHELL_KEY);
    if (hit) return hit;
    if (isNav) {
      return new Response(
        '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
        '<body style="font-family:sans-serif;text-align:center;padding:48px 20px;color:#59112F">' +
        '<h2>오프라인 상태예요</h2><p>한 번 이상 열어 둔 뒤에는 인터넷 없이도 열려요.</p></body>',
        { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
      );
    }
    return new Response('', { status: 504, statusText: 'Offline' });
  }
}

/* 캐시 우선 — 있으면 바로, 없으면 받아서 저장 */
async function cacheFirst(req, url) {
  const key = keyOf(url);
  const c = await caches.open(CACHE);
  const hit = await c.match(key);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res && res.ok) c.put(key, res.clone()).catch(() => {});
    return res;
  } catch (err) {
    return new Response('', { status: 504, statusText: 'Offline' });
  }
}

/* 외부 API — 캐시하지 않고 온라인이면 그대로 통과.
   오프라인이면 앱이 '연결 안 됨'으로 조용히 처리하도록 ok:false JSON 200 을 돌려준다
   (응답 없이 실패시키면 브라우저 콘솔에 net::ERR 오류가 남는다.
    book 검색은 items/docs/results 가 없으면 '결과 없음'으로, 백업 API 는 ok:false 로 실패 처리한다) */
async function crossOriginPass(req, dest) {
  try {
    return await fetch(req);
  } catch (err) {
    const h = { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' };
    if (dest === 'script') {
      let cb = '';
      try { cb = new URL(req.url).searchParams.get('callback') || ''; } catch (e) {}
      if (/^[\w$.]+$/.test(cb)) {
        return new Response(cb + '({"ok":false,"error":"offline"});', {
          status: 200, headers: { 'Content-Type': 'application/javascript; charset=utf-8', 'Access-Control-Allow-Origin': '*' }
        });
      }
      return new Response('', { status: 200, headers: { 'Content-Type': 'application/javascript; charset=utf-8', 'Access-Control-Allow-Origin': '*' } });
    }
    return new Response('{"ok":false,"error":"offline"}', { status: 200, headers: h });
  }
}

/* 외부 CDN 그림·글꼴·스타일 — 캐시 우선 + 런타임 캐시, 오프라인엔 조용한 대체 */
async function crossOriginAsset(req, dest) {
  const c = await caches.open(CACHE);
  const hit = await c.match(req);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone()).catch(() => {});
    return res;
  } catch (err) {
    if (dest === 'style') return new Response('', { status: 200, headers: { 'Content-Type': 'text/css' } });
    if (dest === 'image') {
      return new Response('<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>',
        { status: 200, headers: { 'Content-Type': 'image/svg+xml' } });
    }
    return new Response('', { status: 200 });
  }
}
