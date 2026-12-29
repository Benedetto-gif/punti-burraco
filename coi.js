/* Fa funzionare il motore di lettura con più processori anche su un sito che non permette di scegliere le intestazioni
   (GitHub Pages): un piccolo «service worker» aggiunge le due intestazioni che isolano la pagina.
   Se il telefono non lo permette, l'app funziona lo stesso, con un processore solo. */
if(typeof window==='undefined'){
  self.addEventListener('install',()=>self.skipWaiting());
  self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
  self.addEventListener('fetch',e=>{const r=e.request;if(r.cache==='only-if-cached'&&r.mode!=='same-origin')return;
    e.respondWith(fetch(r).then(res=>{if(res.status===0)return res;const h=new Headers(res.headers);
      h.set('Cross-Origin-Opener-Policy','same-origin');h.set('Cross-Origin-Embedder-Policy','require-corp');h.set('Cross-Origin-Resource-Policy','cross-origin');
      return new Response(res.body,{status:res.status,statusText:res.statusText,headers:h})}).catch(()=>fetch(r)))});
}else if(!window.crossOriginIsolated&&window.isSecureContext&&navigator.serviceWorker){
  navigator.serviceWorker.register(document.currentScript.src).then(reg=>{
    // una sola ricarica, poi basta (così non può mai ripetersi all'infinito)
    if(!sessionStorage.getItem('coi-ricarica')&&(reg.active||reg.installing)){sessionStorage.setItem('coi-ricarica','1');
      const go=()=>location.reload();if(reg.active&&navigator.serviceWorker.controller==null)go();else navigator.serviceWorker.addEventListener('controllerchange',go,{once:true})}
  }).catch(()=>{});
}
