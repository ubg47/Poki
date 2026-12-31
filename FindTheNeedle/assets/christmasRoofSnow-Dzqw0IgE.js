import{c as e}from"./entity-B4pEu65v.js";import{s as t}from"./loadTextureForUpload-B5OCZlu_.js";import{kt as n}from"./christmasHarvestPigment-GZL49UiB.js";import{t as r}from"./standard-material-C-AHQ_nR.js";import{y as i}from"./christmasLightLayout-DHopPl-R.js";import{n as a,r as o}from"./christmasCoachLights-BkdVmxZT.js";function s(n,r){let i=t(r);if(!i)return;let a=e.get(r.device,`glsl`),o=n.getShaderChunks(`glsl`);n.shaderChunksVersion=`2.22`,n.setParameter(`uDetailStreaming`,i),o.set(`normalMapPS`,`uniform vec2 uDetailStreaming;
`+a.get(`normalMapPS`).replaceAll(`material_bumpiness`,`(material_bumpiness * uDetailStreaming.x)`).replace(`uniform float (material_bumpiness * uDetailStreaming.x);`,`uniform float material_bumpiness;`)),o.set(`glossPS`,a.get(`glossPS`).replace(`void getGlossiness()`,`void getStreamedGlossiness()`)+`
void getGlossiness() { getStreamedGlossiness(); dGlossiness = mix(1.0-uDetailStreaming.y, dGlossiness, uDetailStreaming.x); }`)}function c(e,t,i){let a=new r;return a.name=i.name,a.useLighting=!0,a.useSkybox=!0,a.diffuse.set(...i.tint??[1,1,1]),a.diffuseMap=e,a.diffuseVertexColor=!0,a.normalMap=t,a.bumpiness=i.bumpiness??.7,a.glossMap=t,a.glossMapChannel=`a`,a.glossInvert=!0,a.gloss=1,a.useMetalness=!0,a.metalness=i.metalness??0,a.reflectivity=a.metalness>0?.6:.06,a.specularityFactor=a.metalness>0?.85:.3,a.aoVertexColor=!0,a.aoVertexColorChannel=`a`,a.diffuseMapRotation=a.normalMapRotation=a.glossMapRotation=i.rotation??0,n(a),s(a,t),a.update(),a}function l(t,n){let r=e.get(n.device,`glsl`).get(`ambientPS`);t.getShaderChunks(`glsl`).set(`ambientPS`,o+r.replace(`void addAmbient(`,`void addSkyLight(`)+`
    float snowBounce(vec4 lamp, vec3 n) {
        vec2 snowOffset = vPositionW.xz + 0.72 * n.xz - lamp.xz;
        float height = max(0.0, vPositionW.y - (lamp.y - ${i[0][1]}));
        float snowExposure = 0.50 - 0.40 * n.y;
        return lamp.w * exp2(-0.076 * dot(snowOffset, snowOffset)) * snowExposure / (1.0 + 0.33 * height * height);
    }
    void addAmbient(vec3 n) {
        addSkyLight(n);
        float bounce = snowBounce(uCoachLamp0, n) + snowBounce(uCoachLamp1, n);
        dDiffuseLight += vec3(${a.map(e=>(e**2.2).toFixed(3)).join(`, `)}) * (0.63 * bounce);
    }`)}function u(t,n,r,i){let a=c(t,n,{name:r,bumpiness:i});a.shaderChunksVersion=`2.22`;let o=e.get(t.device,`glsl`).get(`diffusePS`);return a.getShaderChunks(`glsl`).set(`diffusePS`,o.replace(`dAlbedo *= albedoTexture;`,`
    float grain = dot(albedoTexture, vec3(0.26, 0.63, 0.11));
    dAlbedo *= clamp(0.81 + 0.48 * grain, 0.81, 1.06);`)),a.specularityFactor=.3,a.reflectivity=.038,a.update(),a}function d(e,t){let n=u(e,t,`Christmas • brushed timber`,.34);return n.occludeDirect=!0,n.update(),n}function f(e,t){let n=u(e,t,`Christmas • lacquered sleigh timber`,.14);return l(n,e),n.update(),n}function p(t,n){let r=c(t,n,{name:`Lit Cart • Sawn Bed Planks`,tint:[1.01,.99,.77],bumpiness:.53});r.specularityFactor=.53,r.reflectivity=.067,r.occludeDirect=!0,r.shaderChunksVersion=`2.22`;let i=r.getShaderChunks(`glsl`);i.set(`litUserDeclarationVS`,`varying vec3 vSleighDeck;`),i.set(`litUserMainEndVS`,`vSleighDeck = vertex_position.xyz;`);let a=e.get(t.device,`glsl`).get(`aoPS`);return i.set(`aoPS`,`varying vec3 vSleighDeck;
`+a.replace(`void getAO()`,`void getBoardAO()`)+`
    void getAO() {
      getBoardAO();
      float edge = min(1.20 - abs(vSleighDeck.x), 1.57 - abs(vSleighDeck.z));
      float board = fract((vSleighDeck.x / 2.57 + 0.5) * 7.0);
      float joint = min(board, 1.0 - board);
      dAo *= mix(0.55, 1.0, smoothstep(-0.02, 0.27, edge)) * mix(0.68, 1.0, smoothstep(0.005, 0.072, joint));
    }`),l(r,t),r.update(),r}function m(e,t,n){for(let r=t;r<e.positions.length/3;r++){let t=3*r,i=e.positions[t],a=e.positions[t+1],o=e.positions[t+2];e.uvs[2*r]=(n===`z`?o:i)*.31,e.uvs[2*r+1]=a*.55+(n===`z`?i:o)*.093}}function h(e,t,n){let r=.025;for(let i=t;i<e.positions.length/3;i++){let t=e.positions[i*3],a=e.positions[i*3+2];e.uvs[i*2]=(n(t-r,a)-n(t+r,a))/(2*r),e.uvs[i*2+1]=(n(t,a-r)-n(t,a+r))/(2*r)}}function g(e){e.setDefine(`CHRISTMAS_ROOF_SNOW`,!0);let t=e.getShaderChunks(`glsl`),n=t.get(`clusteredLightPS`),r=`falloffAttenuation *= getLightDiffuse(worldNormal, viewDir, lightDirNormW);`;if(!n?.includes(r))throw Error(`Unsupported roof snow lighting chunk`);let i=`
varying vec3 vSnowSupportW;
`;t.set(`litUserDeclarationVS`,(t.get(`litUserDeclarationVS`)??``)+i),t.set(`litUserMainEndVS`,(t.get(`litUserMainEndVS`)??``)+`
    #ifdef UV0
      vSnowSupportW = normalize(mat3(dModelMatrix) * vec3(vertex_texCoord0.x, 1.0, vertex_texCoord0.y));
    #endif
  `),t.set(`clusteredLightPS`,i+n.replace(r,`falloffAttenuation *= getLightDiffuse(worldNormal, viewDir, lightDirNormW);
    float snowHorizon = dot(vSnowSupportW, -lightDirNormW);
    falloffAttenuation *= mix(0.065, 1.0, smoothstep(-0.06, 0.24, snowHorizon));
  `)),e.ambient.set(1.6,1.5,1.57),e.update()}export{f as a,p as i,g as n,m as o,d as r,c as s,h as t};