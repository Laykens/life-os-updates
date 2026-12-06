
const prefix = 'life-os-shell-';
const name = prefix + "157240cffc9fd6c7";
const scope = new URL(self.registration.scope);
const assets = new Set(["assets/Analytics-BARScV7C.js","assets/CategoryManager-DA5ZSFe8.js","assets/CloudCopyPanel-DO81RuMB.js","assets/CreditWorkspace-BwGUgdLE.css","assets/CreditWorkspace-Bxryj9l9.js","assets/InstallGate-DqmDEJZL.js","assets/MoneyCalendar-gcHKbb1q.js","assets/NutritionModule-D7-LUwC0.js","assets/PhoneUpdate-DM_tkKNm.js","assets/RecurringPayments-CmsKItka.js","assets/StatementImport-BIUKiHeC.js","assets/Tour-DdExtztB.js","assets/TrainingModule-CwA9iKEu.js","assets/cloudCopyTransport-j2MBe7vY.js","assets/demoFinance-CgXLYmuY.js","assets/front-FDEYYZ8o.webp","assets/gamer-P4d9q4tI.webp","assets/gym-CzDW47Wi.webp","assets/index-C3WYjn0I.js","assets/index-DL89CGxm.css","assets/jump-DUAoaA5I.webp","assets/logo-CkQLH-PY.js","assets/money-kuz9iloO.webp","assets/phoneBackup-D4DPTFen.js","assets/point-D7jijax8.webp","assets/profile-TMRWulJC.webp","assets/refresh-cw-6WV-VI2H.js","assets/side-BU_xNoyb.webp","assets/swipeClose-CKLhNsiu.js","assets/wave-CpPpY06O.webp","index.html"].map(file => new URL(file, scope).href));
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
