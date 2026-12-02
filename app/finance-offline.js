
const prefix = 'life-os-shell-';
const name = prefix + "874d47e20ab858b2";
const scope = new URL(self.registration.scope);
const assets = new Set(["assets/Analytics-Bc2ND-Vy.js","assets/CloudCopyPanel-BxfRnU4U.js","assets/CreditWorkspace-C3F8yzCl.css","assets/CreditWorkspace-GbZ_HGOL.js","assets/CsvImport-FPJ7NUB0.js","assets/InstallGate-SG5qOuk9.js","assets/NutritionModule-Dkgyam8f.js","assets/PhoneUpdate-NDGGxU6K.js","assets/RecurringPayments-DeBCjg6y.js","assets/TrainingModule-XDBkMHqv.js","assets/demoFinance-DeZBsclH.js","assets/front-FDEYYZ8o.webp","assets/gamer-P4d9q4tI.webp","assets/gym-CzDW47Wi.webp","assets/index-Cbke9emD.js","assets/index-DafWpbCC.css","assets/jump-DUAoaA5I.webp","assets/logo-CkQLH-PY.js","assets/money-kuz9iloO.webp","assets/phoneBackup-C6VZXcff.js","assets/point-D7jijax8.webp","assets/profile-TMRWulJC.webp","assets/refresh-cw-CEWAU0cU.js","assets/side-BU_xNoyb.webp","assets/wave-CpPpY06O.webp","index.html"].map(file => new URL(file, scope).href));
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
