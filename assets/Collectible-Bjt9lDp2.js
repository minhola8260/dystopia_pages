import{a as o,j as t}from"./vendor-react-Bx4J_JDT.js";import{C as v,b9 as x}from"./vendor-three-D2sBy4wS.js";import{G as b,u as M,B as y,a1 as j}from"./index-c6MqE447.js";import{a as C}from"./vendor-r3f-DRiXEgu9.js";const I=`
  varying vec2 point;
  void main() {
    point = uv * 2.0 - 1.0;
    vec4 center = modelViewMatrix * vec4(0., 0., 0., 1.);
    center.y += 0.045;
    center.xy += position.xy * length(modelMatrix[0].xyz);
    gl_Position = projectionMatrix * center;
  }
`,R=`
  varying vec2 point;
  uniform vec3 tint;
  uniform float strength;
  void main() {
    float r = length(point * vec2(1.0, 1.16));
    float halo = (1.0 - smoothstep(0.32, 1.0, r)) * smoothstep(0.03, 0.36, r);
    float rim = 1.0 - smoothstep(0.0, 0.13, abs(r - 0.46));
    gl_FragColor = vec4(tint, strength * (0.35 * halo + 0.45 * rim));
    #include <colorspace_fragment>
  }
`;function E({id:e,position:n,rotation:i=[0,0,0],scale:m=1,openShelf:a,radius:u=1.4,glow:s="#cfe9e2",children:p}){const l=b(e),r=o.useRef(null),d=M(),f=o.useMemo(()=>({tint:{value:new v(s)},strength:{value:.85}}),[s]),h=o.useMemo(()=>({openShelf:a}),[a]);return y({id:`collect-${e}`,position:n,collectible:h,radius:u,enabled:!l,label:"살펴보기: 무언가 있다",onInteract:()=>j(e)}),C(({clock:g})=>{if(!r.current)return;const c=.85;r.current.uniforms.strength.value=d?c:c*(.86+.14*Math.sin(g.elapsedTime*2.75))}),t.jsxs("group",{name:`collectible-${e}`,position:n,rotation:i,scale:m,children:[p,!l&&t.jsxs("mesh",{name:`clue-glow-${e}`,renderOrder:2,raycast:()=>null,children:[t.jsx("planeGeometry",{args:[.76,.76]}),t.jsx("shaderMaterial",{ref:r,uniforms:f,vertexShader:I,fragmentShader:R,transparent:!0,blending:x,depthWrite:!1,toneMapped:!1})]})]})}export{E as C};
