import {attachLiquidReveal} from './liquid-motion.js';
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
const finePointer=matchMedia('(hover:hover) and (pointer:fine)');
document.querySelectorAll('.prism-card').forEach(card=>{
 const slices=[...card.querySelectorAll('.prism-slice')];
 let settleTimer;card.dataset.face=card.classList.contains('image-first')?'photo':'color';
 new ResizeObserver(()=>card.style.setProperty('--depth',`${card.clientWidth/10/(2*Math.sqrt(3))}px`)).observe(card);
 function turn(on,event){clearTimeout(settleTimer);delete card.dataset.face;const box=card.getBoundingClientRect();const origin=event?.clientX===undefined?4.5:Math.max(0,Math.min(9,(event.clientX-box.left)/box.width*10));slices.forEach((slice,i)=>slice.style.setProperty('--delay',`${Math.abs(i-origin)*32}ms`));card.classList.toggle('is-turned',on);const face=on!==card.classList.contains('image-first')?'photo':'color';if(motionPreference.matches)card.dataset.face=face;else settleTimer=setTimeout(()=>{card.dataset.face=face;},1200);}
 card.addEventListener('pointerenter',e=>{if(finePointer.matches)turn(true,e);});
 card.addEventListener('pointerleave',()=>turn(false));card.addEventListener('focus',()=>turn(true));card.addEventListener('blur',()=>turn(false));
 if(!finePointer.matches)new IntersectionObserver(entries=>{for(const entry of entries)turn(entry.isIntersecting);},{threshold:.65}).observe(card);
});

// Isolated rendering lets the reveal use the opposite theme without changing controls.
const lens=document.createElement('div');lens.className='theme-lens';lens.setAttribute('aria-hidden','true');lens.inert=true;
const lensShadow=lens.attachShadow({mode:'open'});
for(const href of ['styles.css','pages.css','interactions.css','bento.css','fonts.css','refinements.css']){const sheet=document.createElement('link');sheet.rel='stylesheet';sheet.href=href;lensShadow.append(sheet);}
for(const style of document.head.querySelectorAll('style'))lensShadow.append(style.cloneNode(true));
const lensContent=document.createElement('body');lensContent.className='theme-lens-content';lensShadow.append(lensContent);document.body.append(lens);
const grainLayer=document.createElement('div');grainLayer.className='liquid-grain';lensShadow.append(grainLayer);
let refreshTimer=0;
let overMap=false;
document.addEventListener('pointermove',e=>{overMap=Boolean(e.target.closest?.('.world-map-background,.has-grid-background,.service-figure,.team-grid,.enquiry-form,.contact-page-background,.insights,input,textarea,select'));},true);
const lensAllowed=()=>innerWidth>820&&finePointer.matches&&!motionPreference.matches&&!overMap;
function refreshLens(){
 const revealLight=document.body.classList.contains('dark');lens.classList.toggle('is-light',revealLight);
 lensContent.className=`theme-lens-content${revealLight?'':' dark'}${document.body.classList.contains('inner-page')?' inner-page':''}`;
 lensContent.replaceChildren();
 for(const source of document.querySelectorAll('body > header,body > main')){
  const clone=source.cloneNode(true);
  // IDs stay scoped inside the shadow root so ID-based layout rules remain identical.
  const live=[source,...source.querySelectorAll('*')], copies=[clone,...clone.querySelectorAll('*')];
  live.forEach((el,i)=>{const style=getComputedStyle(el);if(style.transform!=='none')copies[i].style.transform=style.transform;});
  clone.querySelectorAll('script').forEach(e=>e.remove());
  const originals=source.querySelectorAll('canvas');clone.querySelectorAll('canvas').forEach((c,i)=>{try{c.getContext('2d').drawImage(originals[i],0,0);}catch{}});
  const inputs=source.querySelectorAll('input,textarea,select');clone.querySelectorAll('input,textarea,select').forEach((input,i)=>{input.value=inputs[i].value;});
  const videos=source.querySelectorAll('video');clone.querySelectorAll('video').forEach((video,i)=>{const canvas=document.createElement('canvas');canvas.className=video.className;canvas.dataset.videoPreview=String(i);canvas.width=videos[i].videoWidth||1280;canvas.height=videos[i].videoHeight||720;video.replaceWith(canvas);try{canvas.getContext('2d').drawImage(videos[i],0,0,canvas.width,canvas.height);}catch{}});
  lensContent.append(clone);
 }
 lensContent.style.width=`${document.documentElement.clientWidth}px`;lensContent.style.transform=`translateY(${-scrollY}px)`;
 const sources=document.querySelectorAll('body > main .approach-timeline');lensContent.querySelectorAll('.approach-timeline').forEach((el,i)=>{el.scrollLeft=sources[i]?.scrollLeft||0;});
}
const liquid=attachLiquidReveal(lens,lensContent,lensAllowed);
document.querySelectorAll('body > main video').forEach(video=>video.addEventListener('timeupdate',()=>{if(!lens.classList.contains('is-visible'))return;const canvas=lensContent.querySelector('[data-video-preview]');if(canvas&&video.readyState>=2){canvas.width=video.videoWidth;canvas.height=video.videoHeight;canvas.getContext('2d').drawImage(video,0,0);}}));
function scheduleRefresh(){if(refreshTimer)return;refreshTimer=requestAnimationFrame(()=>{refreshTimer=0;if(lensAllowed())refreshLens();else liquid.hide();});}
document.addEventListener('input',scheduleRefresh);document.addEventListener('click',scheduleRefresh);window.addEventListener('resize',scheduleRefresh);document.addEventListener('pointerover',scheduleRefresh);document.addEventListener('pointerout',scheduleRefresh);document.addEventListener('scroll',scheduleRefresh,true);
new MutationObserver(scheduleRefresh).observe(document.body,{attributes:true,attributeFilter:['class']});
for(const root of document.querySelectorAll('body > header,body > main'))new MutationObserver(records=>{if(records.some(record=>!record.target.closest?.('svg,.service-figure,.footer-wordmark')))scheduleRefresh();}).observe(root,{attributes:true,childList:true,subtree:true,characterData:true});
motionPreference.addEventListener('change',()=>{liquid.hide();scheduleRefresh();});
document.fonts.ready.then(refreshLens);

