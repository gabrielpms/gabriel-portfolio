/* Todos os textos do filme. ?lang=en troca o idioma. */
const TXT={
pt:{
 s1:["Todo produto que cresce","fica complexo."],
 s2:["Complexidade vira","valor."],name:"Gabriel Pinheiro",
 s3:["Muita gente","tentando entrar.","Pouca gente","chegando."],r3:"FLUTTER · CADASTRO E ACESSO",
 n3:[["−83%","nos chamados de atendimento"],["+46%","primeiros depósitos"],["+37%","cadastros finalizados"]],
 s4:["10 milhões de usuários.","Cinco frentes.","Um só produto."],r4:"SANTANDER WAY · FINTECH",
 n4:["+30%","de transações dos clientes que usam\no app, frente ao restante da base"],
 s5:["Do vinho para iniciados","ao novo consumidor."],r5:"WINE · E-COMMERCE",
 n5:["R$ 1 milhão","por mês de receita adicionada\npela recomendação"],c5:k=>k<1?"R$ "+Math.max(1,Math.floor(k*999))+" mil":"R$ 1 milhão",
 sg:["Da venda de leads","ao marketplace de serviços."],rg:"GETNINJAS · MARKETPLACE",mg:["Anúncio","Negociação","Pagamento","Realização"],
 neg:{rot:"SIMULAÇÃO DA NEGOCIAÇÃO",m:["Quero pintar meu portão.","Faço por R$ 480, em 2 dias.","Com a tinta inclusa?"],t:"Proposta ajustada",r:["Serviço","Tinta","Total"],cur:"R$ ",b:["Aprovar","Valor aprovado"],who:["Cliente","Profissional","Agente GetNinjas"]},
 ng:[["100+","categorias em uma\njornada modular"],["15%","de ROI estimado\nem 2 anos"]],
 s6:["Às vezes, o valor","ainda não existe."],r6a:"VOLKSWAGEN · MOBILIDADE",r6b:"BANCO BV · FINANCIAMENTO DE VEÍCULOS",
 n6:[["91","jobs to be done\nmapeados"],["55","funcionalidades para\no carro de 2027"]],
 b6:["5 anos","de visão aprovada, com orçamento\nacima do previsto"],
 s7:["Nada disso se faz sozinho.","Eu construo junto com os times."],
 g7:[{r:"AVANADE",n:[["12","designers\ncom PDI"],["~0%","de turnover"]]},{r:"INVOLVES",n:[["0 → 1","área de design\ndo 0 ao 1"]]},{r:"FLUTTER",n:[["4,18","de 5 em satisfação\ndo time"]]}],
 n8:[["40+","iniciativas"],["10+","setores"],["50+","pessoas mentoradas"]],
 r8:["FLUTTER","SANTANDER WAY","WINE","GETNINJAS","TIMES","BANCO BV","VOLKSWAGEN"],
 s9:["Complexidade real.","Agora, as histórias."],
 c9:[["Liderança estratégica","e hands-on."],["Estratégia e fundação","de time."],["Comunidade e","experimentação."]]
},
en:{
 s1:["Every product that grows","gets complex."],
 s2:["Complexity becomes","value."],name:"Gabriel Pinheiro",
 s3:["Lots of people","trying to get in.","Few","making it."],r3:"FLUTTER · SIGN-UP AND ACCESS",
 n3:[["−83%","in support calls"],["+46%","first deposits"],["+37%","completed sign-ups"]],
 s4:["10 million users.","Five fronts.","One product."],r4:"SANTANDER WAY · FINTECH",
 n4:["+30%","in transactions from customers who use\nthe app, compared with the rest of the base"],
 s5:["From wine for insiders","to a new consumer."],r5:"WINE · E-COMMERCE",
 n5:["R$1 million","a month in revenue added\nby recommendations"],c5:k=>k<1?"R$"+Math.max(1,Math.floor(k*999))+"k":"R$1 million",
 sg:["From selling leads","to a services marketplace."],rg:"GETNINJAS · MARKETPLACE",mg:["Listing","Negotiation","Payment","Delivery"],
 neg:{rot:"SIMULATED NEGOTIATION",m:["I want my gate painted.","I can do it for R$480, in 2 days.","Paint included?"],t:"Updated quote",r:["Service","Paint","Total"],cur:"R$",b:["Approve","Price approved"],who:["Client","Professional","GetNinjas agent"]},
 ng:[["100+","categories in one\nmodular journey"],["15%","estimated ROI\nover 2 years"]],
 s6:["Sometimes the value","doesn't exist yet."],r6a:"VOLKSWAGEN · MOBILITY",r6b:"BANCO BV · VEHICLE FINANCING",
 n6:[["91","jobs to be done\nmapped"],["55","features for\nthe 2027 car"]],
 b6:["5-year","vision approved, with a higher\nbudget than planned"],
 s7:["None of this happens alone.","I build together with the teams."],
 g7:[{r:"AVANADE",n:[["12","designers with\ndevelopment plans"],["~0%","turnover"]]},{r:"INVOLVES",n:[["0 → 1","design function\nfrom 0 to 1"]]},{r:"FLUTTER",n:[["4.18","out of 5 in\nteam satisfaction"]]}],
 n8:[["40+","initiatives"],["10+","industries"],["50+","people mentored"]],
 r8:["FLUTTER","SANTANDER WAY","WINE","GETNINJAS","TEAMS","BANCO BV","VOLKSWAGEN"],
 s9:["Real complexity.","Now, the stories."],
 c9:[["Strategic, hands-on","leadership."],["Strategy and team","foundation."],["Community and","experimentation."]]
}};
const LANG=new URLSearchParams(location.search).get("lang")==="en"?"en":"pt";
const D=TXT[LANG];
