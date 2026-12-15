const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s);
const arrow='<svg aria-hidden="true"><use href="#arr"/></svg>',image=(id,small=false)=>'assets/'+(small?'p':'')+id+'.webp';
const dialog=$('#case'),full=$('#full');
let index=0,frame=0,startX,startY;
function button(label,html,fn){
 const b=document.createElement('button');b.setAttribute('aria-label',label);b.innerHTML=html;b.onclick=fn;return b;
}
function paint(n){
 const [brand,,,,,,imgs,alts]=projects[index];
 frame=(n+imgs.length)%imgs.length;
 for(let img of [$('#slide'),$('#full img')]){
  if(img=== $('#full img')&&!full.open)continue;
  img.src=image(imgs[frame]);img.alt=brand+' — '+alts[frame];
 }
 $('#case .controls').hidden=imgs.length===1;$('#thumbs').hidden=imgs.length===1;$('#full .prev').hidden=$('#full .next').hidden=imgs.length===1;
 $('#desc').textContent=alts[frame];$('#num').textContent=(frame+1)+' / '+imgs.length;
 all('#thumbs button').forEach((b,j)=>b.setAttribute('aria-pressed',j===frame));
}
function show(i,n=0){
 index=i;const [brand,category,,title,desc,more,imgs,alts,,url]=projects[i];
 $('#area').textContent=category;$('#cliente').textContent=brand;
 $('#case .story h3').textContent=title;$('#case .story p').textContent=desc;$('#case .story p+p').textContent=more;
 $('#visit').hidden=!url;if(url)$('#visit').href=url;else $('#visit').removeAttribute('href');
 $('#thumbs').replaceChildren(...imgs.map((id,j)=>button(alts[j],'<img src="'+image(id,true)+'" alt="">',()=>paint(j))));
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
const miniWidths={12:560,89:560,114:460,188:560,231:560};
function previewImage(id,sizes,lazy=false){
 const src=image(id,true);
 const responsive=miniWidths[id]?' sizes="'+sizes+'" srcset="assets/mini/'+id+'.webp 280w, '+src+' '+miniWidths[id]+'w"':'';
 return '<img alt=""'+(lazy?' loading="lazy"':'')+responsive+' src="'+src+'">';
}
// Os números de projeto mantêm a associação com as galerias originais.
const cases=[
 {id:0, cover:0, ratio:.8, sub:'Receitas em vídeo, animação e campanhas', site:3, search:'S.A. Alimentos'},
 {id:1, cover:2, ratio:.8, sub:'Conteúdo para redes sociais e site', site:2, search:'Vida Regularização'},
 {id:6, cover:0, ratio:1, sub:'Filmes de degustação e direção de arte', search:'Onda Clara'},
 {id:10, cover:1, ratio:1, sub:'Campanhas de saúde e identidade visual'},
 {id:4, cover:0, ratio:.8, sub:'Entrevistas, fotografia e campanhas de varejo', search:'Excelência'}
];
function card(i,feature=null,compact=false){
 const [name,sub,,,,,imgs,,tone]=projects[i];
 const cover=feature?.cover??0,id=imgs[cover];
 const sizes=feature?'(max-width: 900px) 214px, (max-width: 1680px) 23vw, 390px':compact?'(max-width: 580px) 44vw, 90px':'(max-width: 760px) 80vw, 30vw';
 const art=previewImage(id,sizes,true);
 const caption='<b>'+name+'</b>'+(feature?'':'<small>'+sub+'</small>')+'<i>'+arrow+'</i>';
 const b=button(name+' — '+(feature?.sub||sub),'<span class="art">'+art+'</span><span class="info">'+caption+'</span>',()=>show(i,cover));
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
 projectNav.hidden=remaining<=1;
 backProject.disabled=grid.scrollLeft<=1;
 forwardProject.disabled=grid.scrollLeft>=remaining-1;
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
function caseGrid(type){
 all('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===type));
 const cards=type==='Sites'?[1,2,3].map(i=>card(i)):
  cases.filter(c=>type==='Todos'||projects[c.id][2]===type).map(c=>card(c.id,c));
 grid.replaceChildren(...cards);
 grid.scrollTo({left:0,behavior:'instant'});
 projectControls();
}
for(const cat of ['Todos','Campanhas','Sites'])$('#filters').append(button(cat,cat,()=>caseGrid(cat)));
caseGrid('Todos');
for(const [id,ids] of [['agency',[11,12,13,14,7,15,16,17,18,19,20,21]],['freelance',[22,23,24,25]],['photoList',[8,9]]]){
 for(const i of ids)$('#'+id).append(card(i,null,true));
}
const outcomes={
 3:'Participei da criação de dois sites e três aplicativos internos da S.A. Alimentos.',
 4:'As campanhas ajudaram a equipe comercial a receber novos contatos e a marca a ganhar seguidores.',
 10:'O laboratório adotou a nova marca nos materiais institucionais. Também trabalhei com a equipe comercial e participei da implantação da ISO 9001.'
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
 const ids=({0:[0,2,3,1,5,6,9,43,46,49],1:[47],4:[33,34,35],6:[26,27,28,29,30],13:[22]})[c?.id??i]||[];
 const group=ids.map(id=>byId.get(id));
 media.hidden=!group.length;
 media.querySelector('div').replaceChildren(...group.map(f=>tile(f,group)));
 if(group.length){
  const count=group.length+(ids.includes(3)?1:0);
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
const order=[7,21,10,6,25,47,35,29,14,0,31,32,33,2,37,43,22,27,20,9,17,3,13,8,49,36,1,15,46,19,28,16,5,18,38,26,24,40,30,34,23,42,41,39,11,12];
const cinema=$('#cinema'),player=$('#theater video'),form=$('#finder');
const duration=f=>Math.floor(f.seconds/60)+':'+String(f.seconds%60).padStart(2,'0');
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const format=f=>f.vertical?'Vertical':'Horizontal';
// Cada trabalho pertence a um grupo. A segunda abertura da campanha 3 fica no mesmo player.
const filmGroups=[
 ['Animação','Animações',7],
 ['Campanha','Campanhas publicitárias',3],
 ['Comercial de TV','Comerciais de TV',14],
 ['Institucional','Institucionais',38],
 ['Receita e produto','Receitas e produtos',6],
 ['Cobertura','Cobertura de eventos',25],
 ['Filme social','Ensaios e homenagens',21],
 ['Programa eleitoral','Campanhas eleitorais',11]
].map(([key,name,cover])=>({key,name,cover:byId.get(cover),items:[]}));
const groupsByKind=new Map(filmGroups.map(g=>[g.key,g]));
for(const id of order){
 const film=byId.get(id);
 const key=film.seg==='Política'?'Programa eleitoral':film.kind;
 groupsByKind.get(key).items.push(film);
}
const posterPath=f=>f.path.replace('filmes/','filmes/capas/')+'.webp';
function videoCount(items){
 const n=items.length+Number(items.some(f=>f.id===3));
 return n===1?'1 vídeo':n+' vídeos';
}
const groupGrid=$('#filmGroups'),backGroups=$('#backGroups'),more=$('#more'),toggleFilters=$('#toggleFilters');
toggleFilters.onclick=()=>toggleFilters.setAttribute('aria-expanded',toggleFilters.getAttribute('aria-expanded')!=='true');
for(const g of filmGroups){
 $('#kind').add(new Option(g.name,g.key));
 const amount=videoCount(g.items);
 const cover='<span class="still"><img loading="lazy" decoding="async" width="512" height="288" alt="" src="'+posterPath(g.cover)+'"><small>'+amount+'</small></span>';
 const open=button('Ver '+g.name+' · '+amount,cover+'<b>'+g.name+arrow+'</b>',()=>{
  $('#kind').value=g.key;
  listFilms();
  backGroups.focus({preventScroll:true});
  $('#videos .title').scrollIntoView({block:'start'});
 });
 open.className='collection';
 open.setAttribute('aria-controls','reels');
 groupGrid.append(open);
}
for(const value of [...new Set(films.map(x=>x.seg))].sort((a,b)=>a.localeCompare(b,'pt-BR')))
 $('#seg').add(new Option(value,value));
let results=[],expanded=false,current=0;
function focusMedia(){
 const m=$('#caseMedia');
 m.focus({preventScroll:true});m.scrollIntoView({block:'start',behavior:'instant'});
}
function tile(f,group=null){
 const poster='<span class="still"><img loading="lazy" decoding="async" width="512" height="288" src="'+posterPath(f)+'" alt=""><span class="play">▶</span><time>'+duration(f)+'</time></span>';
 const title='<span class="eyebrow">'+f.brand+'</span><b>'+f.title+'</b><small>'+f.kind+' · '+f.seg+(f.id===3?' · 2 versões':'')+'</small>';
 const b=button('Assistir a '+f.title+' — '+f.brand,poster+title,()=>watch(f.id,group||results));
 b.className='reel';b.dataset.id=f.id;
 return b;
}
function listFilms(){
 const pattern=normalize($('#term').value);
 const kind=$('#kind').value,seg=$('#seg').value,shape=$('#shape').value;
 const browsing=!expanded&&!pattern&&!kind&&!seg&&!shape;
 const active=[kind,seg,shape].filter(Boolean).length;
 toggleFilters.textContent=active?'Filtros ('+active+')':'Filtros';
 const sections=[];
 results=[];
 for(const g of filmGroups){
  if(kind&&kind!==g.key)continue;
  const items=g.items.filter(f=>{
   if((seg&&seg!==f.seg)||(shape&&shape!==format(f)))return false;
   if(!pattern)return true;
   const words=[g.name,f.brand,f.title,f.kind,f.seg,f.story,format(f),f.credit||''];
   if(f.id===3)words.push(byId.get(4).title,byId.get(4).story);
   return words.some(w=>normalize(w).includes(pattern));
  });
  if(!items.length)continue;
  results.push(...items);
  if(browsing)continue;
  const section=document.createElement('section'),heading=document.createElement('h3');
  heading.textContent=g.name;
  const number=document.createElement('span');
  number.textContent=videoCount(items);
  heading.append(number);
  const row=document.createElement('div');
  row.className='filmList';
  row.append(...items.map(f=>tile(f,items)));
  section.append(heading,row);
  sections.push(section);
 }
 const n=results.length;
 $('#total').textContent=(n===1?'1 trabalho':n+' trabalhos')+' · '+videoCount(results);
 groupGrid.hidden=!browsing;
 backGroups.hidden=browsing;
 $('#reels').replaceChildren(...sections);
 $('#empty').hidden=!!n;
 more.hidden=!n;
 more.textContent=browsing?'Ver todos os vídeos ↓':'Voltar aos grupos ↑';
 $('.expand a').hidden=browsing||n<=6;
}
function returnToGroups(){
 const i=$('#kind').selectedIndex-1;
 toggleFilters.setAttribute('aria-expanded','false');
 form.reset();
 requestAnimationFrame(()=>{
  const target=groupGrid.children[i]||groupGrid.firstElementChild;
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'center'});
 });
}
form.onsubmit=e=>{e.preventDefault();listFilms()};
form.oninput=()=>{expanded=false;listFilms()};
form.onreset=()=>{expanded=false;requestAnimationFrame(listFilms)};
backGroups.onclick=returnToGroups;
more.onclick=()=>{
 if(groupGrid.hidden){returnToGroups();return}
 expanded=true;
 listFilms();
 backGroups.focus({preventScroll:true});
 $('#videos .title').scrollIntoView({block:'start'});
};
let queue=[];
function watch(id,items=results){
 queue=items;
 const f=byId.get(id);current=queue.findIndex(r=>r.id===(id===4?3:id));
 $('#filmBrand').textContent=f.brand;
 $('#filmKind').textContent=f.kind+' · '+f.seg+' · '+format(f)+' · '+duration(f);
 $('#filmTitle').textContent=f.title;
 $('#filmStory').textContent=f.story;
 $('#credit').textContent=f.credit||'';
 $('#credit').hidden=!f.credit;
 $('#playError').hidden=true;$('#openFile').href=f.path+'.mp4';
 $('#cuts').replaceChildren();
 if(id===3||id===4)for(const k of [3,4]){
  let label=k===3?'Convite':'Três prêmios';
  const b=button(label,label+' · '+duration(byId.get(k)),()=>watch(k,queue));
  b.setAttribute('aria-pressed',id===k);$('#cuts').append(b);
 }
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
 player.dataset.vertical=f.vertical;player.pause();player.poster=f.path+'.webp';player.src=f.path+'.mp4';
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
listFilms();

