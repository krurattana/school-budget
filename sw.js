// เก็บเฉพาะตัวแอป (หน้าเว็บ ไอคอน และไลบรารี) ไว้ในเครื่อง ไม่เก็บข้อมูลงบประมาณ
const C='budget-app-v1',SHELL=['./','manifest.webmanifest','logo.png','icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('budget-app-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
// หน้าเว็บ: เอาเวอร์ชันใหม่จากเน็ตก่อนเสมอ ถ้าไม่มีเน็ตจึงใช้ที่เก็บไว้
if(r.mode==='navigate'){if(!u.href.startsWith(self.registration.scope))return;e.respondWith(fetch(u.href,{cache:'no-cache',credentials:'same-origin'}).then(s=>{if(s.ok){const k=s.clone();e.waitUntil(caches.open(C).then(c=>c.put('./',k)))}return s}).catch(()=>caches.match('./')));return}
const own=u.origin===location.origin&&/\.(png|webmanifest)$/.test(u.pathname),lib=u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/')||u.hostname==='fonts.gstatic.com'||u.hostname==='fonts.googleapis.com';
if(own||lib)e.respondWith(caches.match(r).then(m=>m||fetch(r).then(s=>{if(s.ok||s.type==='opaque'){const k=s.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,k)))}return s})))});
