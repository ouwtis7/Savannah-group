// Scroll-linked character reveal adapted from the supplied Text Reveal Scroll helper.
(() => {
 const main=document.querySelector('body > main');if(!main)return;
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 const selector='h2,.section-label,.section-intro,.savanna-bento .intro p,.page-hero h1,.page-hero p,.page-callout p,.practice-detail > .lead,.approach-close > p,.people-preview h2 + p';
 const items=[...main.querySelectorAll(selector)].filter(el=>!el.closest('.hero,.hero-note,.prism-card,.team-card,.insight-card,.footer-wordmark,.contact-details,.enquiry-form')&&!el.parentElement.closest(selector)).map(el=>({el,original:el.innerHTML,segments:[]}));
 let frame=0;const visible=new Set();
 const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting)visible.add(entry.target);else visible.delete(entry.target);}schedule();},{rootMargin:'200px 0px',threshold:0});
 function update(){frame=0;if(preference.matches)return;for(const item of items){if(!visible.has(item.el))continue;const box=item.el.getBoundingClientRect(),progress=Math.min(1,Math.max(0,(innerHeight*.94-box.top)/(innerHeight*.28))),count=progress*item.segments.length,lit=Math.floor(count);item.segments.forEach((span,i)=>{const opacity=i<lit?1:i===lit?.2+(count-lit)*.8:.2;const value=String(Math.round(opacity*1000)/1000);if(span.style.opacity!==value)span.style.opacity=value;});}}
 function schedule(){if(!frame&&!preference.matches)frame=requestAnimationFrame(update);}
 function setup(){cancelAnimationFrame(frame);frame=0;observer.disconnect();visible.clear();for(const item of items){item.el.innerHTML=item.original;item.segments=[];item.el.classList.toggle('scroll-text-reveal',!preference.matches);if(preference.matches)continue;const walker=document.createTreeWalker(item.el,NodeFilter.SHOW_TEXT,{acceptNode:node=>node.parentElement.closest('svg,[aria-hidden="true"]')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);for(const node of nodes){const fragment=document.createDocumentFragment();for(const char of node.textContent){if(/\s/.test(char)){fragment.append(document.createTextNode(char));continue;}const span=document.createElement('span');span.className='reveal-character';span.textContent=char;span.style.opacity='.2';fragment.append(span);item.segments.push(span);}node.replaceWith(fragment);}observer.observe(item.el);}schedule();}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});preference.addEventListener('change',setup);setup();document.fonts.ready.then(schedule);
})();

