const name="giuseppe-l1-v3-"+self.registration.scope
const assets=['./','index.html','stile.css','avventura.js','arte/copertina.webp',...['Giuseppe','GiuseppePastore','Giacobbe','Ruben','Giuda'].map(n=>'arte/personaggi/'+n+'.webp'),'font/cinzel.ttf','font/nunito.ttf','audio/pascolo.mp3','audio/sogno.mp3',...Array.from({length:17},(_,i)=>'audio/v'+i+'.mp3')]
// i modelli riggati elencati in modelli/riggati/elenco.json (facoltativi) entrano anche loro nella cache
const riggati=()=>fetch('modelli/riggati/elenco.json',{cache:'no-cache'}).then(r=>r.ok?r.json():[]).then(l=>Array.isArray(l)?l.map(x=>'modelli/riggati/'+x.file):[]).catch(()=>[])
self.oninstall=e=>e.waitUntil(Promise.all([caches.open(name),riggati()]).then(([c,m])=>c.addAll([...assets,'modelli/riggati/elenco.json',...m])).then(()=>self.skipWaiting()))
// elimina le cache delle versioni precedenti di questo modulo (solo quelle con lo stesso ambito)
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('giuseppe-l1-')&&n.endsWith(self.registration.scope)&&n!==name).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))
self.onfetch=e=>{
 if(!e.request.url.startsWith(self.registration.scope)||e.request.method!='GET')return
 e.respondWith((async()=>{
  const r=await (await caches.open(name)).match(e.request)
  if(!r)return fetch(e.request)
  const range=e.request.headers.get('Range')?.match(/^bytes=(\d+)-(\d*)$/)
  if(!range)return r
  let blob=await r.blob(),s=+range[1],t=Math.min(blob.size-1,range[2]?+range[2]:blob.size-1)
  if(t<s)return new Response(null,{status:416})
  return new Response(blob.slice(s,t+1),{status:206,headers:{'Content-Range':'bytes '+s+'-'+t+'/'+blob.size,'Content-Length':String(t-s+1),'Content-Type':blob.type,'Accept-Ranges':'bytes'}})
 })())
}
