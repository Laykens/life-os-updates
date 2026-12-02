
const prefix = 'life-os-shell-';
const name = prefix + "e5f6453e564c2a0c";
const scope = new URL(self.registration.scope);
const assets = new Set(["assets/Analytics-BKBv3r7Q.js","assets/CloudCopyPanel-BEdjgIct.js","assets/CreditWorkspace-CSarrbD8.css","assets/CreditWorkspace-CcqhhkC0.js","assets/InstallGate-UzJVwhn-.js","assets/NutritionModule-CyA7Oc3S.js","assets/PhoneUpdate-B_AvVe18.js","assets/RecurringPayments-Bq9i9Vh6.js","assets/StatementImport-CvZ0GCG0.js","assets/TrainingModule-Ck9_CEsB.js","assets/demoFinance-DXCIhxU-.js","assets/front-FDEYYZ8o.webp","assets/gamer-P4d9q4tI.webp","assets/gym-CzDW47Wi.webp","assets/index-DL89CGxm.css","assets/index-DNr1x1gM.js","assets/jump-DUAoaA5I.webp","assets/logo-CkQLH-PY.js","assets/money-kuz9iloO.webp","assets/phoneBackup-B6b2wJ7i.js","assets/point-D7jijax8.webp","assets/profile-TMRWulJC.webp","assets/refresh-cw-D2VuO-6o.js","assets/side-BU_xNoyb.webp","assets/swipeClose-D7ha1Dn3.js","assets/wave-CpPpY06O.webp","index.html"].map(file => new URL(file, scope).href));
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
