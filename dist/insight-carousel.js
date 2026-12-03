(()=>{
 const track=document.querySelector('.insight-carousel');if(!track)return;
 const cards=[...track.querySelectorAll('.insight-card')],section=track.closest('section'),prev=section.querySelector('[data-carousel-prev]'),next=section.querySelector('[data-carousel-next]');let index=0;
 const offset=i=>cards[i].offsetLeft-cards[0].offsetLeft;
 function sync(){index=cards.reduce((best,_,i)=>Math.abs(offset(i)-track.scrollLeft)<Math.abs(offset(best)-track.scrollLeft)?i:best,0);prev.disabled=track.scrollLeft<2;next.disabled=track.scrollLeft>=track.scrollWidth-track.clientWidth-2;section.querySelector('.carousel-position').textContent=(()=>{const visible=Math.max(1,Math.round(track.clientWidth/(cards[0].getBoundingClientRect().width+parseFloat(getComputedStyle(track).gap))));return visible>1?`Articles ${index+1}–${Math.min(cards.length,index+visible)} of ${cards.length}`:`Article ${index+1} of ${cards.length}`;})();}
 function move(delta){index=Math.max(0,Math.min(cards.length-1,index+delta));track.scrollTo({left:offset(index),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
 prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1);}});track.addEventListener('scroll',sync,{passive:true});new ResizeObserver(sync).observe(track);sync();
})();
