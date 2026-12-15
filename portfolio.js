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
// Cada item entra uma vez, com um intervalo curto entre os vizinhos visíveis.
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
const reveals='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 const groups=new Map();
 for(const {target,isIntersecting} of entries){
  if(!isIntersecting)continue;
  reveals.unobserve(target);
  if(reduceMotion.matches||target.matches(':focus-within')){
   target.classList.remove('waiting');
   continue;
  }
  const parent=target.parentElement;
  const step=groups.get(parent)||0;
  groups.set(parent,step+1);
  target.style.setProperty('--delay',Math.min(step,4)*45+'ms');
  target.classList.replace('waiting','arrive');
 }
}):null;
function prepareEntry(nodes){
 if(!reveals||reduceMotion.matches)return;
 for(const item of nodes){
  item.classList.add('waiting');
  reveals.observe(item);
 }
}
// Focar um link durante a entrada mostra o conteúdo imediatamente.
function finishEntry(item){
 reveals?.unobserve(item);
 item.classList.remove('waiting','arrive');
 item.style.removeProperty('--delay');
}
document.addEventListener('focusin',e=>{
 const item=e.target.closest('.waiting,.arrive');
 if(item)finishEntry(item);
});
document.addEventListener('animationend',e=>{
 if(!e.pseudoElement&&e.target.classList.contains('arrive'))finishEntry(e.target);
});
reduceMotion.addEventListener('change',()=>{
 reveals?.disconnect();
 all('.waiting,.arrive').forEach(finishEntry);
});
let index=0,frame=0,startX,startY;
function button(label,html,fn){
 const b=document.createElement('button');if(label)b.setAttribute('aria-label',label);b.innerHTML=html;b.onclick=fn;return b;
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
 {id:0, cover:0, ratio:.8, sub:'Receitas em vídeo, animação e campanhas', site:3, search:'S.A. Alimentos'},
 {id:1, cover:4, start:0, ratio:.8, sub:'Site e conteúdo para redes sociais', site:2, search:'Vida Regularização'},
 {id:6, cover:0, ratio:1, sub:'Filmes de degustação e direção de arte', search:'Onda Clara'},
 {id:10, cover:0, ratio:1, sub:'Campanhas de saúde e identidade visual'},
 {id:4, cover:0, ratio:.8, sub:'Entrevistas, fotografia e campanhas de varejo', search:'Excelência'}
];
function card(i,feature=null,compact=false){
 const [name,sub,,,,,imgs,,tone]=projects[i];
 const cover=feature?.cover??0,id=imgs[cover];
 const sizes=feature?'(max-width: 760px) 214px, '+(feature.ratio===1?'min(19vw, 320px)':'min(15vw, 260px)'):compact?'(max-width: 580px) 44vw, 90px':'(max-width: 760px) 80vw, 30vw';
 const art=previewImage(id,sizes);
 const caption='<b>'+name+'</b>'+(feature?'':'<small>'+sub+'</small>')+'<i>'+arrow+'</i>';
 const b=button(name+' — '+(feature?.sub||sub),'<span class="art">'+art+'</span><span class="info">'+caption+'</span>',()=>show(i,feature?.start??cover));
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
 for(const old of grid.children)reveals?.unobserve(old);
 grid.replaceChildren(...cards);
 prepareEntry(cards);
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
 const links=$('#caseLinks');links.replaceChildren();
 const c=cases.find(x=>x.id===i||x.site===i);
 const media=$('#caseMedia');
 const ids=({0:[0,7,5,2,3,49,43,9],1:[47],4:[33,34,35],6:[26,27,28,29,30],13:[22]})[c?.id??i]||[];
 const group=ids.map(id=>byId.get(id));
 media.hidden=!group.length;
 media.querySelector('div').replaceChildren(...group.map(f=>tile(f,group)));
 if(group.length){
  const count=group.length;
  const name=count===1?'1 vídeo':count+' vídeos';
  media.querySelector('h3').textContent='Vídeos · '+projects[c?.id??i][0];
  links.append(button('Ver '+name,'▶ '+name+' ↓',()=>focusMedia()));
 }
 if(c?.site!==undefined){
  const other=c.id===i?c.site:c.id;
  const title=({0:'Campanhas de produto',1:'Vida Contabilidade',2:'Regularização de Obras',3:'Cotação e catálogo digital'})[other];
  links.append(button(title,title+' ↗',()=>show(other)));
 }
}
const byId=new Map(films.map(f=>[f.id,f]));
// Datas de criação, de publicação e dos eventos. Posição aproximada para os originais sem data.
const order=[47,6,5,43,3,9,8,46,2,1,49,0,7,33,35,34,19,26,27,28,29,30,18,21,23,24,16,25,32,10,20,38,36,37,22,31,41,40,39,11,12,15,17,13,14,42];
const chronological=order.map(id=>byId.get(id));
const cinema=$('#cinema'),player=$('#theater video');
const duration=f=>Math.floor(f.seconds/60)+':'+String(f.seconds%60).padStart(2,'0');
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const format=f=>f.vertical?'Vertical':'Horizontal';
const posterPath=f=>f.path.replace('filmes/','filmes/capas/')+'.webp?v=1512q';
const reels=$('#reels'),arrows=$('#filmArrows');
const [prevFilms,nextFilms]=arrows.children;
let current=0;
function focusMedia(){
 const m=$('#caseMedia');
 m.focus({preventScroll:true});m.scrollIntoView({block:'start',behavior:'instant'});
}
function tile(f,group){
 const src=group===chronological?coverSrc:'src';
 const poster='<span class="still"><img loading="lazy" decoding="async" width="512" height="288" '+src+'="'+posterPath(f)+'" alt=""><span class="play" aria-hidden="true">▶</span><time>'+duration(f)+'</time></span>';
 const title='<span class="eyebrow">'+f.brand+'</span><b>'+f.title+'</b><small>'+f.kind+' · '+f.seg+'</small>';
 const b=button(null,'<span class="visually-hidden">Assistir ao vídeo </span>'+poster+title,()=>watch(f.id,group));
 b.className='reel';b.dataset.id=f.id;
 return b;
}
function visibleFilms(){
 const [first,second]=reels.children;
 const stride=second?second.offsetLeft-first.offsetLeft:reels.clientWidth;
 const start=stride?Math.round(reels.scrollLeft/stride):0;
 const count=stride?Math.max(1,Math.floor((reels.clientWidth+stride-first.offsetWidth+1)/stride)):1;
 return {start,count};
}
function updateFilmNav(){
 const n=chronological.length,limit=reels.scrollWidth-reels.clientWidth;
 if(arrows.hidden!==(limit<=1||!n))arrows.hidden=limit<=1||!n;
 const atStart=reels.scrollLeft<=1,atEnd=reels.scrollLeft>=limit-1;
 if(prevFilms.disabled!==atStart)prevFilms.disabled=atStart;
 if(nextFilms.disabled!==atEnd)nextFilms.disabled=atEnd;
 let text=n===1?'1 vídeo':n+' vídeos';
 if(!arrows.hidden){
  const {start,count}=visibleFilms();
  text=(start+1)+(count>1?'–'+Math.min(n,start+count):'')+' de '+text;
 }
 if($('#total').textContent!==text)$('#total').textContent=text;
}
function moveFilms(direction){
 const {start,count}=visibleFilms();
 const target=reels.children[Math.max(0,Math.min(chronological.length-1,start+direction*count))];
 if(target)reels.scrollTo({left:target.offsetLeft-reels.firstElementChild.offsetLeft});
}
prevFilms.onclick=()=>moveFilms(-1);
nextFilms.onclick=()=>moveFilms(1);
reels.addEventListener('scroll',updateFilmNav,{passive:true});
new ResizeObserver(updateFilmNav).observe(reels);
reels.onkeydown=e=>{
 const index=Array.prototype.indexOf.call(reels.children,e.target);
 const dest={Home:0,End:chronological.length-1,ArrowLeft:index-1,ArrowRight:index+1}[e.key];
 if(index<0||dest==null)return;
 e.preventDefault();
 reels.children[dest]?.focus();
};
let queue=[];
function watch(id,items=chronological){
 queue=items;
 const f=byId.get(id);current=queue.findIndex(r=>r.id===id);
 $('#filmBrand').textContent=f.brand;
 $('#filmKind').textContent=f.kind+' · '+f.seg+' · '+format(f)+' · '+duration(f);
 $('#filmTitle').textContent=f.title;
 $('#filmStory').textContent=f.story;
 $('#credit').textContent=f.credit||'';
 $('#credit').hidden=!f.credit;
 $('#playError').hidden=true;$('#openFile').href=f.path+'.mp4';
 const rel=$('#related');rel.replaceChildren();
 const dest=cases.find(c=>c.search&&normalize(f.brand).includes(normalize(c.search)));
 if(dialog.open){
  rel.append(button('Voltar ao projeto','← Voltar ao projeto',()=>cinema.close()));
 }else if(dest||id===22){
  const pid=id===22?13:id===47?2:dest.id;
  const label='Ver projeto de '+projects[pid][0];
  rel.append(button(label,label+' ↗',()=>{cinema.close();show(pid)}));
 }
 $('#cinema .controls').hidden=queue.length<2;
 $('#position').textContent=(current+1)+' / '+queue.length;
 player.dataset.vertical=f.vertical;player.pause();player.poster=f.path+'.webp?v=1512q';player.src=f.path+'.mp4';
 player.setAttribute('aria-label',f.title);
 if(!cinema.open)cinema.showModal();
 cinema.scrollTop=0;
 player.play().catch(e=>{if(e.name==='NotSupportedError')$('#playError').hidden=false});
}
player.onerror=()=>{if(cinema.open&&player.hasAttribute('src'))$('#playError').hidden=false};
cinema.querySelector('.cross').onclick=()=>cinema.close();
cinema.onclick=e=>{if(e.target===cinema)cinema.close()};
cinema.onclose=()=>{player.pause();player.removeAttribute('src');player.load()};
function step(delta){watch(queue[(current+delta+queue.length)%queue.length].id,queue)}
cinema.querySelector('.prev').onclick=()=>step(-1);
cinema.querySelector('.next').onclick=()=>step(1);
cinema.onkeydown=e=>{
 if(e.target===player)return;
 if(e.key==='ArrowLeft')step(-1);
 if(e.key==='ArrowRight')step(1);
};
reels.replaceChildren(...chronological.map(f=>tile(f,chronological)));
coverLoader?.observe(reels);
updateFilmNav();

