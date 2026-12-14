/* Liquid glass WebGL hero (ported unchanged). */
export default function initLiquid(){
/* liquid glass hero: drifting liquid behind the headline; hovering pushes it, dents it and sends ripples through it */
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const cv=document.getElementById('lq'),gl=cv.getContext('webgl',{antialias:false,premultipliedAlpha:false});if(!gl)return;
const hero=cv.parentElement;
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;uniform vec2 R;uniform vec3 B[6];uniform vec4 M;uniform float T,A;
float F(vec2 p){float f=0.;for(int i=0;i<6;i++){vec2 d=p-B[i].xy;f+=B[i].z*B[i].z/(dot(d,d)+1.);}
 vec2 dm=p-M.xy;f-=M.z*M.w*M.w/(dot(dm,dm)+M.w*M.w*.35);
 return f*(1.+.03*sin(p.x*.011+T*.8)*sin(p.y*.014-T*1.1));}
float H(vec2 p){float x=smoothstep(1.,4.2,F(p));return x*(2.-x);}
vec3 env(vec3 r){float y=r.y,c=mix(.3,1.,smoothstep(-.35,.6,y));c*=1.-.5*exp(-pow((y-.06)*8.,2.));
 c=max(c,1.15*smoothstep(.09,0.,abs(r.x+.42))*smoothstep(-.1,.45,y));c+=.5*smoothstep(.1,0.,abs(y-.74));c=mix(c,.1,smoothstep(-.45,-.95,y));return vec3(c);}
void main(){vec2 p=gl_FragCoord.xy;float h=H(p),e=1.5;
vec2 g=vec2(H(p+vec2(e,0.))-H(p-vec2(e,0.)),H(p+vec2(0.,e))-H(p-vec2(0.,e)))/(2.*e);float ins=smoothstep(0.,.05,h);
vec2 dm=p-M.xy;float dd=length(dm),L=R.y*.2,ph=dd*.05-T*7.;g+=ins*(dm/(dd+1.))*A*(.05*cos(ph)-sin(ph)/L)*exp(-dd/L);
vec3 n=normalize(vec3(-g*R.y*.09,1.)),V=vec3(0.,0.,1.),rf=reflect(-V,n);
float fr=(.06+.94*pow(1.-n.z,3.))*ins;vec3 rr=refract(-V,n,.69);
vec3 refr=mix(vec3(1.),env(vec3(rr.xy*2.2,.5)),smoothstep(0.,.5,length(rr.xy)))*mix(1.,.93,h);
vec3 col=mix(vec3(1.),mix(refr,env(rf),fr),ins);
col+=pow(max(dot(rf,normalize(vec3(-.45,.55,.7))),0.),120.)*ins*1.5+pow(max(dot(rf,normalize(vec3(.5,-.4,.75))),0.),24.)*ins*.25;
float ed=smoothstep(0.,.03,h)*(1.-smoothstep(.03,.1,h));col=mix(col,vec3(.05),ed*.6);
float s1=smoothstep(.5,1.,F(p+vec2(-R.y*.01,R.y*.025)))*(1.-ins),s2=smoothstep(.15,1.,F(p+vec2(-R.y*.02,R.y*.06)))*(1.-ins);
col-=s1*.16+s2*.07;gl_FragColor=vec4(clamp(col,0.,1.),1.);}`;
const sh=(t,src)=>{const o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);return o};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
const U=k=>gl.getUniformLocation(pr,k),uR=U('R'),uB=U('B'),uM=U('M'),uT=U('T'),uA=U('A');
let W=0,Hh=0,D=1,vis=1,t0=performance.now(),grow=0,mx=-1e4,my=-1e4,lx=0,ly=0,inside=0,hov=0,amp=0,spd=0;
const size=()=>{D=Math.min(devicePixelRatio||1,1.5);W=Math.round(cv.offsetWidth*D);Hh=Math.round(cv.offsetHeight*D);cv.width=W;cv.height=Hh;gl.viewport(0,0,W,Hh)};
hero.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mx=(e.clientX-r.left)/r.width*W;my=Hh-(e.clientY-r.top)/r.height*Hh;if(!inside){lx=mx;ly=my}inside=1});
hero.addEventListener('pointerleave',()=>inside=0);hero.addEventListener('pointerup',e=>{if(e.pointerType!='mouse')inside=0});
addEventListener('resize',size);new IntersectionObserver(([x])=>vis=x.isIntersecting).observe(hero);
const B=new Float32Array(18),O=[...Array(6)].map(()=>({x:0,y:0,vx:0,vy:0}));
const frame=now=>{requestAnimationFrame(frame);if(!vis||!W)return;const t=(now-t0)/1000,mob=W/D<760;grow+=(1-grow)*.02;
 const mn=Math.min(W,Hh),base=mn*(mob?.17:.14)*grow,cx=W*(mob?.5:.66),cy=Hh*(mob?.45:.5),ax=cx+Math.cos(t*.35)*W*.05,ay=cy+Math.sin(t*.45)*Hh*.06;
 const rest=[[ax,ay,base],[ax+Math.cos(t*.7)*base*1.15,ay+Math.sin(t*.9)*base*.95,base*.74],[ax+Math.sin(t*.5+1)*base*1.55,ay-Math.cos(t*.6)*base*1.25,base*.56],
  [ax-Math.cos(t*.3)*base*1.75,ay+Math.sin(t*.4+2)*base*.7,base*.44],[ax+Math.cos(t*.55+3)*base*2.1,ay+Math.sin(t*.35+1)*base*1.4,base*.3],[ax-Math.sin(t*.45+2)*base*1.2,ay-Math.cos(t*.5+1)*base*1.6,base*.34]];
 const mvx=inside?mx-lx:0,mvy=inside?my-ly:0;lx=mx;ly=my;spd+=(Math.hypot(mvx,mvy)-spd)*.2;let near=0;
 rest.forEach((q,i)=>{const o=O[i],px=q[0]+o.x,py=q[1]+o.y;
  if(inside){const dx=px-mx,dy=py-my,d=Math.hypot(dx,dy)+.01,R0=q[2]*2.4;if(d<q[2]*1.5)near=1;
   if(d<R0){const w=1-d/R0,f=w*w*q[2]*.06;o.vx+=dx/d*f+mvx*w*.05;o.vy+=dy/d*f+mvy*w*.05}}
  o.vx+=-o.x*.035;o.vy+=-o.y*.035;o.vx*=.9;o.vy*=.9;o.x+=o.vx;o.y+=o.vy;B.set([px,py,q[2]],i*3)});
 hov+=((near?1:0)-hov)*.08;amp+=(hov*(.025+.05*Math.min(spd/(14*D),1))-amp)*.08;
 gl.uniform2f(uR,W,Hh);gl.uniform3fv(uB,B);gl.uniform4f(uM,mx,my,hov*.55,base*.42);gl.uniform1f(uT,t);gl.uniform1f(uA,amp);gl.drawArrays(gl.TRIANGLES,0,3)};
size();requestAnimationFrame(frame);
})();
}
