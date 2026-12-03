(()=>{
 const form=document.querySelector('.stepped-form');if(!form)return;
 const panels=[...form.querySelectorAll('.form-step')],tabs=[...form.querySelectorAll('[role=tab]')],back=form.querySelector('.form-back'),next=form.querySelector('.form-next'),send=form.querySelector('[type=submit]');let current=0;
 form.noValidate=true;
 function show(index,focus=false){current=index;panels.forEach((p,i)=>p.hidden=i!==index);tabs.forEach((t,i)=>{t.setAttribute('aria-selected',String(i===index));t.tabIndex=i===index?0:-1;});back.hidden=index===0;next.hidden=index===2;send.hidden=index!==2;form.querySelector('.step-count').textContent=`Step ${index+1} of 3`;if(focus)tabs[index].focus();}
 function valid(index){const invalid=[...panels[index].querySelectorAll('input,select,textarea')].find(el=>!el.checkValidity());if(invalid){show(index);invalid.reportValidity();invalid.focus();return false;}return true;}
 function go(index){if(index>current){for(let i=0;i<index;i++)if(!valid(i))return;}show(index,true);}
 tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>go(i));tab.addEventListener('keydown',e=>{let n;if(e.key==='ArrowRight')n=Math.min(2,i+1);if(e.key==='ArrowLeft')n=Math.max(0,i-1);if(e.key==='Home')n=0;if(e.key==='End')n=2;if(n!==undefined){e.preventDefault();go(n);}});});
 next.addEventListener('click',()=>go(current+1));back.addEventListener('click',()=>go(current-1));
 form.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'&&current<2){e.preventDefault();go(current+1);}});
 form.validateSteps=()=>{for(let i=0;i<3;i++)if(!valid(i))return false;return true;};
 form.addEventListener('reset',()=>show(0));show(0);
})();
