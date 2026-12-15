/* Home page behaviour (ported unchanged from the original inline script). */
import './vendor';
import { submitBrief } from './brief';
export default function initHome(){

const $=(s,r=document)=>[...r.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* contact form (the browser's required/email checks run before this fires) */
const f=document.getElementById('f');f.onsubmit=e=>{e.preventDefault();const v=new FormData(f);submitBrief(f,['Project brief for ZANKAI','Name: '+v.get('n'),'Email: '+v.get('e'),'',v.get('m')].join('\n'))};

/* demos */
let n=0,sum=0;$('[data-add]').forEach(x=>x.onclick=()=>{n++;sum+=+x.dataset.add;cart.textContent=`Cart (${n}), ₱${sum.toLocaleString()}`;!RM&&window.gsap&&gsap.fromTo(cart,{yPercent:100},{yPercent:0,duration:.4,ease:'power3.out'})});
const press=(set,x)=>set.forEach(y=>y.setAttribute('aria-pressed',y==x));let bd=20,bt='';
const cal=$('.cal')[0];'SMTWTFS'.split('').forEach(d=>{const e=document.createElement('em');e.textContent=d;cal.append(e)});cal.append(document.createElement('em'));
for(let d=1;d<=30;d++){const b=document.createElement('button');b.className='d'+(d<14||d==21?' x':'')+(d==bd?' sel':'');b.textContent=d;b.type='button';if(d<14||d==21)b.disabled=true;
 b.onclick=()=>{bd=d;$('.cal .d').forEach(x=>x.classList.toggle('sel',x==b));upd()};cal.append(b)}
const upd=()=>book.textContent=`Dec ${bd}`+(bt?`, ${bt}`:', no time picked');upd();
$('.slot').forEach(x=>x.onclick=()=>{press($('.slot'),x);bt=x.textContent;upd()});
const D=[[12,19,15,24,31,42,28],[9,14,18,16,22,35,21]],RV=['₱182k','₱141k'],CU=['48','39'],bars=$('.chart i');
const draw=k=>{bars.forEach((b,i)=>{const h=D[k][i]/45*100+'%';window.gsap&&!RM?gsap.to(b,{height:h,duration:.7,ease:'expo.out',delay:i*.04}):b.style.height=h});tot.textContent=D[k].reduce((a,b)=>a+b);rev.textContent=RV[k];cus.textContent=CU[k]};
bars.forEach(b=>b.style.height='0%');draw(0);$('.range').forEach((x,i)=>x.onclick=()=>{press($('.range'),x);draw(i)});
const pns=$('.pn'),act=p=>pns.forEach(x=>{const o=x==p;x.classList.toggle('on',o);x.setAttribute('aria-expanded',o)});
pns.forEach(p=>{p.addEventListener('click',()=>act(p));p.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();act(p)}});if(matchMedia('(pointer:fine)').matches)p.addEventListener('mouseenter',()=>act(p))});

const words=el=>{el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>`<span class="wd">${w}</span>`).join(' ')};
const maskWords=el=>{el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>`<span class="mask" style="display:inline-block;vertical-align:top"><span>${w}</span></span>`).join(' ')};
words(ink);
const chars=el=>{el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>`<span class="wdw" style="display:inline-block;white-space:nowrap">${[...w].map(c=>`<span class="mask" style="display:inline-block;vertical-align:top"><span class="ch">${c}</span></span>`).join('')}</span>`).join(' ')};
$('.split').forEach(chars);
$('.btn').forEach(a=>{const t=a.textContent;a.innerHTML=`<span class="roll"><span data-t="${t}">${t}</span></span>`});
const clk=document.getElementById('clk'),tick=()=>{try{const v=new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',timeZone:'Asia/Manila'});clk.textContent=v;$('.clk2').forEach(x=>x.textContent=v)}catch{}};tick();setInterval(tick,15000);

const mb=document.getElementById('mb'),menu=document.getElementById('menu');let menuOpen=false,lenisRef=null,mtl=null;
function setMenu(o){if(o===menuOpen)return;menuOpen=o;mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');document.querySelector('header').classList.remove('hid');
 if(window.gsap&&!RM){mtl&&mtl.kill();if(o){menu.classList.add('open');gsap.set(menu,{clipPath:'inset(0 0 100% 0)'});lenisRef&&lenisRef.stop();
   mtl=gsap.timeline().to(menu,{clipPath:'inset(0 0 0% 0)',duration:.9,ease:'expo.inOut'}).from('#menu li a',{yPercent:115,rotate:6,duration:1,stagger:.06,ease:'expo.out'},'-=.45').from('.mfoot',{opacity:0,y:20,duration:.6},'-=.7')}
  else{lenisRef&&lenisRef.start();mtl=gsap.timeline({onComplete:()=>menu.classList.remove('open')}).to(menu,{clipPath:'inset(100% 0 0% 0)',duration:.7,ease:'expo.inOut'})}}
 else menu.classList.toggle('open',o);
 if(o)setTimeout(()=>menu.querySelector('a').focus({preventScroll:true}),300);else mb.focus({preventScroll:true})}
mb.onclick=()=>setMenu(!menuOpen);addEventListener('keydown',e=>{if(e.key=='Escape'&&menuOpen)setMenu(false)});
$('#menu a[href^="#"]').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
if(RM||!window.gsap){load.remove();$('.wd').forEach(w=>w.style.color='inherit')}else{
gsap.registerPlugin(ScrollTrigger);
const lenis=lenisRef=new Lenis({lerp:.09});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{if(menuOpen)setMenu(false);const t=document.querySelector(a.getAttribute('href'));if(a.getAttribute('href')=='#top'){e.preventDefault();lenis.scrollTo(0,{duration:1.6});return}if(t){e.preventDefault();lenis.scrollTo(t,{duration:1.4})}}));
lenis.stop();
$('a[href^="/"]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();const h=a.getAttribute('href');if(menuOpen&&h=='/'){setMenu(false);return}
 gsap.fromTo('#pt',{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:.7,ease:'expo.inOut',onComplete:()=>location.href=h})}));
addEventListener('pageshow',e=>{if(e.persisted)gsap.set('#pt',{clipPath:'inset(100% 0 0 0)'})});
let seen=false;try{seen=!!sessionStorage.getItem('zk');sessionStorage.setItem('zk','1')}catch{}

/* loader then hero */
const c={v:0},num=$('#load .n')[0];
gsap.set('.hero h1 .mask>span',{yPercent:110});gsap.set('.hero .up,.meta',{opacity:0,y:30});gsap.set('header',{yPercent:-100});
const intro=gsap.timeline()
 .fromTo('#load .lw',{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:1,ease:'expo.inOut'})
 .to(c,{v:100,duration:1.5,ease:'power2.inOut',onUpdate:()=>num.textContent=Math.round(c.v)},0)
 .to('#load .lw',{clipPath:'inset(0 0 0 100%)',duration:.6,ease:'power3.in'},1.4)
 .to('#load',{clipPath:'inset(0 0 100% 0)',duration:1,ease:'expo.inOut'},1.75)
 .to('.hero h1 .mask>span',{yPercent:0,duration:1.3,stagger:.12,ease:'expo.out'},2.2)
 .to('.meta,.hero .up',{opacity:1,y:0,duration:1,stagger:.08,ease:'power3.out'},2.5)
 .to('header',{yPercent:0,duration:.9,ease:'expo.out',clearProps:'transform'},2.5)
 .add(()=>{load.remove();lenis.start()});
if(seen)intro.seek(1.35);
gsap.set('#load',{clipPath:'inset(0 0 0% 0)'});

/* badge spin */


/* hero lines drift apart on scroll */
const hl=$('.hero h1 .mask');[-12,10,-6].forEach((x,i)=>gsap.to(hl[i],{xPercent:x,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}}));
gsap.to('#lq',{yPercent:28,scale:.82,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
gsap.to('.hero .meta,.hero .hb',{y:-60,opacity:0,ease:'none',scrollTrigger:{trigger:'.hero',start:'30% top',end:'bottom top',scrub:true}});
/* header: hide on the way down, show on the way up, progress line */
const hdr=$('header')[0];ScrollTrigger.create({start:0,end:'max',onUpdate:s=>{hdr.classList.toggle('hid',!menuOpen&&s.direction>0&&s.scroll()>innerHeight*.6);gsap.set('#prog',{scaleX:s.progress})}});
/* dark chapters open up as they arrive */
$('#services,#contact').forEach(el=>gsap.fromTo(el,{clipPath:'inset(7% 5% 0% 5% round 40px)'},{clipPath:'inset(0% 0% 0% 0% round 0px)',ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'top 15%',scrub:true}}));
/* faq answers slide open */
$('.faq details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)gsap.from($('p',d),{height:0,opacity:0,y:-10,duration:.6,ease:'power3.out',clearProps:'all'})}));

/* manifesto ink */
ScrollTrigger.matchMedia({'(min-width:761px)':()=>{gsap.to('#ink .wd',{color:'#000',stagger:.1,ease:'none',scrollTrigger:{trigger:'.mani',start:'top top',end:'+=130%',pin:true,scrub:true}})},
 '(max-width:760px)':()=>{gsap.to('#ink .wd',{color:'#000',stagger:.1,ease:'none',scrollTrigger:{trigger:'.mani',start:'top 70%',end:'bottom 70%',scrub:true}})}});
gsap.from('.mani .sig',{opacity:0,y:20,scrollTrigger:{trigger:'.mani .sig',start:'top 90%'}});

/* marquee with velocity skew */
const mi=$('.mq>div')[0],loop=gsap.to(mi,{xPercent:-50,repeat:-1,duration:18,ease:'none'});
const skew=gsap.quickTo(mi,'skewX',{duration:.4,ease:'power3'});
ScrollTrigger.create({onUpdate:s=>{const v=s.getVelocity();skew(gsap.utils.clamp(-18,18,v/-120));loop.timeScale(gsap.utils.clamp(-4,4,1+Math.abs(v)/400)*(s.direction))}});

/* masked word reveals */
$('.split').forEach(el=>gsap.from($('.ch',el),{yPercent:115,rotate:8,duration:1.1,stagger:.022,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 85%'}}));
$('.faq details').forEach(el=>gsap.from(el,{y:50,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%'}}));

/* sample builds: laptop rises, screens scroll in sync with the titles */
ScrollTrigger.matchMedia({'(min-width:761px)':()=>{const wts=$('.wt'),urls=['northline.shop','lumencafe.ph/book','admin.northline.shop'];
 gsap.set(wts.slice(1),{yPercent:60,opacity:0});
 const tl=gsap.timeline({defaults:{ease:'power2.inOut'},scrollTrigger:{trigger:'#work',start:'top top',end:'+=300%',pin:true,scrub:1,
  onUpdate:s=>{gsap.set('.wbar b',{scaleX:s.progress});const i=s.progress<.45?0:s.progress<.78?1:2;wn.textContent=(i+1)+' of 3';url.textContent=urls[i]}}});
 tl.from('.lap',{rotateX:62,y:'16vh',scale:.8,duration:1.2,ease:'power3.out'}).from('.ph',{y:'70vh',rotate:14,duration:1.1,ease:'power3.out'},.2).to({},{duration:.5})
  .add('s1').to('.trk',{yPercent:-33.3333,duration:1},'s1').to('.ptrk',{yPercent:-33.3333,duration:1},'s1+=.08').to(wts[0],{yPercent:-60,opacity:0,duration:.5},'s1').to(wts[1],{yPercent:0,opacity:1,duration:.5},'s1+=.4').to({},{duration:.6})
  .add('s2').to('.trk',{yPercent:-66.6667,duration:1},'s2').to('.ptrk',{yPercent:-66.6667,duration:1},'s2+=.08').to(wts[1],{yPercent:-60,opacity:0,duration:.5},'s2').to(wts[2],{yPercent:0,opacity:1,duration:.5},'s2+=.4').to({},{duration:.6});
 const tilt=$('.tilt')[0],st=$('.stage')[0],rx=gsap.quickTo(tilt,'rotationX',{duration:.8,ease:'power3'}),ry=gsap.quickTo(tilt,'rotationY',{duration:.8,ease:'power3'});
 st.addEventListener('mousemove',e=>{const r=st.getBoundingClientRect();ry(((e.clientX-r.left)/r.width-.5)*10);rx(-((e.clientY-r.top)/r.height-.5)*7)});st.addEventListener('mouseleave',()=>{rx(0);ry(0)});
 return ()=>gsap.set('.wt',{clearProps:'all'})},
 '(max-width:760px)':()=>{$('.sv').forEach(v=>gsap.from(v,{y:60,opacity:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:v,start:'top 90%'}}))}});

/* sticky process counter */
const col=$('.dig div')[0];$('.st').forEach((s,i)=>ScrollTrigger.create({trigger:s,start:'top center',end:'bottom center',onToggle:t=>{if(t.isActive){gsap.to(col,{yPercent:-25*i,duration:.8,ease:'expo.out'});$('.st').forEach(x=>x.classList.toggle('on',x==s))}}}));
gsap.to('.rail b',{scaleY:1,ease:'none',scrollTrigger:{trigger:'.steps',start:'top center',end:'bottom center',scrub:true}});

/* service panels rise in; the outline word behind the open panel keeps sliding */
gsap.from('.pn',{yPercent:30,opacity:0,stagger:.09,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:'.acc',start:'top 82%'}});
$('.pbg').forEach(b=>gsap.to(b,{xPercent:-50,repeat:-1,duration:16,ease:'none'}));
/* comparison rows draw in */
$('.cr').forEach(r=>{gsap.fromTo(r,{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:1.2,ease:'expo.inOut',scrollTrigger:{trigger:r,start:'top 88%'}})});
/* giant wordmark */
gsap.timeline({scrollTrigger:{trigger:'.gw',start:'top 80%',end:'center 55%',scrub:1}}).fromTo('.gw img',{clipPath:'inset(0 100% 0 0)',scale:1.12},{clipPath:'inset(0 0% 0 0)',scale:1,ease:'power2.out'}).from('.gw p',{y:40,opacity:0},'-=.2');
/* cursor + magnetic buttons */
const cu=$('#cur')[0],cx=gsap.quickTo(cu,'x',{duration:.2}),cy=gsap.quickTo(cu,'y',{duration:.2});addEventListener('mousemove',e=>{cx(e.clientX);cy(e.clientY)});
const cb=$('#cur b')[0];let lab=null;const cs=()=>gsap.to(cu,{scale:lab?1:.15,duration:.4,ease:'power3'});
$('a,button,summary').forEach(a=>{a.addEventListener('mouseenter',()=>{if(!lab)gsap.to(cu,{scale:a.classList.contains('btn')?0:.5,duration:.3})});a.addEventListener('mouseleave',cs)});
$('[data-cursor]').forEach(z=>{z.addEventListener('mouseenter',()=>{lab=z.dataset.cursor;cb.textContent=lab;gsap.to(cb,{opacity:1,duration:.2});cs()});z.addEventListener('mouseleave',()=>{lab=null;gsap.to(cb,{opacity:0,duration:.2});cs()})});
/* liquid glass buttons: glint follows the cursor, jelly stretch while moving, squish and a light drop on press */
$('.btn').forEach(b=>{const qx=gsap.quickTo(b,'x',{duration:.5,ease:'power3'}),qy=gsap.quickTo(b,'y',{duration:.5,ease:'power3'}),sx=gsap.quickTo(b,'scaleX',{duration:.35,ease:'power3'}),sy=gsap.quickTo(b,'scaleY',{duration:.35,ease:'power3'});let lx=0,ly=0,down=false;
 const at=e=>{const r=b.getBoundingClientRect(),k=r.width/b.offsetWidth||1;return[(e.clientX-r.left)/k,(e.clientY-r.top)/k,r]};
 b.addEventListener('pointerenter',e=>{lx=e.clientX;ly=e.clientY});
 b.addEventListener('pointermove',e=>{const[px,py]=at(e);b.style.setProperty('--x',px+'px');b.style.setProperty('--y',py+'px');if(e.pointerType!='mouse')return;
  qx((px-b.offsetWidth/2)*.3);qy((py-b.offsetHeight/2)*.4);if(down)return;const vx=e.clientX-lx,vy=e.clientY-ly;lx=e.clientX;ly=e.clientY;
  const s=Math.min(Math.hypot(vx,vy)/55,.16),h=Math.abs(vx)>=Math.abs(vy);sx(1+(h?s:-s*.45));sy(1+(h?-s*.45:s));gsap.delayedCall(.12,()=>{if(!down){sx(1);sy(1)}})});
 b.addEventListener('pointerleave',()=>{down=false;b.classList.remove('lq');gsap.to(b,{x:0,y:0,scaleX:1,scaleY:1,duration:1.1,ease:'elastic.out(1,.32)',overwrite:'auto'})});
 b.addEventListener('pointerdown',e=>{down=true;b.classList.add('lq');const[px,py]=at(e);b.style.setProperty('--x',px+'px');b.style.setProperty('--y',py+'px');
  gsap.to(b,{scaleX:1.1,scaleY:.86,duration:.16,ease:'power2.out',overwrite:'auto'});const d=document.createElement('i');d.className='drop';d.style.left=px+'px';d.style.top=py+'px';b.append(d);
  gsap.fromTo(d,{scale:0,opacity:1},{scale:1.4,opacity:0,duration:1,ease:'power2.out',onComplete:()=>d.remove()})});
 const up=e=>{if(!down)return;down=false;gsap.to(b,{scaleX:1,scaleY:1,duration:1,ease:'elastic.out(1.2,.3)',overwrite:'auto'});if(e.pointerType!='mouse')setTimeout(()=>b.classList.remove('lq'),700)};
 b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up)});
$('.mag:not(.btn)').forEach(m=>{m.onmousemove=e=>{const r=m.getBoundingClientRect();gsap.to(m,{x:(e.clientX-r.left-r.width/2)*.3,y:(e.clientY-r.top-r.height/2)*.4,duration:.4})};m.onmouseleave=()=>gsap.to(m,{x:0,y:0,duration:.7,ease:'elastic.out(1,.4)'})});

/* footer logo slide */
gsap.from('.ft img',{y:80,rotate:-6,opacity:0,ease:'expo.out',duration:1.4,scrollTrigger:{trigger:'.ft',start:'top 90%'}});
}

}
