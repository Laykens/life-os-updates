
const prefix = 'life-os-shell-';
const name = prefix + "472372ceef64c42d";
const scope = new URL(self.registration.scope);
const assets = new Set(["assets/Analytics-Dk9ot9Au.js","assets/CloudCopyPanel-jIa7bMEN.js","assets/CreditWorkspace-CppXEq8C.js","assets/CreditWorkspace-FsYSiIy5.css","assets/CsvImport-oFQOGHSt.js","assets/InstallGate-BMGIAGcy.js","assets/NutritionModule-CdpfAQ6m.js","assets/PhoneUpdate-PwWLfA5r.js","assets/RecurringPayments-BMznM5KZ.js","assets/TrainingModule-CFeYH8r4.js","assets/demoFinance-DPPElQsX.js","assets/front-FDEYYZ8o.webp","assets/gamer-P4d9q4tI.webp","assets/gym-CzDW47Wi.webp","assets/index-BKJMMu8j.js","assets/index-DafWpbCC.css","assets/jump-DUAoaA5I.webp","assets/logo-CkQLH-PY.js","assets/money-kuz9iloO.webp","assets/phoneBackup-BTKZ9zEs.js","assets/point-D7jijax8.webp","assets/profile-TMRWulJC.webp","assets/refresh-cw-DhX4Motx.js","assets/side-BU_xNoyb.webp","assets/viewportGap-DnMz8nS-.js","assets/wave-CpPpY06O.webp","index.html"].map(file => new URL(file, scope).href));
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
