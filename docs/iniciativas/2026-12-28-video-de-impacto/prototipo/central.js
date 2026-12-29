/* O carro que se antecipa: a parte da Volkswagen na cena 7.
   frameVW() vale de VWA a VWB no tempo do filme. Antes, o relógio é o da negociação; depois, é o da quarta versão (menos VWSH).
   A central é um painel curvo com uma camada por função. Da imagem vêm só as fotos (carro, retratos, moeda) e os ícones da barra;
   o resto é desenhado aqui. A capa do disco, a música e o artista não entram: no lugar deles há um equalizador abstrato. */
"use strict";
const VWA=55.7,VWB=70.4,VWSH=7;
/* instantes, no tempo do filme */
const VT={say:55.8,sayOut:58.62,rise:56.3,near:58.42,scan:[58.95,59.72],name:59.55,car:59.78,trip:60.42,map:60.66,coins:60.92,pers:61.12,mus:61.3,bar:61.46,count:[61.45,62.25],lift:62.72,hi:63.2,card:63.42,ask:63.58,press:65.56,ok:65.66,back:66.2,sign:66.4,signOut:69.08,grow:68.95};
const VC={or:[255,148,51],bl:[62,150,255],ice:[196,232,255],sky:"#48BDF5",vw:"#2D6FD2",txt:"#F4F8FB",dim:"#A9B6BF"};
let VQ=null;/* {T,k}: quanto do relógio já passou para o de depois */
const vph=v=>(VQ.T-NSH)*v-VQ.k*(VWSH*v-Math.round(VWSH*v));
const fade=(T,a,b,c,d)=>ss(T,a,b)*(1-ss(T,c,d));

/* ---------- painel curvo e câmera ---------- */
const DR=3300,DWD=2620,DHT=1216;
const dash=(x,y,n=0)=>{const a=(x-1310)/DR;return[Math.sin(a)*(DR-n),608-y,-DR+Math.cos(a)*(DR-n)]};
/* poses: ponto do painel que fica no centro (fx,fy), escala, giro e onde esse ponto cai na tela */
const VK=[[56.3,57.9,{fx:1310,fy:600,s:.66,yaw:0,pitch:-.30,cx:960,cy:905}],
 [VT.near,59.22,{fx:300,fy:236,s:2.05,yaw:-.16,pitch:-.05,cx:800,cy:560}],
 [59.62,60.5,{fx:380,fy:520,s:1.18,yaw:-.10,pitch:-.06,cx:610,cy:560}],
 [60.42,61.45,{fx:1290,fy:570,s:.98,yaw:.05,pitch:-.06,cx:960,cy:585}],
 [61.35,62.5,{fx:1720,fy:570,s:.93,yaw:.13,pitch:-.05,cx:960,cy:585}],
 [62.5,63.5,{fx:1310,fy:600,s:.70,yaw:0,pitch:-.10,cx:960,cy:600}],
 [66.2,67.0,{fx:1310,fy:600,s:.66,yaw:0,pitch:-.30,cx:960,cy:884}],
 [68.85,70.0,{fx:1639,fy:470,s:3.1,yaw:.02,pitch:-.62,cx:1425,cy:600}]];
function vPose(T){const p={...VK[0][2],cy:1720};VK.forEach(([a,b,k],i)=>{const e=IO(T,a,b);if(e<=0)return;for(const q in k)p[q]=q==="s"?xlerp(p[q],k[q],e):lerp(p[q],k[q],e)});
 /* a câmera nunca para de todo */p.s*=1+.012*drift(T*.8,4)+.045*L(T,59.0,59.9)*(1-L(T,59.9,60.5));const pz=.05*L(T,66.9,68.85)*(1-ss(T,68.85,69.4));p.s*=1+pz;p.cy+=pz*336;p.yaw+=.018*drift(T*.9,2);p.pitch+=.012*drift(T*.8,7);p.cx+=8*drift(T,3);p.cy+=6*drift(T*1.1,5);return p}
function dashCam(T){const p=vPose(T),d=1200/p.s,q=dash(p.fx,p.fy),cp=Math.cos(p.pitch),sp=Math.sin(p.pitch);setCam({x:q[0]-d*Math.sin(p.yaw)*cp,y:q[1]+d*sp,z:q[2]-d*Math.cos(p.yaw)*cp,yaw:p.yaw,pitch:p.pitch,cx:p.cx,cy:p.cy,roll:.004*drift(T,8)})}

/* contorno arredondado em pontos de tela; f leva pixel local a mundo */
function rr(f,x,y,w,h,r){const o=[],add=(a,b)=>{const q=P(...f(a,b));if(q)o.push(q)},arcv=(cx,cy,a)=>{for(let i=0;i<=5;i++){const g=a+i/5*Math.PI/2;add(cx+Math.cos(g)*r,cy+Math.sin(g)*r)}},n=Math.max(2,Math.round(w/180));
 arcv(x+r,y+r,Math.PI);for(let i=1;i<n;i++)add(lerp(x+r,x+w-r,i/n),y);arcv(x+w-r,y+r,-Math.PI/2);arcv(x+w-r,y+h-r,0);for(let i=1;i<n;i++)add(lerp(x+w-r,x+r,i/n),y+h);arcv(x+r,y+h-r,Math.PI/2);return o}

/* ---------- camadas ---------- */
/* x,y,w,h no painel, escala da textura, instante de chegada e de onde vem: [avanço, dx, dy, giro] */
const PN={prof:{b:[35,90,615,960],q:1.7,t:58.3,f:[-260,-120,0,0]},trip:{b:[672,90,640,960],q:1.1,t:VT.trip,f:[820,120,-160,.10]},map:{b:[1326,90,626,640],q:1.25,t:VT.map,f:[-900,60,700,-.16]},coins:{b:[1968,90,620,475],q:1.1,t:VT.coins,f:[640,560,-260,.22]},pers:{b:[1968,582,620,143],q:1.1,t:VT.pers,f:[-500,620,0,0]},mus:{b:[1326,742,1262,308],q:1.05,t:VT.mus,f:[520,240,560,-.05]},bar:{b:[35,1067,2553,120],q:1,t:VT.bar,f:[-160,0,420,0]}};
const arrive=(p,T)=>ease((T-p.t)/.95),land0=(p,T)=>{const d=T-p.t-.42;return d<=0?0:Math.exp(-d*6)*Math.sin(d*19)};
function pfn(p,T){const e=arrive(p,T),q=1-e,[x,y,w,h]=p.b,r=p.f[3]*q,ca=Math.cos(r),sa=Math.sin(r),nz=p.f[0]*q+16*land0(p,T)+5*drift(T*1.1,x);return(lx,ly,n=0)=>{const a=lx-w/2,b=ly-h/2;return dash(x+w/2+a*ca-b*sa+p.f[1]*q,y+h/2+a*sa+b*ca+p.f[2]*q,nz+n)}}
const VS={};/* fundos prontos */
const VCV={},vcv=(k,w,h,q)=>{const c=VCV[k]||(VCV[k]=off(w*q,h*q));c.x.setTransform(1,0,0,1,0,0);c.x.globalAlpha=1;c.x.globalCompositeOperation="copy";if(VS[k])c.x.drawImage(VS[k],0,0);else c.x.clearRect(0,0,c.width,c.height);c.x.globalCompositeOperation="source-over";c.x.setTransform(q,0,0,q,0,0);return c};
const txt=(x,s,X0,Y0,sz,w=600,col=VC.txt,al="left")=>{nFont(x,sz,w);x.textAlign=al;x.fillStyle=col;x.fillText(s,X0,Y0);x.textAlign="left"};
const circ=(x,cx,cy,r,f,s,lw)=>{x.beginPath();x.arc(cx,cy,r,0,TAU);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw;x.stroke()}};
function glassRect(c,w,h,g,r=30){const x=c.x;x.beginPath();x.roundRect(0,0,w,h,r);x.clip();x.fillStyle=g;x.fillRect(0,0,w,h)}
Object.assign(ICN,{lock:'<path d="M6 11h12v8.5H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>',bell:'<path d="M5.5 16.5c1.4-1.4 1.6-3 1.6-5.4a4.9 4.9 0 0 1 9.8 0c0 2.4.2 4 1.6 5.4ZM10.3 19.5a2 2 0 0 0 3.4 0"/>',tick:'<path d="m5.5 12.6 4.2 4.2 8.8-9.4"/>',seat:'<path d="M8 3.5c-1.8 0-2.6 1.2-2.2 3l1.7 8.2c.3 1.4 1.2 2 2.5 2h6.5M7.6 20h9.4M9.6 11.5h5"/>',slid:'<path d="M3.5 7h9M16.5 7h4M3.5 12h3M10.5 12h10M3.5 17h9M16.5 17h4"/><circle cx="14.5" cy="7" r="1.9"/><circle cx="8.5" cy="12" r="1.9"/><circle cx="14.5" cy="17" r="1.9"/>',fan:'<circle cx="12" cy="12" r="1.5"/><path d="M12 10.4c-2.6-1.7-3-6.3.2-6.9 3-.4 3.3 3.2 1.2 6.7M13.6 12c1.7-2.6 6.3-3 6.9.2.4 3-3.2 3.3-6.7 1.2M12 13.6c2.6 1.7 3 6.3-.2 6.9-3 .4-3.3-3.2-1.2-6.7M10.4 12c-1.7 2.6-6.3 3-6.9-.2-.4-3 3.2-3.3 6.7-1.2"/>',nx:'<path d="M9 5l7 7-7 7"/>',skipn:'<path d="M6 5.5v13l9.5-6.5zM18.5 5.5v13"/>',skipp:'<path d="M18 5.5v13L8.5 12zM5.5 5.5v13"/>'});

/* rota no mapa: o mesmo desenho do caminho do mapa do ecossistema do BV, em miniatura */
const mpt=(x,y)=>[76+(x-383)/2117*470,206+(y-406)/1494*390];
const ROUTE=MAPP.map(p=>mpt(...p)),ROUTR=round(ROUTE,16);
const RLEN=(()=>{const l=[0];for(let i=1;i<ROUTR.length;i++)l.push(l[i-1]+Math.hypot(ROUTR[i][0]-ROUTR[i-1][0],ROUTR[i][1]-ROUTR[i-1][1]));return l})();
const onRoute=k=>{const d=cl(k)*RLEN[RLEN.length-1];let i=0;while(i<RLEN.length-2&&RLEN[i+1]<d)i++;const s=(d-RLEN[i])/((RLEN[i+1]-RLEN[i])||1),a=ROUTR[i],b=ROUTR[i+1];return[lerp(a[0],b[0],s),lerp(a[1],b[1],s),Math.atan2(b[1]-a[1],b[0]-a[0])]};
const drive=T=>.10*ss(T,61.2,62.0)+.075*Math.max(0,T-61.6)*ss(T,61.6,62.2);
const STV=[mpt(383,0)[0],mpt(1162,0)[0],mpt(1922,0)[0],mpt(2500,0)[0],mpt(780,0)[0],mpt(1540,0)[0]],STH=[406,727,1033,1462,1900].map(y=>mpt(0,y)[1]);

function vwInit(ims){const I=ims.vw,q0=PN.prof.q;TX.car=ims.nivus;
 const crop=(im,sx,sy,sw,sh,z)=>{const c=off(sw*z,sh*z);c.x.imageSmoothingQuality="high";c.x.drawImage(im,sx,sy,sw,sh,0,0,c.width,c.height);return c};
 VS.ric=crop(I,76,130,85,85,4);VS.cam=crop(ims.vcarro,56,565,142,142,2.4);VS.coin=crop(I,2335,306,197,197,2);
 const st=(k,fn)=>{const p=PN[k],c=off(p.b[2]*p.q,p.b[3]*p.q);c.x.scale(p.q,p.q);fn(c.x,p.b[2],p.b[3],c);VS[k]=c};
 st("prof",(x,w,h,c)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"#1C242B");g.addColorStop(1,"#0E1316");glassRect(c,w,h,g);x.fillStyle="rgba(255,255,255,.14)";x.fillRect(36,846,w-72,2);circ(x,74,904,28,"#fff");x.fillStyle="#141B20";for(const i of[0,1]){x.beginPath();x.roundRect(60,894+i*13,i?18:28,6,3);x.fill()}txt(x,"Quer agendar sua revisão?",122,898,32,600);txt(x,"Faltam 100km",122,936,28,500,VC.dim);icon(x,"nx",572,904,40,C.white,.9)});
 st("trip",(x,w,h,c)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,"#2E74C9");g.addColorStop(.4,"#0B4C8C");g.addColorStop(1,"#003463");glassRect(c,w,h,g);x.fillStyle="#fff";x.beginPath();x.roundRect(34,34,118,140,16);x.fill();txt(x,"FEV",93,76,28,600,"#3A444C","center");txt(x,"10",93,122,46,800,"#0B0F12","center");txt(x,"SEX",93,158,26,500,"#4F5A63","center");txt(x,"Trip Minas",184,92,54,700);txt(x,"Gerais",184,152,54,700)});
 st("map",(x,w,h,c)=>{glassRect(c,w,h,"#1D2225");const r=rng(17);x.fillStyle="rgba(255,255,255,.035)";/* quarteirões */const vx=[-20,...STV,w+20].sort((a,b)=>a-b),hy=[-30,60,130,...STH,h+30].sort((a,b)=>a-b);for(let i=0;i<vx.length-1;i++)for(let j=0;j<hy.length-1;j++){const a=vx[i]+9,b=hy[j]+9,W0=vx[i+1]-vx[i]-18,H0=hy[j+1]-hy[j]-18;let yy=b;while(yy<b+H0-6){const hh=Math.min(b+H0-yy,18+r()*34);let xx=a;while(xx<a+W0-6){const ww=Math.min(a+W0-xx,20+r()*46);if(r()<.82){x.globalAlpha=.5+r();x.fillRect(xx+2,yy+2,ww-4,hh-4)}xx+=ww}yy+=hh}}x.globalAlpha=1;
  x.lineCap="round";for(const[pass,wd,col]of[[0,15,"#14181A"],[1,10,"#3A4246"]]){x.strokeStyle=col;x.lineWidth=wd;for(const a of STV){x.beginPath();x.moveTo(a,0);x.lineTo(a,h);x.stroke()}for(const b of[60,130,...STH]){x.beginPath();x.moveTo(0,b);x.lineTo(w,b);x.stroke()}x.lineWidth=wd*1.3;x.beginPath();x.moveTo(-10,330);x.bezierCurveTo(200,250,360,560,w+10,430);x.stroke()}
  x.fillStyle="rgba(214,224,230,.62)";nFont(x,21,600);x.letterSpacing="1.5px";for(const[s,a,b]of[["VILA",436,318],["PRUDENTE",436,344],["JACARAIPE",436,520],["VILA STELA",92,452]]){const m=x.measureText(s).width;x.save();x.fillStyle="rgba(29,34,37,.85)";x.fillRect(a-8,b-22,m+14,30);x.restore();x.fillText(s,a,b)}
  const g=x.createLinearGradient(0,0,0,170);g.addColorStop(0,"rgba(18,22,24,.95)");g.addColorStop(1,"rgba(18,22,24,0)");x.fillStyle=g;x.fillRect(0,0,w,170);x.fillStyle="#3B4449";x.strokeStyle="rgba(255,255,255,.28)";x.lineWidth=2;x.beginPath();x.roundRect(30,30,390,80,20);x.fill();x.stroke();circ(x,74,66,13,null,"#fff",4);x.beginPath();x.moveTo(84,76);x.lineTo(94,86);x.lineWidth=4;x.strokeStyle="#fff";x.stroke();txt(x,"Buscar",118,82,34,500);x.fillStyle="#3B4449";x.beginPath();x.roundRect(516,30,80,80,20);x.fill();x.strokeStyle="rgba(255,255,255,.28)";x.lineWidth=2;x.stroke();x.fillStyle="#fff";x.beginPath();x.moveTo(576,48);x.lineTo(536,68);x.lineTo(555,73);x.lineTo(560,92);x.closePath();x.fill()});
 st("coins",(x,w,h,c)=>{glassRect(c,w,h,"#5B5048");for(const[a,b,r,col]of[[60,120,380,"0,130,140"],[0,470,360,"20,70,150"],[600,20,360,"0,66,104"],[600,460,420,"98,66,128"],[330,240,240,"110,92,80"]]){const g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,`rgba(${col},.95)`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(0,0,w,h)}x.fillStyle="rgba(8,14,20,.30)";x.fillRect(0,0,w,h);txt(x,"Você conectou sua conta a",34,66,38,600);txt(x,"um novo carro e ganhou:",34,112,38,600);txt(x,"VW COINS",38,392,32,500,"#E8EEF2")});
 st("pers",(x,w,h,c)=>{glassRect(c,w,h,"#12171A",26);txt(x,"Termine de personalizar seu",34,64,32,500);txt(x,"carro e ganhe mais pontos",34,106,32,500);icon(x,"nx",570,74,44,C.white,1)});
 st("mus",(x,w,h,c)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,"#123E46");g.addColorStop(.5,"#1D2630");g.addColorStop(1,"#4A2B22");glassRect(c,w,h,g)});
 {const p=PN.bar,c=off(2553,120);glassRect(c,2553,120,"#151A1C");VS.bar0=c;VS.bar=null;
  /* cada ícone da barra é um recorte; o fundo sai para o ícone acender sozinho */const ic=(cx,cy,w,h,lo=44)=>{const o=off(w,h);o.x.drawImage(I,cx-w/2,cy-h/2,w,h,0,0,w,h);const d=o.x.getImageData(0,0,w,h);for(let i=0;i<d.data.length;i+=4){const m=Math.max(d.data[i],d.data[i+1],d.data[i+2]),a=cl((m-lo)/110);d.data[i+3]=a*255;if(a>0&&a<1){const k=Math.min(3,1/Math.max(.35,a));for(const z of[0,1,2])d.data[i+z]=Math.min(255,d.data[i+z]*k*.8+30)}}o.x.putImageData(d,0,0);return o};
  VS.ico=[[376,1122],[577,1127],[777,1125],[978,1127],[1210,1127],[1440,1127],[1640,1127],[1840,1127],[2041,1127],[2244,1122]].map(([a,b])=>[a-p.b[0],60,ic(a,b,76,70)]);VS.sig=ic(2516,43,140,34,96)}
 vwStill()}

/* conteúdo vivo de cada camada, em pixels do painel */
const ricR=74,RIC=[104,112];
function face(x,im,cx,cy,r,seen,T){x.save();x.beginPath();x.arc(cx,cy,r,0,TAU);x.clip();x.fillStyle="#0A1512";x.fillRect(cx-r,cy-r,2*r,2*r);x.imageSmoothingQuality="high";const y1=cy-r+2*r*seen;
 if(seen<1){/* ainda não lido: retrato apagado, em menta */x.globalAlpha=.95;x.filter="grayscale(1) brightness(1.5)";x.drawImage(im,cx-r,cy-r,2*r,2*r);x.filter="none";x.globalAlpha=1;x.globalCompositeOperation="multiply";x.fillStyle="#5FBF93";x.fillRect(cx-r,cy-r,2*r,2*r);x.globalCompositeOperation="source-over"}
 if(seen>0){x.save();x.beginPath();x.rect(cx-r,cy-r,2*r,y1-cy+r);x.clip();x.drawImage(im,cx-r,cy-r,2*r,2*r);x.restore()}
 if(seen<1){/* malha de leitura */x.globalAlpha=.8;for(let a=-6;a<=6;a++)for(let b=-6;b<=6;b++){const d=Math.abs(cy+b*r/6.4-y1)/r;const k=Math.exp(-d*d*14);if(k<.04)continue;x.fillStyle=rgba(C.mint,k);x.beginPath();x.arc(cx+a*r/6.4+(b%2?r/13:0),cy+b*r/6.4,r*.012+r*.018*k,0,TAU);x.fill()}x.globalAlpha=1;
  if(seen>0){const g=x.createLinearGradient(0,y1-r*.5,0,y1);g.addColorStop(0,"rgba(191,240,210,0)");g.addColorStop(1,"rgba(191,240,210,.55)");x.fillStyle=g;x.fillRect(cx-r,y1-r*.5,2*r,r*.5);x.fillStyle="#fff";x.fillRect(cx-r,y1-1.2,2*r,2.4)}}
 x.restore()}
const LIVE={
 prof(x,T,w,h){const s=L(T,...VT.scan),seen=s*s*(3-2*s),on=E(T,VT.scan[1],VT.scan[1]+.5);
  if(T>57.8){x.save();x.globalAlpha=L(T,58.3,58.8);face(x,VS.ric,RIC[0],RIC[1],ricR,seen,T);circ(x,RIC[0],RIC[1],ricR+3,null,rgba(mixc([90,110,104],C.white,on)),6);x.restore()}
  /* o nome nasce letra a letra */nFont(x,62,700);let X0=206;const nm="Ricardinho";for(let i=0;i<nm.length;i++){const e=ease((T-VT.name-i*.022)/.42),cw=x.measureText(nm.slice(0,i+1)).width;if(e>0){x.save();x.beginPath();x.rect(190,60,420,76);x.clip();x.fillStyle=rgba(mixc(C.mint,C.white,e),cl(e*2));x.fillText(nm[i],X0+x.measureText(nm.slice(0,i)).width,126+(1-e)*60);x.restore()}}
  ["wheel","seat","slid"].forEach((k,i)=>{const e=ease((T-VT.car-.12-i*.09)/.5);if(e<=0)return;const y=360+i*128;x.save();x.translate(72,y);x.scale(.6+.4*e,.6+.4*e);circ(x,0,0,46,rgba([255,255,255],.05*e),rgba(C.white,e),3.5);icon(x,k,0,0,50,C.white,e);x.restore()})},
 trip(x,T,w,h){const f=L(T,VT.trip+.35,VT.trip+1.75),Y=[306,520,734],end=918,k=f<1?1-Math.pow(1-f,1.6):1,y=lerp(Y[0]-40,Y[2]+70+40*L(T,62.3,68.5),k),lab=[["Não esquecer","nada"],["Buscar o carro","na locadora"],["Iniciar viagem","às 7h"]],ic=["tick","lock","bell"];x.lineCap="round";x.lineWidth=13;x.strokeStyle="rgba(255,255,255,.20)";x.beginPath();x.moveTo(84,Y[0]);x.lineTo(84,end-14);x.stroke();
  if(k>0){x.strokeStyle=VC.sky;x.beginPath();x.moveTo(84,Y[0]);x.lineTo(84,Math.max(Y[0],y));x.stroke();const g=x.createRadialGradient(84,y,0,84,y,46);g.addColorStop(0,"rgba(255,255,255,.95)");g.addColorStop(.25,"rgba(150,225,255,.7)");g.addColorStop(1,"rgba(72,189,245,0)");x.fillStyle=g;x.fillRect(38,y-46,92,92)}
  Y.forEach((c,i)=>{const hit0=VT.trip+.35+1.4*(1-Math.pow(1-cl((c-Y[0]+40)/(Y[2]+110-Y[0])),1/1.6)),d=T-hit0,p=d>0?spring(d):0;circ(x,84,c,44,d>0?VC.sky:"#1D5A96",null);if(d>0&&d<.7){circ(x,84,c,44+50*ease(d/.7),null,`rgba(150,225,255,${.8*(1-d/.7)})`,5)}x.save();x.translate(84,c);x.scale(p||.45,p||.45);circ(x,0,0,30,d>0?"#fff":"rgba(255,255,255,.35)");x.restore();if(d>0)icon(x,ic[i],84,c,40*p,[16,96,170],1);const e=ease((T-VT.trip-.18-i*.1)/.6);x.globalAlpha=cl(e*1.5);lab[i].forEach((l,j)=>txt(x,l,158+(1-e)*60,c-8+j*50,45,j?600:600));x.globalAlpha=1})},
 map(x,T,w,h){/* trânsito */const r=rng(4);for(let i=0;i<26;i++){const v=r()<.5,ln=v?STV[(r()*STV.length)|0]:STH[(r()*STH.length)|0],dir=r()<.5?-1:1,s=(((r()+T*(.05+.06*r())*dir)%1)+1)%1;circ(x,v?ln+dir*2.5:s*w,v?s*h:ln+dir*2.5,2.6,dir>0?"rgba(255,176,134,.7)":"rgba(236,244,238,.6)")}
  const e=ease((T-VT.map-.35)/.7);if(e>0){const p=ROUTE[ROUTE.length-1];/* destino */const b=Math.abs(Math.sin(T*3))*5;circ(x,p[0],p[1],15*e,"rgba(191,240,210,.3)");x.save();x.translate(p[0],p[1]-b);x.scale(e,e);x.fillStyle="#BFF0D2";x.beginPath();x.arc(0,-34,19,Math.PI*.86,Math.PI*.14);x.lineTo(0,0);x.closePath();x.fill();circ(x,0,-35,7,"#0F4A32");x.restore()}},
 coins(x,T,w,h){const k=L(T,...VT.count),v=Math.round(5000*(1-Math.pow(1-k,2.6))/10)*10,s=v>=1000?Math.floor(v/1000)+"."+String(v%1000).padStart(3,"0"):String(v),b=1+.10*Math.exp(-Math.max(0,T-VT.count[1])*9)*Math.sin(Math.max(0,T-VT.count[1])*24);x.save();x.translate(36,332);x.scale(b,b);if(T>VT.count[0]-.05)txt(x,s,0,0,106,800);x.restore();
  /* moeda: gira rápido na contagem e assenta de frente */const R=98,cx=500,cy=280+7*Math.sin(T*2.2),a=Math.PI*8*(1-Math.pow(1-L(T,VT.coins+.2,VT.count[1]+.45),2.6))+.5*Math.sin(T*1.7)*ss(T,VT.count[1]+.3,63.4),ca=Math.cos(a),sa=Math.sin(a),th=20*Math.abs(sa);
  x.fillStyle="rgba(10,10,20,.35)";x.beginPath();x.ellipse(cx,h-54,70*(.4+.6*Math.abs(ca)),11,0,0,TAU);x.fill();x.save();x.translate(cx,cy);x.fillStyle="#D9772B";const dx=th*Math.sign(ca*sa||1);for(let i=0;i<=5;i++){x.beginPath();x.ellipse(-dx/2+dx*i/5,0,Math.max(2,R*Math.abs(ca)),R,0,0,TAU);x.fill()}x.translate(dx/2,0);x.scale(Math.max(.02,Math.abs(ca)),1);x.beginPath();x.arc(0,0,R,0,TAU);x.clip();x.drawImage(VS.coin,-R*1.0,-R*1.0,2*R,2*R);const g=x.createLinearGradient(-R,-R,R,R),m=cl(.5+sa*.6,.02,.98);g.addColorStop(cl(m-.2),"rgba(255,255,255,0)");g.addColorStop(m,`rgba(255,255,255,${.15+.55*Math.abs(sa)})`);g.addColorStop(cl(m+.2),"rgba(255,255,255,0)");x.fillStyle=g;x.fillRect(-R,-R,2*R,2*R);x.restore();
  /* faíscas */const d=T-VT.count[1];if(d>0&&d<.9){const r=rng(3);for(let i=0;i<22;i++){const g0=r()*TAU,q=ease(d/.9)*(90+110*r());x.fillStyle=`rgba(255,215,60,${1-d/.9})`;x.beginPath();x.arc(cx+Math.cos(g0)*(R*.8+q),cy+Math.sin(g0)*(R*.8+q)+60*d*d,3+r()*5,0,TAU);x.fill()}}},
 pers(){},
 mus(x,T,w,h){/* equalizador abstrato, no tempo da trilha */const n=46,x0=400,x1=w-46,bw=(x1-x0)/n,beat=((T*2)%1),k=.75+.45*Math.exp(-beat*4),up=ease((T-VT.mus-.2)/.9);for(let i=0;i<n;i++){const u=i/(n-1),env=.35+.65*Math.pow(Math.sin(Math.PI*u),.7),v=(.5+.5*Math.sin(i*.9+T*5.1))*(.5+.5*Math.sin(i*.37-T*3.7))*.7+.3*(.5+.5*Math.sin(i*2.3+T*7.3)),H0=Math.max(8,(24+176*v*env*k)*up);const col=mixc(mixc(C.mint,VC.ice,cl(u*2)),C.hot,cl(u*2-1));x.fillStyle=rgba(col,.92);x.beginPath();x.roundRect(x0+i*bw,130-H0/2,bw*.56,H0,bw*.28);x.fill()}
  icon(x,"skipp",74,130,54,C.white,.85);icon(x,"skipn",326,130,54,C.white,.85);const p=1+.05*Math.exp(-beat*5);circ(x,200,130,62*p,VC.vw);x.fillStyle="#fff";for(const s of[-1,1]){x.beginPath();x.roundRect(200+s*14-7,104,14,52,4);x.fill()}
  x.fillStyle="rgba(255,255,255,.28)";x.beginPath();x.roundRect(46,258,w-92,12,6);x.fill();x.fillStyle="#fff";const q=(w-92)*(.40+.012*(T-61));x.beginPath();x.roundRect(46,258,q,12,6);x.fill();circ(x,46+q,264,13,"#fff")},
 bar(x,T,w,h){x.drawImage(VS.bar0,0,0);const cold=ss(T,VT.ok+.2,VT.ok+.9);VS.ico.forEach(([cx,cy,im],i)=>{const e=ease((T-VT.bar-.1-i*.045)/.5);if(e<=0)return;const fan=i===5;x.save();x.globalAlpha=cl(e*1.6);x.translate(cx,cy+(1-e)*50);if(fan&&T>VT.ok){x.rotate(7*Math.max(0,T-VT.ok-.1));icon(x,"fan",0,0,62,mixc(C.white,[120,200,255],cold),1)}else x.drawImage(im,-im.width/2,-im.height/2);x.restore()});
  x.fillStyle=VC.vw;const e=ease((T-VT.bar-.3)/.6);x.beginPath();x.roundRect(943-62*e,112,124*e,8,4);x.fill();for(const s of[118,w-118]){x.globalAlpha=e;txt(x,D.vw.ac,s,74,40,600,rgba(mixc([244,248,251],[150,215,255],cold)),"center");icon(x,"nx",s+92,60,30,C.white,.7);x.save();x.translate(s-92,60);x.scale(-1,1);icon(x,"nx",0,0,30,C.white,.7);x.restore();x.globalAlpha=1}}};

/* textura de uma camada no instante T */
function layer(k,T){const p=PN[k],[,,w,h]=p.b,c=vcv(k,w,h,p.q);LIVE[k](c.x,T,w,h);return c}
/* luz da estrada: faixas largas que saem do centro e correm para os lados, coral à esquerda e menta à direita */
const passL=(x,T)=>{const d=Math.abs(x-1310)/1310;let v=0;for(let i=0;i<3;i++){const b=((T*.42+i/3)%1)*1.5-.2;v+=Math.exp(-Math.pow((d-b)/.13,2))}return v};
const side=x=>mixc(C.coral,C.mint,cl((x-700)/1200));
function lightOn(o,cx,T,a){if(o.length<8)return;const xs=o.map(q=>q[0]),x0=Math.min(...xs),x1=Math.max(...xs);if(x1<-20||x0>W+20)return;const v=passL(cx,T),col=side(cx);X.save();trace(X,o);X.clip();X.globalCompositeOperation="lighter";const m=((T*.30+cx*.00021)%1+1)%1,g=X.createLinearGradient(x0-(x1-x0)*.4,0,x1+(x1-x0)*.4,(x1-x0)*.55);for(const[s,al]of[[-.10,0],[0,.13*a],[.03,.05*a],[.055,.10*a],[.12,0]])g.addColorStop(cl(m+s),rgba(mixc(col,C.white,.55),al));X.fillStyle=g;X.fillRect(x0,-400,x1-x0,2200);X.restore();
 trace(X,o);X.strokeStyle=rgba(mixc(col,C.white,.45),(.30+.5*v)*a);X.lineWidth=1.6+1.2*v;X.stroke();if(v>.2){trace(G,o);G.strokeStyle=rgba(col,.30*v*a);G.lineWidth=6;G.stroke()}}
const BASE={prof:"#151C21",trip:"#0A4884",map:"#22282B",coins:"#40474A",pers:"#12171A",mus:"#1F2A30",bar:"#151A1C"};
function drawLayer(k,T,A=1){const p=PN[k];if(T<p.t)return;const e=arrive(p,T),f=pfn(p,T),[x,y,w,h]=p.b,a=cl((T-p.t)/.16)*A;
 /* sombra no vidro, mais longe enquanto a camada está solta */const sh=cl(1-Math.abs(p.f[0])*(1-e)/500);if(sh>0&&k!=="bar"){const o=rr((a0,b0)=>dash(x+a0,y+b0+14,-14),4,6,w-8,h,30);trace(X,o);X.fillStyle=`rgba(0,0,0,${.45*sh*a})`;X.fill()}
 const c=layer(k,T),z=vPose(T).s,nu=Math.max(4,Math.round(w/150*Math.max(1,z))),nv=Math.max(2,Math.round(h/170*Math.max(1,z)));/* base lisa: tapa as emendas das células quando a câmera chega perto */trace(X,rr(f,3,3,w-6,h-6,28));X.fillStyle=BASE[k];X.globalAlpha=a;X.fill();X.globalAlpha=1;surf(one(c),(u,v)=>f(u*w,v*h),nu,nv,{a});const o=rr(f,1,1,w-2,h-2,k==="pers"?26:30);lightOn(o,x+w/2,T,a);
 const d=T-p.t-.36;if(d>0&&d<.6){const q=(1-d/.6)*a;trace(X,o);X.strokeStyle=rgba(C.mint,q);X.lineWidth=3;X.stroke();trace(G,o);G.strokeStyle=rgba(C.mint,.55*q);G.lineWidth=11;G.stroke()}}
function slab(T,A){const f=(a,b)=>dash(a,b,0),bk=(a,b)=>dash(a,b,-46);let o=rr(bk,-26,-26,DWD+52,DHT+52,64);trace(X,o);X.fillStyle=rgba([4,7,7],A);X.fill();o=rr(f,-16,-16,DWD+32,DHT+32,54);const ys=o.map(q=>q[1]),y0=Math.min(...ys),y1=Math.max(...ys);trace(X,o);const g=X.createLinearGradient(0,y0,0,y1);g.addColorStop(0,rgba([26,34,40],.94*A));g.addColorStop(.5,rgba([12,16,19],.95*A));g.addColorStop(1,rgba([5,7,8],.97*A));X.fillStyle=g;X.fill();
 /* a estrada refletida no vidro: riscos que descem abrindo a partir do ponto de fuga */X.save();trace(X,o);X.clip();X.globalCompositeOperation="lighter";const r=rng(12),vx=P(...dash(1310,-60))||[960,400];for(let i=0;i<16;i++){const s=r()<.5?-1:1,an=.12+r()*1.15,ph=(T*(.55+.3*r())+r())%1,e=ph*ph,R0=80+e*1500,R1=R0+60+e*420,dx=s*Math.sin(an),dy=Math.cos(an)*.62,a=.26*A*Math.sin(Math.PI*ph);const g2=X.createLinearGradient(vx[0]+dx*R0,vx[1]+dy*R0,vx[0]+dx*R1,vx[1]+dy*R1),c=s<0?C.coral:C.mint2;g2.addColorStop(0,rgba(c,0));g2.addColorStop(.7,rgba(c,a));g2.addColorStop(1,rgba(c,0));X.strokeStyle=g2;X.lineWidth=3+e*9;X.lineCap="round";X.beginPath();X.moveTo(vx[0]+dx*R0,vx[1]+dy*R0);X.lineTo(vx[0]+dx*R1,vx[1]+dy*R1);X.stroke()}X.restore();
 trace(X,o);const g3=X.createLinearGradient(o[0][0],0,Math.max(...o.map(q=>q[0])),0);g3.addColorStop(0,rgba(C.coral,.85*A));g3.addColorStop(.5,rgba(C.white,.75*A));g3.addColorStop(1,rgba(C.mint,.85*A));X.strokeStyle=g3;X.lineWidth=2.4;X.stroke();trace(G,o);G.strokeStyle=g3;G.lineWidth=5;G.stroke();
 /* contornos das camadas que ainda não chegaram: a central apagada */for(const k in PN){const p=PN[k],v=1-cl((T-p.t)/.5);if(v<=0)continue;const[x,y,w,h]=p.b,q=rr(f,x,y,w,h,30);trace(X,q);X.strokeStyle=rgba(side(x+w/2),(.16+.35*passL(x+w/2,T))*v*A);X.lineWidth=1.5;X.stroke()}
 /* hora e sinal */const c=vcv("top",2553,64,1),q=L(T,VT.trip,VT.trip+.6);if(q>0){txt(c.x,"7:21   Sex 10 Fev",0,44,34,500);c.x.drawImage(VS.sig,2553-150,14);surf(one(c),(u,v)=>dash(36+u*2553,16+v*64,2),16,1,{a:q*A})}}

/* ---------- carro ---------- */
/* o carro sai do painel e fica ao lado do celular; k = quanto já saiu */
const CARD0=[380,590,387],CARS=[452,592,560],CAH=1090/680;
const liftK=T=>IO(T,VT.lift,63.5)*(1-IO(T,VT.back,67.0));
function carFn(T){const k=liftK(T),f=pfn(PN.prof,T),[bx,by]=PN.prof.b,ro=.05*k*Math.sin(T*.9)+.16*Math.sin(Math.PI*k),pu=pushQ(T)+.03*Math.exp(-Math.max(0,T-VT.ok-.3)*5)*Math.sin(Math.max(0,T-VT.ok-.3)*18)*(T>VT.ok+.3?1:0);const ca=Math.cos(ro),sa=Math.sin(ro),ya=.10*Math.sin(T*.7),fy=6*drift(T*1.2,4);
 return(u,v,n=0)=>{const w=CARD0[2],h=w*CAH,q=P(...f(CARD0[0]-bx+(u-.5)*w,CARD0[1]-by+(v-.5)*h,12+n));if(!q)return[-999,-999];if(k<=0)return[q[0],q[1]];const x=(u-.5)*CARS[2]*pu,y=(v-.5)*CARS[2]*CAH*pu,z=1200/(1200-x*ya-n);return[lerp(q[0],CARS[0]+(x*ca-y*sa)*z,k),lerp(q[1],CARS[1]+fy+(x*sa+y*ca)*z,k)]}}
const MX=330,MT=320,MB=170,FXQ=.62;/* margens da textura de luz em volta do carro */
const SEATS=[[230,478,150,150],[446,478,150,150],[230,632,120,96],[450,632,120,96]];
const heat=T=>ss(T,VT.lift+.3,63.6)*(1-ss(T,VT.ok+.15,VT.ok+.65)),cold=T=>L(T,VT.ok+.12,VT.ok+.85);
function drawCar(T,A=1){const on=L(T,VT.car,VT.car+.62),ap=L(T,59.1,59.6)*A;if(ap<=0)return;const f=carFn(T),k=liftK(T),fr=-40+on*1200;
 {const c=VCV.carsh||(VCV.carsh=(()=>{const c=off(260,360);c.x.filter="blur(20px)";c.x.fillStyle="#000";c.x.beginPath();c.x.roundRect(50,50,160,260,50);c.x.fill();c.x.filter="none";return c})());surf(one(c),(u,v)=>f(-.28+u*1.56+.05*k,-.17+v*1.36+.03*k),3,4,{a:(.55+.25*k)*ap})}
 const c=vcv("car",680,1090,.86),x=c.x;x.imageSmoothingQuality="high";x.drawImage(TX.car,0,0,680,1090);
 x.globalCompositeOperation="source-atop";if(on<1){const g=x.createLinearGradient(0,fr-120,0,fr+30);g.addColorStop(0,"rgba(8,12,14,0)");g.addColorStop(1,"rgba(8,12,14,.84)");x.fillStyle=g;x.fillRect(0,0,680,1090);const b=x.createLinearGradient(0,fr-140,0,fr+20);b.addColorStop(0,"rgba(191,240,210,0)");b.addColorStop(.8,`rgba(230,255,242,${.8*Math.sin(Math.PI*on)})`);b.addColorStop(1,"rgba(191,240,210,0)");x.fillStyle=b;x.fillRect(0,fr-140,680,160)}
 const H0=heat(T),K=cold(T);/* cabine quente, depois o frio entra pela frente */
 const cab=(y0,y1,col,a)=>{const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,rgba(col,a));g.addColorStop(1,rgba(col,0));return g};
 if(H0>0){x.globalCompositeOperation="source-atop";const g=x.createRadialGradient(340,540,40,340,540,520);const s=.42+.07*Math.sin(T*6);g.addColorStop(0,rgba([255,110,20],s*H0));g.addColorStop(1,rgba([255,148,51],.12*H0));x.fillStyle=g;x.fillRect(0,0,680,1090)}
 if(K>0){const y=lerp(180,1200,easeIO(K)*.4+K*.6),g=x.createLinearGradient(0,y-560,0,y);g.addColorStop(0,rgba([40,140,255],.26));g.addColorStop(.75,rgba([60,160,255],.34));g.addColorStop(1,rgba([150,220,255],0));x.globalCompositeOperation="source-atop";x.fillStyle=g;x.fillRect(0,0,680,Math.min(1090,y))}
 /* temperatura, sobre a tampa do porta-malas */x.globalCompositeOperation="source-over";const tp0=ss(T,63.35,63.7)*(1-ss(T,66.35,66.7));if(tp0>0){const e=ease((T-VT.ok-.22)/.6);x.save();x.beginPath();x.rect(130,742,420,132);x.clip();x.globalAlpha=tp0;txt(x,"29°C",340,840-124*e,108,800,"#FFB066","center");if(e>0)txt(x,D.vw.ac,340,840+152*(1-e),108,800,"#BFE6FF","center");x.restore()}
 surf(one(c),(u,v)=>f(u,v),8,12,{a:ap});
 /* luzes: faróis, lanternas, bancos e ar */
 const fw=680+2*MX,fh=1090+MT+MB,q=vcv("carfx",fw,fh,FXQ),z=q.x;z.translate(MX,MT);z.globalCompositeOperation="lighter";const bl=ease((T-VT.car-.02)/.35)*(1-.35*L(T,60.6,61.4));
 if(bl>0)for(const[a,s]of[[138,-1],[540,1]]){const len=(330)*bl,y=44;for(const[w0,w1,al]of[[34,120,.36],[14,54,.42]]){const g=z.createLinearGradient(0,y,0,y-len);g.addColorStop(0,rgba([225,255,240],al*bl));g.addColorStop(1,rgba([191,240,210],0));z.fillStyle=g;z.beginPath();z.moveTo(a-w0,y+8);z.quadraticCurveTo(a,y+26,a+w0,y+8);z.lineTo(a+w1+s*44,y-len);z.lineTo(a-w1+s*44,y-len);z.closePath();z.fill()}const g=z.createRadialGradient(a,y+12,0,a,y+12,70);g.addColorStop(0,rgba(C.white,.95*bl));g.addColorStop(.3,rgba(C.mint,.5*bl));g.addColorStop(1,rgba(C.mint,0));z.fillStyle=g;z.fillRect(a-70,y-58,140,140)}
 const tl=L(T,VT.car+.45,VT.car+.7);if(tl>0)for(const a of[150,532]){const g=z.createRadialGradient(a,962,0,a,962,120);g.addColorStop(0,`rgba(255,50,30,${.75*tl})`);g.addColorStop(1,"rgba(255,40,20,0)");z.fillStyle=g;z.fillRect(a-120,842,240,240)}
 SEATS.forEach((s,i)=>{const d=T-VT.car-.26-i*.10,e=ease(d/.4);if(d<=0)return;const a=(.20+.45*Math.exp(-d*3))*(1-.4*k),col=mixc(mixc(C.mint,VC.or,H0),VC.ice,K);z.strokeStyle=rgba(col,cl(a*2));z.lineWidth=5;z.beginPath();z.roundRect(s[0]-s[2]/2,s[1]-s[3]/2,s[2],s[3],34);z.stroke();z.fillStyle=rgba(col,a*.55*e);z.fill()});
 /* calor subindo */if(H0>0){z.lineCap="round";for(let i=0;i<9;i++){const u=(T*.55+i*.37)%1,x0=150+i*47,y=700-u*440;z.strokeStyle=rgba([255,170,90],.55*H0*Math.sin(Math.PI*u));z.lineWidth=7;z.beginPath();for(let j=0;j<=12;j++)z.lineTo(x0+13*Math.sin(j*.9+T*5+i),y+j*13);z.stroke()}}
 if(K>0){z.lineCap="butt";const env=ss(T,VT.ok+.12,VT.ok+.4)*(1-.45*ss(T,66.6,67.2));/* linhas de ar: saem do painel do carro, atravessam a cabine e contornam a lataria */
  for(let i=0;i<13;i++){const out=i>8,s=i%2?1:-1,lane=out?0:(i-4)/4,v=.95+.12*(i%4),len=.34,h0=((T-VT.ok-.12)*v+i*.137);if(h0<0)continue;const m=T-VT.ok-.12<1/v+.0?Math.min(1.35,(T-VT.ok-.12)*v*1.15):h0%1.35;for(let j=0;j<16;j++){const u0=m-len*j/16,u1=m-len*(j+1)/16;if(u0>1||u1<0)continue;const at=u=>out?[340+s*(255+52*Math.sin(Math.PI*u)+(i-9)*13)+8*Math.sin(u*9+T*4),-60+u*1180]:[340+lane*(150+55*Math.sin(Math.PI*u))+16*Math.sin(u*8+i*1.3+T*3.2),262+u*690],a=at(u0),b=at(u1);z.strokeStyle=rgba(j<3?C.white:VC.ice,.85*env*(1-j/16)*Math.min(1,(1-u0)*6+.0,u0*8+.2));z.lineWidth=(out?9:12)*(1-j/20);z.beginPath();z.moveTo(...a);z.lineTo(...b);z.stroke()}}
  const r=rng(23);for(let i=0;i<54;i++){const a=r(),b=r(),u=((T-VT.ok)*(.35+.4*r())+b)%1;z.fillStyle=rgba(C.white,.8*env*Math.sin(Math.PI*u)*cl((K*1.3-u)*6));z.beginPath();z.arc(70+a*540+20*Math.sin(T*2+i),80+u*940,2.5+4*r(),0,TAU);z.fill()}}
 surf(one(q),(u,v)=>f((u*fw-MX)/680,(v*fh-MT)/1090,4),6,8,{a:.984*ap,comp:"lighter"});
 /* frentes que saem do carro quando o frio chega */const w=T-VT.ok-.3;if(k>.3)for(let i=0;i<3;i++){const d=(w-i*.17)/.95;if(d<=0||d>=1)continue;const c0=f(.5,.45),R=lerp(1.0,1.75,ease(d));for(const y of[X,G]){y.strokeStyle=rgba(VC.ice,(1-d)*.75);y.lineWidth=y===G?10:3.5;y.beginPath();y.ellipse(c0[0],c0[1],300*R,470*R,.04,0,TAU);y.stroke()}}}

/* ---------- celular da Camila ---------- */
const PHW=800,PHH=1180,PHX=1322;
/* aproximação lenta enquanto a pergunta é lida */
const pushQ=T=>1+.028*L(T,63.6,65.6)*(1-L(T,66.2,66.7));
function phFn(T){const e=E(T,VT.lift+.02,63.75),o=Math.pow(L(T,VT.back-.02,VT.back+.42),2.2),x=PHX+6*drift(T,2)+140*o,y=24+7*drift(T*1.1,6)+1250*(1-e)+1300*o,pl=plane((x-960)/1.0,540-(y+PHH/2),1200/pushQ(T),PHW,PHH,.055*Math.sin((T-63)*.8)-.10-.8*(1-e)+.4*o,.02+.45*(1-e),.05*(1-e)+.08*o);return(a,b,n=0)=>pl(a/PHW,b/PHH,-n)}
const flat=q=>{const z=q[2];return[960+q[0]*1200/z,540-q[1]*1200/z]};
function wash(x,T,w,h){const k=L(T,VT.ok,VT.ok+.7),g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,"#2B343D");g.addColorStop(1,"#171D23");x.fillStyle=g;x.fillRect(0,0,w,h);const a=x.createRadialGradient(w*.1,h*.9,0,w*.1,h*.9,900),c=mixc(VC.or,[40,130,240],ss(T,VT.ok,VT.ok+.5));a.addColorStop(0,rgba(c,.42));a.addColorStop(1,rgba(c,0));x.fillStyle=a;x.fillRect(0,0,w,h)}
function phone(T){const f=phFn(T),put=(c,x,y,w,h,n,nu,nv,a=1,sc=1)=>surf(one(c),(u,v)=>flat(f(x+w/2+(u-.5)*w*sc,y+h/2+(v-.5)*h*sc,n)),nu,nv,{a});if(T<VT.lift||T>VT.back+.45)return;const q=1.2,Dv=D.vw;
 /* corpo */{const c=vcv("ph",PHW,PHH,q),x=c.x;x.fillStyle="#0B100E";x.beginPath();x.roundRect(0,0,PHW,PHH+140,96);x.fill();x.save();x.beginPath();x.roundRect(14,14,PHW-28,PHH+140,84);x.clip();wash(x,T,PHW,PHH);
  txt(x,"9:41",112,84,36,600);for(let i=0;i<4;i++){x.fillStyle="#fff";x.beginPath();x.roundRect(584+i*11,80-9-i*6,7,9+i*6,2);x.fill()}x.beginPath();x.roundRect(652,58,46,22,7);x.fill();
  const e=ease((T-63.0)/.5);x.save();x.translate(96,188);x.scale(e,e);face(x,VS.cam,0,0,52,1,T);circ(x,0,0,54,null,"#fff",5);x.restore();x.globalAlpha=e;txt(x,"Nivus 2027",176,203,44,500);x.globalAlpha=1;
  /* saudação, letra a letra */const s=fitS(Dv.hi,"sans",112,690);nFont(x,s,800);x.letterSpacing=(-.04*s)+"px";x.save();x.beginPath();x.rect(20,248,760,150);x.clip();for(let i=0;i<Dv.hi.length;i++){const k=ease((T-VT.hi-i*.022)/.5);if(k>0){x.fillStyle="#fff";x.globalAlpha=cl(k*2);x.fillText(Dv.hi[i],44+x.measureText(Dv.hi.slice(0,i)).width,354+(1-k)*110)}}x.restore();x.restore();
  const g=x.createLinearGradient(0,0,PHW,500);g.addColorStop(0,"rgba(255,176,134,.9)");g.addColorStop(.4,"rgba(150,165,160,.5)");g.addColorStop(1,"rgba(191,240,210,.95)");x.strokeStyle=g;x.lineWidth=5;x.beginPath();x.roundRect(2.5,2.5,PHW-5,PHH+140,94);x.stroke();put(c,0,0,PHW,PHH,0,7,9)}
 /* cartão: chega de trás e fica à frente do aparelho */
 const d=T-VT.card;if(d>0){const M=50,cw=752,ch=616,sp=spring(d*.85),x0=24,y0=400,n=34,sc=lerp(.80,1,sp),sh=shadowOf("vcard",cw+M*2,ch+M*2,M,M,cw,ch,44,.55,40,20);put(sh,x0-M,y0-M+(1-cl(sp))*120,cw+M*2,ch+M*2,n,1,1,cl(d/.12),sc);
  const c=vcv("vcard",cw,ch,1.3),x=c.x,cw2=cw;x.beginPath();x.roundRect(0,0,cw,ch,44);x.clip();x.fillStyle="#2E1652";x.fillRect(0,0,cw,ch);const bk=ease((T-VT.ok)/.6);if(bk>0){x.fillStyle="#0B3F86";x.beginPath();x.arc(170,520,bk*900,0,TAU);x.fill()}
  const g=x.createLinearGradient(0,0,cw,190);g.addColorStop(0,"#8148EE");g.addColorStop(1,"#3E1F74");x.fillStyle=g;x.beginPath();x.roundRect(0,0,cw,176,44);x.fill();x.fillStyle="#fff";x.beginPath();x.roundRect(32,24,108,128,16);x.fill();txt(x,"JAN",86,61,26,600,"#3A444C","center");txt(x,"27",86,103,42,800,"#0B0F12","center");txt(x,"TER",86,138,25,500,"#4F5A63","center");const tx=["Levar crianças","à escola"];tx.forEach((l,i)=>txt(x,l,172,80+i*50,44,600));
  /* pergunta: palavra a palavra, no ritmo de leitura */const sz=Math.min(...Dv.q.map(l=>fitS(l,"body",58,cw-76)));let wi=0;Dv.q.forEach((l,i)=>{nFont(x,sz,600);let X0=38;for(const w of l.split(" ")){const k=ease((T-VT.ask-wi*.02)/.28);wi++;if(k>0){x.globalAlpha=cl(k*1.4);x.fillStyle="#fff";x.fillText(w,X0,250+i*sz*1.18+(1-k)*30)}X0+=x.measureText(w+" ").width}});x.globalAlpha=1;
  /* Sim e Não */const be=ease((T-VT.ask-.30)/.5),down=Math.exp(-Math.pow((T-VT.press-.04)/.075,2)),yes=ease((T-VT.ok+.03)/.35),by=462,bh=116;if(be>0){x.save();x.globalAlpha=cl(be*1.5);x.translate(0,(1-be)*60);const btn=(X0,w,s,kk)=>{x.save();x.translate(X0+w/2,by+bh/2);const z=kk?1-.07*down+.05*Math.sin(Math.PI*L(T,VT.ok,VT.ok+.32)):1-.05*yes;x.scale(z,z);x.translate(-w/2,-bh/2);x.beginPath();x.roundRect(0,0,w,bh,38);x.save();x.clip();x.fillStyle=kk?"#fff":"rgba(255,255,255,.13)";x.fillRect(0,0,w,bh);if(kk&&yes>0){x.fillStyle=rgba(C.mint);x.beginPath();x.arc(w*.55,bh*.55,yes*420,0,TAU);x.fill()}x.restore();if(!kk)x.globalAlpha*=1-.55*yes;const m=58,R=30*(kk?1+.16*Math.sin(Math.PI*L(T,VT.ok,VT.ok+.4)):1);circ(x,m,bh/2,R,kk?"#2E1652":"rgba(255,255,255,.75)");x.strokeStyle=kk?"#fff":"#2E1652";x.lineWidth=6.5;x.lineCap=x.lineJoin="round";x.beginPath();if(kk){x.moveTo(m-13,bh/2+1);x.lineTo(m-3,bh/2+11);x.lineTo(m+14,bh/2-10)}else{x.moveTo(m-10,bh/2-10);x.lineTo(m+10,bh/2+10);x.moveTo(m+10,bh/2-10);x.lineTo(m-10,bh/2+10)}x.stroke();txt(x,s,108,bh/2+19,54,700,kk?"#1E0E3A":"#fff");x.restore()};btn(38,328,Dv.yes,1);btn(386,328,Dv.no,0);
   const f0=L(T,VT.press-.36,VT.press)*(1-L(T,VT.ok+.02,VT.ok+.18));if(f0>0){const k=ease(L(T,VT.press-.36,VT.press));x.globalAlpha=f0;x.fillStyle="rgba(120,175,235,.55)";x.strokeStyle="#fff";x.lineWidth=5;x.beginPath();x.arc(312+110*(1-k),by+bh/2+16+70*(1-k),42-11*down,0,TAU);x.fill();x.stroke()}x.restore()}
  put(c,x0,y0+(1-cl(sp))*120,cw,ch,n+6,7,6,cl(d/.12),sc);
  const w=T-VT.ok;if(w>0&&w<.6){const b=flat(f(x0+160,y0+520,n));for(const z of[X,G]){z.strokeStyle=rgba(VC.ice,1-w/.6);z.lineWidth=z===G?10:4;z.beginPath();z.arc(b[0],b[1],60+230*ease(w/.6),0,TAU);z.stroke()}}}}

/* ---------- estrada ---------- */
const vclk=T=>T-14-.5*(k=>k*k*(3-2*k))(L(T-14,42.4,45.6));
function roadCam(T,top){const t=vclk(T),r=IO(T,VT.grow+.05,70.2),h=lerp(Math.min(500,top-168),500,ss(T,VT.grow,69.3));return{x:16*drift(t*1.3,1),y:lerp(135,1500,r),z:0,pitch:lerp(-.05,1.25,r),yaw:.01*drift(t,2),roll:-.018*Math.sin(t*.35)*(1-r),cy:lerp(h,540,r)}}
function road(T){const t=vclk(T),ap=L(t,42,43.2)*(1-L(T,VT.grow+.1,69.95));if(ap<=0)return;
 for(const s of[-1,1]){const o=new Float32Array(80);let n=0;for(let i=0;i<40;i++){const z=60+Math.pow(i/39,2)*7000,q=P(crv(z,t)+s*250,0,z);if(q){o[n*2]=q[0];o[n*2+1]=q[1];n++}}poly(o,n,s<0?C.coral:C.mint2,2.4,.75*ap,2.6)}
 for(let i=0;i<34;i++){const z=((i*210-t*SPD)%7140+7140)%7140+50;for(const s of[-1,1]){const x=crv(z,t)+s*330,p=P(x,0,z),q=P(x,78,z);if(p&&q){const a=ap*cl(z/400)*cl(1.2-z/7000);seg(p[0],p[1],q[0],q[1],s<0?C.coral:C.mint,Math.min(9,5*q[2]),a*.85,2.6)}}}
 for(const l of LAMP){const z=((l.z-t*SPD*1.15)%4200+4200)%4200+30,z2=z+l.l,x0=crv(z,t)+l.x,p=P(x0,l.y,z),q=P(crv(z2,t)+l.x,l.y,z2);if(p&&q)seg(q[0],q[1],p[0],p[1],l.x<0?(l.c>.75?C.hot:C.coral):(l.c>.6?C.mint:C.teal),Math.min(8,l.w*p[2]*1.3),ap*.55*cl(z/300)*cl((4300-z)/900),2.4)}}

/* ---------- fio ---------- */
const roadPts=(T,rc,y1=9999)=>{setCam(rc);const t=vclk(T),o=[];for(let i=70;i>=0;i--){const z=48+Math.pow(i/70,2.2)*7000,q=P(crv(z,t),0,z);if(q&&Math.abs(q[1])<4000){if(q[1]>y1)break;o.push([q[0],q[1]])}}return o};
const pR=(T,rc)=>{const o=roadPts(T,rc);return sample(o,path())};
/* o anel que lê o rosto: vem da estrada, dá uma volta e meia e sai por baixo do nome */
function pRing(T,rc,top){const o=roadPts(T,rc,top-6);dashCam(T);const f=pfn(PN.prof,T),q=(a,b,n=18)=>P(...f(a,b,n)),R=ricR+20+3*Math.sin(T*5),sp=[];const l=o[o.length-1]||[960,300];sp.push(l);for(const p of[[430,-64],[336,-20],[240,2]]){const z=q(...p);sp.push([z[0],z[1]])}for(let i=0;i<=34;i++){const a=-.72-i/34*TAU*1.647,z=q(RIC[0]+Math.cos(a)*R,RIC[1]+Math.sin(a)*R,18+16*Math.sin(a*1+T*3));sp.push([z[0],z[1]])}for(const p of[[196,196],[300,166],[430,164],[560,166],[760,190],[1100,170]]){const z=q(...p);sp.push([z[0],z[1]])}return sample([...o,...spline(sp,6)],path())}
/* a estrada entra na central pelo vão entre as camadas e vira a rota do mapa. Guarda em que ponto do fio a rota começa */
let RU=0;
function pMap(T,rc,top){const o=roadPts(T,rc,top-4);dashCam(T);const f=pfn({...PN.map,t:0},T),D0=(a,b)=>{const z=P(...dash(a,b,4));return[z[0],z[1]]},m=(a,b)=>{const z=P(...f(a,b,6));return z?[z[0],z[1]]:[960,540]};const a=[...o,D0(1319,40),D0(1319,300),D0(1319,300+396)].map(p=>p);const b=ROUTR.map(p=>m(...p));let la=0,lb=0;const full=[...round([...a,b[0]],16),...b.slice(1)],na=full.length-b.length+1;for(let i=1;i<full.length;i++){const d=Math.hypot(full[i][0]-full[i-1][0],full[i][1]-full[i-1][1]);i<na?la+=d:lb+=d}RU=la/(la+lb);return sample(full,path())}
/* a rota cresce: cada ponto dela vai para um ponto da rua do BV, e o trecho da estrada se recolhe */
const GROWP=(()=>{const o=[];const q=round(MAPP,70);for(let i=0;i<q.length-1;i++){const a=q[i],b=q[i+1],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/60));for(let j=0;j<n;j++)o.push([lerp(a[0],b[0],j/n),lerp(a[1],b[1],j/n)])}o.push(q[q.length-1]);return o})();
function pGrow(T,rc,top){const full=pMap(T,rc,top),k=IO(T,VT.grow,70.0),f=pfn({...PN.map,t:0},T);dashCam(T);const a=GROWP.map(p=>{const m=mpt(...p),z=P(...f(m[0],m[1],6));return z||[960,700]});setCam({});const e=bvPath(T+10),b=GROWP.map((_,i)=>{const j=Math.round(i/(GROWP.length-1)*(N-1));return[e[j*2],e[j*2+1]]}),g=a.map((q,i)=>b[i]?[lerp(q[0],b[i][0],k),lerp(q[1],b[i][1],k)]:[q[0],q[1]]);
 const cut=L(T,VT.grow-.02,VT.grow+.55),i0=Math.floor(N*RU*cut),i1=Math.floor(N*RU),h=[];for(let i=i0;i<i1-2;i+=2){const w=ss((i-i0)/Math.max(1,i1-i0),0,1);h.push([full[i*2]+(g[0][0]-a[0][0])*w,full[i*2+1]+(g[0][1]-a[0][1])*w])}return sample(cut<1?[...h,...g]:g,path())}
/* do celular até o carro, com uma volta em torno dele */
function pAir(T){const cx=CARS[0],cy=CARS[1]-4,sp=[[2040,250],[1760,330],[1420,520],[1130,880],[900,940]];for(let i=0;i<=44;i++){const a=.80-i/44*TAU*1.60;sp.push([cx+Math.cos(a)*(322+i*.9+8*Math.sin(T*2+i*.4)),cy+Math.sin(a)*(478+6*Math.sin(T*1.7+i*.5))])}sp.push([84,960],[20,1190]);return sample(spline(sp,8),path())}
function vThread(T,rc,top){let p,col,w=lerp(6,5,L(T,58.6,59.4));const e1=L(T,58.5,59.2),e2=L(T,60.2,61.05),e3=L(T,62.75,63.55),e4=L(T,66.3,67.05),e5=L(T,VT.grow,70.05);
 const cr=u=>lerp(.0,1,cl(L(vclk(T),43,45)*2-u))*(1-L(T,58.2,58.7)),cs=u=>cl((L(T,VT.scan[0],VT.scan[1]+.15)*1.25-u)/.12),dr=drive(T),cm=u=>u<RU?1:cl((dr-(u-RU)/(1-RU))/.02),ca=u=>cl((L(T,VT.ok,VT.ok+.55)*1.15-u)/.06);
 if(e1<1){p=pR(T,rc);col=cr;if(e1>0){p=morph(p,pRing(T,rc,top),e1,.3);col=u=>lerp(cr(u),cs(u),e1)}}
 else if(e2<1){p=pRing(T,rc,top);col=cs;if(e2>0){p=morph(p,pMap(T,rc,top),e2,.3);col=u=>lerp(cs(u),cm(u),e2)}}
 else if(e3<1){p=pMap(T,rc,top);col=cm;if(e3>0){p=morph(p,pAir(T),e3,.35);col=u=>lerp(cm(u),ca(u),e3)}}
 else if(e4<1){p=pAir(T);col=ca;if(e4>0){p=soft(morph(p,pMap(T,rc,top),e4,.35),Math.sin(Math.PI*e4)*.6);col=u=>lerp(ca(u),cm(u),e4)}}
 else if(e5<1){p=pMap(T,rc,top);col=cm;if(e5>0){const b=bvPath(T+10),bc=bvCol(T+10);p=pGrow(T,rc,top);const z=ss(T,69.7,70.05);if(z>0)for(let i=0;i<N*2;i++)p[i]=lerp(p[i],b[i],z);p=soft(p,Math.sin(Math.PI*e5)*.9);col=u=>lerp(cm(u),bc(u),easeIO(cl(e5*1.3-u*.3)));w=lerp(5,4.5,e5)}}
 else{p=bvPath(T+10);col=bvCol(T+10);w=4.5}
 strokeThread(p,w,col,T)}
/* seta do carro no mapa */
function navArrow(T,A){const e=ease((T-VT.map-.55)/.5)*A;if(e<=0)return;const f=pfn(PN.map,T),[x,y]=onRoute(drive(T)),a0=onRoute(drive(T)-.012),a1=onRoute(drive(T)+.03),an=Math.atan2(a1[1]-a0[1],a1[0]-a0[0]),c=vcv("nav",120,120,1.6),z=c.x,p=(T*1.1)%1;circ(z,60,60,24+34*p,null,`rgba(120,180,255,${.7*(1-p)})`,3);circ(z,60,60,31,"rgba(20,30,40,.6)");circ(z,60,60,26,VC.vw,"#fff",3);z.translate(60,60);z.rotate(an+Math.PI/2);z.fillStyle="#fff";z.beginPath();z.moveTo(0,-14);z.lineTo(11,12);z.lineTo(0,6);z.lineTo(-11,12);z.closePath();z.fill();surf(one(c),(u,v)=>f(x-60+u*120,y-60+v*120,14),1,1,{a:e})}
/* marcas de leitura em volta do retrato */
function reader(T){const a=fade(T,58.85,59.1,59.9,60.3);if(a<=0)return;const f=pfn(PN.prof,T),s=L(T,...VT.scan),ok=E(T,VT.scan[1],VT.scan[1]+.4);const pt=(g,r)=>P(...f(RIC[0]+Math.cos(g)*r,RIC[1]+Math.sin(g)*r,26));
 for(let i=0;i<60;i++){const g=i/60*TAU+T*.35,on=cl((s*1.1-i/60)*12),r0=ricR+38,p=pt(g,r0),q=pt(g,r0+(i%5?7:14)+7*on*(1-ok));if(p&&q)seg(p[0],p[1],q[0],q[1],mixc(C.coral,C.mint,on),2.4,a*(.35+.65*on),2)}
 for(let i=0;i<3;i++){const n=26,o=new Float32Array(n*2),g0=T*(i%2?-2.1:1.7)+i*2.1;for(let j=0;j<n;j++){const q=pt(g0+j/n*1.1,ricR+60+i*9);o[j*2]=q[0];o[j*2+1]=q[1]}poly(o,n,i?C.mint:C.hot,2.2,a*(1-ok)*.9,3)}
 const d=T-VT.scan[1];if(d>0&&d<.8){const n=49,o=new Float32Array(n*2);for(let j=0;j<n;j++){const q=pt(j/48*TAU,ricR+20+150*ease(d/.8));o[j*2]=q[0];o[j*2+1]=q[1]}poly(o,n,C.mint,3.5,1-d/.8,3.5)}}

/* ---------- placas ---------- */
function vSign(T,i,s){const a=VT.sign+i*.05,land=a+.58,out=VT.signOut+i*.05;if(T<a||T>out+.75)return;const k=T<land?ease((T-a)/(land-a)):1,q=T>out?easeIn((T-out)/.62):0;let z=xlerp(.05,1,k)*(1+q*5);const cx=[470,1450][i],cy=284,vx=960,vy=430,m=z>1?z:Math.pow(z,.8),x=lerp(vx,cx,m),y=lerp(vy,cy,m),w=780,h=316;
 X.save();X.globalAlpha=cl((T-a)*5)*(1-L(q,.45,1));X.translate(x,y);X.scale(z,z);const g=X.createLinearGradient(-w/2,-h/2,w/2,h/2);g.addColorStop(0,"#0A3223");g.addColorStop(1,"#0F4A32");X.fillStyle=g;X.beginPath();X.roundRect(-w/2,-h/2,w,h,24);X.fill();X.strokeStyle=rgba(C.mint);X.lineWidth=4;X.beginPath();X.roundRect(-w/2+10,-h/2+10,w-20,h-20,16);X.stroke();
 setFont("sans",232);const d=X.measureText(s[0]).width;X.fillStyle=gradf(-w/2+46,d);X.fillText(s[0],-w/2+42,82);setFont("body",38);X.fillStyle=rgba(C.on);s[1].split("\n").forEach((l,j)=>X.fillText(l,-w/2+72+d,-8+j*50));X.restore();
 G.save();G.translate(x,y);G.scale(z,z);G.strokeStyle=rgba(C.mint,.6*(1-q));G.lineWidth=10;G.beginPath();G.roundRect(-w/2,-h/2,w,h,24);G.stroke();G.restore()}

/* ---------- quadro ---------- */
const PORD=["prof","trip","map","pers","coins","mus","bar"];
function amb(x,y,r,col,a){if(a<.005)return;X.save();X.globalCompositeOperation="lighter";const g=X.createRadialGradient(x,y,0,x,y,r);for(let j=0;j<=6;j++){const q=j/6;g.addColorStop(q,rgba(col,a*Math.pow(1-q,1.8)))}X.fillStyle=g;X.fillRect(0,0,W,H);X.restore()}
function frameVW(T){VQ={T,k:ss(T,58,69)};const t=T-NSH,reset=()=>{base=[1,0,0];X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.globalCompositeOperation="source-over";setCam({})};
 bg(lerp(VWA-NSH,VWB-NSH-VWSH,(T-VWA)/(VWB-VWA)));reset();dashCam(T);const tq0=P(...dash(1310,-20)),top=tq0?tq0[1]:1200,rc=roadCam(T,top),A=1-L(T,69.3,69.95);
 if(T<57.2){SCG.a(t);reset()}setCam(rc);road(T);reset();if(T>69.3){bvBack(T+10);reset()}if(T<56.75){thread(t,false);reset()}else if(T<58.5){vThread(T,rc,top);reset()}bloom(1);reset();
 const lf=fade(T,VT.lift,63.4,VT.back+.05,66.9),dim=.80*lf;
 if(T>56.3&&A>0){dashCam(T);slab(T,A);for(const k of PORD)drawLayer(k,T,A);
  /* no fundo do celular a central recua para a sombra */if(dim>0){X.fillStyle=rgba([6,9,10],dim);X.fillRect(0,0,W,H)}}
 reset();{const c=ss(T,VT.ok+.1,VT.ok+.7),o=lf*(1-c);amb(470,620,1150,[235,96,20],.62*o);amb(1500,900,900,[210,90,30],.22*o);amb(470,620,300+1250*ease((T-VT.ok-.1)/.8),[26,110,235],.80*lf*c);amb(1500,500,900,[20,80,190],.35*lf*c);/* o painel guarda o azul depois do toque */const af=fade(T,66.4,67,68.9,69.5);amb(480,860,820,[26,110,235],.34*af)}
 dashCam(T);reader(T);reset();if(T>=58.5){vThread(T,rc,top);reset()}dashCam(T);if(A>0&&T<VT.lift+.8||T>66.3)navArrow(T,A*(1-lf));reset();bloom(.95);
 if(T>59&&A>0){dashCam(T);drawCar(T,A)}reset();phone(T);reset();if(T>69.85){bvFront(T+10);reset()}bloom(.9);
 if(T<57.2){SCG.b(t);reset()}vignette(X);
 if(T<57.2){SCG.c(t);reset()}
 /* textos */const o=VT.sayOut;if(T<59.3){scrim(960,240,1250,280,.62*L(T,VT.say,56.5)*(1-L(T,o,o+.35)));const z={dur:.62,st:.009,q:.32,al:"c"};line(D.s6[0],960,212,T,VT.say,o,{s:100,...z});line(D.s6[1],960,350,T,VT.say+.14,o+.03,{k:"serif",s:146,col:C.mint,...z})}
 room(D.r6a,T,56.7,68.9,120,46);D.n6.forEach((s,i)=>vSign(T,i,s));reset();bloom(.6);if(T>70){bvText(T+10);reset()};VQ=null}

/* central completa, parada, para a miniatura da planta e para o fragmento da primeira cena */
function vwStill(){const c=off(DWD,DHT),x=c.x,T=68;x.beginPath();x.roundRect(0,0,DWD,DHT,37);x.clip();const g=x.createLinearGradient(0,0,0,DHT);g.addColorStop(0,"#2A353E");g.addColorStop(1,"#07090A");x.fillStyle=g;x.fillRect(0,0,DWD,DHT);txt(x,"7:21   Sex 10 Fev",36,58,34,500);x.drawImage(VS.sig,2440,26);for(const k of PORD){const[a,b,w,h]=PN[k].b;x.drawImage(layer(k,T),a,b,w,h)}x.drawImage(TX.car,CARD0[0]-CARD0[2]/2,CARD0[1]-CARD0[2]*CAH/2,CARD0[2],CARD0[2]*CAH);
 x.lineJoin="round";x.lineWidth=9;x.strokeStyle=rgba(C.mint);x.beginPath();ROUTR.forEach((p,i)=>x[i?"lineTo":"moveTo"](PN.map.b[0]+p[0],PN.map.b[1]+p[1]));x.stroke();x.strokeStyle="rgba(191,240,210,.9)";x.lineWidth=16;x.beginPath();x.roundRect(0,0,DWD,DHT,37);x.stroke();TX.vw=tex(c)}
