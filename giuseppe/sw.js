const name="giuseppe-l1-7e0f69cc2b-"+self.registration.scope
const assets=['./','index.html','stile.css','avventura.js','arte/copertina.webp','arte/valle.webp','Cast3D/Giuseppe.glb','Cast3D/Giacobbe.glb','Cast3D/Ruben.glb','Cast3D/Giuda.glb',...['Giuseppe','GiuseppePastore','Giacobbe','Ruben','Giuda'].map(n=>'arte/personaggi/'+n+'.webp'),'font/cinzel.ttf','font/nunito.ttf','audio/pascolo.mp3','audio/sogno.mp3','audio/quiete.mp3','audio/solenne.mp3',...['prato','prato_n','terra','terra_n','nuvole'].map(n=>'arte/tex/'+n+'.webp'),...['vento','fuoco','cascata','passo0','passo1','passo2','passo3','salto','schiva','scatto','tonfo','fruscio','corda-62','corda-65','corda-69','corda-72'].map(n=>'audio/fx/'+n+'.mp3'),...Array.from({length:17},(_,i)=>'audio/v'+i+'.mp3')]
// no-cache: chiede sempre al sito se il file è cambiato, così una versione nuova non può contenere file vecchi; quelli uguali non si riscaricano
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(assets.map(u=>new Request(u,{cache:'no-cache'})))).then(()=>self.skipWaiting()))
// elimina le cache delle versioni precedenti di questo modulo (solo quelle con lo stesso ambito)
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('giuseppe-l1-')&&n.endsWith(self.registration.scope)&&n!==name).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))
self.onfetch=e=>{
 if(!e.request.url.startsWith(self.registration.scope)||e.request.method!='GET')return
 e.respondWith((async()=>{
  const r=await (await caches.open(name)).match(e.request,{ignoreVary:true,ignoreSearch:e.request.mode==='navigate'}) // font e panorama chiedono con Origin: senza questa opzione offline non si trovavano
  if(!r)return fetch(e.request)
  const range=e.request.headers.get('Range')?.match(/^bytes=(\d+)-(\d*)$/)
  if(!range)return r
  let blob=await r.blob(),s=+range[1],t=Math.min(blob.size-1,range[2]?+range[2]:blob.size-1)
  if(t<s)return new Response(null,{status:416})
  return new Response(blob.slice(s,t+1),{status:206,headers:{'Content-Range':'bytes '+s+'-'+t+'/'+blob.size,'Content-Length':String(t-s+1),'Content-Type':blob.type,'Accept-Ranges':'bytes'}})
 })())
}
