import{t as e}from"./geometry-BILyOggq.js";import{F as t,I as n,L as r,c as i,f as a,i as o,it as s}from"./entity-B4pEu65v.js";import{a as c,i as l,l as u,o as d,p as f,r as p,s as m}from"./quad-render-utils-2eGhk9Mn.js";import{t as h}from"./vec3-BjrwLCqw.js";import{O as g,_ as ee,g as _,h as v,k as te,l as ne,m as re,o as ie,p as ae,s as y,u as oe}from"./string-ids-yw7oSRUO.js";import{t as se}from"./standard-material-C-AHQ_nR.js";import{Yt as ce,in as le}from"./index-aqVTIoZ0.js";var ue=new class extends d{generateKey(e){let t=e.shaderDesc,n=t.vertexGLSL?s(t.vertexGLSL):0,r=t.fragmentGLSL?s(t.fragmentGLSL):0,i=t.vertexWGSL?s(t.vertexWGSL):0,a=t.fragmentWGSL?s(t.fragmentWGSL):0,o=d.definesHash(e.defines),c=e.shaderChunks?.key??``,l=`${t.uniqueName}_${o}_${n}_${r}_${i}_${a}_${c}`;return e.skin&&(l+=`_skin`),e.useInstancing&&(l+=`_inst`),e.useMorphPosition&&(l+=`_morphp`),e.useMorphNormal&&(l+=`_morphn`),e.useMorphTextureBasedInt&&(l+=`_morphi`),e.useDualSourceBlending&&(l+=`_dualSource`),l}createAttributesDefinition(e,t){let n=t.shaderDesc.attributes,r=n?{...n}:void 0;t.skin&&(r.vertex_boneWeights=re,r.vertex_boneIndices=ae),(t.useMorphPosition||t.useMorphNormal)&&(r.morph_vertex_id=oe),e.attributes=r}addSharedDefines(e,t){t.skin&&e.set(`SKIN`,!0),t.useInstancing&&e.set(`INSTANCING`,!0),(t.useMorphPosition||t.useMorphNormal)&&(e.set(`MORPHING`,!0),t.useMorphTextureBasedInt&&e.set(`MORPHING_INT`,!0),t.useMorphPosition&&e.set(`MORPHING_POSITION`,!0),t.useMorphNormal&&e.set(`MORPHING_NORMAL`,!0))}createVertexDefinition(e,t,n,r){let i=t.shaderDesc,a=new Map(n);a.set(`transformInstancingVS`,``);let o=new Map(t.defines);this.addSharedDefines(o,t),e.vertexCode=r?i.vertexWGSL:i.vertexGLSL,e.vertexIncludes=a,e.vertexDefines=o}createFragmentDefinition(e,t,n,r){let i=t.shaderDesc,a=new Map(n),o=new Map(t.defines);this.addSharedDefines(o,t),e.fragmentCode=r?i.fragmentWGSL:i.fragmentGLSL,e.fragmentIncludes=a,e.fragmentDefines=o}createShaderDefinition(e,t){let n=t.shaderDesc,r=e.isWebGPU&&!!n.vertexWGSL&&!!n.fragmentWGSL&&(t.shaderChunks?.useWGSL??!0),a={name:`ShaderMaterial-${n.uniqueName}`,shaderLanguage:r?te:g,fragmentOutputTypes:n.fragmentOutputTypes,useDualSourceBlending:t.useDualSourceBlending,meshUniformBufferFormat:n.meshUniformBufferFormat,meshBindGroupFormat:n.meshBindGroupFormat},o=r?te:g,s=l.merge(i.get(e,o),t.shaderChunks[o]);return this.createAttributesDefinition(a,t),this.createVertexDefinition(a,t,s,r),this.createFragmentDefinition(a,t,s,r),f.createDefinition(e,a)}},de=class extends o{_shaderDesc;constructor(e){super(),this.sceneTexturesWrite=!1,this.shaderDesc=e}set shaderDesc(e){if(this._shaderDesc=void 0,e&&(this._shaderDesc={uniqueName:e.uniqueName,attributes:e.attributes,fragmentOutputTypes:e.fragmentOutputTypes,vertexGLSL:e.vertexGLSL,fragmentGLSL:e.fragmentGLSL,vertexWGSL:e.vertexWGSL,fragmentWGSL:e.fragmentWGSL},e.vertexCode||e.fragmentCode||e.shaderLanguage)){let t=e.shaderLanguage??`glsl`;t===`glsl`?(this._shaderDesc.vertexGLSL=e.vertexCode,this._shaderDesc.fragmentGLSL=e.fragmentCode):t===`wgsl`&&(this._shaderDesc.vertexWGSL=e.vertexCode,this._shaderDesc.fragmentWGSL=e.fragmentCode)}this.clearVariants()}get shaderDesc(){return this._shaderDesc}copy(e){return super.copy(e),this.shaderDesc=e.shaderDesc,this}getShaderVariant(e){let{objDefs:i}=e,a=c.get(e.device).getByIndex(e.pass),o={defines:p.getCoreDefines(this,e),skin:(i&2)!=0,useInstancing:(i&32)!=0,useMorphPosition:(i&n)!==0,useMorphNormal:(i&t)!==0,useMorphTextureBasedInt:(i&r)!==0,pass:e.pass,gamma:e.cameraShaderParams.shaderOutputGamma,toneMapping:e.cameraShaderParams.toneMapping,fog:e.cameraShaderParams.fog,useDualSourceBlending:a.isForward&&this.blendState.usesDualSourceBlending,shaderDesc:this.shaderDesc,shaderChunks:this.shaderChunks},s=new u(e.viewUniformFormat,e.vertexFormat),l=m(e.device);return l.register(`shader-material`,ue),l.getProgram(`shader-material`,o,s,this.userId)}},fe=class extends e{constructor(e={}){super();let t=e.radius??.5,n=e.latitudeBands??16,r=e.longitudeBands??16,i=[],a=[],o=[],s=[];for(let e=0;e<=n;e++){let s=e*Math.PI/n,c=Math.sin(s),l=Math.cos(s);for(let s=0;s<=r;s++){let u=s*2*Math.PI/r-Math.PI/2,d=Math.sin(u),f=Math.cos(u)*c,p=l,m=d*c,h=1-s/r,g=1-e/n;i.push(f*t,p*t,m*t),a.push(f,p,m),o.push(h,1-g)}}for(let e=0;e<n;++e)for(let t=0;t<r;++t){let n=e*(r+1)+t,i=n+r+1;s.push(n+1,i,n),s.push(n+1,i+1,i)}this.positions=i,this.normals=a,this.uvs=o,this.uvs1=o,this.indices=s,e.calculateTangents&&this.calculateTangents()}};function pe(e){if(e.getParameter(`uSceneReveal`))return;if(e.setParameter(`uSceneReveal`,[0,1]),e instanceof se){e.opacityDither=a;return}let t=e.shaderDesc;if(!t?.fragmentGLSL)throw Error(`Scene reveal requires a GLSL surface shader`);e.shaderDesc={...t,fragmentGLSL:`
#ifdef SCENE_REVEAL
uniform vec2 uSceneReveal;
#define main sceneRevealSurface
#endif
${t.fragmentGLSL}
#ifdef SCENE_REVEAL
#undef main
void main(void) {
    if (uSceneReveal.x > 0.0 || uSceneReveal.y < 1.0) {
        float pixel = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
        if (pixel < uSceneReveal.x || pixel >= uSceneReveal.y) discard;
    }
    sceneRevealSurface();
}
#endif
`}}var me=[`colorTop`,`colorBottom`,`colorFrontTop`,`colorFrontBottom`,`colorBackTop`,`colorBackBottom`,`colorLeftTop`,`colorLeftBottom`,`colorRightTop`,`colorRightBottom`],he=`uniform vec3 uGradientPalette[${me.length}];\n`+me.map((e,t)=>`#define u${e[0].toUpperCase()}${e.slice(1)} uGradientPalette[${t}]`).join(`
`);function ge(e,t){e.setParameter(`uGradientPalette[0]`,new Float32Array(me.flatMap(e=>[...t[e]])))}function b(e,t,n,r,i){return{blendSmoothness:.3,colorBackBottom:n,colorBackTop:i,colorBottom:n,colorFrontBottom:n,colorFrontTop:r,colorLeftBottom:n,colorLeftTop:t,colorRightBottom:n,colorRightTop:i,colorTop:t,gradientOffset:0,gradientSize:1,name:`Gradient ${e}`,useWorldSpace:!1}}var _e=256,ve=`
mat4 dModelMatrix;

#include "transformCoreVS"

#ifdef INSTANCING
attribute vec4 instance_line1;
attribute vec4 instance_line2;
attribute vec4 instance_line3;
attribute vec4 instance_line4;
mat4 getModelMatrix() {
    return matrix_model * mat4(instance_line1, instance_line2, instance_line3, instance_line4);
}
#endif

#ifdef SHADOW_PASS
// The depth renderer supplies model/skinning transforms, but no normal matrix.
attribute vec3 vertex_normal;
#define matrix_normal mat3(1.0)
vec3 getLocalNormal(vec3 normal) { return normal; }
vec3 getNormal() { return vertex_normal; }
#else
#include "normalCoreVS"
#include "normalVS"
#endif

uniform float uUseWorldSpace;
#ifdef CONSTRAINED_GPU
uniform float uBlendSmoothness;
#endif

varying vec3 vGradientPosition;
varying vec3 vGradientNormal;
#ifdef GRADIENT_VERTEX_BLEND
attribute vec4 vertex_color;
varying float vGradientVertexBlend;
#endif
#ifdef CONSTRAINED_GPU
varying vec3 vGradientNormalWeight;
#endif

void main(void) {
    vec3 localPosition = getLocalPosition(vertex_position.xyz);
    dModelMatrix = getModelMatrix();
    vec4 worldPosition = dModelMatrix * vec4(localPosition, 1.0);
    vec3 localNormal = normalize(getLocalNormal(vertex_normal));
    vec3 worldNormal = getNormal();

    vGradientPosition = mix(localPosition, worldPosition.xyz, uUseWorldSpace);
    vec3 normal = normalize(mix(localNormal, worldNormal, uUseWorldSpace));
    vGradientNormal = normal;
#ifdef GRADIENT_VERTEX_BLEND
    vGradientVertexBlend = vertex_color.a;
#endif
#ifdef CONSTRAINED_GPU
    vec3 weightedNormal = pow(
        max(abs(normal), vec3(0.0001)),
        vec3(1.0 / max(uBlendSmoothness, 0.0001))
    );
    vGradientNormalWeight = weightedNormal / max(
        weightedNormal.x + weightedNormal.y + weightedNormal.z,
        0.0001
    );
#endif
    gl_Position = matrix_viewProjection * worldPosition;
}
`,ye=`
#include "gammaPS"

uniform float uTime;
uniform float uGradientOffset;
uniform float uGradientSize;
uniform float uBlendSmoothness;
uniform float uDebandDepth;
uniform float uOpacity;
${he}
#ifdef GRADIENT_VERTEX_BLEND
uniform vec3 uVertexBlendColor;
#endif

varying vec3 vGradientPosition;
varying vec3 vGradientNormal;
#ifdef GRADIENT_VERTEX_BLEND
varying float vGradientVertexBlend;
#endif
#ifdef CONSTRAINED_GPU
varying vec3 vGradientNormalWeight;
#endif

vec3 valveDeband(vec2 screenUv, float colorDepth, float time) {
    vec3 dither = vec3(dot(vec2(131.0, 312.0), screenUv.xy + time));
    dither = fract(dither / vec3(103.0, 71.0, 97.0)) - vec3(0.5);
    return (dither / colorDepth) * 0.375;
}

void main(void) {
#ifdef SHADOW_PASS
    // PCF casters only write hardware depth. Do not require forward-lighting uniforms.
    gl_FragColor = vec4(1.0);
#else
    float halfSize = uGradientSize * 0.5;
    float gradient = 1.0 - smoothstep(
        uGradientOffset - halfSize,
        uGradientOffset + halfSize,
        vGradientPosition.y
    );
    vec3 colorFront = mix(uColorFrontTop, uColorFrontBottom, gradient);
    vec3 colorBack = mix(uColorBackTop, uColorBackBottom, gradient);
    vec3 colorLeft = mix(uColorLeftTop, uColorLeftBottom, gradient);
    vec3 colorRight = mix(uColorRightTop, uColorRightBottom, gradient);

#ifdef CONSTRAINED_GPU
    vec3 normalWeight = vGradientNormalWeight;
    vec3 normal = vGradientNormal;
#else
    vec3 normal = normalize(vGradientNormal);
    vec3 weightedNormal = pow(
        max(abs(normal), vec3(0.0001)),
        vec3(1.0 / max(uBlendSmoothness, 0.0001))
    );
    vec3 normalWeight = weightedNormal / max(
        weightedNormal.x + weightedNormal.y + weightedNormal.z,
        0.0001
    );
#endif
    vec3 colX = mix(colorLeft, colorRight, step(0.0, normal.x));
    vec3 colY = mix(uColorBottom, uColorTop, step(0.0, normal.y));
    vec3 colZ = mix(colorBack, colorFront, step(0.0, normal.z));
    vec3 finalColor = colX * normalWeight.x + colY * normalWeight.y + colZ * normalWeight.z;
#ifdef GRADIENT_VERTEX_BLEND
    finalColor = mix(
        uVertexBlendColor,
        finalColor,
        clamp(vGradientVertexBlend, 0.0, 1.0)
    );
#endif
    finalColor += valveDeband(gl_FragCoord.xy, uDebandDepth, uTime);
    gl_FragColor = vec4(gammaCorrectOutput(clamp(finalColor, 0.0, 1.0)), uOpacity);
#endif
}
`;function be(e,t={}){let n=t.shaderQuality??`full`,r=t.vertexColorBlend,i=new de({uniqueName:`Gradient-${n}-${r?`vertex-blend`:`plain`}`,attributes:{instance_line1:ie,instance_line2:y,instance_line3:ne,instance_line4:oe,vertex_position:ee,vertex_normal:_,...r?{vertex_color:v}:{}},vertexGLSL:Ce(ve,n,!!r),fragmentGLSL:Ce(ye,n,!!r)});pe(i),i.name=e.name,i.setParameter(`uUseWorldSpace`,+!!e.useWorldSpace),i.setParameter(`uGradientOffset`,e.gradientOffset),i.setParameter(`uGradientSize`,e.gradientSize),i.setParameter(`uBlendSmoothness`,e.blendSmoothness),i.setParameter(`uDebandDepth`,_e);let a=t.opacity??1;return i.setParameter(`uOpacity`,a),r&&i.setParameter(`uVertexBlendColor`,[...r]),a<1&&(i.blendType=2,i.cull=0,i.depthWrite=!1),xe(i,0),ge(i,e),i.update(),i}function xe(e,t){e.setParameter(`uTime`,t)}function Se(e,t){return t===`constrained`?`#define CONSTRAINED_GPU\n${e}`:e}function Ce(e,t,n){let r=Se(e,t);return n?`#define GRADIENT_VERTEX_BLEND\n${r}`:r}var we=!0,x=`halloween`;function Te(e){x=e,we=e===`halloween`}var Ee={yard:[.13,.25,.032],mainland:[.055,.18,.065],distant:[.095,.045,.19],soil:[.32,.145,.052],stump:[.38,.19,.055]},S={direction:[-.62,.2,.75],ambient:[.21,.2,.29],key:[.18,.105,.065],fog:[.18,.065,.3]},C={fenceHalfSize:[21.5,18.5],transitionWidth:8,ambientMultiplier:.55,sunsetMultiplier:.2},De={skyExposure:.64,lampWrap:.5,lampScatter:.22},Oe={color:[.045,.035,.08],density:.009,backgroundSaturation:.8},ke=[b(`Warm Meadow Stone`,[.43,.39,.54],[.1,.075,.19],[.3,.25,.42],[.22,.16,.32]),b(`Ground`,[.36,.54,.055],[.045,.13,.025],[.19,.36,.035],[.12,.28,.03]),b(`Meadow Grass`,[.51,.57,.055],[.055,.15,.022],[.28,.43,.03],[.17,.34,.025]),b(`Reference Tree Foliage`,[.68,.28,.035],[.12,.035,.025],[.48,.13,.02],[.28,.065,.025]),b(`Reference Distant Tree Foliage`,[.33,.08,.46],[.065,.014,.12],[.22,.04,.34],[.13,.025,.24]),b(`Meadow Border Canopy`,[.29,.055,.4],[.055,.014,.095],[.18,.025,.28],[.1,.018,.18])],Ae=[b(`Woven Basket Reed`,[.63,.19,.12],[.18,.045,.038],[.46,.11,.075],[.32,.075,.06]),b(`Dock Wood`,[.36,.17,.1],[.12,.055,.044],[.26,.114,.073],[.195,.084,.062]),b(`Dock Wood Alternate`,[.17,.4,.32],[.045,.14,.115],[.1,.3,.24],[.068,.22,.17]),b(`Warm Meadow Stone`,[.56,.59,.65],[.2,.21,.29],[.43,.44,.53],[.32,.33,.41])];function je(e){if(x===`classic`)return e;let t=(we?ke:Ae).find(t=>t.name===e.name);return t?{...t,gradientOffset:e.gradientOffset,gradientSize:e.gradientSize,useWorldSpace:e.useWorldSpace,blendSmoothness:e.blendSmoothness}:e}var w=1.2,T={centerX:-1.7999999999999998/2,depth:3.8,wallHeight:3.2,width:8.4},E=T.centerX+T.width/2,Me={centerX:T.centerX,halfWidth:T.width/2+.08,rear:-1.99,front:2.05,top:.11,approachRun:1.05,sideRun:.65,boardCount:10,boardGap:.018,bevel:.028},D={halfDepth:2.55,overhang:.62,ridgeX:T.centerX-.24,rise:1.28},O={toolWall:[0,0,-1.58],bomb:[-2.4,0,-1.45],backpack:[-4.92-w,0,.72],drone:[E+.75,0,2.65]},k={innerX:-3.66-w,outerX:-6.08-w,rearZ:-.48,frontZ:2.05},A={rearZ:-T.depth/2,frontZ:.14},Ne={pitchfork:-3.85,rake:-.95,vacuum:.75,blackHole:2.3},Pe={trayHeight:1.13,z:.2,scale:1.7},j=T.width*.5,Fe=T.centerX,Ie=T.depth*.5,M=T.wallHeight,Le=[{name:`rear`,center:[Fe,M/2,-Ie],halfExtents:[j,M/2,.14]},...[-1,1].flatMap(e=>[{name:`side-${e}`,center:[Fe+e*j,1.42,(A.frontZ+A.rearZ)/2],halfExtents:[.15,1.42,(A.frontZ-A.rearZ)/2]},{name:`front-post-${e}`,center:[Fe+e*j,M/2,Ie],halfExtents:[.27,M/2,.27]}]),{name:`packing-wall`,center:[O.backpack[0],1.32,k.rearZ],halfExtents:[1.17,1.32,.12]},...[k.rearZ,k.frontZ].map((e,t)=>({name:`canopy-post-${t}`,center:[k.outerX+.16,1.35,e],halfExtents:[.19,1.35,.19]}))],N={position:[-9,.08,-7],yaw:90};function Re(e,t,n){let[r,i,a]=N.position,o=N.yaw*Math.PI/180,s=e-r,c=t-a,l=s*Math.cos(o)-c*Math.sin(o),u=s*Math.sin(o)+c*Math.cos(o),d=T.width*.5,f=T.depth*.5,p=(1-P(d+1,d+8,Math.abs(l-T.centerX)))*(1-P(f+1,f+9,-u))*(1-P(f+4,f+11,u)),m=(1-P(1.5,4.5,Math.abs(l+2.2)))*(1-P(10,18,Math.abs(u-6))),h=Math.max(p,m);return n+(i-n)*h}function P(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}var F=[2,0,-2],I={basket:[10.8,0,-5.8],pile:F,toolWall:R(...O.toolWall),bombShop:R(...O.bomb),backpackShop:R(...O.backpack),gemStall:R(k.outerX-3.6,0,k.frontZ+.7),droneShop:R(...O.drone),permanentUpgradeShop:[-1.2,0,-13.2]},ze=N.yaw,Be=Math.atan2(I.basket[0]-F[0],I.basket[2]-F[2])*180/Math.PI+90,Ve=Ue(I.gemStall),He=Ue(I.permanentUpgradeShop),L=[54,50];function Ue([e,,t]){return Math.atan2(F[0]-e,F[2]-t)*180/Math.PI}function R(e,t,n){let r=N.yaw*Math.PI/180,[i,,a]=N.position;return[i+e*Math.cos(r)+n*Math.sin(r),t,a-e*Math.sin(r)+n*Math.cos(r)]}var We=[{position:[-16.1,-11.7],seed:17,size:[2.6,1.45,2.15],yaw:24},{position:[15.9,-10.9],seed:41,size:[2.35,1.3,1.9],yaw:-31},{position:[15.1,12.1],seed:73,size:[2.15,1.15,2.4],yaw:52}];I.backpackShop[0],I.backpackShop[2],I.droneShop[0],I.droneShop[2],I.permanentUpgradeShop[0],I.permanentUpgradeShop[2];var Ge=[{center:[-12,-8],height:.08,radius:[14,10],rotation:.2},{center:[12,-7],height:.1,radius:[14,10],rotation:-.18},{center:[-11,10],height:.07,radius:[13,9],rotation:-.16},{center:[11,9],height:.09,radius:[14,9],rotation:.18},{center:[I.pile[0],I.pile[2]],height:.04,radius:[9,7],rotation:-.12},{center:[1,2],height:-.025,radius:[11,7],rotation:.1}];function z(e,t){let n=L[0]*.5,r=L[1]*.5,i=1-Ye(.8,1,Math.max(Math.abs(e)/n,Math.abs(t)/r)),a=Ge.reduce((n,r)=>n+qe(e,t,r),0),o=Math.min(.14,Math.max(-.02,a)),s=Je(e,t);return-.04+i*(.055+o+s)}var Ke={zones:[{center:[I.basket[0],I.basket[2]],colorScale:[.86,.96,.7],feather:.6,radius:[2.05,1.7],rotation:Be*Math.PI/180,strength:.2},{center:[I.pile[0],I.pile[2]],colorScale:[1.12,.94,.62],feather:.7,radius:[le+.55,le+.35],rotation:-.18,strength:.24}]};function qe(e,t,n){let r=e-n.center[0],i=t-n.center[1],a=Math.cos(n.rotation),o=Math.sin(n.rotation),s=(r*a+i*o)/n.radius[0],c=(-r*o+i*a)/n.radius[1];return Math.exp(-(s*s+c*c)*2)*n.height}function Je(e,t){let n=Math.max(Math.abs(e)/21.5,Math.abs(t)/18.5),r=Ye(.72,.9,n),i=1-Ye(.98,1.1,n),a=.85+Math.sin(e*.31+t*.17)*.15;return r*i*a*.065}function Ye(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function Xe(e,t,n){let r=new Float32Array(27);for(let i=0;i<64;i++){let a=(i+.5)*2/64-1,o=Math.abs(a)**.45,s=a>0?e:n;for(let e=0;e<3;e++){let n=(t[e]*(1-o)+s[e]*o)**2.2;r[e]+=n/64,r[6+e]+=n*2*a/64;let i=n*(3*a*a-1)*5/1024;r[21+e]-=i*.5,r[24+e]-=i*1.5}}return r}var Ze=Xe([.3,.32,.46],[.21,.23,.36],[.17,.17,.25]),Qe={direction:[-.92,.254,-.298],color:[.62,.7,.96],intensity:.22,ambient:[.18,.2,.3],sky:[.255,.285,.41],horizon:[.17,.195,.3],ground:[.21,.185,.25],fog:[.05,.073,.146]},B=[.288,.709,-.644],V=20*Math.PI/180,$e=15*Math.PI/180,et=Math.asin(B[1]/Math.hypot(...B)),tt={direction:[Math.sin($e)*Math.cos(V),Math.sin(V),Math.cos($e)*Math.cos(V)],skyYawOffset:Math.atan2(B[2],B[0])/(2*Math.PI)-.25,skyRotation:[(et-V)*180/Math.PI,$e*180/Math.PI,0]},nt={christmas:Qe,halloween:{direction:S.direction,color:[.73,.69,1],intensity:.65,ambient:[.2,.17,.28],sky:[.28,.25,.43],horizon:[.46,.36,.48],ground:[.16,.12,.16]},classic:{direction:tt.direction,color:[1,.965,.88],intensity:.95,ambient:[.4,.44,.48],sky:[.74,.82,.92],horizon:[.86,.88,.84],ground:[.62,.62,.56]}};function rt(e=x){return nt[e]}function it(){return{positions:[],normals:[],uvs:[],colors:[],indices:[]}}function at(e,t,n){for(let r=t;r<e.colors.length;r+=4)for(let t=0;t<3;t++)e.colors[r+t]*=n[t]}function ot(e,t,n,r=[0,0,0],i=.025,a=1,o){let s=n.map(e=>e*.5),c=Math.min(i,...s.map(e=>e*.65)),l=new ce().setFromEulerAngles(...r),u=e.positions.length/3;[[0,1,2,1],[0,2,1,-1],[1,2,0,1],[1,0,2,-1],[2,0,1,1],[2,1,0,-1]].forEach(([r,i,d,f],p)=>{let m=e=>c>0?[-s[e],-s[e]+c,s[e]-c,s[e]]:[-s[e],s[e]],g=m(i),ee=m(d),_=g.length;for(let u=0;u<_;u+=1)for(let p=0;p<_;p+=1){let m=[0,0,0];m[r]=s[r]*f,m[i]=g[p],m[d]=ee[u];let _=m.map((e,t)=>Math.max(-s[t]+c,Math.min(s[t]-c,e))),v=new h(m[0]-_[0],m[1]-_[1],m[2]-_[2]).normalize();c===0&&v.set(r===0?f:0,r===1?f:0,r===2?f:0);let te=v.clone().mulScalar(c).add(new h(_[0],_[1],_[2])),ne=l.transformVector(v),re=l.transformVector(te).add(new h(...t)),ie=n[i]>=n[d]?m[i]:m[d],ae=n[i]>=n[d]?m[d]:m[i],y=o?.([m[0],m[1],m[2]],r)??[ie*.62+t[0]*.17+t[2]*.21,ae*1.6+t[1]*.37];ct(e,re,ne,y[0],y[1],a)}for(let t=0;t<_-1;t+=1)for(let n=0;n<_-1;n+=1){let r=u+p*_*_+t*_+n;e.indices.push(r,r+1,r+_+1,r,r+_+1,r+_)}})}function st(e,t,n,r,i,a=[0,0,0],o=24,s){let c=new ce().setFromEulerAngles(...a);for(let a=0;a<o;a+=1){let l=a/o*Math.PI*2,u=(a+1)/o*Math.PI*2,d=(e,t,n)=>[Math.cos(e)*t,Math.sin(e)*t,n],f=e=>s===void 0?void 0:e.map(([e,t])=>[e*s,t*s]),p=(e,t)=>s===void 0?void 0:e.map((e,n)=>[e*t*s,(n===0||n===3?i:0)*s]),m=i*.5,h=[d(l,r,m),d(l,n,m),d(u,n,m),d(u,r,m)],g=[d(u,r,-m),d(u,n,-m),d(l,n,-m),d(l,r,-m)];H(e,h,t,c,1,f(h)),H(e,g,t,c,1,f(g)),H(e,[d(l,n,m),d(l,n,-m),d(u,n,-m),d(u,n,m)],t,c,1,p([l,l,u,u],n)),r>0&&H(e,[d(u,r,m),d(u,r,-m),d(l,r,-m),d(l,r,m)],t,c,1,p([u,u,l,l],r))}}function H(e,t,n=[0,0,0],r=new ce,i=1,a=[[0,0],[1,0],[1,1],[0,1]]){let o=t.map(e=>new h(...e)),s=new h().cross(o[1].clone().sub(o[0]),o[2].clone().sub(o[0])).normalize();r.transformVector(s,s);let c=e.positions.length/3;o.forEach((t,o)=>{r.transformVector(t,t).add(new h(...n)),ct(e,t,s,a[o][0],a[o][1],i)}),e.indices.push(c,c+1,c+2,c,c+2,c+3)}function ct(e,t,n,r,i,a){let o=(.66+Math.max(0,n.x*-.35+n.y*.8+n.z*.48)*.34)*a;e.positions.push(t.x,t.y,t.z),e.normals.push(n.x,n.y,n.z),e.uvs.push(r,i),e.colors.push(o,o*.985,o*.94,1)}var U=Array.from({length:4},()=>new Float32Array([1,1,1,1])),lt=e=>U[Math.floor(e/4)][e%4],ut=U.map((e,t)=>`uniform vec4 uHalloweenFlicker${t};`).join(`
`),dt=`
float candleBrightness(float id) {
    vec4 values = id < 3.5 ? uHalloweenFlicker0 : id < 7.5 ? uHalloweenFlicker1
        : id < 11.5 ? uHalloweenFlicker2 : uHalloweenFlicker3;
    float channel = mod(floor(id + 0.5), 4.0);
    return channel < 0.5 ? values.x : channel < 1.5 ? values.y : channel < 2.5 ? values.z : values.w;
}`;function W(e){if(!Number.isInteger(e)||e<0||e>=U.length*4)throw Error(`Invalid Halloween candle ID`);return`uHalloweenFlicker${Math.floor(e/4)}.${`xyzw`[e%4]}`}function ft(e){U.forEach((t,n)=>e.setParameter(`uHalloweenFlicker${n}`,t))}function pt(e,t){let n=e*2.399963,r=t*(.85+e*7%11*.025),i=6.5+e*5%9*.32,a=(t+n)%i/1.4,o=a<1?Math.sin(a*Math.PI)**2:0;return 1+Math.sin(r*.9+n)*.008+o*(Math.sin(r*3.4+n)*.065+Math.sin(r*7.7+n*1.73)*.035+Math.sin(r*12.3+n*.61)*.012)}function mt(e,t){let n=window.matchMedia(`(prefers-reduced-motion: reduce)`),r=0,i=0,a=e=>{let a=Math.min(Math.max(e,0),.1),o=t.enabled&&!n.matches;o&&(r+=a),i+=(+!!o-i)*Math.min(1,a*4);for(let e=0;e<U.length*4;e++)U[Math.floor(e/4)][e%4]=1+(pt(e,r)-1)*i};return e.on(`update`,a),{destroy:()=>{e.off(`update`,a),U.forEach(e=>e.fill(1))}}}function ht(e,t,n){if(W(n),!e.colors)throw Error(`Candle geometry requires vertex colors`);for(let r=t*4;r<e.colors.length;r+=4)e.colors[r]=n}function gt(e,t){let n=e.shaderDesc,r=`gl_Position = matrix_viewProjection * worldPosition;`,i=/gammaCorrectOutput\(clamp\((\w+), 0\.0, 1\.0\)\)/;if(!n?.vertexGLSL?.includes(r)||!n.fragmentGLSL||!i.test(n.fragmentGLSL)||t===void 0&&!n.attributes?.vertex_color)throw Error(`Unsupported candle glow material`);let a=t===void 0?dt:``;return e.shaderDesc={...n,uniqueName:`${n.uniqueName}-candle-${t??`batch`}`,vertexGLSL:ut+`
varying float vCandleBrightness;
`+a+`
`+n.vertexGLSL.replace(r,`vCandleBrightness = ${t===void 0?`candleBrightness(vertex_color.r)`:W(t)};\n${r}`),fragmentGLSL:`varying float vCandleBrightness;
`+_t+n.fragmentGLSL.replace(i,`visibleCandleGlow(gammaCorrectOutput(clamp($1, 0.0, 1.0)), vCandleBrightness)`)},ft(e),e.update(),e}var _t=`
vec3 visibleCandleGlow(vec3 color, float brightness) {
    float delta = brightness - 1.0;
    float flutter = clamp(sign(delta) * max(0.0, abs(delta) - 0.008) * 3.6, -0.34, 0.30);
    float dip = min(flutter, 0.0);
    vec3 glow = color * (1.0 + dip) * vec3(1.0, 1.0 + dip * 0.14, 1.0 + dip * 0.42);
    return mix(glow, vec3(1.0, 0.98, 0.85), max(flutter, 0.0) * 1.5);
}
`,vt={x:9.4,z:-16.1,yaw:-22};function yt(e){let t=(t,n)=>{let r=(n?Math.max:Math.min)(...e.map(e=>e.point[t]+e.range*(n?1:-1)));return((n?Math.ceil:Math.floor)(r*100)/100+(n?.01:-.01)).toFixed(2)};return[0,1,2].map(e=>`p.${`xyz`[e]} < ${t(e,!1)} || p.${`xyz`[e]} > ${t(e,!0)}`).join(` || `)}var bt=[{x:-2.7,z:2.7,width:1.1,height:1.12,yaw:36},{x:7.7,z:1.05,width:.9,height:.82,yaw:-30},{x:12.6,z:-4,width:1,height:1.02,yaw:-32}],xt=[{local:[k.outerX-.57,.12,.3],scale:.95},{local:[E-.58,.12,2.43],scale:.9}],St=[{x:-3.8,z:3.2,height:3.15,range:7.6,strength:3.7},{x:7.6,z:2.1,height:3.25,range:7.6,strength:3.7},{x:-2.9,z:-6.8,height:3.1,range:7.4,strength:3.55},{x:6.6,z:-6.8,height:3.2,range:7.4,strength:3.55},{x:-4.1,z:-13.1,height:2.7,range:6,strength:2.2},{x:11.2,z:-15.4,height:2.8,range:6,strength:2.2}],Ct=St.length,wt=Ct+bt.length+xt.length,G=[vt.x,vt.z],Tt=wt+1;function Et(e){let t=N.yaw*Math.PI/180,[n,r,i]=N.position;return[n+e[0]*Math.cos(t)+e[2]*Math.sin(t),r+e[1],i-e[0]*Math.sin(t)+e[2]*Math.cos(t)]}var Dt=[...bt.map((e,t)=>({point:[e.x,z(e.x,e.z)+e.height*.55,e.z],range:t<2?3.9:4.1,strength:2.4})),...xt.map(e=>{let t=Et(e.local);return{point:[t[0],e.local[1]<.2?z(t[0],t[2])+e.scale*.55:t[1]+e.scale*.55,t[2]],range:e.local[1]<.2?3.7:3.3,strength:e.local[1]<.2?2.1:2.55}}),{point:[G[0],z(...G)+2.5,G[1]],range:2.4,strength:.8}],K=St.map(e=>({point:[e.x,z(e.x,e.z)+e.height,e.z],range:e.range,strength:e.strength})),q=[{point:Et([T.centerX,2.7,.35]),range:6,strength:2.3}],Ot=K.map((e,t)=>({point:e.point,id:t})),J=e=>`vec3(${e.map(e=>e.toFixed(4)).join(`, `)})`,kt=(e,t)=>e.map((e,n)=>`halloweenLamp(p, normal, ${J(e.point)}, ${e.range.toFixed(2)}, ${e.strength.toFixed(2)} * ${W(t+n)})`).join(`
        + `),At=N.yaw*Math.PI/180,jt=Math.cos(At).toFixed(4),Mt=Math.sin(At).toFixed(4);function Nt(e){let{lampWrap:t,lampScatter:n}=De,r=e===`hay`?`${n.toFixed(2)} + ${(1-n).toFixed(2)} * clamp((facing + ${t.toFixed(2)}) / ${(1+t).toFixed(2)}, 0.0, 1.0)`:`0.06 + 0.94 * max(0.0, facing)`;return`
${ut}
uniform float uHalloweenBackdrop;
float halloweenExteriorWeight(vec3 position) {
    vec2 offset = abs(position.xz) - vec2(${C.fenceHalfSize.map(e=>e.toFixed(2)).join(`, `)});
    float outside = length(max(offset, vec2(0.0))) + min(max(offset.x, offset.y), 0.0);
    // Woodland crowns retain their background treatment when they overhang the fence.
    return max(uHalloweenBackdrop, smoothstep(0.0, ${C.transitionWidth.toFixed(2)}, outside));
}
vec3 halloweenLamp(vec3 p, vec3 normal, vec3 origin, float radius, float strength) {
    vec3 delta = origin - p;
    float distanceSquared = dot(delta, delta);
    if (distanceSquared >= radius * radius) return vec3(0.0);
    float distanceToLamp = sqrt(distanceSquared);
    float falloff = max(0.0, 1.0 - distanceToLamp / radius);
    float facing = dot(normal, delta / max(distanceToLamp, 0.001));
    return vec3(strength * falloff * falloff * (${r}));
}
vec3 halloweenWorkshopLight(vec3 p, vec3 normal) {
    if (${yt(q)}) return vec3(0.0);
    vec3 delta = p - ${J(N.position)};
    vec3 local = vec3(delta.x * ${jt} - delta.z * ${Mt}, delta.y,
      delta.x * ${Mt} + delta.z * ${jt});
    float side = 1.0 - smoothstep(${(T.width/2-.16).toFixed(2)}, ${(T.width/2+.08).toFixed(2)}, abs(local.x - ${T.centerX.toFixed(2)}));
    float back = smoothstep(${(-T.depth/2-.08).toFixed(2)}, ${(-T.depth/2+.16).toFixed(2)}, local.z);
    float front = 1.0 - smoothstep(2.15, 4.5, local.z);
    if (side * back * front < 0.001) return vec3(0.0);
    float slopeSide = local.x < ${D.ridgeX} ? -1.0 : 1.0;
    float across = abs(local.x - ${D.ridgeX}) / (${(T.width/2+D.overhang).toFixed(2)} - slopeSide * ${(D.ridgeX-T.centerX).toFixed(2)});
    float along = local.z / ${D.halfDepth};
    float roof = ${T.wallHeight.toFixed(2)} + ${D.rise.toFixed(2)} * (1.0 - across)
      - sin(across * 3.141593) * 0.11 + 0.14 * (1.0 - along * along);
    float ceiling = 1.0 - smoothstep(roof - 0.14, roof + 0.02, local.y);
    return vec3(1.0, 0.80, 0.56) * side * back * front * ceiling
      * (${kt(q,Tt)});
}
vec3 halloweenLampLight(vec3 p, vec3 normal) {
    if (${yt([...K,...Dt,...q])}) return vec3(0.0);
    return vec3(1.0, 0.80, 0.53) * (${kt(K,0)})
        + vec3(1.0, 0.53, 0.20) * (${kt(Dt,Ct)})
        + halloweenWorkshopLight(p, normal);
}
vec3 halloweenWorldBaseLight(vec3 p, vec3 normal) {
    float sunset = max(0.0, dot(normal, normalize(${J(S.direction)})));
    float exterior = halloweenExteriorWeight(p);
    return ${J(S.ambient)} * mix(1.0, ${C.ambientMultiplier.toFixed(2)}, exterior)
        + ${J(S.key)} * sunset * mix(1.0, ${C.sunsetMultiplier.toFixed(2)}, exterior);
}
vec3 halloweenWorldLight(vec3 p, vec3 normal) {
    return halloweenWorldBaseLight(p, normal) + halloweenLampLight(p, normal);
}
`}var Pt=Nt(`world`),Ft=Nt(`hay`),It=`
vec3 autumnSurfaceColor(vec3 color) {
    float peak = max(color.r, max(color.g, color.b));
    if (peak <= 0.68) return color;
    float shoulder = 0.68 + 0.22 * (1.0 - exp(-(peak - 0.68) / 0.22));
    return color * (shoulder / peak);
}
`;function Lt(){return{indices:[],positions:[]}}function Rt(e,t,n,r,i){let a=e.positions.length/3,o=new h,s=new h,c=new h,l=new h;t.forEach((a,u)=>{let d=t[Math.max(0,u-1)],f=t[Math.min(t.length-1,u+1)];o.copy(f).sub(d).normalize(),l.set(+(Math.abs(o.y)>.86),Math.abs(o.y)>.86?0:1,0),s.cross(o,l).normalize(),c.cross(o,s).normalize();for(let t=0;t<r;t+=1){let o=t/r*Math.PI*2,l=1+Math.sin(o*3+i*.31+u)*.075+(Y(i+u,t)-.5)*.055,d=n[u]*l;e.positions.push(a.x+s.x*Math.cos(o)*d+c.x*Math.sin(o)*d,a.y+s.y*Math.cos(o)*d+c.y*Math.sin(o)*d,a.z+s.z*Math.cos(o)*d+c.z*Math.sin(o)*d)}}),zt(e,t.length,r,a),Bt(e,t,r,a)}function zt(e,t,n,r){for(let i=0;i<t-1;i+=1){let t=r+i*n,a=t+n;for(let r=0;r<n;r+=1){let i=(r+1)%n;Vt(e.indices,t+r,t+i,a+r,a+i)}}}function Bt(e,t,n,r){let i=e.positions.length/3;e.positions.push(t[0].x,t[0].y,t[0].z);let a=e.positions.length/3,o=t[t.length-1];e.positions.push(o.x,o.y,o.z);let s=r+(t.length-1)*n;for(let t=0;t<n;t+=1){let o=(t+1)%n;e.indices.push(i,r+o,r+t,a,s+t,s+o)}}function Vt(e,t,n,r,i){e.push(t,i,r,t,n,i)}function Ht(e,t,n,r,i){e.push(t,r,i,t,i,n)}function Y(e,t){let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)}var X=new Float32Array(2),Ut=new Set,Wt=!1,Gt=()=>X,Kt=e=>e.setParameter(`uAutumnWeather`,X);function qt(){let e=X[1]>=.001;if(e!==Wt){Wt=e;for(let t of Ut)t.getDefine(`AUTUMN_GROUND_WET`)!==e&&(t.setDefine(`AUTUMN_GROUND_WET`,e),t.update())}}function Jt(e){let t=Math.floor(Math.max(0,e)/118),n=t===0?32:26+Y(t,43)*22,r=e-t*118-n,i=12+Y(t,47)*5;return r<=0||r>=i?0:Math.sin(Math.min(1,r/3.8)*Math.PI/2)**2*Math.sin(Math.min(1,(i-r)/4.2)*Math.PI/2)**2}function Yt(e,t,n){X[0]=n?Jt(e):0;let r=X[0]>X[1]?4:19;X[1]+=(X[0]-X[1])*(1-Math.exp(-t/r)),qt()}function Xt(){X.fill(0),qt()}function Zt(e){return/steel|iron|metal|needle|diamond|enamel|vacuum/i.test(e)?[.34,64]:/leaf|leaves|foliage|grass/i.test(e)?[.012,18]:/hay|straw/i.test(e)?[.035,24]:/stone|rock|ground|soil/i.test(e)?[.045,12]:/canvas|cloth|denim|shirt|rope|velvet/i.test(e)?[.035,10]:/paint|leather|skin/i.test(e)?[.15,36]:[.025,16]}var Qt=`varying vec3 vGlintPosition;
varying vec3 vGlintNormal;
`;function $t(e,t){let n=e.shaderDesc,r=`gl_Position = matrix_viewProjection * worldPosition;`,i=/gl_FragColor = vec4\(gammaCorrectOutput\(clamp\((\w+),/;if(!n?.vertexGLSL?.includes(r)||!n.fragmentGLSL||!i.test(n.fragmentGLSL))throw Error(`Unsupported surface glints: ${e.name}`);let a=rt(),o=t&&x===`christmas`,[s,c]=o?[.006,10]:Zt(e.name),l=o&&t===`loose`?`mix(uGlintResponse, vec2(0.16, 64.0), step(0.5, vTier))`:`uGlintResponse`,u=/uniform\s+vec3\s+view_position\s*;/.test(n.fragmentGLSL)?``:`uniform vec3 view_position;
`;e.shaderDesc={...n,uniqueName:`${n.uniqueName}-surface-glints`,vertexGLSL:Qt+n.vertexGLSL.replace(r,`vGlintPosition = worldPosition.xyz; vGlintNormal = worldNormal;\n${r}`),fragmentGLSL:u+`varying vec3 vGlintPosition;
varying vec3 vGlintNormal;

      uniform vec3 uGlintSunDirection;
      uniform vec3 uGlintSunColor;
      uniform vec2 uGlintResponse;
      vec3 worldSurfaceGlint(vec2 response) {
        vec3 normal = normalize(vGlintNormal);
        vec3 view = normalize(view_position - vGlintPosition);
        vec3 halfway = normalize(view + uGlintSunDirection);
        float highlight = pow(max(0.0, dot(normal, halfway)), response.y);
        float facing = max(0.0, dot(normal, uGlintSunDirection));
        return uGlintSunColor * highlight * facing * response.x;
      }
    `+n.fragmentGLSL.replace(i,`$1 += worldSurfaceGlint(${l});\n gl_FragColor = vec4(gammaCorrectOutput(clamp($1,`)};let d=Math.hypot(...a.direction);return e.setParameter(`uGlintSunDirection`,a.direction.map(e=>e/d)),e.setParameter(`uGlintSunColor`,a.color.map(e=>e*a.intensity)),e.setParameter(`uGlintResponse`,[s,c]),e.update(),e}var Z=`evergreen`,Q=new Set,en=new WeakSet;function tn(e){if(e!==Z){Z=e;for(let t of Q)t(e)}}function nn(e){return e(Z),Q.add(e),()=>{Q.delete(e)}}function rn(e){if(en.has(e))return;en.add(e);let t=e.scope.resolve(`uReindeerHay`);e.once(`destroy`,nn(e=>t.setValue(Number(e===`reindeer`))))}var $={spruce:[.2,.46,.37],fir:[.35,.6,.34],sage:[.56,.69,.45]},an=`
uniform float uReindeerHay;
vec3 strawSurfaceColor(vec3 textureColor, vec3 variation, float tier, float contrast, float center, vec2 face, float frost) {
    float grain = 1.0 + (textureColor.r - 0.9375) * 1.9;
    if (tier > 0.5) {
        vec3 gem = tier < 1.5 ? vec3(0.055, 0.86, 0.50)
            : tier < 2.5 ? vec3(0.14, 0.63, 0.98) : vec3(0.78, 0.32, 0.96);
        vec3 stripe = tier < 1.5 ? vec3(0.72, 1.0, 0.84) : mix(gem, vec3(1.0), 0.48);
        float ridge = 1.0 - smoothstep(0.035, 0.19, abs(face.x - 0.5));
        return clamp(mix(gem, stripe, 0.87 * ridge) * grain, 0.0, 1.0);
    }
    float variety = clamp((variation.y - 0.86) / 0.22, 0.0, 1.0);
    float dust = frost * smoothstep(0.30, 0.80, variety) * mix(0.52, 1.0, face.y);
    vec3 frostColor = vec3(0.85, 0.90, 0.92) * grain;
    if (uReindeerHay > 0.5) {
        vec3 hay = goldenStrawColor(textureColor, variation, tier, contrast, center);
        return mix(hay, frostColor, 0.78 * dust);
    }
    vec3 leaf = mix(vec3(${$.spruce}), vec3(${$.fir}), clamp(variation.x * 40.0 + 0.5, 0.0, 1.0));
    leaf = mix(leaf, vec3(${$.sage}), smoothstep(0.78, 0.94, variety));
    // Narrow the painted highlight at the very tip while keeping the silhouette solid.
    float tip = smoothstep(0.86, 1.0, face.y);
    float midrib = 1.0 - smoothstep(0.025, mix(0.20, 0.06, tip), abs(face.x - 0.5));
    leaf *= grain * variation.z + 0.045 * midrib - 0.08 * tip * (1.0 - midrib);
    return mix(leaf, frostColor, 0.52 * dust);
}
`;export{Ke as $,q as A,fe as At,ot as B,Pt as C,je as Ct,Dt as D,he as Dt,Ct as E,b as Et,ut as F,rt as G,st as H,mt as I,Ze as J,tt as K,lt as L,ft as M,dt as N,wt as O,ge as Ot,W as P,Ve as Q,ht as R,Ot as S,we as St,K as T,be as Tt,it as U,H as V,at as W,z as X,Xe as Y,Be as Z,It as _,x as _t,Z as a,N as at,bt as b,Ee as bt,Kt as c,k as ct,Jt as d,T as dt,I as et,Yt as f,E as ft,Y as g,Ne as gt,Lt as h,O as ht,nn as i,He as it,vt as j,de as jt,G as k,pe as kt,Gt as l,Le as lt,Rt as m,A as mt,$ as n,L as nt,tn as o,Re as ot,Ht as p,D as pt,Qe as q,rn as r,ze as rt,$t as s,Pe as st,an as t,We as tt,Xt as u,Me as ut,Et as v,Oe as vt,St as w,Te as wt,Ft as x,De as xt,xt as y,S as yt,gt as z};