import{a as f,j as t}from"./vendor-react-Bx4J_JDT.js";import{C as g,bg as v}from"./vendor-three-BOByGOBZ.js";import{u as x,y as h,e as M,z as b}from"./index-kXrLcwOe.js";import{a as y}from"./vendor-r3f-BFd36HGb.js";const j=`
  varying vec2 point;
  void main() {
    point = uv * 2.0 - 1.0;
    vec4 center = modelViewMatrix * vec4(0., 0., 0., 1.);
    center.xy += position.xy * length(modelMatrix[0].xyz);
    gl_Position = projectionMatrix * center;
  }
`,C=`
  varying vec2 point;
  uniform vec3 tint;
  uniform float strength;
  void main() {
    float fade = max(0., 1. - dot(point, point));
    gl_FragColor = vec4(tint, strength * fade * fade);
    #include <colorspace_fragment>
  }
`;function w({id:e,position:n,rotation:i=[0,0,0],scale:l=1,interactAt:c,radius:d=1.4,glow:o="#cfe9e2",children:m}){const r=x(e),p=h(),a=f.useMemo(()=>({tint:{value:new g(o)},strength:{value:.1}}),[o]);return M({id:`collect-${e}`,position:c??[n[0],0,n[2]],radius:d,enabled:!r,label:"살펴보기: 무언가 있다",onInteract:()=>b(e)}),y(({clock:u})=>{if(r)return;const s=.26;a.strength.value=p?s:s*(.86+.14*Math.sin(u.elapsedTime*1.6))}),t.jsxs("group",{name:`collectible-${e}`,position:n,rotation:i,scale:l,children:[m,!r&&t.jsxs("mesh",{name:`clue-glow-${e}`,renderOrder:2,raycast:()=>null,children:[t.jsx("planeGeometry",{args:[.78,.78]}),t.jsx("shaderMaterial",{uniforms:a,vertexShader:j,fragmentShader:C,transparent:!0,blending:v,depthWrite:!1,toneMapped:!1})]})]})}export{w as C};
