/* Vanilla adaptation of the supplied Dot Grid Background. Transparent canvas;
   reference defaults: 3px dots, 28px grid, 100px influence, 1.5rad/s orbit. */
(()=>{
 const host=document.querySelector('.contact-page-background');if(!host)return;
 const canvas=document.createElement('canvas');canvas.className='contact-dots';canvas.setAttribute('aria-hidden','true');host.prepend(canvas);
 const ctx=canvas.getContext('2d');if(!ctx)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let dots=[],width=0,height=0,dpr=1,frame=0,last=0,angle=0,visible=false,hover=false;const mouse={x:-9999,y:-9999};
 const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
 function draw(){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,width,height);
  for(const d of dots){let x=d.x,y=d.y,scale=1,alpha=.3;const distance=Math.hypot(d.x-mouse.x,d.y-mouse.y);
   if(hover&&!reduced.matches&&distance<100&&distance>0){const t=distance/100,influence=smooth(1-t),radius=(1-t)*28*.7*influence,theta=angle*d.speed+d.phase;
    const lx=Math.cos(theta),ly=Math.sin(theta)*Math.cos(d.tilt),lz=Math.sin(theta)*Math.sin(d.tilt),depth=.75+.25*((lz+1)*.5);
    x+=(lx*Math.cos(d.rotation)-ly*Math.sin(d.rotation))*radius;y+=(lx*Math.sin(d.rotation)+ly*Math.cos(d.rotation))*radius;
    scale=(1+.8*influence)*depth;alpha=(.3+.7*influence)*depth;
   }ctx.beginPath();ctx.arc(x,y,1.5*scale,0,Math.PI*2);ctx.fillStyle=`rgba(136,136,136,${alpha})`;ctx.fill();
  }
 }
 function stop(){cancelAnimationFrame(frame);frame=0;last=0;}
 function tick(now){frame=0;angle+=1.5*Math.min((now-(last||now))/1000,.05);last=now;draw();if(hover&&visible&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(tick);}
 function wake(){if(!frame&&visible&&!document.hidden&&!reduced.matches){last=0;frame=requestAnimationFrame(tick);}}
 host.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=host.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;hover=true;wake();});
 host.addEventListener('pointerleave',()=>{hover=false;stop();draw();});
 const resize=new ResizeObserver(()=>{width=host.clientWidth;height=host.clientHeight;dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);dots=[];for(let y=0;y<height+56;y+=28)for(let x=0;x<width+56;x+=28)dots.push({x,y,tilt:Math.random()*Math.PI,rotation:Math.random()*Math.PI*2,phase:Math.random()*Math.PI*2,speed:.7+Math.random()*.6});draw();});resize.observe(host);
 const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)wake();else stop();});observer.observe(host);
 reduced.addEventListener('change',()=>{stop();draw();if(hover)wake();});document.addEventListener('visibilitychange',()=>document.hidden?stop():wake());
 addEventListener('pagehide',()=>{stop();resize.disconnect();observer.disconnect();},{once:true});
})();
