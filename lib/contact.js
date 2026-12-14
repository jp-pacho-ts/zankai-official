/* contact page behaviour (ported unchanged). Uses $, HAS and RM set by lib/site.js. */
export default function init(){
const {$,HAS,RM}=window;


/* Add your real contact details here and they appear on the page. Empty values stay hidden. */
const CONTACT={email:'',messenger:'',instagram:''};
const dir=document.getElementById('direct');[['email','Email',v=>'mailto:'+v],['messenger','Messenger',v=>v],['instagram','Instagram',v=>v]].forEach(([k,l,h])=>{if(CONTACT[k]){const a=document.createElement('a');a.href=h(CONTACT[k]);a.textContent=CONTACT[k];a.target='_blank';a.rel='noopener';dir.append(a);dir.hidden=false}});
f.onsubmit=async e=>{e.preventDefault();const v=new FormData(f),out=document.getElementById('out');
 if(!v.get('n')||!/^\S+@\S+\.\S+$/.test(v.get('e')||'')){out.textContent='Add your name and a valid email so I can reply.';(v.get('n')?f.e:f.n).focus();return}
 const t=['Project brief for ZANKAI','Name: '+v.get('n'),'Email: '+v.get('e'),v.get('b')?'Business or site: '+v.get('b'):'','Needs: '+(v.getAll('need').join(', ')||'Not picked'),'Budget: '+(v.get('budget')||'Not picked'),'Timing: '+(v.get('when')||'Not picked'),v.get('m')?'\n'+v.get('m'):''].filter(Boolean).join('\n');
 try{await navigator.clipboard.writeText(t);out.textContent='Copied. Paste it into a message to ZANKAI to send it.'}catch{out.textContent='Copying was blocked. Select your answers and copy them manually.'}};

}
