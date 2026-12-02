
const prefix = 'life-os-shell-';
const name = prefix + "4b88ccd532da19da";
const scope = new URL(self.registration.scope);
const assets = new Set(["assets/Analytics-CJ25_Ii5.js","assets/CloudCopyPanel-BzqE7Jc3.js","assets/CreditWorkspace-Bdp4SCur.css","assets/CreditWorkspace-BernrXRN.js","assets/CsvImport-B0yZTLz3.js","assets/InstallGate-Chm6Z0q4.js","assets/NutritionModule-D416RYi6.js","assets/PhoneUpdate-hghheNtW.js","assets/RecurringPayments-BPLbjaJC.js","assets/TrainingModule-6WYCWL59.js","assets/demoFinance-UbCVf4DT.js","assets/front-FDEYYZ8o.webp","assets/gamer-P4d9q4tI.webp","assets/gym-CzDW47Wi.webp","assets/index-CDgzVs2S.css","assets/index-DEh265jU.js","assets/jump-DUAoaA5I.webp","assets/logo-CkQLH-PY.js","assets/money-kuz9iloO.webp","assets/phoneBackup-D24xvlyH.js","assets/point-D7jijax8.webp","assets/profile-TMRWulJC.webp","assets/refresh-cw-CcOPSURD.js","assets/side-BU_xNoyb.webp","assets/swipeClose-uY9_-Yx6.js","assets/wave-CpPpY06O.webp","index.html"].map(file => new URL(file, scope).href));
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
