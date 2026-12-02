/* Keep the Hairline kernel and figures intact; adapt only their site host. */
HL.inject(document);
window.hairline=figure=>{
 for(const stage of document.querySelectorAll(`[data-figure="${figure.name}"]`)){
  stage.dataset.hairline=figure.name;
  const svg=HL.mk('svg',{viewBox:'0 0 400 320','aria-hidden':'true'},stage);
  const read=document.createElement('span');read.hidden=true;stage.append(read);
  const mounted=figure.mount({stage,svg,read},figure.range[1]);
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=false,tour=null;
  const sync=()=>{
   const play=visible&&!document.hidden&&!preference.matches;
   if(play&&!tour)tour=HL.tour(stage,figure.tour||HL.LAP);
   if(!play&&tour){tour.stop();tour=null;}
  };
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:.15});
  observer.observe(stage);
  document.addEventListener('visibilitychange',sync);
  preference.addEventListener('change',sync);
  addEventListener('pagehide',()=>{tour?.stop();observer.disconnect();mounted.destroy();},{once:true});
 }
};
