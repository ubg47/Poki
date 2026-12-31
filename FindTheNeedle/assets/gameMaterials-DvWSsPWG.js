import{c as e}from"./entity-B4pEu65v.js";import{a as t}from"./loadTextureForUpload-B5OCZlu_.js";import{S as n,_ as r,b as i,c as a,g as o,h as s,l as c,o as l,s as u,u as d,x as f}from"./string-ids-yw7oSRUO.js";import{$ as p,Et as m,J as h,M as g,Ot as _,St as v,Tt as y,_ as ee,_t as b,a as x,i as S,jt as te,kt as C,r as ne,s as re,x as ie,xt as w}from"./christmasHarvestPigment-GZL49UiB.js";import{t as T}from"./standard-material-C-AHQ_nR.js";import{Cn as E}from"./index-aqVTIoZ0.js";import{n as D,t as O}from"./farmAmbient-JyXG4XmL.js";import{n as k,t as A}from"./worldSurfaceResponse-B8iYdP1a.js";import{E as ae,b as oe,f as se,m as j,u as M,v as N,y as P}from"./surfaceHayGpuMotion-DU1lNybc.js";import{t as F}from"./meadowGroundingShadowMaterial-CIZTNBnY.js";import{a as I}from"./workshopTimberGeometry-Z3ldGsmZ.js";import{a as L}from"./workshopLampAtlas-D5qlj9jT.js";import{r as R}from"./workshopMesh-CuXjeUJM.js";import{t as z}from"./droneMaterials-SCLb-7W5.js";import{a as B,i as V,t as H}from"./diamondWishingWell-BErMnS42.js";import{F as U,L as W,u as G,x as K}from"./christmasLightLayout-DHopPl-R.js";import{s as ce}from"./diamondWellGeometry-hq5Lg9FU.js";import{a as le,i as ue,n as de,r as fe,s as q}from"./christmasRoofSnow-Dzqw0IgE.js";import{n as pe}from"./christmasBulbLighting-Du8PS_1I.js";import{C as J,D as me,O as he,S as ge,T as Y,a as _e,f as ve,k as ye,o as be,r as xe,u as Se,w as Ce,x as we,y as Te}from"./bootRuntime-CauGFwpT.js";var Ee={backpack:`
    if (uv.x >= 0.5) return pigment * vec3(1.15, 0.90, 0.78);
    vec3 canvas = vec3(0.030, 0.42, 0.22);
    float stripe = 1.0 - smoothstep(0.001, 0.004, abs(uv.y - 0.610));
    return mix(canvas, vec3(0.93, 0.65, 0.25), 0.88 * stripe) * weave;`,tool:`
    if (uv.x >= 0.5) return pigment * (uv.y < 0.5 ? vec3(0.99, 1.05, 1.11) : vec3(1.10, 0.91, 0.81));
    if (uv.y >= 0.5) return vec3(0.75, 0.044, 0.083) * weave;
    float binding = 1.0 - smoothstep(0.022, 0.026, abs(uv.y - 0.128));
    float piping = 1.0 - smoothstep(0.002, 0.005, abs(abs(uv.y - 0.128) - 0.020));
    return mix(mix(pigment * vec3(1.10, 1.0, 0.86), vec3(0.54, 0.025, 0.05) * weave, binding),
        vec3(0.92, 0.56, 0.15) * weave, piping);`,redEnamel:`return vec3(0.84, 0.048, 0.085) * weave;`,vanillaEnamel:`return mix(pigment, vec3(0.99, 0.82, 0.53) * weave, 0.62);`,midnightIron:`return pigment * vec3(0.70, 0.90, 1.23);`,brassCollar:`return vec3(0.72, 0.39, 0.12) * weave;`};function X(e){if(b===`christmas`)return`vec3 dyeAtlas(vec3 pigment, vec2 uv) {
    float value = max(pigment.r, max(pigment.g, pigment.b));
    float weave = 0.13 + 0.91 * sqrt(max(0.0, value));
    ${Ee[e]}
  }`}function De(e){let t=(t,n,r,i)=>{let a=B(e,{name:t,surface:r,gain:n,dyeGLSL:i});return a.update(),a},n=t(`Lit Bomb • Painted Charcoal Iron`,2.5,`paint`,X(`midnightIron`));n.specular.set(.12,.12,.12),n.gloss=.26,n.reflectivity=.025,n.update();let r=t(`Lit Bomb • Worn Iron Collar`,1,`metal`,X(`brassCollar`));return r.specular.set(.25,.25,.25),r.specularityFactor=.45,r.gloss=.4,r.reflectivity=.12,r.update(),{shell:n,collar:r,rope:t(`Lit Bomb • Twisted Flax Fibers`,1,`cloth`),spark:y(m(`Bomb golden fuse spark`,[1,.92,.37],[1,.22,.015],[1,.63,.055],[1,.39,.025]),{opacity:.9}),core:y(m(`Bomb spark cream core`,[1,1,.85],[1,.76,.2],[1,.98,.64],[1,.9,.39]))}}function Oe(e){let t=B(e,{surface:`wood`,lighting:`full`,masteryTrim:!0,name:`Lit Tools • Oak, Steel, Enamel & Leather`,dyeGLSL:X(`tool`)});return t.update(),t}function ke(e){let t=B(e,{surface:`cloth`,name:`Lit Backpack • Canvas & Leather`,dyeGLSL:X(`backpack`)});return t.update(),t}function Ae(e){let t=(t,n,r,i=!1)=>{let a=B(e,{name:t,surface:n,masteryTrim:i,dyeGLSL:r});return a.update(),a};return{body:t(`Lit Vacuum • Painted Red Enamel`,`paint`,X(`redEnamel`)),trim:t(`Lit Vacuum • Painted Cream Enamel`,`paint`,X(`vanillaEnamel`),!0),rubber:t(`Lit Vacuum • Soft Charcoal Rubber`,`rubber`)}}function je(){return`
${v?ie:``}
${b===`christmas`?Te+se:``}
varying vec3 vLampLight;
attribute vec3 vertex_position;
attribute vec3 vertex_normal;
attribute vec2 vertex_texCoord0;
attribute vec2 vertex_texCoord1;
attribute vec3 vertex_texCoord2;
attribute vec4 vertex_color;
#ifdef INSTANCING
attribute vec4 instance_cartCenter;
attribute vec4 instance_cartRotation;
attribute vec4 instance_cartSize;
attribute vec4 instance_cartVariation;
attribute vec4 instance_cartSurface;
vec3 rotateStraw(vec3 value) {
    vec4 q = instance_cartRotation;
    return value + 2.0 * cross(q.xyz, cross(q.xyz, value) + q.w * value);
}
#endif
uniform mat4 matrix_model;
uniform mat4 matrix_viewProjection;
uniform vec4 uCartMotion;
uniform vec4 uCartImpact;
uniform vec3 uSunDirection;
varying vec2 vUv;
varying vec2 vFaceUv;
varying vec4 vVariation;
varying vec2 vLight;
varying float vSkyExposure;
varying float vBirth;

void main(void) {
    vBirth = vertex_texCoord1.x;
    vec3 position = vertex_position;
    vec3 localNormal = vertex_normal;
    vec3 localSurface = vertex_texCoord2;
    vec4 variation = vertex_color;
    float strawLength = vertex_texCoord1.y;
#ifdef INSTANCING
    vBirth = instance_cartCenter.w;
    ${b===`christmas`?`taperPineNeedle(position, localNormal, vec2(pineNeedleSlope(0.5)));
    localNormal /= max(instance_cartSize.xyz, vec3(0.000001));`:``}
    position = rotateStraw(position * instance_cartSize.xyz) + instance_cartCenter.xyz;
    localNormal = rotateStraw(localNormal);
    localSurface = instance_cartSurface.xyz;
    variation = vec4(instance_cartVariation.xyz, instance_cartSize.w);
    strawLength = instance_cartSize.z;
#endif
    float span = max(0.0001, uCartMotion.y - uCartMotion.x);
    float fraction = clamp((vBirth - uCartMotion.x) / span, 0.0, 1.0);
    float bornAt = uCartMotion.w * (1.0 - sqrt(1.0 - fraction));
    float age = uCartMotion.z - bornAt;
    if (vBirth > uCartMotion.x && vBirth <= uCartMotion.y) {
        float settling = pow(1.0 - clamp(age / 0.28, 0.0, 1.0), 2.0);
        position.y += settling * (position.y < 0.75 ? 0.035 : 0.075);
        position.xz += vec2(sin(vBirth * 4.7), cos(vBirth * 3.1)) * settling * 0.014;
    }
    float distanceToImpact = length(position.xz - uCartImpact.xz);
    float wave = clamp((uCartMotion.z - distanceToImpact * 0.07) / 0.42, 0.0, 1.0);
    float nearby = max(0.0, 1.0 - distanceToImpact / 0.65)
        * max(0.0, 1.0 - abs(position.y - uCartImpact.y) / 0.32);
    if (vBirth <= uCartMotion.x) position.y -= sin(wave * 3.14159) * nearby * uCartImpact.w * 0.014;
    vec3 normal = normalize(mat3(matrix_model) * localNormal);
    vec3 surfaceNormal = normalize(mat3(matrix_model) * localSurface);
    float wrapped = dot(normal, uSunDirection) * 0.5 + 0.5;
    vLight = vec2(${v?`max(0.0, dot(normal, uSunDirection))`:`wrapped * wrapped`},
        mix(0.72, 1.0, max(0.0, dot(surfaceNormal, uSunDirection))));
    vSkyExposure = ${v?`mix(${w.skyExposure.toFixed(2)}, 1.0, max(0.0, normal.y))`:`1.0`};
    vLampLight = ${v?`halloweenLampLight((matrix_model * vec4(position, 1.0)).xyz, normal)`:b===`christmas`?`christmasStrawLight((matrix_model * vec4(position, 1.0)).xyz, normal, true)`:`vec3(0.0)`};
    vVariation = variation;
    vFaceUv = vertex_texCoord0;
    vUv = vertex_texCoord0 * vec2(0.18, strawLength * ${M().textureDensity.toFixed(2)})
        + fract(variation.gb * vec2(37.719, 91.533));
    vec4 worldPosition = matrix_model * vec4(position, 1.0);
    vec3 worldNormal = normal;
    gl_Position = matrix_viewProjection * worldPosition;
}
`}function Me(){return`
#include "gammaPS"
varying vec3 vLampLight;
uniform sampler2D uHayTexture;
uniform float uCartProgress;
uniform vec3 uShadowTint;
uniform vec3 uSunTint;
varying vec2 vUv;
varying vec2 vFaceUv;
varying vec4 vVariation;
varying vec2 vLight;
varying float vSkyExposure;
varying float vBirth;
${ge}
${we()}
${v?ee:``}
void main(void) {
    // Entire stems appear together. There is no alpha fade or screen-door mask.
    if (vBirth > uCartProgress) discard;
    vec3 strawColor = strawSurfaceColor(texture2D(uHayTexture, vUv).rgb, vVariation.xyz,
        0.0, ${M().textureContrast.toFixed(3)}, ${M().textureValueCenter.toFixed(3)}, vFaceUv, 0.0);
    float edge = 1.0 - smoothstep(0.015, ${M().edgeWidth}, min(vFaceUv.x, 1.0 - vFaceUv.x));
    vec3 surface = gammaCorrectInput(strawColor) * (1.0 - edge * ${M().edgeDarkening});
    vec3 light = mix(uShadowTint, uSunTint, vLight.x)
        * (${M().ambientStrength} * vSkyExposure + ${M().sunStrength} * vLight.x) * vLight.y
        + vLampLight * vLight.y;
    vec3 color = surface * light * vVariation.a;
    ${v?`color = autumnSurfaceColor(color);`:``}
    gl_FragColor = vec4(gammaCorrectOutput(clamp(color, 0.0, 1.0)), 1.0);
}
`}function Ne(e){b===`christmas`&&ne(e.device);let t=new te({uniqueName:b===`christmas`?`CollectedChristmasHarvest`:`OpaqueCollectedHay`,vertexGLSL:je(),fragmentGLSL:Me(),attributes:{vertex_position:r,vertex_normal:o,vertex_texCoord0:i,vertex_texCoord1:f,vertex_texCoord2:n,vertex_color:s,instance_cartCenter:l,instance_cartRotation:u,instance_cartSize:a,instance_cartVariation:c,instance_cartSurface:d}});t.name=`Lit Hay Cart • Opaque Collected Straw`,re(t,`collected`),v&&g(t),t.setParameter(`uHayTexture`,e),t.setParameter(`uCartProgress`,100),t.setParameter(`uCartMotion`,[-1,-1,999,1]),t.setParameter(`uCartImpact`,[0,0,0,0]),t.setParameter(`uShadowTint`,[...M().shadowTint]),t.setParameter(`uSunTint`,[...M().sunTint]);let p=Math.hypot(...M().sunDirection);return t.setParameter(`uSunDirection`,M().sunDirection.map(e=>e/p)),t.update(),t}function Pe(e,t,n){let r=q(e,t,{name:`Lit Cart • Sell Hay Sign`,tint:n});return r.shaderChunksVersion=`2.22`,r.diffuseVertexColor=!1,r.normalMap=null,r.glossMap=null,r.glossInvert=!1,r.gloss=.18,r.specularityFactor=.15,r.reflectivity=.015,r.getShaderChunks(`glsl`).set(`diffusePS`,`
    uniform vec3 material_diffuse;
    void getAlbedo() {
      vec3 pigment = vec3(1.0);
      #ifdef STD_DIFFUSE_TEXTURE
        pigment = {STD_DIFFUSE_TEXTURE_DECODE}(texture2DBias({STD_DIFFUSE_TEXTURE_NAME}, {STD_DIFFUSE_TEXTURE_UV}, textureBias)).{STD_DIFFUSE_TEXTURE_CHANNEL};
      #endif
      // Classify the source pigments before tinting so seasonal color stays consistent.
      float paper = smoothstep(0.35, 0.65, min(pigment.r, pigment.g))
        * smoothstep(0.22, 0.48, pigment.b);
      float ink = (1.0 - smoothstep(0.04, 0.13, pigment.g))
        * smoothstep(0.025, 0.09, pigment.r - pigment.g);
      pigment = mix(pigment, vec3(0.90, 0.84, 0.68), paper * 0.72);
      pigment = mix(pigment, vec3(0.16, 0.012, 0.020), ink * 0.80);
      dAlbedo = pigment * material_diffuse;
    }
  `),r.update(),r}function Fe(e,t){let n=(t,n,r,i,a=0)=>{let o=q(e[t],e.detail[r],{name:`Lit Cart • ${n}`,tint:i,metalness:a,rotation:t===`shedTimber`?90:0,bumpiness:r===`metal`?.25:.3});return A(o,r===`timber`?`wood`:r,e[t].device),o.update(),o};return{deck:t?ue(e.cartWood,t.sleighWood):n(`cartWood`,`Sawn Bed Planks`,`timber`,v?I.timber:[.96,.89,.77]),paint:n(`cartPaint`,`Vermilion Boards`,`paint`,v?I.barnRed:[1.18,1.06,.95]),wood:n(`shedTimber`,`Oiled Oak`,`timber`,v?I.timber:[.92,.76,.62]),straw:Ne(e.hay[0]),sign:Pe(e.cartSign,e.detail.paint,v?I.ivory:[1,1,1]),iron:n(`shedMetal`,`Iron Tires`,`metal`,v?I.iron:[.32,.34,.37],.6),cream:n(`shedIvory`,`Ivory Enamel`,`paint`,v?I.ivory:[1,.97,.9])}}function Ie(t){let n=t.getShaderChunks(`glsl`),r=n.get(`clusteredLightPS`)??e.get(t.diffuseMap.device,`glsl`).get(`clusteredLightPS`),i=r?.indexOf(`void addClusteredLights(`)??-1,a=r?.indexOf(`) {`,i)??-1,o=/if\s*\(numClusteredLights\s*<=\s*1\)\s*return;/;if(!r||i<0||a<0||!o.test(r))throw Error(`Unsupported workshop clustered lighting shader`);t.shaderChunksVersion=`2.22`,t.onUpdateShader=e=>(e.forceUv1=!0,e),t.setParameter(`uWorkshopLampReceiver`,0),n.set(`litUserDeclarationVS`,`
uniform sampler2D uWorkshopLampAtlas;
uniform float uWorkshopLampReceiver;
uniform float uWorkshopLampBlend;
varying vec3 vWorkshopLampDiffuse;
`),n.set(`litUserMainEndVS`,`
vWorkshopLampDiffuse = vec3(0.0);
if (uWorkshopLampBlend > 0.0 && uWorkshopLampReceiver > 0.0) {
    vec3 encoded = textureLod(uWorkshopLampAtlas, vertex_texCoord1, 0.0).rgb;
    vWorkshopLampDiffuse = encoded * encoded * ${8 .toFixed(1)};
}
`),n.set(`clusteredLightPS`,`
uniform float uWorkshopLampReceiver;
uniform float uWorkshopLampBlend;
uniform float uWorkshopLampPulse;
varying vec3 vWorkshopLampDiffuse;
${r.slice(0,a+3)}
    vec3 workshopBaseDiffuse = dDiffuseLight;
    #ifdef LIT_SPECULAR
    vec3 workshopBaseSpecular = dSpecularLight;
    #endif
    float workshopBake = uWorkshopLampReceiver * uWorkshopLampBlend;
    if (workshopBake >= 1.0) {
        dDiffuseLight += vWorkshopLampDiffuse * uWorkshopLampPulse;
        return;
    }
    if (numClusteredLights > 1) {
        ${r.slice(a+3,r.lastIndexOf(`}`)).replace(o,``)}
    }
    if (workshopBake > 0.0) {
        dDiffuseLight = mix(dDiffuseLight, workshopBaseDiffuse + vWorkshopLampDiffuse * uWorkshopLampPulse, workshopBake);
        #ifdef LIT_SPECULAR
        dSpecularLight = mix(dSpecularLight, workshopBaseSpecular, workshopBake);
        #endif
    }
}
`)}function Z(e){D(e,e.diffuseMap.device,O()),e.useMetalness=!1,e.reflectivity=0,e.specular.set(.23,.23,.23),e.glossMap=null,e.gloss=.29;let t=e.getShaderChunks(`glsl`);t.set(`lightSpecularBlinnPS`,`
float getLightSpecular(vec3 h, vec3 reflDir, vec3 worldNormal, vec3 viewDir, vec3 lightDirNorm, float gloss, mat3 tbn) {
    float highlight = max(dot(worldNormal, h), 0.0);
    highlight *= highlight;
    highlight *= highlight;
    return highlight * highlight * 1.25;
}
`),t.set(`fresnelSchlickPS`,`
vec3 getFresnel(float cosTheta, float gloss, vec3 specularity) {
    return specularity;
}
`)}function Le(e){let t=e.getShaderChunks(`glsl`);t.set(`litUserDeclarationVS`,(t.get(`litUserDeclarationVS`)??``)+`
uniform sampler2D uBakedSunVertexMap;
uniform float uBakedSunVertexReceiver;
uniform float uBakedSunVertexBlend;
varying vec2 vBakedSunVertexVisibility;
`),t.set(`litUserMainEndVS`,(t.get(`litUserMainEndVS`)??``)+`
vBakedSunVertexVisibility = vec2(1.0, 0.0);
if (uBakedSunVertexReceiver > 0.0 && uBakedSunVertexBlend > 0.0) {
    vBakedSunVertexVisibility = textureLod(uBakedSunVertexMap, vertex_texCoord1, 0.0).rg;
}
`);let n=e.onUpdateShader;e.onUpdateShader=e=>{let t=n?.(e)??e;return t.forceUv1=!0,t},e.setDefine(`BAKED_SUN_VERTEX`,!0),e.setParameter(`uBakedSunVertexReceiver`,0),e.update()}function Re(e,t=!1){let n=(t,n,r,i,a=0,o=0)=>{let s=q(e[t],e.detail[r],{name:`Lit Shed • ${n}`,tint:i,rotation:a,metalness:o,bumpiness:r===`metal`?.25:.3});return s.reflectivity=r===`metal`?.6:.06,s.specularityFactor=r===`metal`?.85:.3,A(s,r===`timber`?`wood`:r,e[t].device),s.update(),s},r=n(`shedIvory`,`Oatmeal Interior`,`paint`,v?[.95,.85,.65]:t?[1.01,1.01,1.02]:[.98,.96,.9]);v||r.ambient.set(1.06,1.05,1.04),r.update();let i=v?I.timber:t?[.88,.77,.7]:[1.1,.99,.86],a={backwall:r,wood:n(`shedTimber`,`Honey Timber`,`timber`,i,90),counterWood:n(`shedTimber`,`Market Timber`,`timber`,t?[.82,.72,.68]:i,90),trim:n(`shedIvory`,`Ivory Frame`,`paint`,v?I.ivory:[1,.97,.9]),wellTrim:n(`shedIvory`,`Well Shingles and Shoes`,`paint`,v?I.ivory:[1,.97,.9]),boards:n(`shedPaint`,`Barn Red Paint`,`paint`,v?I.barnRed:[1.27,1.12,1.04]),roof:b===`christmas`?n(`shedPaint`,`Cranberry Painted Roof`,`paint`,[1,1,1]):n(`shedMetal`,`Zinc Roof`,`metal`,v?I.plum:[.84,.88,.94],0,.55),endgrain:n(`shedEndgrain`,`Sawn Endgrain`,`timber`,v?I.endgrain:[1,1,.96]),emblem:n(`shedIvory`,`Ivory Emblem`,`paint`,v?I.gold:[1,.97,.9]),hardware:n(`shedMetal`,`Iron Hardware`,`metal`,t?[.89,.59,.29]:I.iron,0,.65)};t&&(r.occludeDirect=!0,a.wood.occludeDirect=!0,a.wood.update());for(let e of R)Z(a[e]);if(v)for(let e of[...L,`wellTrim`,`counterWood`])Ie(a[e]),a[e].update();for(let e of R)Le(a[e]);return a}function ze(e){return v?[m(`Autumn • copper`,[.68,.15,.025],[.12,.018,.045],[.48,.075,.015],[.28,.035,.035]),m(`Autumn • honey`,[.76,.43,.035],[.14,.06,.018],[.56,.26,.02],[.33,.13,.018])].map(t=>{let n=e.clone();return n.name=t.name,_(n,t),n.update(),n}):[]}var Q=`
  void getNormal() {
    vec3 a = dFdx(vPositionW), b = dFdy(vPositionW), n = dVertexNormalW;
    vec3 bx = cross(b, n), by = cross(n, a);
    float det = dot(a, bx);
    vec3 slope = bx * dFdx(yarnHeight) + by * dFdy(yarnHeight);
    dNormalW = normalize(n - slope * sign(det) / max(abs(det), 1.0e-9));
  }`;function Be(e){let t=new T;t.name=`Christmas • knitted sleigh scarf`,t.diffuseMap=e,t.aoVertexColor=!0,t.aoVertexColorChannel=`a`,t.occludeDirect=!0,k(t,`cloth`,e.device),C(t),t.shaderChunksVersion=`2.22`;let n=t.getShaderChunks(`glsl`);return n.set(`diffusePS`,`
    float yarnHeight;
    float border(float d, float center, float halfWidth, float aa) {
      return 1.0 - smoothstep(halfWidth - aa, halfWidth + aa, abs(d - center));
    }
    void getAlbedo() {
      vec2 uv = {STD_DIFFUSE_TEXTURE_UV};
      vec2 metres = uv * vec2(0.39, 2.57);
      float end = min(metres.y, 2.57 - metres.y);
      float aa = max(fwidth(metres.y) * 0.6, 0.001);
      vec3 pine = vec3(0.014, 0.245, 0.109), wine = vec3(0.49, 0.013, 0.039);
      vec3 oatmeal = vec3(0.92, 0.72, 0.46);
      float red = max(border(end, 0.148, 0.095, aa), border(end, 0.67, 0.046, aa));
      vec3 dye = mix(pine, wine, red);
      float selvedge = max(border(end, 0.039, 0.010, aa), border(end, 0.258, 0.009, aa));
      selvedge = max(selvedge, border(end, 0.746, 0.005, aa));
      // Small diamonds are worked in complete stitches in the wide band at each end.
      vec2 stitch = vec2((floor(uv.x * 32.0) + 0.5) / 8.0, floor((end - 0.148) / 0.014 + 0.5));
      float diamond = abs(fract(stitch.x) - 0.5) * 8.0 + abs(stitch.y);
      float motif = (1.0 - smoothstep(2.4, 3.0, diamond)) * border(end, 0.148, 0.065, aa);
      dye = mix(dye, oatmeal, max(selvedge, motif) * (1.0 - smoothstep(0.004, 0.026, aa) * motif));
      float knit = texture2DBias({STD_DIFFUSE_TEXTURE_NAME}, metres * vec2(3.55, -3.55), textureBias).g;
      yarnHeight = (knit - 0.5) * 0.0030;
      dAlbedo = dye * (1.0 + (knit - 0.5) * 0.46);
    }`),n.set(`normalMapPS`,Q),t.update(),t}function Ve(e,n){let r=r=>t(e,`assets/environment/christmas/${r}-pigments.webp`,[`#808080`,`#808080`],{queue:n,srgb:!1,fallbackPixels:[128,128,128,128,128,128,128,128]}),i=r(`spruce-snow`),a=r(`delivery`),o=Array(E.atlasColumns).fill(`#ffffff`);for(let{tile:e,paper:t}of[...Object.values(E.wrappings),E.indexGift])o[e]=t;let s=t(e,`assets/environment/christmas/present-paper.webp`,[o[0],o[1]],{queue:n,srgb:!0,fallbackTiles:[o]}),c=t(e,`assets/environment/christmas/sleigh-wood-detail.webp`,[`#8080ff`,`#8080ff`],{queue:n,srgb:!1,fadeFromRoughness:.5,fallbackPixels:[128,128,255,128,128,128,255,128]}),l=t(e,`assets/environment/christmas/well-ice-detail.webp`,[`#3800df`,`#3800df`],{queue:n,srgb:!1,fallbackPixels:[56,0,223,255,56,0,223,255]});return{maps:{spruceSnow:i.texture,delivery:a.texture,sleighWood:c.texture,wellIce:l.texture,presentPaper:s.texture},destroy:()=>{i.destroy(),a.destroy(),c.destroy(),l.destroy(),s.destroy()}}}var $={spruce:{map:`spruceSnow`,channel:`b`,metres:1.22,strength:.31},snow:{map:`spruceSnow`,channel:`a`,metres:1.63,strength:.15},timber:{map:`delivery`,channel:`r`,metres:2.15,strength:.3},bark:{map:`delivery`,channel:`r`,metres:1.26,strength:.36},wool:{map:`delivery`,channel:`g`,metres:.42,strength:.33},knit:{map:`delivery`,channel:`g`,metres:.38,strength:.26},ribbon:{map:`delivery`,channel:`g`,metres:.19,strength:.16},brass:{map:`delivery`,channel:`a`,metres:.94,strength:.17}};function He(e,t,n,r=$[n].strength){let{map:i,channel:a,metres:o}=$[n];e.diffuseMap=t[i];let s=e.getShaderChunks(`glsl`),c=`
    vec3 strokes = vec3(texture2DBias({STD_DIFFUSE_TEXTURE_NAME}, p.${n===`bark`?`yz`:`zy`}, textureBias).${a},
                        texture2DBias({STD_DIFFUSE_TEXTURE_NAME}, p.xz, textureBias).${a},
                        texture2DBias({STD_DIFFUSE_TEXTURE_NAME}, p.${n===`bark`?`yx`:`xy`}, textureBias).${a});
    float ink = dot(strokes, weight) / max(dot(weight, vec3(1.0)), 0.00001);`;e.shaderChunksVersion=`2.22`,s.set(`litUserDeclarationVS`,(s.get(`litUserDeclarationVS`)??``)+`varying vec3 vPaintPoint;
varying vec3 vPaintNormal;
`),s.set(`litUserMainEndVS`,(s.get(`litUserMainEndVS`)??``)+`
    vPaintPoint = vertex_position.xyz;
    #ifdef NORMALS
      vPaintNormal = vertex_normal;
    #endif
  `),s.set(`diffusePS`,`varying vec3 vPaintPoint;
varying vec3 vPaintNormal;

    uniform vec3 material_diffuse;
    uniform vec2 uChristmasPaint;
    ${n===`knit`?`float yarnHeight = 0.0;`:``}
    void getAlbedo() {
      dAlbedo = material_diffuse;
      #ifdef STD_DIFFUSE_VERTEX
        dAlbedo *= saturate(vVertexColor.{STD_DIFFUSE_VERTEX_CHANNEL});
      #endif
      #ifdef STD_DIFFUSE_TEXTURE
        vec3 p = vPaintPoint * uChristmasPaint.x;
        p.y = -p.y; // Rows of stitches and spruce tips point down the upright faces.
        vec3 weight = vPaintNormal * vPaintNormal;
        weight *= weight;
        weight *= weight;
        ${c}
        dAlbedo *= 1.0 + (ink - 128.0 / 255.0) * (2.0 * uChristmasPaint.y);
        ${n===`knit`?`yarnHeight = (ink - 0.5) * 0.0017;`:``}
      #endif
    }
  `),e.setParameter(`uChristmasPaint`,[1/o,r]),n===`knit`&&s.set(`normalMapPS`,Q),e.update()}function Ue(e,t,n){let r=new Map,i=e=>{t.diffuseMap!==e&&(t.diffuseMap=e,t.update())},a=S(t=>{let a=r.get(t);if(!a){let o=t===`evergreen`;a=_e(e,o?`assets/environment/christmas/sell-pine.ktx2`:xe.cartSign,[`#eddbad`,`#842c27`],{queue:n,fallbackLabel:o?`SELL PINE`:`SELL HAY`,priority:`high`}),r.set(t,a),a.subscribe(e=>{x===t&&i(e)})}i(a.texture)});return()=>{a();for(let e of r.values())e.destroy()}}function We(t,n){let r=t.getShaderChunks(`glsl`),i=r.get(`clusteredLightPS`)??e.get(n,`glsl`).get(`clusteredLightPS`);if(!i?.includes(`falloffAttenuation *= getLightDiffuse(worldNormal, viewDir, lightDirNormW);`))throw Error(`Unsupported brass lighting chunk`);r.set(`clusteredLightPS`,`uniform vec3 uMittenWick;
`+i.replace(j,`
      vec3 wickOffset = light.position - uMittenWick;
      if (dot(wickOffset, wickOffset) < 0.0001) {
          float facing = dot(worldNormal, -lightDirNormW);
          float width = min(0.96, 0.18 / max(length(lightDirW), 0.18));
          float glass = max(0.0, (facing + width) / (1.0 + width));
          float returned = 0.032 + 0.029 * max(-worldNormal.y, 0.0);
          falloffAttenuation *= mix(max(facing, 0.0), glass, 0.55) + returned;
      } else {
          ${j}
      }`)),t.setParameter(`uMittenWick`,[...K(G)])}function Ge(e,t){let n=e(`midnight hat felt`,`cloth`,`ribbon`,.1,`full`);n.useMetalness=!0,n.metalness=0,n.useMetalnessSpecularColor=!0,n.specularityFactor=.23,n.specular.set(.23,.2,.24),n.useSheen=!0,n.sheen.set(.58,.49,.51),n.useSkybox=!1,Object.assign(n,{ambientSH:O()}),n.getShaderChunks(`glsl`).set(`lightSheenPS`,`
    float getLightSpecularSheen(vec3 h, vec3 normal, vec3 viewDir, vec3 lightDir, float gloss) {
        float edge = 1.0 - clamp(dot(normal, viewDir), 0.0, 1.0);
        float edge2 = edge * edge;
        float exposed = smoothstep(0.66, 0.99, vVertexColor.a);
        return 2.45 * edge2 * edge2 * exposed;
    }`);let r=e(`cranberry knitting`,`cloth`,`knit`);r.ambient.set(1.27,1,1.02),r.setDefine(`DIFFUSE_LOCAL_LIGHTS`,!1),r.specular.set(.2,.115,.07),r.gloss=.29,r.getShaderChunks(`glsl`).set(`lightDiffuseLambertPS`,`
    float getLightDiffuse(vec3 normal, vec3 viewDir, vec3 lightDir) {
        float facing = max(0.0, (dot(normal, -lightDir) + 0.15) / 1.15);
        return facing * (0.78 + 0.22 * facing);
    }`);let i=e(`coal pebbles`,`stone`,void 0,void 0,`full`);i.specular.set(.25,.24,.24),i.gloss=.43,i.reflectivity=.12;let a=e(`carrot skin`,`paint`);a.specular.set(.11,.062,.026),a.gloss=.34,a.reflectivity=.015;let o=e(`cherry-red enamel`,`paint`);o.ambient.set(1.19,1,.95),o.diffuse.set(1.07,1,1),o.specular.set(.5,.28,.18),o.gloss=.43,o.clearCoat=.15,o.clearCoatGloss=.45,o.reflectivity=.055;let s=e(`gold satin hatband`,`cloth`,`ribbon`,.085,`full`);s.ambient.set(1.48,1.24,1.01),s.diffuse.set(1.145,1.1,1.07),s.specular.set(.43,.28,.12),s.gloss=.49,s.reflectivity=.067;let c=e(`burnished lantern gold`,`metal`,`brass`,.12);c.ambient.set(1.36,1.19,.9),c.diffuse.set(1.01,1.1,.98),c.specular.set(.74,.38,.12),c.gloss=.62,c.reflectivity=.16,We(c,t);for(let e of[r,i,n])e.aoVertexColor=!0,e.aoVertexColorChannel=`a`,e.occludeDirect=!0;let l={hatFelt:n,snowmanWool:r,buttonCoal:i,carrotSkin:a,redEnamel:o,goldRibbon:s,lanternGold:c};for(let e of Object.values(l))Object.assign(e,{vertexColorGamma:!0}),e.update();return l}function Ke(t,n,r){let i=(e,r,i,a,o=`matte`)=>{let s=new T;return s.name=`Christmas • `+e,s.diffuseVertexColor=!0,k(s,r,t,o),i&&He(s,n,i,a),C(s),s},a={joinery:fe(r,n.sleighWood),masonry:i(`brick and mortar`,`stone`),ice:i(`frozen well water`,`water`),frost:i(`frosted well ice`,`water`),snow:i(`fresh snow`,`stone`,`snow`),roofSnow:i(`settled roof snow`,`stone`,`snow`),packedSnow:i(`hand-packed snow`,`stone`,`snow`,.043),...Ge(i,t),foliage:i(`evergreen needles`,`foliage`,`spruce`),wood:i(`painted timber`,`paint`,`timber`),fabric:i(`winter wool`,`cloth`,`wool`),bark:i(`fir bark`,`wood`,`bark`),ribbon:i(`fine cloth`,`cloth`,`ribbon`),paper:i(`printed gift wrap`,`cloth`),metal:i(`brushed brass`,`metal`,`brass`),sleighLacquer:le(r,n.sleighWood),sleighBrass:i(`satin sleigh brass`,`metal`,`brass`,.14),scarf:Be(n.delivery),paint:i(`candy enamel`,`paint`),bulbs:i(`colored glass bulbs`,`paint`),window:i(`lit window glass`,`paint`),gem:ce(`Christmas • cut display stones`),pinecone:i(`pinecone scales`,`wood`)};a.paper.diffuseVertexColor=!1,a.paper.diffuseMap=n.presentPaper,a.paper.update(),a.sleighBrass.diffuse.set(.98,.86,.56),a.sleighBrass.specular.set(.79,.59,.27),a.sleighBrass.specularityFactor=.78,a.sleighBrass.reflectivity=.22,a.sleighBrass.gloss=.69,a.sleighBrass.update(),oe(a.ice,n.wellIce),P(a.frost,t),a.gem.gloss=.74,a.gem.specular.set(.34,.62,.73),a.gem.update(),a.roofSnow.setParameter(`uChristmasPaint`,[1/1.82,.077]),de(a.roofSnow),N(a.packedSnow,t),a.packedSnow.setParameter(`uChristmasPaint`,[1/.66,.043]);for(let e of[a.snow,a.packedSnow,a.ice,a.frost])e.ambientSH=h;for(let e of[a.snow,a.packedSnow,a.ice,a.frost,a.fabric])e.aoVertexColor=!0,e.aoVertexColorChannel=`a`,e.update();a.bulbs.diffuse.set(.43,.43,.43),a.bulbs.emissive.set(.83,.83,.83),a.bulbs.emissiveVertexColor=!0,a.bulbs.shaderChunksVersion=`2.22`;let o=e.get(t,`glsl`).get(`emissivePS`);return a.bulbs.getShaderChunks(`glsl`).set(`emissivePS`,W+o.replace(`void getEmission()`,`void getFilamentEmission()`)+`
    void getEmission() {
      getFilamentEmission();
      #ifdef STD_EMISSIVE_VERTEX
        dEmission *= christmasBulbBrightness(vVertexColor.a);
      #endif
    }`),a.bulbs.update(),a.window.diffuse.set(.3,.3,.3),a.window.emissive.set(.95,.95,.95),a.window.emissiveVertexColor=!0,a.window.shaderChunksVersion=`2.22`,a.window.getShaderChunks(`glsl`).set(`emissivePS`,o.replace(`void getEmission()`,`void getGlassEmission()`)+`
    void getEmission() {
        getGlassEmission();
        #if defined(STD_EMISSIVE_VERTEX) && defined(LIT_NEEDS_NORMAL)
            float front = smoothstep(0.04, 0.92, dot(dVertexNormalW, dViewDirW));
            vec3 amber = mix(vec3(0.82, 0.53, 0.33), vec3(1.09, 1.10, 1.12), front);
            dEmission *= mix(amber, vec3(1.0), vVertexColor.a);
        #endif
    }`),a.window.update(),{...a,pendantGlass:U(t,a.bulbs),carriageGlass:U(t,a.bulbs,n.delivery)}}function qe(e,t,n,r,i,a){let o=ye(e,t),s=b===`christmas`?Ve(e.graphicsDevice,a):void 0,{createGradient:c,createSurfaceMaterial:l}=o,u=i??be(e,t,n,r),d=F([.3,.235,.105],.3),f=Se(r,`grass`);o.own(f);let m=l(Y.treeFoliage,r.treeFoliage,J.treeFoliage,{response:`foliage`}),h={...u,tool:Oe(r.toolAtlas),backpack:ke(r.backpackAtlas),drone:z(e.graphicsDevice),vacuum:Ae(r.vacuumAtlas),bomb:De(r.bombAtlas),stumpEndgrain:V(r.stumpEndgrain),diamondWell:H(r.diamondWellAtlas),hayCart:Fe(r,s?.maps),workshop:Re(r,!!s),christmas:s?Ke(e.graphicsDevice,s.maps,r.cartWood):void 0,accent:c(Y.accent),basketWood:c(Y.basketWood),dockWood:l(Y.dockWood,r.wood,J.dockWood),dockWoodAlternate:l(Y.dockWoodAlternate,r.wood,J.dockWoodAlternate),groundSurface:l(Y.ground,r.grass,J.islandGround,{colorZones:p,side:{averageColor:Ce.dirt,colorScale:1.3,texture:r.dirt}}),hayLight:c(Y.hayLight),movingSupport:c(Y.movingSupport),meadowDistantSurface:u.groundTerrainSurface,meadowGrassSurface:f,meadowGrass:c(Y.meadowGrass),meadowGroundingShadow:d,obstacle:c(Y.obstacle),outerFoliage:l(Y.outerFoliage,r.treeFoliage,J.outerFoliage,{vertexColorBlend:[.055,.1,.035],response:`foliage`}),treeBark:l(Y.treeBark,r.treeBark,J.treeBark),treeDistantBark:l(Y.treeDistantBark,r.treeBark,J.distantTreeBark),treeDistantFoliage:l(Y.treeDistantFoliage,r.treeFoliage,J.distantTreeFoliage,{response:`foliage`}),treeFoliage:m,treeFoliageAccents:ze(m).map(o.own)};s&&pe(h,e.graphicsDevice);let g=s?Ue(e,h.hayCart.sign,a):void 0,_=me(h);s&&ve(_,e.graphicsDevice);let v=r.onTextureReplaced((e,t)=>{for(let n of _)he(n,e,t)});return[h.tool,h.backpack,...Object.values(h.drone),...Object.values(h.vacuum),...Object.values(h.bomb),h.stumpEndgrain,h.diamondWell,...Object.values(h.hayCart),...Object.values(h.workshop),...Object.values(h.christmas??{}),h.meadowGroundingShadow].forEach(o.own),{...h,yardSurfacePalette:ae(h),destroy:()=>{g?.(),v(),o.destroy(),s?.destroy(),i||u.destroy()}}}export{qe as createGameMaterials};