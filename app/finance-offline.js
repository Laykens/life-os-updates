
const prefix = 'life-os-shell-';
const name = prefix + "f96e6a7a2aedd73d";
const scope = new URL(self.registration.scope);
const assets = new Set(["assets/Analytics-LCEanM4u.js","assets/CategoryManager-BhXdYiiv.js","assets/CloudCopyPanel-DTFG9UF8.js","assets/CreditWorkspace-BxOP__A5.css","assets/CreditWorkspace-CI-aF9kh.js","assets/InstallGate-BFdzmTUF.js","assets/MoneyCalendar-BNbgdFqt.js","assets/NutritionModule-DkZUXyjA.js","assets/PhoneUpdate-A3Ucntht.js","assets/RecurringPayments-Dib7wusS.js","assets/StatementImport-I412WBh_.js","assets/Tour-D5KwCnBc.js","assets/TrainingModule-Jdk2_iQZ.js","assets/cloudCopyTransport-CP3mCS5j.js","assets/demoFinance-C0d3-xjN.js","assets/front-FDEYYZ8o.webp","assets/gamer-P4d9q4tI.webp","assets/gym-CzDW47Wi.webp","assets/index-DL89CGxm.css","assets/index-DylRIgP1.js","assets/jump-DUAoaA5I.webp","assets/logo-CkQLH-PY.js","assets/money-kuz9iloO.webp","assets/phoneBackup-yIEsiz2R.js","assets/point-D7jijax8.webp","assets/profile-TMRWulJC.webp","assets/refresh-cw-cgeKNEkE.js","assets/side-BU_xNoyb.webp","assets/swipeClose-B3q_lEAO.js","assets/wave-CpPpY06O.webp","index.html"].map(file => new URL(file, scope).href));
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
