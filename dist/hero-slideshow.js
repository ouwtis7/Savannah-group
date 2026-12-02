const heroSlideshow=document.querySelector('body > main .hero-slideshow');
if(heroSlideshow){
 const slides=[...heroSlideshow.querySelectorAll('.hero-slide')],button=document.querySelector('body > main .hero-slideshow-toggle');
 const calm=matchMedia('(prefers-reduced-motion: reduce)');let index=0,timer=0,inView=true,paused=false;
 function advance(){const next=(index+1)%slides.length;if(!slides[next].complete||!slides[next].naturalWidth)return;const previous=slides[index];previous.classList.remove('is-active');previous.classList.add('is-exiting');slides[next].classList.add('is-active');index=next;setTimeout(()=>previous.classList.remove('is-exiting'),1000);}
 function schedule(){clearInterval(timer);const running=!paused&&!calm.matches;button.textContent=running?'Pause slideshow':'Play slideshow';button.setAttribute('aria-label',running?'Pause background slideshow':'Play background slideshow');button.hidden=calm.matches;if(running&&inView&&!document.hidden)timer=setInterval(advance,5000);}
 button.addEventListener('click',()=>{paused=!paused;schedule();});
 calm.addEventListener('change',schedule);document.addEventListener('visibilitychange',schedule);
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;schedule();}).observe(heroSlideshow);
 schedule();
}
