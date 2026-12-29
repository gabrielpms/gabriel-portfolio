/* Exporta o vídeo. Uso (na pasta do protótipo):
   NODE_PATH=$(npm root -g) node exportar.js <pasta-temporaria> [pt|en] [subquadros=8] [processos=4] [inicio=0] [fim=126.5]
   Gera os quadros em JPEG; a montagem com ffmpeg está no design.md. */
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const [out,lang='pt',mb='8',np='4',a='0',b='126.5']=process.argv.slice(2),root=path.resolve(__dirname,'../../../..'),FPS=30;
const M={'.html':'text/html','.js':'text/javascript','.woff2':'font/woff2','.webp':'image/webp'};
fs.mkdirSync(out,{recursive:true});
const srv=http.createServer((q,r)=>{const f=path.join(root,path.normalize(decodeURIComponent(q.url.split('?')[0])));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':M[path.extname(f)]||'application/octet-stream'});r.end(d)})});
srv.listen(0,'127.0.0.1',async()=>{const url=`http://127.0.0.1:${srv.address().port}/${path.relative(root,__dirname).split(path.sep).join('/')}/index.html?rec=1&lang=${lang}`;
 let next=Math.round(+a*FPS);const end=Math.round(+b*FPS),t0=Date.now();let done=0;
 await Promise.all(Array.from({length:+np},async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.goto(url);await p.evaluate(()=>window.ready);
  while(next<end){const i=next++,f=path.join(out,`f${String(i).padStart(5,'0')}.jpg`);if(fs.existsSync(f))continue;const u=await p.evaluate(([s,n])=>{seek(s,n);return film.toDataURL('image/jpeg',.96)},[i/FPS,+mb]);fs.writeFileSync(f,Buffer.from(u.slice(u.indexOf(',')+1),'base64'));if(++done%150===0)console.log(done,'quadros',((Date.now()-t0)/1000).toFixed(0)+'s')}
  await br.close()}));console.log('fim',done,((Date.now()-t0)/1000).toFixed(0)+'s');srv.close()});
