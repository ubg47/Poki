import{n as e}from"./geometry-BILyOggq.js";import{t}from"./entity-B4pEu65v.js";import{t as n}from"./vec3-BjrwLCqw.js";import{t as r}from"./mesh-uFhz1W-2.js";import{_ as i,b as a}from"./string-ids-yw7oSRUO.js";import{t as o}from"./mesh-instance-CWFQFHZJ.js";import{At as s,B as c,H as l,U as u,V as d,jt as f,kt as p}from"./christmasHarvestPigment-GZL49UiB.js";import{t as m}from"./standard-material-C-AHQ_nR.js";import{r as h}from"./loadingWorkQueue-r1enNMFO.js";import{Er as g,Tr as _,Yt as v,st as y}from"./index-aqVTIoZ0.js";import{l as b}from"./farmerLighting-CgKSqHjT.js";import{t as x}from"./droneMaterials-SCLb-7W5.js";var S=Math.PI*2,C=48,w=6;function T(){return{positions:[],normals:[],colors:[],uvs:[],indices:[]}}function ee(e){let t=E(Array.from({length:33},(t,n)=>{let r=n/32*Math.PI;return[Math.sin(r)*e,-Math.cos(r)*e]}));for(let e=0;e<t.positions.length/3;e+=1){let n=t.normals[e*3],r=t.normals[e*3+1],i=t.normals[e*3+2],a=Math.exp(-((n+.43)**2*15+(r-.58)**2*24+(i-.67)**2*12)),o=.28+Math.max(0,-n*.43+r*.75+i*.5)*.95+a*2.5;t.colors[e*4]=o/4,t.colors[e*4+1]=o/4,t.colors[e*4+2]=o/4}return t}function te(){return E([[.037,.125],[.044,.132],[.044,.162],[.039,.17],[.015,.17],[.011,.164],[.011,.135],[.037,.125]])}function E(e){let t=T();return e.forEach(([n,r],i)=>{let a=e[Math.max(0,i-1)],o=e[Math.min(e.length-1,i+1)],s=o[0]-a[0],c=o[1]-a[1],l=Math.hypot(s,c)||1;for(let a=0;a<=48;a+=1){let o=a/48*S;t.positions.push(Math.cos(o)*n,r,Math.sin(o)*n),t.normals.push(Math.cos(o)*c/l,-s/l,Math.sin(o)*c/l);let u=.3+Math.max(0,-Math.cos(o)*c/l*.43-s/l*.75+Math.sin(o)*c/l*.5)*1.1;if(t.colors.push(u,u,u,1),t.uvs.push(.015+a/48*.47,.015+i/(e.length-1)*.97),i<e.length-1&&a<48){let e=i*49+a;t.indices.push(e,e+48+1,e+1,e+1,e+48+1,e+48+2)}}}),t}function D(e){return[.065*e*e,.154+.115*e-.028*e*e,.014*e*e]}function ne(){let e=T();for(let t=0;t<3;t+=1)for(let n=0;n<=C;n+=1)for(let r=0;r<=w;r+=1)if(e.positions.push(0,0,0),e.normals.push(0,1,0),e.colors.push(1,1,1,.8+t*.1),e.uvs.push(.515+r/w*.47,.015+n/C*.97),n<C&&r<w){let i=(t*49+n)*7+r;e.indices.push(i,i+w+1,i+1,i+1,i+w+1,i+w+2)}return O(e,1),e}function O(e,t){for(let n=0;n<3;n+=1)for(let r=0;r<=C;r+=1){let i=Math.min(r/C,t),a=D(i),o=.13*i,s=.115-.056*i,c=Math.hypot(o,s),l=s/c,u=-o/c,d=i*S*3+n*S/3;for(let t=0;t<=w;t+=1){let i=t/w*S+d,o=Math.cos(d)*.0045+Math.cos(i)*.004,s=Math.sin(d)*.0045+Math.sin(i)*.004,c=((n*49+r)*7+t)*3;e.positions[c]=a[0]+l*o,e.positions[c+1]=a[1]+u*o,e.positions[c+2]=a[2]+s,e.normals[c]=l*Math.cos(i),e.normals[c+1]=u*Math.cos(i),e.normals[c+2]=Math.sin(i);let f=.38+Math.max(0,-l*Math.cos(i)*.43+u*Math.cos(i)*.75+Math.sin(i)*.5)*.85,p=c/3*4;e.colors[p]=f,e.colors[p+1]=f,e.colors[p+2]=f}}}function re(){let e=T();for(let t=0;t<3;t+=1)for(let n=0;n<6;n+=1){let r=n/6*S+t*.37,i=n%2==0?1:.64,a=[[0,0],[Math.cos(r-.3)*.15,Math.sin(r-.3)*.15],[Math.cos(r)*i,Math.sin(r)*i],[Math.cos(r+.3)*.15,Math.sin(r+.3)*.15]],o=e.positions.length/3;for(let[n,r]of a)e.positions.push(t===1?0:n,t===2?0:r,t===1?n:t===2?r:0),e.normals.push(+(t===1),+(t===2),+(t===0)),e.colors.push(1,1,1,1),e.uvs.push(0,0);e.indices.push(o,o+1,o+2,o,o+2,o+3)}return e}var ie=.6,k=.14,A=1.25,ae=1.15,oe=.13,se=8;function j(e,t=0){let r=Math.sin(Math.min(1,t/.55)*Math.PI),i=Math.max(0,(t-.55)/.45)**2;return e.getWorldTransform().transformPoint(new n(.3+r*.09-i*.1,-.28-r*.07+i*.12,-.82+r*.18-i*.2))}function ce(e,t){let r=e.getPosition(),i=j(e,1),a=t(r,i);return{position:a===null?i:new n().lerp(r,i,a.fraction),velocity:e.forward.clone().mulScalar(se).add(new n(0,.85,0)),elapsed:0,spin:0,stuck:a!==null,exploded:!1,bounced:!1,contact:a}}function le(e,t,n){let r=Math.min(Math.max(0,t),Math.max(0,A-e.elapsed)),i=!1;for(;r>1e-8;){let t=Math.min(r,1/120);if(!e.stuck){let r=e.position.clone().add(e.velocity.clone().mulScalar(t));r.y-=12*t*t*.5;let a=n(e.position,r);if(a!==null)if(e.position.lerp(e.position,r,a.fraction),e.contact=a,i=!0,a.surface===`hard`&&!e.bounced&&e.velocity.dot(a.normal)<-1){let t=e.velocity.dot(a.normal);e.velocity.sub(a.normal.clone().mulScalar(1.25*t)).mulScalar(.65),e.position.add(a.normal.clone().mulScalar(.008)),e.bounced=!0}else e.velocity.set(0,0,0),e.stuck=!0;else e.position.copy(r),e.velocity.y-=12*t,e.spin+=t*420}r-=t}return e.elapsed+=Math.max(0,t),i}function ue(e,n){let r=new t(`hay-bomb`),{shell:i,collar:a,rope:o,spark:s,core:c}=n;M(e,r,`bomb-body`,ee(k),i),M(e,r,`bomb-fuse-socket`,te(),a);let l=ne(),u=M(e,r,`bomb-fuse`,l,o,!0),d=new t(`bomb-ember`);r.addChild(d);let f=new t(`bomb-spark-rays`);d.addChild(f),M(e,f,`bomb-spark-star`,re(),s);let p=b({name:`bomb-spark-core`,type:`sphere`,defaultMaterial:c,scale:[.013,.013,.013],castShadows:!1});d.addChild(p),d.enabled=!1;let m=1;return{entity:r,setFuse:(e,t,n)=>{let r=Math.max(0,Math.min(1,e));r!==m&&(O(l,r),u.setPositions(l.positions),u.setNormals(l.normals),u.setColors(l.colors),u.update(),m=r),d.enabled=n,d.setLocalPosition(...D(r));let i=Math.max(0,1-r*3),a=.028+i*.025+.012*Math.sin(t*(47+i*35))**2;f.setLocalScale(a,a,a),f.setLocalEulerAngles(t*170,t*110,t*230);let o=.9+.2*Math.sin(t*61)**2;p.setLocalScale(.013*o,.013*o,.013*o)},destroy:()=>r.destroy()}}function M(e,n,i,a,s,c=!1){let l=new t(i),u=new r(e.graphicsDevice);c&&u.clear(!0,!1),u.setPositions(a.positions),u.setNormals(a.normals),u.setColors(a.colors),u.setUvs(0,a.uvs),u.setIndices(a.indices),u.update();let d=new o(u,s,l),f=i!==`bomb-spark-star`;return l.addComponent(`render`,{meshInstances:[d],castShadows:f,receiveShadows:f}),n.addChild(l),u}function de(e=!0){let t={cream:u(),yellow:u(),graphite:u(),rubber:u()};c(t.graphite,[0,.29,0],[.43,.13,.5],[0,0,0],.055),c(t.cream,[0,.365,0],[.46,.15,.53],[0,0,0],.07),c(t.yellow,[0,.436,-.018],[.17,.022,.37],[0,0,0],.009);for(let n of[-1,1]){for(let r of[-1,1])fe(t,n,r,e);c(t.graphite,[n*.22,.035,0],[.048,.065,.65],[0,0,0],.021);for(let e of[-.19,.19])c(t.cream,[n*.195,.14,e],[.045,.24,.045],[0,0,n*14],.012)}return t}function fe(e,t,n,r){let i=t*.48,a=n*.4,o=-Math.atan2(n*.22,t*.29)*180/Math.PI;c(e.graphite,[t*.335,.322,n*.29],[.39,.065,.079],[0,o,0],.022),l(e.graphite,[i,.365,a],.066,0,.12,[90,0,0],16),l(e.graphite,[i,.423,a],.022,0,.058,[90,0,0],12);let s=t*n>0?28:-35;if(r)for(let t of[s,s+180])N(e.rubber,[i,.433,a],t);l(e.yellow,[i,.446,a],.03,0,.024,[90,0,0],12)}function pe(){let e=u();for(let t of[0,180])N(e,[0,0,0],t);return e}function N(e,t,n){let r=new v().setFromEulerAngles(0,n,0),i=[[.018,-.016],[.174,-.044],[.188,-.008],[.033,.025]],a=i.map(([e,t])=>[e,.005,t]),o=i.map(([e,t])=>[e,-.005,t]);d(e,[...a].reverse(),t,r),d(e,o,t,r);for(let n=0;n<4;n+=1){let i=(n+1)%4;d(e,[a[n],a[i],o[i],o[n]],t,r)}}function me(e,n=!1,r=!1,i){let a=new t(`farm-drone-display`),o=i??x(e.graphicsDevice,r),s=!!i||o.cream instanceof m,c=de(!n),l=Object.entries(c).filter(([,e])=>e.indices.length>0).map(([t,n])=>P(e,n,o[t],a));if(a.addComponent(`render`,{meshInstances:l,castShadows:r,receiveShadows:s,isStatic:!n}),n)for(let n of[-1,1])for(let i of[-1,1]){let c=new t(`drone-rotor-${n}-${i}`);c.setLocalPosition(n*.48,.433,i*.4),a.addChild(c),c.addComponent(`render`,{castShadows:r,receiveShadows:s,meshInstances:[P(e,pe(),o.rubber,c)]})}return i||a.once(`destroy`,()=>Object.values(o).forEach(e=>e.destroy())),a}function P(e,t,n,i){let a=new r(e.graphicsDevice);a.setPositions(t.positions),a.setNormals(t.normals),a.setUvs(0,t.uvs),a.setColors(t.colors),a.setIndices(t.indices),a.update();let s=new o(a,n,i);return s.castShadow=!1,s.receiveShadow=!1,s}function he(e){let t=e.children.filter(e=>e.name.startsWith(`drone-rotor-`)),n=0;return e=>{!Number.isFinite(e)||e<=0||(n=(n+Math.min(e,.1)*1370)%360,t.forEach((e,t)=>e.setLocalEulerAngles(0,n*(t===0||t===3?1:-1)+t*37,0)))}}var F=new WeakMap,I=e=>F.get(e);function L(e,t){return F.set(e,t),()=>{F.get(e)===t&&F.delete(e)}}var R={wood:{tile:[0,0],tint:[1,1,1]},steel:{tile:[1,0],tint:[1,1,1]},paint:{tile:[0,1],tint:[1,1,1]},leather:{tile:[1,1],tint:[1,1,1]},rubber:{tile:[1,0],tint:[.18,.21,.24]},thread:{tile:[1,1],tint:[1,.92,.74]}};function z(e,t,n,r,i=[0,0,0],a=.025,o=1){let s=u();c(s,n,r,i,a,o);let l=s.uvs.filter((e,t)=>t%2==0),d=s.uvs.filter((e,t)=>t%2==1),f=Math.min(...l),p=Math.min(...d),m=Math.max(...l)-f||1,h=Math.max(...d)-p||1;for(let e=0;e<s.uvs.length;e+=2){let t=(s.uvs[e]-f)/m;s.uvs[e]=(s.uvs[e+1]-p)/h,s.uvs[e+1]=t}H(e,s,t)}function B(e,t,n,r,i,a,o=[0,0,0],s=24){let c=u();l(c,n,r,i,a,o,s),H(e,c,t)}function V(e,t,r,i=16,a=[0,0,0],o=[0,0,0],s=1,c=!1){let l=u(),d=new v().setFromEulerAngles(...a);r.forEach((e,t)=>{let a=r[Math.max(0,t-1)],u=r[Math.min(r.length-1,t+1)],f=c?n.UP.clone():new n(u[0]-a[0],u[1]-a[1],u[2]-a[2]).normalize(),p=Math.abs(f.z)>.9?n.RIGHT:n.BACK,m=new n().cross(f,p).normalize(),h=new n().cross(m,f).normalize();for(let p=0;p<=i;p+=1){let g=p/i*Math.PI*2,_=m.clone().mulScalar(Math.cos(g)*e[3]).add(h.clone().mulScalar(Math.sin(g)*e[4])),v=d.transformVector(_.add(new n(e[0],e[1],e[2]))).add(new n(...o)),y=(u[3]-a[3]+(u[4]-a[4]))*.5,b=c?u[1]-a[1]:Math.hypot(u[0]-a[0],u[1]-a[1],u[2]-a[2]),x=m.clone().mulScalar(Math.cos(g)/Math.max(.001,e[3])).add(h.clone().mulScalar(Math.sin(g)/Math.max(.001,e[4]))).normalize().mulScalar(b).add(f.clone().mulScalar(-y)).normalize();d.transformVector(x,x);let S=(.66+Math.max(0,x.x*-.35+x.y*.8+x.z*.48)*.34)*s;if(l.positions.push(v.x,v.y,v.z),l.normals.push(x.x,x.y,x.z),l.colors.push(S,S*.985,S*.94,1),l.uvs.push(p/i,t/(r.length-1)),t<r.length-1&&p<i){let e=t*(i+1)+p;l.indices.push(e,e+i+1,e+1,e+1,e+i+1,e+i+2)}}}),H(e,l,t)}function H(e,t,n){let r=e.positions.length/3,{tile:i,tint:a}=R[n];e.positions.push(...t.positions),e.normals.push(...t.normals),e.indices.push(...t.indices.map(e=>e+r));for(let n=0;n<t.uvs.length;n+=2)e.uvs.push(i[0]*.5+.025+t.uvs[n]*.45,i[1]*.5+.025+t.uvs[n+1]*.45);for(let n=0;n<t.colors.length;n+=4)e.colors.push(t.colors[n]*a[0],t.colors[n+1]*a[1],t.colors[n+2]*a[2],1)}function ge(e){U(e),z(e,`steel`,[0,.41,-.018],[.44,.075,.065],[0,0,0],.026);for(let t of[-.195,-.065,.065,.195])V(e,`steel`,[[t,.415,-.018,.025,.026],[t*1.06,.47,-.027,.023,.024],[t*1.1,.56,-.023,.019,.02],[t*1.12,.65,.003,.014,.016],[t*1.1,.73,.041,.009,.011],[t*1.08,.78,.067,.001,.001]],10);W(e)}function U(e){V(e,`wood`,[[0,-.7,0,.002,.002],[0,-.685,0,.041,.041],[0,-.64,0,.042,.042],[0,-.4,0,.036,.036],[0,.05,0,.03,.03],[0,.34,0,.035,.035]]),B(e,`steel`,[0,-.66,0],.043,.034,.032,[90,0,0]);let t=e.colors.length;V(e,`steel`,[[0,.22,0,.04,.04],[0,.24,0,.043,.043],[0,.34,0,.042,.038],[0,.405,-.015,.065,.026]]),B(e,`steel`,[0,.24,0],.046,.034,.025,[90,0,0]);for(let t of[-.042,.042])B(e,`steel`,[0,.29,t],.013,0,.012,[0,0,0],8);for(let n=t+3;n<e.colors.length;n+=4)e.colors[n]=0}function W(e){V(e,`leather`,[[0,-.59,0,.041,.041],[0,-.56,0,.043,.043],[0,-.37,0,.04,.04],[0,-.35,0,.037,.037]]);for(let t=0;t<6;t++)B(e,`leather`,[0,-.565+t*.036,0],.044-t*6e-4,.035,.009,[90,0,-8],16)}function _e(e){U(e),z(e,`steel`,[0,.41,-.018],[.96,.065,.065],[0,0,0],.022);for(let t of[-1,1])V(e,`steel`,[[0,.29,-.018,.018,.018],[t*.15,.35,-.018,.018,.018],[t*.32,.41,-.018,.018,.018]],8);for(let t=0;t<10;t++){let n=(t-4.5)*.1;V(e,`steel`,[[n,.415,-.018,.019,.022],[n,.48,-.018,.018,.021],[n,.56,.005,.016,.019],[n,.615,.055,.013,.016],[n,.645,.12,.009,.012],[n,.65,.16,.002,.003]],10)}W(e)}var G=.42;function K(e,t,n){let r=new Map;for(let i=0;i<t.indices.length;i+=3){let a=t.indices.slice(i,i+3),o=ve(t,a,n);for(let i of a){let a=`${i}:${o}`,s=r.get(a);if(s===void 0){s=e.positions.length/3,r.set(a,s),e.positions.push(...t.positions.slice(i*3,i*3+3)),e.normals.push(...t.normals.slice(i*3,i*3+3)),e.colors.push(...t.colors.slice(i*4,i*4+4));let[c,l]=ye(t,i,o,n);e.uvs.push(c,l)}e.indices.push(s)}}}function ve(e,t,n){if(n===`body`)return t.reduce((t,n)=>t+e.positions[n*3+1],0)/3<-.24?1:3;let[r,i,a]=t.map(t=>e.positions.slice(t*3,t*3+3)),o=i.map((e,t)=>e-r[t]),s=a.map((e,t)=>e-r[t]),c=[o[1]*s[2]-o[2]*s[1],o[2]*s[0]-o[0]*s[2],o[0]*s[1]-o[1]*s[0]].map(Math.abs);return c.indexOf(Math.max(...c))}function ye(e,t,n,r){let[i,a,o]=e.positions.slice(t*3,t*3+3),s=r===`body`?-.08:r===`nozzle`?.41:-.13;if(n===3)return[e.uvs[t*2]%.5,.25+(a-s)*G];let c=n===0?o-.02:i,l=n===1?o-.02:a-s;return[.25+c*G,.25+l*G]}var be=[0,.59,.02];function xe(e,t){if(!t||t===`body`){let t=e.positions.length/3,n=u(),r=u(),i=u();V(n,`paint`,[[0,-.341,0,.001,.001],[0,-.34,0,.1,.085],[0,-.325,0,.125,.105],[0,-.29,0,.15,.13],[0,-.23,0,.18,.15],[0,-.08,0,.175,.145],[0,.015,.01,.15,.125],[0,.075,.02,.105,.085],[0,.1,.02,.085,.07]],24),K(e,n,`body`),q(r,[[.3,.085,.07,.035],[.345,.1,.073,.036],[.415,.18,.095,.043],[.49,.238,.106,.045],[.52,.25,.11,.045]],!0),K(e,r,`nozzle`),z(i,`paint`,[0,-.13,.142],[.2,.205,.03],[0,0,0],.012),K(e,i,`panel`),J(e,t,`body`)}if(!t||t===`trim`){let t=e.positions.length/3;q(e,[[.505,.24,.105,.043],[.54,.265,.125,.05],[.58,.265,.125,.05],[.595,.245,.105,.042],[.58,.22,.08,.034]]);let n=e.positions.length/3;V(e,`paint`,[[0,-.277,0,.16,.139],[0,-.271,0,.171,.147],[0,-.245,0,.184,.156],[0,-.239,0,.18,.15]],24),V(e,`paint`,[[0,.112,.02,.087,.072],[0,.118,.02,.098,.082],[0,.146,.02,.098,.082],[0,.152,.02,.087,.072]],24),z(e,`paint`,[0,-.356,0],[.075,.014,.024],[0,0,0],.007),J(e,t,`trim`,n)}if(!t||t===`rubber`){let t=e.positions.length/3;V(e,`rubber`,[[0,.075,.02,.083,.067],[0,.1,.02,.085,.07],[0,.315,.02,.085,.07]],24);for(let t of[.205,.265])V(e,`rubber`,[[0,t-.018,.02,.085,.07],[0,t-.009,.02,.098,.082],[0,t+.009,.02,.098,.082],[0,t+.018,.02,.085,.07]],24);let n=u();V(n,`rubber`,[[0,-.35,0,.001,.001],[0,-.349,0,.075,.062],[0,-.344,0,.085,.071],[0,-.336,0,.085,.071]],24),K(e,n,`panel`),q(e,[[.58,.22,.08,.034],[.49,.2,.069,.03],[.38,.09,.05,.024],[.375,.001,.001,5e-4]]),V(e,`rubber`,[[0,-.245,-.09,.05,.05],[0,-.25,-.22,.05,.05],[0,-.21,-.29,.05,.05],[0,-.14,-.31,.05,.05],[0,-.01,-.3,.05,.05],[0,.035,-.25,.05,.05],[0,.035,-.09,.05,.05]],12);for(let t of[-.185,-.13,-.075])z(e,`rubber`,[0,t,.161],[.14,.024,.009],[0,0,0],.006);J(e,t,`rubber`)}}function q(t,n,r=!1){let i=[],a=[];for(let[e,t,r,a]of n)for(let n=0;n<4;n++){let o=n===0||n===3?1:-1,s=n<2?1:-1;for(let c=0;c<=4;c++){let l=(n+c/4)*Math.PI/2;i.push(o*(t-a)+Math.cos(l)*a,e,.02+s*(r-a)+Math.sin(l)*a)}}for(let e=0;e<n.length-1;e++)for(let t=0;t<20;t++){let n=e*20+t,r=e*20+(t+1)%20;a.push(n,n+20,r,r,n+20,r+20)}if(r){let e=i.length/3;i.push(0,n[0][0],.02);for(let t=0;t<20;t++)a.push(e,t,(t+1)%20)}let o=t.positions.length/3;t.positions.push(...i),t.normals.push(...e(i,a)),t.indices.push(...a.map(e=>e+o));for(let e=0;e<i.length/3;e++){let r=Math.min(n.length-1,Math.floor(e/20));t.uvs.push(.025+e%20/19*.45,.025+r/(n.length-1)*.45),t.colors.push(1,1,1,1)}}function J(e,t,n,r=t){let i=n===`trim`?.5:0,a=n===`rubber`?.5:0;for(let n=t;n<e.positions.length/3;n++){e.uvs[n*2]=i+e.uvs[n*2]%.5,e.uvs[n*2+1]=a+e.uvs[n*2+1]%.5;let t=.74+.26*Math.max(0,-.35*e.normals[n*3]+.6*e.normals[n*3+1]+.65*e.normals[n*3+2]);e.colors.splice(n*4,4,t,t,t,n<r?0:1)}}function Se(e){return r.fromGeometry(e,new s({radius:.78,latitudeBands:24,longitudeBands:64}))}function Ce(e){let t=[],n=[],r=[];for(let e=0;e<=128;e++){let i=e/128*Math.PI*2;for(let e of[.79,1.75])t.push(Math.cos(i)*e,0,Math.sin(i)*e),n.push(i,e);if(e<128){let t=e*2;r.push(t,t+1,t+2,t+1,t+3,t+2)}}return Y(e,t,n,r)}function we(e){let t=1.15,n=Y(e,[-1.15,-1.15,0,t,-1.15,0,t,t,0,-1.15,t,0],[0,0,1,0,1,1,0,1],[0,1,2,0,2,3]);return n.aabb.halfExtents.set(t,t,t),n}function Y(e,t,n,i){let a=new r(e);return a.setPositions(t),a.setUvs(0,n),a.setIndices(i),a.update(),a}var Te=`
attribute vec3 vertex_position;
attribute vec2 vertex_texCoord0;
uniform mat4 matrix_model;
uniform mat4 matrix_viewProjection;
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vRadial;
void main(void) {
    vec4 world = matrix_model * vec4(vertex_position, 1.0);
    vUv = vertex_texCoord0;
    vWorld = world.xyz;
    vRadial = world.xyz - matrix_model[3].xyz;
    gl_Position = matrix_viewProjection * world;
}
`,Ee=`
uniform vec3 view_position;
varying vec3 vWorld;
varying vec3 vRadial;
void main(void) {
    float edge = 1.0 - max(0.0, dot(normalize(vRadial), normalize(view_position - vWorld)));
    float rim = pow(edge, 5.0);
    float photon = pow(edge, 24.0);
    vec3 color = vec3(0.001, 0.0005, 0.004) + vec3(0.35, 0.025, 0.66) * rim;
    color += vec3(0.62, 0.40, 0.75) * photon;
    gl_FragColor = vec4(color, 1.0);
}
`,De=`
uniform float uPhase;
uniform float uPull;
uniform vec4 uMasteryTrim;
uniform vec4 uMasteryGlint;
varying vec2 vUv;

float filament(float distance, float width, float aa) {
    return 1.0 - smoothstep(width, width + aa, abs(distance));
}

void main(void) {
    float angle = vUv.x;
    float radius = vUv.y;
    float aa = max(fwidth(radius) * 1.25, 0.002);
    float flow = angle * 3.0 - uPhase * 4.0;
    float curl = sin(flow + radius * 9.0) * 0.009;
    float inner = filament(radius - 0.91 - curl, 0.012, aa);
    float middle = filament(radius - 1.10 - curl * 1.6, 0.006, aa);
    float outer = filament(radius - 1.38 - curl * 2.0, 0.019, aa);
    float threadPhase = radius * 54.0 + sin(flow + radius * 5.0) * 1.2;
    float streak = pow(0.5 + 0.5 * sin(threadPhase), 8.0);
    streak *= 1.0 - smoothstep(0.7, 2.5, fwidth(threadPhase));
    float sweep = 0.60 + 0.40 * sin(angle * 2.0 - uPhase * 3.0 + radius * 8.0);
    float envelope = smoothstep(0.79, 0.89, radius) * (1.0 - smoothstep(1.14, 1.72, radius));
    float threads = streak * (0.24 + 0.22 * sweep);
    float brightness = inner * 0.95 + middle * 0.60 + outer * 0.38 + threads;
    vec3 violet = mix(vec3(0.38, 0.06, 0.81), vec3(0.69, 0.27, 1.0), sweep * 0.55 + threads * 0.3);
    vec3 color = mix(violet, vec3(0.98, 0.84, 1.0), min(1.0, brightness + uPull * 0.15));
    // Carry the metal finish into the emissive ring's display-space palette.
    float finish = outer * uMasteryTrim.a;
    color = mix(color, sqrt(uMasteryTrim.rgb), finish);
    if (uMasteryGlint.y > 0.0) {
        float arc = smoothstep(0.85, 0.995, cos(angle - uMasteryGlint.x));
        color = mix(color, vec3(1.0, 0.97, 0.86), outer * uMasteryGlint.y * arc);
    }
    float alpha = envelope * (0.76 + brightness * 0.25);
    // A broad, soft shoulder supplies glow on bright grass without a screen-sized post effect.
    alpha += exp2(-38.0 * abs(radius - 0.93)) * 0.20;
    alpha = mix(alpha, 0.98, finish);
    gl_FragColor = vec4(color, min(0.98, alpha));
}
`,Oe=`
attribute vec3 vertex_position;
uniform mat4 matrix_model;
uniform mat4 matrix_viewProjection;
uniform mat4 matrix_viewInverse;
varying vec2 vOffset;
void main(void) {
    vOffset = vertex_position.xy;
    vec3 center = matrix_model[3].xyz;
    float scale = length(matrix_model[0].xyz);
    vec3 world = center + matrix_viewInverse[0].xyz * vOffset.x * scale
        + matrix_viewInverse[1].xyz * vOffset.y * scale;
    gl_Position = matrix_viewProjection * vec4(world, 1.0);
}
`,ke=`
varying vec2 vOffset;
void main(void) {
    float radius = length(vOffset);
    float glow = exp2(-28.0 * abs(radius - 0.79)) * 0.43;
    float lensRadius = length(vec2(vOffset.x, (vOffset.y - 0.04) * 1.06));
    float arcMask = smoothstep(0.16, 0.70, vOffset.y);
    float aa = max(fwidth(lensRadius), 0.002);
    float arc = (1.0 - smoothstep(0.002, 0.002 + aa, abs(lensRadius - 0.98))) * arcMask;
    float arcGlow = exp2(-65.0 * abs(lensRadius - 0.98)) * arcMask * 0.24;
    float fade = 1.0 - smoothstep(1.03, 1.14, radius);
    vec3 color = mix(vec3(0.55, 0.12, 0.95), vec3(0.94, 0.75, 1.0), arc);
    gl_FragColor = vec4(color, (glow + arc * 0.72 + arcGlow) * fade);
}
`;function Ae(){let e=(e,t,n,r=Te)=>{let o=new f({uniqueName:e,vertexGLSL:r,fragmentGLSL:t,attributes:{vertex_position:i,vertex_texCoord0:a}});return o.name=e,n&&(o.blendType=2,o.depthWrite=!1,o.cull=0),p(o),o.update(),o},t=e(`Black hole • event horizon`,Ee,!1),n=e(`Black hole • accretion disk`,De,!0),r=e(`Black hole • photon halo`,ke,!0,Oe);return n.setParameter(`uPhase`,0),n.setParameter(`uPull`,0),n.setParameter(`uMasteryTrim`,[0,0,0,0]),n.setParameter(`uMasteryGlint`,[0,0,0,0]),{core:t,disk:n,halo:r,destroy:()=>{t.destroy(),n.destroy(),r.destroy()}}}var X=`
attribute vec3 vertex_position;
uniform mat4 matrix_model;
uniform mat4 matrix_viewProjection;
uniform vec3 view_position;
uniform float uTime;
uniform float uStrength;
varying vec4 vColor;

vec3 orbit(float seed, float progress) {
    float angle = seed * 6.283185 + progress * (3.8 + seed * 1.4);
    float radius = 0.95 + progress * (1.35 + seed * 0.55);
    float lift = progress * progress * (0.65 + seed * 0.85);
    return vec3(cos(angle) * radius, lift + sin(angle * 1.4) * 0.08, sin(angle) * radius);
}

void main(void) {
    float along = vertex_position.x;
    float seed = fract(vertex_position.z * 0.618034);
    float head = fract(uTime * (0.8 + seed * 0.35) + seed);
    float progress = max(0.0, head - (1.0 - along) * (0.11 + seed * 0.06));
    vec3 point = (matrix_model * vec4(orbit(seed, progress), 1.0)).xyz;
    vec3 next = (matrix_model * vec4(orbit(seed, progress + 0.005), 1.0)).xyz;
    vec3 side = cross(next - point, view_position - point);
    side /= max(length(side), 0.00001);
    float taper = sin(along * 3.141593);
    float width = (0.025 + seed * 0.025) * taper * length(matrix_model[0].xyz);
    point += side * vertex_position.y * width;
    vec3 color = mix(vec3(0.48, 0.12, 0.9), vec3(0.94, 0.78, 1.0), along * 0.8);
    float fade = sin(progress * 3.141593) * taper * uStrength * 0.78;
    vColor = vec4(color, fade);
    gl_Position = matrix_viewProjection * vec4(point, 1.0);
}
`,je=`
varying vec4 vColor;
void main(void) {
    gl_FragColor = vColor;
}
`;function Me(e){let n=new t(`black-hole-particles`),a=new f({uniqueName:`BlackHoleParticles`,vertexGLSL:X,fragmentGLSL:je,attributes:{vertex_position:i}});a.name=`Black hole • escaping wisps`,a.blendType=2,a.depthWrite=!1,a.cull=0,a.setParameter(`uTime`,0),a.setParameter(`uStrength`,0),p(a),a.update();let s=[],c=[];for(let e=0;e<12;e++)for(let t=0;t<5;t++){if(s.push(t/4,-1,e,t/4,1,e),t===4)continue;let n=e*10+t*2;c.push(n,n+1,n+2,n+1,n+3,n+2)}let l=new r(e.graphicsDevice);l.setPositions(s),l.setIndices(c),l.update(),l.aabb.center.set(0,.75,0),l.aabb.halfExtents.set(3,1,3);let u=new o(l,a,n);n.addComponent(`render`,{meshInstances:[u],castShadows:!1,receiveShadows:!1}),n.enabled=!1;let d=0;return{entity:n,update(e,t){if(n.enabled=t>.01,!n.enabled){d=0;return}d+=e,a.setParameter(`uTime`,d),a.setParameter(`uStrength`,t)},destroy(){n.destroy(),a.destroy()}}}function Ne(e){let n=_(),r=new t(`tool-blackHole`);r.once(`destroy`,n.dispose);try{let i=n.use(Ae()),a=new t(`black-hole-floating`);r.addChild(a);let o=e.graphicsDevice;Z(a,`black-hole-core`,Se(o),i.core);let s=Z(a,`black-hole-disk`,Ce(o),i.disk);Z(a,`black-hole-halo`,we(o),i.halo),s.setLocalEulerAngles(18,0,18.5);let c=0,l,u={hold:0,strength:0};r.on(`black-hole:pull`,()=>{r.enabled&&(l||(l=n.use(Me(e)),s.addChild(l.entity)),u.hold=.2)}),r.on(`black-hole:stop`,()=>{u.hold=0});let d=e=>{if(!r.enabled){u.hold=u.strength=0,l?.update(0,0);return}let t=Number.isFinite(e)?Math.max(0,Math.min(e,.1)):0;u.hold=Math.max(0,u.hold-t),u.strength+=(+(u.hold>0)-u.strength)*(1-Math.exp(-t*9)),c=(c+t*(.5+u.strength*2))%(Math.PI*2),a.setLocalPosition(0,Math.sin(c*2)*.055,0),s.setLocalEulerAngles(18+Math.sin(c)*1.5,0,17+Math.cos(c)*1.5),i.disk.setParameter(`uPhase`,c),i.disk.setParameter(`uPull`,u.strength),l?.update(t,u.strength)};return d(0),e.on(`update`,d),n.defer(()=>e.off(`update`,d)),r}catch(e){return r.destroy(),g(n,e)}}function Z(e,n,r,i){let a=new t(n);return a.addComponent(`render`,{meshInstances:[new o(r,i)],castShadows:!1,receiveShadows:!1}),e.addChild(a),a}function Pe(e,n,r){if(n===`blackHole`)return Ne(e);let i=new t(`tool-${n}`),a=n===`vacuum`?[`body`,`trim`,`rubber`].map(t=>Q(e,i,r.vacuum[t],n,t)):[Q(e,i,r.tool,n)];return i.addComponent(`render`,{meshInstances:a,castShadows:!0,receiveShadows:!0}),i}function Q(e,t,n,i,a){let s=u();a?xe(s,a):i===`rake`?_e(s):ge(s);let c=new r(e.graphicsDevice);c.setPositions(s.positions),c.setNormals(s.normals),c.setUvs(0,s.uvs),c.setColors(s.colors),c.setIndices(s.indices),c.update();let l=new o(c,n,t);return l.castShadow=!0,l.receiveShadow=!0,l}var $={height:1.84,radius:.35,skin:.01,stepHeight:.24,supportSeamRadius:.025},Fe=$.height*.5,Ie=$.height-$.radius*2;function Le(e,t,n){if(n.length===0)return;let r=e.device.gl,i=e.impl?.bufferId;if(!r||!i){e.setData(t.buffer);return}r.bindBuffer(r.ARRAY_BUFFER,i);for(let e of n)r.bufferSubData(r.ARRAY_BUFFER,e.fromFloat*Float32Array.BYTES_PER_ELEMENT,t.subarray(e.fromFloat,e.fromFloat+e.floatCount))}async function Re(e,t=!1){let n=await fetch(`assets/startup/${e}`,{priority:t?`low`:`high`});if(!n.ok)throw Error(`Unable to fetch ${e} (HTTP ${n.status})`);let r=new Uint8Array(await n.arrayBuffer());return h(()=>y(r),void 0,t?`optional`:`critical`)}export{ie as _,$ as a,ce as b,I as c,me as d,ue as f,A as g,ae as h,Fe as i,L as l,k as m,Le as n,Pe as o,le as p,Ie as r,be as s,Re as t,he as u,oe as v,j as y};