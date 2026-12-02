
const prefix = 'life-os-shell-';
const name = prefix + "3f6b0a113e39f2f1";
const scope = new URL(self.registration.scope);
const assets = new Set(["assets/Analytics-BlbV4tBa.js","assets/CloudCopyPanel-C9X0Mb12.js","assets/CreditWorkspace-FsYSiIy5.css","assets/CreditWorkspace-Spq4MFpe.js","assets/CsvImport-much0U2c.js","assets/InstallGate-BDPF-Fpr.js","assets/NutritionModule-C6BKXFwc.js","assets/PhoneUpdate-iZkR4woL.js","assets/RecurringPayments-Co8BY1sK.js","assets/TrainingModule-ChgQ0wrN.js","assets/demoFinance-D0EGHQyb.js","assets/front-FDEYYZ8o.webp","assets/gamer-P4d9q4tI.webp","assets/gym-CzDW47Wi.webp","assets/index-DafWpbCC.css","assets/index-vNnzGR3o.js","assets/jump-DUAoaA5I.webp","assets/logo-CkQLH-PY.js","assets/money-kuz9iloO.webp","assets/phoneBackup-CRl3-BjQ.js","assets/point-D7jijax8.webp","assets/profile-TMRWulJC.webp","assets/refresh-cw-CkYcjcor.js","assets/side-BU_xNoyb.webp","assets/wave-CpPpY06O.webp","index.html"].map(file => new URL(file, scope).href));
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
