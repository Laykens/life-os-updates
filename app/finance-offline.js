
const prefix = 'life-os-shell-';
const name = prefix + "42ddb51ef44ba72a";
const scope = new URL(self.registration.scope);
const assets = new Set(["assets/Analytics-CXN8wXW-.js","assets/CategoryManager-CFsQDAqD.js","assets/CloudCopyPanel-DfUFD_ev.js","assets/CreditWorkspace-BwGUgdLE.css","assets/CreditWorkspace-D3o-3cLo.js","assets/InstallGate-CVe-I4-t.js","assets/MoneyCalendar-BmkybPrn.js","assets/NutritionModule-Dj9ENwcd.js","assets/PhoneUpdate-BEzmh6G6.js","assets/RecurringPayments-tBB-7-hb.js","assets/StatementImport-ByMQUcyi.js","assets/Tour-gPkA-GYV.js","assets/TrainingModule-BXASeEyY.js","assets/cloudCopyTransport-D6HnyqFy.js","assets/demoFinance-V4raedc9.js","assets/front-FDEYYZ8o.webp","assets/gamer-P4d9q4tI.webp","assets/gym-CzDW47Wi.webp","assets/index-DL89CGxm.css","assets/index-SXJPM0fM.js","assets/jump-DUAoaA5I.webp","assets/logo-CkQLH-PY.js","assets/money-kuz9iloO.webp","assets/phoneBackup-CpKqdtfo.js","assets/point-D7jijax8.webp","assets/profile-TMRWulJC.webp","assets/refresh-cw-BHlhkqAE.js","assets/side-BU_xNoyb.webp","assets/swipeClose-D1F2qY5T.js","assets/swipeRow-DO-I_sMK.js","assets/wave-CpPpY06O.webp","index.html"].map(file => new URL(file, scope).href));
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
