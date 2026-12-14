/* Shared behaviour for the inner pages (ported unchanged from js/site.js). */
import './vendor';
export default function initSite(){
/* ZANKAI shared behaviour: menu, page curtain, smooth scroll, reveals, cursor */
window.$=(s,r=document)=>[...r.querySelectorAll(s)];const $=(s,r=document)=>[...r.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const HAS=!!(window.gsap&&window.ScrollTrigger&&window.Lenis);window.HAS=HAS;window.RM=RM;let lenis=null;

/* rolling labels on buttons and small links */
$('.btn,[data-roll]').forEach(a=>{const t=a.textContent.trim();a.innerHTML=`<span class="roll"><span data-t="${t}">${t}</span></span>`});

/* live Tacloban time */
const tick=()=>{try{const v=new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',timeZone:'Asia/Manila'});$('.clk').forEach(x=>x.textContent=v)}catch{}};tick();setInterval(tick,15000);

/* split helpers */
const words=el=>{el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>`<span class="wd">${w}</span>`).join(' ')};
const chars=el=>{el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>`<span style="display:inline-block;white-space:nowrap">${[...w].map(c=>`<span class="mask" style="display:inline-block;vertical-align:top"><span class="ch">${c}</span></span>`).join('')}</span>`).join(' ')};
$('.ink').forEach(words);$('.split').forEach(chars);

/* menu */
const mb=document.getElementById('mb'),menu=document.getElementById('menu');let menuOpen=false,mtl=null;
function setMenu(o){if(o===menuOpen)return;menuOpen=o;mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');document.querySelector('header').classList.remove('hid');
 if(HAS&&!RM){mtl&&mtl.kill();if(o){menu.classList.add('open');gsap.set(menu,{clipPath:'inset(0 0 100% 0)'});lenis&&lenis.stop();
   mtl=gsap.timeline().to(menu,{clipPath:'inset(0 0 0% 0)',duration:.9,ease:'expo.inOut'}).from('#menu li a',{yPercent:115,rotate:6,duration:1,stagger:.06,ease:'expo.out'},'-=.45').from('.mfoot',{opacity:0,y:20,duration:.6},'-=.7')}
  else{lenis&&lenis.start();mtl=gsap.timeline({onComplete:()=>menu.classList.remove('open')}).to(menu,{clipPath:'inset(100% 0 0% 0)',duration:.7,ease:'expo.inOut'})}}
 else menu.classList.toggle('open',o);
 if(o)setTimeout(()=>menu.querySelector('a').focus({preventScroll:true}),300);else mb.focus({preventScroll:true})}
mb.onclick=()=>setMenu(!menuOpen);addEventListener('keydown',e=>{if(e.key=='Escape'&&menuOpen)setMenu(false)});

const pt=document.getElementById('pt');
if(!HAS||RM){pt&&pt.remove();$('.wd').forEach(w=>w.style.color='inherit')}else{
gsap.registerPlugin(ScrollTrigger);
lenis=new Lenis({lerp:.09});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);

/* in-page anchors scroll smoothly; links to other pages play the curtain first */
$('a[href]').forEach(a=>a.addEventListener('click',e=>{const h=a.getAttribute('href');
 if(h.startsWith('#')){const t=h=='#top'?0:document.querySelector(h);if(menuOpen)setMenu(false);if(t!==null){e.preventDefault();lenis.scrollTo(t,{duration:1.4})}return}
 if(/^\/([\w-]+)?(#[\w-]+)?$/.test(h)&&!e.metaKey&&!e.ctrlKey){e.preventDefault();gsap.set(pt,{display:'grid'});
  gsap.fromTo(pt,{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:.7,ease:'expo.inOut',onComplete:()=>location.href=h})}}));
addEventListener('pageshow',e=>{if(e.persisted)gsap.set(pt,{clipPath:'inset(0 0 100% 0)'})});

/* entrance: curtain lifts, headline rises */
gsap.set('.hero h1 .mask>span',{yPercent:110});gsap.set('.hero .up,.meta',{opacity:0,y:30});lenis.stop();
gsap.timeline({delay:.15}).fromTo('#pt img',{opacity:0,y:20},{opacity:1,y:0,duration:.5,ease:'power3.out'})
 .to('#pt img',{opacity:0,duration:.3},'+=.15').to(pt,{clipPath:'inset(0 0 100% 0)',duration:.9,ease:'expo.inOut'},'-=.1')
 .to('.hero h1 .mask>span',{yPercent:0,duration:1.3,stagger:.1,ease:'expo.out'},'-=.45')
 .to('.meta,.hero .up',{opacity:1,y:0,duration:1,stagger:.08,ease:'power3.out'},'-=1.1')
 .add(()=>{gsap.set(pt,{display:'none'});lenis.start();ScrollTrigger.refresh()},'-=.8');

/* hero exit */
const hl=$('.hero h1 .mask');hl.forEach((m,i)=>gsap.to(m,{xPercent:[-12,10,-6][i%3],ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}}));
if($('#lq').length)gsap.to('#lq',{yPercent:28,scale:.82,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
gsap.to('.hero .meta,.hero .hb',{y:-60,opacity:0,ease:'none',scrollTrigger:{trigger:'.hero',start:'30% top',end:'bottom top',scrub:true}});

/* header hides on the way down, progress line */
const hdr=$('header')[0];ScrollTrigger.create({start:0,end:'max',onUpdate:s=>{hdr.classList.toggle('hid',!menuOpen&&s.direction>0&&s.scroll()>innerHeight*.6);gsap.set('#prog',{scaleX:s.progress})}});

/* reveals */
$('.split').forEach(el=>{if(el.closest('.hero'))return;gsap.from($('.ch',el),{yPercent:115,rotate:8,duration:1.1,stagger:.022,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 86%'}})});
$('.ink').forEach(el=>gsap.to($('.wd',el),{color:el.closest('.inv')?'#fff':'#000',stagger:.1,ease:'none',scrollTrigger:{trigger:el,start:'top 75%',end:'bottom 45%',scrub:true}}));
$('.rise').forEach(el=>gsap.from(el,{y:60,opacity:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%'}}));
$('.stag').forEach(el=>gsap.from(el.children,{y:40,opacity:0,duration:1,stagger:.08,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 85%'}}));
$('.line').forEach(el=>gsap.from(el,{scaleX:0,transformOrigin:'left',duration:1.4,ease:'expo.inOut',scrollTrigger:{trigger:el,start:'top 92%'}}));
$('.open').forEach(el=>gsap.fromTo(el,{clipPath:'inset(7% 5% 0% 5% round 40px)'},{clipPath:'inset(0% 0% 0% 0% round 0px)',ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'top 15%',scrub:true}}));
$('.mq>div').forEach(mi=>{const loop=gsap.to(mi,{xPercent:-50,repeat:-1,duration:18,ease:'none'}),sk=gsap.quickTo(mi,'skewX',{duration:.4,ease:'power3'});
 ScrollTrigger.create({onUpdate:s=>{const v=s.getVelocity();sk(gsap.utils.clamp(-18,18,v/-120));loop.timeScale(gsap.utils.clamp(-4,4,1+Math.abs(v)/400)*s.direction)}})});
gsap.from('.sfg>*',{y:40,opacity:0,stagger:.08,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.sfg',start:'top 95%'}});

/* cursor and magnetic buttons */
const cu=$('#cur')[0],cb=$('#cur b')[0],cx=gsap.quickTo(cu,'x',{duration:.2}),cy=gsap.quickTo(cu,'y',{duration:.2});let lab=null;
addEventListener('mousemove',e=>{cx(e.clientX);cy(e.clientY)});const cs=()=>gsap.to(cu,{scale:lab?1:.15,duration:.4,ease:'power3'});
$('a,button,summary,[role=button]').forEach(a=>{a.addEventListener('mouseenter',()=>{if(!lab)gsap.to(cu,{scale:a.classList.contains('btn')?0:.5,duration:.3})});a.addEventListener('mouseleave',cs)});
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
$('.mag:not(.btn)').forEach(m=>{m.addEventListener('mousemove',e=>{const r=m.getBoundingClientRect();gsap.to(m,{x:(e.clientX-r.left-r.width/2)*.3,y:(e.clientY-r.top-r.height/2)*.4,duration:.4})});m.addEventListener('mouseleave',()=>gsap.to(m,{x:0,y:0,duration:.7,ease:'elastic.out(1,.4)'}))});
}

}
