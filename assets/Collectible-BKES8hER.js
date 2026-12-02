import{a as g,j as t}from"./vendor-react-Bx4J_JDT.js";import{C as v,bg as x}from"./vendor-three-Boaw5FBb.js";import{v as h,u as b,w as M,e as j,x as y}from"./index-BM03PhhN.js";import{b as C}from"./vendor-r3f-C4cLGIbk.js";const I=`
  varying vec2 point;
  void main() {
    point = uv * 2.0 - 1.0;
    vec4 center = modelViewMatrix * vec4(0., 0., 0., 1.);
    center.xy += position.xy * length(modelMatrix[0].xyz);
    gl_Position = projectionMatrix * center;
  }
`,S=`
  varying vec2 point;
  uniform vec3 tint;
  uniform float strength;
  void main() {
    float fade = max(0., 1. - dot(point, point));
    gl_FragColor = vec4(tint, strength * fade * fade);
    #include <colorspace_fragment>
  }
`;function F({id:e,position:n,rotation:i=[0,0,0],scale:l=1,interactAt:c,radius:d=1.4,glow:o="#cfe9e2",children:m}){const p=h(e),r=b(e),u=M(),a=g.useMemo(()=>({tint:{value:new v(o)},strength:{value:.1}}),[o]);return j({id:`collect-${e}`,position:c??[n[0],0,n[2]],radius:d,label:r?`다시 살펴보기: ${p?.name??"단서"}`:"살펴보기: 무언가 있다",onInteract:()=>y(e)}),C(({clock:f})=>{const s=r?.075:.26;a.strength.value=u?s:s*(.86+.14*Math.sin(f.elapsedTime*1.6))}),t.jsxs("group",{name:`collectible-${e}`,position:n,rotation:i,scale:l,children:[m,t.jsxs("mesh",{renderOrder:2,raycast:()=>null,children:[t.jsx("planeGeometry",{args:[.78,.78]}),t.jsx("shaderMaterial",{uniforms:a,vertexShader:I,fragmentShader:S,transparent:!0,blending:x,depthWrite:!1,toneMapped:!1})]})]})}export{F as C};
