/* As cenas do filme. Cada cena tem fundo (a), frente (b), textos (c) e o caminho do fio (th).
   As cenas 7 a 10 foram escritas antes da GetNinjas e contam o tempo num relógio próprio: tempo do filme menos LATE.
   A negociação da GetNinjas (negociacao.js) para esse relógio por NSH segundos no meio da cena 6, e a Coops (coops.js)
   por mais COSH segundos entre o Banco BV e os times: frame() converte. */
"use strict";
const DURATION=101,LATE=8,N=420;
const T0=[0,7,13,25,35,42,50,60,70,76,83];
let SIL,TX={};
const path=()=>new Float32Array(N*2);
/* ---------- texturas preparadas uma vez ---------- */
const FILES={cpf:"flutter-acesso-informe-cpf",conta:"flutter-acesso-conta-encontrada",dep:"flutter-acesso-primeiro-deposito",id:"flutter-acesso-confirmar-identidade",sini:"santander-way-inicio",sfat:"santander-way-fatura",slim:"santander-way-limite",sbat:"santander-way-bateu-ganhou",smen:"santander-way-menu",wpdp:"wine-pagina-de-produto",wcli:"wine-area-do-cliente",vw:"volkswagen-central-multimidia",bv:"bv-ecossistema",vagenda:"volkswagen-app-agenda",vcarro:"volkswagen-app-carro",gn1:"getninjas-tela-valores",gn2:"getninjas-mapa-hoje",gvi:"getninjas-tela-vitrine-inicio",gvp:"getninjas-tela-vitrine-progresso",gne:"getninjas-tela-negociacao",wcheck:"wine-checkout",bvr:"bv-roadmap-horizontes"};
/* áreas com a marca da casa de apostas, em pixels da imagem original: [x,y,w,h,cor] */
const BRAND={cpf:[[370,200,380,112,"#0a1624"],[225,2390,680,100,"#0a1624"]],conta:[[370,200,380,112,"#0a1624"],[225,2390,680,100,"#0a1624"]],dep:[[690,160,390,112,"#ffffff"],[225,2345,680,105,"#ffffff"]],id:[[225,2245,680,90,"#ffffff"]]};
function phoneTex(im,w,h,key){const b=Math.round(w*.032),R=w*.12,c=off(w+b*2,h+b*2),x=c.x;x.fillStyle="#0b100e";x.beginPath();x.roundRect(0,0,c.width,c.height,R+b);x.fill();x.save();x.beginPath();x.roundRect(b,b,w,h,R);x.clip();x.drawImage(im,b,b,w,h);
 if(HIDE_BET_BRAND&&BRAND[key])for(const q of BRAND[key]){x.fillStyle=q[4];x.fillRect(b+q[0],b+q[1],q[2],q[3])}
 x.restore();const g=x.createLinearGradient(0,0,c.width,c.height*.4);g.addColorStop(0,"rgba(255,176,134,1)");g.addColorStop(.35,"rgba(120,130,125,.7)");g.addColorStop(1,"rgba(191,240,210,1)");x.strokeStyle=g;x.lineWidth=w*.012;x.beginPath();x.roundRect(x.lineWidth/2,x.lineWidth/2,c.width-x.lineWidth,c.height-x.lineWidth,R+b);x.stroke();return tex(c)}
function cardTex(im,sx,sy,sw,sh,r){const c=off(sw,sh),x=c.x;x.beginPath();x.roundRect(0,0,sw,sh,r);x.clip();x.drawImage(im,sx,sy,sw,sh,0,0,sw,sh);x.strokeStyle="rgba(191,240,210,.9)";x.lineWidth=Math.max(3,sw*.006);x.beginPath();x.roundRect(0,0,sw,sh,r);x.stroke();return tex(c)}
const NODES=[ /* mapa do BV, na ordem em que acendem: x,y,w,h na imagem */
 [139,988,488,90],[139,670,488,114],[139,358,488,114],[917,361,491,90],[917,534,491,649],[917,1241,491,442],[1677,639,491,170],[1677,349,491,114]];
const TAGS=[[845,386,150,36],[1012,386,98,36],[1128,386,86,36],[1235,384,106,38]];
async function loadAll(){const ims={};await Promise.all(Object.entries(FILES).map(([k,f])=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{ims[k]=i;ok()};i.onerror=()=>no(new Error(f));i.src=IMG+f+".webp"})));
 await Promise.all(["800 90px Inter","500 30px Inter",'italic 400 90px "Instrument Serif"','400 90px "Instrument Serif"','500 22px "JetBrains Mono"'].map(f=>document.fonts.load(f,"Aãé9%")));await document.fonts.ready;
 for(const k of["cpf","conta","dep","id","sini","sfat","slim","sbat","smen","vagenda","vcarro","gn1"])TX[k]=phoneTex(ims[k],ims[k].naturalWidth,ims[k].naturalHeight,k);
 for(const k of["wpdp","vw","bv","gn2","wcheck","bvr"])TX[k]=cardTex(ims[k],0,0,ims[k].naturalWidth,ims[k].naturalHeight,ims[k].naturalWidth*.014);
 for(const k of["gvi","gvp","gne"])TX[k]=tex(ims[k]);/* estas telas já vêm com a moldura do aparelho */TX.mods=D.mg.map(modTex);
 TX.prof=cardTex(ims.wcli,26,272,544,500,40);TX.nodes=NODES.map(n=>cardTex(ims.bv,...n,n[3]<200?n[3]*.42:60));
 TX.tags=TAGS.map(q=>{const s=3,c=off((q[2]+26)*s,(q[3]+18)*s),x=c.x;x.fillStyle="#fff";x.beginPath();x.roundRect(0,0,c.width,c.height,c.height/2);x.fill();x.imageSmoothingQuality="high";x.drawImage(ims.wpdp,q[0],q[1],q[2],q[3],13*s,9*s,q[2]*s,q[3]*s);x.strokeStyle=rgba(C.mint2);x.lineWidth=7;x.beginPath();x.roundRect(4,4,c.width-8,c.height-8,c.height/2);x.stroke();return tex(c)});
 {const c=off(300,620);c.x.fillStyle="#050807";c.x.beginPath();c.x.roundRect(0,0,300,620,42);c.x.fill();c.x.strokeStyle="rgba(191,240,210,.45)";c.x.lineWidth=4;c.x.stroke();SIL=tex(c)}
 TX.sign=D.n6.map((_,i)=>null);TX.cards=D.c9.map(cardFace);negInit();coInit();grainInit()}
/* cartões de categoria do site, redesenhados com os ícones de lá */
const ICN={wheel:'<circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="2.2"/><path d="M3.6 10.6h6.3M14.1 10.6h6.3M12 14.2v6.4"/>',layers:'<path d="M12 3.5 21 8l-9 4.5L3 8l9-4.5Z"/><path d="M3 12.2l9 4.5 9-4.5M3 16.2l9 4.5 9-4.5"/>',sparkle:'<path d="M12 3.5c.6 3.6 2 5.4 5.4 6-3.4.6-4.8 2.4-5.4 6-.6-3.6-2-5.4-5.4-6 3.4-.6 4.8-2.4 5.4-6Z"/><path d="M18.5 15c.3 1.6.9 2.4 2.5 2.7-1.6.3-2.2 1-2.5 2.6-.3-1.6-.9-2.3-2.5-2.6 1.6-.3 2.2-1.1 2.5-2.7Z"/>',cpu:'<path d="M7 7h10v10H7zM10 3.5V7M14 3.5V7M10 17v3.5M14 17v3.5M3.5 10H7M3.5 14H7M17 10h3.5M17 14h3.5"/>',bolt:'<path d="M13 2.5 5 13.5h5.3L10 21.5l8-11.8h-5.3L13 2.5Z"/>',card:'<path d="M3 6h18v12H3zM3 10h18"/>',play:'<circle cx="12" cy="12" r="8.4"/><path d="M10.2 8.6 15.6 12l-5.4 3.4V8.6Z"/>',cap:'<path d="M12 4 21 8.3 12 12.6 3 8.3 12 4Z"/><path d="M7 10.3v4.1c0 1.5 2.2 3 5 3s5-1.5 5-3v-4.1"/><path d="M21 8.3v5.6"/>',grid:'<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',tag:'<path d="M12.2 3.5H20v7.8l-8.9 8.9-7.8-7.8 8.9-8.9Z"/><circle cx="16.2" cy="7.3" r="1.4"/>',chat:'<path d="M3.5 5h11v8h-6l-3 2.8V13h-2V5Z"/><path d="M17 9h3.5v8h-2v2.8l-3-2.8h-5v-1.5"/>',check:'<circle cx="12" cy="12" r="8.6"/><path d="m8 12.3 2.8 2.8L16 9.6"/>',bottle:'<path d="M10 2.5h4v5c0 2 2 2.6 2 5v9H8v-9c0-2.4 2-3 2-5v-5ZM8 14h8"/>'};
const CICN=[["wheel","card","bottle","wheel"],["layers","cpu","bolt","layers"],["play","cap","grid","sparkle"]],HERO=["wheel","layers","sparkle"];
const IP={};function icon(x,name,cx,cy,s,col,a){let p=IP[name];if(!p){const d=new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${ICN[name]}</svg>`,"image/svg+xml");p=new Path2D();d.querySelectorAll("path").forEach(e=>p.addPath(new Path2D(e.getAttribute("d"))));d.querySelectorAll("circle").forEach(e=>{const q=new Path2D();q.arc(+e.getAttribute("cx"),+e.getAttribute("cy"),+e.getAttribute("r"),0,TAU);p.addPath(q)});IP[name]=p}x.save();x.translate(cx-s/2,cy-s/2);x.scale(s/24,s/24);x.lineWidth=1.6;x.lineCap=x.lineJoin="round";x.strokeStyle=rgba(col,a);x.stroke(p);x.restore()}
function cardFace(t,i){const w=1080,h=940,c=off(w,h),x=c.x,r=rng(90+i);x.beginPath();x.roundRect(0,0,w,h,44);x.clip();const g=x.createLinearGradient(0,0,w*.6,h);g.addColorStop(0,"#141C18");g.addColorStop(.58,"#0A3223");g.addColorStop(1,"#0F4A32");x.fillStyle=g;x.fillRect(0,0,w,h);
 const cw=w/6,ch=135;let n=0;for(let a=1;a<6;a++){x.strokeStyle=rgba(C.on,.12);x.lineWidth=3.6;x.beginPath();for(let y=0;y<=540;y+=6)x.lineTo(a*cw+Math.sin(y/ch*Math.PI*2)*9,y);x.stroke()}
 for(let b=0;b<4;b++)for(let a=0;a<6;a++){if(b===1&&a===4){n++;continue}icon(x,CICN[i][n++%4],(a+.5)*cw,(b+.5)*ch,58,C.on,.2);x.fillStyle=rgba(C.on,.16);x.beginPath();x.arc((a+.5)*cw+cw*(.28+r()*.1),(b+.5)*ch+ch*.27,4+r()*2.5,0,TAU);x.fill()}
 icon(x,HERO[i],4.5*cw,1.5*ch,104,C.mint,1);x.fillStyle=rgba(C.on,.12);x.fillRect(0,540,w,3);
 x.fillStyle=rgba(C.on);x.font=F.serifr(104);t.forEach((l,k)=>x.fillText(l,66,690+k*112));
 x.strokeStyle=rgba(C.on,.3);x.lineWidth=5;x.beginPath();x.roundRect(2,2,w-4,h-4,42);x.stroke();return tex(c)}

/* ---------- fundo ---------- */
const BG=[ /* t, luz1, x,y,r,a, luz2, x,y,r,a */
 [0,"coral",.15,.7,.5,.10,"teal2",.8,.2,.7,.16],[6,"coral",.55,.5,.75,.24,"teal2",.1,.1,.6,.22],[7.6,"coral",.5,.56,.8,.15,"teal",.8,.4,.8,.18],[10.5,"teal",.62,.5,.95,.52,"coral",.02,.6,.4,.16],[14,"teal2",.7,.42,.7,.62,"coral",.1,.95,.7,.17],[19,"teal",.66,.4,.7,.45,"coral",.05,.9,.6,.12],[21,"g2",.5,.5,.95,.8,"teal",.2,.2,.8,.3],[27,"teal2",.75,.45,.75,.7,"coral",.0,.4,.6,.14],[31.5,"g1",.5,.45,.95,.85,"teal",.8,.25,.7,.25],[36,"coral",.72,.62,.55,.12,"teal2",.2,.2,.8,.4],[38.4,"teal2",.7,.6,.8,.42,"teal2",.15,.3,.7,.35],[40,"g2",.25,.5,.9,.7,"coral",.85,.7,.5,.1],[42.4,"coral",.55,.6,.85,.20,"teal2",.1,.15,.7,.35],[44.6,"coral",.62,.66,.85,.20,"teal2",.15,.3,.7,.42],[46.8,"g2",.5,.42,.9,.85,"coral",.0,.92,.55,.24],[49.4,"g1",.5,.45,.9,.75,"coral",.02,.8,.6,.26],[52,"teal2",.5,.36,.8,.65,"coral",.05,.55,.6,.24],[57,"g1",.65,.5,.9,.8,"coral",.02,.95,.6,.17],[62,"teal2",.4,.5,.8,.45,"coral",.8,.8,.6,.17],[68,"g1",.5,.4,1,.75,"coral",.95,.9,.6,.13],[72,"g0",.5,.4,.9,.85,"coral",.04,.1,.6,.15],[78,"g1",.5,.8,.8,.7,"teal",.08,.05,.8,.42],[83,"g1",.5,.85,.85,.75,"teal",.12,.02,.85,.46]];
const BGN={};
function bg(t){const df=(m,q)=>NG?nmix(v=>drift(v*m,q)):CO?cmix(v=>drift(v*m,q)):drift(t*m,q);let i=0;while(i<BG.length-2&&t>BG[i+1][0])i++;const a=BG[i],b=BG[i+1],k=cl((t-a[0])/(b[0]-a[0])),e=k*k*(3-2*k);const x=bgc.x,w=bgc.width,h=bgc.height;x.globalCompositeOperation="source-over";x.fillStyle=rgba(C.page);x.fillRect(0,0,w,h);x.globalCompositeOperation="lighter";
 for(const o of[1,6]){const col=mixc(C[a[o]],C[b[o]],e),px=(lerp(a[o+1],b[o+1],e)+.03*df(1.6,o))*w,py=(lerp(a[o+2],b[o+2],e)+.04*df(1.3,o+3))*h,r=lerp(a[o+3],b[o+3],e)*w,al=lerp(a[o+4],b[o+4],e);const g=x.createRadialGradient(px,py,0,px,py,r);for(let j=0;j<=6;j++){const q=j/6;g.addColorStop(q,rgba(col,al*Math.pow(1-q,1.7)))}x.fillStyle=g;x.fillRect(0,0,w,h)}
 X.save();X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation="source-over";X.globalAlpha=1;X.imageSmoothingQuality="high";X.drawImage(bgc,0,0,W,H);X.restore()}
/* rastros de longa exposição do retrato do site */
const STR=(()=>{const r=rng(77);return Array.from({length:26},()=>({x:r(),y:r(),l:.12+r()*.4,h:1+r()*3.4,s:.3+r()*1.2,c:r()<.55?0:1,d:.4+r()*.9}))})();
function streaks(sh,a,ylo=0,yhi=1){for(const s of STR){const L0=s.l*W,span=W+L0*2;let x=((s.x*span+sh*s.d*W)%span+span)%span-L0,y=(ylo+s.y*(yhi-ylo))*H;const g=G.createLinearGradient(x,0,x+L0,0),c=s.c?C.mint2:C.coral;g.addColorStop(0,rgba(c,0));g.addColorStop(.7,rgba(c,a*s.d));g.addColorStop(1,rgba(c,0));G.fillStyle=g;G.beginPath();G.ellipse(x+L0/2,y,L0/2,s.h*1.4,0,0,TAU);G.fill()}}
let GR=[];function grainInit(){const r=rng(5);{const c=off(256,256),d=c.x.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){const q=r()*255;d.data[i]=d.data[i+1]=d.data[i+2]=q;d.data[i+3]=6}c.x.putImageData(d,0,0);GR.push(c)}}
let VG;function vignette(x){if(!VG){VG=x.createRadialGradient(960,540,520,960,540,1180);VG.addColorStop(0,"rgba(5,8,7,0)");VG.addColorStop(1,"rgba(5,8,7,.5)")}x.fillStyle=VG;x.fillRect(0,0,W,H)}
function finish(x,t){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation="source-over";x.fillStyle=x.createPattern(GR[0],"repeat");x.fillRect(0,0,W,H)/* grão fixo, como a textura --grain do site: tira faixas dos degradês sem pesar no arquivo */}

/* amostra um caminho de tela em N pontos por comprimento */
function sample(p,o,n=N){let len=[0];for(let i=1;i<p.length;i++)len.push(len[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const T=len[len.length-1]||1;let k=0;for(let i=0;i<n;i++){const d=i/(n-1)*T;while(k<p.length-2&&len[k+1]<d)k++;const s=(d-len[k])/((len[k+1]-len[k])||1);o[i*2]=lerp(p[k][0],p[k+1][0],s);o[i*2+1]=lerp(p[k][1],p[k+1][1],s)}return o}
function spline(p,m=14){const o=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)];for(let j=0;j<m;j++){const s=j/m,s2=s*s,s3=s2*s;o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*s+(2*a[q]-5*b[q]+4*c[q]-d[q])*s2+(3*b[q]-a[q]-3*c[q]+d[q])*s3)))}}o.push(p[p.length-1]);return o}
function round(p,r){const o=[p[0]];for(let i=1;i<p.length-1;i++){const a=p[i-1],b=p[i],c=p[i+1],l1=Math.hypot(a[0]-b[0],a[1]-b[1])||1,l2=Math.hypot(c[0]-b[0],c[1]-b[1])||1,q=Math.min(r,l1/2,l2/2);const s=[b[0]+(a[0]-b[0])*q/l1,b[1]+(a[1]-b[1])*q/l1],e=[b[0]+(c[0]-b[0])*q/l2,b[1]+(c[1]-b[1])*q/l2];for(let j=0;j<=8;j++){const k=j/8;o.push([(1-k)*(1-k)*s[0]+2*k*(1-k)*b[0]+k*k*e[0],(1-k)*(1-k)*s[1]+2*k*(1-k)*b[1]+k*k*e[1]])}}o.push(p[p.length-1]);return o}
function morph(a,b,k,del=.3){const o=path();for(let i=0;i<N;i++){const u=i/(N-1),e=easeIO((k*(1+del)-u*del));o[i*2]=lerp(a[i*2],b[i*2],e);o[i*2+1]=lerp(a[i*2+1],b[i*2+1],e)}return o}

/* ================= 1 · emaranhado  /  2 · tese ================= */
const S1N=66,S1M=84,LY=600;
const STRA=(()=>{const r=rng(11);return Array.from({length:S1N},(_,i)=>{const f=()=>[1+Math.floor(r()*4),1+Math.floor(r()*5),r()*TAU,r()*TAU,.5+r()*.5];const side=r()*TAU,side2=side+Math.PI*(.7+r()*.6);return{x:f(),y:f(),z:f(),a:side,b:side2,el:(r()-.5)*1.1,el2:(r()-.5)*1.1,t:i===0?-.55:5.4*Math.pow(i/(S1N-1),.52)+.35,d:2.3-1.1*i/S1N,c:r(),w:.7+r()*1.5,R:.65+r()*.6}})})();
STRA[0].a=Math.PI;STRA[0].el=0;STRA[0].d=2.9;
const FR=(()=>{const r=rng(31),k=["slim","wcheck","vagenda","gn2","sbat","bvr","vcarro","sfat","wpdp","gn1","smen","vw"];return k.map((n,i)=>({k:n,x:(r()-.5)*1500,y:(r()-.5)*760,z:(r()-.5)*800,ya:(r()-.5)*1.3,p:(r()-.5)*.6,ro:(r()-.5)*.5,t:1.3+i*.36,f:.55+r()*.5,ph:r()*TAU,sx:.05+r()*.35,sy:.05+r()*.4}))})();
const s1cam=t=>{const tk=Math.min(t,6);setCam({});const d=lerp(760,1330,easeIO(tk/6))-(t>6?(t-6)*26:0),y=-.5+tk*.13+(t>6?(t-6)*.012:0),pi=.10*Math.sin(tk*.5);setCam({x:-Math.sin(y)*d*Math.cos(pi),y:Math.sin(pi)*d,z:-Math.cos(y)*d*Math.cos(pi),yaw:y,pitch:pi,roll:.05*Math.sin(tk*.4)})};
function strandPt(s,u,tk){const R=470*s.R,q=TAU*u,w=tk*.16;const g=a=>a[4]*Math.sin(a[0]*q+a[2]+w)+(1-a[4])*Math.sin(a[1]*q*1.7+a[3]-w*.7);let x=g(s.x)*R*1.75,y=g(s.y)*R,z=g(s.z)*R;
 const e=u<.2?Math.pow(1-u/.2,2.2):u>.8?Math.pow((u-.8)/.2,2.2):0;if(e){const an=u<.5?s.a:s.b,el=u<.5?s.el:s.el2;x=lerp(x,Math.cos(an)*2400,e);z=lerp(z,Math.sin(an)*(Math.abs(an-Math.PI)<.01?1:1100),e);y=lerp(y,el*1100,e)}return[x,y,z]}
function strand2D(i,t){const s=STRA[i],tk=Math.min(t,6),o=[];const g=cl((tk-s.t)/s.d);if(g<=0)return null;const gu=g>=1?1:lerp(easeIO(g),g,.6);let last=null;for(let j=0;j<S1M;j++){const u=Math.min(j/(S1M-1),gu);const p=strandPt(s,u,tk),q=P(p[0],p[1],p[2]);if(q)last=q;o.push(last||[-200,540,.5,2000])}return{p:o,g}}
const lineY=(x,t)=>{const a=78*Math.exp(-3*Math.max(0,t-7.75))*L(t,7.2,7.75);return LY+a*Math.sin(t*34)*Math.sin((x+100)/2120*Math.PI*3)+3*Math.sin(x*.004+t*1.2)};
function pullK(i,u,t){const c=1-Math.abs(2*u-1),r=STRA[i].c;return easeIO((t-7-.42*c-.25*r)/.85)}
const SEG=S1M-1;
function s12(t,only){s1cam(t);const res=only?null:[];for(let i=only?0:S1N-1;i>=0;i--){const d=strand2D(i,t);if(!d)continue;const s=STRA[i],pull=t>7,o=new Float32Array(S1M*2);let zavg=0;
  for(let j=0;j<S1M;j++){let[x,y,sc]=d.p[j];zavg+=sc;if(pull){const u=j/SEG,k=pullK(i,u,t),lx=-120+2160*u;x=lerp(x,lx,k);y=lerp(y,lineY(lx,t)+(i%9-4)*3.2*(1-L(t,8,8.8)),k)}o[j*2]=x;o[j*2+1]=y}
  if(only)return o;res.push({o,s,g:d.g,sc:zavg/S1M,i})}return res}
const front2=t=>lerp(-150,2200,IO(t,8.3,10.1));
const SC1={a(t){streaks(t*.05,.10*L(t,0,3));if(t>8.9)return;const L0=s12(t),fz=t>6&&t<7?1:0;
  /* fragmentos de telas presos no nó */
  const fade=1-L(t,7.05,7.7);if(fade>0)for(const f of FR){const tk=Math.min(t,6);const a=L(tk,f.t,f.t+.5)*(.30+.34*Math.pow(.5+.5*Math.sin(tk*TAU*f.f*.7+f.ph),2))*fade;if(a<.02)continue;s1cam(t);const tx=TX[f.k],sw=.55,sh=.42,asp=(tx.w*sw)/(tx.h*sh),h=210,w=Math.min(h*asp,420);surf(tx,plane(f.x,f.y+tk*6,f.z,w,h,f.ya+tk*.07,f.p,f.ro),5,4,{src:[f.sx,f.sy,sw,sh],a});quad([[0,0],[1,0],[1,1],[0,1]].map(q=>plane(f.x,f.y+tk*6,f.z,w,h,f.ya+tk*.07,f.p,f.ro)(q[0],q[1])),rgba([40,16,6],.28*a),rgba(C.coral,a*.8),1.5,3)}
  for(const l of L0){if(l.i===0)continue;const out=t>7.9?1-L(t,7.9+.6*l.s.c,8.3+.6*l.s.c):1;const near=cl((l.sc-.55)/1.1);const col=mixc(mixc([150,52,22],C.coral,cl(near*1.5)),C.hot,l.s.c>.8?.75:0);poly(l.o,S1M,col,l.s.w*(1+near*1.9),(.38+.55*near)*out,2.1);
   if(l.g<1){const e=S1M*2-2;dot(l.o[e],l.o[e+1],3.2*(1+near),C.hot,1,3.4)}}},
 b(){},
 c(t){const a=t<6?L(t,1.4,2.4):1-L(t,6.95,7.3);scrim(740,610,1400,430,.9*a);line(D.s1[0],118,520,t,1.5,6.9,{s:104});line(D.s1[1],110,710,t,2.3,6.95,{k:"serif",s:232,col:[255,190,152]})},
 th(t){const o=s12(t,true),r=path();const cr=(a,b,c,d,s)=>.5*(2*b+(c-a)*s+(2*a-5*b+4*c-d)*s*s+(3*b-a-3*c+d)*s*s*s);for(let i=0;i<N;i++){const q=i/(N-1)*SEG,j=Math.min(SEG-1,q|0),k=q-j,a=Math.max(0,j-1),d=Math.min(SEG,j+2);for(const z of[0,1])r[i*2+z]=cr(o[a*2+z],o[j*2+z],o[j*2+2+z],o[d*2+z],k)}return r},
 w:t=>lerp(3,5,L(t,6,9)),col:()=>0,front:true};
const SC2={a(t){if(t<8.9&&t>=7)SC1.a(t);streaks(t*.12+2.4*EI(t,12,13.6),.16*L(t,8.6,10),.25,.85);
  const f=front2(t);if(t>8.3&&t<10.2){/* poeira de luz solta pela passagem */const r=rng(9);for(let i=0;i<150;i++){const x=r()*1920,v=r(),dt=t-8.3-(x/1920)*1.2-.1;const y0=(r()-.5);if(dt<0||dt>1.2)continue;dot(x+dt*60,LY+y0*320*ease(dt/1.2),1.2+v*2.2,mixc(C.coral,C.mint,cl(dt*2)),(1-dt/1.2)*.9,2)}}},b(){},
 c(t){const ex=-2300*EI(t,11.95,13.25),f=front2(t);if(t<8.2||t>13.4)return;const pass=(str,k,s,x,y,down,par,col,a0)=>{X.save();X.beginPath();if(down)X.rect(-3000,LY+7,8000,620);else X.rect(-3000,0,8000,LY-7);X.clip();const d=lay(str,k,s);setFont(k,s);for(let i=0;i<str.length;i++){const cx=x+d.x[i];let lo=8.3,tt=8.3+1.8*invIO((cx+s*.25+150)/2350);const p=ease((t-tt)/1.0);if(p<=0)continue;X.fillStyle=rgba(mixc(C.coral,col,cl(p*1.5-.5)));X.fillText(str[i],cx+ex*par,y+(down?-1:1)*(1-p)*s*1.05)}X.restore()};
  scrim(700+ex,LY-90,1000,230,.4*L(t,8.6,9.6));
  pass(D.s2[0],"sans",176,112,LY-52,false,1,C.on);pass(D.s2[1],"serif",400,960,LY+308,true,1.25,C.mint);
  const na=L(t,10.2,10.9);X.save();X.translate(ex*.8,0);line(D.name,122,LY+92,t,10,99,{s:44,down:false});X.restore()},
 th(t){const o=path();if(t<9.4){return SC1.th(t)}for(let i=0;i<N;i++){const x=-120+2160*i/(N-1);o[i*2]=x;o[i*2+1]=lineY(x,t)}return o},
 w:t=>5+2*Math.exp(-Math.pow(t-9.2,2)*3),col(t,u){const f=(front2(t)+120)/2160;return cl((f-u)/.05)},bead:t=>t>8.3&&t<10.1?(front2(t)+120)/2160:-1,front:true};
/* inverso numérico de easeIO, para a letra nascer quando a luz passa */
const INV=(()=>{const n=600,o=[];for(let i=0;i<=n;i++){let lo=0,hi=1;for(let k=0;k<30;k++){const m=(lo+hi)/2;easeIO(m)<i/n?lo=m:hi=m}o.push(lo)}return o})();
const invIO=v=>INV[Math.round(cl(v)*600)];

/* ================= 3 · Flutter ================= */
const DZ=1500,DW=105,DH=390;
const PH3=["cpf","conta","dep","id"],PT3=[15.4,16.35,17.3,18.25];
const c3=t=>{const inn=E(t,12.3,14.4),push=IO(t,18.95,20.5),k=IO(t,14.6,18.6);return{x:lerp(1500,0,inn)+20*drift(t,1)+30*k,y:lerp(200,190,inn)+8*drift(t,2),z:lerp(-520,-210,inn)+t*4+lerp(0,90,k)+push*1900,yaw:lerp(-.33,-.012,push)+.012*drift(t,3),pitch:lerp(.05,.02,push),roll:.006*drift(t,5),cy:540}};
const REF3={x:30,y:190,z:-60,yaw:-.33,pitch:.05};
const PW3=(()=>PH3.map((_,k)=>{const d=[1010,940,870,800][k],sx=[1010,1248,1490,1738][k];return C2W((sx-960)/1200*d,12,d,REF3)}))();
const FREE=t=>{let f=.10;PT3.forEach((p,k)=>f+=.215*E(t,p+.25,p+1));return f};
const PPL=(()=>{const r=rng(21);return Array.from({length:620},(_,i)=>({t:9.2+r()*10.6,x:(r()-.5),y:r(),q:r(),v:520+r()*260,back:Math.pow(r(),1.4)*560,w:r()*TAU,s:.7+r()*1.1}))})();
const relT=(()=>{const tab=[];for(let i=0;i<=1200;i++)tab.push(FREE(9+i/100));return q=>{if(q<tab[0])return 0;for(let i=0;i<=1200;i++)if(tab[i]>=q)return 9+i/100;return 1e9}})();
PPL.forEach(p=>p.rel=relT(p.q));
const SC3={a(t){streaks(t*.1+2.4*E(t,12.4,14),.12*(1-L(t,20,21)),.0,.5);
  if(t<21){const c=c3(t);setCam(c);const ap=L(t,12.4,13.2),gl=FREE(t);
   /* piso e paredes do corredor */
   for(let i=0;i<26;i++){const z=-300+((i*90-(0))%2340);const a=.20*ap*cl((z+400)/500);const p=P(-300,0,z),q=P(300,0,z);if(p&&q)seg(p[0],p[1],q[0],q[1],mixc(C.coral,C.mint,cl(z/DZ-.1)),1,a,0)}
   for(const sx of[-1,1])for(let j=0;j<6;j++){const y=j*130;const p=P(sx*300,y,c.z+40),q=P(sx*lerp(300,DW,.0),y,DZ);if(p&&q)seg(p[0],p[1],q[0],q[1],mixc(C.coral,C.mint2,.4),1,.13*ap,0)}
   /* luz da porta */
   const pc=P(0,DH/2,DZ);if(pc){const r=pc[2]*DH*(1.1+gl*1.4);const g=G.createRadialGradient(pc[0],pc[1],0,pc[0],pc[1],r);g.addColorStop(0,rgba(C.mint,(.16+.30*gl)*ap*(1-.8*L(t,19.2,19.9))));g.addColorStop(1,rgba(C.mint,0));G.fillStyle=g;G.fillRect(0,0,W,H);const pushf=L(t,19.1,19.8);quad([[-DW,0,DZ],[DW,0,DZ],[DW,DH,DZ],[-DW,DH,DZ]],rgba(C.mint,(.12+.34*gl)*L(t,13.4,14)*(1-pushf)))}
   /* pessoas */
   const stop=q=>DZ-46-q.back;for(const p of PPL){const ta=p.t+ (stop(p)+500)/p.v;let z,k=0,st=0;const go=Math.max(ta,p.rel+p.back/900);if(t<p.t)continue;if(t<ta){const f=(t-p.t)/(ta-p.t);z=lerp(-500,stop(p),f*(2-f)*.5+f*.5)}else if(t<go){z=stop(p)+Math.sin(t*3+p.w)*7;st=1}else{const d=t-go;z=stop(p)+90*d+900*d*d;k=cl(d*2.2)}
    if(z>5200)continue;const nar=cl((z-300)/(DZ-300)),wx=lerp(250,DW*.85,z>DZ?1:nar*nar);const x=p.x*2*wx+Math.sin(t*2.1+p.w)*4,y=14+p.y*lerp(210,190,nar);const q=P(x,y,z);if(!q)continue;const near=cl((q[3]-60)/250),r=Math.min(9,p.s*3.6*q[2]);const col=mixc(p.s>1.4?C.hot:C.coral,C.mint,k),al=ap*near*(st?.75+.25*Math.sin(t*5+p.w):.95);
    if(k>.1||(!st&&t<ta)){const q2=P(x,y,z-(k>.1?70+120*k:34));if(q2)seg(q2[0],q2[1],q[0],q[1],col,r*1.1,al*.5,2)}dot(q[0],q[1],r,col,al,2.2)}
  }
  if(t>19.5)warp(t,L(t,19.7,20.6)*(1-L(t,25,26)))},
 b(t){if(t<15.2||t>20.6)return;setCam(c3(t));PH3.forEach((k,i)=>{const e=E(t,PT3[i],PT3[i]+1.15);if(e<=0)return;const w=PW3[i],y=w[1]-760*(1-e)+5*drift(t*1.3,i),hh=[560,560,560,560][i];const yaw=-.33+lerp(-1.25,-.26,e)+.03*drift(t,i+9),dq=P(w[0],y,w[2]),fl=dq?cl((dq[3]-150)/430)*cl(1-(t-19.3)/.5):0;/* some ao passar pela câmera, sem corte */if(fl<=0)return;const pl=plane(w[0],y,w[2],hh*.462,hh,yaw,lerp(.35,0,e),0);device(TX[k],pl,{n:7,a:fl,th:12});const f=pl(.5,1.0),q=P(f[0],f[1]-8,f[2]);})},
 c(t){room(D.r3,t,13.7,18.8);room(D.r3,t,20.3,24.9);const f1=18.7;if(t<19.8){const a=L(t,13.4,14.3)*(1-L(t,18.9,19.4));scrim(370,560,700,430,.72*a);line(D.s3[0],116,430,t,13.7,f1,{s:88});line(D.s3[1],116,522,t,13.85,f1,{s:88});line(D.s3[2],112,650,t,14.35,f1+.05,{k:"serif",s:126,col:[255,190,152]});line(D.s3[3],112,762,t,14.5,f1+.05,{k:"serif",s:126,col:[255,190,152]})}
  if(t>19.4){const k=IO(t,21.75,22.4),sz=lerp(600,330,k),x=lerp(112,112,k),y=lerp(690,560,k);const ex=EI(t,24.92,25.5);X.save();X.translate(-1500*ex,0);scrim(900,560,1150,520,.5*L(t,19.6,20.2)*(1-ex));
   /* tamanho grande em textura única, para o número encolher sem trocar de fonte */
   X.save();X.translate(x,y);X.scale(sz/600,sz/600);num(D.n3[0][0],0,0,600,t,19.5,20.6,99);X.restore();
   const lx=lerp(136,122,k),ly=lerp(810,640,k),ls=lerp(56,38,k)/56;X.save();X.translate(lx,ly);X.scale(ls,ls);body(D.n3[0][1],0,0,t,20.0,99,{s:56,col:C.on});X.restore();
   num(D.n3[1][0],1120,450,190,t,22.3,22.9,99);body(D.n3[1][1],1128,512,t,22.2,99,{s:38,col:C.on});num(D.n3[2][0],1120,770,190,t,22.4,23.0,99);body(D.n3[2][1],1128,832,t,22.25,99,{s:38,col:C.on});X.restore()}},
 th(t){setCam(c3(t));const cz=cam.z;const pts=[];const add=(x,y,z)=>{const q=P(x,y,z);if(q)pts.push([q[0],q[1]])};for(let i=0;i<=20;i++)add(-300+ (i/20)*(300-DW)*Math.pow(i/20,3),0,lerp(cz+70,DZ,i/20));for(let i=0;i<=10;i++)add(-DW,DH*i/10,DZ);for(let i=0;i<=6;i++)add(lerp(-DW,DW,i/6),DH,DZ);for(let i=0;i<=10;i++)add(DW,DH*(1-i/10),DZ);for(let i=20;i>=0;i--)add(300-(i/20)*(300-DW)*Math.pow(i/20,3),0,lerp(cz+70,DZ,i/20));
  const o2=path();for(let i=0;i<N;i++){const u=i/(N-1),x=-80+2080*u;o2[i*2]=x;o2[i*2+1]=lerp(930,948,IO(t,21.9,22.8))+26*Math.sin(u*7-t*1.7)*(.5+.5*Math.sin(u*2.3+t*.6))}
  if(t>20.4||pts.length<6)return o2;const o1=sample(pts,path());return t>19.3?morph(o1,o2,L(t,19.3,20.4)):o1},
 w:()=>4.5,col:(t,u)=>{const f=FREE(t);return t>19.4?lerp(cl(f),1,L(t,19.4,20)):cl(1-Math.abs(u-.5)*lerp(6,1.6,f)+f*.4)},front:false};
const WP=(()=>{const r=rng(55);return Array.from({length:240},()=>({a:r()*TAU,r:.25+r()*1.2,z:r(),s:.6+r(),c:r()}))})();
function warp(t,a,sp=.16){if(a<.01)return;for(const p of WP){const z=1-((p.z+t*sp*p.s)%1),d=z*2.2+.06,d2=d+.05;const x=960+Math.cos(p.a)*p.r*760/d,y=540+Math.sin(p.a)*p.r*430/d,x2=960+Math.cos(p.a)*p.r*760/d2,y2=540+Math.sin(p.a)*p.r*430/d2;if(x<-80||x>W+80||y<-80||y>H+80)continue;seg(x2,y2,x,y,p.c>.82?C.coral:C.mint2,1+1.6/d*.5,a*cl(z*4)*cl((1-z)*3)*.5,2)}}

/* ================= 4 · Santander Way ================= */
const PH4=["sini","sfat","slim","sbat","smen"];
const POS4=[[1180,250,1250,-.35,-.09],[1660,300,1050,-.5,.07],[1310,770,1350,.28,.05],[1735,820,1150,-.25,-.10],[960,810,1050,.4,.12]];
const DEV=[1330,540];
const st4=(i,t)=>{const a=POS4[i],e=E(t,25.15+i*.09,26.45+i*.1),al=IO(t,27.75+i*.05,28.75),co=IO(t,28.75,29.35);const f=1200;const lx=a[0]+22*drift(t*1.4,i)+1500*(1-e),ly=a[1]+26*drift(t*1.2,i+4)-(i%2?-1:1)*200*(1-e);
 const off5=(i-1.6)*lerp(1,0,co);const x=lerp((lx-960)/f*a[2],(DEV[0]-960)/f*1000+off5*92,al),y=lerp(-(ly-540)/f*a[2],-off5*26,al),z=lerp(a[2],1000+off5*150,al);
 return{x,y,z,yaw:lerp(a[3]+.12*drift(t*1.3,i+7)-1.1*(1-e),lerp(-.62,-.10,co),al),roll:lerp(a[4]+.05*drift(t,i+2),0,al),pitch:lerp(.1*drift(t*1.1,i+12),lerp(.14,0,co),al),h:lerp(500,700,al)}};
const zoom4=t=>{let q=xlerp(1,.0165,IO(t,29.9,31.6));q*=1-.05*L(t,31.6,34.5);if(t>34.4)q*=xlerp(1,46,easeIn((t-34.4)/1.25));return q};
const s4c=t=>{const e=IO(t,29.9,31.6);return[lerp(DEV[0],1130,e),lerp(DEV[1],500,e)]};
const SC4={a(t){streaks(t*.12+2.2*E(t,25,26.6),.13*(1-L(t,29.5,30.5)));setCam({});if(t>=29.85){field4(t);return}
  if(t<29.4)for(let i=0;i<5;i++){if(i===2)continue;const o=ln4(i,t);poly(o,N,mixc(C.coral,C.mint,L(t,28.2,29)),2.6,(L(t,25.3,26)*.95)*(1-L(t,28.9,29.3)),2.6)}},
 b(t){if(t>=29.85||t<25)return;setCam({});const ord=[4,3,2,1,0].map(i=>[i,st4(i,t)]).sort((a,b)=>b[1].z-a[1].z);const only=t>29.38;for(const[i,s]of ord){if(only&&i)continue;device(TX[PH4[i]],plane(s.x,s.y,s.z,s.h*.519,s.h,s.yaw,s.pitch,s.roll),{n:only?8:6,th:12})}
  if(t>29&&t<29.9){const k=L(t,29.05,29.85);X.strokeStyle=rgba(C.mint,(1-k)*.8);const s=1+ease(k)*.35,w=440*s,h=850*s;for(const x of[X,G]){x.strokeStyle=rgba(C.mint,(1-k)*.8);x.lineWidth=x===G?8:3;x.beginPath();x.roundRect(DEV[0]-w/2,540-h/2,w,h,60);x.stroke()}}},
 c(t){room(D.r4,t,25.9,34.5);const e=30.0;if(t<31){scrim(400,540,820,430,.66*L(t,25.8,26.6)*(1-L(t,30,30.6)));const l=D.s4;const s=fitS(l[0],"sans",92,770);line(l[0],116,440,t,26.0,e,{s});line(l[1],116,440+s*1.13,t,26.9,e,{s});line(l[2],110,440+s*1.13+160,t,28.85,e+.05,{k:"serif",s:156,col:C.mint})}
  if(t>30.8){scrim(740,590,1500,470,.94*L(t,30.9,31.6)*(1-L(t,34.5,35)));scrim(560,830,820,170,.6*L(t,31.2,31.8)*(1-L(t,34.5,35)));num(D.n4[0],108,700,470,t,30.95,31.9,34.5);body(D.n4[1],122,800,t,31.35,34.5,{s:44,col:C.on})}},
 th(t){setCam({});if(t<29.85&&t<30){return ln4(2,t)}const o2=path(),z=zoom4(t),c=s4c(t),o1=ln4(2,29.8,[c[0]-216*z,c[1]+200*z]);for(let i=0;i<N;i++){const u=i/(N-1),a=(u-.5)*150,b=16*Math.sin(u*7.5+t*.15)+8*Math.sin(u*15);const q=f4(a,b,t,z,c);o2[i*2]=q?q[0]:-200;o2[i*2+1]=q?q[1]-6:900}return t<30.7?o1:t<31.6?morph(o1,o2,L(t,30.7,31.6)):o2},
 w:()=>4,col:(t,u)=>t<29.4?L(t,28.2,29):1,front:t=>t>29.85};
function fitS(str,k,s,w){const d=lay(str,k,s).w;return d>w?s*w/d:s}
function ln4(i,t,end){const s=st4(i,t);const q=plane(s.x,s.y,s.z,s.h*.519,s.h,s.yaw,s.pitch,s.roll)(0.02,lerp(.5,.74,IO(t,27.75,28.9))),p=end||P(q[0],q[1],q[2]);const o=path(),y0=[180,330,560,830,1010][i],al=IO(t,27.75,28.9),ya=lerp(y0+40*drift(t,i+20),930,al);const x0=-90,x3=p[0],y3=p[1];const x1=lerp(520+i*40,760,al),y1=ya+lerp(i%2?190:-190,0,al)*(1+.3*drift(t*1.3,i)),x2=x3-lerp(320,240,al),y2=y3+lerp(i%2?-160:160,0,al);for(let j=0;j<N;j++){const u=j/(N-1),v=1-u;o[j*2]=v*v*v*x0+3*v*v*u*x1+3*v*u*u*x2+u*u*u*x3;o[j*2+1]=v*v*v*ya+3*v*v*u*y1+3*v*u*u*y2+u*u*u*y3}return o}
/* campo de aparelhos: a,b são linhas e colunas; o aparelho da cena é o 0,0 */
function f4(a,b,t,q,c){const SP=780,ph=lerp(0,.44,IO(t,29.7,31.2)),D0=1000/q;const wy=Math.sin(a*.11+t*.9)*Math.cos(b*.13-t*.6)*SP*1.7*L(t,30.4,31.8);const x=a*SP,z=D0+b*SP*Math.cos(ph),y=b*SP*Math.sin(ph)+wy-(0);if(z<300)return null;const s=1200/z;return[c[0]+x*s,c[1]-y*s,s,z]}
function field4(t){const q=zoom4(t),c=s4c(t),show=L(t,30.1,31.1)*(.2+.8*L(t,30.5,31.3)),fo=1-L(t,35.0,35.65);const o0=f4(0,0,t,q,c);const lit=.5;for(let b=62;b>=-44;b--)for(let a=-78;a<=78;a++){if(!a&&!b)continue;const p=f4(a,b,t,q,c);if(!p||p[0]<-30||p[0]>W+30||p[1]<-30||p[1]>H+30)continue;const h=700*p[2]*.86,w=h*.5;if(h>520)continue;const r=Math.hypot(a,b*1.1),wv=Math.exp(-Math.pow((r-(t-31)*26)/7,2))+Math.exp(-Math.pow((r-(t-32.4)*26)/7,2)),hs=((a*73856093^b*19349663)>>>0)%97/97;const near=cl(p[2]*34);const on=cl(wv*.75+(hs<.14?.5:0));const al=show*fo*cl(.13+near*.42+on*.42)*(h>120?cl(1-(h-120)/400):1);X.fillStyle=rgba(mixc(C.teal,C.mint,on),al);if(h>22){X.beginPath();X.roundRect(p[0]-w/2,p[1]-h/2,w,h,w*.16);X.fill()}else X.fillRect(p[0]-w/2,p[1]-h/2,Math.max(1.6,w),Math.max(2.4,h));if(on>.45&&h<60){G.fillStyle=rgba(C.mint2,al*.2);G.fillRect(p[0]-w,p[1]-h*.8,Math.max(5,w*2),Math.max(6,h*1.6))}}
 const h=700*1200/(1000/q);if(h>16&&fo>0){const s=st4(0,t),k=IO(t,29.9,31.6);const hh=h,ww=h*.519;X.save();X.globalAlpha=1;const ya=s.yaw*(1-k);const cx=o0[0],cy=o0[1];if(h>1500)return;const f=(u,v)=>{const x=(u-.5)*700*.519,y=(.5-v)*700,z=1000/q-x*Math.sin(ya),x1=x*Math.cos(ya),sc=1200/z;return[cx+x1*sc,cy-y*sc]};surf(TX.sini,f,h>200?6:1,h>200?8:1,{a:fo*(t>33&&h>700?cl(1-(h-700)/800):1)});X.restore()}
 if(o0&&fo>0&&t>30.6&&t<35)dot(o0[0],o0[1],lerp(0,10,L(t,31,31.6)),C.mint,.95*L(t,30.9,31.6)*(1-.65*L(t,31.6,32)),3)}

/* ================= 5 · Wine ================= */
const BOT=(()=>{const h=[];const cx=1211,add=(x,y)=>h.push([x,y]);add(0,1537);add(80,1537);add(108,1520);add(114,1490);for(let y=1440;y>=900;y-=60)add(114,y);add(110,862);add(98,825);add(78,792);add(58,765);add(47,735);add(43,700);for(let y=650;y>=560;y-=45)add(42,y);add(46,535);add(42,517);add(0,514);const r=h.slice().reverse();return[...h.map(p=>[cx-p[0],p[1]]),...r.map(p=>[cx+p[0],p[1]])]})();
const wp=t=>{const a=IO(t,36.2,37.5),b=IO(t,39,40.3),f=E(t,34.9,36.4);const z=lerp(lerp(1520,2560,a),2850,b)-(t-36)*14;const sx=lerp(lerp(1330,1395,a),1500,b)+1500*easeIn((t-41.45)/1.0);const ya=lerp(lerp(0,.34,a),.62,b)+.02*drift(t,2),pi=lerp(0,.05,a);return(u,v)=>{const x=u*2420-1211,y=-(v*1578-1028),n=0;const y2=y*Math.cos(pi),z1=y*Math.sin(pi);return[(sx-960)/1200*z+x*Math.cos(ya)+z1*Math.sin(ya),y2+6*drift(t,4)-10,z-x*Math.sin(ya)*-1+z1*Math.cos(ya)]}};
const PROF=[1690,300];const TG=[[985,905],[1215,960],[1410,905],[1615,955]];
const SC5={a(t){streaks(t*.1,.10*L(t,35.5,37),.1,.9);
  if(t>35.2)warp(t,.0);const r=rng(66);for(let i=0;i<60;i++){const x=(r()*1.2-.1+t*.006*(r()+.3)-.2)*W,y=r()*H,s=r();dot(x,y,1+s*2.4,s>.6?C.coral:C.mint2,.35*L(t,35.3,36.5)*(.5+.5*Math.sin(t*1.3+i)),2)}
  if(t>36.1){setCam({});const f=wp(t),k=L(t,36.2,37.6);{const o=IO(t,36.15,37.5),u0=lerp(.44,0,o),u1=lerp(.56,1,o),v0=lerp(.31,0,o),v1=lerp(.99,1,o);const cr=[f(u0,v0),f(u1,v0),f(u1,v1),f(u0,v1)];X.save();if(o<1){const q=cr.map(c=>P(...c));X.beginPath();q.forEach((c,i)=>i?X.lineTo(c[0],c[1]):X.moveTo(c[0],c[1]));X.closePath();X.clip()}surf(TX.wpdp,f,12,18,{a:L(t,36.15,36.6)});X.restore();if(o<1)quad(cr,null,rgba(C.coral,1-o*o),3,10)}const dm=lerp(.46*L(t,37.3,38.2),.72,L(t,39,40));if(dm>0)quad([f(0,0),f(1,0),f(1,1),f(0,1)],rgba([7,14,11],dm),rgba([7,14,11],dm),1.5);}},
 b(t){if(t<37.2)return;setCam({});const f=wp(t),close=L(t,38.55,39);const out=easeIn((t-41.4)/1.0);
  const pp=[PROF[0]+10*drift(t,8)+900*out,PROF[1]+10*drift(t,9)];const pe=E(t,37.2,38.4);const pl=plane((pp[0]-960)/1200*1000,-(pp[1]-540)/1200*1000-500*(1-pe)*-1,1000,264,243,lerp(1.2,-.16,pe),.04,0);
  TG.forEach((g,i)=>{const a=37.35+i*.16,e=E(t,a,a+1.1);if(e<=0)return;const s0=f(.5,.76),p0=P(s0[0],s0[1],s0[2]);const x=lerp(p0[0],g[0]+12*drift(t*1.2,i)+1100*out,e),y=lerp(p0[1],g[1]+12*drift(t*1.1,i+5),e)-90*Math.sin(Math.PI*e);const c=E(t,38.0+i*.14,38.8+i*.1);
   if(e>.02){const tx=TX.tags[i],w=tx.w*.5*lerp(.3,1,e),h=tx.h*.5*lerp(.3,1,e);if(c>0){const q=[pp[0]-105+i*66,pp[1]+148],m=path();for(let j=0;j<40;j++){const u=j/39*c,v=1-u;m[j*2]=v*v*v*x+3*v*v*u*x+3*v*u*u*q[0]+u*u*u*q[0];m[j*2+1]=v*v*v*(y-h/2)+3*v*v*u*(y-150)+3*v*u*u*(q[1]+130)+u*u*u*q[1]}poly(m,40,C.mint,3,.95,3);const u=(t*.8+i*.23)%1;if(c>=1){const v=1-u;dot(v*v*v*x+3*v*v*u*x+3*v*u*u*q[0]+u*u*u*q[0],v*v*v*(y-h/2)+3*v*v*u*(y-150)+3*v*u*u*(q[1]+130)+u*u*u*q[1],4.5,C.white,1,4)}}
    surf(tx,(u,v)=>[x+(u-.5)*w,y+(v-.5)*h],1,1,{a:cl(e*4)})}});
  if(pe>0)surf(TX.prof,pl,6,4,{a:cl(pe*3)});if(close>0&&t<42.4){const k=ease(close),m=new Float32Array(98);for(let j=0;j<49;j++){const a=-Math.PI/2+j/48*TAU*k,q=pl(.5+.318*Math.cos(a),.40+.348*Math.sin(a)),p=P(...q);m[j*2]=p[0];m[j*2+1]=p[1]}poly(m,49,C.mint2,7,1,3)}},
 c(t){room(D.r5,t,36.0,41.7);const e=38.35;if(t<39.6){scrim(400,540,700,300,.6*L(t,35.6,36.4)*(1-L(t,38.5,39)));const s=fitS(D.s5[0],"sans",70,690);line(D.s5[0],116,480,t,35.7,e,{s});line(D.s5[1],112,480+124,t,36.15,e+.05,{k:"serif",s:fitS(D.s5[1],"serif",112,690),col:[255,190,152]})}
  if(t>38.98){scrim(560,560,1050,440,.86*L(t,38.9,39.6)*(1-L(t,41.7,42.2)));const k=ease((t-39.0)/1.0),str=t>=39.95?D.n5[0]:D.c5(Math.min(.999,k)),q=EI(t,41.85,42.4),p=E(t,39.0,39.6);const s=184;X.save();X.beginPath();X.rect(60,560-s,1500,s*1.3);X.clip();setFont("sans",s);X.fillStyle=gradf(112,lay(D.n5[0],"sans",s).w);X.fillText(str,108,560+(1-p)*s*1.2-q*s*1.3);X.restore();body(D.n5[1],120,650,t,39.25,41.85,{s:44,col:C.on})}},
 th(t){setCam({});const f=wp(t);const b=BOT.map(p=>{const q=f(p[0]/2420,p[1]/1578);const s=P(q[0],q[1],q[2]);return[s[0],s[1]]});const m=b[0],by=m[1]+lerp(0,0,0);const pts=[[-90,by+60+20*Math.sin(t)],[m[0]*.45,by+46+16*Math.sin(t*1.3)],[m[0]-150,by+6],...b,[m[0]+150,by+6],[1700,by+30],[2010,by+50]];return sample(spline(pts,5),path())},
 w:()=>4.5,col:(t,u)=>lerp(0,1,L(t,38.6-.6*(1-u)*0+u*.4,39+u*.4)),front:true};

/* ================= 6 · GetNinjas ================= */
/* peça de encaixe: ícone, nome e um pino do lado do aparelho */
const MW=212,MH=196,PIN=30;
function modTex(name,i){const s=3,left=i<2,c=off((MW+PIN)*s,MH*s),x=c.x;x.scale(s,s);const r=18,m=2.5,x0=left?m:PIN,x1=left?MW:MW+PIN-m,y0=m,y1=MH-m,q=MH/2,k=PIN*.62;x.beginPath();x.moveTo(x0+r,y0);x.lineTo(x1-r,y0);x.arcTo(x1,y0,x1,y0+r,r);if(left){x.lineTo(x1,q-k*.8);x.arc(x1+k*.55,q,k,-Math.PI*.7,Math.PI*.7);x.lineTo(x1,q+k*.8)}x.lineTo(x1,y1-r);x.arcTo(x1,y1,x1-r,y1,r);x.lineTo(x0+r,y1);x.arcTo(x0,y1,x0,y1-r,r);if(!left){x.lineTo(x0,q+k*.8);x.arc(x0-k*.55,q,k,Math.PI*.3,Math.PI*1.7);x.lineTo(x0,q-k*.8)}x.lineTo(x0,y0+r);x.arcTo(x0,y0,x0+r,y0,r);x.closePath();
 const g=x.createLinearGradient(0,0,MW,MH);g.addColorStop(0,"#0F4A32");g.addColorStop(1,"#0A3223");x.fillStyle=g;x.fill();x.strokeStyle=rgba(C.mint);x.lineWidth=2.6;x.stroke();const cx=(x0+x1)/2;icon(x,["tag","chat","card","check"][i],cx,76,76,C.mint,1);x.fillStyle=rgba(C.on);x.font=F.sans(30,600);x.letterSpacing="-.6px";x.textAlign="center";x.fillText(name,cx,156);return tex(c)}
const MODT=i=>45.57+i*.25,MODD=.72; /* cada peça trava em MODT+MODD*.6, na batida da trilha */
const GH=720,GW=GH*1218/2580;
function gpose(t){const e=E(t,43.1,44.6),k=IO(t,45.15,46.15),o=IO(t,49.1,50.0);const x=lerp(1450,960,k),y=lerp(lerp(560+1050*(1-e),530,k),432,o)+7*drift(t*1.2,3)*(1-o),s=lerp(1.17,.95,k)*xlerp(1,.012,o),z=1200/s;
 return{s,o,pl:plane((x-960)/1200*z,-(y-540)/1200*z,z,GW,GH,lerp(-.36-1.0*(1-e),0,k)+.05*drift(t,6)*(1-o),lerp(.05,0,k)+.02*drift(t,9),lerp(.05,0,k))}}
const GNS=46,GNP=64;
const GL=(()=>{const r=rng(88);return Array.from({length:GNS},(_,i)=>{const L0=i%2===0,up=r()<.5,y0=70+940*((Math.floor(i/2)+r()*.8)/(GNS/2)),rx=260+r()*560;return{L0,up,y0,rx,b:(r()-.5)*420,tail:(r()-.25)*420,d:r(),c:r(),w:1.3+r()*2.2,v:.16+r()*.2,ph:r(),lane:(i-(GNS-1)/2)/((GNS-1)/2),bk:r()<.35}})})();
/* solto: entra por um lado, vira antes do meio e sai por cima ou por baixo */
function gLoose(l,t,i){const s=16*drift(t*1.6,i),p=[[-110,l.y0],[l.rx*.42,l.y0+l.b*.5+s],[l.rx,l.y0+l.b+(l.up?-60:60)+s*2.4],[l.rx+l.tail*.6,lerp(l.y0+l.b,l.up?-130:1210,.6)],[l.rx+l.tail,l.up?-130:1210]];const q=l.L0?p:p.map(a=>[W-a[0],a[1]]).reverse();return sample(spline(q,8),new Float32Array(GNP*2),GNP)}
/* organizado: feixe que entra no aparelho por um lado e sai pelo outro */
function gFlow(lane,u,t){const x=lerp(-110,2030,u),d=cl((Math.abs(x-960)-330)/640),e=d*d*(3-2*d);return[x,lerp(622+lane*62,880+lane*150,e)+7*Math.sin(x*.005+t*1.4+lane*4)*e]}
/* vira pista: as linhas correm para o ponto de fuga da estrada */
function gRoad(lane,u,t){const z=70+Math.pow(1-u,2.4)*6500,q=P(crv(z,t-LATE)+lane*2600,0,z);return q||[960,1200]}
function people(l,i,t){if(i%5===0||i%5===2){const e=E(t,46.0+l.d*.5,46.9+l.d*.5)*(1-L(t,49.1,49.5));if(e>0)for(const s of[0,1]){const u=s?1-(.075+.10*l.c):.075+.10*l.c,p=gFlow(l.lane,u,t),r=8.5*e;dot(p[0],p[1],r,s?C.mint:C.coral,e,1.6);for(const x of[X]){x.strokeStyle=rgba(s?C.mint:C.coral,e*.8);x.lineWidth=2;x.beginPath();x.arc(p[0],p[1],r*2.05,0,TAU);x.stroke()}}}}
/* as quatro peças que se encaixam no aparelho */
function modules(t,g,fa){for(let i=0;i<4;i++){const a=MODT(i),e=E(t,a,a+MODD);if(e<=0)continue;const L0=i<2,sx=L0?-1:1,row=i%2?1:-1,bx=sx*(GW/2+MW/2-PIN/2+3),by=row*(MH/2+4)+6,q=1-e,ro=q*sx*row*.9,ox=bx+sx*q*240,oy=by+row*q*820,ca=Math.cos(ro),sa=Math.sin(ro);
   const f=(u,v)=>{const x=(u-.5)*(MW+PIN),y=(v-.5)*MH;return g.pl(.5+(ox+x*ca-y*sa)/GW,.5+(oy+x*sa+y*ca)/GH,-10-90*q)};surf(TX.mods[i],f,4,4,{a:cl(e*4)*fa});
   const fl=t<a+MODD*.6?0:1-L(t,a+MODD*.6,a+MODD*.6+.6);if(fl>0){const p=P(...g.pl(.5+sx*.5,.5+by/GH,-12));dot(p[0],p[1],9*fl,C.white,fl,9)}}}
const SCG={a(t){streaks(t*.1,.10*L(t,42.4,43.6)*(1-L(t,49.4,50.2)),0,1);const base0=t<43.8?SC5.th(t):null,road=t>49.1,fo=1-L(t,50.2,51.2);if(fo<=0)return;
  GL.forEach((l,i)=>{const k1=L(t,41.75+l.d*.75,42.75+l.d*.9),k2=L(t,44.75+l.d*.45,46.0+l.d*.45);if(k1<=0)return;const lo=k2<1?gLoose(l,t,i):null,o=new Float32Array(GNP*2);if(road)setCam(c6(clk7(t-LATE)));
   for(let j=0;j<GNP;j++){const u=j/(GNP-1);let x,y;if(lo){x=lo[j*2];y=lo[j*2+1]}if(k1<1){const e=easeIO(k1*1.3-(l.L0?1-u:u)*.3),b=Math.round(u*(N-1));x=lerp(base0[b*2],x,e);y=lerp(base0[b*2+1],y,e)}
    if(k2>0){const e=easeIO(k2*1.25-Math.abs(u-.5)*.5),f=gFlow(l.lane,u,t);x=lo?lerp(x,f[0],e):f[0];y=lo?lerp(y,f[1],e):f[1]}
    if(road){const e=easeIO(L(t,49.15+.2*l.d,50.25+.15*l.d)*1.2-(1-u)*.2),f=gRoad(l.lane,l.lane<0?1-u:u,t);x=lerp(x,f[0],e);y=lerp(y,f[1],e)}o[j*2]=x;o[j*2+1]=y}
   const m=L(t,45.0+l.d*.4,46.1+l.d*.4),back=L(t,49.3,50.1)*(l.lane<0?1:0),col=mixc(mixc(mixc([170,64,28],C.coral,cl(l.c*1.6)),l.c>.84?C.hot:C.coral,.35),mixc(C.mint2,C.mint,l.c),m),cc=mixc(col,C.coral,back*.9),al=lerp(.42+.5*l.c,.2+.34*l.c,m)*cl(k1*2.5)*fo;poly(o,GNP,cc,lerp(l.w,l.w*.8,m),al,2.3);
   /* contatos que correm pela linha: soltos vão embora; ligados, atravessam nos dois sentidos */
   if(k1>.7&&!road)for(const h of[0,.5]){let u=(t*l.v+l.ph+h)%1;if(m>.5?l.bk:!l.L0)u=1-u;const f=u*(GNP-1),a=Math.min(GNP-2,f|0),q=f-a;dot(lerp(o[a*2],o[a*2+2],q),lerp(o[a*2+1],o[a*2+3],q),2+l.c*2.2,mixc(C.hot,C.white,m),.95*cl(u*12)*cl((1-u)*12),2.6)}
   /* cliente de um lado, profissional do outro */
   people(l,i,t)})},
 b(t){if(t<43.1||t>50.05)return;setCam({});const g=gpose(t),fa=1-L(t,49.75,50.0);if(fa<=0)return;const k2=E(t,45.95,46.3),k3=E(t,46.5,46.95);device(TX.gvi,g.pl,{th:12,a:fa});if(k2>0)surf(TX.gvp,g.pl,8,12,{a:k2*fa});if(k3>0)surf(TX.gne,g.pl,8,12,{a:k3*fa});
  modules(t,g,fa)},
 c(t){room(D.rg,t,42.6,49.2);this.phrase(t);this.nums(t)},
 phrase(t){const e=45.3;if(t<46.2){scrim(470,560,900,420,.88*L(t,42.3,43.1)*(1-L(t,45.35,45.8)));const s=fitS(D.sg[0],"sans",104,860),z=fitS(D.sg[1],"serif",150,900);line(D.sg[0],116,500,t,42.42,e,{s,dur:.65,st:.01,q:.35});line(D.sg[1],112,650,t,42.62,e,{k:"serif",s:z,col:C.mint,dur:.65,st:.008,q:.35})}},
 nums(t){if(t>45.7){const o=49.2,q=1-L(t,49.2,49.7);scrim(300,430,520,300,.62*L(t,45.8,46.5)*q);scrim(1640,430,520,300,.62*L(t,46.1,46.7)*q);
   num(D.ng[0][0],96,430,186,t,45.95,46.5,o);body(D.ng[0][1],104,496,t,45.85,o,{s:40,col:C.on});
   /* a legenda entra antes e sai depois do número: 15% nunca aparece sem "estimado" */
   body(D.ng[1][1],1412,496,t,46.12,o+.06,{s:40,col:C.on});num(D.ng[1][0],1404,430,186,t,46.5,47.0,o)}},
 th(t){if(NG)return nThread(NG.T);const o=path(),k=L(t,44.9,46.1);for(let i=0;i<N;i++){const u=i/(N-1),x=-110+2140*u,y=905+34*Math.sin(u*8-t*1.5)*(.4+.6*u)+20*Math.sin(u*3.1+t),e=easeIO(k*1.2-Math.abs(u-.5)*.4),f=gFlow(0,u,t);o[i*2]=x;o[i*2+1]=lerp(y,f[1],e)}return o},
 w:()=>4.8,col:(t,u)=>NG?nCol(NG.T,u):cl(L(t,45.0,46.2)*1.6-Math.abs(u-.5)*1.2),front:false};

/* ================= 7 · Futuro ================= */
/* relógio visual desta cena: segura .5 s no começo, para a frase, e devolve no mapa do BV */
const clk7=t=>{const s=k=>k*k*(3-2*k);return t-.5*s(L(t,42.4,45.6))+.5*s(L(t,50.2,51.8))};
const crv=(z,t)=>Math.sin(z*.00055+t*.35)*z*z*.00006*1.4;
const SPD=1500;
const c6=t=>{const r=IO(t,47.35,48.7);return{x:16*drift(t*1.3,1),y:lerp(135,1500,r),z:0,pitch:lerp(-.05,1.25,r)+.004*drift(t*3,3),yaw:.01*drift(t,2),roll:-.018*Math.sin(t*.35)*(1-r),cy:lerp(500,540,r)}};
const LAMP=(()=>{const r=rng(8);return Array.from({length:130},(_,i)=>({x:(r()<.5?-1:1)*(380+Math.pow(r(),1.6)*1700),y:r()<.35?6:30+r()*520,z:r()*4200,l:120+r()*420,c:r(),w:1.5+r()*3.5}))})();
const map6=t=>{const e=IO(t,47.7,49),o=IO(t,51.8,53);const pi=lerp(1.35,.42,e)+.02*drift(t,1),ya=lerp(.5,-.20,e)+.03*drift(t,2);const z=lerp(3400,2150,e)-(t-49)*18,pl=plane((1425-960)/1200*z,-(560-540)/1200*z,z,2306*.96,1778*.96,ya,pi,0);return pl};
const mp=(pl,x,y,n=0)=>{const q=pl(x/2306,y/1778,n);return P(q[0],q[1],q[2])};
const NT=i=>48.15+i*.22;
const MAPP=[[383,1900],[383,1033],[383,727],[383,415],[1162,406],[1162,858],[1162,1462],[1922,1462],[1922,724],[1922,406],[2500,406]];
const SC6={a(t){t=clk7(t);const c=c6(t);setCam(c);const fly=L(t,47.5,48.6),ap=L(t,42,43.2)*(1-fly);if(ap>0){
   for(const s of[-1,1]){const o=new Float32Array(80);let n=0;for(let i=0;i<40;i++){const z=60+Math.pow(i/39,2)*7000,q=P(crv(z,t)+s*250,0,z);if(q){o[n*2]=q[0];o[n*2+1]=q[1];n++}}poly(o,n,s<0?C.coral:C.mint2,2.4,.75*ap,2.6)}
   for(let i=0;i<34;i++){const z=((i*210-t*SPD)%7140+7140)%7140+50;for(const s of[-1,1]){const x=crv(z,t)+s*330,p=P(x,0,z),q=P(x,78,z);if(p&&q){const a=ap*cl(z/400)*cl(1.2-z/7000);seg(p[0],p[1],q[0],q[1],s<0?C.coral:C.mint,Math.min(9,5*q[2]),a*.85,2.6)}}}
   for(const l of LAMP){const z=((l.z-t*SPD*1.15)%4200+4200)%4200+30,z2=z+l.l,x0=crv(z,t)+l.x,p=P(x0,l.y,z),q=P(crv(z2,t)+l.x,l.y,z2);if(p&&q)seg(q[0],q[1],p[0],p[1],l.x<0?(l.c>.75?C.hot:C.coral):(l.c>.6?C.mint:C.teal),Math.min(8,l.w*p[2]*1.3),ap*.55*cl(z/300)*cl((4300-z)/900),2.4)}}
  if(t>47.5){setCam({});const pl=map6(t),a=L(t,47.7,48.5)*(1-L(t,52.1,52.9));/* malha do mapa */for(let i=0;i<=12;i++){const p=mp(pl,-300+i*242,-200),q=mp(pl,-300+i*242,2000);if(p&&q)seg(p[0],p[1],q[0],q[1],C.mint2,1,.13*a,0)}for(let i=0;i<=9;i++){const p=mp(pl,-300,-200+i*244),q=mp(pl,2600,-200+i*244);if(p&&q)seg(p[0],p[1],q[0],q[1],C.mint2,1,.13*a,0)}
   for(const l of[[[383,1000],[60,1000],[60,406],[383,406]],[[383,340],[383,250],[1922,250],[1922,340]],[[1162,727],[383,727]],[[1162,724],[1922,724]]]){const o=new Float32Array(8);l.forEach((p,i)=>{const q=mp(pl,p[0],p[1]);o[i*2]=q[0];o[i*2+1]=q[1]});poly(o,l.length,C.mint2,2,.4*a*L(t,49,50),2)}}},
 b(t){t=clk7(t);if(t>42.6&&t<48.6){const e=E(t,42.7,44.2),dn=IO(t,47.3,48.2);setCam({x:0,y:0,z:0});const on=L(t,42.9,44.3);const R=1080,th=1.2,hh=R*th/2.155,yy=-275-700*(1-e)-1100*dn+6*drift(t*2,3);const f=(u,v)=>{const a=(u-.5)*th;const s=(v-.0)*.24;return[Math.sin(a)*R,yy+hh*(.5-v)+30,Math.cos(a)*(R)-v*hh*.42+60]};surf(TX.vw,f,24,10,{rev:(u,v)=>ease((on*1.6-Math.abs(u-.5)*1.5-v*.15)*1.6)});
   const o=new Float32Array(100);for(const v of[-.012,1.012]){for(let i=0;i<50;i++){const q=f(i/49,v),p=P(q[0],q[1],q[2]);o[i*2]=p[0];o[i*2+1]=p[1]}poly(o,50,C.mint,2.5,.8*e*(1-dn),4)}}
  if(t>47.9){setCam({});const pl=map6(t),out=t>51.9;NODES.forEach((n,i)=>{const e=E(t,NT(i),NT(i)+.8);if(e<=0)return;const sh=1-easeIO((t-51.75-i*.05)/.7);if(sh<=0)return;const lift=-70*e+0;const k=lerp(.5,1,e)*sh;const cx=n[0]+n[2]/2,cy=n[1]+n[3]/2;const f=(u,v)=>pl((cx+(u-.5)*n[2]*k)/2306,(cy+(v-.5)*n[3]*k)/1778,lift);const g=(u,v)=>pl((cx+(u-.5)*n[2]*k)/2306,(cy+(v-.5)*n[3]*k)/1778,0);quad([g(0,0),g(1,0),g(1,1),g(0,1)],rgba([4,8,6],.5*e));surf(TX.nodes[i],f,4,n[3]>300?5:2,{a:cl(e*3)});const fl=1-L(t,NT(i),NT(i)+.9);const q=P(...f(.5,.5));if(fl>0){for(const z of[X,G]){}quad([f(0,0),f(1,0),f(1,1),f(0,1)],rgba(C.mint,fl*.55),rgba(C.mint,fl),3,10)}})}},
 c(t){if(t<48.7){room(D.r6a,t,42.7,47.8,120,82);const e=44.82;if(t<45.4){scrim(960,240,1250,280,.6*L(t,41.8,42.6)*(1-L(t,44.85,45.2)));const o={dur:.75,st:.013,q:.35,al:"c"};line(D.s6[0],960,212,t,41.8,e,{s:100,...o});line(D.s6[1],960,350,t,42.0,e,{k:"serif",s:146,col:C.mint,...o})}
   D.n6.forEach((s,i)=>sign(t,i,s))}
  if(t>48.7){room(D.r6b,t,49.1,52.1);scrim(380,590,820,480,.8*L(t,49.0,49.7)*(1-L(t,52.1,52.6)));num(D.b6[0],108,600,214,t,49.25,50,52.2);body(D.b6[1],120,700,t,49.05,52.2,{s:42,col:C.on})}},
 th(t){t=clk7(t);setCam(c6(t));const pts=[];const pit=L(t,47.35,48.7);for(let i=0;i<=60;i++){const z=(pit>0?lerp(48,-700,ease(pit)):48)+Math.pow(i/60,2.2)*7000,q=P(crv(z,t),0,z);if(q&&Math.abs(q[1])<4000)pts.push([q[0],q[1]])}const o1=pts.length>3?sample(pts,path()):null;if(t<47.6)return o1;setCam({});const pl=map6(t);const o2=sample(round(MAPP.map(p=>{const q=mp(pl,p[0],p[1]);return[q[0],q[1]]}),34),path());return t<48.7&&o1?morph(o1,o2,L(t,47.6,48.7),.2):o2},
 w:t=>lerp(6,4.5,L(t,47,48)),col:(t,u)=>(t=clk7(t))<47.6?lerp(.0,1,cl(L(t,43,45)*2-u)):cl((L(t,48.1,49.9)*1.1-u)/.06),front:false};
function sign(t,i,s){const a=45.1+i*.08,land=45.75+i*.06,out=47.8+i*.06;if(t<a||t>out+.75)return;const k=t<land?ease((t-a)/(land-a)):1,q=t>out?easeIn((t-out)/.7):0;let z=xlerp(.05,1,k)*(1+q*5);const cx=[470,1450][i],cy=284,vx=960,vy=430;const x=lerp(vx,cx,z>1?z:Math.pow(z,.8)),y=lerp(vy,cy,z>1?z:Math.pow(z,.8));const w=780,h=316;
 X.save();X.globalAlpha=cl((t-a)*5)*(1-L(q,.45,1));X.translate(x,y);X.scale(z,z);const g=X.createLinearGradient(-w/2,-h/2,w/2,h/2);g.addColorStop(0,"#0A3223");g.addColorStop(1,"#0F4A32");X.fillStyle=g;X.beginPath();X.roundRect(-w/2,-h/2,w,h,24);X.fill();X.strokeStyle=rgba(C.mint);X.lineWidth=4;X.beginPath();X.roundRect(-w/2+10,-h/2+10,w-20,h-20,16);X.stroke();
 setFont("sans",232);const d=X.measureText(s[0]).width;X.fillStyle=gradf(-w/2+46,d);X.fillText(s[0],-w/2+42,82);setFont("body",38);X.fillStyle=rgba(C.on);s[1].split("\n").forEach((l,j)=>X.fillText(l,-w/2+72+d,-8+j*50));X.restore();
 G.save();G.translate(x,y);G.scale(z,z);G.strokeStyle=rgba(C.mint,.6*(1-q));G.lineWidth=10;G.beginPath();G.roundRect(-w/2,-h/2,w,h,24);G.stroke();G.restore()}

/* ================= 8 · Times ================= */
const GX=[392,985,1560],GY=470;
const PEO=(()=>{const r=rng(41),o=[];const mk=(g,n)=>{for(let i=0;i<n;i++){let a,rad;if(g===0){a=i<4?i/4*TAU+.4:(i-4)/8*TAU;rad=i<4?62:142}else if(g===1){a=i/4*TAU+.6;rad=112}else{a=i/5*TAU-.3;rad=122}o.push({g,i,a,rad,lx:r(),ly:r(),lz:.55+r()*1.0,ph:r()*TAU,v:(r()-.5)*70})}};mk(0,12);mk(1,4);mk(2,5);return o})();
const AMB=(()=>{const r=rng(43);return Array.from({length:70},()=>({x:r(),y:r(),z:.3+r()*1.4,p:r()*TAU}))})();
const GT=[55.6,57.0,58.4];
function peo(p,t){const g=GT[p.g],e=IO(t,g-.75+p.i*.035,g+.55+p.i*.035);const a=p.a+(t-g)*.16,lx=140+p.lx*1640+26*drift(t*.8,p.ph),ly=lerp(170,300,IO(t,54.7,55.8))+p.ly*lerp(760,310,IO(t,54.7,55.8))+26*drift(t*.7,p.ph+3);const y=Math.sin(a)*p.rad,x=Math.cos(a)*p.rad*1.12,dz=Math.sin(a*2+p.v)*.12;let px=lerp(lx,GX[p.g]+x,e),py=lerp(ly,GY+y*.86,e);
 const b=E(t,52,53.6);if(b<1){const q=coPt(p,t);/* as pessoas nascem dos decks da Coops */px=lerp(q[0],px,b);py=lerp(q[1],py,b)}
 return[px,py,lerp(p.lz,1+dz,e),e]}
const z8=t=>xlerp(1,.118,IO(t,61.75,63.5));
const SC7={a(t){if(t>63.6)return;const f=1-L(t,62.4,63.4);for(const p of AMB){const z=p.z,x=((p.x+t*.004*z)%1.1-.05)*W,y=p.y*H+18*drift(t*.6,p.p);const q=s7p(x,y,t);dot(q[0],q[1],(z>1.3?7:2.2)*z*q[2],z>1.3?C.teal:C.mint2,(z>1.3?.10:.32)*L(t,52,53.5)*f,2)}},
 b(t){if(t<51.9||t>68)return;const f=1-L(t,67.4,67.8),ps=PEO.map(p=>peo(p,t)),sc=z8(t);const at=i=>s7p(ps[i][0],ps[i][1],t);
  PEO.forEach((p,i)=>{for(let j=i+1;j<PEO.length;j++){const q=PEO[j];if(q.g!==p.g)break;const on=E(t,GT[p.g]+.15+((i*7+j*3)%10)*.05,GT[p.g]+1+((i*7+j*3)%10)*.05);if(on<=0)continue;const near=p.g===0?((j-i===1)||(i<4&&j===4+i*2)||(i===0&&j===3)||(i===4&&j===11)):true;if(!near)continue;const a=at(i),b=at(j);seg(a[0],a[1],lerp(a[0],b[0],on),lerp(a[1],b[1],on),C.mint2,1.8*Math.max(.5,sc),.7*f,2.4)}});
  PEO.forEach((p,i)=>{const s=ps[i],q=at(i),on=L(t,GT[p.g]+.1+p.i*.04,GT[p.g]+.6+p.i*.04),ap=L(t,52.1+p.i*.03,52.8+p.i*.03)*f;const col=mixc(C.coral,C.mint,on),r=11*lerp(s[2],1,.3)*q[2];dot(q[0],q[1],r,col,ap,1.5);for(const x of[X]){x.strokeStyle=rgba(col,ap*.75);x.lineWidth=2*Math.max(.6,q[2]);x.beginPath();x.arc(q[0],q[1],r*2.05,0,TAU);x.stroke()}});
  for(let g=0;g<3;g++){const k=L(t,GT[g]+.3,GT[g]+1.5);if(k>0&&k<1){const q=s7p(GX[g],GY,t),r=lerp(120,330,ease(k))*q[2];for(const x of[X,G]){x.strokeStyle=rgba(C.mint,(1-k)*.6);x.lineWidth=x===G?7:2.5;x.beginPath();x.arc(q[0],q[1],r,0,TAU);x.stroke()}}}},
 c(t){const o=61.7;if(t>62.5)return;const k=IO(t,54.85,55.9);const s=lerp(1,.52,k),y=lerp(480,150,k);scrim(700,lerp(560,170,k),lerp(1550,760,k),lerp(380,130,k),lerp(.86,.2,k)*L(t,52.7,53.6)*(1-L(t,61.7,62)));/* reforço enquanto a frase sobe por cima dos fios */scrim(118+830*s,y+110*s,1500*s,330*s,.8*Math.sin(Math.PI*k));X.save();X.translate(118,y);X.scale(s,s);line(D.s7[0],0,0,t,52.7,o,{s:118});line(D.s7[1],-4,172,t,53.2,o+.05,{k:"serif",s:fitS(D.s7[1],"serif",184,1660),col:C.mint});X.restore();
  D.g7.forEach((g,i)=>{const a=GT[i]+.1,x0=[150,850,1380][i];if(t<a)return;scrim(GX[i],840,430,230,.3*L(t,a,a+.6)*(1-L(t,61.7,62)));room(g.r,t,a,o,x0,718);let x=x0-4;g.n.forEach((n,j)=>{const w=num(n[0],x,850,132,t,a+.1+j*.12,a+.95+j*.12,o);body(n[1],x+6,908,t,a+.3+j*.12,o,{s:34,col:C.on});x+=j===0?(LANG==="en"?334:256):0})})},
 th(t){const o=[];const sp=PEO.map(p=>peo(p,t));const w=(q)=>{const r=s7p(q[0],q[1],t);return[r[0],r[1]]};const e0=[-120,620],e1=[2040,560];const pts=[e0,...sp.slice(0,12),...sp.slice(12,16),...sp.slice(16),e1].map(w);return sample(spline(pts,10),path())},
 w:t=>3.4*Math.max(.7,z8(t)),col:(t,u)=>{let k=0;const m=[.55,.78,1];for(let i=0;i<3;i++){const u0=i?m[i-1]:0;if(u<=m[i]){k=L(t,GT[i]-.1+(u-u0)*1.2,GT[i]+.3+(u-u0)*1.2);break}}return k},front:false};

/* ================= 9 · O conjunto ================= */
/* na ordem do filme: fundo da esquerda para a direita, volta pela frente (VW, BV, Coops, Times). A Coops é o último item da lista */
const RM=[{x:-1130,z:440,w:570,d:450},{x:-490,z:440,w:570,d:450},{x:150,z:440,w:570,d:450},{x:790,z:440,w:570,d:450},{x:-970,z:-230,w:480,d:460},{x:140,z:-230,w:540,d:460},{x:770,z:-230,w:620,d:460},{x:-430,z:-230,w:500,d:460}],TIMES=4;
const c8=t=>{const e=t-62;const a=.10-.028*e;const d=2230-e*16;const pi=.82;return{x:-Math.sin(a)*d*Math.cos(pi)-80,y:Math.sin(pi)*d+0,z:-Math.cos(a)*d*Math.cos(pi)+120,yaw:a,pitch:pi,cy:386,f:1250}};
/* recuo de uma vez: a cena 7 inteira vira a sala Times */
function room4(t){const b=base;base=[1,0,0];setCam(c8(Math.max(t,62)));const r=RM[TIMES],c=P(r.x,70,r.z);base=b;return c}
function s7p(x,y,t){const z=z8(t);if(z>=.9999)return[x,y,1];const c=room4(t),k=L(t,61.75,63.5),m=IO(t,61.75,63.5);const ax=lerp(960,c[0],m),ay=lerp(520,c[1]-34,m);return[ax+(x-960)*z,ay+(y-520)*z,z]}
function base8(t){const z=z8(t)/.118;if(z<=1.0001)return[1,0,0];const c=room4(t),m=IO(t,61.75,63.5);const ax=lerp(960,c[0],m),ay=lerp(520,c[1]-34,m);return[z,ax-c[0]*z,ay-(c[1]-34)*z]}
const CARD=[[126,372,540,470],[690,372,540,470],[1254,372,540,470]];
/* em qual cartão, em qual metade e em qual fatia da largura cada sala se dobra: Wine e GetNinjas dividem a capa do terceiro; Coops e Volkswagen, a base */
const MAPC=[[0,0,0,1],[1,0,0,1],[2,0,0,.5],[2,0,.5,1],[0,1,0,1],[1,1,0,1],[2,1,.5,1],[2,1,0,.5]];
const foldC=(c,t)=>IO(t,67.75+c*.12,69.05+c*.12),FOLD=(i,t)=>foldC(i===7?0:MAPC[i][0],t);/* a Coops cruza na frente do BV: sai antes */
function roomQuad(i,t){const r=RM[i];const p=(x,z)=>P(r.x+x*r.w/2,0,r.z+z*r.d/2);const q=[p(-1,1),p(1,1),p(1,-1),p(-1,-1)].map(a=>a?[a[0],a[1]]:[-999,-999]);const e=FOLD(i,t);if(e<=0)return q;const[c,h,f0,f1]=MAPC[i],k=CARD[c],xa=k[0]+k[2]*f0,xb=k[0]+k[2]*f1,lift=10*drift(t*.8,c)*0,H0=270,y0=k[1]+(h?H0:0)+lift,y1=k[1]+(h?k[3]:H0)+lift;const d=[[xa,y0],[xb,y0],[xb,y1],[xa,y1]];const fl=Math.sin(Math.PI*e)*90*(h?1:-1);return q.map((a,j)=>[lerp(a[0],d[j][0],e),lerp(a[1],d[j][1],e)+fl*(j<2?.4:1)*.5])}
const SC8={a(t){if(t<61.75)return;base=base8(t);setCam(c8(t));const ap=L(t,61.8,62.6),ot=1-L(t,67.7,68.3);
  for(let i=-16;i<=16;i++){const p=P(i*150,0,-900),q=P(i*150,0,1500);if(p&&q)seg(p[0],p[1],q[0],q[1],C.mint2,1,.07*ap*ot,0)}for(let i=-6;i<=10;i++){const p=P(-2400,0,i*150),q=P(2400,0,i*150);if(p&&q)seg(p[0],p[1],q[0],q[1],C.mint2,1,.07*ap*ot,0)}
  RM.forEach((r,i)=>{const e=FOLD(i,t);const q=roomQuad(i,t);const lit=i===TIMES?1:L(t,62.5+i*.12,63.2+i*.12);const g=X.createLinearGradient(q[0][0],q[0][1],q[2][0],q[2][1]);g.addColorStop(0,rgba(mixc(C.g0,C.ink2,e),.93*ap));g.addColorStop(1,rgba(mixc(C.ink,C.g1,Math.max(lit*.7,e)),.93*ap));quad(q,g,rgba(C.mint,(.35+.5*lit)*ap),2.2,5);
   const wh=74*(1-L(t,67.6,68.3));if(wh>1){const p=(x,z,y)=>P(r.x+x*r.w/2,y,r.z+z*r.d/2);const face=(a,b,al)=>quad([p(...a,0),p(...b,0),p(...b,wh),p(...a,wh)],rgba(C.mint,al*ap*(.4+.6*lit)),rgba(C.mint,.45*ap*(.5+.5*lit)),1.4,0);face([-1,1],[1,1],.13);face([-1,1],[-1,-1],.08);face([1,1],[1,-1],.08)}})},
 b(t){if(t<61.75)return;base=base8(t);setCam(c8(t));const g=1-easeIO((t-67.55)/.6);if(g>0)RM.forEach((r,i)=>{const e=i===TIMES?1:E(t,62.45+i*.13,63.5+i*.13);if(e<=0)return;const s=e*g,yw=.0;const put=(k,x,z,h,asp,ya=0)=>{const hh=h*s;if(hh>2)device(TX[k],plane(r.x+x,hh/2+6,r.z+z,hh*asp,hh,ya,.42),{n:3,th:k==="wpdp"||k==="vw"||k==="bv"?0:8})};
   if(i===0)PH3.forEach((k,j)=>put(k,-195+j*130,10+(j%2)*30,235,.455,.14));if(i===1){for(let a=-6;a<=6;a++)for(let b=-3;b<=4;b++){const q=P(r.x+a*42,4+10*Math.sin(a+b+t*2),r.z+b*48);if(q)dot(q[0],q[1],2.2*q[2]*s,C.mint2,.6*s,2)}put("sini",0,0,290,.519,-.12)}if(i===2)put("wpdp",0,20,290,2420/1578,-.1);if(i===3){put("gvp",-150,20,250,.472,.12);put("gne",0,-10,290,.472);put("gn1",150,20,250,.472,-.12)}if(i===5)put("bv",0,10,300,2306/1778,.06);if(i===6)put("vw",0,0,252,2.155,-.1);if(i===7)coMini(r,s,t)})},
 c(t){if(t<62.4)return;const o=67.45;RM.forEach((r,i)=>{base=[1,0,0];setCam(c8(t));const a=63.1+i*.1;if(t<a||t>o+.4)return;const p=P(r.x-r.w/2+14,0,r.z-r.d/2);if(!p)return;X.save();X.globalAlpha=L(t,a,a+.4)*(1-L(t,o,o+.3));setFont("mono",19);const w=X.measureText(D.r8[i]).width+26;X.fillStyle=rgba(C.page,.86);X.beginPath();X.roundRect(p[0]-8,p[1]-30,w,34,8);X.fill();X.fillStyle=rgba(C.mint);X.fillText(D.r8[i],p[0]+5,p[1]-6);X.restore()});
  scrim(960,940,1300,260,.92*L(t,63,63.6)*(1-L(t,67.5,68)));D.n8.forEach((n,i)=>{const a=63.4+i*.5,x=[150,760,1300][i];const w=num(n[0],x,956,196,t,a,a+.8,o);body(n[1],x+8,1020,t,a+.2,o,{s:38,col:C.on})})},
 th(t){base=base8(t);setCam(c8(t));const y=14,p=[[-2600,-560],[-1640,-420],[-1580,60],[-1420,300],[-1130,275],[-810,325],[-490,275],[-170,325],[150,275],[470,325],[790,275],[1130,290],[1290,60],[1210,-250],[1000,-370],[680,-385],[260,-330],[-150,-385],[-560,-330],[-900,-385],[-1300,-420],[-1480,-700],[-900,-960],[600,-1010],[2600,-900]].map(a=>{const q=P(a[0],y,a[1]);return q?[q[0],q[1]]:null}).filter(Boolean);const o=sample(spline(p,12),path());base=[1,0,0];return o},
 w:()=>4,col:(t,u)=>cl(u*2.1-.25),front:true};

/* ================= 10 · O convite ================= */
const SC9={a(t){if(t<69.05&&t>=68)SC8.a(t);streaks(t*.1,.12*L(t,68.6,70),.0,1);},
 b(t){if(t<68)return;base=[1,0,0];setCam(c8(t));if(t<69.2)SC8.b(t);base=[1,0,0];
  D.c9.forEach((_,c)=>{const e=foldC(c,t),a=c===2?cl((e-.88)/.11):cl((e-.72)/.26);if(a<=0)return;let up=roomQuad(c,t);if(c===2){const g=roomQuad(3,t);up=[up[0],g[1],g[2],up[3]]}let dn=roomQuad(c+4,t);if(c===2){const g=roomQuad(7,t);dn=[g[0],dn[1],dn[2],g[3]]}const fy=-7*ease((t-69.6-c*.12)/1.2)*0;const bil=(q,u,v)=>[lerp(lerp(q[0][0],q[1][0],u),lerp(q[3][0],q[2][0],u),v),lerp(lerp(q[0][1],q[1][1],u),lerp(q[3][1],q[2][1],u),v)];
   const s=.574;/* a capa ocupa 57% da altura do cartão */if(e<.999){surf(TX.cards[c],(u,v)=>bil(up,u,v),4,3,{a,src:[0,0,1,s]});surf(TX.cards[c],(u,v)=>bil(dn,u,v),4,3,{a,src:[0,s,1,1-s]})}else{const k=CARD[c],br=1+.012*Math.sin((t-69.3)*.9+c)*L(t,69.3,70.5);const w=k[2]*br,h=k[3]*br;surf(TX.cards[c],(u,v)=>[k[0]+k[2]/2+(u-.5)*w,k[1]+k[3]/2+(v-.5)*h],1,1)}
   /* brilho do anel, como o hover do site, passa pelos três */const g=Math.exp(-Math.pow((t-70.2-c*.5)*2.2,2))+Math.exp(-Math.pow((t-73-c*.35)*2.2,2));if(g>.02){const k=CARD[c];for(const x of[X,G]){x.strokeStyle=rgba(C.mint,g*.9);x.lineWidth=x===G?9:3;x.beginPath();x.roundRect(k[0]-3,k[1]-3,k[2]+6,k[3]+6,23);x.stroke()}}})},
 c(t){line(D.s9[0],122,180,t,69.2,99,{s:94});line(D.s9[1],117,314,t,69.6,99,{k:"serif",s:146,col:C.mint})},
 th(t){const wv=10*Math.exp(-Math.max(0,t-69.5)*.4);const y=912,p=[[-120,y+20],[200,y+wv*Math.sin(t*2)],[560,y-wv*Math.sin(t*2.2)],[820,y]];for(let i=0;i<=10;i++){const a=i/10*Math.PI/2;p.push([860+100*Math.sin(a),y+60-60*Math.cos(a)])}p.push([960,1000],[960,1034]);return sample(p,path())},
 w:()=>5,col:(t,u)=>cl(u*1.9-.2),front:true,arrow:true};

/* ================= montagem ================= */
const late=s=>{const o={...s};for(const k of["a","b","th","w","col","c"])o[k]=(t,u)=>s[k](t-LATE,u);if(typeof s.front==="function")o.front=t=>s.front(t-LATE);return o};
const SC=[SC1,SC2,SC3,SC4,SC5,SCG,...[SC6,SC7,SC8,SC9].map(late)];
/* transições do fio: [início, fim] da passagem entre a cena k e a k+1 */
const TR=[null,[12.3,13.7],[25.0,26.3],[34.5,36.0],[41.7,43.0],[49.3,50.7],[59.8,61.4],[69.8,71.3],[75.6,77.4]];
const PRE=[0,0,.7,0,.6,.3,.3,.25,.3,0],POST=[0,.6,.5,.6,.5,1.2,.8,6,0,0];
const fr=(s,t)=>typeof s.front==="function"?s.front(t):s.front;
/* desenha o fio: p em pontos de tela, co(u) de coral a menta, bd = posição da luz que puxa o fio */
function strokeThread(p,wd,co,t,bd=-1){X.lineCap=X.lineJoin="round";const M=6;let i0=0;
 while(i0<N-1){const c=co((i0+M/2)/N);let i1=i0+M;while(i1<N-1&&Math.abs(co((i1+M/2)/N)-c)<.02&&i1-i0<60)i1+=M;i1=Math.min(N-1,i1);const col=mixc(C.coral,C.mint,c);const draw=x=>{x.beginPath();x.moveTo(p[i0*2],p[i0*2+1]);for(let i=i0+1;i<=i1;i++)x.lineTo(p[i*2],p[i*2+1])};draw(G);G.lineCap="butt";G.lineJoin="round";G.strokeStyle=rgba(col,.95);G.lineWidth=wd*2.6;G.stroke();draw(X);X.strokeStyle=rgba(col);X.lineWidth=wd;X.stroke();X.strokeStyle=rgba(mixc(col,C.white,.6),.85);X.lineWidth=wd*.38;X.stroke();i0=i1}
 /* pulsos que correm pelo fio */
 const run=(u,len,r)=>{const e0=u*(N-1);if(e0<0||e0>N-1)return;const i=e0|0;for(let j=0;j<len;j++){const n=i-j;if(n<1)break;const x0=p[n*2],y0=p[n*2+1],x1=p[n*2-2],y1=p[n*2-1];seg(x0,y0,x1,y1,C.white,wd*(1-j/len)*1.1,(1-j/len)*.8,3)}dot(p[i*2],p[i*2+1],r,C.white,1,3.4)};
 if(bd>=0&&bd<1)run(bd,30,11);if(t>1&&(t<6||t>10))for(let j=0;j<2;j++){const v=.22+j*.05,u=(((NG?nph(v):CO?cph(v):t*v)+j*.47)%1+1)%1;run(u,14,wd*.95)}}
function thread(t,front){let k=0;while(k<9&&t>=T0[k+1])k++;let a=k,b=-1,e=0;for(let i=1;i<TR.length;i++){const r=TR[i];if(r&&t>r[0]&&t<r[1]){a=i;b=i+1;e=L(t,r[0],r[1])}else if(r&&t>=r[1]&&a===i&&k===i){a=i+1}}
 const inFront=b>=0?(e<.5?fr(SC[a],t):fr(SC[b],t)):fr(SC[a],t);if(inFront!==front)return;base=[1,0,0];let p=SC[a].th(t);base=[1,0,0];let q=null;if(b>=0){q=SC[b].th(t);base=[1,0,0];p=morph(p,q,e,.35)}
 const wd=b>=0?lerp(SC[a].w(t),SC[b].w(t),e):SC[a].w(t),ap=1;
 const co=u=>b>=0?lerp(SC[a].col(t,u),SC[b].col(t,u),easeIO(cl(e*1.3-u*.3))):SC[a].col(t,u);
 strokeThread(p,wd,co,t,SC[a].bead?SC[a].bead(t):-1);
 if(SC[a].arrow||(b>=0&&SC[b].arrow&&e>.9)){const a1=L(t,77.4,78.2),n=N-1,x=p[n*2],y=p[n*2+1]+0;const bob=0;for(const z of[X,G]){z.strokeStyle=rgba(C.mint,a1);z.lineWidth=z===G?12:6;z.lineCap=z.lineJoin="round";z.beginPath();z.moveTo(x-20,y-20+bob);z.lineTo(x,y+bob);z.lineTo(x+20,y-20+bob);z.stroke()}const k=(t*.75)%1;if(a1>0)dot(960,lerp(985,1034,k),5,C.white,a1*Math.sin(Math.PI*k),4)}}
function frame(t){t=cl(t,0,DURATION-1e-4);const T=t;if(T>=NEG1)t=T-NSH;if(T>=COB)t-=COSH;X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.globalCompositeOperation="source-over";G.setTransform(GS,0,0,GS,0,0);if(T>=NEG0&&T<NEG1)return frameNeg(T);if(T>=COA&&T<COB)return frameCoops(T);bg(t);
 const act=[];for(let i=0;i<10;i++)if(t>=T0[i]-PRE[i]&&t<T0[i+1]+POST[i])act.push(i);
 const reset=()=>{base=[1,0,0];X.setTransform(1,0,0,1,0,0);X.globalAlpha=1};
 for(const i of act){reset();SC[i].a(t)}reset();thread(t,false);const gk=t<9?lerp(1,lerp(.26,1,L(t,8,8.8)),L(t,1.5,5)):1;reset();bloom(gk);for(const i of act){reset();SC[i].b(t)}reset();thread(t,true);reset();bloom(.9*gk);vignette(X);for(const i of act){reset();SC[i].c(t)}reset();if(D.n6&&t>53&&t<56.7)bloom(.6)}
