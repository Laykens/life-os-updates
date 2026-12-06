
const prefix = 'life-os-shell-';
const name = prefix + "1cdf3da29d2d9c44";
const scope = new URL(self.registration.scope);
const assets = new Set(["assets/Analytics-DMjaydya.js","assets/CategoryManager-CxUaC4YS.js","assets/CloudCopyPanel-BfPj5zsj.js","assets/CreditWorkspace-CW8Qx4Wh.js","assets/CreditWorkspace-Dr3Qm3Li.css","assets/InstallGate-Dl963fT7.js","assets/MoneyCalendar-n9t2ABq8.js","assets/NutritionModule-cE5usJc4.js","assets/PhoneUpdate-DMm590fI.js","assets/RecurringPayments-B1A-1mVM.js","assets/StatementImport-bMA-8c0S.js","assets/Tour-BVCirs9Z.js","assets/TrainingModule-B1YoXyP5.js","assets/cloudCopyTransport-CU5ux0U7.js","assets/demoFinance-BiKJfRSZ.js","assets/front-FDEYYZ8o.webp","assets/gamer-P4d9q4tI.webp","assets/gym-CzDW47Wi.webp","assets/index-C4t7RgUU.js","assets/index-DL89CGxm.css","assets/jump-DUAoaA5I.webp","assets/logo-CkQLH-PY.js","assets/money-kuz9iloO.webp","assets/phoneBackup-Cvjn3ijN.js","assets/point-D7jijax8.webp","assets/profile-TMRWulJC.webp","assets/refresh-cw-DxLUShYa.js","assets/side-BU_xNoyb.webp","assets/swipeClose-XevBmoMD.js","assets/wave-CpPpY06O.webp","index.html"].map(file => new URL(file, scope).href));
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
