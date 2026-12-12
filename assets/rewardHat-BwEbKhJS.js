import{h as x}from"./rewardModel-BnMIw1hw.js";import{I as g,b0 as u,b1 as b}from"./vendor-three-D2sBy4wS.js";import"./index-B2Dko2gn.js";import"./vendor-rapier-zmEwDWyg.js";import"./vendor-react-Bx4J_JDT.js";import"./vendor-r3f-DRiXEgu9.js";import"./vendor-drei-wi_pE8vd.js";const k=`
  varying vec3 vMayaStone;
  varying vec3 vMayaStoneNormal;
  float mayaRoughness = 0.0;
  float mayaHash(vec3 p) {
    p = fract(p * .1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
  }
  float mayaNoise(vec3 x) {
    vec3 i = floor(x), f = fract(x);
    f = f * f * (3. - 2. * f);
    return mix(mix(mix(mayaHash(i), mayaHash(i + vec3(1, 0, 0)), f.x),
                   mix(mayaHash(i + vec3(0, 1, 0)), mayaHash(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(mayaHash(i + vec3(0, 0, 1)), mayaHash(i + vec3(1, 0, 1)), f.x),
                   mix(mayaHash(i + vec3(0, 1, 1)), mayaHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }
  float mayaFbm(vec3 p) {
    return .55 * mayaNoise(p) + .3 * mayaNoise(p * 2.13 + 3.1) + .15 * mayaNoise(p * 4.37 + 7.7);
  }
  float mayaLine(float d, float width) {
    float aa = max(fwidth(d), 1e-5);
    return (1. - smoothstep(width - aa, width + aa, d)) * clamp(1.5 * width / aa, 0., 1.);
  }`,H=`
  {
    vec3 p = vMayaStone;
    vec3 n = normalize(vMayaStoneNormal);
    vec3 a = abs(n);
    float footprint = max(length(fwidth(p)), 1e-5);
    bool top = a.y > .7;
    float side = a.x > a.z ? 1. : 0.;
    // 첫 단 바닥에서 잰 높이. 한 단은 두 켜, 켜마다 줄눈이 반 장씩 엇갈린다.
    float h = p.y + .0525;
    float course = floor(h / .0525 + .0005);
    // 디딤면은 줄마다 엇갈린 큰 판석, 벽면은 켜마다 엇갈린 마름돌
    vec2 dims = top ? vec2(.17, .125) : vec2(.135, .0525);
    vec2 cellUV = top ? p.xz / dims : vec2((side > .5 ? p.z : p.x) / dims.x + course * .5 + side * .27, h / dims.y);
    if (top) cellUV.x += floor(cellUV.y) * .5;
    vec2 cell = floor(cellUV), f = fract(cellUV);
    float id = mayaHash(vec3(cell, side + (top ? 4. : 0.) + (n.x + n.z > 0. ? 2. : 0.)));
    float edge = min(min(f.x, 1. - f.x) * dims.x, min(f.y, 1. - f.y) * dims.y);
    float joint = mayaLine(edge, .0034) * (top ? .55 : .72);
    float arris = (1. - smoothstep(.0034, .011, edge)) * (1. - joint) * clamp(.006 / footprint, 0., 1.);
    float crack = 0.;
    if (id < .32) {
      float k = mayaHash(vec3(cell, 21.)), t = mayaHash(vec3(cell, 33.));
      // 꺾인 선 하나: 돌 한쪽 모서리에서 시작해 중간에서 끊긴다.
      float x = f.x * 7. + k * 13.;
      float jag = (mix(mayaHash(vec3(floor(x), k, 5.)), mayaHash(vec3(floor(x) + 1., k, 5.)), fract(x)) - .5) * .16;
      float v = f.y - (.28 + .44 * k) - (f.x - .5) * (t - .5) * 1.1 - jag;
      float span = smoothstep(.04 + .25 * t, .1 + .25 * t, f.x) * (1. - smoothstep(.55 + .4 * k, .62 + .4 * k, f.x));
      crack = mayaLine(abs(v) * dims.y, .0011) * span * .8;
    }
    vec3 tone = mix(vec3(.83, .8, .73), vec3(1.1, 1.04, .93), id) * (.93 + .12 * mayaHash(vec3(cell.yx, 9.)));
    float grain = mix(mayaNoise(p * 46.), .5, smoothstep(.25, .6, footprint * 46.));
    float weather = mayaFbm(p * 11. + id * 7.);
    vec3 rock = diffuseColor.rgb * tone * (.8 + .32 * weather) * (.9 + .2 * grain);
    rock *= (1. - .5 * joint) * (1. - .55 * crack) * (1. + .12 * arris);
    // 일부 돌은 회색으로 바래고, 벽면에는 위 단에서 흘러내린 물때가 세로로 남는다.
    rock = mix(rock, vec3(dot(rock, vec3(.34, .4, .26))), .3 * step(.72, mayaHash(vec3(cell, 51.))));
    float run = top ? 0. : (side > .5 ? p.z : p.x);
    float streak = top ? 0. : smoothstep(.55, .8, mayaNoise(vec3(run * 34., h * 2.5, side * 9.))) *
      smoothstep(.2, 1., fract(h / .105)) * (1. - smoothstep(.3, .7, footprint * 34.));
    rock *= 1. - .2 * streak;
    // 비와 흙먼지가 내려앉은 디딤면은 벽면보다 어둡고 얼룩이 짙다.
    if (top) rock *= .72 + .14 * mayaFbm(p * 5. + 2.);
    // 이끼는 디딤면과 위 단 벽이 만나는 구석, 단 벽의 아래쪽, 줄눈과 균열을 따라 드문드문 자란다.
    // 위로 드러난 넓은 면과 아랫면에는 거의 자라지 않는다.
    float damp = mayaFbm(p * 7. + vec3(3.1, 0., 1.7));
    float riser = (1.15 - floor(h / .105) * .19) * .5;
    float corner = top ? 1. - smoothstep(.0, .05, max(abs(p.x), abs(p.z)) - riser) : 0.;
    float foot = top ? 0. : (1. - smoothstep(0., .3, fract(h / .105))) * .27 + streak * .12;
    float moss = smoothstep(0., .12, damp + corner * .5 + foot + joint * .22 + crack * .18 - .85) * step(-.5, n.y);
    vec3 mossTone = mix(vec3(.17, .24, .1), vec3(.3, .38, .15), mix(mayaNoise(p * 23.), .5, smoothstep(.3, .7, footprint * 23.)));
    diffuseColor.rgb = mix(rock, mossTone, moss * .85);
    mayaRoughness = moss * .08 - arris * .06;
  }`,w=`
  {
    vec3 p = vMayaStone;
    float flake = smoothstep(.64, .69, mayaFbm(p * 31. + 5.)) * (1. - smoothstep(.3, .7, length(fwidth(p)) * 31.));
    diffuseColor.rgb = mix(diffuseColor.rgb * (.84 + .2 * mayaNoise(p * 9.)), vec3(.52, .48, .4), flake * .8);
    mayaRoughness = flake * .1;
  }`;function M(a,s){const c=a==="stone"?H:a==="dye"?w:void 0;if(!c)return;const n=s.onBeforeCompile,e=s.customProgramCacheKey()+"|maya-"+a;s.customProgramCacheKey=()=>e,s.onBeforeCompile=function(o,t){n.call(this,o,t),o.vertexShader=`varying vec3 vMayaStone;
varying vec3 vMayaStoneNormal;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMayaStone = position;
vMayaStoneNormal = normal;`),o.fragmentShader=k+`
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+c).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + mayaRoughness, 0., 1.);`)}}function f(a,s,c,n){const e=a/2-n,o=c/2-n,t=Math.min(n*1.6,e*.3),r=new u;r.moveTo(-e+t,-o).lineTo(e-t,-o).lineTo(e,-o+t).lineTo(e,o-t).lineTo(e-t,o).lineTo(-e+t,o).lineTo(-e,o-t).lineTo(-e,-o+t).closePath();const m=new b(r,{depth:s-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:1,curveSegments:1});return m.rotateX(-Math.PI/2),m.center(),m}function p(a){const s=Math.sin(a*91.7+3.1)*43758.5453;return s-Math.floor(s)}const _=x(a=>{for(let e=0;e<4;e++){const o=1.15-e*.19,t=e*.105;a.part(f(o,.105,o,.011),["#81796a","#89816f","#7c7666","#8d8572"][e],[0,t,0],"stone"),a.part(f(o+.022,.027,o+.022,.006),"#a09683",[0,t+.053,0],"stone"),a.box([o+.025,.014,o+.025],[0,t+.038,0],"#faf0d9","dye")}for(let e=0;e<9;e++){const o=p(e)*.006;a.part(f(.26,.045-o,.075,.006),"#9b917d",[0,-.02+e*.05-o/2,.63-e*.048],"stone",(p(e+20)-.5)*.05)}for(const e of[-1,1]){for(let o=0;o<4;o++)a.box([.045,.055,.13],[e*.15,.024+o*.107,.6-o*.098],"#7b7563","stone");a.part(f(.055,.17,.045,.006),"#9a8f79",[e*.135,.456,.179],"stone")}a.part(f(.38,.18,.34,.009),"#88816f",[0,.46,0],"stone"),a.box([.16,.15,.008],[0,.445,.173],"#3f3f37"),a.box([.43,.046,.38],[0,.568,0],"#ffffff","dye"),a.part(f(.36,.036,.31,.007),"#978e7a",[0,.609,0],"stone");const s=e=>({y:e*.105+.0665,mid:(1.15-e*.19+.022+1.15-(e+1)*.19)/4}),c=e=>(1.15-(e+1)*.19)/2;[[0,-1,.55,.03],[0,.8,-1,.028],[1,-1,-1,.026],[1,1,.2,.024],[2,.5,1,.022],[2,-1,-.6,.022]].forEach(([e,o,t,r],m)=>{const l=s(e).y,y=c(e)+r*.55,h=Math.abs(o)===1?[o*y,t*c(e)]:[o*c(e),t*y];for(let i=0;i<3;i++){const v=new g(r*(1-i*.22),0);v.scale(1.3,.38,1.1);const d=(i-1)*r*1.3;a.part(v,["#3f5228","#4a5e2e","#56693a"][(m+i)%3],[h[0]+(Math.abs(o)===1?0:d),l+r*.08,h[1]+(Math.abs(o)===1?d:0)],"body",p(m*3+i+40)*3)}});for(const[e,o,t,r]of[[0,1,-.3,1],[1,-.62,1,2]]){const{y:m,mid:l}=s(e);a.part(f(.055,.028,.042,.005),"#777161",[o*l,m+.014,t*l],"stone",p(r+60)*2)}},{decorate:M});export{_ as default};
