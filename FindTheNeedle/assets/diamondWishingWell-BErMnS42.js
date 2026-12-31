import{c as e,t}from"./entity-B4pEu65v.js";import{t as n}from"./vec3-BjrwLCqw.js";import{t as r}from"./mesh-uFhz1W-2.js";import{t as i}from"./mesh-instance-CWFQFHZJ.js";import{St as a,_t as o,kt as s}from"./christmasHarvestPigment-GZL49UiB.js";import{t as c}from"./standard-material-C-AHQ_nR.js";import{n as l}from"./worldSurfaceResponse-B8iYdP1a.js";import{h as u}from"./surfaceHayGpuMotion-DU1lNybc.js";import{n as d,s as f}from"./diamondWellRope-BFbOemDJ.js";import{n as p}from"./meadowGroundingShadowMaterial-CIZTNBnY.js";import{t as m}from"./workshopMesh-CuXjeUJM.js";import{a as h,d as g,p as _,s as v,t as y}from"./diamondWellGeometry-hq5Lg9FU.js";function b(t,n){let r=new c;if(r.name=n.name,r.diffuseMap=t,r.diffuseVertexColor=!0,n.vertexPigment&&(r.aoVertexColor=!0,r.aoVertexColorChannel=`a`),r.useLighting=!0,r.useSkybox=!0,r.shaderChunksVersion=`2.22`,n.masteryTrim){r.setParameter(`uMasteryTrim`,[0,0,0,0]),r.setParameter(`uMasteryGlint`,[0,0,0,0]);let n=e.get(t.device,`glsl`).get(`specularPS`);r.getShaderChunks(`glsl`).set(`specularPS`,`
      uniform vec4 uMasteryGlint;
      ${n.replace(`dSpecularity = specularColor;`,`
        dSpecularity = specularColor;
        if (dot(uMasteryGlint.xyz, uMasteryGlint.xyz) > 0.0) {
          float edge = abs(dot(vPositionW, uMasteryGlint.xyz) - uMasteryGlint.w);
          float glint = (1.0 - smoothstep(0.08, 1.0, edge)) * (1.0 - vVertexColor.a);
          dSpecularity = mix(dSpecularity, vec3(1.0, 0.95, 0.85), glint);
        }`)}
    `)}return r.setParameter(`uAtlasGain`,n.gain??1),r.getShaderChunks(`glsl`).set(`diffusePS`,`
    uniform float uAtlasGain;
    ${n.masteryTrim?`uniform vec4 uMasteryTrim;`:``}
    ${n.dyeGLSL??``}
    void getAlbedo() {
      dAlbedo = vec3(uAtlasGain);
      #ifdef STD_DIFFUSE_TEXTURE
        dAlbedo *= {STD_DIFFUSE_TEXTURE_DECODE}(texture2DBias({STD_DIFFUSE_TEXTURE_NAME}, {STD_DIFFUSE_TEXTURE_UV}, textureBias)).{STD_DIFFUSE_TEXTURE_CHANNEL};
        ${n.dyeGLSL?`dAlbedo = dyeAtlas(dAlbedo, {STD_DIFFUSE_TEXTURE_UV});`:``}
      #endif
      #ifdef STD_DIFFUSE_VERTEX
        // Retain pigment variation while reducing the old baked directional shading.
        dAlbedo *= mix(vec3(1.0), saturate(vVertexColor.{STD_DIFFUSE_VERTEX_CHANNEL}), ${n.vertexPigment?`1.0`:`0.35`});
        ${n.masteryTrim?`
          float pigment = dot(dAlbedo, vec3(0.2126, 0.7152, 0.0722));
          dAlbedo = mix(dAlbedo, uMasteryTrim.rgb * (0.65 + pigment * 0.55), (1.0 - vVertexColor.a) * uMasteryTrim.a);`:``}
      #endif
    }
  `),l(r,n.surface,t.device,n.lighting),s(r),r.update(),r}function x(e){let t=b(e,{surface:`wood`,name:`Lit Stump • Sawn Honey Endgrain`});return t.update(),t}function S(e,r,i,a,o){let s=new t(`${o}-shop-stump`);s.setPosition(i.x,i.y,i.z);let c=g(),l=[];w(e,s,`stump-bark`,c.bark,r.treeBark),w(e,s,`stump-cut-top`,c.endgrain,r.stumpEndgrain),a.setLocalPosition(a.getLocalPosition().clone().add(new n(0,_,0))),s.addChild(a),C(s,l);let u=new t(`${o}-shop-stump-collision`);u.setLocalPosition(0,_*.5,0),s.addChild(u),f(e).addCylinder(u,.64,_);let d=!1;return s.once(`destroy`,()=>{d=!0,l.forEach(e=>e.destroy())}),{entity:s,target:{display:a,position:new n(i.x,i.y+.95,i.z),halfExtents:new n(.8,.95,.8),setHighlighted:e=>{d||l.forEach(t=>{t.entity.enabled=e})}}}}function C(e,t){for(let n of[...e.children])C(n,t);if(!e.render)return;let n=p(e.render.meshInstances);e.addChild(n.entity),t.push(n)}function w(e,n,a,o,s){let c=new t(a),l=new r(e.graphicsDevice);l.setPositions(o.positions),l.setNormals(o.normals),l.setUvs(0,o.uvs),l.setColors(o.colors),l.setIndices(o.indices),l.update();let u=new i(l,s,c);u.castShadow=!0,u.receiveShadow=!0,c.addComponent(`render`,{meshInstances:[u],castShadows:!0,receiveShadows:!0,isStatic:!0}),n.addChild(c)}function T(e,t){let n=e.getShaderChunks(`glsl`),r=n.get(`diffusePS`);if(!r?.includes(`#ifdef STD_DIFFUSE_VERTEX`))throw Error(`Station surface needs Halloween world lighting`);n.set(`diffusePS`,r.replace(`#ifdef STD_DIFFUSE_VERTEX`,`
    #ifdef STD_DIFFUSE_TEXTURE
      float paintedValue = dot(dAlbedo, vec3(0.2126, 0.7152, 0.0722));
      ${t}
    #endif
    #ifdef STD_DIFFUSE_VERTEX`)),e.update()}function E(e){a&&(T(e,`
    vec2 swatch = {STD_DIFFUSE_TEXTURE_UV};
    vec3 paintedPigment = dAlbedo / max(paintedValue, 0.001);
    vec2 paintedRange;
    if (swatch.y < 0.5) {
      paintedRange = swatch.x < 0.5 ? vec2(0.53, 0.78) : vec2(0.13, 0.28);
      dAlbedo = swatch.x < 0.5
        ? mix(vec3(0.30, 0.25, 0.40), vec3(0.80, 0.72, 0.76), clamp((paintedValue - 0.53) / 0.25, 0.0, 1.0))
        : mix(vec3(0.26, 0.085, 0.020), vec3(0.74, 0.34, 0.085), smoothstep(0.13, 0.28, paintedValue));
    } else {
      paintedRange = swatch.x < 0.5 ? vec2(0.17, 0.29) : vec2(0.08, 0.23);
      dAlbedo = swatch.x < 0.5
        ? mix(vec3(0.13, 0.025, 0.23), vec3(0.43, 0.11, 0.51), clamp((paintedValue - 0.17) / 0.12, 0.0, 1.0))
        : mix(vec3(0.006, 0.10, 0.12), vec3(0.035, 0.37, 0.34), smoothstep(0.08, 0.23, paintedValue));
    }
    // Retain the atlas's brush marks even beyond the ends of each color ramp.
    float retainedDetail = paintedValue / max(clamp(paintedValue, paintedRange.x, paintedRange.y), 0.001);
    dAlbedo *= clamp(retainedDetail, 0.78, 1.18)
      * mix(vec3(1.0), clamp(paintedPigment, vec3(0.7), vec3(1.3)), 0.08);
  `),e.update())}function D(e,t=`stone`){let n=b(e,{surface:t,name:t===`stone`?`Well • cut limestone`:`Diamond Well Water`,vertexPigment:!0});return E(n),o===`christmas`&&t===`stone`&&u(n),n.update(),n}function O(e,t,n){let r=D(t.diamondWell.diffuseMap,`water`);r.specular.set(.22,.22,.22),r.gloss=.7,r.reflectivity=.3,r.diffuseMapOffset.set(0,.004),r.update();for(let e of[t.diamondWell,r])e.setParameter(`uAutumnWellCenter`,[n.x,n.y,n.z]);let i=v(`Well Polished Diamond`),a=d(e.graphicsDevice),o={stone:t.diamondWell,wood:t.workshop.wood,trim:t.workshop.wellTrim,iron:t.hayCart.iron,rope:a.material,water:r,diamond:i},s=m(e,`meadow-well-body`,y(),o,`wishing-well`);for(let e of s.render.meshInstances)e.material===r&&(e.castShadow=!1);let c=0,l=e=>{!s.enabled||!Number.isFinite(e)||e<=0||(r.diffuseMap!==t.diamondWell.diffuseMap&&(r.diffuseMap=t.diamondWell.diffuseMap),c=(c+Math.min(e,.1)*.28)%(Math.PI*2),r.diffuseMapOffset.set(Math.sin(c)*.006,Math.cos(c)*.004),r.update())};return e.on(`update`,l),s.once(`destroy`,()=>{e.off(`update`,l),r.destroy(),i.destroy(),a.destroy()}),s}function k(e,r,i,a=0,o=!0){let s=new t(`diamond-wishing-well`);s.setPosition(i.x,i.y,i.z),s.setEulerAngles(0,a,0);let c=new Set,l=!1,u,d=e=>{let t=p(e.render.meshInstances);e.addChild(t.entity),t.entity.enabled=l,c.add(t.entity),e.once(`destroy`,()=>{c.delete(t.entity),t.destroy()})},m=t=>{u||(u=O(e,r,i),u.enabled=t,s.addChild(u),d(u))};o&&m(!0);let g=f(e),_=1.211,v=2.113/2;for(let e=0;e<16;e++){let t=e*Math.PI*2/16;A(g,s,`wall-${e}`,[Math.sin(t)*v,.45,Math.cos(t)*v],[_*Math.tan(Math.PI/16),.45,(_-.902)/2],e*360/16)}A(g,s,`basin`,[0,.12,0],[.87,.12,.87]);let{postX:y,postHeight:b,postWidth:x,postDepth:S}=h;for(let e of[-y,y])A(g,s,`post-${e}`,[e,b/2,0],[x/2,b/2,S/2]);A(g,s,`header`,[0,2.045,0],[1.4,.115,.2]),A(g,s,`gable`,[0,2.15,.59],[.8,.2,.06]);for(let e of[-1,1])A(g,s,`roof-${e}`,[e*.822,2.455,0],[.95,.067,.775],0,-e*30.11);let C=a*Math.PI/180;return{entity:s,target:{position:new n(i.x,i.y+1.51,i.z),halfExtents:new n(Math.abs(Math.cos(C))*1.76+Math.abs(Math.sin(C))*1.17,1.51,Math.abs(Math.sin(C))*1.76+Math.abs(Math.cos(C))*1.17),setHighlighted:e=>{if(e!==l){l=e;for(let t of c)t.enabled=e}}},bindHighlight:d,prepareMeadow:m,setMeadowEnabled:e=>{u&&(u.enabled=e)}}}function A(e,r,i,a,o,s=0,c=0){let l=new t(`well-${i}-collision`);l.setLocalPosition(...a),l.setLocalEulerAngles(0,s,c),r.addChild(l),e.addBox(l,new n(...o))}export{b as a,x as i,k as n,S as r,D as t};