// Consentimento básico. Sem carregamento do Google antes da escolha.
(()=>{
 'use strict';
 if(location.origin!=='https://alexps93.github.io'||!location.pathname.startsWith('/portfolio/'))return;
 const id='G-7188931JLN', key='alex-portfolio-metricas-v1';
 let allowed=false, loaded=false;
 const optOut='ga-disable-'+id;
 const settings=document.querySelector('[data-privacy]');
 const panel=document.createElement('aside');
 panel.id='privacy-panel';
 panel.setAttribute('aria-label','Privacidade e cookies');
 panel.hidden=true;
 panel.innerHTML='<div><p>Posso usar cookies do Google Analytics para medir visitas e cliques?</p><details><summary>Como funciona</summary><p>Vejo a origem dos acessos, os projetos vistos, a reprodução do filme e cliques de contato. O nome e a mensagem do formulário ficam fora da medição. A escolha fica salva neste navegador por 6 meses. Você pode alterá-la no rodapé. Ao recusar, a medição para e os cookies desta página são removidos. <a href="https://policies.google.com/technologies/partner-sites?hl=pt-BR" target="_blank" rel="noopener noreferrer">Como o Google usa os dados ↗</a></p></details></div><div><button type="button" value="no">Recusar</button><button type="button" value="yes">Aceitar</button></div>';
 if(settings)document.body.append(panel);
 const age=180*86400;
 let choice;
 try{
  const saved=JSON.parse(localStorage.getItem(key));
  if(saved?.expires>Date.now()&&['yes','no'].includes(saved.value))choice=saved.value;
 }catch{}
 const path=location.origin+location.pathname;
 const config={page_location:path,page_referrer:'',allow_google_signals:false,
  allow_ad_personalization_signals:false,cookie_domain:'none',cookie_path:'/portfolio/',
  cookie_prefix:'alexportfolio',cookie_expires:age,cookie_update:false,cookie_flags:'SameSite=Lax;Secure'};
 try{if(document.referrer)config.page_referrer=new URL(document.referrer).origin+'/'}catch{}
 // Somente parâmetros de campanha. Nunca copiar a URL, o texto ou os campos do formulário.
 const params=new URLSearchParams(location.search);
 for(const k of ['source','medium','campaign']){
  const v=params.get('utm_'+k);
  if(v&&/^[a-z0-9_-]{1,64}$/i.test(v))config[k==='campaign'?'campaign_name':'campaign_'+k]=v;
 }
 function tag(){window.dataLayer.push(arguments)}
 function activate(){
  allowed=true;window[optOut]=false;
  window.dataLayer=window.dataLayer||[];
  const privacy={ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'};
  if(loaded){tag('consent','update',privacy);return}
  loaded=true;
  tag('consent','default',privacy);
  // Aplicar também à tag principal antes da primeira visualização automática.
  tag('set',config);
  tag('js',new Date());
  tag('config',id,config);
  const script=document.createElement('script');
  script.async=true;script.referrerPolicy='origin';
  script.src='https://www.googletagmanager.com/gtag/js?id='+id;
  document.head.append(script);
  if(document.body.dataset.project)track('view_project',{project_name:document.body.dataset.project,project_type:document.body.dataset.kind});
 }
 function stop(){
  allowed=false;window[optOut]=true;
  if(loaded)tag('consent','update',{analytics_storage:'denied'});
  for(const item of document.cookie.split(';')){
   const name=item.trim().split('=')[0];
   if(/^alexportfolio[_a-zA-Z0-9.-]*$/.test(name))document.cookie=name+'=; Max-Age=0; Path=/portfolio/; Secure';
  }
 }
 function track(name,data){
  if(allowed)tag('event',name,{...data,send_to:id});
 }
 window.portfolioMetric=track;
 if(settings){
  settings.hidden=false;
  let editing=false;
  settings.onclick=()=>{
   editing=true;panel.hidden=false;
   panel.querySelector('button[value="'+(choice||'no')+'"]').focus();
  };
  panel.onclick=e=>{
   const value=e.target.closest('button')?.value;
   if(!value)return;
   try{localStorage.setItem(key,JSON.stringify({value,expires:Date.now()+age*1000}))}catch{}
   choice=value;panel.hidden=true;
   if(editing)settings.focus({preventScroll:true});
   if(value==='yes')activate();else stop();
  };
 }
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null){
  try{if(JSON.parse(e.newValue)?.value!=='yes')stop()}catch{stop()}
 }});
 document.addEventListener('click',e=>{
  const a=e.target.closest('a');if(!a)return;
  if(a.hostname==='wa.me')track('whatsapp_click',{method:'link'});
  if(a.hostname==='www.linkedin.com')track('linkedin_click',{method:'link'});
 });
 document.addEventListener('submit',e=>{
  if(e.target.id==='contactForm'&&!e.defaultPrevented)track('whatsapp_click',{method:'form'});
 });
 const started=new WeakSet();
 document.addEventListener('playing',e=>{
  const v=e.target;
  if(v.tagName!=='VIDEO'||started.has(v)||!allowed)return;
  started.add(v);track('video_start',{video_title:v.dataset.title});
 },true);
 for(const type of ['emptied','ended'])document.addEventListener(type,e=>{
  if(e.target.tagName!=='VIDEO')return;
  started.delete(e.target);
  if(type==='ended')track('video_complete',{video_title:e.target.dataset.title});
 },true);
 if(choice==='yes')activate();
 else if(choice==='no'||navigator.globalPrivacyControl)stop();
 else if(settings)panel.hidden=false;
})();
