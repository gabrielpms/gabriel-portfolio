/* Motor da animação: canvas 2D, câmera 3D própria e tudo como função pura do tempo. */
"use strict";
const W=1920,H=1080,GS=.25;
const HIDE_BET_BRAND=true; /* false volta a mostrar a marca da casa de apostas nas telas da Flutter */
const IMG="../../../../assets/img/";
const C={page:[9,13,11],ink:[15,21,18],ink2:[20,28,24],on:[236,244,238],g0:[10,50,35],g1:[15,74,50],g2:[21,101,63],mint:[191,240,210],mint2:[134,217,168],coral:[232,116,59],teal:[46,156,136],teal2:[27,94,83],hot:[255,176,134],white:[255,255,255]};
const rgba=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a<0?0:a>1?1:a})`;
const mixc=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const lerp=(a,b,k)=>a+(b-a)*k;
const xlerp=(a,b,k)=>Math.exp(lerp(Math.log(a),Math.log(b),k));
const TAU=Math.PI*2;
/* --ease do site: cubic-bezier(.19,1,.22,1), em tabela */
const EASE=(()=>{const n=2048,o=new Float64Array(n+1),x1=.19,y1=1,x2=.22,y2=1;const f=(s,a,b)=>3*(1-s)*(1-s)*s*a+3*(1-s)*s*s*b+s*s*s;for(let i=0;i<=n;i++){let lo=0,hi=1;for(let k=0;k<40;k++){const m=(lo+hi)/2;f(m,x1,x2)<i/n?lo=m:hi=m}o[i]=f((lo+hi)/2,y1,y2)}o[0]=0;o[n]=1;return o})();
const ease=k=>{k=cl(k)*2048;const i=k|0;return i>=2048?1:EASE[i]+(EASE[i+1]-EASE[i])*(k-i)};
const easeIn=k=>1-ease(1-cl(k));                                   /* a mesma curva, ao contrário: saídas */
const easeIO=k=>{k=cl(k);const s=k<.5?.5*easeIn(2*k):.5+.5*ease(2*k-1);return lerp(k*k*(3-2*k),s,.45)}; /* ida e volta: voos de câmera */
const E=(t,a,b)=>ease((t-a)/(b-a)),EI=(t,a,b)=>easeIn((t-a)/(b-a)),IO=(t,a,b)=>easeIO((t-a)/(b-a)),L=(t,a,b)=>cl((t-a)/(b-a));
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const drift=(t,s)=>Math.sin(t*.61+s*1.7)*.5+Math.sin(t*.37+s*3.1)*.35+Math.sin(t*1.03+s*.7)*.15;
function off(w,h){const c=document.createElement("canvas");c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));c.x=c.getContext("2d",{willReadFrequently:true});return c}

const main=off(W,H),glo=off(W*GS,H*GS),tmp=off(W*GS,H*GS),bgc=off(W/8,H/8);
let X=main.x;const G=glo.x;

/* ---------- câmera ---------- */
const cam={x:0,y:0,z:0,yaw:0,pitch:0,roll:0,f:1200,cx:960,cy:540};
let cs={};let base=[1,0,0]; /* escala e deslocamento de tela, para os recuos de uma vez */
function setCam(o){Object.assign(cam,{x:0,y:0,z:0,yaw:0,pitch:0,roll:0,f:1200,cx:960,cy:540},o);cs={a:Math.cos(cam.yaw),b:Math.sin(cam.yaw),c:Math.cos(cam.pitch),d:Math.sin(cam.pitch),e:Math.cos(cam.roll),g:Math.sin(cam.roll)}}
setCam({});
/* yaw>0 olha para a direita; pitch>0 olha para baixo; y do mundo aponta para cima */
function P(x,y,z){x-=cam.x;y-=cam.y;z-=cam.z;let X1=x*cs.a-z*cs.b,Z1=x*cs.b+z*cs.a;let Y1=y*cs.c+Z1*cs.d,Z2=Z1*cs.c-y*cs.d;
 if(Z2<12)return null;const s=cam.f/Z2;let u=X1*s,v=-Y1*s;if(cam.roll){const q=u*cs.e-v*cs.g;v=u*cs.g+v*cs.e;u=q}
 return[(u+cam.cx)*base[0]+base[1],(v+cam.cy)*base[0]+base[2],s*base[0],Z2]}
/* ponto do espaço da câmera para o mundo */
function C2W(x,y,z,c){const ca=Math.cos(c.yaw||0),sa=Math.sin(c.yaw||0),cp=Math.cos(c.pitch||0),sp=Math.sin(c.pitch||0);const Z1=z*cp+y*sp,Y1=y*cp-z*sp;return[c.x+x*ca+Z1*sa,c.y+Y1,c.z-x*sa+Z1*ca]}

/* ---------- texturas ---------- */
function tex(src,w,h){w=w||src.width||src.naturalWidth;h=h||src.height||src.naturalHeight;const m=[];let c=off(w,h);c.x.imageSmoothingQuality="high";c.x.drawImage(src,0,0,w,h);m.push(c);while(c.width>70&&c.height>70){const d=off(c.width/2,c.height/2);d.x.imageSmoothingQuality="high";d.x.drawImage(c,0,0,d.width,d.height);m.push(d);c=d}return{w,h,m}}
/* superfície qualquer (plano, cilindro) desenhada em células */
let lay2=null;
function surf(tx,fn,nu,nv,o={}){
 /* translúcida: monta opaca numa camada à parte, senão as emendas das células aparecem */
 if(o.a!=null&&o.a<.985&&nu*nv>1&&!o._in){if(o.a<.004)return;let x0=W,y0=H,x1=0,y1=0;for(let j=0;j<=4;j++)for(let i=0;i<=4;i++){const q=fn(i/4,j/4),p=q&&(q.length===2?q:P(...q));if(!p){x0=y0=0;x1=W;y1=H;continue}x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}
  x0=Math.max(0,Math.floor(x0-6));y0=Math.max(0,Math.floor(y0-6));x1=Math.min(W,Math.ceil(x1+6));y1=Math.min(H,Math.ceil(y1+6));if(x1<=x0||y1<=y0)return;if(!lay2)lay2=off(W,H);const old=X;X=lay2.x;X.setTransform(1,0,0,1,0,0);X.clearRect(x0,y0,x1-x0,y1-y0);surf(tx,fn,nu,nv,{...o,a:1,_in:1});X=old;X.save();X.setTransform(1,0,0,1,0,0);X.globalAlpha=o.a;X.drawImage(lay2,x0,y0,x1-x0,y1-y0,x0,y0,x1-x0,y1-y0);X.restore();return}
 const pts=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const q=fn(i/nu,j/nv);const p=q&&(q.length===2?q:P(q[0],q[1],q[2]));pts.push(p)}
 const a=pts[0],b=pts[nu],c=pts[nv*(nu+1)];let big=0;if(a&&c)big=Math.max(big,Math.hypot(c[0]-a[0],c[1]-a[1]));const b2=pts[pts.length-1];if(b&&b2)big=Math.max(big,Math.hypot(b2[0]-b[0],b2[1]-b[1]));
 const s=o.src||[0,0,1,1];let lv=0;const need=big/s[3]*.95;while(lv<tx.m.length-1&&tx.m[lv+1].height>=need)lv++;
 const im=tx.m[lv],sw=im.width*s[2]/nu,sh=im.height*s[3]/nv,sx0=im.width*s[0],sy0=im.height*s[1];
 X.save();X.imageSmoothingQuality="medium";if(o.comp)X.globalCompositeOperation=o.comp;const A=o.a==null?1:o.a;
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const p=pts[j*(nu+1)+i],q=pts[j*(nu+1)+i+1],r=pts[(j+1)*(nu+1)+i],t=pts[(j+1)*(nu+1)+i+1];if(!p||!q||!r||!t)continue;
  if(Math.max(p[0],q[0],r[0],t[0])<0||Math.min(p[0],q[0],r[0],t[0])>W||Math.max(p[1],q[1],r[1],t[1])<0||Math.min(p[1],q[1],r[1],t[1])>H)continue;
  let al=A;if(o.rev){al*=o.rev((i+.5)/nu,(j+.5)/nv);if(al<=.004)continue}
  const ux=(q[0]-p[0]+t[0]-r[0])/2,uy=(q[1]-p[1]+t[1]-r[1])/2,vx=(r[0]-p[0]+t[0]-q[0])/2,vy=(r[1]-p[1]+t[1]-q[1])/2;
  const ox=(p[0]+q[0]+r[0]+t[0])/4-(ux+vx)/2,oy=(p[1]+q[1]+r[1]+t[1])/4-(uy+vy)/2;
  const lu=Math.hypot(ux,uy)||1,lw=Math.hypot(vx,vy)||1;
  /* sobra de pouco mais de um pixel só para dentro da malha, para não abrir emenda */
  const eu=(i<nu-1?2.4/lu:0),ev=(j<nv-1?2.4/lw:0);
  X.globalAlpha=al;X.setTransform(ux/sw,uy/sw,vx/sh,vy/sh,ox,oy);X.drawImage(im,sx0+i*sw,sy0+j*sh,sw*(1+eu),sh*(1+ev),0,0,sw*(1+eu),sh*(1+ev))}
 X.restore()}
/* plano com centro, orientação e tamanho */
function plane(cx,cy,cz,w,h,yaw=0,pitch=0,roll=0){const a=Math.cos(yaw),b=Math.sin(yaw),c=Math.cos(pitch),d=Math.sin(pitch),e=Math.cos(roll),g=Math.sin(roll);
 return(u,v,n=0)=>{let x=(u-.5)*w,y=(.5-v)*h;const x1=x*e-y*g,y1=x*g+y*e;const y2=y1*c-n*d,z2=y1*d+n*c;return[cx+x1*a+z2*b,cy+y2,cz-x1*b+z2*a]}}
/* aparelho: silhueta atrás (espessura), tela na frente */
function device(tx,pl,o={}){const e0=pl(.5,0),e1=pl(.5,1),q0=P(...e0),q1=P(...e1),hh=q0&&q1?Math.abs(q1[1]-q0[1]):900,n=hh>380?11:hh>160?6:3;if(o.th!==0){const th=o.th||14;for(const k of[1,.5])surf(SIL,(u,v)=>pl(u,v,th*k),Math.min(n,8),Math.round(n*1.7),{a:o.a})}surf(tx,pl,n,Math.round(n*1.7),o);if(o.dim){quad([pl(0,0),pl(1,0),pl(1,1),pl(0,1)],rgba(C.page,o.dim))}}
function quad(c,fill,stroke,lw,g){const p=c.map(q=>q.length!==3?q:P(q[0],q[1],q[2]));if(p.some(q=>!q))return;const go=x=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath()};go(X);if(fill){X.fillStyle=fill;X.fill()}if(stroke){X.strokeStyle=stroke;X.lineWidth=lw||1.5;X.lineJoin="round";X.stroke();if(g){go(G);G.strokeStyle=stroke;G.lineWidth=g;G.stroke()}}}

/* ---------- luz ---------- */
function seg(x0,y0,x1,y1,col,w,a,g=3){X.strokeStyle=rgba(col,a);X.lineWidth=w;X.beginPath();X.moveTo(x0,y0);X.lineTo(x1,y1);X.stroke();if(g){G.strokeStyle=rgba(col,a);G.lineWidth=w*g;G.beginPath();G.moveTo(x0,y0);G.lineTo(x1,y1);G.stroke()}}
function dot(x,y,r,col,a,g=2.4){if(x<-60||x>W+60||y<-60||y>H+60||a<.01)return;X.fillStyle=rgba(col,a);X.beginPath();X.arc(x,y,r,0,TAU);X.fill();if(g){G.fillStyle=rgba(col,a*.9);G.beginPath();G.arc(x,y,Math.max(2.5,r*g),0,TAU);G.fill()}}
function poly(p,n,col,w,a,g=3){if(n<2||a<.01)return;const go=x=>{x.beginPath();x.moveTo(p[0],p[1]);for(let i=1;i<n-1;i++)x.quadraticCurveTo(p[i*2],p[i*2+1],(p[i*2]+p[i*2+2])/2,(p[i*2+1]+p[i*2+3])/2);x.lineTo(p[n*2-2],p[n*2-1])};X.lineJoin=X.lineCap="round";go(X);X.strokeStyle=rgba(col,a);X.lineWidth=w;X.stroke();if(g){go(G);G.lineJoin="round";G.strokeStyle=rgba(col,a);G.lineWidth=w*g;G.stroke()}}
function bloom(k=1){const T=tmp.x;X.save();X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation="lighter";X.imageSmoothingQuality="low";
 T.globalCompositeOperation="copy";T.filter="blur(2.2px)";T.drawImage(glo,0,0);T.filter="none";X.globalAlpha=.62*k;X.drawImage(tmp,0,0,W,H);
 T.filter="blur(11px)";T.drawImage(glo,0,0);T.filter="none";X.globalAlpha=.85*k;X.drawImage(tmp,0,0,W,H);X.restore();G.save();G.setTransform(1,0,0,1,0,0);G.clearRect(0,0,glo.width,glo.height);G.restore()}
function scrim(x,y,rx,ry,a){if(a<.01)return;X.save();X.translate(x,y);X.scale(rx,ry);const g=X.createRadialGradient(0,0,0,0,0,1);for(let i=0;i<=8;i++){const k=i/8;g.addColorStop(k,rgba([6,10,8],a*(1-k*k*(3-2*k))))}X.fillStyle=g;X.fillRect(-1,-1,2,2);X.restore()}

/* ---------- texto ---------- */
const F={sans:(s,w=800)=>`${w} ${s}px Inter`,serif:s=>`italic 400 ${s}px "Instrument Serif"`,serifr:s=>`400 ${s}px "Instrument Serif"`,mono:(s,w=500)=>`${w} ${s}px "JetBrains Mono"`};
const LS={sans:-.045,serif:-.012,body:-.012,mono:.16};
function setFont(k,s){X.font=k==="serif"?F.serif(s):k==="mono"?F.mono(s):k==="body"?F.sans(s,500):F.sans(s);X.letterSpacing=(LS[k]*s).toFixed(2)+"px";X.wordSpacing=(k==="sans"?.055*s:0).toFixed(2)+"px";X.textBaseline="alphabetic";X.textAlign="left"}
const LC=new Map();
function lay(str,k,s){const key=k+s+str;let r=LC.get(key);if(!r){setFont(k,s);r={x:[],w:X.measureText(str).width};for(let i=0;i<str.length;i++)r.x.push(X.measureText(str.slice(0,i+1)).width-X.measureText(str[i]).width);if(LC.size<900)LC.set(key,r)}return r}
/* Linha que sobe de trás de uma máscara, letra a letra. o: k,s,col,a,b(saída),st,dy,sc */
function line(str,x,y,t,a,b,o){const s=o.s,k=o.k||"sans";if(t<a-.02||t>b+.75)return;const d=lay(str,k,s);const n=str.length,st=o.st==null?Math.min(.028,.5/n):o.st,dur=o.dur||.95,dir=o.down?-1:1;
 X.save();if(o.al==="c")x-=d.w/2;if(o.al==="r")x-=d.w;const pad=s*.12;X.beginPath();X.rect(x-s*.3,y-s*1.0,d.w+s*.6,s*1.0+s*.3);X.clip();setFont(k,s);
 const col=o.col||C.on,al=o.al2==null?1:o.al2;const still=t>a+dur+n*st&&t<b;
 if(still){X.fillStyle=o.grad?gradf(x,d.w):rgba(col,al);X.fillText(str,x,y)}
 else for(let i=0;i<n;i++){const p=ease((t-a-i*st)/dur),q=t>b?easeIn((t-b-i*st*.35)/(o.q||.5)):0;if(p<=0||q>=1)continue;const oy=((1-p)*1.18-q*1.2)*s*dir;X.fillStyle=o.grad?gradf(x,d.w):rgba(mixc(C.coral,col,cl(p*1.6-.6)),al*cl(p*3));X.fillText(str[i],x+d.x[i]+(1-p)*s*.12,y+oy)}
 X.restore()}
function gradf(x,w){const g=X.createLinearGradient(x,0,x+w,0);g.addColorStop(0,"#fff");g.addColorStop(1,rgba(C.mint));return g}
/* Número com dígitos que rolam, como um hodômetro; land = instante em que para */
function num(str,x,y,s,t,a,land,b,o={}){if(t<a||t>b+.7)return 0;const d=lay(str,"sans",s);let wx=x;if(o.al==="c")wx=x-d.w/2;X.save();X.beginPath();X.rect(wx-s*.1,y-s*.86,d.w+s*.2,s*1.02);X.clip();setFont("sans",s);X.fillStyle=gradf(wx,d.w);
 const q=t>b?easeIn((t-b)/.5):0;let di=0;
 if(t>=land&&!q){X.fillText(str,wx,y)}else for(let i=0;i<str.length;i++){const ch=str[i],isd=ch>="0"&&ch<="9";const p=ease((t-a-i*.03)/(land-a-i*.03));const oy=-q*s*1.1;
  if(!isd){X.globalAlpha=cl(p*2);X.fillText(ch,wx+d.x[i],y+(1-p)*s+oy);X.globalAlpha=1;continue}
  const v=(1-p)*(9+di*7);di++;const fl=Math.floor(v),fr=v-fl,cw=X.measureText(ch).width;
  for(const m of[0,1]){const c=String(((+ch-fl-m)%10+20)%10);const yy=y+(m-fr)*-s*.98+oy;/* o próximo dígito vem de cima */X.globalAlpha=cl(p*3);X.fillText(c,wx+d.x[i]+(cw-X.measureText(c).width)/2,yy)}X.globalAlpha=1}
 X.restore();return d.w}
function body(str,x,y,t,a,b,o={}){const s=o.s||34;str.split("\n").forEach((l,i)=>line(l,x,y+i*s*1.3,t,a+i*.08,b,{k:"body",s,col:o.col||[205,215,208],st:.008,dur:.8,al:o.al}))}
/* rótulo da sala */
function room(str,t,a,b,x=120,y=118){if(t<a||t>b+.5)return;const p=cl((t-a)/.7),q=EI(t,b,b+.45);const n=Math.ceil(str.length*p);scrim(x+190,y-8,380,56,.55*p*(1-q));X.save();setFont("mono",22);X.globalAlpha=1-q;dot(x+5,y-7,5,C.mint,1-q);X.fillStyle=rgba(C.mint);X.fillText(str.slice(0,n),x+28-q*40,y);X.restore()}
