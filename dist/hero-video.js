const heroVideo=document.querySelector('body > main .hero-video');
if(heroVideo){
 const toggle=document.querySelector('body > main .hero-video-toggle');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let inView=true,pausedByUser=false,explicitPlay=false;
 heroVideo.muted=true;
 function updateLabel(){const playing=!heroVideo.paused;toggle.textContent=playing?'Pause video':'Play video';toggle.setAttribute('aria-label',playing?'Pause background video':'Play background video');}
 async function updatePlayback(){
  const shouldPlay=inView&&!document.hidden&&!pausedByUser&&(explicitPlay||(!motion.matches&&!navigator.connection?.saveData));
  if(shouldPlay){try{await heroVideo.play();}catch{updateLabel();}}else heroVideo.pause();
 }
 heroVideo.addEventListener('loadeddata',()=>{toggle.hidden=false;updateLabel();});
 heroVideo.addEventListener('play',updateLabel);heroVideo.addEventListener('pause',updateLabel);
 heroVideo.addEventListener('error',()=>{heroVideo.hidden=true;toggle.hidden=true;});
 toggle.addEventListener('click',()=>{pausedByUser=!heroVideo.paused;explicitPlay=!pausedByUser;updatePlayback();});
 motion.addEventListener('change',()=>{explicitPlay=false;updatePlayback();});
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;updatePlayback();}).observe(heroVideo);
 document.addEventListener('visibilitychange',updatePlayback);
 updatePlayback();
}
