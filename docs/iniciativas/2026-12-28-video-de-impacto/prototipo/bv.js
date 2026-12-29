/* Banco BV: da taxa ao ecossistema, em três momentos.
   A cena vale de film 79,2 s (por baixo da central da Volkswagen, que some) até a decolagem dos módulos, que viram as cartas da Coops.
   frameBV() cobre de BVA a BVB no tempo do filme. Antes, quem monta o quadro é frameVW(); depois, frameCoops(). Dali em diante, frame() desconta BVSH segundos.
   Tudo é desenhado aqui. Os nomes e as cores dos módulos vêm do mapa do ecossistema publicado no site; o conteúdo é fictício e não tem valores. */
"use strict";
const BVA=80.4,BVSH=8.5,BVB=82.7+BVSH,BVF=FLSH+VWSH+BVSH;/* BVF: do relógio da Coops para o do filme */
/* instantes, no tempo do filme */
const BT={city:79.35,down:[79.3,80.75],say1:80.25,out1:83.1,open:83.08,fly:83.3,step:.13,lock:84.15,m2:[83.0,84.15],say2:83.5,out2:86.3,m3:[86.4,87.5],mark:87.05,mk:.40,s5:87.0,sb:87.35,sm:87.7,out3:90.95};
let BQ=null;/* {T,k}: para os pulsos do fio passarem de um relógio ao outro sem salto */
const bph=v=>(BQ.T-23)*v-BQ.k*(BVSH*v-Math.round(BVSH*v));
const kp=(T,q)=>IO(T,q[0],q[1]);

/* ---------- câmera: um ponto do mundo, a distância, os giros e onde ele cai na tela ---------- */
const BK=[{x:-120,y:0,z:260,d:1900,p:1.30,w:-.30,cx:960,cy:560},{x:-250,y:0,z:0,d:1090,p:.17,w:.13,cx:960,cy:862},{x:0,y:0,z:0,d:930,p:.15,w:-.10,cx:1298,cy:702},{x:720,y:0,z:0,d:1200,p:.42,w:0,cx:960,cy:598}];
function bCam(T){const o={...BK[0]};[BT.down,BT.m2,BT.m3].forEach((q,i)=>{const e=kp(T,q);if(e>0)for(const k in o)o[k]=lerp(o[k],BK[i+1][k],e)});
 const a=1-ss(T,86.4,87.4),b=ss(T,87,88);o.w+=(.07*(T-81.9)/2)*ss(T,79.6,80.6)*(1-ss(T,83,84))+.02*drift(T*.8,2)*a;o.d-=34*(T-81)*ss(T,80,81)*(1-ss(T,83,84));o.p+=.012*drift(T*.7,6);
 o.w+=.05*Math.sin((T-89.2)*.5)*b*(1-ss(T,90.7,91.2));
 const cp=Math.cos(o.p),sp=Math.sin(o.p);setCam({x:o.x-o.d*Math.sin(o.w)*cp,y:o.y+o.d*sp,z:o.z-o.d*Math.cos(o.w)*cp,yaw:o.w,pitch:o.p,cx:o.cx,cy:o.cy})}

/* ---------- sólidos simples: faces com luz e aresta ---------- */
const LX=[-.42,.74,-.52];
function plate3(p,col,al,ec,ea,lw=1.4,g=0){const q=p.map(v=>P(...v));if(q.some(v=>!v))return;let ar=0;for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length];ar+=a[0]*b[1]-b[0]*a[1]}if(ar<=0)return;/* só as faces viradas para a câmera */
 const u=[p[1][0]-p[0][0],p[1][1]-p[0][1],p[1][2]-p[0][2]],v=[p[2][0]-p[0][0],p[2][1]-p[0][1],p[2][2]-p[0][2]];const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],m=Math.hypot(...n)||1;const k=.42+.58*Math.abs((n[0]*LX[0]+n[1]*LX[1]+n[2]*LX[2])/m);
 quad(q,col?rgba([col[0]*k,col[1]*k,col[2]*k],al):null,ec&&ea>.01?rgba(ec,ea):null,lw,g)}
function bx(x,z,w,d,y0,y1,col,al,ec,ea,lw,g){const a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2;
 plate3([[a,y0,e],[a,y1,e],[a,y1,c],[a,y0,c]],col,al,ec,ea,lw,g);plate3([[b,y0,c],[b,y1,c],[b,y1,e],[b,y0,e]],col,al,ec,ea,lw,g);
 plate3([[a,y0,c],[a,y1,c],[b,y1,c],[b,y0,c]],col,al,ec,ea,lw,g);plate3([[a,y1,c],[a,y1,e],[b,y1,e],[b,y1,c]],col,al,ec,ea,lw,g)}
/* o mapa ganha altura: quadras da cidade */
const CITY=(()=>{const r=rng(71),o=[];for(let i=-7;i<=8;i++)for(let j=0;j<7;j++){const x=i*330+60,z=j*330+560;if(r()<.16)continue;if(x<-520&&x>-1200&&z<900)continue;o.push({x,z,w:200+r()*70,d:200+r()*70,h:40+Math.pow(r(),1.7)*(120+j*62),t:r()})}return o.sort((a,b)=>b.z-a.z||Math.abs(b.x)-Math.abs(a.x))})();
function ground(T){const a=ss(T,79.35,79.9)*(1-ss(T,91.0,91.7)),m3=ss(T,86.6,87.5);if(a<=0)return;const c=lerp(.17,.13,m3);
 for(let i=-14;i<=18;i++){const x=i*165-105,p=P(x,0,-560),q=P(x,0,2700);if(p&&q)seg(p[0],p[1],q[0],q[1],C.mint2,1,c*a,0)}for(let j=-3;j<=16;j++){const z=j*165-105,p=P(-2300,0,z),q=P(2900,0,z);if(p&&q)seg(p[0],p[1],q[0],q[1],C.mint2,1,c*a*(1-cl(j/18)),0)}
 const cy=ss(T,79.4,80)*(1-ss(T,83.0,83.9));if(cy>0)for(const b of CITY){const h=b.h*ease((T-79.55-b.t*.35)/.9)+.5,f=cl(1.15-b.z/2900)*cy;bx(b.x,b.z,b.w,b.d,0,h,[24,44,36],.96*cy,C.mint2,.22*f,1.2)}}

/* ---------- banco, concessionária, carro e pessoas ---------- */
const BKP=[-800,430],SEL=[-318,-40],CLI=[0,0],CARP=[356,70];
function bank(T){const a=ss(T,79.6,80.3)*(1-ss(T,86.3,86.9))*(1-.45*ss(T,83.6,84.3));if(a<=0)return;const on=ss(T,83.55,84.3),[x,z]=BKP,r=ease((T-79.7)/1.0),col=mixc([17,24,22],[26,92,66],on*.75),ec=mixc([92,118,108],C.mint,on),ea=lerp(.42,.85,on)*a,g=on*2.2;const B=(w,d,y0,y1)=>bx(x,z,w,d,y0*r,y1*r,col,a,ec,ea,1.6,g);
 B(500,300,0,20);B(460,270,20,40);{/* porta: quem está lá dentro não vê a rua */const e=z-60;plate3([[x-190,40*r,e],[x-190,292*r,e],[x+190,292*r,e],[x+190,40*r,e]],mixc([6,9,8],[134,217,168],on*.55),a)}
 for(let i=0;i<5;i++)bx(x-176+i*88,z-106,40,40,40*r,292*r,col,a,ec,ea,1.4,g);B(440,250,292,330);const y=330*r,h=96*r,c=z-125,e=z+125;plate3([[x-235,y,c],[x,y+h,c],[x+235,y,c]],col,a,ec,ea,1.8,g);plate3([[x+235,y,c],[x,y+h,c],[x,y+h,e],[x+235,y,e]],col,a,ec,ea*.6,1.4,0);plate3([[x,y+h,c],[x-235,y,c],[x-235,y,e],[x,y+h,e]],col,a,ec,ea*.6,1.4,0);
 const q=P(x,y+h*.40,c-2);if(q)dot(q[0],q[1],15*q[2],mixc([60,80,72],C.mint,on),a*(on>.02?1:.7),on*3)}
const SHOP=[-330,70,500,300,226];
function shopK(T){return ease((T-79.85)/.9)*(1-easeIn((T-83.0)/.62))}
function shopBack(T){const k=shopK(T);if(k<=.01)return;const[x,z,w,d,h]=SHOP,a=cl(k*1.6),a0=x-w/2,a1=x+w/2,c=z-d/2,e=z+d/2,H1=h*k,E=C.coral;
 bx(x,z,w+40,d+50,0,8,[70,42,28],a,E,.75*a,1.6,2);quad([[a0,8,e],[a1,8,e],[a1,H1,e],[a0,H1,e]],rgba([92,48,24],.62*a),rgba(E,.5*a),1.4);quad([[a0,8,c],[a0,8,e],[a0,H1,e],[a0,H1,c]],rgba([92,48,24],.42*a),rgba(E,.5*a),1.4);
 for(let i=1;i<5;i++){const p=P(a0+w*i/5,8,e),q=P(a0+w*i/5,H1,e);if(p&&q)seg(p[0],p[1],q[0],q[1],E,1.2,.35*a,0)}
 const m=P(x,h*.5*k,e);if(m)amb(m[0],m[1],330,[255,150,80],.34*a);if(k>.3)car(T,-440,120,.55,.62,a*.75*ss(k,.3,1),[120,84,62],0)}
function shopFront(T){const k=shopK(T);if(k<=.01)return;const[x,z,w,d,h]=SHOP,a=cl(k*1.6),c=z-d/2,H1=h*k;for(const i of[-1,1])bx(x+i*(w/2-6),c+6,12,12,8,H1,[150,96,66],a,C.coral,.8*a,1.2);bx(x,z,w+56,d+56,H1,H1+26*k,[96,58,38],a,C.hot,.95*a,2,3);}
/* carro: casco e cabine com faces planas; f é o giro das rodas */
function car(T,x,z,ya,s,a,col,roll=0,lamp=0){if(a<=.01)return;const c=Math.cos(ya)*s,n=Math.sin(ya)*s,w=(X1,Y1,Z1)=>[x+X1*c+Z1*n,Y1*s,z-X1*n+Z1*c],E=mixc(col,C.white,.55),ea=.55*a;
 {const q=[[-205,-84],[205,-84],[205,84],[-205,84]].map(p=>P(...w(p[0]*1.04,1,p[1]*1.12)));if(q.every(Boolean)){X.save();X.filter="none";quad(q,rgba([2,5,4],.55*a));X.restore()}}
 const pf=[[-196,34],[-202,78],[-184,112],[96,112],[178,96],[202,74],[202,34]],hw=80;
 const side=k=>{const p=pf.map(q=>w(q[0],q[1],k*hw));return k<0?p:p.slice().reverse()};
 const rb=[-172,96],rt=[-138,24],yb=112,yt=166,gw=74,tw=58,gl=[18,30,34];
 const wheels=k=>{for(const q of[-122,126]){const m=22,o=[],i2=[];for(let i=0;i<m;i++){const g=i/m*TAU;o.push(w(q+Math.cos(g)*38,38+Math.sin(g)*38,k*(hw+1)));i2.push(w(q+Math.cos(g)*22,38+Math.sin(g)*22,k*(hw+3)))}const rv=l=>k<0?l.slice().reverse():l;plate3(rv(o),[14,17,17],a,E,.35*a,1.2);plate3(rv(i2),[120,132,130],a,E,.5*a,1);for(let i=0;i<5;i++){const g=roll+i/5*TAU,p=P(...w(q,38,k*(hw+4))),r=P(...w(q+Math.cos(g)*20,38+Math.sin(g)*20,k*(hw+4))),v=face2(rv(o));if(p&&r&&v)seg(p[0],p[1],r[0],r[1],[30,36,35],2.4*s,a,0)}}};
 for(const k of[-1,1])plate3(side(k),col,a,E,ea,1.5);
 for(let i=0;i<pf.length-1;i++){const p=pf[i],q=pf[i+1];plate3([w(p[0],p[1],-hw),w(p[0],p[1],hw),w(q[0],q[1],hw),w(q[0],q[1],-hw)],col,a,E,ea*.7,1.2)}
 for(const k of[-1,1])wheels(k);
 for(const k of[-1,1]){const p=[w(rb[0],yb,k*gw),w(rt[0],yt,k*tw),w(rt[1],yt,k*tw),w(rb[1],yb,k*gw)];plate3(k<0?p:p.slice().reverse(),gl,a,E,ea,1.5);const m=[w(-44,yb,k*(gw+1)),w(-44,yt,k*(tw+1))].map(v=>P(...v));if(face2(k<0?p:p.slice().reverse())&&m[0]&&m[1])seg(m[0][0],m[0][1],m[1][0],m[1][1],col,5*s*(m[0][2]),a,0)}
 plate3([w(rb[1],yb,-gw),w(rt[1],yt,-tw),w(rt[1],yt,tw),w(rb[1],yb,gw)],[60,92,98],a,E,ea,1.4);plate3([w(rb[0],yb,gw),w(rt[0],yt,tw),w(rt[0],yt,-tw),w(rb[0],yb,-gw)],gl,a,E,ea,1.4);plate3([w(rt[0],yt,-tw),w(rt[0],yt,tw),w(rt[1],yt,tw),w(rt[1],yt,-tw)],mixc(col,C.white,.15),a,E,ea,1.4);
 if(lamp>0)for(const k of[-1,1]){const p=P(...w(200,82,k*62)),b=P(...w(-201,86,k*62)),q=P(...w(420,20,k*90));if(p&&q&&(k<0||ya>.1)){seg(p[0],p[1],q[0],q[1],[255,244,214],9*s,.07*lamp*a,3);dot(p[0],p[1],8*s*p[2],[255,246,224],lamp*a,4)}if(b&&(ya<-.1||(k<0&&ya<.1)))dot(b[0],b[1],5*s*b[2],[255,70,50],lamp*a*.9,3)}}
const face2=p=>{const q=p.map(v=>P(...v));if(q.some(v=>!v))return false;let ar=0;for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length];ar+=a[0]*b[1]-b[0]*a[1]}return ar>0};
/* pessoa: silhueta, sem rosto */
function person(x,z,s,a,c1,c2,o={}){const q=P(x,0,z);if(!q||a<=.01)return;const k=q[2]*s;X.save();X.globalAlpha=a;X.translate(q[0],q[1]);X.scale(k,k);X.fillStyle="rgba(2,5,4,.5)";X.beginPath();X.ellipse(6,2,46,11,0,0,TAU);X.fill();const br=Math.sin(o.t*2.2)*.8;
 const g=X.createLinearGradient(-40,-190,42,0);g.addColorStop(0,rgba(c1));g.addColorStop(1,rgba(c2));X.fillStyle=g;
 X.beginPath();X.moveTo(-34,-118+br);X.quadraticCurveTo(-32,-140+br,-10,-141+br);X.lineTo(10,-141+br);X.quadraticCurveTo(32,-140+br,34,-118+br);X.lineTo(29,-70);X.quadraticCurveTo(28,-64,22,-64);X.lineTo(20,-6);X.quadraticCurveTo(19,0,12,0);X.lineTo(8,0);X.quadraticCurveTo(3,0,3,-7);X.lineTo(0,-58);X.lineTo(-3,-7);X.quadraticCurveTo(-3,0,-8,0);X.lineTo(-12,0);X.quadraticCurveTo(-19,0,-20,-6);X.lineTo(-22,-64);X.quadraticCurveTo(-28,-64,-29,-70);X.closePath();X.fill();
 if(o.hand){X.strokeStyle=rgba(mixc(c1,c2,.35));X.lineWidth=13;X.lineCap="round";X.lineJoin="round";X.beginPath();X.moveTo(28,-124+br);X.lineTo(46,-96);X.lineTo(66,-116);X.stroke()}
 X.beginPath();X.arc(0,-168+br,21,0,TAU);X.fill();X.lineWidth=2.4;X.strokeStyle=rgba(C.white,.5);X.beginPath();X.arc(0,-168+br,20,Math.PI*.95,Math.PI*1.7);X.stroke();X.restore();
 if(o.glow){G.fillStyle=rgba(o.glow,.35*a);G.beginPath();G.ellipse(q[0],q[1]-95*k,34*k,82*k,0,0,TAU);G.fill()}}

/* ---------- o "%" ---------- */
const HAND=[SEL[0]+66,150,SEL[1]-4];
function pctPos(T){const bob=7*Math.sin(T*2.4);bCam(T);const h=P(HAND[0]+22,HAND[1]+12,HAND[2]),c=orb(T),k=IO(T,83.0,83.34);if(!h)return null;return[lerp(h[0],c[0],k),lerp(h[1]-20+bob,c[1]-40,k)-120*Math.sin(Math.PI*k),lerp(1,1.5,k)]}
function pct(T){const a=ss(T,80.45,80.8);if(a<=0||T>BT.fly+.34)return;const q=pctPos(T);if(!q)return;const o=ss(T,BT.fly-.08,BT.fly+.34),w=1+.06*Math.sin(T*4.1),k=spring((T-80.45)*.9)*q[2]*w*1.28,s=40*k*(1+o*1.5),col=mixc(C.hot,C.white,.25+.6*o),al=a*(1-o),x=q[0],y=q[1];
 for(const z of[X,G]){z.save();z.lineCap="round";z.strokeStyle=rgba(col,al);z.lineWidth=(z===G?30:14)*k*(1-.4*o);z.beginPath();z.moveTo(x-s*.72,y+s);z.lineTo(x+s*.72,y-s);z.stroke();for(const g of[-1,1]){z.beginPath();z.arc(x+g*s*.86,y+g*s*.56,17*k,0,TAU);z.stroke()}z.restore()}
 if(T<83)ringXG(x,y,86+60*((T*.7)%1),C.coral,.55*(1-(T*.7)%1)*a,3,3)}
/* centro da órbita: o peito do cliente */
const orb=T=>{bCam(T);const q=P(CLI[0],96,CLI[1])||[1298,570,1];return q};

/* ---------- módulos ---------- */
const MOW=330,MOH=244;
const MD=[{c:["#714E86","#4D345C"],p:"#38254A"},{c:["#D07A28","#A85A17"],p:"#7C410E"},{c:["#E0566A","#BC4056"],p:"#8E2C40"},{c:["#46909F","#2F6D7A"],p:"#1F4D58"}];
const W_=(a=1)=>`rgba(255,255,255,${a})`;
function bvFace(i,T){const c=fcv("bv"+i,MOW,MOH,2.4),x=c.x,m=MD[i];x.save();const g=x.createLinearGradient(0,0,MOW,MOH);g.addColorStop(0,m.c[1]);g.addColorStop(.35,m.c[1]);g.addColorStop(1,m.c[0]);fbox(x,0,0,MOW,MOH,34,g);x.beginPath();x.roundRect(0,0,MOW,MOH,34);x.clip();
 /* formas do mapa original */x.fillStyle=W_(.13);x.strokeStyle=W_(.20);x.lineWidth=1.6;x.beginPath();x.arc(292,30,38,0,TAU);x.stroke();x.beginPath();x.arc(306,40,15,0,TAU);x.fill();
 x.fillStyle="#fff";let s=46;x.font=F.sans(s,800);x.letterSpacing="-1.3px";const w=x.measureText(D.bv.mods[i]).width;if(w>MOW-40){s*=(MOW-40)/w;x.font=F.sans(s,800)}x.textAlign="left";x.textBaseline="alphabetic";x.fillText(D.bv.mods[i],20,57);
 fbox(x,16,76,MOW-32,MOH-92,22,"rgba(0,0,0,.20)");x.translate(16,76);const w0=MOW-32,h0=MOH-92,t=T-84.2-i*.12;[mCon,mCot,mSim,mFid][i](x,w0,h0,t);x.restore();fbox(x,2,2,MOW-4,MOH-4,32,null,W_(.42),3);return c}
const loop=(t,d)=>((t%d)+d)%d;
/* conversa do concierge: pergunta, digitação e resposta com o carro */
function mCon(x,w,h,t){const u=loop(t,4.2),a=E(u,.05,.5),b=u>.7&&u<1.45,c=E(u,1.45,1.9),f=1-ss(u,3.9,4.2);x.globalAlpha=f;x.save();x.translate(w-22,20+30*(1-a));x.globalAlpha=f*cl(a*2);fbox(x,-150,0,150,44,20,W_(.92));fbox(x,-130,17,110,10,5,"rgba(77,52,92,.75)");x.restore();
 fbox(x,18,82,42,42,21,W_(.95));icon(x,"sparkle",39,103,30,[94,65,110],1);if(b){fbox(x,72,78,96,48,22,W_(.30));for(let i=0;i<3;i++){x.fillStyle=W_();x.beginPath();x.arc(98+i*22,102-6*Math.max(0,Math.sin(u*12-i*.9)),6.5,0,TAU);x.fill()}}
 if(c>0){x.save();x.globalAlpha=f*cl(c*2);x.translate(72,74+16*(1-c));fbox(x,0,0,204,58,22,W_(.95));carIcon(x,46,34,.17,"#5E416E");fbox(x,88,17,96,10,5,"rgba(94,65,110,.8)");fbox(x,88,34,62,8,4,"rgba(94,65,110,.45)");x.restore()}x.globalAlpha=1}
function carIcon(x,cx,cy,s,col){x.save();x.translate(cx,cy);x.scale(s,-s);x.fillStyle=col;x.beginPath();x.moveTo(-200,20);x.lineTo(-196,80);x.lineTo(-150,112);x.lineTo(-120,160);x.lineTo(30,160);x.lineTo(96,108);x.lineTo(190,90);x.lineTo(202,20);x.closePath();x.fill();for(const q of[-115,120]){x.fillStyle="#fff";x.beginPath();x.arc(q,18,46,0,TAU);x.fill();x.fillStyle=col;x.beginPath();x.arc(q,18,34,0,TAU);x.fill()}x.restore()}
/* cotações: três barras correm e a menor ganha o visto */
function mCot(x,w,h,t){const u=loop(t,4.2),V=[.78,.46,.92],o=ss(u,1.5,1.9)*(1-ss(u,3.9,4.2));for(let i=0;i<3;i++){const y=17+i*42,best=i===1,k=ease((u-.1-i*.12)/1.1)*(1-ss(u,3.95,4.2)),j=V[i]+.10*Math.sin(u*9+i*2)*(1-ss(u,.9,1.4));if(best&&o>0)fbox(x,8,y-10,w-16,46,16,W_(.24*o),W_(.95*o),3);fbox(x,20,y,26,26,13,W_(best?1:lerp(.8,.45,o)));fbox(x,58,y+3,190*j*k+10,20,10,W_(best?1:lerp(.75,.35,o)))}
 const c=spring((u-1.65)*.9)*(u>3.95?1-L(u,3.95,4.2):1);if(c>0){x.save();x.translate(w-38,72);x.scale(c,c);x.fillStyle="#fff";x.beginPath();x.arc(0,0,21,0,TAU);x.fill();checkMark(x,0,0,20,1,"#A85A17",6);x.restore()}}
/* simulação de parcela: o controle anda e as parcelas ficam mais baixas e mais longas */
function mSim(x,w,h,t){const v=.5+.5*Math.sin(t*1.7-1.2),e=v*v*(3-2*v),n=Math.round(lerp(5,12,e)),bw=(w-44)/12,H0=lerp(78,34,e);for(let i=0;i<12;i++){const on=cl(lerp(5,12,e)-i+.2);fbox(x,22+i*bw,18+78-H0*on,bw-6,Math.max(3,H0*on),5,W_(i<n?.92:.25))}
 const y=124,kx=lerp(40,w-40,e);fbox(x,22,y-5,w-44,10,5,W_(.35));fbox(x,22,y-5,kx-22,10,5,W_(1));x.fillStyle="rgba(0,0,0,.25)";x.beginPath();x.arc(kx+1,y+4,18,0,TAU);x.fill();x.fillStyle="#fff";x.beginPath();x.arc(kx,y,17,0,TAU);x.fill();x.fillStyle="#C24459";x.beginPath();x.arc(kx,y,7,0,TAU);x.fill()}
/* fidelidade: carimbos que se acendem e o selo que fecha o anel */
function mFid(x,w,h,t){const u=loop(t,4.2),f=1-ss(u,3.95,4.2);for(let i=0;i<6;i++){const cx=38+(i%3)*44,cy=48+(i>2?54:0),k=E(u,.2+i*.2,.6+i*.2)*f;x.strokeStyle=W_(.55);x.lineWidth=3;x.beginPath();x.arc(cx,cy,16,0,TAU);x.stroke();if(k>0){x.fillStyle=W_();x.beginPath();x.arc(cx,cy,16*k,0,TAU);x.fill();if(k>.6)checkMark(x,cx,cy,15,k,"#2F6D7A",4.5)}}
 const cx=w-78,cy=h/2,r=52,k=L(u,.2,1.6)*f,p=1+.12*Math.sin(Math.PI*L(u,1.55,1.95));x.lineCap="round";x.strokeStyle=W_(.28);x.lineWidth=9;x.beginPath();x.arc(cx,cy,r,0,TAU);x.stroke();x.strokeStyle=W_();x.beginPath();x.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+TAU*k);x.stroke();x.save();x.translate(cx,cy);x.scale(p,p);x.fillStyle=W_(lerp(.35,1,ss(u,1.5,1.7)*f));x.beginPath();for(let i=0;i<10;i++){const g=-Math.PI/2+i*Math.PI/5,q=i%2?14:31;x.lineTo(Math.cos(g)*q,Math.sin(g)*q)}x.closePath();x.fill();x.restore()}
/* contorno arredondado de um módulo, em pontos de tela */
function mOut(pl,dx=0,dy=0){const o=[],r=34;for(const[a,b,g]of[[1,0,-.25],[1,1,0],[0,1,.25],[0,0,.5]])for(let i=0;i<=5;i++){const k=(g+i/20)*TAU,p=P(...pl(((a?MOW-r:r)+Math.cos(k)*r)/MOW,((b?MOH-r:r)+Math.sin(k)*r)/MOH));if(!p)return null;o.push([p[0]+dx,p[1]+dy])}return o}
let PLT=null;
const plates=()=>PLT||(PLT=MD.map(m=>{const s=2,c=off(MOW*s,MOH*s);c.x.scale(s,s);fbox(c.x,0,0,MOW,MOH,34,m.p);fbox(c.x,2,2,MOW-4,MOH-4,32,null,W_(.34),3);return one(c)}));

/* pose de cada módulo em pixels do quadro: explosão do "%", órbita, caminho */
const ANG=[-2.52,-.62,.62,2.52];/* canto de cada um em volta do cliente */
const M3P=[[420,382,.10],[780,370,-.06],[1140,382,.06],[1500,370,-.10]];
const oang=(i,T)=>ANG[i]+.10*(T-85.2)+1.9*(1-ease((T-BT.fly-i*BT.step)/1.25));
function modPose(i,T){const t0=BT.fly+i*BT.step,e=ease((T-t0)/.95),c=orb(T),g=oang(i,T),big=.55*Math.sin(Math.PI*L(T,t0,t0+.8)),R=lerp(.05,1,e);
 const o={x:c[0]+Math.cos(g)*326*R,y:c[1]-6+Math.sin(g)*(ANG[i]?330:330)*R*lerp(1,1.0,e),n:lerp(0,-Math.sin(g)*-46,e)+330*big,s:lerp(.10,.92,e),ya:(1-e)*(i%2?-3.4:3.4)-.20*Math.cos(g)+.05*drift(T*1.3,i),pi:(1-e)*1.2+.10*Math.sin(g)+.04*drift(T*1.1,i+5),ro:(1-e)*(i%2?.9:-.9)+.012*drift(T,i+3)};
 const k=IO(T,BT.m3[0]+i*.05,BT.m3[1]+i*.06);if(k>0){const m=M3P[i],gr=.82+.10*ease((T-88.6-i*.1)/1.2);const q={x:m[0],y:m[1]+6*drift(T*1.2,i+8),n:0,s:gr,ya:m[2]*2.0+.05*drift(T,i),pi:-.04,ro:0};const dip=Math.sin(Math.PI*k);for(const z in o)o[z]=lerp(o[z],q[z],k);o.n+=170*dip*(i%2?1:-.6);o.ya+=.5*dip*(i%2?1:-1);o.s*=1-.12*dip}
 setCam({});return o}
/* folga da placa de trás: solta na chegada, encaixa com um estalo */
const gap=(i,T)=>{const d=T-BT.lock-i*.09;return d<0?lerp(150,96,L(T,83.6,BT.lock)):20+76*Math.exp(-d*9)*Math.cos(d*20)};
/* parte 0: frente; 1: placa. Mesma pose para o voo das cartas da Coops */
function bvPart(i,k,T){const o=modPose(i,T),g=k?gap(i,T):0;return{o,w:MOW*o.s,h:MOH*o.s,pl:fpl(o.x+(k?g*.42:0),o.y+(k?g*.36:0),MOW*o.s,MOH*o.s,o.ya,o.pi,o.ro,o.n-(k?g:0)),tx:k?plates()[i]:one(bvFace(i,T))}}
function bvMods(T,skip){if(T<BT.fly)return;setCam({});const ord=[0,1,2,3].map(i=>[i,modPose(i,T).n]).sort((a,b)=>a[1]-b[1]);for(const[i]of ord){if(T<BT.fly+i*BT.step)continue;for(const k of[1,0]){if(skip&&skip(i*2+k))continue;const q=bvPart(i,k,T),a=cl((T-BT.fly-i*BT.step)*7);if(k){const s=mOut(q.pl,16,24);if(s)quad(s,`rgba(2,6,5,${.34*a})`)}surf(q.tx,q.pl,6,5,{a});
   if(!k){const c4=mOut(q.pl),f=1-L(T,BT.fly+i*BT.step,BT.fly+i*BT.step+.5),d=T-BT.lock-i*.09,l=d>0&&d<.55?1-d/.55:0;if(c4&&f>0)quad(c4,W_(.9*f),rgba(C.white,f),3,12);if(c4&&l>0)quad(c4,W_(.20*l),rgba(C.mint,l),4,10)}}}}

/* ---------- caminho de cinco marcos ---------- */
const MKX=i=>i*360,MKZ=x=>46*Math.sin(x*.0062+.5);
/* o carro passa por cada marco no instante em que ele se acende e segue até sair */
const carX=T=>{const v=360/BT.mk,d=T-BT.mark-4*BT.mk;return d<0?1440+v*d:1440+v*.42*(1-Math.exp(-d/.42))};
const mOn=i=>BT.mark+i*BT.mk;
function marks(T){const a=ss(T,86.75,87.3)*(1-ss(T,91.0,91.5));if(a<=0)return;bCam(T);for(let i=0;i<5;i++){const x=MKX(i),z=MKZ(x),d=T-mOn(i),on=ss(d,0,.25),r=62+(d>0?14*Math.exp(-d*5)*Math.cos(d*16):0),el=(R,y)=>{const o=[];for(let j=0;j<32;j++){const g=j/32*TAU;o.push([x+Math.cos(g)*R,y,z-Math.sin(g)*R])}return o};
  const col=mixc([46,30,22],[18,92,64],on),ec=mixc(C.coral,C.mint,on);quad(el(r+16,0),rgba(ec,.12*a),rgba(ec,.35*a),1.6);quad(el(r,0),rgba([5,10,8],.8*a));quad(el(r,12),rgba(col,a),rgba(ec,a),3.4,on*3+.01);
  if(d>0&&d<.8)quad(el(r+150*ease(d/.8),2),null,rgba(C.mint,(1-d/.8)*.8*a),3,4);
  if(on>0){/* coluna de luz */const p=P(x,12,z),h=210*ease(d/.6),q=P(x,12+h,z);if(p&&q){const w=r*.86*p[2],g=X.createLinearGradient(0,p[1],0,q[1]);const fl=.18+.40*Math.exp(-d*3);g.addColorStop(0,rgba(C.mint,fl*a));g.addColorStop(1,rgba(C.mint,0));X.fillStyle=g;X.beginPath();X.moveTo(p[0]-w,p[1]);X.lineTo(q[0]-w,q[1]);X.lineTo(q[0]+w,q[1]);X.lineTo(p[0]+w,p[1]);X.ellipse(p[0],p[1],w,w*.4,0,0,Math.PI);X.fill()}}
  const p=P(x,12,z);if(p){X.save();X.translate(p[0],p[1]);X.scale(p[2],p[2]*.62);setFont("sans",82);X.letterSpacing="0px";X.textAlign="center";X.fillStyle=rgba(mixc([255,205,176],C.white,on),a*lerp(.75,1,on));X.fillText(String(i+1),0,29);X.restore()}}}

/* ---------- fio ---------- */
const pr3=l=>l.map(p=>P(...p)).filter(Boolean).map(q=>[q[0],q[1]]);
function bT1(T){bCam(T);const h=HAND,hop=Array.from({length:25},(_,i)=>{const u=i/24;return[lerp(h[0]-170,h[0]+190,u),4+158*Math.pow(Math.sin(Math.PI*u),2),lerp(-116,-110,u)]}),l=[[-2600,4,250],[-800,4,250],[-560,4,250],[-560,4,-120],[-470,4,-120],...hop,[60,4,-110],[180,4,-110],[180,4,-60],[620,4,-60],[2600,4,-60]].map(p=>{const q=P(...p);return q?[q[0],q[1]]:null});const g=l.filter(Boolean);return sample(round(g,42),path())}
function bT2(T){const c=orb(T),l=[];const g0=Math.PI*.80,a=.10*(T-85.2);bCam(T);const b=P(BKP[0]+60,8,BKP[1]-170)||[300,800];const st=[[-160,b[1]+70],[b[0],b[1]],[lerp(b[0],c[0],.45),b[1]+70]];for(let i=0;i<=64;i++){const g=g0-a*0-i/64*TAU*1.0;l.push([c[0]+Math.cos(g)*338,c[1]-6+Math.sin(g)*236])}return sample([...spline([...st,l[0],l[4]],10).slice(0,-10),...l,...spline([l[64],[c[0]-120,c[1]+296],[c[0]+250,c[1]+330],[2100,c[1]+250]],10).slice(1)],path())}
function bT3(T){bCam(T);const l=[];for(let i=0;i<=44;i++){const x=lerp(-1500,3000,i/44),q=P(x,5,MKZ(x));if(q)l.push([q[0],q[1]])}return sample(l,path())}
/* quanto do fio do caminho o carro já passou */
function bU(T){bCam(T);const x=carX(T),q=P(x,0,MKZ(x)),a=P(-1500,0,0),b=P(3000,0,0);return cl((q[0]-a[0])/(b[0]-a[0]))}
function bvPath(T){const k1=L(T,83.05,84.15),k2=L(T,86.4,87.45);let p;if(k2>0){p=bT3(T);if(k2<1)p=soft(morph(bT2(T),p,k2,.3),Math.sin(Math.PI*k2)*.9)}else{p=k1<1?bT1(T):bT2(T);if(k1>0&&k1<1)p=soft(morph(p,bT2(T),k1,.3),Math.sin(Math.PI*k1)*.9)}setCam({});return p}
function bvCol(T){const m=L(T,83.2,84.3);const k=ss(T,86.7,87.2),f=k>0?lerp(bU(T),1,ss(T,89.9,90.9)):0;setCam({});return u=>{const a=cl(m*1.6-(1-u)*.6);return k>0?lerp(a,cl((f+.006-u)/.02),k):a}}
function bThread(T){strokeThread(bvPath(T),lerp(4.6,4.5,L(T,90,91)),bvCol(T),T)}

/* ---------- camadas do quadro: usadas também por frameVW() no começo e por frameCoops() no fim ---------- */
function bvBack(T){bCam(T);ground(T);bank(T);{/* a rua é escura; a luz sai da loja */const f=fade(T,80,80.7,83,83.5);bCam(T);if(f>0){const q=P(-330,0,-100);if(q)amb(q[0],q[1],620,[232,96,40],.20*f)}}
 if(T>83.2&&T<91.6){const c=T<87?orb(T):[960,560],f=ss(T,83.4,84.2)*(1-ss(T,90.9,91.5));amb(lerp(c[0],960,ss(T,86.4,87.2)),c[1],720,[36,140,104],.30*f)}bCam(T);shopBack(T);setCam({})}
function bvFront(T,skip){bCam(T);const c1=1-ss(T,83.0,83.5);
 if(T<84.4){const go=easeIn((T-83.0)/1.2),x=CARP[0]+1700*go;car(T,x,CARP[1],.40*(1-go*.7),.98,ss(T,79.9,80.5),[186,196,196],-go*30,ss(T,80.6,81))}
 if(T<83.8){shopFront(T);person(SEL[0]-140*(1-c1),SEL[1],1,ss(T,80.1,80.6)*c1,C.hot,[150,62,28],{t:T,hand:1,glow:C.coral})}
 {const on=ss(T,83.5,84.2),a=ss(T,80.2,80.7)*(1-ss(T,86.95,87.3));bCam(T);person(CLI[0],CLI[1],1+.12*on,a,mixc([196,206,202],C.mint,on),mixc([92,104,100],[52,150,108],on),{t:T+2,glow:on>.02?C.mint:null})}
 pct(T);
 if(T>86.7){marks(T);const x=carX(T),z=MKZ(x),ya=-Math.atan(46*.0062*Math.cos(x*.0062+.5))*1;bCam(T);car(T,x,z-4,-ya*0+Math.atan(-46*.0062*Math.cos(x*.0062+.5)),.50,ss(T,86.9,87.3)*(1-ss(T,90.2,90.8)),[214,226,222],-x*.05,1)}
 bvMods(T,skip);setCam({})}

/* ---------- textos ---------- */
const BXL=206;
function who(T){const a=fade(T,80.7,81.05,83,83.25);if(a<=0)return;bCam(T);const l=[[BKP[0]-40,BKP[1]-160,0],[SHOP[0],SHOP[1]-170,1],[CLI[0]+20,CLI[1]-30,2]];l.forEach(([x,z,i])=>{const q=P(x,0,z);if(!q)return;X.save();X.globalAlpha=a;setFont("body",40);const w=X.measureText(D.bv.who[i]).width,y=Math.min(938,q[1]+66),x0=q[0]-w/2;scrim(q[0],y-14,w*.8+40,54,.85*a);setFont("body",40);X.globalAlpha=a;X.fillStyle=rgba(i===0?[168,184,176]:i===1?[255,196,160]:C.on);X.fillText(D.bv.who[i],x0,y);X.restore()});setCam({})}
/* barra do orçamento: chega ao previsto, para, e passa dele */
function budget(T,x,y,w){const a=E(T,BT.sb,BT.sb+.4),o=1-ss(T,BT.out3+.1,BT.out3+.45);if(a<=0||o<=0)return;const h=62,pl=.70,k=lerp(0,pl,ease((T-BT.sb)/.6))+(1-pl)*(1-Math.exp(-Math.max(0,T-88.0)*7)*Math.cos(Math.max(0,T-88.0)*12))*(T>88?1:0),over=ss(T,88,88.15);X.save();X.globalAlpha=a*o;
 fbox(X,x,y,w*pl,h,16,"rgba(236,244,238,.10)",rgba(C.on,.45),2.5);const g=X.createLinearGradient(x,0,x+w,0);g.addColorStop(0,rgba(mixc(C.coral,C.mint2,over)));g.addColorStop(1,rgba(mixc(C.hot,C.mint,over)));fbox(X,x,y,Math.max(20,w*k),h,16,g);if(over>0){G.fillStyle=rgba(C.mint,.45*over*o*(.5+.5*Math.exp(-(T-88)*2)));G.beginPath();G.roundRect(x+w*pl,y,w*(k-pl),h,16);G.fill()}
 X.strokeStyle=rgba(C.on);X.lineWidth=5;X.lineCap="round";X.setLineDash([2,12]);X.beginPath();X.moveTo(x+w*pl,y-22);X.lineTo(x+w*pl,y+h+16);X.stroke();X.setLineDash([]);
 if(over>0){const cx=x+w*.86,cy=y+h/2,q=spring((T-88.05)*.9);X.translate(cx,cy);X.scale(q,q);X.strokeStyle="#0A3223";X.lineWidth=8;X.lineJoin="round";X.beginPath();X.moveTo(0,18);X.lineTo(0,-17);X.moveTo(-15,-3);X.lineTo(0,-18);X.lineTo(15,-3);X.stroke()}X.restore()}
function bvText(T){setCam({});const z={dur:.6,st:.009,q:.32},m=D.bv;
 if(T<83.7){const e=BT.out1,f=ss(T,80.1,80.8)*(1-ss(T,e,e+.4));scrim(800,330,1200,300,.74*f);line(m.m1[0],BXL,334,T,BT.say1,e,{s:fitS(m.m1[0],"sans",100,1400),...z});line(m.m1[1],BXL-4,462,T,BT.say1+.12,e+.03,{k:"serif",s:fitS(m.m1[1],"serif",138,1400),col:[255,190,152],...z})}who(T);
 if(T>83.4&&T<87.2){const e=BT.out2,f=ss(T,83.4,84)*(1-ss(T,e,e+.4));scrim(470,520,700,360,.80*f);line(m.m2[0],BXL,520,T,BT.say2,e,{s:fitS(m.m2[0],"sans",92,610),...z});line(m.m2[1],BXL-4,640,T,BT.say2+.14,e+.03,{k:"serif",s:fitS(m.m2[1],"serif",132,640),col:C.mint,...z})}
 if(T>86.8){const e=BT.out3,f=ss(T,86.9,87.6)*(1-ss(T,e,e+.4));scrim(960,850,1300,230,.86*f);const s=126,b=D.b6,w1=lay(b[0][0],"sans",s).w,w3=lay(b[2][0],"sans",s).w,bw=380,gp=(1512-w1-w3-bw)/2,x2=BXL+w1+gp,x3=x2+bw+gp,bt=LANG==="en"?"budget approved\nabove plan":"orçamento aprovado\nacima do previsto",q=Math.min(...[[b[0][1],w1+gp-44],[bt,bw+gp-44],[b[2][1],w3+20]].flatMap(([l,mw])=>l.split("\n").map(r=>fitS(r,"body",47,mw)))),cap=(l,x,a)=>{const v=l.split("\n");v.forEach((r,i)=>line(r,x+4,858+i*q*1.24,T,a+i*.05,e+.03,{k:"body",s:q,col:C.on,st:.004,dur:.45,q:.3}))};
  num(b[0][0],BXL-6,800,s,T,BT.s5,BT.s5+.55,e);cap(b[0][1],BXL-2,BT.s5+.05);budget(T,x2,726,bw);cap(bt,x2-2,BT.sb+.05);num(b[2][0],x3-6,800,s,T,BT.sm,BT.sm+.55,e);cap(b[2][1],x3-2,BT.sm+.05)}
 room(D.r6b,T,80.1,BT.out3+.1,BXL,214)}

/* ---------- quadro ---------- */
function frameBV(T){BQ={T,k:ss(T,81,90.5)};const reset=()=>{base=[1,0,0];X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.globalCompositeOperation="source-over";setCam({})};
 bg(lerp(57.4,59.7,(T-BVA)/(BVB-BVA)));reset();bvBack(T);reset();bThread(T);reset();bloom(1);bvFront(T);reset();bloom(.9);vignette(X);bvText(T);reset();bloom(.6);BQ=null}

/* miniatura na planta: o cliente no centro e os quatro módulos em volta */
function bvMini(r,s,t){if(s<.03)return;const q=P(r.x,0,r.z+30);if(q){person(r.x,r.z+20,.92*s,s,C.mint,[52,150,108],{t})}for(const[i,x,y,z]of[[0,-165,205,60],[1,165,205,60],[3,-165,78,-60],[2,165,78,-60]]){const w=205*s,h=w*MOH/MOW;for(const k of[1,0])surf(k?plates()[i]:mini(i),plane(r.x+x*s+k*7,(y+4*drift(t,i))*s-k*6,r.z+z+k*8,w,h,-.10*Math.sign(x),.30),3,3)}
 }
const MNI=[];const mini=i=>{if(!MNI[i]){const c=bvFace(i,84.2+i*.12+3),d=off(c.width,c.height);d.x.drawImage(c,0,0);MNI[i]=tex(d)}return MNI[i]};
