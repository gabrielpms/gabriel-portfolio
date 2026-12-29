// NODE_PATH=$(npm root -g) node exportar.js <pasta de saída>
// Gera tela.png (1125x2504; o WebP publicado sai dela, qualidade 90) e componente.png (468x468, fundo transparente).
const {chromium}=require('playwright'),path=require('path');
(async()=>{
  const out=process.argv[2],b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
  const p=await b.newPage({viewport:{width:1125,height:2504}});
  const url='file://'+path.join(__dirname,'biometria.html');
  await p.goto(url);await p.locator('.tela').evaluate(i=>i.decode());
  await p.screenshot({path:`${out}/tela.png`});
  await p.goto(url+'?solo');
  await p.screenshot({path:`${out}/componente.png`,omitBackground:true,clip:{x:328,y:1018,width:468,height:468}});
  await b.close();
})();
