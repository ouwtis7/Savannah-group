const menuButton=document.querySelector('.menu-toggle');
const navigation=document.querySelector('#navigation');
function closeMenu(){navigation.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open navigation');}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';navigation.classList.toggle('open',open);menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
navigation.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&navigation.classList.contains('open')){closeMenu();menuButton.focus();}});
document.addEventListener('click',event=>{if(!event.target.closest('.header'))closeMenu();});
const themeButton=document.querySelector('.theme-toggle');
function applyTheme(dark){document.documentElement.classList.toggle('dark',dark);document.body.classList.toggle('dark',dark);themeButton.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');themeButton.setAttribute('aria-pressed',String(dark));}
try{applyTheme(localStorage.getItem('savanna-theme')==='dark');}catch{}
themeButton.addEventListener('click',()=>{const dark=!document.body.classList.contains('dark');applyTheme(dark);try{localStorage.setItem('savanna-theme',dark?'dark':'light');}catch{}});
document.querySelector('#year').textContent=new Date().getFullYear();
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const reading=document.querySelector('.reading-reveal');
const originalText=reading?.textContent||'';
let words=[];let queued=false;
function updateReading(){queued=false;if(!words.length||reducedMotion.matches)return;const box=reading.getBoundingClientRect();const progress=Math.min(1,Math.max(0,(innerHeight*.9-box.top)/(innerHeight*.48)));words.forEach((word,index)=>word.classList.toggle('read',index<Math.ceil(progress*words.length)));}
function setupReading(){if(!reading)return;reading.textContent=originalText;reading.classList.remove('is-enhanced');words=[];if(reducedMotion.matches)return;reading.textContent="";for(const word of originalText.split(' ')){const span=document.createElement('span');span.textContent=word;reading.append(span,document.createTextNode(' '));words.push(span);}reading.classList.add('is-enhanced');updateReading();}
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(updateReading);}},{passive:true});
addEventListener('resize',()=>{if(innerWidth>820)closeMenu();updateReading();});
reducedMotion.addEventListener('change',setupReading);setupReading();

document.querySelectorAll('.page-subnav a').forEach(link=>{if(new URL(link.href).pathname===location.pathname&&!link.hash)link.setAttribute('aria-current','page');});
const filterButtons=[...document.querySelectorAll('[data-filter]')];
const searchInput=document.querySelector('#insight-search');
let selectedFilter='all';
function filterInsights(){const query=(searchInput?.value||'').toLowerCase().trim();let count=0;document.querySelectorAll('[data-category]').forEach(card=>{const matches=(selectedFilter==='all'||card.dataset.category===selectedFilter)&&card.textContent.toLowerCase().includes(query);card.hidden=!matches;if(matches)count++;});const empty=document.querySelector('.empty-results');if(empty)empty.hidden=count>0;const result=document.querySelector('.results-count');if(result)result.textContent=`${count} ${count===1?'insight':'insights'} shown`;}
filterButtons.forEach(button=>button.addEventListener('click',()=>{selectedFilter=button.dataset.filter;filterButtons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));filterInsights();}));
searchInput?.addEventListener('input',filterInsights);if(searchInput)filterInsights();
const enquiryForm=document.querySelector('#enquiry-form');
if(enquiryForm){
 const service=new URLSearchParams(location.search).get('service');if(service){const radio=[...enquiryForm.querySelectorAll('[name=service]')].find(input=>input.value===service);if(radio)radio.checked=true;}
 const status=document.querySelector('#form-status'),button=enquiryForm.querySelector('button[type=submit]');
 enquiryForm.addEventListener('submit',async event=>{
  event.preventDefault();if(button.disabled||!(enquiryForm.validateSteps?enquiryForm.validateSteps():enquiryForm.reportValidity()))return;
  const data=Object.fromEntries(new FormData(enquiryForm));if(data.projectStage)data.message+=`\n\nProject stage: ${data.projectStage}`;delete data.projectStage;const label=button.innerHTML;
  button.disabled=true;button.textContent='Sending…';enquiryForm.setAttribute('aria-busy','true');status.hidden=true;
  try{
   const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(45000)});
   const result=await response.json();if(!response.ok)throw Error(result.message||'Your message could not be sent. Please try again.');
   status.textContent=result.message;status.dataset.state='success';enquiryForm.reset();
  }catch(error){status.textContent=error.name==='TimeoutError'?'The request timed out. Please email info@savannahgroup.com if you need to confirm receipt.':error instanceof TypeError?'Could not connect. Check your connection and try again.':error.message;status.dataset.state='error';}
  finally{button.disabled=false;button.innerHTML=label;enquiryForm.removeAttribute('aria-busy');status.hidden=false;status.focus();}
 });
}
