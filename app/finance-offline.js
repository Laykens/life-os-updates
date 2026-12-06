
const prefix = 'life-os-shell-';
const name = prefix + "40d51be2116429b4";
const scope = new URL(self.registration.scope);
const assets = new Set(["assets/Analytics-Bjy0oJSR.js","assets/CategoryManager-bZmh_eW5.js","assets/CloudCopyPanel-BMoCYjJx.js","assets/CreditWorkspace-BwGUgdLE.css","assets/CreditWorkspace-Dk9jx5wL.js","assets/InstallGate-Bs-f_cyp.js","assets/MoneyCalendar-DIcpl3o7.js","assets/NutritionModule-v9ajSn_I.js","assets/PhoneUpdate-CYDm5K0y.js","assets/RecurringPayments-Bm3dE-Mj.js","assets/StatementImport-CEFVfobw.js","assets/Tour-NfdbNusR.js","assets/TrainingModule-B2rBUYDH.js","assets/cloudCopyTransport-C_uzTvHs.js","assets/demoFinance-BRpCUJKr.js","assets/front-FDEYYZ8o.webp","assets/gamer-P4d9q4tI.webp","assets/gym-CzDW47Wi.webp","assets/index-BriPYB2m.js","assets/index-DL89CGxm.css","assets/jump-DUAoaA5I.webp","assets/logo-CkQLH-PY.js","assets/money-kuz9iloO.webp","assets/phoneBackup-BuI18JRQ.js","assets/point-D7jijax8.webp","assets/profile-TMRWulJC.webp","assets/refresh-cw-DM-ypi9U.js","assets/side-BU_xNoyb.webp","assets/swipeClose-CIHctJXQ.js","assets/swipeRow-BUPrsbi9.js","assets/wave-CpPpY06O.webp","index.html"].map(file => new URL(file, scope).href));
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
