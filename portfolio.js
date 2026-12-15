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
const ribbon=[[0,1],[4,0],[6,1],[10,2],[1,2],[0,0],[4,2],[6,0],[10,1],[0,2],[1,3],[6,2]];
const miniWidths={12:560,15:560,18:560,89:560,95:560,114:460,115:460,163:560,188:560,191:560,226:560,231:560};
function previewImage(id,sizes,lazy=false){
 const src=image(id,true);
 const responsive=miniWidths[id]?' sizes="'+sizes+'" srcset="assets/mini/'+id+'.webp 280w, '+src+' '+miniWidths[id]+'w"':'';
 return '<img alt=""'+(lazy?' loading="lazy"':'')+responsive+' src="'+src+'">';
}
for(let copy=0;copy<2;copy++)for(let [i,j] of ribbon){
 const d=projects[i],id=d[6][j];
 const sizes='(max-width: 893px) 125px, (min-width: 1786px) 250px, 14vw';
 const b=button(d[0]+' — '+d[7][j],previewImage(id,sizes),()=>show(i,j));
 if(copy){b.tabIndex=-1;b.setAttribute('aria-hidden','true')}
 $('.rail').append(b)
}
$('#motion').onclick=()=>{
 const paused=document.body.classList.toggle('paused');
 $('#motion').textContent=paused?'▶':'Ⅱ';$('#motion').setAttribute('aria-label',paused?'Reproduzir galeria':'Pausar galeria');
};

// Os números de projeto mantêm a associação com as galerias originais.
const cases=[
 {id:0, sub:'Receitas em vídeo e catálogo para vendas', site:3, search:'S.A. Alimentos'},
 {id:1, sub:'Sites e automação de notícias', site:2, search:'Vida Regularização'},
 {id:4, sub:'Ofertas, encontros com revendas e treinamento', search:'Excelência'},
 {id:6, sub:'Direção de arte e filmes de degustação', search:'Onda Clara'},
 {id:10, sub:'A nova marca nas campanhas de saúde'}
];
function card(i,subtitle='',size=''){
 const [name,sub,type,,,,imgs,,tone]=projects[i],web=type==='Sites';
 const group=web||size||imgs.length===1?[imgs[0]]:[imgs[1],imgs[2],imgs[0]];
 const art=group.map(id=>previewImage(id,'auto, (max-width: 760px) 35vw, 17vw',true)).join('');
 const b=button(name+' — '+(subtitle||sub),'<span class="art">'+art+'</span><span class="info"><b>'+name+'</b><small>'+(subtitle||sub)+'</small><i>'+arrow+'</i></span>',()=>show(i));
 b.className='card '+(web?'web ':'')+size;b.style.setProperty('--tone',tone);
 return b;
}
function caseGrid(type){
 all('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===type));
 const siteView=type==='Sites';
 $('#grid').classList.toggle('sites',siteView);
 if(siteView){$('#grid').replaceChildren(...[1,2,3].map(i=>card(i)));return}
 const ids=type==='Campanhas'?[0,4,6,10]:cases.map(c=>c.id);
 $('#grid').classList.toggle('allCases',ids.length===5);
 $('#grid').replaceChildren(...ids.map(i=>{
  const c=cases.find(c=>c.id===i);
  const el=document.createElement('article');
  el.append(card(i,c.sub));
  const line=document.createElement('div');line.className='quick';
  if(i===1)line.append(button('Ver projeto de regularização de obras','Regularização de obras ↗',()=>show(2)));
  if(i===0)line.append(button('Ver site e automação comercial','Site e cotação ↗',()=>show(3)));
  if(c.search)line.append(button('Assistir aos vídeos de '+projects[i][0],'▶ Vídeos',()=>{show(i);focusMedia()}));
  if(line.childElementCount)el.append(line);
  return el;
 }));
}
for(const cat of ['Todos','Sites','Campanhas'])$('#filters').append(button(cat,cat,()=>caseGrid(cat)));
caseGrid('Todos');
for(const [id,ids] of [['agency',[11,12,13,14,7,15,16,17,18,19,20,21]],['freelance',[22,23,24,25]],['photoList',[8,9]]]){
 for(const i of ids)$('#'+id).append(card(i,'','compact'));
}
const outcomes={
 0:'Participei do desenvolvimento de dois sites e três aplicativos internos da S.A. Alimentos.',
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
 if(c?.site!==undefined){
  const other=c.id===i?c.site:c.id;
  const title=({0:'Campanhas de produto',1:'Vida Contabilidade',2:'Regularização de Obras',3:'Cotação e catálogo digital'})[other];
  links.append(button(title,title+' ↗',()=>show(other)));
 }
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
}
const byId=new Map(films.map(f=>[f.id,f]));
const order=[7,21,10,6,25,47,35,29,14,0,31,32,33,2,37,43,22,27,20,9,17,3,13,8,49,36,1,15,46,19,28,16,5,18,38,26,24,40,30,34,23,42,41,39,11,12];
const cinema=$('#cinema'),player=$('#theater video'),form=$('#finder');
const duration=f=>Math.floor(f.seconds/60)+':'+String(f.seconds%60).padStart(2,'0');
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const format=f=>f.vertical?'Vertical':'Horizontal';
for(const key of ['kind','seg']){
 for(const value of [...new Set(films.map(x=>x[key]))].sort((a,b)=>a.localeCompare(b,'pt-BR')))
  $('#'+key).add(new Option(value,value));
}
let results=[],expanded=false,current=0;
function focusMedia(){
 const m=$('#caseMedia');
 m.focus({preventScroll:true});m.scrollIntoView({block:'start',behavior:'instant'});
}
function tile(f,group=null){
 const poster='<span class="still"><img loading="lazy" decoding="async" width="512" height="288" src="'+f.path.replace('filmes/','filmes/capas/')+'.webp" alt=""><span class="play">▶</span><time>'+duration(f)+'</time></span>';
 const title='<span class="eyebrow">'+f.brand+'</span><b>'+f.title+'</b><small>'+f.kind+' · '+f.seg+(f.id===3?' · 2 versões':'')+'</small>';
 const b=button('Assistir a '+f.title+' — '+f.brand,poster+title,()=>watch(f.id,group||results));
 b.className='reel';b.dataset.id=f.id;
 return b;
}
function listFilms(){
 const pattern=normalize($('#term').value);
 results=order.map(i=>byId.get(i)).filter(f=>{
  const words=[f.brand,f.title,f.kind,f.seg,f.story,format(f),f.credit||''];
  if(f.id===3)words.push(byId.get(4).title,byId.get(4).story);
  return (!$('#kind').value||$('#kind').value===f.kind)&&(!$('#seg').value||$('#seg').value===f.seg)&&(!$('#shape').value||$('#shape').value===format(f))&&words.some(w=>normalize(w).includes(pattern));
 });
 const n=results.length,visible=expanded?results:results.slice(0,6);
 $('#total').textContent=n===order.length?'46 trabalhos · 47 vídeos':n===1?'1 trabalho':n+' trabalhos';
 $('#reels').replaceChildren(...visible.map(f=>tile(f)));
 $('#empty').hidden=!!n;$('#more').hidden=n<=6;
 $('#more').textContent=expanded?'Mostrar menos ↑':'Ver os '+n+' trabalhos ↓';
 $('.expand a').hidden=!expanded||n<=6;
}
form.onsubmit=e=>{e.preventDefault();expanded=true;listFilms()};
form.oninput=()=>{expanded=true;listFilms()};
form.onreset=()=>{expanded=false;setTimeout(listFilms,0)};
$('#more').onclick=()=>{expanded=!expanded;listFilms();if(!expanded)$('#videos').scrollIntoView();else $('#reels').children[6]?.focus({preventScroll:true})};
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
$('#firstFilm').onclick=()=>watch(31,order.map(key=>byId.get(key)));

