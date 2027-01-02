import{A,B,D as F,J as et,Jt as i,Lt as a,N as o,P as s,Qt as c,S as l,X as u,Xt as d,Z as f,a as p,dn as m,fn as h,h as g,i as _,k as v,qt as y,r as b,un as x,y as S,zt as C}from"./three-core-CQuQ8BEm.js";import{t as w}from"./three-renderer-8Kdj_vgz.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var T=`forgive.camera.v1`,E=[[60,215],[-42,482],[34,775],[73,1080],[-58,1360],[0,1680]],D=(e,t=0,n=1)=>Math.min(n,Math.max(t,e));function O(e,t,n){let r=D((n-e)/(t-e));return r*r*(3-2*r)}var k=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r)),e=class{constructor(){this.reset()}reset(){this.x=this.z=this.vx=this.speed=this.index=0,this.height=12,this.started=!1}get finished(){return this.index===E.length}get winter(){return O(780,960,-this.z)}get snowpack(){return O(1320,1410,-this.z)}get dust(){return(1-this.winter)*(1-O(2.5,5.5,this.height))}step(e,t,n,r=!1){if(!this.started&&!t&&!n)return;if(this.started=!0,this.index===E.length-1&&r&&this.index++,this.height=k(this.height,12-9.8*n,1.25,e),this.finished){this.vx=k(this.vx,17*t,3,e),this.x=D(this.x+this.vx*e,-164,164),this.speed=k(this.speed,8+17*Math.max(0,n)+4*Math.min(0,n),1.4,e),this.z-=this.speed*e;return}let[i,a]=E[this.index],o=a+this.z,s=i-this.x,c=(1-O(25,36,Math.abs(s)))*D(s*31/Math.max(o,32),-12,12);this.vx=k(this.vx,t*17+c*(1-Math.abs(t)),3,e),this.x=D(this.x+this.vx*e,-164,164);let l=1-O(9,22,Math.abs(s)),u=Math.max(l,O(17,78,o));this.speed=k(this.speed,(15+10*n)*u,2.35,e),this.z=Math.max(-a,this.z-this.speed*e);let d=this.index===E.length-1;a+this.z<=2&&Math.abs(this.x-i)<(d?8:14)&&this.index++}},j=[`wave`,`helix`,`fan`,`vortex`,`ribbon`],M=2.3,ee=.85;function te(e){let t=O(0,1,e);return t+1.6*t*(1-t)*(2*t-1)}var t=class{constructor(e=!1){this.gain=e?.52:1,this.reset()}reset(){this.pulses=[],this.transitions=[],this.weights=new Float64Array(j.length),this.weights[0]=1,this.settled=this.index=this.elapsed=0,this.stretch=this.reach=this.heading=0,this.lean=this.pitch=this.bank=this.dive=this.cruise=0}get shape(){return j[this.index]}nextShape(e){this.index=(this.index+1)%j.length,this.transitions.push({target:this.index,age:0,seconds:e}),this.elapsed=0}pulse(e){this.pulses.at(-1)?.age<.27||(this.pulses.push({origin:D(e),age:0}),this.nextShape(M))}step(e,t,n,r=!0,i=!1,a=0,o=0){this.lean=k(this.lean,t*this.gain,9,e),this.pitch=k(this.pitch,n*this.gain,8,e),this.bank=k(this.bank,this.lean,5.3,e),this.dive=k(this.dive,this.pitch,4.6,e),this.cruise=k(this.cruise,Number(r),2.6,e);let s=Number(i),c=4.4*e,l=Math.exp(-c);if(this.stretch=s+(this.stretch-s+c*(this.reach-s))*l,this.reach=s+(this.reach-s)*l,Math.abs(a)+o>.1){let t=k(this.heading,Math.atan2(a,o),5,e);this.heading+=D(t-this.heading,-1.75*e,1.75*e)}for(let t of this.pulses)t.age+=e;for(;this.pulses[0]?.age>=3.15;)this.pulses.shift();if(r&&(this.elapsed+=e*this.gain),this.elapsed>=9&&this.nextShape(3.6/this.gain),!this.transitions.length)return;let u=this.weights;u.fill(0),u[this.settled]=1;for(let t of this.transitions){t.age+=e;let n=te(t.age/t.seconds);for(let e=0;e<u.length;e++)u[e]*=1-n;u[t.target]+=n}for(;this.transitions.length&&this.transitions[0].age>=this.transitions[0].seconds;)this.settled=this.transitions.shift().target}wave(e){let t=1;for(let n of this.pulses){let r=n.age-ee*Math.abs(n.origin-e),i=O(0,.84,r)*(1-O(.84,M,r));t*=1-i}return this.gain*(1-t)}};function P(e,t){let n=.047*e-.061*t+1.16*Math.sin(.031*e+.032*t+1.6)+.6,r=.026*e+.029*t+1.1*Math.sin(.046*e-.016*t),i=.027*t-.015*e,a=O(750,980,-t);return(1-a)*3.4*(1-Math.sqrt(1.65+1.64*Math.cos(n)))+(2.75+a)*Math.sin(r)+2.3*Math.cos(i)+.55*Math.sin(n*1.57+r*.53)}var n=`
float ground(vec2 p) {
  float a = dot(p, vec2(0.047,-0.061)) + 1.16*sin(dot(p,vec2(0.031,0.032))+1.6) + 0.6;
  float b = dot(p, vec2(0.026,0.029)) + 1.1*sin(dot(p,vec2(0.046,-0.016)));
  float c = 0.027*p.y - 0.015*p.x;
  float w = smoothstep(750.,980.,-p.y);
  return (1.-w)*3.4*(1.-sqrt(1.65+1.64*cos(a))) +
    (2.75+w)*sin(b) + 2.3*cos(c) + 0.55*sin(a*1.57+b*0.53);
}`,I=E.map(([e,t],n)=>({x:e,y:P(e,-t),z:-t,...n===E.length-1?{fir:!0,radius:8,flare:-.36,height:23.5}:{radius:2.45,flare:1.42,height:20}}));function ne(e,t){let n=t-e.y;return e.fir?D(8.8+e.flare*n,1.7,e.radius)*(1-O(e.height,e.height+2,n)):(e.radius+e.flare*(1-O(0,e.height*.48,n)))*(1-O(e.height,e.height+5,n))}function re(){return{x:0,z:0,dx:0,dz:0,side:0,weight:0,yawX:0,yawZ:0,body:null}}function ie(e,t,n,r,i){let a=n.x,o=n.z;(e.body!==t||Math.abs(e.x-a)+Math.abs(e.z-o)>9)&&(e.body=t,e.dx=e.dz=e.side=e.weight=0,e.x=a,e.z=o);let s=e.x+e.dx,c=e.z+e.dz,l=s-t.x,u=c-t.z,d=Math.hypot(l,u);if(d>13+(t.radius+t.flare)*1.38&&!e.dx&&!e.dz&&!e.weight){e.x=a,e.z=o;return}let f=ne(t,n.y),p=t.fir?f+(.46+.22*i)*O(0,1.7,f):f*(1.26+.12*i),m=d-p,h=(1-O(0,t.fir?7:11,m))*O(0,2.3,f),g=1-Math.exp(-(2.65-2.06*h)*r),_=a-e.x-e.dx*g,v=o-e.z-e.dz*g;if(h>0&&d>1e-5){l/=d,u/=d;let n=Math.max(0,-(l*_+u*v)),r=l*v-u*_;!e.side&&n>1e-6&&(e.side=Math.abs(r)<n*.018?Math.sign(i)||1:Math.sign(r));let a=e.side*n*h*.94*(1-O(0,.65,-r*e.side/Math.max(n,1e-5))),o=t.fir?h*(1-O(0,2.8,m)):h;_+=n*o*l-a*u,v+=n*o*u+a*l}else m>=11&&(e.side=0);n.x=s+_,n.z=c+v;let y=Math.hypot(n.x-t.x,n.z-t.z);y<p&&(y<1e-6?n.x=t.x+(i<0?-p:p):(n.x=t.x+(n.x-t.x)*p/y,n.z=t.z+(n.z-t.z)*p/y));let b=Math.hypot(_,v),x=1-Math.exp(-r*9),S=h*D(b/Math.max(.001,r*4));e.weight+=(S-e.weight)*x,b>1e-6&&(e.yawX+=(_/b-e.yawX)*x,e.yawZ+=(v/b-e.yawZ)*x),e.x=a,e.z=o,e.dx=n.x-a,e.dz=n.z-o}var L=7,ae=12,oe=class{constructor(e,t){this.count=e,this.seeds=t,this.near=new Int16Array(e*L),this.leader=new Int16Array(e),this.distances=new Float64Array(L),this.order=Int16Array.from({length:e},(e,t)=>t),this.rank=new Int16Array(e),this.velocity=new Float32Array(e*3),this.offset=new Float32Array(e*3),this.aim=new Float32Array(e*3),this.bank=new Float32Array(e),this.nextBank=new Float32Array(e),this.reset()}reset(){this.near.fill(-1),this.leader.fill(-1),this.offset.fill(0),this.velocity.fill(0),this.aim.fill(0),this.bank.fill(0),this.scan=0,this.credit=0}refresh(e,t,n=0,r=this.count){if(r===0)return;let{count:i,distances:a,near:o,leader:s,order:c,rank:l}=this,u=1/0,d=1/0,f=-1/0,p=-1/0;for(let t=0;t<i*3;t+=3){let n=e[t],r=e[t+2];u=Math.min(u,n),f=Math.max(f,n),d=Math.min(d,r),p=Math.max(p,r)}let m=p-d>f-u?2:0;c.sort((t,n)=>e[3*t+m]-e[3*n+m]);for(let e=0;e<i;e++)l[c[e]]=e;for(let u=n;u<n+r;u++){let n=u%i,r=3*n,d=L*n,f=e[r],p=e[r+1],h=e[r+2],g=t[r],_=t[r+1],v=t[r+2],y=-1,b=1/0;a.fill(1/0);let x=e[r+m];for(let t=-1;t<=1;t+=2)for(let r=l[n]+t;r>=0&&r<i;r+=t){let t=c[r],n=3*t,i=e[n+m]-x;if(i*i>Math.max(a[6],b))break;let s=e[n]-f,l=e[n+1]-p,u=e[n+2]-h,S=s*s+l*l+u*u;if(S<b||S===b&&t<y){let e=s*g+l*_+u*v;e>0&&e*e>.045*S&&(y=t,b=S)}if(S>a[6]||S===a[6]&&t>=o[d+L-1])continue;let C=6;for(;C>0&&(S<a[C-1]||S===a[C-1]&&t<o[d+C-1]);)a[C]=a[C-1],o[d+C]=o[d+C-1],C--;a[C]=S,o[d+C]=t}s[n]=y}}step(e,t,n){if(n<=0)return;let{count:r,near:i,leader:a,offset:o,velocity:s,aim:c,seeds:l}=this,u=Math.min(.065,n);this.credit+=r*ae*u;let d=Math.floor(this.credit);this.credit-=d,this.refresh(e,t,this.scan,d),this.scan=(this.scan+d)%r;let f=Math.exp(-5.8*u),p=1-Math.exp(-7*u),m=1-Math.exp(-16*u),h=Math.min(L,r-1),g=1/Math.max(h,1);for(let n=0;n<r;n++){let r=3*n,d=e[r],_=e[r+1],v=e[r+2],y=l[n*4+1],b=0,x=0,S=0,C=0,w=0,T=0,E=0,D=0,O=0,k=0;for(let r=n*L;r<n*L+h;r++){let n=i[r],a=n*3,o=e[a]-d,s=e[a+1]-_,c=e[a+2]-v;b+=this.bank[n],x+=o,S+=s,C+=c,w+=t[a],T+=t[a+1],E+=t[a+2];let u=.5+.49*(y+l[4*n+1]),f=o*o+s*s+c*c;if(f<u*u){let e=Math.sqrt(1e-4+f),t=(1-e/u)**2/e;D-=t*o,O-=t*s,k-=t*c}}w*=g,T*=g,E*=g,b*=g;let A=0,j=0,M=0,ee=a[n];if(ee>=0){let n=ee*3;b=.42*b+.58*this.bank[ee];let r=.51+.55*l[ee*4+1]+.36*y;A=e[n]-d-t[n]*r,j=e[n+1]-_-t[n+1]*r,M=e[n+2]-v-t[n+2]*r;let i=1/Math.sqrt(1+.34*(A*A+j*j+M*M));A*=i,j*=i,M*=i,w=.49*w+.51*t[n],T=.49*T+.51*t[n+1],E=.49*E+.51*t[n+2]}let te=Math.max(-1,Math.min(1,.72*b+.43*w+.62*(w-t[r])));this.nextBank[n]=this.bank[n]+m*(te-this.bank[n]);let B=1.45*this.bank[n]+A*6.4+x*g*1.65+(w-t[r])*7.5+D*48,P=j*6.4+S*g*1.65+(T-t[r+1])*7.5+O*48,F=M*6.4+C*g*1.65+(E-t[r+2])*7.5+k*48,I=7.8+2.6*(o[r]**2+o[r+1]**2+o[r+2]**2),ne=(1-f)/5.8;s[r]=f*s[r]+ne*(B-I*o[r]),s[r+1]=f*s[r+1]+ne*(P-I*o[r+1]),s[r+2]=f*s[r+2]+ne*(F-I*o[r+2]),o[r]+=u*s[r],o[r+1]+=u*s[r+1],o[r+2]+=u*s[r+2],c[r]+=p*(w+.42*A+.51*D-c[r]),c[r+1]+=p*(T+.42*j+.51*O-c[r+1]),c[r+2]+=p*(E+.42*M+.51*k-c[r+2])}this.bank.set(this.nextBank)}},R=256,z=.375,se=32,ce=223,le=.026,{sin:N,cos:ue}=Math,de=class{constructor(e,t){this.uniforms=e,this.flock=t,this.cell=z,this.field=new Float32Array(R*R),this.scratch=new Float32Array(R*R),this.touched=new Uint16Array(R*R),this.pixels=new Uint8Array(R*R),this.last=new Float32Array(t.heads.count*6),this.origin=new x;let n=new g(this.pixels,R,R,a);n.magFilter=n.minFilter=o,e.sandMap={value:n},e.sandDepth={value:0},e.sandOrigin={value:this.origin},this.reset()}reset(){this.used=0,this.field.fill(0),this.last.fill(0),this.pixels.fill(se),this.uniforms.sandDepth.value=0,this.uniforms.sandMap.value.needsUpdate=!0}update(e,t,n){if(t<=0)return;let{sandMap:r,sandDepth:i,steering:a}=this.uniforms;if(e.winter>=1){i.value&&this.reset();return}if(!e.dust&&!i.value)return;let o=Math.round(e.x/z)-R/2,s=Math.round(e.z/z)-R/2+32,c=o-this.origin.x/z,l=s-this.origin.y/z;this.origin.set(o*z,s*z);let u=this.field;this.field=this.scratch,this.scratch=u,this.field.fill(0);let d=this.touched,f=this.used;if(this.used=0,i.value){let e=Math.exp(-3.7*t);for(let t=0;t<f;t++){let n=d[t],r=n%R-c,i=Math.floor(n/R)-l,a=u[n]*e;if(r<0||r>=R||i<0||i>=R||Math.abs(a)<.5/ce)continue;let o=i*R+r;d[this.used++]=o,this.field[o]=a}}e.dust>0?this.contacts(n,a.value.x,e.dust):this.last.fill(0);let p=!1;this.pixels.fill(se);for(let e=0;e<this.used;e++){let t=d[e],n=Math.round(this.field[t]*ce);this.pixels[t]=Math.max(0,Math.min(255,se+n)),n&&(p=!0)}i.value=p?le:0,p&&(r.value.needsUpdate=!0)}contacts(e,t,n){let{heads:r,dirs:i,clearances:a,group:{seeds:o,bank:s}}=this.flock;for(let c=0;c<r.count;c++){let l=4*c,u=6*c,d=r.getX(c),f=r.getY(c),p=r.getZ(c),m=o[l+1];if((a?a[c]:f-P(d,p))>1.55*m+.3){this.last[u+2]=this.last[u+5]=0;continue}let h=i.getX(c),g=i.getY(c),_=i.getZ(c),v=Math.max(1e-4,Math.hypot(h,_)),y=o[l],b=o[l+3],x=y+e*(7.8+b*2.55),S=.075+.925*O(-.73,.27,N(y+e*(.89+.24*b))),C=.172*o[l+2]+.147*N(e*1.35+y)-.21*h-.15*t-.374*s[c],w=.19+.71*S*N(x),T=-.14+.89*S*N(x-.84),E=.05+.476*ue(w)+.569*ue(T),D=.046+.476*N(w)+.569*N(T)-.305*1.095*.25*ue(x)*S-.048*S*N(x-.33),k=-.305-.088695*(.45+.55*ue(x-.45))*S,A=ue(C),j=N(C);for(let e=-1;e<=1;e+=2){let t=m*(e*E*A-D*j),r=m*(e*E*j+D*A),i=m*k-r*g/v,a=d+h*i-_*t/v,o=p+_*i+h*t/v,s=n*(1-O(.02,.28,f+r*v+m*k*g-P(a,o))),c=u+(e>0?3:0);s>0&&this.stroke(c,a,o,s,.82+.26*m),this.last[c]=a,this.last[c+1]=o,this.last[c+2]=s}}}stroke(e,t,n,r,i){let a=this.last[e]-t,o=this.last[e+1]-n,s=this.last[e+2],c=Math.hypot(a,o),l=s&&c<4?Math.max(1,Math.ceil(c/.42)):1;for(let e=0;e<l;e++){let c=e/l,u=(t+a*c-this.origin.x)/z-.5,d=(n+o*c-this.origin.y)/z-.5,f=i/z;for(let e=Math.max(1,Math.ceil(d-f));e<=Math.min(254,d+f);e++)for(let t=Math.max(1,Math.ceil(u-f));t<=Math.min(254,u+f);t++){let n=((t-u)**2+(e-d)**2)/(f*f);if(n>=1)continue;let i=(r+(s-r)*c)*(1-4*n)*(1-n)**3,a=e*R+t;Math.abs(i)>Math.abs(this.field[a])&&(this.field[a]===0&&(this.touched[this.used++]=a),this.field[a]=i)}}}},r=`
uniform sampler2D sandMap;
uniform vec2 sandOrigin;
uniform float sandDepth;
const float sandCell=${z};
const float maxIndent=${le};
float sandOffset(vec2 q){
  if(sandDepth==0.)return 0.;
  vec2 uv=(q-sandOrigin)/${R*z}.;
  if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))return 0.;
  return sandDepth*(${se}.-255.*textureLod(sandMap,uv,0.).r)/${ce}.;
}`;function V(e=!1,t=!1){let n=[],r=[],i=[];function a(e,t,i,a){return n.push(e,t,i),r.push(a)-1}let o=(e,t,n,r)=>i.push(e,t,n,e,n,r);function s(e,t,n=0,r=8){let i;for(let[s,c,l,u]of e){let e=[];for(let i=0;i<r;i++){let o=i*Math.PI*2/r;e.push(a(n+l*Math.cos(o),c+u*Math.sin(o),s,t))}if(i)for(let t=0;t<r;t++){let n=(t+1)%r;o(i[t],e[t],e[n],i[n])}i=e}}if(e)o(a(-.105,0,-.48,0),a(.105,0,-.48,0),a(.054,0,.368,0),a(-.054,0,.368,0));else{let e=[[-.36,.01,.018,.02],[-.23,.008,.067,.068],[-.09,.013,.103,.096],[.045,.006,.112,.105],[.16,.013,.095,.091],[.21,.044,.076,.08],[.28,.056,.08,.078],[.335,.046,.053,.047],[.354,.04,.02,.02]],n=[[.317,.043,.044,.029],[.377,.04,.027,.021],[.467,.025,.002,.002]];t?(s([e[0],e[1],e[3],e[5],e[6],e[8]],0,0,6),s([n[0],n[2]],3,0,4)):(s(e,0),s(n,3,0,6))}let c=e||t?[0,1]:[0,.24,.59,1];for(let n of[-1,1]){!e&&!t&&s([[.279,.073,.002,.003],[.294,.071,.011,.012],[.305,.067,.002,.003]],4,n*.071,5);let r;for(let[e,t,i,s]of[[.047,.04,.153,-.18],[.19,.058,.186,-.21],[.34,.079,.23,-.191],[.526,.073,.255,-.148],[.65,.05,.196,-.18],[.72,.036,.135,-.207],[.8,.019,.071,-.198],[.874,.011,-.008,-.194],[.958,.019,-.105,-.221],[1.095,.046,-.302,-.309]]){let l=[];for(let r of c){let o=Math.sin(r*Math.PI)*.105*(i-s);l.push(a(n*e,t+o,i+(s-i)*r,1))}if(r)for(let e=0;e+1<l.length;e++)o(r[e],l[e],l[e+1],r[e+1]);r=l}if(!e){for(let e=0;e<4;e++){let t=.59+e*.09;o(a(n*t,.056-e*.013,-.047,1),a(n*(t+.122),.031-e*.008,-.087,1),a(n*(t+.187+e*.002),.017+e*.002,-.247-.02*e,1),a(n*(t+.092),.021-e*.003,-.209-e*.018,1))}for(let e=0;e<4;e++){let t=e/4,r=(e+1)/4;o(a(n*t*.073,.029,-.165,2),a(n*r*.073,.028,-.165,2),a(n*.192*r,.063-.047*r,-.488-.086*r,2),a(n*.192*t,.063-.047*t,-.471-.086*t,2))}}}let u=new A;return u.setIndex(i),u.setAttribute(`position`,new l(n,3)),u.setAttribute(`part`,new l(r,1)),u}var tt=`
${n}

uniform vec3 obstacle, profile;
uniform float winter,snowpack;
uniform sampler2D canopyMap;
float softFloor(float h,float floorY,float w){
  float k=max(w-abs(h-floorY),0.);
  return max(h,floorY)+k*k/(4.*w);
}
vec3 clearWing(vec3 p,vec3 origin){
  if(profile.x>0.){
    float h=p.y-obstacle.y;
    float radius=(profile.x+profile.y*(1.-smoothstep(0.,profile.z*.48,h)))*
      (1.-smoothstep(profile.z,profile.z+5.,h));
    if(profile.y<0.)radius=clamp(8.8+profile.y*h,1.7,profile.x)*(1.-smoothstep(profile.z,profile.z+2.,h));
    vec2 delta=origin.xz-obstacle.xz;
    vec2 n=delta/max(.001,length(delta));
    float depth=dot(p.xz-obstacle.xz,n);
    p.xz+=n*(softFloor(depth,radius,.85)-depth)*smoothstep(0.,.45,radius);
  }
  float canopy=0.;
  if(winter>0. && snowpack<1.){
    float tips=texture2D(canopyMap,p.xz/vec2(180.,108.)).r*(255./200.);
    canopy=smoothstep(0.,.66,winter)*(1.-snowpack)*tips;
  }
  p.y=softFloor(p.y,ground(p.xz)+.09+canopy,.48);
  return p;
}
attribute vec4 seed;
attribute vec3 head,dir;
attribute float part, bank;
uniform float time;
uniform vec2 steering;
#ifdef CAST_SHADOW
${r}
uniform vec3 sun;
varying float opacity;
#endif
varying vec3 pos;
varying float region, span;
void main(){
  vec3 forward=normalize(dir);
  vec3 lateral=normalize(vec3(-forward.z,0.,forward.x));
  vec3 vertical=cross(lateral,forward);
  float beat=seed.x+time*(7.8+seed.w*2.55);
  float activeBeat=.075+.925*smoothstep(-.73,.27,sin(seed.x+time*(.89+.24*seed.w)));
  float roll=.172*seed.z+.147*sin(time*1.35+seed.x)-.21*forward.x-.15*steering.x-.374*bank;
  vec3 side=lateral*cos(roll)+vertical*sin(roll);
  vec3 up=vertical*cos(roll)-lateral*sin(roll);
  vec3 v=position;
  span=abs(v.x);
  if(part==1.){
    float upper=.19+.71*activeBeat*sin(beat);
    float lower=-.14+.89*activeBeat*sin(beat-.84);
    float inner=clamp(span-.05,0.,.476), outer=max(0.,span-.526);
    v.x=sign(v.x)*(.05+inner*cos(upper)+outer*cos(lower));
    v.y+=inner*sin(upper)+outer*sin(lower);
    v.y+=position.z*span*.25*cos(beat)*activeBeat;
    v.z-=.081*span*(.45+.55*cos(beat-.45))*activeBeat;
  }else if(part==2.){
    v.y+=(-v.z-.165)*(.09*sin(beat-.72)*activeBeat+.14*steering.y);
  }
  v.y-=.048*activeBeat*sin(beat-.33);
  float size=seed.y*smoothstep(.98,4.35,distance(head,cameraPosition));
  pos=head+size*(v.x*side+v.y*up+v.z*forward);
  #ifdef CAST_SHADOW
    float h=max(0.,head.y-ground(head.xz));
    opacity=.305*(1.-smoothstep(1.,8.5,h));
    pos.xz-=sun.xz*max(0.,h+pos.y-head.y)*.87;
    pos.y=ground(pos.xz)+sandOffset(pos.xz)+.035;
  #else
    pos=clearWing(pos,head);
  #endif
  region=part;
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,nt=`
uniform vec3 sun;
uniform float winter;
varying vec3 pos;
varying float region,span;
void main(){
  vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
  float lit=dot(n,normalize(sun+vec3(.18,.68,.32)));
  float light=clamp(.481+.31*n.y+.31*lit,0.,1.);
  vec3 white=mix(vec3(.592,.681,.812),vec3(1.,.982,.941),smoothstep(.04,.89,light));
  white+=vec3(.15,.122,.084)*smoothstep(.48,1.05,span);
  white+=vec3(.067,.044,.004)*pow(1.-abs(dot(n,normalize(cameraPosition-pos))),3.);
  // Cool undersides and a warm leading edge keep pearl plumage legible
  // when a bird banks over snow.
  white=mix(white,vec3(.365,.503,.673),winter*(.08+.44*(1.-light)));
  white+=vec3(.15,.104,.05)*winter*smoothstep(.78,1.,light);
  if(region>2.5)white=region>3.5?vec3(.076,.115,.17):vec3(.98,.57,.21)*(.76+.24*light);
  gl_FragColor=vec4(white,1.);
}`;function rt(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296}function it(e,t){return 4.25*Math.sin(e*7.33-2.77-1.05*Math.sin(.52*t))+2.45*Math.sin(3.95*e-2.23+.73*t)+1.26*Math.sin(10.83*e-1.16*t+.38)}function at(e,t,{obstacles:n=I,heightAt:r=()=>0}={}){let a=new m,o=new m,s=new m;t.obstacle={value:a},t.profile={value:o};let c=new x;t.steering={value:c};let l=1800,u=new Float32Array(l),d=rt(45540),f=V();f.instanceCount=385;let p=new Float32Array(4*l),h=new v(new Float32Array(3*l),3).setUsage(S),g=new v(new Float32Array(3*l),3).setUsage(S),_=[];for(let e=0;e<l;++e){let t=d()*6.28,n=e<9,r=n?.072+e*.082:.013+.97*d()**.79,i=n?1.55+d()*.77:(.35+d()**2)*(1.18-.45*r);p.set([t,e>=385?.22+i*.53:i,(d()-.5)*2.16,d()],e*4),_.push({phase:t,u:r,stream:re(),radius:Math.sqrt(d())*(d()>.92?1.63:1),angle:d()*6.28,drift:d()-.5,hero:n})}let y=new oe(l,p),b=new v(y.bank,1).setUsage(S);f.setAttribute(`bank`,b),f.setAttribute(`seed`,new v(p,4)),f.setAttribute(`head`,h),f.setAttribute(`dir`,g);let C=new B(f,new i({uniforms:t,vertexShader:tt,fragmentShader:nt,side:2}));C.frustumCulled=!1,e.add(C);let w=V(!1,!0);w.instanceCount=1415;for(let e of[`head`,`dir`,`bank`,`seed`]){let t=f.getAttribute(e),n=t.array.subarray(385*t.itemSize);w.setAttribute(e,new v(n,t.itemSize).setUsage(t.usage))}let T=new B(w,C.material);T.frustumCulled=!1,e.add(T);let E=function(e,t){let n=V(!0);for(let t of[`head`,`seed`,`dir`,`bank`])n.setAttribute(t,e.getAttribute(t));n.instanceCount=e.getAttribute(`head`).count;let r=new i({uniforms:t,vertexShader:tt,defines:{CAST_SHADOW:1},fragmentShader:`
      varying float opacity;
      void main(){
        gl_FragColor=vec4(.137,.069,.174,opacity);
      }`,side:2,transparent:!0,forceSinglePass:!0,depthWrite:!1}),a=new B(n,r);return a.frustumCulled=!1,a.renderOrder=-1,a}(f,t);e.add(E);let k=new m,A=new m,{sin:j,cos:M}=Math,{offset:ee,aim:te}=y,F=!1;return{update:function(e,i,d,f,m,v=1/60,x){if(F&&v===0)return k;F&&y.step(h.array,g.array,v);let S=1-Math.exp(-11*v),C=x?.bank??0,T=x?.dive??0;c.set(C,T);let B=1/0,I=function(e,t){return t.find(t=>Math.abs(e.z-t.z)<75&&Math.abs(e.x-t.x)<82)}(i,n);I?(a.set(I.x,I.y,I.z),o.set(I.radius,I.flare,I.height)):o.set(0,0,0);let ne=O(0,.66,O(780,960,-i.z))*(1-(t.snowpack?.value??0)),re=O(2,11,f),L=.5-.5*M(e*.49),ae=.5-.5*M(e*.358),oe=34.6-(4.2+4.5*re)*L+4.6*m,R=(-1.015*ae+.274*j(.49*e))*(.42+.58*re),z=M(R),se=j(R),ce=.5+.5*j(e*.838-.46),le=j(.54*e+.65),N=x?.stretch??0,ue=x?.heading??0,de=j(ue),et=-M(ue),[V,tt,nt,rt,at]=x?.weights??[1,0,0,0,0];for(let t=0;t<l;t++){let n=_[t],a=3*t,o=x?.wave(n.u)??0,c=n.u+.037*j(n.phase+e*(.44+.19*n.drift))+.031*j(10.2*n.u-.84*e)*j(Math.PI*n.u),l=n.angle+c*5.64+e*(.47+.155*n.drift),y=Math.max(.12,j(Math.PI*D(c))),b=.55+.45*j(8.9*c-1.12*e-1.4),w=(.32+.8*Math.sqrt(y))*(.67+.61*b),E=n.radius*w*(6.35+1.4*L+m*1.8+1.95*o),O=E*M(l),ae=E*.46*j(l),R=.82+.77*j(5.8*c-.91*e)+.49*M(e*.41),ue=O*j(R)+ae*M(R),H=O*M(R)-ae*j(R),ot=L*j((c-.48)*5.36-.86*j(e*.54)),st=oe*(c-.525)+2.55*ot-1.48*le*M(6.6*c+.83*e),ct=it(c,e)+(c-.5)*3.3+ue+.42*j(n.phase+e*1.2),lt=st*z-ct*se,ut=st*se*.72+ct*z,dt=H*1.28+1.43*M(7.1*c+.77*e)+(t===5?-3.2:n.hero?-6.45:0),U=(c-.48)*(15+4.5*ce)+dt,en=1.4*(lt+O*.23+M(l)*.94);if(V!==1){let t=c-.525,r=n.phase<Math.PI?-1:1,i=8.7*c-.83*e,a=Math.PI*c,o=t*t*4,s=10.4*c-.85*e;en=V*en+tt*t*43+nt*t*(42+6*ce)-rt*20*M(a)+at*(t*41+3*j(s*.5))+(1-V)*(.52*O+1.15*ot),ut=V*ut+tt*r*6.4*j(i)+nt*(13*o-4+1.8*j(6*c+e))+rt*(r*7.8*j(a)+t*4*le)+at*(6.4*j(s)+5*t)+(1-V)*(.51*ue+.16*ct),U=V*U+tt*(t*10+r*6*M(i))+nt*(7-17*o)+rt*12*t+at*(t*16+4*M(s))+(1-V)*.86*dt}U*=1+.34*T;let tn=o?o*j(n.phase+4.3*e+c*13):0,nn=en*(1-.24*T+.15*o)+dt*(.24*d+.19*C)+o*1.94*M(l)+tn,rn=U-o*1.32*j(l);if(N){let t=.27*(en-38*(c-.525))+.86*O+2.7*j(7*c-.95*e),n=47*(c-.46)+.54*U+.13*dt;nn+=N*(de*n-et*t-nn),rn+=N*(-et*n-de*t-rn)}let an=i.x+nn+ee[a],W=i.z-rn+ee[a+2],on=o*(1.19+2.65*j(l)+.15*ut)+.83*tn,sn=ut*(1-.12*T-.24*N)-d*4*(c-.5)-C*en*.235-T*U*.13+on+ee[a+1],cn=i.y+sn,ln=f+sn*.39+.43*j(l)+.38*o+.5*ee[a+1];I?(s.set(an,cn*re+(P(an,W)+ln)*(1-re),W),ie(n.stream,I,s,v,n.drift*2),an=s.x,W=s.z):n.stream.body&&(n.stream.body=null,n.stream.weight=0);let un=P(an,W),dn=cn*re+(un+ln)*(1-re),er=un+.48+.235*p[t*4+1]+(ne>0?ne*r(an,W):0),tr=Math.max(dn,er)+Math.max(0,1.4-Math.abs(dn-er))**2/5.6;if(u[t]=tr-un,B=Math.min(B,tr-un),F){let e=(an-h.array[a])/v,t=(tr-h.array[a+1])/v,n=(W-h.array[a+2])/v,r=Math.max(11,-n);A.set(.68*e/r+.47*te[a]+.085*d,.62*t/r+.46*te[a+1]-.044*T,Math.min(-.35,-.62+.38*te[a+2])).normalize()}else A.set(.26*M(6.4*c-.55*e)+d*.75+.12*M(l),.21*M(7.5*c-.74*e)+.11*j(l)-.15*T,-1).normalize();if(h.setXYZ(t,an,tr,W),n.stream.weight>0){let e=n.stream.weight;A.x=A.x*(1-e)+n.stream.yawX*e,A.z=A.z*(1-e)+n.stream.yawZ*e,A.y*=1-.65*e,A.normalize()}F&&(A.x=g.array[a]+S*(A.x-g.array[a]),A.y=g.array[a+1]+S*(A.y-g.array[a+1]),A.z=g.array[a+2]+S*(A.z-g.array[a+2]),A.normalize()),g.setXYZ(t,A.x,A.y,A.z),t===5&&k.set(an,tr,W)}return F||=(y.refresh(h.array,g.array),y.aim.set(g.array),!0),E.visible=B<8.5,h.needsUpdate=g.needsUpdate=b.needsUpdate=!0,w.attributes.head.needsUpdate=w.attributes.dir.needsUpdate=w.attributes.bank.needsUpdate=!0,k},heads:h,dirs:g,group:y,clearances:u,pick:function(e,t,n){let r=1/0,i=.5;for(let a=0;a<l;a++){if(s.fromBufferAttribute(h,a),s.distanceToSquared(e.position)<1||(s.project(e),s.z<-1||s.z>1||Math.abs(s.x)>1||Math.abs(s.y)>1))continue;let o=((s.x+1-2*t)*e.aspect)**2+(1-s.y-2*n)**2;o<r&&(r=o,i=_[a].u)}return i},reset:function(){F=!1,y.reset();for(let e of _)e.stream=re()}}}var H=36,ot=5,st=3,ct=180,lt=108,ut=`
attribute vec4 patchData;
uniform float winter, time, snowpack;
varying vec3 colorField;
${n}

void main(){
  vec2 q = patchData.xy + modelMatrix[3].xz;
  float dist = distance(q,cameraPosition.xz);
  float h = ground(q);
  float facing = (ground(q + vec2(-.355,.43)) - h)*2.;
  float light = smoothstep(-.19,.09,facing);
  float meadow = .5 + .25*sin(q.x*.217+sin(q.y*.15))+.25*sin(q.y*.281-q.x*.076);
  float grow = smoothstep(0.,.66,winter)*(1.-snowpack)*(1.-smoothstep(46.,78.,dist));
  float height = (.19+.52*patchData.z+.24*meadow)*grow;
  float sway = sin(dot(q,vec2(.35,.17))-time*2.05)
    + .55*sin(dot(q,vec2(.31,-.76))-time*1.57);
  // Individual blades bend in the same breeze but have different lengths and stiffness.
  float blade = sin(17.*position.z + patchData.z*13. + patchData.w*18.);
  float y = position.y*(.89+.23*blade);
  vec3 p = vec3(q.x,h-.042,q.y);
  p.x += height*(position.x*(1.+patchData.w) + y*y*(.35+.15*sway+patchData.w*.24+.21*blade));
  p.y += y*height;
  // Different fixed blade angles keep the meadow visible from the side.
  float twist = 2.8*patchData.w;
  p.z += height*(position.z + position.x*twist);

  vec3 sage = mix(vec3(.145,.38,.357),vec3(.663,.736,.339),light);
  vec3 straw = mix(vec3(.451,.349,.24),vec3(.956,.682,.263),light);
  vec3 tips = mix(sage,straw,smoothstep(.48,.88,meadow));
  colorField = mix(sage*.7, tips, smoothstep(.0,.84,y))+.091*blade*y;
  colorField += vec3(.28,.245,.122)*y*patchData.z;

  #ifdef COTTON
    p += vec3(uv,uv.x*twist) * height;
    colorField = mix(vec3(.66,.51,.324),vec3(1.,.984,.852),smoothstep(-.102,.0,uv.y));
  #endif
  colorField = mix(colorField,vec3(.93,.795,.747),1.-exp(-max(0.,dist-15.)*.0067));
  gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
}`,dt=`
varying vec3 colorField;
void main(){
  gl_FragColor = vec4(colorField,1.);
}`,U=256,en=`
${r}
uniform float winter,snowpack;
uniform vec3 sun,center;
uniform vec4 beacon,wake;
uniform sampler2D crystals;
varying vec3 p;
varying vec2 slope;
varying float shade,crest;

// Linear interpolation across triangular cells gives small, chiseled
// patches of colour. The material stays fixed in world coordinates.
float facet(vec2 q){
  q.x+=q.y*.55;
  vec2 i=floor(q), f=fract(q);
  float a=hash(i), b=hash(i+vec2(1,0)), c=hash(i+vec2(0,1)), d=hash(i+1.);
  return a+(b-a)*f.x+(c-a)*f.y+max(0.,f.x+f.y-1.)*(a-b-c+d);
}

// Short, asymmetrical ripples on windward slopes give way to longer
// folds on the sheltered side. Suppress each octave before it aliases.
float ridge(float phase){
  float detail=1.-smoothstep(1.05,3.05,fwidth(phase));
  return sin(phase+.38*sin(phase))*detail;
}

vec2 ripples(vec2 wind,float low,float middle){
  float lee=smoothstep(-.14,.16,dot(slope,vec2(-.55,.84))+.27*(low-.5));
  float sweep=sin(.63*wind.x+.37*wind.y);
  float a=wind.y+.32*sweep+2.1*low+.167*middle;
  float b=wind.y*.89+wind.x*.32+.46*sweep+2.5*low+.17*middle+.48*p.y;
  float shortWave=ridge(a*mix(10.4,6.2,winter));
  float longWave=ridge(b*mix(7.23,3.8,winter));
  float strength=.27+.73*smoothstep(.27,.66,middle+.31*(low-.5));
  return mix(vec2(-.55,.84)*shortWave,vec2(-.23,.974)*longWave,lee)
    *strength*mix(.103,.032,winter);
}

// Measure distance to a grain in the plane perpendicular to the view.
// Keep the core round at grazing angles and soften the halo at cell edges.
// The two channels hold the white core and its tinted halo, respectively.
vec2 sparkle(float frequency,float offsetSeed,vec3 halfDir,vec3 ray,float size,float footprint){
  float visible=1.-smoothstep(.095,.32,footprint*frequency);
  if(visible<=0.)return vec2(0.);
  vec2 cell=p.xz*frequency+offsetSeed;
  vec4 seed=texelFetch(crystals,ivec2(floor(cell)) & 255,0);
  vec2 st=fract(cell)-.5;
  visible*=1.-smoothstep(.37,.5,max(abs(st.x),abs(st.y)));
  vec2 offset=st-.64*(seed.xy-.5);
  vec3 stepToGrain=vec3(offset.x,dot(offset,slope),offset.y);
  vec3 projected=(stepToGrain-ray*dot(ray,stepToGrain))/(size*frequency);
  float r2=dot(projected,projected);
  // Distribute facet normals over a cap, including the high tilts that
  // catch sidelight on a bank.
  float azimuth=seed.z*6.283185;
  float up=.19+.81*seed.w;
  vec2 axis=vec2(cos(azimuth),sin(azimuth))*sqrt(max(0.,1.-up*up));
  vec3 cut=vec3(axis.x,up,axis.y);
  float flash=pow(max(0.,dot(cut,halfDir)),37.);
  vec2 uv=(mat3(viewMatrix)*projected).xy;
  float star=exp2(-.088*r2-5.*min(uv.x*uv.x,uv.y*uv.y))*flash*flash;
  return visible*flash*vec2(1.68*exp2(-1.24*r2)+.45*star,.43*exp2(-.19*r2));
}

void main(){
  vec3 eye=p-cameraPosition;
  float d=length(eye);
  vec3 r=eye/d;
  vec2 q=p.xz;
  float glare=pow(max(0.,dot(sun,r)),10.);
  float footprint=max(length(dFdx(q)),length(dFdy(q)));
  float soft=smoothstep(65.,224.,d);
  float detail=(1.-soft)*(1.-smoothstep(.19,.75,footprint));

  vec2 wind=vec2(q.x*.84+q.y*.55,q.y*.84-q.x*.55);
  float low=mix(facet(wind*.061),noise(q*.076),winter*.81);
  vec2 brush=mix(wind*vec2(.27,.83),vec2(.32*q.x-.16*q.y,.14*q.x+.29*q.y),winter)+low*1.15;
  float middle=mix(facet(brush),.5,max(soft,smoothstep(.49,2.6,footprint)));
  float fine=mix(.5,facet(brush*4.23),detail);
  float scatter=.6*low+.32*middle+.08*fine;

  // The fine and coarse grains overlap as the camera comes down to skim the sand.
  vec3 grainNormal=texture2D(crystals,q*(8.7/${U}.)).rgb-.5;
  grainNormal+=texture2D(crystals,wind*(31./${U}.)).rgb-.5;
  vec2 relief=ripples(wind,low,middle)*(1.-.89*snowpack)+grainNormal.rg*(.108-.052*snowpack);
  // Resolve the small scratches at material resolution, even where the
  // terrain grid is coarser. Keep the granular layer above the bent surface.
  vec2 tilt=slope;
  float pressed=0.;
  if(sandDepth>0.){
    vec2 e=vec2(sandCell,0.);
    pressed=-sandOffset(q)/maxIndent;
    tilt+=vec2(sandOffset(q+e.xy)-sandOffset(q-e.xy),
               sandOffset(q+e.yx)-sandOffset(q-e.yx))/(2.*e.x);
    relief*=1.-.23*max(0.,pressed);
  }
  vec2 incline=-tilt+relief*detail;
  vec3 n=normalize(vec3(incline.x,1.,incline.y));
  vec3 base=normalize(vec3(-tilt.x,1.,-tilt.y));

  // Steepen the light response of the faces while keeping long shadows
  // from the terrain horizon. Distant penumbrae gradually open out.
  float facing=dot(n,sun)-sun.y;
  float penumbra=.044+.145*soft;
  float sunlit=smoothstep(.01-penumbra,.01+penumbra,shade+.018*(scatter-.5));
  float edge=smoothstep(.026,.145+.095*soft,crest)*(1.-soft);
  vec3 shadow=mix(vec3(.305,.112,.226),vec3(.735,.286,.225),smoothstep(-.36,.1,facing));
  vec3 sand=mix(vec3(.834,.328,.147),vec3(.985,.62,.252),smoothstep(-.17,.15,facing));
  sand=mix(sand,vec3(.999,.772,.436),smoothstep(.11,.48,facing));
  vec3 col=mix(shadow,sand,sunlit);
  // Compacted grains catch a little less light, loose grains along the lip more.
  col*=1.-.085*pressed;
  col+=vec3(.115,.118,.106)*edge*(.45+.55*sunlit);
  col+=vec3(.098,.094,.072)*(scatter-.5);
  col+=.043*(fine-.5)+.074*grainNormal.b*detail;

  float mineral=1.;
  if(winter>0.){
    // Broad drifts with a ragged, thin edge, blue shade and peach sunlight.
    float pack=.51*noise(q*.042+5.7)+.27*low+.15*middle+.07*fine+.012*p.y;
    float cover=smoothstep(.40-.075*soft,.49+.075*soft,pack+.04*grainNormal.b*detail+.78*snowpack);
    vec3 snow=mix(vec3(.208,.383,.588),vec3(.535,.705,.828),smoothstep(-.29,.071,facing));
    snow=mix(snow,vec3(.966,.892,.842),sunlit*smoothstep(-.125,.29,facing));
    snow+=vec3(.111,.087,.072)*(middle-.5)+.06*(fine-.5)+.075*grainNormal.b*detail;
    if(snowpack>0.){
      // Wind-polished banks catch the last peach light along their lips.
      // Keep the hollows blue so the white wings stay legible in flight.
      float drift=noise(wind*vec2(.048,.235)+1.45*low);
      float bank=facing+.066*(drift-.5)+.046*(pack-.5);
      vec3 powder=mix(vec3(.278,.411,.701),vec3(.652,.769,.927),smoothstep(-.23,.105,bank));
      powder=mix(powder,vec3(1.,.865,.816),sunlit*smoothstep(.018,.265,bank));
      powder+=vec3(.117,.092,.062)*edge+.066*(drift-.5)+.048*(middle-.5);
      powder+=(.075*grainNormal.b+.025*(fine-.5))*detail;
      snow=mix(snow,powder,snowpack);
    }
    // Once the valley is buried, skip both scales of grass detail.
    if(snowpack<1.){
      float field=.61*low+.225*middle+.125*fine+.02;
      float tiles=facet(vec2(q.x*1.4+q.y*.36,q.y*1.09));
      float blades=facet(vec2(q.x*5.63+q.y*1.12,q.y*3.42));
      float tuft=smoothstep(.47,.61,.59*tiles+.41*blades);
      float light=-dot(slope,sun.xz);
      vec3 cold=mix(vec3(.038,.164,.232),vec3(.122,.349,.378),smoothstep(-.26,.04,light));
      vec3 moss=mix(vec3(.119,.329,.308),vec3(.403,.606,.295),smoothstep(-.16,.162,light));
      moss=mix(moss,vec3(.882,.622,.197),smoothstep(.526,.58+.08*soft,field)*.86);
      moss=mix(moss,vec3(.696,.284,.151),smoothstep(.64,.686+.08*soft,field));
      vec3 green=mix(cold,moss,sunlit);
      green+=.09*(middle-.5)+.058*(fine-.5)+.054*(low-.5);
      green+=vec3(.077,.085,.053)*(tuft-.52)*detail;
      green+=vec3(.13,.114,.096)*(blades-.5)*(1.-smoothstep(.08,.315,footprint));
      snow=mix(green,snow,cover);
    }
    col=mix(col,snow,winter);
    mineral=mix(1.,cover,winter);
  }

  // Use the smooth dune normal on silhouettes. The broad solar reflection
  // breaks into smaller bands on the wind-cut normal underneath.
  float rim=pow(1.-clamp(dot(base,-r),0.,1.),4.);
  float sheen=pow(max(0.,dot(reflect(r,n),sun)),mix(13.,9.,winter));
  vec3 rimLight=mix(vec3(1.,.66,.38),vec3(.70,.92,1.),winter);
  vec3 sunLight=mix(vec3(1.,.825,.483),vec3(1.,.91,.815),winter);
  vec3 reflectance=max(rimLight*rim*.39,sunLight*sheen*.75*(.21+.79*sunlit));
  reflectance*=1.-.36*winter;
  col+=(1.-col)*reflectance*mineral*(1.-soft);

  vec3 halfDir=normalize(sun-r);
  float size=d*max(.00145,1.1*length(dFdx(r)));
  vec2 glints=sparkle(1.63,0.,halfDir,r,size,footprint)
    +sparkle(7.8,97.,halfDir,r,size,footprint);
  vec3 halo=mix(vec3(1.,.57,.094),vec3(.38,.77,1.),winter);
  col+=(glints.x+halo*glints.y)*mineral*(.66+.2*sunlit+.42*sheen+.12*snowpack)*detail;
  vec2 v=q-center.xz+sun.xz*max(0.,center.y-p.y)*.87;
  float shadowCloud=exp(-dot(v*vec2(.055,.105),v*vec2(.055,.105)));
  col*=1.-.145*shadowCloud;
  vec3 mist=mix(vec3(1.,.632,.392),vec3(.765,.794,.798),winter);
  mist=mix(mist,vec3(.681,.709,.865),snowpack);
  float fog=1.-exp(-max(0.,d-24.)*.0059-.26*soft);
  col=mix(col,mist,fog*.96);
  col+=vec3(.28,.224,.132)*glare*fog*(1.-.45*snowpack);
  float glow=beacon.w*exp(-length(q-beacon.xz)*.125)+wake.w*exp(-length(q-wake.xz)*.125);
  col+=vec3(.51,.43,.24)*glow;
  gl_FragColor=vec4(col+grain()*mix(.015,.005,soft),1.);
}`,tn=`
float hash(vec2 p) {
  vec3 v = fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  v += dot(v, v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+1.),f.x), f.y);
}
float grain(){return fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;}
`,nn=`
varying vec3 ray;
void main(){
  ray=position;
  vec4 projected = projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
  gl_Position = projected.xyww;
}`,rn=`
varying vec3 ray;
uniform float winter, snowpack, time;
uniform sampler2D skyTex;
uniform vec3 sun;
${tn}

vec3 crag(vec2 p, float aa) {
  p.x-=p.y*.48;
  vec2 cell=floor(p), q=fract(p);
  float a=hash(cell);
  float b=hash(cell+vec2(1,0));
  float c=hash(cell+vec2(0,1));
  float d=hash(cell+vec2(1,1));
  vec2 slope=vec2(b-a,c-a);
  float v=a+dot(slope,q), kink=d-b-c+a;
  float t=q.x+q.y-1.;
  v+=kink*max(0.,t);
  // Filter the normal at shared triangle edges over the local focus radius.
  vec2 edge=min(q,1.-q);
  float diagonal=clamp(min(edge.x,edge.y),.0001,aa);
  slope+=kink*smoothstep(-diagonal,diagonal,t);
  if (min(edge.x,edge.y)<aa) {
    vec2 halfCell=step(vec2(.5),q);
    float nx=hash(cell+vec2(-1.,1.)+halfCell.x*vec2(3.,-1.));
    float ny=hash(cell+vec2(1.,-1.)+halfCell.y*vec2(-1.,3.));
    vec2 nearSlope=mix(vec2(c-nx,b-ny),vec2(nx-b,ny-c),halfCell);
    slope=mix((nearSlope+slope)*.5,slope,smoothstep(vec2(.0),vec2(aa),edge));
    slope*=smoothstep(0.,aa,length(edge));
  }
  return vec3(v,slope.x,slope.y-.48*slope.x);
}

vec3 mountains(vec3 sky, vec3 r, float winter, float haze, vec3 light, float pixel) {
  float y=r.y;
  if(y>.32) return sky;
  if(y<-.04) return mix(sky,light,.51);
  // A circular path through the relief closes exactly at the rear meridian.
  vec2 dir=normalize(r.xz);
  vec2 right=vec2(-dir.y,dir.x);
  float side=smoothstep(-.21,.21,dot(right,sun.xz))*2.-1.;
  float valley=mix(.32,1.,smoothstep(.02,.31,length(dir-sun.xz)));
  vec3 dark=mix(vec3(.258,.071,.194),vec3(.036,.162,.241),winter);
  vec3 bright=mix(vec3(1.,.465,.294),vec3(.427,.662,.643),winter);
  vec3 air=mix(vec3(1.,.72,.603),vec3(.644,.808,.93),winter);
  dark=mix(dark,vec3(.103,.155,.321),snowpack);
  bright=mix(bright,vec3(.53,.614,.82),snowpack);
  air=mix(air,vec3(.604,.658,.875),snowpack);
  air=mix(air,light,.72*haze);
  float summit=smoothstep(.017,.116,y);

  for(int i=0;i<3;i++){
    float layer=float(i);
    float depth=1.-.38*layer;
    float shift=cameraPosition.x*(.00046+.00033*layer)+cameraPosition.z*.000046;
    vec2 ring=normalize(dir+right*shift);
    vec2 tangent=vec2(-ring.y,ring.x);
    vec2 p=ring+vec2(0.,1.);
    // Widen the filter for the skyline and the rock faces together.
    float blur=pixel*.75+depth*(.0008+.0047*summit);
    float scale=.19+.068*winter-.04*layer+.053*snowpack;
    float shoulder=max(0.,1.-3.94*length(ring-vec2(-.346,-.939)));
    float base=.024-.012*layer+.104*shoulder*depth*depth;
    // Skip the noise field above its highest possible blurred silhouette.
    if(y>(base+scale*.668)*valley+2.24*blur) continue;

    vec2 seed=vec2(15.43+17.4*layer,56.+31.*layer);
    float bend=noise(p*8.+seed.yx)-.5;
    vec2 q=p+tangent*(y*(.29-.185*layer)+.025*bend)-ring*(.255*y);
    vec3 block=crag(q*5.68+seed,blur*5.68);
    vec3 spur=crag((q+tangent*(.19*y))*14.37-seed,blur*14.37);
    vec3 ribs=crag((q-tangent*(.36*y))*37.54+seed,blur*37.54);
    vec3 cuts=crag(q*86.31-seed,min(.46,blur*86.31));
    float fine=1.-.63*summit*depth;
    float bulk=.55*block.x+.264*spur.x+.128*ribs.x+.058*mix(.5,cuts.x,fine);
    float height=(base+scale*(bulk-.332))*valley;

    // Convert the angular filter radius to vertical coverage, accounting
    // for steep shoulders without sampling the mountain a second time.
    vec2 grad=(.55*5.68)*block.yz+(.264*14.37)*spur.yz
             +(.128*37.54)*ribs.yz+(.058*86.31)*fine*cuts.yz;
    float slope=dot(grad,tangent)*scale*valley;
    float radius=blur*sqrt(1.+min(slope*slope,4.));
    float inside=smoothstep(-radius,radius,height-y);
    if(inside<=0.) continue;

    vec2 delta=p-tangent*(.51*y-.036*bend)-ring*(1.07*y);
    vec3 face=crag(delta*15.4+seed,blur*15.4);
    vec3 shelf=crag(delta*56.2-seed,blur*56.2);
    vec2 planes=1.01*block.yz+.81*spur.yz+.43*ribs.yz+.19*fine*cuts.yz;
    planes+=.67*face.yz+.45*shelf.yz;
    float facing=-dot(planes,tangent)*side;
    float sunlit=smoothstep(-.48,.63,facing-.22*dot(face.yz,ring));
    float fill=.038+sunlit*(.53-.064*layer)+.164*ribs.x+.126*cuts.x;
    vec3 col=mix(dark,bright,fill);
    col+=vec3(.17,.14,.08)*sunlit*smoothstep(.38,.72,shelf.x+.17*ribs.x);
    float snowLine=.046+.054*face.x+.029*shelf.x+.03*cuts.x+.014*layer-.1*snowpack;
    float snow=smoothstep(snowLine-.011,snowLine+.01,y+.018*sunlit);
    vec3 ice=mix(vec3(.393,.537,.719),vec3(1.,.938,.803),sunlit);
    vec3 frost=mix(vec3(.325,.435,.70),vec3(1.,.866,.822),sunlit);
    frost+=.13*(shelf.x-.5)+.1*(ribs.x-.5);
    col=mix(col,mix(ice,frost,snowpack),snow*winter);
    float fog=.42-.205*layer+.24*haze+.12*depth*summit;
    col=mix(col,air,fog);
    float mist=1.-smoothstep(-.009,.082+.021*face.x-.016*layer,y);
    col=mix(col,air,(.31+.43*depth)*mist);
    sky=mix(sky,col,inside);
  }
  return mix(sky,light,.51*(1.-smoothstep(-.028,.016,y)));
}

// Differentiate the ray before wrapping the longitude so a one-pixel
// angle jump never selects the coarsest cloud mip level.
vec2 skyGradient(vec3 r, vec3 d){
  return vec2(.655*(r.x*d.z-r.z*d.x)/max(.1,dot(r.xz,r.xz)),2.54*d.y);
}
vec3 skyColor(vec3 r, float x, vec2 dx, vec2 dy, vec3 light){
  vec2 uv=vec2(.5+x*.655+.014*sin(time*.052), clamp(r.y*2.54+.013,0.,1.));
  vec3 sky = textureGrad(skyTex,vec2(1.-abs(mod(uv.x,2.)-1.),uv.y),dx,dy).rgb;
  if(dot(sky,sky)<.01) sky=mix(vec3(1.,.72,.42),vec3(.095,.52,.58),smoothstep(0.,.34,r.y));
  sky = mix(sky,vec3(.056,.31,.39),smoothstep(.298,.389,r.y));
  sky = mix(sky, sky*vec3(.83,.97,1.04)+vec3(.04,.04,.12),winter);
  if(snowpack>0.){
    // Keep the painted clouds as the sky deepens towards blue hour.
    float cloud=smoothstep(.16,.86,sky.r);
    float altitude=smoothstep(.01,.39,r.y);
    vec3 dusk=mix(vec3(.886,.616,.682),vec3(.103,.177,.377),altitude);
    vec3 frost=mix(vec3(.997,.768,.685),vec3(.62,.58,.805),altitude);
    sky=mix(sky,mix(dusk,frost,cloud*.78),snowpack);
  }
  float s = length(r-sun);
  sky = mix(sky,light, (1.-smoothstep(.0,.21,r.y))*.45);
  sky += vec3(1.,.745,.286)*exp(-5.*s)*(.56-.21*snowpack);
  sky += vec3(.28,.27,.21)*exp(-19.*s);
  sky = mix(sky,vec3(1.,1.,.898),1.-smoothstep(.045,.0465,s));
  return sky;
}
void main(){
  vec3 r = normalize(ray);
  float x = atan(r.x,-r.z);
  vec2 dx=skyGradient(r,dFdx(r)), dy=skyGradient(r,dFdy(r));
  float pixel=clamp((abs(dx.x)+abs(dy.x))/.655,.0004,.003);
  // Crossfade both ends of the panorama across the rear meridian.
  bool seam=abs(x)>2.92 && r.y<.39;
  float angle=seam ? atan(-r.x,r.z)+3.14159265 : x;
  float blend=smoothstep(2.94,3.3431853,angle);
  vec3 sky=vec3(0.);
  vec3 light=mix(vec3(1.,.685,.412),vec3(.98,.785,.74),winter);
  light=mix(light,vec3(.872,.754,.859),snowpack);
  // Only the cloud texture wraps. The mountain field is already circular.
  int samples=seam ? 2 : 1;
  for(int i=0;i<samples;i++){
    sky=mix(sky,skyColor(r,angle,dx,dy,light),i==0 ? 1. : blend);
    angle-=6.2831853;
  }
  sky=mountains(sky,r,winter,exp(-1.85*length(r-sun)),light,pixel);
  gl_FragColor=vec4(sky+grain()*.015,1.);
}`,an=`
varying vec3 p;
varying vec2 slope;
varying float shade,crest;
uniform vec3 sun;
${n}
${r}
void main(){
  vec2 q=position.xz+cameraPosition.xz;
  float y=ground(q);
  slope=(vec2(ground(q+vec2(.12,0.)),ground(q+vec2(0.,.12)))-y)/.12;
  // Height of the horizon towards the sun at increasing distances.
  // Interpolating this angle also gives the far penumbra a softer edge.
  float nearY=ground(q+sun.xz*2.);
  float horizon=(nearY-y)*.5;
  float distanceToSample=5.;
  for(int i=0;i<6;++i){
    float h=ground(q+sun.xz*distanceToSample);
    horizon=max(horizon,(h-y)/distanceToSample);
    distanceToSample*=1.65;
  }
  shade=sun.y-horizon;
  crest=y-.5*(nearY+ground(q-sun.xz*2.));
  p=vec3(q.x,y+sandOffset(q),q.y);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,W={transparent:!0,depthWrite:!1,blending:2};function on(e,t,n){let r={value:new h(0,0,0,0)};t[n]=r;let a=new i({...W,uniforms:{time:t.time,anchor:r},vertexShader:`
      uniform vec4 anchor;
      varying vec2 st;
      void main(){
        st=uv;
        vec2 n=normalize(cameraPosition.xz-anchor.xz+vec2(.0001));
        vec3 p=anchor.xyz+vec3(n.y,0.,-n.x)*((uv.x-.5)*30.);
        p.y+=uv.y*34.-2.;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      uniform vec4 anchor;
      uniform float time;
      varying vec2 st;
      void main(){
        float x=abs(st.x-.5);
        float y=st.y;
        float pulse=.94+.06*sin(time*2.);
        float beam = .79*exp(-x*125.)+.28*exp(-x*28.)+.09*exp(-x*8.);
        float glow = exp(-length(vec2(x,y-.14))*6.5);
        float flare = exp(-x*13.-abs(y-.105)*95.);
        float flake=0.;
        for(int i=1;i<24;i++){
          float k=float(i);
          float t=fract(.104*time+.144*k);
          float dx=sin(k*7.9+time*.78)*(.19+.08*cos(k*5.))*(1.-.72*t);
          vec2 v=vec2(st.x-.5-dx,y-t*.72);
          flake+=smoothstep(.0, .007, max(0.,.007-length(v*vec2(1.,.56))))*(1.-t);
        }
        float strength=anchor.w*smoothstep(1.,10.,distance(cameraPosition.xz,anchor.xz));
        float a = (beam*(1.-smoothstep(.1,.7,y))+.55*glow+flare*.76+flake) * pulse*strength;
        gl_FragColor=vec4(vec3(1.,.875,.477),a);
      }`}),o=new B(new u,a);return o.frustumCulled=!1,e.add(o),(e,t)=>{o.visible=!!e&&!e.fir&&t>0,o.visible?r.value.set(e.x,e.y,e.z,t):r.value.w=0}}var sn=2060,cn=class{constructor(e,t,n){this.updateBeacon=function(e,t){let n=on(e,t,`beacon`),r=on(e,t,`wake`);return({index:e,z:t})=>{let i=I[e-1],a=i?i.z-t:1/0,o=I[e],s=O(-2,13,a),c=1-O(12,39,a);n(o,o?s*(.64+.36*O(0,32,t-o.z)):0),r(i,.64*c)}}(e,t),this.heads=n,this.index=0,this.cursor=0,this.residue=0,this.random=rt(7204),this.pool=[];let r=new p,a=e=>new _(new Float32Array(sn*e),e).setUsage(S);this.positions=a(3),this.data=a(3),r.setAttribute(`position`,this.positions),r.setAttribute(`details`,this.data),this.pixels={value:1};let o=new i({...W,uniforms:{pixels:this.pixels,winter:t.winter},vertexShader:`
        uniform float pixels;
        attribute vec3 details;
        varying vec3 v;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position,1.);
          gl_Position=projectionMatrix*mv;
          v=details;
          v.y*=smoothstep(1.,5.,-mv.z);
          gl_PointSize=clamp(details.x*pixels/max(-mv.z,.1),1.6,168.);
        }`,fragmentShader:`
        varying vec3 v;
        uniform float winter;
        void main() {
          vec2 q=gl_PointCoord-.5;
          float r=length(q);
          vec3 color=mix(vec3(1.,.71,.285),vec3(.89,.97,1.),winter);
          float a=0.;
          if(v.z<.5){
            a=pow(max(0.,1.-4.*r*r),3.)*.104;
          } else {
            a=(exp(-r*6.)+.74*exp(-r*r*110.))*(1.-smoothstep(.34,.5,r));
            if(v.z>1.5) a+=.46*max(0.,1.-abs(q.x*q.y)*145.)*max(0.,1.-2.*r);
            color=mix(color,vec3(1.,.965,.792),smoothstep(.68,.95,v.y));
          }
          gl_FragColor=vec4(color,a*v.y);
        }`});this.mesh=new f(r,o),this.mesh.frustumCulled=!1,e.add(this.mesh)}release(e,t,n,r,i,a,o,s,c){let l=this.cursor++%sn,u=this.pool[l]??={};Object.assign(u,{x:e,y:t,z:n,vx:r,vy:i,vz:a,size:o,life:s,kind:c,age:0})}update(e,t,n,r){this.updateBeacon(e),this.pixels.value=r;let{dust:i,index:a}=e,o=this.random;if(a<this.index&&(this.cursor=0,this.pool.length=0),a>this.index){let e=I[a-1];for(let t=0;t<(e.fir?150:320);t++){let t=o()*6.28,n=o()*11+3,r=o()*20,i=e.fir?8.8-.36*r:0;this.release(e.x+Math.cos(t)*i,e.y+r,e.z+Math.sin(t)*i,Math.cos(t)*n,o()*6,Math.sin(t)*n,.16+o()*.57,2+o()*1.5,e.fir?1:2)}}this.index=a;let s=105+1070*i;for(this.residue+=t*s;this.residue>=1;){this.residue--;let e=Math.floor(o()*this.heads.count),t=this.heads.getX(e),n=this.heads.getY(e),r=this.heads.getZ(e),i=P(t,r);if(o()*s<105)this.release(t,n,r,o()*1.4-1,o()-.35,2+o()*3,.065+o()*.31,.72+o()*.98,2);else if(n-i<3.5){let e=o()<.29;this.release(t,i+.09,r,o()*3-.9,.4+o()*(e?1.8:3.8),1.7+o()*3,e?1.2+o()*3.8:.05+o()*.2,e?1.3+o()*.62:.62+o()*.76,+!e)}}let c=0;for(let e of this.pool){if((e.age+=t)>=e.life)continue;let n=e.age/e.life;e.x+=e.vx*t,e.z+=e.vz*t,e.y+=e.vy*t,e.kind===1&&(e.vy-=t*5),e.kind===0&&(e.vx+=t*.8);let r=O(0,.13,n)*(1-O(.19,1,n));this.positions.setXYZ(c,e.x,e.y,e.z),this.data.setXYZ(c++,e.kind?e.size:e.size*(.3+n),r,e.kind)}this.positions.needsUpdate=this.data.needsUpdate=!0,this.mesh.geometry.setDrawRange(0,c)}},ln=`
uniform float time,snowpack,pixels;
attribute vec3 flake;
varying float opacity,blur;
void main(){
  // Two repeating volumes, both fixed to the landscape. The nearer one
  // adds a handful of out-of-focus flakes when flying through the snow.
  float radius=flake.z;
  float phase=flake.y+time*(.8+.53*flake.x);
  vec3 drift=vec3(.78*time+.46*sin(phase),
                  -time*(1.27+1.05*flake.x)+.12*sin(1.7*phase),
                  .19*time+.32*cos(phase));
  vec3 delta=mod(position+drift-cameraPosition+radius,2.*radius)-radius;
  vec3 eye=mat3(viewMatrix)*delta;
  float d=length(delta);
  gl_Position=projectionMatrix*vec4(eye,1.);
  // Fade out before any boundary, including during a full camera orbit.
  float fade=smoothstep(3.,10.,d)*(1.-smoothstep(.7,1.,d/radius));
  blur=1.-smoothstep(7.,24.,d);
  float size=(.16+.28*flake.x*flake.x)*(1.+.65*blur);
  gl_PointSize=clamp(size*pixels*projectionMatrix[1][1]*.5/max(1.,-eye.z),2.8,54.);
  opacity=snowpack*fade*(.65+.26*flake.x+.09*sin(phase))*(1.-.54*blur);
}`,un=`
varying float opacity,blur;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float d=dot(p,p);
  float core=1.-smoothstep(.015,.37+.36*blur,d);
  float halo=1.-smoothstep(.0,1.,d);
  gl_FragColor=vec4(.971,.988,1.,opacity*(.78*core+.22*halo));
}`;function dn(e,{time:t,snowpack:n},r=!1){let a=r?5400:15800,o=rt(931),s=new Float32Array(a*3),c=new Float32Array(a*3);for(let e=0;e<s.length;e+=3){let t=o()<.12?29:68;for(let n=0;n<3;n++)s[e+n]=(o()*2-1)*t;c[e]=o(),c[e+1]=o()*Math.PI*2,c[e+2]=t}let l=new p;l.setAttribute(`position`,new _(s,3)),l.setAttribute(`flake`,new _(c,3));let u={value:1},d=new i({uniforms:{time:t,snowpack:n,pixels:u},vertexShader:ln,fragmentShader:un,transparent:!0,depthWrite:!1}),m=new f(l,d);return m.frustumCulled=!1,m.visible=!1,m.onBeforeRender=e=>{u.value=e.domElement.height},e.add(m),{update(){m.visible=n.value>0}}}var er=2*Math.PI,tr=23.32,nr=`
  attribute vec4 pigment;
  varying vec3 world,n;
  varying vec4 color;
  void main(){
    color=pigment;
    n=normal;
    vec3 p=position;
    // Keep the star legible as the camera banks around the tree.
    if(pigment.w>.5){
      vec2 eye=cameraPosition.xz-modelMatrix[3].xz;
      if(length(eye)>.001){
        vec2 axis=normalize(eye);
        p.xz=mat2(axis.y,-axis.x,axis.x,axis.y)*p.xz;
      }
    }
    world=(modelMatrix*vec4(p,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`,rr=`
  varying vec3 world,n;
  varying vec4 color;
  uniform vec3 sun;
  uniform float visibility,lit;
  void main(){
    vec3 face=normalize(cross(dFdx(world),dFdy(world)));
    vec3 normalDir=normalize(.55*face+.45*n*sign(dot(n,face)));
    float diffuse=dot(normalDir,sun);
    float top=max(normalDir.y,0.);
    vec3 col=color.rgb*(.77+.18*top+.17*diffuse);
    col+=vec3(.24,.166,.09)*max(diffuse,0.)+vec3(.04,.046,.076)*top;
    // Compress sunlit snow highlights, leaving the gold facets luminous.
    col-=.74*max(vec3(0.),col-.89);
    if(color.w>.5){
      col=color.rgb*(1.04+.32*dot(face,vec3(1.,.35,0.)))+vec3(.15,.09,.015)*lit;
    }
    float fog=1.-exp(-.0039*max(0.,distance(cameraPosition,world)-34.));
    gl_FragColor=vec4(mix(col,vec3(.8,.831,.855),fog),visibility);
  }`,ir=e=>Math.atan2(Math.sin(e),Math.cos(e)),ar=(e,t,n)=>Math.max(e,t)+Math.max(0,n-Math.abs(e-t))**2/(4*n),or=class{constructor(e={}){this.settings=e,this.reset()}reset(e=0,t=0,n=1){this.yaw=this.wantYaw=e,this.pitch=this.wantPitch=t,this.zoom=this.wantZoom=n,this.active=!1,this.manual=!1,this.delay=0,this.ceiling=1.36,this.returning=null,this.follow=0}begin(){this.manual||(this.wantYaw=this.yaw,this.wantPitch=this.pitch),this.returning=null,this.active=this.manual=!0,this.delay=0}move(e,t){if(!this.active)return;this.manual||this.begin();let n=this.settings,r=.0034*(n.sensitivity??1)*Math.min(1,this.zoom);this.wantYaw+=e*r*(n.invertX?-1:1),this.wantPitch=D(this.wantPitch+t*r*.92*(n.invertY?1:-1),-1.36,this.ceiling)}wheel(e){this.wantZoom=D(this.wantZoom*Math.exp(e*.00135),.68,1.42)}end(){this.active=!1,this.delay=.38}center(){this.returnToFlight(),this.wantZoom=1}returnToFlight(){let e=Math.max(Math.abs(ir(this.yaw-this.follow)),Math.abs(this.pitch));this.returning={yaw:this.follow+ir(this.yaw-this.follow),pitch:this.pitch,elapsed:0,duration:.41+.32*e},this.manual=!1,this.delay=0}step(e,t){if(this.follow=k(this.follow,t,5.3,e),this.zoom=k(this.zoom,this.wantZoom,11,e),!this.active&&this.manual&&this.settings.autoReturn!==!1&&(this.delay-=e,this.delay<=0&&this.returnToFlight()),this.returning){let t=this.returning;t.elapsed+=e;let n=O(0,t.duration,t.elapsed);this.yaw=t.yaw+(this.follow-t.yaw)*n,this.pitch=t.pitch*(1-n),n===1&&(this.returning=null)}else this.manual?(this.yaw=k(this.yaw,this.wantYaw,43,e),this.pitch=k(this.pitch,this.wantPitch,43,e)):e>0&&(this.yaw=this.follow,this.pitch=0)}};function sr(e,t,n,r,i,a,o,s,c,l=0){let u=D((1.48-e.aspect)*.94),d=55+7*O(12,22,a),f=Math.max(49,13+d/Math.max(.3,e.aspect))+6*l,p=5.6+u*5.5+(1-O(2,10,a))*(4.6+7.5*u)+11*l,m=Math.hypot(p,f)*t.zoom,h=Math.atan2(p,f),g=D(h-t.pitch,-.47,1.39),_=Math.cos(t.yaw),v=Math.sin(t.yaw),y=m*Math.cos(g),b=.52+2*_*Math.cos(g),x=-y*v-b*_,S=y*_-b*v,C=ar(r,P(n.x,n.z)+1.45,.56),w=function(e,t,n,r,i){let a=-1/0,o=Math.ceil(Math.hypot(r,i)/1.3);for(let s=1;s<=o;s++){let c=s/o;a=Math.max(a,(P(e+r*c,n+i*c)+.64+1.8*c-t)/c)}return a}(n.x,C,n.z,x,S),T=ar(m*Math.sin(g),w,1.32);t.ceiling=(1-s)*Math.max(.08,h-Math.atan2(w,y)+.045)+s*1.36,e.position.set(n.x+x,C+T,n.z+S).lerp(i,s);let E=e.position;E.y=Math.max(P(E.x,E.z)+.74,E.y);let k=.041-.03*l-Math.atan2(T,y),A=D(.018+t.pitch,-1.4,1.4),j=c?0:-o*.028*(1-.83*s);e.rotation.set(k*(1-s)+A*s,-t.yaw,j,`YXZ`),e.fov=(1-s)*52+s*D(72*t.zoom,48,90)+u*3,e.updateProjectionMatrix(),e.updateMatrixWorld()}var cr=class{constructor(e,t={},n=!1){this.look=new or(t),this.reduced=n,this.mobile=matchMedia(`(pointer: coarse)`).matches,this.renderer=new w({canvas:e,antialias:!0,alpha:!1,powerPreference:`high-performance`}),this.scene=new y,this.camera=new et(52,1,.13,1200),this.center=new m,this.uniforms={center:{value:this.center},time:{value:0},winter:{value:0},snowpack:{value:0},sun:{value:new m(.396,.126,-1).normalize()}},function(e,t){t.skyTex={value:new c().load(`/forgive/sky.webp`)};let n=new B(new b(2,2,2),new i({uniforms:t,vertexShader:nn,fragmentShader:rn,side:1,depthWrite:!1}));n.frustumCulled=!1,n.renderOrder=5,e.add(n),t.crystals={value:function(){let e=rt(51842),t=new Uint8Array(U*U*4);for(let n=0;n<t.length;n++)t[n]=e()*256;let n=new g(t,U,U);return n.wrapS=n.wrapT=C,n.magFilter=o,n.minFilter=s,n.generateMipmaps=!0,n.needsUpdate=!0,n}()};let r=new B(function(){let e=[],t=[];for(let n=0;n<6;n++){let r=.45*2**n;for(let i=-84;i<=84;i++)for(let a=-84;a<=84;a++){let o=Math.abs(i)===84?a&-2:a,s=Math.abs(a)===84?i&-2:i,c=e.length/3;e.push(o*r,0,s*r),a!==-84&&i!==-84&&(n&&Math.max(Math.abs(a-.5),Math.abs(i-.5))<42||t.push(c-169-1,c-1,c-169,c-169,c-1,c))}}let n=new p;return n.setAttribute(`position`,new l(e,3)),n.setIndex(t),n}(),new i({uniforms:t,vertexShader:an,fragmentShader:tn+en}));r.frustumCulled=!1,e.add(r)}(this.scene,this.uniforms),this.meadow=function(e,t){let n=rt(18378),r=[],s=[];for(let e=0;e<910;++e){let e=n()*ct,t=n()*lt,i=1.2+n()*5,a=n()<.19;for(let o=0;o<22;++o){let o=n()*Math.PI*2,c=i*Math.sqrt(n()),l=[e+Math.cos(o)*c*1.36,t+Math.sin(o)*c*.67,n(),n()-.5];r.push(...l),a&&l[2]>.3&&s.push(...l)}}let c=Array.from({length:15},()=>new F);function u(e,n,r,a){let o=c.map(()=>[]);for(let t=0;t<e.length;t+=4){let n=(e[t]+ct)%ct,r=(e[t+1]+lt)%lt;o[Math.floor(n/H)+Math.floor(r/H)*ot].push(n%H,r%H,e[t+2],e[t+3])}let s=new i({uniforms:t,vertexShader:ut,fragmentShader:dt,side:2,defines:a?{COTTON:1}:{}});o.forEach((e,t)=>{let i=new A;i.setAttribute(`position`,new l(n,3)),i.setAttribute(`patchData`,new v(new Float32Array(e),4)),i.instanceCount=e.length/4,i.setIndex(r),a&&i.setAttribute(`uv`,new l(a,2)),i.boundingSphere=new d(new m(H/2,0,H/2),31),c[t].add(new B(i,s))})}let f=[],p=[],h;for(let e=0;e<4;++e){let t=(e-1.5)*.154,r=[.85,1,.66,.94][e],i=n()*.34-.17;e===1&&(h=[t*2.07,r,i]);let a=f.length/3;f.push(t-.057,0,i,t+.057,0,i,t*1.42-.032,r*.53,i,t*1.42+.032,r*.53,i,t*2.07,r,i),p.push(a,a+1,a+2,a+2,a+1,a+3,a+2,a+3,a+4)}u(r,f,p),u(s,[,,,,,].fill(h).flat(),[0,1,2,0,2,3,0,3,4],[-.09,.032,-.023,.121,.119,.055,.079,-.07,-.072,-.115]);let _=new F;for(let e=0;e<6;e++)for(let t=0;t<10;t++){let n=c[t%ot+e%st*ot].clone();n.position.set(t*H,0,e*H),_.add(n)}return _.visible=!1,e.add(_),{heightAt:function(e,t,n){let r=ct,i=lt,s=new Uint8Array(19440);function c(e,t){for(let n=0;n<e.length;n+=4){let a=e[n]+.45,o=e[n+1],c=(.43+.52*e[n+2])*t;for(let e=Math.floor(o)-3;e<=Math.floor(o)+3;e++)for(let t=Math.floor(a)-4;t<=Math.floor(a)+4;t++){let n=((t+.5-a)/1.5)**2+(e+.5-o)**2,l=(e+i)%i*r+(t+r)%r,u=Math.ceil(200*c*(1-O(1.45,6.25,n)));u>s[l]&&(s[l]=u)}}}c(e,1.12),c(t,1.25);let l=new g(s,r,i,a);return l.minFilter=l.magFilter=o,l.wrapS=l.wrapT=C,l.needsUpdate=!0,n.canopyMap={value:l},(e,t)=>{let n=Math.floor(e-.5),a=Math.floor(t-.5),o=e-.5-n,c=t-.5-a,l=(n%r+r)%r,u=(l+1)%r,d=(a%i+i)%i,f=(d+1)%i,p=s[d*r+l]*(1-o)+s[d*r+u]*o,m=s[f*r+l]*(1-o)+s[f*r+u]*o;return(p*(1-c)+m*c)/200}}(r,s,t),update(e){if(_.visible=t.winter.value>0&&t.snowpack?.value!==1,!_.visible)return;let{x:n,z:r}=e.position,i=H/2;for(let e of _.children){let t=e.position;t.x+=Math.round((n-t.x-i)/360)*2*ct,t.z+=Math.round((r-t.z-i)/216)*2*lt;let a=Math.max(0,Math.abs(n-t.x-i)-i),o=Math.max(0,Math.abs(r-t.z-i)-i);e.visible=a*a+o*o<6084}}}}(this.scene,this.uniforms),this.flock=at(this.scene,this.uniforms,{heightAt:this.meadow.heightAt}),this.sand=new de(this.uniforms,this.flock),this.fir=function(e,t){let[n,r]=E.at(-1),a=P(n,-r),o=new F,s=[],c={sun:t.sun,time:t.time,visibility:{value:0},lit:{value:0}},d={uniforms:c,vertexShader:nr,fragmentShader:rr,transparent:!0,side:2,forceSinglePass:!0},f=new B(function(e){let t=rt(26491),n=[],r=[],i=[];function a(e,t,i,a,o=1,s=0){return n.push(e,t,i),r.push(a[0]*o,a[1]*o,a[2]*o,s),n.length/3-1}function o(e,t,n){for(let[r,a]of e.entries())for(let e=0;e<t;e++){let o=e*er/t,s=n(a,Math.cos(o),Math.sin(o));if(r===0)continue;let c=s+(e===t-1?1-t:1);i.push(s-t,c-t,s,s,c-t,c)}}o([[-1,.64],[8,.4],[22.9,.06]],10,([e,t],n,r)=>a(t*n,e,t*r,[.26,.162,.133]));let s=[[0,.16,.38,0],[.43,.91,.86,0],[.68,1,.79,0],[.86,.66,.59,-.08],[1,.01,.01,-.19]],c=[[0,.11,.22,.36],[.4,.72,.87,.72],[.65,.88,.78,.69],[.79,.71,.61,.52],[.89,.43,.4,.36],[.945,.22,.25,.25],[.966,.01,.01,.21]];for(let[n,[r,l,u]]of[[2,8,13],[4.5,7.1,12],[7.15,6.3,11],[9.75,5.4,10],[12.25,4.43,9],[14.62,3.55,8],[16.8,2.68,7],[18.72,1.85,6],[20.42,1.09,5]].entries()){let d=.38+.087*l;for(let f=0;f<u;f++){let p=(f+.15*t())*er/u+n*2.4,m=Math.cos(p),h=Math.sin(p),g=l*(.88+.14*t()),_=l*2.95/u,v=r+(t()-.5)*.96*d,y=Math.min(22.15-v,3.1+.37*l),b=(t()-.5)*_*.46,x=.86+.18*t();function S(e,t,n){let r=g*e,i=b*e*e+t*_,a=v+y*(1-e)**1.7+d*(n+.3*O(.84,1,e));return[m*r-h*i,a,h*r+m*i]}for(let e of[!1,!0])o(e?c:s,e?8:6,([t,n,r,i],o,s)=>{let c=S(t,o*n,i+r*s-.36*o*o*n),l=e?[.82,.928,1.04]:[.095,.39,.37],u=e?.78+.23*t+.08*s:x*(.44+.64*t+.17*s);return a(...c,l,u)});for(let e of[-1,1])for(let t of[.64,.8]){let n=a(...S(t-.23,e*.55,0),[.06,.28,.26]),r=a(...S(t-.05,e*(1.65-t),-.34),[.13,.43,.38]),o=a(...S(t+.11,e*.34,-.27),[.04,.23,.25]),s=a(...S(t+.13,e*(1.62-t),-.93),[.06,.315,.29]);i.push(n,r,s,r,o,s,o,n,s)}n<8&&(e.push([...S(.992,0,-.23-t()*.1),.94+t()*.41]),n<6&&e.push([...S(.919,(f%2?1:-1)*.8,-.9),.57+t()*.23]))}}let u=a(0,tr,.56,[1.25,1.06,.63],1,1),d=a(0,tr,-.56,[1.25,1.06,.63],1,1);for(let e=0;e<10;e++){let t=e*er/10,n=e%2?.84:2.05,r=a(n*Math.sin(t),tr+n*Math.cos(t),0,[1,.65,.19],1,1),o=e===9?u+2:r+1;i.push(u,o,r,d,r,o)}e.push([0,tr,0,7.5]);let f=new p;return f.setAttribute(`position`,new l(n,3)),f.setAttribute(`pigment`,new l(r,4)),f.setIndex(i),f.computeVertexNormals(),f}(s),new i(d)),m=new B(f.geometry,new i({...d,colorWrite:!1}));m.renderOrder=-2,f.renderOrder=-1,o.position.set(n,a,-r),o.add(f,m,function(e,t,n,r){let a=new u(26,32,24,28).rotateX(-Math.PI/2).translate(-1,0,3),o=a.attributes.position;for(let r=0;r<o.count;r++)o.setY(r,P(e+o.getX(r),n+o.getZ(r))-t+.044);return new B(a,new i({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 q;
      void main(){
        q=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform vec3 sun;
      varying vec2 q;
      uniform float visibility;
      void main(){
        float contact=1.-smoothstep(0.,9.,length(q));
        vec2 d=q+sun.xz*5.;
        float shade=1.-smoothstep(.12,1.,length(d/vec2(9.,13.)));
        gl_FragColor=vec4(.085,.2,.31,visibility*(.42*contact+.24*shade));
      }`}))}(n,a,-r,c),function(e,t){let n=[],r=[],a=[],o=[];for(let[t,i,s,c]of e){let e=r.length;for(let e=0;e<4;e++)n.push(t,i,s),r.push(c);o.push(-1,-1,1,-1,1,1,-1,1),a.push(e,e+1,e+2,e,e+2,e+3)}let s=new p;return s.setAttribute(`position`,new l(n,3)),s.setAttribute(`size`,new l(r,1)),s.setAttribute(`uv`,new l(o,2)),s.setIndex(a),new B(s,new i({uniforms:t,transparent:!0,blending:2,depthWrite:!1,vertexShader:`
      attribute float size;
      varying vec2 q;
      varying float star,pulse;
      uniform float time,lit;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        star=step(5.,size);
        q=uv;
        pulse=.89+.11*sin(time*1.74+position.x*5.+position.y*3.)+.46*lit;
        eye.xy+=uv*size*(1.+.25*lit);
        eye.z+=mix(.22,.6,star);
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      varying vec2 q;
      varying float star,pulse;
      uniform float visibility;
      void main(){
        float r=length(q);
        float glow=(1.-smoothstep(.0,1.,r))*exp(-5.*r);
        float core=1.-smoothstep(.069,.12+fwidth(r)*.5,r);
        vec3 col=vec3(1.,.48,.14)*glow+vec3(1.,.91,.62)*core;
        gl_FragColor=vec4(col,pulse*visibility*mix(1.,.55,star));
      }`}))}(s,c)),o.visible=!1,e.add(o);let h=null;return{update(e,t,i){let s=1-O(260,300,Math.hypot(e.x-n,e.z+r));if(i&&s>0){let e=i.position,t=e.y-a,o=Math.max(1.9,8.8-.36*t),c=Math.hypot(e.x-n,e.z+r)-o,l=Math.max(c,t-25);s*=O(.6,10,l)}m.visible=s<1,o.visible=s>0,c.visibility.value=s,h=e.finished?h??t:null,c.lit.value=h===null?0:O(0,.8,t-h)}}}(this.scene,this.uniforms),this.snow=dn(this.scene,this.uniforms,n||this.mobile),this.effects=new cn(this.scene,this.uniforms,this.flock.heads),this.marker=document.querySelector(`#marker`),this.bearing=new m,this.first=0,this.quality=1,this.lookHeight=null,this.resize()}resize(){let e=innerWidth,t=innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix();let n=Math.min(this.mobile?1.6:1.8,Math.max(1.18,devicePixelRatio)),r=this.mobile?145e4:42e5,i=this.quality*Math.min(n,Math.sqrt(r/(e*t))),a=Math.round(e*i),o=Math.round(t*i),s=this.renderer.domElement;(a!==s.width||o!==s.height)&&this.renderer.setSize(a,o,!1)}draw(e,t,n,r,i,a){let{camera:o,center:s,uniforms:c,renderer:l}=this,{x:u,z:d,height:f,vx:p,winter:m}=e,h=p/17,g=D((1.48-o.aspect)*.94);c.time.value=t,c.winter.value=m,c.snowpack.value=e.snowpack,c.sun.value.set(.396-.26*g,.126+.075*m,-1).normalize();let _=P(u,d)+f+(this.reduced?0:.37*Math.sin(.68*t));this.lookHeight=e.started&&this.lookHeight!==null?k(this.lookHeight,_,6.4,n):_,s.set(u,_,d);let v=this.flock.update(t,s,h,f,i,n,a);this.sand.update(e,n,t),this.first=k(this.first,+!!r,4.15,n);let y=O(0,1,this.first);if(this.look.step(n,h*(.14+.2*y)),sr(o,this.look,s,this.lookHeight,v,f,h,y,this.reduced,a.stretch),this.fir.update(e,t,o),this.snow.update(o,t),e.finished)this.showMarker(null,0);else{let[t,n]=E[e.index],r=e.index===E.length-1,i=function(e,t,n,r){t.applyMatrix4(e.matrixWorldInverse);let i=t.z>=-.001,a=.442*n,o=.315*r,s=r*.5*e.projectionMatrix.elements[5]/Math.max(.001,-t.z),c=t.x*s,l=-t.y*s;i&&Math.abs(c)<1&&(c=1),i&&(l=D(l,-Math.abs(c)*.44,Math.abs(c)*.44));let u=Math.max(Math.abs(c)/a,Math.abs(l)/o),d=i||u>1;return d&&(c/=u,l/=u),{x:c+n*.5,y:l+r*.5,edge:d,angle:Math.atan2(l,c)}}(o,this.bearing.set(t,P(t,-n)+(r?12:24),-n),innerWidth,innerHeight),a=r&&!i.edge?0:O(2,20,Math.hypot(n+d,t-u));this.showMarker(i,a)}this.meadow.update(o),this.effects.update(e,n,t,l.domElement.height),l.render(this.scene,o)}showMarker(e,t){if(this.markerOpacity!==t&&(this.marker.style.opacity=t,this.markerOpacity=t),!t)return;let n=Math.round(e.x-14),r=Math.round(e.y-14),i=e.edge?e.angle:0;(n!==this.mx||r!==this.my||i!==this.ma||e.edge!==this.edge)&&(this.edge!==e.edge&&this.marker.classList.toggle(`edge`,e.edge),this.mx=n,this.my=r,this.ma=i,this.edge=e.edge,this.marker.style.transform=`translate3d(`+n+`px,`+r+`px,0)`+(e.edge?` rotate(`+i+`rad)`:``))}},lr=`/forgive/audio/`;function ur(e){let t=e.context.createGain();return t.gain.value=0,t.connect(e),t}function dr(e,t,n){e.gain.setTargetAtTime(t,e.context.currentTime,n)}function ei(e){e.media.pause(),e.source.disconnect(),e.volume.disconnect(),URL.revokeObjectURL(e.media.src)}var ti=class{muted=!1;paused=!1;finished=!1;preview=!1;selection=0;unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;try{this.ctx=new e}catch{return}this.master=ur(this.ctx.destination),this.music=ur(this.master),this.wind=ur(this.master),this.sand=ur(this.master),this.applyVolume(),this.sample(`sky`,this.music,.955),this.sample(`wind`,this.wind,.89),this.sample(`sand`,this.sand,.57),this.sample(`chime`)}!this.paused&&this.ctx.state!==`running`&&this.ctx.resume().catch(()=>{})}async sample(e,t,n){try{let r=await fetch(lr+e+`.mp3`);if(!r.ok)return;let i=await this.ctx.decodeAudioData(await r.arrayBuffer());if(e===`chime`){this.chime=i;return}let a=this.ctx.createBufferSource();a.buffer=i,a.playbackRate.value=n,a.loop=!0;let o=ur(t);a.connect(o),a.start(),dr(o,1,.45),e===`sky`&&!this.track&&dr(this.music,.49,.55)}catch{}}update(e,t){!this.ctx||this.paused||this.finished||((this.speed===void 0||Math.abs(this.speed-e)>=.01)&&(this.speed=e,dr(this.wind,.045+e*.17,.26)),t!==this.dust&&(!t||!this.dust||Math.abs(this.dust-t)>=.01)&&(this.dust=t,dr(this.sand,t*.21,.12)))}applyVolume(){if(!this.ctx)return;let e=this.muted||this.paused;if(dr(this.master,e||this.finished?0:.9,e?.055:this.finished?.63:.31),this.track){let t=this.muted||!this.preview&&(this.paused||this.finished);dr(this.track.volume,t?0:.216,t&&e?.065:.65)}}setMuted(e){this.muted=e,this.applyVolume()}setPaused(e){this.paused=e,this.preview=!1,this.ctx&&(clearTimeout(this.suspendTimer),this.applyVolume(),e?this.suspendTimer=setTimeout(()=>{this.track?.media.pause(),this.ctx.suspend().catch(()=>{})},480):(this.unlock(),this.track?.media.paused&&this.track.media.play().catch(()=>{})))}checkpoint(e){if(!this.chime||this.paused||this.finished||this.muted)return;let t=this.ctx.createBufferSource();t.buffer=this.chime,t.playbackRate.value=[.48,.64,.72][e%3];let n=ur(this.master);t.connect(n),dr(n,.15,.045),n.gain.setTargetAtTime(0,this.ctx.currentTime+1.45,.85),t.onended=()=>n.disconnect(),t.start()}finish(){this.preview=!1,this.finished=!0,this.applyVolume()}restart(){this.finished=!1,this.setPaused(!1)}changeTrack(e){let t=this.track;this.track=e,dr(this.music,e?0:.49,.4),t&&t!==e&&(dr(t.volume,0,.15),setTimeout(()=>ei(t),1100)),this.applyVolume()}forgetTrack(){this.selection++,this.preview=!1,this.track&&(this.changeTrack(null),this.paused&&this.setPaused(!0))}async loadFile(e){if(this.unlock(),!this.ctx||!e?.size)throw Error(`Audio unavailable`);let t=++this.selection,n=this.track?.file===e?this.track:function(e,t){let n=new Audio(URL.createObjectURL(t));n.loop=!0,n.preservesPitch=!1,n.playbackRate=.965;let r=e.createMediaElementSource(n),i=ur(e.destination);return r.connect(i),{file:t,media:n,source:r,volume:i}}(this.ctx,e);clearTimeout(this.suspendTimer),this.ctx.state!==`running`&&this.ctx.resume().catch(()=>{});try{await n.media.play()}catch(e){if(n!==this.track&&ei(n),t!==this.selection)return!1;throw this.paused&&!this.preview&&this.setPaused(!0),e}return t===this.selection?(this.preview=(this.paused||this.finished)&&!document.hidden,this.changeTrack(n),document.hidden&&this.setPaused(!0),!0):(n!==this.track&&ei(n),!1)}},G=e=>document.getElementById(e),K=G(`view`),q=G(`menu`),ni=G(`route`),ri=function(e){let t=e.querySelector(`#pauseActions`),n=e.querySelector(`#cameraOptions`),r=e.querySelector(`#cameraSettings`),i=r.querySelector(`#sensitivity`),a=r.querySelector(`#sensitivityValue`),o=r.querySelectorAll(`input[type=checkbox]`),s={},c;try{c=JSON.parse(localStorage.getItem(T))}catch{}Number.isFinite(c?.sensitivity)&&c.sensitivity>=+i.min&&c.sensitivity<=+i.max&&(i.value=c.sensitivity);for(let e of o){let t=c?.[e.id];e.checked=typeof t==`boolean`?t:e.defaultChecked}function l(){s.sensitivity=i.valueAsNumber;for(let e of o)s[e.id]=e.checked;a.textContent=Math.round(s.sensitivity*100)+`%`,i.setAttribute(`aria-valuetext`,a.textContent);let e=(s.sensitivity-i.min)/(i.max-i.min);i.style.setProperty(`--position`,e*100+`%`)}function u(a){t.hidden=a,r.hidden=!a,e.setAttribute(`aria-labelledby`,a?`cameraHeading`:`heading`),e.scrollTop=0,e.open&&(a?i:n).focus()}function d(){r.hidden||u(!1)}return l(),r.addEventListener(`input`,l),r.addEventListener(`change`,()=>{try{localStorage.setItem(T,JSON.stringify(s))}catch{}}),r.addEventListener(`keydown`,e=>{e.code===`Space`&&e.stopPropagation()}),n.addEventListener(`click`,()=>u(!0)),r.querySelector(`#cameraBack`).addEventListener(`click`,d),e.addEventListener(`close`,d),{values:s,get open(){return!r.hidden},close:d}}(q),J=new ti,Y=new e,ii=matchMedia(`(prefers-reduced-motion: reduce)`).matches,ai=new t(ii),X=new Set,oi=document.querySelectorAll(`#steer kbd`),si=G(`stretch`),Z=null,ci=null,li=!1,ui=!1,di=!1,Q=!1,ea=0,ta=0,na=0,ra=0,ia,$;try{$=new cr(K,ri.values,ii)}catch(e){throw G(`error`).hidden=!1,e}var aa=function(e,t,n,r=()=>!0){let i=document.getElementById(`look`),a=null,o=!1,s=()=>document.pointerLockElement===e,c=()=>n()&&!document.hidden;function l(){document.body.classList.toggle(`looking`,t.active),document.body.classList.toggle(`free-look`,o),i.setAttribute(`aria-pressed`,String(o))}function u(){o=!1;let n=a?.id;a=null,n!=null&&e.hasPointerCapture(n)&&e.releasePointerCapture(n),s()&&document.exitPointerLock(),t.active&&t.end(),l()}function d(){if(c()){if(o)u();else{o=!0,t.begin(),l();try{e.requestPointerLock?.()?.catch(()=>{})}catch{}}}}document.addEventListener(`pointerlockchange`,()=>{s()?o&&c()||u():o&&u()}),document.addEventListener(`mousemove`,e=>{o&&c()&&t.move(e.movementX,e.movementY)}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`auxclick`,e=>e.preventDefault()),e.addEventListener(`wheel`,e=>{if(!c()||e.ctrlKey||e.metaKey)return;e.preventDefault();let n=e.deltaMode===1?18:e.deltaMode===2?innerHeight:1;t.wheel(e.deltaY*n)},{passive:!1}),e.addEventListener(`pointerdown`,n=>{if(!c()||a)return;let i=n.pointerType===`touch`;if(i){if(n.isPrimary||!r()||o)return}else{if(n.pointerType!==`mouse`)return;if(n.button===1){n.preventDefault(),t.center();return}if(n.button!==2)return;if(n.preventDefault(),o){u();return}}e.setPointerCapture(n.pointerId),a={id:n.pointerId,x:n.clientX,y:n.clientY,time:n.timeStamp,moved:0,touch:i},t.begin(),l()}),e.addEventListener(`pointermove`,e=>{if(!a||a.id!==e.pointerId)return;let n=e.clientX-a.x,r=e.clientY-a.y;a.x=e.clientX,a.y=e.clientY,a.moved+=Math.hypot(n,r);let i=a.touch?1.75:1;t.move(n*i,r*i)}),e.addEventListener(`pointerup`,e=>{if(!a||a.id!==e.pointerId)return;let t=!a.touch&&a.moved<5&&e.timeStamp-a.time<280;a=null,t?d():u()});for(let t of[`pointercancel`,`lostpointercapture`])e.addEventListener(t,e=>{a?.id===e.pointerId&&u()});return i.onclick=d,i.addEventListener(`contextmenu`,e=>e.preventDefault()),{release:u,toggle:d,get latched(){return o}}}(K,$.look,()=>!Q,()=>Z!==null);ni.innerHTML=`<i></i>`+`<b></b><i></i>`.repeat(E.length-1);var oa=ni.querySelectorAll(`i`);function sa(){ni.setAttribute(`aria-valuenow`,Y.index),oa.forEach((e,t)=>{e.className=t<Y.index?`past`:t===Y.index?`current`:``});let e=Y.winter>.5;document.body.classList.toggle(`winter`,e),document.body.classList.toggle(`arrived`,Y.finished),G(`region`).textContent=Y.index>=E.length-1?`Снега`:e?`Тундра`:`Сахара`}function ca(e){li=e,G(`camera`).setAttribute(`aria-pressed`,e),G(`camera`).setAttribute(`aria-label`,e?`Общий вид`:`Камера от первого лица`)}function la(e){ui=e,J.setMuted(e),G(`sound`).setAttribute(`aria-pressed`,!e),G(`sound`).setAttribute(`aria-label`,e?`Включить звук`:`Выключить звук`)}function ua(){return X.has(`ShiftLeft`)||X.has(`ShiftRight`)||X.has(`ShiftButton`)||ci!==null}function da(){oi.forEach(e=>e.classList.toggle(`active`,X.has(`Key`+e.textContent))),si.setAttribute(`aria-pressed`,ua())}function eo(){aa.release(),X.clear(),ci=Z=null,da()}function to(){Q||(q.open&&ro(),Q=!0,eo(),J.setPaused(!0),q.showModal())}function no(){Q?(Q=!1,q.close(),ta=0,J.setPaused(!1)):ro()}function ro(){ri.close(),q.close(),q.classList.remove(`arrival`),G(`heading`).textContent=`Пауза`,G(`resume`).textContent=`Продолжить`,G(`resume`).removeAttribute(`aria-label`)}q.addEventListener(`cancel`,e=>{e.preventDefault(),ri.open?ri.close():no()}),G(`pause`).onclick=to,G(`resume`).onclick=no,G(`replay`).onclick=function(){ro(),Q=!1,Y.reset(),ai.reset(),eo(),ca(!1),$.first=0,$.look.reset(),$.flock.reset(),$.sand.reset(),$.lookHeight=null,ea=ta=na=0,document.body.classList.remove(`flying`),sa(),J.restart()},si.addEventListener(`pointerdown`,e=>{Q||e.button!==0||ci!==null||(ci=e.pointerId,si.setPointerCapture(e.pointerId),da())});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])si.addEventListener(e,e=>{ci===e.pointerId&&(ci=null,da())});si.addEventListener(`contextmenu`,e=>e.preventDefault()),si.onkeydown=e=>{e.code!==`Space`&&e.code!==`Enter`||e.repeat||(e.preventDefault(),X.add(`ShiftButton`),da())},si.onkeyup=si.onblur=()=>{X.delete(`ShiftButton`),da()};var io=G(`camera`),ao=null,oo=-1/0;io.addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&(ao={id:e.pointerId,x:e.clientX,y:e.clientY})}),io.addEventListener(`pointercancel`,()=>{ao=null}),io.addEventListener(`pointerup`,e=>{if(ao?.id!==e.pointerId)return;let t=Math.hypot(e.clientX-ao.x,e.clientY-ao.y);ao=null,oo=e.timeStamp,t<14&&ca(!li)}),io.onclick=e=>{e.detail&&e.timeStamp-oo<450&&e.pointerType!==`mouse`||ca(!li)},document.querySelectorAll(`button`).forEach(e=>e.addEventListener(`click`,t=>{t.detail>0&&e.blur()})),G(`sound`).onclick=()=>la(!ui),function(e,t){let n=document.getElementById(`upload`),r=document.getElementById(`track`),i=document.getElementById(`forgetTrack`),a=new Promise((e,t)=>{let n=indexedDB.open(`forgive-music`,1);n.onupgradeneeded=()=>n.result.createObjectStore(`tracks`),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)}).catch(()=>null),o=null,s=0;function c(e){o=e,n.textContent=e?`Своя музыка ✓`:`Своя музыка`,n.title=e?`Включить `+e.name:`Выбрать файл Burial — Forgive`,i.hidden=!e}async function l(e){let t=await a;if(t)try{let n=t.transaction(`tracks`,`readwrite`).objectStore(`tracks`);e?n.put(e,`selected`):n.delete(`selected`)}catch{}}async function u(r){let i=++s;try{if(!await e.loadFile(r)||i!==s)return;t(),r!==o&&l(r),c(r)}catch{if(i!==s)return;r===o&&d(),n.textContent=`Другой файл?`}}function d(){s++,e.forgetTrack(),c(null),l(null)}c(null),a.then(e=>{if(!e||s)return;let t=e.transaction(`tracks`).objectStore(`tracks`).get(`selected`);t.onsuccess=()=>{!s&&t.result?.size&&c(t.result)}}),n.onclick=()=>o?u(o):r.click(),i.onclick=d,r.onchange=()=>{let e=r.files[0];r.value=``,e&&u(e)}}(J,()=>la(!1));var so=G(`fullscreen`);async function co(){try{document.fullscreenElement?await document.exitFullscreen():document.fullscreenEnabled&&await document.documentElement.requestFullscreen()}catch{so.hidden=!0}}document.fullscreenEnabled||(so.hidden=!0),so.onclick=co,document.addEventListener(`fullscreenchange`,()=>{let e=!!document.fullscreenElement;so.setAttribute(`aria-label`,e?`Свернуть`:`На весь экран`),so.title=e?`Свернуть (F)`:`На весь экран (F)`,so.querySelector(`path`).setAttribute(`d`,e?`M9 4v6H3M25 10h-6V4M3 18h6v6M19 24v-6h6`:`M3 10V4h6M19 4h6v6M3 18v6h6M19 24h6v-6`)}),window.addEventListener(`keydown`,e=>{if(e.altKey||e.metaKey||e.ctrlKey)return;e.repeat||J.unlock();let t=e.code;if(Q)t===`Space`&&e.target.tagName!==`BUTTON`&&(e.preventDefault(),no());else if(!e.defaultPrevented){if(q.open&&t===`Escape`)e.preventDefault(),ri.open?ri.close():ro();else if(e.target.tagName!==`INPUT`&&!(t===`Space`&&e.target.matches(`button:focus-visible`))&&!e.repeat)switch(t){case`ShiftLeft`:case`ShiftRight`:X.add(t),da();break;case`KeyW`:case`KeyA`:case`KeyS`:case`KeyD`:case`ArrowUp`:case`ArrowLeft`:case`ArrowDown`:case`ArrowRight`:e.preventDefault(),X.add(t),da();break;case`KeyC`:ca(!li);break;case`KeyR`:$.look.center();break;case`KeyQ`:aa.toggle();break;case`Escape`:if($.look.active){e.preventDefault(),aa.release();break}e.preventDefault(),to();break;case`KeyM`:la(!ui);break;case`KeyF`:co();break;case`Space`:e.preventDefault(),to()}}}),window.addEventListener(`keyup`,e=>{X.delete(e.code),da()}),window.addEventListener(`pointerdown`,()=>J.unlock(),{capture:!0}),K.addEventListener(`pointerdown`,e=>{if(Z||!e.isPrimary&&ci===null||e.button!==0||Q)return;let t=aa.latched&&e.pointerType===`mouse`,n=t?.5:e.clientX/K.clientWidth,r=t?.5:e.clientY/K.clientHeight;ai.pulse($.flock.pick($.camera,n,r)),document.pointerLockElement!==K&&K.setPointerCapture(e.pointerId),Z={id:e.pointerId,x:e.clientX,y:e.clientY,side:0,dive:0,aiming:t,age:0},Y.started=!0}),K.addEventListener(`pointermove`,e=>{if(Z?.id===e.pointerId){if(Z.aiming)return;let t=Math.min(102,innerWidth*.2);Z.side=D((e.clientX-Z.x)/t,-1,1),Z.dive=D((Z.y-e.clientY)/t,-1,1)}else e.pointerType===`mouse`&&!$.look.active&&(document.body.classList.add(`moving`),clearTimeout(ia),ia=setTimeout(()=>document.body.classList.remove(`moving`),2200))});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])K.addEventListener(e,e=>{Z?.id===e.pointerId&&(Z=null)});document.addEventListener(`pointerlockchange`,()=>{!document.pointerLockElement&&Z?.aiming&&(Z=null)}),window.addEventListener(`blur`,eo),document.addEventListener(`visibilitychange`,()=>{di=document.hidden,ta=0,di?(eo(),J.setPaused(!0)):Q||J.setPaused(!1)}),K.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),G(`error`).textContent=`Восстанавливаем полёт…`,G(`error`).hidden=!1,to()}),K.addEventListener(`webglcontextrestored`,()=>{G(`error`).hidden=!0,uo(0)}),window.addEventListener(`resize`,()=>{$.resize(),uo(0)});var lo=(e,t)=>Number(X.has(e)||X.has(t));function uo(e){let t=Math.sin(Math.PI*O(0,1,na));$.draw(Y,ea,e,li,t,ai),ra++}var es=0,ts=0;function ns(e){requestAnimationFrame(ns);let t=ta?(e-ta)*.001:0;if(ta=e,di||Q)return;let n=Math.min(t,.085);if(function(e){let t=Y.index;if(Z?.aiming){Z.age+=e;let t=aa.latched?O(.16,.4,Z.age):0;Z.side=t*D(Math.sin($.look.yaw)*2.15,-1,1),Z.dive=-t*D($.look.pitch*2.8,-1,1)}let n=lo(`KeyD`,`ArrowRight`)-lo(`KeyA`,`ArrowLeft`),r=lo(`KeyW`,`ArrowUp`)-lo(`KeyS`,`ArrowDown`),i=n||Z?.side||0,a=r||Z?.dive||0,o=ua();o&&(Y.started=!0);let s=t===E.length-1&&function(e,t,n){let r=I.at(-1);if(e.index!==I.length-1||e.z-r.z>75||Math.abs(e.x-r.x)>85)return!1;for(let e=0,i=0;e<t.length;e+=3,i+=4){let a=t[e+2]-r.z,o=t[e]-r.x;if(Math.abs(a)>12||Math.abs(o)>12)continue;let s=ne(r,t[e+1]),c=s+1.095*n[i+1]+.18;if(s>0&&o*o+a*a<=c*c)return!0}return!1}(Y,$.flock.heads.array,$.flock.group.seeds);Y.step(e,i,a,s),ai.step(e,i,a,Y.started,o,Y.vx,Y.speed),ea+=e*(ii?.52:1)*(.58+.42*ai.cruise),na=Math.max(0,na-e*.45),Y.started&&!document.body.classList.contains(`flying`)&&document.body.classList.add(`flying`),document.body.classList.toggle(`guidance`,Y.started&&Y.speed<2&&Math.abs(Y.vx)<.5),Y.index!==t&&(J.checkpoint(Y.index),na=1,sa(),Y.finished&&(aa.latched&&aa.release(),q.classList.add(`arrival`),G(`heading`).textContent=`Меню`,G(`resume`).textContent=`×`,G(`resume`).setAttribute(`aria-label`,`Скрыть меню`),q.show(),G(`resume`).blur())),Y.index===3&&document.body.classList.contains(`winter`)!==Y.winter>.5&&sa(),J.update(Y.speed/25,Y.dust)}(n),uo(n),!(t<=0||t>=.3)&&(ts+=t,++es>=30&&ts>=1.25)){let e=es/ts,t=$.quality;e<36?$.quality=Math.max($.mobile?.7:.85,t-.075):e>56&&($.quality=Math.min(1,t+.04)),t!==$.quality&&$.resize(),ts=es=0}}sa(),uo(0),requestAnimationFrame(ns);