import{ft as e,t}from"./entity-B4pEu65v.js";import{y as n}from"./christmasLightLayout-DHopPl-R.js";var r=[1,.805,.385],i=3.95,a=1.9,o=new WeakMap;function s(s,c,l){let u=o.get(s.graphicsDevice)??new Set;o.set(s.graphicsDevice,u);let d=s.scene.layers.getLayerByName(`Loading intro`),f=(n,r,i,a,o)=>{let s=new t(n);return s.setLocalPosition(...r),s.addComponent(`light`,{type:`omni`,color:new e(...i),intensity:o,range:a,castShadows:!1,layers:d?[0,d.id]:[0]}),c.addChild(s),s},p=n.map((e,t)=>f(`sleigh-coach-light-`+t,e,r,i,a));for(let[e,{point:[t,n,r],color:i}]of l.entries())f(`sleigh-rail-light-`+e,[t+.034,n,r],i,.77,.83);u.add(p),c.once(`destroy`,()=>u.delete(p))}function c(e){let t=n.map((t,n)=>({id:e.scope.resolve(`uCoachLamp`+n),value:new Float32Array(4)}));return()=>{let n;for(let t of o.get(e)??[])if(t[0]?.enabled){n=t;break}for(let[e,{id:r,value:i}]of t.entries()){let t=n?.[e]?.getPosition();t&&(i[0]=t.x,i[1]=t.y,i[2]=t.z),i[3]=t?a:0,r.setValue(i)}}}var l=`
uniform vec4 uCoachLamp0;
uniform vec4 uCoachLamp1;`,u=`
${l}
float coachLampAt(vec4 lamp, vec3 point) {
    return lamp.w * max(0.0, 1.0 - length(point - lamp.xyz) / ${i});
}
vec4 coachLightAt(vec3 point) {
    float a = coachLampAt(uCoachLamp0, point), b = coachLampAt(uCoachLamp1, point);
    return vec4(vec3(${r.map(e=>(e**2.2).toFixed(3)).join(`, `)}) * (a + b), max(a, b) * max(a, b));
}`;export{c as a,u as i,r as n,l as r,s as t};