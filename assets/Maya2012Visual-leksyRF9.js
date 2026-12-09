import{a as j,j as a}from"./vendor-react-Bx4J_JDT.js";import{k as De,C as q,bb as Ut,b0 as Lt,a3 as Nt,l as ae,c as R,b6 as ye,t as je,m as fe,aY as W,aX as ht,E as Wt,aL as Ot,aG as Yt,ab as $t,Q as xt,S as gt,a$ as Dt,V as vt,bo as Xt,b8 as Kt,b2 as Ht,a as yt,aj as Zt,I as Xe,aI as ze,a2 as Be,bs as Qt,ar as Jt,bt as eo,ay as to,s as ot,bu as oo,ak as ao,bv as so}from"./vendor-three-CK_QG4F1.js";import{C as ro}from"./Collectible-DKLwB4dk.js";import{models as no,Mirror as io}from"./models-CZnp6gQJ.js";import{x as at,t as Ke,m as co,P as lo,k as He,v as O,y as Ze,u as uo,M as fo,B as st}from"./index-U5x_wqTU.js";import{b as mo,a as Z}from"./vendor-r3f-CJDKK32W.js";import{b as bt}from"./vendor-drei-BWriRGxw.js";import{S as qe,c as po}from"./Sign-DpreJ57V.js";const N=Math.PI*2,S=e=>Array.from({length:e},(t,o)=>o);function k(e){const t=Math.sin(e*73.359+5.321)*43758.5453;return t-Math.floor(t)}const jt=new Lt,ho=new Ut(1,1,1,1,.028);function K({parts:e,material:t,cut:o=!1,shadow:s=!1}){const i=j.useRef(null);return j.useLayoutEffect(()=>{const r=i.current,n=new De,c=new q;e.forEach(({at:l,size:u,turn:f,color:p},h)=>{n.position.set(...l),n.scale.set(...u),n.rotation.set(...f??[0,0,0]),n.updateMatrix(),r.setMatrixAt(h,n.matrix),r.setColorAt(h,c.set(p??"#ffffff"))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere()},[e]),a.jsx("instancedMesh",{ref:i,args:[o?ho:jt,t,e.length],receiveShadow:!0,castShadow:s})}function wt(e){const t=Ke("textures/rooms/maya2012/"+e+"-");return{diff:t+"diffuse.webp",normal:t+"nor_gl.webp",rough:t+"rough.webp",tileM:1}}const Mt=wt("old_sandstone_02"),zt=wt("mossy_sandstone"),kt=Ke("textures/rooms/maya2012/timber.webp");function Ha(e){for(const t of[Mt,zt])mo.preload(Nt,co(t,e.lowSpec));bt.preload(kt)}function xo(e){const t=at(Mt,e,{size:[1.6,1],band:"mid",roughness:.94}),o=at(zt,e,{size:[1.5,1.3],band:"mid",roughness:.76}),s=j.useMemo(()=>{function i(r){const n=r.clone(),c=r.onBeforeCompile.bind(r);return n.customProgramCacheKey=()=>r.customProgramCacheKey()+"-masonry-metres",n.onBeforeCompile=(l,u)=>{c(l,u),l.vertexShader=l.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
          #ifdef USE_INSTANCING
          vec3 axis = abs(normal);
          vec3 metres = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
          vec3 stoneP = position * metres + instanceMatrix[3].xyz;
          vec2 stoneUV = axis.y > max(axis.x,axis.z) ? stoneP.xz : (axis.x > axis.z ? stoneP.zy : stoneP.xy);
          vMapUv = stoneUV * .48;
          #ifdef USE_NORMALMAP
          vNormalMapUv = vMapUv;
          #endif
          #ifdef USE_ROUGHNESSMAP
          vRoughnessMapUv = vMapUv;
          #endif
          #endif`)},n}return{dry:i(t),damp:i(o)}},[t,o]);return j.useEffect(()=>()=>{s.dry.dispose(),s.damp.dispose()},[s]),s}const go=[{key:"jade-counters",at:[5.82,1.2025,16.3],radius:2.7,angle:3.02},{key:"field-notebook",at:[7.8,.6795,15.43],radius:3.25,angle:2.94},{key:"obsidian-mirror",at:[-8.5,.678,21.5],radius:3.3,angle:0},{key:"calendar-fragment",at:[-8.47,.562,28.12],radius:2.9,angle:1.6},{key:"nibiru-chart",at:[-14.28,.711,27.93],radius:1.65,angle:2.72},{key:"xultun-rubbing",at:[.75,8.001,50.5],radius:1.3,angle:3}];function Za(){return a.jsx(a.Fragment,{children:go.map(({key:e,at:t,radius:o,angle:s})=>{const i="maya-"+e,r=no[i];return a.jsx(ro,{id:i,position:t,radius:o,rotation:[0,s,0],glow:"#b3d7b9",children:a.jsx(r,{})},i)})})}const vo=[{at:[-14.28,.355,27.93],size:[.84,.71,.69]},{at:[1.95,.38,24.9],size:[1.46,.76,1.09]},{at:[1.95,.83,24.9],size:[1.54,.14,1.18]}],yo=[{at:[7.8,.636,15.43],size:[1.37,.068,.96],turn:[0,.15,0]},{at:[-8.5,.636,21.5],size:[1.37,.068,.96],turn:[0,-.34,0]}];function bo({stone:e}){return a.jsxs(a.Fragment,{children:[a.jsx(K,{parts:vo,material:e.damp,cut:!0,shadow:!0}),a.jsx(K,{parts:yo,material:e.dry,cut:!0}),a.jsxs("mesh",{position:[1.95,.901,24.9],"rotation-x":-Math.PI/2,children:[a.jsx("circleGeometry",{args:[.118,48]}),a.jsx("meshStandardMaterial",{color:"#282c28"})]}),a.jsxs("mesh",{position:[1.95,.904,24.9],"rotation-x":-Math.PI/2,children:[a.jsx("torusGeometry",{args:[.123,.009,8,48]}),a.jsx("meshStandardMaterial",{color:"#967c4f",metalness:.47})]})]})}function Qa(){return a.jsx("group",{position:[1.95,.91,24.9],children:a.jsx(io,{})})}const z={omen:0,portent:3.5,pathComplete:11,reveal:11.5,approach:15,minorImpact:23,impact:27,darkness:28.2,recover:30.5,end:36};function T(e,t,o){return e<=t?0:e>=o?1:(e-t)/(o-t)}const jo=[21,.08,57],Ue=z.impact+.54;function Qe(e){return T(e,z.impact-.72,z.impact)*(1-T(e,z.impact+.65,z.darkness))}const Ce={altar:z.end,cycle:10},L={build:4,peak:9,release:11,end:16},be=13,wo=[.42,.48,.45,.62,.59,.55,.74,.69,.78,.87,.83,.94,1],St=e=>z.portent+(z.pathComplete-z.portent)*wo[e];function Mo(){return{kind:null,start:0,t:0,light:0,aligned:0,fade:1}}const zo=j.createContext(Mo()),Q=()=>j.useContext(zo);function Ja(e,t){if(!e.kind)return;const o=Math.max(0,(t-e.start)/1e3);if(e.kind==="altar"){const i=e.t=Math.min(o,z.end);e.fade=1-ae.smoothstep(i,z.darkness-.2,z.darkness),e.light=ae.smootherstep(i,z.omen,z.portent)*e.fade,e.aligned=ae.smootherstep(i,z.portent,z.pathComplete)*e.fade;return}const s=o*L.end/Ce.cycle;e.t=Math.min(s,L.end),e.fade=1-ae.smootherstep(s,L.release,L.end),e.light=ae.smootherstep(s,0,L.build+1)*e.fade,e.aligned=ae.smootherstep(s,1,L.peak)*e.fade}function ko(){const t=new OfflineAudioContext(1,32e3*z.end,32e3),o=t.createGain();o.gain.setValueAtTime(0,z.darkness),o.connect(t.destination);const s=t.createBuffer(1,32e3*3,32e3),i=s.getChannelData(0);for(let n=0;n<i.length;n++)i[n]=Math.random()*2-1;function r(n,c,l,u,f,p,h=!1){const m=t.createGain();if(m.gain.setValueAtTime(1e-5,n),m.gain.linearRampToValueAtTime(p,c),m.gain.exponentialRampToValueAtTime(1e-5,l),m.connect(o),h){const v=t.createBufferSource(),b=t.createBiquadFilter();v.buffer=s,v.loop=!0,b.type="lowpass",b.frequency.setValueAtTime(u,n),b.frequency.exponentialRampToValueAtTime(f,l),v.connect(b).connect(m),v.start(n),v.stop(l)}else{const v=t.createOscillator();v.frequency.setValueAtTime(u,n),v.frequency.exponentialRampToValueAtTime(f,l),v.connect(m),v.start(n),v.stop(l)}}r(0,2.4,z.reveal+1,59,53,.13),r(z.portent,z.pathComplete-.4,z.reveal+.3,175,520,.047);for(let n=0;n<be;n++){const c=St(n),l=[440,495,550,660,733][n%5]*2**Math.floor(n/8);r(c,c+.025,c+1.15,l*1.01,l,.055),r(c,c+.04,c+.56,l*2.7,l*2.68,.018)}for(const n of[55,58.27,82.4])r(z.reveal,z.approach+.6,z.impact+.25,n,n*.85,.09);r(z.approach,z.impact-.12,z.darkness,90,1600,.46,!0),r(z.approach,z.impact-.18,z.darkness,65,36,.2);for(const n of[z.minorImpact,z.minorImpact+(z.impact-z.minorImpact)*.51,z.impact]){const c=n===z.impact,l=c?z.darkness:n+.85;r(n,n+.018,l,c?120:155,c?32:48,c?.45:.23),r(n,n+.014,l,c?3800:1600,110,c?.58:.35,!0)}return r(z.impact+.2,Ue,z.darkness,62,30,.27),r(z.impact+.12,Ue,z.darkness,460,90,.22,!0),t.startRendering()}function So(e){if(e==="altar")return ko();const t=32e3,o=new OfflineAudioContext(1,t*Ce[e],t),s=0,i=Ce[e]/L.end,r=(f,p,h,m)=>{f*=i;const v=o.createOscillator(),b=o.createGain();v.frequency.setValueAtTime(h*1.7,s+f),v.frequency.exponentialRampToValueAtTime(h,s+f+p*.4),b.gain.setValueAtTime(1e-4,s+f),b.gain.exponentialRampToValueAtTime(m,s+f+.016),b.gain.exponentialRampToValueAtTime(1e-4,s+f+p),v.connect(b).connect(o.destination),v.start(s+f),v.stop(s+f+p+.01)};for(const f of[.4,1.7,2.95,4,4.86,5.62,6.26,6.8,7.27,7.68,8.05,8.4])r(f,.49,86,.09);const n=o.createBufferSource(),c=o.createBiquadFilter(),l=o.createGain();n.buffer=o.createBuffer(1,t*3,t);const u=n.buffer.getChannelData(0);for(let f=0;f<u.length;f++)u[f]=Math.random()*2-1;return n.loop=!0,c.type="bandpass",c.frequency.setValueAtTime(290,s),c.frequency.exponentialRampToValueAtTime(910,s+8.3*i),l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(.12,s+7.8*i),l.gain.exponentialRampToValueAtTime(1e-4,s+L.peak*i),n.connect(c).connect(l).connect(o.destination),n.start(s),n.stop(s+L.peak*i),r(L.peak,.85,179,.09),r(L.release,.56,238,.07),r(11.2,.65,357,.04),o.startRendering()}const _e=new Map;function Ao(e){let t=_e.get(e);return t||(t=So(e),_e.set(e,t),t.catch(()=>_e.delete(e))),t}function es(){const e=new lo("effects"),t=e.context,o=new Map;let s=null,i=null,r=0,n=!1;function c(f){const p=o.get(f);if(!p)return;i=null;const h=(performance.now()-r)/1e3;h>=Ce[f]||(o.delete(f),s=p,p.start(0,h))}function l(f,p){if(n)return;const h=t.createBufferSource();h.buffer=p,h.connect(e.destination),h.onended=()=>{h.disconnect(),s===h&&(s=null),l(f,p)},o.set(f,h),i===f&&c(f)}for(const f of["altar","cycle"])Ao(f).then(p=>l(f,p)).catch(()=>{});function u(){i=null,s&&(s.stop(),s=null)}return{start(f,p){r=p,i=f,t.state==="suspended"&&t.resume().catch(()=>{}),c(f)},stop:u,dispose(){n=!0,u(),o.forEach(f=>f.disconnect()),o.clear(),e.stop()}}}const ts=48,os=64,as=new Float32Array([-3.42,-.12,30,3.42,-.12,30,-3.42,0,30,3.42,0,30,-3.42,-.12,46,3.42,-.12,46,-3.42,8,46,3.42,8,46]),le=[-17,0,31],ss=[3.35,0,14.9],rs=[-4.17,0,20.8],Po=[],X=[],H=[],At=[],ue=[];function F(e,t,o,s=!1,i,r){const n={at:t,size:o,turn:r,color:i??["#bfb6a0","#c7c0aa","#adae98","#d2c4af"][Math.floor(k(e.length)*4)]};e.push(n),s&&Po.push(n)}for(const e of[-1,1])F(H,[e*24,1.1,32],[1,2.2,65],!0),F(H,[e*12,.95,64],[24,1.9,.9],!0),F(H,[e*12.82,.95,0],[22.36,1.9,.9],!0);for(const e of[-2,2])F(X,[e,2.15,.47],[1.08,4.3,1.4],!0);F(X,[0,4.55,.47],[5.65,.67,1.65],!0);F(H,[0,4.99,.47],[5.28,.22,1.47],!0);for(const e of S(32))for(const t of S(5)){const o=(t-2)*1.9+e%2*.24;F(At,[o,-.095,e*1.94+.96],[1.875,.19,1.915],!1)}F(H,[0,-.24,32],[49,.44,65]);for(const e of[-1,1])for(const t of[7,22,33,60]){const o=e*(t===33?12:11),s=3.7+k(t+e)*2.3;F(H,[o,.3,t],[2.9,.6,2.65],!0),F(X,[o,.78,t],[2.25,.36,2.05],!0),F(H,[o,1+s*.5,t],[1.48,s,1.26],!0),F(X,[o,1.18+s,t],[1.89,.36,1.58],!0);for(const i of S(4))F(ue,[o,1.67+.64*i,t-.65],[.32,.32,.055],!1,"#92afa0",[0,0,Math.PI/4])}for(const e of S(8)){const t=14.45-e*.97,o=36+e*1.25,s=58-e*.6,i=t-3.42,r=s-o;for(const n of[-1,1]){F(e<3?H:X,[n*(t-i*.5),e+.5,o+r*.5],[i,1,r],!0),F(X,[n*(t-i*.5),e+.91,o+.1],[i+.14,.19,.45],!0);for(const c of S(Math.ceil(i/1.3)))F(ue,[n*(3.7+c*1.27),e+.49,o-.01],[.035,.71,.045],!1,"#666958")}F(X,[0,e+.5,(46+s)/2],[6.84,1,s-46],!0)}for(const e of S(40)){const t=30+(e+.5)*.4,o=(e+1)*.2;F(X,[0,o*.5,t],[6.84,o,.4]);for(const s of[-1,1])F(H,[s*3.23,o+.18,t],[.38,.36,.41],!0)}for(const e of[-3.5,3.5]){F(H,[e,8.28,51],[2.9,.56,4.3],!0),F(X,[e,10.63,51],[2.54,4.14,3.9],!0);for(const t of[48.9,53.1])F(X,[e,10.65,t],[1.4,4.14,.5],!0)}for(const e of S(3))F(X,[0,12.99+e*.49,51],[10.7-e*.76,.55,5.9-e*.55],!0);for(const e of[-3.2,-1.6,0,1.6,3.2])F(H,[e,14.91,51.5],[1.03,1.8,1.35],!0);F(X,[0,15.97,51.5],[7.96,.47,1.7],!0);for(const e of[48.15,53.85]){F(ue,[0,13.04,e],[10.27,.32,.08],!1,"#476960");for(const t of S(19))F(ue,[(t-9)*.51,13.04,e+(e<51?-.06:.06)],[.17,.17,.045],!1,"#cda86d",[0,0,Math.PI/4])}for(const e of[-1,1])for(const t of S(4))F(X,[e*(2.19-t*.25),11.39+t*.36,50.94],[.86,.38,4.26],!0);for(const e of S(6))for(const t of[-1,1]){const o=t*(3.67+e*.48);F(ue,[o,8.61,48.81],[.14,.61,.095],!1,"#bca277")}for(const[e,t]of[[7.5,23],[-8,26],[15,11],[-17,15],[12,56]])for(const o of S(8)){const s=o+e+t;F(H,[e+(k(s)-.5)*3,.24+k(s+25)*.2,t+(k(s+6)-.5)*3],[.6+k(s+5),.45+k(s+31)*.4,.62+k(s+9)],!0,void 0,[.12,k(s)*2,.14])}const Pt=[[-5.75,0,9],[5.75,0,9],[-10,0,25.7],[5.7,0,27],[-4.8,8,47.4],[4.8,8,47.4],[-13.3,0,28]],ns=[{at:[4.25,.59625,16.1],size:[3.45,1.1925,1.34],turn:[0,-.13,0]},{at:[-4.17,.66,22],size:[1.32,1.32,1.11]},{at:[8.17,1.72,17.52],size:[2.83,2.18,.04],turn:[.07,0,0]},{at:[8.17,2.48,16.52],size:[2.87,.09,2.29],turn:[-.35,0,0]},...[-1.38,1.38].flatMap(e=>[{at:[8.17+e,1.05,15.44],size:[.07,2.1,.07],turn:[.038,0,0]},{at:[8.17+e,1.445,17.59],size:[.07,2.89,.07],turn:[-.028,0,0]}]),{at:[7.95,1.67,17.26],size:[1.93,1.23,.08],turn:[-.1,0,0]},{at:[7.8,.37,15.43],size:[1.41,.74,1.075],turn:[0,.15,0]},{at:[8.8,.37,16.68],size:[1.41,.74,1.075],turn:[0,-.17,0]},{at:[-8.5,.37,21.5],size:[1.41,.74,1.075],turn:[0,-.34,0]},{at:[11.36,2.93,21.26],size:[.87,6,.14],turn:[.19,0,-.12]}],Co=[-5.3,0,5],Ct=[{at:[0,.27,23.85],size:[6.8,.54,3.1],color:"#8c8c7c"},{at:[0,.76,23.85],size:[5.9,.46,2.65],color:"#a9a48e"},...[-1,1].flatMap(e=>[{at:[e*2.18,1.65,24],size:[1.13,1.95,1.9],turn:[0,0,-e*.19]},{at:[e*2.88,2.8,24],size:[.76,1.25,1.55],turn:[0,0,-e*.49]}])],is=Ct.slice(0,2).map(({at:e,size:t},o)=>{const[s,i,r]=t.map(l=>l/2),n=o===0?[[-s,-i],[s,-i],[s,i-.25],[s-.28,i],[-s,i]]:[[-s,-i],[s,-i],[s-.64,i],[-s,i]],c=new Float32Array([-r,r].flatMap(l=>n.flatMap(([u,f])=>[u,f,l])));return{at:e,vertices:c}});function Rt(e){return new R((e-6)*5.6-3+(k(e+812)-.5)*12,24+(6-e)*.75+(k(e+623)-.5)*20,63+(k(e+933)-.5)*19)}const Ro=[1.95,.919,24.9],Je=Array.from({length:be},(e,t)=>{const o=t/(be-1),s=Math.sin(Math.PI*o);return new R(30-61*o,28+17*s+2.3*Math.sin(3*Math.PI*o),67-10*o+6*s)}),Fo=[6,10,12,7,11,3,9,2,8,4,1,5,0].map(Rt),Go=Je.map((e,t)=>St(t));function _o(){const e=[],t=[],o=[],s=[];function i(n,c,l=0){const u=e.length/3;for(const[f,p]of[[0,-1],[1,-1],[1,1],[0,1]])e.push(...Je[c].toArray()),t.push(n,c,l),o.push(f,p);s.push(u,u+1,u+2,u,u+2,u+3)}for(let n=0;n<be;n++){i(0,n),n+1<be&&i(1,n);for(let c=0;c<6;c++)i(2,n,c*.19);if(i(3,n),n===3||n===8)for(let c=0;c<4;c++)i(5,n,c),i(6,n,c)}i(4,0);const r=new fe;return r.setAttribute("position",new W(e,3)),r.setAttribute("schedule",new W(t,3)),r.setAttribute("uv",new W(o,2)),r.setIndex(s),r}const Vo=`
attribute vec3 schedule;
uniform vec3 origin[13], target[13], mirror;
uniform float arrival[13], time, motion, fade, ignite, red;
varying vec2 local;
flat varying float kind;
varying float strength, heat, station;
float progress(int i,float t){
  float end=arrival[i];
  return smoothstep(max(${z.portent.toFixed(1)},end-5.7),end,t);
}
vec3 travel(int i,float t){
  float p=progress(i,t), seed=float(i);
  float arc=4.*p*(1.-p);
  vec3 bend=vec3(5.8*sin(1.7*seed),4.4+1.9*cos(seed),1.5*cos(2.*seed));
  vec3 tremor=.075*vec3(sin(t*8.+seed),cos(t*6.+2.*seed),0.)*(1.-p)*smoothstep(0.,1.,t);
  return mix(origin[i],target[i],p)+arc*bend+tremor;
}
vec3 branchPoint(int i,float n){
  float side=i==3?1.:-1.;
  if(n<.5)return target[i];
  if(n<1.5)return target[i]+vec3(2.9*side,3.5,1.);
  if(n<2.5)return target[i]+vec3(6.6*side,4.6,1.6);
  if(n<3.5)return target[i]+vec3(7.7*side,7.3,2.);
  return target[i]+vec3(4.1*side,6.4,1.7);
}
void main(){
  kind=schedule.x;
  int i=int(schedule.y+.5), next=min(i+1,12);
  float p=progress(i,time);
  local=vec2(2.*uv.x-1.,uv.y);
  station=float(i);
  heat=smoothstep(.8,8.9,time);
  strength=1.;
  vec3 a=target[i], b=a;
  float radius=1., width=.12;
  if(kind==0.){
    a=mix(a,travel(i,time),motion);
    strength=mix(p,1.,motion);
    radius=(1.25+.33*cos(station*2.6))*(1.+.42*p+.68*ignite);
  }else if(kind==1.){
    a=mix(a,travel(i,time),motion);
    b=mix(target[next],travel(next,time),motion);
    float gap=length(a-b)-distance(target[i],target[next]);
    strength=(1.-smoothstep(.55,4.5,gap))*smoothstep(.30,.83,min(p,progress(next,time)));
    width=.10;
    station+=uv.x;
  }else if(kind==2.){
    float lag=schedule.z;
    a=travel(i,time-lag); b=travel(i,time-lag-.19);
    strength=motion*(1.-(lag+.19*uv.x)/1.15)*smoothstep(.015,.35,length(a-b));
    width=.23*(1.-.55*lag);
  }else if(kind==3.){
    a=origin[i]; strength=(1.-motion)*(1.-p); radius=1.25+.33*cos(station*2.6);
  }else if(kind==4.){
    a=mirror+vec3(local.x*.72,.002,local.y*.55);
  }else{
    float branch=schedule.z;
    a=branchPoint(i,branch); b=branchPoint(i,branch+1.);
    strength=smoothstep(${z.portent.toFixed(1)}+branch*.88,${z.portent.toFixed(1)}+branch*.88+2.1,time);
    if(kind==6.){a=b;radius=.68;}
    else if(motion>.5)b=mix(a,b,strength);
    width=.087;
  }
  vec4 eye=modelViewMatrix*vec4(a,1.);
  if(kind==1. || kind==2. || kind==5.){
    vec4 end=modelViewMatrix*vec4(b,1.);
    vec2 d=end.xy*(-eye.z)-eye.xy*(-end.z);
    eye=mix(eye,end,uv.x);
    eye.xy+=vec2(-d.y,d.x)/max(.0001,length(d))*uv.y*width;
  }else if(kind==0. || kind==3. || kind==6.)eye.xy+=local*radius;
  // 궤적·실·표면이 아직 빛나지 않을 때는 픽셀 처리도 생략한다.
  bool hidden=fade<=0. || strength<=0.;
  gl_Position=hidden?vec4(2.,2.,2.,1.):projectionMatrix*eye;
}`,To=`
uniform float time, fade, ignite, red, motion;
varying vec2 local;
flat varying float kind;
varying float strength, heat, station;
void main(){
  float r=length(local), across=abs(local.y);
  vec3 amber=vec3(1.,.53,.16), pearl=vec3(1.,.95,.78), jade=vec3(.31,.88,.84);
  vec3 color;
  float breath=1.+.12*heat*motion*sin(5.4*time);
  if(kind==0. || kind==3. || kind==6.){
    float halo=exp(-4.6*r)*(1.-smoothstep(.68,1.,r));
    float rays=exp(-min(abs(local.x),across)*58.)*exp(-r*4.);
    color=amber*halo*(.62+heat+.9*ignite)+pearl*(2.8*exp(-97.*r*r)+1.35*rays);
    float ring=exp(-38.*abs(r-(.16+.82*(1.-ignite))));
    color=(color+amber*ring*ignite*.65)*(breath+.85*ignite);
  }else if(kind==1. || kind==2. || kind==5.){
    float front=(time-${z.pathComplete.toFixed(1)})*9.;
    float flow=exp(-1.4*abs(front-station))*motion;
    color=(jade*.38*exp(-3.*across)+pearl*.92*exp(-14.*across))*(1.-smoothstep(.7,1.,across));
    if(kind==2.)color=2.8*mix(jade,amber,.48)*exp(-2.8*across)*(1.-smoothstep(.78,1.,across));
    else if(kind==5.)color*=vec3(.49,.89,1.1);
    else color*=breath*(.5+.65*heat+2.6*ignite+4.*flow);
  }else{
    vec2 tile=local*vec2(1.,.76);
    float radius=length(tile), angle=atan(tile.y,tile.x+.00001);
    float ripple=.5+.5*sin(45.*radius+sin(3.*angle-1.4*time*motion)-time*motion*2.);
    float facet=abs(fract(angle/6.28318*12.+.5)-.5);
    float luminous=exp(-32.*abs(radius-.44-.11*facet))+
      exp(-60.*abs(radius-.69))*(1.-smoothstep(.16,.42,facet));
    float reveal=mix(smoothstep(0.,3.,time),smoothstep(-.05,.05,time/3.-fract(angle/6.28318+1.)),motion);
    color=mix(vec3(.94,.065,.015),amber,ripple)*((.6+1.1*ripple)*(1.-smoothstep(.105,.15,radius))+reveal*luminous);
  }
  if(kind!=4.)color=mix(color,color*vec3(1.4,.32,.24),red);
  float light=strength*fade;
  gl_FragColor=vec4(color,clamp(light,0.,1.));
}`;function Io(){const e=j.useMemo(_o,[]),t=Q(),o=He(),s=j.useRef(null),i=j.useRef(!1),r=j.useRef(null),n=j.useMemo(()=>({origin:{value:Fo},target:{value:Je},arrival:{value:Go},mirror:{value:new R(...Ro)},time:{value:0},fade:{value:0},motion:{value:1},ignite:{value:0},red:{value:0}}),[]);return j.useEffect(()=>()=>e.dispose(),[e]),Z(()=>{if(!s.current||!r.current||(s.current.visible=!i.current||t.kind==="altar",!s.current.visible))return;const c=r.current.uniforms;c.time.value=t.t,c.fade.value=t.kind==="altar"?t.light:0,c.motion.value=o?0:1,c.ignite.value=o?0:Math.exp(-1.8*Math.abs(t.t-z.pathComplete)),c.red.value=T(t.t,z.reveal,z.approach)}),a.jsx("mesh",{ref:s,name:"maya-mirror-star-path",geometry:e,frustumCulled:!1,renderOrder:2,onAfterRender:()=>{i.current=!0},children:a.jsx("shaderMaterial",{ref:r,uniforms:n,vertexShader:Vo,fragmentShader:To,side:je,forceSinglePass:!0,transparent:!0,blending:ye,depthWrite:!1,toneMapped:!1})})}const Re=O("#987445",.53,.42),Fe=O("#447467",.72,.22),Le=Ze("#e5ba73",.92),Ft=Ze("#8cddc1",1.14);function me(){const e=He(),t=j.useRef(e);return j.useEffect(()=>{t.current=e},[e]),t}const Gt=[];for(const e of S(6))for(const t of S(23)){const o=N*(t+e*.5)/23,s=3.6-e*.14;Gt.push({at:[s*Math.sin(o),e*1.24+.58,s*Math.cos(o)],size:[.92,1.01,.18],turn:[0,o,0],color:e%2?"#aaa48d":"#b9b298"})}function Eo({stone:e}){return a.jsxs("group",{position:le,children:[a.jsx(K,{parts:Gt,material:e.damp}),S(6).map(t=>a.jsxs("group",{"position-y":t*1.24,children:[a.jsx("mesh",{"position-y":.6,material:t<2?e.damp:e.dry,receiveShadow:!0,castShadow:!0,children:a.jsx("cylinderGeometry",{args:[3.47-t*.14,3.67-t*.14,1.2,28]})}),a.jsx("mesh",{"position-y":1.16,material:e.dry,children:a.jsx("cylinderGeometry",{args:[3.58-t*.14,3.61-t*.14,.16,28]})})]},t)),S(10).map(t=>{const o=t*N/10;return a.jsxs("group",{position:[Math.cos(o)*2.37,8.81,Math.sin(o)*2.37],"rotation-y":-o,children:[a.jsx("mesh",{material:e.damp,castShadow:!0,children:a.jsx("boxGeometry",{args:[.68,2.95,.65]})}),a.jsx("mesh",{material:Re,"position-y":1.3,children:a.jsx("boxGeometry",{args:[.83,.16,.9]})})]},t)}),a.jsx("mesh",{"position-y":10.42,material:e.dry,castShadow:!0,children:a.jsx("cylinderGeometry",{args:[3.18,3.36,.53,32]})}),a.jsx("mesh",{"position-y":10.77,material:Fe,children:a.jsx("cylinderGeometry",{args:[2.74,3.1,.26,32]})}),a.jsx("mesh",{"position-y":11.66,material:Re,children:a.jsx("cylinderGeometry",{args:[.26,.64,1.62,16]})})]})}function Ve(){this.frustumCulled=!0}function Bo({on:e}){const t=j.useRef(null),o=me(),s=Q();return Z(()=>{t.current&&(t.current.rotation.y=.22+(o.current?0:1.43*(e?1:s.aligned)))}),a.jsx("group",{position:le,children:a.jsxs("group",{ref:t,position:[0,13.04,0],"rotation-z":.35,children:[[0,.95].map((i,r)=>a.jsx("mesh",{frustumCulled:!1,onAfterRender:Ve,rotation:[.45,i,.25],material:r?Re:Le,children:a.jsx("torusGeometry",{args:[1.62+r*.25,.064,6,60]})},r)),a.jsx("mesh",{frustumCulled:!1,onAfterRender:Ve,material:Ft,children:a.jsx("sphereGeometry",{args:[.29,16,12]})}),a.jsx("mesh",{frustumCulled:!1,onAfterRender:Ve,position:[1.52,.53,0],material:Le,children:a.jsx("sphereGeometry",{args:[.18,12,8]})})]})})}function qo(){const e=[],t=[],o=[],s=[[0,.2,0],[.13,.29,0],[.31,.19,.035],[.49,.13,-.018],[.67,.066,.06],[.83,.008,.14]],i=["#f8903d","#ffba55","#ffd58b","#f7aa51","#ef863b","#d45d27"];for(const[n,[c,l,u]]of s.entries())for(const f of S(10)){const p=N*f/10;if(e.push(u+Math.cos(p)*l,c,Math.sin(p)*l*.79),new q(i[n]).multiplyScalar(1.65).toArray(t,t.length),n>0){const h=n*10+f,m=n*10+(f+1)%10;o.push(h-10,h,m-10,m-10,h,m)}}const r=new fe;return r.setIndex(o),r.setAttribute("position",new W(e,3)),r.setAttribute("color",new W(t,3)),r.computeVertexNormals(),r}function Uo(){const e=j.useMemo(qo,[]),t=j.useRef(null),o=me(),s=j.useRef(0);return j.useEffect(()=>()=>e.dispose(),[e]),Z((i,r)=>{o.current||!t.current||(s.current+=r,t.current.children.forEach((n,c)=>{n.scale.y=1+.105*Math.sin(s.current*6.2+c*3)+.038*Math.sin(s.current*13+c),n.rotation.z=.065*Math.sin(s.current*3.6+c)}))}),a.jsx("group",{ref:t,children:Pt.map(([i,r,n])=>a.jsx("mesh",{position:[i,r+2.08,n],geometry:e,children:a.jsx("meshBasicMaterial",{vertexColors:!0})},[i,n].join("/")))})}function Lo(){return a.jsx(a.Fragment,{children:Pt.map(([e,t,o])=>a.jsxs("group",{position:[e,t,o],children:[a.jsx("mesh",{"position-y":.18,material:Fe,children:a.jsx("cylinderGeometry",{args:[.45,.58,.36,8]})}),a.jsx("mesh",{"position-y":1.04,material:Re,children:a.jsx("cylinderGeometry",{args:[.17,.29,1.45,8]})}),a.jsx("mesh",{"position-y":1.89,material:Fe,children:a.jsx("cylinderGeometry",{args:[.59,.19,.42,12]})})]},[e,o].join("/")))})}const No="varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",Wo=`
uniform float night, engraving, red, motion, heat;
varying vec3 ray;
void main(){
 vec3 d=normalize(ray); float h=d.y;
 vec3 col=mix(vec3(.72,.50,.30),vec3(.095,.26,.28),smoothstep(-.09,.24,h));
 col=mix(col,vec3(.025,.071,.11),smoothstep(.22,.79,h));
 float s=max(0.,dot(d,normalize(vec3(-.48,.26,.86))));
 col+=vec3(.95,.55,.22)*pow(s,40.)*.52+vec3(1.,.77,.48)*smoothstep(.9993,.9997,s);
 col=mix(col,vec3(.012,.028,.065)+vec3(.045,.032,.03)*(1.-smoothstep(-.1,.32,h)),night);
 col+=engraving*vec3(.046,.018,.088)*exp(-3.*abs(h-.48));
 col=mix(col,vec3(.064,.008,.017)+vec3(.34,.033,.014)*pow(1.-clamp(h,0.,1.),1.6),red);
 col+=vec3(.74,.16,.019)*heat*(.16+.84*pow(1.-clamp(h,0.,1.),2.));
 // 천구에 새긴 창작 천문도. 광륜 안쪽의 계단꼴 장식은 문자가 아니다.
 if(engraving>0.){
 vec3 axis=normalize(vec3(-.12,.54,.84));
 vec3 east=normalize(cross(vec3(0.,1.,0.),axis));
 vec2 dial=vec2(dot(d,east),dot(d,cross(axis,east)));
 float r=length(dial),theta=atan(dial.y,dial.x+.00001);
 float az=fract(theta/6.283185+.5);
 float cell=abs(fract(az*20.+.5)-.5);
 float steps=floor(cell*6.)*.008;
 float arcs=exp(-260.*abs(r-.57))+.65*exp(-310.*abs(r-.542));
 float notches=exp(-350.*abs(r-.48-steps))*(1.-smoothstep(.39,.49,cell));
 float spokes=(1.-smoothstep(.012,.034,cell))*smoothstep(.46,.48,r)*(1.-smoothstep(.545,.558,r));
 float glow=exp(-19.*abs(r-.55));
 float drawn=mix(engraving,smoothstep(az,az+.09,engraving*1.10),motion);
 col+=step(0.,dot(d,axis))*drawn*mix(vec3(.31,.57,.72),vec3(.92,.21,.065),red)*
      (.61*arcs+.67*notches+.85*spokes+.14*glow);
 }
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function Oo(){const t=new Uint8Array(4096);for(let s=0;s<64;s++)for(let i=0;i<64;i++){const r=(i+.5)*2/64-1,n=(s+.5)*2/64-1,c=r*r+n*n,l=.91*Math.exp(-13*c)+.09*Math.exp(-3.8*c);t[s*64+i]=Math.round(255*l*Math.max(0,1-c))}const o=new Ot(t,64,64,Yt);return o.minFilter=o.magFilter=$t,o.needsUpdate=!0,o}const Yo=`
uniform float night, time, pixelRatio;
attribute float magnitude;
varying float flux, warmth;
void main(){
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  float medium=step(.64,magnitude), bright=step(.91,magnitude);
  float diameter=4.2+6.*medium+12.*bright+3.*magnitude;
  float peak=1.5+1.9*medium+2.8*bright;
  float twinkle=1.+night*.075*sin(time*(1.3+magnitude)+position.x);
  flux=mix(1.0+2.0*magnitude,peak*1.35,night)*twinkle;
  warmth=fract(position.y*.371);
  gl_PointSize=pixelRatio*mix(4.+8.*magnitude,diameter*1.18,night);
}`,$o=`
uniform sampler2D profile;
varying float flux, warmth;
void main(){
  float radiance=texture2D(profile,gl_PointCoord).r;
  vec3 hue=mix(vec3(.75,.88,1.),vec3(1.,.84,.63),warmth);
  gl_FragColor=vec4(hue*radiance*flux,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Do({on:e,low:t}){const o=j.useRef(null),s=j.useRef(null),i=me(),r=j.useMemo(()=>{const g=[],y=[],w=[];for(const x of S(350)){const P=k(x+720);if(t&&x>=140&&P<.91)continue;const M=N*k(x+14),A=.16+k(x+420)*1.32,C=49+28*k(x+608);y.push(P),g.push(Math.cos(M)*C*Math.cos(A),C*Math.sin(A),Math.sin(M)*C*Math.cos(A))}for(const x of S(t?70:165))w.push((k(x+34)-.5)*44,.45+k(x+20)**2*7,3+k(x+240)*54);return{stars:g,magnitude:y,dust:w}},[t]),n=j.useRef(null),c=j.useMemo(()=>{const g=new Float32Array(39),y=new Float32Array(39);for(let w=0;w<13;w++){g.set([(w-6)*2.1-8,19+(6-w)*.55,45],w*3);const x=Rt(w);y.set([x.x-g[w*3],x.y-g[w*3+1],x.z-g[w*3+2]],w*3)}return{coordinates:g,offsets:y,vertices:g.slice()}},[]),l=j.useRef(0),u=Q(),f=j.useRef(-1),p=j.useRef(null),h=j.useRef(null),m=j.useMemo(Oo,[]);j.useEffect(()=>()=>m.dispose(),[m]);const v=j.useMemo(()=>({profile:{value:m},night:{value:0},time:{value:0},pixelRatio:{value:1}}),[m]),b=j.useRef(null),d=j.useMemo(()=>({night:{value:0},engraving:{value:0},red:{value:0},motion:{value:1},heat:{value:0}}),[]);return Z(({gl:g},y)=>{if(!o.current||!s.current)return;i.current||(l.current+=y),o.current.position.set(Math.sin(l.current*.29)*.36,Math.sin(l.current*.52)*.23,Math.cos(l.current*.26)*.32);const w=u.light*(u.kind==="altar"?.98:.58);if(b.current){const M=b.current.uniforms,A=u.kind==="altar";M.night.value=w,M.heat.value=A?Qe(u.t):0,M.motion.value=i.current?0:1,M.engraving.value=A?T(u.t,z.portent,z.pathComplete)*u.fade:0,M.red.value=A?T(u.t,z.reveal,z.minorImpact)*u.fade:0}if(h.current){const{uniforms:M}=h.current;M.night.value=u.kind==="altar"?w*.9:w,M.time.value=l.current,M.pixelRatio.value=g.getPixelRatio()}p.current&&(p.current.size=(.22+.055*u.aligned)*(u.kind==="altar"?1-u.light:1),p.current.color.setRGB(1,.74,.43).multiplyScalar(1+2.4*u.aligned)),n.current&&(n.current.visible=u.kind!=="altar"||u.light<.85);const x=i.current||u.kind==="altar"?1:1-u.aligned;if(n.current&&x!==f.current){f.current=x;const M=n.current.geometry.attributes.position;for(let A=0;A<13;A++){const C=A*3,G=c.coordinates,V=c.offsets;M.setXYZ(A,G[C]+x*V[C],G[C+1]+x*V[C+1],G[C+2]+x*V[C+2])}M.needsUpdate=!0}const P=e?.3:.61*u.aligned;s.current.rotation.z=-.12+(i.current?0:P)}),a.jsxs(a.Fragment,{children:[a.jsx(Io,{}),a.jsxs("mesh",{position:[0,0,32],renderOrder:-100,children:[a.jsx("sphereGeometry",{args:[91,48,24]}),a.jsx("shaderMaterial",{ref:b,uniforms:d,side:ht,depthWrite:!1,vertexShader:No,fragmentShader:Wo})]}),a.jsxs("points",{ref:n,frustumCulled:!1,children:[a.jsx("bufferGeometry",{children:a.jsx("bufferAttribute",{attach:"attributes-position",args:[c.vertices,3]})}),a.jsx("pointsMaterial",{ref:p,size:.22,color:"#f5cf90",fog:!1,toneMapped:!1})]}),a.jsx("group",{position:[0,0,32],children:a.jsxs("points",{name:"maya-night-stars",children:[a.jsxs("bufferGeometry",{children:[a.jsx("float32BufferAttribute",{attach:"attributes-position",args:[r.stars,3]}),a.jsx("float32BufferAttribute",{attach:"attributes-magnitude",args:[r.magnitude,1]})]}),a.jsx("shaderMaterial",{ref:h,uniforms:v,vertexShader:Yo,fragmentShader:$o,toneMapped:!1,transparent:!0,blending:ye,depthWrite:!1})]})}),a.jsxs("group",{position:[le[0],13.04,le[2]],ref:s,children:[a.jsx("mesh",{rotation:[0,.24,-.21],material:Fe,children:a.jsx("torusGeometry",{args:[11.4,.025,4,72,.97*Math.PI]})}),[.17,.61,1.16,1.77,2.33,2.75].map((g,y)=>a.jsx("mesh",{position:new R(11.4*Math.cos(g),11.4*Math.sin(g),0).applyEuler(Xo),material:y===2?Le:Ft,children:a.jsx("sphereGeometry",{args:[y===2?.38:.13,12,8]})},g))]}),a.jsxs("points",{ref:o,children:[a.jsx("bufferGeometry",{children:a.jsx("float32BufferAttribute",{attach:"attributes-position",args:[r.dust,3]})}),a.jsx("pointsMaterial",{size:.055,color:"#e5d59b",transparent:!0,opacity:.75,blending:ye,depthWrite:!1})]})]})}const Xo=new Wt(0,.24,-.21),ce=O("#aa8248",.44,.59),Ne=O("#514c42",.78,.26);function Te({outer:e,inner:t,index:o,on:s,stone:i}){const r=j.useRef(null),n=s?[.61,-.87,1.22][o]:0,c=me(),l=Q(),u=j.useMemo(()=>({value:0}),[]),f=j.useMemo(()=>{const d=ce.clone();return d.customProgramCacheKey=()=>"maya-inlay",d.onBeforeCompile=g=>{g.uniforms.uProgress=u,g.vertexShader=`varying float sector;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sector = fract(atan(instanceMatrix[3].x,instanceMatrix[3].y)/6.2831853+1.);`),g.fragmentShader=`uniform float uProgress; varying float sector;
`+g.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(.22,.92,.68)*smoothstep(sector,sector+.035,uProgress);`)},d},[u]);j.useEffect(()=>()=>f.dispose(),[f]),Z(()=>{const d=o===1?-1:1,g=ae.smootherstep(l.t,0,L.peak)*d*N*(l.kind==="altar"?o+1:1),y=N/[23,15,9][o];r.current&&(r.current.rotation.z=c.current?n:n+g+y*l.aligned),u.value=s?1.04:ae.smoothstep(l.t,L.build,L.peak)*l.fade*1.04});const p=[23,15,9][o],h=.64-o*.056,m=j.useMemo(()=>[[t+.07,-h/2],[e-.065,-h/2],[e,-h/2+.09],[e,h/2-.065],[e-.07,h/2],[t+.06,h/2],[t,h/2-.07],[t,-h/2+.08],[t+.07,-h/2]].map(([d,g])=>new vt(d,g)),[t,e,h]),v=j.useMemo(()=>{const d=S(p).map(y=>{const w=new Xt(m,7,y*N/p+.007,N/p-.014),{uv:x,position:P,normal:M}=w.attributes;for(let A=0;A<P.count;A++){const C=P.getX(A),G=P.getY(A),V=P.getZ(A);Math.abs(M.getY(A))>.48?x.setXY(A,C*.35+y*.13,V*.54):x.setXY(A,Math.atan2(C,V)*e*.36,G*.53)}return w}),g=Kt(d);return d.forEach(y=>y.dispose()),g},[m,p,e]);j.useEffect(()=>()=>v.dispose(),[v]);const b=j.useMemo(()=>{const d=[];for(const g of S(p)){const y=(g+.5)*N/p,w=(e+t)/2;for(const x of S(1+(g*7+o)%3)){const P=(x-1)*.123;d.push({at:[Math.sin(y)*w+Math.cos(y)*P,-Math.cos(y)*w+Math.sin(y)*P,-h/2-.026],size:[.069,(g+o)%4===0?.12:.31,.053],turn:[0,0,y],color:g%6===0?"#644a2b":"#decba1"})}}return d},[e,t,o,p,h]);return a.jsxs("group",{ref:r,"position-z":-o*.21,children:[a.jsx("mesh",{geometry:v,"rotation-x":-Math.PI/2,material:o===1?i.damp:i.dry,castShadow:!0,receiveShadow:!0}),a.jsx(K,{parts:b,material:f}),o===0&&a.jsx(K,{parts:Vt,material:Ne}),a.jsx("mesh",{"position-z":-h/2+.012,material:ce,children:a.jsx("torusGeometry",{args:[t+.043,.039,6,96]})}),a.jsx("mesh",{"position-z":-h/2+.025,material:Ne,children:a.jsx("torusGeometry",{args:[e-.073,.023,5,96]})})]})}const _t=[],Vt=[];for(const e of S(24)){const t=N*e/24,o=(s,i)=>[Math.sin(t)*s,Math.cos(t)*s,i];_t.push({at:o(1.11,-.69),size:[e%2?.075:.12,e%2?.44:.67,.11],turn:[0,0,-t],color:e%2?"#c1b08a":"#e4c581"}),Vt.push({at:o(4.08,-.35),size:[.24,.24,.065],turn:[0,0,.785-t],color:e%3?"#538776":"#ad9c77"})}function Ko({stone:e,on:t}){const o=Q(),s=j.useMemo(()=>ce.clone(),[]);return j.useEffect(()=>()=>s.dispose(),[s]),Z(()=>{s.emissive.setRGB(1,.57,.18).multiplyScalar(t?1.35:o.aligned*1.35)}),a.jsxs(a.Fragment,{children:[a.jsx(K,{parts:Ct,material:e.damp,cut:!0,shadow:!0}),a.jsxs("group",{position:[0,5.1,24],children:[a.jsx("mesh",{"position-z":.25,material:e.damp,"rotation-x":Math.PI/2,children:a.jsx("cylinderGeometry",{args:[4.34,4.42,.62,72]})}),a.jsx("mesh",{"position-z":.61,material:Ne,children:a.jsx("torusGeometry",{args:[3.49,.085,5,64]})}),a.jsx("mesh",{"position-z":.61,material:ce,children:a.jsx("torusGeometry",{args:[1.92,.07,5,56]})}),a.jsx("mesh",{"position-z":.59,material:e.dry,"rotation-x":Math.PI/2,children:a.jsx("cylinderGeometry",{args:[1.53,1.65,.34,20]})}),a.jsx("mesh",{"position-z":-.52,material:e.dry,"rotation-x":Math.PI/2,children:a.jsx("cylinderGeometry",{args:[1.48,1.56,.24,48]})}),a.jsx(K,{parts:_t,material:ce}),a.jsx("mesh",{"position-z":-.73,material:e.damp,"rotation-x":Math.PI/2,children:a.jsx("cylinderGeometry",{args:[.83,.93,.22,24]})}),a.jsx("mesh",{"position-z":-.89,material:ce,children:a.jsx("torusGeometry",{args:[.7,.072,6,48]})}),a.jsx("mesh",{"position-z":-.84,material:e.dry,scale:[1,1,.47],children:a.jsx("icosahedronGeometry",{args:[.61,1]})}),a.jsx(Te,{outer:4.35,inner:3.48,index:0,on:t,stone:e}),a.jsx(Te,{outer:3.45,inner:2.56,index:1,on:t,stone:e}),a.jsx(Te,{outer:2.52,inner:1.69,index:2,on:t,stone:e}),a.jsx("mesh",{material:s,"position-z":-.72,children:a.jsx("torusGeometry",{args:[1.66,.065,8,96]})})]}),a.jsx(qe,{position:[0,.77,22.49],rotationY:Math.PI,size:[2.92,.37],label:{background:"#292822",lines:[{text:"창작 문양 · 실제 마야 문자가 아님",size:22,color:"#e2d4ae"}]}}),a.jsx(qe,{position:[0,.3,22.28],rotationY:Math.PI,size:[1.75,.27],label:{background:"#302e27",lines:[{text:"달력 주기 전시 모형",size:20,color:"#dfcba2"}]}})]})}const Ho=new Dt(1,1,1,32,1,!0);function Zo({start:e,end:t,width:o,alpha:s}){const i=Q(),r=new R(...e),n=new R(...t),c=r.clone().sub(n),l=c.length(),u=new xt().setFromUnitVectors(new R(0,1,0),c.normalize()),f=j.useMemo(()=>new gt({uniforms:{strength:{value:s}},transparent:!0,depthWrite:!1,side:je,blending:ye,vertexShader:"varying vec3 vLocal; varying vec3 vView; varying vec3 vNormal; void main(){vLocal=position; vec4 mv=modelViewMatrix*vec4(position,1.0);vView=-mv.xyz;vNormal=normalMatrix*normal;gl_Position=projectionMatrix*mv;}",fragmentShader:"varying vec3 vLocal; varying vec3 vView; varying vec3 vNormal; uniform float strength; void main(){float edge=pow(abs(dot(normalize(vNormal),normalize(vView))),1.8);float taper=smoothstep(-.5,-.15,vLocal.y)*(1.0-smoothstep(.24,.51,vLocal.y));gl_FragColor=vec4(vec3(.96,.71,.36),edge*taper*strength);}"}),[s]);return Z(()=>{const p=i.kind==="altar";let h=s+.095*i.aligned;p&&(h=s*(1-i.light)),f.uniforms.strength.value=h}),j.useEffect(()=>()=>f.dispose(),[f]),a.jsx("mesh",{geometry:Ho,material:f,position:r.lerp(n,.5),quaternion:u,scale:[o,l,o]})}function Qo({dry:e,damp:t}){return a.jsxs(a.Fragment,{children:[a.jsx(K,{parts:H,material:t,shadow:!0}),a.jsx(K,{parts:X,material:e,shadow:!0}),a.jsx(K,{parts:At,material:e}),a.jsx(K,{parts:ue,material:O("#d5c894",.63,.15)})]})}function Jo(e){const t=document.createElement("canvas");t.width=384,t.height=512;const o=t.getContext("2d");o.fillStyle="#c6b995",o.fillRect(0,0,384,512);const s=o.createLinearGradient(0,0,384,0);s.addColorStop(e===1?0:1,"#a69775"),s.addColorStop(e===1?.13:.87,"#dacfad"),o.fillStyle=s,o.fillRect(0,0,384,512),o.strokeStyle="#aaa58f",o.lineWidth=.7;for(let r=23;r<369;r+=16)o.beginPath(),o.moveTo(r,51),o.lineTo(r,464),o.stroke();for(let r=55;r<467;r+=16)o.beginPath(),o.moveTo(22,r),o.lineTo(361,r),o.stroke();if(o.fillStyle="#484b40",o.font="bold 20px monospace",o.fillText(e===1?"A-01   /   07":"24 m   /   N",24,36),o.strokeStyle="#53594b",o.lineWidth=2.1,e===1){o.save(),o.translate(184,223),o.rotate(-.13);for(let r=0;r<6;r++)o.strokeRect(-137+r*14,-93+r*10,274-r*28,186-r*20);for(let r=0;r<14;r++)o.beginPath(),o.moveTo(-25,36+r*6),o.lineTo(25,36+r*6),o.stroke();o.restore()}else for(let r=0;r<14;r++){o.beginPath();for(let n=26;n<=355;n+=4){const c=128+r*12+Math.sin(n*.019+r*.11)*24+Math.sin(n*.047-r*.17)*9;n===26?o.moveTo(n,c):o.lineTo(n,c)}o.stroke()}o.lineWidth=3,o.strokeRect(25,394,108,8);for(let r=25;r<134;r+=36)o.fillRect(r,394,18,8);o.font="16px monospace",o.fillText("0       5 m",25,426),o.fillText(e===1?"A  /  16.0":"B  /  24.0",232,461);const i=new Ht(t);return i.colorSpace=yt,i.anisotropy=4,i}function Tt({side:e}){const t=j.useMemo(()=>Jo(e),[e]);return j.useEffect(()=>()=>t.dispose(),[t]),a.jsxs("mesh",{position:[e*.265,.108,0],rotation:[-Math.PI/2,0,Math.PI],receiveShadow:!0,children:[a.jsx("planeGeometry",{args:[.512,.682]}),a.jsx("meshStandardMaterial",{map:t,roughness:.93})]})}const B=new Zt({color:"#c5b396",roughness:.83}),$=O("#494940",.66,.46),re=O("#c0a36c",.51,.47),ea=O("#d1c6a5",.89),rt=O("#694c35",.87),ta=O("#756f53",.96),We=O("#dfd2a5",.92),oa=Ze("#ffc27a",3.7);function _({at:e,size:t,mat:o,turn:s}){return a.jsx("mesh",{position:e,scale:t,rotation:s,geometry:jt,material:o,receiveShadow:!0,castShadow:!0})}function I({a:e,b:t,r:o,mat:s}){const i=new R(...t).sub(new R(...e)),r=i.length(),n=new R(...e).lerp(new R(...t),.5);return a.jsx("mesh",{position:n,quaternion:new xt().setFromUnitVectors(new R(0,1,0),i.normalize()),material:s,castShadow:!0,children:a.jsx("cylinderGeometry",{args:[o,o,r,8]})})}function Oe({at:e}){return a.jsxs("group",{position:e,children:[a.jsx("mesh",{"position-y":.065,material:$,children:a.jsx("cylinderGeometry",{args:[.14,.19,.13,12]})}),a.jsx("mesh",{"position-y":.27,material:oa,children:a.jsx("sphereGeometry",{args:[.113,12,10]})}),a.jsx("mesh",{"position-y":.45,material:$,children:a.jsx("cylinderGeometry",{args:[.09,.18,.12,12]})}),a.jsx("mesh",{"position-y":.55,material:$,children:a.jsx("torusGeometry",{args:[.1,.016,5,14]})}),[-.135,.135].map(t=>a.jsx(I,{a:[t*.78,.08,0],b:[t,.42,0],r:.017,mat:$},t))]})}function aa(){return a.jsxs("group",{position:[3.36,0,13.86],"rotation-y":.38,children:[S(3).map(e=>a.jsxs("group",{"rotation-y":e*2*Math.PI/3,children:[[-.045,.045].map(t=>a.jsx(I,{a:[t,.54,.59],b:[t,1.56,.12],r:.035,mat:B},t)),a.jsx(I,{a:[0,.01,.82],b:[0,.82,.45],r:.024,mat:$})]},e)),a.jsx("mesh",{"position-y":1.57,material:$,children:a.jsx("cylinderGeometry",{args:[.16,.18,.12,12]})}),a.jsx(I,{a:[0,1.62,0],b:[0,1.85,0],r:.08,mat:re}),a.jsx(I,{a:[-.21,1.82,0],b:[.27,1.87,0],r:.084,mat:$}),a.jsx(I,{a:[-.23,1.82,0],b:[-.18,1.83,0],r:.097,mat:re}),a.jsx(I,{a:[-.237,1.82,0],b:[-.232,1.82,0],r:.067,mat:O("#253e40",.16,.53)}),a.jsx(I,{a:[.269,1.87,0],b:[.281,1.87,0],r:.072,mat:O("#121d1b",.29,.36)}),a.jsx(I,{a:[.28,1.87,0],b:[.292,1.87,0],r:.046,mat:O("#243e42",.18,.53)}),a.jsx(I,{a:[0,1.73,-.13],b:[0,1.73,.13],r:.095,mat:re}),S(10).map(e=>a.jsx(_,{at:[.085*Math.sin(e*.39),1.73+.085*Math.cos(e*.39),-.132],size:[.009,.022,.008],turn:[0,0,-e*.39],mat:$},e)),a.jsx(I,{a:[.075,1.57,-.065],b:[.075,1.57,-.23],r:.025,mat:$}),a.jsx(I,{a:[.075,1.57,-.23],b:[.075,1.57,-.26],r:.046,mat:re})]})}function Ie({at:e,angle:t=0}){return a.jsxs("group",{position:e,"rotation-y":t,children:[a.jsx(_,{at:[0,.09,0],size:[1.38,.16,.95],mat:B}),[-1,1].map(o=>a.jsxs("group",{children:[S(3).map(s=>a.jsxs("group",{children:[a.jsx(_,{at:[0,.21+s*.17,o*.47],size:[1.4,.154,.07],mat:B}),a.jsx(_,{at:[o*.67,.21+s*.17,0],size:[.07,.154,.92],mat:B})]},s)),[-.58,.58].map(s=>a.jsx(_,{at:[s,.38,o*.515],size:[.092,.73,.045],mat:$},s))]},o)),S(32).map(o=>a.jsx(_,{at:[(k(o)-.5)*1.13,.48+k(o+4)*.075,(k(o+10)-.5)*.64],size:[.022,.023,.22+k(o+32)*.26],mat:re,turn:[.1,k(o)*3,.4]},o))]})}const sa=S(8).map(e=>({at:[(e%4-.95)*.32,1.31,-.3+Math.floor(e/4)*.31],size:[.18+k(e)*.08,.13,.19],turn:[.2,e,.14]}));function ra({stone:e}){return a.jsxs("group",{children:[a.jsx(_,{at:[0,1.19,0],size:[1.58,.07,1.03],mat:B}),a.jsx(_,{at:[0,1.23,0],size:[1.48,.025,.95],mat:ta}),a.jsx(K,{parts:sa,material:e.damp,cut:!0}),S(5).map(t=>a.jsx(_,{at:[-.65+t*.33,1.265,0],size:[.032,.095,.94],mat:B},t)),[-.47,0,.47].map(t=>a.jsx(_,{at:[0,1.265,t],size:[1.54,.095,.025],mat:B},t))]})}function na({stone:e}){return a.jsxs("group",{position:[4.25,0,16.1],"rotation-y":-.13,children:[a.jsx(_,{at:[0,1.14,0],size:[3.45,.105,1.34],mat:B}),[-1.48,1.48].map(t=>a.jsxs("group",{children:[[-.52,.52].map(o=>a.jsx(_,{at:[t,.55,o],size:[.105,1.1,.12],mat:$,turn:[0,0,t*.035]},o)),a.jsx(_,{at:[t,.22,0],size:[.09,.09,1.14],mat:B})]},t)),a.jsx(_,{at:[0,.32,.49],size:[3.08,.09,.07],mat:B}),a.jsx(_,{at:[.62,.39,.02],size:[1.6,.06,.93],mat:B}),a.jsxs("group",{position:[.63,.44,.04],"rotation-y":.09,children:[a.jsx(_,{at:[0,.23,0],size:[1.25,.43,.73],mat:O("#242822",.95)}),a.jsx(_,{at:[0,.46,0],size:[1.29,.075,.77],mat:rt}),[-.43,.43].map(t=>a.jsx(_,{at:[t,.26,-.37],size:[.065,.42,.029],mat:$},t)),a.jsx(_,{at:[0,.31,-.382],size:[.25,.045,.036],mat:re})]}),a.jsx("group",{position:[.64,.005,.055],"rotation-y":.08,children:a.jsx(ra,{stone:e})}),a.jsxs("group",{position:[-.91,1.21,-.17],"rotation-y":-.19,children:[a.jsx(_,{at:[0,0,0],size:[1.12,.06,.76],mat:rt}),[-1,1].map(t=>a.jsxs("group",{"rotation-z":-t*.075,children:[a.jsx(_,{at:[t*.265,.074,0],size:[.52,.065,.69],mat:ea}),a.jsx(Tt,{side:t})]},t))]}),a.jsx(I,{a:[-.56,1.24,.43],b:[-1.02,1.24,.47],r:.026,mat:B}),a.jsx(_,{at:[-1.09,1.245,.48],size:[.14,.06,.09],mat:re}),a.jsx(Oe,{at:[-1.49,1.2,.14]})]})}function ia(){return a.jsxs("group",{position:[-7.02,0,16.65],children:[S(5).map(e=>a.jsxs("group",{children:[a.jsx(I,{a:[-2.65,.28,e*.87],b:[-.15,.28,e*.87],r:.009,mat:We}),a.jsx(I,{a:[-2.64,0,e*.87],b:[-2.64,.48,e*.87],r:.033,mat:B}),a.jsx(I,{a:[-.15,0,e*.87],b:[-.15,.47,e*.87],r:.033,mat:B})]},e)),S(4).map(e=>a.jsx(I,{a:[-2.65+e*.83,.29,0],b:[-2.65+e*.83,.29,3.49],r:.009,mat:We},e))]})}function ca(){const e=O("#343932",.98);return a.jsxs("group",{position:[8.17,0,16.4],children:[[-1.38,1.38].map(t=>a.jsxs("group",{children:[a.jsx(I,{a:[t,0,-1],b:[t,2.1,-.92],r:.035,mat:$}),a.jsx(I,{a:[t,0,1.23],b:[t,2.89,1.15],r:.035,mat:$}),a.jsx(I,{a:[t,2.13,-.93],b:[t,2.89,1.15],r:.026,mat:$})]},t)),S(13).map(t=>{const o=Math.cos(t*.67)*.06;return a.jsx(_,{at:[-1.32+t*.22,2.48+o,.12],size:[.234,.032,2.29],turn:[-.35,0,Math.sin(t*.67)*-.16],mat:e},t)}),a.jsx(_,{at:[0,1.72,1.12],size:[2.83,2.18,.036],turn:[.07,0,0],mat:O("#20251e",.97)}),a.jsx(I,{a:[-1.38,2.12,-.92],b:[-1.75,.04,-1.72],r:.012,mat:We})]})}function la({stone:e}){const t=bt(kt);return j.useLayoutEffect(()=>{t.colorSpace=yt,t.anisotropy=4,B.map=t,B.needsUpdate=!0},[t]),a.jsxs(a.Fragment,{children:[a.jsx(na,{stone:e}),a.jsx(aa,{}),a.jsx(ia,{}),a.jsx(ca,{}),a.jsxs("group",{position:[7.95,1.67,17.26],"rotation-x":-.1,children:[a.jsx(_,{at:[0,0,0],size:[1.93,1.23,.08],mat:B}),a.jsx("group",{position:[0,0,-.05],rotation:[Math.PI/2,0,Math.PI],scale:[2.9,1,1.45],children:a.jsx(Tt,{side:1})})]}),a.jsx(Ie,{at:[7.8,0,15.43],angle:.15}),a.jsx(Ie,{at:[8.8,0,16.68],angle:-.17}),a.jsx(Ie,{at:[-8.5,0,21.5],angle:-.34}),a.jsx(Oe,{at:[-7.56,.05,17.1]}),a.jsx(Oe,{at:[-4.12,1.32,21.8]}),a.jsx(_,{at:[-4.17,.61,22],size:[1.18,1.22,1.06],mat:e.damp}),a.jsx(_,{at:[-4.17,1.26,22],size:[1.32,.13,1.11],mat:$}),a.jsxs("group",{position:[11,0,20.7],"rotation-x":.19,"rotation-z":-.12,children:[[-.39,.39].map(o=>a.jsx(_,{at:[o,3,0],size:[.09,6,.14],mat:B},o)),S(13).map(o=>a.jsx(_,{at:[0,.33+o*.42,0],size:[.8,.085,.115],mat:B},o))]})]})}function ua({on:e}){const t=Q(),o=j.useRef(null),s=j.useRef(!1),i=j.useRef(!1),r=j.useMemo(()=>{const n=po({width:300,height:192,background:"#302d24",lineGap:1,lines:["12.19.19.17.19","13.0.0.0.0","13.0.0.0.1","0.0.0.0.1"].map(c=>({text:c,size:24,mono:!0}))});return n.repeat.y=1/4,n},[]);return j.useEffect(()=>()=>r.dispose(),[r]),Z(()=>{let n=t.t>=L.peak||e?1:0;if(t.kind==="altar"?(i.current=t.t>=z.recover,n=i.current?3:t.t>=z.pathComplete?1:0):t.kind==="cycle"?(i.current=!1,t.t>=L.release&&(n=2)):i.current&&(n=3),r.offset.y=(3-n)/4,o.current){const c=(t.kind==="altar"?t.t>=z.pathComplete:t.t>=L.peak)&&t.fade>.12;o.current.visible=!s.current||c,o.current.scale.setScalar(c?1:0)}}),a.jsxs(a.Fragment,{children:[a.jsx(I,{a:[-3.97,1.31,22],b:[-3.97,1.67,22+(e?.16:-.16)],r:.045,mat:re}),a.jsx(qe,{position:[4.16,1.07,15.38],rotationY:Math.PI-.13,size:[1.19,.19],label:{background:"#302b22",lines:[{text:"A-01 · 마지막 달력",size:15,color:"#e2d3ab"}]}}),a.jsxs("mesh",{position:[-4.17,1.05,21.45],"rotation-y":Math.PI,children:[a.jsx("planeGeometry",{args:[1,.23]}),a.jsx("meshBasicMaterial",{map:r,toneMapped:!1})]}),a.jsx("group",{ref:o,visible:!1,children:a.jsxs("mesh",{frustumCulled:!1,onAfterRender:()=>{s.current=!0},position:[-5.3,5.1,27.76],"rotation-y":Math.PI,children:[a.jsx("planeGeometry",{args:[2.17,.39]}),a.jsx("meshBasicMaterial",{map:r,toneMapped:!1})]})})]})}function et(){const e=[],t=[],o=[],s=[],i=new q;return{vertex(r,n,c,l,u){const f=n*Math.cos(r)-c*Math.sin(r),p=n*Math.sin(r)+c*Math.cos(r);return e.push(f,l,p),o.push(f*.38,p*.38),i.set(u).toArray(t,t.length),e.length/3-1},face(r,n,c){s.push(r,n,c)},finish(){const r=new fe;return r.setAttribute("position",new W(e,3)),r.setAttribute("color",new W(t,3)),r.setAttribute("uv",new W(o,2)),r.setIndex(s),r.computeVertexNormals(),r.computeBoundingSphere(),r}}}function fa(){const e=et();for(const t of S(6)){const o=t*2.4,s=.84+.65*k(t+1),i=.48+.63*k(t+7),r=s*(.12+k(t+4)*.07),n=e.vertex(o,.045,0,.012,"#294b35"),c=(p,h,m,v)=>[e.vertex(o,s*p,v-h,m-h*.46,"#496f4c"),e.vertex(o,s*p,v,m,"#769763"),e.vertex(o,s*p,v+h,m-h*.38,"#426c49")],l=c(.34,r*.72,i*.71,0),u=c(.72,r,i,r*.14),f=e.vertex(o,s,r*.53,i*(.61+.32*k(t+9)),"#608356");e.face(n,l[0],l[1]),e.face(n,l[1],l[2]);for(const p of[0,1])e.face(l[p],u[p],l[p+1]),e.face(l[p+1],u[p],u[p+1]);e.face(u[0],f,u[1]),e.face(u[1],f,u[2])}return e.finish()}function ma(){const e=et();for(const t of S(4)){const o=t*2.4,s=1.18+k(t)*.48,i=.52+k(t+6)*.27,r=c=>i*(Math.sin(c*2.7)*.8+c*.46);let n=[e.vertex(o,0,-.017,.02,"#344832"),e.vertex(o,0,.017,.02,"#3c5136")];for(const c of S(4)){const l=(c+1)/4,u=r(l),f=c===3?.002:.025,p=[e.vertex(o,s*l,-f,u,"#577749"),e.vertex(o,s*l,f,u,"#71935c")];if(e.face(n[0],p[0],n[1]),e.face(n[1],p[0],p[1]),c<3)for(const h of[-1,1]){const m=s*(.37-l*.23),v=p[h<0?0:1],b=e.vertex(o,s*(l+.045),m*.53*h,u+.035,"#547c4e"),d=e.vertex(o,s*(l+.17),m*h,u-.11,"#759565"),g=e.vertex(o,s*(l+.15),m*.46*h,u+.025,"#64895a");e.face(v,b,d),e.face(v,d,g)}n=p}}return e.finish()}function da(){const e=et();for(const t of S(4)){const o=t*1.59+.26*k(t),s=1.5+k(t+2)*.87,i=e.vertex(o,.62,.03,.81+k(t)*.27,"#b7a58a"),r=e.vertex(o,.62,-.43,-.23,"#797b65"),n=e.vertex(o,.66,.39,-.23,"#8f9176"),c=e.vertex(o,s*.62,.12,.28+k(t)*.11,"#9c946f"),l=e.vertex(o,s,.27,-.22,"#82866a");e.face(i,r,c),e.face(i,c,n),e.face(c,r,l),e.face(c,l,n)}return e.finish()}const se=[-124,-82,-58,-48,...S(45).map(e=>-44+e*2),48,58,82,124],ge=[-92,-50,-26,-16,...S(45).map(e=>-12+e*2),80,90,114,156];function ie(e,t){return Math.max(Math.abs(e)-24,Math.abs(t-32)-32)}function It(e,t){return .5+.22*Math.sin(e*.26+Math.sin(t*.22))+.19*Math.cos(t*.34-e*.09)+.09*Math.sin(e*.61+t*.29)}function he(e,t){return-.18+Math.max(0,Math.min(1,ie(e,t)/6))*(1.2+1.14*Math.sin(e*.14+t*.06)+.83*Math.cos(t*.17-e*.04)-.75*It(e,t))}function Ye(e,t){const o=se.findIndex(h=>h>e)-1,s=ge.findIndex(h=>h>t)-1,i=se[o],r=se[o+1],n=ge[s],c=ge[s+1],l=(e-i)/(r-i),u=(t-n)/(c-n),f=he(i,n),p=he(r,c);return l>u?f*(1-l)+he(r,n)*(l-u)+p*u:f*(1-u)+he(i,c)*(u-l)+p*l}function pa(){const e=[],t=[],o=[],s=[],i=new q,r=new q("#796245"),n=new q("#648447"),c=new q("#494939");for(const[u,f]of ge.entries())for(const[p,h]of se.entries()){e.push(h,he(h,f),f),t.push(h*.17,f*.17);const m=It(h,f);if(i.copy(r).lerp(n,Math.min(1,Math.max(0,(m-.24)*2.3))).lerp(c,Math.max(0,m-.63)*2.65).multiplyScalar(.85+k(p+u*57)*.3).toArray(s,s.length),p===0||u===0||se[p-1]>=-24&&h<=24&&ge[u-1]>=0&&f<=64)continue;const v=u*se.length+p,b=v-se.length-1;o.push(b,v,v-se.length,b,v-1,v)}const l=new fe;return l.setIndex(o),l.setAttribute("position",new W(e,3)),l.setAttribute("uv",new W(t,2)),l.setAttribute("color",new W(s,3)),l.computeVertexNormals(),l}function ha(e,t){const o=[],s=[],i=[],r=[];function n(c,l,u,f){for(const p of S(f)){const h=u+p*61,m=N*k(h+13),v=p===0?0:.7+k(h+31)*2.8,b=c+v*Math.cos(m),d=l+v*Math.sin(m);if(ie(b,d)<1.25)continue;const g=k(h+21)<.4,y=Math.min((p===0?1.42:.84)+k(h+7)*.87,(ie(b,d)-.5)/1.75);(g?r:i).push({x:b,z:d,scale:[y,y*(.85+k(h+5)*.39),y],color:k(h+9)>.56?"#d2dfb7":"#aac9a2"})}}e.forEach(({x:c,z:l,radius:u},f)=>{if(ie(c,l)<.6)return;const p=Math.min(u,(ie(c,l)-.45)/2.45);if(o.push({x:c,z:l,scale:[p,u,p],color:"#a29a7c"}),f%5===0){const h=c+1.4,m=l+.8;ie(h,m)>1&&s.push({x:h,z:m,scale:[.59,.33,.46],color:"#4d5041"})}f%(t?4:2)===0&&n(c+1.7,l-1.3,13*f,t?2:3)});for(const c of[-1,1])for(const l of[!1,!0]){const u=l?24:32,f=Math.ceil(2*u/(t?6:3.7));for(const p of S(f)){const h=800+p*37+(l?211:0)+c*29,m=-u+(p+.18+.64*k(h))*2*u/f,v=1.8+k(h+9)**2*4.8;n(l?m:c*(24+v),32+(l?c*(32+v):m),h,t?3:4)}}return{roots:o,rocks:s,leaves:i,ferns:r}}function ke({patches:e,geometry:t,map:o,vertexColors:s=!1}){const i=j.useRef(null);return j.useLayoutEffect(()=>{const r=i.current,n=new De,c=new q;e.forEach(({x:l,z:u,scale:f,color:p},h)=>{n.position.set(l,Ye(l,u)-.06,u),n.scale.set(...f),n.rotation.y=k(h)*N,n.updateMatrix(),r.setMatrixAt(h,n.matrix),r.setColorAt(h,c.set(p))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere()},[e]),a.jsx("instancedMesh",{ref:i,args:[t,void 0,e.length],matrixAutoUpdate:!1,children:a.jsx("meshStandardMaterial",{map:o,vertexColors:s,roughness:1,side:je})})}function xa({roots:e,low:t,map:o}){const s=j.useMemo(()=>({ground:pa(),roots:da(),rock:new Xe(1,0),leaves:fa(),ferns:ma()}),[]),i=j.useMemo(()=>ha(e,t),[e,t]);return j.useEffect(()=>()=>Object.values(s).forEach(r=>r.dispose()),[s]),a.jsxs("group",{name:"maya-forest-floor",matrixAutoUpdate:!1,children:[a.jsx("mesh",{geometry:s.ground,receiveShadow:!0,matrixAutoUpdate:!1,children:a.jsx("meshStandardMaterial",{map:o,vertexColors:!0,roughness:1})}),a.jsx(ke,{geometry:s.roots,patches:i.roots,map:o,vertexColors:!0}),a.jsx(ke,{geometry:s.rock,patches:i.rocks}),a.jsx(ke,{geometry:s.leaves,patches:i.leaves,vertexColors:!0}),a.jsx(ke,{geometry:s.ferns,patches:i.ferns,vertexColors:!0})]})}function ga(e){const t=[],o=[],s=[],i=[],r=new q;function n(m,v,b,d,g){return o.push(m,v,b),r.set(d).multiplyScalar(g).toArray(s,s.length),o.length/3-1}function c(m,v,b,d,g){const y=v.clone().sub(m).normalize(),w=new R(0,0,1).cross(y).normalize(),x=w.clone().cross(y),P=o.length/3;for(const[M,A]of[[m,b],[v,d]])for(const C of S(7)){const G=C*N/7,V=M.clone().addScaledVector(w,A*Math.cos(G)).addScaledVector(x,A*Math.sin(G));n(V.x,V.y,V.z,g,.74+k(C)*.33)}for(const M of S(7)){const A=(M+1)%7;i.push(P+M,P+A+7,P+A,P+M,P+M+7,P+A+7)}}function l(m,v,b,d,g,y,w,x){const P=o.length/3,M=Math.cos(v),A=Math.sin(v);for(const C of S(9)){const G=C/8,V=Math.sin(G*Math.PI),Y=b*G,D=m.x+M*Y,J=m.z+A*Y,E=m.y+g*V+y*G;for(const ee of[-1,0,1]){const U=C>2&&(C+x+ee)%4===0?.5:1,ne=ee*d*Math.pow(V,.72)*U;n(D-A*ne,E-Math.abs(ne)*.55,J+M*ne,w,ee===0?1.24:ee<0?.69:.92)}if(C>0)for(const ee of[0,1]){const U=P+C*3+ee;i.push(U-3,U,U-2,U-2,U,U+1)}}}const u=["#386846","#527649","#305f4e","#648757","#3e7554"];for(const m of S(e?46:78)){const v=m*N/(e?46:78),b=2+k(m)*13,d=Math.cos(v)*(27+b),g=32+Math.sin(v)*(37+b),y=6+k(m+70)*14;t.push({x:d,z:g,radius:.42+y*.022});const w=new R(d,Ye(d,g)-.3,g),x=new R(d+.55,y*.48,g-.5),P=new R(d+Math.sin(m)*1.8,y,g+.6);c(w,x,.42+y*.022,.36,"#595942"),c(x,P,.37,.18,"#716b50");for(const M of S(10)){const A=m+M*2.39996;l(P,A,3.7+k(m+M)*3.4,.64+k(M)*.58,1.3+k(M)*1.2,-1.5+k(m+M)*1.3,u[(m+M)%5],m+M)}}function f(m,v,b,d){const g=o.length/3,y=16;for(const w of S(5))for(const x of S(y)){const P=x*N/y+w*.16,M=(w/4-.5)*Math.PI,A=Math.cos(M)*v*(.76+k(x*7+w+d)*.41);n(m.x+Math.cos(P)*A,m.y+Math.sin(M)*v*.48+k(x*5+w+d)*.93,m.z+Math.sin(P)*A,b,.65+w*.1+k(x)*.1)}for(const w of S(4))for(const x of S(y)){const P=g+w*y+x,M=g+w*y+(x+1)%y;i.push(P,P+y,M,M,P+y,M+y)}}function p(m,v,b,d){const g=e?15:32;for(const y of S(g)){const w=N*k(b+y*3),x=k(b+y+18)*1.5-.47,P=v*Math.cos(x),M=m.x+Math.cos(w)*P,A=m.y+Math.sin(x)*v*.48,C=m.z+Math.sin(w)*P;for(const G of[-1,1]){const V=w+G*.74,Y=Math.cos(V),D=Math.sin(V),J=.63+k(b+y)*.59,E=o.length/3;n(M,A,C,d,.88),n(M+Y*.42-D*.22,A+.29,C+D*.42+Y*.22,d,1.11),n(M+Y*J,A+.18,C+D*J,d,1.32),n(M+Y*.47+D*.22,A+.25,C+D*.47-Y*.22,d,.93),i.push(E,E+1,E+2,E,E+2,E+3)}}}for(const m of S(e?44:85)){const v=m*2.39996,b=k(m+61),d=Math.cos(v)*(29+b*13),g=32+Math.sin(v)*(38+b*15),y=5+k(m+58)*13,w=new R(d,y*.67,g);t.push({x:d-.42,z:g+.5,radius:.97}),c(new R(d-.42,Ye(d-.42,g+.5)-.3,g+.5),w,.97,.53,"#4e5241");for(const x of S(4)){const P=x*2.4+m,M=2+k(m+x)*2.6,A=new R(d+Math.cos(P)*M,y+x*.15,g+Math.sin(P)*M);c(w,A,.36,.12,"#4b5140");const C=3.1+k(m*4+x)*2.9;f(A,C,u[(m+x)%5],m*3+x),p(A,C,m*37+x,u[(m+x+2)%5])}}for(const m of S(2)){const v=o.length/3,b=96;for(const d of S(3))for(const g of S(b)){const y=g*N/b,w=7+5*Math.sin(3*y+.7*m)+3*Math.cos(7*y)+k(g)*1.8+m*8,x=(m?70:52)+d*4;n(Math.cos(y)*x,d===0?-1:w*(d===1?.49:1),32+Math.sin(y)*x*1.08,m?"#657b78":"#465f51",.78+d*.1)}for(const d of S(2))for(const g of S(b)){const y=v+d*b+g,w=v+d*b+(g+1)%b;i.push(y,w,y+b,w,w+b,y+b)}}for(const m of S(e?28:52)){const v=(m%2?1:-1)*(8.2+k(m+47)*12),b=3+k(m+83)*56,d=.81+k(m)*.98;if(!(b>34&&b<59&&Math.abs(v)<15))for(const g of S(6)){const y=m+g*2.4,w=Math.cos(y),x=Math.sin(y);let P=o.length/3;n(v-x*.018,.06,b+w*.018,"#73784c",1),n(v+x*.018,.06,b-w*.018,"#63714b",1);for(const M of S(7)){const A=(M+1)/8,C=v+w*A*d,G=b+x*A*d,V=(.22+.56*Math.sin(A*Math.PI)+A*.26)*d,Y=o.length/3;n(C-x*.018,V,G+w*.018,"#73815a",1),n(C+x*.018,V,G-w*.018,"#63714b",1),i.push(P,P+1,Y,Y,P+1,Y+1),P=Y;const D=(1-A*.86)*d*.36;for(const J of[-1,1]){const E=o.length/3,ee=C-x*D*J+w*.17,U=G+w*D*J+x*.17;n(C,V,G,"#547146",1),n(C+w*.11,V+.07,G+x*.11,"#699458",1),n(ee,V+.02,U,"#7b9c61",1),n(C+w*.14,V-.015,G+x*.14,"#3f6844",1),i.push(E,E+1,E+2,E+1,E+3,E+2)}}}}for(const m of S(e?75:150)){const v=(m%2?1:-1)*(17+k(m)*6.3),b=2+k(m+77)*60,d=new R(v,0,b),g=.6+k(m+91)*1.6;for(const y of S(8))l(d,y*2.4+m,g*(.8+k(y)),g*.16,g*.6,g*.38,u[(m+y)%5],y)}for(const m of[-1,1])for(const v of[7,22,33,60]){const b=m*(v===33?12:11);for(const d of S(7)){let g=new R(b+Math.sin(d)*.65,4.7,v+.4*Math.cos(d));for(const y of S(7)){const w=new R(b+Math.sin(d+y*.58)*.81,Math.max(.07,4.7-(y+1)*.86),v+Math.cos(d+y*.67)*(.72+Math.max(0,y-3)*.55));c(g,w,.07+.017*y,.071+.014*y,"#5c6142"),g=w}}}const h=new fe;return h.setAttribute("position",new W(o,3)),h.setAttribute("color",new W(s,3)),h.setIndex(i),h.computeVertexNormals(),h.computeBoundingSphere(),{geometry:h,roots:t}}function va({low:e,map:t}){const{geometry:o,roots:s}=j.useMemo(()=>ga(e),[e]);return j.useEffect(()=>()=>o.dispose(),[o]),a.jsxs(a.Fragment,{children:[a.jsx(xa,{roots:s,low:e,map:t}),a.jsx("mesh",{geometry:o,receiveShadow:!0,name:"maya-rainforest",children:a.jsx("meshStandardMaterial",{vertexColors:!0,side:je,roughness:.89})})]})}function ve(e,t){const o=new Qt;for(const[s,i]of Object.entries(e.attributes))o.setAttribute(s,i);return o.setIndex(e.index),o.setAttribute("owner",new Be(new Float32Array(t),1)),o.instanceCount=t.length,o}const Ae=e=>{const t=Math.sin(e*137.71+7.1)*43758.545;return t-Math.floor(t)};function ya(){const e=new Xe(1,8),t=e.attributes.position,o=[],s=new R,i=Array.from({length:23},(u,f)=>{const p=2*Ae(f+100)-1,h=Ae(f+50)*2*Math.PI,m=Math.sqrt(1-p*p);return{center:new R(m*Math.cos(h),p,m*Math.sin(h)),size:.19+.26*Ae(f)}});for(let u=0;u<t.count;u++){s.fromBufferAttribute(t,u).normalize();const{x:f,y:p,z:h}=s,m=Math.sin(9*f+2*Math.cos(4*h))*Math.sin(6*p-3*h);let v=1+.11*Math.sin(3*f+4*h)+.08*Math.cos(5*p-3*h)+.045*m,b=0;for(const{center:g,size:y}of i){const w=s.distanceTo(g)/y;if(w>1.3)continue;const x=Math.max(0,1-w*w);v+=.055*Math.exp(-30*(w-1)**2)-.18*x,b=Math.max(b,x)}t.setXYZ(u,f*v*1.13,p*v*.89,h*v);const d=.46+.25*m+.12*Math.cos(17*f-13*h)-.28*b;o.push(d,b,.5+.5*m)}e.computeVertexNormals();const r=e.attributes.normal,n=new Map,c=[],l=new R;for(let u=0;u<t.count;u++){s.fromBufferAttribute(t,u).multiplyScalar(1e4).round();const f=[s.x,s.y,s.z].join(",");c.push(f),n.has(f)||n.set(f,new R),n.get(f).add(l.fromBufferAttribute(r,u))}for(let u=0;u<t.count;u++)l.fromBufferAttribute(r,u).lerp(n.get(c[u]).normalize(),.72).normalize(),r.setXYZ(u,l.x,l.y,l.z);return e.setAttribute("color",new W(o,3)),ve(e,[0,1,2])}function nt(e){const t=[],o=[],s=[],i=[];for(const n of e){const c=t.length/3,l=48,u=n===1?6:n===4?8:16;for(let f=0;f<=u;f++)for(let p=0;p<=l;p++){const h=p/l,m=f/u,v=h*2*Math.PI;if(t.push(Math.cos(v),m,Math.sin(v)),o.push(h,m),s.push(n),f&&p){const b=c+f*(l+1)+p;i.push(b-l-2,b-l-1,b,b-l-2,b,b-1)}}}const r=new fe;return r.setAttribute("position",new W(t,3)),r.setAttribute("uv",new W(o,2)),r.setAttribute("kind",new W(s,1)),r.setIndex(i),ve(r,[0,1,2])}function ba(){const e=()=>ve(new ze(1,1,36,1),[0,1,2]);function t(s,i,r){const n=ve(s,Array.from({length:i},(c,l)=>l%3));return n.setAttribute("seed",new Be(Float32Array.from({length:i*3},(c,l)=>Ae(l+r)),3)),n}const o=t(new ze,144,151);return o.setAttribute("offset",new Be(Float32Array.from({length:144},(s,i)=>(Math.floor(i/3)+.5)/48),1)),{stone:ya(),smoke:o,flame:e(),bow:ve(new ze,[0,1,2]),shards:t(new Xe(1,0),54,300),sparks:t(new ze,240,763),burst:nt([2,0,3]),wave:nt([1,4])}}const we=`
attribute float owner;
uniform vec3 center[3], axis[3], ground[3];
uniform float radius[3], flight[3], age[3], flash[3], time, motion, detail;
varying float alpha, proximity;
vec4 project(vec3 p) {
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.);
  // 원경 궤적도 실좌표에서 투영하고 깊이만 카메라의 원거리 경계 안에 둔다.
  clip.z=min(clip.z,.99996*clip.w);
  return alpha<=0. ? vec4(2.,2.,2.,1.) : clip;
}
`,Me=`
float hash(vec3 p) {
  p=fract(p*.1031);
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
float noise3(vec3 p){
  vec3 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  vec2 k=vec2(0.,1.);
  return mix(mix(mix(hash(i),hash(i+k.yxx),f.x),mix(hash(i+k.xyx),hash(i+k.yyx),f.x),f.y),
             mix(mix(hash(i+k.xxy),hash(i+k.yxy),f.x),mix(hash(i+k.xyy),hash(i+1.),f.x),f.y),f.z);
}
`,de=`
  #include <colorspace_fragment>
}`,ja=we+`
varying vec3 local, grain, normalWorld, towardEye, velocity;
void main(){
  int i=int(owner);
  float a=.19*time*motion+.7*owner, b=a*.48;
  mat3 spin=mat3(cos(a),0.,sin(a),0.,1.,0.,-sin(a),0.,cos(a))
           *mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b));
  vec3 p=center[i]+spin*position*radius[i];
  local=position; normalWorld=spin*normal; grain=color;
  towardEye=cameraPosition-p; velocity=axis[i];
  proximity=(1.-smoothstep(32.,180.,length(towardEye)))*detail;
  alpha=flight[i];
  gl_Position=project(p);
}`,wa=`
varying vec3 local, grain, normalWorld, towardEye, velocity;
varying float alpha, proximity;
`+Me+`
void main(){
  vec3 n=normalize(normalWorld), eye=normalize(towardEye);
  float strata=noise3(local*4.)+.33*noise3(local*11.);
  float grit=noise3(local*27.);
  float cracks=1.-smoothstep(.012,.085,abs(strata-.61));
  float heat=smoothstep(.13,1.,dot(n,velocity)+.95*(strata-.63)-.72*grain.y+.23*(grit-.5)*proximity);
  float rim=pow(max(0.,1.-abs(dot(eye,n))),2.8);
  vec3 crust=vec3(.064,.038,.03)*(.18+.92*grain.x+1.1*grit*proximity);
  vec3 magma=mix(vec3(.62,.046,.004), vec3(2.3,.49,.034), smoothstep(.15,.8,heat));
  magma=mix(magma,vec3(3.5,2.55,1.4),smoothstep(.80,1.,heat)*(.44+.56*strata));
  vec3 col=mix(crust,magma,heat)+vec3(.96,.20,.016)*cracks*proximity*(.15+.7*heat)
    +vec3(1.4,.37,.06)*rim*(.25+.75*heat);
  gl_FragColor=vec4(col,alpha);
`+de,Et=we+`
uniform float station[3], fireEnd[3], ashEnd[3], ash[3];
uniform vec3 launch[3], bendA[3], bendB[3], landing[3];
vec3 orbit(int i,float t){
  if(t<0.)return launch[i]+3.*t*(bendA[i]-launch[i]);
  return mix(mix(mix(launch[i],bendA[i],t),mix(bendA[i],bendB[i],t),t),
             mix(mix(bendA[i],bendB[i],t),mix(bendB[i],landing[i],t),t),t);
}
`,Ma=Et+`
attribute vec3 seed;
attribute float offset;
varying vec2 disk;
varying vec3 roll;
void main(){
  int i=int(owner);
  float u=offset, r=radius[i], phase=time*motion;
  float path=mix(station[i],ashEnd[i],u);
  vec3 p=orbit(i,path);
  float size=r*(.74+2.75*sqrt(u))*(.78+.44*seed.x);
  p+=size*vec3((seed.y-.5)*.76,.45*(seed.z-.3)+u*(.47+.23*max(age[i],0.)),.46*(seed.x-.5));
  vec4 eye=modelViewMatrix*vec4(p,1.);
  float a=seed.z*6.28+sin(phase*.21+u*12.)*.17;
  disk=position.xy*2.;
  eye.xy+=mat2(cos(a),sin(a),-sin(a),cos(a))*disk*size;
  roll=vec3(seed.xy*14.,phase*.16+seed.z*4.);
  alpha=ash[i]*smoothstep(.014,.09,u)*(1.-smoothstep(.55,1.,u))*(.11+.065*seed.z);
  vec4 clip=projectionMatrix*eye;
  clip.z=min(clip.z,.99996*clip.w);
  gl_Position=alpha<=0.?vec4(2.,2.,2.,1.):clip;
}`,za=`
varying vec2 disk;
varying vec3 roll;
varying float alpha;
`+Me+`
void main(){
  vec3 q=vec3(disk*2.3,0.)+roll;
  float cloud=.68*noise3(q)+.32*noise3(q*2.6);
  float density=1.-smoothstep(.18,1.,length(disk)+.36*(cloud-.5));
  vec3 soot=mix(vec3(.009,.008,.012),vec3(.13,.07,.067),smoothstep(.25,.8,cloud));
  gl_FragColor=vec4(soot,density*alpha*(.45+.55*cloud));
`+de,ka=Et+`
varying vec2 coord;
varying float clockPhase;
void main(){
  int i=int(owner);
  float u=uv.x, side=uv.y*2.-1., r=radius[i];
  float path=mix(station[i],fireEnd[i],u);
  vec3 p=orbit(i,path);
  vec3 tangent=normalize(orbit(i,path+.0001)-p);
  vec3 across=normalize(cross(tangent,normalize(cameraPosition-p))+vec3(1.e-6));
  float phase=time*motion+owner*4.7;
  float fine=owner<.5?1.:.50;
  float width=r*(mix(1.08,.12,u)+.28*sin(u*3.14))*fine;
  p+=across*width*(side+.075*u*sin(u*21.-phase*.6));
  proximity=(1.-smoothstep(38.,240.,distance(cameraPosition,p)))*detail;
  coord=vec2(u,side); clockPhase=phase; alpha=flight[i];
  gl_Position=project(p);
}`,Sa=`
varying float alpha, proximity, clockPhase;
varying vec2 coord;
`+Me+`
void main(){
  float u=coord.x, v=coord.y;
  vec3 q=vec3(u*31.-clockPhase*.92,v*2.4,clockPhase*.17);
  float billow=noise3(q), thread=noise3(q*vec3(1.25,2.2,1.));
  float edge=abs(v+.2*(billow-.5)), feather=1.-smoothstep(.1,1.,edge);
  float taper=1.-smoothstep(.61,1.,u);
  float spine=exp(-edge*edge*9.);
  float hot=exp(-u*3.3)*(.24+.76*spine);
  float fiber=.74+.26*thread+.07*proximity*billow;
  vec3 color=mix(vec3(1.6,.058,.006),vec3(3.8,.87,.072),exp(-u*2.9)*fiber);
  color=mix(color,vec3(4.7,3.65,1.9),smoothstep(.12,.84,hot));
  gl_FragColor=vec4(color,alpha*feather*(.46+.54*spine)*taper*fiber);
`+de,Aa=we+`
varying vec2 field;
varying float phase;
void main(){
  int i=int(owner);
  vec4 eye=modelViewMatrix*vec4(center[i],1.);
  vec3 direction=mat3(modelViewMatrix)*axis[i];
  vec2 forward=normalize(direction.xy-direction.z*eye.xy/eye.z+vec2(.00001));
  vec2 side=vec2(forward.y,-forward.x);
  field=position.xy*4.5;
  eye.xy+=(field.x*side+field.y*forward)*radius[i];
  eye.z+=radius[i]*.18;
  alpha=flight[i]; phase=time*motion;
  vec4 clip=projectionMatrix*eye;
  clip.z=min(clip.z,clip.w*.99996);
  gl_Position=alpha<=0.?vec4(2.,2.,2.,1.):clip;
}`,Pa=`
varying vec2 field;
varying float alpha,phase;
void main(){
  float x=field.x,y=field.y,r=length(field);
  float edge=1.19-.46*x*x-.105*abs(x)+.014*sin(13.*x-phase*3.);
  float band=y-edge;
  float arc=(1.-smoothstep(.55,1.43,abs(x)))*exp(-abs(band)*28.);
  float halo=exp(-3.2*abs(r-1.06))*(.7+.3*sin(18.*r+phase*1.5+x*5.));
  float wave=exp(-21.*abs(band-.13))*(1.-smoothstep(.07,1.45,abs(x)));
  float warm=halo*.22*(1.-smoothstep(1.35,2.18,r));
  gl_FragColor=vec4(vec3(1.9,.27,.024)*warm+vec3(3.3,1.65,.52)*arc+vec3(1.2,.22,.03)*wave*.3,alpha);
`+de,it=we+`
attribute vec3 seed;
uniform float spark;
varying vec3 tint;
varying vec2 streak;
void main(){
  int i=int(owner);
  float r=radius[i], a=seed.x*6.28318, rnd=seed.z;
  vec3 radial=vec3(cos(a),0.,sin(a));
  float life=fract(seed.y+time*motion*(.31+.51*rnd));
  float pulse=sin(life*3.14159);
  bool impact=flash[i]>0.;
  vec3 velocity=-axis[i]*(4.+15.*rnd)+radial*(.9+seed.y);
  vec3 p=center[i]+r*(velocity*life+radial*.8-axis[i]*.48);
  float size=r*(.026+.092*pow(rnd,3.))*pulse;
  alpha=flight[i]*pulse;
  if(impact){
    r=i==0?6.8:radius[i]*1.25;
    float t=max(0.,age[i]);
    velocity=radial*(1.6+6.8*seed.y)+vec3(0.,3.8+12.*rnd,0.);
    p=ground[i]+r*(radial*.35+t*velocity-vec3(0.,4.7*t*t,0.));
    velocity.y-=9.4*t;
    size=r*mix(.05+.17*rnd*rnd,.015+.044*rnd*rnd,spark);
    alpha=flash[i]*smoothstep(-.2,.38,p.y);
  }
  alpha*=motion*step(seed.y,.51+.49*detail);
  streak=position.xy*2.;
  if(spark>.5){
    vec3 along=normalize(velocity);
    vec3 across=normalize(cross(along,normalize(cameraPosition-p))+vec3(1.e-7));
    float stretch=impact ? .85+2.6*rnd : 1.7+4.4*rnd;
    p+=along*streak.y*size*stretch+across*streak.x*size*.18;
    tint=mix(vec3(2.,.24,.022),vec3(4.,2.1,.65),seed.x);
  }else{
    float splinter=.75+seed.x*.65;
    p+=vec3(position.x*(.48+.18*position.y),position.y*splinter,position.z*.65)*size;
    tint=mix(vec3(.026,.017,.019),vec3(.34,.084,.025),smoothstep(-.1,1.,normal.y));
  }
  gl_Position=project(p);
}`,ct=`
uniform float spark;
varying vec3 tint;
varying float alpha;
varying vec2 streak;
void main(){
  float edge=1.-smoothstep(.02,1.,abs(streak.x));
  float tip=1.-smoothstep(.02,1.,abs(streak.y));
  gl_FragColor=vec4(tint,alpha*mix(1.,edge*tip,spark));
`+de,lt=we+Me+`
attribute float kind;
varying vec3 field;
varying float layer, elapsed;
void main(){
  int i=int(owner);
  float t=mix(.31,max(0.,age[i]),motion);
  float r=i==0?6.8:radius[i]*1.27;
  float plume=i==0?1.:1.62;
  vec2 d=position.xz;
  float v=uv.y, a=6.28318*uv.x;
  vec3 shell=vec3(d.x*cos(1.5708*v),sin(1.5708*v),d.y*cos(1.5708*v));
  float lobe=noise3(shell*3.4+vec3(owner,.1,-t*.8));
  float radius2=0.,y=0.;
  alpha=flash[i];
  if(kind<.5){
    float size=.43+2.19*(1.-exp(-3.65*t));
    radius2=length(shell.xz)*size*(.75+.45*lobe);
    y=shell.y*size*(1.15+.69*lobe)*plume;
    alpha*=smoothstep(0.,.10,t);
  }else if(kind<1.5){
    radius2=(.46+9.8*t)*(.81+.19*v);
    y=(.06+.31*sin(v*3.14159))*(.68+.7*lobe);
  }else if(kind<2.5){
    radius2=(.28+.21*cos(v*6.28318)+.22*sin(a*4.+9.*v))*(.68+.44*lobe);
    y=v*(1.2+3.85*sqrt(t))*plume;
    alpha*=smoothstep(.025,.22,t);
  }else if(kind<3.5){
    float lat=(v-.5)*3.14159;
    vec3 bulb=vec3(d.x*cos(lat),sin(lat),d.y*cos(lat));
    float knots=noise3(bulb*3.8+vec3(0.,-.7*t,owner));
    float scale=(1.-exp(-4.3*t))*(1.18+.45*sqrt(t));
    radius2=cos(lat)*scale*(.69+.46*knots);
    y=(1.2+3.85*sqrt(t))*plume+sin(lat)*scale*(.38+.34*knots);
    alpha*=smoothstep(.08,.34,t);
  }else{
    radius2=length(shell.xz)*.73; y=shell.y*1.05;
    alpha*=1.-smoothstep(.015,.15,t);
  }
  field=vec3(d.x*radius2,y,d.y*radius2);
  layer=kind; proximity=v; elapsed=t;
  gl_Position=project(ground[i]+field*r);
}`,ut=`
varying vec3 field;
varying float layer,proximity,alpha,elapsed;
`+Me+`
void main(){
  float v=proximity;
  vec3 q=field*2.4-vec3(0.,elapsed*1.9,0.);
  float f=noise3(q);
  float billow=.62*noise3(q*.8+f*1.65)+.27*noise3(q*2.2)+.11*noise3(q*5.7);
  vec3 n=normalize(cross(dFdx(field),dFdy(field))+vec3(.000001));
  float light=.44+.56*abs(dot(n,normalize(vec3(.51,.73,-.44))));
  vec3 soot=mix(vec3(.035,.019,.023),vec3(.27,.118,.06),billow)*light;
  vec3 fire=mix(vec3(1.35,.126,.009),vec3(3.2,1.13,.16),smoothstep(.34,.81,billow));
  float strength=1.;
  vec3 color;
  if(layer<.5){
    float heat=smoothstep(.27,.67,billow+.13*(1.-v)-.2*min(elapsed,1.));
    color=mix(soot,fire,heat)*light;
    strength=.97;
  }else if(layer<1.5){
    float dust=sin(v*3.14159)*(.32+.68*billow);
    float crest=exp(-30.*abs(v-.76));
    color=vec3(.76,.27,.075)*dust+vec3(2.8,1.7,.62)*crest;
    strength=(1.-smoothstep(.83,1.,v))*smoothstep(.0,.22,v);
  }else if(layer<3.5){
    float glow=(layer<2.5?.85:.46)*smoothstep(.33,.76,billow)*exp(-elapsed*.9);
    color=mix(soot,fire,glow)*light;
    strength=.87+.13*billow;
  }else color=vec3(6.,4.9,2.7);
  gl_FragColor=vec4(color,alpha*strength);
`+de,{reveal:Se,approach:ft,minorImpact:Pe,impact:Ge,darkness:mt}=z,$e=[16.5,1.95,1.4],dt=[Ge,Pe,Pe+(Ge-Pe)*.51],Bt=[new R(21,.08,57),new R(20.5,.08,58),new R(35,.08,61)],oe=[[new R(-640,1235,1270),new R(170,56,160),new R(9,43,62)],[new R(-48,182,386),new R(-36,151,195),new R(-4,55,122)],[new R(159,177,412),new R(128,111,218),new R(75,46,117)]].map(([e,t,o],s)=>new oo(e,t,o,Bt[s].clone().add(new R(0,$e[s]*.78,0))));function te(e){return e*e*(3-2*e)}const Ca=oe.map(e=>e.getLengths(240));function pt(e,t,o){const s=Ca[e],i=t*(s.length-1),r=Math.min(s.length-2,Math.floor(i)),n=s[r]+(i-r)*(s[r+1]-s[r])-o;if(n<=0)return n/(s[1]-s[0])/(s.length-1);let c=0,l=s.length-1;for(;l-c>1;){const u=l+c>>1;s[u]>n?l=u:c=u}return(c+(n-s[c])/(s[l]-s[c]))/(s.length-1)}function Ra(){const e=ba(),t=new Jt;t.name="maya-prophecy-meteors";const o={center:{value:oe.map(d=>d.v0.clone())},axis:{value:oe.map(()=>new R)},ground:{value:Bt},radius:{value:$e},flight:{value:new Float32Array(3)},age:{value:new Float32Array(3)},flash:{value:new Float32Array(3)},launch:{value:oe.map(d=>d.v0)},bendA:{value:oe.map(d=>d.v1)},bendB:{value:oe.map(d=>d.v2)},landing:{value:oe.map(d=>d.v3)},station:{value:new Float32Array(3)},fireEnd:{value:new Float32Array(3)},ashEnd:{value:new Float32Array(3)},ash:{value:new Float32Array(3)},motion:{value:1},detail:{value:1},time:{value:0}},s=[{name:"smoke",vertex:Ma,fragment:za},{name:"stone",vertex:ja,fragment:wa},{name:"flame",vertex:ka,fragment:Sa},{name:"bow",vertex:Aa,fragment:Pa},{name:"shards",vertex:it,fragment:ct},{name:"sparks",vertex:it,fragment:ct},{name:"burst",vertex:lt,fragment:ut},{name:"wave",vertex:lt,fragment:ut}];let i=0;const r=s.map(({name:d,vertex:g,fragment:y},w)=>{const x=d==="flame"||d==="wave"||d==="bow"||d==="sparks",P=new gt({vertexShader:g,fragmentShader:y,uniforms:{...o,spark:{value:+(d==="sparks")}},vertexColors:d==="stone",transparent:!0,depthWrite:d==="stone",side:d==="stone"||d==="shards"?to:d==="burst"?ht:je,forceSinglePass:!0,blending:x?ye:eo,toneMapped:!1}),M=new ot(e[d],P);return M.name="meteor-"+d,M.frustumCulled=!1,M.renderOrder=4+w,M.onAfterRender=()=>{i++,M.onAfterRender=ot.prototype.onAfterRender},t.add(M),M}),[n,c,l,u,f,p,h,m]=r,v=new R;function b(d,g,y){const w=d>=Se&&d<mt;if(t.visible=w||i<s.length,!!t.visible){o.time.value=d,o.motion.value=+!g,o.detail.value=y?.36:1;for(let x=0;x<3;x++){const P=T(d,ft,dt[x]),M=d-dt[x],A=te(T(d,Se+x*.28,Se+.95+x*.28));let C=x===0?.12*te(T(d,Se,ft))+.88*(.9*P+.1*P**9):.72*P+.28*P**4,G=w&&M<0?A:0;if(g){const U=P<.4?0:P<.79?1:2,ne=U===1?.4:.79,tt=U===0?.4:.79;C=U===0?0:U===1?.5:.9,U>0&&(G*=te(T(P,ne,ne+.065))),U<2&&(G*=1-te(T(P,tt-.065,tt))),G*=1-te(T(P,.95,1))}const V=o.center.value[x];o.station.value[x]=C;const Y=$e[x]*(x===0?43:54);o.fireEnd.value[x]=pt(x,C,Y),o.ashEnd.value[x]=pt(x,C,Y*1.6);const D=oe[x];D.getPoint(C,V);const J=o.axis.value[x];C<.9999?J.copy(D.getPoint(C+1e-4,v)).sub(V).normalize():J.copy(D.v3).sub(D.v2).normalize(),o.flight.value[x]=G,o.ash.value[x]=g?G:Number(w)*A*(1-te(T(M,0,3.4))),o.age.value[x]=M;const E=x===0?mt-Ge:2.05,ee=1-te(T(M,E*.62,E));o.flash.value[x]=w&&M>=0?ee*(g?.56*te(T(M,0,E*.42)):.66+.34*te(T(M,0,.26))):0}if(i===s.length){const x=d<Ge;n.visible=!0,c.visible=l.visible=u.visible=x,f.visible=p.visible=!g,h.visible=m.visible=d>=Pe}}}return{group:t,sample:b,dispose(){for(const d of r)d.geometry.dispose(),d.material.dispose()}}}function Fa(){const e=j.useMemo(Ra,[]),t=Q(),o=He(),s=uo()==="low";return j.useEffect(()=>()=>e.dispose(),[e]),Z(()=>e.sample(t.kind==="altar"?t.t:-1,o,s)),a.jsx("primitive",{object:e.group})}const qt={background:"#6a837b",fog:{color:"#81958a",near:32,far:91},hdri:Ke("textures/rooms/maya2012/debris_basement_corridor_1k.hdr")},xe="maya-observation-slit",Ga=[{id:"S5a",label:"발굴 회랑 입구",scene:"maya2012",shadowKey:xe,camera:{position:[-1.15,2.1,3.15],target:[-3,5.55,30],fov:56}},{id:"S5b",label:"주기 고리 · 전시 모형",scene:"maya2012",shadowKey:xe,camera:{position:[-5.75,3.5,13.4],target:[-5.3,4.93,29],fov:51}},{id:"S5c",label:"관측창 정렬 · 다음 주기",scene:"maya2012",shadowKey:xe,deviceOn:!0,camera:{position:[5.1,3.25,12.1],target:[-5.3,4.98,29],fov:55}},{id:"S5d",label:"A-01 발굴 기록대",scene:"maya2012",shadowKey:xe,camera:{position:[1.35,2.23,12.64],target:[4.93,1.11,16.18],fov:42}}],_a=Array.from({length:24},(e,t)=>{const o=Math.floor(t/2)*3+2;return{at:[t%2?3.23:-3.23,(o+1)*.2+.18,30+o*.4-.012],size:[.16,.16,.026],turn:[0,0,.785]}});function Va(){const e=Q(),t=j.useMemo(()=>({value:0}),[]),o=j.useMemo(()=>{const s=new ao({color:"#83e6cc"});return s.onBeforeCompile=i=>{i.uniforms.level=t,i.vertexShader=`varying float row;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
row=instanceMatrix[3].y;`),i.fragmentShader=`uniform float level; varying float row;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=mix(.10,1.5,smoothstep(row,row+.3,level));`)},s},[t]);return j.useEffect(()=>()=>o.dispose(),[o]),Z(()=>{t.value=e.aligned*8.3}),a.jsx(K,{parts:_a,material:o})}const Ta=new q("#ffb05f"),pe=new q("#ff4121"),Ee=new q("#ff963e"),Ia=new q("#ffe1a8"),Ea=new q("#b1e2d7"),Ba=`
varying vec2 screen;
void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}
`,qa=`
varying vec2 screen;
uniform vec2 center;
uniform float aspect,heat,white,black,afterglow,reach;
void main(){
  vec2 offset=(screen-center)*vec2(aspect,1.);
  float r=length(offset);
  float core=exp(-r*r*50.);
  float air=exp(-r*(4.9-2.1*afterglow));
  float amber=reach*(heat*(.09+.36*air)+afterglow*.20*air);
  vec3 flame=mix(vec3(1.75,.21,.018),vec3(5.2,2.8,.94),core);
  // 백열은 충돌점에서 먼저 시작한다. 주변을 덮는 흰빛은 약 0.12초만 유지한다.
  float opacity=amber+white*(1.-amber);
  vec3 light=(flame*amber*(1.-white)+vec3(4.4,4.1,3.65)*white);
  float cover=opacity*(1.-black)+black;
  gl_FragColor=vec4(light*(1.-black)/max(cover,.0001),cover);
}
`;function Ua(){const e=Q(),t=me(),o=j.useRef(null),s=j.useRef(!1),i=j.useMemo(()=>new R,[]),r=j.useMemo(()=>({center:{value:new vt},aspect:{value:1},heat:{value:0},white:{value:0},black:{value:0},afterglow:{value:0},reach:{value:0}}),[]),n=j.useRef(null);return Z(({camera:c,size:l})=>{if(!o.current||!n.current)return;const u=e.t,f=e.kind==="altar",p=n.current.uniforms;o.current.visible=!s.current||f&&u>=z.impact-1.2,o.current.visible&&(i.set(...jo).project(c),p.center.value.set(i.x*.5+.5,i.y*.5+.5),p.reach.value=Number(f&&i.z<=1&&i.z>=-1),p.aspect.value=l.width/l.height,p.heat.value=f?Qe(u):0,p.white.value=f?t.current?.18*T(u,z.impact-.7,z.impact+.04)*(1-T(u,z.impact+.04,z.impact+.61)):T(u,z.impact,z.impact+.032)*(1-T(u,z.impact+.145,z.impact+.24)):0,p.afterglow.value=f?T(u,z.impact-.09,z.impact+.08)*(1-T(u,z.impact+.65,z.darkness)):0,p.black.value=f?T(u,z.darkness-(t.current?.65:.2),z.darkness)*(1-T(u,z.recover,z.end)):0)}),a.jsxs("mesh",{name:"maya-impact-light",ref:o,frustumCulled:!1,renderOrder:1e4,onAfterRender:()=>{s.current=!0},children:[a.jsx("planeGeometry",{args:[2,2]}),a.jsx("shaderMaterial",{ref:n,uniforms:r,transparent:!0,toneMapped:!1,depthTest:!1,depthWrite:!1,vertexShader:Ba,fragmentShader:qa})]})}const La=j.memo(function({preset:t,deviceOn:o,shadowKey:s}){const i=xo(t),r=Q(),n=j.useRef(null),c=me(),l=j.useRef(null),u=j.useRef(null),f=j.useMemo(()=>new q("#ffd78a"),[]),p=j.useMemo(()=>new q("#8bf1dc"),[]),h=j.useMemo(()=>new q(qt.fog.color),[]),m=j.useMemo(()=>new q("#25354c"),[]),v=j.useRef(null),b=j.useRef(null);j.useEffect(()=>()=>{st.shake=0},[]),Z(({scene:g})=>{const y=r.light*(r.kind==="altar"?.9:.57),w=o?1:r.aligned,x=r.kind==="altar",P=r.t,M=x?T(P,z.reveal,z.minorImpact)*r.fade:0,A=x?Qe(P):0,C=x?T(P,z.approach,z.impact)*r.fade:0,G=x?Math.exp(-12*Math.abs(P-Ue)):0;st.shake=c.current?0:.018*C*C+.078*G,v.current&&(v.current.intensity=16*(1-(x?.68*y:0))+24*M),b.current&&(b.current.intensity=49*(1-(x?.72*y:0))+130*M+270*A),b.current&&b.current.color.copy(Ta).lerp(pe,M).lerp(Ee,A),u.current&&(u.current.intensity=78+82*w+112*M+180*A,u.current.color.copy(f).lerp(p,w).lerp(pe,M)),n.current&&(n.current.intensity=2.28-y*2.06+2.9*M+4*A,n.current.color.copy(Ia).lerp(pe,M).lerp(Ee,A)),l.current&&(l.current.intensity=.96-y*.62+.72*M+A,l.current.color.copy(Ea).lerp(pe,M*.88)),g.fog instanceof so&&g.fog.color.copy(h).lerp(m,y).lerp(pe,M*.74).lerp(Ee,A)});const d=j.useMemo(()=>{const g=new De;return g.position.set(0,2,29),g},[]);return a.jsxs("group",{name:"maya2012-excavation",children:[a.jsx("hemisphereLight",{ref:l,args:["#b1e2d7","#90775d",.96]}),a.jsx("primitive",{object:d}),a.jsx("directionalLight",{ref:n,target:d,position:[-25,36,3],color:"#ffe1a8",intensity:2.28,castShadow:!t.lowSpec&&s===xe,"shadow-mapSize-width":1024,"shadow-mapSize-height":1024,"shadow-camera-left":-31,"shadow-camera-right":31,"shadow-camera-top":34,"shadow-camera-bottom":-34,"shadow-camera-far":91,"shadow-normalBias":.055}),a.jsx("pointLight",{ref:u,position:[-4.6,5.7,24],intensity:o?160:78,distance:18,color:o?"#8bf1dc":"#ffd78a"}),t.extraLights&&a.jsx("pointLight",{ref:v,position:[3.1,2,15.5],color:"#ffb375",intensity:16,distance:9}),t.extraLights&&a.jsx("pointLight",{ref:b,position:[4.8,10.4,47.4],color:"#ffb05f",intensity:49,distance:14}),a.jsx(Qo,{...i}),a.jsx(va,{map:i.damp.map,low:!!t.lowSpec}),a.jsxs(fo,{deps:[i],children:[a.jsx(la,{stone:i}),a.jsx(Eo,{stone:i}),a.jsx(Lo,{}),a.jsx(bo,{stone:i})]}),a.jsx(Uo,{}),a.jsx(ua,{on:o}),a.jsx(Va,{}),a.jsx("group",{position:Co,children:a.jsx(Ko,{stone:i,on:o})}),a.jsx(Bo,{on:o}),a.jsx(Do,{on:o,low:!!t.lowSpec}),a.jsx(Zo,{start:[le[0],13,le[2]],end:o?[-5.3,5.1,29]:[-6,.4,27],width:.64,alpha:o?.16:.065}),a.jsx(Fa,{}),a.jsx(Ua,{})]})}),cs=Object.freeze(Object.defineProperty({__proto__:null,default:La,look:qt,shots:Ga},Symbol.toStringTag,{value:"Module"}));export{Za as F,zo as M,Qa as S,La as a,ss as b,L as c,Ce as d,rs as e,os as f,Po as g,ns as h,as as i,Co as j,is as k,qt as l,Ct as m,Mo as n,Pt as o,es as p,Ha as q,cs as r,Ja as s,le as t,Q as u,ts as w};
