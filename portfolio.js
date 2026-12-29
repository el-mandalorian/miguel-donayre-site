(()=>{
 const buttons=document.querySelectorAll('.views button');
 function show(selected){
  for(const button of buttons){
   button.setAttribute('aria-pressed',button===selected);
   document.getElementById(button.getAttribute('aria-controls')).hidden=button!==selected;
  }
 }
 if(buttons.length)show(buttons[0]);
 buttons.forEach(b=>b.addEventListener('click',()=>show(b)));
 if(!matchMedia('(max-width:840px),(max-aspect-ratio:9/10)').matches)return;
 try{
  const saved=JSON.parse(sessionStorage.getItem('project-position'));
  if(saved?.url!==location.href||Date.now()-saved.time>10000)return;
  sessionStorage.removeItem('project-position');
  const story=document.querySelector('.story');
  story.tabIndex=-1;
  addEventListener('pageshow',()=>{
   story.focus({preventScroll:true});
   scrollTo({top:story.getBoundingClientRect().top+scrollY-document.querySelector('.bar').offsetHeight-24,behavior:'instant'});
  },{once:true});
 }catch{}
})();
(()=>{
 const dialog=document.getElementById('introDemo');
 if(!dialog)return;
 const stage=dialog.querySelector('.stage');
 function size(){
  const phone=innerWidth<700;
  const w=phone?390:1440,h=phone?844:920;
  const scale=Math.min(.92*innerWidth/w,(innerHeight*.94-75)/h,1);
  stage.style.width=w*scale+'px';stage.style.height=h*scale+'px';
  Object.assign(stage.firstChild.style,{width:w+'px',height:h+'px',transform:'scale('+scale+')'});
 }
 function play(){
  const frame=document.createElement('iframe');
  frame.title='Homepage intro';frame.inert=true;frame.tabIndex=-1;
  frame.src='index.html?replay=1';
  stage.replaceChildren(frame);size();
 }
 document.querySelector('#playIntro').onclick=()=>{dialog.showModal();play()};
 dialog.querySelector('#restart').onclick=play;
 dialog.querySelector('#endDemo').onclick=()=>dialog.close();
 dialog.onclose=()=>stage.replaceChildren();
 dialog.onkeydown=e=>{if(e.key==='Escape')e.stopPropagation()};
 window.addEventListener('resize',()=>{if(dialog.open)size()});
})();
