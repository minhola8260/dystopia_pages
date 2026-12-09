import{a as M,j as a}from"./vendor-react-Bx4J_JDT.js";import{k as yt,C as U,bb as ko,b0 as So,a3 as Ao,l as ce,c as L,b6 as de,b2 as Ht,m as xe,aY as I,t as ve,aX as Xt,E as Co,aL as Po,aG as Lo,ab as Ro,Q as Kt,S as Ze,a$ as Qo,V as Fo,bo as Go,b8 as _o,a as Jt,aj as To,I as bt,aI as Ve,a2 as he,bs as Mt,s as Me,bt as Vo,ar as Bo,bu as Io,ay as Eo,H as qo,aA as et,ak as $o,bv as Zo}from"./vendor-three-K-iiM1-n.js";import{C as Uo}from"./Collectible-Dtejpeh5.js";import{models as No,Mirror as Wo}from"./models-CUmeraUL.js";import{x as Bt,t as wt,m as Do,P as Oo,k as Ue,v as D,y as jt,u as Yo,B as Ho,M as Xo,C as It}from"./index-C2p5GnMw.js";import{b as Ko,a as oe}from"./vendor-r3f-D5Zph5iK.js";import{b as eo}from"./vendor-drei-GK5sRNl_.js";import{S as mt,c as Jo}from"./Sign-D-_zh1hm.js";const W=Math.PI*2,P=e=>Array.from({length:e},(t,o)=>o);function S(e){const t=Math.sin(e*73.359+5.321)*43758.5453;return t-Math.floor(t)}const to=new So,ea=new ko(1,1,1,1,.028);function ee({parts:e,material:t,cut:o=!1,shadow:r=!1}){const i=M.useRef(null);return M.useLayoutEffect(()=>{const s=i.current,n=new yt,l=new U;e.forEach(({at:c,size:f,turn:m,color:d},p)=>{n.position.set(...c),n.scale.set(...f),n.rotation.set(...m??[0,0,0]),n.updateMatrix(),s.setMatrixAt(p,n.matrix),s.setColorAt(p,l.set(d??"#ffffff"))}),s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),s.computeBoundingSphere()},[e]),a.jsx("instancedMesh",{ref:i,args:[o?ea:to,t,e.length],receiveShadow:!0,castShadow:r})}function oo(e){const t=wt("textures/rooms/maya2012/"+e+"-");return{diff:t+"diffuse.webp",normal:t+"nor_gl.webp",rough:t+"rough.webp",tileM:1}}const ao=oo("old_sandstone_02"),so=oo("mossy_sandstone"),ro=wt("textures/rooms/maya2012/timber.webp");function Ys(e){for(const t of[ao,so])Ko.preload(Ao,Do(t,e.lowSpec));eo.preload(ro)}function ta(e){const t=Bt(ao,e,{size:[1.6,1],band:"mid",roughness:.94}),o=Bt(so,e,{size:[1.5,1.3],band:"mid",roughness:.76}),r=M.useMemo(()=>{function i(s){const n=s.clone(),l=s.onBeforeCompile.bind(s);return n.customProgramCacheKey=()=>s.customProgramCacheKey()+"-masonry-metres",n.onBeforeCompile=(c,f)=>{l(c,f),c.vertexShader=c.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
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
          #endif`)},n}return{dry:i(t),damp:i(o)}},[t,o]);return M.useEffect(()=>()=>{r.dry.dispose(),r.damp.dispose()},[r]),r}const oa=[{key:"jade-counters",at:[5.82,1.2025,16.3],radius:2.7,angle:3.02},{key:"field-notebook",at:[7.8,.6795,15.43],radius:3.25,angle:2.94},{key:"obsidian-mirror",at:[-8.5,.678,21.5],radius:3.3,angle:0},{key:"calendar-fragment",at:[-8.47,.562,28.12],radius:2.9,angle:1.6},{key:"nibiru-chart",at:[-14.28,.711,27.93],radius:1.65,angle:2.72},{key:"xultun-rubbing",at:[.75,8.001,50.5],radius:1.3,angle:3}];function Hs(){return a.jsx(a.Fragment,{children:oa.map(({key:e,at:t,radius:o,angle:r})=>{const i="maya-"+e,s=No[i];return a.jsx(Uo,{id:i,position:t,radius:o,rotation:[0,r,0],glow:"#b3d7b9",children:a.jsx(s,{})},i)})})}const aa=[{at:[-14.28,.355,27.93],size:[.84,.71,.69]},{at:[1.95,.38,24.9],size:[1.46,.76,1.09]},{at:[1.95,.83,24.9],size:[1.54,.14,1.18]}],sa=[{at:[7.8,.636,15.43],size:[1.37,.068,.96],turn:[0,.15,0]},{at:[-8.5,.636,21.5],size:[1.37,.068,.96],turn:[0,-.34,0]}];function ra({stone:e}){return a.jsxs(a.Fragment,{children:[a.jsx(ee,{parts:aa,material:e.damp,cut:!0,shadow:!0}),a.jsx(ee,{parts:sa,material:e.dry,cut:!0}),a.jsxs("mesh",{position:[1.95,.901,24.9],"rotation-x":-Math.PI/2,children:[a.jsx("circleGeometry",{args:[.118,48]}),a.jsx("meshStandardMaterial",{color:"#282c28"})]}),a.jsxs("mesh",{position:[1.95,.904,24.9],"rotation-x":-Math.PI/2,children:[a.jsx("torusGeometry",{args:[.123,.009,8,48]}),a.jsx("meshStandardMaterial",{color:"#967c4f",metalness:.47})]})]})}function Xs(){return a.jsx("group",{position:[1.95,.91,24.9],children:a.jsx(Wo,{})})}const b={omen:0,portent:3,pathComplete:10,glyphs:10.5,glyphsComplete:16,reveal:14,approach:19,minorImpact:23,impact:27,darkness:28.2,recover:30.5,end:36};function G(e,t,o){return e<=t?0:e>=o?1:(e-t)/(o-t)}const zt=[b.minorImpact,24.6],Ne=12,ut=.9,no=e=>b.glyphs+(b.glyphsComplete-b.glyphs-ut)*e/(Ne-1);function We(e){const t=G(e,b.approach,b.impact);return t*t*(3-2*t)}const io=1.6;function lo(e){if(e<b.approach)return 0;const t=(e-b.approach)%io;return G(t,0,.28)*Math.exp(-2.6*Math.max(0,t-.28))*G(e,b.approach,b.minorImpact)}const kt=`
vec3 celestial(float phase){
  vec3 gold=mix(vec3(.64,.83,1.),vec3(1.,.65,.25),smoothstep(0.,.52,phase));
  return mix(gold,vec3(1.,.09,.105),smoothstep(.5,1.,phase));
}
`;function St(e){return G(e,b.impact-.72,b.impact)*(1-G(e,b.impact+.65,b.darkness))}const At=[-.12,.54,.84],Ee={altar:b.end,cycle:10},N={build:4,peak:9,release:11,end:16},X=10,co=e=>b.pathComplete-(X/2-1-Math.min(e,X-1-e))*1.05;function na(){return{kind:null,start:0,t:0,light:0,aligned:0,fade:1}}const ia=M.createContext(na()),se=()=>M.useContext(ia);function Ks(e,t){if(!e.kind)return;const o=Math.max(0,(t-e.start)/1e3);if(e.kind==="altar"){const i=e.t=Math.min(o,b.end);e.fade=1-ce.smoothstep(i,b.darkness-.2,b.darkness),e.light=ce.smootherstep(i,b.omen,b.portent)*e.fade,e.aligned=ce.smootherstep(i,b.portent,b.pathComplete)*e.fade;return}const r=o*N.end/Ee.cycle;e.t=Math.min(r,N.end),e.fade=1-ce.smootherstep(r,N.release,N.end),e.light=ce.smootherstep(r,0,N.build+1)*e.fade,e.aligned=ce.smootherstep(r,1,N.peak)*e.fade}function la(){const t=new OfflineAudioContext(1,32e3*b.end,32e3),o=t.createGain();o.gain.setValueAtTime(0,b.darkness),o.connect(t.destination);const r=t.createBuffer(1,32e3*3,32e3),i=r.getChannelData(0);for(let n=0;n<i.length;n++)i[n]=Math.random()*2-1;function s(n,l,c,f,m,d,p=!1){const u=t.createGain();if(u.gain.setValueAtTime(1e-5,n),u.gain.linearRampToValueAtTime(d,l),u.gain.exponentialRampToValueAtTime(1e-5,c),u.connect(o),p){const h=t.createBufferSource(),y=t.createBiquadFilter();h.buffer=r,h.loop=!0,y.type="lowpass",y.frequency.setValueAtTime(f,n),y.frequency.exponentialRampToValueAtTime(m,c),h.connect(y).connect(u),h.start(n),h.stop(c)}else{const h=t.createOscillator();h.frequency.setValueAtTime(f,n),h.frequency.exponentialRampToValueAtTime(m,c),h.connect(u),h.start(n),h.stop(c)}}s(0,2.4,b.reveal+1,59,53,.13),s(b.portent,b.pathComplete-.4,b.reveal+.3,175,520,.047);for(let n=0;n<X/2;n++){const l=co(n),c=[440,495,550,660,733][n%5];s(l,l+.025,l+1.15,c*1.01,c,.055),s(l,l+.04,l+.56,c*2.7,c*2.68,.018)}for(const n of[55,82.4,110])s(b.pathComplete,b.pathComplete+.19,b.pathComplete+2.5,n,n,.11);for(let n=0;n<Ne;n++){const l=no(n),c=[98,123.47,146.83,110][n%4];s(l,l+.23,l+1.6,c*1.01,c,.042),s(l,l+.37,l+1.18,c*2.99,c*3,.016)}for(let n=b.approach;n<b.impact-.8;n+=io)s(n,n+.12,n+.8,73,43,.11);for(const n of[55,58.27,82.4])s(b.reveal,b.approach+.6,b.impact+.25,n,n*.85,.09);s(b.approach,b.impact-.12,b.darkness,90,1600,.46,!0),s(b.approach,b.impact-.18,b.darkness,65,36,.2);for(const n of[...zt,b.impact]){const l=n===b.impact,c=l?b.darkness:n+.85;s(n,n+.018,c,l?120:155,l?32:48,l?.45:.23),s(n,n+.014,c,l?3800:1600,110,l?.58:.35,!0)}return s(b.impact+.2,b.impact+.27,b.darkness,62,30,.27),s(b.impact+.12,b.impact+.27,b.darkness,460,90,.22,!0),t.startRendering()}function ca(e){if(e==="altar")return la();const t=32e3,o=new OfflineAudioContext(1,t*Ee[e],t),r=0,i=Ee[e]/N.end,s=(m,d,p,u)=>{m*=i;const h=o.createOscillator(),y=o.createGain();h.frequency.setValueAtTime(p*1.7,r+m),h.frequency.exponentialRampToValueAtTime(p,r+m+d*.4),y.gain.setValueAtTime(1e-4,r+m),y.gain.exponentialRampToValueAtTime(u,r+m+.016),y.gain.exponentialRampToValueAtTime(1e-4,r+m+d),h.connect(y).connect(o.destination),h.start(r+m),h.stop(r+m+d+.01)};for(const m of[.4,1.7,2.95,4,4.86,5.62,6.26,6.8,7.27,7.68,8.05,8.4])s(m,.49,86,.09);const n=o.createBufferSource(),l=o.createBiquadFilter(),c=o.createGain();n.buffer=o.createBuffer(1,t*3,t);const f=n.buffer.getChannelData(0);for(let m=0;m<f.length;m++)f[m]=Math.random()*2-1;return n.loop=!0,l.type="bandpass",l.frequency.setValueAtTime(290,r),l.frequency.exponentialRampToValueAtTime(910,r+8.3*i),c.gain.setValueAtTime(1e-4,r),c.gain.linearRampToValueAtTime(.12,r+7.8*i),c.gain.exponentialRampToValueAtTime(1e-4,r+N.peak*i),n.connect(l).connect(c).connect(o.destination),n.start(r),n.stop(r+N.peak*i),s(N.peak,.85,179,.09),s(N.release,.56,238,.07),s(11.2,.65,357,.04),o.startRendering()}const tt=new Map;function fa(e){let t=tt.get(e);return t||(t=ca(e),tt.set(e,t),t.catch(()=>tt.delete(e))),t}function Js(){const e=new Oo("effects"),t=e.context,o=new Map;let r=null,i=null,s=0,n=!1;function l(m){const d=o.get(m);if(!d)return;i=null;const p=(performance.now()-s)/1e3;p>=Ee[m]||(o.delete(m),r=d,d.start(0,p))}function c(m,d){if(n)return;const p=t.createBufferSource();p.buffer=d,p.connect(e.destination),p.onended=()=>{p.disconnect(),r===p&&(r=null),c(m,d)},o.set(m,p),i===m&&l(m)}for(const m of["altar","cycle"])fa(m).then(d=>c(m,d)).catch(()=>{});function f(){i=null,r&&(r.stop(),r=null)}return{start(m,d){s=d,i=m,t.state==="suspended"&&t.resume().catch(()=>{}),l(m)},stop:f,dispose(){n=!0,f(),o.forEach(m=>m.disconnect()),o.clear(),e.stop()}}}const er=48,tr=64,or=new Float32Array([-3.42,-.12,30,3.42,-.12,30,-3.42,0,30,3.42,0,30,-3.42,-.12,46,3.42,-.12,46,-3.42,8,46,3.42,8,46]),ae=[-17,0,31],ar=[3.35,0,14.9],sr=[-4.17,0,20.8],Ct=[],K=[],te=[],fo=[],we=[];function V(e,t,o,r=!1,i,s){const n={at:t,size:o,turn:s,color:i??["#bfb6a0","#c7c0aa","#adae98","#d2c4af"][Math.floor(S(e.length)*4)]};e.push(n),r&&Ct.push(n)}for(const e of[-1,1])V(te,[e*24,1.1,32],[1,2.2,65],!0),V(te,[e*12,.95,64],[24,1.9,.9],!0),V(te,[e*12.82,.95,0],[22.36,1.9,.9],!0);for(const e of[-2,2])V(K,[e,2.15,.47],[1.08,4.3,1.4],!0);V(K,[0,4.55,.47],[5.65,.67,1.65],!0);V(te,[0,4.99,.47],[5.28,.22,1.47],!0);for(const e of P(32))for(const t of P(5)){const o=(t-2)*1.9+e%2*.24;V(fo,[o,-.095,e*1.94+.96],[1.875,.19,1.915],!1)}V(te,[0,-.24,32],[49,.44,65]);for(const e of[-1,1])for(const t of[7,22,33,60]){const o=e*(t===33?12:11),r=3.7+S(t+e)*2.3;V(te,[o,.3,t],[2.9,.6,2.65],!0),V(K,[o,.78,t],[2.25,.36,2.05],!0),V(te,[o,1+r*.5,t],[1.48,r,1.26],!0),V(K,[o,1.18+r,t],[1.89,.36,1.58],!0);for(const i of P(4))V(we,[o,1.67+.64*i,t-.65],[.32,.32,.055],!1,"#92afa0",[0,0,Math.PI/4])}for(const e of P(8)){const t=14.45-e*.97,o=36+e*1.25,r=58-e*.6,i=t-3.42,s=r-o;for(const n of[-1,1]){V(e<3?te:K,[n*(t-i*.5),e+.5,o+s*.5],[i,1,s],!0),V(K,[n*(t-i*.5),e+.91,o+.1],[i+.14,.19,.45],!0);for(const l of P(Math.ceil(i/1.3)))V(we,[n*(3.7+l*1.27),e+.49,o-.01],[.035,.71,.045],!1,"#666958")}V(K,[0,e+.5,(46+r)/2],[6.84,1,r-46],!0)}for(const e of P(40)){const t=30+(e+.5)*.4,o=(e+1)*.2;V(K,[0,o*.5,t],[6.84,o,.4]);for(const r of[-1,1])V(te,[r*3.23,o+.18,t],[.38,.36,.41],!0)}for(const e of[-3.5,3.5]){V(te,[e,8.28,51],[2.9,.56,4.3],!0),V(K,[e,10.63,51],[2.54,4.14,3.9],!0);for(const t of[48.9,53.1])V(K,[e,10.65,t],[1.4,4.14,.5],!0)}for(const e of P(3))V(K,[0,12.99+e*.49,51],[10.7-e*.76,.55,5.9-e*.55],!0);for(const e of[-3.2,-1.6,0,1.6,3.2])V(te,[e,14.91,51.5],[1.03,1.8,1.35],!0);V(K,[0,15.97,51.5],[7.96,.47,1.7],!0);for(const e of[48.15,53.85]){V(we,[0,13.04,e],[10.27,.32,.08],!1,"#476960");for(const t of P(19))V(we,[(t-9)*.51,13.04,e+(e<51?-.06:.06)],[.17,.17,.045],!1,"#cda86d",[0,0,Math.PI/4])}for(const e of[-1,1])for(const t of P(4))V(K,[e*(2.19-t*.25),11.39+t*.36,50.94],[.86,.38,4.26],!0);for(const e of P(6))for(const t of[-1,1]){const o=t*(3.67+e*.48);V(we,[o,8.61,48.81],[.14,.61,.095],!1,"#bca277")}for(const[e,t]of[[7.5,23],[-8,26],[15,11],[-17,15],[12,56]])for(const o of P(8)){const r=o+e+t;V(te,[e+(S(r)-.5)*3,.24+S(r+25)*.2,t+(S(r+6)-.5)*3],[.6+S(r+5),.45+S(r+31)*.4,.62+S(r+9)],!0,void 0,[.12,S(r)*2,.14])}const Pt=[[-5.75,0,9],[5.75,0,9],[-10,0,25.7],[5.7,0,27],[-4.8,8,47.4],[4.8,8,47.4],[-13.3,0,28]],mo=[{at:[4.25,.59625,16.1],size:[3.45,1.1925,1.34],turn:[0,-.13,0]},{at:[-4.17,.66,22],size:[1.32,1.32,1.11]},{at:[8.17,1.72,17.52],size:[2.83,2.18,.04],turn:[.07,0,0]},{at:[8.17,2.48,16.52],size:[2.87,.09,2.29],turn:[-.35,0,0]},...[-1.38,1.38].flatMap(e=>[{at:[8.17+e,1.05,15.44],size:[.07,2.1,.07],turn:[.038,0,0]},{at:[8.17+e,1.445,17.59],size:[.07,2.89,.07],turn:[-.028,0,0]}]),{at:[7.95,1.67,17.26],size:[1.93,1.23,.08],turn:[-.1,0,0]},{at:[7.8,.37,15.43],size:[1.41,.74,1.075],turn:[0,.15,0]},{at:[8.8,.37,16.68],size:[1.41,.74,1.075],turn:[0,-.17,0]},{at:[-8.5,.37,21.5],size:[1.41,.74,1.075],turn:[0,-.34,0]},{at:[11.36,2.93,21.26],size:[.87,6,.14],turn:[.19,0,-.12]}],pt=[-5.3,0,5],uo=[{at:[0,.27,23.85],size:[6.8,.54,3.1],color:"#8c8c7c"},{at:[0,.76,23.85],size:[5.9,.46,2.65],color:"#a9a48e"},...[-1,1].flatMap(e=>[{at:[e*2.18,1.65,24],size:[1.13,1.95,1.9],turn:[0,0,-e*.19]},{at:[e*2.88,2.8,24],size:[.76,1.25,1.55],turn:[0,0,-e*.49]}])],rr=uo.slice(0,2).map(({at:e,size:t},o)=>{const[r,i,s]=t.map(c=>c/2),n=o===0?[[-r,-i],[r,-i],[r,i-.25],[r-.28,i],[-r,i]]:[[-r,-i],[r,-i],[r-.64,i],[-r,i]],l=new Float32Array([-s,s].flatMap(c=>n.flatMap(([f,m])=>[f,m,c])));return{at:e,vertices:l}});function ma(e){return new L((e-6)*5.6-3+(S(e+812)-.5)*12,24+(6-e)*.75+(S(e+623)-.5)*20,63+(S(e+933)-.5)*19)}function po(e){return new L(e+4,36+.13*e,73+.08*e)}const ua=[["M13 65 Q9 46 17 26 L37 20 Q48 9 69 15 L83 25 88 52 79 71 57 84 22 80Z","M17 46 Q37 23 58 33 Q72 36 73 49 L87 53 71 63 58 59 Q49 75 31 72 L43 54Z","M32 44 Q46 30 61 42 Q50 54 36 49Z","M48 40 Q49 48 52 43","M21 62 L32 55 M22 68 L34 61 M65 26 L72 32"],["M13 55 Q8 34 28 22 Q51 7 74 21 Q91 30 84 58 L75 64 76 78 60 86 28 81 25 68Z","M22 54 Q13 35 36 25 Q64 15 74 36 Q85 61 58 67 Q34 72 29 49 Q28 34 46 32 Q64 30 64 46 Q63 57 50 54 Q44 52 46 45","M34 75 L42 65 M46 78 L50 69 M59 79 L62 70","M17 58 Q18 63 24 64"],["M13 36 L19 24 67 17 Q79 17 84 32 L88 62 76 77 43 83 17 74Z","M21 40 Q47 22 75 32 L78 40 62 49 47 46 29 54 19 51Z","M27 56 L33 67 38 52 M47 50 L54 60 58 48 M67 47 L72 54 76 43","M24 60 Q39 85 66 69 L79 59 M39 38 L56 34"],["M13 70 Q25 28 49 18 L75 14 Q82 15 86 22 L82 46 63 71 44 82 17 81Z","M22 73 Q38 32 75 22 Q62 49 35 66Z","M40 67 Q57 58 76 36 Q68 60 48 72Z","M43 74 L72 61 59 74 47 78 M29 66 L61 37 M30 75 L36 71"],["M12 44 Q13 25 27 22 L53 17 78 23 87 42 82 65 62 69 51 84 37 81 31 67 16 62Z","M18 42 Q43 17 78 37 Q64 59 42 58 Q28 56 18 42Z","M32 40 Q48 27 67 39 Q51 53 34 44Z","M45 36 Q42 46 51 46 Q56 45 55 37 M45 62 Q31 78 45 77 Q54 75 45 62 M68 58 L76 51"],["M16 57 Q11 39 24 24 L45 17 60 22 76 18 Q88 23 83 43 L74 55 77 69 58 81 29 78Z","M23 60 Q18 34 47 30 Q65 44 51 63 Q38 72 27 60Z","M38 61 Q26 50 40 41 Q53 38 51 50 Q50 58 43 58","M57 31 Q67 24 79 24 Q77 42 59 48 M63 58 L70 62 55 72"],["M12 57 L19 33 36 30 45 17 65 19 73 34 83 37 88 63 78 78 28 82 16 74Z","M19 59 L34 37 43 47 52 29 75 58 62 62 50 46 40 59 34 51 27 65Z","M27 71 Q38 62 50 68 Q64 74 75 64 M41 74 L49 76 62 74","M55 24 L62 29"],["M13 55 Q9 30 33 18 Q52 11 72 22 L81 35 80 47 90 58 81 63 78 76 58 83 30 77 18 69Z","M24 47 Q22 22 52 23 Q71 24 74 39 L63 42 73 49 79 57 68 60 67 69 51 73","M28 49 Q47 39 48 57 Q46 72 31 66 Q20 60 28 49Z M33 54 Q40 48 41 58 Q38 64 33 58","M53 46 Q62 40 69 47 M56 50 L61 51 M63 64 L71 64"],["M13 47 L18 31 31 28 38 18 65 16 71 26 82 28 88 49 79 70 61 80 33 78 22 69Z","M22 47 Q44 20 74 39 L79 48 Q53 73 25 56Z","M33 49 L43 49 43 40 54 40 54 34 M40 57 L50 57 50 48 60 48 60 41","M28 65 L34 70 M40 66 L45 74 M55 65 L60 70 M24 35 L31 33"],["M12 53 Q11 35 24 27 L45 24 52 15 68 19 69 30 83 33 85 55 77 71 53 82 27 76Z","M18 48 Q36 61 52 50 Q68 43 78 37 Q72 66 52 70 Q29 72 18 48Z","M27 44 Q35 27 45 35 Q50 44 41 47 Q35 48 35 41 M54 43 L58 23 65 27 63 41","M34 59 Q53 66 65 53 M26 69 L36 74"],["M12 58 Q17 29 37 24 L51 16 71 22 81 41 88 49 81 66 59 68 51 82 30 81 27 70 17 70Z","M21 57 Q24 31 45 30 Q66 28 76 52 L66 59 36 63Z","M34 51 L41 38 54 36 62 49 53 55 40 55Z","M42 47 L50 42 53 48 M34 69 L45 66 44 74 36 76Z M68 35 L74 43"],["M16 67 L14 47 20 32 35 29 39 18 56 14 68 21 70 31 83 32 86 47 72 63 64 77 44 84 23 77Z","M39 70 Q46 55 43 45 Q24 52 22 37 Q36 32 46 43 Q35 25 54 21 Q64 31 50 46 Q67 30 78 39 Q77 54 54 55 L47 71Z","M27 64 Q36 58 39 56 M50 68 Q59 60 68 60 M35 76 L46 78 60 70","M49 34 L54 26"]],pa=["M21 82 Q40 91 52 85 M27 86 L32 89","M69 15 L78 18 83 25","M16 26 L27 20 46 18","M66 70 L78 61 81 53","M20 68 Q22 76 32 78","M22 20 L32 16 43 16","M67 79 Q74 85 81 74","M19 20 L29 15 36 15","M70 19 L77 21 81 25","M18 63 L21 73 26 75","M67 71 L77 69 79 65","M21 28 L23 22 33 20"];function da(){const o=document.createElement("canvas");o.width=256*4,o.height=256*3;const r=o.getContext("2d");function i(){const f=document.createElement("canvas");f.width=f.height=256;const m=f.getContext("2d",{willReadFrequently:!0});return m.scale(2.56,2.56),m.lineJoin=m.lineCap="round",m}const s=i(),n=i(),l=i(),c=document.createElementNS("http://www.w3.org/2000/svg","path");for(let f=0;f<Ne;f++){for(const v of[s,n,l])v.clearRect(0,0,100,100);const[m,d]=[[53,79],[14,54],[78,72],[19,72],[77,65],[17,42],[20,67],[29,73],[70,68],[24,60],[66,64],[20,61]][f],p=`M${m} ${d} q4 -5 10 -3 l3 4 -3 6 -6 1 -5 -4z`,u=`M${m+4} ${d+2} l1 0 M${m+8} ${d} l1 0`,h=[...ua[f],pa[f],p,u];for(let v=0;v<h.length;v++){const w=h[v],C=new Path2D(w),k=v===0,A=k?3.65:v===1?3.2:1.75;if(v<2){const z=s.createLinearGradient(18,22,78,81);z.addColorStop(0,k?"#353535":"#595959"),z.addColorStop(.55,k?"#0f0f0f":"#232323"),z.addColorStop(1,k?"#292929":"#3c3c3c"),s.fillStyle=z,s.fill(C)}s.lineWidth=A+1.2,s.strokeStyle="#444",s.stroke(C),s.lineWidth=A,s.strokeStyle=k?"#7b7b7b":"#bbb",s.stroke(C),s.save(),s.translate(-.48,.6),s.lineWidth=A*.34,s.strokeStyle=k?"#d2d2d2":"#fff",s.stroke(C),s.restore(),n.save(),n.shadowColor="#fff",n.shadowBlur=11,n.strokeStyle="#aaa",n.lineWidth=A+1.2,n.stroke(C),n.restore(),c.setAttribute("d",w);const Q=c.getTotalLength(),_=Math.ceil(Q/1.45);for(let z=0;z<=_;z++){const T=c.getPointAtLength(Q*z/_),F=Math.round(238*(v+z/_)/h.length)+8;l.fillStyle="rgb("+F+","+F+","+F+")",l.beginPath(),l.arc(T.x,T.y,A*.5+3.1,0,Math.PI*2),l.fill()}}const y=s.getImageData(0,0,256,256).data,j=n.getImageData(0,0,256,256).data,g=l.getImageData(0,0,256,256).data,x=r.createImageData(256,256);for(let v=0;v<x.data.length;v+=4){const w=v/4%256,C=Math.floor(v/(256*4)),k=.82+.12*Math.sin(.06*w+.08*C+2.7*Math.sin(.054*C))+.06*Math.cos(.74*w-.62*C);x.data[v]=y[v]*y[v+3]/255*k,x.data[v+1]=j[v+3],x.data[v+2]=g[v+3]>0?g[v]:Math.round(150+65*C/256),x.data[v+3]=255}r.putImageData(x,f%4*256,Math.floor(f/4)*256)}return new Ht(o)}function ha(){const e=[],t=[],o=[],r=[],i=[];function s(l,c,f,m,d,p){const u=po(l);u.y+=c;const h=e.length/3;for(const[y,j]of[[0,0],[1,0],[1,1],[0,1]])e.push(u.x,u.y,u.z),t.push(y,j),o.push(p%4,2-Math.floor(p/4),p<0?-1:no(p)),r.push(f,m,d);i.push(h,h+1,h+2,h,h+2,h+3)}s(9,11.6,73,23,0,-1);for(let l=0;l<Ne;l++){const c=Math.floor(l/2),f=l%2===1,m=39-c*11.9+(f?1.6:0),d=1.45*Math.sin(c*Math.PI/5),u=f&&c===2||!f&&c===3?15:12.6+.55*Math.cos(l*1.9);s(m,d+(f?19.2:5.4),u*(f?.87:.93),u,.044*Math.sin(l*2.1),l)}const n=new xe;return n.setAttribute("position",new I(e,3)),n.setAttribute("uv",new I(t,2)),n.setAttribute("cell",new I(o,3)),n.setAttribute("shape",new I(r,3)),n.setIndex(i),n}const xa=`
attribute vec3 cell,shape;
uniform float time;
varying vec2 sampleAt, local;
varying float age;
flat varying float sunrise;
void main(){
  vec4 eye=modelViewMatrix*vec4(position,1.);
  float c=cos(shape.z),s=sin(shape.z);
  eye.xy+=mat2(c,s,-s,c)*((uv-.5)*shape.xy);
  gl_Position=projectionMatrix*eye;
  sampleAt=(cell.xy+uv)/vec2(4.,3.);
  local=uv;
  age=time-cell.z;
  sunrise=step(cell.z,-.5);
}`,va=`
${kt}
uniform sampler2D atlas;
uniform float time, fade, phase, pulse, motion;
varying vec2 sampleAt, local;
varying float age;
flat varying float sunrise;
void main(){
  vec3 silver=celestial(phase);
  if(sunrise>.5){
    float rise=clamp((time-${b.pathComplete.toFixed(1)})/1.65,0.,1.);
    float edge=sin(3.14159*local.x)*sin(3.14159*local.y);
    float front=local.y-rise+.08*cos(5.*local.x);
    float light=exp(-27.*front*front)*edge*edge*sin(3.14159*rise);
    gl_FragColor=vec4(silver,light*.5*motion*fade);
    return;
  }
  vec3 mark=texture2D(atlas,sampleAt).rgb;
  float progress=clamp(age/${ut.toFixed(2)},0.,1.);
  float reveal=mix(smoothstep(0.,1.,progress),smoothstep(mark.b-.045,mark.b+.045,progress*1.05),motion);
  float tip=exp(-24.*abs(progress-mark.b))*sin(3.14159*progress)*motion;
  float complete=smoothstep(.72,1.,progress)*exp(-2.8*max(0.,age-${ut.toFixed(2)}))*motion;
  float all=smoothstep(-.25,.12,time-${b.glyphsComplete.toFixed(1)})*exp(-2.5*max(0.,time-${b.glyphsComplete.toFixed(1)}-.12))*motion;
  float mist=exp(-5.8*dot(local-.5,local-.5)*4.)*sin(3.14159*local.x)*sin(3.14159*local.y);
  float grain=.91+.09*sin(dot(local,vec2(53.,72.))+sin(local.x*42.));
  vec3 rim=mix(silver,vec3(.92,.94,.79),.26*(1.-phase));
  vec3 light=grain*(rim*mark.r*.91+silver*mark.g*.105)*(1.+.46*pulse+.73*complete+.49*all);
  light+=silver*(mark.g*.9*tip+mist*(.10*complete+.06*all));
  gl_FragColor=vec4(light,reveal*fade);
}`;function ga(){const e=se(),t=Ue(),o=M.useRef(!1),r=M.useRef(null),i=M.useRef(null),s=M.useMemo(da,[]),n=M.useMemo(ha,[]),l=M.useMemo(()=>({atlas:{value:s},time:{value:0},phase:{value:0},pulse:{value:0},fade:{value:0},motion:{value:1}}),[s]);return M.useEffect(()=>()=>{s.dispose(),n.dispose()},[s,n]),oe(()=>{if(!r.current||!i.current)return;const c=e.kind==="altar"&&e.t>=b.pathComplete&&e.fade>0;r.current.visible=!o.current||c;const f=i.current.uniforms;f.time.value=e.t,f.fade.value=c?e.fade:0,f.phase.value=We(e.t),f.pulse.value=t?0:lo(e.t),f.motion.value=t?0:1}),a.jsx("mesh",{ref:r,geometry:n,name:"maya-sky-glyphs",frustumCulled:!1,renderOrder:2,onAfterRender:()=>{o.current=!0},children:a.jsx("shaderMaterial",{ref:i,uniforms:l,vertexShader:xa,fragmentShader:va,transparent:!0,blending:de,toneMapped:!1,depthWrite:!1})})}const ya=[1.95,.919,24.9],De=Array.from({length:X},(e,t)=>{const o=t-(X-1)/2;return po(Math.sign(o)*(.86+(Math.abs(o)-.5)*6.8))}),ba=De.map((e,t)=>{const o=Math.sign(t-(X-1)/2),r=Math.min(t,X-1-t);return e.clone().add(new L(o*(17+r*8),(17+r*8)*.26,0))}),Ma=De.map((e,t)=>co(t));function wa(){const e=[],t=[],o=[],r=[];function i(n,l){const c=e.length/3;for(const[f,m]of[[0,-1],[1,-1],[1,1],[0,1]])e.push(...De[l].toArray()),t.push(n,l),o.push(f,m);r.push(c,c+1,c+2,c,c+2,c+3)}for(let n=0;n<X;n++)i(0,n),n+1<X&&i(1,n),i(2,n),i(3,n);i(4,0);const s=new xe;return s.setAttribute("position",new I(e,3)),s.setAttribute("schedule",new I(t,2)),s.setAttribute("uv",new I(o,2)),s.setIndex(r),s}const ja=`
attribute vec2 schedule;
uniform vec3 origin[${X}], target[${X}], mirror;
uniform float arrival[${X}], time, motion, fade, ignite, red;
varying vec2 local;
flat varying float kind;
varying float strength, heat, station, knot;
float progress(int i,float t){
  float end=arrival[i];
  float pair=min(float(i),float(${X-1}-i));
  return smoothstep(${b.portent.toFixed(1)}+pair*.61,end,t);
}
vec3 travel(int i,float t){
  return mix(origin[i],target[i],progress(i,t));
}
void main(){
  kind=schedule.x;
  int i=int(schedule.y+.5), next=min(i+1,${X-1});
  float p=progress(i,time);
  local=vec2(2.*uv.x-1.,uv.y);
  station=float(i);
  heat=smoothstep(.8,8.9,time);
  knot=motion*exp(-5.*abs(time-arrival[i]));
  strength=1.;
  vec3 a=target[i], b=a;
  float radius=1., width=.12;
  if(kind==0.){
    a=mix(a,travel(i,time),motion);
    strength=mix(p,1.,motion);
    radius=(1.25+.33*cos(station*2.6))*(1.+.42*p+.68*ignite+.5*knot);
  }else if(kind==1.){
    float joined=max(arrival[i],arrival[next]);
    float join=smoothstep(joined,joined+.18,time);
    if(arrival[i]>arrival[next]){a=target[next];next=i;}
    b=mix(a,target[next],mix(1.,join,motion));
    strength=join;
    width=.14+.21*ignite;
    station+=uv.x;
  }else if(kind==2.){
    b=travel(i,time-.35); a=travel(i,time);
    strength=motion*smoothstep(.015,.45,length(a-b));
    width=.21;
  }else if(kind==3.){
    a=origin[i]; strength=(1.-motion)*(1.-p); radius=1.25+.33*cos(station*2.6);
  }else if(kind==4.){
    a=mirror+vec3(local.x*.72,.002,local.y*.55);
  }
  vec4 eye=modelViewMatrix*vec4(a,1.);
  if(kind==1. || kind==2.){
    vec4 end=modelViewMatrix*vec4(b,1.);
    vec2 d=end.xy*(-eye.z)-eye.xy*(-end.z);
    eye=mix(eye,end,uv.x);
    eye.xy+=vec2(-d.y,d.x)/max(.0001,length(d))*uv.y*width;
  }else if(kind==0. || kind==3.)eye.xy+=local*radius;
  // 궤적·실·표면이 아직 빛나지 않을 때는 픽셀 처리도 생략한다.
  bool hidden=fade<=0. || strength<=0.;
  gl_Position=hidden?vec4(2.,2.,2.,1.):projectionMatrix*eye;
}`,za=`
${kt}
uniform float time, fade, ignite, red, motion, pulse;
varying vec2 local;
flat varying float kind;
varying float strength, heat, station, knot;
void main(){
  float r=length(local), across=abs(local.y);
  vec3 amber=celestial(red), pearl=mix(amber,vec3(1.),.45), jade=amber;
  vec3 color;
  float breath=1.+.28*pulse;
  if(kind==0. || kind==3.){
    float halo=exp(-4.6*r)*(1.-smoothstep(.68,1.,r));
    float rays=exp(-min(abs(local.x),across)*58.)*exp(-r*4.);
    color=amber*halo*(.62+heat+.9*ignite)+pearl*(2.8*exp(-97.*r*r)+1.35*rays);
    float ring=exp(-38.*abs(r-(.16+.82*(1.-ignite))));
    color=(color+amber*ring*ignite*.65)*(breath+.85*ignite+.95*knot);
  }else if(kind==1. || kind==2.){
    float front=(time-${b.pathComplete.toFixed(1)})*9.;
    float flow=exp(-1.4*abs(front-station))*motion;
    color=(jade*.38*exp(-3.*across)+pearl*.92*exp(-14.*across))*(1.-smoothstep(.7,1.,across));
    if(kind==2.)color=2.8*(.5-.5*local.x)*amber*exp(-2.8*across)*(1.-smoothstep(.78,1.,across));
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
}`;function ka(){const e=M.useMemo(wa,[]),t=se(),o=Ue(),r=M.useRef(null),i=M.useRef(!1),s=M.useRef(null),n=M.useMemo(()=>({origin:{value:ba},target:{value:De},arrival:{value:Ma},mirror:{value:new L(...ya)},time:{value:0},fade:{value:0},motion:{value:1},ignite:{value:0},red:{value:0},pulse:{value:0}}),[]);return M.useEffect(()=>()=>e.dispose(),[e]),oe(()=>{if(!r.current||!s.current||(r.current.visible=!i.current||t.kind==="altar",!r.current.visible))return;const l=s.current.uniforms;l.time.value=t.t,l.fade.value=t.kind==="altar"?t.light:0,l.motion.value=o?0:1,l.ignite.value=(o?0:1)*Math.exp(-1.8*Math.abs(t.t-b.pathComplete)),l.pulse.value=o?0:lo(t.t),l.red.value=We(t.t)}),a.jsx("mesh",{ref:r,name:"maya-mirror-star-path",geometry:e,frustumCulled:!1,renderOrder:2,onAfterRender:()=>{i.current=!0},children:a.jsx("shaderMaterial",{ref:s,uniforms:n,vertexShader:ja,fragmentShader:za,side:ve,forceSinglePass:!0,transparent:!0,blending:de,depthWrite:!1,toneMapped:!1})})}const qe=D("#987445",.53,.42),$e=D("#447467",.72,.22),dt=jt("#e5ba73",.92),ho=jt("#8cddc1",1.14);function je(){const e=Ue(),t=M.useRef(e);return M.useEffect(()=>{t.current=e},[e]),t}const xo=[];for(const e of P(6))for(const t of P(23)){const o=W*(t+e*.5)/23,r=3.6-e*.14;xo.push({at:[r*Math.sin(o),e*1.24+.58,r*Math.cos(o)],size:[.92,1.01,.18],turn:[0,o,0],color:e%2?"#aaa48d":"#b9b298"})}function Sa({stone:e}){return a.jsxs("group",{position:ae,children:[a.jsx(ee,{parts:xo,material:e.damp}),P(6).map(t=>a.jsxs("group",{"position-y":t*1.24,children:[a.jsx("mesh",{"position-y":.6,material:t<2?e.damp:e.dry,receiveShadow:!0,castShadow:!0,children:a.jsx("cylinderGeometry",{args:[3.47-t*.14,3.67-t*.14,1.2,28]})}),a.jsx("mesh",{"position-y":1.16,material:e.dry,children:a.jsx("cylinderGeometry",{args:[3.58-t*.14,3.61-t*.14,.16,28]})})]},t)),P(10).map(t=>{const o=t*W/10;return a.jsxs("group",{position:[Math.cos(o)*2.37,8.81,Math.sin(o)*2.37],"rotation-y":-o,children:[a.jsx("mesh",{material:e.damp,castShadow:!0,children:a.jsx("boxGeometry",{args:[.68,2.95,.65]})}),a.jsx("mesh",{material:qe,"position-y":1.3,children:a.jsx("boxGeometry",{args:[.83,.16,.9]})})]},t)}),a.jsx("mesh",{"position-y":10.42,material:e.dry,castShadow:!0,children:a.jsx("cylinderGeometry",{args:[3.18,3.36,.53,32]})}),a.jsx("mesh",{"position-y":10.77,material:$e,children:a.jsx("cylinderGeometry",{args:[2.74,3.1,.26,32]})}),a.jsx("mesh",{"position-y":11.66,material:qe,children:a.jsx("cylinderGeometry",{args:[.26,.64,1.62,16]})})]})}function ot(){this.frustumCulled=!0}function Aa({on:e}){const t=M.useRef(null),o=je(),r=se();return oe(()=>{t.current&&(t.current.rotation.y=.22+(o.current?0:1.43*(e?1:r.aligned)))}),a.jsx("group",{position:ae,children:a.jsxs("group",{ref:t,position:[0,13.04,0],"rotation-z":.35,children:[[0,.95].map((i,s)=>a.jsx("mesh",{frustumCulled:!1,onAfterRender:ot,rotation:[.45,i,.25],material:s?qe:dt,children:a.jsx("torusGeometry",{args:[1.62+s*.25,.064,6,60]})},s)),a.jsx("mesh",{frustumCulled:!1,onAfterRender:ot,material:ho,children:a.jsx("sphereGeometry",{args:[.29,16,12]})}),a.jsx("mesh",{frustumCulled:!1,onAfterRender:ot,position:[1.52,.53,0],material:dt,children:a.jsx("sphereGeometry",{args:[.18,12,8]})})]})})}function Ca(){const e=[],t=[],o=[],r=[[0,.2,0],[.13,.29,0],[.31,.19,.035],[.49,.13,-.018],[.67,.066,.06],[.83,.008,.14]],i=["#f8903d","#ffba55","#ffd58b","#f7aa51","#ef863b","#d45d27"];for(const[n,[l,c,f]]of r.entries())for(const m of P(10)){const d=W*m/10;if(e.push(f+Math.cos(d)*c,l,Math.sin(d)*c*.79),new U(i[n]).multiplyScalar(1.65).toArray(t,t.length),n>0){const p=n*10+m,u=n*10+(m+1)%10;o.push(p-10,p,u-10,u-10,p,u)}}const s=new xe;return s.setIndex(o),s.setAttribute("position",new I(e,3)),s.setAttribute("color",new I(t,3)),s.computeVertexNormals(),s}function Pa(){const e=M.useMemo(Ca,[]),t=M.useRef(null),o=je(),r=M.useRef(0);return M.useEffect(()=>()=>e.dispose(),[e]),oe((i,s)=>{o.current||!t.current||(r.current+=s,t.current.children.forEach((n,l)=>{n.scale.y=1+.105*Math.sin(r.current*6.2+l*3)+.038*Math.sin(r.current*13+l),n.rotation.z=.065*Math.sin(r.current*3.6+l)}))}),a.jsx("group",{ref:t,children:Pt.map(([i,s,n])=>a.jsx("mesh",{position:[i,s+2.08,n],geometry:e,children:a.jsx("meshBasicMaterial",{vertexColors:!0})},[i,n].join("/")))})}function La(){return a.jsx(a.Fragment,{children:Pt.map(([e,t,o])=>a.jsxs("group",{position:[e,t,o],children:[a.jsx("mesh",{"position-y":.18,material:$e,children:a.jsx("cylinderGeometry",{args:[.45,.58,.36,8]})}),a.jsx("mesh",{"position-y":1.04,material:qe,children:a.jsx("cylinderGeometry",{args:[.17,.29,1.45,8]})}),a.jsx("mesh",{"position-y":1.89,material:$e,children:a.jsx("cylinderGeometry",{args:[.59,.19,.42,12]})})]},[e,o].join("/")))})}const Ra="varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",Qa=`
uniform float night, red, heat;
varying vec3 ray;
void main(){
 vec3 d=normalize(ray);
 float h=d.y;
 vec3 col=mix(vec3(.72,.50,.30),vec3(.095,.26,.28),smoothstep(-.09,.24,h));
 col=mix(col,vec3(.025,.071,.11),smoothstep(.22,.79,h));
 float s=max(0.,dot(d,normalize(vec3(-.48,.26,.86))));
 col+=vec3(.95,.55,.22)*pow(s,40.)*.52+vec3(1.,.77,.48)*smoothstep(.9993,.9997,s);
 col=mix(col,vec3(.012,.028,.065)+vec3(.045,.032,.03)*(1.-smoothstep(-.1,.32,h)),night);
 col=mix(col,vec3(.064,.008,.017)+vec3(.34,.033,.014)*pow(1.-clamp(h,0.,1.),1.6),red);
 col+=vec3(.74,.16,.019)*heat*(.16+.84*pow(1.-clamp(h,0.,1.),2.));
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;function Fa(){const t=new Uint8Array(4096);for(let r=0;r<64;r++)for(let i=0;i<64;i++){const s=(i+.5)*2/64-1,n=(r+.5)*2/64-1,l=s*s+n*n,c=.91*Math.exp(-13*l)+.09*Math.exp(-3.8*l);t[r*64+i]=Math.round(255*c*Math.max(0,1-l))}const o=new Po(t,64,64,Lo);return o.minFilter=o.magFilter=Ro,o.needsUpdate=!0,o}const Ga=`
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
}`,_a=`
${kt}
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
}`;function Ta({on:e,low:t}){const o=M.useRef(null),r=M.useRef(null),i=je(),s=M.useMemo(()=>{const g=[],x=[],v=[];for(const w of P(350)){const C=S(w+720);if(t&&w>=140&&C<.91)continue;const k=W*S(w+14),A=.16+S(w+420)*1.32,Q=49+28*S(w+608);x.push(C),g.push(Math.cos(k)*Q*Math.cos(A),Q*Math.sin(A),Math.sin(k)*Q*Math.cos(A))}for(const w of P(t?70:165))v.push((S(w+34)-.5)*44,.45+S(w+20)**2*7,3+S(w+240)*54);return{stars:g,magnitude:x,dust:v}},[t]),n=M.useRef(null),l=M.useMemo(()=>{const g=new Float32Array(39),x=new Float32Array(39);for(let v=0;v<13;v++){g.set([(v-6)*2.1-8,19+(6-v)*.55,45],v*3);const w=ma(v);x.set([w.x-g[v*3],w.y-g[v*3+1],w.z-g[v*3+2]],v*3)}return{coordinates:g,offsets:x,vertices:g.slice()}},[]),c=M.useRef(0),f=se(),m=M.useRef(-1),d=M.useRef(null),p=M.useRef(null),u=M.useMemo(Fa,[]);M.useEffect(()=>()=>u.dispose(),[u]);const h=M.useMemo(()=>({profile:{value:u},altarNight:{value:0},night:{value:0},time:{value:0},pixelRatio:{value:1},red:{value:0}}),[u]),y=M.useRef(null),j=M.useMemo(()=>({night:{value:0},red:{value:0},heat:{value:0}}),[]);return oe(({gl:g},x)=>{if(!o.current||!r.current)return;i.current||(c.current+=x),o.current.position.set(Math.sin(c.current*.29)*.36,Math.sin(c.current*.52)*.23,Math.cos(c.current*.26)*.32);const v=f.light*(f.kind==="altar"?.98:.58);if(y.current){const k=y.current.uniforms,A=f.kind==="altar";k.night.value=v,k.heat.value=A?St(f.t):0,k.red.value=A?We(f.t)*f.fade:0}if(p.current){const{uniforms:k}=p.current;k.night.value=f.kind==="altar"?v*.9:v,k.time.value=c.current,k.altarNight.value=f.kind==="altar"?v:0,k.red.value=y.current?.uniforms.red.value??0,k.pixelRatio.value=g.getPixelRatio()}d.current&&(d.current.size=(.22+.055*f.aligned)*(f.kind==="altar"?1-f.light:1),d.current.color.setRGB(1,.74,.43).multiplyScalar(1+2.4*f.aligned)),n.current&&(n.current.visible=f.kind!=="altar"||f.light<.85);const w=i.current||f.kind==="altar"?1:1-f.aligned;if(n.current&&w!==m.current){m.current=w;const k=n.current.geometry.attributes.position;for(let A=0;A<13;A++){const Q=A*3,_=l.coordinates,z=l.offsets;k.setXYZ(A,_[Q]+w*z[Q],_[Q+1]+w*z[Q+1],_[Q+2]+w*z[Q+2])}k.needsUpdate=!0}const C=e?.3:.61*f.aligned;r.current.rotation.z=-.12+(i.current?0:C)}),a.jsxs(a.Fragment,{children:[a.jsx(ka,{}),a.jsx(ga,{}),a.jsxs("mesh",{position:[0,0,32],renderOrder:-100,children:[a.jsx("sphereGeometry",{args:[91,48,24]}),a.jsx("shaderMaterial",{ref:y,uniforms:j,side:Xt,depthWrite:!1,vertexShader:Ra,fragmentShader:Qa})]}),a.jsxs("points",{ref:n,frustumCulled:!1,children:[a.jsx("bufferGeometry",{children:a.jsx("bufferAttribute",{attach:"attributes-position",args:[l.vertices,3]})}),a.jsx("pointsMaterial",{ref:d,size:.22,color:"#f5cf90",fog:!1,toneMapped:!1})]}),a.jsx("group",{position:[0,0,32],children:a.jsxs("points",{name:"maya-night-stars",children:[a.jsxs("bufferGeometry",{children:[a.jsx("float32BufferAttribute",{attach:"attributes-position",args:[s.stars,3]}),a.jsx("float32BufferAttribute",{attach:"attributes-magnitude",args:[s.magnitude,1]})]}),a.jsx("shaderMaterial",{ref:p,uniforms:h,vertexShader:Ga,fragmentShader:_a,toneMapped:!1,transparent:!0,blending:de,depthWrite:!1})]})}),a.jsxs("group",{position:[ae[0],13.04,ae[2]],ref:r,children:[a.jsx("mesh",{rotation:[0,.24,-.21],material:$e,children:a.jsx("torusGeometry",{args:[11.4,.025,4,72,.97*Math.PI]})}),[.17,.61,1.16,1.77,2.33,2.75].map((g,x)=>a.jsx("mesh",{position:new L(11.4*Math.cos(g),11.4*Math.sin(g),0).applyEuler(Va),material:x===2?dt:ho,children:a.jsx("sphereGeometry",{args:[x===2?.38:.13,12,8]})},g))]}),a.jsxs("points",{ref:o,children:[a.jsx("bufferGeometry",{children:a.jsx("float32BufferAttribute",{attach:"attributes-position",args:[s.dust,3]})}),a.jsx("pointsMaterial",{size:.055,color:"#e5d59b",transparent:!0,opacity:.75,blending:de,depthWrite:!1})]})]})}const Va=new Co(0,.24,-.21),be=D("#aa8248",.44,.59),ht=D("#514c42",.78,.26);function at({outer:e,inner:t,index:o,on:r,stone:i}){const s=M.useRef(null),n=r?[.61,-.87,1.22][o]:0,l=je(),c=se(),f=M.useMemo(()=>({value:0}),[]),m=M.useMemo(()=>{const j=be.clone();return j.customProgramCacheKey=()=>"maya-inlay",j.onBeforeCompile=g=>{g.uniforms.uProgress=f,g.vertexShader=`varying float sector;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sector = fract(atan(instanceMatrix[3].x,instanceMatrix[3].y)/6.2831853+1.);`),g.fragmentShader=`uniform float uProgress; varying float sector;
`+g.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(.22,.92,.68)*smoothstep(sector,sector+.035,uProgress);`)},j},[f]);M.useEffect(()=>()=>m.dispose(),[m]),oe(()=>{const j=o===1?-1:1,g=ce.smootherstep(c.t,0,N.peak)*j*W*(c.kind==="altar"?o+1:1),x=W/[23,15,9][o];s.current&&(s.current.rotation.z=l.current?n:n+g+x*c.aligned),f.value=r?1.04:ce.smoothstep(c.t,N.build,N.peak)*c.fade*1.04});const d=[23,15,9][o],p=.64-o*.056,u=M.useMemo(()=>[[t+.07,-p/2],[e-.065,-p/2],[e,-p/2+.09],[e,p/2-.065],[e-.07,p/2],[t+.06,p/2],[t,p/2-.07],[t,-p/2+.08],[t+.07,-p/2]].map(([j,g])=>new Fo(j,g)),[t,e,p]),h=M.useMemo(()=>{const j=P(d).map(x=>{const v=new Go(u,7,x*W/d+.007,W/d-.014),{uv:w,position:C,normal:k}=v.attributes;for(let A=0;A<C.count;A++){const Q=C.getX(A),_=C.getY(A),z=C.getZ(A);Math.abs(k.getY(A))>.48?w.setXY(A,Q*.35+x*.13,z*.54):w.setXY(A,Math.atan2(Q,z)*e*.36,_*.53)}return v}),g=_o(j);return j.forEach(x=>x.dispose()),g},[u,d,e]);M.useEffect(()=>()=>h.dispose(),[h]);const y=M.useMemo(()=>{const j=[];for(const g of P(d)){const x=(g+.5)*W/d,v=(e+t)/2;for(const w of P(1+(g*7+o)%3)){const C=(w-1)*.123;j.push({at:[Math.sin(x)*v+Math.cos(x)*C,-Math.cos(x)*v+Math.sin(x)*C,-p/2-.026],size:[.069,(g+o)%4===0?.12:.31,.053],turn:[0,0,x],color:g%6===0?"#644a2b":"#decba1"})}}return j},[e,t,o,d,p]);return a.jsxs("group",{ref:s,"position-z":-o*.21,children:[a.jsx("mesh",{geometry:h,"rotation-x":-Math.PI/2,material:o===1?i.damp:i.dry,castShadow:!0,receiveShadow:!0}),a.jsx(ee,{parts:y,material:m}),o===0&&a.jsx(ee,{parts:go,material:ht}),a.jsx("mesh",{"position-z":-p/2+.012,material:be,children:a.jsx("torusGeometry",{args:[t+.043,.039,6,96]})}),a.jsx("mesh",{"position-z":-p/2+.025,material:ht,children:a.jsx("torusGeometry",{args:[e-.073,.023,5,96]})})]})}const vo=[],go=[];for(const e of P(24)){const t=W*e/24,o=(r,i)=>[Math.sin(t)*r,Math.cos(t)*r,i];vo.push({at:o(1.11,-.69),size:[e%2?.075:.12,e%2?.44:.67,.11],turn:[0,0,-t],color:e%2?"#c1b08a":"#e4c581"}),go.push({at:o(4.08,-.35),size:[.24,.24,.065],turn:[0,0,.785-t],color:e%3?"#538776":"#ad9c77"})}function Ba({stone:e,on:t}){const o=se(),r=M.useMemo(()=>be.clone(),[]);return M.useEffect(()=>()=>r.dispose(),[r]),oe(()=>{r.emissive.setRGB(1,.57,.18).multiplyScalar(t?1.35:o.aligned*1.35)}),a.jsxs(a.Fragment,{children:[a.jsx(ee,{parts:uo,material:e.damp,cut:!0,shadow:!0}),a.jsxs("group",{position:[0,5.1,24],children:[a.jsx("mesh",{"position-z":.25,material:e.damp,"rotation-x":Math.PI/2,children:a.jsx("cylinderGeometry",{args:[4.34,4.42,.62,72]})}),a.jsx("mesh",{"position-z":.61,material:ht,children:a.jsx("torusGeometry",{args:[3.49,.085,5,64]})}),a.jsx("mesh",{"position-z":.61,material:be,children:a.jsx("torusGeometry",{args:[1.92,.07,5,56]})}),a.jsx("mesh",{"position-z":.59,material:e.dry,"rotation-x":Math.PI/2,children:a.jsx("cylinderGeometry",{args:[1.53,1.65,.34,20]})}),a.jsx("mesh",{"position-z":-.52,material:e.dry,"rotation-x":Math.PI/2,children:a.jsx("cylinderGeometry",{args:[1.48,1.56,.24,48]})}),a.jsx(ee,{parts:vo,material:be}),a.jsx("mesh",{"position-z":-.73,material:e.damp,"rotation-x":Math.PI/2,children:a.jsx("cylinderGeometry",{args:[.83,.93,.22,24]})}),a.jsx("mesh",{"position-z":-.89,material:be,children:a.jsx("torusGeometry",{args:[.7,.072,6,48]})}),a.jsx("mesh",{"position-z":-.84,material:e.dry,scale:[1,1,.47],children:a.jsx("icosahedronGeometry",{args:[.61,1]})}),a.jsx(at,{outer:4.35,inner:3.48,index:0,on:t,stone:e}),a.jsx(at,{outer:3.45,inner:2.56,index:1,on:t,stone:e}),a.jsx(at,{outer:2.52,inner:1.69,index:2,on:t,stone:e}),a.jsx("mesh",{material:r,"position-z":-.72,children:a.jsx("torusGeometry",{args:[1.66,.065,8,96]})})]}),a.jsx(mt,{position:[0,.77,22.49],rotationY:Math.PI,size:[2.92,.37],label:{background:"#292822",lines:[{text:"창작 문양 · 실제 마야 문자가 아님",size:22,color:"#e2d4ae"}]}}),a.jsx(mt,{position:[0,.3,22.28],rotationY:Math.PI,size:[1.75,.27],label:{background:"#302e27",lines:[{text:"달력 주기 전시 모형",size:20,color:"#dfcba2"}]}})]})}const Ia=new Qo(1,1,1,32,1,!0);function Ea({start:e,end:t,width:o,alpha:r}){const i=se(),s=new L(...e),n=new L(...t),l=s.clone().sub(n),c=l.length(),f=new Kt().setFromUnitVectors(new L(0,1,0),l.normalize()),m=M.useMemo(()=>new Ze({uniforms:{strength:{value:r}},transparent:!0,depthWrite:!1,side:ve,blending:de,vertexShader:"varying vec3 vLocal; varying vec3 vView; varying vec3 vNormal; void main(){vLocal=position; vec4 mv=modelViewMatrix*vec4(position,1.0);vView=-mv.xyz;vNormal=normalMatrix*normal;gl_Position=projectionMatrix*mv;}",fragmentShader:"varying vec3 vLocal; varying vec3 vView; varying vec3 vNormal; uniform float strength; void main(){float edge=pow(abs(dot(normalize(vNormal),normalize(vView))),1.8);float taper=smoothstep(-.5,-.15,vLocal.y)*(1.0-smoothstep(.24,.51,vLocal.y));gl_FragColor=vec4(vec3(.96,.71,.36),edge*taper*strength);}"}),[r]);return oe(()=>{const d=i.kind==="altar";let p=r+.095*i.aligned;d&&(p=r*(1-i.light)),m.uniforms.strength.value=p}),M.useEffect(()=>()=>m.dispose(),[m]),a.jsx("mesh",{geometry:Ia,material:m,position:s.lerp(n,.5),quaternion:f,scale:[o,c,o]})}function qa({dry:e,damp:t}){return a.jsxs(a.Fragment,{children:[a.jsx(ee,{parts:te,material:t,shadow:!0}),a.jsx(ee,{parts:K,material:e,shadow:!0}),a.jsx(ee,{parts:fo,material:e}),a.jsx(ee,{parts:we,material:D("#d5c894",.63,.15)})]})}function $a(e){const t=document.createElement("canvas");t.width=384,t.height=512;const o=t.getContext("2d");o.fillStyle="#c6b995",o.fillRect(0,0,384,512);const r=o.createLinearGradient(0,0,384,0);r.addColorStop(e===1?0:1,"#a69775"),r.addColorStop(e===1?.13:.87,"#dacfad"),o.fillStyle=r,o.fillRect(0,0,384,512),o.strokeStyle="#aaa58f",o.lineWidth=.7;for(let s=23;s<369;s+=16)o.beginPath(),o.moveTo(s,51),o.lineTo(s,464),o.stroke();for(let s=55;s<467;s+=16)o.beginPath(),o.moveTo(22,s),o.lineTo(361,s),o.stroke();if(o.fillStyle="#484b40",o.font="bold 20px monospace",o.fillText(e===1?"A-01   /   07":"24 m   /   N",24,36),o.strokeStyle="#53594b",o.lineWidth=2.1,e===1){o.save(),o.translate(184,223),o.rotate(-.13);for(let s=0;s<6;s++)o.strokeRect(-137+s*14,-93+s*10,274-s*28,186-s*20);for(let s=0;s<14;s++)o.beginPath(),o.moveTo(-25,36+s*6),o.lineTo(25,36+s*6),o.stroke();o.restore()}else for(let s=0;s<14;s++){o.beginPath();for(let n=26;n<=355;n+=4){const l=128+s*12+Math.sin(n*.019+s*.11)*24+Math.sin(n*.047-s*.17)*9;n===26?o.moveTo(n,l):o.lineTo(n,l)}o.stroke()}o.lineWidth=3,o.strokeRect(25,394,108,8);for(let s=25;s<134;s+=36)o.fillRect(s,394,18,8);o.font="16px monospace",o.fillText("0       5 m",25,426),o.fillText(e===1?"A  /  16.0":"B  /  24.0",232,461);const i=new Ht(t);return i.colorSpace=Jt,i.anisotropy=4,i}function yo({side:e}){const t=M.useMemo(()=>$a(e),[e]);return M.useEffect(()=>()=>t.dispose(),[t]),a.jsxs("mesh",{position:[e*.265,.108,0],rotation:[-Math.PI/2,0,Math.PI],receiveShadow:!0,children:[a.jsx("planeGeometry",{args:[.512,.682]}),a.jsx("meshStandardMaterial",{map:t,roughness:.93})]})}const Z=new To({color:"#c5b396",roughness:.83}),O=D("#494940",.66,.46),me=D("#c0a36c",.51,.47),Za=D("#d1c6a5",.89),Et=D("#694c35",.87),Ua=D("#756f53",.96),xt=D("#dfd2a5",.92),Na=jt("#ffc27a",3.7);function B({at:e,size:t,mat:o,turn:r}){return a.jsx("mesh",{position:e,scale:t,rotation:r,geometry:to,material:o,receiveShadow:!0,castShadow:!0})}function $({a:e,b:t,r:o,mat:r}){const i=new L(...t).sub(new L(...e)),s=i.length(),n=new L(...e).lerp(new L(...t),.5);return a.jsx("mesh",{position:n,quaternion:new Kt().setFromUnitVectors(new L(0,1,0),i.normalize()),material:r,castShadow:!0,children:a.jsx("cylinderGeometry",{args:[o,o,s,8]})})}function vt({at:e}){return a.jsxs("group",{position:e,children:[a.jsx("mesh",{"position-y":.065,material:O,children:a.jsx("cylinderGeometry",{args:[.14,.19,.13,12]})}),a.jsx("mesh",{"position-y":.27,material:Na,children:a.jsx("sphereGeometry",{args:[.113,12,10]})}),a.jsx("mesh",{"position-y":.45,material:O,children:a.jsx("cylinderGeometry",{args:[.09,.18,.12,12]})}),a.jsx("mesh",{"position-y":.55,material:O,children:a.jsx("torusGeometry",{args:[.1,.016,5,14]})}),[-.135,.135].map(t=>a.jsx($,{a:[t*.78,.08,0],b:[t,.42,0],r:.017,mat:O},t))]})}function Wa(){return a.jsxs("group",{position:[3.36,0,13.86],"rotation-y":.38,children:[P(3).map(e=>a.jsxs("group",{"rotation-y":e*2*Math.PI/3,children:[[-.045,.045].map(t=>a.jsx($,{a:[t,.54,.59],b:[t,1.56,.12],r:.035,mat:Z},t)),a.jsx($,{a:[0,.01,.82],b:[0,.82,.45],r:.024,mat:O})]},e)),a.jsx("mesh",{"position-y":1.57,material:O,children:a.jsx("cylinderGeometry",{args:[.16,.18,.12,12]})}),a.jsx($,{a:[0,1.62,0],b:[0,1.85,0],r:.08,mat:me}),a.jsx($,{a:[-.21,1.82,0],b:[.27,1.87,0],r:.084,mat:O}),a.jsx($,{a:[-.23,1.82,0],b:[-.18,1.83,0],r:.097,mat:me}),a.jsx($,{a:[-.237,1.82,0],b:[-.232,1.82,0],r:.067,mat:D("#253e40",.16,.53)}),a.jsx($,{a:[.269,1.87,0],b:[.281,1.87,0],r:.072,mat:D("#121d1b",.29,.36)}),a.jsx($,{a:[.28,1.87,0],b:[.292,1.87,0],r:.046,mat:D("#243e42",.18,.53)}),a.jsx($,{a:[0,1.73,-.13],b:[0,1.73,.13],r:.095,mat:me}),P(10).map(e=>a.jsx(B,{at:[.085*Math.sin(e*.39),1.73+.085*Math.cos(e*.39),-.132],size:[.009,.022,.008],turn:[0,0,-e*.39],mat:O},e)),a.jsx($,{a:[.075,1.57,-.065],b:[.075,1.57,-.23],r:.025,mat:O}),a.jsx($,{a:[.075,1.57,-.23],b:[.075,1.57,-.26],r:.046,mat:me})]})}function st({at:e,angle:t=0}){return a.jsxs("group",{position:e,"rotation-y":t,children:[a.jsx(B,{at:[0,.09,0],size:[1.38,.16,.95],mat:Z}),[-1,1].map(o=>a.jsxs("group",{children:[P(3).map(r=>a.jsxs("group",{children:[a.jsx(B,{at:[0,.21+r*.17,o*.47],size:[1.4,.154,.07],mat:Z}),a.jsx(B,{at:[o*.67,.21+r*.17,0],size:[.07,.154,.92],mat:Z})]},r)),[-.58,.58].map(r=>a.jsx(B,{at:[r,.38,o*.515],size:[.092,.73,.045],mat:O},r))]},o)),P(32).map(o=>a.jsx(B,{at:[(S(o)-.5)*1.13,.48+S(o+4)*.075,(S(o+10)-.5)*.64],size:[.022,.023,.22+S(o+32)*.26],mat:me,turn:[.1,S(o)*3,.4]},o))]})}const Da=P(8).map(e=>({at:[(e%4-.95)*.32,1.31,-.3+Math.floor(e/4)*.31],size:[.18+S(e)*.08,.13,.19],turn:[.2,e,.14]}));function Oa({stone:e}){return a.jsxs("group",{children:[a.jsx(B,{at:[0,1.19,0],size:[1.58,.07,1.03],mat:Z}),a.jsx(B,{at:[0,1.23,0],size:[1.48,.025,.95],mat:Ua}),a.jsx(ee,{parts:Da,material:e.damp,cut:!0}),P(5).map(t=>a.jsx(B,{at:[-.65+t*.33,1.265,0],size:[.032,.095,.94],mat:Z},t)),[-.47,0,.47].map(t=>a.jsx(B,{at:[0,1.265,t],size:[1.54,.095,.025],mat:Z},t))]})}function Ya({stone:e}){return a.jsxs("group",{position:[4.25,0,16.1],"rotation-y":-.13,children:[a.jsx(B,{at:[0,1.14,0],size:[3.45,.105,1.34],mat:Z}),[-1.48,1.48].map(t=>a.jsxs("group",{children:[[-.52,.52].map(o=>a.jsx(B,{at:[t,.55,o],size:[.105,1.1,.12],mat:O,turn:[0,0,t*.035]},o)),a.jsx(B,{at:[t,.22,0],size:[.09,.09,1.14],mat:Z})]},t)),a.jsx(B,{at:[0,.32,.49],size:[3.08,.09,.07],mat:Z}),a.jsx(B,{at:[.62,.39,.02],size:[1.6,.06,.93],mat:Z}),a.jsxs("group",{position:[.63,.44,.04],"rotation-y":.09,children:[a.jsx(B,{at:[0,.23,0],size:[1.25,.43,.73],mat:D("#242822",.95)}),a.jsx(B,{at:[0,.46,0],size:[1.29,.075,.77],mat:Et}),[-.43,.43].map(t=>a.jsx(B,{at:[t,.26,-.37],size:[.065,.42,.029],mat:O},t)),a.jsx(B,{at:[0,.31,-.382],size:[.25,.045,.036],mat:me})]}),a.jsx("group",{position:[.64,.005,.055],"rotation-y":.08,children:a.jsx(Oa,{stone:e})}),a.jsxs("group",{position:[-.91,1.21,-.17],"rotation-y":-.19,children:[a.jsx(B,{at:[0,0,0],size:[1.12,.06,.76],mat:Et}),[-1,1].map(t=>a.jsxs("group",{"rotation-z":-t*.075,children:[a.jsx(B,{at:[t*.265,.074,0],size:[.52,.065,.69],mat:Za}),a.jsx(yo,{side:t})]},t))]}),a.jsx($,{a:[-.56,1.24,.43],b:[-1.02,1.24,.47],r:.026,mat:Z}),a.jsx(B,{at:[-1.09,1.245,.48],size:[.14,.06,.09],mat:me}),a.jsx(vt,{at:[-1.49,1.2,.14]})]})}function Ha(){return a.jsxs("group",{position:[-7.02,0,16.65],children:[P(5).map(e=>a.jsxs("group",{children:[a.jsx($,{a:[-2.65,.28,e*.87],b:[-.15,.28,e*.87],r:.009,mat:xt}),a.jsx($,{a:[-2.64,0,e*.87],b:[-2.64,.48,e*.87],r:.033,mat:Z}),a.jsx($,{a:[-.15,0,e*.87],b:[-.15,.47,e*.87],r:.033,mat:Z})]},e)),P(4).map(e=>a.jsx($,{a:[-2.65+e*.83,.29,0],b:[-2.65+e*.83,.29,3.49],r:.009,mat:xt},e))]})}function Xa(){const e=D("#343932",.98);return a.jsxs("group",{position:[8.17,0,16.4],children:[[-1.38,1.38].map(t=>a.jsxs("group",{children:[a.jsx($,{a:[t,0,-1],b:[t,2.1,-.92],r:.035,mat:O}),a.jsx($,{a:[t,0,1.23],b:[t,2.89,1.15],r:.035,mat:O}),a.jsx($,{a:[t,2.13,-.93],b:[t,2.89,1.15],r:.026,mat:O})]},t)),P(13).map(t=>{const o=Math.cos(t*.67)*.06;return a.jsx(B,{at:[-1.32+t*.22,2.48+o,.12],size:[.234,.032,2.29],turn:[-.35,0,Math.sin(t*.67)*-.16],mat:e},t)}),a.jsx(B,{at:[0,1.72,1.12],size:[2.83,2.18,.036],turn:[.07,0,0],mat:D("#20251e",.97)}),a.jsx($,{a:[-1.38,2.12,-.92],b:[-1.75,.04,-1.72],r:.012,mat:xt})]})}function Ka({stone:e}){const t=eo(ro);return M.useLayoutEffect(()=>{t.colorSpace=Jt,t.anisotropy=4,Z.map=t,Z.needsUpdate=!0},[t]),a.jsxs(a.Fragment,{children:[a.jsx(Ya,{stone:e}),a.jsx(Wa,{}),a.jsx(Ha,{}),a.jsx(Xa,{}),a.jsxs("group",{position:[7.95,1.67,17.26],"rotation-x":-.1,children:[a.jsx(B,{at:[0,0,0],size:[1.93,1.23,.08],mat:Z}),a.jsx("group",{position:[0,0,-.05],rotation:[Math.PI/2,0,Math.PI],scale:[2.9,1,1.45],children:a.jsx(yo,{side:1})})]}),a.jsx(st,{at:[7.8,0,15.43],angle:.15}),a.jsx(st,{at:[8.8,0,16.68],angle:-.17}),a.jsx(st,{at:[-8.5,0,21.5],angle:-.34}),a.jsx(vt,{at:[-7.56,.05,17.1]}),a.jsx(vt,{at:[-4.12,1.32,21.8]}),a.jsx(B,{at:[-4.17,.61,22],size:[1.18,1.22,1.06],mat:e.damp}),a.jsx(B,{at:[-4.17,1.26,22],size:[1.32,.13,1.11],mat:O}),a.jsxs("group",{position:[11,0,20.7],"rotation-x":.19,"rotation-z":-.12,children:[[-.39,.39].map(o=>a.jsx(B,{at:[o,3,0],size:[.09,6,.14],mat:Z},o)),P(13).map(o=>a.jsx(B,{at:[0,.33+o*.42,0],size:[.8,.085,.115],mat:Z},o))]})]})}function Ja({on:e}){const t=se(),o=M.useRef(null),r=M.useRef(!1),i=M.useRef(!1),s=M.useMemo(()=>{const n=Jo({width:300,height:192,background:"#302d24",lineGap:1,lines:["12.19.19.17.19","13.0.0.0.0","13.0.0.0.1","0.0.0.0.1"].map(l=>({text:l,size:24,mono:!0}))});return n.repeat.y=1/4,n},[]);return M.useEffect(()=>()=>s.dispose(),[s]),oe(()=>{let n=t.t>=N.peak||e?1:0;if(t.kind==="altar"?(i.current=t.t>=b.recover,n=i.current?3:t.t>=b.pathComplete?1:0):t.kind==="cycle"?(i.current=!1,t.t>=N.release&&(n=2)):i.current&&(n=3),s.offset.y=(3-n)/4,o.current){const l=(t.kind==="altar"?t.t>=b.pathComplete:t.t>=N.peak)&&t.fade>.12;o.current.visible=!r.current||l,o.current.scale.setScalar(l?1:0)}}),a.jsxs(a.Fragment,{children:[a.jsx($,{a:[-3.97,1.31,22],b:[-3.97,1.67,22+(e?.16:-.16)],r:.045,mat:me}),a.jsx(mt,{position:[4.16,1.07,15.38],rotationY:Math.PI-.13,size:[1.19,.19],label:{background:"#302b22",lines:[{text:"A-01 · 마지막 달력",size:15,color:"#e2d3ab"}]}}),a.jsxs("mesh",{position:[-4.17,1.05,21.45],"rotation-y":Math.PI,children:[a.jsx("planeGeometry",{args:[1,.23]}),a.jsx("meshBasicMaterial",{map:s,toneMapped:!1})]}),a.jsx("group",{ref:o,visible:!1,children:a.jsxs("mesh",{frustumCulled:!1,onAfterRender:()=>{r.current=!0},position:[-5.3,5.1,27.76],"rotation-y":Math.PI,children:[a.jsx("planeGeometry",{args:[2.17,.39]}),a.jsx("meshBasicMaterial",{map:s,toneMapped:!1})]})})]})}function Lt(){const e=[],t=[],o=[],r=[],i=new U;return{vertex(s,n,l,c,f){const m=n*Math.cos(s)-l*Math.sin(s),d=n*Math.sin(s)+l*Math.cos(s);return e.push(m,c,d),o.push(m*.38,d*.38),i.set(f).toArray(t,t.length),e.length/3-1},face(s,n,l){r.push(s,n,l)},finish(){const s=new xe;return s.setAttribute("position",new I(e,3)),s.setAttribute("color",new I(t,3)),s.setAttribute("uv",new I(o,2)),s.setIndex(r),s.computeVertexNormals(),s.computeBoundingSphere(),s}}}function es(){const e=Lt();for(const t of P(6)){const o=t*2.4,r=.84+.65*S(t+1),i=.48+.63*S(t+7),s=r*(.12+S(t+4)*.07),n=e.vertex(o,.045,0,.012,"#294b35"),l=(d,p,u,h)=>[e.vertex(o,r*d,h-p,u-p*.46,"#496f4c"),e.vertex(o,r*d,h,u,"#769763"),e.vertex(o,r*d,h+p,u-p*.38,"#426c49")],c=l(.34,s*.72,i*.71,0),f=l(.72,s,i,s*.14),m=e.vertex(o,r,s*.53,i*(.61+.32*S(t+9)),"#608356");e.face(n,c[0],c[1]),e.face(n,c[1],c[2]);for(const d of[0,1])e.face(c[d],f[d],c[d+1]),e.face(c[d+1],f[d],f[d+1]);e.face(f[0],m,f[1]),e.face(f[1],m,f[2])}return e.finish()}function ts(){const e=Lt();for(const t of P(4)){const o=t*2.4,r=1.18+S(t)*.48,i=.52+S(t+6)*.27,s=l=>i*(Math.sin(l*2.7)*.8+l*.46);let n=[e.vertex(o,0,-.017,.02,"#344832"),e.vertex(o,0,.017,.02,"#3c5136")];for(const l of P(4)){const c=(l+1)/4,f=s(c),m=l===3?.002:.025,d=[e.vertex(o,r*c,-m,f,"#577749"),e.vertex(o,r*c,m,f,"#71935c")];if(e.face(n[0],d[0],n[1]),e.face(n[1],d[0],d[1]),l<3)for(const p of[-1,1]){const u=r*(.37-c*.23),h=d[p<0?0:1],y=e.vertex(o,r*(c+.045),u*.53*p,f+.035,"#547c4e"),j=e.vertex(o,r*(c+.17),u*p,f-.11,"#759565"),g=e.vertex(o,r*(c+.15),u*.46*p,f+.025,"#64895a");e.face(h,y,j),e.face(h,j,g)}n=d}}return e.finish()}function os(){const e=Lt();for(const t of P(4)){const o=t*1.59+.26*S(t),r=1.5+S(t+2)*.87,i=e.vertex(o,.62,.03,.81+S(t)*.27,"#b7a58a"),s=e.vertex(o,.62,-.43,-.23,"#797b65"),n=e.vertex(o,.66,.39,-.23,"#8f9176"),l=e.vertex(o,r*.62,.12,.28+S(t)*.11,"#9c946f"),c=e.vertex(o,r,.27,-.22,"#82866a");e.face(i,s,l),e.face(i,l,n),e.face(l,s,c),e.face(l,c,n)}return e.finish()}const fe=[-124,-82,-58,-48,...P(45).map(e=>-44+e*2),48,58,82,124],Re=[-92,-50,-26,-16,...P(45).map(e=>-12+e*2),80,90,114,156];function ye(e,t){return Math.max(Math.abs(e)-24,Math.abs(t-32)-32)}function bo(e,t){return .5+.22*Math.sin(e*.26+Math.sin(t*.22))+.19*Math.cos(t*.34-e*.09)+.09*Math.sin(e*.61+t*.29)}function Pe(e,t){return-.18+Math.max(0,Math.min(1,ye(e,t)/6))*(1.2+1.14*Math.sin(e*.14+t*.06)+.83*Math.cos(t*.17-e*.04)-.75*bo(e,t))}function gt(e,t){const o=fe.findIndex(p=>p>e)-1,r=Re.findIndex(p=>p>t)-1,i=fe[o],s=fe[o+1],n=Re[r],l=Re[r+1],c=(e-i)/(s-i),f=(t-n)/(l-n),m=Pe(i,n),d=Pe(s,l);return c>f?m*(1-c)+Pe(s,n)*(c-f)+d*f:m*(1-f)+Pe(i,l)*(f-c)+d*c}function as(){const e=[],t=[],o=[],r=[],i=new U,s=new U("#796245"),n=new U("#648447"),l=new U("#494939");for(const[f,m]of Re.entries())for(const[d,p]of fe.entries()){e.push(p,Pe(p,m),m),t.push(p*.17,m*.17);const u=bo(p,m);if(i.copy(s).lerp(n,Math.min(1,Math.max(0,(u-.24)*2.3))).lerp(l,Math.max(0,u-.63)*2.65).multiplyScalar(.85+S(d+f*57)*.3).toArray(r,r.length),d===0||f===0||fe[d-1]>=-24&&p<=24&&Re[f-1]>=0&&m<=64)continue;const h=f*fe.length+d,y=h-fe.length-1;o.push(y,h,h-fe.length,y,h-1,h)}const c=new xe;return c.setIndex(o),c.setAttribute("position",new I(e,3)),c.setAttribute("uv",new I(t,2)),c.setAttribute("color",new I(r,3)),c.computeVertexNormals(),c}function ss(e,t){const o=[],r=[],i=[],s=[];function n(l,c,f,m){for(const d of P(m)){const p=f+d*61,u=W*S(p+13),h=d===0?0:.7+S(p+31)*2.8,y=l+h*Math.cos(u),j=c+h*Math.sin(u);if(ye(y,j)<1.25)continue;const g=S(p+21)<.4,x=Math.min((d===0?1.42:.84)+S(p+7)*.87,(ye(y,j)-.5)/1.75);(g?s:i).push({x:y,z:j,scale:[x,x*(.85+S(p+5)*.39),x],color:S(p+9)>.56?"#d2dfb7":"#aac9a2"})}}e.forEach(({x:l,z:c,radius:f},m)=>{if(ye(l,c)<.6)return;const d=Math.min(f,(ye(l,c)-.45)/2.45);if(o.push({x:l,z:c,scale:[d,f,d],color:"#a29a7c"}),m%5===0){const p=l+1.4,u=c+.8;ye(p,u)>1&&r.push({x:p,z:u,scale:[.59,.33,.46],color:"#4d5041"})}m%(t?4:2)===0&&n(l+1.7,c-1.3,13*m,t?2:3)});for(const l of[-1,1])for(const c of[!1,!0]){const f=c?24:32,m=Math.ceil(2*f/(t?6:3.7));for(const d of P(m)){const p=800+d*37+(c?211:0)+l*29,u=-f+(d+.18+.64*S(p))*2*f/m,h=1.8+S(p+9)**2*4.8;n(c?u:l*(24+h),32+(c?l*(32+h):u),p,t?3:4)}}return{roots:o,rocks:r,leaves:i,ferns:s}}function Be({patches:e,geometry:t,map:o,vertexColors:r=!1}){const i=M.useRef(null);return M.useLayoutEffect(()=>{const s=i.current,n=new yt,l=new U;e.forEach(({x:c,z:f,scale:m,color:d},p)=>{n.position.set(c,gt(c,f)-.06,f),n.scale.set(...m),n.rotation.y=S(p)*W,n.updateMatrix(),s.setMatrixAt(p,n.matrix),s.setColorAt(p,l.set(d))}),s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),s.computeBoundingSphere()},[e]),a.jsx("instancedMesh",{ref:i,args:[t,void 0,e.length],matrixAutoUpdate:!1,children:a.jsx("meshStandardMaterial",{map:o,vertexColors:r,roughness:1,side:ve})})}function rs({roots:e,low:t,map:o}){const r=M.useMemo(()=>({ground:as(),roots:os(),rock:new bt(1,0),leaves:es(),ferns:ts()}),[]),i=M.useMemo(()=>ss(e,t),[e,t]);return M.useEffect(()=>()=>Object.values(r).forEach(s=>s.dispose()),[r]),a.jsxs("group",{name:"maya-forest-floor",matrixAutoUpdate:!1,children:[a.jsx("mesh",{geometry:r.ground,receiveShadow:!0,matrixAutoUpdate:!1,children:a.jsx("meshStandardMaterial",{map:o,vertexColors:!0,roughness:1})}),a.jsx(Be,{geometry:r.roots,patches:i.roots,map:o,vertexColors:!0}),a.jsx(Be,{geometry:r.rock,patches:i.rocks}),a.jsx(Be,{geometry:r.leaves,patches:i.leaves,vertexColors:!0}),a.jsx(Be,{geometry:r.ferns,patches:i.ferns,vertexColors:!0})]})}function ns(e){const t=[],o=[],r=[],i=[],s=new U;function n(u,h,y,j,g){return o.push(u,h,y),s.set(j).multiplyScalar(g).toArray(r,r.length),o.length/3-1}function l(u,h,y,j,g){const x=h.clone().sub(u).normalize(),v=new L(0,0,1).cross(x).normalize(),w=v.clone().cross(x),C=o.length/3;for(const[k,A]of[[u,y],[h,j]])for(const Q of P(7)){const _=Q*W/7,z=k.clone().addScaledVector(v,A*Math.cos(_)).addScaledVector(w,A*Math.sin(_));n(z.x,z.y,z.z,g,.74+S(Q)*.33)}for(const k of P(7)){const A=(k+1)%7;i.push(C+k,C+A+7,C+A,C+k,C+k+7,C+A+7)}}function c(u,h,y,j,g,x,v,w){const C=o.length/3,k=Math.cos(h),A=Math.sin(h);for(const Q of P(9)){const _=Q/8,z=Math.sin(_*Math.PI),T=y*_,F=u.x+k*T,E=u.z+A*T,q=u.y+g*z+x*_;for(const Y of[-1,0,1]){const R=Q>2&&(Q+w+Y)%4===0?.5:1,H=Y*j*Math.pow(z,.72)*R;n(F-A*H,q-Math.abs(H)*.55,E+k*H,v,Y===0?1.24:Y<0?.69:.92)}if(Q>0)for(const Y of[0,1]){const R=C+Q*3+Y;i.push(R-3,R,R-2,R-2,R,R+1)}}}const f=["#386846","#527649","#305f4e","#648757","#3e7554"];for(const u of P(e?46:78)){const h=u*W/(e?46:78),y=2+S(u)*13,j=Math.cos(h)*(27+y),g=32+Math.sin(h)*(37+y),x=6+S(u+70)*14;t.push({x:j,z:g,radius:.42+x*.022});const v=new L(j,gt(j,g)-.3,g),w=new L(j+.55,x*.48,g-.5),C=new L(j+Math.sin(u)*1.8,x,g+.6);l(v,w,.42+x*.022,.36,"#595942"),l(w,C,.37,.18,"#716b50");for(const k of P(10)){const A=u+k*2.39996;c(C,A,3.7+S(u+k)*3.4,.64+S(k)*.58,1.3+S(k)*1.2,-1.5+S(u+k)*1.3,f[(u+k)%5],u+k)}}function m(u,h,y,j){const g=o.length/3,x=16;for(const v of P(5))for(const w of P(x)){const C=w*W/x+v*.16,k=(v/4-.5)*Math.PI,A=Math.cos(k)*h*(.76+S(w*7+v+j)*.41);n(u.x+Math.cos(C)*A,u.y+Math.sin(k)*h*.48+S(w*5+v+j)*.93,u.z+Math.sin(C)*A,y,.65+v*.1+S(w)*.1)}for(const v of P(4))for(const w of P(x)){const C=g+v*x+w,k=g+v*x+(w+1)%x;i.push(C,C+x,k,k,C+x,k+x)}}function d(u,h,y,j){const g=e?15:32;for(const x of P(g)){const v=W*S(y+x*3),w=S(y+x+18)*1.5-.47,C=h*Math.cos(w),k=u.x+Math.cos(v)*C,A=u.y+Math.sin(w)*h*.48,Q=u.z+Math.sin(v)*C;for(const _ of[-1,1]){const z=v+_*.74,T=Math.cos(z),F=Math.sin(z),E=.63+S(y+x)*.59,q=o.length/3;n(k,A,Q,j,.88),n(k+T*.42-F*.22,A+.29,Q+F*.42+T*.22,j,1.11),n(k+T*E,A+.18,Q+F*E,j,1.32),n(k+T*.47+F*.22,A+.25,Q+F*.47-T*.22,j,.93),i.push(q,q+1,q+2,q,q+2,q+3)}}}for(const u of P(e?44:85)){const h=u*2.39996,y=S(u+61),j=Math.cos(h)*(29+y*13),g=32+Math.sin(h)*(38+y*15),x=5+S(u+58)*13,v=new L(j,x*.67,g);t.push({x:j-.42,z:g+.5,radius:.97}),l(new L(j-.42,gt(j-.42,g+.5)-.3,g+.5),v,.97,.53,"#4e5241");for(const w of P(4)){const C=w*2.4+u,k=2+S(u+w)*2.6,A=new L(j+Math.cos(C)*k,x+w*.15,g+Math.sin(C)*k);l(v,A,.36,.12,"#4b5140");const Q=3.1+S(u*4+w)*2.9;m(A,Q,f[(u+w)%5],u*3+w),d(A,Q,u*37+w,f[(u+w+2)%5])}}for(const u of P(2)){const h=o.length/3,y=96;for(const j of P(3))for(const g of P(y)){const x=g*W/y,v=7+5*Math.sin(3*x+.7*u)+3*Math.cos(7*x)+S(g)*1.8+u*8,w=(u?70:52)+j*4;n(Math.cos(x)*w,j===0?-1:v*(j===1?.49:1),32+Math.sin(x)*w*1.08,u?"#657b78":"#465f51",.78+j*.1)}for(const j of P(2))for(const g of P(y)){const x=h+j*y+g,v=h+j*y+(g+1)%y;i.push(x,v,x+y,v,v+y,x+y)}}for(const u of P(e?28:52)){const h=(u%2?1:-1)*(8.2+S(u+47)*12),y=3+S(u+83)*56,j=.81+S(u)*.98;if(!(y>34&&y<59&&Math.abs(h)<15))for(const g of P(6)){const x=u+g*2.4,v=Math.cos(x),w=Math.sin(x);let C=o.length/3;n(h-w*.018,.06,y+v*.018,"#73784c",1),n(h+w*.018,.06,y-v*.018,"#63714b",1);for(const k of P(7)){const A=(k+1)/8,Q=h+v*A*j,_=y+w*A*j,z=(.22+.56*Math.sin(A*Math.PI)+A*.26)*j,T=o.length/3;n(Q-w*.018,z,_+v*.018,"#73815a",1),n(Q+w*.018,z,_-v*.018,"#63714b",1),i.push(C,C+1,T,T,C+1,T+1),C=T;const F=(1-A*.86)*j*.36;for(const E of[-1,1]){const q=o.length/3,Y=Q-w*F*E+v*.17,R=_+v*F*E+w*.17;n(Q,z,_,"#547146",1),n(Q+v*.11,z+.07,_+w*.11,"#699458",1),n(Y,z+.02,R,"#7b9c61",1),n(Q+v*.14,z-.015,_+w*.14,"#3f6844",1),i.push(q,q+1,q+2,q+1,q+3,q+2)}}}}for(const u of P(e?75:150)){const h=(u%2?1:-1)*(17+S(u)*6.3),y=2+S(u+77)*60,j=new L(h,0,y),g=.6+S(u+91)*1.6;for(const x of P(8))c(j,x*2.4+u,g*(.8+S(x)),g*.16,g*.6,g*.38,f[(u+x)%5],x)}for(const u of[-1,1])for(const h of[7,22,33,60]){const y=u*(h===33?12:11);for(const j of P(7)){let g=new L(y+Math.sin(j)*.65,4.7,h+.4*Math.cos(j));for(const x of P(7)){const v=new L(y+Math.sin(j+x*.58)*.81,Math.max(.07,4.7-(x+1)*.86),h+Math.cos(j+x*.67)*(.72+Math.max(0,x-3)*.55));l(g,v,.07+.017*x,.071+.014*x,"#5c6142"),g=v}}}const p=new xe;return p.setAttribute("position",new I(o,3)),p.setAttribute("color",new I(r,3)),p.setIndex(i),p.computeVertexNormals(),p.computeBoundingSphere(),{geometry:p,roots:t}}function is({low:e,map:t}){const{geometry:o,roots:r}=M.useMemo(()=>ns(e),[e]);return M.useEffect(()=>()=>o.dispose(),[o]),a.jsxs(a.Fragment,{children:[a.jsx(rs,{roots:r,low:e,map:t}),a.jsx("mesh",{geometry:o,receiveShadow:!0,name:"maya-rainforest",children:a.jsx("meshStandardMaterial",{vertexColors:!0,side:ve,roughness:.89})})]})}function Qe(e,t){const o=new Mt;for(const[r,i]of Object.entries(e.attributes))o.setAttribute(r,i);return o.setIndex(e.index),o.setAttribute("owner",new he(new Float32Array(t),1)),o.instanceCount=t.length,o}const Ie=e=>{const t=Math.sin(e*137.71+7.1)*43758.545;return t-Math.floor(t)};function ls(){const e=new bt(1,8),t=e.attributes.position,o=[],r=new L,i=Array.from({length:23},(f,m)=>{const d=2*Ie(m+100)-1,p=Ie(m+50)*2*Math.PI,u=Math.sqrt(1-d*d);return{center:new L(u*Math.cos(p),d,u*Math.sin(p)),size:.19+.26*Ie(m)}});for(let f=0;f<t.count;f++){r.fromBufferAttribute(t,f).normalize();const{x:m,y:d,z:p}=r,u=Math.sin(9*m+2*Math.cos(4*p))*Math.sin(6*d-3*p);let h=1+.11*Math.sin(3*m+4*p)+.08*Math.cos(5*d-3*p)+.045*u,y=0;for(const{center:g,size:x}of i){const v=r.distanceTo(g)/x;if(v>1.3)continue;const w=Math.max(0,1-v*v);h+=.055*Math.exp(-30*(v-1)**2)-.18*w,y=Math.max(y,w)}t.setXYZ(f,m*h*1.13,d*h*.89,p*h);const j=.46+.25*u+.12*Math.cos(17*m-13*p)-.28*y;o.push(j,y,.5+.5*u)}e.computeVertexNormals();const s=e.attributes.normal,n=new Map,l=[],c=new L;for(let f=0;f<t.count;f++){r.fromBufferAttribute(t,f).multiplyScalar(1e4).round();const m=[r.x,r.y,r.z].join(",");l.push(m),n.has(m)||n.set(m,new L),n.get(m).add(c.fromBufferAttribute(s,f))}for(let f=0;f<t.count;f++)c.fromBufferAttribute(s,f).lerp(n.get(l[f]).normalize(),.72).normalize(),s.setXYZ(f,c.x,c.y,c.z);return e.setAttribute("color",new I(o,3)),Qe(e,[0,1,2])}function qt(e){const t=[],o=[],r=[],i=[];for(const n of e){const l=t.length/3,c=48,f=n===1?6:n===4?8:16;for(let m=0;m<=f;m++)for(let d=0;d<=c;d++){const p=d/c,u=m/f,h=p*2*Math.PI;if(t.push(Math.cos(h),u,Math.sin(h)),o.push(p,u),r.push(n),m&&d){const y=l+m*(c+1)+d;i.push(y-c-2,y-c-1,y,y-c-2,y,y-1)}}}const s=new xe;return s.setAttribute("position",new I(t,3)),s.setAttribute("uv",new I(o,2)),s.setAttribute("kind",new I(r,1)),s.setIndex(i),Qe(s,[0,1,2])}function cs(){const e=()=>Qe(new Ve(1,1,36,1),[0,1,2]);function t(r,i,s){const n=Qe(r,Array.from({length:i},(l,c)=>c%3));return n.setAttribute("seed",new he(Float32Array.from({length:i*3},(l,c)=>Ie(c+s)),3)),n}const o=t(new Ve,144,151);return o.setAttribute("offset",new he(Float32Array.from({length:144},(r,i)=>(Math.floor(i/3)+.5)/48),1)),{stone:ls(),smoke:o,flame:e(),bow:Qe(new Ve,[0,1,2]),shards:t(new bt(1,0),54,300),sparks:t(new Ve,240,763),burst:qt([2,0,3]),wave:qt([1,4])}}const fs=`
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
  vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*p,1.);
  clip.z=min(clip.z,.99996*clip.w);
  gl_Position=opacity<.001?vec4(2.,2.,2.,1.):clip;
}`,ms=`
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
    color=mix(vec3(3.15,1.83,.63),vec3(1.77,.31,.038),smoothstep(.0,.35,x));
    color=mix(color,vec3(.76,.093,.047),smoothstep(.3,.78,x));
    color=mix(color,vec3(.36,.23,.28),smoothstep(.72,1.,x));
  }else if(part<1.5){
    float a=atan(q.y,q.x),r=length(q);
    float rim=.47+.045*cos(5.*a+seed)+.035*sin(3.*a+seed*.8);
    float stone=1.-smoothstep(rim-.018,rim+.02,r);
    float glow=exp(-6.4*abs(r-rim))*(1.-smoothstep(.66,1.,r));
    vec2 facet=floor(q*9.+seed);
    float grit=grain(facet);
    float crack=1.-smoothstep(.02,.12,abs(sin(q.x*13.+q.y*9.+2.*sin(q.y*7.+seed))));
    float nose=smoothstep(-.16,.49,-q.x+.23*q.y);
    vec3 basalt=mix(vec3(.075,.047,.042),vec3(.52,.19,.071),grit);
    basalt+=vec3(1.9,.52,.066)*crack*(.3+.7*nose);
    color=mix(vec3(2.66,.71,.11)*(.62+.58*nose),basalt,stone);
    color+=vec3(2.45,1.76,.68)*glow*(.31+.79*nose);
    alpha*=max(stone,glow);
  }else if(part<7.5){
    alpha*=1.-smoothstep(.07,1.,length(q));
    color=mix(vec3(1.94,.36,.05),vec3(3.,1.82,.57),1.-abs(q.x));
  }else{
    alpha*=(1.-smoothstep(.0,1.,length(q)))*.76;
    color=vec3(1.24,.16,.05);
  }
  gl_FragColor=vec4(color,alpha);
  #include <colorspace_fragment>
}`;function us(e){const t=new Mt,o=[],r=[],i=[],s=[];for(const d of[8,0,2,3,4,5,6,7,1]){const p=i.length;for(const[u,h]of[[0,0],[1,0],[1,1],[0,1]])o.push(u,h,0),r.push(u,h),i.push(d);s.push(p,p+1,p+2,p,p+2,p+3)}t.setAttribute("position",new I(o,3)),t.setAttribute("uv",new I(r,2)),t.setAttribute("layer",new I(i,1)),t.setIndex(s),t.setAttribute("orbit",new he(new Float32Array([.43,.4,163,3.32,.54,.18,135,3.65,.87,.48,188,3.94,-.04,.23,116,3.55,-.21,.58,177,4.22,.38,.18,153,3.04]),4)),t.setAttribute("ordinal",new he(new Float32Array([0,1,2,3,4,5]),1));const n={age:{value:-1},still:{value:0},stream:e},l=new Ze({uniforms:n,vertexShader:fs,fragmentShader:ms,transparent:!0,depthWrite:!1,side:ve,forceSinglePass:!0,toneMapped:!1}),c=new Me(t,l);c.name="meteor-sky-fireballs",c.frustumCulled=!1,c.renderOrder=3.1;let f=!1;c.onAfterRender=()=>{f=!0,c.onAfterRender=Me.prototype.onAfterRender};function m(d,p,u){n.age.value=d-b.approach,n.still.value=Number(p),t.instanceCount=p?2:u?4:6,c.visible=!f||d>=b.approach&&d<b.impact}return{mesh:c,sample:m,dispose(){t.dispose(),l.dispose()}}}const ps=`
attribute vec4 seed;
attribute float order;
uniform vec3 stream;
uniform float elapsed, density, heat, slow;
varying vec2 trail;
varying float light, ember, hue, burn, head;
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
    el=.38+.065*sin(order*2.2); rank=-.02;
  }
  vec3 line=vec3(cos(el)*sin(az),sin(el),cos(el)*cos(az));
  float nearBand=pow(seed.y,1.28), distanceM=mix(1200.,225.,nearBand);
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
    p+=stream*uv.x*lengthM+across*(uv.y*2.-1.)*width;
  }else{
    vec3 side=normalize(cross(normalize(center),across));
    p+=((uv.x*2.-1.)*side+(uv.y*2.-1.)*across)*width*1.85;
  }
  float arrival=smoothstep(0.,.095,phase);
  burn=1.-smoothstep(.63,.76,phase);
  float remnant=(1.-smoothstep(.71,.99,phase))*.48;
  light=smoothstep(rank-.008,rank+.02,density)*arrival*mix(.42,1.,nearBand);
  light*=head>.5?burn:max(burn,remnant);
  ember=heat*smoothstep(.39,.92,nearBand+.13*seed.z);
  hue=seed.w;
  vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*p,1.);
  clip.z=min(clip.z,.99996*clip.w);
  gl_Position=light<.002?vec4(2.,2.,2.,1.):clip;
}`,ds=`
varying vec2 trail;
varying float light, ember, hue, burn, head;
void main(){
  vec2 uv=clamp(trail,0.,1.);
  float x=uv.x, y=uv.y*2.-1.;
  vec3 color;
  if(head>.5){
    float r=length(uv*2.-1.);
    float core=exp(-13.*r*r), halo=(1.-smoothstep(.07,1.,r))*exp(-3.5*r);
    color=mix(vec3(1.9,2.1,2.3),vec3(3.4,2.5,1.61),ember)*core
         +mix(vec3(.42,.67,1.),vec3(1.2,.32,.08),ember)*halo;
  }else{
    float tip=smoothstep(.0,.038,x);
    float width=mix(.31,.045,x)*mix(.20,1.,tip);
    float curl=x*.095*sin(x*17.+hue*13.);
    float filament=exp(-abs(y-curl)/width);
    float sheath=exp(-6.2*abs(y-curl))*.19;
    float end=(1.-smoothstep(.48,1.,x))*(1.-.47*x)*mix(.1,1.,tip);
    vec3 ice=mix(vec3(1.12,1.27,1.49),vec3(.32,.54,.90),smoothstep(.02,.86,x));
    vec3 flame=mix(vec3(2.55,1.75,.85),vec3(1.64,.34,.054),smoothstep(0.,.33,x));
    flame=mix(flame,vec3(.73,.085,.063),smoothstep(.25,.74,x));
    flame=mix(flame,vec3(.35,.27,.39),smoothstep(.65,.99,x));
    color=mix(ice,flame,ember)*(filament+sheath)*end*(.68+.22*hue);
    color=mix(color*vec3(.63,.74,.86),color,burn);
  }
  gl_FragColor=vec4(color,light);
  #include <colorspace_fragment>
}`;function hs(){const e=new Mt;e.setAttribute("position",new I([0,0,0,1,0,0,1,1,0,0,1,0,0,0,1,1,0,1,1,1,1,0,1,1],3)),e.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);const t=384,o=new Float32Array(t*4);let r=21491;for(let m=0;m<o.length;m++)r=Math.imul(r,1664525)+1013904223>>>0,o[m]=r/4294967296;o.set([.33,.83,.48,.25,.75,.7,.51,.33,.37,.93,.35,.53]),e.setAttribute("seed",new he(o,4)),e.setAttribute("order",new he(Float32Array.from({length:t},(m,d)=>d),1)),e.setAttribute("uv",new I([0,0,1,0,1,1,0,1,0,0,1,0,1,1,0,1],2));const i={elapsed:{value:0},density:{value:0},heat:{value:0},slow:{value:0},stream:{value:new L(...At).normalize()}},s=new Ze({uniforms:i,vertexShader:ps,fragmentShader:ds,transparent:!0,depthWrite:!1,side:ve,forceSinglePass:!0,blending:de,toneMapped:!1}),n=new Me(e,s);n.name="meteor-shower",n.frustumCulled=!1,n.renderOrder=3;const l=us(i.stream);n.add(l.mesh);let c=!1;n.onAfterRender=()=>{c=!0,n.onAfterRender=Me.prototype.onAfterRender};function f(m,d,p){const{reveal:u,approach:h,impact:y}=b,j=G(m,u,h);i.elapsed.value=Math.max(0,m-u),i.density.value=m<u?-1:.006+.99*j*(.92+.08*j),i.heat.value=G(m,h,h+2.2),i.slow.value=Number(d),e.instanceCount=d?48:p?128:t,l.sample(m,d,p),n.visible=!c||l.mesh.visible||m>=u&&m<y}return{mesh:n,sample:f,dispose(){l.dispose(),e.dispose(),s.dispose()}}}const Fe=`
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
`,Ge=`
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
`,ze=`
  #include <colorspace_fragment>
}`,xs=Fe+`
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
}`,vs=`
varying float atmosphere;
varying vec3 local, grain, normalWorld, towardEye, velocity;
varying float alpha, proximity;
`+Ge+`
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
  vec3 haze=mix(vec3(.68,.79,.93),vec3(1.18,.88,.65),.28+.46*rim);
  gl_FragColor=vec4(mix(col,haze,atmosphere),alpha);
`+ze,Mo=Fe+`
uniform float station[3], fireEnd[3], ashEnd[3], ash[3];
uniform vec3 launch[3], bendA[3], bendB[3], landing[3];
vec3 orbit(int i,float t){
  if(t<0.)return launch[i]+3.*t*(bendA[i]-launch[i]);
  return mix(mix(mix(launch[i],bendA[i],t),mix(bendA[i],bendB[i],t),t),
             mix(mix(bendA[i],bendB[i],t),mix(bendB[i],landing[i],t),t),t);
}
`,gs=Mo+`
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
}`,ys=`
varying vec2 disk;
varying vec3 roll;
varying float alpha;
`+Ge+`
void main(){
  vec3 q=vec3(disk*2.3,0.)+roll;
  float cloud=.68*noise3(q)+.32*noise3(q*2.6);
  float density=1.-smoothstep(.18,1.,length(disk)+.36*(cloud-.5));
  vec3 soot=mix(vec3(.009,.008,.012),vec3(.13,.07,.067),smoothstep(.25,.8,cloud));
  gl_FragColor=vec4(soot,density*alpha*(.45+.55*cloud));
`+ze,bs=Mo+`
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
}`,Ms=`
varying float alpha, proximity, clockPhase;
varying vec2 coord;
`+Ge+`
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
`+ze,ws=Fe+`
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
}`,js=`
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
`+ze,$t=Fe+`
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
}`,Zt=`
uniform float spark;
varying vec3 tint;
varying float alpha;
varying vec2 streak;
void main(){
  float edge=1.-smoothstep(.02,1.,abs(streak.x));
  float tip=1.-smoothstep(.02,1.,abs(streak.y));
  gl_FragColor=vec4(tint,alpha*mix(1.,edge*tip,spark));
`+ze,Ut=Fe+Ge+`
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
`+Ge+`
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
`+ze,{reveal:Se,approach:rt,impact:ie,darkness:Wt}=b,nt=[ie,...zt],Ae=[7.5,1.45,1.05],it=new L(...At).normalize(),zs=[new L(108,19,0),new L(-172,126,0),new L(194,-62,0)];function J(e){return e*e*(3-2*e)}function Dt(e,t){const o=1-(1-e)**1.65;return .14*t+.86*(.89*o+.11*o**7)}const ks=[...Ct,...mo].filter(e=>e.at[1]-e.size[1]/2<1).map(({at:e,size:t,turn:o})=>{const r=o?.[1]??0,i=Math.abs(Math.cos(r)),s=Math.abs(Math.sin(r));return[e[0],e[2],(t[0]*i+t[2]*s)/2,(t[2]*i+t[0]*s)/2]}).concat(Pt.filter(e=>e[1]<1).map(e=>[e[0],e[2],.6,.6]),[[0,38,3.42,8],[ae[0],ae[2],3.72,3.72],[pt[0],pt[2]+24,4.5,1.6],[1.95,24.9,.77,.59],[3.36,13.86,.7,.7],[-14.28,27.93,.42,.345]]),Ss=[...Ct,...mo].filter(e=>e.at[1]+e.size[1]/2>1.3).map(({at:[e,t,o],size:[r,i,s]})=>new et(new L(e-r/2,t-i/2,o-s/2),new L(e+r/2,t+i/2,o+s/2))).concat(new et(new L(-9.9,0,27.7),new L(-.8,9.6,30.2)),new et(new L(ae[0]-3.8,0,ae[2]-3.8),new L(ae[0]+3.8,10.4,ae[2]+3.8))),lt=new qo,ct=new L,Ot=new L;function Yt(e,t,o,r,i,s,n){let l=1/0;for(let c=0;c<=60;c++){const f=Math.ceil(c/2)*(c%2?1:-1)*Math.PI/30,m=r+i+f;for(let d=8;d<=18;d++){const p=t.x+d*Math.sin(m),u=t.z+d*Math.cos(m);let h=Math.abs(f)*3+Math.abs(d-s)*.24;if(h>=l||Math.abs(p)>22||u<2||u>62||n&&Math.hypot(p-n.x,u-n.z)<6.5||ks.some(([x,v,w,C])=>Math.abs(p-x)<w+1.15&&Math.abs(u-v)<C+1.15))continue;ct.set(p,1.1,u),lt.origin.copy(o.position),lt.direction.copy(ct).sub(o.position).normalize();const y=o.position.distanceToSquared(ct);Ss.some(x=>lt.intersectBox(x,Ot)&&o.position.distanceToSquared(Ot)<y)&&(h+=60);const j=Math.atan2(p-o.position.x,u-o.position.z)-r,g=-Math.tan(j)*o.projectionMatrix.elements[0];Math.cos(j)<=0||(Math.abs(g)>1&&(h+=65+Math.abs(g)*8),h+=n?Math.abs(Math.abs(g)-.84)*10+(g<0?2:0):Math.abs(g+.32)*8,!(h>=l)&&(l=h,e.set(p,.08,u)))}}}function As(){const e=cs(),t=Ae.map(()=>new L),o=Ae.map(()=>new Vo),r=new Bo;r.name="maya-prophecy-meteors";const i=hs();r.add(i.mesh);const s={center:{value:o.map(z=>z.v0.clone())},axis:{value:o.map(()=>new L)},ground:{value:t},radius:{value:Ae},flight:{value:new Float32Array(3)},age:{value:new Float32Array(3)},flash:{value:new Float32Array(3)},launch:{value:o.map(z=>z.v0)},bendA:{value:o.map(z=>z.v1)},bendB:{value:o.map(z=>z.v2)},landing:{value:o.map(z=>z.v3)},station:{value:new Float32Array(3)},fireEnd:{value:new Float32Array(3)},ashEnd:{value:new Float32Array(3)},ash:{value:new Float32Array(3)},motion:{value:1},detail:{value:1},time:{value:0}},n=[{name:"smoke",vertex:gs,fragment:ys},{name:"stone",vertex:xs,fragment:vs},{name:"flame",vertex:bs,fragment:Ms},{name:"bow",vertex:ws,fragment:js},{name:"shards",vertex:$t,fragment:Zt},{name:"sparks",vertex:$t,fragment:Zt},{name:"burst",vertex:Ut,fragment:Nt},{name:"wave",vertex:Ut,fragment:Nt}];let l=0;const c=n.map(({name:z,vertex:T,fragment:F},E)=>{const q=z==="flame"||z==="wave"||z==="bow"||z==="sparks",Y=new Ze({vertexShader:T,fragmentShader:F,uniforms:{...s,spark:{value:+(z==="sparks")}},vertexColors:z==="stone",transparent:!0,depthWrite:z==="stone",side:z==="stone"||z==="shards"?Eo:z==="burst"?Xt:ve,forceSinglePass:!0,blending:q?de:Io,toneMapped:!1}),R=new Me(e[z],Y);return R.name="meteor-"+z,R.frustumCulled=!1,R.renderOrder=4+E,R.onAfterRender=()=>{l++,R.onAfterRender=Me.prototype.onAfterRender},r.add(R),R}),[f,m,d,p,u,h,y,j]=c,g=new L,x=new L,v=new L,w=new L,C=new L,k=new L;let A=!1;function Q(z){w.fromArray(Ho().position),z.getWorldDirection(x);const T=Math.atan2(x.x,x.z);Yt(t[1],w,z,T,.3,14),Yt(t[2],w,z,T,-.7,12,t[1]),C.copy(z.position).addScaledVector(x,9.8),k.copy(C),o.forEach((F,E)=>{const q=[1180,700,830][E];F.v0.copy(z.position).addScaledVector(it,q).add(zs[E]),F.v3.copy(E?t[E]:C),E&&(F.v3.y+=Ae[E]*.69),F.v1.copy(F.v0).addScaledVector(it,-q*(E?.7:.86)),F.v2.copy(F.v3).addScaledVector(it,E?64:25),F.v2.x+=[9,28,-34][E],F.v2.y+=[10,19,22][E]})}function _(z,T,F,E,q){z<0&&(A=!1),z>=0&&!A&&(Q(E),A=!0);const Y=z>=Se&&z<Wt;if(i.sample(z,T,F),r.visible=Y||i.mesh.visible||l<n.length,!!r.visible){s.time.value=z,s.motion.value=+!T,s.detail.value=F?.36:1,E.getWorldDirection(x),v.copy(E.position).addScaledVector(x,9.8),k.lerp(v,1-Math.exp(-12*q)),o[0].v3.copy(C).lerp(k,J(G(z,ie-4,ie-1)));for(let R=0;R<3;R++){const H=G(z,Math.max(rt,Se+R*.62),nt[R]),ue=z-nt[R],Rt=J(G(z,Se+R*.62,Se+2.4+R*.62)),Oe=J(G(z,Se+R*.62,rt+1));let ne=R===0?Dt(H,Oe):.085*Oe+.915*(.63*H+.37*H**3);if(R===0&&z>=ie-3&&!T){const re=G(ie-3,rt,ie),le=Dt(re,1),pe=o[0],He=G(z,ie-3,ie),Tt=pe.getPoint(le,g).distanceTo(pe.v3)*(1-He*(.79+.21*He));let Xe=le,Ke=1;for(let Vt=0;Vt<12;Vt++){const Je=(Xe+Ke)*.5;pe.getPoint(Je,g).distanceToSquared(pe.v3)>Tt*Tt?Xe=Je:Ke=Je}ne=He===1?1:(Xe+Ke)*.5}let ge=Y&&ue<0?Rt:0;if(T)if(R===0)ne=.14*Oe+.86*J(H),ge*=1-.78*J(G(H,.93,1));else{const re=H<.42?0:H<.79?1:2;ne=re===0?0:re===1?.53:.94;const le=re===1?.42:.79,pe=re===0?.42:.79;re>0&&(ge*=J(G(H,le,le+.08))),re<2&&(ge*=1-J(G(H,pe-.08,pe))),ge*=1-J(G(H,.94,1))}const _e=s.center.value[R];s.station.value[R]=ne;const ke=o[R];ke.getPoint(ne,_e);const jo=_e.distanceTo(E.position),Qt=1-J(G(jo,65,480)),Ft=Ae[R]*(4.8+Qt*(R===0?26:36));let Te=0,Gt=ne;for(let re=0;re<9;re++){const le=(Te+Gt)*.5;ke.getPoint(le,g).distanceToSquared(_e)>Ft*Ft?Te=le:Gt=le}s.fireEnd.value[R]=Te,s.ashEnd.value[R]=Math.max(0,ne-(ne-Te)*1.55);const _t=s.axis.value[R];ne<.9999?_t.copy(ke.getPoint(ne+1e-4,g)).sub(_e).normalize():_t.copy(ke.v3).sub(ke.v2).normalize(),s.flight.value[R]=ge,s.ash.value[R]=Qt*(T?ge:Number(Y)*Rt*(1-J(G(ue,0,3.4)))),s.age.value[R]=ue;const Ye=R===0?Wt-ie:2.05,zo=1-J(G(ue,Ye*.62,Ye));s.flash.value[R]=R>0&&Y&&ue>=0?zo*(T?.56*J(G(ue,0,Ye*.42)):.66+.34*J(G(ue,0,.26))):0}if(l===n.length){const R=z<ie;f.visible=!0,m.visible=d.visible=p.visible=R,u.visible=h.visible=!T,y.visible=j.visible=z>=nt[1]}}}return{group:r,sample:_,dispose(){i.dispose();for(const z of c)z.geometry.dispose(),z.material.dispose()}}}function Cs(){const e=M.useMemo(As,[]),t=se(),o=Ue(),r=Yo()==="low";return M.useEffect(()=>()=>e.dispose(),[e]),oe(({camera:i},s)=>e.sample(t.kind==="altar"?t.t:-1,o,r,i,s)),a.jsx("primitive",{object:e.group})}const wo={background:"#6a837b",fog:{color:"#81958a",near:32,far:91},hdri:wt("textures/rooms/maya2012/debris_basement_corridor_1k.hdr")},Le="maya-observation-slit",Ps=[{id:"S5a",label:"발굴 회랑 입구",scene:"maya2012",shadowKey:Le,camera:{position:[-1.15,2.1,3.15],target:[-3,5.55,30],fov:56}},{id:"S5b",label:"주기 고리 · 전시 모형",scene:"maya2012",shadowKey:Le,camera:{position:[-5.75,3.5,13.4],target:[-5.3,4.93,29],fov:51}},{id:"S5c",label:"관측창 정렬 · 다음 주기",scene:"maya2012",shadowKey:Le,deviceOn:!0,camera:{position:[5.1,3.25,12.1],target:[-5.3,4.98,29],fov:55}},{id:"S5d",label:"A-01 발굴 기록대",scene:"maya2012",shadowKey:Le,camera:{position:[1.35,2.23,12.64],target:[4.93,1.11,16.18],fov:42}}],Ls=Array.from({length:24},(e,t)=>{const o=Math.floor(t/2)*3+2;return{at:[t%2?3.23:-3.23,(o+1)*.2+.18,30+o*.4-.012],size:[.16,.16,.026],turn:[0,0,.785]}});function Rs(){const e=se(),t=M.useMemo(()=>({value:0}),[]),o=M.useMemo(()=>{const r=new $o({color:"#83e6cc"});return r.onBeforeCompile=i=>{i.uniforms.level=t,i.vertexShader=`varying float row;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
row=instanceMatrix[3].y;`),i.fragmentShader=`uniform float level; varying float row;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=mix(.10,1.5,smoothstep(row,row+.3,level));`)},r},[t]);return M.useEffect(()=>()=>o.dispose(),[o]),oe(()=>{t.value=e.aligned*8.3}),a.jsx(ee,{parts:Ls,material:o})}const Qs=new U("#ffb05f"),Ce=new U("#ff4121"),ft=new U("#ff963e"),Fs=new U("#ffe1a8"),Gs=new U("#b1e2d7"),_s=new L(-25,36,3),Ts=new L(...At).normalize().multiplyScalar(43).add(new L(0,2,29)),Vs=`
varying vec2 screen;
void main(){screen=uv;gl_Position=vec4(position.xy,0.,1.);}
`,Bs=`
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
`;function Is(){const e=se(),t=je(),o=M.useRef(null),r=M.useRef(!1),i=M.useMemo(()=>({aspect:{value:1},heat:{value:0},white:{value:0},black:{value:0},afterglow:{value:0},wave:{value:0},motion:{value:1}}),[]),s=M.useRef(null);return oe(({size:n})=>{if(!o.current||!s.current)return;const l=e.t,c=e.kind==="altar",f=s.current.uniforms;o.current.visible=!r.current||c&&l>=b.impact-1.2,o.current.visible&&(f.motion.value=t.current?0:1,f.wave.value=G(l,b.impact+.1,b.impact+.74),f.aspect.value=n.width/n.height,f.heat.value=c?St(l)*(t.current?.25:1):0,f.white.value=c?t.current?.18*G(l,b.impact-.7,b.impact+.04)*(1-G(l,b.impact+.04,b.impact+.61)):G(l,b.impact-.035,b.impact)*(1-G(l,b.impact+.145,b.impact+.24)):0,f.afterglow.value=c?(t.current?.32:1)*G(l,b.impact-.09,b.impact+.08)*(1-G(l,b.impact+.65,b.darkness)):0,f.black.value=c?G(l,b.darkness-(t.current?.65:.2),b.darkness)*(1-G(l,b.recover,b.end)):0)}),a.jsxs("mesh",{name:"maya-impact-light",ref:o,frustumCulled:!1,renderOrder:1e4,onAfterRender:()=>{r.current=!0},children:[a.jsx("planeGeometry",{args:[2,2]}),a.jsx("shaderMaterial",{ref:s,uniforms:i,transparent:!0,toneMapped:!1,depthTest:!1,depthWrite:!1,vertexShader:Vs,fragmentShader:Bs})]})}const Es=M.memo(function({preset:t,deviceOn:o,shadowKey:r}){const i=ta(t),s=se(),n=M.useRef(null),l=je(),c=M.useRef(null),f=M.useRef(null),m=M.useMemo(()=>new U("#ffd78a"),[]),d=M.useMemo(()=>new U("#8bf1dc"),[]),p=M.useMemo(()=>new U(wo.fog.color),[]),u=M.useMemo(()=>new U("#25354c"),[]),h=M.useRef(null),y=M.useRef(null);M.useEffect(()=>()=>{It.shake=0},[]),oe(({scene:g})=>{const x=s.light*(s.kind==="altar"?.9:.57),v=o?1:s.aligned,w=s.kind==="altar",C=s.t,k=w?We(C)*s.fade:0,A=w?St(C):0,Q=w?G(C,b.approach,b.impact)*s.fade:0;let _=0;if(w)for(const T of zt){const F=C-T;F>=0&&(_+=Math.exp(-7*F)*(l.current?G(F,0,.22):1))}const z=w&&C>=b.impact?Math.exp(-6*(C-b.impact)):0;It.shake=l.current?0:.025*Q*Q+.04*_+.105*z,h.current&&(h.current.intensity=16*(1-(w?.68*x:0))+24*k),y.current&&(y.current.intensity=49*(1-(w?.72*x:0))+130*k+270*A),y.current&&y.current.color.copy(Qs).lerp(Ce,k).lerp(ft,A),f.current&&(f.current.intensity=78+82*v+112*k+180*A+120*_,f.current.color.copy(m).lerp(d,v).lerp(Ce,k)),n.current&&(n.current.position.copy(_s).lerp(Ts,k),n.current.intensity=2.28-x*2.06+2.9*k+4*A+_*1.7,n.current.color.copy(Fs).lerp(Ce,k).lerp(ft,A)),c.current&&(c.current.intensity=.96-x*.62+.72*k+A,c.current.color.copy(Gs).lerp(Ce,k*.88)),g.fog instanceof Zo&&g.fog.color.copy(p).lerp(u,x).lerp(Ce,k*.74).lerp(ft,A)});const j=M.useMemo(()=>{const g=new yt;return g.position.set(0,2,29),g},[]);return a.jsxs("group",{name:"maya2012-excavation",children:[a.jsx("hemisphereLight",{ref:c,args:["#b1e2d7","#90775d",.96]}),a.jsx("primitive",{object:j}),a.jsx("directionalLight",{ref:n,target:j,position:[-25,36,3],color:"#ffe1a8",intensity:2.28,castShadow:!t.lowSpec&&r===Le,"shadow-mapSize-width":1024,"shadow-mapSize-height":1024,"shadow-camera-left":-31,"shadow-camera-right":31,"shadow-camera-top":34,"shadow-camera-bottom":-34,"shadow-camera-far":91,"shadow-normalBias":.055}),a.jsx("pointLight",{ref:f,position:[-4.6,5.7,24],intensity:o?160:78,distance:18,color:o?"#8bf1dc":"#ffd78a"}),t.extraLights&&a.jsx("pointLight",{ref:h,position:[3.1,2,15.5],color:"#ffb375",intensity:16,distance:9}),t.extraLights&&a.jsx("pointLight",{ref:y,position:[4.8,10.4,47.4],color:"#ffb05f",intensity:49,distance:14}),a.jsx(qa,{...i}),a.jsx(is,{map:i.damp.map,low:!!t.lowSpec}),a.jsxs(Xo,{deps:[i],children:[a.jsx(Ka,{stone:i}),a.jsx(Sa,{stone:i}),a.jsx(La,{}),a.jsx(ra,{stone:i})]}),a.jsx(Pa,{}),a.jsx(Ja,{on:o}),a.jsx(Rs,{}),a.jsx("group",{position:pt,children:a.jsx(Ba,{stone:i,on:o})}),a.jsx(Aa,{on:o}),a.jsx(Ta,{on:o,low:!!t.lowSpec}),a.jsx(Ea,{start:[ae[0],13,ae[2]],end:o?[-5.3,5.1,29]:[-6,.4,27],width:.64,alpha:o?.16:.065}),a.jsx(Cs,{}),a.jsx(Is,{})]})}),nr=Object.freeze(Object.defineProperty({__proto__:null,default:Es,look:wo,shots:Ps},Symbol.toStringTag,{value:"Module"}));export{Hs as F,ia as M,Xs as S,Es as a,ar as b,N as c,Ee as d,sr as e,tr as f,Ct as g,mo as h,or as i,pt as j,rr as k,wo as l,uo as m,na as n,Pt as o,Js as p,Ys as q,nr as r,Ks as s,ae as t,se as u,er as w};
