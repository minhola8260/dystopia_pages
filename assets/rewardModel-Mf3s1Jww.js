import{M as u,bb as w,aj as S,ar as v,s as x,C as P,a_ as y,aX as M,aY as A}from"./vendor-three-D2sBy4wS.js";import{a1 as b,a2 as g}from"./index-CetgzzgD.js";const _=.05;function H(c){const o=c.material,t={value:new u},s={value:!1};let i=-1;c.receiveShadow=!0,c.onAfterShadow=e=>{e.info.render.frame!==i&&(i=e.info.render.frame,t.value.copy(c.matrixWorld),s.value=!0)};const n=o.onBeforeCompile,d=o.customProgramCacheKey()+"|hat-shadow";o.customProgramCacheKey=()=>d,o.onBeforeCompile=function(e,l){n.call(this,e,l),e.uniforms.hatShadowModel=t,e.uniforms.hatHasShadowPose=s,e.fragmentShader=e.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+b),e.vertexShader=e.vertexShader.replace("void main() {",`
      #ifdef USE_SHADOWMAP
        uniform mat4 hatShadowModel;
        uniform bool hatHasShadowPose;
      #endif
      void main() {`),e.vertexShader=e.vertexShader.replace("#include <shadowmap_vertex>",`
      #ifdef USE_SHADOWMAP
        vec4 hatShadowPosition = worldPosition;
        vec3 hatShadowNormal = transformNormalByInverseViewMatrix(transformedNormal, viewMatrix);
        if (hatHasShadowPose) {
          hatShadowPosition = hatShadowModel * vec4(transformed, 1.0);
          hatShadowNormal = mat3(hatShadowModel) * objectNormal;
        }
        hatShadowPosition.xyz += normalize(hatShadowNormal) * ${_.toFixed(3)};
        #define worldPosition hatShadowPosition
      #endif
      #include <shadowmap_vertex>
      #ifdef USE_SHADOWMAP
        #undef worldPosition
      #endif`)}}class C{pieces=new Map;part(o,t,s,i="body",n=0){o.rotateY(n).translate(...s);const d=o.index?o.toNonIndexed():o;d!==o&&o.dispose();const e=new P(t),l=new Float32Array(d.attributes.position.count*3);for(let r=0;r<l.length;r+=3)e.toArray(l,r);d.setAttribute("color",new y(l,3));const a=this.pieces.get(i)??[];a.push(d),this.pieces.set(i,a)}box(o,t,s,i="body",n=0){this.part(new M(...o),s,t,i,n)}ring(o,t,s,i,n,d="body",e=32){this.part(new A(o,t,s,e),n,[0,i,0],d)}}function N(c,o={}){let t,s=0;return i=>{if(!t){const a=new C;c(a),t=Array.from(a.pieces,([r,m])=>{const h=w(m);m.forEach(p=>p.dispose());const f=new S({vertexColors:!0,roughness:r==="lamp"?.28:r==="stone"?.9:.68,emissive:r==="lamp"?"#478b77":0});return{geometry:h,material:f,finish:r}})}s++;const n=new v,d=[];let e;for(const a of t){const r=a.material.clone();d.push(r),a.finish==="dye"&&(e=r),o.decorate?.(a.finish,r);const m=new x(a.geometry,r);m.castShadow=!0,H(m),n.add(m)}const l=a=>e?.color.set(g[a]);return l(i),{group:n,tint:l,dispose(){n.removeFromParent(),d.forEach(a=>a.dispose()),--s===0&&(t?.forEach(a=>{a.geometry.dispose(),a.material.dispose()}),t=void 0)}}}}export{N as h};
