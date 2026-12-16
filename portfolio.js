const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s);
const arrow='<svg aria-hidden="true"><use href="#arr"/></svg>',image=(id,small=false)=>'assets/'+(small?'p':'')+id+'.webp';
const dialog=$('#case'),full=$('#full');
// A galeria só pede as capas quando se aproxima da tela. Dentro dela,
// o navegador continua escolhendo a resolução e o próximo lote horizontal.
const coverLoader='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(!isIntersecting)continue;
  coverLoader.unobserve(target);
  for(const img of target.querySelectorAll('img[data-src]')){
   if(img.dataset.srcset)img.srcset=img.dataset.srcset;
   img.src=img.dataset.src;
   img.removeAttribute('data-srcset');
   img.removeAttribute('data-src');
  }
 }
},{rootMargin:'320px 0px'}):null;
const coverSrc=coverLoader?'data-src':'src';
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
let index=0,frame=0,startX,startY;
function button(label,html,fn){
 const b=document.createElement('button');if(label)b.setAttribute('aria-label',label);b.innerHTML=html;b.onclick=fn;return b;
}
// A navegação comum mantém o modal. O link também funciona em outra aba.
function workLink(href,label,html,open){
 const a=document.createElement('a');
 a.href=href;
 if(label)a.setAttribute('aria-label',label);
 a.innerHTML=html;
 a.onclick=e=>{
  if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();open();
 };
 a.onkeydown=e=>{if(e.key===' '){e.preventDefault();a.click()}};
 return a;
}
function permalink(href,label){
 const a=document.createElement('a');a.href=href;a.textContent=label+' ↗';
 a.className='permalink';return a;
}
function paint(n){
 const [brand,,,,,,imgs,alts]=projects[index];
 frame=(n+imgs.length)%imgs.length;
 for(let img of [$('#slide'),$('#full img')]){
  if(img=== $('#full img')&&!full.open)continue;
  img.src=image(imgs[frame]);img.alt=brand+' — '+alts[frame];
 }
 $('#case .controls').hidden=imgs.length===1;$('#thumbs').hidden=imgs.length===1;$('#full .prev').hidden=$('#full .next').hidden=imgs.length===1;
 $('#desc').textContent=alts[frame]+'. Imagem ';$('#num').textContent=(frame+1)+' de '+imgs.length;
 all('#thumbs button').forEach((b,j)=>b.setAttribute('aria-pressed',j===frame));
}
function show(i,n=0){
 index=i;const [brand,category,,title,desc,more,imgs,alts,,url]=projects[i];
 $('#area').textContent=category;$('#cliente').textContent=brand;
 $('#case .story h3').textContent=title;$('#case .story p').textContent=desc;$('#case .story p+p').textContent=more;
 $('#visit').hidden=!url;if(url)$('#visit').href=url;else $('#visit').removeAttribute('href');
 $('#thumbs').replaceChildren(...imgs.map((id,j)=>{
  const thumb=miniWidths[id]?'assets/mini/'+id+'.webp':image(id,true);
  return button(alts[j],'<img fetchpriority="low" src="'+thumb+'" alt="">',()=>paint(j));
 }));
 $('#case .story p+p').hidden=!more;
 buildLinks(i);
 paint(n);if(!dialog.open)dialog.showModal();
 window.portfolioMetric?.('view_project',{project_name:brand,project_type:category});
 dialog.scrollTop=0;
}
$('#large').onclick=()=>{full.showModal();paint(frame)};
for(let d of [dialog,full]){
 d.querySelector('.cross').onclick=()=>d.close();
 d.querySelector('.next').onclick=()=>paint(frame+1);d.querySelector('.prev').onclick=()=>paint(frame-1);
 d.addEventListener('click',e=>{if(e.target===d)d.close()});
 d.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.stopPropagation();paint(frame+(e.key==='ArrowRight'?1:-1))}};
 d.ontouchstart=e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY};
 d.ontouchend=e=>{let delta=startX-e.changedTouches[0].clientX;if(Math.abs(delta)>60&&Math.abs(startY-e.changedTouches[0].clientY)<48)paint(frame+Math.sign(delta))};
}
const miniWidths={12:560,'exc-goiania':560,112:560,'sa-ovo':560,'vida-servicos':560};
function previewImage(id,sizes){
 const src=image(id,true);
 const responsive=miniWidths[id]?' sizes="'+sizes+'" '+coverSrc+'set="assets/mini/'+id+'.webp 280w, '+src+' '+miniWidths[id]+'w"':'';
 return '<img alt="" loading="lazy" decoding="async"'+responsive+' '+coverSrc+'="'+src+'">';
}
// Os números de projeto mantêm a associação com as galerias originais.
const cases=[
 {id:0, cover:0, ratio:.8, sub:'Receitas em vídeo, animação e campanhas', site:3},
 {id:1, cover:4, start:0, ratio:.8, sub:'Site e conteúdo para redes sociais', site:2},
 {id:6, cover:0, ratio:1, sub:'Filmes de degustação e direção de arte'},
 {id:10, cover:0, ratio:1, sub:'Campanhas de saúde e identidade visual'},
 {id:4, cover:0, ratio:.8, sub:'Entrevistas, fotografia e campanhas de varejo'}
];
function card(i,feature=null,compact=false){
 const [name,sub,,,,,imgs,,tone]=projects[i];
 const cover=feature?.cover??0,id=imgs[cover];
 const sizes=feature?'(max-width: 760px) 214px, '+(feature.ratio===1?'min(19vw, 320px)':'min(15vw, 260px)'):compact?'(max-width: 580px) 44vw, 90px':'(max-width: 760px) 80vw, 30vw';
 const art=previewImage(id,sizes);
 const caption='<b>'+name+'</b>'+(feature?'':'<small>'+sub+'</small>')+'<i>'+arrow+'</i>';
 const b=workLink(routes.projects[i],name+' — '+(feature?.sub||sub),'<span class="art">'+art+'</span><span class="info">'+caption+'</span>',()=>show(i,feature?.start??cover));
 b.className='card '+(feature?'feature':compact?'compact':'web');
 b.dataset.project=i;
 b.style.setProperty('--tone',tone);
 if(feature)b.style.setProperty('--ratio',feature.ratio);
 return b;
}
const grid=$('#grid'),projectNav=$('#projectNav');
const [backProject,forwardProject]=projectNav.children;
function projectControls(){
 const remaining=grid.scrollWidth-grid.clientWidth;
 const hidden=remaining<=1,atStart=grid.scrollLeft<=1,atEnd=grid.scrollLeft>=remaining-1;
 if(projectNav.hidden!==hidden)projectNav.hidden=hidden;
 if(backProject.disabled!==atStart)backProject.disabled=atStart;
 if(forwardProject.disabled!==atEnd)forwardProject.disabled=atEnd;
}
function scrollProjects(direction){
 const left=grid.getBoundingClientRect().left;
 const steps=Array.from(grid.children,el=>el.getBoundingClientRect().left-left);
 if(direction<0)steps.reverse();
 const step=steps.find(x=>x*direction>2);
 if(step!=null)grid.scrollBy({left:step});
}
backProject.onclick=()=>scrollProjects(-1);
forwardProject.onclick=()=>scrollProjects(1);
grid.addEventListener('scroll',projectControls,{passive:true});
new ResizeObserver(projectControls).observe(grid);
const moreProjects=$('#moreProjects'),galleries=$('#galerias');
function expandProjects(open){
 galleries.hidden=!open;
 moreProjects.setAttribute('aria-expanded',String(open));
 const label=open?'Ver menos projetos':'Ver mais projetos';
 moreProjects.setAttribute('aria-label',label);
 moreProjects.querySelector('span').textContent=label;
 if(!open&&location.hash==='#galerias')history.replaceState(null,'','#projetos');
}
moreProjects.onclick=()=>{
 expandProjects(galleries.hidden);
 if(!galleries.hidden && galleries.getBoundingClientRect().top>innerHeight*.65){
  galleries.scrollIntoView({block:'start'});
 }
};
function caseGrid(type){
 moreProjects.hidden=type!=='Todos';
 if(!galleries.hidden)expandProjects(false);
 all('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===type));
 const cards=type==='Sites'?[1,2,3].map(i=>card(i)):
  cases.filter(c=>type==='Todos'||projects[c.id][2]===type).map(c=>card(c.id,c));
 const filtering=grid.childElementCount>0;
 grid.replaceChildren(...cards);
 if(filtering&&!reduceMotion.matches){
  cards.forEach((item,i)=>item.animate?.([{opacity:0,scale:'.97'},{opacity:1,scale:'1'}],
   {duration:270,delay:i*35,fill:'backwards',easing:'ease-out'}));
 }
 coverLoader?.observe(grid);
 grid.scrollTo({left:0,behavior:'instant'});
 projectControls();
}
for(const cat of ['Todos','Campanhas','Sites'])$('#filters').append(button(cat,cat,()=>caseGrid(cat)));
caseGrid('Todos');
for(const [id,ids] of [['agency',[11,12,13,14,7,15,16,17,18,19,20,21]],['freelance',[22,23,24,25]]]){
 for(const i of ids)$('#'+id).append(card(i,null,true));
 coverLoader?.observe($('#'+id));
}
// Preserva os links diretos para as galerias de projetos.
function revealGalleries(){
 if(moreProjects.hidden)caseGrid('Todos');
 expandProjects(true);
}
window.addEventListener('hashchange',()=>{
 if(location.hash==='#galerias'){
  revealGalleries();
  galleries.scrollIntoView();
 }
});
if(location.hash==='#galerias')revealGalleries();
const outcomes={
 4:'As campanhas ajudaram a equipe comercial a receber novos contatos e a marca a ganhar seguidores.'
};
function buildLinks(i){
 const outcome=$('#outcome');
 outcome.hidden=!outcomes[i];
 outcome.querySelector('p').textContent=outcomes[i]||'';
 const data=projects[i];
 if(['Via Multimídia','Meus clientes freelance'].includes(data[2])){
  $('#area').textContent=(data[2]==='Via Multimídia'?'Via Multimídia':'Cliente freelance')+' · '+data[1];
 }
 const links=$('#caseLinks');links.replaceChildren(permalink(routes.projects[i],'Página do projeto'));
 const c=cases.find(x=>x.id===i||x.site===i);
 if(c?.site!==undefined){
  const other=c.id===i?c.site:c.id;
  const title=({0:'Campanhas de produto',1:'Vida Contabilidade',2:'Regularização de Obras',3:'Cotação e catálogo digital'})[other];
  links.append(button(title,title+' ↗',()=>show(other)));
 }
}

// O player nativo também funciona com o JavaScript desativado.
const player=$('#pulso'),watch=$('#watch'),playError=$('#playError');
function showPlayer(){
 watch.hidden=true;
 player.controls=true;
}
function showPoster(){
 player.controls=false;
 watch.hidden=false;
}
function playbackError(){
 showPlayer();
 playError.hidden=false;
}
watch.onclick=()=>{
 showPlayer();
 player.focus({preventScroll:true});
 player.play().catch(e=>{
  if(e.name==='NotSupportedError')playbackError();
 });
};
player.addEventListener('error',playbackError);
player.addEventListener('playing',()=>{
 showPlayer();
 playError.hidden=true;
});
player.addEventListener('ended',()=>{
 const focused=document.activeElement===player;
 player.load();
 showPoster();
 if(focused)watch.focus({preventScroll:true});
});
if(player.error)playbackError();
else showPoster();
