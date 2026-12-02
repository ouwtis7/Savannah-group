/* Keep the Hairline kernel and figures intact; adapt only their site host. */
HL.inject(document);
window.hairline=figure=>{
 for(const stage of document.querySelectorAll(`[data-figure="${figure.name}"]`)){
  stage.dataset.hairline=figure.name;
  const svg=HL.mk('svg',{viewBox:'0 0 400 320','aria-hidden':'true'},stage);
  const read=document.createElement('span');read.hidden=true;stage.append(read);
  const mounted=figure.mount({stage,svg,read},figure.range[1]);
  stage.closest('.featureCard').addEventListener('focus',()=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const tour=HL.tour(stage,figure.tour);stage.closest('.featureCard').addEventListener('blur',()=>tour.stop(),{once:true});}});
  addEventListener('pagehide',()=>mounted.destroy(),{once:true});
 }
};
