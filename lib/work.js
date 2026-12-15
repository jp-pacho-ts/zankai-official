/* work page behaviour (ported unchanged). Uses $, HAS and RM set by lib/site.js. */
export default function init(){
const {$,HAS,RM}=window;


let n=0,sum=0;$('[data-add]').forEach(x=>x.onclick=()=>{n++;sum+=+x.dataset.add;cart.textContent=`Cart (${n}), ₱${sum.toLocaleString()}`});
const press=(set,x)=>set.forEach(y=>y.setAttribute('aria-pressed',y==x));let bd=20,bt='';
/* the demos only exist while their sample projects are published */
const cal=$('.cal')[0];if(cal){'SMTWTFS'.split('').forEach(d=>{const e=document.createElement('em');e.textContent=d;cal.append(e)});cal.append(document.createElement('em'));
for(let d=1;d<=30;d++){const b=document.createElement('button');b.className='d'+(d<14||d==21?' x':'')+(d==bd?' sel':'');b.textContent=d;b.type='button';if(d<14||d==21)b.disabled=true;b.onclick=()=>{bd=d;$('.cal .d').forEach(x=>x.classList.toggle('sel',x==b));upd()};cal.append(b)}
const upd=()=>book.textContent=`Dec ${bd}`+(bt?`, ${bt}`:', no time picked');upd();
$('.slot').forEach(x=>x.onclick=()=>{press($('.slot'),x);bt=x.textContent;upd()})}
const D=[[12,19,15,24,31,42,28],[9,14,18,16,22,35,21]],RV=['₱182k','₱141k'],CU=['48','39'],bars=$('.chart i');
const draw=k=>{bars.forEach((b,i)=>{const h=D[k][i]/45*100+'%';HAS&&!RM?gsap.to(b,{height:h,duration:.7,ease:'expo.out',delay:i*.04}):b.style.height=h});tot.textContent=D[k].reduce((a,b)=>a+b);rev.textContent=RV[k];cus.textContent=CU[k]};
if(bars.length){bars.forEach(b=>b.style.height='0%');draw(0)}$('.range').forEach((x,i)=>x.onclick=()=>{press($('.range'),x);draw(i)});
if(HAS&&!RM){
 const pv=$('#wpv')[0],px=gsap.quickTo(pv,'x',{duration:.5,ease:'power3'}),py=gsap.quickTo(pv,'y',{duration:.5,ease:'power3'}),kids=[...pv.children];
 addEventListener('mousemove',e=>{px(e.clientX+28);py(e.clientY-105)});
 $('.idx .row').forEach(r=>{r.addEventListener('mouseenter',()=>{gsap.to(pv,{opacity:1,scale:1,rotate:-3,duration:.5,ease:'power3'});kids.forEach((k,i)=>gsap.to(k,{opacity:i==r.dataset.p?1:0,duration:.3}))});r.addEventListener('mouseleave',()=>gsap.to(pv,{opacity:0,scale:.5,rotate:0,duration:.35}))});
 $('.cs').forEach(c=>{gsap.fromTo($('.lap',c),{rotateX:38,y:80,scale:.9},{rotateX:0,y:0,scale:1,ease:'none',scrollTrigger:{trigger:c,start:'top 85%',end:'top 15%',scrub:true}});
  gsap.fromTo($('.ph',c),{y:220,rotate:10},{y:-40,rotate:0,ease:'none',scrollTrigger:{trigger:c,start:'top bottom',end:'bottom top',scrub:true}});
  const t=$('.tilt',c)[0],rx=gsap.quickTo(t,'rotationX',{duration:.8,ease:'power3'}),ry=gsap.quickTo(t,'rotationY',{duration:.8,ease:'power3'}),m=$('.cm',c)[0];
  m.addEventListener('mousemove',e=>{const r=m.getBoundingClientRect();ry(((e.clientX-r.left)/r.width-.5)*10);rx(-((e.clientY-r.top)/r.height-.5)*7)});m.addEventListener('mouseleave',()=>{rx(0);ry(0)})});
}

}
