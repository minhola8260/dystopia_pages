import{a as w,j as a}from"./vendor-react-Bx4J_JDT.js";import{k as mt,C as H,be as go,aX as yo,a3 as bo,l as oe,c as F,b4 as Ht,m as me,a_ as L,b9 as Ce,t as pe,aZ as Dt,E as wo,aL as Mo,aG as jo,ab as zo,Q as Zt,S as Ue,aY as ko,V as So,bs as Ao,bb as Po,a as Ot,aj as Co,I as pt,aI as _e,a2 as ue,bu as dt,s as ve,bv as Ro,ar as Fo,bw as Vo,ay as Go,H as _o,aA as Ye,ak as To,bx as Bo}from"./vendor-three-D2sBy4wS.js";import{C as Eo}from"./Collectible-BszPJwiG.js";import{models as Io,Mirror as qo}from"./models-D8DmuW4C.js";import{a6 as Rt,a3 as ht,Z as Lo,X as Uo,u as Ne,a4 as O,a8 as xt,P as No,B as Ho,a7 as Do,aa as Ft}from"./index-CetgzzgD.js";import{b as Zo,a as K,u as Oo}from"./vendor-r3f-DRiXEgu9.js";import{b as Wt}from"./vendor-drei-wi_pE8vd.js";import{S as rt,c as Wo}from"./Sign-E8O_3ntn.js";const Z=Math.PI*2,P=e=>Array.from({length:e},(t,o)=>o);function S(e){const t=Math.sin(e*73.359+5.321)*43758.5453;return t-Math.floor(t)}const Yt=new yo,Yo=new go(1,1,1,1,.028);function Q({parts:e,material:t,cut:o=!1,shadow:s=!1}){const n=w.useRef(null);return w.useLayoutEffect(()=>{const r=n.current,i=new mt,c=new H;e.forEach(({at:l,size:f,turn:u,color:d},m)=>{i.position.set(...l),i.scale.set(...f),i.rotation.set(...u??[0,0,0]),i.updateMatrix(),r.setMatrixAt(m,i.matrix),r.setColorAt(m,c.set(d??"#ffffff"))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere()},[e]),a.jsx("instancedMesh",{ref:n,args:[o?Yo:Yt,t,e.length],receiveShadow:!0,castShadow:s})}function $t(e){const t=ht("textures/rooms/maya2012/"+e+"-");return{diff:t+"diffuse.webp",normal:t+"nor_gl.webp",rough:t+"rough.webp",tileM:1}}const Xt=$t("old_sandstone_02"),Kt=$t("mossy_sandstone"),Qt=ht("textures/rooms/maya2012/timber.webp");function Zs(e){for(const t of[Xt,Kt])Zo.preload(bo,Lo(t,e.lowSpec));Wt.preload(Qt)}function $o(e){const t=Rt(Xt,e,{size:[1.6,1],band:"mid",roughness:.94}),o=Rt(Kt,e,{size:[1.5,1.3],band:"mid",roughness:.76}),s=w.useMemo(()=>{function n(r){const i=r.clone(),c=r.onBeforeCompile.bind(r);return i.customProgramCacheKey=()=>r.customProgramCacheKey()+"-masonry-metres",i.onBeforeCompile=(l,f)=>{c(l,f),l.vertexShader=l.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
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
          #endif`)},i}return{dry:n(t),damp:n(o)}},[t,o]);return w.useEffect(()=>()=>{s.dry.dispose(),s.damp.dispose()},[s]),s}const Xo=[{key:"jade-counters",at:[5.82,1.2025,16.3],radius:2.7,angle:3.02},{key:"field-notebook",at:[7.8,.6795,15.43],radius:3.25,angle:2.94},{key:"obsidian-mirror",at:[-8.5,.678,21.5],radius:3.3,angle:0},{key:"calendar-fragment",at:[-8.47,.562,28.12],radius:2.9,angle:1.6},{key:"nibiru-chart",at:[-14.28,.711,27.93],radius:1.65,angle:2.72},{key:"xultun-rubbing",at:[.75,8.001,50.5],radius:1.3,angle:3}];function Os(){return a.jsx(a.Fragment,{children:Xo.map(({key:e,at:t,radius:o,angle:s})=>{const n="maya-"+e,r=Io[n];return a.jsx(Eo,{id:n,position:t,radius:o,rotation:[0,s,0],glow:"#b3d7b9",children:a.jsx(r,{})},n)})})}const Ko=[{at:[-14.28,.355,27.93],size:[.84,.71,.69]},{at:[1.95,.38,24.9],size:[1.46,.76,1.09]},{at:[1.95,.83,24.9],size:[1.54,.14,1.18]}],Qo=[{at:[7.8,.636,15.43],size:[1.37,.068,.96],turn:[0,.15,0]},{at:[-8.5,.636,21.5],size:[1.37,.068,.96],turn:[0,-.34,0]}];function Jo({stone:e}){return a.jsxs(a.Fragment,{children:[a.jsx(Q,{parts:Ko,material:e.damp,cut:!0,shadow:!0}),a.jsx(Q,{parts:Qo,material:e.dry,cut:!0}),a.jsxs("mesh",{position:[1.95,.901,24.9],"rotation-x":-Math.PI/2,children:[a.jsx("circleGeometry",{args:[.118,48]}),a.jsx("meshStandardMaterial",{color:"#282c28"})]}),a.jsxs("mesh",{position:[1.95,.904,24.9],"rotation-x":-Math.PI/2,children:[a.jsx("torusGeometry",{args:[.123,.009,8,48]}),a.jsx("meshStandardMaterial",{color:"#967c4f",metalness:.47})]})]})}function Ws(){return a.jsx("group",{position:[1.95,.91,24.9],children:a.jsx(qo,{})})}const v={omen:0,portent:3,pathComplete:10,glyphs:10.5,glyphsComplete:16,reveal:14,approach:19,minorImpact:23,impact:27,darkness:28.2,recover:30.5,end:36};function _(e,t,o){return e<=t?0:e>=o?1:(e-t)/(o-t)}const vt=[v.minorImpact,24.6],Jt=12,ea=.9,ta=e=>v.glyphs+(v.glyphsComplete-v.glyphs-ea)*e/(Jt-1);function gt(e){const t=_(e,v.approach,v.impact);return t*t*(3-2*t)}const eo=1.6;function oa(e){if(e<v.approach)return 0;const t=(e-v.approach)%eo;return _(t,0,.28)*Math.exp(-2.6*Math.max(0,t-.28))*_(e,v.approach,v.minorImpact)}const to=`
vec3 celestial(float phase){
  vec3 gold=mix(vec3(.64,.83,1.),vec3(1.,.65,.25),smoothstep(0.,.52,phase));
  return mix(gold,vec3(1.,.09,.105),smoothstep(.5,1.,phase));
}
`;function yt(e){return _(e,v.impact-.72,v.impact)*(1-_(e,v.impact+.65,v.darkness))}const bt=[-.12,.54,.84],Ie={altar:v.end,cycle:10},D={build:4,peak:9,release:11,end:16},aa=7;function sa(){return{kind:null,start:0,t:0,light:0,aligned:0,fade:1}}const ra=w.createContext(sa()),ee=()=>w.useContext(ra);function Ys(e,t){if(!e.kind)return;const o=Math.max(0,(t-e.start)/1e3);if(e.kind==="altar"){const n=e.t=Math.min(o,v.end);e.fade=1-oe.smoothstep(n,v.darkness-.2,v.darkness),e.light=oe.smootherstep(n,v.omen,v.portent)*e.fade,e.aligned=oe.smootherstep(n,v.portent,v.pathComplete)*e.fade;return}const s=o*D.end/Ie.cycle;e.t=Math.min(s,D.end),e.fade=1-oe.smootherstep(s,D.release,D.end),e.light=oe.smootherstep(s,0,D.build+1)*e.fade,e.aligned=oe.smootherstep(s,1,D.peak)*e.fade}function na(){const t=new OfflineAudioContext(1,32e3*v.end,32e3),o=t.createGain();o.gain.setValueAtTime(0,v.darkness),o.connect(t.destination);const s=t.createBuffer(1,32e3*3,32e3),n=s.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;function r(i,c,l,f,u,d,m=!1){const p=t.createGain();if(p.gain.setValueAtTime(1e-5,i),p.gain.linearRampToValueAtTime(d,c),p.gain.exponentialRampToValueAtTime(1e-5,l),p.connect(o),m){const h=t.createBufferSource(),b=t.createBiquadFilter();h.buffer=s,h.loop=!0,b.type="lowpass",b.frequency.setValueAtTime(f,i),b.frequency.exponentialRampToValueAtTime(u,l),h.connect(b).connect(p),h.start(i),h.stop(l)}else{const h=t.createOscillator();h.frequency.setValueAtTime(f,i),h.frequency.exponentialRampToValueAtTime(u,l),h.connect(p),h.start(i),h.stop(l)}}r(0,2.4,v.reveal+1,59,53,.13),r(v.portent,v.pathComplete-.4,v.reveal+.3,175,520,.047);for(const i of[55,82.4,110])r(v.pathComplete,v.pathComplete+.19,v.pathComplete+2.5,i,i,.11);for(let i=0;i<Jt;i++){const c=ta(i),l=[98,123.47,146.83,110][i%4];r(c,c+.23,c+1.6,l*1.01,l,.042),r(c,c+.37,c+1.18,l*2.99,l*3,.016)}for(let i=v.approach;i<v.impact-.8;i+=eo)r(i,i+.12,i+.8,73,43,.11);for(const i of[55,58.27,82.4])r(v.reveal,v.approach+.6,v.impact+.25,i,i*.85,.09);r(v.approach,v.impact-.12,v.darkness,90,1600,.46,!0),r(v.approach,v.impact-.18,v.darkness,65,36,.2);for(const i of[...vt,v.impact]){const c=i===v.impact,l=c?v.darkness:i+.85;r(i,i+.018,l,c?120:155,c?32:48,c?.45:.23),r(i,i+.014,l,c?3800:1600,110,c?.58:.35,!0)}return r(v.impact+.2,v.impact+.27,v.darkness,62,30,.27),r(v.impact+.12,v.impact+.27,v.darkness,460,90,.22,!0),t.startRendering()}function ia(e){if(e==="altar")return na();const t=32e3,o=new OfflineAudioContext(1,t*Ie[e],t),s=0,n=Ie[e]/D.end,r=(u,d,m,p)=>{u*=n;const h=o.createOscillator(),b=o.createGain();h.frequency.setValueAtTime(m*1.7,s+u),h.frequency.exponentialRampToValueAtTime(m,s+u+d*.4),b.gain.setValueAtTime(1e-4,s+u),b.gain.exponentialRampToValueAtTime(p,s+u+.016),b.gain.exponentialRampToValueAtTime(1e-4,s+u+d),h.connect(b).connect(o.destination),h.start(s+u),h.stop(s+u+d+.01)};for(const u of[.4,1.7,2.95,4,4.86,5.62,6.26,6.8,7.27,7.68,8.05,8.4])r(u,.49,86,.09);const i=o.createBufferSource(),c=o.createBiquadFilter(),l=o.createGain();i.buffer=o.createBuffer(1,t*3,t);const f=i.buffer.getChannelData(0);for(let u=0;u<f.length;u++)f[u]=Math.random()*2-1;return i.loop=!0,c.type="bandpass",c.frequency.setValueAtTime(290,s),c.frequency.exponentialRampToValueAtTime(910,s+8.3*n),l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(.12,s+7.8*n),l.gain.exponentialRampToValueAtTime(1e-4,s+D.peak*n),i.connect(c).connect(l).connect(o.destination),i.start(s),i.stop(s+D.peak*n),r(D.peak,.85,179,.09),r(D.release,.56,238,.07),r(11.2,.65,357,.04),o.startRendering()}const $e=new Map;function la(e){let t=$e.get(e);return t||(t=ia(e),$e.set(e,t),t.catch(()=>$e.delete(e))),t}function $s(){const e=new Uo("effects"),t=e.context,o=new Map;let s=null,n=null,r=0,i=!1;function c(u){const d=o.get(u);if(!d)return;n=null;const m=(performance.now()-r)/1e3;m>=Ie[u]||(o.delete(u),s=d,d.start(0,m))}function l(u,d){if(i)return;const m=t.createBufferSource();m.buffer=d,m.connect(e.destination),m.onended=()=>{m.disconnect(),s===m&&(s=null),l(u,d)},o.set(u,m),n===u&&c(u)}for(const u of["altar","cycle"])la(u).then(d=>l(u,d)).catch(()=>{});function f(){n=null,s&&(s.stop(),s=null)}return{start(u,d){r=d,n=u,t.state==="suspended"&&t.resume().catch(()=>{}),c(u)},stop:f,dispose(){i=!0,f(),o.forEach(u=>u.disconnect()),o.clear(),e.stop()}}}const Xs=48,Ks=64,Qs=new Float32Array([-3.42,-.12,30,3.42,-.12,30,-3.42,0,30,3.42,0,30,-3.42,-.12,46,3.42,-.12,46,-3.42,8,46,3.42,8,46]),ae=[-17,0,31],Js=[3.35,0,14.9],er=[-4.17,0,20.8],wt=[],X=[],J=[],oo=[],ge=[];function T(e,t,o,s=!1,n,r){const i={at:t,size:o,turn:r,color:n??["#bfb6a0","#c7c0aa","#adae98","#d2c4af"][Math.floor(S(e.length)*4)]};e.push(i),s&&wt.push(i)}for(const e of[-1,1])T(J,[e*24,1.1,32],[1,2.2,65],!0),T(J,[e*12,.95,64],[24,1.9,.9],!0),T(J,[e*12.82,.95,0],[22.36,1.9,.9],!0);for(const e of[-2,2])T(X,[e,2.15,.47],[1.08,4.3,1.4],!0);T(X,[0,4.55,.47],[5.65,.67,1.65],!0);T(J,[0,4.99,.47],[5.28,.22,1.47],!0);for(const e of P(32))for(const t of P(5)){const o=(t-2)*1.9+e%2*.24;T(oo,[o,-.095,e*1.94+.96],[1.875,.19,1.915],!1)}T(J,[0,-.24,32],[49,.44,65]);for(const e of[-1,1])for(const t of[7,22,33,60]){const o=e*(t===33?12:11),s=3.7+S(t+e)*2.3;T(J,[o,.3,t],[2.9,.6,2.65],!0),T(X,[o,.78,t],[2.25,.36,2.05],!0),T(J,[o,1+s*.5,t],[1.48,s,1.26],!0),T(X,[o,1.18+s,t],[1.89,.36,1.58],!0);for(const n of P(4))T(ge,[o,1.67+.64*n,t-.65],[.32,.32,.055],!1,"#92afa0",[0,0,Math.PI/4])}for(const e of P(8)){const t=14.45-e*.97,o=36+e*1.25,s=58-e*.6,n=t-3.42,r=s-o;for(const i of[-1,1]){T(e<3?J:X,[i*(t-n*.5),e+.5,o+r*.5],[n,1,r],!0),T(X,[i*(t-n*.5),e+.91,o+.1],[n+.14,.19,.45],!0);for(const c of P(Math.ceil(n/1.3)))T(ge,[i*(3.7+c*1.27),e+.49,o-.01],[.035,.71,.045],!1,"#666958")}T(X,[0,e+.5,(46+s)/2],[6.84,1,s-46],!0)}for(const e of P(40)){const t=30+(e+.5)*.4,o=(e+1)*.2;T(X,[0,o*.5,t],[6.84,o,.4]);for(const s of[-1,1])T(J,[s*3.23,o+.18,t],[.38,.36,.41],!0)}for(const e of[-3.5,3.5]){T(J,[e,8.28,51],[2.9,.56,4.3],!0),T(X,[e,10.63,51],[2.54,4.14,3.9],!0);for(const t of[48.9,53.1])T(X,[e,10.65,t],[1.4,4.14,.5],!0)}for(const e of P(3))T(X,[0,12.99+e*.49,51],[10.7-e*.76,.55,5.9-e*.55],!0);for(const e of[-3.2,-1.6,0,1.6,3.2])T(J,[e,14.91,51.5],[1.03,1.8,1.35],!0);T(X,[0,15.97,51.5],[7.96,.47,1.7],!0);for(const e of[48.15,53.85]){T(ge,[0,13.04,e],[10.27,.32,.08],!1,"#476960");for(const t of P(19))T(ge,[(t-9)*.51,13.04,e+(e<51?-.06:.06)],[.17,.17,.045],!1,"#cda86d",[0,0,Math.PI/4])}for(const e of[-1,1])for(const t of P(4))T(X,[e*(2.19-t*.25),11.39+t*.36,50.94],[.86,.38,4.26],!0);for(const e of P(6))for(const t of[-1,1]){const o=t*(3.67+e*.48);T(ge,[o,8.61,48.81],[.14,.61,.095],!1,"#bca277")}for(const[e,t]of[[7.5,23],[-8,26],[15,11],[-17,15],[12,56]])for(const o of P(8)){const s=o+e+t;T(J,[e+(S(s)-.5)*3,.24+S(s+25)*.2,t+(S(s+6)-.5)*3],[.6+S(s+5),.45+S(s+31)*.4,.62+S(s+9)],!0,void 0,[.12,S(s)*2,.14])}const Mt=[[-5.75,0,9],[5.75,0,9],[-10,0,25.7],[5.7,0,27],[-4.8,8,47.4],[4.8,8,47.4],[-13.3,0,28]],ao=[{at:[4.25,.59625,16.1],size:[3.45,1.1925,1.34],turn:[0,-.13,0]},{at:[-4.17,.66,22],size:[1.32,1.32,1.11]},{at:[8.17,1.72,17.52],size:[2.83,2.18,.04],turn:[.07,0,0]},{at:[8.17,2.48,16.52],size:[2.87,.09,2.29],turn:[-.35,0,0]},...[-1.38,1.38].flatMap(e=>[{at:[8.17+e,1.05,15.44],size:[.07,2.1,.07],turn:[.038,0,0]},{at:[8.17+e,1.445,17.59],size:[.07,2.89,.07],turn:[-.028,0,0]}]),{at:[7.95,1.67,17.26],size:[1.93,1.23,.08],turn:[-.1,0,0]},{at:[7.8,.37,15.43],size:[1.41,.74,1.075],turn:[0,.15,0]},{at:[8.8,.37,16.68],size:[1.41,.74,1.075],turn:[0,-.17,0]},{at:[-8.5,.37,21.5],size:[1.41,.74,1.075],turn:[0,-.34,0]},{at:[11.36,2.93,21.26],size:[.87,6,.14],turn:[.19,0,-.12]}],nt=[-5.3,0,5],so=[{at:[0,.27,23.85],size:[6.8,.54,3.1],color:"#8c8c7c"},{at:[0,.76,23.85],size:[5.9,.46,2.65],color:"#a9a48e"},...[-1,1].flatMap(e=>[{at:[e*2.18,1.65,24],size:[1.13,1.95,1.9],turn:[0,0,-e*.19]},{at:[e*2.88,2.8,24],size:[.76,1.25,1.55],turn:[0,0,-e*.49]}])],tr=so.slice(0,2).map(({at:e,size:t},o)=>{const[s,n,r]=t.map(l=>l/2),i=o===0?[[-s,-n],[s,-n],[s,n-.25],[s-.28,n],[-s,n]]:[[-s,-n],[s,-n],[s-.64,n],[-s,n]],c=new Float32Array([-r,r].flatMap(l=>i.flatMap(([f,u])=>[f,u,l])));return{at:e,vertices:c}});function ca(e){return new F((e-6)*5.6-3+(S(e+812)-.5)*12,24+(6-e)*.75+(S(e+623)-.5)*20,63+(S(e+933)-.5)*19)}function ro(e){return new F(e+4,36+.13*e,73+.08*e)}const fa=[[4.3,5.2,.76],[-2.7,-4.4,.61],[3.1,7.5,.81],[-4.4,3.6,.69],[3.7,-5.9,.88],[-3.2,8.1,.64],[-4.1,-3.8,.79]],Be=fa.map(([e,t,o],s)=>{const n=(s-(aa-1)/2)*7.45,r=ro(4+n),i=r.clone();return i.x+=e,i.y+=t,r.y+=.1*n,{target:r,origin:i,magnitude:o}});function no(e){return oe.smootherstep(e,v.reveal,v.approach)*(1-oe.smootherstep(e,v.recover,v.end))}function ua(){const e=document.createElement("canvas");e.width=1024,e.height=192;const t=e.getContext("2d",{willReadFrequently:!0});t.fillStyle="#000",t.fillRect(0,0,e.width,e.height),t.lineJoin="bevel",t.globalCompositeOperation="lighter";function o(u,d,m){t.strokeStyle=t.fillStyle=d;for(const[p,h,b]of[[22,12,.16],[6,3.7,.18],[2.1,1.05,.44]])t.filter="blur("+h+"px)",t.globalAlpha=b,t.lineWidth=p,t.stroke(u);t.globalAlpha=m,t.filter="blur(2px)",t.fill(u)}const s=new Path2D("M0 11 H12 V2 H23 V-10 H35 V-22 H54 V1 H40 V-8 L44 -10 L44 -5 H49 V-16 H39 V-5 H28 V7 H16 V16 Z"),n=new Path2D;for(const[u,d,m]of[[22,107,.88],[68,106,1.12],[126,96,.83],[243,103,1.15],[302,102,1.04],[359,97,.87],[475,103,.93],[526,97,1.08],[650,100,1.1],[710,103,1.04],[915,95,.92],[965,92,.75]])n.addPath(s,new DOMMatrix().translate(u,d).scale(m,1.34));n.addPath(new Path2D("M23 134 L100 125 112 114 145 111 140 117 114 119 102 129 Z M240 133 L311 128 325 119 385 113 377 120 329 123 314 133 Z M473 135 L522 129 538 117 579 116 541 122 526 134 Z M650 133 L722 128 737 118 785 116 740 123 726 133 Z M912 120 L957 116 971 104 1003 99 974 110 960 120 Z")),o(n,"red",.12);const r=new Path2D;r.addPath(new Path2D("M199 28 L205 61 228 68 206 78 197 111 191 81 170 72 190 63 Z")),r.addPath(new Path2D("M181 48 l4 4 -4 5 -4 -4 Z M216 42 l3 4 -4 5 -3 -4 Z M177 91 l3 4 -4 4 -3 -3 Z M215 88 l4 4 -4 5 -4 -4 Z")),r.addPath(new Path2D("M624 42 C585 44 578 100 621 110 C600 95 601 60 624 42 Z")),r.addPath(new Path2D("M790 122 H809 V109 H823 V93 H835 V77 H854 V92 H870 V108 H884 V121 H902 L891 125 878 125 878 113 864 113 864 98 847 98 847 83 841 83 841 99 829 99 829 114 814 114 814 127 Z")),o(r,"lime",.18);const i=new Path2D("M407 104 C415 84 435 78 450 91 C466 106 461 130 444 139 C456 127 459 109 448 96 C436 83 418 90 407 104 Z");o(i,"lime",.34),t.globalAlpha=.78,t.fillStyle="blue",t.filter="blur(1.1px)",t.beginPath(),t.arc(433,113,23,0,2*Math.PI),t.fill();function c(u,d){const m=Math.imul(u,374761393)+Math.imul(d,668265263);return(Math.imul(m^m>>>13,1274126177)>>>0)/4294967296}function l(u,d){const m=Math.floor(u),p=Math.floor(d),h=u-m,b=d-p,j=h*h*(3-2*h),g=b*b*(3-2*b),y=M=>c(m,M)*(1-j)+c(m+1,M)*j;return y(p)*(1-g)+y(p+1)*g}const f=t.getImageData(0,0,e.width,e.height);for(let u=0;u<e.height;u++)for(let d=0;d<e.width;d++){const m=(d+u*e.width)*4,p=l(d/37,u/18),h=l((d+u*.42)/8,u/6),b=Math.min(1,Math.max(.11,(p*.61+h*.39-.19)*2));f.data[m]*=b,f.data[m+1]*=.45+.55*b}return t.putImageData(f,0,0),new Ht(e)}function ma(){const e=[];for(const[o,s]of[[53,3.9],[-24,3.9],[-24,18.4],[53,18.4]]){const n=ro(o);e.push(n.x,n.y+s,n.z)}const t=new me;return t.setAttribute("position",new L(e,3)),t.setAttribute("uv",new L([0,0,1,0,1,1,0,1],2)),t.setIndex([0,1,2,0,2,3]),t}const pa=`
varying vec2 local;
void main(){
  local=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,da=`
uniform sampler2D atlas;
uniform float progress, fade, phase, pulse, motion;
varying vec2 local;
void main(){
  vec3 ink=texture2D(atlas,local).rgb;
  float front=progress*1.18-.09;
  float sweep=mix(progress,1.-smoothstep(front-.09,front+.09,local.x),motion);
  float station=floor(local.x*4.)*.25;
  float rise=mix(progress,smoothstep(station+.07,station+.36,progress),motion);
  float edge=smoothstep(0.,.035,min(local.x,1.-local.x));
  float light=(.64*ink.r*sweep+ink.g*rise)*(.47+.10*pulse)*edge;
  float shadow=.67*ink.b*rise;
  float eclipse=1.-smoothstep(.03,.043,abs(local.x-.423));
  vec3 pearl=mix(vec3(.90,.86,.76),vec3(.86,.59,.32),.5+.5*sin(10.*local.x+5.*local.y));
  pearl=mix(pearl,vec3(.78,.22,.10),eclipse);
  vec3 hue=mix(pearl,vec3(.64,.073,.037),phase);
  float alpha=light+shadow*(1.-light);
  gl_FragColor=vec4((hue*light+vec3(.007,.005,.009)*shadow*(1.-light))/max(alpha,.0001),alpha*fade);
}`;function ha(){const e=ee(),t=Ne(),o=w.useRef(!1),s=w.useRef(null),n=w.useRef(null),r=w.useMemo(ua,[]),i=w.useMemo(ma,[]),c=w.useMemo(()=>({atlas:{value:r},progress:{value:0},phase:{value:0},pulse:{value:0},fade:{value:0},motion:{value:1}}),[r]);return w.useEffect(()=>()=>{r.dispose(),i.dispose()},[r,i]),K(()=>{if(!s.current||!n.current)return;const l=e.kind==="altar"&&e.t>=v.glyphs&&e.fade>0;s.current.visible=!o.current||l;const f=n.current.uniforms;f.progress.value=_(e.t,v.glyphs,v.glyphsComplete),f.fade.value=l?e.fade:0,f.phase.value=_(e.t,v.approach,v.minorImpact),f.pulse.value=t?0:oa(e.t),f.motion.value=t?0:1}),a.jsx("mesh",{ref:s,geometry:i,name:"maya-sky-glyphs",frustumCulled:!1,renderOrder:2,onAfterRender:()=>{o.current=!0},children:a.jsx("shaderMaterial",{ref:n,uniforms:c,vertexShader:pa,fragmentShader:da,transparent:!0,toneMapped:!1,depthWrite:!1})})}function xa(){const e=[],t=Be[0].target,o=Be[Be.length-1].target;for(const[n,r]of[[t,-1],[o,-1],[o,1],[t,1]])e.push(n.x,n.y+.1*r,n.z);for(const[n,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(1.95+n*.72,.921,24.9+r*.55);const s=new me;return s.setAttribute("position",new L(e,3)),s.setAttribute("uv",new L([-1,-1,1,-1,1,1,-1,1,-1,-1,1,-1,1,1,-1,1],2)),s.setAttribute("mirror",new L([0,0,0,0,1,1,1,1],1)),s.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]),s}const va=`
attribute float mirror;
varying float surface;
varying vec2 local;
void main(){
  surface=mirror;
  local=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,ga=`
${to}
uniform float time, fade, red, starRed, motion, join, glow;
varying vec2 local;
varying float surface;
void main(){
  vec3 amber=celestial(red),pearl=mix(amber,vec3(1.),.45),color;
  if(surface<.5){
    vec3 line=mix(celestial(0.),vec3(.54,.016,.042),starRed);
    color=line*(1.-smoothstep(.08,1.,abs(local.y)))*(.65+.35*glow)*join;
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
  gl_FragColor=vec4(color*(1.+surface*.32*red),fade);
}`;function ya(){const e=w.useMemo(xa,[]),t=ee(),o=Ne(),s=w.useRef(null),n=w.useRef(!1),r=w.useRef(null),i=w.useMemo(()=>({time:{value:0},fade:{value:0},red:{value:0},starRed:{value:0},motion:{value:1},join:{value:0},glow:{value:0}}),[]);return w.useEffect(()=>()=>e.dispose(),[e]),K(()=>{if(!s.current||!r.current||(s.current.visible=!n.current||t.kind==="altar",!s.current.visible))return;const c=r.current.uniforms;c.time.value=t.t,c.fade.value=t.kind==="altar"?t.light:0,c.motion.value=o?0:1;const l=Math.min(1,Math.max(0,(t.t-v.pathComplete+.85)/.85));c.join.value=l*l*(3-2*l),c.glow.value=o?0:Math.exp(-2.8*Math.abs(t.t-v.pathComplete)),c.red.value=gt(t.t),c.starRed.value=no(t.t)}),a.jsx("mesh",{ref:s,name:"maya-mirror-star-path",geometry:e,frustumCulled:!1,renderOrder:2,onAfterRender:()=>{n.current=!0},children:a.jsx("shaderMaterial",{ref:r,uniforms:i,vertexShader:va,fragmentShader:ga,side:pe,forceSinglePass:!0,transparent:!0,blending:Ce,depthWrite:!1,toneMapped:!1})})}const qe=O("#987445",.53,.42),Le=O("#447467",.72,.22),it=xt("#e5ba73",.92),io=xt("#8cddc1",1.14);function ye(){const e=Ne(),t=w.useRef(e);return w.useEffect(()=>{t.current=e},[e]),t}const lo=[];for(const e of P(6))for(const t of P(23)){const o=Z*(t+e*.5)/23,s=3.6-e*.14;lo.push({at:[s*Math.sin(o),e*1.24+.58,s*Math.cos(o)],size:[.92,1.01,.18],turn:[0,o,0],color:e%2?"#aaa48d":"#b9b298"})}function ba({stone:e}){return a.jsxs("group",{position:ae,children:[a.jsx(Q,{parts:lo,material:e.damp}),P(6).map(t=>a.jsxs("group",{"position-y":t*1.24,children:[a.jsx("mesh",{"position-y":.6,material:t<2?e.damp:e.dry,receiveShadow:!0,castShadow:!0,children:a.jsx("cylinderGeometry",{args:[3.47-t*.14,3.67-t*.14,1.2,28]})}),a.jsx("mesh",{"position-y":1.16,material:e.dry,children:a.jsx("cylinderGeometry",{args:[3.58-t*.14,3.61-t*.14,.16,28]})})]},t)),P(10).map(t=>{const o=t*Z/10;return a.jsxs("group",{position:[Math.cos(o)*2.37,8.81,Math.sin(o)*2.37],"rotation-y":-o,children:[a.jsx("mesh",{material:e.damp,castShadow:!0,children:a.jsx("boxGeometry",{args:[.68,2.95,.65]})}),a.jsx("mesh",{material:qe,"position-y":1.3,children:a.jsx("boxGeometry",{args:[.83,.16,.9]})})]},t)}),a.jsx("mesh",{"position-y":10.42,material:e.dry,castShadow:!0,children:a.jsx("cylinderGeometry",{args:[3.18,3.36,.53,32]})}),a.jsx("mesh",{"position-y":10.77,material:Le,children:a.jsx("cylinderGeometry",{args:[2.74,3.1,.26,32]})}),a.jsx("mesh",{"position-y":11.66,material:qe,children:a.jsx("cylinderGeometry",{args:[.26,.64,1.62,16]})})]})}function Xe(){this.frustumCulled=!0}function wa({on:e}){const t=w.useRef(null),o=ye(),s=ee();return K(()=>{t.current&&(t.current.rotation.y=.22+(o.current?0:1.43*(e?1:s.aligned)))}),a.jsx("group",{position:ae,children:a.jsxs("group",{ref:t,position:[0,13.04,0],"rotation-z":.35,children:[[0,.95].map((n,r)=>a.jsx("mesh",{frustumCulled:!1,onAfterRender:Xe,rotation:[.45,n,.25],material:r?qe:it,children:a.jsx("torusGeometry",{args:[1.62+r*.25,.064,6,60]})},r)),a.jsx("mesh",{frustumCulled:!1,onAfterRender:Xe,material:io,children:a.jsx("sphereGeometry",{args:[.29,16,12]})}),a.jsx("mesh",{frustumCulled:!1,onAfterRender:Xe,position:[1.52,.53,0],material:it,children:a.jsx("sphereGeometry",{args:[.18,12,8]})})]})})}function Ma(){const e=[],t=[],o=[],s=[[0,.2,0],[.13,.29,0],[.31,.19,.035],[.49,.13,-.018],[.67,.066,.06],[.83,.008,.14]],n=["#f8903d","#ffba55","#ffd58b","#f7aa51","#ef863b","#d45d27"];for(const[i,[c,l,f]]of s.entries())for(const u of P(10)){const d=Z*u/10;if(e.push(f+Math.cos(d)*l,c,Math.sin(d)*l*.79),new H(n[i]).multiplyScalar(1.65).toArray(t,t.length),i>0){const m=i*10+u,p=i*10+(u+1)%10;o.push(m-10,m,p-10,p-10,m,p)}}const r=new me;return r.setIndex(o),r.setAttribute("position",new L(e,3)),r.setAttribute("color",new L(t,3)),r.computeVertexNormals(),r}function ja(){const e=w.useMemo(Ma,[]),t=w.useRef(null),o=ye(),s=w.useRef(0);return w.useEffect(()=>()=>e.dispose(),[e]),K((n,r)=>{o.current||!t.current||(s.current+=r,t.current.children.forEach((i,c)=>{i.scale.y=1+.105*Math.sin(s.current*6.2+c*3)+.038*Math.sin(s.current*13+c),i.rotation.z=.065*Math.sin(s.current*3.6+c)}))}),a.jsx("group",{ref:t,children:Mt.map(([n,r,i])=>a.jsx("mesh",{position:[n,r+2.08,i],geometry:e,children:a.jsx("meshBasicMaterial",{vertexColors:!0})},[n,i].join("/")))})}function za(){return a.jsx(a.Fragment,{children:Mt.map(([e,t,o])=>a.jsxs("group",{position:[e,t,o],children:[a.jsx("mesh",{"position-y":.18,material:Le,children:a.jsx("cylinderGeometry",{args:[.45,.58,.36,8]})}),a.jsx("mesh",{"position-y":1.04,material:qe,children:a.jsx("cylinderGeometry",{args:[.17,.29,1.45,8]})}),a.jsx("mesh",{"position-y":1.89,material:Le,children:a.jsx("cylinderGeometry",{args:[.59,.19,.42,12]})})]},[e,o].join("/")))})}const ka="varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",Sa=`
uniform float night, red, heat, eclipse, impactLight;
varying vec3 ray;
void main(){
 vec3 d=normalize(ray);
 float h=d.y;
 vec3 col=mix(vec3(.72,.50,.30),vec3(.095,.26,.28),smoothstep(-.09,.24,h));
 col=mix(col,vec3(.025,.071,.11),smoothstep(.22,.79,h));
 float s=max(0.,dot(d,normalize(vec3(-.48,.26,.86))));
 col+=vec3(.95,.55,.22)*pow(s,40.)*.52+vec3(1.,.77,.48)*smoothstep(.9993,.9997,s);
 col=mix(col,vec3(.012,.028,.065)+vec3(.045,.032,.03)*(1.-smoothstep(-.1,.32,h)),night);
 col*=1.-.62*eclipse;
 float horizon=pow(1.-clamp(h,0.,1.),1.6);
 vec3 ember=mix(vec3(.013,.005,.008)+vec3(.056,.009,.004)*horizon,
                vec3(.064,.008,.017)+vec3(.34,.033,.014)*horizon,impactLight);
 col.b*=1.-.72*smoothstep(0.,.52,red)*(1.-impactLight);
 col=mix(col,ember,red);
 col+=vec3(.74,.16,.019)*heat*(.16+.84*pow(1.-clamp(h,0.,1.),2.));
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function Aa(){const t=new Uint8Array(4096);for(let s=0;s<64;s++)for(let n=0;n<64;n++){const r=(n+.5)*2/64-1,i=(s+.5)*2/64-1,c=r*r+i*i,l=.91*Math.exp(-13*c)+.09*Math.exp(-3.8*c);t[s*64+n]=Math.round(255*l*Math.max(0,1-c))}const o=new Mo(t,64,64,jo);return o.minFilter=o.magFilter=zo,o.needsUpdate=!0,o}const Pa=`
uniform float night, time, pixelRatio, alignment, reduced, gleam, starFade, red;
attribute vec4 pathShift;
attribute float magnitude;
varying float flux, warmth, opacity;
void main(){
  bool member=pathShift.w!=0.;
  bool ghost=pathShift.w<0.;
  float travel=reduced>.5?(ghost?0.:1.):alignment;
  opacity=member?starFade:1.;
  if(ghost)opacity*=reduced*(1.-alignment);
  else if(member && reduced>.5)opacity*=alignment;
  gl_Position=opacity<=0.?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*vec4(position+travel*pathShift.xyz,1.);
  float medium=step(.64,magnitude), bright=step(.91,magnitude);
  float diameter=4.2+6.*medium+12.*bright+3.*magnitude;
  float peak=1.5+1.9*medium+2.8*bright;
  float phase=time*(1.3+magnitude)+position.x;
  float twinkle=1.+(1.-reduced)*night*(.075*sin(phase)+red*.05*sin(1.63*phase+position.z));
  flux=mix(1.0+2.0*magnitude,peak*1.35,night)*twinkle;
  float growth=member && !ghost?alignment:0.;
  float grade=clamp((magnitude-.61)/.27,0.,1.);
  flux=mix(flux,4.6*twinkle*(.85+.3*grade),growth);
  if(member)flux*=1.+gleam;
  warmth=fract(position.y*.371);
  float size=mix(4.+8.*magnitude,diameter*1.18,night);
  size=mix(size,21.5*(.85+.30*grade),growth);
  gl_PointSize=pixelRatio*size*(member?1.+.24*gleam:1.);
}`,Ca=`
${to}
uniform float red, altarNight;
uniform sampler2D profile;
varying float flux, warmth, opacity;
void main(){
  float radiance=texture2D(profile,gl_PointCoord).r;
  vec3 hue=mix(vec3(.75,.88,1.),vec3(1.,.84,.63),warmth);
  hue=mix(hue,mix(celestial(0.),vec3(1.),warmth*.5),altarNight);
  float light=radiance*flux;
  vec3 crimson=vec3(.54,.002,.009)*light/(1.+light);
  gl_FragColor=vec4(mix(crimson,hue*light,pow(1.-red,3.)),opacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Ra({on:e,low:t}){const o=w.useRef(null),s=w.useRef(null),n=ye(),r=w.useMemo(()=>{const g=[],y=[],M=[];for(const A of P(350)){const z=S(A+720);if(t&&A>=140&&z<.91)continue;const x=Z*S(A+14),C=.16+S(A+420)*1.32,R=49+28*S(A+608);y.push(z),g.push(Math.cos(x)*R*Math.cos(C),R*Math.sin(C),Math.sin(x)*R*Math.cos(C))}const k=Array(g.length/3*4).fill(0);for(const{origin:A,target:z,magnitude:x}of Be)for(const C of[1,-1])g.push(A.x,A.y,A.z-32),y.push(x),k.push(z.x-A.x,z.y-A.y,z.z-A.z,C);for(const A of P(t?70:165))M.push((S(A+34)-.5)*44,.45+S(A+20)**2*7,3+S(A+240)*54);return{stars:g,magnitude:y,dust:M,shift:k}},[t]),i=w.useRef(null),c=w.useMemo(()=>{const g=new Float32Array(39),y=new Float32Array(39);for(let M=0;M<13;M++){g.set([(M-6)*2.1-8,19+(6-M)*.55,45],M*3);const k=ca(M);y.set([k.x-g[M*3],k.y-g[M*3+1],k.z-g[M*3+2]],M*3)}return{coordinates:g,offsets:y,vertices:g.slice()}},[]),l=w.useRef(0),f=ee(),u=w.useRef(-1),d=w.useRef(null),m=w.useRef(null),p=w.useMemo(Aa,[]);w.useEffect(()=>()=>p.dispose(),[p]);const h=w.useMemo(()=>({alignment:{value:0},reduced:{value:0},gleam:{value:0},starFade:{value:1},profile:{value:p},altarNight:{value:0},night:{value:0},time:{value:0},pixelRatio:{value:1},red:{value:0}}),[p]),b=w.useRef(null),j=w.useMemo(()=>({night:{value:0},red:{value:0},heat:{value:0},eclipse:{value:0},impactLight:{value:0}}),[]);return K(({gl:g},y)=>{if(!o.current||!s.current)return;n.current||(l.current+=y),o.current.position.set(Math.sin(l.current*.29)*.36,Math.sin(l.current*.52)*.23,Math.cos(l.current*.26)*.32);const M=f.light*(f.kind==="altar"?.98:.58);if(b.current){const z=b.current.uniforms,x=f.kind==="altar";z.night.value=M,z.impactLight.value=Math.min(1,Math.max(0,f.t-(v.impact-1.72))),z.eclipse.value=x?(1-z.impactLight.value)*f.fade*Math.min(1,Math.max(0,(f.t-v.reveal)/3)):0,z.heat.value=x?yt(f.t):0,z.red.value=x?gt(f.t)*f.fade:0}if(m.current){const{uniforms:z}=m.current;z.night.value=f.kind==="altar"?M*.9:M;const x=f.kind==="altar";z.alignment.value=x&&f.t<v.recover?f.t>=v.pathComplete?1:f.aligned:0,z.starFade.value=x&&f.t<v.recover?f.fade:1,z.reduced.value=n.current?1:0;const C=n.current?0:Math.exp(-2.8*Math.abs(f.t-v.pathComplete));z.gleam.value=x?Math.max(0,(f.aligned-.78)/.22)*(.52+.68*C):0,z.time.value=l.current,z.altarNight.value=f.kind==="altar"?M:0,z.red.value=x?no(f.t):0,z.pixelRatio.value=g.getPixelRatio()}d.current&&(d.current.size=(.22+.055*f.aligned)*(f.kind==="altar"?1-f.light:1),d.current.color.setRGB(1,.74,.43).multiplyScalar(1+2.4*f.aligned)),i.current&&(i.current.visible=f.kind!=="altar"||f.light<.85);const k=n.current||f.kind==="altar"?1:1-f.aligned;if(i.current&&k!==u.current){u.current=k;const z=i.current.geometry.attributes.position;for(let x=0;x<13;x++){const C=x*3,R=c.coordinates,G=c.offsets;z.setXYZ(x,R[C]+k*G[C],R[C+1]+k*G[C+1],R[C+2]+k*G[C+2])}z.needsUpdate=!0}const A=e?.3:.61*f.aligned;s.current.rotation.z=-.12+(n.current?0:A)}),a.jsxs(a.Fragment,{children:[a.jsx(ya,{}),a.jsx(ha,{}),a.jsxs("mesh",{position:[0,0,32],renderOrder:-100,children:[a.jsx("sphereGeometry",{args:[91,48,24]}),a.jsx("shaderMaterial",{ref:b,uniforms:j,side:Dt,depthWrite:!1,vertexShader:ka,fragmentShader:Sa})]}),a.jsxs("points",{ref:i,frustumCulled:!1,children:[a.jsx("bufferGeometry",{children:a.jsx("bufferAttribute",{attach:"attributes-position",args:[c.vertices,3]})}),a.jsx("pointsMaterial",{ref:d,size:.22,color:"#f5cf90",fog:!1,toneMapped:!1})]}),a.jsx("group",{position:[0,0,32],children:a.jsxs("points",{name:"maya-night-stars",children:[a.jsxs("bufferGeometry",{children:[a.jsx("float32BufferAttribute",{attach:"attributes-position",args:[r.stars,3]}),a.jsx("float32BufferAttribute",{attach:"attributes-magnitude",args:[r.magnitude,1]}),a.jsx("float32BufferAttribute",{attach:"attributes-pathShift",args:[r.shift,4]})]}),a.jsx("shaderMaterial",{ref:m,uniforms:h,vertexShader:Pa,fragmentShader:Ca,toneMapped:!1,transparent:!0,blending:Ce,depthWrite:!1})]})}),a.jsxs("group",{position:[ae[0],13.04,ae[2]],ref:s,children:[a.jsx("mesh",{rotation:[0,.24,-.21],material:Le,children:a.jsx("torusGeometry",{args:[11.4,.025,4,72,.97*Math.PI]})}),[.17,.61,1.16,1.77,2.33,2.75].map((g,y)=>a.jsx("mesh",{position:new F(11.4*Math.cos(g),11.4*Math.sin(g),0).applyEuler(Fa),material:y===2?it:io,children:a.jsx("sphereGeometry",{args:[y===2?.38:.13,12,8]})},g))]}),a.jsxs("points",{ref:o,children:[a.jsx("bufferGeometry",{children:a.jsx("float32BufferAttribute",{attach:"attributes-position",args:[r.dust,3]})}),a.jsx("pointsMaterial",{size:.055,color:"#e5d59b",transparent:!0,opacity:.75,blending:Ce,depthWrite:!1})]})]})}const Fa=new wo(0,.24,-.21),xe=O("#aa8248",.44,.59),lt=O("#514c42",.78,.26);function Ke({outer:e,inner:t,index:o,on:s,stone:n}){const r=w.useRef(null),i=s?[.61,-.87,1.22][o]:0,c=ye(),l=ee(),f=w.useMemo(()=>({value:0}),[]),u=w.useMemo(()=>{const j=xe.clone();return j.customProgramCacheKey=()=>"maya-inlay",j.onBeforeCompile=g=>{g.uniforms.uProgress=f,g.vertexShader=`varying float sector;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sector = fract(atan(instanceMatrix[3].x,instanceMatrix[3].y)/6.2831853+1.);`),g.fragmentShader=`uniform float uProgress; varying float sector;
`+g.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(.22,.92,.68)*smoothstep(sector,sector+.035,uProgress);`)},j},[f]);w.useEffect(()=>()=>u.dispose(),[u]),K(()=>{const j=o===1?-1:1,g=oe.smootherstep(l.t,0,D.peak)*j*Z*(l.kind==="altar"?o+1:1),y=Z/[23,15,9][o];r.current&&(r.current.rotation.z=c.current?i:i+g+y*l.aligned),f.value=s?1.04:oe.smoothstep(l.t,D.build,D.peak)*l.fade*1.04});const d=[23,15,9][o],m=.64-o*.056,p=w.useMemo(()=>[[t+.07,-m/2],[e-.065,-m/2],[e,-m/2+.09],[e,m/2-.065],[e-.07,m/2],[t+.06,m/2],[t,m/2-.07],[t,-m/2+.08],[t+.07,-m/2]].map(([j,g])=>new So(j,g)),[t,e,m]),h=w.useMemo(()=>{const j=P(d).map(y=>{const M=new Ao(p,7,y*Z/d+.007,Z/d-.014),{uv:k,position:A,normal:z}=M.attributes;for(let x=0;x<A.count;x++){const C=A.getX(x),R=A.getY(x),G=A.getZ(x);Math.abs(z.getY(x))>.48?k.setXY(x,C*.35+y*.13,G*.54):k.setXY(x,Math.atan2(C,G)*e*.36,R*.53)}return M}),g=Po(j);return j.forEach(y=>y.dispose()),g},[p,d,e]);w.useEffect(()=>()=>h.dispose(),[h]);const b=w.useMemo(()=>{const j=[];for(const g of P(d)){const y=(g+.5)*Z/d,M=(e+t)/2;for(const k of P(1+(g*7+o)%3)){const A=(k-1)*.123;j.push({at:[Math.sin(y)*M+Math.cos(y)*A,-Math.cos(y)*M+Math.sin(y)*A,-m/2-.026],size:[.069,(g+o)%4===0?.12:.31,.053],turn:[0,0,y],color:g%6===0?"#644a2b":"#decba1"})}}return j},[e,t,o,d,m]);return a.jsxs("group",{ref:r,"position-z":-o*.21,children:[a.jsx("mesh",{geometry:h,"rotation-x":-Math.PI/2,material:o===1?n.damp:n.dry,castShadow:!0,receiveShadow:!0}),a.jsx(Q,{parts:b,material:u}),o===0&&a.jsx(Q,{parts:fo,material:lt}),a.jsx("mesh",{"position-z":-m/2+.012,material:xe,children:a.jsx("torusGeometry",{args:[t+.043,.039,6,96]})}),a.jsx("mesh",{"position-z":-m/2+.025,material:lt,children:a.jsx("torusGeometry",{args:[e-.073,.023,5,96]})})]})}const co=[],fo=[];for(const e of P(24)){const t=Z*e/24,o=(s,n)=>[Math.sin(t)*s,Math.cos(t)*s,n];co.push({at:o(1.11,-.69),size:[e%2?.075:.12,e%2?.44:.67,.11],turn:[0,0,-t],color:e%2?"#c1b08a":"#e4c581"}),fo.push({at:o(4.08,-.35),size:[.24,.24,.065],turn:[0,0,.785-t],color:e%3?"#538776":"#ad9c77"})}function Va({stone:e,on:t}){const o=ee(),s=w.useMemo(()=>xe.clone(),[]);return w.useEffect(()=>()=>s.dispose(),[s]),K(()=>{s.emissive.setRGB(1,.57,.18).multiplyScalar(t?1.35:o.aligned*1.35)}),a.jsxs(a.Fragment,{children:[a.jsx(Q,{parts:so,material:e.damp,cut:!0,shadow:!0}),a.jsxs("group",{position:[0,5.1,24],children:[a.jsx("mesh",{"position-z":.25,material:e.damp,"rotation-x":Math.PI/2,children:a.jsx("cylinderGeometry",{args:[4.34,4.42,.62,72]})}),a.jsx("mesh",{"position-z":.61,material:lt,children:a.jsx("torusGeometry",{args:[3.49,.085,5,64]})}),a.jsx("mesh",{"position-z":.61,material:xe,children:a.jsx("torusGeometry",{args:[1.92,.07,5,56]})}),a.jsx("mesh",{"position-z":.59,material:e.dry,"rotation-x":Math.PI/2,children:a.jsx("cylinderGeometry",{args:[1.53,1.65,.34,20]})}),a.jsx("mesh",{"position-z":-.52,material:e.dry,"rotation-x":Math.PI/2,children:a.jsx("cylinderGeometry",{args:[1.48,1.56,.24,48]})}),a.jsx(Q,{parts:co,material:xe}),a.jsx("mesh",{"position-z":-.73,material:e.damp,"rotation-x":Math.PI/2,children:a.jsx("cylinderGeometry",{args:[.83,.93,.22,24]})}),a.jsx("mesh",{"position-z":-.89,material:xe,children:a.jsx("torusGeometry",{args:[.7,.072,6,48]})}),a.jsx("mesh",{"position-z":-.84,material:e.dry,scale:[1,1,.47],children:a.jsx("icosahedronGeometry",{args:[.61,1]})}),a.jsx(Ke,{outer:4.35,inner:3.48,index:0,on:t,stone:e}),a.jsx(Ke,{outer:3.45,inner:2.56,index:1,on:t,stone:e}),a.jsx(Ke,{outer:2.52,inner:1.69,index:2,on:t,stone:e}),a.jsx("mesh",{material:s,"position-z":-.72,children:a.jsx("torusGeometry",{args:[1.66,.065,8,96]})})]}),a.jsx(rt,{position:[0,.77,22.49],rotationY:Math.PI,size:[2.92,.37],label:{background:"#292822",lines:[{text:"창작 문양 · 실제 마야 문자가 아님",size:22,color:"#e2d4ae"}]}}),a.jsx(rt,{position:[0,.3,22.28],rotationY:Math.PI,size:[1.75,.27],label:{background:"#302e27",lines:[{text:"달력 주기 전시 모형",size:20,color:"#dfcba2"}]}})]})}const Ga=new ko(1,1,1,32,1,!0);function _a({start:e,end:t,width:o,alpha:s}){const n=ee(),r=new F(...e),i=new F(...t),c=r.clone().sub(i),l=c.length(),f=new Zt().setFromUnitVectors(new F(0,1,0),c.normalize()),u=w.useMemo(()=>new Ue({uniforms:{strength:{value:s}},transparent:!0,depthWrite:!1,side:pe,blending:Ce,vertexShader:"varying vec3 vLocal; varying vec3 vView; varying vec3 vNormal; void main(){vLocal=position; vec4 mv=modelViewMatrix*vec4(position,1.0);vView=-mv.xyz;vNormal=normalMatrix*normal;gl_Position=projectionMatrix*mv;}",fragmentShader:"varying vec3 vLocal; varying vec3 vView; varying vec3 vNormal; uniform float strength; void main(){float edge=pow(abs(dot(normalize(vNormal),normalize(vView))),1.8);float taper=smoothstep(-.5,-.15,vLocal.y)*(1.0-smoothstep(.24,.51,vLocal.y));gl_FragColor=vec4(vec3(.96,.71,.36),edge*taper*strength);}"}),[s]);return K(()=>{const d=n.kind==="altar";let m=s+.095*n.aligned;d&&(m=s*(1-n.light)),u.uniforms.strength.value=m}),w.useEffect(()=>()=>u.dispose(),[u]),a.jsx("mesh",{geometry:Ga,material:u,position:r.lerp(i,.5),quaternion:f,scale:[o,l,o]})}function Ta({dry:e,damp:t}){return a.jsxs(a.Fragment,{children:[a.jsx(Q,{parts:J,material:t,shadow:!0}),a.jsx(Q,{parts:X,material:e,shadow:!0}),a.jsx(Q,{parts:oo,material:e}),a.jsx(Q,{parts:ge,material:O("#d5c894",.63,.15)})]})}function Ba(e){const t=document.createElement("canvas");t.width=384,t.height=512;const o=t.getContext("2d");o.fillStyle="#c6b995",o.fillRect(0,0,384,512);const s=o.createLinearGradient(0,0,384,0);s.addColorStop(e===1?0:1,"#a69775"),s.addColorStop(e===1?.13:.87,"#dacfad"),o.fillStyle=s,o.fillRect(0,0,384,512),o.strokeStyle="#aaa58f",o.lineWidth=.7;for(let r=23;r<369;r+=16)o.beginPath(),o.moveTo(r,51),o.lineTo(r,464),o.stroke();for(let r=55;r<467;r+=16)o.beginPath(),o.moveTo(22,r),o.lineTo(361,r),o.stroke();if(o.fillStyle="#484b40",o.font="bold 20px monospace",o.fillText(e===1?"A-01   /   07":"24 m   /   N",24,36),o.strokeStyle="#53594b",o.lineWidth=2.1,e===1){o.save(),o.translate(184,223),o.rotate(-.13);for(let r=0;r<6;r++)o.strokeRect(-137+r*14,-93+r*10,274-r*28,186-r*20);for(let r=0;r<14;r++)o.beginPath(),o.moveTo(-25,36+r*6),o.lineTo(25,36+r*6),o.stroke();o.restore()}else for(let r=0;r<14;r++){o.beginPath();for(let i=26;i<=355;i+=4){const c=128+r*12+Math.sin(i*.019+r*.11)*24+Math.sin(i*.047-r*.17)*9;i===26?o.moveTo(i,c):o.lineTo(i,c)}o.stroke()}o.lineWidth=3,o.strokeRect(25,394,108,8);for(let r=25;r<134;r+=36)o.fillRect(r,394,18,8);o.font="16px monospace",o.fillText("0       5 m",25,426),o.fillText(e===1?"A  /  16.0":"B  /  24.0",232,461);const n=new Ht(t);return n.colorSpace=Ot,n.anisotropy=4,n}function uo({side:e}){const t=w.useMemo(()=>Ba(e),[e]);return w.useEffect(()=>()=>t.dispose(),[t]),a.jsxs("mesh",{position:[e*.265,.108,0],rotation:[-Math.PI/2,0,Math.PI],receiveShadow:!0,children:[a.jsx("planeGeometry",{args:[.512,.682]}),a.jsx("meshStandardMaterial",{map:t,roughness:.93})]})}const N=new Co({color:"#c5b396",roughness:.83}),W=O("#494940",.66,.46),ce=O("#c0a36c",.51,.47),Ea=O("#d1c6a5",.89),Vt=O("#694c35",.87),Ia=O("#756f53",.96),ct=O("#dfd2a5",.92),qa=xt("#ffc27a",3.7);function B({at:e,size:t,mat:o,turn:s}){return a.jsx("mesh",{position:e,scale:t,rotation:s,geometry:Yt,material:o,receiveShadow:!0,castShadow:!0})}function U({a:e,b:t,r:o,mat:s}){const n=new F(...t).sub(new F(...e)),r=n.length(),i=new F(...e).lerp(new F(...t),.5);return a.jsx("mesh",{position:i,quaternion:new Zt().setFromUnitVectors(new F(0,1,0),n.normalize()),material:s,castShadow:!0,children:a.jsx("cylinderGeometry",{args:[o,o,r,8]})})}function ft({at:e}){return a.jsxs("group",{position:e,children:[a.jsx("mesh",{"position-y":.065,material:W,children:a.jsx("cylinderGeometry",{args:[.14,.19,.13,12]})}),a.jsx("mesh",{"position-y":.27,material:qa,children:a.jsx("sphereGeometry",{args:[.113,12,10]})}),a.jsx("mesh",{"position-y":.45,material:W,children:a.jsx("cylinderGeometry",{args:[.09,.18,.12,12]})}),a.jsx("mesh",{"position-y":.55,material:W,children:a.jsx("torusGeometry",{args:[.1,.016,5,14]})}),[-.135,.135].map(t=>a.jsx(U,{a:[t*.78,.08,0],b:[t,.42,0],r:.017,mat:W},t))]})}function La(){return a.jsxs("group",{position:[3.36,0,13.86],"rotation-y":.38,children:[P(3).map(e=>a.jsxs("group",{"rotation-y":e*2*Math.PI/3,children:[[-.045,.045].map(t=>a.jsx(U,{a:[t,.54,.59],b:[t,1.56,.12],r:.035,mat:N},t)),a.jsx(U,{a:[0,.01,.82],b:[0,.82,.45],r:.024,mat:W})]},e)),a.jsx("mesh",{"position-y":1.57,material:W,children:a.jsx("cylinderGeometry",{args:[.16,.18,.12,12]})}),a.jsx(U,{a:[0,1.62,0],b:[0,1.85,0],r:.08,mat:ce}),a.jsx(U,{a:[-.21,1.82,0],b:[.27,1.87,0],r:.084,mat:W}),a.jsx(U,{a:[-.23,1.82,0],b:[-.18,1.83,0],r:.097,mat:ce}),a.jsx(U,{a:[-.237,1.82,0],b:[-.232,1.82,0],r:.067,mat:O("#253e40",.16,.53)}),a.jsx(U,{a:[.269,1.87,0],b:[.281,1.87,0],r:.072,mat:O("#121d1b",.29,.36)}),a.jsx(U,{a:[.28,1.87,0],b:[.292,1.87,0],r:.046,mat:O("#243e42",.18,.53)}),a.jsx(U,{a:[0,1.73,-.13],b:[0,1.73,.13],r:.095,mat:ce}),P(10).map(e=>a.jsx(B,{at:[.085*Math.sin(e*.39),1.73+.085*Math.cos(e*.39),-.132],size:[.009,.022,.008],turn:[0,0,-e*.39],mat:W},e)),a.jsx(U,{a:[.075,1.57,-.065],b:[.075,1.57,-.23],r:.025,mat:W}),a.jsx(U,{a:[.075,1.57,-.23],b:[.075,1.57,-.26],r:.046,mat:ce})]})}function Qe({at:e,angle:t=0}){return a.jsxs("group",{position:e,"rotation-y":t,children:[a.jsx(B,{at:[0,.09,0],size:[1.38,.16,.95],mat:N}),[-1,1].map(o=>a.jsxs("group",{children:[P(3).map(s=>a.jsxs("group",{children:[a.jsx(B,{at:[0,.21+s*.17,o*.47],size:[1.4,.154,.07],mat:N}),a.jsx(B,{at:[o*.67,.21+s*.17,0],size:[.07,.154,.92],mat:N})]},s)),[-.58,.58].map(s=>a.jsx(B,{at:[s,.38,o*.515],size:[.092,.73,.045],mat:W},s))]},o)),P(32).map(o=>a.jsx(B,{at:[(S(o)-.5)*1.13,.48+S(o+4)*.075,(S(o+10)-.5)*.64],size:[.022,.023,.22+S(o+32)*.26],mat:ce,turn:[.1,S(o)*3,.4]},o))]})}const Ua=P(8).map(e=>({at:[(e%4-.95)*.32,1.31,-.3+Math.floor(e/4)*.31],size:[.18+S(e)*.08,.13,.19],turn:[.2,e,.14]}));function Na({stone:e}){return a.jsxs("group",{children:[a.jsx(B,{at:[0,1.19,0],size:[1.58,.07,1.03],mat:N}),a.jsx(B,{at:[0,1.23,0],size:[1.48,.025,.95],mat:Ia}),a.jsx(Q,{parts:Ua,material:e.damp,cut:!0}),P(5).map(t=>a.jsx(B,{at:[-.65+t*.33,1.265,0],size:[.032,.095,.94],mat:N},t)),[-.47,0,.47].map(t=>a.jsx(B,{at:[0,1.265,t],size:[1.54,.095,.025],mat:N},t))]})}function Ha({stone:e}){return a.jsxs("group",{position:[4.25,0,16.1],"rotation-y":-.13,children:[a.jsx(B,{at:[0,1.14,0],size:[3.45,.105,1.34],mat:N}),[-1.48,1.48].map(t=>a.jsxs("group",{children:[[-.52,.52].map(o=>a.jsx(B,{at:[t,.55,o],size:[.105,1.1,.12],mat:W,turn:[0,0,t*.035]},o)),a.jsx(B,{at:[t,.22,0],size:[.09,.09,1.14],mat:N})]},t)),a.jsx(B,{at:[0,.32,.49],size:[3.08,.09,.07],mat:N}),a.jsx(B,{at:[.62,.39,.02],size:[1.6,.06,.93],mat:N}),a.jsxs("group",{position:[.63,.44,.04],"rotation-y":.09,children:[a.jsx(B,{at:[0,.23,0],size:[1.25,.43,.73],mat:O("#242822",.95)}),a.jsx(B,{at:[0,.46,0],size:[1.29,.075,.77],mat:Vt}),[-.43,.43].map(t=>a.jsx(B,{at:[t,.26,-.37],size:[.065,.42,.029],mat:W},t)),a.jsx(B,{at:[0,.31,-.382],size:[.25,.045,.036],mat:ce})]}),a.jsx("group",{position:[.64,.005,.055],"rotation-y":.08,children:a.jsx(Na,{stone:e})}),a.jsxs("group",{position:[-.91,1.21,-.17],"rotation-y":-.19,children:[a.jsx(B,{at:[0,0,0],size:[1.12,.06,.76],mat:Vt}),[-1,1].map(t=>a.jsxs("group",{"rotation-z":-t*.075,children:[a.jsx(B,{at:[t*.265,.074,0],size:[.52,.065,.69],mat:Ea}),a.jsx(uo,{side:t})]},t))]}),a.jsx(U,{a:[-.56,1.24,.43],b:[-1.02,1.24,.47],r:.026,mat:N}),a.jsx(B,{at:[-1.09,1.245,.48],size:[.14,.06,.09],mat:ce}),a.jsx(ft,{at:[-1.49,1.2,.14]})]})}function Da(){return a.jsxs("group",{position:[-7.02,0,16.65],children:[P(5).map(e=>a.jsxs("group",{children:[a.jsx(U,{a:[-2.65,.28,e*.87],b:[-.15,.28,e*.87],r:.009,mat:ct}),a.jsx(U,{a:[-2.64,0,e*.87],b:[-2.64,.48,e*.87],r:.033,mat:N}),a.jsx(U,{a:[-.15,0,e*.87],b:[-.15,.47,e*.87],r:.033,mat:N})]},e)),P(4).map(e=>a.jsx(U,{a:[-2.65+e*.83,.29,0],b:[-2.65+e*.83,.29,3.49],r:.009,mat:ct},e))]})}function Za(){const e=O("#343932",.98);return a.jsxs("group",{position:[8.17,0,16.4],children:[[-1.38,1.38].map(t=>a.jsxs("group",{children:[a.jsx(U,{a:[t,0,-1],b:[t,2.1,-.92],r:.035,mat:W}),a.jsx(U,{a:[t,0,1.23],b:[t,2.89,1.15],r:.035,mat:W}),a.jsx(U,{a:[t,2.13,-.93],b:[t,2.89,1.15],r:.026,mat:W})]},t)),P(13).map(t=>{const o=Math.cos(t*.67)*.06;return a.jsx(B,{at:[-1.32+t*.22,2.48+o,.12],size:[.234,.032,2.29],turn:[-.35,0,Math.sin(t*.67)*-.16],mat:e},t)}),a.jsx(B,{at:[0,1.72,1.12],size:[2.83,2.18,.036],turn:[.07,0,0],mat:O("#20251e",.97)}),a.jsx(U,{a:[-1.38,2.12,-.92],b:[-1.75,.04,-1.72],r:.012,mat:ct})]})}function Oa({stone:e}){const t=Wt(Qt);return w.useLayoutEffect(()=>{t.colorSpace=Ot,t.anisotropy=4,N.map=t,N.needsUpdate=!0},[t]),a.jsxs(a.Fragment,{children:[a.jsx(Ha,{stone:e}),a.jsx(La,{}),a.jsx(Da,{}),a.jsx(Za,{}),a.jsxs("group",{position:[7.95,1.67,17.26],"rotation-x":-.1,children:[a.jsx(B,{at:[0,0,0],size:[1.93,1.23,.08],mat:N}),a.jsx("group",{position:[0,0,-.05],rotation:[Math.PI/2,0,Math.PI],scale:[2.9,1,1.45],children:a.jsx(uo,{side:1})})]}),a.jsx(Qe,{at:[7.8,0,15.43],angle:.15}),a.jsx(Qe,{at:[8.8,0,16.68],angle:-.17}),a.jsx(Qe,{at:[-8.5,0,21.5],angle:-.34}),a.jsx(ft,{at:[-7.56,.05,17.1]}),a.jsx(ft,{at:[-4.12,1.32,21.8]}),a.jsx(B,{at:[-4.17,.61,22],size:[1.18,1.22,1.06],mat:e.damp}),a.jsx(B,{at:[-4.17,1.26,22],size:[1.32,.13,1.11],mat:W}),a.jsxs("group",{position:[11,0,20.7],"rotation-x":.19,"rotation-z":-.12,children:[[-.39,.39].map(o=>a.jsx(B,{at:[o,3,0],size:[.09,6,.14],mat:N},o)),P(13).map(o=>a.jsx(B,{at:[0,.33+o*.42,0],size:[.8,.085,.115],mat:N},o))]})]})}function Wa({on:e}){const t=ee(),o=w.useRef(null),s=w.useRef(!1),n=w.useRef(!1),r=w.useMemo(()=>{const i=Wo({width:300,height:192,background:"#302d24",lineGap:1,lines:["12.19.19.17.19","13.0.0.0.0","13.0.0.0.1","0.0.0.0.1"].map(c=>({text:c,size:24,mono:!0}))});return i.repeat.y=1/4,i},[]);return w.useEffect(()=>()=>r.dispose(),[r]),K(()=>{let i=t.t>=D.peak||e?1:0;if(t.kind==="altar"?(n.current=t.t>=v.recover,i=n.current?3:t.t>=v.pathComplete?1:0):t.kind==="cycle"?(n.current=!1,t.t>=D.release&&(i=2)):n.current&&(i=3),r.offset.y=(3-i)/4,o.current){const c=(t.kind==="altar"?t.t>=v.pathComplete:t.t>=D.peak)&&t.fade>.12;o.current.visible=!s.current||c,o.current.scale.setScalar(c?1:0)}}),a.jsxs(a.Fragment,{children:[a.jsx(U,{a:[-3.97,1.31,22],b:[-3.97,1.67,22+(e?.16:-.16)],r:.045,mat:ce}),a.jsx(rt,{position:[4.16,1.07,15.38],rotationY:Math.PI-.13,size:[1.19,.19],label:{background:"#302b22",lines:[{text:"A-01 · 마지막 달력",size:15,color:"#e2d3ab"}]}}),a.jsxs("mesh",{position:[-4.17,1.05,21.45],"rotation-y":Math.PI,children:[a.jsx("planeGeometry",{args:[1,.23]}),a.jsx("meshBasicMaterial",{map:r,toneMapped:!1})]}),a.jsx("group",{ref:o,visible:!1,children:a.jsxs("mesh",{frustumCulled:!1,onAfterRender:()=>{s.current=!0},position:[-5.3,5.1,27.76],"rotation-y":Math.PI,children:[a.jsx("planeGeometry",{args:[2.17,.39]}),a.jsx("meshBasicMaterial",{map:r,toneMapped:!1})]})})]})}function jt(){const e=[],t=[],o=[],s=[],n=new H;return{vertex(r,i,c,l,f){const u=i*Math.cos(r)-c*Math.sin(r),d=i*Math.sin(r)+c*Math.cos(r);return e.push(u,l,d),o.push(u*.38,d*.38),n.set(f).toArray(t,t.length),e.length/3-1},face(r,i,c){s.push(r,i,c)},finish(){const r=new me;return r.setAttribute("position",new L(e,3)),r.setAttribute("color",new L(t,3)),r.setAttribute("uv",new L(o,2)),r.setIndex(s),r.computeVertexNormals(),r.computeBoundingSphere(),r}}}function Ya(){const e=jt();for(const t of P(6)){const o=t*2.4,s=.84+.65*S(t+1),n=.48+.63*S(t+7),r=s*(.12+S(t+4)*.07),i=e.vertex(o,.045,0,.012,"#294b35"),c=(d,m,p,h)=>[e.vertex(o,s*d,h-m,p-m*.46,"#496f4c"),e.vertex(o,s*d,h,p,"#769763"),e.vertex(o,s*d,h+m,p-m*.38,"#426c49")],l=c(.34,r*.72,n*.71,0),f=c(.72,r,n,r*.14),u=e.vertex(o,s,r*.53,n*(.61+.32*S(t+9)),"#608356");e.face(i,l[0],l[1]),e.face(i,l[1],l[2]);for(const d of[0,1])e.face(l[d],f[d],l[d+1]),e.face(l[d+1],f[d],f[d+1]);e.face(f[0],u,f[1]),e.face(f[1],u,f[2])}return e.finish()}function $a(){const e=jt();for(const t of P(4)){const o=t*2.4,s=1.18+S(t)*.48,n=.52+S(t+6)*.27,r=c=>n*(Math.sin(c*2.7)*.8+c*.46);let i=[e.vertex(o,0,-.017,.02,"#344832"),e.vertex(o,0,.017,.02,"#3c5136")];for(const c of P(4)){const l=(c+1)/4,f=r(l),u=c===3?.002:.025,d=[e.vertex(o,s*l,-u,f,"#577749"),e.vertex(o,s*l,u,f,"#71935c")];if(e.face(i[0],d[0],i[1]),e.face(i[1],d[0],d[1]),c<3)for(const m of[-1,1]){const p=s*(.37-l*.23),h=d[m<0?0:1],b=e.vertex(o,s*(l+.045),p*.53*m,f+.035,"#547c4e"),j=e.vertex(o,s*(l+.17),p*m,f-.11,"#759565"),g=e.vertex(o,s*(l+.15),p*.46*m,f+.025,"#64895a");e.face(h,b,j),e.face(h,j,g)}i=d}}return e.finish()}function Xa(){const e=jt();for(const t of P(4)){const o=t*1.59+.26*S(t),s=1.5+S(t+2)*.87,n=e.vertex(o,.62,.03,.81+S(t)*.27,"#b7a58a"),r=e.vertex(o,.62,-.43,-.23,"#797b65"),i=e.vertex(o,.66,.39,-.23,"#8f9176"),c=e.vertex(o,s*.62,.12,.28+S(t)*.11,"#9c946f"),l=e.vertex(o,s,.27,-.22,"#82866a");e.face(n,r,c),e.face(n,c,i),e.face(c,r,l),e.face(c,l,i)}return e.finish()}const le=[-124,-82,-58,-48,...P(45).map(e=>-44+e*2),48,58,82,124],Ae=[-92,-50,-26,-16,...P(45).map(e=>-12+e*2),80,90,114,156];function he(e,t){return Math.max(Math.abs(e)-24,Math.abs(t-32)-32)}function mo(e,t){return .5+.22*Math.sin(e*.26+Math.sin(t*.22))+.19*Math.cos(t*.34-e*.09)+.09*Math.sin(e*.61+t*.29)}function ke(e,t){return-.18+Math.max(0,Math.min(1,he(e,t)/6))*(1.2+1.14*Math.sin(e*.14+t*.06)+.83*Math.cos(t*.17-e*.04)-.75*mo(e,t))}function ut(e,t){const o=le.findIndex(m=>m>e)-1,s=Ae.findIndex(m=>m>t)-1,n=le[o],r=le[o+1],i=Ae[s],c=Ae[s+1],l=(e-n)/(r-n),f=(t-i)/(c-i),u=ke(n,i),d=ke(r,c);return l>f?u*(1-l)+ke(r,i)*(l-f)+d*f:u*(1-f)+ke(n,c)*(f-l)+d*l}function Ka(){const e=[],t=[],o=[],s=[],n=new H,r=new H("#796245"),i=new H("#648447"),c=new H("#494939");for(const[f,u]of Ae.entries())for(const[d,m]of le.entries()){e.push(m,ke(m,u),u),t.push(m*.17,u*.17);const p=mo(m,u);if(n.copy(r).lerp(i,Math.min(1,Math.max(0,(p-.24)*2.3))).lerp(c,Math.max(0,p-.63)*2.65).multiplyScalar(.85+S(d+f*57)*.3).toArray(s,s.length),d===0||f===0||le[d-1]>=-24&&m<=24&&Ae[f-1]>=0&&u<=64)continue;const h=f*le.length+d,b=h-le.length-1;o.push(b,h,h-le.length,b,h-1,h)}const l=new me;return l.setIndex(o),l.setAttribute("position",new L(e,3)),l.setAttribute("uv",new L(t,2)),l.setAttribute("color",new L(s,3)),l.computeVertexNormals(),l}function Qa(e,t){const o=[],s=[],n=[],r=[];function i(c,l,f,u){for(const d of P(u)){const m=f+d*61,p=Z*S(m+13),h=d===0?0:.7+S(m+31)*2.8,b=c+h*Math.cos(p),j=l+h*Math.sin(p);if(he(b,j)<1.25)continue;const g=S(m+21)<.4,y=Math.min((d===0?1.42:.84)+S(m+7)*.87,(he(b,j)-.5)/1.75);(g?r:n).push({x:b,z:j,scale:[y,y*(.85+S(m+5)*.39),y],color:S(m+9)>.56?"#d2dfb7":"#aac9a2"})}}e.forEach(({x:c,z:l,radius:f},u)=>{if(he(c,l)<.6)return;const d=Math.min(f,(he(c,l)-.45)/2.45);if(o.push({x:c,z:l,scale:[d,f,d],color:"#a29a7c"}),u%5===0){const m=c+1.4,p=l+.8;he(m,p)>1&&s.push({x:m,z:p,scale:[.59,.33,.46],color:"#4d5041"})}u%(t?4:2)===0&&i(c+1.7,l-1.3,13*u,t?2:3)});for(const c of[-1,1])for(const l of[!1,!0]){const f=l?24:32,u=Math.ceil(2*f/(t?6:3.7));for(const d of P(u)){const m=800+d*37+(l?211:0)+c*29,p=-f+(d+.18+.64*S(m))*2*f/u,h=1.8+S(m+9)**2*4.8;i(l?p:c*(24+h),32+(l?c*(32+h):p),m,t?3:4)}}return{roots:o,rocks:s,leaves:n,ferns:r}}function Te({patches:e,geometry:t,map:o,vertexColors:s=!1}){const n=w.useRef(null);return w.useLayoutEffect(()=>{const r=n.current,i=new mt,c=new H;e.forEach(({x:l,z:f,scale:u,color:d},m)=>{i.position.set(l,ut(l,f)-.06,f),i.scale.set(...u),i.rotation.y=S(m)*Z,i.updateMatrix(),r.setMatrixAt(m,i.matrix),r.setColorAt(m,c.set(d))}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere()},[e]),a.jsx("instancedMesh",{ref:n,args:[t,void 0,e.length],matrixAutoUpdate:!1,children:a.jsx("meshStandardMaterial",{map:o,vertexColors:s,roughness:1,side:pe})})}function Ja({roots:e,low:t,map:o}){const s=w.useMemo(()=>({ground:Ka(),roots:Xa(),rock:new pt(1,0),leaves:Ya(),ferns:$a()}),[]),n=w.useMemo(()=>Qa(e,t),[e,t]);return w.useEffect(()=>()=>Object.values(s).forEach(r=>r.dispose()),[s]),a.jsxs("group",{name:"maya-forest-floor",matrixAutoUpdate:!1,children:[a.jsx("mesh",{geometry:s.ground,receiveShadow:!0,matrixAutoUpdate:!1,children:a.jsx("meshStandardMaterial",{map:o,vertexColors:!0,roughness:1})}),a.jsx(Te,{geometry:s.roots,patches:n.roots,map:o,vertexColors:!0}),a.jsx(Te,{geometry:s.rock,patches:n.rocks}),a.jsx(Te,{geometry:s.leaves,patches:n.leaves,vertexColors:!0}),a.jsx(Te,{geometry:s.ferns,patches:n.ferns,vertexColors:!0})]})}function es(e){const t=[],o=[],s=[],n=[],r=new H;function i(p,h,b,j,g){return o.push(p,h,b),r.set(j).multiplyScalar(g).toArray(s,s.length),o.length/3-1}function c(p,h,b,j,g){const y=h.clone().sub(p).normalize(),M=new F(0,0,1).cross(y).normalize(),k=M.clone().cross(y),A=o.length/3;for(const[z,x]of[[p,b],[h,j]])for(const C of P(7)){const R=C*Z/7,G=z.clone().addScaledVector(M,x*Math.cos(R)).addScaledVector(k,x*Math.sin(R));i(G.x,G.y,G.z,g,.74+S(C)*.33)}for(const z of P(7)){const x=(z+1)%7;n.push(A+z,A+x+7,A+x,A+z,A+z+7,A+x+7)}}function l(p,h,b,j,g,y,M,k){const A=o.length/3,z=Math.cos(h),x=Math.sin(h);for(const C of P(9)){const R=C/8,G=Math.sin(R*Math.PI),E=b*R,V=p.x+z*E,I=p.z+x*E,q=p.y+g*G+y*R;for(const se of[-1,0,1]){const Y=C>2&&(C+k+se)%4===0?.5:1,$=se*j*Math.pow(G,.72)*Y;i(V-x*$,q-Math.abs($)*.55,I+z*$,M,se===0?1.24:se<0?.69:.92)}if(C>0)for(const se of[0,1]){const Y=A+C*3+se;n.push(Y-3,Y,Y-2,Y-2,Y,Y+1)}}}const f=["#386846","#527649","#305f4e","#648757","#3e7554"];for(const p of P(e?46:78)){const h=p*Z/(e?46:78),b=2+S(p)*13,j=Math.cos(h)*(27+b),g=32+Math.sin(h)*(37+b),y=6+S(p+70)*14;t.push({x:j,z:g,radius:.42+y*.022});const M=new F(j,ut(j,g)-.3,g),k=new F(j+.55,y*.48,g-.5),A=new F(j+Math.sin(p)*1.8,y,g+.6);c(M,k,.42+y*.022,.36,"#595942"),c(k,A,.37,.18,"#716b50");for(const z of P(10)){const x=p+z*2.39996;l(A,x,3.7+S(p+z)*3.4,.64+S(z)*.58,1.3+S(z)*1.2,-1.5+S(p+z)*1.3,f[(p+z)%5],p+z)}}function u(p,h,b,j){const g=o.length/3,y=16;for(const M of P(5))for(const k of P(y)){const A=k*Z/y+M*.16,z=(M/4-.5)*Math.PI,x=Math.cos(z)*h*(.76+S(k*7+M+j)*.41);i(p.x+Math.cos(A)*x,p.y+Math.sin(z)*h*.48+S(k*5+M+j)*.93,p.z+Math.sin(A)*x,b,.65+M*.1+S(k)*.1)}for(const M of P(4))for(const k of P(y)){const A=g+M*y+k,z=g+M*y+(k+1)%y;n.push(A,A+y,z,z,A+y,z+y)}}function d(p,h,b,j){const g=e?15:32;for(const y of P(g)){const M=Z*S(b+y*3),k=S(b+y+18)*1.5-.47,A=h*Math.cos(k),z=p.x+Math.cos(M)*A,x=p.y+Math.sin(k)*h*.48,C=p.z+Math.sin(M)*A;for(const R of[-1,1]){const G=M+R*.74,E=Math.cos(G),V=Math.sin(G),I=.63+S(b+y)*.59,q=o.length/3;i(z,x,C,j,.88),i(z+E*.42-V*.22,x+.29,C+V*.42+E*.22,j,1.11),i(z+E*I,x+.18,C+V*I,j,1.32),i(z+E*.47+V*.22,x+.25,C+V*.47-E*.22,j,.93),n.push(q,q+1,q+2,q,q+2,q+3)}}}for(const p of P(e?44:85)){const h=p*2.39996,b=S(p+61),j=Math.cos(h)*(29+b*13),g=32+Math.sin(h)*(38+b*15),y=5+S(p+58)*13,M=new F(j,y*.67,g);t.push({x:j-.42,z:g+.5,radius:.97}),c(new F(j-.42,ut(j-.42,g+.5)-.3,g+.5),M,.97,.53,"#4e5241");for(const k of P(4)){const A=k*2.4+p,z=2+S(p+k)*2.6,x=new F(j+Math.cos(A)*z,y+k*.15,g+Math.sin(A)*z);c(M,x,.36,.12,"#4b5140");const C=3.1+S(p*4+k)*2.9;u(x,C,f[(p+k)%5],p*3+k),d(x,C,p*37+k,f[(p+k+2)%5])}}for(const p of P(2)){const h=o.length/3,b=96;for(const j of P(3))for(const g of P(b)){const y=g*Z/b,M=7+5*Math.sin(3*y+.7*p)+3*Math.cos(7*y)+S(g)*1.8+p*8,k=(p?70:52)+j*4;i(Math.cos(y)*k,j===0?-1:M*(j===1?.49:1),32+Math.sin(y)*k*1.08,p?"#657b78":"#465f51",.78+j*.1)}for(const j of P(2))for(const g of P(b)){const y=h+j*b+g,M=h+j*b+(g+1)%b;n.push(y,M,y+b,M,M+b,y+b)}}for(const p of P(e?28:52)){const h=(p%2?1:-1)*(8.2+S(p+47)*12),b=3+S(p+83)*56,j=.81+S(p)*.98;if(!(b>34&&b<59&&Math.abs(h)<15))for(const g of P(6)){const y=p+g*2.4,M=Math.cos(y),k=Math.sin(y);let A=o.length/3;i(h-k*.018,.06,b+M*.018,"#73784c",1),i(h+k*.018,.06,b-M*.018,"#63714b",1);for(const z of P(7)){const x=(z+1)/8,C=h+M*x*j,R=b+k*x*j,G=(.22+.56*Math.sin(x*Math.PI)+x*.26)*j,E=o.length/3;i(C-k*.018,G,R+M*.018,"#73815a",1),i(C+k*.018,G,R-M*.018,"#63714b",1),n.push(A,A+1,E,E,A+1,E+1),A=E;const V=(1-x*.86)*j*.36;for(const I of[-1,1]){const q=o.length/3,se=C-k*V*I+M*.17,Y=R+M*V*I+k*.17;i(C,G,R,"#547146",1),i(C+M*.11,G+.07,R+k*.11,"#699458",1),i(se,G+.02,Y,"#7b9c61",1),i(C+M*.14,G-.015,R+k*.14,"#3f6844",1),n.push(q,q+1,q+2,q+1,q+3,q+2)}}}}for(const p of P(e?75:150)){const h=(p%2?1:-1)*(17+S(p)*6.3),b=2+S(p+77)*60,j=new F(h,0,b),g=.6+S(p+91)*1.6;for(const y of P(8))l(j,y*2.4+p,g*(.8+S(y)),g*.16,g*.6,g*.38,f[(p+y)%5],y)}for(const p of[-1,1])for(const h of[7,22,33,60]){const b=p*(h===33?12:11);for(const j of P(7)){let g=new F(b+Math.sin(j)*.65,4.7,h+.4*Math.cos(j));for(const y of P(7)){const M=new F(b+Math.sin(j+y*.58)*.81,Math.max(.07,4.7-(y+1)*.86),h+Math.cos(j+y*.67)*(.72+Math.max(0,y-3)*.55));c(g,M,.07+.017*y,.071+.014*y,"#5c6142"),g=M}}}const m=new me;return m.setAttribute("position",new L(o,3)),m.setAttribute("color",new L(s,3)),m.setIndex(n),m.computeVertexNormals(),m.computeBoundingSphere(),{geometry:m,roots:t}}function ts({low:e,map:t}){const{geometry:o,roots:s}=w.useMemo(()=>es(e),[e]);return w.useEffect(()=>()=>o.dispose(),[o]),a.jsxs(a.Fragment,{children:[a.jsx(Ja,{roots:s,low:e,map:t}),a.jsx("mesh",{geometry:o,receiveShadow:!0,name:"maya-rainforest",children:a.jsx("meshStandardMaterial",{vertexColors:!0,side:pe,roughness:.89})})]})}function Pe(e,t){const o=new dt;for(const[s,n]of Object.entries(e.attributes))o.setAttribute(s,n);return o.setIndex(e.index),o.setAttribute("owner",new ue(new Float32Array(t),1)),o.instanceCount=t.length,o}const Ee=e=>{const t=Math.sin(e*137.71+7.1)*43758.545;return t-Math.floor(t)};function os(){const e=new pt(1,8),t=e.attributes.position,o=[],s=new F,n=Array.from({length:23},(f,u)=>{const d=2*Ee(u+100)-1,m=Ee(u+50)*2*Math.PI,p=Math.sqrt(1-d*d);return{center:new F(p*Math.cos(m),d,p*Math.sin(m)),size:.19+.26*Ee(u)}});for(let f=0;f<t.count;f++){s.fromBufferAttribute(t,f).normalize();const{x:u,y:d,z:m}=s,p=Math.sin(9*u+2*Math.cos(4*m))*Math.sin(6*d-3*m);let h=1+.11*Math.sin(3*u+4*m)+.08*Math.cos(5*d-3*m)+.045*p,b=0;for(const{center:g,size:y}of n){const M=s.distanceTo(g)/y;if(M>1.3)continue;const k=Math.max(0,1-M*M);h+=.055*Math.exp(-30*(M-1)**2)-.18*k,b=Math.max(b,k)}t.setXYZ(f,u*h*1.13,d*h*.89,m*h);const j=.46+.25*p+.12*Math.cos(17*u-13*m)-.28*b;o.push(j,b,.5+.5*p)}e.computeVertexNormals();const r=e.attributes.normal,i=new Map,c=[],l=new F;for(let f=0;f<t.count;f++){s.fromBufferAttribute(t,f).multiplyScalar(1e4).round();const u=[s.x,s.y,s.z].join(",");c.push(u),i.has(u)||i.set(u,new F),i.get(u).add(l.fromBufferAttribute(r,f))}for(let f=0;f<t.count;f++)l.fromBufferAttribute(r,f).lerp(i.get(c[f]).normalize(),.72).normalize(),r.setXYZ(f,l.x,l.y,l.z);return e.setAttribute("color",new L(o,3)),Pe(e,[0,1,2])}function Gt(e){const t=[],o=[],s=[],n=[];for(const i of e){const c=t.length/3,l=48,f=i===1?6:i===4?8:16;for(let u=0;u<=f;u++)for(let d=0;d<=l;d++){const m=d/l,p=u/f,h=m*2*Math.PI;if(t.push(Math.cos(h),p,Math.sin(h)),o.push(m,p),s.push(i),u&&d){const b=c+u*(l+1)+d;n.push(b-l-2,b-l-1,b,b-l-2,b,b-1)}}}const r=new me;return r.setAttribute("position",new L(t,3)),r.setAttribute("uv",new L(o,2)),r.setAttribute("kind",new L(s,1)),r.setIndex(n),Pe(r,[0,1,2])}function as(){const e=()=>Pe(new _e(1,1,36,1),[0,1,2]);function t(s,n,r){const i=Pe(s,Array.from({length:n},(c,l)=>l%3));return i.setAttribute("seed",new ue(Float32Array.from({length:n*3},(c,l)=>Ee(l+r)),3)),i}const o=t(new _e,144,151);return o.setAttribute("offset",new ue(Float32Array.from({length:144},(s,n)=>(Math.floor(n/3)+.5)/48),1)),{stone:os(),smoke:o,flame:e(),bow:Pe(new _e,[0,1,2]),shards:t(new pt(1,0),54,300),sparks:t(new _e,240,763),burst:Gt([2,0,3]),wave:Gt([1,4])}}const ss=`
attribute vec4 orbit;
attribute float ordinal, layer;
uniform float age, still;
uniform vec3 stream;
varying vec2 field;
varying float part, opacity, phase, seed;
void main(){
  part=layer; field=uv;
  float flightTime=orbit.w;
  float u=(age-ordinal*.58)/flightTime;
  float progress=clamp(u,0.,1.);
  phase=progress*mix(1.,.29,still); seed=ordinal;
  float az=atan(stream.x,stream.z)+orbit.x;
  float el=orbit.y;
  vec3 endpoint=vec3(sin(az)*cos(el),sin(el),cos(az)*cos(el))*orbit.z;
  float glide=mix(progress,progress*.43+.24,still);
  float lengthM=orbit.z*(1.4+.12*ordinal);
  vec3 center=endpoint+stream*lengthM*(1.-glide);
  vec3 eye=normalize(center),side=normalize(cross(stream,eye)),back=cross(eye,side);
  float radius=mix(3.1,5.95,fract(.31+ordinal*.37));
  float ignite=smoothstep(0.,.18,progress);
  opacity=ignite*(1.-smoothstep(.90,1.,progress));
  vec3 p=center;
  if(layer<.5){
    float x=uv.x;
    p+=stream*(radius*.32+lengthM*(.56+.37*ignite)*x)
       +side*radius*((uv.y*2.-1.)*(2.12+1.35*x)+.38*x*sin(phase*15.+x*7.+ordinal));
  }else if(layer<1.5){
    p+=(back*(uv.x*2.-1.)+side*(uv.y*2.-1.))*radius*2.1;
  }else if(layer<7.5){
    float k=layer-2., ember=fract(k*.618+ordinal*.31+phase*2.);
    float flutter=sin(k*51.2+ordinal*3.1);
    p+=stream*radius*(1.4+ember*(12.+1.9*k))
      +side*radius*(flutter*(.75+4.*ember)+.32*sin(ember*4.+k));
    p+=(back*(uv.x*2.-1.)*(.63+ember*.48)+side*(uv.y*2.-1.)*.26)*radius;
    opacity*=sin(ember*3.14159)*(1.-still);
  }else{
    // 정글 너머에 사라지는 세 화구의 낮은 대기광은 지형 깊이 검사를 그대로 받는다.
    float after=clamp((u-.85)*flightTime,0.,1.15);
    opacity=smoothstep(.0,.29,after)*(1.-smoothstep(.29,1.15,after))
            *step(.5,mod(ordinal,2.))*(1.-still);
    p=endpoint+vec3(0.,orbit.z*.078,0.);
    vec3 horizon=normalize(cross(vec3(0.,1.,0.),endpoint));
    p+=orbit.z*(horizon*(uv.x*2.-1.)*.17+vec3(0.,1.,0.)*(uv.y*2.-1.)*.16);
  }
  float shellRadius=mix(84.,68.,glide);
  vec4 clip=projectionMatrix*modelViewMatrix*vec4(normalize(p)*shellRadius,1.);
  gl_Position=opacity<.001?vec4(2.,2.,2.,1.):clip;
}`,rs=`
varying vec2 field;
varying float part, opacity, phase, seed;
float grain(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.545);}
void main(){
  vec2 uv=clamp(field,0.,1.),q=uv*2.-1.;
  float alpha=opacity;
  vec3 color;
  if(part<.5){
    float x=uv.x;
    float flow=sin(x*14.-phase*15.+seed)+.46*sin(x*27.+phase*12.);
    float core=abs(q.y-.11*x*flow)/mix(.57,.12,x);
    float filament=exp(-2.1*core);
    float split=abs(q.y-.28*sin(5.*x+seed)*smoothstep(.0,.3,x));
    float braid=.25*exp(-split*10.);
    alpha*=clamp(filament+braid,0.,1.)*(1.-smoothstep(.45,1.,x));
    color=mix(vec3(.86,.071,.025),vec3(.57,.025,.015),smoothstep(.0,.35,x));
    color=mix(color,vec3(.26,.012,.019),smoothstep(.3,.78,x));
    color=mix(color,vec3(.095,.021,.019),smoothstep(.72,1.,x));
  }else if(part<1.5){
    float a=atan(q.y,q.x),r=length(q);
    float rim=.47+.045*cos(5.*a+seed)+.035*sin(3.*a+seed*.8);
    float stone=1.-smoothstep(rim-.018,rim+.02,r);
    float glow=exp(-6.4*abs(r-rim))*(1.-smoothstep(.66,1.,r));
    vec2 facet=floor(q*9.+seed);
    float grit=grain(facet);
    float crack=1.-smoothstep(.02,.12,abs(sin(q.x*13.+q.y*9.+2.*sin(q.y*7.+seed))));
    float nose=smoothstep(-.16,.49,-q.x+.23*q.y);
    vec3 basalt=mix(vec3(.075,.047,.042),vec3(.27,.060,.039),grit);
    basalt+=vec3(.70,.086,.027)*crack*(.3+.7*nose);
    color=mix(vec3(.61,.045,.025)*(.62+.58*nose),basalt,stone);
    color+=vec3(.63,.074,.026)*glow*(.31+.79*nose);
    alpha*=max(stone,glow);
  }else if(part<7.5){
    alpha*=1.-smoothstep(.07,1.,length(q));
    color=mix(vec3(.37,.016,.013),vec3(.85,.087,.029),1.-abs(q.x));
  }else{
    alpha*=(1.-smoothstep(.0,1.,length(q)))*.76;
    color=vec3(.52,.023,.015);
  }
  gl_FragColor=vec4(color,alpha);
  #include <colorspace_fragment>
}`;function ns(e){const t=new dt,o=[],s=[],n=[],r=[];for(const d of[8,0,2,3,4,5,6,7,1]){const m=n.length;for(const[p,h]of[[0,0],[1,0],[1,1],[0,1]])o.push(p,h,0),s.push(p,h),n.push(d);r.push(m,m+1,m+2,m,m+2,m+3)}t.setAttribute("position",new L(o,3)),t.setAttribute("uv",new L(s,2)),t.setAttribute("layer",new L(n,1)),t.setIndex(r),t.setAttribute("orbit",new ue(new Float32Array([.43,.4,163,3.32,.54,.18,135,3.65,.87,.48,188,3.94,-.04,.23,116,3.55,-.21,.58,177,4.22,.38,.18,153,3.04]),4)),t.setAttribute("ordinal",new ue(new Float32Array([0,1,2,3,4,5]),1));const i={age:{value:-1},still:{value:0},stream:e},c=new Ue({uniforms:i,vertexShader:ss,fragmentShader:rs,transparent:!0,depthWrite:!1,side:pe,forceSinglePass:!0,toneMapped:!1}),l=new ve(t,c);l.name="meteor-sky-fireballs",l.frustumCulled=!1,l.renderOrder=3.1;let f=!1;l.onAfterRender=()=>{f=!0,l.onAfterRender=ve.prototype.onAfterRender};function u(d,m,p){i.age.value=d-v.approach,i.still.value=Number(m),t.instanceCount=m?2:p?4:6,l.visible=!f||d>=v.approach&&d<v.impact}return{mesh:l,sample:u,dispose(){t.dispose(),c.dispose()}}}const is=`
attribute vec4 seed;
attribute float order;
uniform vec3 stream;
uniform float elapsed, density, heat, slow;
varying vec2 trail;
varying float light, hue, burn, head, proximity, drift;
void main(){
  float seconds=elapsed*mix(1.,.35,slow);
  float cycle=seconds/(2.5+seed.w*2.1)+seed.z;
  float pass=floor(cycle), phase=fract(cycle);
  float azSample=fract(seed.x+pass*.381966)-.5;
  float terrace=step(.45,seed.z);
  float az=atan(stream.x,stream.z)+azSample*mix(6.283185,1.48,terrace);
  float el=mix(.12+1.40*seed.w,.29+.38*seed.w,terrace);
  float rank=fract(seed.x*13.712+seed.y*8.263+seed.z);
  // 첫 세 유성은 제단 위 천공의 서로 다른 위치를 지나간다.
  if(order<3.){
    az=atan(stream.x,stream.z)+mix(-.025,.54,order*.5)+.09*sin(pass);
    el=.52+.065*sin(order*2.2); rank=-.02;
  }
  vec3 line=vec3(cos(el)*sin(az),sin(el),cos(el)*cos(az));
  float nearBand=pow(seed.y,1.28), distanceM=mix(1200.,225.,nearBand);
  proximity=nearBand;
  drift=elapsed*(1.-slow);
  float travel=mix(92.,345.,nearBand);
  float phaseEnd=min(phase,.72);
  vec3 center=line*distanceM-stream*(phaseEnd-.39)*travel;
  float lengthM=mix(18.,468.,nearBand*nearBand)*mix(.86,1.2,seed.w);
  lengthM*=mix(.24,1.,smoothstep(0.,.36,phase));
  float width=distanceM*mix(.00155,.0041,nearBand)*(1.+heat*.45);
  vec3 across=normalize(cross(stream,line)+vec3(1.e-6));
  head=position.z;
  trail=uv;
  vec3 p=center;
  if(head<.5){
    p+=stream*uv.x*lengthM+across*(uv.y*2.-1.)*width*mix(2.1,4.8,nearBand);
  }else{
    vec3 side=normalize(cross(normalize(center),across));
    p+=((uv.x*2.-1.)*side+(uv.y*2.-1.)*across)*width*1.85;
  }
  float arrival=smoothstep(0.,.095,phase);
  burn=1.-smoothstep(.63,.76,phase);
  float remnant=(1.-smoothstep(.71,.99,phase))*.48;
  light=smoothstep(rank-.008,rank+.02,density)*arrival*mix(.42,1.,nearBand);
  light*=head>.5?burn:max(burn,remnant);
  hue=seed.w;
  vec3 shell=normalize(p)*mix(85.,68.,nearBand);
  vec4 clip=projectionMatrix*modelViewMatrix*vec4(shell,1.);
  gl_Position=light<.002?vec4(2.,2.,2.,1.):clip;
}`,ls=`
varying vec2 trail;
varying float light, hue, burn, head, proximity, drift;
float hash(float n){return fract(fract(n*.1031)*(fract(n*.1031)+33.33)*17.71);}
float noise1(float x){
  float f=fract(x);
  return mix(hash(floor(x)),hash(floor(x)+1.),f*f*(3.-2.*f));
}
void main(){
  vec2 uv=clamp(trail,0.,1.);
  float x=uv.x, y=uv.y*2.-1.;
  vec3 color;
  float absorption=0.;
  if(head>.5){
    float r=length(uv*2.-1.);
    float core=exp(-13.*r*r), halo=(1.-smoothstep(.07,1.,r))*exp(-3.5*r);
    color=vec3(.92,.105,.029)*core
         +vec3(.39,.016,.011)*halo;
  }else{
    float seed=hue*197., rough=mix(.32,1.,proximity);
    float billow=noise1(seed+9.*x-drift*.7);
    float grain=noise1(seed+32.*x-drift*1.2);
    float spread=smoothstep(0.,.12,x);
    float bend=spread*rough*(.40*(billow-.5)+.18*(grain-.5));
    float dy=y-bend;
    float neck=mix(.30,1.,smoothstep(0.,.022,x));
    float width=mix(.34,.075,x)*neck*(1.+rough*(grain-.5)*.85);
    float radial=dy/width;
    float core=exp(-2.*radial*radial);
    float fade=(1.-smoothstep(.65,1.,x))*exp(-3.8*x);
    float flame=core*fade*mix(.4,1.,grain)*burn;
    float knot=core*exp(-13.*x)*(.3+.7*billow)*burn;

    // 같은 리본 안의 불티는 각자 다른 자리와 밝기를 갖는다.
    float cell=x*16.+hue, id=floor(cell)+seed;
    vec2 fleck=vec2((fract(cell)-mix(.2,.8,hash(id)))*8.,
                    (dy-(hash(id+12.)-.5)*.95)*17.);
    float ember=exp(-dot(fleck,fleck))*proximity*fade*burn;
    ember*=.48+.52*noise1(id+drift*1.6);

    // 불길이 꺼진 뒤에도 넓은 적갈색 연기가 남아 배경을 조금 가린다.
    float smokeY=(dy-rough*.16*(billow-.5))/(neck*mix(.49,.29,x));
    float smoke=exp(-2.*smokeY*smokeY-2.1*x)*(1.-smoothstep(.67,1.,x));
    smoke*=mix(.30,.76,billow)*(.6+.4*proximity);
    absorption=smoke*.68;
    color=vec3(.065,.017,.012)*absorption+vec3(.59,.021,.019)*flame
         +vec3(.29,.043,.013)*knot+vec3(.72,.060,.017)*ember;
  }
  // RGB는 방출광을 더하고 알파는 뒤에 있는 하늘이 연기에 가려지는 비율만 나타낸다.
  gl_FragColor=vec4(color,absorption);
  #include <colorspace_fragment>
  gl_FragColor*=light;
}`;function cs(){const e=new dt;e.setAttribute("position",new L([0,0,0,1,0,0,1,1,0,0,1,0,0,0,1,1,0,1,1,1,1,0,1,1],3)),e.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);const t=384,o=new Float32Array(t*4);let s=21491;for(let u=0;u<o.length;u++)s=Math.imul(s,1664525)+1013904223>>>0,o[u]=s/4294967296;o.set([.33,.83,.48,.25,.75,.7,.51,.33,.37,.93,.35,.53]),e.setAttribute("seed",new ue(o,4)),e.setAttribute("order",new ue(Float32Array.from({length:t},(u,d)=>d),1)),e.setAttribute("uv",new L([0,0,1,0,1,1,0,1,0,0,1,0,1,1,0,1],2));const n={elapsed:{value:0},density:{value:0},heat:{value:0},slow:{value:0},stream:{value:new F(...bt).normalize()}},r=new Ue({uniforms:n,vertexShader:is,fragmentShader:ls,transparent:!0,depthWrite:!1,side:pe,forceSinglePass:!0,premultipliedAlpha:!0,toneMapped:!1}),i=new ve(e,r);i.name="meteor-shower",i.frustumCulled=!1,i.renderOrder=3;const c=ns(n.stream);i.position.set(0,0,32),i.add(c.mesh);let l=!1;i.onAfterRender=()=>{l=!0,i.onAfterRender=ve.prototype.onAfterRender};function f(u,d,m){const{reveal:p,approach:h,impact:b}=v,j=_(u,p,h);n.elapsed.value=Math.max(0,u-p),n.density.value=u<p?-1:.006+.99*j*(.92+.08*j),n.heat.value=_(u,h,h+2.2),n.slow.value=Number(d),e.instanceCount=d?48:m?128:t,c.sample(u,d,m),i.visible=!l||c.mesh.visible||u>=p&&u<b}return{mesh:i,sample:f,dispose(){c.dispose(),e.dispose(),r.dispose()}}}const Re=`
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
`,be=`
  #include <colorspace_fragment>
}`,fs=Re+`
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
}`,us=`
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
  vec3 haze=mix(vec3(.30,.012,.016),vec3(.88,.082,.024),.28+.46*rim);
  gl_FragColor=vec4(mix(col,haze,atmosphere),alpha);
`+be,po=Re+`
uniform float station[3], fireEnd[3], ashEnd[3], ash[3];
uniform vec3 launch[3], bendA[3], bendB[3], landing[3];
vec3 orbit(int i,float t){
  if(t<0.)return launch[i]+3.*t*(bendA[i]-launch[i]);
  return mix(mix(mix(launch[i],bendA[i],t),mix(bendA[i],bendB[i],t),t),
             mix(mix(bendA[i],bendB[i],t),mix(bendB[i],landing[i],t),t),t);
}
`,ms=po+`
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
}`,ps=`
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
`+be,ds=po+`
varying vec2 coord;
varying float clockPhase, haze;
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
  haze=smoothstep(90.,530.,distance(cameraPosition,center[i]));
  coord=vec2(u,side); clockPhase=phase; alpha=flight[i]*(1.-.84*haze);
  gl_Position=project(p);
}`,hs=`
varying float alpha, proximity, clockPhase, haze;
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
  color=mix(color,mix(vec3(.73,.043,.022),vec3(.22,.013,.016),u),haze);
  gl_FragColor=vec4(color,alpha*feather*(.46+.54*spine)*taper*fiber);
`+be,xs=Re+`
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
}`,vs=`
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
  gl_FragColor=vec4(mix(vec3(.53,.027,.018)*exp(-1.7*r*r),glow,proximity),alpha);
`+be,_t=Re+`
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
}`,Tt=`
uniform float spark;
varying vec3 tint;
varying float alpha;
varying vec2 streak;
void main(){
  float edge=1.-smoothstep(.02,1.,abs(streak.x));
  float tip=1.-smoothstep(.02,1.,abs(streak.y));
  gl_FragColor=vec4(tint,alpha*mix(1.,edge*tip,spark));
`+be,Bt=Re+Fe+`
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
}`,Et=`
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
`+be,{reveal:Me,approach:Je,impact:ie,darkness:It}=v,et=[ie,...vt],je=[7.5,1.45,1.05],tt=new F(...bt).normalize(),gs=[new F(108,19,0),new F(-172,126,0),new F(194,-62,0)];function te(e){return e*e*(3-2*e)}function qt(e,t){const o=1-(1-e)**1.65;return .14*t+.86*(.89*o+.11*o**7)}const ys=[...wt,...ao].filter(e=>e.at[1]-e.size[1]/2<1).map(({at:e,size:t,turn:o})=>{const s=o?.[1]??0,n=Math.abs(Math.cos(s)),r=Math.abs(Math.sin(s));return[e[0],e[2],(t[0]*n+t[2]*r)/2,(t[2]*n+t[0]*r)/2]}).concat(Mt.filter(e=>e[1]<1).map(e=>[e[0],e[2],.6,.6]),[[0,38,3.42,8],[ae[0],ae[2],3.72,3.72],[nt[0],nt[2]+24,4.5,1.6],[1.95,24.9,.77,.59],[3.36,13.86,.7,.7],[-14.28,27.93,.42,.345]]),bs=[...wt,...ao].filter(e=>e.at[1]+e.size[1]/2>1.3).map(({at:[e,t,o],size:[s,n,r]})=>new Ye(new F(e-s/2,t-n/2,o-r/2),new F(e+s/2,t+n/2,o+r/2))).concat(new Ye(new F(-9.9,0,27.7),new F(-.8,9.6,30.2)),new Ye(new F(ae[0]-3.8,0,ae[2]-3.8),new F(ae[0]+3.8,10.4,ae[2]+3.8))),ot=new _o,at=new F,Lt=new F;function Ut(e,t,o,s,n,r,i){let c=1/0;for(let l=0;l<=60;l++){const f=Math.ceil(l/2)*(l%2?1:-1)*Math.PI/30,u=s+n+f;for(let d=8;d<=18;d++){const m=t.x+d*Math.sin(u),p=t.z+d*Math.cos(u);let h=Math.abs(f)*3+Math.abs(d-r)*.24;if(h>=c||Math.abs(m)>22||p<2||p>62||i&&Math.hypot(m-i.x,p-i.z)<6.5||ys.some(([y,M,k,A])=>Math.abs(m-y)<k+1.15&&Math.abs(p-M)<A+1.15))continue;at.set(m,1.1,p),ot.origin.copy(o.position),ot.direction.copy(at).sub(o.position).normalize();const b=o.position.distanceToSquared(at);bs.some(y=>ot.intersectBox(y,Lt)&&o.position.distanceToSquared(Lt)<b)&&(h+=60);const j=Math.atan2(m-o.position.x,p-o.position.z)-s,g=-Math.tan(j)*o.projectionMatrix.elements[0];Math.cos(j)<=0||(Math.abs(g)>1&&(h+=65+Math.abs(g)*8),h+=i?Math.abs(Math.abs(g)-.84)*10+(g<0?2:0):Math.abs(g+.32)*8,!(h>=c)&&(c=h,e.set(m,.08,p)))}}}function ws(){const e=as(),t=je.map(()=>new F),o=je.map(()=>new Ro),s=new Fo;s.name="maya-prophecy-meteors";const n=cs();s.add(n.mesh);const r={center:{value:o.map(x=>x.v0.clone())},axis:{value:o.map(()=>new F)},ground:{value:t},radius:{value:je},flight:{value:new Float32Array(3)},age:{value:new Float32Array(3)},flash:{value:new Float32Array(3)},launch:{value:o.map(x=>x.v0)},bendA:{value:o.map(x=>x.v1)},bendB:{value:o.map(x=>x.v2)},landing:{value:o.map(x=>x.v3)},station:{value:new Float32Array(3)},fireEnd:{value:new Float32Array(3)},ashEnd:{value:new Float32Array(3)},ash:{value:new Float32Array(3)},motion:{value:1},detail:{value:1},time:{value:0}},i=[{name:"smoke",vertex:ms,fragment:ps},{name:"stone",vertex:fs,fragment:us},{name:"flame",vertex:ds,fragment:hs},{name:"bow",vertex:xs,fragment:vs},{name:"shards",vertex:_t,fragment:Tt},{name:"sparks",vertex:_t,fragment:Tt},{name:"burst",vertex:Bt,fragment:Et},{name:"wave",vertex:Bt,fragment:Et}];let c=0;const l=i.map(({name:x,vertex:C,fragment:R},G)=>{const E=x==="flame"||x==="wave"||x==="bow"||x==="sparks",V=new Ue({vertexShader:C,fragmentShader:R,uniforms:{...r,spark:{value:+(x==="sparks")}},vertexColors:x==="stone",transparent:!0,depthWrite:x==="stone",side:x==="stone"||x==="shards"?Go:x==="burst"?Dt:pe,forceSinglePass:!0,blending:E?Ce:Vo,toneMapped:!1}),I=new ve(e[x],V);return I.name="meteor-"+x,I.frustumCulled=!1,I.renderOrder=4+G,I.onAfterRender=()=>{c++,I.onAfterRender=ve.prototype.onAfterRender},s.add(I),I}),[f,u,d,m,p,h,b,j]=l,g=new F,y=new F,M=new F;let k=!1;function A(x){M.fromArray(Ho().position),x.getWorldDirection(y);const C=Math.atan2(y.x,y.z);Ut(t[1],M,x,C,.3,14),Ut(t[2],M,x,C,-.7,12,t[1]),t[0].copy(M),o.forEach((R,G)=>{const E=[1180,700,830][G];R.v0.copy(M).addScaledVector(tt,E).add(gs[G]),R.v3.copy(t[G]),R.v3.y+=G?je[G]*.69:1.6,R.v1.copy(R.v0).addScaledVector(tt,-E*(G?.7:.86)),R.v2.copy(R.v3).addScaledVector(tt,G?64:25),R.v2.x+=[9,28,-34][G],R.v2.y+=[10,19,22][G]})}function z(x,C,R,G){x<0&&(k=!1),x>=0&&!k&&(A(G),k=!0);const E=x>=Me&&x<It;if(n.sample(x,C,R),s.visible=E||n.mesh.visible||c<i.length,!!s.visible){r.time.value=x,r.motion.value=+!C,r.detail.value=R?.36:1;for(let V=0;V<3;V++){const I=_(x,Math.max(Je,Me+V*.62),et[V]),q=x-et[V],se=te(_(x,Me+V*.62,Me+2.4+V*.62)),Y=te(_(x,Me+V*.62,Je+1));let $=V===0?qt(I,Y):.085*Y+.915*(.63*I+.37*I**3);if(V===0&&x>=ie-3&&!C){const re=_(ie-3,Je,ie),ne=qt(re,1),fe=o[0],De=_(x,ie-3,ie),Pt=fe.getPoint(ne,g).distanceTo(fe.v3)*(1-De*(.62+.38*De**7));let Ze=ne,Oe=1;for(let Ct=0;Ct<12;Ct++){const We=(Ze+Oe)*.5;fe.getPoint(We,g).distanceToSquared(fe.v3)>Pt*Pt?Ze=We:Oe=We}$=De===1?1:(Ze+Oe)*.5}let de=E&&q<0?se:0;if(C)if(V===0)$=.14*Y+.86*te(I),de*=1-.78*te(_(I,.93,1));else{const re=I<.42?0:I<.79?1:2;$=re===0?0:re===1?.53:.94;const ne=re===1?.42:.79,fe=re===0?.42:.79;re>0&&(de*=te(_(I,ne,ne+.08))),re<2&&(de*=1-te(_(I,fe-.08,fe))),de*=1-te(_(I,.94,1))}const Ve=r.center.value[V];r.station.value[V]=$;const we=o[V];we.getPoint($,Ve);const xo=Ve.distanceTo(G.position),zt=1-te(_(xo,65,480)),kt=je[V]*(4.8+zt*(V===0?26:36));let Ge=0,St=$;for(let re=0;re<9;re++){const ne=(Ge+St)*.5;we.getPoint(ne,g).distanceToSquared(Ve)>kt*kt?Ge=ne:St=ne}r.fireEnd.value[V]=Ge,r.ashEnd.value[V]=Math.max(0,$-($-Ge)*1.55);const At=r.axis.value[V];$<.9999?At.copy(we.getPoint($+1e-4,g)).sub(Ve).normalize():At.copy(we.v3).sub(we.v2).normalize(),r.flight.value[V]=de,r.ash.value[V]=zt*(C?de:Number(E)*se*(1-te(_(q,0,3.4)))),r.age.value[V]=q;const He=V===0?It-ie:2.05,vo=1-te(_(q,He*.62,He));r.flash.value[V]=V>0&&E&&q>=0?vo*(C?.56*te(_(q,0,He*.42)):.66+.34*te(_(q,0,.26))):0}if(c===i.length){const V=x<ie;f.visible=!0,u.visible=d.visible=m.visible=V,p.visible=h.visible=!C,b.visible=j.visible=x>=et[1]}}}return{group:s,sample:z,dispose(){n.dispose();for(const x of l)x.geometry.dispose(),x.material.dispose()}}}function Ms(){const e=w.useMemo(ws,[]),t=ee(),o=Ne(),s=No()==="low";return w.useEffect(()=>()=>e.dispose(),[e]),K(({camera:n})=>e.sample(t.kind==="altar"?t.t:-1,o,s,n)),a.jsx("primitive",{object:e.group})}const Nt="이게 무슨… 환상인가…?";function js(){const e=ee(),t=Oo(n=>n.gl.domElement),o=w.useRef(null),s=w.useRef(0);return w.useLayoutEffect(()=>{const n=document.createElement("div");n.setAttribute("role","status"),n.setAttribute("aria-live","polite"),n.setAttribute("aria-atomic","true"),n.style.cssText=`
      position: absolute; top: 36%; left: 0; width: 100%; transform: translateY(-50%);
      text-align: center; pointer-events: none; user-select: none; opacity: 0;
      font: 400 clamp(22px, 1.85vw, 28px)/1.6 var(--archive-serif);
      color: #eee6d9; text-shadow: 0 1px 5px #16130f, 0 0 16px #ebd7bc45;
      -webkit-text-stroke: 2px #16130fe8; paint-order: stroke fill;
    `;const r=n.appendChild(document.createTextNode(""));return t.parentElement?.appendChild(n),o.current={node:n,text:r},document.fonts.load('24px "Archive Serif"',Nt).catch(()=>{}),s.current=0,()=>{n.remove(),o.current=null}},[t]),K(()=>{if(!o.current)return;const n=e.kind==="altar"?oe.smoothstep(e.t,v.darkness+.9,v.recover+.9)*(1-oe.smoothstep(e.t,v.end-2,v.end-.2)):0;if(n===s.current)return;const{node:r,text:i}=o.current;s.current===0&&(i.data=Nt),n===0&&(i.data=""),r.style.opacity=String(n),s.current=n}),null}const ho={background:"#6a837b",fog:{color:"#81958a",near:32,far:91},hdri:ht("textures/rooms/maya2012/debris_basement_corridor_1k.hdr")},Se="maya-observation-slit",zs=[{id:"S5a",label:"발굴 회랑 입구",scene:"maya2012",shadowKey:Se,camera:{position:[-1.15,2.1,3.15],target:[-3,5.55,30],fov:56}},{id:"S5b",label:"주기 고리 · 전시 모형",scene:"maya2012",shadowKey:Se,camera:{position:[-5.75,3.5,13.4],target:[-5.3,4.93,29],fov:51}},{id:"S5c",label:"관측창 정렬 · 다음 주기",scene:"maya2012",shadowKey:Se,deviceOn:!0,camera:{position:[5.1,3.25,12.1],target:[-5.3,4.98,29],fov:55}},{id:"S5d",label:"A-01 발굴 기록대",scene:"maya2012",shadowKey:Se,camera:{position:[1.35,2.23,12.64],target:[4.93,1.11,16.18],fov:42}}],ks=Array.from({length:24},(e,t)=>{const o=Math.floor(t/2)*3+2;return{at:[t%2?3.23:-3.23,(o+1)*.2+.18,30+o*.4-.012],size:[.16,.16,.026],turn:[0,0,.785]}});function Ss(){const e=ee(),t=w.useMemo(()=>({value:0}),[]),o=w.useMemo(()=>{const s=new To({color:"#83e6cc"});return s.onBeforeCompile=n=>{n.uniforms.level=t,n.vertexShader=`varying float row;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
row=instanceMatrix[3].y;`),n.fragmentShader=`uniform float level; varying float row;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=mix(.10,1.5,smoothstep(row,row+.3,level));`)},s},[t]);return w.useEffect(()=>()=>o.dispose(),[o]),K(()=>{t.value=e.aligned*8.3}),a.jsx(Q,{parts:ks,material:o})}const As=new H("#ffb05f"),ze=new H("#ff4121"),st=new H("#ff963e"),Ps=new H("#ffe1a8"),Cs=new H("#b1e2d7"),Rs=new H("#372127"),Fs=new F(-25,36,3),Vs=new F(...bt).normalize().multiplyScalar(43).add(new F(0,2,29)),Gs=`
varying vec2 screen;
void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}
`,_s=`
varying vec2 screen;
uniform float aspect,heat,white,black,afterglow,wave,motion,recovery;
void main(){
  float r=length((screen-.5)*vec2(aspect,1.))/length(vec2(.5*aspect,.5));
  float edge=smoothstep(.26,.94,r);
  float band=exp(-26.*abs(r-(1.-wave)*1.05))*sin(3.14159*wave)*motion;
  float amber=clamp(heat*(.04+.54*edge)+afterglow*.53+band*.55,0.,.95);
  vec3 flame=mix(vec3(1.,.22,.035),vec3(1.,.89,.55),edge*heat+band*.3);
  float opacity=mix(amber,1.,white);
  vec3 light=mix(flame*amber,vec3(5.6,5.3,4.7),white);
  float delay=.06*screen.y*motion;
  float reveal=smoothstep(delay,1.-.06*motion+delay,recovery);
  // 톤매핑이 어두운 색을 일찍 끌어올리므로 복귀 중반의 투과량을 낮춘다.
  float veil=black*(1.-pow(reveal,1.3));
  float cover=mix(opacity,1.,veil);
  gl_FragColor=vec4(light*(1.-veil)/max(cover,.0001),cover);
}
`;function Ts(){const e=ee(),t=ye(),o=w.useRef(null),s=w.useRef(!1),n=w.useMemo(()=>({aspect:{value:1},heat:{value:0},white:{value:0},black:{value:0},afterglow:{value:0},wave:{value:0},motion:{value:1},recovery:{value:0}}),[]),r=w.useRef(null);return K(({size:i})=>{if(!o.current||!r.current)return;const c=e.t,l=e.kind==="altar",f=r.current.uniforms;o.current.visible=!s.current||l&&c>=v.impact-1.2,o.current.visible&&(f.motion.value=t.current?0:1,f.wave.value=_(c,v.impact+.1,v.impact+.74),f.aspect.value=i.width/i.height,f.heat.value=l?yt(c)*(t.current?.25:1):0,f.white.value=l?t.current?.18*_(c,v.impact-.7,v.impact+.04)*(1-_(c,v.impact+.04,v.impact+.61)):_(c,v.impact-.035,v.impact)*(1-_(c,v.impact+.145,v.impact+.24)):0,f.afterglow.value=l?(t.current?.32:1)*_(c,v.impact-.09,v.impact+.08)*(1-_(c,v.impact+.65,v.darkness)):0,f.black.value=l?_(c,v.darkness-(t.current?.65:.2),v.darkness):0,f.recovery.value=_(c,v.recover+.3,v.end-.8))}),a.jsxs("mesh",{name:"maya-impact-light",ref:o,frustumCulled:!1,renderOrder:1e4,onAfterRender:()=>{s.current=!0},children:[a.jsx("planeGeometry",{args:[2,2]}),a.jsx("shaderMaterial",{ref:r,uniforms:n,transparent:!0,toneMapped:!1,depthTest:!1,depthWrite:!1,vertexShader:Gs,fragmentShader:_s})]})}const Bs=w.memo(function({preset:t,deviceOn:o,shadowKey:s}){const n=$o(t),r=ee(),i=w.useRef(null),c=ye(),l=w.useRef(null),f=w.useRef(null),u=w.useMemo(()=>new H("#ffd78a"),[]),d=w.useMemo(()=>new H("#8bf1dc"),[]),m=w.useMemo(()=>new H(ho.fog.color),[]),p=w.useMemo(()=>new H("#25354c"),[]),h=w.useRef(null),b=w.useRef(null);w.useEffect(()=>()=>{Ft.shake=0},[]),K(({scene:g})=>{const y=r.light*(r.kind==="altar"?.9:.57),M=o?1:r.aligned,k=r.kind==="altar",A=r.t,z=k?gt(A)*r.fade:0,x=k?yt(A):0,C=_(A,v.impact-1.72,v.impact-.72),R=z*C,G=k?_(A,v.approach,v.impact)*r.fade:0;let E=0;if(k)for(const I of vt){const q=A-I;q>=0&&(E+=Math.exp(-7*q)*(c.current?_(q,0,.22):1))}const V=k&&A>=v.impact?Math.exp(-6*(A-v.impact)):0;Ft.shake=c.current?0:.025*G*G+.04*E+.105*V,h.current&&(h.current.intensity=16*(1-(k?.68*y:0))+6*z+18*R),b.current&&(b.current.intensity=49*(1-(k?.72*y:0))+25*z+105*R+270*x),b.current&&b.current.color.copy(As).lerp(ze,z).lerp(st,x),f.current&&(f.current.intensity=78+82*M+18*z+94*R+180*x+120*E,f.current.color.copy(u).lerp(d,M).lerp(ze,z)),i.current&&(i.current.position.copy(Fs).lerp(Vs,z),i.current.intensity=2.28-y*2.06+.45*z+2.45*R+4*x+E*1.7,i.current.color.copy(Ps).lerp(ze,z).lerp(st,x)),l.current&&(l.current.intensity=.96-y*.62+.1*z+.62*R+x,l.current.color.copy(Cs).lerp(ze,z*.88)),g.fog instanceof Bo&&g.fog.color.copy(m).lerp(p,y).lerp(Rs,z*.82*(1-C)).lerp(ze,R*.74).lerp(st,x)});const j=w.useMemo(()=>{const g=new mt;return g.position.set(0,2,29),g},[]);return a.jsxs("group",{name:"maya2012-excavation",children:[a.jsx("hemisphereLight",{ref:l,args:["#b1e2d7","#90775d",.96]}),a.jsx("primitive",{object:j}),a.jsx("directionalLight",{ref:i,target:j,position:[-25,36,3],color:"#ffe1a8",intensity:2.28,castShadow:!t.lowSpec&&s===Se,"shadow-mapSize-width":1024,"shadow-mapSize-height":1024,"shadow-camera-left":-31,"shadow-camera-right":31,"shadow-camera-top":34,"shadow-camera-bottom":-34,"shadow-camera-far":91,"shadow-normalBias":.055}),a.jsx("pointLight",{ref:f,position:[-4.6,5.7,24],intensity:o?160:78,distance:18,color:o?"#8bf1dc":"#ffd78a"}),t.extraLights&&a.jsx("pointLight",{ref:h,position:[3.1,2,15.5],color:"#ffb375",intensity:16,distance:9}),t.extraLights&&a.jsx("pointLight",{ref:b,position:[4.8,10.4,47.4],color:"#ffb05f",intensity:49,distance:14}),a.jsx(Ta,{...n}),a.jsx(ts,{map:n.damp.map,low:!!t.lowSpec}),a.jsxs(Do,{deps:[n],children:[a.jsx(Oa,{stone:n}),a.jsx(ba,{stone:n}),a.jsx(za,{}),a.jsx(Jo,{stone:n})]}),a.jsx(ja,{}),a.jsx(Wa,{on:o}),a.jsx(Ss,{}),a.jsx("group",{position:nt,children:a.jsx(Va,{stone:n,on:o})}),a.jsx(wa,{on:o}),a.jsx(Ra,{on:o,low:!!t.lowSpec}),a.jsx(_a,{start:[ae[0],13,ae[2]],end:o?[-5.3,5.1,29]:[-6,.4,27],width:.64,alpha:o?.16:.065}),a.jsx(Ms,{}),a.jsx(Ts,{}),a.jsx(js,{})]})}),or=Object.freeze(Object.defineProperty({__proto__:null,default:Bs,look:ho,shots:zs},Symbol.toStringTag,{value:"Module"}));export{Os as F,ra as M,Ws as S,Bs as a,Js as b,D as c,Ie as d,er as e,Ks as f,wt as g,ao as h,Qs as i,nt as j,tr as k,ho as l,so as m,sa as n,Mt as o,$s as p,Zs as q,or as r,Ys as s,ae as t,ee as u,Xs as w};
