// فقط پوسته برنامه ذخیره می‌شود؛ قیمت‌ها هرگز از حافظه خوانده نمی‌شوند.
self.addEventListener("fetch",e=>{
  if(e.request.method!="GET"||new URL(e.request.url).origin!=location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open("shell").then(x=>x.put(e.request,c))}return r})
    .catch(()=>caches.match(e.request).then(r=>r||Response.error())));
});
