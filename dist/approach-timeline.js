(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 document.querySelectorAll('.horizontal-approach').forEach(section=>{
  const rail=section.querySelector('.approach-timeline'),track=section.querySelector('.approach-steps'),steps=[...track.children];
  let scheduled=false;
  function update(){scheduled=false;const box=rail.getBoundingClientRect(),overflow=rail.scrollWidth-rail.clientWidth;const progress=reduced.matches?1:overflow>1?rail.scrollLeft/overflow:Math.max(0,Math.min(1,(innerHeight*.84-box.top)/(innerHeight*.48)));track.style.setProperty('--progress',progress);steps.forEach((step,i)=>step.classList.toggle('is-active',i<=Math.round(progress*(steps.length-1))));}
  function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(update);}}
  rail.addEventListener('scroll',schedule,{passive:true});addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);reduced.addEventListener('change',schedule);update();
 });
})();
