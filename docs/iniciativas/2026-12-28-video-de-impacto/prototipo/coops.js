/* Coops, com IA: cena 8 do filme, de 66 a 78 s.
   frameCoops() vale de COA a COB no tempo do filme. Antes, o relógio é o da terceira versão; depois, é o mesmo menos COSH.
   As cartas são objetos: têm frente, verso e espessura, vivem numa mesa em perspectiva e são desenhadas aqui, sem capturas. */
"use strict";
const COA=65.7,COB=79.6,COSH=12;
/* instantes, no tempo do filme */
const CT={fly:65.74,rif:66.5,fan:66.98,fold:69.22,deal:69.66,flip:70.16,btn:71.12,press:72.2,s0:72.3,s1:72.95,join:72.92,hit:73.44,out:73.47,view:73.82,deck:75.62,off:77.92};
let CO=null;/* {T,k}: tempo do filme e quanto do relógio já passou para o de depois */
const cmix=f=>{const a=CO.T-NSH;return CO.k<=0?f(a):CO.k>=1?f(a-COSH):lerp(f(a),f(a-COSH),CO.k)};
const cph=v=>(CO.T-NSH)*v-CO.k*(COSH*v-Math.round(COSH*v));

/* cores das cartas da Coops: frente, primeira camada, segunda camada (também é a cor da espessura) */
const CC={lil:["#B7A6FF","#8A72EE","#4A35B0"],yel:["#F3D46B","#CFAE45","#8F7422"],min:["#8FE5C8","#5DBE9E","#3C8E74"],pin:["#F5A9D4","#D07FB1","#9A5480"],blu:["#A9D8F4","#79B4DA","#457FA6"]};
const INK=[14,14,18];
Object.assign(ICN,{rocket:'<path d="M12 2.6c2.8 2.5 4.2 5.7 4.2 9.2v4.6H7.8v-4.6c0-3.5 1.4-6.7 4.2-9.2Z"/><circle cx="12" cy="10" r="1.9"/><path d="M7.8 13.4l-3.6 6.4h4.6M16.2 13.4l3.6 6.4h-4.6"/>',people:'<circle cx="8.4" cy="7.6" r="3"/><circle cx="17.2" cy="8.8" r="2.3"/><path d="M2.8 19.6c0-4 2.4-6.2 5.6-6.2s5.6 2.2 5.6 6.2M14.7 14.3c.7-.5 1.5-.7 2.4-.7 2.6 0 4.3 1.9 4.3 5"/>',path:'<path d="M3 20.4c3 0 2.6-3.4 5-4.2s3.2.4 4.8-1.8 1-3.6 3.4-4.4M16.2 10.4V3.2l5 2.6-5 2.6"/>',gauge:'<path d="M3.4 15.4a8.6 8.6 0 0 1 17.2 0M12 15.4l4.4-5.4M6.4 19.4h11.2"/>',trend:'<path d="M3.4 17.6l5.6-5.8 3.8 3.6 7.6-8.4M15.2 7h5.2v5.2"/>',stack:'<path d="M8.6 6.2h7.2a1.6 1.6 0 0 1 1.6 1.6v9.6a1.6 1.6 0 0 1-1.6 1.6H8.6A1.6 1.6 0 0 1 7 17.4V7.8a1.6 1.6 0 0 1 1.6-1.6ZM7 8.1l-2.3.6a1.4 1.4 0 0 0-1 1.7l2.1 8M12 6.2l.5-1.7a1.3 1.3 0 0 1 1.6-.9l5.7 1.5a1.4 1.4 0 0 1 1 1.7l-2.3 8.6M9.8 10h4.8M9.8 13h3M5.6 21.6h12.8"/>',binoc:'<circle cx="6.9" cy="16.4" r="4"/><circle cx="17.1" cy="16.4" r="4"/><path d="M3.2 14.8 6.3 5.6h3.2l1.2 9.4M20.8 14.8l-3.1-9.2h-3.2L13.3 15M10.1 9.8h3.8"/>',bars:'<path d="M2.8 20.8h18.4M4.8 20.6v-5.4h3v5.4M10.4 20.6v-8.4h3v8.4M16 20.6V9.4h3v11.2M3.8 10.4 8 7l3 1.6 6.4-5M14.2 3.2h3.5v3.4"/>',cal:'<path d="M5.4 5.4h13.2a1.4 1.4 0 0 1 1.4 1.4v12a1.4 1.4 0 0 1-1.4 1.4H5.4A1.4 1.4 0 0 1 4 18.8v-12a1.4 1.4 0 0 1 1.4-1.4ZM4 9.8h16M8.4 3v4M15.6 3v4M12 12v5.8M9.4 14.4 12 12l2.6 2.4"/>',orbit:'<circle cx="12" cy="12" r="2"/><circle cx="12" cy="12" r="5.4"/><circle cx="12" cy="12" r="9.2"/><circle cx="16" cy="8.3" r="1.5"/><circle cx="2.9" cy="12" r="1.5"/>'});
const NC2=[[D.co.ctx[0],"yel","trend"],[D.co.ctx[1],"pin","path"],[D.co.ctx[2],"blu","people"],[D.co.ctx[3],"min","gauge"]];
const NP=[[D.co.par[0],"lil","stack"],[D.co.par[1],"yel","binoc"],[D.co.par[2],"min","bars"],[D.co.par[3],"pin","cal"]];
const ND=[[D.co.dk[0],"pin","people"],[D.co.dk[1],"lil","rocket"],[D.co.dk[2],"blu","orbit"]];
const CW0=318,CH0=436,IW=392,IH=512,VW=404,VH=524,KW=300,KH=408,FW=280,FH=392;

/* ---------- texturas ---------- */
const CR=36;
function coFace(w,h,o){const s=2,c=off(w*s,h*s),x=c.x;x.scale(s,s);x.beginPath();x.roundRect(0,0,w,h,CR);x.clip();x.fillStyle=o.fill||CC[o.col][0];x.fillRect(0,0,w,h);
 const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,"rgba(255,255,255,.16)");g.addColorStop(.45,"rgba(255,255,255,0)");g.addColorStop(1,"rgba(0,0,0,.10)");x.fillStyle=g;x.fillRect(0,0,w,h);
 const m=w*.085;if(o.icon)icon(x,o.icon,m+(o.is||76)/2,m+(o.is||76)/2,o.is||76,INK,1);
 if(o.sw){const q=["lil","#FF8A5C","pin","yel","blu","min"];q.forEach((k,i)=>{x.beginPath();x.roundRect(m+2+i*31,m+94,21,21,6);x.fillStyle=CC[k]?CC[k][0]:k;x.fill();x.strokeStyle=rgba(INK);x.lineWidth=2;x.stroke()})}
 if(o.title){let ts=o.ts;x.textBaseline="alphabetic";for(const l of o.title){x.font=F.sans(ts);x.letterSpacing=(-.03*ts)+"px";ts=Math.min(ts,ts*(w-2*m)/x.measureText(l).width)}x.font=F.sans(ts);x.letterSpacing=(-.03*ts)+"px";const lh=ts*1.06,n=o.title.length,yr=h-m-(o.bars?56:14);x.fillStyle=rgba(INK);o.title.forEach((l,i)=>x.fillText(l,m,yr-24-(n-1-i)*lh));o.tsz=ts;
  if(o.label){x.font=F.mono(o.ls||21,600);x.letterSpacing="2.4px";x.fillText(o.label,m+1,yr-24-n*lh-ts*.12)}
  x.fillRect(m,yr,w-2*m,2.5);if(o.bars){x.fillStyle=rgba(INK,.26);for(const[y,k]of[[22,.86],[42,.54]]){x.beginPath();x.roundRect(m,yr+y,(w-2*m)*k,9,4.5);x.fill()}}}
 x.strokeStyle=rgba(INK,.85);x.lineWidth=3;x.beginPath();x.roundRect(1,1,w-2,h-2,CR-1);x.stroke();return tex(c)}
function coBack(w,h){const s=2,c=off(w*s,h*s),x=c.x;x.scale(s,s);x.beginPath();x.roundRect(0,0,w,h,CR);x.clip();const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,"#262430");g.addColorStop(1,"#131218");x.fillStyle=g;x.fillRect(0,0,w,h);
 x.fillStyle="rgba(183,166,255,.20)";for(let a=0;a<14;a++)for(let b=0;b<20;b++){const X0=30+a*(w-60)/13,Y0=30+b*(h-60)/19;if(Math.hypot(X0-w/2,(Y0-h/2)*.9)<104)continue;x.beginPath();x.arc(X0,Y0,2.2,0,TAU);x.fill()}
 x.strokeStyle="rgba(183,166,255,.75)";x.lineWidth=3;x.beginPath();x.roundRect(14,14,w-28,h-28,CR-10);x.stroke();
 x.save();x.translate(w/2,h/2);x.rotate(Math.PI/4);const q=["lil","yel","pin","min"];q.forEach((k,i)=>{x.fillStyle=CC[k][0];x.beginPath();x.roundRect(i%2?6:-62,i>1?6:-62,56,56,15);x.fill()});x.restore();
 x.strokeStyle="rgba(183,166,255,.5)";x.lineWidth=3;x.beginPath();x.roundRect(1,1,w-2,h-2,CR-1);x.stroke();return tex(c)}
const CX={};
function coInit(){const L0=D.co;CX.back=coBack(CW0,CH0);CX.init=coFace(IW,IH,{col:"lil",icon:"rocket",is:92,label:L0.ini[0],title:L0.ini[1],ts:62,bars:1,ls:24});
 CX.ctx=NC2.map(q=>coFace(CW0,CH0,{col:q[1],icon:q[2],title:q[0],ts:44,bars:1}));CX.ctxP=NC2.map(q=>coFace(FW,FH,{col:q[1],icon:q[2]}));
 CX.par=NP.map(q=>coFace(VW,VH,{col:q[1],icon:q[2],is:92,label:L0.rp,title:q[0],ts:54,bars:1,ls:21}));CX.parP=NP.map(q=>coFace(FW,FH,{col:q[1],icon:q[2]}));
 CX.dk=ND.map(q=>coFace(KW,KH,{col:q[1],icon:q[2],title:q[0],ts:46,sw:1,bars:1}));CX.lay=ND.map(q=>[1,2].map(i=>coFace(KW,KH,{fill:CC[q[1]][i]})));
 CX.sh=[9,24,52].map(b=>{const M=b*2.4,c=off(200+2*M,280+2*M);c.x.filter=`blur(${b}px)`;c.x.fillStyle="#020504";c.x.beginPath();c.x.roundRect(M,M,200,280,24);c.x.fill();c.x.filter="none";return{t:one(c),kx:(200+2*M)/200,ky:(280+2*M)/280}});
 {const w=720,h=104,s=2,c=off(w*s,h*s),x=c.x;x.scale(s,s);x.fillStyle=CC.lil[0];x.beginPath();x.roundRect(2,2,w-4,h-4,28);x.fill();x.strokeStyle=rgba(INK,.9);x.lineWidth=3;x.stroke();let ts=46;x.font=F.sans(ts,700);x.letterSpacing=(-.022*ts)+"px";x.fillStyle=rgba(INK);x.textAlign="center";x.fillText(L0.btn,w/2,67);CX.btn=tex(c)}}

/* ---------- mesa e cartas ---------- */
let TP=0,TY=0,tq={};
function setTable(T){const s=(a,b)=>ss(T,a,b);TP=.10*s(66,67)+.15*s(69.2,69.9)-.09*s(73.2,74.0)-.04*s(75.6,76.2)-.12*s(77.9,79);TY=(.035*Math.sin((T-66)*.55)*(1-s(75.6,76.3))+.03*s(66.4,67.2)*(1-s(69.2,69.9)))*s(66,67)*(1-s(77.9,79));tq={a:Math.cos(TY),b:Math.sin(TY),c:Math.cos(TP),d:Math.sin(TP)}}
/* ponto da mesa (pixels do quadro) e altura para o mundo */
const tp=(X0,Y0,H0=0)=>{const x=X0-960,y=560-Y0,n=-H0,y2=y*tq.c-n*tq.d,z=y*tq.d+n*tq.c;return[x*tq.a+z*tq.b,y2-20,1200-x*tq.b+z*tq.a]};
function cCam(T){const w=ss(T,65.7,66.7)*(1-ss(T,78,79.5)),j=T-CT.hit,push=170*ss(T,72.95,73.44)*(1-ss(T,73.44,73.95)),bump=j>0?9*Math.exp(-j*7)*Math.sin(j*46):0;
 setCam({x:w*14*drift(T*1.1,2),y:w*8*drift(T*.9,5)+bump,z:push+w*6*drift(T*.7,9),roll:w*.006*drift(T,4)})}
/* ponto da carta: gira no próprio eixo (fy, fx), no plano (ro) e acompanha a mesa */
function cardFn(c){const w=c.w,h=c.h,a=Math.cos(c.yaw),b=Math.sin(c.yaw),p=Math.cos(c.pi),q=Math.sin(c.pi),r=Math.cos(c.ro||0),s=Math.sin(c.ro||0),e=Math.cos(c.fy||0),f=Math.sin(c.fy||0),g=Math.cos(c.fx||0),k=Math.sin(c.fx||0),[cx,cy,cz]=c.p;
 return(u,v,n=0)=>{const x=(u-.5)*w,y=(.5-v)*h,y1=y*g-n*k,n1=y*k+n*g,x1=x*e+n1*f,n2=-x*f+n1*e,x2=x1*r-y1*s,y2=x1*s+y1*r,y3=y2*p-n2*q,z=y2*q+n2*p;return[cx+x2*a+z*b,cy+y3,cz-x2*b+z*a]}}
const onTable=o=>({...o,p:tp(o.X,o.Y,o.H||0),yaw:TY,pi:TP});
const RIM=(()=>{const o=[];for(const[a,b,s]of[[1,0,-.25],[1,1,0],[0,1,.25],[0,0,.5]])for(let i=0;i<=5;i++)o.push([a,b,(s+i/20)*TAU]);return o})();
function rim(c,fn,n){const rx=Math.min(.5,CR/c.w),ry=Math.min(.5,CR/c.h),o=[];for(const[a,b,g]of RIM){const u=(a?1-rx:rx)+Math.cos(g)*rx,v=(b?1-ry:ry)+Math.sin(g)*ry,q=P(...fn(u,v,n));if(!q)return null;o.push(q)}return o}
const trace=(x,o)=>{x.beginPath();o.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath()};
function shadow(c){if(c.X==null||c.noSh)return;const H0=Math.max(0,c.H||0),l=cl(H0/170)*2,al=.72*(1-.62*cl(H0/420))*(c.a==null?1:c.a);const cw=c.w*Math.max(.10,Math.abs(Math.cos(c.fy||0))),ch=c.h*Math.max(.10,Math.abs(Math.cos(c.fx||0))),r=c.ro||0,ca=Math.cos(r),sa=Math.sin(r),X0=c.X+H0*.30+5,Y0=c.Y+H0*.42+13;
 for(let i=0;i<3;i++){const k=1-Math.abs(l-i);if(k<=.02)continue;const s=CX.sh[i];surf(s.t,(u,v)=>{const x=(u-.5)*cw*s.kx,y=(v-.5)*ch*s.ky;return tp(X0+x*ca+y*sa,Y0-x*sa+y*ca,0)},1,1,{a:al*k})}}
const TH=9;
function drawCard(c){const fn=cardFn(c),A=c.a==null?1:c.a;if(A<=.01)return;const q0=P(...fn(0,0)),q1=P(...fn(1,0)),q2=P(...fn(0,1));if(!q0||!q1||!q2)return;const ux=q1[0]-q0[0],uy=q1[1]-q0[1],vx=q2[0]-q0[0],vy=q2[1]-q0[1],cr=ux*vy-uy*vx,front=cr>0,face=Math.abs(cr)/(c.w*c.h*q0[2]*q0[2]);
 shadow(c);X.save();X.globalAlpha=A;const ed=c.edge||CC.lil[2];
 for(const n of front?[TH,TH*.66,TH*.33]:[0,TH*.33,TH*.66]){const o=rim(c,fn,n);if(o){trace(X,o);X.fillStyle=ed;X.fill();X.strokeStyle=ed;X.lineWidth=1;X.stroke()}}
 X.restore();const top=front?0:TH,t=front?c.front:c.back||CX.back;if(face>.015)surf(t,front?(u,v)=>fn(u,v,0):(u,v)=>fn(1-u,v,TH),c.w>360?6:5,7,{a:A});
 const o=rim(c,fn,top);if(!o)return;/* luz: a face escurece quando vira de lado e um reflexo corre por ela */
 const sh=.5*(1-Math.abs(Math.cos(c.fy||0)*Math.cos(c.fx||0)));if(sh>.02){trace(X,o);X.fillStyle=`rgba(6,8,12,${sh*A})`;X.fill()}
 const tilt=Math.sin(c.fy||0)+Math.sin(c.fx||0)*.8,gl=cl(Math.abs(tilt)*2.4)*cl(face*2)*.5;if(gl>.02){const a=P(...fn(0,.0,top)),b=P(...fn(1,1,top));if(a&&b){const g=X.createLinearGradient(a[0],a[1],b[0],b[1]),m=cl(.5+tilt*.75*(front?1:-1),.02,.98);g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(cl(m-.16),"rgba(255,255,255,0)");g.addColorStop(m,`rgba(255,255,255,${gl*A})`);g.addColorStop(cl(m+.16),"rgba(255,255,255,0)");g.addColorStop(1,"rgba(255,255,255,0)");trace(X,o);X.fillStyle=g;X.fill()}}
 if(c.beam!=null){const x=c.beam,g=X.createLinearGradient(x-190,0,x+95,60);g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(.62,"rgba(233,255,243,.80)");g.addColorStop(.72,"rgba(255,255,255,.92)");g.addColorStop(1,"rgba(255,255,255,0)");trace(X,o);X.fillStyle=g;X.fill()}
 if(c.lit>.01){trace(X,o);X.strokeStyle=rgba(C.mint,c.lit);X.lineWidth=5;X.stroke();trace(G,o);G.strokeStyle=rgba(C.mint,c.lit*.8);G.lineWidth=15;G.stroke()}}

/* ---------- movimento ---------- */
const thr=k=>1-Math.pow(1-cl(k),2.3);              /* lançamento: sai rápido, freia na mesa */
const arc=k=>k<=0||k>=1?0:4*k*(1-k);
const wob=(d,f=24,q=8)=>d<=0?0:Math.exp(-d*q)*Math.cos(d*f);
const flipE=k=>k<=0?0:k>=1?1+.05*0:easeIO(k);
const PCTX=[[222,566,.095],[584,506,.042],[1336,506,-.042],[1698,566,-.095]],PINI=[960,480];
const PPAR=[[294,592,.034],[738,566,.011],[1182,566,-.011],[1626,592,-.034]];
const PDK=[[262,566],[614,552],[966,566]];
/* pousos: sacodem as cartas que já estão na mesa */
const DT=d=>CT.deck+.05*(2-d);/* o deck da direita se forma primeiro e libera o lugar do resultado */
const LANDS=()=>[[CT.fold+.66,...PINI,1.5],...PCTX.map((p,j)=>[CT.deal+.14*j+.5,p[0],p[1],1]),...PCTX.map((p,j)=>[CT.flip+.16*j+.46,p[0],p[1],.5]),...PPAR.map((p,j)=>[CT.out+.05*j+.5,p[0],p[1],1]),...PPAR.map((p,j)=>[CT.view+.12*j+.42,p[0],p[1],.5]),...PDK.map((p,j)=>[DT(j)+.5,p[0],p[1],1])];
const LD=LANDS();
function shake(T,X0,Y0){let h=0,r=0;for(const[t,x,y,a]of LD){const d=T-t;if(d<=0||d>.7)continue;const D0=Math.hypot(X0-x,Y0-y),w=a*Math.exp(-D0/520)*(D0<20?.35:1);const g=Math.exp(-d*7.5)*Math.sin(Math.max(0,d-D0/4200)*26);h+=Math.abs(g)*22*w;r+=g*.022*w*Math.sign(X0-x||1)}return[h,r]}
const deal=(j,T)=>{const k=L(T,CT.deal+.14*j,CT.deal+.14*j+.5),e=thr(k),p=PCTX[j];return{k,X:lerp(960,p[0],e),Y:lerp(1040,p[1],e)-60*arc(k),H:150*(1-e)+190*arc(k)}};
/* vento: carta que passa por cima levanta a borda das que estão na mesa */
function wind(T,X0,Y0){let h=0,r=0;for(let j=0;j<4;j++){const q=deal(j,T);if(q.k<=0||q.k>=1)continue;const dx=X0-q.X,g=Math.exp(-(dx*dx+(Y0-q.Y)*(Y0-q.Y))/(330*330));h+=30*g*arc(q.k);r+=.03*g*arc(q.k)*Math.sign(dx||1)}return[h,r]}
const beamX=T=>lerp(-170,2090,easeIO(L(T,CT.s0,CT.s1))*.35+L(T,CT.s0,CT.s1)*.65);
const beamOn=T=>L(T,CT.s0,CT.s0+.08)*(1-L(T,CT.s1-.05,CT.s1+.05));

/* A · nós do mapa viram cartas, embaralham e abrem em leque. A 7 é a da iniciativa, por cima */
const FANF=i=>i===7?CX.init:i<4?CX.ctxP[i]:CX.parP[i-4+0];
const EDG=i=>i===7?CC.lil[2]:CC[(i<4?NC2[i]:NP[i-4])[1]][2];
function fanPose(i,T){const wv=Math.exp(-Math.pow((i-lerp(-2,10,L(T,67.75,68.95)))/1.15,2)),a=(i-3.5)*.119*(1+.03*Math.sin(T*1.3)),R=545+34*wv+5*drift(T*1.4,i);return{X:1358+R*Math.sin(a),Y:1085-R*Math.cos(a),ro:-a,H:20+i*11+14*wv,w:FW,h:FH}}
function mix(a,b,e){const o={};for(const k in b)o[k]=typeof b[k]==="number"?lerp(a[k]==null?b[k]:a[k],b[k],e):b[k];return o}
function deckA(i,T){const h=i%2,s=h?1:-1,half={X:1385+s*185,Y:600,H:12+(i>>1)*9,ro:-s*.20,w:FW,h:FH},t0=CT.fly+.045*i,k=L(T,t0,t0+.62);
 if(k<1){const e=easeIO(k),n=NODES[i],m=map6(clk7(Math.min(T,66.9)-14)),c=m((n[0]+n[2]/2)/2306,(n[1]+n[3]/2)/1778,-70),ec=ss(k,0,.46),q=tp(half.X,half.Y,half.H),pt=.42+.02*drift(T-14,1),ya=-.20+.03*drift(T-14,2);
  return{p:[lerp(c[0],q[0],e),lerp(c[1],q[1],e)+90*arc(k)*(h?1:.4),lerp(c[2],q[2],e)-330*arc(k)],w:lerp(n[2]*.96,FW,ec),h:lerp(n[3]*.96,FH,ec),yaw:lerp(ya,TY,e),pi:lerp(pt,TP,e),ro:half.ro*e+s*.5*arc(k),fy:s*Math.PI*easeIO(k*1.05),front:TX.nodes[i],edge:EDG(i),key:40+i+(k>.02?200*arc(k):0)}}
 const land=T-t0-.62,kr=L(T,CT.rif+.036*i,CT.rif+.036*i+.32),er=easeIO(kr);let o=mix(half,{X:1380,Y:575,H:12+i*9,ro:0,w:FW,h:FH},er);o.H+=70*arc(kr)+10*Math.abs(wob(land,26,11));o.ro+=-s*.26*arc(kr);o.fy=s*Math.PI+s*.42*arc(kr);
 const kf=(T-CT.fan-.028*(7-i))/.62;if(kf>0){const e=easeIO(kf),f=fanPose(i,T);const b=o;o=mix(b,f,e);o.H+=60*arc(kf);o.ro+=-.05*wob(T-CT.fan-.028*(7-i)-.5,18,6)*(kf>.8?1:0)*(i-3.5)/3.5;o.fy=s*Math.PI*(1+flipE((T-CT.fan-.03*i-.04)/.5))}
 return onTable({...o,front:FANF(i),edge:EDG(i),key:o.H+i*.4})}
/* B · mão recolhe, iniciativa cai na mesa e o contexto é distribuído */
function handPose(i,T){const b=PCTX.reduce((s,_,j)=>s+14*arc(L(T,CT.deal+.14*j-.05,CT.deal+.14*j+.2)),0);return{X:960+(i-3.5)*3,Y:1060-b+620*easeIn(L(T,70.2,70.75)),H:120+i*8,ro:.02*(i-3),w:CW0,h:CH0}}
function iniPose(T){const t0=CT.fold,k=L(T,t0,t0+.66),e=thr(k),f=fanPose(7,Math.min(T,t0)),d=T-t0-.66,[h,r]=shake(T,...PINI),[wh,wr]=d>0?wind(T,...PINI):[0,0];
 return{X:lerp(f.X,PINI[0],e),Y:lerp(f.Y,PINI[1],e),H:lerp(f.H,0,e)+200*arc(k)+(d>0?16*Math.abs(wob(d,20,9)):0)+h*.6+wh,ro:lerp(f.ro,0,e)+(d>0?.03*wob(d,22,7):0)+r+wr,w:lerp(FW,IW,e),h:lerp(FH,IH,e),fy:0,fx:-TAU*easeIO(L(T,t0+.02,t0+.6)),front:CX.init,edge:CC.lil[2]}}
function ctxPose(j,T){const q=deal(j,T),p=PCTX[j],dir=j<2?1:-1;if(q.k<=0)return null;const d=T-CT.deal-.14*j-.5,kf=L(T,CT.flip+.16*j,CT.flip+.16*j+.46),df=T-CT.flip-.16*j-.46,[h,r]=shake(T,p[0],p[1]);
 return{X:q.X,Y:q.Y-26*arc(kf),H:q.H+130*arc(kf)+(d>0&&kf<=0?12*Math.abs(wob(d,24,10)):0)+(df>0?10*Math.abs(wob(df,24,10)):0)+(d>.2?h:0),ro:p[2]+dir*3.0*Math.pow(1-q.k,1.6)+(d>0?.05*dir*wob(d,20,8):0)+(d>.2?r:0)-dir*.08*arc(kf),w:CW0,h:CH0,fy:dir*Math.PI*(1-flipE(kf)),fx:.35*arc(q.k),front:CX.ctx[j],edge:CC[NC2[j][1]][2]}}
/* C · leitura: as cinco levantam com a luz, convergem girando e somem no monte */
const JN=[0,1,3,4],CEN=[960,540];
function joinPose(o,s,T){/* s: posição na mesa, 0 a 4 */
 const bx=beamX(T),on=beamOn(T),g=on*Math.exp(-Math.pow((o.X-bx)/210,2)),after=T>CT.s0?cl((bx-o.X)/200)*(1-ss(T,CT.join,CT.hit)):0;o.H+=74*g+16*after;o.ro+=.03*g*(s<2?1:-1);o.fy+=-.28*on*Math.exp(-Math.pow((o.X-bx)/210,2))*Math.sin((o.X-bx)/130);if(on>0)o.beam=bx;o.lit=.34*after;
 const k=L(T,CT.join+.022*Math.abs(s-2),CT.hit);if(k>0){const e=Math.pow(k,2.1)*.8+k*k*(3-2*k)*.2,dx=o.X-CEN[0],dy=o.Y-CEN[1],a=1.5*e,r=1-e;o.X=CEN[0]+(dx*Math.cos(a)-dy*Math.sin(a))*r;o.Y=CEN[1]+(dx*Math.sin(a)+dy*Math.cos(a))*r;o.H=lerp(o.H,20+s*9,e)+170*arc(k);o.ro=lerp(o.ro,(s-2)*.05,e)-(s===2?0:1.6*Math.sin(Math.PI*k)*(s<2?1:-1));o.fy=o.fy+Math.PI*easeIO(k)*(s<2?1:-1);o.w=lerp(o.w,CW0,e);o.h=lerp(o.h,CH0,e);o.beam=null}return o}
/* parecer: quatro cartas novas saem do monte */
function parPose(j,T){const t0=CT.out+.05*j,k=L(T,t0,t0+.5),e=thr(k),p=PPAR[j],dir=j<2?1:-1,d=T-t0-.5,kf=L(T,CT.view+.12*j,CT.view+.12*j+.42),df=T-CT.view-.12*j-.42,[h,r]=shake(T,p[0],p[1]),pu=T<t0?1-.10*Math.sin(Math.PI*L(T,CT.hit-.02,CT.hit+.10)):1;const fl=5*drift(T*1.2,j)*ss(T,74.7,75.2);
 return{X:lerp(CEN[0],p[0],e),Y:lerp(CEN[1],p[1],e)-110*arc(k)-24*arc(kf)+fl*.6,H:lerp(56-j*9,0,e)+210*arc(k)+140*arc(kf)+(d>0?14*Math.abs(wob(d,24,10)):0)+(df>0?10*Math.abs(wob(df,24,10)):0)+(d>.2?h:0)+8*ss(T,74.7,75.2),ro:p[2]*e+dir*2.6*arc(k)*(1-k)+(d>0?.04*dir*wob(d,20,8):0)+(d>.2?r:0)-dir*.07*arc(kf),w:lerp(CW0,VW,e)*pu,h:lerp(CH0,VH,e)*pu,fy:dir*Math.PI*(1-flipE(kf)),fx:.4*arc(k),front:CX.par[j],edge:CC[NP[j][1]][2],lit:.8*(1-L(T,CT.hit,CT.hit+.5))*(T>CT.hit?1:0)}}
/* D · três decks, com camadas atrás */
function dkPose(d,l,T){/* l: 0 é a de cima */const o=PDK[d],t0=DT(d)+.40+.05*l,e=l?spring((T-t0)*.7):1,br=1+.45*Math.exp(-Math.pow((T-77.15-d*.13)/.17,2)),q=l*e*br;return{X:o[0]+q*13,Y:o[1]-q*17+4*drift(T*1.1,d+20),H:24-l*9+(l?0:16*(br-1)/.45),ro:-q*.042+.012*(1-d),w:KW,h:KH,fy:0,front:l?CX.lay[d][l-1]:CX.dk[d],edge:l?CC[ND[d][1]][2]:CC[ND[d][1]][2]}}
function toDeck(j,T){const a=parPose(j,T),dir=j<2?-1:1,t0=j===3?CT.deck:DT(j),k=L(T,t0,t0+.5);if(k<=0)return a;const e=easeIO(k),d=j===3?2:j,l=j===3?2:0,b=dkPose(d,l,T),o=mix(a,b,e),f=TAU*easeIO(L(T,t0,t0+.52)),df=T-t0-.5,[h,r]=shake(T,b.X,b.Y);o.H+=(j===3?90:190)*arc(k)+(df>0?12*Math.abs(wob(df,24,10)):0)+(df>.1?h*.5:0);o.ro+=dir*.35*arc(k)+(df>.1?r*.6:0);o.fy=f*(j%2?1:-1);o.front=f<Math.PI?CX.par[j]:b.front;o.edge=f<Math.PI?a.edge:b.edge;o.key=(j===3?-40:60)*L(T,t0,t0+.25)+o.H;o.lit=0;return o}

/* tudo o que está em cena, em ordem de altura */
function cards(T){let o=[];if(T<CT.fold){for(let i=0;i<8;i++)if(T>=CT.fly+.045*i)o.push(deckA(i,T));return o}
 if(T<70.8)for(let i=0;i<7;i++){if(i<4&&T>=CT.deal+.14*i)continue;const t0=CT.fold+.02*(6-i),k=L(T,t0,t0+.40),f=fanPose(i,T);const h=handPose(i<4?6-i:i-4,T),q=mix(f,h,easeIO(k));q.H+=50*arc(k);o.push(onTable({...q,fy:Math.PI*easeIO(k),front:FANF(i),edge:EDG(i),key:q.H}))}
 if(T<CT.hit){const all=[ctxPose(0,T),ctxPose(1,T),iniPose(T),ctxPose(2,T),ctxPose(3,T)];all.forEach((c,s)=>{if(!c)return;c=joinPose(c,s,T);o.push(onTable({...c,key:c.H+s*.2}))})}
 else if(T<CT.off){for(let j=0;j<4;j++){const c=toDeck(j,T);o.push(onTable({...c,key:c.key==null?c.H+(4-j)*.2:c.key}))}
  for(let d=0;d<3;d++)for(let l=1;l<3;l++){if(d===2&&l===2)continue;const t0=DT(d)+.40;if(T<t0)continue;const c=dkPose(d,l,T);o.push(onTable({...c,key:c.H-l*20}))}}
 return o.sort((a,b)=>a.key-b.key)}

/* ---------- mesa: malha de pontos que responde a pousos, toque e luz ---------- */
function table(T){const a=ss(T,66.4,67.3)*(1-ss(T,77.9,78.8));if(a<.01)return;const bx=beamX(T),on=beamOn(T);
 {const c=P(...tp(960,600,0)),g=X.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,rgba(C.g2,.42*a));g.addColorStop(.6,rgba(C.g1,.20*a));g.addColorStop(1,rgba(C.g1,0));X.save();X.translate(c[0],c[1]);X.scale(1150,640);X.fillStyle=g;X.fillRect(-1,-1,2,2);X.restore()}
 const ev=[...LD.map(q=>[q[0],q[1],q[2],q[3]*.8,1500]),[CT.press+.04,960,890,1.3,2300],[CT.hit,960,540,2.2,2600]].filter(q=>T>q[0]&&T<q[0]+.9);
 for(let j=0;j<13;j++)for(let i=0;i<23;i++){const X0=-40+i*92+(j%2)*46,Y0=70+j*82,r=Math.hypot((X0-960)/1200,(Y0-560)/660),b=.30*cl(1.25-r);let k=0;for(const[t,x,y,am,sp]of ev){const d=T-t,R=Math.hypot(X0-x,Y0-y)-sp*d;k+=am*Math.exp(-Math.pow(R/80,2))*(1-d/.9)}if(on)k+=2.2*on*Math.exp(-Math.pow((X0-bx)/85,2));k=cl(k,0,1.6);const q=P(...tp(X0,Y0,k*10));if(q)dot(q[0],q[1],(1.9+2.6*k)*q[2],mixc(C.mint2,C.white,cl(k*.6)),a*cl(b+k*.75),k>.15?2.2:0)}}
function rings(T){for(const[t,x,y,r1,am]of[[CT.press+.04,960,890,700,.75],[CT.hit,960,540,1350,1]]){const d=(T-t)/.75;if(d<=0||d>=1)continue;const R=lerp(60,r1,ease(d));for(const z of[X,G]){z.strokeStyle=rgba(C.mint,(1-d)*am);z.lineWidth=z===G?16:4;z.beginPath();for(let i=0;i<=60;i++){const a=i/60*TAU,q=P(...tp(x+Math.cos(a)*R,y+Math.sin(a)*R*.8,0));if(q)i?z.lineTo(q[0],q[1]):z.moveTo(q[0],q[1])}z.stroke()}}}
/* faíscas: o conteúdo das cartas vai para o centro e volta */
const SPK=(()=>{const r=rng(61);return Array.from({length:90},(_,i)=>({s:i%5,u:r(),v:r(),d:r(),a:r()*TAU,l:.4+r()*.9,q:r()}))})();
function sparks(T){if(T<CT.s0||T>CT.hit+.8)return;const cs=["yel","pin","lil","blu","min"],hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const all=[PCTX[0],PCTX[1],PINI,PCTX[2],PCTX[3]];for(const s of SPK){const col=mixc(hex(CC[cs[s.s]][0]),C.white,.2),p=all[s.s],x=p[0]+(s.u-.5)*300,y=p[1]+(s.v-.5)*400;const t0=lerp(CT.s0,CT.s1,cl((x+170)/2260))+.02+.12*s.d,k=L(T,t0,CT.hit-.02);
  if(T<CT.hit){if(k<=0)continue;const e=Math.pow(k,2.4),w=arc(k)*150*Math.sin(s.a),dx=960-x,dy=540-y,l=Math.hypot(dx,dy)||1,q=P(...tp(lerp(x,960,e)-dy/l*w,lerp(y,540,e)+dx/l*w,110*arc(k)+30));if(q)dot(q[0],q[1],(2+3.4*s.q)*(1-.5*e),col,cl(k*8),2.6)}
  else{const d=(T-CT.hit)/(.45+.35*s.q);if(d>=1)continue;const R=thr(d)*900*s.l,q=P(...tp(960+Math.cos(s.a)*R,540+Math.sin(s.a)*R*.62,60*arc(d)+20));if(q)dot(q[0],q[1],(2+3.2*s.q)*(1-d),col,1-d,2.6)}}}
function beam(T){const on=beamOn(T);if(on<=0)return;const x=beamX(T),a=P(...tp(x+34,-140,0)),b=P(...tp(x-34,1240,0));if(!a||!b)return;const g=G.createLinearGradient(x-260,0,x+70,40);g.addColorStop(0,rgba(C.mint2,0));g.addColorStop(.75,rgba(C.mint2,.30*on));g.addColorStop(1,rgba(C.mint2,0));G.fillStyle=g;G.beginPath();G.moveTo(a[0]-260,a[1]);G.lineTo(a[0]+70,a[1]);G.lineTo(b[0]+70,b[1]);G.lineTo(b[0]-260,b[1]);G.fill();const h=X.createLinearGradient(a[0]-120,0,a[0]+60,0);h.addColorStop(0,rgba(C.mint,0));h.addColorStop(.7,rgba(C.mint,.30*on));h.addColorStop(1,rgba(C.mint,0));X.fillStyle=h;X.beginPath();X.moveTo(a[0]-120,a[1]);X.lineTo(a[0]+60,a[1]);X.lineTo(b[0]+60,b[1]);X.lineTo(b[0]-120,b[1]);X.fill()}

/* ---------- botão ---------- */
function button(T){if(T<CT.btn||T>CT.s0+.35)return;const e=spring((T-CT.btn)*.62),dn=Math.exp(-Math.pow((T-CT.press-.02)/.06,2)),o=easeIn(L(T,CT.press+.07,CT.press+.32));if(o>=1)return;
 /* depois do toque o botão se fecha num fio de luz, que vira a varredura */
 const w=720*(1-.06*dn)*(1+.5*o),h=104*(1-.06*dn)*Math.max(.05,1-o),Y0=lerp(1250,890,e);const c={X:960,Y:Y0,H:34-26*dn,w,h,ro:0,fy:0};shadow({...c,a:.9*(1-o)});const pl=(n)=>(u,v)=>tp(960+(u-.5)*w,Y0+(v-.5)*h,c.H-n);
 surf(CX.btnE||(CX.btnE=(()=>{const q=off(360,52);q.x.fillStyle=CC.lil[2];q.x.beginPath();q.x.roundRect(1,1,358,50,14);q.x.fill();return tex(q)})()),pl(9),4,1,{a:1-o});surf(CX.btn,pl(0),8,2,{a:1-o*o});
 if(o>0){const a=P(...tp(960-w/2,Y0,20)),b=P(...tp(960+w/2,Y0,20));seg(a[0],a[1],b[0],b[1],C.mint,5*(1-o)+1,o*(1-o)*3,5)}
 const f=L(T,CT.press-.36,CT.press-.02)*(1-L(T,CT.press+.08,CT.press+.2));if(f>0){const k=ease(L(T,CT.press-.36,CT.press-.02)),q=P(...tp(1284+140*(1-k),Y0+34+90*(1-k),50));X.save();X.globalAlpha=f;X.fillStyle="rgba(236,244,238,.42)";X.strokeStyle="#fff";X.lineWidth=4;X.beginPath();X.arc(q[0],q[1],36-10*dn,0,TAU);X.fill();X.stroke();X.restore()}}

/* ---------- fio ---------- */
const wave=(T,y,am,f,x0=-90,x1=2010)=>{const o=path();for(let i=0;i<N;i++){const u=i/(N-1),x=lerp(x0,x1,u),q=P(...tp(x,y+am*Math.sin(u*f+cmix(t=>t*1.3))+am*.4*Math.sin(u*f*2.1-cmix(t=>t*.8)),0));o[i*2]=q?q[0]:0;o[i*2+1]=q?q[1]:0}return o};
/* pontos por onde o fio entra e sai de cada carta */
function holes(T,cs){return cs.map((c,s)=>{const f=cardFn(c),v=s===2?.33:.40;return[f(.13,v+(s%2?.05:0),-5),f(.87,v+(s%2?0:.05),-5)].map(q=>P(...q))})}
function fiveCards(T){return[ctxPose(0,T),ctxPose(1,T),iniPose(T),ctxPose(2,T),ctxPose(3,T)].map((c,s)=>c&&onTable(joinPose(c,s,T)))}
function stitchPath(T){const h=holes(T,fiveCards(T)),j=ss(T,CT.join,CT.hit);const a=[[-110,760],[-40,690]],b=[[1965,690],[2030,760]],pt=[...a];h.forEach(q=>{if(q[0]&&q[1])pt.push([q[0][0],q[0][1]],[q[1][0],q[1][1]])});pt.push(...b);return sample(spline(pt,12),path())}
function under(T){return wave(T,600,46,8.5)}
const TRF=[65.8,67.0];
function cPath(T){let p;if(T<TRF[1]){p=wave(T,820,58,6.2);return T<=TRF[0]?SC6.th(T-14):morph(SC6.th(T-14),p,L(T,...TRF),.35)}
 const A=()=>wave(T,820,58,6.2),B=()=>wave(T,640,95,11);
 if(T<69.2)return A();if(T<70.0)return morph(A(),B(),L(T,69.2,70.0),.3);if(T<CT.s0)return B();
 if(T<CT.hit){const a=B(),b=stitchPath(T),bx=beamX(T),o=path();for(let i=0;i<N;i++){const x=lerp(-90,2010,i/(N-1)),e=T>CT.s1+.05?1:easeIO((bx-x+30)/230);o[i*2]=lerp(a[i*2],b[i*2],e);o[i*2+1]=lerp(a[i*2+1],b[i*2+1],e)}return o}
 const U=()=>under(T);if(T<74.1){const s=path(),d=T-CT.hit,c=P(...tp(...CEN,40));/* o nó do centro se solta */for(let i=0;i<N;i++){const u=i/(N-1),x=lerp(-90,2010,u),g=Math.exp(-Math.pow((u-.5)/.10,2)),a=(u-.5)*70;s[i*2]=lerp(x,c[0]+Math.cos(a)*90,g);s[i*2+1]=lerp(c[1]+(1-g)*90*Math.pow(Math.abs(u-.5)*2,1.5),c[1]+Math.sin(a)*70,g)}return morph(s,U(),L(T,CT.hit,74.05),.25)}
 const K=()=>wave(T,820,22,7);let q;if(T<75.65)q=U();else if(T<76.35)q=morph(U(),K(),L(T,75.65,76.35),.3);else q=K();return q}
const cCol=(T,u)=>{let c=1;c=lerp(c,0,cl(L(T,65.9,67.0)*1.4-u*.4));const f=(beamX(T)+90)/2100;if(T>CT.s0)c=Math.max(c,cl((f-u)/.05));if(T>CT.s1)c=1;return c};
/* na passagem para os times o fio amolece, para não quebrar em cantos */
function soft(p,k){const R=Math.round(16*k);if(R<1)return p;for(let q=0;q<2;q++){const o=path(),sx=new Float64Array(N+1),sy=new Float64Array(N+1);for(let i=0;i<N;i++){sx[i+1]=sx[i]+p[i*2];sy[i+1]=sy[i]+p[i*2+1]}for(let i=0;i<N;i++){const r=Math.min(R,i,N-1-i),a=i-r,b=i+r+1;o[i*2]=(sx[b]-sx[a])/(b-a);o[i*2+1]=(sy[b]-sy[a])/(b-a)}p=o}return p}
function coThread(T){let p,w=lerp(4.5,4.8,L(T,66,67)),col=u=>cCol(T,u);if(T<77.8)p=cPath(T);else{const e=L(T,77.8,79.4),b=SC7.th(T-26);base=[1,0,0];setTable(T);cCam(T);p=e>=1?b:morph(cPath(T),b,e,.35);p=e<1?soft(p,Math.sin(Math.PI*Math.sqrt(e))):p;w=lerp(4.8,3.4,e);col=u=>lerp(1,SC7.col(T-26,u),easeIO(cl(e*1.3-u*.3)))}
 strokeThread(p,w,col,T)}
/* o trecho do ponto que passa por cima da carta */
function stitches(T){if(T<CT.s0||T>=CT.hit)return;const h=holes(T,fiveCards(T)),bx=beamX(T),a=1-L(T,CT.hit-.1,CT.hit);h.forEach(q=>{if(!q[0]||!q[1])return;const k=T>CT.s1+.05?1:cl((bx-q[0][0])/Math.max(60,q[1][0]-q[0][0]));if(k<=0)return;const n=20,m=new Float32Array(n*2);for(let i=0;i<n;i++){const u=i/(n-1)*k;m[i*2]=lerp(q[0][0],q[1][0],u);m[i*2+1]=lerp(q[0][1],q[1][1],u)-15*Math.sin(Math.PI*u)}
  X.save();X.translate(3,9);poly(m,n,INK,8,.30*a,0);X.restore();poly(m,n,C.g0,13,a,0);poly(m,n,C.mint,6.5,a,.7);poly(m,n,C.white,2,.8*a,0);for(const i of[0,1]){if(i&&k<1)continue;X.fillStyle=rgba(INK,a);X.beginPath();X.arc(q[i][0],q[i][1],10,0,TAU);X.fill();X.strokeStyle=rgba(C.mint,a);X.lineWidth=3;X.stroke()}})}

/* ---------- decks se desfazem em pontos ---------- */
const SPOT={0:i=>[(i%3+.5)/3,(Math.floor(i/3)+.5)/4],1:i=>[(i%2+.5)/2,(Math.floor(i/2)+.5)/2],2:i=>[[.2,.18],[.8,.18],[.5,.5],[.2,.82],[.8,.82]][i]};
/* de onde sai cada pessoa da cena dos times: peo() chama com o tempo daquela cena */
function coPt(p,t){const T=t+26;setTable(Math.min(T,78.1));cCam(T);const c=onTable(dkPose(p.g,0,Math.min(T,78.1))),[u,v]=SPOT[p.g](p.i),q=P(...cardFn(c)(u,v));setCam({});return q}
const TN=[11,15];
function dissolve(T){if(T<CT.off||T>78.95)return;const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const ps=PEO.map(p=>peo(p,T-26));setTable(Math.min(T,78.1));cCam(T);
 for(let d=0;d<3;d++){const grp=PEO.map((p,i)=>[p,i]).filter(q=>q[0].g===d);for(let l=2;l>=0;l--){const c=onTable(dkPose(d,l,Math.min(T,78.1))),fn=cardFn(c),col=hex(CC[ND[d][1]][l]);
   const st=(a,b)=>{const h=(((a*73856093)^(b*19349663)^(l*83492791))>>>0)%101/101;return CT.off+.02+d*.05+.16*(b/TN[1])+.20*h+(2-l)*-.03};
   const vis=T<CT.off+.62+d*.05;if(vis){if(T<CT.off+.10)shadow({...c,a:1-L(T,CT.off,CT.off+.1)});surf(c.front,(u,v)=>fn(u,v,0),TN[0],TN[1],{rev:(u,v)=>T<st(Math.floor(u*TN[0]),Math.floor(v*TN[1]))?1:0})}
   for(let b=0;b<TN[1];b++)for(let a=0;a<TN[0];a++){if((a===0||a===TN[0]-1)&&(b===0||b===TN[1]-1))continue;const t0=st(a,b),k=(T-t0)/.46;if(k<0||k>=1)continue;const u=(a+.5)/TN[0],v=(b+.5)/TN[1],q=P(...fn(u,v));if(!q)continue;let bi=grp[0],bd=9;for(const g of grp){const[gu,gv]=SPOT[d](g[0].i),D0=Math.hypot(gu-u,(gv-v)*1.35);if(D0<bd){bd=D0;bi=g}}const z=ps[bi[1]],e=k*k*(1.6-.6*k),w=arc(k)*(26+38*((a*7+b*13)%5)/5)*((a+b)%2?1:-1),dx=z[0]-q[0],dy=z[1]-q[1],D1=Math.hypot(dx,dy)||1,x=lerp(q[0],z[0],e)-dy/D1*w,y=lerp(q[1],z[1],e)+dx/D1*w,s=lerp(KW/TN[0],7,Math.sqrt(k))*q[2];
    X.save();X.translate(x,y);X.rotate(k*2.4*((a+b)%2?1:-1));X.fillStyle=rgba(mixc(col,C.coral,cl(k*1.6-.4)),1-k*k*.7);X.beginPath();X.roundRect(-s/2,-s/2,s,s,s*(.12+.38*k));X.fill();X.restore();if((a+b)%3===0){G.fillStyle=rgba(mixc(col,C.coral,k),.5*k);G.beginPath();G.arc(x,y,8,0,TAU);G.fill()}}}}}

/* ---------- textos ---------- */
function coRoom(T){const a=66.55,o=78.2;if(T<a||T>o+.5)return;const p=L(T,a,a+.55),q=EI(T,o,o+.45),m=D.co.room;scrim(360,122,430,84,.55*p*(1-q));X.save();X.globalAlpha=1-q;setFont("mono",22);dot(125,111,5,C.mint,1-q);X.fillStyle=rgba(C.mint);X.fillText(m[0].slice(0,Math.ceil(m[0].length*p)),148-q*40,118);X.font=F.mono(24,500);X.letterSpacing="2.2px";X.fillStyle=rgba(C.on);X.fillText(m[1].slice(0,Math.ceil(m[1].length*L(T,a+.2,a+.8))),148-q*40,156);X.restore()}
function coText(T){coRoom(T);if(T>66.4&&T<70){const e=69.34,q=(1-L(T,69.38,69.7));scrim(430,560,840,330,.8*L(T,66.4,67)*q);const w=770,s=fitS(D.co.s[0],"sans",92,w),z=fitS(D.co.s[1],"serif",150,w+20);line(D.co.s[0],116,520,T,66.5,e,{s,dur:.6,st:.009,q:.3});line(D.co.s[1],111,520+z*1.05,T,66.66,e,{k:"serif",s:z,col:C.mint,dur:.6,st:.009,q:.3})}
 if(T>75.6&&T<79.1){const o=78.5,x=1212;scrim(1530,560,560,320,.6*L(T,75.7,76.2)*(1-L(T,78.5,78.85)));/* o fio sobe por trás da legenda na saída */scrim(1510,662,470,120,.9*ss(T,78.05,78.3)*(1-L(T,78.62,78.95)));const s=fitS(D.co.n[0],"sans",208,630);num(D.co.n[0],x-6,560,s,T,75.88,76.32,o+.06);const l=D.co.n[1].split("\n"),bs=Math.min(...l.map(v=>fitS(v,"body",44,620)));l.forEach((v,i)=>line(v,x+2,640+i*bs*1.32,T,75.92+i*.05,o+.08,{k:"body",s:bs,col:C.on,st:.004,dur:.45,q:.3}))}}

/* ---------- quadro ---------- */
function frameCoops(T){CO={T,k:ss(T,67.5,77)};const v3=T-NSH,reset=()=>{base=[1,0,0];X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;setCam({})},own=()=>{base=[1,0,0];X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;setTable(T);cCam(T)};
 const kt=T<77.4?59.7+.7*(T-COA)/11.7:lerp(60.4+.0598*(T-77.4),v3-COSH,ss(T,77.4,79.4));bg(kt);reset();
 if(T<67.2){SC6.a(T-14);reset()}if(T>77.75){SC7.a(T-26);reset()}
 own();table(T);beam(T);own();coThread(T);own();rings(T);X.setTransform(1,0,0,1,0,0);bloom(1);
 /* nós que ainda não decolaram */if(T<CT.fly+.4){setCam({});const pl=map6(clk7(T-14));NODES.forEach((n,i)=>{if(T>=CT.fly+.045*i)return;const cx=n[0]+n[2]/2,cy=n[1]+n[3]/2,f=l=>(u,v)=>pl((cx+(u-.5)*n[2])/2306,(cy+(v-.5)*n[3])/1778,l),g=f(0);quad([g(0,0),g(1,0),g(1,1),g(0,1)],rgba([4,8,6],.5));surf(TX.nodes[i],f(-70),4,n[3]>300?5:2)})}
 /* a vinheta passa para trás das cartas, para não apagar as cores das pontas */const vk=ss(T,66.1,67.1)*(1-ss(T,77.8,78.8)),vg=a=>{if(a<.004)return;reset();X.globalAlpha=a;vignette(X);X.globalAlpha=1};vg(vk);
 own();button(T);for(const c of cards(T))drawCard(c);stitches(T);sparks(T);dissolve(T);reset();
 if(T>77.95){SC7.b(T-26);reset()}
 bloom(.9);vg(1-vk);reset();if(T<66.7){SC6.c(T-14+.18*L(T,COA,65.95));reset()}coText(T);if(T>78){reset();SC7.c(T-26)}reset();CO=null}

/* miniatura na planta: os três decks da cena */
function coMini(r,s,t){for(const[d,x,z]of[[0,-150,20],[2,150,20],[1,0,-20]]){const hh=205*s,ww=hh*KW/KH;if(hh<3)continue;const ya=-.05-(d-1)*.14;for(let l=2;l>=0;l--){const q=plane(r.x+x+l*7*s,hh/2+8+l*9*s,r.z+z+l*7,ww,hh,ya,.42,-l*.05);surf(l?CX.lay[d][l-1]:CX.dk[d],q,3,3)}}}
