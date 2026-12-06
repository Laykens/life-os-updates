
const prefix = 'life-os-shell-';
const name = prefix + "a06f9e5c64ed04cf";
const scope = new URL(self.registration.scope);
const assets = new Set(["assets/Analytics-B45UkIZe.js","assets/CategoryManager-oFcxhBwx.js","assets/CloudCopyPanel-BIbC_Npa.js","assets/CreditWorkspace-B7lA2RAO.css","assets/CreditWorkspace-OPllPWcD.js","assets/InstallGate-Bsm5exMS.js","assets/MoneyCalendar-b5aeh5nD.js","assets/NutritionModule-CxmtXiJs.js","assets/PhoneUpdate-xoNVvsqQ.js","assets/RecurringPayments-VMSaBl3Q.js","assets/StatementImport-D0R0n9wN.js","assets/Tour-gUgScSNW.js","assets/TrainingModule-XFKIlWyJ.js","assets/cloudCopyTransport-OAR0KsHd.js","assets/demoFinance-CmIhBTde.js","assets/front-FDEYYZ8o.webp","assets/gamer-P4d9q4tI.webp","assets/gym-CzDW47Wi.webp","assets/index-DL89CGxm.css","assets/index-TkSek2bE.js","assets/jump-DUAoaA5I.webp","assets/logo-CkQLH-PY.js","assets/money-kuz9iloO.webp","assets/phoneBackup-BkCn_glX.js","assets/point-D7jijax8.webp","assets/profile-TMRWulJC.webp","assets/refresh-cw-z7rM_b61.js","assets/side-BU_xNoyb.webp","assets/swipeClose-XevBmoMD.js","assets/wave-CpPpY06O.webp","index.html"].map(file => new URL(file, scope).href));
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
