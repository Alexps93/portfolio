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
    "Exportação e compressão",
    "Adobe Media Encoder, FFmpeg e HandBrake"
   ]
  ],
  "video"
 ],
 [
  "Marketing e redes sociais",
  [
   [
    "Pautas e calendário",
    "ChatGPT, Claude, Word e Excel"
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
  "social"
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
  "photo"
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
  "design"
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
  "tasks"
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
  "ai"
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
  "web"
 ]
];
 const list=q('#skills-list');
 const reduce=reduceMotion;
 const icons={
  video:'<path d="M6 18h36v20a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3Z"/><g class="clapper"><path d="M6 18 4.5 11 39 4l1.5 7Z"/><path class="light" d="m11 16 3.5-7m7 5 3.5-7m7 5 3.5-7"/></g><path class="playmark solid" d="M20 24v11l10-5.5Z"/>',
  social:'<g class="horn"><path d="M14 15h-4a6 6 0 0 0-6 6v2a6 6 0 0 0 6 6h4l17 8V7Z"/><path d="M14 15v14M9 29l4 12h6l-4-11"/></g><path class="sound light" d="M36 17q4 5 0 10"/><path class="sound light" d="M41 12q7 10 0 20"/>',
  photo:'<path d="M8 14h7l3-6h12l3 6h7a4 4 0 0 1 4 4v17a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4Z"/><circle cx="24" cy="26" r="9.6"/><circle class="lens light" cx="24" cy="26" r="5"/><path class="light" d="M36 19h2"/><path class="flash light" d="M39 3v8m-4-4h8"/>',
  web:'<rect x="4" y="7" width="40" height="33" rx="4"/><path d="M4 16h40M10 11.5h.1m5 0h.1"/><g class="brackets"><path class="light" d="m16 23-6 5 6 5m16-10 6 5-6 5"/></g><path class="slash" d="m26 21-4 14"/>',
  ai:'<g class="mind"><path d="M17 9a6 6 0 0 0-6 6 7 7 0 0 0-4 11 7 7 0 0 0 4 10 7 7 0 0 0 13 1V11a4 4 0 0 0-7-2ZM7 26q4-3 8 0m-4 10q1-5 6-5M11 15q0 5 6 5m7 5h6l4 5h5M24 16h7m-7 18h6l4 5h4"/><circle cx="41" cy="30" r="2"/><circle cx="40" cy="39" r="2"/></g><path class="twinkle solid" d="M37 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9Z"/>',
  design:'<path class="curve" pathLength="1" d="M6 34C6 7 42 7 42 34"/><g class="handles light"><path d="M7 14h14m6 0h14"/><circle cx="6" cy="14" r="2"/><circle cx="42" cy="14" r="2"/><path class="solid" d="M21 11h6v6h-6z"/></g><rect x="3" y="33" width="6" height="6" rx="1"/><rect x="39" y="33" width="6" height="6" rx="1"/><path class="pen light" d="m24 22-7 12 3 7h8l3-7-7-12v10m-4 5h8"/>',
  tasks:'<rect x="8" y="8" width="32" height="35" rx="4"/><rect x="17" y="4" width="14" height="9" rx="3" fill="var(--dark)"/><path d="M26 22h8m-8 10h8"/><path class="check light" pathLength="1" d="m14 21 3 3 5-6"/><path class="check light" pathLength="1" d="m14 31 3 3 5-6"/>'
 };
 // Uma vez ao entrar em cena. As interações repetem só o gesto da área escolhida.
 function animateIcon(svg,delay=0){
  if(reduce.matches||!svg.animate)return;
  const play=(selector,frames,duration=850,offset=0,step=0)=>{
   svg.querySelectorAll(selector).forEach((part,n)=>{
    part.getAnimations().forEach(animation=>animation.cancel());
    part.animate(frames,{duration,delay:delay+offset+n*step,easing:'ease-in-out'});
   });
  };
  const draw={strokeDashoffset:[1,0]};
  switch(svg.dataset.icon){
   case 'video':
    play('.clapper',{transform:['rotate(0)','rotate(-14deg)','rotate(11deg)','rotate(0)']},800);
    play('.playmark',{transform:['scale(1)','scale(.55)','scale(1.22)','scale(1)']},670,230);break;
   case 'social':
    play('.horn',{transform:['rotate(0)','rotate(-9deg)','rotate(3deg)','rotate(0)']});
    play('.sound',{opacity:[1,0,1,1],transform:['translateX(0)','translateX(-3px)','translateX(2px)','translateX(0)']},650,60,150);break;
   case 'photo':
    play('.lens',{transform:['scale(1)','scale(.2)','scale(1.28)','scale(1)']},740);
    play('.flash',{transform:['scale(1)','scale(.25)','scale(1.45)','scale(1)']},620,120);break;
   case 'web':
    play('.brackets',{transform:['scaleX(1)','scaleX(.55)','scaleX(1.12)','scaleX(1)']});
    play('.slash',{opacity:[1,0,0,1],transform:['translateY(0)','translateY(4px)','translateY(-4px)','translateY(0)']});break;
   case 'ai':
    play('.mind',{opacity:[1,.48,1]},800);
    play('.twinkle',{transform:['rotate(0) scale(1)','rotate(70deg) scale(.5)','rotate(135deg) scale(1.2)','rotate(180deg) scale(1)']},1000);break;
   case 'design':
    play('.curve',draw,950);
    play('.handles',{transform:['rotate(0)','rotate(-14deg)','rotate(0)']},950);
    play('.pen',{transform:['translateY(0)','translateY(-4px)','translateY(0)']},950);break;
   case 'tasks':play('.check',draw,520,0,260);break;
  }
 }
 const entrance='IntersectionObserver' in window?new IntersectionObserver(entries=>{
  entries.forEach(({target,isIntersecting},i)=>{
   if(!isIntersecting)return;
   animateIcon(target,Math.min(4,i)*55+110);
   entrance.unobserve(target);
  });
 },{threshold:.65}):null;
 skills.forEach(([area,tools,icon])=>{
  const box=document.createElement('details');
  box.name='areas';
  box.innerHTML='<summary><svg class="skill-icon" data-icon="'+icon+'" viewBox="0 0 48 48" aria-hidden="true" focusable="false">'+icons[icon]+'</svg><span>'+area+'</span><i aria-hidden="true"></i></summary><div><dl class="tools">'+tools.map(([role,software])=>'<div><dt>'+role+'</dt><dd>'+software+'</dd></div>').join('')+'</dl></div>';
  const summary=box.querySelector('summary'),svg=summary.querySelector('svg');
  const replay=()=>animateIcon(svg);
  summary.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')replay()});
  summary.addEventListener('focus',()=>{if(summary.matches(':focus-visible'))replay()});
  box.addEventListener('toggle',()=>{
   if(!box.open)return;
   for(const item of list.children)if(item!==box)item.open=false;
   replay();
  });
  list.append(box);
  entrance?.observe(svg);
 });
 reduce.addEventListener('change',()=>{
  if(reduce.matches)list.getAnimations({subtree:true}).forEach(animation=>animation.cancel());
 });

 // As fileiras acompanham a página no eixo vertical e os cartões no horizontal.
 const sections=document.querySelectorAll([
  '.metrics-heading','#trajetoria dl','#projetos>.label','#videos .wrap>.label',
  '.title h2','.selection-intro','#filters','#projectNav','.filmNav','#moreProjects',
  '#grid','#reels','.archiveHead','.archive .card','.bio .label','#bio-title','.bio p',
  '.mission .label','#skills-title','#skills-list details','#exp-title','#experiencias .block>p',
  '.career>div','#formacao h3','#formacao dl>div','.contactBox .label','.contactBox h2',
  '.contactBox p','.direct','#contactForm','.base'
 ].join(','));
 sections.forEach(el=>el.classList.add('flow'));
 // Alternativa para navegadores sem animação vinculada à rolagem.
 if(!CSS.supports('animation-timeline: view(block)')&&'IntersectionObserver' in window){
  const edges=new IntersectionObserver(entries=>{
   for(const e of entries){
    const above=e.boundingClientRect.bottom<=e.rootBounds?.top;
    e.target.classList.toggle('before-view',!e.isIntersecting&&above);
    e.target.classList.toggle('after-view',!e.isIntersecting&&!above);
   }
  },{rootMargin:'-16px 0px'});
  sections.forEach(el=>edges.observe(el));
 }

 // O selo e o olhar ficam ativos apenas enquanto estão na tela.
 const sketch=q('.bio-sketch'),about=q('#sobre'),gaze=q('.gaze');
 if('IntersectionObserver' in window){
  const visible=new IntersectionObserver(entries=>{
   for(const {target,isIntersecting,intersectionRatio} of entries){
    if(isIntersecting&&target===sketch&&intersectionRatio<.28)continue;
    target.classList.toggle('in-view',isIntersecting);
    if(target===sketch&&!isIntersecting)resetEye();
   }
  },{threshold:[0,.28]});
  sketch.classList.add('tracked');
  visible.observe(sketch);
  visible.observe(q('.seal'));
 }
 let tracking=0;
 function resetEye(){
  cancelAnimationFrame(tracking);
  tracking=0;
  gaze.style.removeProperty('transform');
 }
 about.addEventListener('pointermove',event=>{
  if(event.pointerType!=='mouse'||reduce.matches||!sketch.classList.contains('in-view')||tracking)return;
  tracking=requestAnimationFrame(()=>{
   tracking=0;
   const matrix=sketch.getScreenCTM();
   if(!matrix)return;
   const pos=new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());
   const x=pos.x-68,y=pos.y-61;
   const angle=Math.atan2(y,x)+Math.PI/15;
   const distance=Math.min(8,Math.hypot(x,y)/5);
   gaze.style.transform='translate('+(Math.cos(angle)*distance-7)+'px,'+(Math.sin(angle)*distance+2)+'px)';
  });
 },{passive:true});
 about.addEventListener('pointerleave',resetEye);
 reduce.addEventListener('change',resetEye);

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
  metrics.classList.add('counting');
  const start=performance.now();
  function update(now){
   const elapsed=now-start;
   counters.forEach(({target,label,final},i)=>{
    const t=Math.min(1,Math.max(0,(elapsed-i*100)/1400));
    const v=target*(1-Math.pow(1-t,2.1));
    const text=t===1?final:target===30000?String(Math.floor(v/1000)):
     target===1500?(Math.floor(v/100)/10).toFixed(1).replace('.',','):String(Math.floor(v));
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
   if(!e.isIntersecting){if(counting){settle();ob.disconnect()}return}
   if(e.intersectionRatio>=.22&&!counting)runNumbers();
  }),{threshold:[0,.22]});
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
