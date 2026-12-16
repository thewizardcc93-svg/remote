var C="nexvision-v1";
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(["./","index.html","manifest.json","icon-180.png","icon-192.png"])["catch"](function(){})}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){if(k!==C)return caches.delete(k)}))}));self.clients.claim()});
self.addEventListener("fetch",function(e){
  var u=e.request.url;
  // Nur den App-Rahmen cachen; IPTV-Anfragen und Streams immer live aus dem Netz
  if(/player_api\.php|\/live\/|\/movie\/|\/series\/|\.m3u8|\.ts|\.mp4|\.mkv/.test(u))return;
  if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request).then(function(resp){var cp=resp.clone();caches.open(C).then(function(c){c.put(e.request,cp)["catch"](function(){})});return resp})["catch"](function(){return r})}))
});
