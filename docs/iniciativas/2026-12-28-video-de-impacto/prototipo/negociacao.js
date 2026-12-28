/* Negociação simulada da GetNinjas, dentro da cena 6.
   Ocupa NEG0 a NEG1 no tempo do filme. Antes dela o relógio das cenas é o do filme; depois, é o do filme menos NSH.
   Toda a interface é desenhada aqui, a partir de getninjas-tela-negociacao.webp. */
"use strict";
const NEG0=44.7,NEG1=53,NSH=6;
/* instantes: cada mensagem entra em p e está completa .2 s depois; ty = começo da digitação */
const EV={m1:{ty:45.28,p:45.6},m2:{ty:46.12,p:46.7},m3:{ty:47.32,p:47.8},card:48.9,roll:[48.98,49.4],press:50.5,ok:50.6,out:51.68};
const GNC={blue:"#0069D9",blue2:"#2191EA",yel:"#FFE95C",ink:"#171C21",ink2:"#4A535C",tile:"#E6F1FD",line:"#DCE5EE"};
/* unidades: pixels do quadro com o celular na pose próxima; origem no centro do topo do aparelho */
const NS=2.53,NW=GW*NS,NH=GH*NS;
const spring=d=>d<=0?0:1-Math.exp(-d*16)*Math.cos(d*20);
const ss=(t,a,b)=>{const k=L(t,a,b);return k*k*(3-2*k)};
let NG=null; /* {T,k}: tempo do filme e quanto do relógio já passou para o de depois */
/* o balanço contínuo passa de um relógio para o outro sem salto */
const nmix=f=>NG.k<=0?f(NG.T):NG.k>=1?f(NG.T-NSH):lerp(f(NG.T),f(NG.T-NSH),NG.k);
const nph=v=>NG.T*v-NG.k*(NSH*v-Math.round(NSH*v));

/* ---------- aparelho com a conversa ---------- */
const NQ=1.6;
function personIcon(x,cx,cy,r,fill,ink){x.fillStyle=fill;x.beginPath();x.arc(cx,cy,r,0,TAU);x.fill();x.save();x.clip();x.fillStyle=ink;x.beginPath();x.arc(cx,cy-r*.2,r*.34,0,TAU);x.fill();x.beginPath();x.ellipse(cx,cy+r*.82,r*.64,r*.56,0,0,TAU);x.fill();x.restore()}
function diamond(x,cx,cy,s,col,a=1,rot=0){x.save();x.translate(cx,cy);x.rotate(Math.PI/4+rot);x.globalAlpha*=a;x.fillStyle=col;x.beginPath();x.roundRect(-s/2,-s/2,s,s,s*.22);x.fill();x.restore()}
function negInit(){const c=off(NW*NQ,NH*NQ),x=c.x;x.scale(NQ,NQ);const b=17;x.fillStyle="#0b100e";x.beginPath();x.roundRect(0,0,NW,NH,118);x.fill();x.save();x.beginPath();x.roundRect(b,b,NW-2*b,NH-2*b,102);x.clip();
 const g=x.createLinearGradient(0,0,0,NH);g.addColorStop(0,"#E3EEFB");g.addColorStop(.55,"#BBD5F3");g.addColorStop(1,"#DCE9F8");x.fillStyle=g;x.fillRect(0,0,NW,NH);
 for(const[a,b2,q,col,al]of[[140,560,150,"#fff",.4],[720,700,260,GNC.blue2,.13],[250,960,330,"#fff",.3],[640,1120,120,GNC.yel,.5],[110,1210,90,GNC.blue,.14],[600,1420,240,"#fff",.35]])diamond(x,a,b2,q,col,al);x.fillStyle="#fff";x.fillRect(0,0,NW,182);x.fillStyle=GNC.line;x.fillRect(0,180,NW,2);
 /* campo de escrita, visível só quando a câmera recua */
 x.fillStyle="#fff";x.fillRect(0,NH-190,NW,190);x.fillStyle=GNC.tile;x.beginPath();x.roundRect(60,NH-150,NW-230,90,45);x.fill();x.fillStyle=GNC.blue;x.beginPath();x.arc(NW-105,NH-105,45,0,TAU);x.fill();x.strokeStyle="#fff";x.lineWidth=6;x.lineCap=x.lineJoin="round";x.beginPath();x.moveTo(NW-105,NH-84);x.lineTo(NW-105,NH-126);x.moveTo(NW-123,NH-108);x.lineTo(NW-105,NH-126);x.lineTo(NW-87,NH-108);x.stroke();
 x.restore();TX.chat=tex(c)}

/* pose: da vitrine para perto, e de perto para o centro da cena */
function nPose(T){const i=IO(T,45.08,45.92),o=IO(T,EV.out,52.3),sway=L(T,45.9,51.8);
 const x=lerp(lerp(1450,1010,i),960,o),y=lerp(lerp(560,34+NH/2,i),530,o)+7*nmix(t=>drift(t*1.2,3)),s=xlerp(xlerp(1.17,NS*(1+.03*sway),i),.95,o),z=1200/s;
 const yaw=lerp(lerp(-.36,lerp(-.13,.12,easeIO(sway)*.6+sway*.4),i),0,o)+.05*nmix(t=>drift(t,6)),pt=lerp(lerp(.05,.035,i),0,o)+.02*nmix(t=>drift(t,9)),ro=lerp(lerp(.05,.012,i),0,o);
 return{o,pl:plane((x-960)/1200*z,-(y-540)/1200*z,z,GW,GH,yaw,pt,ro)}}
/* plano solto à frente do aparelho: centro (cx,cy), tamanho w x h, altura n, escala k em torno de (ax,ay) */
const nPut=(g,cx,cy,w,h,n,k=1,ax=cx,ay=cy)=>(u,v)=>g.pl(.5+(ax+(cx+(u-.5)*w-ax)*k)/NW,(ay+(cy+(v-.5)*h-ay)*k)/NH,-n);
const one=c=>({w:c.width,h:c.height,m:[c]});
const NC={};const cv=(k,w,h)=>{const c=NC[k]||(NC[k]=off(w*NQ,h*NQ));c.x.setTransform(1,0,0,1,0,0);c.x.clearRect(0,0,c.width,c.height);c.x.setTransform(NQ,0,0,NQ,0,0);c.x.globalAlpha=1;return c};
function nFont(x,s,w=600){x.font=F.sans(s,w);x.letterSpacing=(-.022*s).toFixed(2)+"px";x.textBaseline="alphabetic";x.textAlign="left"}
const boxAt=(x,X0,Y0,w,h,r,fill)=>{x.fillStyle=fill;x.beginPath();x.roundRect(X0,Y0,w,h,r);x.fill()};
/* a sombra vai numa textura só dela, em célula única: transparência em malha deixaria emendas à vista */
const shadowOf=(k,cw,ch,X0,Y0,w,h,r,a=.26,bl=34,dy=16)=>{const c=cv(k+"s",cw,ch),x=c.x;x.shadowColor=`rgba(20,50,90,${a})`;x.shadowBlur=bl*NQ;x.shadowOffsetY=dy*NQ;x.shadowOffsetX=6000;/* a forma fica fora da textura; só a sombra entra */boxAt(x,X0-6000/NQ,Y0,w,h,r,"#000");x.shadowColor="transparent";x.shadowBlur=x.shadowOffsetX=x.shadowOffsetY=0;return c}

/* rolagem da conversa quando a proposta chega */
const nScroll=T=>-134*easeIO(L(T,EV.card-.08,EV.card+.34));
const BS=48,BH=104,BM=70; /* corpo do texto, altura do balão, margem da textura */
function bubble(g,T,key,str,mine,y0,n){const e=EV[key];if(T<e.ty)return;const o=g.o,x=(NC.m||(NC.m=off(4,4))).x;nFont(x,BS);const full=x.measureText(str).width+84,ty=134;
 const pop=spring(T-e.p),kIn=T<e.p?spring((T-e.ty)*.9):1,w=T<e.p?ty:lerp(ty,full,Math.min(1.035,pop)),sc=T<e.p?kIn:1-.07*Math.exp(-(T-e.p)*14)*Math.cos((T-e.p)*22);
 const y=y0+nScroll(T),fade=1-L(-y,-222,-140);if(fade<=0)return;
 const cw=full+60+BM*2,ch=BH+BM*2,c=cv(key,cw,ch),q=c.x,x0=mine?cw-BM-w:BM,r=[44,44,mine?14:44,mine?44:14];const sh=shadowOf(key,cw,ch,x0,BM,w,BH,r);boxAt(q,x0,BM,w,BH,r,mine?GNC.blue:"#fff");
 if(T<e.p){for(let i=0;i<3;i++){const j=Math.max(0,Math.sin((T-e.ty)*11-i*.9));q.fillStyle=mine?`rgba(255,255,255,${.55+.45*j})`:`rgba(0,105,217,${.4+.6*j})`;q.beginPath();q.arc(x0+w/2+(i-1)*27,BM+BH/2-7*j,8.5,0,TAU);q.fill()}}
 else{q.save();q.beginPath();q.roundRect(x0,BM,w,BH,44);q.clip();nFont(q,BS);q.fillStyle=mine?"#fff":GNC.ink;q.globalAlpha=cl((T-e.p)/.12);q.fillText(str,mine?cw-BM-full+42:x0+42,BM+BH/2+17);q.restore()}
 /* perto, o balão passa da borda do aparelho; no recuo, volta para dentro da tela */
 const edge=lerp(425,290,o),ax=mine?edge:-edge,lift=lerp(n,3,o)*cl(pop*.6+.4),kk=sc*lerp(1,.86,o),cx=mine?ax+BM-cw/2:ax-BM+cw/2,cy=y+BH/2;
 const pl=nPut(g,cx,cy,cw,ch,lift,kk,ax,y+BH);surf(one(sh),pl,1,1,{a:fade});surf(one(c),pl,6,3,{a:fade});
 /* avatar */const av=cv(key+"a",100,100);personIcon(av.x,50,50,32,mine?GNC.yel:GNC.blue2,mine?GNC.ink:"#fff");av.x.strokeStyle="#fff";av.x.lineWidth=5;av.x.beginPath();av.x.arc(50,50,34,0,TAU);av.x.stroke();
 surf(one(av),nPut(g,ax+(mine?44:-44),y+BH-26,100,100,lift+4,cl(kIn)),2,2,{a:fade})}

/* valor em hodômetro: cada casa rola quando a anterior vira */
function odo(x,v,right,y,s,w){nFont(x,s,w);x.save();const V=Math.max(0,v),n=V>=99.5?3:V>=9.5?2:1;let X0=right;
 x.beginPath();x.rect(right-s*4.2,y-s*.86,s*4.4,s*1.12);x.clip();
 for(let k=0;k<n;k++){const p=Math.pow(10,k),d=Math.floor(V/p+1e-6)%10,lo=(V/p)-Math.floor(V/p+1e-6),f=k?cl((lo-(1-1/p))*p):cl(lo);const W0=x.measureText(String(d)).width,W1=x.measureText(String((d+1)%10)).width,cw=lerp(W0,W1,f);X0-=cw;for(const m of[0,1]){if(m&&f<.002)continue;const ch=String((d+m)%10);x.fillText(ch,X0+(cw-x.measureText(ch).width)/2,y+(f-m)*s)}}
 x.textAlign="right";x.fillText(D.neg.cur,X0-(D.neg.cur.endsWith(" ")?s*.02:s*.04),y);x.restore()}

const CW=800,CH=486,CY=632;/* cartão da proposta: largura, altura, topo antes da rolagem */
function proposal(g,T){const d=T-EV.card;if(d<=0)return;const o=g.o,M=80,c=cv("card",CW+M*2,CH+M*2),x=c.x;x.translate(M,M);const sh=shadowOf("card",CW+M*2,CH+M*2,M,M,CW,CH,48,.3,48,24);boxAt(x,0,0,CW,CH,48,"#fff");
 /* agente: losango azul da tela original */
 diamond(x,70,72,58,GNC.tile);diamond(x,70,72,46,GNC.blue);icon(x,"chat",70,72,30,C.white,1);
 nFont(x,46,700);x.fillStyle=GNC.ink;x.fillText(D.neg.t,132,88);
 const r=EV.roll,v1=480*ease(L(T,r[0],r[0]+.3)),v2=120*ease(L(T,r[0]+.1,r[1])),R=CW-44;
 const row=(s,v,y,a)=>{x.save();x.globalAlpha=a;nFont(x,44,500);x.fillStyle=GNC.ink2;x.fillText(s,44,y);x.fillStyle=GNC.ink;odo(x,v,R,y,44,600);x.restore()};
 row(D.neg.r[0],v1,174,cl(d/.1));row(D.neg.r[1],v2,238,cl((d-.05)/.1));x.fillStyle=GNC.line;x.fillRect(44,264,CW-88,3);
 nFont(x,54,800);x.fillStyle=GNC.ink;x.fillText(D.neg.r[2],44,332);x.fillStyle=GNC.blue;odo(x,v1+v2,R,332,54,800);
 /* botão */const down=Math.exp(-Math.pow((T-EV.press-.04)/.075,2)),k=ease(L(T,EV.ok-.03,EV.ok+.34)),bx=36,by=362,bw=CW-72,bh=98;x.save();x.translate(CW/2,by+bh/2);const bs=1-.055*down+.03*Math.sin(Math.PI*L(T,EV.ok,EV.ok+.32));x.scale(bs,bs);x.translate(-CW/2,-by-bh/2);
 x.fillStyle=GNC.ink;x.beginPath();x.roundRect(bx,by,bw,bh,34);x.fill();x.save();x.clip();if(k>0){x.fillStyle=rgba(C.mint);x.beginPath();x.arc(CW/2+235,by+bh/2,k*680,0,TAU);x.fill()}
 nFont(x,48,700);const a0=1-L(T,EV.ok-.08,EV.ok-.01),a1=L(T,EV.ok+.0,EV.ok+.1);if(a0>0){x.globalAlpha=a0;x.fillStyle="#fff";const w=x.measureText(D.neg.b[0]).width;x.fillText(D.neg.b[0],CW/2-w/2,by+66)}
 if(a1>0){x.globalAlpha=a1;x.fillStyle="#0A3223";const w=x.measureText(D.neg.b[1]).width,x0=CW/2-(w+72)/2;x.fillText(D.neg.b[1],x0+72,by+66);const s=spring(T-EV.ok-.02);x.save();x.translate(x0+27,by+bh/2);x.scale(s,s);x.fillStyle="#0F4A32";x.beginPath();x.arc(0,0,27,0,TAU);x.fill();x.strokeStyle=rgba(C.mint);x.lineWidth=6;x.lineCap=x.lineJoin="round";const q=ease(L(T,EV.ok+.04,EV.ok+.3));x.setLineDash([40]);x.lineDashOffset=40*(1-q);x.beginPath();x.moveTo(-12,1);x.lineTo(-3,10);x.lineTo(13,-9);x.stroke();x.restore()}
 x.restore();
 /* toque */const f=L(T,EV.press-.34,EV.press)*(1-L(T,EV.ok+.02,EV.ok+.16));if(f>0){const q=ease(L(T,EV.press-.34,EV.press)),tx=CW/2+235+130*(1-q),tyy=by+bh/2+4+70*(1-q);x.globalAlpha=f;x.fillStyle="rgba(120,175,235,.5)";x.strokeStyle="#fff";x.lineWidth=4;x.beginPath();x.arc(tx,tyy,34-9*down,0,TAU);x.fill();x.stroke()}
 x.restore();
 const e=spring(d*.92),y=CY+nScroll(T),kk=lerp(.82,1,e)*lerp(1,.965,o);const pl=nPut(g,0,y+CH/2+(1-cl(e))*150,CW+M*2,CH+M*2,lerp(36,4,o)*(.4+.6*cl(e)),kk);surf(one(sh),pl,1,1,{a:cl(d/.1)});surf(one(c),pl,8,6,{a:cl(d/.1)})}

/* topo da conversa: os dois avatares e a linha que se completa entre eles */
const nAdv=T=>[.0+.5*E(T,EV.m2.p,EV.m2.p+.6)+.3*E(T,EV.card,EV.card+.6),.32*E(T,EV.m1.p,EV.m1.p+.6)+.24*E(T,EV.m3.p,EV.m3.p+.6)+.24*E(T,EV.card,EV.card+.6)]; /* profissional à esquerda, cliente à direita */
function nHead(g,T){const w=640,h=130,c=cv("head",w,h),x=c.x,a=nAdv(T),k=E(T,EV.ok,EV.ok+.4),x0=88,x1=w-88,m=w/2,half=m-x0-46;personIcon(x,52,h/2,36,GNC.blue2,"#fff");personIcon(x,w-52,h/2,36,GNC.yel,GNC.ink);
 x.lineCap="round";x.lineWidth=7;x.strokeStyle=GNC.line;x.beginPath();x.moveTo(x0+18,h/2);x.lineTo(x1-18,h/2);x.stroke();const gr=k>0?"#2F9E74":GNC.blue;x.strokeStyle=gr;const p0=lerp(a[0],1.2,k),p1=lerp(a[1],1.2,k);if(p0>.01){x.beginPath();x.moveTo(x0+18,h/2);x.lineTo(x0+18+half*p0,h/2);x.stroke()}if(p1>.01){x.beginPath();x.moveTo(x1-18,h/2);x.lineTo(x1-18-half*p1,h/2);x.stroke()}
 const s=spring(T-EV.ok-.1);if(s>0){x.save();x.translate(m,h/2);x.scale(s,s);x.fillStyle="#0F4A32";x.beginPath();x.arc(0,0,30,0,TAU);x.fill();x.strokeStyle=rgba(C.mint);x.lineWidth=6;x.lineJoin="round";x.beginPath();x.moveTo(-13,1);x.lineTo(-3,11);x.lineTo(14,-10);x.stroke();x.restore()}
 surf(one(c),nPut(g,0,102,w,h,1),6,2)}

/* ---------- fios que reagem ---------- */
const ny=(lane,x)=>nmix(t=>gFlow(lane,(x+110)/2140,t)[1]);
const PUL=[["m1",1],["m2",0],["m3",1]];
function nWires(T){const adv=nAdv(T),R=lerp(0,1500,ease(L(T,EV.ok+.02,EV.ok+1.1))*.35+L(T,EV.ok+.02,EV.ok+.8)*.65);
 GL.forEach((l,i)=>{const s=l.L0?0:1,A=adv[s],con=IO(T,EV.ok-.12+.18*l.d,EV.ok+.42+.2*l.d),k=lerp(cl(A*(1.12+.3*l.c)-.04),1,con);let lo=null;if(k<1){const a=NG.k>0&&NG.k<1?gLoose(l,NG.T,i):null,b=NG.k>0?gLoose(l,NG.T-NSH,i):gLoose(l,NG.T,i);if(a)for(let j=0;j<b.length;j++)b[j]=lerp(a[j],b[j],NG.k);lo=b}
  /* onda que cada mensagem deixa nos fios do seu lado */let kick=0,run=-1;for(const[key,sd]of PUL){if(sd!==s)continue;const d=T-EV[key].p;if(d>0)kick=Math.exp(-d*4.2);if(d>-.42-.12*l.d&&d<.12)run=cl((d+.42+.12*l.d)/.5)}if(T>EV.card)kick=Math.max(kick,Math.exp(-(T-EV.card)*4.2));
  const o=new Float32Array(GNP*2),tip=lerp(200,500,A)+90*(l.c-.5)+14*nmix(t=>drift(t*1.8,i));
  for(let j=0;j<GNP;j++){const u=j/(GNP-1);let x=s?lerp(lerp(W-tip,-110,con),2030,u):lerp(-110,lerp(tip,2030,con),u),y=ny(l.lane,x);const spread=(1-con)*(1-A)*l.lane*170;y+=spread;y+=kick*16*Math.sin(u*15-(T*16)*(s?-1:1)+i)*Math.sin(Math.PI*u);if(lo){const e=easeIO(k*1.25-(s?u:1-u)*.25);x=lerp(lo[j*2],x,e);y=lerp(lo[j*2+1],y,e)}o[j*2]=x;o[j*2+1]=y}
  const c0=mixc(mixc([170,64,28],C.coral,cl(l.c*1.6)),l.c>.84?C.hot:C.coral,.35),c1=mixc(C.mint2,C.mint,l.c),seg1=(a,n,m,fl)=>poly(o.subarray(a*2,(a+n)*2),n,mixc(mixc(mixc(c0,C.hot,kick*.6),c1,m),C.white,fl*.75),lerp(l.w,l.w*.8,m)*(1+kick*.5+fl*.9),cl(lerp(.42+.5*l.c,.2+.34*l.c,m)*(1+kick*.7)+fl*.45),2.3);
  /* a aprovação corre do aparelho para as bordas, em menta */
  if(R<=0)seg1(0,GNP,0,0);else if(R>=1500)seg1(0,GNP,1,0);else for(let a=0;a<GNP-1;a+=3){const n=Math.min(4,GNP-a),d=R-Math.abs(o[(a+(n>>1))*2]-960);seg1(a,n,cl(d/220),Math.exp(-Math.pow((d-60)/130,2))*.6)}
  const at=(u,r,al,cc,gl)=>{const f=cl(u)*(GNP-1),a=Math.min(GNP-2,f|0),q=f-a,x=lerp(o[a*2],o[a*2+2],q);dot(x,lerp(o[a*2+1],o[a*2+3],q),r,cc||mixc(C.hot,C.white,cl((R-Math.abs(x-960))/220)),al,gl||2.6)};
  const m=L(T,EV.ok+.1,EV.ok+.8);for(const h of[0,.5]){const u=(((nph(l.v)+l.ph+h)%1)+1)%1;for(const[bk,al]of[[!l.L0,1-m],[l.bk,m]])if(al>.01){const v=bk?1-u:u;at(v,2+l.c*2.2,.95*al*cl(v*12)*cl((1-v)*12))}}
  /* pulso da mensagem: corre da borda até o aparelho enquanto alguém digita */
  if(run>=0&&run<1&&l.c>.25){const e=run*run*(3-2*run);for(let j=0;j<7;j++){const e2=e-j*.022;if(e2>0)at(s?1-e2:e2,5.5*(1-j/8),(1-j/7)*cl((1-run)*6),C.white,3)}}
  people(l,i,T-NSH)})}
/* fio principal */
function nThread(T){const o=path(),k=lerp(.62*(nAdv(T)[0]+nAdv(T)[1])/1.6,1,IO(T,EV.ok-.1,EV.ok+.6));for(let i=0;i<N;i++){const u=i/(N-1),x=-110+2140*u,y=nmix(t=>905+34*Math.sin(u*8-t*1.5)*(.4+.6*u)+20*Math.sin(u*3.1+t)),e=easeIO(k*1.2-Math.abs(u-.5)*.4),f=ny(0,x);o[i*2]=x;o[i*2+1]=lerp(y,f,e)}return o}
const nCol=(T,u)=>cl(L(T,EV.ok,EV.ok+.75)*1.7-Math.abs(u-.5)*1.4);

/* ---------- textos da cena ---------- */
function nRoom(T){const p="GETNINJAS ·",f=D.rg,h=p.length,out=L(T,45.1,45.5),bk=L(T,51.75,52.15),n=h+Math.round((f.length-h)*Math.max(1-out,bk)),a=L(T,45.4,46.0),b=L(T,51.55,51.85);
 X.save();setFont("mono",22);dot(125,111,5,C.mint,1);X.fillStyle=rgba(C.mint);X.fillText(f.slice(0,n),148,118);const s=D.neg.rot,m=Math.round(s.length*a*(1-b));if(m>0){X.font=F.mono(26,500);X.letterSpacing="2.2px";X.fillStyle=rgba(C.on);X.fillText(s.slice(0,m),148,158)}X.restore()}
const DIA=(()=>{const r=rng(31);return Array.from({length:14},(_,i)=>({a:(i+.5)/14*TAU+(r()-.5)*.3,d:.55+r()*.6,s:14+r()*26,c:[GNC.yel,GNC.blue2,"#BFF0D2",GNC.blue][i%4],n:20+r()*70,w:(r()-.5)*3}))})();

const edgePath=g=>{setCam({});[[0,0],[1,0],[1,1],[0,1]].forEach(([u,v],i)=>{const q=P(...g.pl(u,v));i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1])});X.closePath()};
function frameNeg(T){const t=T-NSH;NG={T,k:ss(T,45.6,51.4)};const reset=()=>{base=[1,0,0];X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;setCam({})};
 const kt=T<EV.ok?NEG0+.45*ss(T,NEG0,46):lerp(NEG0+.45,t,ss(T,EV.ok,52));bg(kt);reset();
 streaks(T*.1,.10*(1-NG.k));streaks(t*.1,.10*NG.k);nWires(T);reset();thread(45.5,false);reset();
 /* halo da aprovação, atrás do aparelho */const w=T-EV.ok;if(w>0&&w<.9){const r=lerp(300,1250,ease(w/.9)),a=(1-w/.9)*.75;for(const x of[X,G]){x.strokeStyle=rgba(C.mint,a);x.lineWidth=x===G?16:4;x.beginPath();x.ellipse(960,640,r,r*.62,0,0,TAU);x.stroke()}}
 bloom(1);reset();
 scrim(310,110,380,56,.55);scrim(360,140,430,90,.5*L(T,45.4,46)*(1-L(T,51.55,51.85)));
 const g=nPose(T),k0=E(T,45.3,45.75),k3=E(T,52.42,52.95);
 if(k0<1)device(TX.gvi,g.pl,{th:12});if(k0>0){if(k0>=.985)device(TX.chat,g.pl,{th:12});else surf(TX.chat,g.pl,11,19,{a:k0})}
 /* o escurecimento da frase sai de cima do aparelho aos poucos */{const a=.88*(1-ss(T,NEG0,45.25));if(a>0){X.save();X.beginPath();edgePath(g);X.clip();scrim(470,560,900,420,a);X.restore()}}
 if(T>45.3){if(T>45.45)nHead(g,T);bubble(g,T,"m1",D.neg.m[0],true,236,34);bubble(g,T,"m2",D.neg.m[1],false,370,48);bubble(g,T,"m3",D.neg.m[2],true,504,42);
  /* losangos da tela original, soltos pela aprovação */if(w>0&&w<1.15)for(const q of DIA){const e=ease(w/1.15),c=cv("d",60,60);diamond(c.x,30,30,q.s,q.c,1,q.w*e);surf(one(c),nPut(g,Math.cos(q.a)*(330+380*q.d*e),CY-134+410+Math.sin(q.a)*(60+230*q.d*e),60,60,q.n),1,1,{a:cl(w*12)*cl((1.15-w)/.5)})}
  proposal(g,T)}
 if(k3>0)surf(TX.gne,g.pl,8,12,{a:k3});
 if(t>45.5)modules(t,g,1);reset();bloom(.9);vignette(X);reset();
 /* a frase sai por trás do aparelho que chega */if(T<46.2){X.save();X.beginPath();X.rect(0,0,W,H);edgePath(g);X.clip("evenodd");SCG.phrase(T);X.restore()}
 nRoom(T);if(t>45.7)SCG.nums(t);reset();NG=null}
