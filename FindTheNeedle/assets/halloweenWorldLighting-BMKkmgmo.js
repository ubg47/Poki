import{C as e,M as t,P as n,St as r,X as i,_ as a,at as o,c as s,ct as c,dt as l,et as u,pt as d,s as f,vt as p,w as m}from"./christmasHarvestPigment-GZL49UiB.js";var h=m.map((e,t)=>`autumnWetReflection(p, normal, viewDirection, vec3(${[e.x,i(e.x,e.z)+e.height,e.z].map(e=>e.toFixed(4)).join(`, `)}),
    ${e.range.toFixed(2)}, ${e.strength.toFixed(2)} * ${n(t)})`).join(` +
`),[g,,_]=u.permanentUpgradeShop,[v,,y]=o.position,b=o.yaw*Math.PI/180,x=`
uniform vec2 uAutumnWeather;
float autumnWetReflection(vec3 p, vec3 normal, vec3 viewDirection, vec3 lamp, float range, float strength) {
    vec3 delta = lamp - p;
    float distanceSquared = dot(delta, delta);
    if (distanceSquared >= range * range) return 0.0;
    float distanceToLamp = sqrt(distanceSquared);
    float falloff = max(0.0, 1.0 - distanceToLamp / range);
    vec3 halfDirection = normalize(normalize(delta) + viewDirection);
    float sheen = pow(max(0.0, dot(normal, halfDirection)), 18.0);
    return sheen * falloff * falloff * strength * 0.045;
}
vec3 autumnWetGround(vec3 color, vec3 p, vec3 normal, vec3 viewDirection, float dirt) {
    if (uAutumnWeather.y < 0.001) return color;
    vec2 barnOffset = p.xz - vec2(${v.toFixed(2)}, ${y.toFixed(2)});
    vec2 local = mat2(${Math.cos(b).toFixed(4)}, ${Math.sin(b).toFixed(4)},
      ${(-Math.sin(b)).toFixed(4)}, ${Math.cos(b).toFixed(4)}) * barnOffset;
    float shelter = (1.0 - smoothstep(${(l.width/2).toFixed(2)}, ${(l.width/2+d.overhang).toFixed(2)}, abs(local.x - ${l.centerX.toFixed(2)})))
      * (1.0 - smoothstep(2.0, ${d.halfDepth.toFixed(2)}, abs(local.y)));
    float wellShelter = (1.0 - smoothstep(1.0, 1.45, abs(p.x - ${g.toFixed(2)})))
      * (1.0 - smoothstep(0.7, 1.15, abs(p.z - ${_.toFixed(2)})));
    float canopy = smoothstep(${(c.outerX-.2).toFixed(2)}, ${c.outerX.toFixed(2)}, local.x)
      * (1.0 - smoothstep(${c.innerX.toFixed(2)}, ${(c.innerX+.2).toFixed(2)}, local.x))
      * smoothstep(${(c.rearZ-.2).toFixed(2)}, ${c.rearZ.toFixed(2)}, local.y)
      * (1.0 - smoothstep(${c.frontZ.toFixed(2)}, ${(c.frontZ+.2).toFixed(2)}, local.y));
    float pileShelter = 1.0 - smoothstep(4.0, 5.0, length(p.xz - vec2(2.0, -2.0)));
    float dampVariation = 0.82 + 0.18 * sin(p.x * 0.71 + sin(p.y + p.z * 0.43)) * sin(p.z * 0.63);
    float wet = uAutumnWeather.y * clamp(dirt, 0.0, 1.0) * dampVariation
      * (1.0 - max(max(shelter, canopy), max(wellShelter, pileShelter))) * max(0.0, normal.y);
    color *= 1.0 - wet * 0.14;
    if (wet == 0.0) return color;
    float reflection = ${h};
    return color + vec3(1.0, 0.73, 0.40) * min(0.075, reflection) * wet;
}
`,S=`varying vec3 vNightPosition;
varying vec3 vNightNormal;
`,C=`
vec3 halloweenBackdropColor(vec3 color, vec3 position, float viewDistance) {
    float backdrop = halloweenExteriorWeight(position);
    if (backdrop < 0.001) return color;
    float luminance = dot(color, vec3(0.2126, 0.7152, 0.0722));
    color = mix(vec3(luminance), color, mix(1.0, ${p.backgroundSaturation.toFixed(2)}, backdrop));
    float depth = 1.0 - exp(-max(viewDistance - 12.0, 0.0) * ${p.density.toFixed(4)});
    float lowAir = exp(-max(position.y, 0.0) * 0.16);
    float haze = min(0.48, 0.02 + depth * 0.62 + lowAir * 0.05)
        * smoothstep(6.0, 18.0, viewDistance) * backdrop;
    return mix(color, vec3(${p.color.join(`, `)}), haze);
}
`;function w(n,i=!1){if(f(n),!r)return n;let o=n.shaderDesc,c=`gl_Position = matrix_viewProjection * worldPosition;`,l=/gl_FragColor = vec4\(gammaCorrectOutput\(clamp\((\w+),/;if(!o?.vertexGLSL?.includes(c)||!o.fragmentGLSL||!l.test(o.fragmentGLSL))throw Error(`Unsupported Halloween receiver: ${n.name}`);let u=/uniform\s+vec3\s+view_position\s*;/.test(o.fragmentGLSL)?``:`uniform vec3 view_position;
`;return n.shaderDesc={...o,uniqueName:`${o.uniqueName}-halloween-night${i?`-wet-ground`:``}`,vertexGLSL:S+o.vertexGLSL.replace(c,`vNightPosition = worldPosition.xyz; vNightNormal = worldNormal;\n${c}`),fragmentGLSL:u+S+e+a+(i?`\n#ifdef AUTUMN_GROUND_WET\n${x}\n#endif\n`:``)+C+o.fragmentGLSL.replace(l,`$1 *= halloweenWorldLight(vNightPosition, normalize(vNightNormal));
       ${i?`
       #ifdef AUTUMN_GROUND_WET
       $1 = autumnWetGround($1, vNightPosition, normalize(vNightNormal), normalize(view_position - vNightPosition), max(groundWear.r, autumnFields.x));
       #endif`:``}
       $1 = halloweenBackdropColor(autumnSurfaceColor($1), vNightPosition, distance(view_position, vNightPosition));
       gl_FragColor = vec4(gammaCorrectOutput(clamp($1,`)},n.setParameter(`uHalloweenBackdrop`,0),t(n),i&&s(n),n.update(),n}export{w as t};