// @ts-nocheck
// Original vanilla animations of the Atelier Lumen site; runs once in the browser.
let started = false;
export function startAtelier() {
  if (started) return;
  started = true;
(()=>{"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],pad=n=>String(n).padStart(2,"0");
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches,fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
/* ENDPOINT : adresse d'envoi du formulaire (ex. Formspree). Vide = non relié. */
const ENDPOINT="";
/* 1. préloader */
const cnt=$("#cnt"),t0=performance.now(),dur=rm?150:1700;
(function tick(n){const p=Math.min(1,(n-t0)/dur);cnt.textContent=pad(Math.round(p*100)).padStart(3,"0");
 if(p<1)requestAnimationFrame(tick);else{document.body.classList.add("go");setTimeout(()=>$("#pre")&&$("#pre").remove(),1300)}})(t0);
/* 2. hero : shader WebGL (repli : dégradé CSS) */
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),cv=$("#fx");let px=.5,mx=.5,run=true,gl=null;
try{gl=cv.getContext("webgl",{antialias:false,powerPreference:"low-power"})}catch(_){}
if(gl){const sh=(t,c)=>{const o=gl.createShader(t);gl.shaderSource(o,c);gl.compileShader(o);return o},pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision mediump float;uniform vec2 r;uniform float t,s,m;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float F(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.1+7.;a*=.5;}return v;}
void main(){vec2 u=gl_FragCoord.xy/r,p=(gl_FragCoord.xy-.5*r)/r.y,q=p-vec2(.5+(m-.5)*.35,.55);
float g=F(p*2.2+vec2(t*.04,-t*.03)+s*.5),a=atan(q.y,q.x);
float sh=pow(.5+.5*sin(a*13.+t*.25+g*5.),4.)*smoothstep(1.5,.0,length(q));
vec3 c=vec3(.045,.07,.11)+sh*vec3(.85,.72,.48)*.7+g*vec3(.18,.24,.36)*(.35+u.y*.65)*1.0;
c+=pow(sh,2.)*vec3(.9,.85,.75)*.15;c*=1.-.3*length(u-.5);gl_FragColor=vec4(c,1.);}`));
 gl.linkProgram(pr);gl.useProgram(pr);const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const al=gl.getAttribLocation(pr,"a");gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(pr,n),Lr=U("r"),Lt=U("t"),Ls=U("s"),Lm=U("m");
 const size=()=>{const k=innerWidth<800?.55:.7;cv.width=Math.max(2,cv.clientWidth*k|0);cv.height=Math.max(2,cv.clientHeight*k|0);gl.viewport(0,0,cv.width,cv.height)};
 size();addEventListener("resize",size);
 (function f(t){if(run){mx+=(px-mx)*.05;gl.uniform2f(Lr,cv.width,cv.height);gl.uniform1f(Lt,t/1000);gl.uniform1f(Ls,cl(scrollY/innerHeight));gl.uniform1f(Lm,mx);gl.drawArrays(gl.TRIANGLES,0,3)}if(!rm)requestAnimationFrame(f)})(2000);
 new IntersectionObserver(e=>run=e[0].isIntersecting).observe(cv)}
else cv.style.background="radial-gradient(60% 70% at 70% 20%,#c9a96e55,transparent 70%)";
addEventListener("pointermove",e=>{px=e.clientX/innerWidth});
/* titre du hero : lettres une à une */
const h1=$(".hero h1");h1.setAttribute("aria-label",h1.textContent.trim().replace(/\s+/g," "));
$$(".l").forEach(l=>{l.setAttribute("aria-hidden","true");let i=0;(function w(n){[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();[...c.textContent].forEach(ch=>{const s=document.createElement("span");s.className="c";s.style.setProperty("--i",i++);s.textContent=ch===" "?"\u00a0":ch;f.appendChild(s)});c.replaceWith(f)}else w(c)})})(l)});
/* lumière qui suit la souris sur les cartes */
$$(".w,.act").forEach(e=>e.addEventListener("pointermove",v=>{const r=e.getBoundingClientRect();e.style.setProperty("--mx",v.clientX-r.left+"px");e.style.setProperty("--my",v.clientY-r.top+"px")}));
/* 3. défilement : barre, plan, choc, étapes */
const tun=$("#s3b"),wd=$("#wd"),tfs=$$(".tf"),hint=$("#hint"),bar=$("#bar"),plan=$("#plan"),secs=$$("main>section"),hero=$("#s1"),shock=$("#s2"),words=$$("#big span"),tm=$("#tm"),stp=$("#s4"),trk=$("#trk");
function onScroll(){const y=scrollY,h=innerHeight,max=document.documentElement.scrollHeight-h;
 bar.style.transform=`scaleX(${max>0?y/max:0})`;hero.style.setProperty("--sy",Math.min(y,h));
 let c=1;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<h*.5)c=i+1});plan.textContent=`Plan ${pad(c)} / ${pad(secs.length)}`;
 let r=shock.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-h)));
 shock.style.setProperty("--p",p.toFixed(3));words.forEach((w,i)=>w.classList.toggle("on",p>=(i+.2)/words.length*.85));
 const t=Math.min(3,p*3.4);tm.textContent=`${pad(Math.floor(t))}:${pad(Math.floor(t%1*100))}`;tm.classList.toggle("z",t>=3);
 if(!rm){r=tun.getBoundingClientRect();p=cl(-r.top/(r.height-h));const z=p*4*1100+80;wd.style.transform=`translateZ(${z}px)`;
  tfs.forEach((f,i)=>{const zp=-i*1100+z;f.style.opacity=Math.min(cl((zp+3200)/1800),cl(1-zp/500))});hint.style.opacity=p>.04?0:1}
 if(innerWidth>800){r=stp.getBoundingClientRect();p=Math.min(1,Math.max(0,-r.top/(r.height-h)));trk.style.transform=`translateX(${-p*(trk.scrollWidth-innerWidth)}px)`}else trk.style.transform=""}
let tk=false;const rq=()=>{if(!tk){tk=true;requestAnimationFrame(()=>{tk=false;onScroll()})}};
addEventListener("scroll",rq,{passive:true});addEventListener("resize",rq);onScroll();
/* 4. révélations + compteurs de prix */
const cu=el=>{const v=+el.dataset.v;if(rm){el.textContent=v;return}const s=performance.now();(function f(n){const p=Math.min(1,(n-s)/1400);el.textContent=Math.round(v*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(s)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");$$("[data-v]").filter(x=>e.target.contains(x)).forEach(cu);io.unobserve(e.target)}}),{threshold:.15});
$$("[data-r]").forEach(e=>io.observe(e));
/* 5. avant / après */
const ba=$("#ba"),rg=$("#rg");rg.addEventListener("input",()=>ba.style.setProperty("--x",rg.value+"%"));
if(!rm){ba.style.setProperty("--x","0%");new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();const s=performance.now();(function f(n){const p=Math.min(1,(n-s)/1600);ba.style.setProperty("--x",50*(1-Math.pow(1-p,3))+"%");if(p<1)requestAnimationFrame(f)})(s)}}).observe(ba)}
/* 6. curseur et boutons magnétiques (souris uniquement) */
if(fine&&!rm){const c=$("#cur");addEventListener("pointermove",e=>{c.style.opacity=1;c.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;c.classList.toggle("big",!!e.target.closest("a,button,summary,input,select,textarea"))});
 $$(".mag").forEach(b=>{b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});b.addEventListener("pointerleave",()=>b.style.transform="")})}
/* 7. formulaire : validation, champ piège, envoi */
const fm=$("#fm"),st=$("#st");
fm.addEventListener("submit",async e=>{e.preventDefault();st.textContent="";let ok=true;
 $$("#fm [required]").forEach(f=>{const er=f.parentElement.querySelector(".er");let m="";
  if(!f.value.trim())m="Ce champ est nécessaire.";else if(f.type==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value))m="Adresse e-mail invalide.";
  f.setAttribute("aria-invalid",!!m);er.textContent=m;if(m)ok=false});
 if(!ok){const f=fm.querySelector("[aria-invalid=true]");f&&f.focus();return}
 const d=Object.fromEntries(new FormData(fm));if(d._gotcha){st.textContent="Merci, votre demande a bien été envoyée.";fm.reset();return}
 if(!ENDPOINT){st.textContent="Formulaire pas encore relié : renseignez ENDPOINT dans le code.";return}
 const b=$("#send");b.disabled=true;
 try{const r=await fetch(ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(d)});if(!r.ok)throw 0;st.textContent="Merci, votre demande a bien été envoyée. Nous revenons vers vous.";fm.reset()}
 catch(_){st.textContent="L’envoi a échoué. Réessayez dans un instant."}b.disabled=false});
/* 8. animations ajoutées : inclinaison 3D, parallaxe, étincelles */
if(!rm){if(fine){$$(".w,.act,.gg figure,.cimg").forEach(e=>{e.addEventListener("pointermove",v=>{const r=e.getBoundingClientRect(),x=(v.clientX-r.left)/r.width-.5,y=(v.clientY-r.top)/r.height-.5;e.style.transform=`perspective(900px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-6px)`});e.addEventListener("pointerleave",()=>e.style.transform="")});
 addEventListener("click",e=>{for(let i=0;i<10;i++){const s=document.createElement("i");s.className="spark";const a=Math.random()*6.28,d=30+Math.random()*50;s.style.left=e.clientX+"px";s.style.top=e.clientY+"px";s.style.setProperty("--dx",Math.cos(a)*d+"px");s.style.setProperty("--dy",Math.sin(a)*d+"px");document.body.appendChild(s);setTimeout(()=>s.remove(),900)}})}
 const pis=$$(".pimg,.cimg img");const par=()=>{pis.forEach(im=>{const r=im.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const k=(r.top+r.height/2-innerHeight/2)/innerHeight;im.style.objectPosition=`50% ${50+k*20}%`})};addEventListener("scroll",par,{passive:true});par()}
})();
}
