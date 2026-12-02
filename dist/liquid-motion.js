import {spring,ease,curl,contour,scratch} from './liquid-geometry.js';
// Beneath Reveal's published settings and spring/trail equations, adapted to the
// existing Savanna theme rendering instead of the reference's color inversion.
export function attachLiquidReveal(lens,content,allowed){
 const size=matchMedia('(pointer:coarse)').matches?80:110,trail=1000,flow=.9,smear=.5,speed=.65,delay=150;
 const state=()=>({x:0,v:0});const x=state(),y=state(),velocity=state(),presence=state(),hold=state(),linkFade=state();
 const field=scratch(),noise={x:0,y:0};let drops=[],frame=0,last=0,px=0,py=0,seedX=0,seedY=0,ux=1,uy=0,lastMove=-Infinity,downAt=0,pressed=false,inside=false,started=false,introAt=-1,enteredLink=0,link=null,touchStart=null;
 const rim=document.createElementNS('http://www.w3.org/2000/svg','svg');rim.classList.add('liquid-rim');rim.setAttribute('aria-hidden','true');
 const outline=document.createElementNS(rim.namespaceURI,'path');outline.setAttribute('fill','none');outline.setAttribute('stroke-width','2');rim.append(outline);
 const underline=document.createElementNS(rim.namespaceURI,'path');underline.setAttribute('fill','none');underline.setAttribute('stroke-width','1');rim.append(underline);document.body.append(rim);
 function spawn(now,dx,dy,r,options={}){drops.push({x:dx,y:dy,r,born:now,vx:0,vy:0,life:1,grow:0,from:0,jit:0,e:0,ux:1,uy:0,...options});if(drops.length>64)drops.shift();}
 function splash(now){spawn(now,px,py,size*1.6,{grow:220,life:1.2});const v=Math.hypot(x.v/60,y.v/60),moving=v>6,angle=Math.atan2(y.v,x.v);for(let i=0;i<5;i++){const a=moving?angle+(i/4*2-1)*50*Math.PI/180+(Math.random()-.5)*.2:i/5*Math.PI*2+Math.random()*.6;const force=8+Math.random()*4+(moving?.6*v:0);spawn(now,px,py,size*.42,{vx:Math.cos(a)*force,vy:Math.sin(a)*force,ux:Math.cos(a),uy:Math.sin(a),grow:120,life:.9+Math.random()*.3});}}
 function tick(now){
  frame=0;if(!allowed()||document.hidden){hide();return;}
  const ms=last?Math.min(64,now-last):16.7,dt=ms/16.7;last=now;
  spring(x,px,1225,70,ms);spring(y,py,1225,70,ms);
  const vx=x.v/60,vy=y.v/60,v=Math.hypot(vx,vy);if(v>.5){ux=vx/v;uy=vy/v;}
  spring(velocity,Math.min(1,v/40),260,32,ms);
  const holding=pressed&&now-downAt>180;
  spring(hold,holding?1:0,holding?120:520,holding?22:46,ms);
  const growth=1+1.2*Math.max(0,Math.min(1,hold.x));
  const radius=size*(1+speed*(.6*velocity.x-.3))*growth;
  const spacing=Math.max(4,radius*.36);let distance=Math.hypot(x.x-seedX,y.x-seedY);
  while(started&&distance>=spacing){seedX+=(x.x-seedX)/distance*spacing;seedY+=(y.x-seedY)/distance*spacing;distance-=spacing;spawn(now,seedX,seedY,radius,{vx:vx*smear*.35,vy:vy*smear*.35,e:velocity.x,ux,uy,life:1+(Math.random()-.5)*.6,jit:(Math.random()-.5)*.3,grow:140,from:.55});}
  const onLink=!!link&&now-enteredLink>=delay;
  spring(linkFade,onLink?1:0,onLink?320:900,onLink?34:60,ms);const fade=(1-Math.min(1,Math.max(0,linkFade.x)))**2;
  const lobes=[];const damp=.92**dt;
  for(let i=drops.length-1;i>=0;i--){const d=drops[i],age=now-d.born,life=trail*d.life;if(age>=life){drops.splice(i,1);continue;}const a=age/life;
   curl(d.x/(3*size)+now*.00005,d.y/(3*size)-now*.00003,noise);const drift=flow*1.4*Math.min(1,a*2);d.x+=noise.x*drift*dt+d.vx*dt;d.y+=noise.y*drift*dt+d.vy*dt;d.vx*=damp;d.vy*=damp;
   const grow=d.grow?d.from+(1-d.from)*ease(Math.min(1,age/d.grow)):1;const decay=a<.2?1:(1-(a-.2)/.8)**1.4;
   const r=d.r*(1+d.jit*Math.min(1,a*2))*grow*decay*(1+.9*flow*a*(1-a))*fade;
   if(r>.5)lobes.push({kind:'lobe',x:d.x,y:d.y,r,ux:d.ux,uy:d.uy,s:1+.5*d.e*speed*Math.max(0,1-a/.4)});
  }
  const moving=inside&&now-lastMove<150;
  spring(presence,moving||pressed?1:0,moving||pressed?625:36,moving||pressed?50:12,ms);
  let pulse=1;if(introAt>=0){const t=now-introAt;if(t<260)pulse=1+.4*ease(t/260);else if(t<620)pulse=1+.4*(1-ease((t-260)/360));else introAt=-1;}
  if(presence.x>.002)lobes.push({kind:'lobe',x:x.x,y:y.x,r:radius*Math.max(0,Math.min(1,presence.x))*pulse*fade,ux,uy,s:1+.5*velocity.x*speed});
  const shape=contour(lobes,innerWidth,innerHeight,size,field,4,8000);
  lens.style.clipPath=shape?`path(evenodd, '${shape}')`:'path("M0 0")';lens.classList.toggle('is-visible',!!shape);outline.setAttribute('d',shape);
  const light=lens.classList.contains('is-light');outline.setAttribute('stroke',light?'rgba(8,45,60,.35)':'rgba(255,255,255,.6)');
  if(false){const b=link.getBoundingClientRect();underline.setAttribute('d',`M ${b.left} ${b.bottom+4} H ${b.right}`);underline.setAttribute('stroke',document.body.classList.contains('dark')?'#fff':'#082d3c');underline.style.opacity=String(linkFade.x);}else underline.setAttribute('d','');
  content.style.transform=`translateY(${-scrollY}px)`;
  if(drops.length||presence.x+Math.abs(presence.v)>.002||Math.abs(x.v)+Math.abs(y.v)>1||pressed||Math.abs(linkFade.x-(onLink?1:0))>.002||link&&!onLink||introAt>=0)frame=requestAnimationFrame(tick);else last=0;
 }
 function wake(){if(!frame&&allowed())frame=requestAnimationFrame(tick);}
 function hide(){cancelAnimationFrame(frame);frame=0;last=0;inside=false;started=false;pressed=false;drops=[];link=null;lens.classList.remove('is-visible');outline.setAttribute('d','');underline.setAttribute('d','');}
 document.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||!allowed())return;px=e.clientX;py=e.clientY;const now=performance.now();if(!started){x.x=seedX=px;y.x=seedY=py;x.v=y.v=0;presence.x=presence.v=0;started=true;introAt=now;}inside=true;lastMove=now;const target=e.target.closest('a,button,[role=button]');const box=target?.getBoundingClientRect();const next=box&&Math.max(box.width,box.height)<=240?target:null;if(next!==link){link=next;enteredLink=now;}wake();});
 document.addEventListener('pointerdown',e=>{if(!allowed())return;if(e.pointerType==='touch'){touchStart={x:e.clientX,y:e.clientY,t:performance.now()};return;}if(e.button!==0)return;px=e.clientX;py=e.clientY;pressed=true;downAt=performance.now();if(!link)splash(downAt);wake();});
 document.addEventListener('pointerup',e=>{if(e.pointerType==='touch'){if(touchStart&&Math.hypot(e.clientX-touchStart.x,e.clientY-touchStart.y)<10&&performance.now()-touchStart.t<300&&allowed()){px=x.x=seedX=e.clientX;py=y.x=seedY=e.clientY;x.v=y.v=0;splash(performance.now());wake();}touchStart=null;return;}if(pressed&&performance.now()-downAt>180&&!link)splash(performance.now());pressed=false;wake();});
 document.addEventListener('pointercancel',()=>{touchStart=null;pressed=false;});
 document.documentElement.addEventListener('pointerleave',()=>{inside=false;pressed=false;link=null;wake();});
 window.addEventListener('blur',hide);document.addEventListener('keydown',hide);document.addEventListener('visibilitychange',()=>{if(document.hidden)hide();});window.addEventListener('scroll',wake,{passive:true});
 return {hide,wake};
}
