// Executar com node .github/gerar.cjs na raiz após editar projetos.js ou a ficha do filme.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
process.chdir(path.resolve(__dirname,'..'));
const read=f=>fs.readFileSync(f,'utf8');
function write(f,txt){
 fs.mkdirSync(path.dirname(f),{recursive:true});
 const end=f==='index.html'?'\r\n':'\n';
 fs.writeFileSync(f,txt.trim().replace(/[ \t]*\r?\n/g,end)+end);
}
const home='https://alexps93.github.io/portfolio/',author=home+'#alex-souza';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const slug=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f.]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const short=s=>s.length<=160?s:s.slice(0,157).replace(/\s+\S*$/,'')+'…';
const projects=vm.runInNewContext(read('projetos.js')+';projects');
const ids=[0,1,6,10,4,2,3,11,12,13,14,7,15,16,17,18,19,20,21,22,23,24,25];
const routes={projects:{}};
for(const i of ids)routes.projects[i]='projetos/'+slug(projects[i][0]+(i===3?' catalogo digital':''))+'/';
if(new Set(Object.values(routes.projects)).size!==ids.length)throw Error('Revise índices e endereços duplicados');
write('rotas.js','const routes='+JSON.stringify(routes,null,1)+';');
const person={'@type':'Person','@id':author,name:'Alex Souza',url:home,image:home+'assets/alex.webp',jobTitle:'Videomaker e designer',workLocation:{'@type':'City',name:'Goiânia',containedInPlace:{'@type':'State',name:'Goiás'}},sameAs:['https://www.linkedin.com/in/alepsouza/'],knowsAbout:['Produção audiovisual','Edição de vídeo','Animação','Fotografia de produto','Design gráfico','Marketing digital']};
const by={'@type':'Person','@id':author,name:person.name,url:home};
const schema=data=>'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...data}).replaceAll('<','\\u003c')+'</script>';
const profile=schema({'@type':'ProfilePage',url:home,name:'Alex Souza | Videomaker e designer em Goiânia',inLanguage:'pt-BR',mainEntity:person});
write('index.html',read('index.html').replace(/<script type="application\/ld\+json">.*?<\/script>\r?\n/,'').replace('</head>',profile+'\n</head>'));
const map=[];
function entry(route,extra=''){
 map.push('<url><loc>'+esc(home+route)+'</loc>'+extra+'</url>');
}
entry('');
function link(route,title,cls=''){return '<a class="'+cls+'" href="'+route+'">'+esc(title)+'</a>'}
const projectTitle=i=>projects[i][0]+' · '+projects[i][1];
const projectImage=i=>'assets/'+projects[i][6][i===1?4:0]+'.webp';
const frame=(area,route,title,description,img,body,structured,attributes='',video=false)=>{
 const root=route===area+'/'?'../':'../../';
 const section=area==='pulso'?'Pulso':'Projetos';
 const page=esc(title+' | Alex Souza'),desc=esc(short(description));
 const canonical=home+route;
 const crumb=schema({'@type':'BreadcrumbList',itemListElement:[['Alex Souza',''],[section,area+'/'],...(root==='../'?[]:[[title,route]])].map(([name,p],i)=>({'@type':'ListItem',position:i+1,name,item:home+p}))});
 const html=`<!doctype html>
<html lang="pt-BR"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${page}</title>
<meta name="description" content="${desc}">
<meta name="author" content="Alex Souza">
<meta name="theme-color" content="#141416">
<meta name="robots" content="max-image-preview:large, max-video-preview:-1">
<link rel="canonical" href="${canonical}">
<link rel="icon" href="${root}icone.svg">
<meta property="og:type" content="${video?'video.other':'website'}">
<meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Alex Souza">
<meta property="og:title" content="${page}"><meta property="og:description" content="${desc}">
<meta property="og:image" content="${home+img}"><meta property="og:image:alt" content="${page}">
<meta property="og:url" content="${canonical}"><meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="${root}trabalhos.css"><link rel="stylesheet" href="${root}privacidade.css">
<script defer src="${root}medicao.js?v=2"></script>
${schema(structured)}
${crumb}
</head><body ${attributes}>
<header><a class="logo" href="${root}" aria-label="Alex Souza, início">AS<span>.</span></a>
<nav aria-label="Portfólio"><a href="${root}projetos/">Projetos</a><a href="${root}pulso/">Pulso</a><a href="${root}#contato">Contato ↗</a></nav></header>
<main>${body}</main>
<footer><a href="${root}#sobre">Alex Souza · Videomaker e designer em Goiânia</a><div class="foot-links"><a href="${root}#contato">Fale comigo ↗</a><button data-privacy hidden>Privacidade e cookies</button></div></footer>
</body></html>`;
 write(route+'index.html',html);
};
function listing(area,items,title,description){
 const route=area+'/';
 const data={'@type':'CollectionPage',name:title,url:home+route,description,author:by,mainEntity:{'@type':'ItemList',itemListElement:items.map(([href,name,label],i)=>({'@type':'ListItem',position:i+1,url:home+href,name:name+' · '+label}))}};
 const body=`<div class="heading"><p class="tag">Portfólio de Alex Souza</p><h1>Projetos<span>.</span></h1><p>${description}</p></div>
 <div class="list ${area}">${items.map(([href,name,label,img])=>`<a href="../${href}"><img loading="lazy" src="../${img}" alt=""><strong>${esc(name)}</strong><small>${esc(label)}</small></a>`).join('\n')}</div>`;
 frame(area,route,title,description,'assets/portfolio-alex-souza.jpg',body,data);entry(route);
}
listing('projetos',ids.map(i=>[routes.projects[i],projects[i][0],projects[i][1],projectImage(i).replace('assets/','assets/p')]),'Projetos de design, campanhas e sites','Selecionei campanhas para redes sociais, identidades visuais e sites que criei para marcas de alimentação, saúde, varejo e outros setores.');
const related=items=>'<nav class="more" aria-label="Outros trabalhos">'+items.map(([url,label])=>link('../../'+url,label+' ↗')).join('')+'</nav>';
for(const [n,i] of ids.entries()){
 const [name,kind,category,headline,story,more,images,alts]=projects[i];
 const url=projects[i][9],route=routes.projects[i];
 const cover=i===1?4:0;
 const src=k=>'assets/'+images[k]+'.webp';
 const photo=k=>`<a class="photo" href="../../${src(k)}"><img ${k===cover?'fetchpriority="high"':'loading="lazy" decoding="async"'} src="../../${src(k)}" alt="${esc(name+' — '+alts[k])}"></a>`;
 const description=kind+' · '+name+'. '+story;
 const data={'@type':'CreativeWork',name:projectTitle(i),url:home+route,creator:by,headline,description:story,inLanguage:'pt-BR',image:images.map((_,k)=>({'@type':'ImageObject',contentUrl:home+src(k),caption:alts[k]}))};
 const next=ids[(n+1)%ids.length];
 const body=`<article><div class="lead"><div>${photo(cover)}</div><div>
 <a class="tag" href="../">← Projetos</a>
 <h1>${esc(name)}<span>.</span></h1>
 <p class="kind">${esc(kind)}${category==='Via Multimídia'?' · Via Multimídia':''}</p>
 <h2>${esc(headline)}</h2><p>${esc(story)}</p>${more?'<p>'+esc(more)+'</p>':''}
 ${url?link(url,'Visitar site ↗','accent'):''}
 </div></div>
 <div class="gallery">${images.map((_,k)=>k===cover?'':photo(k)).join('\n')}</div>
 </article>${related([['projetos/','Índice de projetos'],[routes.projects[next],projectTitle(next)]])}`;
 frame('projetos',route,projectTitle(i),description,src(cover),body,data,'data-project="'+esc(name)+'" data-kind="'+esc(kind)+'"');
 entry(route,images.map((_,k)=>'<image:image><image:loc>'+home+src(k)+'</image:loc></image:image>').join(''));
}
const title='Pulso · Portfólio audiovisual de Alex Souza',route='pulso/';
const description='Em Pulso, Alex Souza reúne cenas de 46 trabalhos em 90 segundos, entre comerciais de TV, filmes institucionais, animações e coberturas de eventos.';
const filmIntro='Para anunciar o Patos Music Fest, eu tinha 15\u00a0segundos. Para contar a história dos 15\u00a0anos da Izadora, deixei uma carta da família guiar a edição.';
const filmClosing='Cada história pede um ritmo. Em Pulso, reuni 46 delas.';
const src='filmes/pulso.mp4',img='filmes/pulso.webp',uploadDate='2026-12-16T12:40:06-03:00';
const data={'@type':'VideoObject',name:title,url:home+route,mainEntityOfPage:home+route,description,thumbnailUrl:home+img,contentUrl:home+src,uploadDate,duration:'PT1M30S',creator:by,inLanguage:'pt-BR',genre:'Portfólio audiovisual'};
const body=`<article class="film">
 <video controls playsinline width="1280" height="720" preload="none" aria-label="Pulso" data-title="Pulso" poster="../${img}" src="../${src}"><a href="../${src}">Assistir em MP4</a></video>
 <div><p class="tag">Portfólio audiovisual · 01:30</p><h1>Pulso<span>.</span></h1>
 <p>${esc(filmIntro)}</p>
 <p>${esc(filmClosing)}</p>
 <a class="accent" href="../#contato">Conversar sobre um vídeo ↗</a></div></article>`;
frame('pulso',route,'Pulso · Portfólio audiovisual',description,img,body,data,'',true);
entry(route,`<video:video><video:thumbnail_loc>${home+img}</video:thumbnail_loc><video:title>${esc(title)}</video:title><video:description>${esc(description)}</video:description><video:content_loc>${home+src}</video:content_loc><video:duration>90</video:duration><video:publication_date>${uploadDate}</video:publication_date></video:video>`);
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'+map.join('\n')+'\n</urlset>');
console.log(map.length+' URLs, 1 vídeo, '+ids.length+' projetos');
