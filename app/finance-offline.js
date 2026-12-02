
const prefix = 'life-os-shell-';
const name = prefix + "eec3aab708ba74d1";
const scope = new URL(self.registration.scope);
const assets = new Set(["assets/Analytics-CYI4-usJ.js","assets/CloudCopyPanel-CbF7zJ-S.js","assets/CreditWorkspace-Bdp4SCur.css","assets/CreditWorkspace-DLUzYXl1.js","assets/CsvImport-C5d4Pt9A.js","assets/InstallGate-BQINSCjk.js","assets/NutritionModule-BOq6qoF3.js","assets/PhoneUpdate-BWNbc_xe.js","assets/RecurringPayments-CEqQVWia.js","assets/TrainingModule-BeQUpMhU.js","assets/demoFinance-aqcKGh2s.js","assets/front-FDEYYZ8o.webp","assets/gamer-P4d9q4tI.webp","assets/gym-CzDW47Wi.webp","assets/index-CDgzVs2S.css","assets/index-CTbplLeh.js","assets/jump-DUAoaA5I.webp","assets/logo-CkQLH-PY.js","assets/money-kuz9iloO.webp","assets/phoneBackup-BJ1kZ7_h.js","assets/point-D7jijax8.webp","assets/profile-TMRWulJC.webp","assets/refresh-cw-CuDBKkoN.js","assets/side-BU_xNoyb.webp","assets/swipeClose-Q81azMdQ.js","assets/wave-CpPpY06O.webp","index.html"].map(file => new URL(file, scope).href));
const index = new URL('index.html', scope).href;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(name).then(cache => cache.addAll([...assets])));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(prefix) && key !== name).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});
self.addEventListener('message', event => { if (event.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== scope.origin) return;
  if (event.request.mode === 'navigate' && (url.pathname === scope.pathname || url.pathname === new URL(index).pathname)) {
    event.respondWith(fetch(event.request.url, { cache: 'no-cache' }).catch(async () => {
      const response = await (await caches.open(name)).match(index);
      return response || Response.error();
    }));
  } else if (assets.has(url.href)) {
    event.respondWith(caches.open(name).then(async cache => (await cache.match(url.href)) || fetch(event.request)));
  }
});
