import{a as w,j as a}from"./vendor-react-Bx4J_JDT.js";import{k as xt,C as $,bb as vo,b0 as yo,a3 as bo,l as le,c as R,b6 as Pe,t as Ce,m as ge,aY as O,aX as Ot,E as jo,aL as wo,aG as Mo,ab as zo,Q as Ht,S as Yt,a$ as ko,V as So,bo as Ao,b8 as Po,b2 as Co,a as Xt,aj as Ro,I as gt,aI as Te,a2 as ct,bs as Fo,bt as Go,ar as _o,bu as To,ay as Vo,s as Tt,H as Eo,aA as Ze,ak as Bo,bv as Io}from"./vendor-three-K-iiM1-n.js";import{C as qo}from"./Collectible-0Oc574Z_.js";import{models as Uo,Mirror as Lo}from"./models-irHgqZed.js";import{x as Vt,t as vt,m as No,P as $o,k as yt,v as H,y as bt,u as Do,B as Wo,M as Oo,C as Et}from"./index-Cw5Opze1.js";import{b as Ho,a as oe}from"./vendor-r3f-D5Zph5iK.js";import{b as Kt}from"./vendor-drei-GK5sRNl_.js";import{S as lt,c as Yo}from"./Sign-D-_zh1hm.js";const W=Math.PI*2,A=e=>Array.from({length:e},(t,o)=>o);function S(e){const t=Math.sin(e*73.359+5.321)*43758.5453;return t-Math.floor(t)}const Zt=new yo,Xo=new vo(1,1,1,1,.028);function Q({parts:e,material:t,cut:o=!1,shadow:s=!1}){const i=w.useRef(null);return w.useLayoutEffect(()=>{const r=i.current,n=new xt,c=new $;e.forEach(({at:l,size:u,turn:m,color:d},p)=>{n.position.set(...l),n.scale.set(...u),n.rotation.set(...m??[0,0,0]),n.updateMatrix(),r.setMatrixAt(p,n.matrix),r.setColorAt(p,c.set(d??"#ffffff"))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere()},[e]),a.jsx("instancedMesh",{ref:i,args:[o?Xo:Zt,t,e.length],receiveShadow:!0,castShadow:s})}function Qt(e){const t=vt("textures/rooms/maya2012/"+e+"-");return{diff:t+"diffuse.webp",normal:t+"nor_gl.webp",rough:t+"rough.webp",tileM:1}}const Jt=Qt("old_sandstone_02"),eo=Qt("mossy_sandstone"),to=vt("textures/rooms/maya2012/timber.webp");function Gs(e){for(const t of[Jt,eo])Ho.preload(bo,No(t,e.lowSpec));Kt.preload(to)}function Ko(e){const t=Vt(Jt,e,{size:[1.6,1],band:"mid",roughness:.94}),o=Vt(eo,e,{size:[1.5,1.3],band:"mid",roughness:.76}),s=w.useMemo(()=>{function i(r){const n=r.clone(),c=r.onBeforeCompile.bind(r);return n.customProgramCacheKey=()=>r.customProgramCacheKey()+"-masonry-metres",n.onBeforeCompile=(l,u)=>{c(l,u),l.vertexShader=l.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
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
          #endif`)},n}return{dry:i(t),damp:i(o)}},[t,o]);return w.useEffect(()=>()=>{s.dry.dispose(),s.damp.dispose()},[s]),s}const Zo=[{key:"jade-counters",at:[5.82,1.2025,16.3],radius:2.7,angle:3.02},{key:"field-notebook",at:[7.8,.6795,15.43],radius:3.25,angle:2.94},{key:"obsidian-mirror",at:[-8.5,.678,21.5],radius:3.3,angle:0},{key:"calendar-fragment",at:[-8.47,.562,28.12],radius:2.9,angle:1.6},{key:"nibiru-chart",at:[-14.28,.711,27.93],radius:1.65,angle:2.72},{key:"xultun-rubbing",at:[.75,8.001,50.5],radius:1.3,angle:3}];function _s(){return a.jsx(a.Fragment,{children:Zo.map(({key:e,at:t,radius:o,angle:s})=>{const i="maya-"+e,r=Uo[i];return a.jsx(qo,{id:i,position:t,radius:o,rotation:[0,s,0],glow:"#b3d7b9",children:a.jsx(r,{})},i)})})}const Qo=[{at:[-14.28,.355,27.93],size:[.84,.71,.69]},{at:[1.95,.38,24.9],size:[1.46,.76,1.09]},{at:[1.95,.83,24.9],size:[1.54,.14,1.18]}],Jo=[{at:[7.8,.636,15.43],size:[1.37,.068,.96],turn:[0,.15,0]},{at:[-8.5,.636,21.5],size:[1.37,.068,.96],turn:[0,-.34,0]}];function ea({stone:e}){return a.jsxs(a.Fragment,{children:[a.jsx(Q,{parts:Qo,material:e.damp,cut:!0,shadow:!0}),a.jsx(Q,{parts:Jo,material:e.dry,cut:!0}),a.jsxs("mesh",{position:[1.95,.901,24.9],"rotation-x":-Math.PI/2,children:[a.jsx("circleGeometry",{args:[.118,48]}),a.jsx("meshStandardMaterial",{color:"#282c28"})]}),a.jsxs("mesh",{position:[1.95,.904,24.9],"rotation-x":-Math.PI/2,children:[a.jsx("torusGeometry",{args:[.123,.009,8,48]}),a.jsx("meshStandardMaterial",{color:"#967c4f",metalness:.47})]})]})}function Ts(){return a.jsx("group",{position:[1.95,.91,24.9],children:a.jsx(Lo,{})})}const y={omen:0,portent:3.5,pathComplete:11,reveal:14.5,approach:15,minorImpact:23,impact:27,darkness:28.2,recover:30.5,end:36};function T(e,t,o){return e<=t?0:e>=o?1:(e-t)/(o-t)}const jt=[y.minorImpact,24.6],wt=1.48;function Ue(e){const t=T(e,y.pathComplete,y.approach+.8);return t*t*(3-2*t)}function Mt(e){if(e<y.pathComplete)return 0;const t=(e-y.pathComplete)%wt;return T(t,0,.12)*Math.exp(-3*Math.max(0,t-.12))}const Le=`
vec3 celestial(float phase){
  vec3 gold=mix(vec3(.46,.84,1.),vec3(1.,.65,.25),smoothstep(0.,.52,phase));
  return mix(gold,vec3(1.,.09,.105),smoothstep(.5,1.,phase));
}
`;function Ne(e){return T(e,y.impact-.72,y.impact)*(1-T(e,y.impact+.65,y.darkness))}const $e=[-.12,.54,.84],ta=Object.freeze(Object.defineProperty({__proto__:null,PROPHECY:y,celestialPalette:Le,celestialPulse:Mt,impactHeat:Ne,minorHits:jt,portalAxis:$e,portalBeat:wt,prophecyPhase:Ue,span:T},Symbol.toStringTag,{value:"Module"})),Be={altar:y.end,cycle:10},D={build:4,peak:9,release:11,end:16},se=8,oo=e=>y.pathComplete-(se-1-e)*.53;function oa(){return{kind:null,start:0,t:0,light:0,aligned:0,fade:1}}const aa=w.createContext(oa()),re=()=>w.useContext(aa);function Vs(e,t){if(!e.kind)return;const o=Math.max(0,(t-e.start)/1e3);if(e.kind==="altar"){const i=e.t=Math.min(o,y.end);e.fade=1-le.smoothstep(i,y.darkness-.2,y.darkness),e.light=le.smootherstep(i,y.omen,y.portent)*e.fade,e.aligned=le.smootherstep(i,y.portent,y.pathComplete)*e.fade;return}const s=o*D.end/Be.cycle;e.t=Math.min(s,D.end),e.fade=1-le.smootherstep(s,D.release,D.end),e.light=le.smootherstep(s,0,D.build+1)*e.fade,e.aligned=le.smootherstep(s,1,D.peak)*e.fade}function sa(){const t=new OfflineAudioContext(1,32e3*y.end,32e3),o=t.createGain();o.gain.setValueAtTime(0,y.darkness),o.connect(t.destination);const s=t.createBuffer(1,32e3*3,32e3),i=s.getChannelData(0);for(let n=0;n<i.length;n++)i[n]=Math.random()*2-1;function r(n,c,l,u,m,d,p=!1){const f=t.createGain();if(f.gain.setValueAtTime(1e-5,n),f.gain.linearRampToValueAtTime(d,c),f.gain.exponentialRampToValueAtTime(1e-5,l),f.connect(o),p){const h=t.createBufferSource(),v=t.createBiquadFilter();h.buffer=s,h.loop=!0,v.type="lowpass",v.frequency.setValueAtTime(u,n),v.frequency.exponentialRampToValueAtTime(m,l),h.connect(v).connect(f),h.start(n),h.stop(l)}else{const h=t.createOscillator();h.frequency.setValueAtTime(u,n),h.frequency.exponentialRampToValueAtTime(m,l),h.connect(f),h.start(n),h.stop(l)}}r(0,2.4,y.reveal+1,59,53,.13),r(y.portent,y.pathComplete-.4,y.reveal+.3,175,520,.047);for(let n=0;n<se;n++){const c=oo(n),l=[440,495,550,660,733][n%5]*2**Math.floor(n/8);r(c,c+.025,c+1.15,l*1.01,l,.055),r(c,c+.04,c+.56,l*2.7,l*2.68,.018)}for(const n of[55,82.4,110])r(y.pathComplete,y.pathComplete+.19,y.pathComplete+2.5,n,n,.11);for(let n=y.pathComplete;n<y.impact-.8;n+=wt)r(n,n+.12,n+.8,73,43,.11);for(const n of[55,58.27,82.4])r(y.reveal,y.approach+.6,y.impact+.25,n,n*.85,.09);r(y.approach,y.impact-.12,y.darkness,90,1600,.46,!0),r(y.approach,y.impact-.18,y.darkness,65,36,.2);for(const n of[...jt,y.impact]){const c=n===y.impact,l=c?y.darkness:n+.85;r(n,n+.018,l,c?120:155,c?32:48,c?.45:.23),r(n,n+.014,l,c?3800:1600,110,c?.58:.35,!0)}return r(y.impact+.2,y.impact+.27,y.darkness,62,30,.27),r(y.impact+.12,y.impact+.27,y.darkness,460,90,.22,!0),t.startRendering()}function ra(e){if(e==="altar")return sa();const t=32e3,o=new OfflineAudioContext(1,t*Be[e],t),s=0,i=Be[e]/D.end,r=(m,d,p,f)=>{m*=i;const h=o.createOscillator(),v=o.createGain();h.frequency.setValueAtTime(p*1.7,s+m),h.frequency.exponentialRampToValueAtTime(p,s+m+d*.4),v.gain.setValueAtTime(1e-4,s+m),v.gain.exponentialRampToValueAtTime(f,s+m+.016),v.gain.exponentialRampToValueAtTime(1e-4,s+m+d),h.connect(v).connect(o.destination),h.start(s+m),h.stop(s+m+d+.01)};for(const m of[.4,1.7,2.95,4,4.86,5.62,6.26,6.8,7.27,7.68,8.05,8.4])r(m,.49,86,.09);const n=o.createBufferSource(),c=o.createBiquadFilter(),l=o.createGain();n.buffer=o.createBuffer(1,t*3,t);const u=n.buffer.getChannelData(0);for(let m=0;m<u.length;m++)u[m]=Math.random()*2-1;return n.loop=!0,c.type="bandpass",c.frequency.setValueAtTime(290,s),c.frequency.exponentialRampToValueAtTime(910,s+8.3*i),l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(.12,s+7.8*i),l.gain.exponentialRampToValueAtTime(1e-4,s+D.peak*i),n.connect(c).connect(l).connect(o.destination),n.start(s),n.stop(s+D.peak*i),r(D.peak,.85,179,.09),r(D.release,.56,238,.07),r(11.2,.65,357,.04),o.startRendering()}const Qe=new Map;function na(e){let t=Qe.get(e);return t||(t=ra(e),Qe.set(e,t),t.catch(()=>Qe.delete(e))),t}function Es(){const e=new $o("effects"),t=e.context,o=new Map;let s=null,i=null,r=0,n=!1;function c(m){const d=o.get(m);if(!d)return;i=null;const p=(performance.now()-r)/1e3;p>=Be[m]||(o.delete(m),s=d,d.start(0,p))}function l(m,d){if(n)return;const p=t.createBufferSource();p.buffer=d,p.connect(e.destination),p.onended=()=>{p.disconnect(),s===p&&(s=null),l(m,d)},o.set(m,p),i===m&&c(m)}for(const m of["altar","cycle"])na(m).then(d=>l(m,d)).catch(()=>{});function u(){i=null,s&&(s.stop(),s=null)}return{start(m,d){r=d,i=m,t.state==="suspended"&&t.resume().catch(()=>{}),c(m)},stop:u,dispose(){n=!0,u(),o.forEach(m=>m.disconnect()),o.clear(),e.stop()}}}const Bs=48,Is=64,qs=new Float32Array([-3.42,-.12,30,3.42,-.12,30,-3.42,0,30,3.42,0,30,-3.42,-.12,46,3.42,-.12,46,-3.42,8,46,3.42,8,46]),te=[-17,0,31],Us=[3.35,0,14.9],Ls=[-4.17,0,20.8],zt=[],K=[],J=[],ao=[],xe=[];function B(e,t,o,s=!1,i,r){const n={at:t,size:o,turn:r,color:i??["#bfb6a0","#c7c0aa","#adae98","#d2c4af"][Math.floor(S(e.length)*4)]};e.push(n),s&&zt.push(n)}for(const e of[-1,1])B(J,[e*24,1.1,32],[1,2.2,65],!0),B(J,[e*12,.95,64],[24,1.9,.9],!0),B(J,[e*12.82,.95,0],[22.36,1.9,.9],!0);for(const e of[-2,2])B(K,[e,2.15,.47],[1.08,4.3,1.4],!0);B(K,[0,4.55,.47],[5.65,.67,1.65],!0);B(J,[0,4.99,.47],[5.28,.22,1.47],!0);for(const e of A(32))for(const t of A(5)){const o=(t-2)*1.9+e%2*.24;B(ao,[o,-.095,e*1.94+.96],[1.875,.19,1.915],!1)}B(J,[0,-.24,32],[49,.44,65]);for(const e of[-1,1])for(const t of[7,22,33,60]){const o=e*(t===33?12:11),s=3.7+S(t+e)*2.3;B(J,[o,.3,t],[2.9,.6,2.65],!0),B(K,[o,.78,t],[2.25,.36,2.05],!0),B(J,[o,1+s*.5,t],[1.48,s,1.26],!0),B(K,[o,1.18+s,t],[1.89,.36,1.58],!0);for(const i of A(4))B(xe,[o,1.67+.64*i,t-.65],[.32,.32,.055],!1,"#92afa0",[0,0,Math.PI/4])}for(const e of A(8)){const t=14.45-e*.97,o=36+e*1.25,s=58-e*.6,i=t-3.42,r=s-o;for(const n of[-1,1]){B(e<3?J:K,[n*(t-i*.5),e+.5,o+r*.5],[i,1,r],!0),B(K,[n*(t-i*.5),e+.91,o+.1],[i+.14,.19,.45],!0);for(const c of A(Math.ceil(i/1.3)))B(xe,[n*(3.7+c*1.27),e+.49,o-.01],[.035,.71,.045],!1,"#666958")}B(K,[0,e+.5,(46+s)/2],[6.84,1,s-46],!0)}for(const e of A(40)){const t=30+(e+.5)*.4,o=(e+1)*.2;B(K,[0,o*.5,t],[6.84,o,.4]);for(const s of[-1,1])B(J,[s*3.23,o+.18,t],[.38,.36,.41],!0)}for(const e of[-3.5,3.5]){B(J,[e,8.28,51],[2.9,.56,4.3],!0),B(K,[e,10.63,51],[2.54,4.14,3.9],!0);for(const t of[48.9,53.1])B(K,[e,10.65,t],[1.4,4.14,.5],!0)}for(const e of A(3))B(K,[0,12.99+e*.49,51],[10.7-e*.76,.55,5.9-e*.55],!0);for(const e of[-3.2,-1.6,0,1.6,3.2])B(J,[e,14.91,51.5],[1.03,1.8,1.35],!0);B(K,[0,15.97,51.5],[7.96,.47,1.7],!0);for(const e of[48.15,53.85]){B(xe,[0,13.04,e],[10.27,.32,.08],!1,"#476960");for(const t of A(19))B(xe,[(t-9)*.51,13.04,e+(e<51?-.06:.06)],[.17,.17,.045],!1,"#cda86d",[0,0,Math.PI/4])}for(const e of[-1,1])for(const t of A(4))B(K,[e*(2.19-t*.25),11.39+t*.36,50.94],[.86,.38,4.26],!0);for(const e of A(6))for(const t of[-1,1]){const o=t*(3.67+e*.48);B(xe,[o,8.61,48.81],[.14,.61,.095],!1,"#bca277")}for(const[e,t]of[[7.5,23],[-8,26],[15,11],[-17,15],[12,56]])for(const o of A(8)){const s=o+e+t;B(J,[e+(S(s)-.5)*3,.24+S(s+25)*.2,t+(S(s+6)-.5)*3],[.6+S(s+5),.45+S(s+31)*.4,.62+S(s+9)],!0,void 0,[.12,S(s)*2,.14])}const kt=[[-5.75,0,9],[5.75,0,9],[-10,0,25.7],[5.7,0,27],[-4.8,8,47.4],[4.8,8,47.4],[-13.3,0,28]],so=[{at:[4.25,.59625,16.1],size:[3.45,1.1925,1.34],turn:[0,-.13,0]},{at:[-4.17,.66,22],size:[1.32,1.32,1.11]},{at:[8.17,1.72,17.52],size:[2.83,2.18,.04],turn:[.07,0,0]},{at:[8.17,2.48,16.52],size:[2.87,.09,2.29],turn:[-.35,0,0]},...[-1.38,1.38].flatMap(e=>[{at:[8.17+e,1.05,15.44],size:[.07,2.1,.07],turn:[.038,0,0]},{at:[8.17+e,1.445,17.59],size:[.07,2.89,.07],turn:[-.028,0,0]}]),{at:[7.95,1.67,17.26],size:[1.93,1.23,.08],turn:[-.1,0,0]},{at:[7.8,.37,15.43],size:[1.41,.74,1.075],turn:[0,.15,0]},{at:[8.8,.37,16.68],size:[1.41,.74,1.075],turn:[0,-.17,0]},{at:[-8.5,.37,21.5],size:[1.41,.74,1.075],turn:[0,-.34,0]},{at:[11.36,2.93,21.26],size:[.87,6,.14],turn:[.19,0,-.12]}],ut=[-5.3,0,5],ro=[{at:[0,.27,23.85],size:[6.8,.54,3.1],color:"#8c8c7c"},{at:[0,.76,23.85],size:[5.9,.46,2.65],color:"#a9a48e"},...[-1,1].flatMap(e=>[{at:[e*2.18,1.65,24],size:[1.13,1.95,1.9],turn:[0,0,-e*.19]},{at:[e*2.88,2.8,24],size:[.76,1.25,1.55],turn:[0,0,-e*.49]}])],Ns=ro.slice(0,2).map(({at:e,size:t},o)=>{const[s,i,r]=t.map(l=>l/2),n=o===0?[[-s,-i],[s,-i],[s,i-.25],[s-.28,i],[-s,i]]:[[-s,-i],[s,-i],[s-.64,i],[-s,i]],c=new Float32Array([-r,r].flatMap(l=>n.flatMap(([u,m])=>[u,m,l])));return{at:e,vertices:c}});function ia(e){return new R((e-6)*5.6-3+(S(e+812)-.5)*12,24+(6-e)*.75+(S(e+623)-.5)*20,63+(S(e+933)-.5)*19)}const ca=[1.95,.919,24.9],De=Array.from({length:se},(e,t)=>{const o=1-t/(se-1),s=Math.sin(Math.PI*o);return new R(30-61*o,28+17*s+2.3*Math.sin(3*Math.PI*o),67-10*o+6*s)}),la=De.map((e,t)=>new R(18+3.2*Math.cos(t*2.4),49+t*.68,73+3.5*Math.sin(t*2.4))),ua=De.map((e,t)=>oo(t));function fa(){const e=[],t=[],o=[],s=[];function i(n,c,l=0){const u=e.length/3;for(const[m,d]of[[0,-1],[1,-1],[1,1],[0,1]])e.push(...De[c].toArray()),t.push(n,c,l),o.push(m,d);s.push(u,u+1,u+2,u,u+2,u+3)}for(let n=0;n<se;n++){i(0,n),n+1<se&&i(1,n);for(let c=0;c<6;c++)i(2,n,c*.19);if(i(3,n),n===3||n===6)for(let c=0;c<4;c++)i(5,n,c),i(6,n,c)}i(4,0);const r=new ge;return r.setAttribute("position",new O(e,3)),r.setAttribute("schedule",new O(t,3)),r.setAttribute("uv",new O(o,2)),r.setIndex(s),r}const ma=`
attribute vec3 schedule;
uniform vec3 origin[${se}], target[${se}], mirror;
uniform float arrival[${se}], time, motion, fade, ignite, red;
varying vec2 local;
flat varying float kind;
varying float strength, heat, station;
float progress(int i,float t){
  float end=arrival[i];
  return smoothstep(${y.portent.toFixed(1)}+float(i)*.63,end,t);
}
vec3 travel(int i,float t){
  float p=progress(i,t);
  // 곡선의 입구에서 회전한 뒤 같은 하늘 호를 따라 먼 쪽 별부터 안착한다.
  float end=1.-float(i)/${(se-1).toFixed(1)};
  float u=mix(-.48,end,p);
  if(u<0.){
    float v=(u+.48)/.48, q=1.-v;
    return origin[i]*q*q*q+3.*q*q*v*vec3(36.,56.,76.)+
           3.*q*v*v*vec3(40.,18.,66.)+v*v*v*vec3(30.,28.,67.);
  }
  float arch=sin(3.14159*u);
  return vec3(30.-61.*u,28.+17.*arch+2.3*sin(9.42478*u),67.-10.*u+6.*arch);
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
  int i=int(schedule.y+.5), next=min(i+1,${se-1});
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
    float join=smoothstep(.82,1.,progress(next,time));
    b=mix(a,target[next],mix(1.,join,motion));
    strength=join;
    width=.14+.21*ignite;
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
    strength=smoothstep(arrival[i]+branch*.14,arrival[i]+branch*.14+.9,time);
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
}`,pa=`
${Le}
uniform float time, fade, ignite, red, motion, pulse;
varying vec2 local;
flat varying float kind;
varying float strength, heat, station;
void main(){
  float r=length(local), across=abs(local.y);
  vec3 amber=celestial(red), pearl=mix(amber,vec3(1.),.45), jade=amber;
  vec3 color;
  float breath=1.+.28*pulse;
  if(kind==0. || kind==3. || kind==6.){
    float halo=exp(-4.6*r)*(1.-smoothstep(.68,1.,r));
    float rays=exp(-min(abs(local.x),across)*58.)*exp(-r*4.);
    color=amber*halo*(.62+heat+.9*ignite)+pearl*(2.8*exp(-97.*r*r)+1.35*rays);
    float ring=exp(-38.*abs(r-(.16+.82*(1.-ignite))));
    color=(color+amber*ring*ignite*.65)*(breath+.85*ignite);
  }else if(kind==1. || kind==2. || kind==5.){
    float front=(time-${y.pathComplete.toFixed(1)})*9.;
    float flow=exp(-1.4*abs(front-station))*motion;
    color=(jade*.38*exp(-3.*across)+pearl*.92*exp(-14.*across))*(1.-smoothstep(.7,1.,across));
    if(kind==2.)color=2.8*mix(jade,amber,.48)*exp(-2.8*across)*(1.-smoothstep(.78,1.,across));
    else if(kind==5.)color*=.73;
    else color*=breath*(.5+.65*heat+2.6*ignite+4.*flow);
  }else{
    vec2 tile=local*vec2(1.,.76);
    float radius=length(tile), angle=atan(tile.y,tile.x+.00001);
    float ripple=.5+.5*sin(45.*radius+sin(3.*angle-1.4*time*motion)-time*motion*2.);
    float facet=abs(fract(angle/6.28318*12.+.5)-.5);
    float luminous=exp(-32.*abs(radius-.44-.11*facet))+
      exp(-60.*abs(radius-.69))*(1.-smoothstep(.16,.42,facet));
    float reveal=mix(smoothstep(0.,3.,time),smoothstep(-.05,.05,time/3.-fract(angle/6.28318+1.)),motion);
    color=mix(.38*amber,pearl,ripple)*((.6+1.1*ripple)*(1.-smoothstep(.105,.15,radius))+reveal*luminous);
  }
  color*=1.+.32*red;
  float light=strength*fade;
  gl_FragColor=vec4(color,clamp(light,0.,1.));
}`;function da(){const e=w.useMemo(fa,[]),t=re(),o=yt(),s=w.useRef(null),i=w.useRef(!1),r=w.useRef(null),n=w.useMemo(()=>({origin:{value:la},target:{value:De},arrival:{value:ua},mirror:{value:new R(...ca)},time:{value:0},fade:{value:0},motion:{value:1},ignite:{value:0},red:{value:0},pulse:{value:0}}),[]);return w.useEffect(()=>()=>e.dispose(),[e]),oe(()=>{if(!s.current||!r.current||(s.current.visible=!i.current||t.kind==="altar",!s.current.visible))return;const c=r.current.uniforms;c.time.value=t.t,c.fade.value=t.kind==="altar"?t.light:0,c.motion.value=o?0:1,c.ignite.value=(o?.4:1)*Math.exp(-1.8*Math.abs(t.t-y.pathComplete)),c.pulse.value=o?0:Mt(t.t),c.red.value=Ue(t.t)}),a.jsx("mesh",{ref:s,name:"maya-mirror-star-path",geometry:e,frustumCulled:!1,renderOrder:2,onAfterRender:()=>{i.current=!0},children:a.jsx("shaderMaterial",{ref:r,uniforms:n,vertexShader:ma,fragmentShader:pa,side:Ce,forceSinglePass:!0,transparent:!0,blending:Pe,depthWrite:!1,toneMapped:!1})})}const Ie=H("#987445",.53,.42),qe=H("#447467",.72,.22),ft=bt("#e5ba73",.92),no=bt("#8cddc1",1.14);function ve(){const e=yt(),t=w.useRef(e);return w.useEffect(()=>{t.current=e},[e]),t}const io=[];for(const e of A(6))for(const t of A(23)){const o=W*(t+e*.5)/23,s=3.6-e*.14;io.push({at:[s*Math.sin(o),e*1.24+.58,s*Math.cos(o)],size:[.92,1.01,.18],turn:[0,o,0],color:e%2?"#aaa48d":"#b9b298"})}function ha({stone:e}){return a.jsxs("group",{position:te,children:[a.jsx(Q,{parts:io,material:e.damp}),A(6).map(t=>a.jsxs("group",{"position-y":t*1.24,children:[a.jsx("mesh",{"position-y":.6,material:t<2?e.damp:e.dry,receiveShadow:!0,castShadow:!0,children:a.jsx("cylinderGeometry",{args:[3.47-t*.14,3.67-t*.14,1.2,28]})}),a.jsx("mesh",{"position-y":1.16,material:e.dry,children:a.jsx("cylinderGeometry",{args:[3.58-t*.14,3.61-t*.14,.16,28]})})]},t)),A(10).map(t=>{const o=t*W/10;return a.jsxs("group",{position:[Math.cos(o)*2.37,8.81,Math.sin(o)*2.37],"rotation-y":-o,children:[a.jsx("mesh",{material:e.damp,castShadow:!0,children:a.jsx("boxGeometry",{args:[.68,2.95,.65]})}),a.jsx("mesh",{material:Ie,"position-y":1.3,children:a.jsx("boxGeometry",{args:[.83,.16,.9]})})]},t)}),a.jsx("mesh",{"position-y":10.42,material:e.dry,castShadow:!0,children:a.jsx("cylinderGeometry",{args:[3.18,3.36,.53,32]})}),a.jsx("mesh",{"position-y":10.77,material:qe,children:a.jsx("cylinderGeometry",{args:[2.74,3.1,.26,32]})}),a.jsx("mesh",{"position-y":11.66,material:Ie,children:a.jsx("cylinderGeometry",{args:[.26,.64,1.62,16]})})]})}function Je(){this.frustumCulled=!0}function xa({on:e}){const t=w.useRef(null),o=ve(),s=re();return oe(()=>{t.current&&(t.current.rotation.y=.22+(o.current?0:1.43*(e?1:s.aligned)))}),a.jsx("group",{position:te,children:a.jsxs("group",{ref:t,position:[0,13.04,0],"rotation-z":.35,children:[[0,.95].map((i,r)=>a.jsx("mesh",{frustumCulled:!1,onAfterRender:Je,rotation:[.45,i,.25],material:r?Ie:ft,children:a.jsx("torusGeometry",{args:[1.62+r*.25,.064,6,60]})},r)),a.jsx("mesh",{frustumCulled:!1,onAfterRender:Je,material:no,children:a.jsx("sphereGeometry",{args:[.29,16,12]})}),a.jsx("mesh",{frustumCulled:!1,onAfterRender:Je,position:[1.52,.53,0],material:ft,children:a.jsx("sphereGeometry",{args:[.18,12,8]})})]})})}function ga(){const e=[],t=[],o=[],s=[[0,.2,0],[.13,.29,0],[.31,.19,.035],[.49,.13,-.018],[.67,.066,.06],[.83,.008,.14]],i=["#f8903d","#ffba55","#ffd58b","#f7aa51","#ef863b","#d45d27"];for(const[n,[c,l,u]]of s.entries())for(const m of A(10)){const d=W*m/10;if(e.push(u+Math.cos(d)*l,c,Math.sin(d)*l*.79),new $(i[n]).multiplyScalar(1.65).toArray(t,t.length),n>0){const p=n*10+m,f=n*10+(m+1)%10;o.push(p-10,p,f-10,f-10,p,f)}}const r=new ge;return r.setIndex(o),r.setAttribute("position",new O(e,3)),r.setAttribute("color",new O(t,3)),r.computeVertexNormals(),r}function va(){const e=w.useMemo(ga,[]),t=w.useRef(null),o=ve(),s=w.useRef(0);return w.useEffect(()=>()=>e.dispose(),[e]),oe((i,r)=>{o.current||!t.current||(s.current+=r,t.current.children.forEach((n,c)=>{n.scale.y=1+.105*Math.sin(s.current*6.2+c*3)+.038*Math.sin(s.current*13+c),n.rotation.z=.065*Math.sin(s.current*3.6+c)}))}),a.jsx("group",{ref:t,children:kt.map(([i,r,n])=>a.jsx("mesh",{position:[i,r+2.08,n],geometry:e,children:a.jsx("meshBasicMaterial",{vertexColors:!0})},[i,n].join("/")))})}function ya(){return a.jsx(a.Fragment,{children:kt.map(([e,t,o])=>a.jsxs("group",{position:[e,t,o],children:[a.jsx("mesh",{"position-y":.18,material:qe,children:a.jsx("cylinderGeometry",{args:[.45,.58,.36,8]})}),a.jsx("mesh",{"position-y":1.04,material:Ie,children:a.jsx("cylinderGeometry",{args:[.17,.29,1.45,8]})}),a.jsx("mesh",{"position-y":1.89,material:qe,children:a.jsx("cylinderGeometry",{args:[.59,.19,.42,12]})})]},[e,o].join("/")))})}const co=`
const vec3 axis=normalize(vec3(${$e.join(",")}));
vec3 twist(vec3 d,float angle){
 return d*cos(angle)+cross(axis,d)*sin(angle)+axis*dot(axis,d)*(1.-cos(angle));
}
float lens(vec3 d,float open){
 return open*.94*smoothstep(.93,.995,dot(d,axis));
}
`,ba="varying vec3 ray, sight; void main(){ray=position;sight=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",ja=`
${Le}
${co}
uniform float night, engraving, red, motion, heat, turns, opening, pulse;
varying vec3 ray,sight;
void main(){
 vec3 viewDir=normalize(sight),d=normalize(ray);
 if(opening>0.)d=twist(d,-lens(viewDir,opening)*motion);
 float h=d.y;
 vec3 col=mix(vec3(.72,.50,.30),vec3(.095,.26,.28),smoothstep(-.09,.24,h));
 col=mix(col,vec3(.025,.071,.11),smoothstep(.22,.79,h));
 float s=max(0.,dot(d,normalize(vec3(-.48,.26,.86))));
 col+=vec3(.95,.55,.22)*pow(s,40.)*.52+vec3(1.,.77,.48)*smoothstep(.9993,.9997,s);
 col=mix(col,vec3(.012,.028,.065)+vec3(.045,.032,.03)*(1.-smoothstep(-.1,.32,h)),night);
 col+=engraving*celestial(red)*.055*exp(-3.*abs(h-.48));
 col=mix(col,vec3(.064,.008,.017)+vec3(.34,.033,.014)*pow(1.-clamp(h,0.,1.),1.6),red);
 col+=vec3(.74,.16,.019)*heat*(.16+.84*pow(1.-clamp(h,0.,1.),2.));
 // 천구에 새긴 창작 천문도. 광륜 안쪽의 계단꼴 장식은 문자가 아니다.
 if(engraving>0. && dot(viewDir,axis)>.92){
 vec3 east=normalize(cross(vec3(0.,1.,0.),axis));
 vec2 dial=vec2(dot(viewDir,east),dot(viewDir,cross(axis,east)));
 float r=length(dial),theta=atan(dial.y,dial.x+.00001);
 float az=theta/6.283185+.5;
 float outer=fract(az+turns*.018),inner=fract(az-turns*.029);
 float cell=abs(fract(outer*24.+.5)-.5);
 float stepR=.269+.006*floor(cell*5.);
 float cut=1.-smoothstep(.35,.46,cell);
 float track=exp(-330.*abs(r-.32))*(.45+.55*cut)+exp(-350.*abs(r-.305))*.46;
 float glyph=exp(-390.*abs(r-stepR))*cut;
 float ticks=(1.-smoothstep(.024,.07,cell))*smoothstep(.28,.286,r)*(1.-smoothstep(.306,.312,r));
 float tooth=abs(fract(inner*12.+.5)-.5);
 float crown=exp(-280.*abs(r-.214-.026*tooth))*(.4+.6*smoothstep(.035,.08,tooth));
 float drawn=mix(engraving,smoothstep(outer*.79,outer*.79+.2,engraving),motion);
 vec3 ink=celestial(red);
 float front=step(0.,dot(viewDir,axis));
 col+=front*drawn*ink*(.83*track+.7*glyph+ticks+crown+.15*exp(-65.*abs(r-.30)))*(.86+.34*pulse);
 float throat=.084*opening;
 float winding=theta*3.+r*46.-turns*1.25;
 float arms=pow(.5+.5*cos(winding),6.)*exp(-12.*abs(r-.135))*(1.-smoothstep(.16,.27,r));
 float halo=exp(-90.*abs(r-throat));
 col=mix(col,vec3(.014,.002,.012),front*opening*(1.-smoothstep(throat*.5,throat+.02,r)));
 col+=front*opening*ink*(arms*smoothstep(throat*.75,throat+.01,r)*.76+halo*(.92+.42*pulse));
 }
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function wa(){const t=new Uint8Array(4096);for(let s=0;s<64;s++)for(let i=0;i<64;i++){const r=(i+.5)*2/64-1,n=(s+.5)*2/64-1,c=r*r+n*n,l=.91*Math.exp(-13*c)+.09*Math.exp(-3.8*c);t[s*64+i]=Math.round(255*l*Math.max(0,1-c))}const o=new wo(t,64,64,Mo);return o.minFilter=o.magFilter=zo,o.needsUpdate=!0,o}const Ma=`
${co}
uniform float opening,motion;
uniform float night, time, pixelRatio;
attribute float magnitude;
varying float flux, warmth;
void main(){
  vec3 world=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;
  float bend=lens(normalize(world),opening)*motion;
  gl_Position=projectionMatrix*viewMatrix*vec4(twist(world,bend)+cameraPosition,1.);
  float medium=step(.64,magnitude), bright=step(.91,magnitude);
  float diameter=4.2+6.*medium+12.*bright+3.*magnitude;
  float peak=1.5+1.9*medium+2.8*bright;
  float twinkle=1.+night*.075*sin(time*(1.3+magnitude)+position.x);
  flux=mix(1.0+2.0*magnitude,peak*1.35,night)*twinkle;
  flux*=1.-opening*smoothstep(.994,.999,dot(normalize(world),axis));
  warmth=fract(position.y*.371);
  gl_PointSize=pixelRatio*mix(4.+8.*magnitude,diameter*1.18,night);
}`,za=`
${Le}
uniform float red, altarNight;
uniform sampler2D profile;
varying float flux, warmth;
void main(){
  float radiance=texture2D(profile,gl_PointCoord).r;
  vec3 hue=mix(vec3(.75,.88,1.),vec3(1.,.84,.63),warmth);
  hue=mix(hue,mix(celestial(red),vec3(1.),warmth*.5),altarNight);
  gl_FragColor=vec4(hue*radiance*flux,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function ka({on:e,low:t}){const o=w.useRef(null),s=w.useRef(null),i=ve(),r=w.useMemo(()=>{const x=[],g=[],M=[];for(const b of A(350)){const C=S(b+720);if(t&&b>=140&&C<.91)continue;const z=W*S(b+14),P=.16+S(b+420)*1.32,G=49+28*S(b+608);g.push(C),x.push(Math.cos(z)*G*Math.cos(P),G*Math.sin(P),Math.sin(z)*G*Math.cos(P))}for(const b of A(t?70:165))M.push((S(b+34)-.5)*44,.45+S(b+20)**2*7,3+S(b+240)*54);return{stars:x,magnitude:g,dust:M}},[t]),n=w.useRef(null),c=w.useMemo(()=>{const x=new Float32Array(39),g=new Float32Array(39);for(let M=0;M<13;M++){x.set([(M-6)*2.1-8,19+(6-M)*.55,45],M*3);const b=ia(M);g.set([b.x-x[M*3],b.y-x[M*3+1],b.z-x[M*3+2]],M*3)}return{coordinates:x,offsets:g,vertices:x.slice()}},[]),l=w.useRef(0),u=re(),m=w.useRef(-1),d=w.useRef(null),p=w.useRef(null),f=w.useMemo(wa,[]);w.useEffect(()=>()=>f.dispose(),[f]);const h=w.useMemo(()=>({profile:{value:f},altarNight:{value:0},night:{value:0},time:{value:0},pixelRatio:{value:1},red:{value:0},opening:{value:0},motion:{value:1}}),[f]),v=w.useRef(null),j=w.useMemo(()=>({night:{value:0},engraving:{value:0},red:{value:0},motion:{value:1},heat:{value:0},turns:{value:0},opening:{value:0},pulse:{value:0}}),[]);return oe(({gl:x},g)=>{if(!o.current||!s.current)return;i.current||(l.current+=g),o.current.position.set(Math.sin(l.current*.29)*.36,Math.sin(l.current*.52)*.23,Math.cos(l.current*.26)*.32);const M=u.light*(u.kind==="altar"?.98:.58);if(v.current){const z=v.current.uniforms,P=u.kind==="altar";z.night.value=M,z.heat.value=P?Ne(u.t):0,z.motion.value=i.current?0:1,z.engraving.value=P?T(u.t,y.pathComplete,y.reveal-.9)*u.fade:0,z.red.value=P?Ue(u.t)*u.fade:0,z.turns.value=P&&!i.current?Math.max(0,u.t-y.pathComplete):0,z.opening.value=P?T(u.t,y.pathComplete+1,y.reveal)*u.fade:0,z.pulse.value=i.current?0:Mt(u.t)}if(p.current){const{uniforms:z}=p.current;z.night.value=u.kind==="altar"?M*.9:M,z.time.value=l.current,z.altarNight.value=u.kind==="altar"?M:0,z.opening.value=v.current?.uniforms.opening.value??0,z.motion.value=i.current?0:1,z.red.value=v.current?.uniforms.red.value??0,z.pixelRatio.value=x.getPixelRatio()}d.current&&(d.current.size=(.22+.055*u.aligned)*(u.kind==="altar"?1-u.light:1),d.current.color.setRGB(1,.74,.43).multiplyScalar(1+2.4*u.aligned)),n.current&&(n.current.visible=u.kind!=="altar"||u.light<.85);const b=i.current||u.kind==="altar"?1:1-u.aligned;if(n.current&&b!==m.current){m.current=b;const z=n.current.geometry.attributes.position;for(let P=0;P<13;P++){const G=P*3,k=c.coordinates,_=c.offsets;z.setXYZ(P,k[G]+b*_[G],k[G+1]+b*_[G+1],k[G+2]+b*_[G+2])}z.needsUpdate=!0}const C=e?.3:.61*u.aligned;s.current.rotation.z=-.12+(i.current?0:C)}),a.jsxs(a.Fragment,{children:[a.jsx(da,{}),a.jsxs("mesh",{position:[0,0,32],renderOrder:-100,children:[a.jsx("sphereGeometry",{args:[91,48,24]}),a.jsx("shaderMaterial",{ref:v,uniforms:j,side:Ot,depthWrite:!1,vertexShader:ba,fragmentShader:ja})]}),a.jsxs("points",{ref:n,frustumCulled:!1,children:[a.jsx("bufferGeometry",{children:a.jsx("bufferAttribute",{attach:"attributes-position",args:[c.vertices,3]})}),a.jsx("pointsMaterial",{ref:d,size:.22,color:"#f5cf90",fog:!1,toneMapped:!1})]}),a.jsx("group",{position:[0,0,32],children:a.jsxs("points",{name:"maya-night-stars",children:[a.jsxs("bufferGeometry",{children:[a.jsx("float32BufferAttribute",{attach:"attributes-position",args:[r.stars,3]}),a.jsx("float32BufferAttribute",{attach:"attributes-magnitude",args:[r.magnitude,1]})]}),a.jsx("shaderMaterial",{ref:p,uniforms:h,vertexShader:Ma,fragmentShader:za,toneMapped:!1,transparent:!0,blending:Pe,depthWrite:!1})]})}),a.jsxs("group",{position:[te[0],13.04,te[2]],ref:s,children:[a.jsx("mesh",{rotation:[0,.24,-.21],material:qe,children:a.jsx("torusGeometry",{args:[11.4,.025,4,72,.97*Math.PI]})}),[.17,.61,1.16,1.77,2.33,2.75].map((x,g)=>a.jsx("mesh",{position:new R(11.4*Math.cos(x),11.4*Math.sin(x),0).applyEuler(Sa),material:g===2?ft:no,children:a.jsx("sphereGeometry",{args:[g===2?.38:.13,12,8]})},x))]}),a.jsxs("points",{ref:o,children:[a.jsx("bufferGeometry",{children:a.jsx("float32BufferAttribute",{attach:"attributes-position",args:[r.dust,3]})}),a.jsx("pointsMaterial",{size:.055,color:"#e5d59b",transparent:!0,opacity:.75,blending:Pe,depthWrite:!1})]})]})}const Sa=new jo(0,.24,-.21),he=H("#aa8248",.44,.59),mt=H("#514c42",.78,.26);function et({outer:e,inner:t,index:o,on:s,stone:i}){const r=w.useRef(null),n=s?[.61,-.87,1.22][o]:0,c=ve(),l=re(),u=w.useMemo(()=>({value:0}),[]),m=w.useMemo(()=>{const j=he.clone();return j.customProgramCacheKey=()=>"maya-inlay",j.onBeforeCompile=x=>{x.uniforms.uProgress=u,x.vertexShader=`varying float sector;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sector = fract(atan(instanceMatrix[3].x,instanceMatrix[3].y)/6.2831853+1.);`),x.fragmentShader=`uniform float uProgress; varying float sector;
`+x.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(.22,.92,.68)*smoothstep(sector,sector+.035,uProgress);`)},j},[u]);w.useEffect(()=>()=>m.dispose(),[m]),oe(()=>{const j=o===1?-1:1,x=le.smootherstep(l.t,0,D.peak)*j*W*(l.kind==="altar"?o+1:1),g=W/[23,15,9][o];r.current&&(r.current.rotation.z=c.current?n:n+x+g*l.aligned),u.value=s?1.04:le.smoothstep(l.t,D.build,D.peak)*l.fade*1.04});const d=[23,15,9][o],p=.64-o*.056,f=w.useMemo(()=>[[t+.07,-p/2],[e-.065,-p/2],[e,-p/2+.09],[e,p/2-.065],[e-.07,p/2],[t+.06,p/2],[t,p/2-.07],[t,-p/2+.08],[t+.07,-p/2]].map(([j,x])=>new So(j,x)),[t,e,p]),h=w.useMemo(()=>{const j=A(d).map(g=>{const M=new Ao(f,7,g*W/d+.007,W/d-.014),{uv:b,position:C,normal:z}=M.attributes;for(let P=0;P<C.count;P++){const G=C.getX(P),k=C.getY(P),_=C.getZ(P);Math.abs(z.getY(P))>.48?b.setXY(P,G*.35+g*.13,_*.54):b.setXY(P,Math.atan2(G,_)*e*.36,k*.53)}return M}),x=Po(j);return j.forEach(g=>g.dispose()),x},[f,d,e]);w.useEffect(()=>()=>h.dispose(),[h]);const v=w.useMemo(()=>{const j=[];for(const x of A(d)){const g=(x+.5)*W/d,M=(e+t)/2;for(const b of A(1+(x*7+o)%3)){const C=(b-1)*.123;j.push({at:[Math.sin(g)*M+Math.cos(g)*C,-Math.cos(g)*M+Math.sin(g)*C,-p/2-.026],size:[.069,(x+o)%4===0?.12:.31,.053],turn:[0,0,g],color:x%6===0?"#644a2b":"#decba1"})}}return j},[e,t,o,d,p]);return a.jsxs("group",{ref:r,"position-z":-o*.21,children:[a.jsx("mesh",{geometry:h,"rotation-x":-Math.PI/2,material:o===1?i.damp:i.dry,castShadow:!0,receiveShadow:!0}),a.jsx(Q,{parts:v,material:m}),o===0&&a.jsx(Q,{parts:uo,material:mt}),a.jsx("mesh",{"position-z":-p/2+.012,material:he,children:a.jsx("torusGeometry",{args:[t+.043,.039,6,96]})}),a.jsx("mesh",{"position-z":-p/2+.025,material:mt,children:a.jsx("torusGeometry",{args:[e-.073,.023,5,96]})})]})}const lo=[],uo=[];for(const e of A(24)){const t=W*e/24,o=(s,i)=>[Math.sin(t)*s,Math.cos(t)*s,i];lo.push({at:o(1.11,-.69),size:[e%2?.075:.12,e%2?.44:.67,.11],turn:[0,0,-t],color:e%2?"#c1b08a":"#e4c581"}),uo.push({at:o(4.08,-.35),size:[.24,.24,.065],turn:[0,0,.785-t],color:e%3?"#538776":"#ad9c77"})}function Aa({stone:e,on:t}){const o=re(),s=w.useMemo(()=>he.clone(),[]);return w.useEffect(()=>()=>s.dispose(),[s]),oe(()=>{s.emissive.setRGB(1,.57,.18).multiplyScalar(t?1.35:o.aligned*1.35)}),a.jsxs(a.Fragment,{children:[a.jsx(Q,{parts:ro,material:e.damp,cut:!0,shadow:!0}),a.jsxs("group",{position:[0,5.1,24],children:[a.jsx("mesh",{"position-z":.25,material:e.damp,"rotation-x":Math.PI/2,children:a.jsx("cylinderGeometry",{args:[4.34,4.42,.62,72]})}),a.jsx("mesh",{"position-z":.61,material:mt,children:a.jsx("torusGeometry",{args:[3.49,.085,5,64]})}),a.jsx("mesh",{"position-z":.61,material:he,children:a.jsx("torusGeometry",{args:[1.92,.07,5,56]})}),a.jsx("mesh",{"position-z":.59,material:e.dry,"rotation-x":Math.PI/2,children:a.jsx("cylinderGeometry",{args:[1.53,1.65,.34,20]})}),a.jsx("mesh",{"position-z":-.52,material:e.dry,"rotation-x":Math.PI/2,children:a.jsx("cylinderGeometry",{args:[1.48,1.56,.24,48]})}),a.jsx(Q,{parts:lo,material:he}),a.jsx("mesh",{"position-z":-.73,material:e.damp,"rotation-x":Math.PI/2,children:a.jsx("cylinderGeometry",{args:[.83,.93,.22,24]})}),a.jsx("mesh",{"position-z":-.89,material:he,children:a.jsx("torusGeometry",{args:[.7,.072,6,48]})}),a.jsx("mesh",{"position-z":-.84,material:e.dry,scale:[1,1,.47],children:a.jsx("icosahedronGeometry",{args:[.61,1]})}),a.jsx(et,{outer:4.35,inner:3.48,index:0,on:t,stone:e}),a.jsx(et,{outer:3.45,inner:2.56,index:1,on:t,stone:e}),a.jsx(et,{outer:2.52,inner:1.69,index:2,on:t,stone:e}),a.jsx("mesh",{material:s,"position-z":-.72,children:a.jsx("torusGeometry",{args:[1.66,.065,8,96]})})]}),a.jsx(lt,{position:[0,.77,22.49],rotationY:Math.PI,size:[2.92,.37],label:{background:"#292822",lines:[{text:"창작 문양 · 실제 마야 문자가 아님",size:22,color:"#e2d4ae"}]}}),a.jsx(lt,{position:[0,.3,22.28],rotationY:Math.PI,size:[1.75,.27],label:{background:"#302e27",lines:[{text:"달력 주기 전시 모형",size:20,color:"#dfcba2"}]}})]})}const Pa=new ko(1,1,1,32,1,!0);function Ca({start:e,end:t,width:o,alpha:s}){const i=re(),r=new R(...e),n=new R(...t),c=r.clone().sub(n),l=c.length(),u=new Ht().setFromUnitVectors(new R(0,1,0),c.normalize()),m=w.useMemo(()=>new Yt({uniforms:{strength:{value:s}},transparent:!0,depthWrite:!1,side:Ce,blending:Pe,vertexShader:"varying vec3 vLocal; varying vec3 vView; varying vec3 vNormal; void main(){vLocal=position; vec4 mv=modelViewMatrix*vec4(position,1.0);vView=-mv.xyz;vNormal=normalMatrix*normal;gl_Position=projectionMatrix*mv;}",fragmentShader:"varying vec3 vLocal; varying vec3 vView; varying vec3 vNormal; uniform float strength; void main(){float edge=pow(abs(dot(normalize(vNormal),normalize(vView))),1.8);float taper=smoothstep(-.5,-.15,vLocal.y)*(1.0-smoothstep(.24,.51,vLocal.y));gl_FragColor=vec4(vec3(.96,.71,.36),edge*taper*strength);}"}),[s]);return oe(()=>{const d=i.kind==="altar";let p=s+.095*i.aligned;d&&(p=s*(1-i.light)),m.uniforms.strength.value=p}),w.useEffect(()=>()=>m.dispose(),[m]),a.jsx("mesh",{geometry:Pa,material:m,position:r.lerp(n,.5),quaternion:u,scale:[o,l,o]})}function Ra({dry:e,damp:t}){return a.jsxs(a.Fragment,{children:[a.jsx(Q,{parts:J,material:t,shadow:!0}),a.jsx(Q,{parts:K,material:e,shadow:!0}),a.jsx(Q,{parts:ao,material:e}),a.jsx(Q,{parts:xe,material:H("#d5c894",.63,.15)})]})}function Fa(e){const t=document.createElement("canvas");t.width=384,t.height=512;const o=t.getContext("2d");o.fillStyle="#c6b995",o.fillRect(0,0,384,512);const s=o.createLinearGradient(0,0,384,0);s.addColorStop(e===1?0:1,"#a69775"),s.addColorStop(e===1?.13:.87,"#dacfad"),o.fillStyle=s,o.fillRect(0,0,384,512),o.strokeStyle="#aaa58f",o.lineWidth=.7;for(let r=23;r<369;r+=16)o.beginPath(),o.moveTo(r,51),o.lineTo(r,464),o.stroke();for(let r=55;r<467;r+=16)o.beginPath(),o.moveTo(22,r),o.lineTo(361,r),o.stroke();if(o.fillStyle="#484b40",o.font="bold 20px monospace",o.fillText(e===1?"A-01   /   07":"24 m   /   N",24,36),o.strokeStyle="#53594b",o.lineWidth=2.1,e===1){o.save(),o.translate(184,223),o.rotate(-.13);for(let r=0;r<6;r++)o.strokeRect(-137+r*14,-93+r*10,274-r*28,186-r*20);for(let r=0;r<14;r++)o.beginPath(),o.moveTo(-25,36+r*6),o.lineTo(25,36+r*6),o.stroke();o.restore()}else for(let r=0;r<14;r++){o.beginPath();for(let n=26;n<=355;n+=4){const c=128+r*12+Math.sin(n*.019+r*.11)*24+Math.sin(n*.047-r*.17)*9;n===26?o.moveTo(n,c):o.lineTo(n,c)}o.stroke()}o.lineWidth=3,o.strokeRect(25,394,108,8);for(let r=25;r<134;r+=36)o.fillRect(r,394,18,8);o.font="16px monospace",o.fillText("0       5 m",25,426),o.fillText(e===1?"A  /  16.0":"B  /  24.0",232,461);const i=new Co(t);return i.colorSpace=Xt,i.anisotropy=4,i}function fo({side:e}){const t=w.useMemo(()=>Fa(e),[e]);return w.useEffect(()=>()=>t.dispose(),[t]),a.jsxs("mesh",{position:[e*.265,.108,0],rotation:[-Math.PI/2,0,Math.PI],receiveShadow:!0,children:[a.jsx("planeGeometry",{args:[.512,.682]}),a.jsx("meshStandardMaterial",{map:t,roughness:.93})]})}const N=new Ro({color:"#c5b396",roughness:.83}),Y=H("#494940",.66,.46),fe=H("#c0a36c",.51,.47),Ga=H("#d1c6a5",.89),Bt=H("#694c35",.87),_a=H("#756f53",.96),pt=H("#dfd2a5",.92),Ta=bt("#ffc27a",3.7);function I({at:e,size:t,mat:o,turn:s}){return a.jsx("mesh",{position:e,scale:t,rotation:s,geometry:Zt,material:o,receiveShadow:!0,castShadow:!0})}function L({a:e,b:t,r:o,mat:s}){const i=new R(...t).sub(new R(...e)),r=i.length(),n=new R(...e).lerp(new R(...t),.5);return a.jsx("mesh",{position:n,quaternion:new Ht().setFromUnitVectors(new R(0,1,0),i.normalize()),material:s,castShadow:!0,children:a.jsx("cylinderGeometry",{args:[o,o,r,8]})})}function dt({at:e}){return a.jsxs("group",{position:e,children:[a.jsx("mesh",{"position-y":.065,material:Y,children:a.jsx("cylinderGeometry",{args:[.14,.19,.13,12]})}),a.jsx("mesh",{"position-y":.27,material:Ta,children:a.jsx("sphereGeometry",{args:[.113,12,10]})}),a.jsx("mesh",{"position-y":.45,material:Y,children:a.jsx("cylinderGeometry",{args:[.09,.18,.12,12]})}),a.jsx("mesh",{"position-y":.55,material:Y,children:a.jsx("torusGeometry",{args:[.1,.016,5,14]})}),[-.135,.135].map(t=>a.jsx(L,{a:[t*.78,.08,0],b:[t,.42,0],r:.017,mat:Y},t))]})}function Va(){return a.jsxs("group",{position:[3.36,0,13.86],"rotation-y":.38,children:[A(3).map(e=>a.jsxs("group",{"rotation-y":e*2*Math.PI/3,children:[[-.045,.045].map(t=>a.jsx(L,{a:[t,.54,.59],b:[t,1.56,.12],r:.035,mat:N},t)),a.jsx(L,{a:[0,.01,.82],b:[0,.82,.45],r:.024,mat:Y})]},e)),a.jsx("mesh",{"position-y":1.57,material:Y,children:a.jsx("cylinderGeometry",{args:[.16,.18,.12,12]})}),a.jsx(L,{a:[0,1.62,0],b:[0,1.85,0],r:.08,mat:fe}),a.jsx(L,{a:[-.21,1.82,0],b:[.27,1.87,0],r:.084,mat:Y}),a.jsx(L,{a:[-.23,1.82,0],b:[-.18,1.83,0],r:.097,mat:fe}),a.jsx(L,{a:[-.237,1.82,0],b:[-.232,1.82,0],r:.067,mat:H("#253e40",.16,.53)}),a.jsx(L,{a:[.269,1.87,0],b:[.281,1.87,0],r:.072,mat:H("#121d1b",.29,.36)}),a.jsx(L,{a:[.28,1.87,0],b:[.292,1.87,0],r:.046,mat:H("#243e42",.18,.53)}),a.jsx(L,{a:[0,1.73,-.13],b:[0,1.73,.13],r:.095,mat:fe}),A(10).map(e=>a.jsx(I,{at:[.085*Math.sin(e*.39),1.73+.085*Math.cos(e*.39),-.132],size:[.009,.022,.008],turn:[0,0,-e*.39],mat:Y},e)),a.jsx(L,{a:[.075,1.57,-.065],b:[.075,1.57,-.23],r:.025,mat:Y}),a.jsx(L,{a:[.075,1.57,-.23],b:[.075,1.57,-.26],r:.046,mat:fe})]})}function tt({at:e,angle:t=0}){return a.jsxs("group",{position:e,"rotation-y":t,children:[a.jsx(I,{at:[0,.09,0],size:[1.38,.16,.95],mat:N}),[-1,1].map(o=>a.jsxs("group",{children:[A(3).map(s=>a.jsxs("group",{children:[a.jsx(I,{at:[0,.21+s*.17,o*.47],size:[1.4,.154,.07],mat:N}),a.jsx(I,{at:[o*.67,.21+s*.17,0],size:[.07,.154,.92],mat:N})]},s)),[-.58,.58].map(s=>a.jsx(I,{at:[s,.38,o*.515],size:[.092,.73,.045],mat:Y},s))]},o)),A(32).map(o=>a.jsx(I,{at:[(S(o)-.5)*1.13,.48+S(o+4)*.075,(S(o+10)-.5)*.64],size:[.022,.023,.22+S(o+32)*.26],mat:fe,turn:[.1,S(o)*3,.4]},o))]})}const Ea=A(8).map(e=>({at:[(e%4-.95)*.32,1.31,-.3+Math.floor(e/4)*.31],size:[.18+S(e)*.08,.13,.19],turn:[.2,e,.14]}));function Ba({stone:e}){return a.jsxs("group",{children:[a.jsx(I,{at:[0,1.19,0],size:[1.58,.07,1.03],mat:N}),a.jsx(I,{at:[0,1.23,0],size:[1.48,.025,.95],mat:_a}),a.jsx(Q,{parts:Ea,material:e.damp,cut:!0}),A(5).map(t=>a.jsx(I,{at:[-.65+t*.33,1.265,0],size:[.032,.095,.94],mat:N},t)),[-.47,0,.47].map(t=>a.jsx(I,{at:[0,1.265,t],size:[1.54,.095,.025],mat:N},t))]})}function Ia({stone:e}){return a.jsxs("group",{position:[4.25,0,16.1],"rotation-y":-.13,children:[a.jsx(I,{at:[0,1.14,0],size:[3.45,.105,1.34],mat:N}),[-1.48,1.48].map(t=>a.jsxs("group",{children:[[-.52,.52].map(o=>a.jsx(I,{at:[t,.55,o],size:[.105,1.1,.12],mat:Y,turn:[0,0,t*.035]},o)),a.jsx(I,{at:[t,.22,0],size:[.09,.09,1.14],mat:N})]},t)),a.jsx(I,{at:[0,.32,.49],size:[3.08,.09,.07],mat:N}),a.jsx(I,{at:[.62,.39,.02],size:[1.6,.06,.93],mat:N}),a.jsxs("group",{position:[.63,.44,.04],"rotation-y":.09,children:[a.jsx(I,{at:[0,.23,0],size:[1.25,.43,.73],mat:H("#242822",.95)}),a.jsx(I,{at:[0,.46,0],size:[1.29,.075,.77],mat:Bt}),[-.43,.43].map(t=>a.jsx(I,{at:[t,.26,-.37],size:[.065,.42,.029],mat:Y},t)),a.jsx(I,{at:[0,.31,-.382],size:[.25,.045,.036],mat:fe})]}),a.jsx("group",{position:[.64,.005,.055],"rotation-y":.08,children:a.jsx(Ba,{stone:e})}),a.jsxs("group",{position:[-.91,1.21,-.17],"rotation-y":-.19,children:[a.jsx(I,{at:[0,0,0],size:[1.12,.06,.76],mat:Bt}),[-1,1].map(t=>a.jsxs("group",{"rotation-z":-t*.075,children:[a.jsx(I,{at:[t*.265,.074,0],size:[.52,.065,.69],mat:Ga}),a.jsx(fo,{side:t})]},t))]}),a.jsx(L,{a:[-.56,1.24,.43],b:[-1.02,1.24,.47],r:.026,mat:N}),a.jsx(I,{at:[-1.09,1.245,.48],size:[.14,.06,.09],mat:fe}),a.jsx(dt,{at:[-1.49,1.2,.14]})]})}function qa(){return a.jsxs("group",{position:[-7.02,0,16.65],children:[A(5).map(e=>a.jsxs("group",{children:[a.jsx(L,{a:[-2.65,.28,e*.87],b:[-.15,.28,e*.87],r:.009,mat:pt}),a.jsx(L,{a:[-2.64,0,e*.87],b:[-2.64,.48,e*.87],r:.033,mat:N}),a.jsx(L,{a:[-.15,0,e*.87],b:[-.15,.47,e*.87],r:.033,mat:N})]},e)),A(4).map(e=>a.jsx(L,{a:[-2.65+e*.83,.29,0],b:[-2.65+e*.83,.29,3.49],r:.009,mat:pt},e))]})}function Ua(){const e=H("#343932",.98);return a.jsxs("group",{position:[8.17,0,16.4],children:[[-1.38,1.38].map(t=>a.jsxs("group",{children:[a.jsx(L,{a:[t,0,-1],b:[t,2.1,-.92],r:.035,mat:Y}),a.jsx(L,{a:[t,0,1.23],b:[t,2.89,1.15],r:.035,mat:Y}),a.jsx(L,{a:[t,2.13,-.93],b:[t,2.89,1.15],r:.026,mat:Y})]},t)),A(13).map(t=>{const o=Math.cos(t*.67)*.06;return a.jsx(I,{at:[-1.32+t*.22,2.48+o,.12],size:[.234,.032,2.29],turn:[-.35,0,Math.sin(t*.67)*-.16],mat:e},t)}),a.jsx(I,{at:[0,1.72,1.12],size:[2.83,2.18,.036],turn:[.07,0,0],mat:H("#20251e",.97)}),a.jsx(L,{a:[-1.38,2.12,-.92],b:[-1.75,.04,-1.72],r:.012,mat:pt})]})}function La({stone:e}){const t=Kt(to);return w.useLayoutEffect(()=>{t.colorSpace=Xt,t.anisotropy=4,N.map=t,N.needsUpdate=!0},[t]),a.jsxs(a.Fragment,{children:[a.jsx(Ia,{stone:e}),a.jsx(Va,{}),a.jsx(qa,{}),a.jsx(Ua,{}),a.jsxs("group",{position:[7.95,1.67,17.26],"rotation-x":-.1,children:[a.jsx(I,{at:[0,0,0],size:[1.93,1.23,.08],mat:N}),a.jsx("group",{position:[0,0,-.05],rotation:[Math.PI/2,0,Math.PI],scale:[2.9,1,1.45],children:a.jsx(fo,{side:1})})]}),a.jsx(tt,{at:[7.8,0,15.43],angle:.15}),a.jsx(tt,{at:[8.8,0,16.68],angle:-.17}),a.jsx(tt,{at:[-8.5,0,21.5],angle:-.34}),a.jsx(dt,{at:[-7.56,.05,17.1]}),a.jsx(dt,{at:[-4.12,1.32,21.8]}),a.jsx(I,{at:[-4.17,.61,22],size:[1.18,1.22,1.06],mat:e.damp}),a.jsx(I,{at:[-4.17,1.26,22],size:[1.32,.13,1.11],mat:Y}),a.jsxs("group",{position:[11,0,20.7],"rotation-x":.19,"rotation-z":-.12,children:[[-.39,.39].map(o=>a.jsx(I,{at:[o,3,0],size:[.09,6,.14],mat:N},o)),A(13).map(o=>a.jsx(I,{at:[0,.33+o*.42,0],size:[.8,.085,.115],mat:N},o))]})]})}function Na({on:e}){const t=re(),o=w.useRef(null),s=w.useRef(!1),i=w.useRef(!1),r=w.useMemo(()=>{const n=Yo({width:300,height:192,background:"#302d24",lineGap:1,lines:["12.19.19.17.19","13.0.0.0.0","13.0.0.0.1","0.0.0.0.1"].map(c=>({text:c,size:24,mono:!0}))});return n.repeat.y=1/4,n},[]);return w.useEffect(()=>()=>r.dispose(),[r]),oe(()=>{let n=t.t>=D.peak||e?1:0;if(t.kind==="altar"?(i.current=t.t>=y.recover,n=i.current?3:t.t>=y.pathComplete?1:0):t.kind==="cycle"?(i.current=!1,t.t>=D.release&&(n=2)):i.current&&(n=3),r.offset.y=(3-n)/4,o.current){const c=(t.kind==="altar"?t.t>=y.pathComplete:t.t>=D.peak)&&t.fade>.12;o.current.visible=!s.current||c,o.current.scale.setScalar(c?1:0)}}),a.jsxs(a.Fragment,{children:[a.jsx(L,{a:[-3.97,1.31,22],b:[-3.97,1.67,22+(e?.16:-.16)],r:.045,mat:fe}),a.jsx(lt,{position:[4.16,1.07,15.38],rotationY:Math.PI-.13,size:[1.19,.19],label:{background:"#302b22",lines:[{text:"A-01 · 마지막 달력",size:15,color:"#e2d3ab"}]}}),a.jsxs("mesh",{position:[-4.17,1.05,21.45],"rotation-y":Math.PI,children:[a.jsx("planeGeometry",{args:[1,.23]}),a.jsx("meshBasicMaterial",{map:r,toneMapped:!1})]}),a.jsx("group",{ref:o,visible:!1,children:a.jsxs("mesh",{frustumCulled:!1,onAfterRender:()=>{s.current=!0},position:[-5.3,5.1,27.76],"rotation-y":Math.PI,children:[a.jsx("planeGeometry",{args:[2.17,.39]}),a.jsx("meshBasicMaterial",{map:r,toneMapped:!1})]})})]})}function St(){const e=[],t=[],o=[],s=[],i=new $;return{vertex(r,n,c,l,u){const m=n*Math.cos(r)-c*Math.sin(r),d=n*Math.sin(r)+c*Math.cos(r);return e.push(m,l,d),o.push(m*.38,d*.38),i.set(u).toArray(t,t.length),e.length/3-1},face(r,n,c){s.push(r,n,c)},finish(){const r=new ge;return r.setAttribute("position",new O(e,3)),r.setAttribute("color",new O(t,3)),r.setAttribute("uv",new O(o,2)),r.setIndex(s),r.computeVertexNormals(),r.computeBoundingSphere(),r}}}function $a(){const e=St();for(const t of A(6)){const o=t*2.4,s=.84+.65*S(t+1),i=.48+.63*S(t+7),r=s*(.12+S(t+4)*.07),n=e.vertex(o,.045,0,.012,"#294b35"),c=(d,p,f,h)=>[e.vertex(o,s*d,h-p,f-p*.46,"#496f4c"),e.vertex(o,s*d,h,f,"#769763"),e.vertex(o,s*d,h+p,f-p*.38,"#426c49")],l=c(.34,r*.72,i*.71,0),u=c(.72,r,i,r*.14),m=e.vertex(o,s,r*.53,i*(.61+.32*S(t+9)),"#608356");e.face(n,l[0],l[1]),e.face(n,l[1],l[2]);for(const d of[0,1])e.face(l[d],u[d],l[d+1]),e.face(l[d+1],u[d],u[d+1]);e.face(u[0],m,u[1]),e.face(u[1],m,u[2])}return e.finish()}function Da(){const e=St();for(const t of A(4)){const o=t*2.4,s=1.18+S(t)*.48,i=.52+S(t+6)*.27,r=c=>i*(Math.sin(c*2.7)*.8+c*.46);let n=[e.vertex(o,0,-.017,.02,"#344832"),e.vertex(o,0,.017,.02,"#3c5136")];for(const c of A(4)){const l=(c+1)/4,u=r(l),m=c===3?.002:.025,d=[e.vertex(o,s*l,-m,u,"#577749"),e.vertex(o,s*l,m,u,"#71935c")];if(e.face(n[0],d[0],n[1]),e.face(n[1],d[0],d[1]),c<3)for(const p of[-1,1]){const f=s*(.37-l*.23),h=d[p<0?0:1],v=e.vertex(o,s*(l+.045),f*.53*p,u+.035,"#547c4e"),j=e.vertex(o,s*(l+.17),f*p,u-.11,"#759565"),x=e.vertex(o,s*(l+.15),f*.46*p,u+.025,"#64895a");e.face(h,v,j),e.face(h,j,x)}n=d}}return e.finish()}function Wa(){const e=St();for(const t of A(4)){const o=t*1.59+.26*S(t),s=1.5+S(t+2)*.87,i=e.vertex(o,.62,.03,.81+S(t)*.27,"#b7a58a"),r=e.vertex(o,.62,-.43,-.23,"#797b65"),n=e.vertex(o,.66,.39,-.23,"#8f9176"),c=e.vertex(o,s*.62,.12,.28+S(t)*.11,"#9c946f"),l=e.vertex(o,s,.27,-.22,"#82866a");e.face(i,r,c),e.face(i,c,n),e.face(c,r,l),e.face(c,l,n)}return e.finish()}const ue=[-124,-82,-58,-48,...A(45).map(e=>-44+e*2),48,58,82,124],Se=[-92,-50,-26,-16,...A(45).map(e=>-12+e*2),80,90,114,156];function de(e,t){return Math.max(Math.abs(e)-24,Math.abs(t-32)-32)}function mo(e,t){return .5+.22*Math.sin(e*.26+Math.sin(t*.22))+.19*Math.cos(t*.34-e*.09)+.09*Math.sin(e*.61+t*.29)}function ze(e,t){return-.18+Math.max(0,Math.min(1,de(e,t)/6))*(1.2+1.14*Math.sin(e*.14+t*.06)+.83*Math.cos(t*.17-e*.04)-.75*mo(e,t))}function ht(e,t){const o=ue.findIndex(p=>p>e)-1,s=Se.findIndex(p=>p>t)-1,i=ue[o],r=ue[o+1],n=Se[s],c=Se[s+1],l=(e-i)/(r-i),u=(t-n)/(c-n),m=ze(i,n),d=ze(r,c);return l>u?m*(1-l)+ze(r,n)*(l-u)+d*u:m*(1-u)+ze(i,c)*(u-l)+d*l}function Oa(){const e=[],t=[],o=[],s=[],i=new $,r=new $("#796245"),n=new $("#648447"),c=new $("#494939");for(const[u,m]of Se.entries())for(const[d,p]of ue.entries()){e.push(p,ze(p,m),m),t.push(p*.17,m*.17);const f=mo(p,m);if(i.copy(r).lerp(n,Math.min(1,Math.max(0,(f-.24)*2.3))).lerp(c,Math.max(0,f-.63)*2.65).multiplyScalar(.85+S(d+u*57)*.3).toArray(s,s.length),d===0||u===0||ue[d-1]>=-24&&p<=24&&Se[u-1]>=0&&m<=64)continue;const h=u*ue.length+d,v=h-ue.length-1;o.push(v,h,h-ue.length,v,h-1,h)}const l=new ge;return l.setIndex(o),l.setAttribute("position",new O(e,3)),l.setAttribute("uv",new O(t,2)),l.setAttribute("color",new O(s,3)),l.computeVertexNormals(),l}function Ha(e,t){const o=[],s=[],i=[],r=[];function n(c,l,u,m){for(const d of A(m)){const p=u+d*61,f=W*S(p+13),h=d===0?0:.7+S(p+31)*2.8,v=c+h*Math.cos(f),j=l+h*Math.sin(f);if(de(v,j)<1.25)continue;const x=S(p+21)<.4,g=Math.min((d===0?1.42:.84)+S(p+7)*.87,(de(v,j)-.5)/1.75);(x?r:i).push({x:v,z:j,scale:[g,g*(.85+S(p+5)*.39),g],color:S(p+9)>.56?"#d2dfb7":"#aac9a2"})}}e.forEach(({x:c,z:l,radius:u},m)=>{if(de(c,l)<.6)return;const d=Math.min(u,(de(c,l)-.45)/2.45);if(o.push({x:c,z:l,scale:[d,u,d],color:"#a29a7c"}),m%5===0){const p=c+1.4,f=l+.8;de(p,f)>1&&s.push({x:p,z:f,scale:[.59,.33,.46],color:"#4d5041"})}m%(t?4:2)===0&&n(c+1.7,l-1.3,13*m,t?2:3)});for(const c of[-1,1])for(const l of[!1,!0]){const u=l?24:32,m=Math.ceil(2*u/(t?6:3.7));for(const d of A(m)){const p=800+d*37+(l?211:0)+c*29,f=-u+(d+.18+.64*S(p))*2*u/m,h=1.8+S(p+9)**2*4.8;n(l?f:c*(24+h),32+(l?c*(32+h):f),p,t?3:4)}}return{roots:o,rocks:s,leaves:i,ferns:r}}function Ve({patches:e,geometry:t,map:o,vertexColors:s=!1}){const i=w.useRef(null);return w.useLayoutEffect(()=>{const r=i.current,n=new xt,c=new $;e.forEach(({x:l,z:u,scale:m,color:d},p)=>{n.position.set(l,ht(l,u)-.06,u),n.scale.set(...m),n.rotation.y=S(p)*W,n.updateMatrix(),r.setMatrixAt(p,n.matrix),r.setColorAt(p,c.set(d))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere()},[e]),a.jsx("instancedMesh",{ref:i,args:[t,void 0,e.length],matrixAutoUpdate:!1,children:a.jsx("meshStandardMaterial",{map:o,vertexColors:s,roughness:1,side:Ce})})}function Ya({roots:e,low:t,map:o}){const s=w.useMemo(()=>({ground:Oa(),roots:Wa(),rock:new gt(1,0),leaves:$a(),ferns:Da()}),[]),i=w.useMemo(()=>Ha(e,t),[e,t]);return w.useEffect(()=>()=>Object.values(s).forEach(r=>r.dispose()),[s]),a.jsxs("group",{name:"maya-forest-floor",matrixAutoUpdate:!1,children:[a.jsx("mesh",{geometry:s.ground,receiveShadow:!0,matrixAutoUpdate:!1,children:a.jsx("meshStandardMaterial",{map:o,vertexColors:!0,roughness:1})}),a.jsx(Ve,{geometry:s.roots,patches:i.roots,map:o,vertexColors:!0}),a.jsx(Ve,{geometry:s.rock,patches:i.rocks}),a.jsx(Ve,{geometry:s.leaves,patches:i.leaves,vertexColors:!0}),a.jsx(Ve,{geometry:s.ferns,patches:i.ferns,vertexColors:!0})]})}function Xa(e){const t=[],o=[],s=[],i=[],r=new $;function n(f,h,v,j,x){return o.push(f,h,v),r.set(j).multiplyScalar(x).toArray(s,s.length),o.length/3-1}function c(f,h,v,j,x){const g=h.clone().sub(f).normalize(),M=new R(0,0,1).cross(g).normalize(),b=M.clone().cross(g),C=o.length/3;for(const[z,P]of[[f,v],[h,j]])for(const G of A(7)){const k=G*W/7,_=z.clone().addScaledVector(M,P*Math.cos(k)).addScaledVector(b,P*Math.sin(k));n(_.x,_.y,_.z,x,.74+S(G)*.33)}for(const z of A(7)){const P=(z+1)%7;i.push(C+z,C+P+7,C+P,C+z,C+z+7,C+P+7)}}function l(f,h,v,j,x,g,M,b){const C=o.length/3,z=Math.cos(h),P=Math.sin(h);for(const G of A(9)){const k=G/8,_=Math.sin(k*Math.PI),E=v*k,V=f.x+z*E,X=f.z+P*E,q=f.y+x*_+g*k;for(const F of[-1,0,1]){const U=G>2&&(G+b+F)%4===0?.5:1,ae=F*j*Math.pow(_,.72)*U;n(V-P*ae,q-Math.abs(ae)*.55,X+z*ae,M,F===0?1.24:F<0?.69:.92)}if(G>0)for(const F of[0,1]){const U=C+G*3+F;i.push(U-3,U,U-2,U-2,U,U+1)}}}const u=["#386846","#527649","#305f4e","#648757","#3e7554"];for(const f of A(e?46:78)){const h=f*W/(e?46:78),v=2+S(f)*13,j=Math.cos(h)*(27+v),x=32+Math.sin(h)*(37+v),g=6+S(f+70)*14;t.push({x:j,z:x,radius:.42+g*.022});const M=new R(j,ht(j,x)-.3,x),b=new R(j+.55,g*.48,x-.5),C=new R(j+Math.sin(f)*1.8,g,x+.6);c(M,b,.42+g*.022,.36,"#595942"),c(b,C,.37,.18,"#716b50");for(const z of A(10)){const P=f+z*2.39996;l(C,P,3.7+S(f+z)*3.4,.64+S(z)*.58,1.3+S(z)*1.2,-1.5+S(f+z)*1.3,u[(f+z)%5],f+z)}}function m(f,h,v,j){const x=o.length/3,g=16;for(const M of A(5))for(const b of A(g)){const C=b*W/g+M*.16,z=(M/4-.5)*Math.PI,P=Math.cos(z)*h*(.76+S(b*7+M+j)*.41);n(f.x+Math.cos(C)*P,f.y+Math.sin(z)*h*.48+S(b*5+M+j)*.93,f.z+Math.sin(C)*P,v,.65+M*.1+S(b)*.1)}for(const M of A(4))for(const b of A(g)){const C=x+M*g+b,z=x+M*g+(b+1)%g;i.push(C,C+g,z,z,C+g,z+g)}}function d(f,h,v,j){const x=e?15:32;for(const g of A(x)){const M=W*S(v+g*3),b=S(v+g+18)*1.5-.47,C=h*Math.cos(b),z=f.x+Math.cos(M)*C,P=f.y+Math.sin(b)*h*.48,G=f.z+Math.sin(M)*C;for(const k of[-1,1]){const _=M+k*.74,E=Math.cos(_),V=Math.sin(_),X=.63+S(v+g)*.59,q=o.length/3;n(z,P,G,j,.88),n(z+E*.42-V*.22,P+.29,G+V*.42+E*.22,j,1.11),n(z+E*X,P+.18,G+V*X,j,1.32),n(z+E*.47+V*.22,P+.25,G+V*.47-E*.22,j,.93),i.push(q,q+1,q+2,q,q+2,q+3)}}}for(const f of A(e?44:85)){const h=f*2.39996,v=S(f+61),j=Math.cos(h)*(29+v*13),x=32+Math.sin(h)*(38+v*15),g=5+S(f+58)*13,M=new R(j,g*.67,x);t.push({x:j-.42,z:x+.5,radius:.97}),c(new R(j-.42,ht(j-.42,x+.5)-.3,x+.5),M,.97,.53,"#4e5241");for(const b of A(4)){const C=b*2.4+f,z=2+S(f+b)*2.6,P=new R(j+Math.cos(C)*z,g+b*.15,x+Math.sin(C)*z);c(M,P,.36,.12,"#4b5140");const G=3.1+S(f*4+b)*2.9;m(P,G,u[(f+b)%5],f*3+b),d(P,G,f*37+b,u[(f+b+2)%5])}}for(const f of A(2)){const h=o.length/3,v=96;for(const j of A(3))for(const x of A(v)){const g=x*W/v,M=7+5*Math.sin(3*g+.7*f)+3*Math.cos(7*g)+S(x)*1.8+f*8,b=(f?70:52)+j*4;n(Math.cos(g)*b,j===0?-1:M*(j===1?.49:1),32+Math.sin(g)*b*1.08,f?"#657b78":"#465f51",.78+j*.1)}for(const j of A(2))for(const x of A(v)){const g=h+j*v+x,M=h+j*v+(x+1)%v;i.push(g,M,g+v,M,M+v,g+v)}}for(const f of A(e?28:52)){const h=(f%2?1:-1)*(8.2+S(f+47)*12),v=3+S(f+83)*56,j=.81+S(f)*.98;if(!(v>34&&v<59&&Math.abs(h)<15))for(const x of A(6)){const g=f+x*2.4,M=Math.cos(g),b=Math.sin(g);let C=o.length/3;n(h-b*.018,.06,v+M*.018,"#73784c",1),n(h+b*.018,.06,v-M*.018,"#63714b",1);for(const z of A(7)){const P=(z+1)/8,G=h+M*P*j,k=v+b*P*j,_=(.22+.56*Math.sin(P*Math.PI)+P*.26)*j,E=o.length/3;n(G-b*.018,_,k+M*.018,"#73815a",1),n(G+b*.018,_,k-M*.018,"#63714b",1),i.push(C,C+1,E,E,C+1,E+1),C=E;const V=(1-P*.86)*j*.36;for(const X of[-1,1]){const q=o.length/3,F=G-b*V*X+M*.17,U=k+M*V*X+b*.17;n(G,_,k,"#547146",1),n(G+M*.11,_+.07,k+b*.11,"#699458",1),n(F,_+.02,U,"#7b9c61",1),n(G+M*.14,_-.015,k+b*.14,"#3f6844",1),i.push(q,q+1,q+2,q+1,q+3,q+2)}}}}for(const f of A(e?75:150)){const h=(f%2?1:-1)*(17+S(f)*6.3),v=2+S(f+77)*60,j=new R(h,0,v),x=.6+S(f+91)*1.6;for(const g of A(8))l(j,g*2.4+f,x*(.8+S(g)),x*.16,x*.6,x*.38,u[(f+g)%5],g)}for(const f of[-1,1])for(const h of[7,22,33,60]){const v=f*(h===33?12:11);for(const j of A(7)){let x=new R(v+Math.sin(j)*.65,4.7,h+.4*Math.cos(j));for(const g of A(7)){const M=new R(v+Math.sin(j+g*.58)*.81,Math.max(.07,4.7-(g+1)*.86),h+Math.cos(j+g*.67)*(.72+Math.max(0,g-3)*.55));c(x,M,.07+.017*g,.071+.014*g,"#5c6142"),x=M}}}const p=new ge;return p.setAttribute("position",new O(o,3)),p.setAttribute("color",new O(s,3)),p.setIndex(i),p.computeVertexNormals(),p.computeBoundingSphere(),{geometry:p,roots:t}}function Ka({low:e,map:t}){const{geometry:o,roots:s}=w.useMemo(()=>Xa(e),[e]);return w.useEffect(()=>()=>o.dispose(),[o]),a.jsxs(a.Fragment,{children:[a.jsx(Ya,{roots:s,low:e,map:t}),a.jsx("mesh",{geometry:o,receiveShadow:!0,name:"maya-rainforest",children:a.jsx("meshStandardMaterial",{vertexColors:!0,side:Ce,roughness:.89})})]})}function Ae(e,t){const o=new Fo;for(const[s,i]of Object.entries(e.attributes))o.setAttribute(s,i);return o.setIndex(e.index),o.setAttribute("owner",new ct(new Float32Array(t),1)),o.instanceCount=t.length,o}const Ee=e=>{const t=Math.sin(e*137.71+7.1)*43758.545;return t-Math.floor(t)};function Za(){const e=new gt(1,8),t=e.attributes.position,o=[],s=new R,i=Array.from({length:23},(u,m)=>{const d=2*Ee(m+100)-1,p=Ee(m+50)*2*Math.PI,f=Math.sqrt(1-d*d);return{center:new R(f*Math.cos(p),d,f*Math.sin(p)),size:.19+.26*Ee(m)}});for(let u=0;u<t.count;u++){s.fromBufferAttribute(t,u).normalize();const{x:m,y:d,z:p}=s,f=Math.sin(9*m+2*Math.cos(4*p))*Math.sin(6*d-3*p);let h=1+.11*Math.sin(3*m+4*p)+.08*Math.cos(5*d-3*p)+.045*f,v=0;for(const{center:x,size:g}of i){const M=s.distanceTo(x)/g;if(M>1.3)continue;const b=Math.max(0,1-M*M);h+=.055*Math.exp(-30*(M-1)**2)-.18*b,v=Math.max(v,b)}t.setXYZ(u,m*h*1.13,d*h*.89,p*h);const j=.46+.25*f+.12*Math.cos(17*m-13*p)-.28*v;o.push(j,v,.5+.5*f)}e.computeVertexNormals();const r=e.attributes.normal,n=new Map,c=[],l=new R;for(let u=0;u<t.count;u++){s.fromBufferAttribute(t,u).multiplyScalar(1e4).round();const m=[s.x,s.y,s.z].join(",");c.push(m),n.has(m)||n.set(m,new R),n.get(m).add(l.fromBufferAttribute(r,u))}for(let u=0;u<t.count;u++)l.fromBufferAttribute(r,u).lerp(n.get(c[u]).normalize(),.72).normalize(),r.setXYZ(u,l.x,l.y,l.z);return e.setAttribute("color",new O(o,3)),Ae(e,[0,1,2])}function It(e){const t=[],o=[],s=[],i=[];for(const n of e){const c=t.length/3,l=48,u=n===1?6:n===4?8:16;for(let m=0;m<=u;m++)for(let d=0;d<=l;d++){const p=d/l,f=m/u,h=p*2*Math.PI;if(t.push(Math.cos(h),f,Math.sin(h)),o.push(p,f),s.push(n),m&&d){const v=c+m*(l+1)+d;i.push(v-l-2,v-l-1,v,v-l-2,v,v-1)}}}const r=new ge;return r.setAttribute("position",new O(t,3)),r.setAttribute("uv",new O(o,2)),r.setAttribute("kind",new O(s,1)),r.setIndex(i),Ae(r,[0,1,2])}function Qa(){const e=()=>Ae(new Te(1,1,36,1),[0,1,2]);function t(s,i,r){const n=Ae(s,Array.from({length:i},(c,l)=>l%3));return n.setAttribute("seed",new ct(Float32Array.from({length:i*3},(c,l)=>Ee(l+r)),3)),n}const o=t(new Te,144,151);return o.setAttribute("offset",new ct(Float32Array.from({length:144},(s,i)=>(Math.floor(i/3)+.5)/48),1)),{stone:Za(),smoke:o,flame:e(),bow:Ae(new Te,[0,1,2]),shards:t(new gt(1,0),54,300),sparks:t(new Te,240,763),burst:It([2,0,3]),wave:It([1,4])}}const Re=`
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
`,Fe=`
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
`,ye=`
  #include <colorspace_fragment>
}`,Ja=Re+`
varying float atmosphere;
varying vec3 local, grain, normalWorld, towardEye, velocity;
void main(){
  int i=int(owner);
  float a=.19*time*motion+.7*owner, b=a*.48;
  mat3 spin=mat3(cos(a),0.,sin(a),0.,1.,0.,-sin(a),0.,cos(a))
           *mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b));
  vec3 p=center[i]+spin*position*radius[i];
  atmosphere=smoothstep(90.,710.,distance(cameraPosition,center[i]));
  local=position; normalWorld=spin*normal; grain=color;
  towardEye=cameraPosition-p; velocity=axis[i];
  proximity=(1.-smoothstep(32.,180.,length(towardEye)))*detail;
  alpha=flight[i];
  gl_Position=project(p);
}`,es=`
varying float atmosphere;
varying vec3 local, grain, normalWorld, towardEye, velocity;
varying float alpha, proximity;
`+Fe+`
void main(){
  vec3 n=normalize(normalWorld), eye=normalize(towardEye);
  float strata=noise3(local*4.)+.33*noise3(local*11.);
  float grit=noise3(local*27.);
  float fissure=abs(strata-.61);
  float cracks=1.-smoothstep(.012,.065,fissure);
  float pores=0.;
  if(proximity>.12){
    pores=noise3(local*96.+grit*2.);
    cracks+=.30*(1.-smoothstep(.007,.06,abs(grit+.16*pores-.61)))*smoothstep(.10,.64,strata);
  }
  float heat=smoothstep(.13,1.,dot(n,velocity)+.95*(strata-.63)-.72*grain.y+.23*(grit-.5)*proximity);
  float rim=pow(max(0.,1.-abs(dot(eye,n))),2.8);
  vec3 crust=vec3(.064,.038,.03)*(.18+.92*grain.x+1.1*grit*proximity);
  vec3 magma=mix(vec3(.62,.046,.004), vec3(2.3,.49,.034), smoothstep(.15,.8,heat));
  magma=mix(magma,vec3(3.5,2.55,1.4),smoothstep(.80,1.,heat)*(.44+.56*strata));
  vec3 col=mix(crust,magma,heat)+vec3(.96,.20,.016)*cracks*proximity*(.15+.7*heat)
    +vec3(1.4,.37,.06)*rim*(.25+.75*heat);
  col*=1.+proximity*(.58*(pores-.5)-.32*smoothstep(.54,.84,grit));
  col+=proximity*cracks*vec3(1.55,.59,.13);
  vec3 haze=mix(vec3(.13,.068,.081),vec3(.68,.18,.076),.48+.4*rim);
  gl_FragColor=vec4(mix(col,haze,atmosphere),alpha);
`+ye,po=Re+`
uniform float station[3], fireEnd[3], ashEnd[3], ash[3];
uniform vec3 launch[3], bendA[3], bendB[3], landing[3];
vec3 orbit(int i,float t){
  if(t<0.)return launch[i]+3.*t*(bendA[i]-launch[i]);
  return mix(mix(mix(launch[i],bendA[i],t),mix(bendA[i],bendB[i],t),t),
             mix(mix(bendA[i],bendB[i],t),mix(bendB[i],landing[i],t),t),t);
}
`,ts=po+`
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
}`,os=`
varying vec2 disk;
varying vec3 roll;
varying float alpha;
`+Fe+`
void main(){
  vec3 q=vec3(disk*2.3,0.)+roll;
  float cloud=.68*noise3(q)+.32*noise3(q*2.6);
  float density=1.-smoothstep(.18,1.,length(disk)+.36*(cloud-.5));
  vec3 soot=mix(vec3(.009,.008,.012),vec3(.13,.07,.067),smoothstep(.25,.8,cloud));
  gl_FragColor=vec4(soot,density*alpha*(.45+.55*cloud));
`+ye,as=po+`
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
  coord=vec2(u,side); clockPhase=phase; alpha=flight[i]*(.16+.84*(1.-smoothstep(90.,530.,distance(cameraPosition,center[i]))));
  gl_Position=project(p);
}`,ss=`
varying float alpha, proximity, clockPhase;
varying vec2 coord;
`+Fe+`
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
`+ye,rs=Re+`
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
  proximity=1.-smoothstep(110.,580.,length(eye.xyz));
  alpha=flight[i]; phase=time*motion;
  vec4 clip=projectionMatrix*eye;
  clip.z=min(clip.z,clip.w*.99996);
  gl_Position=alpha<=0.?vec4(2.,2.,2.,1.):clip;
}`,ns=`
varying vec2 field;
varying float alpha,phase,proximity;
void main(){
  float x=field.x,y=field.y,r=length(field);
  float edge=1.19-.46*x*x-.105*abs(x)+.014*sin(13.*x-phase*3.);
  float band=y-edge;
  float arc=(1.-smoothstep(.55,1.43,abs(x)))*exp(-abs(band)*28.);
  float halo=exp(-3.2*abs(r-1.06))*(.7+.3*sin(18.*r+phase*1.5+x*5.));
  float wave=exp(-21.*abs(band-.13))*(1.-smoothstep(.07,1.45,abs(x)));
  float warm=halo*.22*(1.-smoothstep(1.35,2.18,r));
  vec3 glow=vec3(1.9,.27,.024)*warm+vec3(3.3,1.65,.52)*arc+vec3(1.2,.22,.03)*wave*.3;
  gl_FragColor=vec4(mix(vec3(.68,.13,.075)*exp(-1.7*r*r),glow,proximity),alpha);
`+ye,qt=Re+`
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
  alpha=flight[i]*pulse*(1.-smoothstep(80.,290.,distance(cameraPosition,center[i])));
  if(impact){
    r=radius[i]*.68;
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
}`,Ut=`
uniform float spark;
varying vec3 tint;
varying float alpha;
varying vec2 streak;
void main(){
  float edge=1.-smoothstep(.02,1.,abs(streak.x));
  float tip=1.-smoothstep(.02,1.,abs(streak.y));
  gl_FragColor=vec4(tint,alpha*mix(1.,edge*tip,spark));
`+ye,Lt=Re+Fe+`
attribute float kind;
varying vec3 field;
varying float layer, elapsed;
void main(){
  int i=int(owner);
  float t=mix(.31,max(0.,age[i]),motion);
  float r=radius[i]*.8;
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
}`,Nt=`
varying vec3 field;
varying float layer,proximity,alpha,elapsed;
`+Fe+`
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
`+ye,{reveal:je,approach:ot,impact:ie,darkness:$t}=y,is=Reflect.get(ta,"minorHits")??[23,24.6],at=[ie,...is],we=[7.5,1.45,1.05],st=new R(...$e).normalize();function Z(e){return e*e*(3-2*e)}const cs=[...zt,...so].filter(e=>e.at[1]-e.size[1]/2<1).map(({at:e,size:t,turn:o})=>{const s=o?.[1]??0,i=Math.abs(Math.cos(s)),r=Math.abs(Math.sin(s));return[e[0],e[2],(t[0]*i+t[2]*r)/2,(t[2]*i+t[0]*r)/2]}).concat(kt.filter(e=>e[1]<1).map(e=>[e[0],e[2],.6,.6]),[[0,38,3.42,8],[te[0],te[2],3.72,3.72],[ut[0],ut[2]+24,4.5,1.6],[1.95,24.9,.77,.59],[3.36,13.86,.7,.7],[-14.28,27.93,.42,.345]]),ls=[...zt,...so].filter(e=>e.at[1]+e.size[1]/2>1.3).map(({at:[e,t,o],size:[s,i,r]})=>new Ze(new R(e-s/2,t-i/2,o-r/2),new R(e+s/2,t+i/2,o+r/2))).concat(new Ze(new R(-9.9,0,27.7),new R(-.8,9.6,30.2)),new Ze(new R(te[0]-3.8,0,te[2]-3.8),new R(te[0]+3.8,10.4,te[2]+3.8))),rt=new Eo,nt=new R,Dt=new R;function Wt(e,t,o,s,i,r,n){let c=1/0;for(let l=0;l<=60;l++){const u=Math.ceil(l/2)*(l%2?1:-1)*Math.PI/30,m=s+i+u;for(let d=8;d<=18;d++){const p=t.x+d*Math.sin(m),f=t.z+d*Math.cos(m);let h=Math.abs(u)*3+Math.abs(d-r)*.24;if(h>=c||Math.abs(p)>22||f<2||f>62||n&&Math.hypot(p-n.x,f-n.z)<6.5||cs.some(([g,M,b,C])=>Math.abs(p-g)<b+1.15&&Math.abs(f-M)<C+1.15))continue;nt.set(p,1.1,f),rt.origin.copy(o.position),rt.direction.copy(nt).sub(o.position).normalize();const v=o.position.distanceToSquared(nt);ls.some(g=>rt.intersectBox(g,Dt)&&o.position.distanceToSquared(Dt)<v)&&(h+=60);const j=Math.atan2(p-o.position.x,f-o.position.z)-s,x=-Math.tan(j)*o.projectionMatrix.elements[0];Math.cos(j)<=0||(Math.abs(x)>1&&(h+=65+Math.abs(x)*8),h+=n?Math.abs(Math.abs(x)-.84)*10+(x<0?2:0):Math.abs(x+.32)*8,!(h>=c)&&(c=h,e.set(p,.08,f)))}}}function us(){const e=Qa(),t=we.map(()=>new R),o=we.map(()=>new Go),s=new _o;s.name="maya-prophecy-meteors";const i={center:{value:o.map(k=>k.v0.clone())},axis:{value:o.map(()=>new R)},ground:{value:t},radius:{value:we},flight:{value:new Float32Array(3)},age:{value:new Float32Array(3)},flash:{value:new Float32Array(3)},launch:{value:o.map(k=>k.v0)},bendA:{value:o.map(k=>k.v1)},bendB:{value:o.map(k=>k.v2)},landing:{value:o.map(k=>k.v3)},station:{value:new Float32Array(3)},fireEnd:{value:new Float32Array(3)},ashEnd:{value:new Float32Array(3)},ash:{value:new Float32Array(3)},motion:{value:1},detail:{value:1},time:{value:0}},r=[{name:"smoke",vertex:ts,fragment:os},{name:"stone",vertex:Ja,fragment:es},{name:"flame",vertex:as,fragment:ss},{name:"bow",vertex:rs,fragment:ns},{name:"shards",vertex:qt,fragment:Ut},{name:"sparks",vertex:qt,fragment:Ut},{name:"burst",vertex:Lt,fragment:Nt},{name:"wave",vertex:Lt,fragment:Nt}];let n=0;const c=r.map(({name:k,vertex:_,fragment:E},V)=>{const X=k==="flame"||k==="wave"||k==="bow"||k==="sparks",q=new Yt({vertexShader:_,fragmentShader:E,uniforms:{...i,spark:{value:+(k==="sparks")}},vertexColors:k==="stone",transparent:!0,depthWrite:k==="stone",side:k==="stone"||k==="shards"?Vo:k==="burst"?Ot:Ce,forceSinglePass:!0,blending:X?Pe:To,toneMapped:!1}),F=new Tt(e[k],q);return F.name="meteor-"+k,F.frustumCulled=!1,F.renderOrder=4+V,F.onAfterRender=()=>{n++,F.onAfterRender=Tt.prototype.onAfterRender},s.add(F),F}),[l,u,m,d,p,f,h,v]=c,j=new R,x=new R,g=new R,M=new R,b=new R,C=new R;let z=!1;function P(k){M.fromArray(Wo().position),k.getWorldDirection(x);const _=Math.atan2(x.x,x.z);Wt(t[1],M,k,_,.3,14),Wt(t[2],M,k,_,-.7,12,t[1]),b.copy(k.position).addScaledVector(x,11.6),C.copy(b),o.forEach((E,V)=>{const X=[1180,700,830][V];E.v0.copy(k.position).addScaledVector(st,X),E.v3.copy(V?t[V]:b),V&&(E.v3.y+=we[V]*.69),E.v1.copy(E.v3).addScaledVector(st,V?X*.52:138),E.v2.copy(E.v3).addScaledVector(st,V?64:25),E.v1.x+=[103,155,-138][V],E.v1.y+=[57,43,38][V],E.v2.x+=[9,28,-34][V],E.v2.y+=[10,19,22][V]})}function G(k,_,E,V,X){k<0&&(z=!1),k>=0&&!z&&(P(V),z=!0);const q=k>=je&&k<$t;if(s.visible=q||n<r.length,!!s.visible){i.time.value=k,i.motion.value=+!_,i.detail.value=E?.36:1,V.getWorldDirection(x),g.copy(V.position).addScaledVector(x,11.6),C.lerp(g,1-Math.exp(-12*X)),o[0].v3.copy(b).lerp(C,Z(T(k,ie-4,ie-1)));for(let F=0;F<3;F++){const U=T(k,Math.max(ot,je+F*.62),at[F]),ae=k-at[F],At=Z(T(k,je+F*.62,je+2.4+F*.62)),We=Z(T(k,je+F*.62,ot+1));let ne=F===0?.14*We+.86*(.89*U+.11*U**7):.085*We+.915*(.63*U+.37*U**3);if(F===0&&k>=ie-3&&!_){const ee=T(ie-3,ot,ie),ce=.14+.86*(.89*ee+.11*ee**7),me=o[0],He=T(k,ie-3,ie),Gt=me.getPoint(ce,j).distanceTo(me.v3)*(1-He*(.79+.21*He));let Ye=ce,Xe=1;for(let _t=0;_t<12;_t++){const Ke=(Ye+Xe)*.5;me.getPoint(Ke,j).distanceToSquared(me.v3)>Gt*Gt?Ye=Ke:Xe=Ke}ne=He===1?1:(Ye+Xe)*.5}let pe=q&&ae<0?At:0;if(_)if(F===0)ne=.14*We+.86*Z(U),pe*=1-.78*Z(T(U,.93,1));else{const ee=U<.42?0:U<.79?1:2;ne=ee===0?0:ee===1?.53:.94;const ce=ee===1?.42:.79,me=ee===0?.42:.79;ee>0&&(pe*=Z(T(U,ce,ce+.08))),ee<2&&(pe*=1-Z(T(U,me-.08,me))),pe*=1-Z(T(U,.94,1))}const Ge=i.center.value[F];i.station.value[F]=ne;const be=o[F];be.getPoint(ne,Ge);const xo=Ge.distanceTo(V.position),Pt=1-Z(T(xo,65,480)),Ct=we[F]*(1.4+Pt*(F===0?26:36));let _e=0,Rt=ne;for(let ee=0;ee<9;ee++){const ce=(_e+Rt)*.5;be.getPoint(ce,j).distanceToSquared(Ge)>Ct*Ct?_e=ce:Rt=ce}i.fireEnd.value[F]=_e,i.ashEnd.value[F]=Math.max(0,ne-(ne-_e)*1.55);const Ft=i.axis.value[F];ne<.9999?Ft.copy(be.getPoint(ne+1e-4,j)).sub(Ge).normalize():Ft.copy(be.v3).sub(be.v2).normalize(),i.flight.value[F]=pe,i.ash.value[F]=Pt*(_?pe:Number(q)*At*(1-Z(T(ae,0,3.4)))),i.age.value[F]=ae;const Oe=F===0?$t-ie:2.05,go=1-Z(T(ae,Oe*.62,Oe));i.flash.value[F]=F>0&&q&&ae>=0?go*(_?.56*Z(T(ae,0,Oe*.42)):.66+.34*Z(T(ae,0,.26))):0}if(n===r.length){const F=k<ie;l.visible=!0,u.visible=m.visible=d.visible=F,p.visible=f.visible=!_,h.visible=v.visible=k>=at[1]}}}return{group:s,sample:G,dispose(){for(const k of c)k.geometry.dispose(),k.material.dispose()}}}function fs(){const e=w.useMemo(us,[]),t=re(),o=yt(),s=Do()==="low";return w.useEffect(()=>()=>e.dispose(),[e]),oe(({camera:i},r)=>e.sample(t.kind==="altar"?t.t:-1,o,s,i,r)),a.jsx("primitive",{object:e.group})}const ho={background:"#6a837b",fog:{color:"#81958a",near:32,far:91},hdri:vt("textures/rooms/maya2012/debris_basement_corridor_1k.hdr")},ke="maya-observation-slit",ms=[{id:"S5a",label:"발굴 회랑 입구",scene:"maya2012",shadowKey:ke,camera:{position:[-1.15,2.1,3.15],target:[-3,5.55,30],fov:56}},{id:"S5b",label:"주기 고리 · 전시 모형",scene:"maya2012",shadowKey:ke,camera:{position:[-5.75,3.5,13.4],target:[-5.3,4.93,29],fov:51}},{id:"S5c",label:"관측창 정렬 · 다음 주기",scene:"maya2012",shadowKey:ke,deviceOn:!0,camera:{position:[5.1,3.25,12.1],target:[-5.3,4.98,29],fov:55}},{id:"S5d",label:"A-01 발굴 기록대",scene:"maya2012",shadowKey:ke,camera:{position:[1.35,2.23,12.64],target:[4.93,1.11,16.18],fov:42}}],ps=Array.from({length:24},(e,t)=>{const o=Math.floor(t/2)*3+2;return{at:[t%2?3.23:-3.23,(o+1)*.2+.18,30+o*.4-.012],size:[.16,.16,.026],turn:[0,0,.785]}});function ds(){const e=re(),t=w.useMemo(()=>({value:0}),[]),o=w.useMemo(()=>{const s=new Bo({color:"#83e6cc"});return s.onBeforeCompile=i=>{i.uniforms.level=t,i.vertexShader=`varying float row;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
row=instanceMatrix[3].y;`),i.fragmentShader=`uniform float level; varying float row;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=mix(.10,1.5,smoothstep(row,row+.3,level));`)},s},[t]);return w.useEffect(()=>()=>o.dispose(),[o]),oe(()=>{t.value=e.aligned*8.3}),a.jsx(Q,{parts:ps,material:o})}const hs=new $("#ffb05f"),Me=new $("#ff4121"),it=new $("#ff963e"),xs=new $("#ffe1a8"),gs=new $("#b1e2d7"),vs=new R(-25,36,3),ys=new R(...$e).normalize().multiplyScalar(43).add(new R(0,2,29)),bs=`
varying vec2 screen;
void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}
`,js=`
varying vec2 screen;
uniform float aspect,heat,white,black,afterglow,wave,motion;
void main(){
  float r=length((screen-.5)*vec2(aspect,1.))/length(vec2(.5*aspect,.5));
  float edge=smoothstep(.26,.94,r);
  float band=exp(-26.*abs(r-(1.-wave)*1.05))*sin(3.14159*wave)*motion;
  float amber=clamp(heat*(.04+.54*edge)+afterglow*.53+band*.55,0.,.95);
  vec3 flame=mix(vec3(1.,.22,.035),vec3(1.,.89,.55),edge*heat+band*.3);
  float opacity=mix(amber,1.,white);
  vec3 light=mix(flame*amber,vec3(5.6,5.3,4.7),white);
  float cover=mix(opacity,1.,black);
  gl_FragColor=vec4(light*(1.-black)/max(cover,.0001),cover);
}
`;function ws(){const e=re(),t=ve(),o=w.useRef(null),s=w.useRef(!1),i=w.useMemo(()=>({aspect:{value:1},heat:{value:0},white:{value:0},black:{value:0},afterglow:{value:0},wave:{value:0},motion:{value:1}}),[]),r=w.useRef(null);return oe(({size:n})=>{if(!o.current||!r.current)return;const c=e.t,l=e.kind==="altar",u=r.current.uniforms;o.current.visible=!s.current||l&&c>=y.impact-1.2,o.current.visible&&(u.motion.value=t.current?0:1,u.wave.value=T(c,y.impact+.1,y.impact+.74),u.aspect.value=n.width/n.height,u.heat.value=l?Ne(c)*(t.current?.25:1):0,u.white.value=l?t.current?.18*T(c,y.impact-.7,y.impact+.04)*(1-T(c,y.impact+.04,y.impact+.61)):T(c,y.impact-.035,y.impact)*(1-T(c,y.impact+.145,y.impact+.24)):0,u.afterglow.value=l?(t.current?.32:1)*T(c,y.impact-.09,y.impact+.08)*(1-T(c,y.impact+.65,y.darkness)):0,u.black.value=l?T(c,y.darkness-(t.current?.65:.2),y.darkness)*(1-T(c,y.recover,y.end)):0)}),a.jsxs("mesh",{name:"maya-impact-light",ref:o,frustumCulled:!1,renderOrder:1e4,onAfterRender:()=>{s.current=!0},children:[a.jsx("planeGeometry",{args:[2,2]}),a.jsx("shaderMaterial",{ref:r,uniforms:i,transparent:!0,toneMapped:!1,depthTest:!1,depthWrite:!1,vertexShader:bs,fragmentShader:js})]})}const Ms=w.memo(function({preset:t,deviceOn:o,shadowKey:s}){const i=Ko(t),r=re(),n=w.useRef(null),c=ve(),l=w.useRef(null),u=w.useRef(null),m=w.useMemo(()=>new $("#ffd78a"),[]),d=w.useMemo(()=>new $("#8bf1dc"),[]),p=w.useMemo(()=>new $(ho.fog.color),[]),f=w.useMemo(()=>new $("#25354c"),[]),h=w.useRef(null),v=w.useRef(null);w.useEffect(()=>()=>{Et.shake=0},[]),oe(({scene:x})=>{const g=r.light*(r.kind==="altar"?.9:.57),M=o?1:r.aligned,b=r.kind==="altar",C=r.t,z=b?Ue(C)*T(C,y.pathComplete,y.minorImpact)*r.fade:0,P=b?Ne(C):0,G=b?T(C,y.approach,y.impact)*r.fade:0;let k=0;if(b)for(const E of jt){const V=C-E;V>=0&&(k+=Math.exp(-7*V)*(c.current?T(V,0,.22):1))}const _=b&&C>=y.impact?Math.exp(-6*(C-y.impact)):0;Et.shake=c.current?0:.025*G*G+.04*k+.105*_,h.current&&(h.current.intensity=16*(1-(b?.68*g:0))+24*z),v.current&&(v.current.intensity=49*(1-(b?.72*g:0))+130*z+270*P),v.current&&v.current.color.copy(hs).lerp(Me,z).lerp(it,P),u.current&&(u.current.intensity=78+82*M+112*z+180*P+120*k,u.current.color.copy(m).lerp(d,M).lerp(Me,z)),n.current&&(n.current.position.copy(vs).lerp(ys,z),n.current.intensity=2.28-g*2.06+2.9*z+4*P+k*1.7,n.current.color.copy(xs).lerp(Me,z).lerp(it,P)),l.current&&(l.current.intensity=.96-g*.62+.72*z+P,l.current.color.copy(gs).lerp(Me,z*.88)),x.fog instanceof Io&&x.fog.color.copy(p).lerp(f,g).lerp(Me,z*.74).lerp(it,P)});const j=w.useMemo(()=>{const x=new xt;return x.position.set(0,2,29),x},[]);return a.jsxs("group",{name:"maya2012-excavation",children:[a.jsx("hemisphereLight",{ref:l,args:["#b1e2d7","#90775d",.96]}),a.jsx("primitive",{object:j}),a.jsx("directionalLight",{ref:n,target:j,position:[-25,36,3],color:"#ffe1a8",intensity:2.28,castShadow:!t.lowSpec&&s===ke,"shadow-mapSize-width":1024,"shadow-mapSize-height":1024,"shadow-camera-left":-31,"shadow-camera-right":31,"shadow-camera-top":34,"shadow-camera-bottom":-34,"shadow-camera-far":91,"shadow-normalBias":.055}),a.jsx("pointLight",{ref:u,position:[-4.6,5.7,24],intensity:o?160:78,distance:18,color:o?"#8bf1dc":"#ffd78a"}),t.extraLights&&a.jsx("pointLight",{ref:h,position:[3.1,2,15.5],color:"#ffb375",intensity:16,distance:9}),t.extraLights&&a.jsx("pointLight",{ref:v,position:[4.8,10.4,47.4],color:"#ffb05f",intensity:49,distance:14}),a.jsx(Ra,{...i}),a.jsx(Ka,{map:i.damp.map,low:!!t.lowSpec}),a.jsxs(Oo,{deps:[i],children:[a.jsx(La,{stone:i}),a.jsx(ha,{stone:i}),a.jsx(ya,{}),a.jsx(ea,{stone:i})]}),a.jsx(va,{}),a.jsx(Na,{on:o}),a.jsx(ds,{}),a.jsx("group",{position:ut,children:a.jsx(Aa,{stone:i,on:o})}),a.jsx(xa,{on:o}),a.jsx(ka,{on:o,low:!!t.lowSpec}),a.jsx(Ca,{start:[te[0],13,te[2]],end:o?[-5.3,5.1,29]:[-6,.4,27],width:.64,alpha:o?.16:.065}),a.jsx(fs,{}),a.jsx(ws,{})]})}),$s=Object.freeze(Object.defineProperty({__proto__:null,default:Ms,look:ho,shots:ms},Symbol.toStringTag,{value:"Module"}));export{_s as F,aa as M,Ts as S,Ms as a,Us as b,D as c,Be as d,Ls as e,Is as f,zt as g,so as h,qs as i,ut as j,Ns as k,ho as l,ro as m,oa as n,kt as o,Es as p,Gs as q,$s as r,Vs as s,te as t,re as u,Bs as w};
