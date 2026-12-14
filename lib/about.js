/* about page behaviour (ported unchanged). Uses $, HAS and RM set by lib/site.js. */
export default function init(){
const {$,HAS,RM}=window;


/* the portrait looks toward the cursor: seven photos, one per direction */
(()=>{const imgs={};$('.pf img').forEach(i=>imgs[i.dataset.d]=i);const pf=$('.pf')[0];let cur='center',z=2,idle=null,raf=0,lx=0,ly=0,lastTouch=0;
 const show=d=>{if(d===cur)return;const n=imgs[d],prev=imgs[cur];n.style.zIndex=++z;n.classList.add('on');cur=d;setTimeout(()=>{if(prev!==imgs[cur])prev.classList.remove('on')},240)};
 const A={right:0,'down-right':45,down:90,'down-left':135,left:180,'up-left':-135,up:-90,'up-right':-45};
 const look=(x,y)=>{const r=pf.getBoundingClientRect(),cx=r.left+r.width*.5,cy=r.top+r.height*.3,dx=x-cx,dy=y-cy;
  if(Math.hypot(dx,dy)<r.width*.2)return show('center');const a=Math.atan2(dy,dx)*180/Math.PI;let best='center',bd=1e9;
  for(const k in A){let d=Math.abs(a-A[k]);if(d>180)d=360-d;if(d<bd){bd=d;best=k}}show(best)};
 const onMove=(x,y)=>{lx=x;ly=y;if(!raf)raf=requestAnimationFrame(()=>{raf=0;look(lx,ly)});clearTimeout(idle);idle=setTimeout(()=>show('center'),4000)};
 addEventListener('mousemove',e=>onMove(e.clientX,e.clientY),{passive:true});
 const tch=e=>{lastTouch=Date.now();onMove(e.touches[0].clientX,e.touches[0].clientY)};
 addEventListener('touchstart',tch,{passive:true});addEventListener('touchmove',tch,{passive:true});
 if(matchMedia('(pointer:coarse)').matches&&!RM){const seq=['left','up-left','up','up-right','right','down-right','down','down-left','center'];let i=0,vis=false;
  new IntersectionObserver(([x])=>vis=x.isIntersecting).observe(pf);setInterval(()=>{if(vis&&Date.now()-lastTouch>3000)show(seq[i++%seq.length])},1500)}})();
if(HAS&&!RM){gsap.fromTo('.pf',{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:1.4,ease:'expo.inOut',scrollTrigger:{trigger:'.pf',start:'top 80%'}});
 gsap.from('.pf img',{scale:1.15,duration:1.8,ease:'expo.out',scrollTrigger:{trigger:'.pf',start:'top 80%'}});
 gsap.from('.pr',{y:50,opacity:0,stagger:.1,duration:1,ease:'power3.out',scrollTrigger:{trigger:'.prs',start:'top 80%'}});}

}
