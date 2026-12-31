import{c as e}from"./entity-B4pEu65v.js";import{a as t,l as n,r}from"./loadTextureForUpload-B5OCZlu_.js";var i=1.25,a=``+new URL(`string-lights-BkN-0V13.png`,import.meta.url).href;function o(e){let t=e.christmas;return[e.groundTerrainSurface,e.groundTerrainFarSurface,e.meadowGrassSurface,e.basketWood,e.dockWood,e.dockWoodAlternate,e.diamondWell,...Object.values(e.workshop),t.snow,t.roofSnow,t.foliage,t.bark,t.wood,t.paint,t.paper,t.ribbon,t.metal,t.joinery,t.masonry,t.frost,t.ice]}function s(e,t){return e.getParameter(t)?.data}function c(t,n){let r=s(t.groundTerrainSurface,`uYardTexture`);for(let a of o(t)){if(a.getParameter(`uGarlandLightStrength`))continue;a.shaderChunksVersion=`2.22`;let t=a.getShaderChunks(`glsl`),o=t.get(`clusteredLightPS`)??e.get(n,`glsl`).get(`clusteredLightPS`),s=o?.indexOf(`void addClusteredLights(`)??-1,c=o?.indexOf(`) {`,s)??-1;if(!o||s<0||c<0)throw Error(`Unsupported Christmas bulb lighting shader`);t.set(`clusteredLightPS`,`
      uniform sampler2D uGarlandLightMap;
      uniform float uGarlandLightStrength;
      vec3 garlandLight(vec3 p) {
          vec2 uv = p.xz / 52.0 + 0.5;
          if (any(greaterThan(abs(uv - 0.5), vec2(0.495))) || p.y > ${7*i}) return vec3(0.0);
          float level = clamp(p.y / ${i}, 0.0, 6.0);
          vec2 at = vec2(uv.x, (floor(level) + uv.y) / 7.0);
          vec3 a = texture2D(uGarlandLightMap, at).rgb;
          vec3 b = texture2D(uGarlandLightMap, at + vec2(0.0, 1.0 / 7.0)).rgb;
          return 4.0 * mix(a*a, b*b, fract(level)) * (1.0 - smoothstep(${6*i}, ${7*i}, p.y));
      }
      ${o.slice(0,c+3)}
          if (uGarlandLightStrength > 0.0) dDiffuseLight += garlandLight(vPositionW)
              * (0.78 + 0.22 * worldNormal.y) * uGarlandLightStrength;
      ${o.slice(c+3)}`),a.setParameter(`uGarlandLightMap`,r),a.setParameter(`uGarlandLightStrength`,0),a.update()}}function l(e,i){let c=r(1),l=t(e,a,[`#000`,`#000`],{queue:c,srgb:!1,mipmaps:!1,warmGpu:!0,addressU:1,addressV:1}),u=n(l.texture);c.start();let d=o(i),f=e=>{c.setEnabled(e);let t=s(i.groundTerrainSurface,`uYardTexture`);for(let n of d)(e||s(n,`uGarlandLightMap`)===l.texture)&&(n.setParameter(`uGarlandLightMap`,e?l.texture:t),n.setParameter(`uGarlandLightStrength`,+!!e))};return{ready:u,setEnabled:f,destroy:()=>{f(!1),c.destroy(),l.destroy()}}}export{c as n,l as t};