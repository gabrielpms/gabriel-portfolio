/* Flutter: a abertura no corredor e as quatro ações no cadastro e no acesso.
   frameFl() vale de FLA a FLB no tempo do filme. Antes, o relógio das cenas é o do filme; depois, é o do filme menos FLSH (o da quinta versão).
   A interface é desenhada aqui e é fictícia, menos a tela da biometria, que é a captura do site com a marca coberta. Nos passos, as capturas entram só como recorte, sem a marca. */
"use strict";
const FLA=13,FLB=36.3,FLSH=10;
/* instantes */
const FT={open:16.72,pan:[[21.78,22.62],[26.5,27.34],[31.46,32.3],[34.98,35.95]],
 mail:18.22,face:18.95,scan:[19.0,19.62],m1:21.7,
 sw:23.72,m2:26.42,
 snap:[27.72,28.06,28.40,28.74],m3:31.38,
 dark:[32.33,32.55],press:32.66,read:33.11,ok:33.25,out:[33.3,33.9],d0:33.5,day:.1,m4:34.92};
const FC={navy:"#0A1624",navy2:"#13263C",line:"#27405C",blue:"#1F7BFF"};
let FQ=null; /* {T,k}: como NG, para os pulsos do fio passarem de um relógio ao outro sem salto */
const fph=v=>FQ.T*v-FQ.k*(FLSH*v-Math.round(FLSH*v));
/* a câmera corre para a direita de um momento ao outro */
const fcam=T=>FT.pan.reduce((s,p)=>s+lerp(ss(T,p[0],p[1]),IO(T,p[0],p[1]),.3),0),fox=(i,T)=>(i-fcam(T))*2080;
/* pixels do quadro no plano z=1200; n avança para perto */
const fpt=(x,y,n=0)=>P(x-960,540-y,1200-n);
const fpl=(cx,cy,w,h,ya=0,pi=0,ro=0,n=0)=>plane(cx-960,540-cy,1200-n,w,h,ya,pi,ro);
const FV={};const fcv=(k,w,h,q=1.8)=>{const c=FV[k]||(FV[k]=off(w*q,h*q));c.x.setTransform(1,0,0,1,0,0);c.x.clearRect(0,0,c.width,c.height);c.x.setTransform(q,0,0,q,0,0);c.x.globalAlpha=1;c.x.setLineDash([]);return c};
const fbox=(x,a,b,w,h,r,f,s,lw)=>{x.beginPath();x.roundRect(a,b,w,h,r);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=lw||2;x.stroke()}};
function ringXG(cx,cy,r,col,a,w,g=3){if(a<.01||r<=0)return;for(const x of[X,G]){x.strokeStyle=rgba(col,a);x.lineWidth=x===G?w*g:w;x.beginPath();x.arc(cx,cy,r,0,TAU);x.stroke()}}
function checkMark(x,cx,cy,s,k,col,w){x.save();x.strokeStyle=col;x.lineWidth=w;x.lineCap=x.lineJoin="round";x.setLineDash([s*3]);x.lineDashOffset=s*3*(1-k);x.beginPath();x.moveTo(cx-s*.5,cy+s*.04);x.lineTo(cx-s*.12,cy+s*.42);x.lineTo(cx+s*.55,cy-s*.38);x.stroke();x.restore()}
function shield(x,cx,cy,s){x.beginPath();x.moveTo(cx,cy-s);x.bezierCurveTo(cx+s*.35,cy-s*.72,cx+s*.6,cy-s*.66,cx+s*.84,cy-s*.64);x.bezierCurveTo(cx+s*.9,cy+s*.2,cx+s*.5,cy+s*.78,cx,cy+s);x.bezierCurveTo(cx-s*.5,cy+s*.78,cx-s*.9,cy+s*.2,cx-s*.84,cy-s*.64);x.bezierCurveTo(cx-s*.6,cy-s*.66,cx-s*.35,cy-s*.72,cx,cy-s);x.closePath()}

/* ---------- aparelho fictício ---------- */
function fScreen(key,w,h,draw){const c=fcv(key,w,h),x=c.x,b=9;fbox(x,0,0,w,h,62,"#0b100e");x.save();x.beginPath();x.roundRect(b,b,w-2*b,h-2*b,54);x.clip();const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"#0C1B2C");g.addColorStop(1,FC.navy);x.fillStyle=g;x.fillRect(0,0,w,h);
 x.font=F.sans(19,600);x.letterSpacing="0px";x.textAlign="left";x.textBaseline="alphabetic";x.fillStyle="#fff";x.fillText("9:41",42,50);fbox(x,w-74,35,32,16,5,null,"rgba(255,255,255,.7)",2);fbox(x,w-71,38,19,10,2.5,"#fff");for(let i=0;i<4;i++)fbox(x,w-112+i*7,49-4*i-3,5,4*i+4,1.5,"#fff");
 draw(x,w,h);x.restore();const s=x.createLinearGradient(0,0,w,h*.5);s.addColorStop(0,"rgba(255,176,134,1)");s.addColorStop(.4,"rgba(120,130,125,.7)");s.addColorStop(1,"rgba(191,240,210,1)");fbox(x,2.5,2.5,w-5,h-5,60,null,s,5);return one(c)}
const bar=(x,cx,y,w,h,a)=>fbox(x,cx-w/2,y,w,h,h/2,`rgba(160,190,225,${a})`);

/* ================= 1 · do e-mail para a validação facial ================= */
const M1=[1372,566,424,884];
const doorQ=T=>{setCam(c3(T));const q=[[-DW,DH],[DW,DH],[DW,0],[-DW,0]].map(p=>P(p[0],p[1],DZ));setCam({});return q};
function pose1(T,o){const sw=Math.sin((T-17)*.9),pl=fpl(M1[0]+o,M1[1]+6*drift(T,2),M1[2],M1[3],-.20+.07*sw,.02+.015*drift(T,6),.012);const k=IO(T,FT.open,FT.open+1.0);if(k>=1)return pl;const d=doorQ(T);if(d.some(q=>!q))return pl;
 return(u,v,n=0)=>{const q=P(...pl(u,v,n)),a=[lerp(lerp(d[0][0],d[1][0],u),lerp(d[3][0],d[2][0],u),v),lerp(lerp(d[0][1],d[1][1],u),lerp(d[3][1],d[2][1],u),v)];return[lerp(a[0],q[0],k),lerp(a[1],q[1],k)]}}
const p2=q=>q.length===2?q:P(...q);
/* rosto: superfície abstrata, só contas. y de 1 (topo) a -1 (queixo) */
const FR_=21,FC_=19;
function faceXYZ(a,y){const p=y>0?2.4:2.1,w=.72*Math.pow(Math.max(0,1-Math.pow(Math.abs(y),p)),.5)*(y<0?1-.20*Math.pow(-y,1.3):1),x=w*Math.sin(a);let z=w*Math.cos(a)*.92;const g=(d,s)=>Math.exp(-(d/s)*(d/s));
 const nr=cl((.24-y)/.40)*(y<-.17?g(y+.17,.055):1);z+=.26*nr*g(x,.075+.04*nr);z+=.05*g(y-.27,.07)*g(Math.abs(x)-.22,.2);z-=.10*g(Math.abs(x)-.26,.12)*g(y-.12,.085);z+=.06*g(x,.17)*g(y+.44,.06);z-=.025*g(x,.2)*g(y+.56,.04);z+=.07*g(x,.15)*g(y+.80,.11);return[x,y,z]}
const FACE=(()=>{const o=[];for(let j=0;j<FR_;j++){const y=Math.cos((.045+.91*j/(FR_-1))*Math.PI);for(let i=0;i<FC_;i++){const q=(i/(FC_-1)*2-1),a=(Math.sign(q)*Math.pow(Math.abs(q),1.15))*1.42;o.push(faceXYZ(a,y))}}return o})();
const onFace=(x,y)=>{const e=faceXYZ(0,y),w=.72*Math.pow(Math.max(.001,1-Math.pow(Math.abs(y),y>0?2.4:2.1)),.5)*(y<0?1-.20*Math.pow(-y,1.3):1);return faceXYZ(Math.asin(cl(x/w,-.99,.99)),y)};
const FEAT=(()=>{const o=[],loop=(f,n)=>{const l=[];for(let i=0;i<=n;i++)l.push(onFace(...f(i/n)));o.push(l)};for(const s of[-1,1]){loop(u=>[s*.265+.115*Math.cos(u*TAU),.125+.042*Math.sin(u*TAU)],22);loop(u=>[s*(.13+.27*u),.255+.055*Math.sin(u*2.4)],12)}
 loop(u=>[.17*Math.cos(u*TAU),-.445+.048*Math.sin(u*TAU)],22);loop(u=>[-.17+.34*u,-.445+.008*Math.cos(u*TAU*1.5)],12);loop(u=>[-.10+.20*u,-.20-.028*Math.sin(u*Math.PI)],10);return o})();
const FS=292;
function fProj(o,T){const th=-.12+.44*Math.sin((T-18.7)*1.25),ph=.05,c=Math.cos(th),s=Math.sin(th),cx=M1[0]+o-960-4,cy=540-(M1[1]-8);return(q,k=1)=>{const x=q[0]*FS*k,y=q[1]*FS*k,z=q[2]*FS*k,x1=x*c+z*s,z1=z*c-x*s,y1=y*Math.cos(ph)+z1*Math.sin(ph);return[...P(cx+x1,cy+y1,1200-70-z1),z1]}}
/* envelope em pontos, um para cada vértice do rosto */
const EW=164,EH=114;
const ENV=(()=>{const r=rng(301),o=[],e=[[[-1,-1],[1,-1]],[[1,-1],[1,1]],[[1,1],[-1,1]],[[-1,1],[-1,-1]],[[-1,-1],[0,.22]],[[0,.22],[1,-1]]];for(let i=0;i<FACE.length;i++){if(i%5<3){const s=e[i%6],k=r();o.push([lerp(s[0][0],s[1][0],k),lerp(s[0][1],s[1][1],k),r(),r()])}else o.push([r()*2-1,r()*2-1,r(),r()])}return o})();
function m1Phone(T,o){const pl=pose1(T,o),a=L(T,FT.open,FT.open+.35),em=1-ss(T,FT.mail,FT.mail+.4),fa=ss(T,FT.face-.2,FT.face+.2),ok=E(T,FT.scan[1],FT.scan[1]+.4);if(a<=0||o<-1700)return;
 const tx=fScreen("p1",M1[2],M1[3],(x,w,h)=>{const cx=w/2;x.strokeStyle="#fff";x.lineWidth=3.5;x.lineCap=x.lineJoin="round";x.beginPath();x.moveTo(50,88);x.lineTo(40,98);x.lineTo(50,108);x.stroke();
  for(let i=0;i<3;i++){const on=i<1+Math.round(fa)+Math.round(ok);fbox(x,40+i*118,138,106,6,3,on?(ok>.5?rgba(C.mint):FC.blue):FC.line)}
  if(em>0){x.globalAlpha=em;bar(x,cx,182,240,22,.55);bar(x,cx,218,170,14,.28);/* envelope */const ey=h/2-20+5*Math.sin(T*3);x.save();x.translate(cx,ey);const q=1+.04*Math.sin((T-17)*7)*Math.exp(-(T-17)*1.2);x.scale(q,q);fbox(x,-EW/1.0+0,-EH,EW*2,EH*2,26,"rgba(232,116,59,.16)",rgba(C.coral),7);x.beginPath();x.moveTo(-EW+8,-EH+14);x.lineTo(0,EH*.22);x.lineTo(EW-8,-EH+14);x.stroke();
   /* espera: relógio que não termina */x.translate(EW-14,-EH+6);x.fillStyle="#0C1B2C";x.beginPath();x.arc(0,0,44,0,TAU);x.fill();x.strokeStyle=rgba(C.hot,.35);x.lineWidth=7;x.beginPath();x.arc(0,0,32,0,TAU);x.stroke();x.strokeStyle=rgba(C.hot);x.beginPath();x.arc(0,0,32,T*6,T*6+1.7);x.stroke();x.restore();
   bar(x,cx,h-250,280,14,.25);bar(x,cx,h-224,210,14,.25);x.globalAlpha=1}
  if(fa>0){x.globalAlpha=fa*(1-.65*ok);bar(x,cx,h-110,220,14,.3);x.globalAlpha=1}
  /* luz da porta que ainda sobra no vidro */const d=1-L(T,FT.open+.2,FT.open+1.0);if(d>0){x.fillStyle=rgba(C.mint,d*.75);x.fillRect(0,0,w,h)}});
 if(IO(T,FT.open,FT.open+1)>=1)device(tx,pl,{a:1,th:14});else surf(tx,pl,9,15,{a})}
function m1Face(T,o){if(T<FT.mail||o<-1700)return;setCam({});const pr=fProj(o,T),pl=pose1(T,o),pts=new Array(FACE.length),sy=lerp(1.12,-1.12,ss(T,...FT.scan)),ok=E(T,FT.scan[1],FT.scan[1]+.4),br=1+.03*Math.sin(Math.PI*L(T,FT.scan[1],FT.scan[1]+.35)),mesh=L(T,FT.face-.05,FT.face+.35);
 const colr=y=>T<FT.scan[0]?0:cl((y-sy)*9),hot=y=>T<FT.scan[0]||T>FT.scan[1]+.1?0:Math.exp(-Math.pow((y-sy)/.11,2));
 FACE.forEach((q,i)=>{const e=ENV[i],k=easeIO((T-FT.mail-.34*e[2])/.62),b=pr(q,br);if(k>=1){pts[i]=[b[0],b[1],b[4],1];return}const a=p2(pl(.5+e[0]*EW/M1[2],.5+(-20+e[1]*EH)/M1[3],-6)),g=Math.sin(Math.PI*k),an=e[3]*TAU;pts[i]=[lerp(a[0],b[0],k)+Math.cos(an)*150*g*e[2]+60*g,lerp(a[1],b[1],k)+Math.sin(an)*120*g*e[2]-50*g,lerp(80,b[4],k),k]});
 const ed=(a,b,y)=>{const p=pts[a],q=pts[b],f=cl((p[2]+q[2])/2/150+.12),c=mixc(mixc(C.coral,C.hot,.25),C.mint,colr(y)),h=hot(y);if(f*mesh>.02)seg(p[0],p[1],q[0],q[1],mixc(c,C.white,h*.7),1.5+1.4*h,mesh*(.16+.55*f+.5*h),h>.2?3:1.6)};
 if(mesh>0){for(let j=0;j<FR_;j++)for(let i=0;i<FC_;i++){const n=j*FC_+i,y=FACE[n][1];if(i<FC_-1)ed(n,n+1,y);if(j<FR_-1){ed(n,n+FC_,y);if(i<FC_-1&&(i+j)%2)ed(n,n+FC_+1,y)}}
  for(const l of FEAT){const p=new Float32Array(l.length*2);l.forEach((q,i)=>{const b=pr(q,br);p[i*2]=b[0];p[i*2+1]=b[1]});poly(p,l.length,mixc(C.hot,C.white,colr(l[0][1])),3.6,mesh,2.4)}}
 pts.forEach((p,i)=>{const y=FACE[i][1],k=p[3],h=hot(y),f=lerp(1,cl(p[2]/150+.15),k);dot(p[0],p[1],lerp(3.4,1.9+2.2*h,k),mixc(C.hot,C.mint,colr(y)*k),cl(L(T,FT.mail,FT.mail+.12)*f*(k<1?1:.85)),k<1?2.6:2)});
 /* linha de leitura */if(T>FT.scan[0]-.05&&T<FT.scan[1]+.05){const l=pr([-.86,sy,.35]),r=pr([.86,sy,.35]),a=fade(T,FT.scan[0]-.05,FT.scan[0]+.05,FT.scan[1]-.05,FT.scan[1]+.05);seg(l[0],l[1],r[0],r[1],C.white,4,a,7)}
 /* proteção confirmada: escudo com visto */const s=spring((T-FT.scan[1]-.06)*.9);if(s>0){const b=P(M1[0]+o-960+168,540-(M1[1]+300),1200-150),c=fcv("sh",220,220,1.6),x=c.x;x.translate(110,108);x.scale(s,s);shield(x,0,0,82);x.fillStyle="#0F4A32";x.fill();x.strokeStyle=rgba(C.mint);x.lineWidth=7;x.lineJoin="round";x.stroke();checkMark(x,0,0,50,E(T,FT.scan[1]+.12,FT.scan[1]+.5),rgba(C.mint),11);X.drawImage(c,b[0]-118,b[1]-118,236,236);ringXG(b[0],b[1],90+190*ease(L(T,FT.scan[1]+.06,FT.scan[1]+.8)),C.mint,(1-L(T,FT.scan[1]+.06,FT.scan[1]+.8))*.8,3.5,4)}}
/* marcas de leitura em volta do rosto */
function m1Reader(T,o){const a=fade(T,FT.face-.15,FT.face+.15,21.7,22.2);if(a<=0)return;const cx=M1[0]+o-4,cy=M1[1]-8,s=L(T,...FT.scan),ok=E(T,FT.scan[1],FT.scan[1]+.4);for(let i=0;i<84;i++){const g=i/84*TAU+T*.22,on=cl((s*1.12-((i/84+.25)%1))*12),r0=1,l=(i%7?10:20)+9*on*(1-ok),c=Math.cos(g),n=Math.sin(g);seg(cx+c*346,cy+n*396,cx+c*(346+l),cy+n*(396+l),mixc(C.coral,C.mint,on),2.6,a*(.35+.65*on),2)}}

/* ================= 2 · uma entrada só ================= */
const NOD=[1085,574],CA=[1505,392],CB=[1505,768],CWH=[404,244];
const bez=(a,b,c,d)=>u=>{const v=1-u;return[v*v*v*a[0]+3*v*v*u*b[0]+3*v*u*u*c[0]+u*u*u*d[0],v*v*v*a[1]+3*v*v*u*b[1]+3*v*u*u*c[1]+u*u*u*d[1]]};
const EA=[CA[0]-CWH[0]/2,CA[1]],EB=[CB[0]-CWH[0]/2,CB[1]];
const PIN_=bez([-90,935],[900,985],[930,600],NOD),PA=bez(NOD,[1190,574],[1190,392],EA),PB=bez(NOD,[1190,574],[1190,768],EB);
/* cem pessoas por volta: 17 já tinham conta */
const ACC=(()=>{const r=rng(17),a=Array.from({length:100},(_,i)=>i<17?1:0);for(let i=99;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a})();
const FLW=(()=>{const r=rng(88),o=[];let c=0;for(let i=0;i<300;i++){const acc=ACC[i%100];o.push({s:20.1+i*.0212+r()*.03,acc,o:(r()-.5),z:.7+r()*.8,q:r(),w:r()*TAU,c:acc?c++:0})}return o})();
const TIN=1.15,TOUT=.42;
function flowPt(p,T){const d=T-p.s;if(d<0)return null;const wob=5*Math.sin(T*3+p.w);if(d<TIN){const u=d/TIN,q=PIN_(u),n=lerp(150,16,ss(u,.1,.92));return{x:q[0],y:q[1]+p.o*n+wob*(1-u),m:0,a:1}}
 const tn=p.s+TIN;if(!p.acc){const u=(d-TIN)/TOUT;if(u>1)return null;const q=PB(u);return{x:q[0],y:q[1]+p.o*46*Math.sin(Math.PI*u),m:1,a:1-L(u,.88,1),in:1}}
 if(tn>=FT.sw){const u=(d-TIN)/(TOUT+.06);if(u>1)return null;const q=PA(u);return{x:q[0],y:q[1]+p.o*40*Math.sin(Math.PI*u),m:cl(u*3),a:1-L(u,.9,1),ac:1}}
 /* antes da verificação, bate na tela de cadastro e fica do lado de fora */
 const th=tn+TOUT,cx=1212+44*((p.c%3)-1)+14*Math.sin(p.w),cy=CB[1]+((p.c*37)%7-3)*27+8*Math.sin(T*4+p.w);if(T<th){const q=PB((T-tn)/TOUT);return{x:q[0],y:q[1],m:0,a:1,ac:1}}
 const go=FT.sw+.12+p.q*.5,b=T-th,k=ease(b/.5);const hx=lerp(EB[0]-6,cx,k)-26*Math.sin(Math.PI*cl(b/.4)),hy=lerp(CB[1],cy,k);if(T<go)return{x:hx,y:hy,m:0,a:1,ac:1,st:1};
 const u=(T-go)/.85;if(u>1)return null;if(u<.45){const e=u/.45,z=e*e*(3-2*e);return{x:lerp(cx,NOD[0],z),y:lerp(cy,NOD[1],z)-40*Math.sin(Math.PI*z),m:0,a:1,ac:1}}const q=PA((u-.45)/.55);return{x:q[0],y:q[1],m:cl((u-.45)*6),a:1-L(u,.95,1),ac:1}}
function m2Flow(T,o){if(Math.abs(o)>2000)return;const on=ss(T,FT.sw,FT.sw+.35);
 const ln=(f,col,a,w)=>{const p=new Float32Array(80);for(let i=0;i<40;i++){const q=f(i/39);p[i*2]=q[0]+o;p[i*2+1]=q[1]}poly(p,40,col,w,a,2)};
 ln(PB,mixc(C.coral,C.mint2,on),.5,3);if(on>0)ln(PA,C.mint,.55*on,3);
 for(const p of FLW){const q=flowPt(p,T);if(!q)continue;const r=p.acc?8.5:4.2*p.z+1.2,col=p.acc?mixc(C.coral,C.mint,q.m):mixc(C.on,C.mint2,.25+.5*q.m),x=q.x+o;const b=flowPt(p,T-.05);if(b&&!q.st)seg(b.x+o,b.y,x,q.y,col,r*1.1,q.a*.35,1.5);dot(x,q.y,r,col,q.a*(p.acc?1:.8),p.acc?2.2:1.6);if(p.acc){X.strokeStyle=rgba(col,.8*q.a);X.lineWidth=2.4;X.beginPath();X.arc(x,q.y,r*1.9,0,TAU);X.stroke()}}}
/* cartões de destino */
function m2Card(T,o,A){const c0=A?CA:CB,ap=A?E(T,22.35,23.0):E(T,22.2,22.85);if(ap<=0||Math.abs(o)>2000)return;const on=ss(T,FT.sw+.35,FT.sw+.75);let hit=0;for(const p of FLW){if(!p.acc)continue;const th=p.s+TIN+TOUT;if(!A&&th<FT.sw+.1){const d=T-th;if(d>0&&d<.35)hit=Math.max(hit,1-d/.35)}}
 const M=30,W0=CWH[0],H0=CWH[1],lit=A?on:1,c=fcv(A?"ca":"cb",W0+M*2,H0+M*2),x=c.x;x.translate(M,M);const g=x.createLinearGradient(0,0,W0,H0);g.addColorStop(0,A?mixS("#10202F","#0F4A32",on):"#12263B");g.addColorStop(1,FC.navy);const col=A?mixc([90,120,150],C.mint,on):mixc(mixc(C.mint2,C.coral,.75*(1-on)),C.coral,hit);fbox(x,0,0,W0,H0,40,g,rgba(col,lerp(.55,1,lit)),4);
 /* ícone */x.save();x.translate(74,80);x.fillStyle=rgba(col,.18);x.beginPath();x.arc(0,0,42,0,TAU);x.fill();x.strokeStyle=rgba(col);x.lineWidth=5.5;x.lineCap=x.lineJoin="round";if(A){x.beginPath();x.moveTo(4,-20);x.lineTo(18,-20);x.lineTo(18,20);x.lineTo(4,20);x.moveTo(-22,0);x.lineTo(6,0);x.moveTo(-5,-11);x.lineTo(6,0);x.lineTo(-5,11);x.stroke()}else{x.beginPath();x.arc(-5,-9,10,0,TAU);x.moveTo(-23,21);x.bezierCurveTo(-21,3,11,3,13,21);x.moveTo(20,-16);x.lineTo(20,2);x.moveTo(11,-7);x.lineTo(29,-7);x.stroke()}x.restore();
 for(let i=0;i<2;i++)fbox(x,140,60+i*28,[140,90][i],13,7,`rgba(160,190,225,${.34-.1*i})`);
 x.font=F.sans(58,700);x.letterSpacing="-1.5px";x.fillStyle=rgba(C.on,A?lerp(.75,1,on):1);x.textAlign="left";x.fillText(D.fl.card[A?0:1],36,202);
 const sh=hit*9*Math.sin(T*60);const ck=A?spring(T-FT.sw-.95):spring(T-FT.sw-.8);if(ck>0){x.save();x.translate(W0-64,78);x.scale(ck,ck);x.fillStyle=rgba(C.mint);x.beginPath();x.arc(0,0,30,0,TAU);x.fill();checkMark(x,0,0,26,1,"#0A3223",7);x.restore()}else if(!A){const w=Math.max(.0,L(T,22.9,23.1))*(1-L(T,FT.sw+.5,FT.sw+.75));if(w>0){x.save();x.globalAlpha=w;x.translate(W0-64,78);x.fillStyle=rgba(C.coral);x.beginPath();x.arc(0,0,30+4*hit,0,TAU);x.fill();fbox(x,-4,-17,8,21,4,"#1a0b04");x.beginPath();x.arc(0,13,5,0,TAU);x.fill();x.restore()}}
 surf(one(c),fpl(c0[0]+o+sh+(1-ap)*220,c0[1]+5*drift(T*1.2,A?3:8),W0+M*2,H0+M*2,lerp(-.7,-.16,ap)+.03*drift(T,A?1:5),.02*drift(T,A?7:2),0,14),6,4,{a:cl(ap*1.6)})}
const hexc=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mixS=(a,b,k)=>rgba(mixc(hexc(a),hexc(b),k));
/* nó central: a verificação */
function m2Node(T,o){if(Math.abs(o)>2000)return;const x0=NOD[0]+o,y0=NOD[1],a=L(T,22.3,22.7),on=spring((T-FT.sw)*.8),w=ss(T,FT.sw,FT.sw+.3);if(a<=0)return;const R=88;
 X.save();X.globalAlpha=a;X.fillStyle=rgba([8,18,14],.94*Math.max(.0,w));X.beginPath();X.arc(x0,y0,R*Math.max(.01,on),0,TAU);X.fill();X.setLineDash([10,12]);X.lineDashOffset=-T*40;X.strokeStyle=rgba(mixc(C.coral,C.mint,w),.6*(1-w)+.0);X.lineWidth=3;X.beginPath();X.arc(x0,y0,40,0,TAU);X.stroke();X.restore();
 if(w>0){ringXG(x0,y0,R*on,C.mint,1,5,3.4);for(let i=0;i<3;i++){const g=T*(i%2?-2.2:1.6)+i*2.1;for(const x of[X,G]){x.strokeStyle=rgba(i===1?C.white:C.mint,.85*w);x.lineWidth=x===G?9:3;x.beginPath();x.arc(x0,y0,(R+15+i*11)*on,g,g+1.25);x.stroke()}}
  X.save();X.translate(x0,y0);X.scale(on,on);shield(X,0,0,46);X.fillStyle="rgba(191,240,210,.14)";X.fill();X.strokeStyle=rgba(C.mint);X.lineWidth=5;X.lineJoin="round";X.stroke();checkMark(X,0,0,28,E(T,FT.sw+.15,FT.sw+.6),"#fff",7);X.restore();
  const k=L(T,FT.sw,FT.sw+.9);ringXG(x0,y0,R+330*ease(k),C.mint,(1-k)*.8,4,4);
  /* cada chegada acende o anel */let f=0;for(const p of FLW){if(!p.acc)continue;const d=T-p.s-TIN;if(d>0&&d<.3)f=Math.max(f,1-d/.3)}ringXG(x0,y0,R+4,C.white,f*.7*w,4,4)}}

/* ================= 3 · um passo por vez ================= */
const SW=344,SH=262,SX=[378,767,1156,1545],SY=506,RY=668;
const SCAT=[[776,550,-.5,.3,-.30,60],[1500,500,.55,-.3,.26,0],[1136,566,-.35,-.35,.2,90],[430,540,.55,.3,-.16,-40]];
const CROP=[["cpf",8,440,940,482],["id",60,668,1005,430],["conta",8,440,940,482],["dep",8,368,960,492]];
let STX=null;
function flInit(ims){STX=CROP.map((c,i)=>{const q=2.4,k=off(SW*q,SH*q),x=k.x;x.scale(q,q);const g=x.createLinearGradient(0,0,SW,SH);g.addColorStop(0,"#16324A");g.addColorStop(1,FC.navy);fbox(x,0,0,SW,SH,34,g);x.save();x.beginPath();x.roundRect(14,86,SW-28,SH-100,20);x.clip();const h=SH-100,w=SW-28,sc=Math.max(w/c[3],h/c[4]);x.imageSmoothingQuality="high";x.drawImage(ims[c[0]],c[1],c[2],w/sc,h/sc,14,86,w,h);x.restore();
  x.font=F.sans(44,700);x.letterSpacing="-1.2px";x.fillStyle=rgba(C.on);x.textAlign="left";x.fillText(D.fl.step[i],24,60);return k})}
const sk=(i,T)=>T<FT.snap[i]?0:Math.min(1.05,1-Math.exp(-(T-FT.snap[i])*11)*Math.cos((T-FT.snap[i])*13));
function sPose(i,T,o){/* o depósito sai da frente quando o primeiro passo encaixa */const mv=i===3?ss(T,FT.snap[0]-.12,FT.snap[0]+.5):0,s0=SCAT[i],s=mv>0?[lerp(s0[0],1610,mv),lerp(s0[1],596,mv),...s0.slice(2)]:s0,k=sk(i,T),e=E(T,26.72+i*.07,27.62+i*.07),f=1-cl(k),ro=s[4]+.12*Math.sin(T*1.7+i*2);return{x:lerp(s[0]+30*drift(T*1.6,i),SX[i],k)+o+(1-e)*500,y:lerp(s[1]+34*drift(T*1.5,i+5),SY,k)-60*Math.sin(Math.PI*cl(k))*f,ya:lerp(s[2]+.3*Math.sin(T*1.3+i),0,k),pi:lerp(s[3],0,k),ro:lerp(ro,0,k),n:lerp(s[5],0,k),k:cl(k),e}}
function m3Cards(T,o){if(Math.abs(o)>2060)return;const ord=[0,1,2,3].map(i=>[i,sPose(i,T,o)]).sort((a,b)=>a[1].n-b[1].n);for(const[i,s]of ord){const lit=ss(T,FT.snap[i]+.12,FT.snap[i]+.4),M=0,c=fcv("s"+i,SW,SH,2.4),x=c.x;x.drawImage(STX[i],0,0,SW,SH);if(lit<1){x.save();x.beginPath();x.roundRect(0,0,SW,SH,34);x.clip();x.fillStyle=`rgba(8,10,10,${.42*(1-lit)})`;x.fillRect(0,0,SW,SH);x.restore()}
  fbox(x,2.5,2.5,SW-5,SH-5,32,null,rgba(mixc(C.coral,C.mint,lit)),5);const ck=spring(T-FT.snap[i]-.16);if(ck>0){x.save();x.translate(SW-50,46);x.scale(ck,ck);x.fillStyle=rgba(C.mint);x.beginPath();x.arc(0,0,25,0,TAU);x.fill();checkMark(x,0,0,22,1,"#0A3223",6);x.restore()}
  const fl=T<FT.snap[i]+.1?0:1-L(T,FT.snap[i]+.1,FT.snap[i]+.65);if(fl>0)fbox(x,3,3,SW-6,SH-6,32,rgba(C.mint,fl*.22),rgba(C.white,fl),6);
  const pl=fpl(s.x,s.y,SW,SH,s.ya,s.pi,s.ro,s.n);const q=[pl(0,0),pl(1,0),pl(1,1),pl(0,1)].map(v=>{const p=P(...v);return p&&[p[0]+14,p[1]+22]});if(q.every(Boolean))quad(q,`rgba(3,6,5,${.35*s.e})`);surf(one(c),pl,7,6,{a:cl(s.e*2)});
  /* nó do trilho */const rk=E(T,FT.snap[i]+.1,FT.snap[i]+.5);if(rk>0){dot(SX[i]+o,RY,11*rk,C.mint,1,2.6);ringXG(SX[i]+o,RY,20*rk,C.mint,.8,2.6,2);const z=L(T,FT.snap[i]+.1,FT.snap[i]+.7);ringXG(SX[i]+o,RY,20+60*ease(z),C.mint,(1-z)*.8,3,3)}}
 /* luz que percorre os quatro passos, em ordem */const u=T-29.5;if(u>0&&u<1.9){const e=easeIO(u/1.9),x=lerp(SX[0]-172,SX[3]+172,e)+o;dot(x,RY,9,C.white,Math.sin(Math.PI*e)*1.0,4.5)}}
const secs=T=>165-FT.snap.reduce((s,a)=>s+17.5*ease(L(T,a,a+.55)),0);
function clockNum(T,x,y,s,a,b){if(T<a||T>b+.6)return;const p=ease((T-a)/.7),q=T>b?easeIn((T-b)/.45):0,v=Math.max(95,Math.round(secs(T))),m=Math.floor(v/60),z=String(v%60).padStart(2,"0"),u=D.fl.unit;setFont("sans",s);const dw=X.measureText("0").width,parts=[[String(m),s,1],[u[0],s*.52,0],[z[0],s,1],[z[1],s,1],[u[1],s*.52,0]];X.save();X.beginPath();X.rect(x-s*.1,y-s*.86,s*4.4,s*1.06);X.clip();
 let w=0;for(const r of parts){setFont("sans",r[1]);r[3]=r[2]?dw:X.measureText(r[0]).width+s*.07;w+=r[3]}const k=L(T,FT.snap[3]+.1,FT.snap[3]+.5),g=X.createLinearGradient(x,0,x+w,0);g.addColorStop(0,rgba(mixc(C.hot,C.white,k)));g.addColorStop(1,rgba(mixc(C.coral,C.mint,k)));X.fillStyle=g;let cx=x;for(const r of parts){setFont("sans",r[1]);const cw=X.measureText(r[0]).width;X.fillText(r[0],cx+(r[2]?(dw-cw)/2:s*.02),y+(1-p)*s*1.1-q*s*1.1);cx+=r[3]}X.restore()}

/* ================= 4 · biometria e 7 dias ================= */
/* tela "Encontramos sua conta" do site, com o escurecimento e o componente do Face ID do iPhone por cima, nas medidas da captura (1125 x 2504, componente de 468 no centro) */
const M4=[1306,556,330,710],RD=398,FBZ=1125*.032;
/* a câmera chega perto na leitura e recua quando os sete dias se acendem */
const fz4=T=>1+.9*ss(T,31.8,32.4)*(1-IO(T,...FT.out));
const pose4=(T,o)=>{const z=fz4(T),k=(z-1)/.9;return fpl(M4[0]+o,lerp(M4[1],540,k)+5*drift(T,4)*(1-.6*k),M4[2]*z,M4[3]*z,.16*Math.cos((T-31.6)*.9)*(1-.75*k),.02*drift(T,3),0)};
/* vidro do componente: a própria tela, desfocada */
let FGL=null;function faceGlass(b){if(FGL)return FGL;const q=.25,a=off(708*q,708*q);a.x.filter=`blur(${60*q}px)`;a.x.drawImage(b,328+FBZ-120,1018+FBZ-120,708,708,0,0,a.width,a.height);return FGL=a}
/* cantos do Face ID: m fecha os quatro cantos num anel */
function faceCorners(x,s,m){const r=lerp(23,s,m),l=s-r,A=Math.PI*r/2,len=2*l+A,g=lerp(43.3,0,m);x.beginPath();for(let k=0;k<4;k++){const c=Math.cos(k*Math.PI/2),d=Math.sin(k*Math.PI/2),n=26;for(let i=0;i<=n;i++){const u=lerp(g,len-g,i/n);let a,b;if(u<l){a=u;b=-s}else if(u<l+A){const h=(u-l)/r;a=l+r*Math.sin(h);b=-l-r*Math.cos(h)}else{a=s;b=-l+(u-l-A)}const X1=a*c-b*d,Y1=a*d+b*c;i?x.lineTo(X1,Y1):x.moveTo(X1,Y1)}}x.stroke()}
function faceId(x,T){const u=L(T,FT.press,FT.read),m=ss(T,FT.read-.02,FT.ok+.02),ok=E(T,FT.ok-.02,FT.ok+.3),w="#EDECF1",mc=rgba(mixc([237,236,241],C.mint,ss(T,FT.ok,FT.ok+.25)));
 x.save();x.lineCap=x.lineJoin="round";x.lineWidth=10;x.translate(234,185.5);
 /* leitura: os cantos apertam e soltam, e o rosto vira de um lado ao outro */const pu=Math.sin(Math.PI*2*u)*Math.sin(Math.PI*u),tn=Math.sin(Math.PI*2*u);
 x.save();x.rotate(Math.PI/2*easeIO(m));const q=1-.085*Math.sin(Math.PI*u)+.05*Math.sin(Math.PI*L(T,FT.ok-.06,FT.ok+.3));x.scale(q,q);x.strokeStyle=mc;faceCorners(x,89,m);x.restore();
 const f=1-ss(T,FT.read-.04,FT.read+.1);if(f>0){x.save();x.globalAlpha*=f;x.scale(lerp(.8,1,f)*(1-.05*Math.abs(tn)),lerp(.8,1,f));x.translate(11*tn,2*pu);x.strokeStyle=w;x.beginPath();for(const e of[-1,1]){x.moveTo(e*39.6-3*tn,-27.5);x.lineTo(e*39.6-3*tn,-14)}const n=3.5+7*tn;x.moveTo(n,-27.5);x.lineTo(n,5.7);x.quadraticCurveTo(n,13.7,n-8,13.7);x.lineTo(n-11.8,13.7);x.moveTo(-33.5,35.2);x.quadraticCurveTo(3*tn,59.8,33.5,35.2);x.stroke();x.restore()}
 if(ok>0)checkMark(x,0,2,68,ok,mc,11.5);
 x.restore();
 x.font=F.sans(51,600);x.letterSpacing="-.4px";x.textAlign="center";x.textBaseline="alphabetic";x.fillStyle=w;x.fillText("Face ID",234.5,387)}
function m4Phone(T,o){if(Math.abs(o)>2000)return;const b=TX.conta.m[0],q=2,c=fcv("p4",M4[2],M4[3],q),x=c.x,k=c.width/b.width;x.setTransform(k,0,0,c.height/b.height,0,0);x.imageSmoothingQuality="high";x.drawImage(b,0,0);
 const dk=.5*ss(T,...FT.dark);x.save();x.beginPath();x.roundRect(FBZ,FBZ,1125,2504,135);x.clip();if(dk>0){x.fillStyle=`rgba(0,0,0,${dk})`;x.fillRect(0,0,b.width,b.height)}
 /* o componente surge maior e assenta, como no iPhone */const p=E(T,FT.dark[0]+.08,FT.dark[0]+.42);if(p>0){x.globalAlpha=cl(p*1.4);x.translate(FBZ+328+234,FBZ+1018+234);const z=lerp(1.22,1,p);x.scale(z,z);x.translate(-234,-234);x.save();x.beginPath();x.roundRect(0,0,468,468,42);x.clip();x.drawImage(faceGlass(b),-120,-120,708,708);x.fillStyle=`rgba(0,0,0,${dk})`;x.fillRect(0,0,468,468);x.fillStyle="rgba(58,58,61,.84)";x.fillRect(0,0,468,468);x.restore();faceId(x,T)}
 x.restore();
 device(one(c),pose4(T,o),{th:13});
 /* a confirmação sai do componente uma vez só */const z=L(T,FT.ok,FT.ok+.7);if(z>0&&z<1){const v=P(...pose4(T,o)(.5,.5));ringXG(v[0],v[1],70+430*ease(z),C.mint,(1-z)*.75,4,4)}}
/* sete dias: sete arcos que se acendem em volta do aparelho */
function m4Ring(T,o){if(Math.abs(o)>2060)return;const ap=L(T,31.7,32.3),cx=M4[0]+o,cy=M4[1],gap=.105;for(let i=0;i<7;i++){const t0=FT.d0+i*FT.day,k=ease(L(T,t0,t0+.34)),a0=-Math.PI/2+i*TAU/7+gap/2,a1=a0+TAU/7-gap,pop=Math.sin(Math.PI*L(T,t0,t0+.4)),R=RD+9*pop;X.lineCap="round";X.strokeStyle=rgba([150,185,170],.24*ap);X.lineWidth=15;X.beginPath();X.arc(cx,cy,RD,a0,a1);X.stroke();if(k>0){const wv=.5+.5*Math.sin((T-34.4)*4-i*.9),br=.25*wv*ss(T,34.4,34.6);for(const x of[X,G]){x.lineCap="round";x.strokeStyle=rgba(mixc(C.mint,C.white,Math.max(pop*.8,br)),1);x.lineWidth=x===G?20:16;x.beginPath();x.arc(cx,cy,R,a0,lerp(a0,a1,k));x.stroke()}if(k<1){const e=lerp(a0,a1,k);dot(cx+Math.cos(e)*R,cy+Math.sin(e)*R,12,C.white,1-k*.6,4)}}}}

/* ================= fio ================= */
const LP=(cx,cy,rx,ry,a0,a1,n=40)=>Array.from({length:n+1},(_,i)=>{const g=lerp(a0,a1,i/n);return[cx+Math.cos(g)*rx,cy+Math.sin(g)*ry]});
const fpath=p=>sample(spline(p,8),path());
const wav=(T,s)=>14*Math.sin(T*1.5+s);
function fth1(T,o){const y=930,cx=M1[0]+o-4,cy=M1[1]-8,a=fpath([[-160,y+wav(T,0)],[300,y+10+wav(T,1)],[760+o*.6,y+wav(T,2)],[1100+o,y-10],[1500+o,y+wav(T,3)],[2080,y-30]]);const k=IO(T,18.55,19.3);if(k<=0)return a;const b=sample([...spline([[-160,y+wav(T,0)],[260,y+12+wav(T,1)],[Math.min(700,700+o*.6),y+12],[cx-120,cy+378]],8),...LP(cx,cy,322,374,Math.PI*.5,-Math.PI*1.5,90),...spline([[cx+60,cy+372],[cx+260,cy+340],[cx+480,cy+250],[Math.max(2080,cx+900),700]],8)],path());return morph(a,b,k,.3)}
function fth2(T,o){const q=[];for(let i=0;i<=26;i++){const p=PIN_(i/26);q.push([p[0]+(i<20?o*Math.min(1,i/14):o),p[1]+(i<20?wav(T,i*.3)*.5:0)])}const on=ss(T,FT.sw,FT.sw+.5),A=[],s=[];for(let i=1;i<=20;i++){const a=PA(i/20),b=PB(i/20);A.push([lerp(b[0],a[0],on)+o,lerp(b[1],a[1],on)])}const e=[2090+Math.max(0,o),lerp(CB[1],CA[1],on)];return sample([...q,...A,[A[19][0]+200,A[19][1]],e],path())}
function fth3(T,o){const c=[3,0,2,1].map(i=>{const s=sPose(i,T,o);return[s.x,s.y]}),y=RY,a=fpath([[-160,780],[c[0][0],c[0][1]+30],[c[1][0]-60,c[1][1]-210],[c[2][0]+60,c[2][1]+190],[c[1][0]+260,c[1][1]+150],[c[3][0]-120,c[3][1]-190],[c[3][0]+120,c[3][1]+170],[2090,460]].map(p=>[p[0],Math.max(p[1],lerp(330,400,L(T,27.2,27.8)))])),b=path();for(let i=0;i<N;i++){b[i*2]=lerp(-160,2090,i/(N-1));b[i*2+1]=y}return morph(a,b,L(T,27.75,29.15),.4)}
function fth4(T,o){const cx=M4[0]+o,cy=M4[1],R=RD+32;return sample([...spline([[-160,905+wav(T,0)],[240,925+wav(T,1)],[Math.min(700,700+o*.5),962],[cx-150,cy+R+2]],8),...LP(cx,cy,R,R,Math.PI*.5,-Math.PI*1.5,90),...spline([[cx+80,cy+R-3],[cx+330,cy+R-70],[cx+600,cy+230],[Math.max(2090,cx+900),700]],8)],path())}
const FTH=[null,fth1,fth2,fth3,fth4];
const FCOL=[null,(T,u)=>cl(L(T,FT.scan[0]+.2,FT.scan[1]+.35)*1.6-(1-u)*.6),(T,u)=>cl(L(T,FT.sw,FT.sw+.6)*1.6-Math.abs(u-.5)*1.2),(T,u)=>cl((L(T,27.75,29.15)*1.15-u)/.14),(T,u)=>cl(L(T,FT.ok-.1,FT.d0+.9)*1.7-(1-u)*.7)];
function fThread(T){setCam({});const pn=[[17.0,17.95],...FT.pan];let i=0;while(i<5&&T>=pn[i][1])i++;/* i: cena de onde o fio sai */
 const at=j=>{if(j===0){const p=SC3.th(T);setCam({});return p}if(j===5){const p=SC4.th(T-FLSH);setCam({});return p}return FTH[j](T,fox(j-1,T))},co=j=>j===0?u=>SC3.col(T,u):j===5?u=>SC4.col(T-FLSH,u):u=>FCOL[j](T,u);
 let p,col,w=5;if(i>=5){p=at(5);col=co(5);w=4}else{const e=L(T,...pn[i]);const a=co(i),b=co(i+1);p=at(i);col=a;if(e>0){p=morph(p,at(i+1),e,.3);col=u=>lerp(a(u),b(u),easeIO(cl(e*1.3-u*.3)))}w=i===0?lerp(4.5,5,e):i===4?lerp(5,4,e):5}
 strokeThread(p,w,col,T)}

/* ================= textos ================= */
const FX0=206;
function flText(T){const o4=fox(3,T),z={dur:.6,st:.009,q:.32},g=(i,f)=>{const o=fox(i,T);if(Math.abs(o)>1700)return;X.save();X.translate(o*1.08,0);f();X.restore()},cap=(s,x,y,a,b,sz,mw)=>{const l=s.split("\n"),q=Math.min(...l.map(v=>fitS(v,"body",sz,mw)));l.forEach((v,i)=>line(v,x,y+i*q*1.27,T,a+i*.05,b,{k:"body",s:q,col:C.on,st:.004,dur:.45,q:.3}))};
 const d=D.fl;
 g(0,()=>{const e=FT.m1;scrim(520,590,860,480,.72*L(T,17.3,18)*(1-L(T,e,e+.4)));const s=Math.min(fitS(d.h1[0],"serif",112,720),fitS(d.h1[1],"serif",112,720));line(d.h1[0],FX0-4,336,T,17.35,e,{k:"serif",s,col:mixc([255,190,152],C.mint,L(T,19.2,19.8)),...z});line(d.h1[1],FX0-4,336+s*.98,T,17.47,e,{k:"serif",s,col:mixc([255,190,152],C.mint,L(T,19.2,19.8)),...z});
  num(D.n3[0][0],FX0-8,692,252,T,19.12,19.72,e+.03);cap(D.n3[0][1],FX0,784,19.15,e+.05,58,720)});
 g(1,()=>{const e=FT.m2;scrim(500,560,780,420,.62*L(T,22.2,22.9)*(1-L(T,e,e+.4)));num(D.n3[1][0],FX0-8,584,252,T,22.35,22.95,e);cap(D.n3[1][1],FX0,668,22.4,e+.03,56,660);line(d.h2,FX0-4,336,T,23.8,e+.05,{k:"serif",s:fitS(d.h2,"serif",112,720),col:C.mint,...z})});
 g(2,()=>{const e=FT.m3;line(d.h3,FX0-4,326,T,27.1,e,{k:"serif",s:112,col:C.mint,...z});scrim(960,850,1200,190,.7*L(T,27.1,27.8)*(1-L(T,e,e+.4)));clockNum(T,FX0-6,812,138,27.02,e+.04);{const[l1,l2]=D.n3[2][1].split("\n");cap(l1,FX0,866,27.15,e+.05,47,500);cap(l2,FX0,866+47*1.27,28.0,e+.05,47,500)}
  num(D.n3[3][0],742,812,138,T,28.8,29.3,e+.03);cap(D.n3[3][1],748,866,28.75,e+.05,47,500);num(D.n3[4][0],1284,812,138,T,28.95,29.45,e+.03);cap(D.n3[4][1],1290,866,28.9,e+.05,47,430)});
 g(3,()=>{const e=FT.m4;scrim(460,580,720,430,.6*L(T,31.9,32.6)*(1-L(T,e,e+.4)));const s=Math.min(...d.h4.map(v=>fitS(v,"serif",112,640)));d.h4.forEach((v,i)=>line(v,FX0-4,336+i*s*.98,T,32.0+i*.1,e,{k:"serif",s,col:C.mint,...z}));const n=fitS(D.n3[5][0],"sans",210,620);line(D.n3[5][0],FX0-8,680,T,32.25,e+.03,{s:n,grad:1,dur:.6,st:.02,q:.32});cap(D.n3[5][1],FX0,770,32.35,e+.05,58,640)});
 room(D.r3,T,13.7,34.85,FX0,214)}

/* ================= quadro ================= */
const FKT=[[13,13],[16.8,18.2],[19.6,20.4],[21.8,21.2],[23,19.2],[24.4,21],[26.6,21.4],[27.6,19.4],[29,21.4],[32,20],[33.2,21.2],[36.3,26.3]];
const fkt=T=>{let i=0;while(i<FKT.length-2&&T>FKT[i+1][0])i++;const a=FKT[i],b=FKT[i+1];return lerp(a[1],b[1],(T-a[0])/(b[0]-a[0]))};
function frameFl(T){FQ={T,k:ss(T,14,35.6)};const t=T-FLSH,reset=()=>{base=[1,0,0];X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.globalCompositeOperation="source-over";setCam({})};
 bg(fkt(T));reset();/* coral enquanto a tela ainda é problema */amb(1372+fox(0,T),560,900,[232,96,40],.26*fade(T,17,17.8,19.1,19.8));amb(1500+fox(1,T),760,900,[232,96,40],.26*fade(T,22.2,22.9,23.7,24.3));amb(960+fox(2,T),520,1100,[232,96,40],.20*fade(T,26.9,27.5,28.3,29));reset();
 if(T<13.6){SC2.a(T);reset()}if(T<18){SC3.a(T);reset()}if(T>17)streaks(T*.1+.9*fcam(T),.10*L(T,17,18)*(1-L(T,35,36)),0,1);
 {let sp=0;for(const p of FT.pan)sp=Math.max(sp,Math.sin(Math.PI*L(T,p[0],p[1])));if(sp>0)streaks(1.6*fcam(T),.12*sp,0,1)}
 if(T>=35){SC4.a(t);reset()}
 if(T>21.4&&T<27.6)m2Flow(T,fox(1,T));if(T>17.5&&T<22.6)m1Reader(T,fox(0,T));if(T>31.2)m4Ring(T,fox(3,T));fThread(T);reset();bloom(1);reset();
 if(T>=FT.open&&T<22.7){m1Phone(T,fox(0,T));m1Face(T,fox(0,T));reset()}
 if(T>21.4&&T<27.6){m2Card(T,fox(1,T),1);m2Card(T,fox(1,T),0);m2Node(T,fox(1,T));reset()}
 if(T>26.4&&T<32.4){m3Cards(T,fox(2,T));reset()}
 if(T>31.2&&T<36){m4Phone(T,fox(3,T));reset()}
 if(T>=35){SC4.b(t);reset()}bloom(.9);vignette(X);reset();
 if(T<13.6){SC2.c(T);reset()}if(T<17.4){SC3.c(T);reset()}if(T>17.2)flText(T);else room(D.r3,T,13.7,34.85,FX0,214);reset();if(T>=35)SC4.c(t);reset();FQ=null}
