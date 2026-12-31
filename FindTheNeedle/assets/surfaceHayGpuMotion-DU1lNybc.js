import{c as e}from"./geometry-BILyOggq.js";import{c as t,ct as n,ft as r,t as i}from"./entity-B4pEu65v.js";import{t as a}from"./mesh-uFhz1W-2.js";import{_ as o,b as s}from"./string-ids-yw7oSRUO.js";import{t as c}from"./mesh-instance-CWFQFHZJ.js";import{A as l,At as u,D as d,G as f,P as p,St as m,T as h,_t as g,at as _,dt as v,et as y,jt as b,pt as x,xt as ee,yt as te}from"./christmasHarvestPigment-GZL49UiB.js";import{Cn as ne,in as S,rn as re,tn as C}from"./index-aqVTIoZ0.js";import{g as ie,h as ae,u as w,x as T}from"./christmasLightLayout-DHopPl-R.js";import{r as E}from"./christmasCoachLights-BkdVmxZT.js";var D=`uYardSurfaceArrival`;function O(e){return e.diffuseMap??e.getParameter(`uGradientTexture`)?.data}function oe(e){let t=e.workshop,n=e.hayCart,i=(e,t)=>{let n=new r().fromString(t).linear(),i=e.diffuse.clone().linear();return[e,[n.r*i.r,n.g*i.g,n.b*i.b]]},a=new Map([i(t.boards,`#b54831`),i(t.backwall,`#eee3ca`),i(t.roof,`#b9b9af`),i(t.wood,`#c6a573`),i(t.trim,`#eee3ca`),i(t.endgrain,`#b8854b`),i(t.emblem,`#eee3ca`),i(t.hardware,`#b9b9af`),i(n.deck,`#bc8849`),i(n.paint,`#ae3a25`),i(n.wood,`#c6a573`),i(n.sign,`#e9d4a7`),i(n.iron,`#b9b9af`),i(n.cream,`#eee3ca`)]);for(let t of[e.dockWood,e.dockWoodAlternate,e.treeBark,e.treeFoliage,e.treeDistantBark,e.treeDistantFoliage,e.outerFoliage,e.meadowRockSurface,...e.treeFoliageAccents??[]]){let e=t.getParameter(`uGradientPalette[0]`)?.data;if(e&&O(t)){let n=t=>e[t]*.55+e[t+6]*.45;a.set(t,[n(0),n(1),n(2)])}}for(let t of Object.values(e.christmas??{})){if(!O(t)||t.emissiveVertexColor)continue;let n=t.diffuse.clone().linear();t===e.christmas?.paper?a.set(...i(t,ne.indexGift.paper)):t===e.christmas?.scarf?a.set(t,[.014,.245,.109]):a.set(t,[n.r,n.g,n.b]),t.diffuseVertexColor&&k.add(t)}for(let e of a.keys()){let t=O(e);t&&!e.transparent&&e.alphaTest<=0&&!e.opacityMap?j(e,t):a.delete(e)}return a}var k=new WeakSet,se=e=>k.has(e),A=new WeakSet;function j(e,n){if(A.has(e))return;let r=e.getShaderChunks(`glsl`),i=r.get(`diffusePS`)??t.get(n.device,`glsl`).get(`diffusePS`);r.set(`diffusePS`,i.replace(`void getAlbedo()`,`void getDetailedYardAlbedo()`)+`
    uniform vec4 ${D};
    void getAlbedo() {
      getDetailedYardAlbedo();
      vec3 opening = ${D}.rgb;
      ${k.has(e)?`#ifdef STD_DIFFUSE_VERTEX
        opening *= saturate(vVertexColor.{STD_DIFFUSE_VERTEX_CHANNEL});
      #endif`:``}
      dAlbedo = mix(opening, dAlbedo, ${D}.a);
    }
  `),e.shaderChunksVersion=`2.22`,e.setParameter(D,[0,0,0,1]),e.update(),A.add(e)}var M=new WeakMap;function N(e,t){M.set(e,t===`surface`?1:2)}function ce(e){let t=e.scene.layers.getLayerById(0);if(!t)return;let n={mode:t.opaqueSortMode,calculate:t.customCalculateSortValues,compare:t.customSortCallback},r=new WeakMap;t.opaqueSortMode=5,t.customCalculateSortValues=(e,t,n,i)=>{for(let a=0;a<t;a++){let t=e[a],{center:o,halfExtents:s}=t.aabb,c=(o.x-n.x)*i.x+(o.y-n.y)*i.y+(o.z-n.z)*i.z-Math.abs(i.x)*s.x-Math.abs(i.y)*s.y-Math.abs(i.z)*s.z;r.set(t,Math.floor(Math.max(0,c)/2))}},t.customSortCallback=(e,t)=>(M.get(e)??0)-(M.get(t)??0)||(r.get(e)??0)-(r.get(t)??0)||e.material.id-t.material.id||e.mesh.id-t.mesh.id,e.once(`destroy`,()=>{t.opaqueSortMode=n.mode,t.customCalculateSortValues=n.calculate,t.customSortCallback=n.compare})}var le=`
#include "transformCoreVS"
attribute vec2 vertex_texCoord0;
uniform float uHorizonV;
uniform float uYawOffset;
uniform mat4 uSkyRotation;
varying vec2 vSkyUv;
void main(void) {
  vec3 localPosition = getLocalPosition(vertex_position.xyz);
  mat4 modelMatrix = getModelMatrix();
  // SphereGeometry starts at -Z and runs toward +X. Its U runs in reverse.
  // The original atan(z, x) lookup starts that meridian at U = 0.25.
  float longitude = 1.25 - vertex_texCoord0.x + uYawOffset;
  float latitude = vertex_texCoord0.y;
  float upperV = 2.0 * uHorizonV * latitude;
  float lowerV = uHorizonV + (1.0 - uHorizonV) * (2.0 * latitude - 1.0);
  vSkyUv = vec2(longitude, mix(upperV, lowerV, step(0.5, latitude)));
  gl_Position = matrix_viewProjection * modelMatrix * uSkyRotation * vec4(localPosition, 1.0);
  gl_Position.z = gl_Position.w * 0.999999;
}`,ue=`
#include "gammaPS"
uniform sampler2D uSkyTexture;
uniform vec3 uTint;
varying vec2 vSkyUv;
void main(void) {
  vec3 finalColor = gammaCorrectInput(texture2D(
    uSkyTexture,
    vec2(fract(vSkyUv.x), vSkyUv.y)
  ).rgb) * uTint;
  gl_FragColor = vec4(gammaCorrectOutput(clamp(finalColor, 0.0, 1.0)), 1.0);
}`;function de(e,t){let r=new b({attributes:{vertex_position:o,vertex_texCoord0:s},fragmentGLSL:ue,uniqueName:`ImageSky`,vertexGLSL:le});return r.name=e.name,r.cull=2,r.depthFunc=3,r.depthTest=!0,r.depthWrite=!1,r.setParameter(`uHorizonV`,e.horizonV),r.setParameter(`uSkyTexture`,t),r.setParameter(`uTint`,[...e.tint]),r.setParameter(`uYawOffset`,e.yawOffset),r.setParameter(`uSkyRotation`,new n().setFromEulerAngles(...e.rotation??[0,0,0]).data),r.update(),r}function P(e,t,n,r){let o=a.fromGeometry(e.graphicsDevice,new u({latitudeBands:32,longitudeBands:64})),s=new i(t);s.setLocalScale(n,n,n),s.addComponent(`render`,{castShadows:!1,meshInstances:[new c(o,r)],receiveShadows:!1});for(let e of s.render.meshInstances)N(e,`background`);return s}var F={yard:[.79,.81,.92],mainland:[.18,.23,.41],distant:[.09,.135,.27],soil:[.48,.46,.66],stump:[.51,.46,.57]},I=`falloffAttenuation *= getLightDiffuse(worldNormal, viewDir, lightDirNormW);`;function L(e,n,r){let i=t.get(n,`glsl`).get(`endPS`),a=`gl_FragColor.rgb += litArgs_emission;`;if(!i?.includes(a))throw Error(`Unsupported snow lighting output`);e.getShaderChunks(`glsl`).set(`endPS`,i.replace(a,`
    if (${r} > 0.0) {
        float peak = max(max(gl_FragColor.r, gl_FragColor.g), gl_FragColor.b);
        float excess = max(0.0, peak - 0.80);
        float compressed = 0.80 + excess / (1.0 + 5.0 * excess);
        gl_FragColor.rgb *= mix(1.0, min(1.0, compressed / max(peak, 0.001)), ${r});
    }
    ${a}`))}function R(e,n){let r=e.getShaderChunks(`glsl`);r.set(`lightDiffuseLambertPS`,`
    float getLightDiffuse(vec3 normal, vec3 viewDir, vec3 lightDir) {
        float facing = max(0.0, (dot(normal, -lightDir) + 0.66) / 1.66);
        return facing * (0.78 + 0.22 * facing);
    }`);let i=r.get(`clusteredLightPS`)??t.get(n,`glsl`).get(`clusteredLightPS`);if(!i?.includes(`falloffAttenuation *= getLightDiffuse(worldNormal, viewDir, lightDirNormW);`))throw Error(`Unsupported packed snow lighting chunk`);r.set(`clusteredLightPS`,i.replace(I,`
      float litSide = max(dot(worldNormal, -lightDirNormW), 0.0);
      float scatter = getLightDiffuse(worldNormal, viewDir, lightDirNormW);
      falloffAttenuation *= 1.75 * litSide * litSide + 0.24 * scatter;`)),e.occludeDirect=!0,e.ambient.set(1.11,1.12,1.18),L(e,n,`1.0`)}function z(e,n){let r=t.get(n,`glsl`).get(`clusteredLightPS`);if(!r?.includes(`falloffAttenuation *= getLightDiffuse(worldNormal, viewDir, lightDirNormW);`))throw Error(`Unsupported snow ground lighting chunk`);e.setParameter(`uParcelLanternPosition`,[...ae()]);let i=ie();e.setParameter(`uParcelSackCenter`,[i.x,i.z]),e.setParameter(`uMittenWick`,[...T(w)]);let[a,,o]=T([w[0]+.12,0,w[2]-1.03]);e.setParameter(`uMittenSpillCenter`,[a,o]);let s=e.getShaderChunks(`glsl`),c=t.get(n,`glsl`).get(`ambientPS`);s.set(`ambientPS`,c.replace(`void addAmbient(`,`void addOpenSky(`)+`
    void addAmbient(vec3 n) {
        vec3 before = dDiffuseLight;
        addOpenSky(n);
        vec2 edge = abs(vPositionW.xz) - uFenceExtent;
        float distanceToFence = length(max(edge, 0.0)) - min(0.0, max(edge.x, edge.y));
        float exposure = mix(0.49, 1.0, smoothstep(0.05, 2.15, distanceToFence));
        dDiffuseLight = mix(before, dDiffuseLight, exposure);
    }`),s.set(`litUserDeclarationPS`,(s.get(`litUserDeclarationPS`)??``)+`
float mittenSpillWeight = 0.0;`),L(e,n,`mittenSpillWeight`);let l=`
    ${E}
    uniform vec3 uParcelLanternPosition;
    uniform vec2 uParcelSackCenter;
    uniform vec3 uMittenWick;
    uniform vec2 uMittenSpillCenter;
    bool sameSnowLamp(vec3 a, vec3 b) {
        vec3 delta = a - b;
        return dot(delta, delta) < 0.0001;
    }
    float parcelLampVisibility(vec2 lampToSnow) {
        // The low wick grazes the filled part of the sack on its way to the snow.
        vec2 lampToSack = uParcelSackCenter - uParcelLanternPosition.xz;
        float along = clamp(dot(lampToSack, lampToSnow) / max(dot(lampToSnow, lampToSnow), 0.0001), 0.0, 1.0);
        float clearance = length(lampToSack - along * lampToSnow);
        return mix(0.18, 1.0, smoothstep(0.37, 0.65, clearance));
    }`;s.set(`clusteredLightPS`,l+r.replace(I,`
    float snowRadiusSq = dot(lightDirW.xz, lightDirW.xz) / (light.range * light.range);
    float lowLantern = 1.0 - smoothstep(0.55, 3.3, abs(lightDirW.y));
    float facing = getLightDiffuse(worldNormal, viewDir, lightDirNormW);
    float pool = mix(0.82, 1.55, lowLantern) * mix(0.45, 1.0, falloffAttenuation)
        * (1.0 - smoothstep(0.028, 0.63, snowRadiusSq)) * facing;
    bool parcelLamp = sameSnowLamp(light.position, uParcelLanternPosition);
    if (sameSnowLamp(light.position, uMittenWick)) {
        // The brass base screens the downward ray. The glass lights one soft patch beyond the mitten.
        vec2 delta = vPositionW.xz - uMittenSpillCenter;
        float spill = exp2(-2.60 * dot(delta, delta));
        float scatter = mix(facing, max(worldNormal.y, 0.0), 0.64);
        pool = 0.030 * facing + 1.36 * scatter * spill;
        mittenSpillWeight = smoothstep(0.012, 0.35, spill);
        light.color *= vec3(1.0, 0.87, 0.26);
    } else if (parcelLamp ||
        (uCoachLamp0.w > 0.0 && sameSnowLamp(light.position, uCoachLamp0.xyz)) ||
        (uCoachLamp1.w > 0.0 && sameSnowLamp(light.position, uCoachLamp1.xyz))) {
        // Powder scatters grazing lantern light across its upward-facing surface.
        float scatter = mix(facing, max(worldNormal.y, 0.0), 0.72);
        float spread = exp2(-(parcelLamp ? 12.0 : 5.5) * snowRadiusSq) * (1.0 - smoothstep(0.26, 0.86, snowRadiusSq));
        pool = 0.68 * pool + (parcelLamp ? 0.49 : 0.39) * scatter * spread;
        float amberGreen = 0.78;
        if (parcelLamp) {
            float core = exp2(-108.0 * snowRadiusSq);
            pool = (pool + 0.32 * core * facing) * parcelLampVisibility(lightDirW.xz);
            amberGreen += 0.32 * core;
        }
        light.color *= vec3(1.0, amberGreen, 0.12);
    } else if (light.color.r > 1.15 * light.color.g && light.color.g > 1.3 * light.color.b) {
        light.color *= vec3(1.0, 0.92, 0.56);
    }
    falloffAttenuation *= pool;`))}function B(e){e.occludeDirect=!0;let t=e.getShaderChunks(`glsl`);t.set(`litUserDeclarationVS`,(t.get(`litUserDeclarationVS`)??``)+`
varying vec3 vWellStonePosition;`),t.set(`litUserMainEndVS`,(t.get(`litUserMainEndVS`)??``)+`
vWellStonePosition = vertex_position.xyz;`),t.set(`diffusePS`,`
    varying vec3 vWellStonePosition;
    void getAlbedo() {
      dAlbedo = vVertexColor.rgb;
      #ifdef STD_DIFFUSE_TEXTURE
        vec3 stone = {STD_DIFFUSE_TEXTURE_DECODE}(texture2DBias({STD_DIFFUSE_TEXTURE_NAME}, {STD_DIFFUSE_TEXTURE_UV}, textureBias)).rgb;
        float grain = dot(stone, vec3(0.2126, 0.7152, 0.0722));
        dAlbedo *= 1.0 + clamp((grain - 0.69) * 2.45, -0.23, 0.21);
      #endif
      float bore = 1.0 - smoothstep(0.92, 1.03, length(vWellStonePosition.xz));
      float depth = 1.0 - smoothstep(0.28, 0.90, vWellStonePosition.y);
      dAlbedo *= mix(vec3(1.0), vec3(0.39, 0.55, 0.76), bore * depth);
    }
  `)}function V(e,n){e.diffuseMap=n,e.glossMap=n,e.glossMapChannel=`b`,e.gloss=.79,e.specular.set(.29,.39,.52),e.specularityFactor=.46,e.reflectivity=.16,e.occludeDirect=!0,e.shaderChunksVersion=`2.22`;let r=e.getShaderChunks(`glsl`),i=t.get(n.device,`glsl`).get(`ambientPS`);r.set(`ambientPS`,i.replace(`void addAmbient(`,`void addSharedSky(`)+`
    void addAmbient(vec3 n) {
      vec3 before = dDiffuseLight;
      addSharedSky(n);
      dDiffuseLight += (dDiffuseLight - before) * vec3(0.05, 0.38, 1.35);
    }`),r.set(`diffusePS`,`
    void getAlbedo() {
      dAlbedo = vVertexColor.rgb;
      #ifdef STD_DIFFUSE_TEXTURE
        vec2 ice = texture2DBias({STD_DIFFUSE_TEXTURE_NAME}, {STD_DIFFUSE_TEXTURE_UV}, textureBias).rg;
        dAlbedo = mix(dAlbedo, vec3(0.255, 0.60, 0.99), ice.r * 0.87);
        dAlbedo = mix(dAlbedo, vec3(0.52, 0.80, 1.0), ice.g * 0.86);
      #endif
    }`)}function H(e,n){let r=t.get(n,`glsl`),i=e.getShaderChunks(`glsl`);e.shaderChunksVersion=`2.22`,i.set(`lightDiffuseLambertPS`,`
    float getLightDiffuse(vec3 normal, vec3 viewDir, vec3 lightDir) {
      float facing = dot(normal, -lightDir);
      return max(0.0, (facing + 0.36) / 1.36) + 0.18 * max(-facing, 0.0);
    }`),i.set(`diffusePS`,r.get(`diffusePS`).replace(`void getAlbedo()`,`void getIcePigment()`)+`
    void getAlbedo() {
      getIcePigment();
      #ifdef LIT_NEEDS_NORMAL
        float facing = abs(dot(normalize(vNormalW), normalize(view_position - vPositionW)));
        float edge = 1.0 - smoothstep(0.08, 0.60, facing);
        dAlbedo = mix(dAlbedo, vec3(0.72, 0.94, 1.0), edge * 0.81);
      #endif
    }`),e.specular.set(.3,.41,.51),e.gloss=.64,e.reflectivity=.16,e.occludeDirect=!0}function fe(e,t){let n=e.getShaderChunks(`glsl`),r=n.get(`diffusePS`);n.set(`diffusePS`,r.replace(`void getAlbedo()`,`void getSummerAlbedo()`)+`
    void getAlbedo() {
      getSummerAlbedo();
      vec2 p = vPositionW.xz;
      float drift = sin(p.x * 2.3 + p.y) * 0.09 + sin(p.y * 3.2 - p.x) * 0.05;
      float cover = smoothstep(${t?`0.32, 0.64`:`0.76, 0.98`}, normalize(vNormalW).y + drift);
      ${t?`vec3 base = dAlbedo * vec3(0.36, 0.81, 0.77);`:`
      // Scattered pale mineral seams show through the slate between pockets of snow.
      float bedding = vPositionW.y * 8.0 + dot(p, vec2(1.7,-0.83)) + 0.76 * sin(p.x * 2.75 + p.y);
      float seam = (1.0 - smoothstep(0.06, 0.25, abs(sin(bedding)))) * smoothstep(-0.2, 0.85, sin(p.y * 4.0 - p.x));
      vec3 base = dAlbedo * vec3(0.68, 0.77, 0.91) + vec3(0.105, 0.108, 0.125);
      base += vec3(0.088, 0.087, 0.079) * seam;`}
      dAlbedo = mix(base, vec3(0.80, 0.81, 0.99) * (1.0 + drift * 0.14), cover);
    }
  `),e.update()}var U=.36,pe=`
uniform float uReindeerHay;
float pineNeedleSlope(float halfWidth) {
    return halfWidth * ${U} * (1.0 - uReindeerHay);
}
// Limit the slope when looking down the tip so the three-face mesh still covers the full silhouette.
vec2 visiblePileNeedleSlope(vec3 localEye, float halfWidth) {
    return min(vec2(pineNeedleSlope(halfWidth)), (abs(localEye.xz) + halfWidth) / max(localEye.y, 0.001));
}
// The length axis is Z, centered at zero. End caps share the same corners as the sloping sides.
void taperPineNeedle(inout vec3 p, inout vec3 n, vec2 slope) {
    p.xy -= sign(p.xy) * p.z * slope;
    n.z += dot(abs(n.xy), slope);
}
`,W=new Map;function me(e){return e===`halloween`?1:e===`christmas`?.78:0}function he(){let e=W.get(g);if(e)return e;let t={ambientStrength:.68,edgeDarkening:.035,edgeWidth:.07,endDarkening:.06,pileHeight:C,pileOcclusionStrength:.32,pileProfileExponent:re,pileRadius:S,shadowTint:[.9,.86,.74],sunDirection:f().direction,sunStrength:.68,sunTint:[1.08,1,.85],textureContrast:.92,textureDensity:1.1,textureValueCenter:.81,...m?{ambientStrength:.5,sunStrength:.34,shadowTint:[1,.82,.64],sunTint:[1.05,.95,.84],sunDirection:te.direction,textureContrast:1.18,textureValueCenter:.82,edgeDarkening:.085,endDarkening:.11,pileOcclusionStrength:.25}:g===`christmas`?{ambientStrength:.39,sunStrength:.32,shadowTint:[.84,.82,.88],sunTint:[.86,.9,.98],edgeDarkening:.075,endDarkening:.086,pileOcclusionStrength:.34}:{}};return W.set(g,t),t}var G={position:[y.pile[0],y.pile[1]+C+3.2,y.pile[2]],range:8.5,strength:.42},ge=`
vec3 halloweenHayFillLight(vec3 position, vec3 normal) {
    vec3 origin = vec3(${G.position.map(e=>e.toFixed(4)).join(`, `)});
    vec3 delta = origin - position;
    float horizontalDistance = length(delta.xz);
    float footprint = 1.0 - smoothstep(${(S*.75).toFixed(2)}, ${(S+1.2).toFixed(2)}, horizontalDistance);
    if (footprint <= 0.0) return vec3(0.0);
    float distanceToLight = length(delta);
    float falloff = max(0.0, 1.0 - distanceToLight / ${G.range.toFixed(2)});
    float facing = clamp((dot(normal, delta / max(distanceToLight, 0.001)) + 0.35) / 1.35, 0.0, 1.0);
    return vec3(1.0, 0.90, 0.74) * ${G.strength.toFixed(2)}
        * footprint * falloff * falloff * (0.40 + 0.60 * facing);
}
`,K=(e,t)=>Number(e.toFixed(t)),q=G.position.map(e=>K(e,4)),_e=K(S*.75,2),ve=K(S+1.2,2),J=K(Math.cos(_.yaw*Math.PI/180),4),Y=K(Math.sin(_.yaw*Math.PI/180),4),X=_.position.map(e=>K(e,4)),Z=[...h,...d,...l].map((e,t)=>({id:t,point:e.point.map(e=>K(e,4)),range:K(e.range,2),strength:K(e.strength,2),color:t<h.length?[1,.8,.53]:t<h.length+d.length?[1,.53,.2]:[1,.8,.56]})),ye=Math.ceil((3+Z.length)/4);function Q(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function be(e,t,n,r){let i=Z[n],a=i.point[0]-e.x,o=i.point[1]-e.y,s=i.point[2]-e.z,c=a*a+o*o+s*s;if(c>=i.range*i.range)return 0;let l=Math.sqrt(c),u=1-l/i.range,f=(t.x*a+t.y*o+t.z*s)/Math.max(l,.001),{lampScatter:p,lampWrap:m}=ee,g=r?p+(1-p)*Math.max(0,Math.min(1,(f+m)/(1+m))):.06+.94*Math.max(0,f),_=n>=h.length+d.length?Se(e):1;return i.strength*u*u*g*_}function xe(e,t){let n=q[0]-e.x,r=q[1]-e.y,i=q[2]-e.z,a=1-Q(_e,ve,Math.hypot(n,i));if(a<=0)return 0;let o=Math.hypot(n,r,i),s=Math.max(0,1-o/G.range),c=Math.max(0,Math.min(1,((t.x*n+t.y*r+t.z*i)/Math.max(o,.001)+.35)/1.35));return G.strength*a*s*s*(.4+.6*c)}function Se(e){let t=e.x-X[0],n=e.z-X[2],r=t*J-n*Y,i=t*Y+n*J,a=e.y-X[1],o=1-Q(K(v.width/2-.16,2),K(v.width/2+.08,2),Math.abs(r-v.centerX)),s=Q(K(-v.depth/2-.08,2),K(-v.depth/2+.16,2),i),c=1-Q(2.15,4.5,i);if(o*s*c<.001)return 0;let l=Math.abs(r-x.ridgeX)/(K(v.width/2+x.overhang,2)-(r<x.ridgeX?-1:1)*K(x.ridgeX-v.centerX,2)),u=i/x.halfDepth,d=K(v.wallHeight,2)+K(x.rise,2)*(1-l)-Math.sin(l*3.141593)*.11+.14*(1-u*u);return o*s*c*(1-Q(d-.14,d+.02,a))}function Ce(e){let t=[`${e}0.rgb`];for(let n of Z){let r=n.id+3;t.push(`vec3(${n.color.map(e=>e.toFixed(2)).join(`, `)}) * ${e}${Math.floor(r/4)}.${`xyzw`[r%4]} * ${p(n.id)}`)}return t.join(`
        + `)}function $(e,t,n,r,i=1,a){if(!(!e.graphicsDevice.isWebGL2||typeof location<`u`&&new URLSearchParams(location.search).get(`hayMotion`)===`cpu`))try{return we(e,t,n,r,i,a)}catch(e){console.warn(`Hay motion texture unavailable; using CPU interpolation.`,e);return}}function we(t,n,r,i,a,o){let s=a===3?6:3,c=Math.min(768,Math.floor(t.graphicsDevice.maxTextureSize/s)*s),l=Math.ceil(r*s/c);if(l>t.graphicsDevice.maxTextureSize)throw Error(`Hay motion texture exceeds device limits`);let u=new e(t.graphicsDevice,{name:`Hay trajectories`,width:c,height:l,format:14,mipmaps:!1,minFilter:0,magFilter:0,addressU:1,addressV:1}),d=u.lock();u.unlock();let f={failed:!1,rows:new Set};for(let e of i)e.meshInstance.setParameter(`uHayMotion`,a),e.meshInstance.setParameter(`uHayMotionTexture`,u),e.meshInstance.setParameter(`uHayMotionWidth`,c);return{get enabled(){return!f.failed},write:e=>{let t=n.state,r=o?.[e]??e,i=r*s*4,a=e*3,l=t.from,u=t.to,p=t.velocity;if(d[i]=l[a],d[i+1]=l[a+1],d[i+2]=l[a+2],d[i+3]=t.starts[e]%64,d[i+4]=u[a],d[i+5]=u[a+1],d[i+6]=u[a+2],d[i+7]=t.active.has(e)?t.durations[e]:0,d[i+8]=p[a],d[i+9]=p[a+1],d[i+10]=p[a+2],s===6&&t.rotation)for(let n=0;n<4;n++)d[i+12+n]=t.rotation.from[e*4+n],d[i+16+n]=t.rotation.to[e*4+n],d[i+20+n]=t.rotation.velocity[e*4+n];f.rows.add(Math.floor(r*s/c))},flush:()=>{if(!f.failed){for(let e of i)e.meshInstance.setParameter(`uHayMotionTime`,n.state.time%64);try{Te(u,d,f.rows),f.rows.clear()}catch(e){f.failed=!0;for(let e of i)e.meshInstance.setParameter(`uHayMotion`,0);console.warn(`Hay motion upload failed; using CPU interpolation.`,e)}}},destroy:()=>u.destroy()}}function Te(e,t,n){if(!n.size)return;let r=e.device,i=r.gl;r.setTexture(e,0),r.activeTexture(0),r.setUnpackFlipY(!1),r.setUnpackPremultiplyAlpha(!1);let a=[...n].sort((e,t)=>e-t);for(let n=0;n<a.length;){let r=a[n++],o=r+1;for(;a[n]===o;)n++,o++;i.texSubImage2D(i.TEXTURE_2D,0,0,r,e.width,o-r,i.RGBA,i.FLOAT,t.subarray(r*e.width*4,o*e.width*4))}}function Ee(e,t,n){let r=e.state;if(!r.active.has(t))return;let i=n.halfExtents.length(),a=[0,1,2].map(e=>Math.min(r.from[t*3+e],r.to[t*3+e])-i),o=[0,1,2].map(e=>Math.max(r.from[t*3+e],r.to[t*3+e])+i);n.center.set((a[0]+o[0])/2,(a[1]+o[1])/2,(a[2]+o[2])/2),n.halfExtents.set((o[0]-a[0])/2,(o[1]-a[1])/2,(o[2]-a[2])/2)}var De=`
uniform float uHayMotion;
uniform float uHayMotionTime;
uniform highp sampler2D uHayMotionTexture;
uniform int uHayMotionWidth;
vec4 hayMotionRecord(int index) {
    return texelFetch(uHayMotionTexture, ivec2(index % uHayMotionWidth, index / uHayMotionWidth), 0);
}
vec3 animatedHayPosition(int slot) {
    int index = slot * (uHayMotion > 2.5 ? 6 : 3);
    vec4 a = hayMotionRecord(index), b = hayMotionRecord(index + 1);
    vec3 velocity = hayMotionRecord(index + 2).xyz;
    if (uHayMotion > 1.5) {
        float elapsed = mod(uHayMotionTime - a.w + 64.0, 64.0);
        if (elapsed >= b.w) return b.xyz;
        vec3 delta = a.xyz - b.xyz;
        return b.xyz + (delta + (velocity + 18.0 * delta) * elapsed) * exp(-18.0 * elapsed);
    }
    float t = clamp(mod(uHayMotionTime - a.w + 64.0, 64.0) / max(b.w, 0.001), 0.0, 1.0);
    return a.xyz + (3.0*t*t - 2.0*t*t*t) * (b.xyz-a.xyz) + (t*t*t - 2.0*t*t + t) * velocity*b.w;
}
mat3 animatedHayRotation(int slot) {
    int index = slot * 6;
    vec4 a = hayMotionRecord(index), b = hayMotionRecord(index + 1);
    vec4 from = hayMotionRecord(index + 3), to = hayMotionRecord(index + 4);
    vec4 velocity = hayMotionRecord(index + 5);
    float elapsed = mod(uHayMotionTime - a.w + 64.0, 64.0);
    vec4 q = elapsed >= b.w ? to : normalize(to + (from - to + (velocity + 18.0 * (from - to)) * elapsed) * exp(-18.0 * elapsed));
    vec3 x = q.xyz * (2.0 * q.x), y = q.xyz * (2.0 * q.y), z = q.xyz * (2.0 * q.z);
    vec3 w = q.xyz * (2.0 * q.w);
    return mat3(vec3(1.0-y.y-z.z, x.y+w.z, x.z-w.y),
        vec3(x.y-w.z, 1.0-x.x-z.z, y.z+w.x), vec3(x.z+w.y, y.z-w.x, 1.0-x.x-y.y));
}
`;export{O as A,P as C,j as D,oe as E,se as O,de as S,N as T,fe as _,Z as a,V as b,be as c,me as d,pe as f,z as g,B as h,Ce as i,D as k,ge as l,I as m,Ee as n,ye as o,U as p,De as r,xe as s,$ as t,he as u,R as v,ce as w,F as x,H as y};