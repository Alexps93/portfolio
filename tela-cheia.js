// Solicita tela cheia no primeiro play. Se a pessoa sair, respeita a escolha.
(()=>{
 const film=document.querySelector('video[data-title="Pulso"]');
 if(!film)return;
 function expand(){
  if(document.fullscreenElement||document.webkitFullscreenElement||film.webkitDisplayingFullscreen)return;
  try{
   if(document.fullscreenEnabled&&film.requestFullscreen){
    film.requestFullscreen().catch(()=>{});
   }else if(film.webkitEnterFullscreen)film.webkitEnterFullscreen();
   else if(film.webkitRequestFullscreen)film.webkitRequestFullscreen();
  }catch{
   // O navegador mantém o vídeo no player quando bloqueia a tela cheia.
  }
 }
 film.addEventListener('play',expand,{once:true});
 film.addEventListener('ended',()=>{
  if(document.fullscreenElement===film)document.exitFullscreen().catch(()=>{});
  else if(document.webkitFullscreenElement===film)document.webkitExitFullscreen?.();
  film.addEventListener('play',expand,{once:true});
 });
})();
