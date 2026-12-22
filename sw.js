self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>new Response('مفيش إنترنت',{headers:{'content-type':'text/plain;charset=utf-8'}})))});
