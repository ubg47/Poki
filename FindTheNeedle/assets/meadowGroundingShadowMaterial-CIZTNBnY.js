import{t as e}from"./entity-B4pEu65v.js";import{w as t}from"./quad-render-utils-2eGhk9Mn.js";import{_ as n,b as r,g as i,h as a}from"./string-ids-yw7oSRUO.js";import{t as o}from"./mesh-instance-CWFQFHZJ.js";import{jt as s,kt as c}from"./christmasHarvestPigment-GZL49UiB.js";var l=.01,u=[1,1,1],d=[1,.67,.08],f=1.9,p=2.4,m=128;function h(e){let n=new t({func:7,ref:m,writeMask:m,zpass:2}),r=e.map(e=>({source:e,front:e.stencilFront,back:e.stencilBack}));for(let t of e)t.stencilFront=t.stencilBack=n;return()=>{for(let{source:e,front:t,back:n}of r)e.stencilFront=t,e.stencilBack=n}}var g=`
#include "transformCoreVS"

attribute vec3 vertex_normal;
uniform float uOutlineWidth;
uniform float uOutlinePixels;
uniform vec2 uOutlineViewport;

void main(void) {
    vec3 localPosition = getLocalPosition(vertex_position.xyz);
    mat4 model = getModelMatrix();
    if (uOutlinePixels <= 0.0) localPosition += normalize(vertex_normal) * uOutlineWidth;
    vec4 worldPosition = model * vec4(localPosition, 1.0);
    vec4 clip = matrix_viewProjection * worldPosition;
    if (uOutlinePixels > 0.0) {
        vec3 normal = normalize(mat3(model) * vertex_normal);
        vec4 projected = matrix_viewProjection * vec4(normal, 0.0);
        vec2 direction = projected.xy * clip.w - clip.xy * projected.w;
        direction /= max(length(direction), 0.00001);
        clip.xy += direction * uOutlinePixels * 2.0 / uOutlineViewport * clip.w;
    }
    gl_Position = clip;
}
`,_=`
#include "gammaPS"

uniform vec3 uHighlightColor;
uniform float uOpacity;

void main(void) {
    gl_FragColor = vec4(gammaCorrectOutput(uHighlightColor), uOpacity);
}
`;function v(n,r=l,i={}){let a=i.pixels??0,s=[y(r,1),y(r*1.3,.22)],c=null,g=0,_=(e,t=.5)=>{let n=e===`tutorial`?f*(i.tutorialBounceSeconds?1+t*.18:.92+t*.16):1,o=e===`tutorial`?i.tutorialColor??d:u;s.forEach((s,c)=>{let l=c?1.3:1,u=e===`tutorial`?i.tutorialPixels??a:a;s.setParameter(`uHighlightColor`,[...o]),s.setParameter(`uOutlineWidth`,r*l*n),s.setParameter(`uOutlinePixels`,u*l*n),s.setParameter(`uOpacity`,c===0?1:e===`tutorial`?.38+t*.18:.22)})},v=e=>{e!==c&&(c=e,i.tutorialBounceSeconds||(g=0),_(e,i.tutorialBounceSeconds?0:.5),s.forEach(t=>{t.depthTest=e!==`tutorial`,t.update()}))};v(`hover`);let b=new t({func:5,ref:m,readMask:m,writeMask:0}),x=h(n),S=new e(`hay-cart-highlight`),C=s.flatMap(e=>n.map(({mesh:t})=>{let n=new o(i.outlineMesh??t,e);return n.stencilFront=b,n.stencilBack=b,n.castShadow=!1,n.receiveShadow=!1,n}));S.addComponent(`render`,{castShadows:!1,isStatic:!1,meshInstances:C,receiveShadows:!1}),S.enabled=!1;let w=e=>{let t=Math.max(0,Number.isFinite(e)?e:0);if(i.tutorialBounceSeconds&&(g=(g+t)%i.tutorialBounceSeconds),!S.enabled||c!==`tutorial`)return;i.tutorialBounceSeconds||(g=(g+t)%p);let n=g<.65?Math.sin(g/.65*Math.PI):0;_(`tutorial`,i.tutorialBounceSeconds?n:.5+.5*Math.sin(g/p*Math.PI*2))},T=()=>s.forEach(e=>e.setParameter(`uOutlineViewport`,[Math.max(1,i.app.graphicsDevice.width),Math.max(1,i.app.graphicsDevice.height)]));i.app&&(i.app.on(`update`,w),i.app.graphicsDevice.on(`resizecanvas`,T),T());let E=!1;return{destroy:()=>{E||(E=!0,i.app?.off(`update`,w),i.app?.graphicsDevice.off(`resizecanvas`,T),x(),S.destroy(),s.forEach(e=>e.destroy()))},entity:S,setStyle:v,setViewport:(e,t)=>s.forEach(n=>n.setParameter(`uOutlineViewport`,[Math.max(1,e),Math.max(1,t)]))}}function y(e,t){let r=new s({attributes:{vertex_normal:i,vertex_position:n},fragmentGLSL:_,uniqueName:`HayCartSelectionOutline`,vertexGLSL:g});return r.name=`Hay Cart Selection Outline`,r.blendType=2,r.cull=2,r.depthFunc=3,r.depthTest=!0,r.depthWrite=!1,r.setParameter(`uHighlightColor`,[...u]),r.setParameter(`uOutlineWidth`,e),r.setParameter(`uOutlinePixels`,0),r.setParameter(`uOutlineViewport`,[1280,720]),r.setParameter(`uOpacity`,t),r.update(),r}var b=`
attribute vec3 vertex_position;
attribute vec2 vertex_texCoord0;
attribute vec4 vertex_color;
uniform mat4 matrix_model;
uniform mat4 matrix_viewProjection;
varying vec2 vUv;
varying float vStrength;
varying float vRectangular;

void main(void) {
    vUv = vertex_texCoord0;
    vStrength = vertex_color.a;
    vRectangular = vertex_color.r;
    gl_Position = matrix_viewProjection * matrix_model * vec4(vertex_position, 1.0);
}
`,x=`
uniform vec3 uShadowColor;
uniform float uShadowStrength;
varying vec2 vUv;
varying float vStrength;
varying float vRectangular;

void main(void) {
    vec2 centeredUv = vUv * 2.0 - 1.0;
    vec2 squared = centeredUv * centeredUv;
    float radiusSquared = mix(dot(centeredUv, centeredUv), sqrt(dot(squared, squared)), vRectangular);
    float falloff = 1.0 - smoothstep(0.24, 1.0, radiusSquared);
    float shadow = clamp(falloff * uShadowStrength * vStrength, 0.0, 0.85);
    gl_FragColor = vec4(mix(vec3(1.0), uShadowColor, shadow), 1.0);
}
`;function S(e,t){let i=new s({attributes:{vertex_color:a,vertex_position:n,vertex_texCoord0:r},fragmentGLSL:x,uniqueName:`MeadowGroundingShadow`,vertexGLSL:b});return c(i),i.name=`Meadow Grounding Shadows`,i.blendType=5,i.cull=0,i.depthWrite=!1,i.setParameter(`uShadowColor`,[...e]),i.setParameter(`uShadowStrength`,t),i.update(),i}export{v as n,h as r,S as t};