(()=>{
 const q=s=>document.querySelector(s);
 const skills=[
 [
  "Vídeo e animação",
  [
   [
    "Edição",
    "Adobe Premiere Pro e Sony Vegas"
   ],
   [
    "Animação e efeitos",
    "Adobe After Effects, Photoshop e Illustrator"
   ],
   [
    "Áudio",
    "Adobe Audition"
   ],
   [
    "Legendas animadas",
    "<strong>Cadência</strong> (aplicativo que criei para gerar e sincronizar legendas automaticamente)"
   ],
   [
    "Exportação e compressão",
    "Adobe Media Encoder, FFmpeg e HandBrake"
   ]
  ],
  "Já tive quinze segundos para anunciar dois shows na TV. Em outra montagem, precisei dar tempo para uma família contar quinze anos de história. Começo ouvindo o que tenho em mãos. Daí vêm os cortes, a trilha e as animações.",
  100
 ],
 [
  "Marketing e redes sociais",
  [
   [
    "Pautas e calendário",
    "Ferramentas de IA e de produtividade"
   ],
   [
    "Peças e vídeos",
    "Photoshop, Illustrator, CorelDRAW e Premiere Pro"
   ],
   [
    "Relatórios",
    "Excel e PowerPoint"
   ]
  ],
  "Muitas das minhas pautas nascem de uma conversa com o pessoal de vendas. O que ainda deixa o cliente em dúvida na hora de fechar um pedido? Planejo as publicações a partir dessas dúvidas e acompanho os comentários e os contatos que elas geram.",
  90
 ],
 [
  "Fotografia e tratamento",
  [
   [
    "Cor e iluminação",
    "Adobe Lightroom"
   ],
   [
    "Retoque e composição",
    "Adobe Photoshop"
   ]
  ],
  "O reflexo do metal pode esconder a cor de uma pedra. Na hora de fotografar, mudo o ângulo até conseguir ver o desenho da joia. No tratamento, confiro se a cor na foto é fiel à da peça.",
  80
 ],
 [
  "Sites, aplicações e automação",
  [
   [
    "Interfaces",
    "HTML, CSS e JavaScript"
   ],
   [
    "Aplicações",
    "Node.js, Canvas e FFmpeg"
   ],
   [
    "Automação e programação",
    "ChatGPT e Codex"
   ]
  ],
  "Desenvolvo sites em que o cliente pode escolher produtos e pedir uma cotação. Para quem trabalha nos bastidores, crio aplicações que automatizam a montagem de catálogos e a seleção de notícias para a equipe revisar e publicar.",
  70
 ],
 [
  "Inteligência artificial (IA)",
  [
   [
    "Pesquisa e roteiros",
    "ChatGPT e Claude"
   ],
   [
    "Criação visual com IA",
    "Google Flow e Dreamina"
   ],
   [
    "Programação",
    "Codex"
   ],
   [
    "Transcrição e legendas",
    "Cadência, Whisper e FFmpeg"
   ]
  ],
  "Onde termina uma legenda quando alguém faz uma pausa no meio da frase? Criei o Cadência para trabalhar com o ritmo de quem fala. O aplicativo usa o Whisper para transcrever o áudio, divide as frases pelas pausas e destaca cada palavra na hora certa. Reviso o texto e levo as legendas animadas para o Premiere. Também uso IA para pesquisar, escrever roteiros e programar.",
  60
 ],
 [
  "Design gráfico",
  [
   [
    "Identidade e vetores",
    "Adobe Illustrator e CorelDRAW"
   ],
   [
    "Imagens e composição",
    "Adobe Photoshop"
   ],
   [
    "Diagramação",
    "Adobe InDesign"
   ]
  ],
  "Num cartaz de oferta, o preço precisa aparecer de longe. Num catálogo, quem compra pode estar procurando só o código do produto. Escolho o tamanho das letras e o lugar de cada informação pensando em como a peça vai ser usada.",
  50
 ],
 [
  "Gestão e produtividade",
  [
   [
    "Organização e indicadores",
    "Windows e Microsoft Excel"
   ],
   [
    "Documentos e apresentações",
    "Microsoft Word e PowerPoint"
   ]
  ],
  "Quando uma campanha envolve criação e vendas, combino com a equipe quem confere a oferta, quem aprova a arte e quando a peça vai ao ar. Também preparo treinamentos e acompanho as metas com o time.",
  40
 ]
];
 const list=q('#skills-list');
 skills.forEach(([area,tools,text,width],i)=>{
  const box=document.createElement('details');
  box.name='areas';box.style.setProperty('--len',width+'%');box.style.setProperty('--i',i);
  box.innerHTML='<summary><span>'+area+'</span><i aria-hidden="true"></i><span class="track" aria-hidden="true"></span></summary><div><p>'+text+'</p><dl class="tools">'+tools.map(([role,software])=>'<div><dt>'+role+'</dt><dd>'+software+'</dd></div>').join('')+'</dl></div>';
  box.open=false;
  box.addEventListener('toggle',()=>{
   if(box.open)for(const item of list.children)if(item!==box)item.open=false;
  });
  list.append(box);
 });
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const paths=[...list.querySelectorAll('.track')].map((target,i)=>{
  const level=parseFloat(target.closest('details').style.getPropertyValue('--len'))/10;
  const id='trail'+i;
  target.innerHTML='<svg class="route" aria-hidden="true"><defs><linearGradient id="'+id+'"><stop stop-color="#a8d334" stop-opacity=".3"/><stop offset=".36" stop-color="#cff84b"/><stop offset="1" stop-color="#e6ff98"/></linearGradient></defs><path class="tail aura"/><path class="tail core" stroke="url(#'+id+')"/><path class="travel-light"/><g class="dust"></g><g class="capsule"><use class="engine" href="#plume"/><use href="#mini"/></g></svg>';
  const svg=target.firstChild;
  return {target,i,level,svg,trail:svg.querySelector('.core'),aura:svg.querySelector('.aura'),spark:svg.querySelector('.travel-light'),dust:svg.querySelector('.dust'),ship:svg.querySelector('.capsule'),engine:svg.querySelector('.engine')};
 });
 let frame=0,clock=0,previous=0,visible=false,launched=false;
 function measure(p){
  const width=p.target.clientWidth,height=p.target.clientHeight;
  if(!width)return;
  p.svg.setAttribute('viewBox','0 0 '+width+' '+height);
  p.scale=width<410?.31:.39;
  p.span=Math.max(38,width*(.97-(10-p.level)*.026)-p.scale*112-12);
  p.steps=Math.max(2,Math.round(width/(width<410?102:175)))*2-1;
  p.amp=Math.min(height*.195,p.span/(p.steps+1)*.21);
  p.mid=height/2;
  p.dust.replaceChildren();
  for(let j=0;j<p.steps+1;j++){
   const dot=document.createElementNS('http://www.w3.org/2000/svg','circle');
   dot.setAttribute('r',j%3===0?'1.7':'1.1');p.dust.append(dot);
  }
 }
 function render(p,time,still){
  if(!p.span)return;
  const t=still?1:Math.max(0,Math.min(1,(time-120*p.i)/(1350+700*(p.level/10))));
  const progress=1-(1-t)**1.8;
  const phase=still?0:time*.00225+p.i*.72;
  const phaseShift=still?0:Math.sin(phase*.7)*.36;
  const amp=p.amp*(still?1:.9+.13*Math.cos(phase));
  const y=u=>p.mid-(u-.5)*3+amp*Math.cos(Math.PI*p.steps*u+phaseShift)+
    (still?0:Math.sin(phase+u*6)*2.45+Math.sin(phase*1.46+u*12)*1.55);
  const x=u=>10+u*p.span;
  const slope=u=>(y(u+.0005)-y(u-.0005))/(.001*p.span);
  // Cubic segments share the same tangent as the rocket at the front of the trail.
  const intervals=p.steps*2;
  let prev=0,py=y(0),m=slope(0),line='M10 '+py.toFixed(2);
  for(let k=1;k<=intervals&&prev<progress;k++){
   const u=Math.min(progress,k/intervals),dx=(x(u)-x(prev))/3;
   const yy=y(u),mm=slope(u);
   line+=' C'+(x(prev)+dx).toFixed(2)+' '+(py+m*dx).toFixed(2)+' '+(x(u)-dx).toFixed(2)+' '+(yy-mm*dx).toFixed(2)+' '+x(u).toFixed(2)+' '+yy.toFixed(2);
   prev=u;py=yy;m=mm;
  }
  for(const el of [p.trail,p.aura,p.spark])el.setAttribute('d',line);
  p.spark.style.strokeDashoffset=String(-time*.067+p.i*45);
  const angle=Math.atan(slope(progress))*180/Math.PI;
  const size=p.scale*Math.min(1,.32+5*t);
  p.ship.setAttribute('transform','translate('+x(progress)+' '+y(progress)+') rotate('+angle+') scale('+size+') translate(51 0)');
  p.ship.style.opacity=Math.min(1,t*10);
  const power=still?1:1.02+.18*Math.sin(time*.015+p.i)+.07*Math.cos(time*.024);
  p.engine.setAttribute('transform','translate(-40 0) scale('+power+' '+(1.4-power*.4)+') translate(40 0)');
  let j=0;
  for(const dot of p.dust.children){
   const u=(j+.42+(still?0:.26*Math.sin(phase+j)))/(p.steps+1);
   dot.setAttribute('cx',x(u));
   dot.setAttribute('cy',y(u)+(j%2?-1:1)*(7+1.9*Math.cos(phase+j)));
   dot.style.opacity=u>=progress?0:still?.55:.48+.33*Math.sin(phase*1.53+j*2);
   j++;
  }
 }
 function paintFlight(){for(const p of paths)render(p,clock,reduce.matches||!launched)}
 function tick(now){
  if(!previous||now-previous>=30){
   if(previous)clock+=Math.min(70,now-previous);
   previous=now;paintFlight();
  }
  if(clock<4400)frame=requestAnimationFrame(tick);
 }
 function syncFlight(){
  cancelAnimationFrame(frame);previous=0;
  if(reduce.matches){paintFlight();return}
  if(!visible||document.hidden)return;
  if(!launched){clock=0;launched=true}
  if(clock<4400)frame=requestAnimationFrame(tick);
 }
 paths.forEach(measure);paintFlight();
 const resize=new ResizeObserver(entries=>{
  for(const e of entries){const p=paths.find(x=>x.target===e.target);if(p)measure(p)}
  paintFlight();
 });
 paths.forEach(p=>resize.observe(p.target));
 if('IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(!visible)launched=false;syncFlight()}).observe(list);
 }else{visible=true;syncFlight()}
 document.addEventListener('visibilitychange',syncFlight);
 reduce.addEventListener('change',syncFlight);

 const metrics=q('#trajetoria dl');
 const counters=[...metrics.querySelectorAll('dd')].map(dd=>{
  const label=dd.querySelector('.metric-value');
  const target=Number(dd.dataset.count);
  return {label,target,final:label.textContent};
 });
 let counting;
 function settle(){
  cancelAnimationFrame(counting);
  metrics.classList.remove('counting');
  for(const c of counters)c.label.textContent=c.final;
 }
 function runNumbers(){
  settle();
  if(reduce.matches||document.hidden)return;
  void metrics.offsetWidth;
  metrics.classList.add('counting');
  const start=performance.now();
  function update(now){
   const elapsed=now-start;
   counters.forEach(({target,label,final},i)=>{
    const t=Math.min(1,Math.max(0,(elapsed-i*100)/1400));
    const v=target*(1-Math.pow(1-t,2.1));
    const text=t===1?final:target===30000?String(Math.floor(v/1000)):
     target>=1000?(Math.floor(v/100)/10).toFixed(1).replace('.',','):String(Math.floor(v));
    if(text!==label.textContent)label.textContent=text;
   });
   if(elapsed<2050)counting=requestAnimationFrame(update);
   else settle();
  }
  update(start);
 }
 reduce.addEventListener('change',settle);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)settle()});
 if('IntersectionObserver' in window){
  const ob=new IntersectionObserver(entries=>entries.forEach(e=>{
   if(e.intersectionRatio<.22)return;
   ob.unobserve(e.target);
   runNumbers();
  }),{threshold:.22});
  ob.observe(metrics);
 }
 const menu=q('#menuToggle'),nav=q('#nav');
 function setMenu(active){menu.setAttribute('aria-expanded',String(active));nav.classList.toggle('shown',active)}
 menu.onclick=()=>setMenu(!nav.classList.contains('shown'));
 document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('shown')){setMenu(false);menu.focus()}});
 const contact=q('#contactForm'),msg=q('#message');
 function validate(){msg.setCustomValidity(msg.value&&!msg.value.trim()?'Escreva uma mensagem para o Alex.':'')}
 msg.addEventListener('input',validate);
 contact.addEventListener('submit',e=>{validate();if(!contact.reportValidity())e.preventDefault()});
 contact.addEventListener('formdata',e=>{
  e.formData.set('text','Olá, Alex! Meu nome é '+q('#person').value.trim()+'.\nAssunto: '+q('#interest').value+'\n\n'+msg.value.trim());
 });
})();
