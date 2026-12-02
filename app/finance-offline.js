
const prefix = 'life-os-shell-';
const name = prefix + "35692c825c8ba9b9";
const scope = new URL(self.registration.scope);
const assets = new Set(["assets/Analytics-BJtKDw1c.js","assets/CloudCopyPanel-k_yFqMDp.js","assets/CreditWorkspace-BPFZgwgR.js","assets/CreditWorkspace-fdS6nNqo.css","assets/InstallGate-i8zKnvvw.js","assets/NutritionModule-w5jecyok.js","assets/PhoneUpdate-C5lbCLFl.js","assets/RecurringPayments-BSdceP1c.js","assets/StatementImport-DQ1TqQbd.js","assets/TrainingModule-DbjRkK8s.js","assets/cloudCopyTransport-3zQQRqpH.js","assets/demoFinance-DCoot8iR.js","assets/front-FDEYYZ8o.webp","assets/gamer-P4d9q4tI.webp","assets/gym-CzDW47Wi.webp","assets/index-CosnfaPb.js","assets/index-DL89CGxm.css","assets/jump-DUAoaA5I.webp","assets/logo-CkQLH-PY.js","assets/money-kuz9iloO.webp","assets/phoneBackup-DqmYGkcO.js","assets/point-D7jijax8.webp","assets/profile-TMRWulJC.webp","assets/refresh-cw-DANzurMc.js","assets/side-BU_xNoyb.webp","assets/swipeClose-B3q_lEAO.js","assets/wave-CpPpY06O.webp","index.html"].map(file => new URL(file, scope).href));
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
