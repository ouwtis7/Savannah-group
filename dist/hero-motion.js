// Orthographic geographic projection keeps countries on a true spherical surface.
(async () => {
 const hero=document.querySelector('body > main .hero-world-map');if(!hero||!window.d3)return;
 let data;try{const response=await fetch('assets/world-countries.json');if(!response.ok)return;data=await response.json();}catch{return;}
 const svg=hero.querySelector('.world-map-svg'),group=svg.querySelector('.world-map-geography'),ns='http://www.w3.org/2000/svg';
 const make=(tag,cls)=>{const node=document.createElementNS(ns,tag);if(cls)node.setAttribute('class',cls);return node;};
 const projection=d3.geoOrthographic().translate([570,300]).scale(290).clipAngle(90).precision(.5),path=d3.geoPath(projection);
 let longitude=-20,frame=0,last=0,lastDraw=0,paused=false,inView=true,active=null,pointer=null;
 const calm=matchMedia('(prefers-reduced-motion: reduce)');
 svg.setAttribute('viewBox','0 0 1000 720');svg.setAttribute('aria-label','Rotating world map with Kenya and the United States highlighted.');hero.classList.add('has-spherical-map');group.replaceChildren();
 const ocean=make('path','map-ocean');group.append(ocean);
 const countries=data.features.map(feature=>{const node=make('path','map-country'+(['USA','KEN'].includes(feature.properties.code)?' has-location':''));node.dataset.country=feature.properties.code;node.dataset.shade=String([...feature.properties.code].reduce((hash,char)=>hash*31+char.charCodeAt(0),0)%5);const title=make('title');title.textContent=feature.properties.name;node.append(title);group.append(node);return {feature,node};});
 // One geographic connection between Savanna's published Kenya and US locations.
 const interpolate=d3.geoInterpolate([36.8219,-1.2921],[-122.2087,47.6815]);
 const connection={type:'LineString',coordinates:Array.from({length:101},(_,i)=>interpolate(i/100))};
 const routeBase=make('path','map-connection-base'),route=make('path','map-connection');
 for(const node of [routeBase,route]){node.setAttribute('aria-hidden','true');group.append(node);}
 const outline=make('path','map-hover-outline');outline.setAttribute('aria-hidden','true');group.append(outline);
 const tip=document.createElement('div');tip.className='map-country-tooltip';tip.hidden=true;tip.setAttribute('aria-hidden','true');hero.append(tip);
 const button=document.createElement('button');button.type='button';button.className='map-motion-toggle';hero.append(button);
 function clear(){active?.classList.remove('is-hovered');active=null;outline.removeAttribute('d');tip.hidden=true;}
 function hover(){if(!pointer)return;const target=document.elementFromPoint(pointer.x,pointer.y)?.closest('.map-country');if(!target||!group.contains(target)){clear();return;}if(active!==target){active?.classList.remove('is-hovered');active=target;active.classList.add('is-hovered');tip.textContent=active.querySelector('title').textContent;tip.hidden=false;}outline.setAttribute('d',active.getAttribute('d')||'');const rect=hero.getBoundingClientRect();tip.style.left=Math.max(12,Math.min(pointer.x-rect.left+16,rect.width-tip.offsetWidth-12))+'px';tip.style.top=Math.max(12,Math.min(pointer.y-rect.top+16,rect.height-tip.offsetHeight-12))+'px';}
 function draw(){projection.rotate([longitude,-12,0]);ocean.setAttribute('d',path({type:'Sphere'}));for(const {feature,node} of countries)node.setAttribute('d',path(feature)||'');const routePath=path(connection)||'';routeBase.setAttribute('d',routePath);route.setAttribute('d',routePath);hover();}
 function running(){return !paused&&!calm.matches&&inView&&!document.hidden;}
 function tick(now){frame=0;if(!running())return;if(!last)last=now;const dt=Math.min((now-last)/1000,.1);last=now;longitude=(longitude+dt*6.8)%360;if(now-lastDraw>=42){draw();lastDraw=now;}frame=requestAnimationFrame(tick);}
 function update(){cancelAnimationFrame(frame);last=0;route.style.animationPlayState=running()?'running':'paused';button.hidden=calm.matches;button.textContent=paused?'Play motion':'Pause motion';button.setAttribute('aria-label',paused?'Play globe rotation':'Pause globe rotation');draw();if(running())frame=requestAnimationFrame(tick);}
 hero.addEventListener('pointermove',e=>{pointer={x:e.clientX,y:e.clientY};hover();});hero.addEventListener('pointerleave',()=>{pointer=null;clear();});button.addEventListener('click',()=>{paused=!paused;update();});calm.addEventListener('change',update);document.addEventListener('visibilitychange',update);new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;update();}).observe(hero);
 function resize(){const width=hero.clientWidth,height=hero.clientHeight;svg.setAttribute('viewBox','0 0 '+width+' '+height);projection.translate([width*(width>820?.62:.5),height*.5]).scale(Math.max(width*.44,height*.48));draw();}
 new ResizeObserver(resize).observe(hero);resize();update();
})();
