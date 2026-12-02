
const prefix = 'life-os-shell-';
const name = prefix + "662f80f8a69a7493";
const scope = new URL(self.registration.scope);
const assets = new Set(["assets/Analytics-BVWwLGDA.js","assets/CloudCopyPanel-C5x06l1B.js","assets/CreditWorkspace-CtZei3ab.js","assets/CreditWorkspace-PgAZrFN9.css","assets/InstallGate-DbOiL0cx.js","assets/NutritionModule-hpfDpM0G.js","assets/PhoneUpdate-leaPZUEY.js","assets/RecurringPayments-C4ZjPsk2.js","assets/StatementImport-C9cXIXmT.js","assets/TrainingModule-BuB4XSxU.js","assets/demoFinance-DRpnweej.js","assets/front-FDEYYZ8o.webp","assets/gamer-P4d9q4tI.webp","assets/gym-CzDW47Wi.webp","assets/index-DC7gHnvj.js","assets/index-DL89CGxm.css","assets/jump-DUAoaA5I.webp","assets/logo-CkQLH-PY.js","assets/money-kuz9iloO.webp","assets/phoneBackup-BtbRp4dk.js","assets/point-D7jijax8.webp","assets/profile-TMRWulJC.webp","assets/refresh-cw-D_R5LEXw.js","assets/side-BU_xNoyb.webp","assets/swipeClose-D7ha1Dn3.js","assets/wave-CpPpY06O.webp","index.html"].map(file => new URL(file, scope).href));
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
