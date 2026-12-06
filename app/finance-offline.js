
const prefix = 'life-os-shell-';
const name = prefix + "8b9b91a841dfa718";
const scope = new URL(self.registration.scope);
const assets = new Set(["assets/Analytics-CCF8FyOA.js","assets/CategoryManager-B8JrbLHj.js","assets/CloudCopyPanel-C1h3J82-.js","assets/CreditWorkspace-D1vA_Ywi.js","assets/CreditWorkspace-Dr3Qm3Li.css","assets/InstallGate-BomwVAVY.js","assets/MoneyCalendar-Btk_w9JQ.js","assets/NutritionModule-BIrbfEuP.js","assets/PhoneUpdate-C_UM_G8a.js","assets/RecurringPayments-DCCe8MVF.js","assets/StatementImport-F_degw1j.js","assets/Tour-Cb53sSa_.js","assets/TrainingModule-DQ9tMvXb.js","assets/cloudCopyTransport-CKtGj-u7.js","assets/demoFinance-C6jiFFEX.js","assets/front-FDEYYZ8o.webp","assets/gamer-P4d9q4tI.webp","assets/gym-CzDW47Wi.webp","assets/index-DL89CGxm.css","assets/index-p4dXU022.js","assets/jump-DUAoaA5I.webp","assets/logo-CkQLH-PY.js","assets/money-kuz9iloO.webp","assets/phoneBackup-BxxtN-VS.js","assets/point-D7jijax8.webp","assets/profile-TMRWulJC.webp","assets/refresh-cw-BGera1wd.js","assets/side-BU_xNoyb.webp","assets/swipeClose-XevBmoMD.js","assets/wave-CpPpY06O.webp","index.html"].map(file => new URL(file, scope).href));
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
