/* contact page behaviour (ported unchanged). Uses $, HAS and RM set by lib/site.js. */
import { submitBrief } from './brief';
export default function init(){
const {$,HAS,RM}=window;


const f=document.getElementById('f');
f.onsubmit=async e=>{e.preventDefault();const v=new FormData(f),out=document.getElementById('out');
 if(!v.get('n')||!/^\S+@\S+\.\S+$/.test(v.get('e')||'')){out.textContent='Add your name and a valid email so I can reply.';(v.get('n')?f.e:f.n).focus();return}
 const t=['Project brief for ZANKAI','Name: '+v.get('n'),'Email: '+v.get('e'),v.get('b')?'Business or site: '+v.get('b'):'','Needs: '+(v.getAll('need').join(', ')||'Not picked'),'Budget: '+(v.get('budget')||'Not picked'),'Timing: '+(v.get('when')||'Not picked'),v.get('m')?'\n'+v.get('m'):''].filter(Boolean).join('\n');
 await submitBrief(f,t)};

}
