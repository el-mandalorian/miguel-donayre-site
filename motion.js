(()=>{
if(innerWidth<=900)document.querySelector(".spread details")?.removeAttribute("open");
const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const mobile=matchMedia('(max-width:840px),(max-aspect-ratio:9/10)'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
const bar=one('.bar'),photo=one('.portrait img,main>img'),home=one('.landing'),projects=one('.switch');
if(home){
 one('h1 span:last-child').style.setProperty('--delay','215ms');
 all('main nav a').forEach((a,i)=>a.style.setProperty('--delay',(690+i*85)+'ms'));
}
let resetMenu=()=>{};
if(bar){
 const nav=one('.bar nav'),ext=one('.bar .external'),line=document.createElement('span'),btn=document.createElement('button');
 btn.className='menuToggle';btn.innerHTML='Menu<i aria-hidden="true"></i>';btn.setAttribute('aria-controls','siteMenu');nav.id='siteMenu';
 bar.insertBefore(btn,nav);line.className='tracker';line.setAttribute('aria-hidden','true');nav.append(line);nav.classList.add('enhanced');
 const point=(a=nav.querySelector('[aria-current]'))=>{
 if(mobile.matches||!a)return;
 line.style.width=a.offsetWidth+'px';line.style.translate=a.offsetLeft+'px 0';
 };
 const show=open=>{bar.classList.toggle('open',open);btn.setAttribute('aria-expanded',String(open));};
 const layout=()=>{show(false);if(mobile.matches)nav.append(ext);else nav.after(ext);point()};
 btn.onclick=()=>show(!bar.classList.contains('open'));
 document.addEventListener('pointerdown',e=>{if(!bar.contains(e.target))show(false)});
 bar.addEventListener('focusout',e=>{if(!bar.contains(e.relatedTarget))show(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){e.stopImmediatePropagation();show(false);btn.focus()}},true);
 nav.onclick=()=>show(false);resetMenu=()=>show(false);
 nav.querySelectorAll('a').forEach(a=>{a.onmouseenter=a.onfocus=()=>point(a)});
 nav.onmouseleave=nav.onfocusout=()=>point();
 mobile.addEventListener('change',layout);layout();new ResizeObserver(()=>point()).observe(nav);
}
const depth=()=>bar?.classList.toggle('scrolled',scrollY>4);
addEventListener('scroll',depth,{passive:true});
if(projects){
 const key='project-position';
 try {
  const saved=JSON.parse(sessionStorage.getItem(key)||'null');
  sessionStorage.removeItem(key);
  if(saved?.url===location.href && Date.now()-saved.time<10000){
   const restore=()=>scrollTo({top:saved.top,behavior:'instant'});
   restore();
   addEventListener('pagereveal',e=>{e.viewTransition?.skipTransition();restore()},{once:true});
  }
 } catch {}
 projects.addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  try{sessionStorage.setItem(key,JSON.stringify({url:a.href,top:scrollY,time:Date.now()}))}catch{}
  addEventListener('pageswap',e=>e.viewTransition?.skipTransition(),{once:true});
 });
}
all('.story figure a:has(img)').forEach(link=>{
 const d=document.createElement('dialog');d.className='viewer';d.setAttribute('aria-label','Expanded project image');
 d.innerHTML='<button autofocus aria-label="Close image">×</button>';d.append(link.querySelector('img').cloneNode());document.body.append(d);
 link.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();d.showModal();d.scrollTop=0};
 d.onclick=e=>{if(e.target===d||e.target.tagName==='BUTTON')d.close()};
 d.addEventListener('keydown',e=>{if(e.key==='Escape')e.stopPropagation()});
});
const interests=all('.hobbies details'),toggles=new Map();
interests.forEach(d=>{
 const s=d.querySelector('summary');let anim;
 const active=item=>item.open&&!item.classList.contains('closing');
 const keepVisible=()=>{
  const r=s.getBoundingClientRect();
  if(active(d)&&(r.top<bar.offsetHeight+8||r.bottom>innerHeight))
   window.scrollBy({top:r.top-bar.offsetHeight-16,behavior:reduce.matches?'instant':'smooth'});
 };
 s.onclick=e=>{
  e.preventDefault();
  const close=active(d);
  if(!close)for(const other of interests)if(other!==d&&active(other))toggles.get(other)(true);
  toggles.get(d)(close);
 };
 toggles.set(d,close=>{
 const from=d.getBoundingClientRect().height;
 if(reduce.matches||!d.animate){
  anim?.cancel();d.classList.remove('closing');d.style.overflow='';d.open=!close;
  if(!close)keepVisible();
  return;
 }
 anim?.cancel();d.classList.toggle('closing',close);d.open=true;d.style.overflow='hidden';
 const to=close?s.offsetHeight+parseFloat(getComputedStyle(d).borderBottomWidth)+parseFloat(getComputedStyle(d).borderTopWidth):d.getBoundingClientRect().height;
 anim=d.animate([{height:from+'px'},{height:to+'px'}],{duration:close?480:640,easing:'cubic-bezier(.22,.72,.24,1)'});
 if(!close)Array.from(d.children).slice(1).forEach(el=>el.animate([{opacity:0},{opacity:1}],{duration:480}));
 anim.onfinish=()=>{d.open=!close;d.classList.remove('closing');d.style.overflow='';anim=null;if(!close)keepVisible()};
 });
});
if('IntersectionObserver' in window){
 const anims=new WeakMap();
 const obs=new IntersectionObserver(entries=>{
  let step=0;
  for(const {target:el,isIntersecting,boundingClientRect:r} of entries){
   if(!isIntersecting||reduce.matches||!r.height||!el.animate)continue;
   const heading=el.matches('h1,h2,.projects-label,summary');
   const distance=(r.top<innerHeight*.24&&scrollY>0?-1:1)*(heading?40:28);
   anims.get(el)?.cancel();
   anims.set(el,el.animate([
    {opacity:.05,translate:'0 '+distance+'px',scale:heading?'.955':'1'},
    {opacity:1,translate:'0 0',scale:'1'}
   ],{duration:heading?940:790,delay:Math.min(step++,4)*85,fill:'backwards',easing:'cubic-bezier(.19,.74,.23,1)'}));
  }
 },{rootMargin:'-'+(bar?.offsetHeight||0)+'px 0px 0px'});
 all('.reading>p,.reading>h1,.reading>h2,.projects-label,.story>p,.story>h1,.story>h2,.story>.pairings,.story>blockquote,.essay .feature>*,.preface>h1,.preface>p,.hobbies summary,.connect>*').forEach(el=>obs.observe(el));
}
addEventListener('pageshow',()=>{resetMenu();depth()});
})();
