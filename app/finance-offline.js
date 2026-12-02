
const prefix = 'life-os-shell-';
const name = prefix + "e6c3122385980df2";
const scope = new URL(self.registration.scope);
const assets = new Set(["assets/Analytics-Dh-fQYVT.js","assets/CloudCopyPanel-DB_ZMeBQ.js","assets/CreditWorkspace-BycgPOP8.js","assets/CreditWorkspace-KeXQXe3h.css","assets/CsvImport-B1kPoNAx.js","assets/InstallGate-8iGbLgE3.js","assets/NutritionModule-Cq1ogTjo.js","assets/PhoneUpdate-J9tse7u0.js","assets/RecurringPayments-Bo_U29IA.js","assets/TrainingModule-cYkVAwz-.js","assets/front-FDEYYZ8o.webp","assets/gamer-P4d9q4tI.webp","assets/gym-CzDW47Wi.webp","assets/index-C9GjfpIQ.js","assets/index-DafWpbCC.css","assets/jump-DUAoaA5I.webp","assets/logo-CkQLH-PY.js","assets/money-kuz9iloO.webp","assets/phoneBackup-C4CBUlWo.js","assets/point-D7jijax8.webp","assets/profile-TMRWulJC.webp","assets/refresh-cw-C--ki9Xd.js","assets/side-BU_xNoyb.webp","assets/wave-CpPpY06O.webp","index.html"].map(file => new URL(file, scope).href));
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
