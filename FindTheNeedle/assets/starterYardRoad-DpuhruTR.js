import{et as e}from"./christmasHarvestPigment-GZL49UiB.js";var t=[7.6,7],n=3.2;function r(e){return .8-(e+2)*.085+Math.sin((e+2)*.18)*.28}var i=`
float starterYardRoadDistance(vec2 p) {
    float normalizedZ = (p.y - ${e.pile[2].toFixed(2)}) / ${t[1].toFixed(2)};
    float pileWidth = ${t[0].toFixed(2)} * sqrt(max(0.0, 1.0 - normalizedZ * normalizedZ));
    float roadCenter = 0.8 - (p.y + 2.0) * 0.085 + sin((p.y + 2.0) * 0.18) * 0.28;
    float center = mix(${e.pile[0].toFixed(2)}, roadCenter, smoothstep(0.2, 5.0, p.y));
    float halfWidth = max(p.y > 3.2 ? ${n.toFixed(2)} : 0.5, pileWidth);
    return max(abs(p.x - center) - halfWidth, max(-9.15 - p.y, p.y - 32.0));
}
`;export{i as n,r as t};