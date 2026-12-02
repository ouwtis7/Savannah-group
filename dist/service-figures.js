(()=>{const {Cam,fit,proj,facing,rings,prism,solid,put,mk,seg,poly,ringAt,rrect,circ,unproj,tween,tset,tval,tdone,register,pointer,disposer,clamp}=HL;
function mount({stage,svg,read},value){
 const kind='policy',bag=disposer(),C=Cam(45,.5,1.65);let lift=value,active=-1;
 fit(C,[[-65,-55,0],[65,55,0],[-65,-55,80],[65,55,80]],200,166);
 const P=proj(C),front=facing(C),parts=[];
 function part(x,y,w,d,z,h,r=4){const [ring,inner]=rings(x-w/2,y-d/2,x+w/2,y+d/2,r,1);parts.push({x,y,w,d,z,h,ring,inner,t:tween(0),last:NaN});}
 if(kind==='policy')for(let i=0;i<5;i++)part(-i*3,i*3,100,74,i*7,2,4);
 if(kind==='people'){
  part(0,0,62,50,0,30,18);
  for(const [x,y] of [[-48,-30],[0,-48],[48,-30],[-48,30],[0,48],[48,30]])part(x,y,19,19,0,18,8);
 }
 if(kind==='delivery')for(let i=0;i<6;i++)part((i%3-1)*39,(Math.floor(i/3)-.5)*42,32,34,0,[26,38,30,34,24,45][i],4);
 if(kind==='research')for(let i=0;i<4;i++)part((i-1.5)*29,0,20,46,0,[24,42,58,36][i],3);
 if(kind==='landscape')for(let y=0;y<3;y++)for(let x=0;x<3;x++)part((x-1)*35,(y-1)*35,33,33,0,13+22*Math.exp(-((x-1)**2+(y-.5)**2)),7);
 parts.sort((a,b)=>kind==='policy'?a.z-b.z:a.x+a.y-b.x-b.y);
 const base=solid(svg),[br,bi]=rings(-70,-60,70,60,8,2);put(base,prism(P,front,br,bi,-5,0));
 for(const p of parts){p.el=solid(svg);p.detail=mk('path',{class:'nf lo'},p.el.g);}
 function draw(p,i,delta){if(p.last===delta)return;p.last=delta;const z=p.z+delta,top=z+p.h;put(p.el,prism(P,front,p.ring,p.inner,z,top));
  let d='';
  if(kind==='policy')for(let k=0;k<4;k++)d+=seg(P(p.x-35,p.y-22+k*12,top+.1),P(p.x+25-(k===3?18:0),p.y-22+k*12,top+.1));
  if(kind==='delivery')for(const off of [-8,8])d+=seg(P(p.x+off,p.y-p.d/2+3,top+.1),P(p.x+off,p.y+p.d/2-3,top+.1));
  if(kind==='research')for(let k=8;k<p.h;k+=8)d+=seg(P(p.x+p.w/2,p.y+p.d/2-6,z+k),P(p.x+p.w/2,p.y+p.d/2,z+k));
  if(kind==='people'&&p.w>30)d=poly(ringAt(P,rrect(-24,-18,24,18,12,8),top+.1));
  if(kind==='landscape')d=poly(ringAt(P,rrect(p.x-10,p.y-10,p.x+10,p.y+10,5,5),top+.1));
  p.detail.setAttribute('d',d);
 }
 const loop=register(stage,(_dt,now)=>{let moving=false;parts.forEach((p,i)=>{draw(p,i,tval(p.t,now));if(!tdone(p.t,now))moving=true;});return moving;});bag.add(loop.unregister);
 function choose(index){if(index===active)return;const from=index<0?active:index;active=index;const now=performance.now();parts.forEach((p,i)=>{const distance=Math.abs(i-from);tset(p.t,index<0?0:lift*Math.max(0,1-Math.max(0,index-i)*.34),now,Math.max(0,index-i)*40);p.el.sil.classList.toggle('hi',i===(index<0?parts.length-1:index));});read.textContent=index<0?'rest':String(index+1).padStart(2,'0');loop.wake();}
 function hit([sx,sy]){let nearest=-1,best=Infinity;parts.forEach((p,i)=>{const q=P(p.x,p.y,p.z+p.h),dist=Math.hypot(sx-q[0],sy-q[1]);if(dist<best){best=dist;nearest=i;}});return best<115?nearest:-1;}
 parts.forEach((p,i)=>{draw(p,i,0);p.el.sil.classList.toggle('hi',i===parts.length-1);});read.textContent='rest';
 bag.add(pointer(stage,{move:p=>choose(hit(p)),leave:()=>choose(-1)}));bag.add(()=>svg.replaceChildren());
 return {set(v){lift=clamp(v,0,30);const previous=active;active=-2;choose(previous);},destroy:bag.dispose};
}
hairline({name:'policy-pages',means:'A stack of policy pages: the selected sheet lifts, revealing the layers of evidence beneath.',rules:[1,2,4,5,7,8,9,10],range:[5,16,28],tour:[[150,150],[240,120],[260,190],null],mount});

})();
(()=>{const {Cam,fit,proj,facing,rings,prism,solid,put,mk,seg,poly,ringAt,rrect,circ,unproj,tween,tset,tval,tdone,register,pointer,disposer,clamp}=HL;
function mount({stage,svg,read},value){
 const kind='people',bag=disposer(),C=Cam(45,.5,1.65);let lift=value,active=-1;
 fit(C,[[-65,-55,0],[65,55,0],[-65,-55,80],[65,55,80]],200,166);
 const P=proj(C),front=facing(C),parts=[];
 function part(x,y,w,d,z,h,r=4){const [ring,inner]=rings(x-w/2,y-d/2,x+w/2,y+d/2,r,1);parts.push({x,y,w,d,z,h,ring,inner,t:tween(0),last:NaN});}
 if(kind==='policy')for(let i=0;i<5;i++)part(-i*3,i*3,100,74,i*7,2,4);
 if(kind==='people'){
  part(0,0,62,50,0,30,18);
  for(const [x,y] of [[-48,-30],[0,-48],[48,-30],[-48,30],[0,48],[48,30]])part(x,y,19,19,0,18,8);
 }
 if(kind==='delivery')for(let i=0;i<6;i++)part((i%3-1)*39,(Math.floor(i/3)-.5)*42,32,34,0,[26,38,30,34,24,45][i],4);
 if(kind==='research')for(let i=0;i<4;i++)part((i-1.5)*29,0,20,46,0,[24,42,58,36][i],3);
 if(kind==='landscape')for(let y=0;y<3;y++)for(let x=0;x<3;x++)part((x-1)*35,(y-1)*35,33,33,0,13+22*Math.exp(-((x-1)**2+(y-.5)**2)),7);
 parts.sort((a,b)=>kind==='policy'?a.z-b.z:a.x+a.y-b.x-b.y);
 const base=solid(svg),[br,bi]=rings(-70,-60,70,60,8,2);put(base,prism(P,front,br,bi,-5,0));
 for(const p of parts){p.el=solid(svg);p.detail=mk('path',{class:'nf lo'},p.el.g);}
 function draw(p,i,delta){if(p.last===delta)return;p.last=delta;const z=p.z+delta,top=z+p.h;put(p.el,prism(P,front,p.ring,p.inner,z,top));
  let d='';
  if(kind==='policy')for(let k=0;k<4;k++)d+=seg(P(p.x-35,p.y-22+k*12,top+.1),P(p.x+25-(k===3?18:0),p.y-22+k*12,top+.1));
  if(kind==='delivery')for(const off of [-8,8])d+=seg(P(p.x+off,p.y-p.d/2+3,top+.1),P(p.x+off,p.y+p.d/2-3,top+.1));
  if(kind==='research')for(let k=8;k<p.h;k+=8)d+=seg(P(p.x+p.w/2,p.y+p.d/2-6,z+k),P(p.x+p.w/2,p.y+p.d/2,z+k));
  if(kind==='people'&&p.w>30)d=poly(ringAt(P,rrect(-24,-18,24,18,12,8),top+.1));
  if(kind==='landscape')d=poly(ringAt(P,rrect(p.x-10,p.y-10,p.x+10,p.y+10,5,5),top+.1));
  p.detail.setAttribute('d',d);
 }
 const loop=register(stage,(_dt,now)=>{let moving=false;parts.forEach((p,i)=>{draw(p,i,tval(p.t,now));if(!tdone(p.t,now))moving=true;});return moving;});bag.add(loop.unregister);
 function choose(index){if(index===active)return;const from=index<0?active:index;active=index;const now=performance.now();parts.forEach((p,i)=>{const distance=Math.abs(i-from);tset(p.t,index<0?0:lift*Math.max(0,1-distance*.34),now,distance*40);p.el.sil.classList.toggle('hi',i===(index<0?parts.length-1:index));});read.textContent=index<0?'rest':String(index+1).padStart(2,'0');loop.wake();}
 function hit([sx,sy]){let nearest=-1,best=Infinity;parts.forEach((p,i)=>{const q=P(p.x,p.y,p.z+p.h),dist=Math.hypot(sx-q[0],sy-q[1]);if(dist<best){best=dist;nearest=i;}});return best<115?nearest:-1;}
 parts.forEach((p,i)=>{draw(p,i,0);p.el.sil.classList.toggle('hi',i===parts.length-1);});read.textContent='rest';
 bag.add(pointer(stage,{move:p=>choose(hit(p)),leave:()=>choose(-1)}));bag.add(()=>svg.replaceChildren());
 return {set(v){lift=clamp(v,0,30);const previous=active;active=-2;choose(previous);},destroy:bag.dispose};
}
hairline({name:'roundtable',means:'Seats around a shared table lift toward the conversation under the pointer.',rules:[1,2,4,5,7,8,9,10],range:[5,16,28],tour:[[150,150],[240,120],[260,190],null],mount});
})();
(()=>{const {Cam,fit,proj,facing,rings,prism,solid,put,mk,seg,poly,ringAt,rrect,circ,unproj,tween,tset,tval,tdone,register,pointer,disposer,clamp}=HL;
function mount({stage,svg,read},value){
 const kind='delivery',bag=disposer(),C=Cam(45,.5,1.65);let lift=value,active=-1;
 fit(C,[[-65,-55,0],[65,55,0],[-65,-55,80],[65,55,80]],200,166);
 const P=proj(C),front=facing(C),parts=[];
 function part(x,y,w,d,z,h,r=4){const [ring,inner]=rings(x-w/2,y-d/2,x+w/2,y+d/2,r,1);parts.push({x,y,w,d,z,h,ring,inner,t:tween(0),last:NaN});}
 if(kind==='policy')for(let i=0;i<5;i++)part(-i*3,i*3,100,74,i*7,2,4);
 if(kind==='people'){
  part(0,0,62,50,0,30,18);
  for(const [x,y] of [[-48,-30],[0,-48],[48,-30],[-48,30],[0,48],[48,30]])part(x,y,19,19,0,18,8);
 }
 if(kind==='delivery')for(let i=0;i<6;i++)part((i%3-1)*39,(Math.floor(i/3)-.5)*42,32,34,0,[26,38,30,34,24,45][i],4);
 if(kind==='research')for(let i=0;i<4;i++)part((i-1.5)*29,0,20,46,0,[24,42,58,36][i],3);
 if(kind==='landscape')for(let y=0;y<3;y++)for(let x=0;x<3;x++)part((x-1)*35,(y-1)*35,33,33,0,13+22*Math.exp(-((x-1)**2+(y-.5)**2)),7);
 parts.sort((a,b)=>kind==='policy'?a.z-b.z:a.x+a.y-b.x-b.y);
 const base=solid(svg),[br,bi]=rings(-70,-60,70,60,8,2);put(base,prism(P,front,br,bi,-5,0));
 for(const p of parts){p.el=solid(svg);p.detail=mk('path',{class:'nf lo'},p.el.g);}
 function draw(p,i,delta){if(p.last===delta)return;p.last=delta;const z=p.z+delta,top=z+p.h;put(p.el,prism(P,front,p.ring,p.inner,z,top));
  let d='';
  if(kind==='policy')for(let k=0;k<4;k++)d+=seg(P(p.x-35,p.y-22+k*12,top+.1),P(p.x+25-(k===3?18:0),p.y-22+k*12,top+.1));
  if(kind==='delivery')for(const off of [-8,8])d+=seg(P(p.x+off,p.y-p.d/2+3,top+.1),P(p.x+off,p.y+p.d/2-3,top+.1));
  if(kind==='research')for(let k=8;k<p.h;k+=8)d+=seg(P(p.x+p.w/2,p.y+p.d/2-6,z+k),P(p.x+p.w/2,p.y+p.d/2,z+k));
  if(kind==='people'&&p.w>30)d=poly(ringAt(P,rrect(-24,-18,24,18,12,8),top+.1));
  if(kind==='landscape')d=poly(ringAt(P,rrect(p.x-10,p.y-10,p.x+10,p.y+10,5,5),top+.1));
  p.detail.setAttribute('d',d);
 }
 const loop=register(stage,(_dt,now)=>{let moving=false;parts.forEach((p,i)=>{draw(p,i,tval(p.t,now));if(!tdone(p.t,now))moving=true;});return moving;});bag.add(loop.unregister);
 function choose(index){if(index===active)return;const from=index<0?active:index;active=index;const now=performance.now();parts.forEach((p,i)=>{const distance=Math.abs(i-from);tset(p.t,index<0?0:lift*Math.max(0,1-distance*.34),now,distance*40);p.el.sil.classList.toggle('hi',i===(index<0?parts.length-1:index));});read.textContent=index<0?'rest':String(index+1).padStart(2,'0');loop.wake();}
 function hit([sx,sy]){let nearest=-1,best=Infinity;parts.forEach((p,i)=>{const q=P(p.x,p.y,p.z+p.h),dist=Math.hypot(sx-q[0],sy-q[1]);if(dist<best){best=dist;nearest=i;}});return best<115?nearest:-1;}
 parts.forEach((p,i)=>{draw(p,i,0);p.el.sil.classList.toggle('hi',i===parts.length-1);});read.textContent='rest';
 bag.add(pointer(stage,{move:p=>choose(hit(p)),leave:()=>choose(-1)}));bag.add(()=>svg.replaceChildren());
 return {set(v){lift=clamp(v,0,30);const previous=active;active=-2;choose(previous);},destroy:bag.dispose};
}
hairline({name:'delivery-blocks',means:'A set of delivery crates rises in a coordinated sequence around the selected workstream.',rules:[1,2,4,5,7,8,9,10],range:[5,16,28],tour:[[150,150],[240,120],[260,190],null],mount});
})();
(()=>{const {Cam,fit,proj,facing,rings,prism,solid,put,mk,seg,poly,ringAt,rrect,circ,unproj,tween,tset,tval,tdone,register,pointer,disposer,clamp}=HL;
function mount({stage,svg,read},value){
 const kind='research',bag=disposer(),C=Cam(45,.5,1.65);let lift=value,active=-1;
 fit(C,[[-65,-55,0],[65,55,0],[-65,-55,80],[65,55,80]],200,166);
 const P=proj(C),front=facing(C),parts=[];
 function part(x,y,w,d,z,h,r=4){const [ring,inner]=rings(x-w/2,y-d/2,x+w/2,y+d/2,r,1);parts.push({x,y,w,d,z,h,ring,inner,t:tween(0),last:NaN});}
 if(kind==='policy')for(let i=0;i<5;i++)part(-i*3,i*3,100,74,i*7,2,4);
 if(kind==='people'){
  part(0,0,62,50,0,30,18);
  for(const [x,y] of [[-48,-30],[0,-48],[48,-30],[-48,30],[0,48],[48,30]])part(x,y,19,19,0,18,8);
 }
 if(kind==='delivery')for(let i=0;i<6;i++)part((i%3-1)*39,(Math.floor(i/3)-.5)*42,32,34,0,[26,38,30,34,24,45][i],4);
 if(kind==='research')for(let i=0;i<4;i++)part((i-1.5)*29,0,20,46,0,[24,42,58,36][i],3);
 if(kind==='landscape')for(let y=0;y<3;y++)for(let x=0;x<3;x++)part((x-1)*35,(y-1)*35,33,33,0,13+22*Math.exp(-((x-1)**2+(y-.5)**2)),7);
 parts.sort((a,b)=>kind==='policy'?a.z-b.z:a.x+a.y-b.x-b.y);
 const base=solid(svg),[br,bi]=rings(-70,-60,70,60,8,2);put(base,prism(P,front,br,bi,-5,0));
 for(const p of parts){p.el=solid(svg);p.detail=mk('path',{class:'nf lo'},p.el.g);}
 function draw(p,i,delta){if(p.last===delta)return;p.last=delta;const z=p.z+delta,top=z+p.h;put(p.el,prism(P,front,p.ring,p.inner,z,top));
  let d='';
  if(kind==='policy')for(let k=0;k<4;k++)d+=seg(P(p.x-35,p.y-22+k*12,top+.1),P(p.x+25-(k===3?18:0),p.y-22+k*12,top+.1));
  if(kind==='delivery')for(const off of [-8,8])d+=seg(P(p.x+off,p.y-p.d/2+3,top+.1),P(p.x+off,p.y+p.d/2-3,top+.1));
  if(kind==='research')for(let k=8;k<p.h;k+=8)d+=seg(P(p.x+p.w/2,p.y+p.d/2-6,z+k),P(p.x+p.w/2,p.y+p.d/2,z+k));
  if(kind==='people'&&p.w>30)d=poly(ringAt(P,rrect(-24,-18,24,18,12,8),top+.1));
  if(kind==='landscape')d=poly(ringAt(P,rrect(p.x-10,p.y-10,p.x+10,p.y+10,5,5),top+.1));
  p.detail.setAttribute('d',d);
 }
 const loop=register(stage,(_dt,now)=>{let moving=false;parts.forEach((p,i)=>{draw(p,i,tval(p.t,now));if(!tdone(p.t,now))moving=true;});return moving;});bag.add(loop.unregister);
 function choose(index){if(index===active)return;const from=index<0?active:index;active=index;const now=performance.now();parts.forEach((p,i)=>{const distance=Math.abs(i-from);tset(p.t,index<0?0:lift*Math.max(0,1-distance*.34),now,distance*40);p.el.sil.classList.toggle('hi',i===(index<0?parts.length-1:index));});read.textContent=index<0?'rest':String(index+1).padStart(2,'0');loop.wake();}
 function hit([sx,sy]){let nearest=-1,best=Infinity;parts.forEach((p,i)=>{const q=P(p.x,p.y,p.z+p.h),dist=Math.hypot(sx-q[0],sy-q[1]);if(dist<best){best=dist;nearest=i;}});return best<115?nearest:-1;}
 parts.forEach((p,i)=>{draw(p,i,0);p.el.sil.classList.toggle('hi',i===parts.length-1);});read.textContent='rest';
 bag.add(pointer(stage,{move:p=>choose(hit(p)),leave:()=>choose(-1)}));bag.add(()=>svg.replaceChildren());
 return {set(v){lift=clamp(v,0,30);const previous=active;active=-2;choose(previous);},destroy:bag.dispose};
}
hairline({name:'research-columns',means:'Research columns rise from a measurement board as the pointer explores the evidence.',rules:[1,2,4,5,7,8,9,10],range:[5,16,28],tour:[[150,150],[240,120],[260,190],null],mount});
})();
(()=>{const {Cam,fit,proj,facing,rings,prism,solid,put,mk,seg,poly,ringAt,rrect,circ,unproj,tween,tset,tval,tdone,register,pointer,disposer,clamp}=HL;
function mount({stage,svg,read},value){
 const kind='landscape',bag=disposer(),C=Cam(45,.5,1.65);let lift=value,active=-1;
 fit(C,[[-65,-55,0],[65,55,0],[-65,-55,80],[65,55,80]],200,166);
 const P=proj(C),front=facing(C),parts=[];
 function part(x,y,w,d,z,h,r=4){const [ring,inner]=rings(x-w/2,y-d/2,x+w/2,y+d/2,r,1);parts.push({x,y,w,d,z,h,ring,inner,t:tween(0),last:NaN});}
 if(kind==='policy')for(let i=0;i<5;i++)part(-i*3,i*3,100,74,i*7,2,4);
 if(kind==='people'){
  part(0,0,62,50,0,30,18);
  for(const [x,y] of [[-48,-30],[0,-48],[48,-30],[-48,30],[0,48],[48,30]])part(x,y,19,19,0,18,8);
 }
 if(kind==='delivery')for(let i=0;i<6;i++)part((i%3-1)*39,(Math.floor(i/3)-.5)*42,32,34,0,[26,38,30,34,24,45][i],4);
 if(kind==='research')for(let i=0;i<4;i++)part((i-1.5)*29,0,20,46,0,[24,42,58,36][i],3);
 if(kind==='landscape')for(let y=0;y<3;y++)for(let x=0;x<3;x++)part((x-1)*35,(y-1)*35,33,33,0,13+22*Math.exp(-((x-1)**2+(y-.5)**2)),7);
 parts.sort((a,b)=>kind==='policy'?a.z-b.z:a.x+a.y-b.x-b.y);
 const base=solid(svg),[br,bi]=rings(-70,-60,70,60,8,2);put(base,prism(P,front,br,bi,-5,0));
 for(const p of parts){p.el=solid(svg);p.detail=mk('path',{class:'nf lo'},p.el.g);}
 function draw(p,i,delta){if(p.last===delta)return;p.last=delta;const z=p.z+delta,top=z+p.h;put(p.el,prism(P,front,p.ring,p.inner,z,top));
  let d='';
  if(kind==='policy')for(let k=0;k<4;k++)d+=seg(P(p.x-35,p.y-22+k*12,top+.1),P(p.x+25-(k===3?18:0),p.y-22+k*12,top+.1));
  if(kind==='delivery')for(const off of [-8,8])d+=seg(P(p.x+off,p.y-p.d/2+3,top+.1),P(p.x+off,p.y+p.d/2-3,top+.1));
  if(kind==='research')for(let k=8;k<p.h;k+=8)d+=seg(P(p.x+p.w/2,p.y+p.d/2-6,z+k),P(p.x+p.w/2,p.y+p.d/2,z+k));
  if(kind==='people'&&p.w>30)d=poly(ringAt(P,rrect(-24,-18,24,18,12,8),top+.1));
  if(kind==='landscape')d=poly(ringAt(P,rrect(p.x-10,p.y-10,p.x+10,p.y+10,5,5),top+.1));
  p.detail.setAttribute('d',d);
 }
 const loop=register(stage,(_dt,now)=>{let moving=false;parts.forEach((p,i)=>{draw(p,i,tval(p.t,now));if(!tdone(p.t,now))moving=true;});return moving;});bag.add(loop.unregister);
 function choose(index){if(index===active)return;const from=index<0?active:index;active=index;const now=performance.now();parts.forEach((p,i)=>{const distance=Math.abs(i-from);tset(p.t,index<0?0:lift*Math.max(0,1-distance*.34),now,distance*40);p.el.sil.classList.toggle('hi',i===(index<0?parts.length-1:index));});read.textContent=index<0?'rest':String(index+1).padStart(2,'0');loop.wake();}
 function hit([sx,sy]){let nearest=-1,best=Infinity;parts.forEach((p,i)=>{const q=P(p.x,p.y,p.z+p.h),dist=Math.hypot(sx-q[0],sy-q[1]);if(dist<best){best=dist;nearest=i;}});return best<115?nearest:-1;}
 parts.forEach((p,i)=>{draw(p,i,0);p.el.sil.classList.toggle('hi',i===parts.length-1);});read.textContent='rest';
 bag.add(pointer(stage,{move:p=>choose(hit(p)),leave:()=>choose(-1)}));bag.add(()=>svg.replaceChildren());
 return {set(v){lift=clamp(v,0,30);const previous=active;active=-2;choose(previous);},destroy:bag.dispose};
}
hairline({name:'growing-landscape',means:'Terraced ground rises gently around the pointer, connecting environmental commitments to place.',rules:[1,2,4,5,7,8,9,10],range:[5,16,28],tour:[[150,150],[240,120],[260,190],null],mount});
})();
