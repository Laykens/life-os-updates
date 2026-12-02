
const prefix = 'life-os-shell-';
const name = prefix + "b8b7886047c7c6ed";
const scope = new URL(self.registration.scope);
const assets = new Set(["assets/Analytics-Bgzj3ZSA.js","assets/CloudCopyPanel-CI4YMPNG.js","assets/CreditWorkspace-BYYSrydV.css","assets/CreditWorkspace-xA-pK_bp.js","assets/CsvImport-04KzYU0_.js","assets/InstallGate-BpZmgfEl.js","assets/NutritionModule-rAk8RiPd.js","assets/PhoneUpdate-JvwglTfe.js","assets/RecurringPayments-Sdk_sJbe.js","assets/TrainingModule-BlvVr7TY.js","assets/demoFinance-CywL9TDC.js","assets/front-FDEYYZ8o.webp","assets/gamer-P4d9q4tI.webp","assets/gym-CzDW47Wi.webp","assets/index-DafWpbCC.css","assets/index-l9LRwo19.js","assets/jump-DUAoaA5I.webp","assets/logo-CkQLH-PY.js","assets/money-kuz9iloO.webp","assets/phoneBackup-4Jy0hAtk.js","assets/point-D7jijax8.webp","assets/profile-TMRWulJC.webp","assets/refresh-cw-7fpRI6OC.js","assets/side-BU_xNoyb.webp","assets/wave-CpPpY06O.webp","index.html"].map(file => new URL(file, scope).href));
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
