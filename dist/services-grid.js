// Canvas adaptation of the reference's Lens grid: radius 350, force 30.
(() => {
 const section=document.querySelector('body > main .services');if(!section)return;
 const canvas=document.createElement('canvas');canvas.className='services-grid-canvas';canvas.setAttribute('aria-hidden','true');const ctx=canvas.getContext('2d');if(!ctx)return;section.prepend(canvas);section.classList.add('has-grid-background');
 const calm=matchMedia('(prefers-reduced-motion: reduce)');let width=0,height=0,dpr=1,frame=0,last=0,visible=false,active=0,inside=false;let mouse={x:0,y:0},target={x:0,y:0};
 function draw(){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);const step=42,scale=height/828.427,radius=350*scale;const points=[],cols=Math.ceil(width/step)+3,rows=Math.ceil(height/step)+3;
 for(let y=0;y<rows;y++){const row=[];for(let x=0;x<cols;x++){const px=x*step-step,py=y*step-step,dx=px-mouse.x,dy=py-mouse.y;const falloff=Math.exp(-Math.pow(Math.hypot(dx,dy)/(radius*.4),2))*active;const perspective=1000/(1000-falloff*75);row.push({x:width/2+(px+dx*falloff*.35-width/2)*perspective,y:height/2+(py+dy*falloff*.35-height/2)*perspective,size:2.3+falloff*1.2});}points.push(row);}
 ctx.fillStyle='#cbd0d4';for(const row of points)for(const p of row){ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();}}
 function tick(now){frame=0;const dt=last?Math.min((now-last)/1000,.05):.016;last=now;active+=((inside?1:0)-active)*Math.min(1,10*dt);mouse.x+=(target.x-mouse.x)*Math.min(1,12*dt);mouse.y+=(target.y-mouse.y)*Math.min(1,12*dt);draw();if(visible&&!document.hidden&&!calm.matches&&(inside||active>.001))frame=requestAnimationFrame(tick);}
 function wake(){if(!frame&&visible&&!document.hidden&&!calm.matches){last=0;frame=requestAnimationFrame(tick);}}
 section.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const box=section.getBoundingClientRect();target={x:e.clientX-box.left,y:e.clientY-box.top};if(!inside&&active<.01)mouse={...target};inside=true;wake();});section.addEventListener('pointerleave',()=>{inside=false;wake();});
 new ResizeObserver(()=>{width=section.clientWidth;height=section.clientHeight;dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);draw();}).observe(section);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)wake();else{cancelAnimationFrame(frame);frame=0;}}).observe(section);
 calm.addEventListener('change',()=>{cancelAnimationFrame(frame);frame=0;active=0;draw();wake();});document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else wake();});
})();
