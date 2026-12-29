#!/usr/bin/env python3
"""Trilha original do vídeo de impacto, sintetizada só com numpy. 120 BPM, ré menor que resolve em ré maior.
Uso: python3 trilha.py saida.wav   (depois: ffmpeg ajusta para -16 LUFS, ver design.md)"""
import sys, wave
import numpy as np
SR=48000; DUR=126.5; S=0.0; B=0.0; N=int(SR*DUR); rg=np.random.default_rng(7)
dry=np.zeros((N,2)); wet=np.zeros((N,2)); duck=np.ones(N)
f=lambda m:440*2**((m-69)/12)
def put(sig,t,g=1.,pan=0.,rev=.25):
    i=int((t+S+B)*SR)  # B é a cena da Flutter, que cresceu 10 s (do Santander em diante), mais a do Banco BV, que cresceu 8,5 s (da Coops em diante). S desloca o relógio das cenas que vieram depois da GetNinjas, da negociação e da Coops
    if i>=N: return
    sig=sig[:N-i]; a=(pan+1)*np.pi/4; st=np.stack([sig*np.cos(a),sig*np.sin(a)],1)*g
    dry[i:i+len(sig)]+=st*(1-rev*.5); wet[i:i+len(sig)]+=st*rev
T=lambda d:np.arange(int(d*SR))/SR
def lp(x,fc):  # passa-baixa por FFT, inclinação suave
    X=np.fft.rfft(x); fr=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(X/(1+(fr/fc)**4)**.5,len(x))
def bp(x,lo,hi):
    X=np.fft.rfft(x); fr=np.fft.rfftfreq(len(x),1/SR)+1e-3; return np.fft.irfft(X/(1+(fr/hi)**4)**.5/(1+(lo/fr)**4)**.5,len(x))
def pluck(m,d=.6,b=1.):
    t=T(d);w=2*np.pi*f(m)*t; return (np.sin(w+1.6*b*np.exp(-t*14)*np.sin(2*w))+.25*np.sin(2*w)*np.exp(-t*9))*np.exp(-t*(5.5/d*.9))*np.minimum(1,t/.003)
def bell(m,d=2.2):
    t=T(d);w=2*np.pi*f(m)*t; return (np.sin(w)+.45*np.sin(2.01*w)*np.exp(-t*2.5)+.2*np.sin(3.98*w)*np.exp(-t*6))*np.exp(-t*2.4)*np.minimum(1,t/.004)
def pad(ms,d,at=.8,re=1.,fc=1400):
    t=T(d); s=np.zeros_like(t)
    for m in ms:
        for k,dt in enumerate((-.06,.05,.0)):
            w=f(m+dt)*t+k*.31+rg.random(); s+=(2*(w%1)-1)
    s=lp(s,fc)/len(ms)/3; return s*np.minimum(1,t/at)*np.minimum(1,(d-t)/re)
def kick(g=1.):
    t=T(.42); return np.sin(2*np.pi*(46*t+ (150-46)/38*(1-np.exp(-38*t))))*np.exp(-t*9)*g
def hat(d=.05): t=T(d); return bp(rg.normal(size=len(t)),7000,14000)*np.exp(-t*(4/d))
def sub(m,d): t=T(d);w=2*np.pi*f(m)*t; return np.tanh(1.5*(np.sin(w)+.25*np.sin(2*w)))*np.minimum(1,t/.008)*np.minimum(1,(d-t)/.04)
def boom(m=26,d=2.6): t=T(d); return np.sin(2*np.pi*(f(m)*t+2.2*(1-np.exp(-14*t))))*np.exp(-t*1.9)+.25*lp(rg.normal(size=len(t)),900)*np.exp(-t*7)
def whoosh(d,up=True,lo=250,hi=5200):
    n=int(d*SR); x=rg.normal(size=n); p=np.linspace(0,1,n); p=p if up else 1-p; o=np.zeros(n); K=10
    for k in range(K):  # banda que sobe ou desce
        c=lo*(hi/lo)**((k+.5)/K); o+=bp(x,c*.8,c*1.25)*np.exp(-((p*K-k-.5)/1.1)**2)
    return o*np.sin(np.pi*np.linspace(0,1,n))**.7*(p**1.2 if up else p**1.2+.05)
def hit(t,ms,g=1.,low=26): 
    put(boom(low),t,.55*g,0,.3)
    for k,m in enumerate(ms): put(bell(m,2.6),t+k*.012,.11*g,(k-len(ms)/2)*.25,.6)
def kicks(a,b,step=.5,g=.62):
    t=a
    while t<b-1e-6:
        put(kick(),t,g,0,.05); i=int((t+S+B)*SR); n=int(.3*SR); e=min(N,i+n); duck[i:e]=np.minimum(duck[i:e],(.45+.55*np.linspace(0,1,n)**.7)[:e-i]); t+=step
# ---- 1: camadas fora de compasso, cada uma no próprio relógio
for k,(m,per,st,pn) in enumerate([(50,.47,.3,-.5),(57,.61,1.2,.5),(53,.383,2.0,-.8),(62,.53,2.7,.8),(64,.29,3.3,0),(69,.347,3.9,-.4),(75,.233,4.5,.5),(61,.417,4.9,.2)]):
    t=st
    while t<6.0: put(pluck(m,.4,1+t*.3),t,.05+.055*min(1,(t-st)/2),pn,.4); t+=per
put(pad([38,45,50],6.05,3,.05,500),0,.42,0,.4); put(pad([51,56],3.2,2.6,.05,1500),2.85,.2,0,.5); put(whoosh(2.6,True,200,3600),3.4,.10,0,.4)
# congelamento: só um fio agudo
t=T(1.15); put(np.sin(2*np.pi*f(86)*t)*np.minimum(1,t/.02)*np.minimum(1,(1.15-t)/.1),6.0,.028,0,.8)
put(bell(74,1.4),6.0,.09,.2,.8)
# ---- 2: puxão e alinhamento
hit(7.0,[],.9); put(whoosh(1.3,False,300,5000),7.0,.20,0,.4)
for k,m in enumerate([51,56,61,64,69,75]):  # vozes deslizam até ré
    t=T(1.6); tg=[50,57,62,62,69,74][k]; m_=m+(tg-m)*np.clip(t/1.1,0,1)**.5; put(np.sin(2*np.pi*np.cumsum(f(m_))/SR)*np.minimum(1,t/.05)*np.minimum(1,(1.6-t)/.5),7.05,.045,(k-2.5)*.3,.5)
put(pad([38,50,57,62,66],4.9,1.2,.8,1700),8.3,.55,0,.5)
for i in range(16): put(pluck([62,66,69,74][i%4]+(12 if i>=8 else 0),.5),8.5+i*.25,.05+.004*i,(-1)**i*.4,.45)
hit(10.0,[62,69,74,78],.6); put(whoosh(1.3,True),11.9,.16,-.3,.4)
# ---- harmonia: um acorde a cada 2 s
CH={'Dm':[50,57,60,65,69],'Bb':[46,53,57,62,65],'F':[53,57,60,64,69],'C':[48,55,58,62,67],'Gm':[43,50,58,62,65],'D':[50,57,62,66,69],'A':[45,52,57,61,64]}
def bed(a,seq,arp=.055,bass=.24,pg=.42,fc=1500,oct=12,step=.125,dl=2.):
    for i,c in enumerate(seq):
        t0=a+i*dl; ms=CH[c]; put(pad(ms,dl+.5,.25,.5,fc),t0,pg,0,.45)
        if bass:
            for j in range(int(dl/.25)):
                if j%4!=0: put(sub(ms[0]-12,.21),t0+j*.25,bass*(1 if j%2==0 else .7),0,.0)
        if arp:
            for j in range(int(dl/step)): put(pluck(ms[(j*2+j//4)%5]+oct,.35),t0+j*step,arp*(1.25 if j%4==0 else .8),.55*np.sin(j*.8),.4)
def hats(a,b,g=.05):
    t=a
    while t<b: put(hat(),t+.25,g,.25,.1); put(hat(.03),t+.125,g*.4,-.3,.1); put(hat(.03),t+.375,g*.4,-.3,.1); t+=.5
# ---- 3: Flutter. abertura no corredor e quatro ações, cada uma do coral para a menta
def tick(t,pan,g=.035): put(bp(rg.normal(size=int(.02*SR)),1800,5200)*np.exp(-T(.02)*260),t,g*3,pan,.12)
hit(13.0,[62,69],.6); bed(13,['Dm','Bb'],.045,.20,.38,1100); kicks(13,16.5); hats(14.5,16.5,.035)
for i in range(9): put(pluck([57,62,65][i%3],.2,.7),14.6+i*.23+.05*np.sin(i*7),.05,.5-.1*i,.35)      # gente batendo na porta
put(whoosh(1.1,True,250,7000),16.6,.22,.1,.4)
# 1. e-mail que se desfaz, leitura do rosto, escudo
hit(17.5,[57,65],.5); bed(17.5,['Gm'],.0,.16,.40,1100,dl=2.); kicks(17.5,19,1.,.45)
for i in range(4): tick(17.7+i*.13,.4,.05)
put(whoosh(.8,False,500,6500),18.2,.13,.4,.45)
for i in range(18): put(pluck(86-[0,3,5,7,10,12][i%6]-i//6*2,.14,.5),18.26+i*.036,.036,.1+.5*np.sin(i*2.1),.5)
t=T(.62); put(np.sin(2*np.pi*np.cumsum(480+900*(t/.62)**1.5)/SR)*(.55+.45*np.sin(2*np.pi*16*t))*np.minimum(1,t/.05)*np.minimum(1,(.62-t)/.06),19.0,.055,.35,.55)
hit(19.65,[65,69,74,77],.8,29); put(bell(86,2.2),19.78,.10,.4,.6); bed(19.5,['F'],.05,.22,.42,1900,dl=2.2); kicks(19.5,21.5); hats(19.5,21.5,.045)
def pan_(t,g=.14): put(whoosh(.9,True,300,6500),t-.12,g,-.3,.35); put(whoosh(.6,False,300,5200),t+.42,g*.6,.3,.35)
pan_(21.78)
# 2. gente que já tinha conta bate na tela errada; a verificação abre o caminho certo
put(boom(26,1.6),22.4,.25,0,.3); bed(22.0,['Dm'],.0,.18,.40,1200,dl=1.7); kicks(22.5,23.5,.5,.45)
for i,t0 in enumerate([22.35,22.52,22.74,22.98,23.12,23.34,23.5]): put(pluck([50,51][i%2]+12,.16,2.2),t0,.10,.5,.2)
hit(23.72,[62,69,74,77,81],.85,26); bed(24.0,['Bb'],.055,.22,.42,1900,dl=2.4); kicks(24,26.5); hats(24,26.5,.05)
for i in range(12): put(pluck([69,74,77,81][i%4],.24,.7),24.0+i*.1875,.06,.2+.4*(i%2),.4)              # cada um no seu caminho
pan_(26.5)
# 3. quatro passos: soltos, depois um encaixe por vez, com o relógio caindo
put(pad(CH['Gm'],1.2,.2,.4,1200),26.9,.42,0,.45)
for i in range(9): tick(27.0+i*.0833,.3*(-1)**i,.045)
for k,(t0,m) in enumerate(zip([27.72,28.06,28.40,28.74],[65,69,72,77])):
    put(kick(),t0+.05,.40,0,.05); put(pluck(m+12,.3,2.),t0+.05,.16,-.5+k*.33,.3); put(bell(m,1.6),t0+.05,.11,-.5+k*.33,.5)
    for j in range(5): put(pluck(84-j*2,.09,.4),t0+.06+j*.05,.035,-.4,.2)                                # segundos que voltam
hit(29.3,[69,72,77,81],.85,29); bed(29.5,['F'],.055,.24,.44,2000,dl=2.); kicks(29.5,31.5); hats(29.5,31.5,.05)
for i in range(4): put(pluck([77,81,84,89][i],.3,.7),29.85+i*.36,.06,-.5+i*.33,.45)
pan_(31.46)
# 4. toque, leitura da digital, cadeado e sete dias
put(pad(CH['Bb'],1.5,.3,.4,1200),31.7,.42,0,.45); kicks(32,32.5,.5,.45); tick(32.43,.3,.10); put(boom(29,1.2),32.46,.18,0,.3)
t=T(.5); put(np.sin(2*np.pi*np.cumsum(600+800*(t/.5))/SR)*np.minimum(1,t/.03)*np.minimum(1,(.5-t)/.04),32.66,.045,.3,.5)
hit(33.25,[62,69,74],.6); bed(33.0,['C'],.045,.22,.42,2000,dl=2.); kicks(33,35); hats(33,35,.05)
for i,m in enumerate([67,69,72,74,76,79,84]): put(bell(m,1.5),33.52+i*.1,.095,-.5+i*.16,.5); put(pluck(m+12,.2,.6),33.52+i*.1,.05,-.5+i*.16,.4)
pan_(34.95,.12)
B=10.0  # daqui em diante, tudo como na quinta versão, 10 s depois
# ---- 4: Santander. cinco vozes soltas que se alinham em 29
for k,(m,per) in enumerate([(62,.41),(65,.55),(69,.47),(72,.37),(57,.63)]):
    t=25.3+k*.2
    while t<28.0: put(pluck(m,.45),t,.085,(k-2)*.4,.45); t+=per
    while t<28.0: t+=.25
    for q in range(4): put(pluck(m+(12 if q==3 else 0),.4),28.0+q*.25,.07,(k-2)*.3,.35)
bed(25,['Gm','Dm'],0,.0,.40,1300); kicks(25,29,1.); put(whoosh(.9,True,400,6000),28.1,.15,0,.3)
hit(29.0,[62,65,69,74],.95); put(pad(CH['Bb'],1.6,.05,.6,1900),29,.45); put(whoosh(1.9,True,200,7500),29.9,.24,0,.5)
hit(31.75,[65,69,72,77,81],1.1,29); bed(31.75,['F'],.05,.22,.45,2100,dl=1.75); bed(33.5,['C'],.05,.22,.42,2000,dl=1.5); kicks(32,35); hats(32,35)
# ---- 5: Wine
put(whoosh(1.,False),34.6,.13,-.2,.4); bed(35,['Dm','Bb'],.035,.0,.42,1100,step=.25); kicks(37,39,1.,.5)
for k,t0 in enumerate([37.4,37.55,37.7,37.85]): put(bell(74+[0,3,7,10][k],1.4),t0,.09,.3+k*.12,.5)
t=39.0; k=0
while t<39.98: put(pluck(74+k//2,.12,.5),t,.05+.002*k,(-1)**k*.3,.3); t+=.0625; k+=1
hit(40.0,[62,66,69,74,81],1.0); bed(40,['Gm'],.05,.2,.44,1800); kicks(40,42); put(whoosh(1.2,True),41.0,.17,0,.4)
# ---- 6: GetNinjas. contatos soltos, fora de compasso; as quatro peças travam no tempo
hit(42.0,[57,64],.55); put(whoosh(1.2,False,300,5200),42.0,.15,0,.4); bed(42,['Gm','Dm','Bb','Gm','C'],0,.0,.40,1200); kicks(42,45,1.,.5)
for k,(m,per) in enumerate([(62,.37),(67,.53),(70,.43),(74,.31),(58,.59),(65,.67)]):
    t=42.25+k*.15
    while t<45.1: put(pluck(m,.42,1.3),t,.07,(k-2.5)*.36,.45); t+=per
put(whoosh(.9,True,400,4500),42.75,.10,.4,.4); put(bell(74,1.8),43.5,.11,.4,.55)
put(whoosh(.9,True,300,5200),45.05,.14,0,.4)
# negociação simulada: digitação em estalos baixos, cliente à direita e mais agudo, profissional à esquerda
kicks(46,51.5,1.,.36)
for a,b,pn in [(45.3,45.55,.45),(46.14,46.62,-.45),(47.34,47.72,.45)]:
    t=a
    while t<b: tick(t,pn); t+=.085
for t0,m,pn in [(45.6,74,.4),(46.7,67,-.4),(47.8,77,.4)]:
    put(pluck(m,.22,.8),t0,.15,pn,.25); put(pluck(m+5,.35,.7),t0+.07,.13,pn,.35)
put(pluck(62,.3,.8),48.9,.14,0,.3); put(bell(74,1.2),48.92,.07,0,.45)      # proposta
for i in range(7): put(pluck(74+[0,2,3,5,7,10,12][i],.12,.5),48.98+i*.06,.05,(-1)**i*.15,.25)   # valores rolando
tick(50.5,0,.09); put(boom(29,1.8),50.6,.34,0,.3)                             # toque e aprovação
for k,m in enumerate([65,69,72,77,81]): put(bell(m,2.6),50.6+k*.045,.13,(k-2)*.25,.6)
put(whoosh(.9,False,400,6500),50.62,.10,0,.45); put(whoosh(.9,True,300,6500),51.2,.13,0,.4)
S=6.0  # daqui em diante, tempo da segunda versão mais 6 s
for k,m in enumerate([65,69,72,77]):  # encaixes
    put(kick(),46.0+k*.25,.34,0,.05); put(pluck(m+12,.3,2.),46.0+k*.25,.15,[-.5,-.5,.5,.5][k],.3); put(bell(m,1.6),46.0+k*.25,.10,[-.5,-.5,.5,.5][k],.5)
hit(46.5,[65,69,77],.8); hit(47.0,[69,72,77,81],.95,29); bed(46,['F','C'],.05,.23,.44,1900); kicks(46,49.5); hats(46.5,49.5,.045)
put(whoosh(1.0,True,250,7000),49.1,.19,0,.4)
# ---- 7: Futuro, estrada e central da Volkswagen
S=0.0
hit(56.0,[57,64],.6); put(whoosh(1.3,True,200,3000),56.3,.10,0,.4)
bed(56,['Dm'],.045,.24,.34,1300); kicks(56,58.5,.5,.62); hats(56,58.5,.05)
# reconhecimento: a batida para e sobra o som da leitura
put(pad([50,57,65],2.6,.25,.7,900),58.1,.40,0,.5); put(whoosh(.8,True,400,5200),58.35,.13,-.3,.4)
t=T(.80); put(np.sin(2*np.pi*np.cumsum(520+900*(t/.8)**1.6)/SR)*(.55+.45*np.sin(2*np.pi*15*t))*np.minimum(1,t/.05)*np.minimum(1,(.8-t)/.06),58.95,.055,-.25,.55)
for i in range(9): put(pluck(74+[0,3,5,7,10,12,15,17,19][i],.10,.4),58.97+i*.084,.045,-.45+i*.05,.35)
put(bell(81,2.2),59.74,.13,-.2,.55); put(bell(86,2.4),59.86,.12,.1,.6); put(boom(29,1.6),59.74,.22,0,.3)
for k in range(4): put(pluck([62,65,69,74][k],.28,.9),60.05+k*.10,.09,-.4+k*.2,.35)          # bancos
put(whoosh(.7,True,300,6000),59.95,.10,-.2,.35)
# as camadas entram no tempo: cada uma assenta com um toque grave curto
bed(60.5,['Bb'],.05,.25,.36,1500,dl=2.25); kicks(60.5,62.75,.5,.62); hats(60.5,62.75,.05)
for k,(t0,m,pn) in enumerate([(60.75,65,-.4),(61.0,69,0.),(61.25,72,.4),(61.5,74,.3),(61.75,77,.1)]):
    put(whoosh(.32,True,600,4500),t0-.30,.06,pn,.25); put(np.sin(2*np.pi*(88*T(.14)+1.2*(1-np.exp(-38*T(.14)))))*np.exp(-T(.14)*30),t0,.26,pn,.12); put(pluck(m,.35,1.),t0,.12,pn,.35); put(bell(m+12,1.4),t0,.05,pn,.5)
for i in range(12): put(pluck(81+[0,3,5,7][i%4]+(12 if i>7 else 0),.10,.4),61.45+i*.066,.035,.5,.3)   # moedas
put(bell(89,1.8),62.26,.10,.45,.55); put(bell(93,1.8),62.33,.07,.5,.55)
# antecipação: a batida recua, duas notas de aviso, a pergunta, o toque e o sopro
put(whoosh(.8,True,300,4800),62.65,.12,.3,.4); put(pad([43,50,58,65],3.1,.4,.5,1100),62.7,.46,0,.5); kicks(63.5,65.5,1.,.34)
for k,m in enumerate([69,74]): put(bell(m,1.6),63.3+k*.13,.12,.4,.5)
for i in range(9): put(pluck([74,77,81][i%3],.10,.4),63.66+i*.05,.030,.35,.3)
tick(65.56,.4,.09); put(pluck(74,.25,.8),65.58,.13,.35,.35)
put(boom(29,1.6),65.68,.26,-.1,.3)
for k,m in enumerate([62,69,74,77,81]): put(bell(m,2.6),65.68+k*.05,.10,.4-k*.22,.6)
n=int(1.9*SR); air=bp(rg.normal(size=n),900,6500)*np.minimum(1,T(1.9)[:n]/.18)*np.exp(-T(1.9)[:n]*1.5)*(1+.25*np.sin(2*np.pi*1.7*T(1.9)[:n])); put(air,65.78,.20,-.4,.45)      # ar-condicionado
# placas e saída para o mapa
put(whoosh(.6,True,400,7000),66.35,.15,0,.3); hit(66.95,[69,76],.62); put(bell(81,2),67.05,.12,.4,.5)
bed(67,['C'],.05,.26,.36,1600); kicks(67,69,.5,.66); hats(67,69,.055)
put(whoosh(.9,True,300,8000),68.8,.20,0,.35); put(whoosh(1.2,False,300,5000),69.1,.12,.2,.4)
# ---- Banco BV: da taxa ao ecossistema. Tempo do filme
S=0.0; B0=B; B=0.0
# 1. a rua: grave, quase parado. Só o "%" brilha, como uma nota presa que se repete
put(pad(CH['Dm'],3.7,.4,.5,800),79.5,.46,0,.45); put(boom(26,2.2),80.3,.34,0,.3); kicks(80.5,83,1.,.42)
for i in range(6): tick(79.62+i*.09,-.4+i*.15,.05)                                     # quadras que sobem
for j in range(5): put(sub(38,.21),80.5+j*.5,.17)
for i in range(6): put(bell([74,75][i%2],1.0),80.5+i*.43,.075,.1,.55); put(pluck(62,.2,1.6),80.5+i*.43,.06,-.3,.3)
# 2. o "%" se abre, um módulo por batida, e as placas encaixam
put(whoosh(.55,True,300,7500),82.8,.20,0,.4); hit(83.3,[62,69,74],.8)
for k,m in enumerate([65,69,72,77]):
    t0=83.3+k*.13; pn=[-.4,.4,.4,-.4][k]
    put(whoosh(.35,True,600,5200),t0-.05,.08,pn,.3); put(pluck(m,.35,1.4),t0+.05,.13,pn,.35)
    put(np.sin(2*np.pi*(92*T(.14)+1.2*(1-np.exp(-40*T(.14)))))*np.exp(-T(.14)*32),84.15+k*.09,.24,pn,.12); tick(84.15+k*.09,pn,.08); put(bell(m+12,1.6),84.17+k*.09,.10,pn,.5)
bed(84.0,['Bb'],.05,.22,.44,1900,dl=2.4); kicks(84.5,86.5,.5,.55); hats(84.5,86.5,.05)
for i in range(12): put(pluck([74,77,81,84][i%4],.22,.6),84.75+i*.14,.04,.6*np.sin(i*.52),.45)      # luz que dá a volta no anel
# 3. a câmera desce; cinco marcos, uma nota acima a cada ano
put(whoosh(1.0,True,300,6500),86.25,.17,0,.4); put(whoosh(.7,False,300,5000),87.05,.08,0,.4)
bed(86.9,['F','C'],.045,.24,.44,2000,dl=2.); kicks(87.0,90.8,.5,.58); hats(87.0,90.8,.05)
for i,m in enumerate([65,69,72,77,81]): put(bell(m,2.2),87.05+i*.4,.16,-.6+i*.3,.55); put(pluck(m+12,.3,1.),87.05+i*.4,.10,-.6+i*.3,.35); put(boom(29,.9),87.05+i*.4,.14,0,.2)
put(whoosh(.35,True,500,6500),87.85,.09,0,.3); put(pluck(84,.3,.8),88.12,.12,0,.4); put(pluck(89,.35,.8),88.2,.11,.1,.45)   # orçamento passa do previsto
hit(88.68,[65,72,77,81],.7,29); put(bell(86,2.2),89.6,.07,.3,.6)
put(whoosh(.6,True,400,6000),90.75,.09,0,.35)
B=B0+8.5  # daqui em diante, tudo como antes, 8,5 s depois
# ---- 8: Coops, com IA. tempo do filme menos 7 s; cartas são estalos secos com um sopro curto
S=7.0
def flick(t,pan=0.,g=.10,d=.05): put(bp(rg.normal(size=int(d*SR)),1400,7500)*np.exp(-T(d)*(5/d))*np.minimum(1,T(d)/.0015),t,g*3.2,pan,.16)
def land(t,pan=0.,g=.16): put(np.sin(2*np.pi*(92*T(.12)+1.1*(1-np.exp(-40*T(.12)))))*np.exp(-T(.12)*38),t,g*1.5,pan,.12); flick(t,pan,g*.55,.035)
def swish(t,pan=0.,g=.05,d=.32): put(whoosh(d,True,700,5200),t,g,pan,.25)
for i in range(8): swish(65.74+i*.045,-.3+i*.12,.035); flick(66.36+i*.045,-.2+i*.1,.07)
for i in range(8): flick(66.52+i*.036,(-1)**i*.35,.085)                       # embaralhar
for i in range(8): flick(67.02+i*.045,-.1+i*.09,.075); put(pluck([62,65,69,72,74,77,81,84][i],.3,.7),67.02+i*.045,.045,-.1+i*.09,.4)   # leque
put(pad(CH['Dm'],3.5,.5,.6,1500),66.1,.42,0,.45); put(pad(CH['Bb'],2.4,.4,.4,1500),69.3,.42,0,.45); kicks(67,69,1.,.4); kicks(69.9,72.2,.5,.38); hats(70,72,.03)
for j in range(4): put(sub(38,.21),67.25+j*.5,.16)
for j in range(9): put(sub(34,.21),69.95+j*.25,.14*(1 if j%2==0 else .7))
swish(69.3,0,.08,.5); land(69.88,0,.24); put(bell(74,1.6),69.9,.08,0,.5)
PX=[-.6,-.3,.3,.6]
for j in range(4):
    swish(69.66+.14*j,PX[j]*.5,.05); land(70.16+.14*j,PX[j],.15); flick(70.38+.16*j,PX[j],.10); put(pluck([69,72,77,81][j],.4,.8),70.44+.16*j,.10,PX[j],.4); put(bell([69,72,77,81][j],1.3),70.44+.16*j,.05,PX[j],.5)
flick(72.2,0,.16,.03); put(pluck(74,.25,.8),72.22,.12,0,.35)                    # toque no botão
put(whoosh(1.25,True,300,7000),72.2,.17,0,.45)                                  # a leitura cresce
t=T(1.2); put(sum(np.sin(2*np.pi*np.cumsum(f(m+5*(t/1.2)**2))/SR) for m in (62,69,74))*(t/1.2)**1.8*np.minimum(1,(1.2-t)/.04),72.24,.05,0,.6)
for j in range(5): put(pluck([74,77,79,81,86][j],.3,.6),72.42+j*.11,.085,-.6+j*.3,.45); flick(72.42+j*.11,-.6+j*.3,.05)
for j in range(5): swish(72.95+j*.03,-.4+j*.2,.05,.4)
hit(73.46,[65,69,72,77,81],.72,29)                                              # transformação
for j in range(4):
    swish(73.48+.05*j,PX[j]*.6,.05); land(73.97+.05*j,PX[j],.13); flick(74.0+.12*j,PX[j],.10); put(bell([72,77,81,84][j],1.6),74.1+.12*j,.085,PX[j],.5)
bed(73.5,['F'],.03,.18,.42,1700,dl=2.1); kicks(74,75.6,.5,.42)
for j in range(4): swish(75.62+.04*j,.5-.3*j,.05); land(76.12+.05*j,.4-.3*j,.15)
hit(76.3,[62,65,69,74,77,81],1.0,26); bed(76.3,['Dm'],.045,.2,.44,1900,dl=1.65); kicks(76.5,77.9,.5,.55); hats(76.5,77.9,.045)
put(whoosh(1.1,False,300,6000),77.92,.15,0,.45)
for i in range(16): put(pluck([81,77,74,72,69,65,62,57][i//2]+(12 if i%2 else 0),.22,.5),77.95+i*.05,.035,(-1)**i*.5,.5)   # pontos
S=33.0  # daqui em diante, tempo do filme menos 33 s
# ---- 9: Times, o respiro
put(pad([38,45,50,54,57,64],6,1.2,1.5,1000),52,.5,0,.6); put(pad([43,50,57,59,62,66],5.4,1.2,1.4,1200),57,.5,0,.6)
for t0,m in [(52.7,69),(53.4,66),(54.2,62),(55.0,64),(56.4,69),(57.8,74),(59.2,78),(60.0,76),(60.8,74)]: put(bell(m,3),t0,.10,.3*np.sin(t0),.75)
for t0,ch in [(55.7,[50,57,62]),(57.1,[55,59,66]),(58.5,[57,62,69])]:
    put(boom(26,2.),t0,.22,0,.4)
    for k,m in enumerate(ch): put(bell(m+12,3),t0+k*.06,.09,(k-1)*.4,.7)
put(whoosh(1.6,True,200,6000),60.7,.20,0,.5)
# ---- 10: conjunto
hit(62.3,[62,69],.9); bed(62,['Dm','Bb','C'],.055,.25,.42,2000); kicks(63,68); hats(63,68)
for k,t0 in enumerate([64.0,64.5,65.0]): hit(t0,[[69,74],[72,77],[76,81,88]][k],.62)
put(whoosh(1.2,True,300,7000),67.0,.18,0,.4)
# ---- 11: ré maior
hit(68.0,[],.5); put(pad(CH['A'],1.6,.1,.5,1900),68,.42,0,.5)
for i in range(6): put(pluck([57,61,64,69,73,76][i]+12,.5),68.0+i*.25,.07,(-1)**i*.4,.5)
hit(69.5,[62,66,69,74,78,81],1.1); put(pad([38,45,50,57,62,66,69,76],5.5,.1,3.2,1800),69.5,.62,0,.6)
for i in range(16): put(pluck([62,66,69,74,76,78,81,86][i%8]+(0 if i<8 else 0),.6),69.75+i*.25,.06*(1-i/18),(-1)**i*.5,.6)
put(bell(86,3),72.0,.10,.2,.8); put(bell(74,3),72.02,.10,-.2,.8); put(boom(26,3),72.0,.25,0,.4)
# ---- sala e mixagem
L=int(2.4*SR); ir=rg.normal(size=(L,2))*np.exp(-np.arange(L)/SR*2.6)[:,None]; ir[:int(.012*SR)]=0
sz=1<<int(np.ceil(np.log2(N+L))); out=np.zeros((N,2))
for c in range(2):
    i=lp(ir[:,c],4200); i/=np.sqrt((i**2).sum()); w=np.fft.irfft(np.fft.rfft(wet[:,c],sz)*np.fft.rfft(i,sz),sz)[:N]
    out[:,c]=dry[:,c]*(.35+.65*duck)+w*.75*(.5+.5*duck)
fr=T(DUR); out*=np.minimum(1,fr/.05)[:,None]*np.minimum(1,(DUR-fr)/1.3)[:,None]**1.0
for c in range(2): # corta abaixo de 28 Hz
    X=np.fft.rfft(out[:,c]); q=np.fft.rfftfreq(N,1/SR); out[:,c]=np.fft.irfft(X*(q**4/(q**4+28**4))**.5,N)
out=np.tanh(out/np.abs(out).max()*1.9)*.8
with wave.open(sys.argv[1] if len(sys.argv)>1 else 'trilha.wav','wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype('<i2').tobytes())
