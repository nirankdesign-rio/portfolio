const q=(s,r=document)=>r.querySelector(s);const qa=(s,r=document)=>[...r.querySelectorAll(s)];const reduced=matchMedia('(prefers-reduced-motion: reduce)');
document.documentElement.classList.add('js');
// Character rolls use a duplicate glyph, rather than replacing visible link text.
qa('[data-roll]').forEach(el=>{const text=el.textContent;el.setAttribute('aria-label',text);el.textContent='';[...text].forEach((char,i)=>{const span=document.createElement('span');span.className='letter';span.dataset.char=char;span.style.setProperty('--i',i);span.setAttribute('aria-hidden','true');span.textContent=char;el.append(span)});el.classList.add('roll')});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});qa('.reveal').forEach(el=>observer.observe(el));
const toggle=q('.mobile-toggle'),panel=q('.mobile-panel');function menu(open){panel.classList.toggle('open',open);panel.inert=!open;toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Close':'Menu';document.body.style.overflow=open?'hidden':''}toggle?.addEventListener('click',()=>menu(!panel.classList.contains('open')));qa('a',panel).forEach(a=>a.addEventListener('click',()=>menu(false)));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.classList.contains('open')){menu(false);toggle.focus()}});
const dialog=q('dialog'),dialogTitle=q('#dialog-title'),dialogCopy=q('.dialog-copy'),dialogImage=q('.dialog-image');q('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
qa('[data-pending]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();dialogTitle.textContent=link.dataset.pending==='contact'?'Let’s talk':link.dataset.pending;dialogImage.hidden=true;dialogCopy.innerHTML='<p>Your '+(link.dataset.pending==='contact'?'public email address':'profile link')+' hasn’t been added yet. It can be configured in <code>src/content.json</code>.</p>';dialog.showModal()}));

const hero=q('.hero-content');const movingImages=qa('.interlude img');let scheduled=false;function renderScroll(){scheduled=false;if(reduced.matches)return;const y=scrollY;if(hero&&innerWidth>809){hero.style.transform=`translateY(${-Math.min(y*.18,500)}px)`;hero.style.opacity=Math.max(0,1-y/(innerHeight*1.4))}movingImages.forEach(img=>{const r=img.parentElement.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)img.style.transform=`translateY(${-Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)))*r.height*.1}px)`});}
addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(renderScroll)}},{passive:true});renderScroll();
const h1=q('.hero h1');function fitTitle(){if(!h1)return;h1.style.fontSize='100px';const w=h1.getBoundingClientRect().width;const actual=Math.max(...qa('.hero-title-line',h1).map(line=>{const range=document.createRange();range.selectNodeContents(line);return range.getBoundingClientRect().width}));h1.style.fontSize=(100*w/actual)+'px'}document.fonts.ready.then(fitTitle);addEventListener('resize',fitTitle);
const theme=q('.theme-switch');let chosen='dark';try{chosen=localStorage.getItem('niran-miles-theme')||'dark'}catch{}document.documentElement.dataset.theme=chosen;function updateThemeToggle(){if(!theme)return;const label=chosen==='dark'?'Switch to light mode':'Switch to dark mode';theme.setAttribute('aria-label',label);theme.setAttribute('title',label);theme.setAttribute('aria-pressed',String(chosen==='light'))}updateThemeToggle();theme?.addEventListener('click',()=>{chosen=chosen==='dark'?'light':'dark';document.documentElement.dataset.theme=chosen;try{localStorage.setItem('niran-miles-theme',chosen)}catch{}updateThemeToggle()});

// Reference-style image trail: empty at rest, stamped at intervals along the pointer path.
const trailHost=q('.hero'), trailLayer=q('.hero-trail'), trailData=q('#hero-image-data');
if(trailHost&&trailLayer&&trailData){
 const items=JSON.parse(trailData.textContent),fine=matchMedia('(hover: hover) and (pointer: fine)');
 let index=0,last=null;const ready=new Map();
 function warm(i){const item=items[i%items.length];if(ready.has(item.image))return;const image=new Image();image.src='/assets/'+item.image;ready.set(item.image,image)}
 for(let i=0;i<items.length;i++)warm(i);
 function stamp(x,y){
  const item=items[index%items.length];index++;warm(index+3);
  const source=ready.get(item.image);if(!source?.complete||!source.naturalWidth){warm(index);return}
  const card=document.createElement('img');card.src=source.src;card.alt='';card.className='trail-image';card.draggable=false;
  card.style.left=(x-105)+'px';card.style.top=(y-120)+'px';trailLayer.append(card);
  const animation=card.animate([
   {transform:'scale(.05)',opacity:1,offset:0,easing:'cubic-bezier(.22,.61,.36,1)'},
   {transform:'scale(1)',opacity:1,offset:.42,easing:'linear'},
   {transform:'scale(1)',opacity:1,offset:.68,easing:'cubic-bezier(.55,0,1,.45)'},
   {transform:'scale(0)',opacity:0,offset:1}
  ],{duration:1600,easing:'linear',fill:'forwards'});
  animation.onfinish=()=>card.remove();
  while(trailLayer.children.length>12)trailLayer.firstElementChild.remove();
 }
 trailHost.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||!fine.matches||reduced.matches||innerWidth<=809)return;
  const r=trailHost.getBoundingClientRect();const point={x:e.clientX-r.left,y:e.clientY-r.top};
  if(!last||Math.hypot(point.x-last.x,point.y-last.y)>=110){stamp(point.x,point.y);last=point}
 },{passive:true});
 trailHost.addEventListener('pointerleave',()=>{last=null});
 function clearTrail(){trailLayer.replaceChildren();last=null}
 reduced.addEventListener('change',clearTrail);fine.addEventListener('change',clearTrail);
 addEventListener('resize',clearTrail);addEventListener('scroll',()=>{if(scrollY>innerHeight)clearTrail()},{passive:true});
}

// Start only after the greeting font is ready; storage was checked before paint.
const greeting=q('.hello-loader');
if(greeting){
 if(document.documentElement.dataset.intro!=='play') greeting.remove();
 else {
  const fonts=document.fonts?.load('400 22px "Inter Display"')||Promise.resolve();
  Promise.race([fonts,new Promise(resolve=>setTimeout(resolve,500))]).then(()=>{
   document.documentElement.classList.add('intro-running');
   setTimeout(()=>greeting.remove(),3000);
  });
  greeting.addEventListener('animationend',e=>{if(e.animationName==='hello-exit')greeting.remove();});
 }
}

// Shared navigation state and subpage interactions.
qa('.nav-links a').forEach(a=>{if(new URL(a.href).pathname===location.pathname||(a.getAttribute('href')==='/#works'&&location.pathname.startsWith('/work/')))a.setAttribute('aria-current','page')});
function chennaiClock(){qa('[data-chennai-clock]').forEach(el=>{el.textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(new Date())+' IST';el.dateTime=new Date().toISOString()})}chennaiClock();if(q('[data-chennai-clock]'))setInterval(chennaiClock,1000);
q('#type-range')?.addEventListener('input',e=>q('.type-experiment').style.setProperty('--stretch',e.target.value/100));
q('.orbit-experiment')?.addEventListener('click',e=>{const el=e.currentTarget,paused=el.getAttribute('aria-pressed')!=='true';el.setAttribute('aria-pressed',String(paused));el.setAttribute('aria-label',paused?'Resume orbit':'Pause orbit');q('small',el).textContent=paused?'Click to resume':'Click to pause'});
qa('[data-gallery]').forEach(button=>button.addEventListener('click',()=>{dialogTitle.textContent=button.dataset.title;dialogImage.src='/assets/'+button.dataset.gallery;dialogImage.alt=button.dataset.title+' — cover';dialogImage.hidden=false;dialogCopy.textContent='Selected work / Niran K';dialog.showModal()}));

// Staggered square tiles scrub with scroll and reverse when scrolling back.
const tileSection=q('.tile-section'),tileEdge=q('.tile-edge');
let tileFrame=0;
function drawTiles(){
 tileFrame=0;if(!tileSection||!tileEdge)return;
 const rect=tileSection.getBoundingClientRect(),columns=innerWidth<=809?12:24;
 const progress=Math.max(0,Math.min(1,(innerHeight-rect.top)/(innerHeight*.7)));
 qa('i',tileEdge).forEach((tile,i)=>{
  const row=Math.floor(i/columns),col=i%columns;
  const sweep=row%2?1-col/(columns-1):col/(columns-1);
  const delay=(2-row)*.16+sweep*.23+((col*7)%5)*.015;
  const phase=reduced.matches?1:Math.max(0,Math.min(1,(progress-delay)/.36));
  const eased=phase*phase*(3-2*phase);
  tile.style.transform=`scaleX(${eased})`;
 });
}
function queueTiles(){if(!tileFrame)tileFrame=requestAnimationFrame(drawTiles)}
addEventListener('scroll',queueTiles,{passive:true});addEventListener('resize',queueTiles);reduced.addEventListener('change',queueTiles);drawTiles();
const pixelField=q('.footer-pixels');
if(pixelField){const pixelObserver=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('in-view',e.isIntersecting&&!document.hidden)));pixelObserver.observe(pixelField);document.addEventListener('visibilitychange',()=>{pixelField.classList.toggle('in-view',!document.hidden&&pixelField.getBoundingClientRect().top<innerHeight&&pixelField.getBoundingClientRect().bottom>0)})}

// Project films play only in view; reduced-motion visitors get the still artwork.
qa('[data-project-video]').forEach(video=>{
 const button=q('[data-video-toggle]',video.parentElement);
 let visible=false,userPaused=false,userStarted=false;
 function label(){const playing=!video.paused;button.textContent=playing?'Pause motion':'Play motion';button.setAttribute('aria-label',(playing?'Pause ':'Play ')+video.getAttribute('aria-label'));}
 function sync(){if(visible&&!document.hidden&&!userPaused&&(!reduced.matches||userStarted)){video.play().catch(()=>label());}else video.pause();label();}
 video.addEventListener('play',label);video.addEventListener('pause',label);
 const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:.1});observer.observe(video);
 button.addEventListener('click',()=>{userPaused=!video.paused;userStarted=!userPaused;sync();});
 document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',()=>{userStarted=false;sync();});
});
