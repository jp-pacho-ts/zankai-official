/* services page behaviour (ported unchanged). Uses $, HAS and RM set by lib/site.js. */
export default function init(){
const {$,HAS,RM}=window;

if(HAS&&!RM)$('.bigw').forEach(b=>gsap.fromTo(b,{xPercent:0},{xPercent:-30,ease:'none',scrollTrigger:{trigger:b,start:'top bottom',end:'bottom top',scrub:true}}));

}
