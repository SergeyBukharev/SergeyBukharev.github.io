(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var xd=0,$u=1,vd=2;var Ku=1,yd=2,Ii=3,Xn=0,on=1,pn=2,Ki=0,Ws=1,$s=2,ju=3,Qu=4,_d=5,ys=100,Md=101,bd=102,Sd=103,wd=104,Td=200,Ed=201,Ad=202,Cd=203,ic=204,sc=205,Rd=206,Id=207,Pd=208,Ld=209,Dd=210,Ud=211,Fd=212,Nd=213,Bd=214,Ic=0,Pc=1,Lc=2,Xs=3,Dc=4,Uc=5,Fc=6,Nc=7,Bc=0,Od=1,zd=2,ji=0,kd=1,Vd=2,Hd=3,Gd=4,Wd=5,Xd=6,qd=7,Vu="attached",Yd="detached",eh=300,Ks=301,js=302,Oc=303,zc=304,na=306,si=1e3,vs=1001,rc=1002,wn=1003,Zd=1004;var ia=1005;var jt=1006,kc=1007;var An=1008;var Mi=1009,th=1010,nh=1011,Gr=1012,Vc=1013,bs=1014,ri=1015,Wr=1016,Hc=1017,Gc=1018,Xr=1020,ih=35902,sh=35899,rh=1021,oh=1022,an=1023,Fr=1026,qr=1027,Wc=1028,Xc=1029,ah=1030,qc=1031;var Yc=1033,sa=33776,ra=33777,oa=33778,aa=33779,Zc=35840,Jc=35841,$c=35842,Kc=35843,jc=36196,Qc=37492,el=37496,tl=37808,nl=37809,il=37810,sl=37811,rl=37812,ol=37813,al=37814,cl=37815,ll=37816,ul=37817,hl=37818,fl=37819,dl=37820,pl=37821,ml=36492,gl=36494,xl=36495,vl=36283,yl=36284,_l=36285,Ml=36286;var Uo=2300,oc=2301,nc=2302,Hu=2400,Gu=2401,Wu=2402;var Jd=3200,$d=3201;var bl=0,Kd=1,Qi="",gn="srgb",qs="srgb-linear",Fo="linear",Nt="srgb";var Gs=7680;var Xu=519,jd=512,Qd=513,ep=514,ch=515,tp=516,np=517,ip=518,sp=519,qu=35044,lh=35048;var uh="300 es",vi=2e3,No=2001;var Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Of=1234567,Lo=Math.PI/180,Nr=180/Math.PI;function Qs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function Mt(n,e,t){return Math.max(e,Math.min(t,n))}function hh(n,e){return(n%e+e)%e}function eg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function tg(n,e,t){return n!==e?(t-n)/(e-n):0}function Do(n,e,t){return(1-t)*n+t*e}function ng(n,e,t,i){return Do(n,e,1-Math.exp(-t*i))}function ig(n,e=1){return e-Math.abs(hh(n,e*2)-e)}function sg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function rg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function og(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ag(n,e){return n+Math.random()*(e-n)}function cg(n){return n*(.5-Math.random())}function lg(n){n!==void 0&&(Of=n);let e=Of+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ug(n){return n*Lo}function hg(n){return n*Nr}function fg(n){return(n&n-1)===0&&n!==0}function dg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function pg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function mg(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ln(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var It={DEG2RAD:Lo,RAD2DEG:Nr,generateUUID:Qs,clamp:Mt,euclideanModulo:hh,mapLinear:eg,inverseLerp:tg,lerp:Do,damp:ng,pingpong:ig,smoothstep:sg,smootherstep:rg,randInt:og,randFloat:ag,randFloatSpread:cg,seededRandom:lg,degToRad:ug,radToDeg:hg,isPowerOfTwo:fg,ceilPowerOfTwo:dg,floorPowerOfTwo:pg,setQuaternionFromProperEuler:mg,normalize:Ln,denormalize:Dr},rt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,y=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let T=Math.sqrt(S),A=Math.atan2(T,p*y);g=Math.sin(g*A)/T,a=Math.sin(a*A)/T}let v=a*y;if(l=l*g+f*v,c=c*g+d*v,h=h*g+m*v,u=u*g+x*v,g===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mu.copy(this).projectOnVector(e),this.sub(mu)}reflect(e){return this.sub(mu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mu=new O,zf=new xn,ut=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],y=s[1],S=s[4],v=s[7],T=s[2],A=s[5],b=s[8];return r[0]=o*x+a*y+l*T,r[3]=o*g+a*S+l*A,r[6]=o*p+a*v+l*b,r[1]=c*x+h*y+u*T,r[4]=c*g+h*S+u*A,r[7]=c*p+h*v+u*b,r[2]=f*x+d*y+m*T,r[5]=f*g+d*S+m*A,r[8]=f*p+d*v+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=t*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(gu.makeScale(e,t)),this}rotate(e){return this.premultiply(gu.makeRotation(-e)),this}translate(e,t){return this.premultiply(gu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gu=new ut;function fh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Bo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rp(){let n=Bo("canvas");return n.style.display="block",n}var kf={};function Br(n){n in kf||(kf[n]=!0,console.warn(n))}function op(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Vf=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hf=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gg(){let n={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Nt&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Nt&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?Fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qs]:{primaries:e,whitePoint:i,transfer:Fo,toXYZ:Vf,fromXYZ:Hf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:i,transfer:Nt,toXYZ:Vf,fromXYZ:Hf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}var Et=gg();function Zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _r,ac=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_r===void 0&&(_r=Bo("canvas")),_r.width=e.width,_r.height=e.height;let s=_r.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=_r}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zi(t[i]/255)*255):t[i]=Zi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xg=0,Or=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xu(s[o].image)):r.push(xu(s[o]))}else r=xu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function xu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ac.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vg=0,vu=new O,Tn=class n extends Ji{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=vs,s=vs,r=jt,o=An,a=an,l=Mi,c=n.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Qs(),this.name="",this.source=new Or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vu).x}get height(){return this.source.getSize(vu).y}get depth(){return this.source.getSize(vu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case si:e.x=e.x-Math.floor(e.x);break;case vs:e.x=e.x<0?0:1;break;case rc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case si:e.y=e.y-Math.floor(e.y);break;case vs:e.y=e.y<0?0:1;break;case rc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=eh;Tn.DEFAULT_ANISOTROPY=1;var lt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,v=(d+1)/2,T=(p+1)/2,A=(h+f)/4,b=(u+x)/4,E=(m+g)/4;return S>v&&S>T?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=A/i,r=b/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=A/s,r=E/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=b/r,s=E/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cc=class extends Ji{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Tn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Or(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends cc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Oo=class extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lc=class extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ua.copy(i.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),Fa.subVectors(this.max,wo),Mr.subVectors(e.a,wo),br.subVectors(e.b,wo),Sr.subVectors(e.c,wo),hs.subVectors(br,Mr),fs.subVectors(Sr,br),zs.subVectors(Mr,Sr);let t=[0,-hs.z,hs.y,0,-fs.z,fs.y,0,-zs.z,zs.y,hs.z,0,-hs.x,fs.z,0,-fs.x,zs.z,0,-zs.x,-hs.y,hs.x,0,-fs.y,fs.x,0,-zs.y,zs.x,0];return!yu(t,Mr,br,Sr,Fa)||(t=[1,0,0,0,1,0,0,0,1],!yu(t,Mr,br,Sr,Fa))?!1:(Na.crossVectors(hs,fs),t=[Na.x,Na.y,Na.z],yu(t,Mr,br,Sr,Fa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gi=[new O,new O,new O,new O,new O,new O,new O,new O],mi=new O,Ua=new sn,Mr=new O,br=new O,Sr=new O,hs=new O,fs=new O,zs=new O,wo=new O,Fa=new O,Na=new O,ks=new O;function yu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ks.fromArray(n,r);let a=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=e.dot(ks),c=t.dot(ks),h=i.dot(ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var yg=new sn,To=new O,_u=new O,vn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):yg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let t=To.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(To,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_u.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(_u)),this.expandByPoint(To.copy(e.center).sub(_u))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wi=new O,Mu=new O,Ba=new O,ds=new O,bu=new O,Oa=new O,Su=new O,Ai=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Mu.copy(e).add(t).multiplyScalar(.5),Ba.copy(t).sub(e).normalize(),ds.copy(this.origin).sub(Mu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ba),a=ds.dot(this.direction),l=-ds.dot(Ba),c=ds.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mu).addScaledVector(Ba,f),d}intersectSphere(e,t){Wi.subVectors(e.center,this.origin);let i=Wi.dot(this.direction),s=Wi.dot(Wi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,i,s,r){bu.subVectors(t,e),Oa.subVectors(i,e),Su.crossVectors(bu,Oa);let o=this.direction.dot(Su),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ds.subVectors(this.origin,e);let l=a*this.direction.dot(Oa.crossVectors(ds,Oa));if(l<0)return null;let c=a*this.direction.dot(bu.cross(ds));if(c<0||l+c>o)return null;let h=-a*ds.dot(Su);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,f,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,d,m,x,g)}set(e,t,i,s,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/wr.setFromMatrixColumn(e,0).length(),r=1/wr.setFromMatrixColumn(e,1).length(),o=1/wr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_g,e,Mg)}lookAt(e,t,i){let s=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),ps.crossVectors(i,Gn),ps.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),ps.crossVectors(i,Gn)),ps.normalize(),za.crossVectors(Gn,ps),s[0]=ps.x,s[4]=za.x,s[8]=Gn.x,s[1]=ps.y,s[5]=za.y,s[9]=Gn.y,s[2]=ps.z,s[6]=za.z,s[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],y=i[3],S=i[7],v=i[11],T=i[15],A=s[0],b=s[4],E=s[8],M=s[12],_=s[1],w=s[5],I=s[9],D=s[13],U=s[2],F=s[6],B=s[10],Y=s[14],k=s[3],j=s[7],le=s[11],ae=s[15];return r[0]=o*A+a*_+l*U+c*k,r[4]=o*b+a*w+l*F+c*j,r[8]=o*E+a*I+l*B+c*le,r[12]=o*M+a*D+l*Y+c*ae,r[1]=h*A+u*_+f*U+d*k,r[5]=h*b+u*w+f*F+d*j,r[9]=h*E+u*I+f*B+d*le,r[13]=h*M+u*D+f*Y+d*ae,r[2]=m*A+x*_+g*U+p*k,r[6]=m*b+x*w+g*F+p*j,r[10]=m*E+x*I+g*B+p*le,r[14]=m*M+x*D+g*Y+p*ae,r[3]=y*A+S*_+v*U+T*k,r[7]=y*b+S*w+v*F+T*j,r[11]=y*E+S*I+v*B+T*le,r[15]=y*M+S*D+v*Y+T*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,S=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,v=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,T=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,A=t*y+i*S+s*v+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/A;return e[0]=y*b,e[1]=(x*f*r-u*g*r-x*s*d+i*g*d+u*s*p-i*f*p)*b,e[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*p+i*l*p)*b,e[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*b,e[4]=S*b,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*b,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*b,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*b,e[8]=v*b,e[9]=(m*u*r-h*x*r-m*i*d+t*x*d+h*i*p-t*u*p)*b,e[10]=(o*x*r-m*a*r+m*i*c-t*x*c-o*i*p+t*a*p)*b,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*d-t*a*d)*b,e[12]=T*b,e[13]=(h*x*s-m*u*s+m*i*f-t*x*f-h*i*g+t*u*g)*b,e[14]=(m*a*s-o*x*s-m*i*l+t*x*l+o*i*g-t*a*g)*b,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*f+t*a*f)*b,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,y=l*c,S=l*h,v=l*u,T=i.x,A=i.y,b=i.z;return s[0]=(1-(x+p))*T,s[1]=(d+v)*T,s[2]=(m-S)*T,s[3]=0,s[4]=(d-v)*A,s[5]=(1-(f+p))*A,s[6]=(g+y)*A,s[7]=0,s[8]=(m+S)*b,s[9]=(g-y)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),a=wr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],gi.copy(this);let c=1/r,h=1/o,u=1/a;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=u,gi.elements[9]*=u,gi.elements[10]*=u,t.setFromRotationMatrix(gi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=vi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===vi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===No)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=vi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===vi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===No)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},wr=new O,gi=new Qe,_g=new O(0,0,0),Mg=new O(1,1,1),ps=new O,za=new O,Gn=new O,Gf=new Qe,Wf=new xn,Nn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wf.setFromEuler(this),this.setFromQuaternion(Wf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var zo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bg=0,Xf=new O,Tr=new xn,Xi=new Qe,ka=new O,Eo=new O,Sg=new O,wg=new xn,qf=new O(1,0,0),Yf=new O(0,1,0),Zf=new O(0,0,1),Jf={type:"added"},Tg={type:"removed"},Er={type:"childadded",child:null},wu={type:"childremoved",child:null},Yt=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new Nn,i=new xn,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new ut}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(qf,e)}rotateY(e){return this.rotateOnAxis(Yf,e)}rotateZ(e){return this.rotateOnAxis(Zf,e)}translateOnAxis(e,t){return Xf.copy(e).applyQuaternion(this.quaternion),this.position.add(Xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qf,e)}translateY(e){return this.translateOnAxis(Yf,e)}translateZ(e){return this.translateOnAxis(Zf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ka.copy(e):ka.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Eo,ka,this.up):Xi.lookAt(ka,Eo,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(Xi),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jf),Er.child=e,this.dispatchEvent(Er),Er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tg),wu.child=e,this.dispatchEvent(wu),wu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jf),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,e,Sg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,wg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Yt.DEFAULT_UP=new O(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xi=new O,qi=new O,Tu=new O,Yi=new O,Ar=new O,Cr=new O,$f=new O,Eu=new O,Au=new O,Cu=new O,Ru=new lt,Iu=new lt,Pu=new lt,xs=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),xi.subVectors(e,t),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){xi.subVectors(s,t),qi.subVectors(i,t),Tu.subVectors(e,t);let o=xi.dot(xi),a=xi.dot(qi),l=xi.dot(Tu),c=qi.dot(qi),h=qi.dot(Tu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(o,Yi.y),l.addScaledVector(a,Yi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ru.setScalar(0),Iu.setScalar(0),Pu.setScalar(0),Ru.fromBufferAttribute(e,t),Iu.fromBufferAttribute(e,i),Pu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ru,r.x),o.addScaledVector(Iu,r.y),o.addScaledVector(Pu,r.z),o}static isFrontFacing(e,t,i,s){return xi.subVectors(i,t),qi.subVectors(e,t),xi.cross(qi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),xi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ar.subVectors(s,i),Cr.subVectors(r,i),Eu.subVectors(e,i);let l=Ar.dot(Eu),c=Cr.dot(Eu);if(l<=0&&c<=0)return t.copy(i);Au.subVectors(e,s);let h=Ar.dot(Au),u=Cr.dot(Au);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Ar,o);Cu.subVectors(e,r);let d=Ar.dot(Cu),m=Cr.dot(Cu);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Cr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return $f.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector($f,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(Ar,o).addScaledVector(Cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ap={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},Va={h:0,s:0,l:0};function Lu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=i,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Et.workingColorSpace){if(e=hh(e,1),t=Mt(t,0,1),i=Mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Lu(o,r,e+1/3),this.g=Lu(o,r,e),this.b=Lu(o,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let i=ap[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return Et.workingToColorSpace(Sn.copy(this),e),Math.round(Mt(Sn.r*255,0,255))*65536+Math.round(Mt(Sn.g*255,0,255))*256+Math.round(Mt(Sn.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(Sn.copy(this),t);let i=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=gn){Et.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,i=Sn.g,s=Sn.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(Va);let i=Do(ms.h,Va.h,t),s=Do(ms.s,Va.s,t),r=Do(ms.l,Va.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new qe;qe.NAMES=ap;var Eg=0,Ci=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=Ws,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=sc,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(i.blending=this.blending),this.side!==Xn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ic&&(i.blendSrc=this.blendSrc),this.blendDst!==sc&&(i.blendDst=this.blendDst),this.blendEquation!==ys&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zt=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new O,Ha=new rt,Ag=0,Ut=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ag++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=qu,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ha.fromBufferAttribute(this,t),Ha.applyMatrix3(e),this.setXY(t,Ha.x,Ha.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Dr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ln(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),i=Ln(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),i=Ln(i,this.array),s=Ln(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),i=Ln(i,this.array),s=Ln(s,this.array),r=Ln(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qu&&(e.usage=this.usage),e}};var ko=class extends Ut{constructor(e,t,i){super(new Uint8Array(e),t,i)}};var Vo=class extends Ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ho=class extends Ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ot=class extends Ut{constructor(e,t,i){super(new Float32Array(e),t,i)}},Cg=0,ni=new Qe,Du=new Yt,Rr=new O,Wn=new sn,Ao=new sn,dn=new O,Ot=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fh(e)?Ho:Vo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ut().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,i){return ni.makeTranslation(e,t,i),this.applyMatrix4(ni),this}scale(e,t,i){return ni.makeScale(e,t,i),this.applyMatrix4(ni),this}lookAt(e){return Du.lookAt(e),Du.updateMatrix(),this.applyMatrix4(Du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ao.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Wn.min,Ao.min),Wn.expandByPoint(dn),dn.addVectors(Wn.max,Ao.max),Wn.expandByPoint(dn)):(Wn.expandByPoint(Ao.min),Wn.expandByPoint(Ao.max))}Wn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&(Rr.fromBufferAttribute(e,c),dn.add(Rr)),s=Math.max(s,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new O,l[E]=new O;let c=new O,h=new O,u=new O,f=new rt,d=new rt,m=new rt,x=new O,g=new O;function p(E,M,_){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,_),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,_),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let w=1/(d.x*m.y-m.x*d.y);isFinite(w)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(w),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(w),a[E].add(x),a[M].add(x),a[_].add(x),l[E].add(g),l[M].add(g),l[_].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,M=y.length;E<M;++E){let _=y[E],w=_.start,I=_.count;for(let D=w,U=w+I;D<U;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let S=new O,v=new O,T=new O,A=new O;function b(E){T.fromBufferAttribute(s,E),A.copy(T);let M=a[E];S.copy(M),S.sub(T.multiplyScalar(T.dot(M))).normalize(),v.crossVectors(A,M);let w=v.dot(l[E])<0?-1:1;o.setXYZW(E,S.x,S.y,S.z,w)}for(let E=0,M=y.length;E<M;++E){let _=y[E],w=_.start,I=_.count;for(let D=w,U=w+I;D<U;D+=3)b(e.getX(D+0)),b(e.getX(D+1)),b(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Ut(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kf=new Qe,Vs=new Ai,Ga=new vn,jf=new O,Wa=new O,Xa=new O,qa=new O,Uu=new O,Ya=new O,Qf=new O,Za=new O,Ne=class extends Yt{constructor(e=new Ot,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ya.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Uu.fromBufferAttribute(u,e),o?Ya.addScaledVector(Uu,h):Ya.addScaledVector(Uu.sub(t),h))}t.add(Ya)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ga.copy(i.boundingSphere),Ga.applyMatrix4(r),Vs.copy(e.ray).recast(e.near),!(Ga.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(Ga,jf)===null||Vs.origin.distanceToSquared(jf)>(e.far-e.near)**2))&&(Kf.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(Kf),!(i.boundingBox!==null&&Vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,T=S;v<T;v+=3){let A=a.getX(v),b=a.getX(v+1),E=a.getX(v+2);s=Ja(this,p,e,i,c,h,u,A,b,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),S=a.getX(g+1),v=a.getX(g+2);s=Ja(this,o,e,i,c,h,u,y,S,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,T=S;v<T;v+=3){let A=v,b=v+1,E=v+2;s=Ja(this,p,e,i,c,h,u,A,b,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,S=g+1,v=g+2;s=Ja(this,o,e,i,c,h,u,y,S,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Rg(n,e,t,i,s,r,o,a){let l;if(e.side===on?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Xn,a),l===null)return null;Za.copy(a),Za.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Za);return c<t.near||c>t.far?null:{distance:c,point:Za.clone(),object:n}}function Ja(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Wa),n.getVertexPosition(l,Xa),n.getVertexPosition(c,qa);let h=Rg(n,e,t,i,Wa,Xa,qa,Qf);if(h){let u=new O;xs.getBarycoord(Qf,Wa,Xa,qa,u),s&&(h.uv=xs.getInterpolatedAttribute(s,a,l,c,u,new rt)),r&&(h.uv1=xs.getInterpolatedAttribute(r,a,l,c,u,new rt)),o&&(h.normal=xs.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};xs.getNormal(Wa,Xa,qa,f.normal),h.face=f,h.barycoord=u}return h}var En=class n extends Ot{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function m(x,g,p,y,S,v,T,A,b,E,M){let _=v/b,w=T/E,I=v/2,D=T/2,U=A/2,F=b+1,B=E+1,Y=0,k=0,j=new O;for(let le=0;le<B;le++){let ae=le*w-D;for(let we=0;we<F;we++){let ie=we*_-I;j[x]=ie*y,j[g]=ae*S,j[p]=U,c.push(j.x,j.y,j.z),j[x]=0,j[g]=0,j[p]=A>0?1:-1,h.push(j.x,j.y,j.z),u.push(we/b),u.push(1-le/E),Y+=1}}for(let le=0;le<E;le++)for(let ae=0;ae<b;ae++){let we=f+ae+F*le,ie=f+ae+F*(le+1),ee=f+(ae+1)+F*(le+1),Z=f+(ae+1)+F*le;l.push(we,ie,Z),l.push(ie,ee,Z),k+=6}a.addGroup(d,k,M),d+=k,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function er(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Cn(n){let e={};for(let t=0;t<n.length;t++){let i=er(n[t]);for(let s in i)e[s]=i[s]}return e}function Ig(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function dh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var cp={clone:er,merge:Cn},Pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pg,this.fragmentShader=Lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=Ig(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Go=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gs=new O,ed=new rt,td=new rt,Ht=class extends Go{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,ed,td),t.subVectors(td,ed)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ir=-90,Pr=1,uc=class extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(Ir,Pr,e,t);s.layers=this.layers,this.add(s);let r=new Ht(Ir,Pr,e,t);r.layers=this.layers,this.add(r);let o=new Ht(Ir,Pr,e,t);o.layers=this.layers,this.add(o);let a=new Ht(Ir,Pr,e,t);a.layers=this.layers,this.add(a);let l=new Ht(Ir,Pr,e,t);l.layers=this.layers,this.add(l);let c=new Ht(Ir,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===No)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Wo=class extends Tn{constructor(e=[],t=Ks,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hc=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Wo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new En(5,5,5),r=new bt({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:Ki});r.uniforms.tEquirect.value=t;let o=new Ne(s,r),a=t.minFilter;return t.minFilter===An&&(t.minFilter=jt),new uc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Ct=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dg={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var en=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var nd=new O,id=new lt,sd=new lt,Ug=new O,rd=new Qe,$a=new O,Fu=new vn,od=new Qe,Nu=new Ai,Xo=class extends Ne{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vu,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,$a),this.boundingBox.expandByPoint($a)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,$a),this.boundingSphere.expandByPoint($a)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fu.copy(this.boundingSphere),Fu.applyMatrix4(s),e.ray.intersectsSphere(Fu)!==!1&&(od.copy(s).invert(),Nu.copy(e.ray).applyMatrix4(od),!(this.boundingBox!==null&&Nu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Nu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;id.fromBufferAttribute(s.attributes.skinIndex,e),sd.fromBufferAttribute(s.attributes.skinWeight,e),nd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=sd.getComponent(r);if(o!==0){let a=id.getComponent(r);rd.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Ug.copy(nd).applyMatrix4(rd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},kr=class extends Yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},qn=class extends Tn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=wn,h=wn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ad=new Qe,Fg=new Qe,qo=class n{constructor(e=[],t=[]){this.uuid=Qs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Qe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Fg;ad.multiplyMatrices(a,t[r]),ad.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new qn(t,e,e,an,ri);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new kr),this.bones.push(o),this.boneInverses.push(new Qe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Vr=class extends Ut{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Lr=new Qe,cd=new Qe,Ka=[],ld=new sn,Ng=new Qe,Co=new Ne,Ro=new vn,Yo=class extends Ne{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ng)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lr),ld.copy(e.boundingBox).applyMatrix4(Lr),this.boundingBox.union(ld)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lr),Ro.copy(e.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(i),e.ray.intersectsSphere(Ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lr),cd.multiplyMatrices(i,Lr),Co.matrixWorld=cd,Co.raycast(e,Ka);for(let o=0,a=Ka.length;o<a;o++){let l=Ka[o];l.instanceId=r,l.object=this,t.push(l)}Ka.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new qn(new Float32Array(s*this.count),s,this.count,Wc,ri));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bu=new O,Bg=new O,Og=new ut,ii=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Bu.subVectors(i,t).cross(Bg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Bu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Og.getNormalMatrix(e),s=this.coplanarPoint(Bu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hs=new vn,zg=new rt(.5,.5),ja=new O,Ri=class{constructor(e=new ii,t=new ii,i=new ii,s=new ii,r=new ii,o=new ii){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],S=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,d-h,p-m,T-y).normalize(),s[1].setComponents(c+o,d+h,p+m,T+y).normalize(),s[2].setComponents(c+a,d+u,p+x,T+S).normalize(),s[3].setComponents(c-a,d-u,p-x,T-S).normalize(),i)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,d-f,p-g,T-v).normalize();else if(s[4].setComponents(c-l,d-f,p-g,T-v).normalize(),t===vi)s[5].setComponents(c+l,d+f,p+g,T+v).normalize();else if(t===No)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){Hs.center.set(0,0,0);let t=zg.distanceTo(e.center);return Hs.radius=.7071067811865476+t,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ja.x=s.normal.x>0?e.max.x:e.min.x,ja.y=s.normal.y>0?e.max.y:e.min.y,ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fc=class extends Ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},dc=new O,pc=new O,ud=new Qe,Io=new Ai,Qa=new vn,Ou=new O,hd=new O,mc=class extends Yt{constructor(e=new Ot,t=new fc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)dc.fromBufferAttribute(t,s-1),pc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=dc.distanceTo(pc);e.setAttribute("lineDistance",new ot(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qa.copy(i.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=r,e.ray.intersectsSphere(Qa)===!1)return;ud.copy(s).invert(),Io.copy(e.ray).applyMatrix4(ud);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=h.getX(x),y=h.getX(x+1),S=ec(this,e,Io,l,p,y,x);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=ec(this,e,Io,l,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=ec(this,e,Io,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=ec(this,e,Io,l,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ec(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(dc.fromBufferAttribute(a,s),pc.fromBufferAttribute(a,r),t.distanceSqToSegment(dc,pc,Ou,hd)>i)return;Ou.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ou);if(!(c<e.near||c>e.far))return{distance:c,point:hd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var fd=new O,dd=new O,Zo=class extends mc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)fd.fromBufferAttribute(t,s),dd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+fd.distanceTo(dd);e.setAttribute("lineDistance",new ot(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Jo=class extends Tn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=wn,this.minFilter=wn,this.generateMipmaps=!1,this.needsUpdate=!0}};var $i=class extends Tn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$o=class extends Tn{constructor(e,t,i=bs,s,r,o,a=wn,l=wn,c,h=Fr,u=1){if(h!==Fr&&h!==qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ko=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ys=class n extends Ot{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=i/2,p=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function y(){let v=new O,T=new O,A=0,b=(t-e)/i;for(let E=0;E<=r;E++){let M=[],_=E/r,w=_*(t-e)+e;for(let I=0;I<=s;I++){let D=I/s,U=D*l+a,F=Math.sin(U),B=Math.cos(U);T.x=w*F,T.y=-_*i+g,T.z=w*B,u.push(T.x,T.y,T.z),v.set(F,b,B).normalize(),f.push(v.x,v.y,v.z),d.push(D,1-_),M.push(m++)}x.push(M)}for(let E=0;E<s;E++)for(let M=0;M<r;M++){let _=x[M][E],w=x[M+1][E],I=x[M+1][E+1],D=x[M][E+1];(e>0||M!==0)&&(h.push(_,w,D),A+=3),(t>0||M!==r-1)&&(h.push(w,I,D),A+=3)}c.addGroup(p,A,0),p+=A}function S(v){let T=m,A=new rt,b=new O,E=0,M=v===!0?e:t,_=v===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,g*_,0),f.push(0,_,0),d.push(.5,.5),m++;let w=m;for(let I=0;I<=s;I++){let U=I/s*l+a,F=Math.cos(U),B=Math.sin(U);b.x=M*B,b.y=g*_,b.z=M*F,u.push(b.x,b.y,b.z),f.push(0,_,0),A.x=F*.5+.5,A.y=B*.5*_+.5,d.push(A.x,A.y),m++}for(let I=0;I<s;I++){let D=T+I,U=w+I;v===!0?h.push(U,U+1,D):h.push(U+1,U,D),E+=3}c.addGroup(p,E,v===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var gc=class n extends Ot{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new O,v=new O,T=new O;for(let A=0;A<t.length;A+=3)d(t[A+0],S),d(t[A+1],v),d(t[A+2],T),l(S,v,T,y)}function l(y,S,v,T){let A=T+1,b=[];for(let E=0;E<=A;E++){b[E]=[];let M=y.clone().lerp(v,E/A),_=S.clone().lerp(v,E/A),w=A-E;for(let I=0;I<=w;I++)I===0&&E===A?b[E][I]=M:b[E][I]=M.clone().lerp(_,I/w)}for(let E=0;E<A;E++)for(let M=0;M<2*(A-E)-1;M++){let _=Math.floor(M/2);M%2===0?(f(b[E][_+1]),f(b[E+1][_]),f(b[E][_])):(f(b[E][_+1]),f(b[E+1][_+1]),f(b[E+1][_]))}}function c(y){let S=new O;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(y),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let y=new O;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let v=g(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;o.push(v,1-T)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let S=o[y+0],v=o[y+2],T=o[y+4],A=Math.max(S,v,T),b=Math.min(S,v,T);A>.9&&b<.1&&(S<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,S){let v=y*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function m(){let y=new O,S=new O,v=new O,T=new O,A=new rt,b=new rt,E=new rt;for(let M=0,_=0;M<r.length;M+=9,_+=6){y.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),A.set(o[_+0],o[_+1]),b.set(o[_+2],o[_+3]),E.set(o[_+4],o[_+5]),T.copy(y).add(S).add(v).divideScalar(3);let w=g(T);x(A,_+0,y,w),x(b,_+2,S,w),x(E,_+4,v,w)}}function x(y,S,v,T){T<0&&y.x===1&&(o[S]=y.x-1),v.x===0&&v.z===0&&(o[S]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var jo=class n extends gc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},zt=class n extends Ot{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*f-o;for(let S=0;S<c;S++){let v=S*u-r;m.push(v,-y,0),x.push(0,0,1),g.push(S/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let S=y+c*p,v=y+c*(p+1),T=y+1+c*(p+1),A=y+1+c*p;d.push(S,v,A),d.push(v,T,A)}this.setIndex(d),this.setAttribute("position",new ot(m,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Qo=class n extends Ot{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new O,u=new O,f=new O;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,y=(s+1)*d+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var rn=class extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Zs=class extends Ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xc=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vc=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function tc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function kg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Js=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yc=class extends Js{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hu,endingEnd:Hu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gu:r=e,a=2*t-i;break;case Wu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Gu:o=e,l=2*i-t;break;case Wu:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,S=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+y*o[c+T]+S*o[l+T]+v*o[u+T];return r}},_c=class extends Js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Mc=class extends Js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Yn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tc(t,this.TimeBufferType),this.values=tc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:tc(e.times,Array),values:tc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Uo:t=this.InterpolantFactoryMethodDiscrete;break;case oc:t=this.InterpolantFactoryMethodLinear;break;case nc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return oc;case this.InterpolantFactoryMethodSmooth:return nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&kg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===nc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=oc;var _s=class extends Yn{constructor(e,t,i){super(e,t,i)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Uo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}};bc.prototype.ValueTypeName="color";var Sc=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}};Sc.prototype.ValueTypeName="number";var wc=class extends Js{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)xn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ea=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new wc(this.times,this.values,this.getValueSize(),e)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Yn{constructor(e,t,i){super(e,t,i)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Uo;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends Yn{constructor(e,t,i,s){super(e,t,i,s)}};Tc.prototype.ValueTypeName="vector";var Ec=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},lp=new Ec,Ac=class{constructor(e){this.manager=e!==void 0?e:lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hr=class extends Yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},yi=class extends Hr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zu=new Qe,pd=new O,md=new O,Cc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;pd.setFromMatrixPosition(e.matrixWorld),t.position.copy(pd),md.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(md),t.updateMatrixWorld(),zu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(zu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var gd=new Qe,Po=new O,ku=new O,Yu=class extends Cc{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new rt(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Po.setFromMatrixPosition(e.matrixWorld),i.position.copy(Po),ku.copy(i.position),ku.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(ku),i.updateMatrixWorld(),s.makeTranslation(-Po.x,-Po.y,-Po.z),gd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gd,i.coordinateSystem,i.reversedDepth)}},_i=class extends Hr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Yu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ta=class extends Go{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zu=class extends Cc{constructor(){super(new ta(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zn=class extends Hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new Zu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Rc=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ph="\\[\\]\\.:\\/",Vg=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",Hg="[^"+ph.replace("\\.","")+"]",Gg=/((?:WC+[\/:])*)/.source.replace("WC",mh),Wg=/(WCOD+)?/.source.replace("WCOD",Hg),Xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),Yg=new RegExp("^"+Gg+Wg+Xg+qg+"$"),Zg=["material","materials","bones","map"],Ju=class{constructor(e,t,i){let s=i||Xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vg,"")}static parseTrackName(e){let t=Yg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Zg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=Ju;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kM=new Float32Array(1);function gh(n,e,t,i){let s=Jg(i);switch(t){case rh:return n*e;case Wc:return n*e/s.components*s.byteLength;case Xc:return n*e/s.components*s.byteLength;case ah:return n*e*2/s.components*s.byteLength;case qc:return n*e*2/s.components*s.byteLength;case oh:return n*e*3/s.components*s.byteLength;case an:return n*e*4/s.components*s.byteLength;case Yc:return n*e*4/s.components*s.byteLength;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oa:case aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jc:case Kc:return Math.max(n,16)*Math.max(e,8)/4;case Zc:case $c:return Math.max(n,8)*Math.max(e,8)/2;case jc:case Qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case il:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case cl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ll:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ml:case gl:case xl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case vl:case yl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _l:case Ml:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jg(n){switch(n){case Mi:case th:return{byteLength:1,components:1};case Gr:case nh:case Wr:return{byteLength:2,components:1};case Hc:case Gc:return{byteLength:2,components:4};case bs:case Vc:case ri:return{byteLength:4,components:1};case ih:case sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Dp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function nx(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ax=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ux=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,fx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,gx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,xx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ex=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ax=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Cx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ux=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,Bx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Jx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,$x=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kx=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ev=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,tv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,nv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,iv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ov=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,av=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,fv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,yv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_v=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Mv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ev=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Av=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Iv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Lv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ov=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;

		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,zv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,kv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Vv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Hv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gv=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Wv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xv=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jv=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$v=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Kv=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ty=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ry=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ly=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,uy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,hy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,my=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,xy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_y=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,My=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,by=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Sy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ty=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ey=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ay=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ry=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Iy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Py=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ly=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Uy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Fy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ft={alphahash_fragment:ix,alphahash_pars_fragment:sx,alphamap_fragment:rx,alphamap_pars_fragment:ox,alphatest_fragment:ax,alphatest_pars_fragment:cx,aomap_fragment:lx,aomap_pars_fragment:ux,batching_pars_vertex:hx,batching_vertex:fx,begin_vertex:dx,beginnormal_vertex:px,bsdfs:mx,iridescence_fragment:gx,bumpmap_pars_fragment:xx,clipping_planes_fragment:vx,clipping_planes_pars_fragment:yx,clipping_planes_pars_vertex:_x,clipping_planes_vertex:Mx,color_fragment:bx,color_pars_fragment:Sx,color_pars_vertex:wx,color_vertex:Tx,common:Ex,cube_uv_reflection_fragment:Ax,defaultnormal_vertex:Cx,displacementmap_pars_vertex:Rx,displacementmap_vertex:Ix,emissivemap_fragment:Px,emissivemap_pars_fragment:Lx,colorspace_fragment:Dx,colorspace_pars_fragment:Ux,envmap_fragment:Fx,envmap_common_pars_fragment:Nx,envmap_pars_fragment:Bx,envmap_pars_vertex:Ox,envmap_physical_pars_fragment:Jx,envmap_vertex:zx,fog_vertex:kx,fog_pars_vertex:Vx,fog_fragment:Hx,fog_pars_fragment:Gx,gradientmap_pars_fragment:Wx,lightmap_pars_fragment:Xx,lights_lambert_fragment:qx,lights_lambert_pars_fragment:Yx,lights_pars_begin:Zx,lights_toon_fragment:$x,lights_toon_pars_fragment:Kx,lights_phong_fragment:jx,lights_phong_pars_fragment:Qx,lights_physical_fragment:ev,lights_physical_pars_fragment:tv,lights_fragment_begin:nv,lights_fragment_maps:iv,lights_fragment_end:sv,logdepthbuf_fragment:rv,logdepthbuf_pars_fragment:ov,logdepthbuf_pars_vertex:av,logdepthbuf_vertex:cv,map_fragment:lv,map_pars_fragment:uv,map_particle_fragment:hv,map_particle_pars_fragment:fv,metalnessmap_fragment:dv,metalnessmap_pars_fragment:pv,morphinstance_vertex:mv,morphcolor_vertex:gv,morphnormal_vertex:xv,morphtarget_pars_vertex:vv,morphtarget_vertex:yv,normal_fragment_begin:_v,normal_fragment_maps:Mv,normal_pars_fragment:bv,normal_pars_vertex:Sv,normal_vertex:wv,normalmap_pars_fragment:Tv,clearcoat_normal_fragment_begin:Ev,clearcoat_normal_fragment_maps:Av,clearcoat_pars_fragment:Cv,iridescence_pars_fragment:Rv,opaque_fragment:Iv,packing:Pv,premultiplied_alpha_fragment:Lv,project_vertex:Dv,dithering_fragment:Uv,dithering_pars_fragment:Fv,roughnessmap_fragment:Nv,roughnessmap_pars_fragment:Bv,shadowmap_pars_fragment:Ov,shadowmap_pars_vertex:zv,shadowmap_vertex:kv,shadowmask_pars_fragment:Vv,skinbase_vertex:Hv,skinning_pars_vertex:Gv,skinning_vertex:Wv,skinnormal_vertex:Xv,specularmap_fragment:qv,specularmap_pars_fragment:Yv,tonemapping_fragment:Zv,tonemapping_pars_fragment:Jv,transmission_fragment:$v,transmission_pars_fragment:Kv,uv_pars_fragment:jv,uv_pars_vertex:Qv,uv_vertex:ey,worldpos_vertex:ty,background_vert:ny,background_frag:iy,backgroundCube_vert:sy,backgroundCube_frag:ry,cube_vert:oy,cube_frag:ay,depth_vert:cy,depth_frag:ly,distanceRGBA_vert:uy,distanceRGBA_frag:hy,equirect_vert:fy,equirect_frag:dy,linedashed_vert:py,linedashed_frag:my,meshbasic_vert:gy,meshbasic_frag:xy,meshlambert_vert:vy,meshlambert_frag:yy,meshmatcap_vert:_y,meshmatcap_frag:My,meshnormal_vert:by,meshnormal_frag:Sy,meshphong_vert:wy,meshphong_frag:Ty,meshphysical_vert:Ey,meshphysical_frag:Ay,meshtoon_vert:Cy,meshtoon_frag:Ry,points_vert:Iy,points_frag:Py,shadow_vert:Ly,shadow_frag:Dy,sprite_vert:Uy,sprite_frag:Fy},Ie={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Pi={basic:{uniforms:Cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Cn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Cn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Cn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new qe(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Cn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Cn([Ie.points,Ie.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Cn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Cn([Ie.common,Ie.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Cn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Cn([Ie.sprite,Ie.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distanceRGBA:{uniforms:Cn([Ie.common,Ie.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distanceRGBA_vert,fragmentShader:ft.distanceRGBA_frag},shadow:{uniforms:Cn([Ie.lights,Ie.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Pi.physical={uniforms:Cn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Sl={r:0,b:0,g:0},tr=new Nn,Ny=new Qe;function By(n,e,t,i,s,r,o){let a=new qe(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?t:e).get(v)),v}function x(S){let v=!1,T=m(S);T===null?p(a,l):T&&T.isColor&&(p(T,1),v=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(S,v){let T=m(v);T&&(T.isCubeTexture||T.mapping===na)?(h===void 0&&(h=new Ne(new En(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:er(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),tr.copy(v.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ny.makeRotationFromEuler(tr)),h.material.toneMapped=Et.getTransfer(T.colorSpace)!==Nt,(u!==T||f!==T.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Ne(new zt(2,2),new bt({name:"BackgroundMaterial",uniforms:er(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Et.getTransfer(T.colorSpace)!==Nt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,v){S.getRGB(Sl,dh(n)),i.buffers.color.setClear(Sl.r,Sl.g,Sl.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:x,addToRenderList:g,dispose:y}}function Oy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(_,w,I,D,U){let F=!1,B=u(D,I,w);r!==B&&(r=B,c(r.object)),F=d(_,D,I,U),F&&m(_,D,I,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,v(_,w,I,D),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,w,I){let D=I.wireframe===!0,U=i[_.id];U===void 0&&(U={},i[_.id]=U);let F=U[w.id];F===void 0&&(F={},U[w.id]=F);let B=F[D];return B===void 0&&(B=f(l()),F[D]=B),B}function f(_){let w=[],I=[],D=[];for(let U=0;U<t;U++)w[U]=0,I[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:I,attributeDivisors:D,object:_,attributes:{},index:null}}function d(_,w,I,D){let U=r.attributes,F=w.attributes,B=0,Y=I.getAttributes();for(let k in Y)if(Y[k].location>=0){let le=U[k],ae=F[k];if(ae===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(ae=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(ae=_.instanceColor)),le===void 0||le.attribute!==ae||ae&&le.data!==ae.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function m(_,w,I,D){let U={},F=w.attributes,B=0,Y=I.getAttributes();for(let k in Y)if(Y[k].location>=0){let le=F[k];le===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(le=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(le=_.instanceColor));let ae={};ae.attribute=le,le&&le.data&&(ae.data=le.data),U[k]=ae,B++}r.attributes=U,r.attributesNum=B,r.index=D}function x(){let _=r.newAttributes;for(let w=0,I=_.length;w<I;w++)_[w]=0}function g(_){p(_,0)}function p(_,w){let I=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;I[_]=1,D[_]===0&&(n.enableVertexAttribArray(_),D[_]=1),U[_]!==w&&(n.vertexAttribDivisor(_,w),U[_]=w)}function y(){let _=r.newAttributes,w=r.enabledAttributes;for(let I=0,D=w.length;I<D;I++)w[I]!==_[I]&&(n.disableVertexAttribArray(I),w[I]=0)}function S(_,w,I,D,U,F,B){B===!0?n.vertexAttribIPointer(_,w,I,U,F):n.vertexAttribPointer(_,w,I,D,U,F)}function v(_,w,I,D){x();let U=D.attributes,F=I.getAttributes(),B=w.defaultAttributeValues;for(let Y in F){let k=F[Y];if(k.location>=0){let j=U[Y];if(j===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(j=_.instanceColor)),j!==void 0){let le=j.normalized,ae=j.itemSize,we=e.get(j);if(we===void 0)continue;let ie=we.buffer,ee=we.type,Z=we.bytesPerElement,V=ee===n.INT||ee===n.UNSIGNED_INT||j.gpuType===Vc;if(j.isInterleavedBufferAttribute){let W=j.data,ne=W.stride,me=j.offset;if(W.isInstancedInterleavedBuffer){for(let oe=0;oe<k.locationSize;oe++)p(k.location+oe,W.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let oe=0;oe<k.locationSize;oe++)g(k.location+oe);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let oe=0;oe<k.locationSize;oe++)S(k.location+oe,ae/k.locationSize,ee,le,ne*Z,(me+ae/k.locationSize*oe)*Z,V)}else{if(j.isInstancedBufferAttribute){for(let W=0;W<k.locationSize;W++)p(k.location+W,j.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let W=0;W<k.locationSize;W++)g(k.location+W);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let W=0;W<k.locationSize;W++)S(k.location+W,ae/k.locationSize,ee,le,ae*Z,ae/k.locationSize*W*Z,V)}}else if(B!==void 0){let le=B[Y];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(k.location,le);break;case 3:n.vertexAttrib3fv(k.location,le);break;case 4:n.vertexAttrib4fv(k.location,le);break;default:n.vertexAttrib1fv(k.location,le)}}}}y()}function T(){E();for(let _ in i){let w=i[_];for(let I in w){let D=w[I];for(let U in D)h(D[U].object),delete D[U];delete w[I]}delete i[_]}}function A(_){if(i[_.id]===void 0)return;let w=i[_.id];for(let I in w){let D=w[I];for(let U in D)h(D[U].object),delete D[U];delete w[I]}delete i[_.id]}function b(_){for(let w in i){let I=i[w];if(I[_.id]===void 0)continue;let D=I[_.id];for(let U in D)h(D[U].object),delete D[U];delete I[_.id]}}function E(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function zy(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ky(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==an&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let E=b===Wr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Mi&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==ri&&!E)}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:T,maxSamples:A}}function Vy(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ii,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:i,S=y*4,v=p.clippingState||null;l.value=v,v=h(m,f,S,d);for(let T=0;T!==S;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,v=d;S!==x;++S,v+=4)o.copy(u[S]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Hy(n){let e=new WeakMap;function t(o,a){return a===Oc?o.mapping=Ks:a===zc&&(o.mapping=js),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oc||a===zc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new hc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Zr=4,up=[.125,.215,.35,.446,.526,.582],sr=20,xh=new ta,hp=new qe,vh=null,yh=0,_h=0,Mh=!1,ir=(1+Math.sqrt(5))/2,Yr=1/ir,fp=[new O(-ir,Yr,0),new O(ir,Yr,0),new O(-Yr,0,ir),new O(Yr,0,ir),new O(0,ir,-Yr),new O(0,ir,Yr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Gy=new O,$r=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Gy}=r;vh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vh,yh,_h),this._renderer.xr.enabled=Mh,e.scissorTest=!1,wl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ks||e.mapping===js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:Wr,format:an,colorSpace:qs,depthBuffer:!1},s=dp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wy(r)),this._blurMaterial=Xy(r,e,t)}return s}_compileMaterial(e){let t=new Ne(this._lodPlanes[0],e);this._renderer.compile(t,xh)}_sceneToCubeUV(e,t,i,s,r){let l=new Ht(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(hp),u.toneMapping=ji,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Zt({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new Ne(new En,x),p=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(hp),p=!0);for(let S=0;S<6;S++){let v=S%3;v===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):v===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let T=this._cubeSize;wl(s,v*T,S>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ks||e.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;wl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,xh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=fp[(s-r-1)%fp.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ne(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*sr-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):sr;g>sr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${sr}`);let p=[],y=0;for(let b=0;b<sr;++b){let E=b/x,M=Math.exp(-E*E/2);p.push(M),b===0?y+=M:b<g&&(y+=2*M)}for(let b=0;b<p.length;b++)p[b]=p[b]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=m,f.mipInt.value=S-i;let v=this._sizeLods[s],T=3*v*(s>S-Zr?s-S+Zr:0),A=4*(this._cubeSize-v);wl(t,T,A,3*v,2*v),l.setRenderTarget(t),l.render(u,xh)}};function Wy(n){let e=[],t=[],i=[],s=n,r=n-Zr+1+up.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Zr?l=up[o-n+Zr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),S=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let A=0;A<d;A++){let b=A%3*2/3-1,E=A>2?0:-1,M=[b,E,0,b+2/3,E,0,b+2/3,E+1,0,b,E,0,b+2/3,E+1,0,b,E+1,0];y.set(M,x*m*A),S.set(f,g*m*A);let _=[A,A,A,A,A,A];v.set(_,p*m*A)}let T=new Ot;T.setAttribute("position",new Ut(y,x)),T.setAttribute("uv",new Ut(S,g)),T.setAttribute("faceIndex",new Ut(v,p)),e.push(T),s>Zr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function dp(n,e,t){let i=new Dn(n,e,t);return i.texture.mapping=na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Xy(n,e,t){let i=new Float32Array(sr),s=new O(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function pp(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function mp(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Ph(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function qy(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Oc||l===zc,h=l===Ks||l===js;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new $r(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new $r(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Yy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Br("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Zy(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let S=0,v=y.length;S<v;S+=3){let T=y[S+0],A=y[S+1],b=y[S+2];f.push(T,A,A,b,b,T)}}else if(m!==void 0){let y=m.array;x=m.version;for(let S=0,v=y.length/3-1;S<v;S+=3){let T=S+0,A=S+1,b=S+2;f.push(T,A,A,b,b,T)}}else return;let g=new(fh(f)?Ho:Vo)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Jy(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),t.update(d,i,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $y(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ky(n,e,t){let i=new WeakMap,s=new lt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let M=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let v=a.attributes.position.count*S,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*T*4*u),b=new Oo(A,v,T,u);b.type=ri,b.needsUpdate=!0;let E=S*4;for(let _=0;_<u;_++){let w=g[_],I=p[_],D=y[_],U=v*T*4*_;for(let F=0;F<w.count;F++){let B=F*E;d===!0&&(s.fromBufferAttribute(w,F),A[U+B+0]=s.x,A[U+B+1]=s.y,A[U+B+2]=s.z,A[U+B+3]=0),m===!0&&(s.fromBufferAttribute(I,F),A[U+B+4]=s.x,A[U+B+5]=s.y,A[U+B+6]=s.z,A[U+B+7]=0),x===!0&&(s.fromBufferAttribute(D,F),A[U+B+8]=s.x,A[U+B+9]=s.y,A[U+B+10]=s.z,A[U+B+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:b,size:new rt(v,T)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function jy(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Up=new Tn,gp=new $o(1,1),Fp=new Oo,Np=new lc,Bp=new Wo,xp=[],vp=[],yp=new Float32Array(16),_p=new Float32Array(9),Mp=new Float32Array(4);function Kr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=xp[s];if(r===void 0&&(r=new Float32Array(s),xp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Al(n,e){let t=vp[e];t===void 0&&(t=new Int32Array(e),vp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Qy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function e1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2fv(this.addr,e),ln(t,e)}}function t1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;n.uniform3fv(this.addr,e),ln(t,e)}}function n1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4fv(this.addr,e),ln(t,e)}}function i1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,i))return;Mp.set(i),n.uniformMatrix2fv(this.addr,!1,Mp),ln(t,i)}}function s1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,i))return;_p.set(i),n.uniformMatrix3fv(this.addr,!1,_p),ln(t,i)}}function r1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,i))return;yp.set(i),n.uniformMatrix4fv(this.addr,!1,yp),ln(t,i)}}function o1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function a1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2iv(this.addr,e),ln(t,e)}}function c1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3iv(this.addr,e),ln(t,e)}}function l1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4iv(this.addr,e),ln(t,e)}}function u1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function h1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2uiv(this.addr,e),ln(t,e)}}function f1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3uiv(this.addr,e),ln(t,e)}}function d1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4uiv(this.addr,e),ln(t,e)}}function p1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(gp.compareFunction=ch,r=gp):r=Up,t.setTexture2D(e||r,s)}function m1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Np,s)}function g1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Bp,s)}function x1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Fp,s)}function v1(n){switch(n){case 5126:return Qy;case 35664:return e1;case 35665:return t1;case 35666:return n1;case 35674:return i1;case 35675:return s1;case 35676:return r1;case 5124:case 35670:return o1;case 35667:case 35671:return a1;case 35668:case 35672:return c1;case 35669:case 35673:return l1;case 5125:return u1;case 36294:return h1;case 36295:return f1;case 36296:return d1;case 35678:case 36198:case 36298:case 36306:case 35682:return p1;case 35679:case 36299:case 36307:return m1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return x1}}function y1(n,e){n.uniform1fv(this.addr,e)}function _1(n,e){let t=Kr(e,this.size,2);n.uniform2fv(this.addr,t)}function M1(n,e){let t=Kr(e,this.size,3);n.uniform3fv(this.addr,t)}function b1(n,e){let t=Kr(e,this.size,4);n.uniform4fv(this.addr,t)}function S1(n,e){let t=Kr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function w1(n,e){let t=Kr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function T1(n,e){let t=Kr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function E1(n,e){n.uniform1iv(this.addr,e)}function A1(n,e){n.uniform2iv(this.addr,e)}function C1(n,e){n.uniform3iv(this.addr,e)}function R1(n,e){n.uniform4iv(this.addr,e)}function I1(n,e){n.uniform1uiv(this.addr,e)}function P1(n,e){n.uniform2uiv(this.addr,e)}function L1(n,e){n.uniform3uiv(this.addr,e)}function D1(n,e){n.uniform4uiv(this.addr,e)}function U1(n,e,t){let i=this.cache,s=e.length,r=Al(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Up,r[o])}function F1(n,e,t){let i=this.cache,s=e.length,r=Al(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Np,r[o])}function N1(n,e,t){let i=this.cache,s=e.length,r=Al(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Bp,r[o])}function B1(n,e,t){let i=this.cache,s=e.length,r=Al(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Fp,r[o])}function O1(n){switch(n){case 5126:return y1;case 35664:return _1;case 35665:return M1;case 35666:return b1;case 35674:return S1;case 35675:return w1;case 35676:return T1;case 5124:case 35670:return E1;case 35667:case 35671:return A1;case 35668:case 35672:return C1;case 35669:case 35673:return R1;case 5125:return I1;case 36294:return P1;case 36295:return L1;case 36296:return D1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return F1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return B1}}var Sh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=v1(t.type)}},wh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=O1(t.type)}},Th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},bh=/(\w+)(\])?(\[|\.)?/g;function bp(n,e){n.seq.push(e),n.map[e.id]=e}function z1(n,e,t){let i=n.name,s=i.length;for(bh.lastIndex=0;;){let r=bh.exec(i),o=bh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){bp(t,c===void 0?new Sh(a,n,e):new wh(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Th(a),bp(t,u)),t=u}}}var Jr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);z1(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Sp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var k1=37297,V1=0;function H1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var wp=new ut;function G1(n){Et._getMatrix(wp,Et.workingColorSpace,n);let e=`mat3( ${wp.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(n)){case Fo:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Tp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+H1(n.getShaderSource(e),a)}else return r}function W1(n,e){let t=G1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function X1(n,e){let t;switch(e){case kd:t="Linear";break;case Vd:t="Reinhard";break;case Hd:t="Cineon";break;case Gd:t="ACESFilmic";break;case Xd:t="AgX";break;case qd:t="Neutral";break;case Wd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tl=new O;function q1(){Et.getLuminanceCoefficients(Tl);let n=Tl.x.toFixed(4),e=Tl.y.toFixed(4),t=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function Z1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function J1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ca(n){return n!==""}function Ep(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ap(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(n){return n.replace($1,j1)}var K1=new Map;function j1(n,e){let t=ft[e];if(t===void 0){let i=K1.get(e);if(i!==void 0)t=ft[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Eh(t)}var Q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cp(n){return n.replace(Q1,e_)}function e_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function t_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ku?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===yd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function n_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ks:case js:e="ENVMAP_TYPE_CUBE";break;case na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function i_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case js:e="ENVMAP_MODE_REFRACTION";break}return e}function s_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bc:e="ENVMAP_BLENDING_MULTIPLY";break;case Od:e="ENVMAP_BLENDING_MIX";break;case zd:e="ENVMAP_BLENDING_ADD";break}return e}function r_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function o_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=t_(t),c=n_(t),h=i_(t),u=s_(t),f=r_(t),d=Y1(t),m=Z1(r),x=s.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ca).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ca).join(`
`),p.length>0&&(p+=`
`)):(g=[Rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),p=[Rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?ft.tonemapping_pars_fragment:"",t.toneMapping!==ji?X1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,W1("linearToOutputTexel",t.outputColorSpace),q1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ca).join(`
`)),o=Eh(o),o=Ep(o,t),o=Ap(o,t),a=Eh(a),a=Ep(a,t),a=Ap(a,t),o=Cp(o),a=Cp(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=y+g+o,v=y+p+a,T=Sp(s,s.VERTEX_SHADER,S),A=Sp(s,s.FRAGMENT_SHADER,v);s.attachShader(x,T),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(w){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(T)||"",U=s.getShaderInfoLog(A)||"",F=I.trim(),B=D.trim(),Y=U.trim(),k=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,T,A);else{let le=Tp(s,T,"vertex"),ae=Tp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+F+`
`+le+`
`+ae)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(B===""||Y==="")&&(j=!1);j&&(w.diagnostics={runnable:k,programLog:F,vertexShader:{log:B,prefix:g},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(T),s.deleteShader(A),E=new Jr(s,x),M=J1(s,x)}let E;this.getUniforms=function(){return E===void 0&&b(this),E};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,k1)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}var a_=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ch(e),t.set(e,i)),i}},Ch=class{constructor(e){this.id=a_++,this.code=e,this.usedTimes=0}};function c_(n,e,t,i,s,r,o){let a=new zo,l=new Ah,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,_,w,I,D){let U=I.fog,F=D.geometry,B=M.isMeshStandardMaterial?I.environment:null,Y=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),k=Y&&Y.mapping===na?Y.image.height:null,j=m[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let le=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ae=le!==void 0?le.length:0,we=0;F.morphAttributes.position!==void 0&&(we=1),F.morphAttributes.normal!==void 0&&(we=2),F.morphAttributes.color!==void 0&&(we=3);let ie,ee,Z,V;if(j){let vt=Pi[j];ie=vt.vertexShader,ee=vt.fragmentShader}else ie=M.vertexShader,ee=M.fragmentShader,l.update(M),Z=l.getVertexShaderID(M),V=l.getFragmentShaderID(M);let W=n.getRenderTarget(),ne=n.state.buffers.depth.getReversed(),me=D.isInstancedMesh===!0,oe=D.isBatchedMesh===!0,he=!!M.map,Pe=!!M.matcap,N=!!Y,$e=!!M.aoMap,Ce=!!M.lightMap,Le=!!M.bumpMap,De=!!M.normalMap,pt=!!M.displacementMap,Me=!!M.emissiveMap,Ke=!!M.metalnessMap,wt=!!M.roughnessMap,$=M.anisotropy>0,L=M.clearcoat>0,R=M.dispersion>0,q=M.iridescence>0,re=M.sheen>0,fe=M.transmission>0,se=$&&!!M.anisotropyMap,Ve=L&&!!M.clearcoatMap,xe=L&&!!M.clearcoatNormalMap,ke=L&&!!M.clearcoatRoughnessMap,Oe=q&&!!M.iridescenceMap,pe=q&&!!M.iridescenceThicknessMap,Te=re&&!!M.sheenColorMap,je=re&&!!M.sheenRoughnessMap,Ee=!!M.specularMap,Se=!!M.specularColorMap,nt=!!M.specularIntensityMap,H=fe&&!!M.transmissionMap,_e=fe&&!!M.thicknessMap,be=!!M.gradientMap,ze=!!M.alphaMap,ge=M.alphaTest>0,de=!!M.alphaHash,Ge=!!M.extensions,st=ji;M.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(st=n.toneMapping);let At={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:ie,fragmentShader:ee,defines:M.defines,customVertexShaderID:Z,customFragmentShaderID:V,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:oe,batchingColor:oe&&D._colorsTexture!==null,instancing:me,instancingColor:me&&D.instanceColor!==null,instancingMorph:me&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:qs,alphaToCoverage:!!M.alphaToCoverage,map:he,matcap:Pe,envMap:N,envMapMode:N&&Y.mapping,envMapCubeUVHeight:k,aoMap:$e,lightMap:Ce,bumpMap:Le,normalMap:De,displacementMap:f&&pt,emissiveMap:Me,normalMapObjectSpace:De&&M.normalMapType===Kd,normalMapTangentSpace:De&&M.normalMapType===bl,metalnessMap:Ke,roughnessMap:wt,anisotropy:$,anisotropyMap:se,clearcoat:L,clearcoatMap:Ve,clearcoatNormalMap:xe,clearcoatRoughnessMap:ke,dispersion:R,iridescence:q,iridescenceMap:Oe,iridescenceThicknessMap:pe,sheen:re,sheenColorMap:Te,sheenRoughnessMap:je,specularMap:Ee,specularColorMap:Se,specularIntensityMap:nt,transmission:fe,transmissionMap:H,thicknessMap:_e,gradientMap:be,opaque:M.transparent===!1&&M.blending===Ws&&M.alphaToCoverage===!1,alphaMap:ze,alphaTest:ge,alphaHash:de,combine:M.combine,mapUv:he&&x(M.map.channel),aoMapUv:$e&&x(M.aoMap.channel),lightMapUv:Ce&&x(M.lightMap.channel),bumpMapUv:Le&&x(M.bumpMap.channel),normalMapUv:De&&x(M.normalMap.channel),displacementMapUv:pt&&x(M.displacementMap.channel),emissiveMapUv:Me&&x(M.emissiveMap.channel),metalnessMapUv:Ke&&x(M.metalnessMap.channel),roughnessMapUv:wt&&x(M.roughnessMap.channel),anisotropyMapUv:se&&x(M.anisotropyMap.channel),clearcoatMapUv:Ve&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:xe&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:je&&x(M.sheenRoughnessMap.channel),specularMapUv:Ee&&x(M.specularMap.channel),specularColorMapUv:Se&&x(M.specularColorMap.channel),specularIntensityMapUv:nt&&x(M.specularIntensityMap.channel),transmissionMapUv:H&&x(M.transmissionMap.channel),thicknessMapUv:_e&&x(M.thicknessMap.channel),alphaMapUv:ze&&x(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(De||$),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(he||ze),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:D.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:we,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:he&&M.map.isVideoTexture===!0&&Et.getTransfer(M.map.colorSpace)===Nt,decodeVideoTextureEmissive:Me&&M.emissiveMap.isVideoTexture===!0&&Et.getTransfer(M.emissiveMap.colorSpace)===Nt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===pn,flipSided:M.side===on,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ge&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&M.extensions.multiDraw===!0||oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function p(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let w in M.defines)_.push(w),_.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(y(_,M),S(_,M),_.push(n.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function y(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function S(M,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let _=m[M.type],w;if(_){let I=Pi[_];w=cp.clone(I.uniforms)}else w=M.uniforms;return w}function T(M,_){let w;for(let I=0,D=h.length;I<D;I++){let U=h[I];if(U.cacheKey===_){w=U,++w.usedTimes;break}}return w===void 0&&(w=new o_(n,_,M,r),h.push(w)),w}function A(M){if(--M.usedTimes===0){let _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function b(M){l.remove(M)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:A,releaseShaderCache:b,programs:h,dispose:E}}function l_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function u_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ip(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Pp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,m,x,g){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||u_),i.length>1&&i.sort(f||Ip),s.length>1&&s.sort(f||Ip)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function h_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Pp,n.set(i,[o])):s>=r.length?(o=new Pp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function f_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new qe};break;case"SpotLight":t={position:new O,direction:new O,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function d_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var p_=0;function m_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function g_(n){let e=new f_,t=d_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,r=new Qe,o=new Qe;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,S=0,v=0,T=0,A=0,b=0;c.sort(m_);for(let M=0,_=c.length;M<_;M++){let w=c[M],I=w.color,D=w.intensity,U=w.distance,F=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=I.r*D,u+=I.g*D,f+=I.b*D;else if(w.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(w.sh.coefficients[B],D);b++}else if(w.isDirectionalLight){let B=e.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let Y=w.shadow,k=t.get(w);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=w.shadow.matrix,y++}i.directional[d]=B,d++}else if(w.isSpotLight){let B=e.get(w);B.position.setFromMatrixPosition(w.matrixWorld),B.color.copy(I).multiplyScalar(D),B.distance=U,B.coneCos=Math.cos(w.angle),B.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),B.decay=w.decay,i.spot[x]=B;let Y=w.shadow;if(w.map&&(i.spotLightMap[T]=w.map,T++,Y.updateMatrices(w),w.castShadow&&A++),i.spotLightMatrix[x]=Y.matrix,w.castShadow){let k=t.get(w);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=F,v++}x++}else if(w.isRectAreaLight){let B=e.get(w);B.color.copy(I).multiplyScalar(D),B.halfWidth.set(w.width*.5,0,0),B.halfHeight.set(0,w.height*.5,0),i.rectArea[g]=B,g++}else if(w.isPointLight){let B=e.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),B.distance=w.distance,B.decay=w.decay,w.castShadow){let Y=w.shadow,k=t.get(w);k.shadowIntensity=Y.intensity,k.shadowBias=Y.bias,k.shadowNormalBias=Y.normalBias,k.shadowRadius=Y.radius,k.shadowMapSize=Y.mapSize,k.shadowCameraNear=Y.camera.near,k.shadowCameraFar=Y.camera.far,i.pointShadow[m]=k,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=w.shadow.matrix,S++}i.point[m]=B,m++}else if(w.isHemisphereLight){let B=e.get(w);B.skyColor.copy(w.color).multiplyScalar(D),B.groundColor.copy(w.groundColor).multiplyScalar(D),i.hemi[p]=B,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let E=i.hash;(E.directionalLength!==d||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==y||E.numPointShadows!==S||E.numSpotShadows!==v||E.numSpotMaps!==T||E.numLightProbes!==b)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=v+T-A,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=b,E.directionalLength=d,E.pointLength=m,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=y,E.numPointShadows=S,E.numSpotShadows=v,E.numSpotMaps=T,E.numLightProbes=b,i.version=p_++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let S=c[p];if(S.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(S.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(S.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Lp(n){let e=new g_(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function x_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Lp(n),e.set(s,[a])):r>=o.length?(a=new Lp(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var v_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function __(n,e,t){let i=new Ri,s=new rt,r=new rt,o=new lt,a=new xc({depthPacking:$d}),l=new vc,c={},h=t.maxTextureSize,u={[Xn]:on,[on]:Xn,[pn]:pn},f=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:v_,fragmentShader:y_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ot;m.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ne(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ku;let p=this.type;this.render=function(A,b,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let M=n.getRenderTarget(),_=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Ki),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=p!==Ii&&this.type===Ii,U=p===Ii&&this.type!==Ii;for(let F=0,B=A.length;F<B;F++){let Y=A[F],k=Y.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();if(s.multiply(j),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,k.mapSize.y=r.y)),k.map===null||D===!0||U===!0){let ae=this.type!==Ii?{minFilter:wn,magFilter:wn}:{};k.map!==null&&k.map.dispose(),k.map=new Dn(s.x,s.y,ae),k.map.texture.name=Y.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let le=k.getViewportCount();for(let ae=0;ae<le;ae++){let we=k.getViewport(ae);o.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),I.viewport(o),k.updateMatrices(Y,ae),i=k.getFrustum(),v(b,E,k.camera,Y,this.type)}k.isPointLightShadow!==!0&&this.type===Ii&&y(k,E),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(M,_,w)};function y(A,b){let E=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Dn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(b,null,E,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(b,null,E,d,x,null)}function S(A,b,E,M){let _=null,w=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)_=w;else if(_=E.isPointLight===!0?l:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let I=_.uuid,D=b.uuid,U=c[I];U===void 0&&(U={},c[I]=U);let F=U[D];F===void 0&&(F=_.clone(),U[D]=F,b.addEventListener("dispose",T)),_=F}if(_.visible=b.visible,_.wireframe=b.wireframe,M===Ii?_.side=b.shadowSide!==null?b.shadowSide:b.side:_.side=b.shadowSide!==null?b.shadowSide:u[b.side],_.alphaMap=b.alphaMap,_.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,_.map=b.map,_.clipShadows=b.clipShadows,_.clippingPlanes=b.clippingPlanes,_.clipIntersection=b.clipIntersection,_.displacementMap=b.displacementMap,_.displacementScale=b.displacementScale,_.displacementBias=b.displacementBias,_.wireframeLinewidth=b.wireframeLinewidth,_.linewidth=b.linewidth,E.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let I=n.properties.get(_);I.light=E}return _}function v(A,b,E,M,_){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Ii)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let D=e.update(A),U=A.material;if(Array.isArray(U)){let F=D.groups;for(let B=0,Y=F.length;B<Y;B++){let k=F[B],j=U[k.materialIndex];if(j&&j.visible){let le=S(A,j,M,_);A.onBeforeShadow(n,A,b,E,D,le,k),n.renderBufferDirect(E,null,D,le,A,k),A.onAfterShadow(n,A,b,E,D,le,k)}}}else if(U.visible){let F=S(A,U,M,_);A.onBeforeShadow(n,A,b,E,D,F,null),n.renderBufferDirect(E,null,D,F,A,null),A.onAfterShadow(n,A,b,E,D,F,null)}}let I=A.children;for(let D=0,U=I.length;D<U;D++)v(I[D],b,E,M,_)}function T(A){A.target.removeEventListener("dispose",T);for(let E in c){let M=c[E],_=A.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var M_={[Ic]:Pc,[Lc]:Fc,[Dc]:Nc,[Xs]:Uc,[Pc]:Ic,[Fc]:Lc,[Nc]:Dc,[Uc]:Xs};function b_(n,e){function t(){let H=!1,_e=new lt,be=null,ze=new lt(0,0,0,0);return{setMask:function(ge){be!==ge&&!H&&(n.colorMask(ge,ge,ge,ge),be=ge)},setLocked:function(ge){H=ge},setClear:function(ge,de,Ge,st,At){At===!0&&(ge*=st,de*=st,Ge*=st),_e.set(ge,de,Ge,st),ze.equals(_e)===!1&&(n.clearColor(ge,de,Ge,st),ze.copy(_e))},reset:function(){H=!1,be=null,ze.set(-1,0,0,0)}}}function i(){let H=!1,_e=!1,be=null,ze=null,ge=null;return{setReversed:function(de){if(_e!==de){let Ge=e.get("EXT_clip_control");de?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),_e=de;let st=ge;ge=null,this.setClear(st)}},getReversed:function(){return _e},setTest:function(de){de?W(n.DEPTH_TEST):ne(n.DEPTH_TEST)},setMask:function(de){be!==de&&!H&&(n.depthMask(de),be=de)},setFunc:function(de){if(_e&&(de=M_[de]),ze!==de){switch(de){case Ic:n.depthFunc(n.NEVER);break;case Pc:n.depthFunc(n.ALWAYS);break;case Lc:n.depthFunc(n.LESS);break;case Xs:n.depthFunc(n.LEQUAL);break;case Dc:n.depthFunc(n.EQUAL);break;case Uc:n.depthFunc(n.GEQUAL);break;case Fc:n.depthFunc(n.GREATER);break;case Nc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ze=de}},setLocked:function(de){H=de},setClear:function(de){ge!==de&&(_e&&(de=1-de),n.clearDepth(de),ge=de)},reset:function(){H=!1,be=null,ze=null,ge=null,_e=!1}}}function s(){let H=!1,_e=null,be=null,ze=null,ge=null,de=null,Ge=null,st=null,At=null;return{setTest:function(vt){H||(vt?W(n.STENCIL_TEST):ne(n.STENCIL_TEST))},setMask:function(vt){_e!==vt&&!H&&(n.stencilMask(vt),_e=vt)},setFunc:function(vt,fi,Fn){(be!==vt||ze!==fi||ge!==Fn)&&(n.stencilFunc(vt,fi,Fn),be=vt,ze=fi,ge=Fn)},setOp:function(vt,fi,Fn){(de!==vt||Ge!==fi||st!==Fn)&&(n.stencilOp(vt,fi,Fn),de=vt,Ge=fi,st=Fn)},setLocked:function(vt){H=vt},setClear:function(vt){At!==vt&&(n.clearStencil(vt),At=vt)},reset:function(){H=!1,_e=null,be=null,ze=null,ge=null,de=null,Ge=null,st=null,At=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,S=null,v=null,T=null,A=null,b=new qe(0,0,0),E=0,M=!1,_=null,w=null,I=null,D=null,U=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Y=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=Y>=1):k.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=Y>=2);let j=null,le={},ae=n.getParameter(n.SCISSOR_BOX),we=n.getParameter(n.VIEWPORT),ie=new lt().fromArray(ae),ee=new lt().fromArray(we);function Z(H,_e,be,ze){let ge=new Uint8Array(4),de=n.createTexture();n.bindTexture(H,de),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<be;Ge++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,ze,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(_e+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return de}let V={};V[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),V[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),V[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(n.DEPTH_TEST),o.setFunc(Xs),Le(!1),De($u),W(n.CULL_FACE),$e(Ki);function W(H){h[H]!==!0&&(n.enable(H),h[H]=!0)}function ne(H){h[H]!==!1&&(n.disable(H),h[H]=!1)}function me(H,_e){return u[H]!==_e?(n.bindFramebuffer(H,_e),u[H]=_e,H===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=_e),H===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function oe(H,_e){let be=d,ze=!1;if(H){be=f.get(_e),be===void 0&&(be=[],f.set(_e,be));let ge=H.textures;if(be.length!==ge.length||be[0]!==n.COLOR_ATTACHMENT0){for(let de=0,Ge=ge.length;de<Ge;de++)be[de]=n.COLOR_ATTACHMENT0+de;be.length=ge.length,ze=!0}}else be[0]!==n.BACK&&(be[0]=n.BACK,ze=!0);ze&&n.drawBuffers(be)}function he(H){return m!==H?(n.useProgram(H),m=H,!0):!1}let Pe={[ys]:n.FUNC_ADD,[Md]:n.FUNC_SUBTRACT,[bd]:n.FUNC_REVERSE_SUBTRACT};Pe[Sd]=n.MIN,Pe[wd]=n.MAX;let N={[Td]:n.ZERO,[Ed]:n.ONE,[Ad]:n.SRC_COLOR,[ic]:n.SRC_ALPHA,[Dd]:n.SRC_ALPHA_SATURATE,[Pd]:n.DST_COLOR,[Rd]:n.DST_ALPHA,[Cd]:n.ONE_MINUS_SRC_COLOR,[sc]:n.ONE_MINUS_SRC_ALPHA,[Ld]:n.ONE_MINUS_DST_COLOR,[Id]:n.ONE_MINUS_DST_ALPHA,[Ud]:n.CONSTANT_COLOR,[Fd]:n.ONE_MINUS_CONSTANT_COLOR,[Nd]:n.CONSTANT_ALPHA,[Bd]:n.ONE_MINUS_CONSTANT_ALPHA};function $e(H,_e,be,ze,ge,de,Ge,st,At,vt){if(H===Ki){x===!0&&(ne(n.BLEND),x=!1);return}if(x===!1&&(W(n.BLEND),x=!0),H!==_d){if(H!==g||vt!==M){if((p!==ys||v!==ys)&&(n.blendEquation(n.FUNC_ADD),p=ys,v=ys),vt)switch(H){case Ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $s:n.blendFunc(n.ONE,n.ONE);break;case ju:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ju:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}y=null,S=null,T=null,A=null,b.set(0,0,0),E=0,g=H,M=vt}return}ge=ge||_e,de=de||be,Ge=Ge||ze,(_e!==p||ge!==v)&&(n.blendEquationSeparate(Pe[_e],Pe[ge]),p=_e,v=ge),(be!==y||ze!==S||de!==T||Ge!==A)&&(n.blendFuncSeparate(N[be],N[ze],N[de],N[Ge]),y=be,S=ze,T=de,A=Ge),(st.equals(b)===!1||At!==E)&&(n.blendColor(st.r,st.g,st.b,At),b.copy(st),E=At),g=H,M=!1}function Ce(H,_e){H.side===pn?ne(n.CULL_FACE):W(n.CULL_FACE);let be=H.side===on;_e&&(be=!be),Le(be),H.blending===Ws&&H.transparent===!1?$e(Ki):$e(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let ze=H.stencilWrite;a.setTest(ze),ze&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Me(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?W(n.SAMPLE_ALPHA_TO_COVERAGE):ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(H){_!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),_=H)}function De(H){H!==xd?(W(n.CULL_FACE),H!==w&&(H===$u?n.cullFace(n.BACK):H===vd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ne(n.CULL_FACE),w=H}function pt(H){H!==I&&(B&&n.lineWidth(H),I=H)}function Me(H,_e,be){H?(W(n.POLYGON_OFFSET_FILL),(D!==_e||U!==be)&&(n.polygonOffset(_e,be),D=_e,U=be)):ne(n.POLYGON_OFFSET_FILL)}function Ke(H){H?W(n.SCISSOR_TEST):ne(n.SCISSOR_TEST)}function wt(H){H===void 0&&(H=n.TEXTURE0+F-1),j!==H&&(n.activeTexture(H),j=H)}function $(H,_e,be){be===void 0&&(j===null?be=n.TEXTURE0+F-1:be=j);let ze=le[be];ze===void 0&&(ze={type:void 0,texture:void 0},le[be]=ze),(ze.type!==H||ze.texture!==_e)&&(j!==be&&(n.activeTexture(be),j=be),n.bindTexture(H,_e||V[H]),ze.type=H,ze.texture=_e)}function L(){let H=le[j];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function re(){try{n.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function fe(){try{n.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(){try{n.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ve(){try{n.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xe(){try{n.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ke(){try{n.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Oe(){try{n.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pe(){try{n.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Te(H){ie.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),ie.copy(H))}function je(H){ee.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),ee.copy(H))}function Ee(H,_e){let be=c.get(_e);be===void 0&&(be=new WeakMap,c.set(_e,be));let ze=be.get(H);ze===void 0&&(ze=n.getUniformBlockIndex(_e,H.name),be.set(H,ze))}function Se(H,_e){let ze=c.get(_e).get(H);l.get(_e)!==ze&&(n.uniformBlockBinding(_e,ze,H.__bindingPointIndex),l.set(_e,ze))}function nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},j=null,le={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,S=null,v=null,T=null,A=null,b=new qe(0,0,0),E=0,M=!1,_=null,w=null,I=null,D=null,U=null,ie.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:ne,bindFramebuffer:me,drawBuffers:oe,useProgram:he,setBlending:$e,setMaterial:Ce,setFlipSided:Le,setCullFace:De,setLineWidth:pt,setPolygonOffset:Me,setScissorTest:Ke,activeTexture:wt,bindTexture:$,unbindTexture:L,compressedTexImage2D:R,compressedTexImage3D:q,texImage2D:Oe,texImage3D:pe,updateUBOMapping:Ee,uniformBlockBinding:Se,texStorage2D:xe,texStorage3D:ke,texSubImage2D:re,texSubImage3D:fe,compressedTexSubImage2D:se,compressedTexSubImage3D:Ve,scissor:Te,viewport:je,reset:nt}}function S_(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,R){return d?new OffscreenCanvas(L,R):Bo("canvas")}function x(L,R,q){let re=1,fe=$(L);if((fe.width>q||fe.height>q)&&(re=q/Math.max(fe.width,fe.height)),re<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let se=Math.floor(re*fe.width),Ve=Math.floor(re*fe.height);u===void 0&&(u=m(se,Ve));let xe=R?m(se,Ve):u;return xe.width=se,xe.height=Ve,xe.getContext("2d").drawImage(L,0,0,se,Ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+se+"x"+Ve+")."),xe}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){n.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(L,R,q,re,fe=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let se=R;if(R===n.RED&&(q===n.FLOAT&&(se=n.R32F),q===n.HALF_FLOAT&&(se=n.R16F),q===n.UNSIGNED_BYTE&&(se=n.R8)),R===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(se=n.R8UI),q===n.UNSIGNED_SHORT&&(se=n.R16UI),q===n.UNSIGNED_INT&&(se=n.R32UI),q===n.BYTE&&(se=n.R8I),q===n.SHORT&&(se=n.R16I),q===n.INT&&(se=n.R32I)),R===n.RG&&(q===n.FLOAT&&(se=n.RG32F),q===n.HALF_FLOAT&&(se=n.RG16F),q===n.UNSIGNED_BYTE&&(se=n.RG8)),R===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(se=n.RG8UI),q===n.UNSIGNED_SHORT&&(se=n.RG16UI),q===n.UNSIGNED_INT&&(se=n.RG32UI),q===n.BYTE&&(se=n.RG8I),q===n.SHORT&&(se=n.RG16I),q===n.INT&&(se=n.RG32I)),R===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(se=n.RGB8UI),q===n.UNSIGNED_SHORT&&(se=n.RGB16UI),q===n.UNSIGNED_INT&&(se=n.RGB32UI),q===n.BYTE&&(se=n.RGB8I),q===n.SHORT&&(se=n.RGB16I),q===n.INT&&(se=n.RGB32I)),R===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),q===n.UNSIGNED_INT&&(se=n.RGBA32UI),q===n.BYTE&&(se=n.RGBA8I),q===n.SHORT&&(se=n.RGBA16I),q===n.INT&&(se=n.RGBA32I)),R===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),R===n.RGBA){let Ve=fe?Fo:Et.getTransfer(re);q===n.FLOAT&&(se=n.RGBA32F),q===n.HALF_FLOAT&&(se=n.RGBA16F),q===n.UNSIGNED_BYTE&&(se=Ve===Nt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function v(L,R){let q;return L?R===null||R===bs||R===Xr?q=n.DEPTH24_STENCIL8:R===ri?q=n.DEPTH32F_STENCIL8:R===Gr&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===bs||R===Xr?q=n.DEPTH_COMPONENT24:R===ri?q=n.DEPTH_COMPONENT32F:R===Gr&&(q=n.DEPTH_COMPONENT16),q}function T(L,R){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==wn&&L.minFilter!==jt?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function A(L){let R=L.target;R.removeEventListener("dispose",A),E(R),R.isVideoTexture&&h.delete(R)}function b(L){let R=L.target;R.removeEventListener("dispose",b),_(R)}function E(L){let R=i.get(L);if(R.__webglInit===void 0)return;let q=L.source,re=f.get(q);if(re){let fe=re[R.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&M(L),Object.keys(re).length===0&&f.delete(q)}i.remove(L)}function M(L){let R=i.get(L);n.deleteTexture(R.__webglTexture);let q=L.source,re=f.get(q);delete re[R.__cacheKey],o.memory.textures--}function _(L){let R=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(R.__webglFramebuffer[re]))for(let fe=0;fe<R.__webglFramebuffer[re].length;fe++)n.deleteFramebuffer(R.__webglFramebuffer[re][fe]);else n.deleteFramebuffer(R.__webglFramebuffer[re]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[re])}else{if(Array.isArray(R.__webglFramebuffer))for(let re=0;re<R.__webglFramebuffer.length;re++)n.deleteFramebuffer(R.__webglFramebuffer[re]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let re=0;re<R.__webglColorRenderbuffer.length;re++)R.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[re]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let q=L.textures;for(let re=0,fe=q.length;re<fe;re++){let se=i.get(q[re]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),o.memory.textures--),i.remove(q[re])}i.remove(L)}let w=0;function I(){w=0}function D(){let L=w;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),w+=1,L}function U(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function F(L,R){let q=i.get(L);if(L.isVideoTexture&&Ke(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let re=L.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(q,L,R);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+R)}function B(L,R){let q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){V(q,L,R);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+R)}function Y(L,R){let q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){V(q,L,R);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+R)}function k(L,R){let q=i.get(L);if(L.version>0&&q.__version!==L.version){W(q,L,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+R)}let j={[si]:n.REPEAT,[vs]:n.CLAMP_TO_EDGE,[rc]:n.MIRRORED_REPEAT},le={[wn]:n.NEAREST,[Zd]:n.NEAREST_MIPMAP_NEAREST,[ia]:n.NEAREST_MIPMAP_LINEAR,[jt]:n.LINEAR,[kc]:n.LINEAR_MIPMAP_NEAREST,[An]:n.LINEAR_MIPMAP_LINEAR},ae={[jd]:n.NEVER,[sp]:n.ALWAYS,[Qd]:n.LESS,[ch]:n.LEQUAL,[ep]:n.EQUAL,[ip]:n.GEQUAL,[tp]:n.GREATER,[np]:n.NOTEQUAL};function we(L,R){if(R.type===ri&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===jt||R.magFilter===kc||R.magFilter===ia||R.magFilter===An||R.minFilter===jt||R.minFilter===kc||R.minFilter===ia||R.minFilter===An)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,j[R.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,j[R.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,j[R.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,le[R.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,le[R.minFilter]),R.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,ae[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===wn||R.minFilter!==ia&&R.minFilter!==An||R.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function ie(L,R){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",A));let re=R.source,fe=f.get(re);fe===void 0&&(fe={},f.set(re,fe));let se=U(R);if(se!==L.__cacheKey){fe[se]===void 0&&(fe[se]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),fe[se].usedTimes++;let Ve=fe[L.__cacheKey];Ve!==void 0&&(fe[L.__cacheKey].usedTimes--,Ve.usedTimes===0&&M(R)),L.__cacheKey=se,L.__webglTexture=fe[se].texture}return q}function ee(L,R,q){return Math.floor(Math.floor(L/q)/R)}function Z(L,R,q,re){let se=L.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,q,re,R.data);else{se.sort((pe,Te)=>pe.start-Te.start);let Ve=0;for(let pe=1;pe<se.length;pe++){let Te=se[Ve],je=se[pe],Ee=Te.start+Te.count,Se=ee(je.start,R.width,4),nt=ee(Te.start,R.width,4);je.start<=Ee+1&&Se===nt&&ee(je.start+je.count-1,R.width,4)===Se?Te.count=Math.max(Te.count,je.start+je.count-Te.start):(++Ve,se[Ve]=je)}se.length=Ve+1;let xe=n.getParameter(n.UNPACK_ROW_LENGTH),ke=n.getParameter(n.UNPACK_SKIP_PIXELS),Oe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let pe=0,Te=se.length;pe<Te;pe++){let je=se[pe],Ee=Math.floor(je.start/4),Se=Math.ceil(je.count/4),nt=Ee%R.width,H=Math.floor(Ee/R.width),_e=Se,be=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),n.pixelStorei(n.UNPACK_SKIP_ROWS,H),t.texSubImage2D(n.TEXTURE_2D,0,nt,H,_e,be,q,re,R.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,xe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,Oe)}}function V(L,R,q){let re=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(re=n.TEXTURE_3D);let fe=ie(L,R),se=R.source;t.bindTexture(re,L.__webglTexture,n.TEXTURE0+q);let Ve=i.get(se);if(se.version!==Ve.__version||fe===!0){t.activeTexture(n.TEXTURE0+q);let xe=Et.getPrimaries(Et.workingColorSpace),ke=R.colorSpace===Qi?null:Et.getPrimaries(R.colorSpace),Oe=R.colorSpace===Qi||xe===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let pe=x(R.image,!1,s.maxTextureSize);pe=wt(R,pe);let Te=r.convert(R.format,R.colorSpace),je=r.convert(R.type),Ee=S(R.internalFormat,Te,je,R.colorSpace,R.isVideoTexture);we(re,R);let Se,nt=R.mipmaps,H=R.isVideoTexture!==!0,_e=Ve.__version===void 0||fe===!0,be=se.dataReady,ze=T(R,pe);if(R.isDepthTexture)Ee=v(R.format===qr,R.type),_e&&(H?t.texStorage2D(n.TEXTURE_2D,1,Ee,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,Ee,pe.width,pe.height,0,Te,je,null));else if(R.isDataTexture)if(nt.length>0){H&&_e&&t.texStorage2D(n.TEXTURE_2D,ze,Ee,nt[0].width,nt[0].height);for(let ge=0,de=nt.length;ge<de;ge++)Se=nt[ge],H?be&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Se.width,Se.height,Te,je,Se.data):t.texImage2D(n.TEXTURE_2D,ge,Ee,Se.width,Se.height,0,Te,je,Se.data);R.generateMipmaps=!1}else H?(_e&&t.texStorage2D(n.TEXTURE_2D,ze,Ee,pe.width,pe.height),be&&Z(R,pe,Te,je)):t.texImage2D(n.TEXTURE_2D,0,Ee,pe.width,pe.height,0,Te,je,pe.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){H&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,Ee,nt[0].width,nt[0].height,pe.depth);for(let ge=0,de=nt.length;ge<de;ge++)if(Se=nt[ge],R.format!==an)if(Te!==null)if(H){if(be)if(R.layerUpdates.size>0){let Ge=gh(Se.width,Se.height,R.format,R.type);for(let st of R.layerUpdates){let At=Se.data.subarray(st*Ge/Se.data.BYTES_PER_ELEMENT,(st+1)*Ge/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,st,Se.width,Se.height,1,Te,At)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,Se.width,Se.height,pe.depth,Te,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ge,Ee,Se.width,Se.height,pe.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,Se.width,Se.height,pe.depth,Te,je,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ge,Ee,Se.width,Se.height,pe.depth,0,Te,je,Se.data)}else{H&&_e&&t.texStorage2D(n.TEXTURE_2D,ze,Ee,nt[0].width,nt[0].height);for(let ge=0,de=nt.length;ge<de;ge++)Se=nt[ge],R.format!==an?Te!==null?H?be&&t.compressedTexSubImage2D(n.TEXTURE_2D,ge,0,0,Se.width,Se.height,Te,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,ge,Ee,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?be&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Se.width,Se.height,Te,je,Se.data):t.texImage2D(n.TEXTURE_2D,ge,Ee,Se.width,Se.height,0,Te,je,Se.data)}else if(R.isDataArrayTexture)if(H){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,Ee,pe.width,pe.height,pe.depth),be)if(R.layerUpdates.size>0){let ge=gh(pe.width,pe.height,R.format,R.type);for(let de of R.layerUpdates){let Ge=pe.data.subarray(de*ge/pe.data.BYTES_PER_ELEMENT,(de+1)*ge/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,pe.width,pe.height,1,Te,je,Ge)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Te,je,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ee,pe.width,pe.height,pe.depth,0,Te,je,pe.data);else if(R.isData3DTexture)H?(_e&&t.texStorage3D(n.TEXTURE_3D,ze,Ee,pe.width,pe.height,pe.depth),be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Te,je,pe.data)):t.texImage3D(n.TEXTURE_3D,0,Ee,pe.width,pe.height,pe.depth,0,Te,je,pe.data);else if(R.isFramebufferTexture){if(_e)if(H)t.texStorage2D(n.TEXTURE_2D,ze,Ee,pe.width,pe.height);else{let ge=pe.width,de=pe.height;for(let Ge=0;Ge<ze;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,Ee,ge,de,0,Te,je,null),ge>>=1,de>>=1}}else if(nt.length>0){if(H&&_e){let ge=$(nt[0]);t.texStorage2D(n.TEXTURE_2D,ze,Ee,ge.width,ge.height)}for(let ge=0,de=nt.length;ge<de;ge++)Se=nt[ge],H?be&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Te,je,Se):t.texImage2D(n.TEXTURE_2D,ge,Ee,Te,je,Se);R.generateMipmaps=!1}else if(H){if(_e){let ge=$(pe);t.texStorage2D(n.TEXTURE_2D,ze,Ee,ge.width,ge.height)}be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,je,pe)}else t.texImage2D(n.TEXTURE_2D,0,Ee,Te,je,pe);g(R)&&p(re),Ve.__version=se.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function W(L,R,q){if(R.image.length!==6)return;let re=ie(L,R),fe=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+q);let se=i.get(fe);if(fe.version!==se.__version||re===!0){t.activeTexture(n.TEXTURE0+q);let Ve=Et.getPrimaries(Et.workingColorSpace),xe=R.colorSpace===Qi?null:Et.getPrimaries(R.colorSpace),ke=R.colorSpace===Qi||Ve===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let Oe=R.isCompressedTexture||R.image[0].isCompressedTexture,pe=R.image[0]&&R.image[0].isDataTexture,Te=[];for(let de=0;de<6;de++)!Oe&&!pe?Te[de]=x(R.image[de],!0,s.maxCubemapSize):Te[de]=pe?R.image[de].image:R.image[de],Te[de]=wt(R,Te[de]);let je=Te[0],Ee=r.convert(R.format,R.colorSpace),Se=r.convert(R.type),nt=S(R.internalFormat,Ee,Se,R.colorSpace),H=R.isVideoTexture!==!0,_e=se.__version===void 0||re===!0,be=fe.dataReady,ze=T(R,je);we(n.TEXTURE_CUBE_MAP,R);let ge;if(Oe){H&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,nt,je.width,je.height);for(let de=0;de<6;de++){ge=Te[de].mipmaps;for(let Ge=0;Ge<ge.length;Ge++){let st=ge[Ge];R.format!==an?Ee!==null?H?be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge,0,0,st.width,st.height,Ee,st.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge,nt,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge,0,0,st.width,st.height,Ee,Se,st.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge,nt,st.width,st.height,0,Ee,Se,st.data)}}}else{if(ge=R.mipmaps,H&&_e){ge.length>0&&ze++;let de=$(Te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,nt,de.width,de.height)}for(let de=0;de<6;de++)if(pe){H?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Te[de].width,Te[de].height,Ee,Se,Te[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,nt,Te[de].width,Te[de].height,0,Ee,Se,Te[de].data);for(let Ge=0;Ge<ge.length;Ge++){let At=ge[Ge].image[de].image;H?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge+1,0,0,At.width,At.height,Ee,Se,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge+1,nt,At.width,At.height,0,Ee,Se,At.data)}}else{H?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ee,Se,Te[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,nt,Ee,Se,Te[de]);for(let Ge=0;Ge<ge.length;Ge++){let st=ge[Ge];H?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge+1,0,0,Ee,Se,st.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ge+1,nt,Ee,Se,st.image[de])}}}g(R)&&p(n.TEXTURE_CUBE_MAP),se.__version=fe.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function ne(L,R,q,re,fe,se){let Ve=r.convert(q.format,q.colorSpace),xe=r.convert(q.type),ke=S(q.internalFormat,Ve,xe,q.colorSpace),Oe=i.get(R),pe=i.get(q);if(pe.__renderTarget=R,!Oe.__hasExternalTextures){let Te=Math.max(1,R.width>>se),je=Math.max(1,R.height>>se);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,se,ke,Te,je,R.depth,0,Ve,xe,null):t.texImage2D(fe,se,ke,Te,je,0,Ve,xe,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Me(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,fe,pe.__webglTexture,0,pt(R)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,fe,pe.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(L,R,q){if(n.bindRenderbuffer(n.RENDERBUFFER,L),R.depthBuffer){let re=R.depthTexture,fe=re&&re.isDepthTexture?re.type:null,se=v(R.stencilBuffer,fe),Ve=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=pt(R);Me(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe,se,R.width,R.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,se,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,se,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ve,n.RENDERBUFFER,L)}else{let re=R.textures;for(let fe=0;fe<re.length;fe++){let se=re[fe],Ve=r.convert(se.format,se.colorSpace),xe=r.convert(se.type),ke=S(se.internalFormat,Ve,xe,se.colorSpace),Oe=pt(R);q&&Me(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,ke,R.width,R.height):Me(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe,ke,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ke,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function oe(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=i.get(R.depthTexture);re.__renderTarget=R,(!re.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),F(R.depthTexture,0);let fe=re.__webglTexture,se=pt(R);if(R.depthTexture.format===Fr)Me(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0);else if(R.depthTexture.format===qr)Me(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function he(L){let R=i.get(L),q=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let re=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),re){let fe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,re.removeEventListener("dispose",fe)};re.addEventListener("dispose",fe),R.__depthDisposeCallback=fe}R.__boundDepthTexture=re}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let re=L.texture.mipmaps;re&&re.length>0?oe(R.__webglFramebuffer[0],L):oe(R.__webglFramebuffer,L)}else if(q){R.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[re]),R.__webglDepthbuffer[re]===void 0)R.__webglDepthbuffer[re]=n.createRenderbuffer(),me(R.__webglDepthbuffer[re],L,!1);else{let fe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=R.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,se)}}else{let re=L.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),me(R.__webglDepthbuffer,L,!1);else{let fe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,se)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(L,R,q){let re=i.get(L);R!==void 0&&ne(re.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&he(L)}function N(L){let R=L.texture,q=i.get(L),re=i.get(R);L.addEventListener("dispose",b);let fe=L.textures,se=L.isWebGLCubeRenderTarget===!0,Ve=fe.length>1;if(Ve||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=R.version,o.memory.textures++),se){q.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(R.mipmaps&&R.mipmaps.length>0){q.__webglFramebuffer[xe]=[];for(let ke=0;ke<R.mipmaps.length;ke++)q.__webglFramebuffer[xe][ke]=n.createFramebuffer()}else q.__webglFramebuffer[xe]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){q.__webglFramebuffer=[];for(let xe=0;xe<R.mipmaps.length;xe++)q.__webglFramebuffer[xe]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Ve)for(let xe=0,ke=fe.length;xe<ke;xe++){let Oe=i.get(fe[xe]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Me(L)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let xe=0;xe<fe.length;xe++){let ke=fe[xe];q.__webglColorRenderbuffer[xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[xe]);let Oe=r.convert(ke.format,ke.colorSpace),pe=r.convert(ke.type),Te=S(ke.internalFormat,Oe,pe,ke.colorSpace,L.isXRRenderTarget===!0),je=pt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,je,Te,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,q.__webglColorRenderbuffer[xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),me(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),we(n.TEXTURE_CUBE_MAP,R);for(let xe=0;xe<6;xe++)if(R.mipmaps&&R.mipmaps.length>0)for(let ke=0;ke<R.mipmaps.length;ke++)ne(q.__webglFramebuffer[xe][ke],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke);else ne(q.__webglFramebuffer[xe],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);g(R)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ve){for(let xe=0,ke=fe.length;xe<ke;xe++){let Oe=fe[xe],pe=i.get(Oe),Te=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Te=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Te,pe.__webglTexture),we(Te,Oe),ne(q.__webglFramebuffer,L,Oe,n.COLOR_ATTACHMENT0+xe,Te,0),g(Oe)&&p(Te)}t.unbindTexture()}else{let xe=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(xe=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,re.__webglTexture),we(xe,R),R.mipmaps&&R.mipmaps.length>0)for(let ke=0;ke<R.mipmaps.length;ke++)ne(q.__webglFramebuffer[ke],L,R,n.COLOR_ATTACHMENT0,xe,ke);else ne(q.__webglFramebuffer,L,R,n.COLOR_ATTACHMENT0,xe,0);g(R)&&p(xe),t.unbindTexture()}L.depthBuffer&&he(L)}function $e(L){let R=L.textures;for(let q=0,re=R.length;q<re;q++){let fe=R[q];if(g(fe)){let se=y(L),Ve=i.get(fe).__webglTexture;t.bindTexture(se,Ve),p(se),t.unbindTexture()}}}let Ce=[],Le=[];function De(L){if(L.samples>0){if(Me(L)===!1){let R=L.textures,q=L.width,re=L.height,fe=n.COLOR_BUFFER_BIT,se=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ve=i.get(L),xe=R.length>1;if(xe)for(let Oe=0;Oe<R.length;Oe++)t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer);let ke=L.texture.mipmaps;ke&&ke.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let Oe=0;Oe<R.length;Oe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),xe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ve.__webglColorRenderbuffer[Oe]);let pe=i.get(R[Oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pe,0)}n.blitFramebuffer(0,0,q,re,0,0,q,re,fe,n.NEAREST),l===!0&&(Ce.length=0,Le.length=0,Ce.push(n.COLOR_ATTACHMENT0+Oe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ce.push(se),Le.push(se),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Le)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xe)for(let Oe=0;Oe<R.length;Oe++){t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,Ve.__webglColorRenderbuffer[Oe]);let pe=i.get(R[Oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let R=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function pt(L){return Math.min(s.maxSamples,L.samples)}function Me(L){let R=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ke(L){let R=o.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function wt(L,R){let q=L.colorSpace,re=L.format,fe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==qs&&q!==Qi&&(Et.getTransfer(q)===Nt?(re!==an||fe!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),R}function $(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=F,this.setTexture2DArray=B,this.setTexture3D=Y,this.setTextureCube=k,this.rebindTextures=Pe,this.setupRenderTarget=N,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Me}function w_(n,e){function t(i,s=Qi){let r,o=Et.getTransfer(s);if(i===Mi)return n.UNSIGNED_BYTE;if(i===Hc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ih)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===th)return n.BYTE;if(i===nh)return n.SHORT;if(i===Gr)return n.UNSIGNED_SHORT;if(i===Vc)return n.INT;if(i===bs)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===Wr)return n.HALF_FLOAT;if(i===rh)return n.ALPHA;if(i===oh)return n.RGB;if(i===an)return n.RGBA;if(i===Fr)return n.DEPTH_COMPONENT;if(i===qr)return n.DEPTH_STENCIL;if(i===Wc)return n.RED;if(i===Xc)return n.RED_INTEGER;if(i===ah)return n.RG;if(i===qc)return n.RG_INTEGER;if(i===Yc)return n.RGBA_INTEGER;if(i===sa||i===ra||i===oa||i===aa)if(o===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zc||i===Jc||i===$c||i===Kc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jc||i===Qc||i===el)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jc||i===Qc)return o===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===el)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===tl||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===cl||i===ll||i===ul||i===hl||i===fl||i===dl||i===pl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===il)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ol)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===al)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ll)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ul)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pl)return o===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ml||i===gl||i===xl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ml)return o===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vl||i===yl||i===_l||i===Ml)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===vl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var T_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bt({vertexShader:T_,fragmentShader:E_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new zt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends Ji{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Rh,p={},y=t.getContextAttributes(),S=null,v=null,T=[],A=[],b=new rt,E=null,M=new Ht;M.viewport=new lt;let _=new Ht;_.viewport=new lt;let w=[M,_],I=new Rc,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let W=T[V];return W===void 0&&(W=new zr,T[V]=W),W.getTargetRaySpace()},this.getControllerGrip=function(V){let W=T[V];return W===void 0&&(W=new zr,T[V]=W),W.getGripSpace()},this.getHand=function(V){let W=T[V];return W===void 0&&(W=new zr,T[V]=W),W.getHandSpace()};function F(V){let W=A.indexOf(V.inputSource);if(W===-1)return;let ne=T[W];ne!==void 0&&(ne.update(V.inputSource,V.frame,c||o),ne.dispatchEvent({type:V.type,data:V.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Y);for(let V=0;V<T.length;V++){let W=A[V];W!==null&&(A[V]=null,T[V].disconnect(W))}D=null,U=null,g.reset();for(let V in p)delete p[V];e.setRenderTarget(S),d=null,f=null,u=null,s=null,v=null,Z.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,me=null,oe=null;y.depth&&(oe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=y.stencil?qr:Fr,me=y.stencil?Xr:bs);let he={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(he),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Dn(f.textureWidth,f.textureHeight,{format:an,type:Mi,depthTexture:new $o(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ne={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Dn(d.framebufferWidth,d.framebufferHeight,{format:an,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(V){for(let W=0;W<V.removed.length;W++){let ne=V.removed[W],me=A.indexOf(ne);me>=0&&(A[me]=null,T[me].disconnect(ne))}for(let W=0;W<V.added.length;W++){let ne=V.added[W],me=A.indexOf(ne);if(me===-1){for(let he=0;he<T.length;he++)if(he>=A.length){A.push(ne),me=he;break}else if(A[he]===null){A[he]=ne,me=he;break}if(me===-1)break}let oe=T[me];oe&&oe.connect(ne)}}let k=new O,j=new O;function le(V,W,ne){k.setFromMatrixPosition(W.matrixWorld),j.setFromMatrixPosition(ne.matrixWorld);let me=k.distanceTo(j),oe=W.projectionMatrix.elements,he=ne.projectionMatrix.elements,Pe=oe[14]/(oe[10]-1),N=oe[14]/(oe[10]+1),$e=(oe[9]+1)/oe[5],Ce=(oe[9]-1)/oe[5],Le=(oe[8]-1)/oe[0],De=(he[8]+1)/he[0],pt=Pe*Le,Me=Pe*De,Ke=me/(-Le+De),wt=Ke*-Le;if(W.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(wt),V.translateZ(Ke),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),oe[10]===-1)V.projectionMatrix.copy(W.projectionMatrix),V.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let $=Pe+Ke,L=N+Ke,R=pt-wt,q=Me+(me-wt),re=$e*N/L*$,fe=Ce*N/L*$;V.projectionMatrix.makePerspective(R,q,re,fe,$,L),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function ae(V,W){W===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(W.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let W=V.near,ne=V.far;g.texture!==null&&(g.depthNear>0&&(W=g.depthNear),g.depthFar>0&&(ne=g.depthFar)),I.near=_.near=M.near=W,I.far=_.far=M.far=ne,(D!==I.near||U!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,U=I.far),I.layers.mask=V.layers.mask|6,M.layers.mask=I.layers.mask&3,_.layers.mask=I.layers.mask&5;let me=V.parent,oe=I.cameras;ae(I,me);for(let he=0;he<oe.length;he++)ae(oe[he],me);oe.length===2?le(I,M,_):I.projectionMatrix.copy(M.projectionMatrix),we(V,I,me)};function we(V,W,ne){ne===null?V.matrix.copy(W.matrixWorld):(V.matrix.copy(ne.matrixWorld),V.matrix.invert(),V.matrix.multiply(W.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(W.projectionMatrix),V.projectionMatrixInverse.copy(W.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Nr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(V){return p[V]};let ie=null;function ee(V,W){if(h=W.getViewerPose(c||o),m=W,h!==null){let ne=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let me=!1;ne.length!==I.cameras.length&&(I.cameras.length=0,me=!0);for(let N=0;N<ne.length;N++){let $e=ne[N],Ce=null;if(d!==null)Ce=d.getViewport($e);else{let De=u.getViewSubImage(f,$e);Ce=De.viewport,N===0&&(e.setRenderTargetTextures(v,De.colorTexture,De.depthStencilTexture),e.setRenderTarget(v))}let Le=w[N];Le===void 0&&(Le=new Ht,Le.layers.enable(N),Le.viewport=new lt,w[N]=Le),Le.matrix.fromArray($e.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray($e.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),N===0&&(I.matrix.copy(Le.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),me===!0&&I.cameras.push(Le)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let N=u.getDepthInformation(ne[0]);N&&N.isValid&&N.texture&&g.init(N,s.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let N=0;N<ne.length;N++){let $e=ne[N].camera;if($e){let Ce=p[$e];Ce||(Ce=new Ko,p[$e]=Ce);let Le=u.getCameraImage($e);Ce.sourceTexture=Le}}}}for(let ne=0;ne<T.length;ne++){let me=A[ne],oe=T[ne];me!==null&&oe!==void 0&&oe.update(me,W,c||o)}ie&&ie(V,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),m=null}let Z=new Dp;Z.setAnimationLoop(ee),this.setAnimationLoop=function(V){ie=V},this.dispose=function(){}}},nr=new Nn,A_=new Qe;function C_(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,dh(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===on&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===on&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),S=y.envMap,v=y.envMapRotation;S&&(g.envMap.value=S,nr.copy(v),nr.x*=-1,nr.y*=-1,nr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),g.envMapRotation.value.setFromMatrix4(A_.makeRotationFromEuler(nr)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function R_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){let v=S.program;i.uniformBlockBinding(y,v)}function c(y,S){let v=s[y.id];v===void 0&&(m(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",g));let T=S.program;i.updateUBOMapping(y,T);let A=e.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function h(y){let S=u();y.__bindingPointIndex=S;let v=n.createBuffer(),T=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let S=s[y.id],v=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let A=0,b=v.length;A<b;A++){let E=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,_=E.length;M<_;M++){let w=E[M];if(d(w,A,M,T)===!0){let I=w.__offset,D=Array.isArray(w.value)?w.value:[w.value],U=0;for(let F=0;F<D.length;F++){let B=D[F],Y=x(B);typeof B=="number"||typeof B=="boolean"?(w.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,I+U,w.__data)):B.isMatrix3?(w.__data[0]=B.elements[0],w.__data[1]=B.elements[1],w.__data[2]=B.elements[2],w.__data[3]=0,w.__data[4]=B.elements[3],w.__data[5]=B.elements[4],w.__data[6]=B.elements[5],w.__data[7]=0,w.__data[8]=B.elements[6],w.__data[9]=B.elements[7],w.__data[10]=B.elements[8],w.__data[11]=0):(B.toArray(w.__data,U),U+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,S,v,T){let A=y.value,b=S+"_"+v;if(T[b]===void 0)return typeof A=="number"||typeof A=="boolean"?T[b]=A:T[b]=A.clone(),!0;{let E=T[b];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return T[b]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function m(y){let S=y.uniforms,v=0,T=16;for(let b=0,E=S.length;b<E;b++){let M=Array.isArray(S[b])?S[b]:[S[b]];for(let _=0,w=M.length;_<w;_++){let I=M[_],D=Array.isArray(I.value)?I.value:[I.value];for(let U=0,F=D.length;U<F;U++){let B=D[U],Y=x(B),k=v%T,j=k%Y.boundary,le=k+j;v+=j,le!==0&&T-le<Y.storage&&(v+=T-le),I.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=Y.storage}}}let A=v%T;return A>0&&(v+=T-A),y.__size=v,y.__cache={},this}function x(y){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function g(y){let S=y.target;S.removeEventListener("dispose",g);let v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var El=class{constructor(e={}){let{canvas:t=rp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=gn;let A=0,b=0,E=null,M=-1,_=null,w=new lt,I=new lt,D=null,U=new qe(0),F=0,B=t.width,Y=t.height,k=1,j=null,le=null,ae=new lt(0,0,B,Y),we=new lt(0,0,B,Y),ie=!1,ee=new Ri,Z=!1,V=!1,W=new Qe,ne=new O,me=new lt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function Pe(){return E===null?k:1}let N=i;function $e(P,X){return t.getContext(P,X)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",ge,!1),N===null){let X="webgl2";if(N=$e(X,P),N===null)throw $e(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ce,Le,De,pt,Me,Ke,wt,$,L,R,q,re,fe,se,Ve,xe,ke,Oe,pe,Te,je,Ee,Se,nt;function H(){Ce=new Yy(N),Ce.init(),Ee=new w_(N,Ce),Le=new ky(N,Ce,e,Ee),De=new b_(N,Ce),Le.reversedDepthBuffer&&f&&De.buffers.depth.setReversed(!0),pt=new $y(N),Me=new l_,Ke=new S_(N,Ce,De,Me,Le,Ee,pt),wt=new Hy(v),$=new qy(v),L=new nx(N),Se=new Oy(N,L),R=new Zy(N,L,pt,Se),q=new jy(N,R,L,pt),pe=new Ky(N,Le,Ke),xe=new Vy(Me),re=new c_(v,wt,$,Ce,Le,Se,xe),fe=new C_(v,Me),se=new h_,Ve=new x_(Ce),Oe=new By(v,wt,$,De,q,d,l),ke=new __(v,q,Le),nt=new R_(N,pt,Le,De),Te=new zy(N,Ce,pt),je=new Jy(N,Ce,pt),pt.programs=re.programs,v.capabilities=Le,v.extensions=Ce,v.properties=Me,v.renderLists=se,v.shadowMap=ke,v.state=De,v.info=pt}H();let _e=new Ih(v,N);this.xr=_e,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let P=Ce.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ce.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(P){P!==void 0&&(k=P,this.setSize(B,Y,!1))},this.getSize=function(P){return P.set(B,Y)},this.setSize=function(P,X,te=!0){if(_e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=P,Y=X,t.width=Math.floor(P*k),t.height=Math.floor(X*k),te===!0&&(t.style.width=P+"px",t.style.height=X+"px"),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(B*k,Y*k).floor()},this.setDrawingBufferSize=function(P,X,te){B=P,Y=X,k=te,t.width=Math.floor(P*te),t.height=Math.floor(X*te),this.setViewport(0,0,P,X)},this.getCurrentViewport=function(P){return P.copy(w)},this.getViewport=function(P){return P.copy(ae)},this.setViewport=function(P,X,te,Q){P.isVector4?ae.set(P.x,P.y,P.z,P.w):ae.set(P,X,te,Q),De.viewport(w.copy(ae).multiplyScalar(k).round())},this.getScissor=function(P){return P.copy(we)},this.setScissor=function(P,X,te,Q){P.isVector4?we.set(P.x,P.y,P.z,P.w):we.set(P,X,te,Q),De.scissor(I.copy(we).multiplyScalar(k).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(P){De.setScissorTest(ie=P)},this.setOpaqueSort=function(P){j=P},this.setTransparentSort=function(P){le=P},this.getClearColor=function(P){return P.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(P=!0,X=!0,te=!0){let Q=0;if(P){let J=!1;if(E!==null){let ve=E.texture.format;J=ve===Yc||ve===qc||ve===Xc}if(J){let ve=E.texture.type,Re=ve===Mi||ve===bs||ve===Gr||ve===Xr||ve===Hc||ve===Gc,Ue=Oe.getClearColor(),Be=Oe.getClearAlpha(),et=Ue.r,tt=Ue.g,Je=Ue.b;Re?(m[0]=et,m[1]=tt,m[2]=Je,m[3]=Be,N.clearBufferuiv(N.COLOR,0,m)):(x[0]=et,x[1]=tt,x[2]=Je,x[3]=Be,N.clearBufferiv(N.COLOR,0,x))}else Q|=N.COLOR_BUFFER_BIT}X&&(Q|=N.DEPTH_BUFFER_BIT),te&&(Q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Oe.dispose(),se.dispose(),Ve.dispose(),Me.dispose(),wt.dispose(),$.dispose(),q.dispose(),Se.dispose(),nt.dispose(),re.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Fn),_e.removeEventListener("sessionend",Ta),ki.stop()};function be(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ze(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let P=pt.autoReset,X=ke.enabled,te=ke.autoUpdate,Q=ke.needsUpdate,J=ke.type;H(),pt.autoReset=P,ke.enabled=X,ke.autoUpdate=te,ke.needsUpdate=Q,ke.type=J}function ge(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function de(P){let X=P.target;X.removeEventListener("dispose",de),Ge(X)}function Ge(P){st(P),Me.remove(P)}function st(P){let X=Me.get(P).programs;X!==void 0&&(X.forEach(function(te){re.releaseProgram(te)}),P.isShaderMaterial&&re.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,te,Q,J,ve){X===null&&(X=oe);let Re=J.isMesh&&J.matrixWorld.determinant()<0,Ue=Us(P,X,te,Q,J);De.setMaterial(Q,Re);let Be=te.index,et=1;if(Q.wireframe===!0){if(Be=R.getWireframeAttribute(te),Be===void 0)return;et=2}let tt=te.drawRange,Je=te.attributes.position,mt=tt.start*et,Pt=(tt.start+tt.count)*et;ve!==null&&(mt=Math.max(mt,ve.start*et),Pt=Math.min(Pt,(ve.start+ve.count)*et)),Be!==null?(mt=Math.max(mt,0),Pt=Math.min(Pt,Be.count)):Je!=null&&(mt=Math.max(mt,0),Pt=Math.min(Pt,Je.count));let Ft=Pt-mt;if(Ft<0||Ft===1/0)return;Se.setup(J,Q,Ue,te,Be);let _t,Lt=Te;if(Be!==null&&(_t=L.get(Be),Lt=je,Lt.setIndex(_t)),J.isMesh)Q.wireframe===!0?(De.setLineWidth(Q.wireframeLinewidth*Pe()),Lt.setMode(N.LINES)):Lt.setMode(N.TRIANGLES);else if(J.isLine){let C=Q.linewidth;C===void 0&&(C=1),De.setLineWidth(C*Pe()),J.isLineSegments?Lt.setMode(N.LINES):J.isLineLoop?Lt.setMode(N.LINE_LOOP):Lt.setMode(N.LINE_STRIP)}else J.isPoints?Lt.setMode(N.POINTS):J.isSprite&&Lt.setMode(N.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Lt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Ce.get("WEBGL_multi_draw"))Lt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let C=J._multiDrawStarts,G=J._multiDrawCounts,ce=J._multiDrawCount,Ae=Be?L.get(Be).bytesPerElement:1,at=Me.get(Q).currentProgram.getUniforms();for(let He=0;He<ce;He++)at.setValue(N,"_gl_DrawID",He),Lt.render(C[He]/Ae,G[He])}else if(J.isInstancedMesh)Lt.renderInstances(mt,Ft,J.count);else if(te.isInstancedBufferGeometry){let C=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,G=Math.min(te.instanceCount,C);Lt.renderInstances(mt,Ft,G)}else Lt.render(mt,Ft)};function At(P,X,te){P.transparent===!0&&P.side===pn&&P.forceSinglePass===!1?(P.side=on,P.needsUpdate=!0,Ds(P,X,te),P.side=Xn,P.needsUpdate=!0,Ds(P,X,te),P.side=pn):Ds(P,X,te)}this.compile=function(P,X,te=null){te===null&&(te=P),p=Ve.get(te),p.init(X),S.push(p),te.traverseVisible(function(J){J.isLight&&J.layers.test(X.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),P!==te&&P.traverseVisible(function(J){J.isLight&&J.layers.test(X.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let Q=new Set;return P.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let ve=J.material;if(ve)if(Array.isArray(ve))for(let Re=0;Re<ve.length;Re++){let Ue=ve[Re];At(Ue,te,J),Q.add(Ue)}else At(ve,te,J),Q.add(ve)}),p=S.pop(),Q},this.compileAsync=function(P,X,te=null){let Q=this.compile(P,X,te);return new Promise(J=>{function ve(){if(Q.forEach(function(Re){Me.get(Re).currentProgram.isReady()&&Q.delete(Re)}),Q.size===0){J(P);return}setTimeout(ve,10)}Ce.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let vt=null;function fi(P){vt&&vt(P)}function Fn(){ki.stop()}function Ta(){ki.start()}let ki=new Dp;ki.setAnimationLoop(fi),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(P){vt=P,_e.setAnimationLoop(P),P===null?ki.stop():ki.start()},_e.addEventListener("sessionstart",Fn),_e.addEventListener("sessionend",Ta),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(X),X=_e.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,X,E),p=Ve.get(P,S.length),p.init(X),S.push(p),W.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ee.setFromProjectionMatrix(W,vi,X.reversedDepth),V=this.localClippingEnabled,Z=xe.init(this.clippingPlanes,V),g=se.get(P,y.length),g.init(),y.push(g),_e.enabled===!0&&_e.isPresenting===!0){let ve=v.xr.getDepthSensingMesh();ve!==null&&zn(ve,X,-1/0,v.sortObjects)}zn(P,X,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(j,le),he=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,he&&Oe.addToRenderList(g,P),this.info.render.frame++,Z===!0&&xe.beginShadows();let te=p.state.shadowsArray;ke.render(te,P,X),Z===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=g.opaque,J=g.transmissive;if(p.setupLights(),X.isArrayCamera){let ve=X.cameras;if(J.length>0)for(let Re=0,Ue=ve.length;Re<Ue;Re++){let Be=ve[Re];po(Q,J,P,Be)}he&&Oe.render(P);for(let Re=0,Ue=ve.length;Re<Ue;Re++){let Be=ve[Re];Ea(g,P,Be,Be.viewport)}}else J.length>0&&po(Q,J,P,X),he&&Oe.render(P),Ea(g,P,X);E!==null&&b===0&&(Ke.updateMultisampleRenderTarget(E),Ke.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(v,P,X),Se.resetDefaultState(),M=-1,_=null,S.pop(),S.length>0?(p=S[S.length-1],Z===!0&&xe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function zn(P,X,te,Q){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)te=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ee.intersectsSprite(P)){Q&&me.setFromMatrixPosition(P.matrixWorld).applyMatrix4(W);let Re=q.update(P),Ue=P.material;Ue.visible&&g.push(P,Re,Ue,te,me.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ee.intersectsObject(P))){let Re=q.update(P),Ue=P.material;if(Q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),me.copy(P.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),me.copy(Re.boundingSphere.center)),me.applyMatrix4(P.matrixWorld).applyMatrix4(W)),Array.isArray(Ue)){let Be=Re.groups;for(let et=0,tt=Be.length;et<tt;et++){let Je=Be[et],mt=Ue[Je.materialIndex];mt&&mt.visible&&g.push(P,Re,mt,te,me.z,Je)}}else Ue.visible&&g.push(P,Re,Ue,te,me.z,null)}}let ve=P.children;for(let Re=0,Ue=ve.length;Re<Ue;Re++)zn(ve[Re],X,te,Q)}function Ea(P,X,te,Q){let J=P.opaque,ve=P.transmissive,Re=P.transparent;p.setupLightsView(te),Z===!0&&xe.setGlobalState(v.clippingPlanes,te),Q&&De.viewport(w.copy(Q)),J.length>0&&dr(J,X,te),ve.length>0&&dr(ve,X,te),Re.length>0&&dr(Re,X,te),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function po(P,X,te,Q){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new Dn(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?Wr:Mi,minFilter:An,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Et.workingColorSpace}));let ve=p.state.transmissionRenderTarget[Q.id],Re=Q.viewport||w;ve.setSize(Re.z*v.transmissionResolutionScale,Re.w*v.transmissionResolutionScale);let Ue=v.getRenderTarget(),Be=v.getActiveCubeFace(),et=v.getActiveMipmapLevel();v.setRenderTarget(ve),v.getClearColor(U),F=v.getClearAlpha(),F<1&&v.setClearColor(16777215,.5),v.clear(),he&&Oe.render(te);let tt=v.toneMapping;v.toneMapping=ji;let Je=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),Z===!0&&xe.setGlobalState(v.clippingPlanes,Q),dr(P,te,Q),Ke.updateMultisampleRenderTarget(ve),Ke.updateRenderTargetMipmap(ve),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let Pt=0,Ft=X.length;Pt<Ft;Pt++){let _t=X[Pt],Lt=_t.object,C=_t.geometry,G=_t.material,ce=_t.group;if(G.side===pn&&Lt.layers.test(Q.layers)){let Ae=G.side;G.side=on,G.needsUpdate=!0,pr(Lt,te,Q,C,G,ce),G.side=Ae,G.needsUpdate=!0,mt=!0}}mt===!0&&(Ke.updateMultisampleRenderTarget(ve),Ke.updateRenderTargetMipmap(ve))}v.setRenderTarget(Ue,Be,et),v.setClearColor(U,F),Je!==void 0&&(Q.viewport=Je),v.toneMapping=tt}function dr(P,X,te){let Q=X.isScene===!0?X.overrideMaterial:null;for(let J=0,ve=P.length;J<ve;J++){let Re=P[J],Ue=Re.object,Be=Re.geometry,et=Re.group,tt=Re.material;tt.allowOverride===!0&&Q!==null&&(tt=Q),Ue.layers.test(te.layers)&&pr(Ue,X,te,Be,tt,et)}}function pr(P,X,te,Q,J,ve){P.onBeforeRender(v,X,te,Q,J,ve),P.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),J.onBeforeRender(v,X,te,Q,P,ve),J.transparent===!0&&J.side===pn&&J.forceSinglePass===!1?(J.side=on,J.needsUpdate=!0,v.renderBufferDirect(te,X,Q,J,P,ve),J.side=Xn,J.needsUpdate=!0,v.renderBufferDirect(te,X,Q,J,P,ve),J.side=pn):v.renderBufferDirect(te,X,Q,J,P,ve),P.onAfterRender(v,X,te,Q,J,ve)}function Ds(P,X,te){X.isScene!==!0&&(X=oe);let Q=Me.get(P),J=p.state.lights,ve=p.state.shadowsArray,Re=J.state.version,Ue=re.getParameters(P,J.state,ve,X,te),Be=re.getProgramCacheKey(Ue),et=Q.programs;Q.environment=P.isMeshStandardMaterial?X.environment:null,Q.fog=X.fog,Q.envMap=(P.isMeshStandardMaterial?$:wt).get(P.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,et===void 0&&(P.addEventListener("dispose",de),et=new Map,Q.programs=et);let tt=et.get(Be);if(tt!==void 0){if(Q.currentProgram===tt&&Q.lightsStateVersion===Re)return cs(P,Ue),tt}else Ue.uniforms=re.getUniforms(P),P.onBeforeCompile(Ue,v),tt=re.acquireProgram(Ue,Be),et.set(Be,tt),Q.uniforms=Ue.uniforms;let Je=Q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Je.clippingPlanes=xe.uniform),cs(P,Ue),Q.needsLights=Fs(P),Q.lightsStateVersion=Re,Q.needsLights&&(Je.ambientLightColor.value=J.state.ambient,Je.lightProbe.value=J.state.probe,Je.directionalLights.value=J.state.directional,Je.directionalLightShadows.value=J.state.directionalShadow,Je.spotLights.value=J.state.spot,Je.spotLightShadows.value=J.state.spotShadow,Je.rectAreaLights.value=J.state.rectArea,Je.ltc_1.value=J.state.rectAreaLTC1,Je.ltc_2.value=J.state.rectAreaLTC2,Je.pointLights.value=J.state.point,Je.pointLightShadows.value=J.state.pointShadow,Je.hemisphereLights.value=J.state.hemi,Je.directionalShadowMap.value=J.state.directionalShadowMap,Je.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Je.spotShadowMap.value=J.state.spotShadowMap,Je.spotLightMatrix.value=J.state.spotLightMatrix,Je.spotLightMap.value=J.state.spotLightMap,Je.pointShadowMap.value=J.state.pointShadowMap,Je.pointShadowMatrix.value=J.state.pointShadowMatrix),Q.currentProgram=tt,Q.uniformsList=null,tt}function as(P){if(P.uniformsList===null){let X=P.currentProgram.getUniforms();P.uniformsList=Jr.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function cs(P,X){let te=Me.get(P);te.outputColorSpace=X.outputColorSpace,te.batching=X.batching,te.batchingColor=X.batchingColor,te.instancing=X.instancing,te.instancingColor=X.instancingColor,te.instancingMorph=X.instancingMorph,te.skinning=X.skinning,te.morphTargets=X.morphTargets,te.morphNormals=X.morphNormals,te.morphColors=X.morphColors,te.morphTargetsCount=X.morphTargetsCount,te.numClippingPlanes=X.numClippingPlanes,te.numIntersection=X.numClipIntersection,te.vertexAlphas=X.vertexAlphas,te.vertexTangents=X.vertexTangents,te.toneMapping=X.toneMapping}function Us(P,X,te,Q,J){X.isScene!==!0&&(X=oe),Ke.resetTextureUnits();let ve=X.fog,Re=Q.isMeshStandardMaterial?X.environment:null,Ue=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:qs,Be=(Q.isMeshStandardMaterial?$:wt).get(Q.envMap||Re),et=Q.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,tt=!!te.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Je=!!te.morphAttributes.position,mt=!!te.morphAttributes.normal,Pt=!!te.morphAttributes.color,Ft=ji;Q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ft=v.toneMapping);let _t=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Lt=_t!==void 0?_t.length:0,C=Me.get(Q),G=p.state.lights;if(Z===!0&&(V===!0||P!==_)){let qt=P===_&&Q.id===M;xe.setState(Q,P,qt)}let ce=!1;Q.version===C.__version?(C.needsLights&&C.lightsStateVersion!==G.state.version||C.outputColorSpace!==Ue||J.isBatchedMesh&&C.batching===!1||!J.isBatchedMesh&&C.batching===!0||J.isBatchedMesh&&C.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&C.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&C.instancing===!1||!J.isInstancedMesh&&C.instancing===!0||J.isSkinnedMesh&&C.skinning===!1||!J.isSkinnedMesh&&C.skinning===!0||J.isInstancedMesh&&C.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&C.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&C.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&C.instancingMorph===!1&&J.morphTexture!==null||C.envMap!==Be||Q.fog===!0&&C.fog!==ve||C.numClippingPlanes!==void 0&&(C.numClippingPlanes!==xe.numPlanes||C.numIntersection!==xe.numIntersection)||C.vertexAlphas!==et||C.vertexTangents!==tt||C.morphTargets!==Je||C.morphNormals!==mt||C.morphColors!==Pt||C.toneMapping!==Ft||C.morphTargetsCount!==Lt)&&(ce=!0):(ce=!0,C.__version=Q.version);let Ae=C.currentProgram;ce===!0&&(Ae=Ds(Q,X,J));let at=!1,He=!1,Xe=!1,it=Ae.getUniforms(),mn=C.uniforms;if(De.useProgram(Ae.program)&&(at=!0,He=!0,Xe=!0),Q.id!==M&&(M=Q.id,He=!0),at||_!==P){De.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),it.setValue(N,"projectionMatrix",P.projectionMatrix),it.setValue(N,"viewMatrix",P.matrixWorldInverse);let Vt=it.map.cameraPosition;Vt!==void 0&&Vt.setValue(N,ne.setFromMatrixPosition(P.matrixWorld)),Le.logarithmicDepthBuffer&&it.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&it.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),_!==P&&(_=P,He=!0,Xe=!0)}if(J.isSkinnedMesh){it.setOptional(N,J,"bindMatrix"),it.setOptional(N,J,"bindMatrixInverse");let qt=J.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),it.setValue(N,"boneTexture",qt.boneTexture,Ke))}J.isBatchedMesh&&(it.setOptional(N,J,"batchingTexture"),it.setValue(N,"batchingTexture",J._matricesTexture,Ke),it.setOptional(N,J,"batchingIdTexture"),it.setValue(N,"batchingIdTexture",J._indirectTexture,Ke),it.setOptional(N,J,"batchingColorTexture"),J._colorsTexture!==null&&it.setValue(N,"batchingColorTexture",J._colorsTexture,Ke));let Gt=te.morphAttributes;if((Gt.position!==void 0||Gt.normal!==void 0||Gt.color!==void 0)&&pe.update(J,te,Ae),(He||C.receiveShadow!==J.receiveShadow)&&(C.receiveShadow=J.receiveShadow,it.setValue(N,"receiveShadow",J.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(mn.envMap.value=Be,mn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&X.environment!==null&&(mn.envMapIntensity.value=X.environmentIntensity),He&&(it.setValue(N,"toneMappingExposure",v.toneMappingExposure),C.needsLights&&Aa(mn,Xe),ve&&Q.fog===!0&&fe.refreshFogUniforms(mn,ve),fe.refreshMaterialUniforms(mn,Q,k,Y,p.state.transmissionRenderTarget[P.id]),Jr.upload(N,as(C),mn,Ke)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Jr.upload(N,as(C),mn,Ke),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&it.setValue(N,"center",J.center),it.setValue(N,"modelViewMatrix",J.modelViewMatrix),it.setValue(N,"normalMatrix",J.normalMatrix),it.setValue(N,"modelMatrix",J.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let qt=Q.uniformsGroups;for(let Vt=0,Vn=qt.length;Vt<Vn;Vt++){let Hn=qt[Vt];nt.update(Hn,Ae),nt.bind(Hn,Ae)}}return Ae}function Aa(P,X){P.ambientLightColor.needsUpdate=X,P.lightProbe.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function Fs(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,X,te){let Q=Me.get(P);Q.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Me.get(P.texture).__webglTexture=X,Me.get(P.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:te,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,X){let te=Me.get(P);te.__webglFramebuffer=X,te.__useDefaultFramebuffer=X===void 0};let Ca=N.createFramebuffer();this.setRenderTarget=function(P,X=0,te=0){E=P,A=X,b=te;let Q=!0,J=null,ve=!1,Re=!1;if(P){let Be=Me.get(P);if(Be.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(N.FRAMEBUFFER,null),Q=!1;else if(Be.__webglFramebuffer===void 0)Ke.setupRenderTarget(P);else if(Be.__hasExternalTextures)Ke.rebindTextures(P,Me.get(P.texture).__webglTexture,Me.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Je=P.depthTexture;if(Be.__boundDepthTexture!==Je){if(Je!==null&&Me.has(Je)&&(P.width!==Je.image.width||P.height!==Je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(P)}}let et=P.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Re=!0);let tt=Me.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(tt[X])?J=tt[X][te]:J=tt[X],ve=!0):P.samples>0&&Ke.useMultisampledRTT(P)===!1?J=Me.get(P).__webglMultisampledFramebuffer:Array.isArray(tt)?J=tt[te]:J=tt,w.copy(P.viewport),I.copy(P.scissor),D=P.scissorTest}else w.copy(ae).multiplyScalar(k).floor(),I.copy(we).multiplyScalar(k).floor(),D=ie;if(te!==0&&(J=Ca),De.bindFramebuffer(N.FRAMEBUFFER,J)&&Q&&De.drawBuffers(P,J),De.viewport(w),De.scissor(I),De.setScissorTest(D),ve){let Be=Me.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+X,Be.__webglTexture,te)}else if(Re){let Be=X;for(let et=0;et<P.textures.length;et++){let tt=Me.get(P.textures[et]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+et,tt.__webglTexture,te,Be)}}else if(P!==null&&te!==0){let Be=Me.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Be.__webglTexture,te)}M=-1},this.readRenderTargetPixels=function(P,X,te,Q,J,ve,Re,Ue=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=Me.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Re!==void 0&&(Be=Be[Re]),Be){De.bindFramebuffer(N.FRAMEBUFFER,Be);try{let et=P.textures[Ue],tt=et.format,Je=et.type;if(!Le.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-Q&&te>=0&&te<=P.height-J&&(P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ue),N.readPixels(X,te,Q,J,Ee.convert(tt),Ee.convert(Je),ve))}finally{let et=E!==null?Me.get(E).__webglFramebuffer:null;De.bindFramebuffer(N.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(P,X,te,Q,J,ve,Re,Ue=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=Me.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Re!==void 0&&(Be=Be[Re]),Be)if(X>=0&&X<=P.width-Q&&te>=0&&te<=P.height-J){De.bindFramebuffer(N.FRAMEBUFFER,Be);let et=P.textures[Ue],tt=et.format,Je=et.type;if(!Le.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,mt),N.bufferData(N.PIXEL_PACK_BUFFER,ve.byteLength,N.STREAM_READ),P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ue),N.readPixels(X,te,Q,J,Ee.convert(tt),Ee.convert(Je),0);let Pt=E!==null?Me.get(E).__webglFramebuffer:null;De.bindFramebuffer(N.FRAMEBUFFER,Pt);let Ft=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await op(N,Ft,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,mt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ve),N.deleteBuffer(mt),N.deleteSync(Ft),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,X=null,te=0){let Q=Math.pow(2,-te),J=Math.floor(P.image.width*Q),ve=Math.floor(P.image.height*Q),Re=X!==null?X.x:0,Ue=X!==null?X.y:0;Ke.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,te,0,0,Re,Ue,J,ve),De.unbindTexture()};let mr=N.createFramebuffer(),kn=N.createFramebuffer();this.copyTextureToTexture=function(P,X,te=null,Q=null,J=0,ve=null){ve===null&&(J!==0?(Br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ve=J,J=0):ve=0);let Re,Ue,Be,et,tt,Je,mt,Pt,Ft,_t=P.isCompressedTexture?P.mipmaps[ve]:P.image;if(te!==null)Re=te.max.x-te.min.x,Ue=te.max.y-te.min.y,Be=te.isBox3?te.max.z-te.min.z:1,et=te.min.x,tt=te.min.y,Je=te.isBox3?te.min.z:0;else{let Gt=Math.pow(2,-J);Re=Math.floor(_t.width*Gt),Ue=Math.floor(_t.height*Gt),P.isDataArrayTexture?Be=_t.depth:P.isData3DTexture?Be=Math.floor(_t.depth*Gt):Be=1,et=0,tt=0,Je=0}Q!==null?(mt=Q.x,Pt=Q.y,Ft=Q.z):(mt=0,Pt=0,Ft=0);let Lt=Ee.convert(X.format),C=Ee.convert(X.type),G;X.isData3DTexture?(Ke.setTexture3D(X,0),G=N.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Ke.setTexture2DArray(X,0),G=N.TEXTURE_2D_ARRAY):(Ke.setTexture2D(X,0),G=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,X.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,X.unpackAlignment);let ce=N.getParameter(N.UNPACK_ROW_LENGTH),Ae=N.getParameter(N.UNPACK_IMAGE_HEIGHT),at=N.getParameter(N.UNPACK_SKIP_PIXELS),He=N.getParameter(N.UNPACK_SKIP_ROWS),Xe=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,_t.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_t.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,et),N.pixelStorei(N.UNPACK_SKIP_ROWS,tt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Je);let it=P.isDataArrayTexture||P.isData3DTexture,mn=X.isDataArrayTexture||X.isData3DTexture;if(P.isDepthTexture){let Gt=Me.get(P),qt=Me.get(X),Vt=Me.get(Gt.__renderTarget),Vn=Me.get(qt.__renderTarget);De.bindFramebuffer(N.READ_FRAMEBUFFER,Vt.__webglFramebuffer),De.bindFramebuffer(N.DRAW_FRAMEBUFFER,Vn.__webglFramebuffer);for(let Hn=0;Hn<Be;Hn++)it&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Me.get(P).__webglTexture,J,Je+Hn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Me.get(X).__webglTexture,ve,Ft+Hn)),N.blitFramebuffer(et,tt,Re,Ue,mt,Pt,Re,Ue,N.DEPTH_BUFFER_BIT,N.NEAREST);De.bindFramebuffer(N.READ_FRAMEBUFFER,null),De.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(J!==0||P.isRenderTargetTexture||Me.has(P)){let Gt=Me.get(P),qt=Me.get(X);De.bindFramebuffer(N.READ_FRAMEBUFFER,mr),De.bindFramebuffer(N.DRAW_FRAMEBUFFER,kn);for(let Vt=0;Vt<Be;Vt++)it?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gt.__webglTexture,J,Je+Vt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Gt.__webglTexture,J),mn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qt.__webglTexture,ve,Ft+Vt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,qt.__webglTexture,ve),J!==0?N.blitFramebuffer(et,tt,Re,Ue,mt,Pt,Re,Ue,N.COLOR_BUFFER_BIT,N.NEAREST):mn?N.copyTexSubImage3D(G,ve,mt,Pt,Ft+Vt,et,tt,Re,Ue):N.copyTexSubImage2D(G,ve,mt,Pt,et,tt,Re,Ue);De.bindFramebuffer(N.READ_FRAMEBUFFER,null),De.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else mn?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(G,ve,mt,Pt,Ft,Re,Ue,Be,Lt,C,_t.data):X.isCompressedArrayTexture?N.compressedTexSubImage3D(G,ve,mt,Pt,Ft,Re,Ue,Be,Lt,_t.data):N.texSubImage3D(G,ve,mt,Pt,Ft,Re,Ue,Be,Lt,C,_t):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ve,mt,Pt,Re,Ue,Lt,C,_t.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ve,mt,Pt,_t.width,_t.height,Lt,_t.data):N.texSubImage2D(N.TEXTURE_2D,ve,mt,Pt,Re,Ue,Lt,C,_t);N.pixelStorei(N.UNPACK_ROW_LENGTH,ce),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ae),N.pixelStorei(N.UNPACK_SKIP_PIXELS,at),N.pixelStorei(N.UNPACK_SKIP_ROWS,He),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Xe),ve===0&&X.generateMipmaps&&N.generateMipmap(G),De.unbindTexture()},this.initRenderTarget=function(P){Me.get(P).__webglFramebuffer===void 0&&Ke.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Ke.setTextureCube(P,0):P.isData3DTexture?Ke.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Ke.setTexture2DArray(P,0):Ke.setTexture2D(P,0),De.unbindTexture()},this.resetState=function(){A=0,b=0,E=null,De.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};var Op=new xn(0,1,0,0),I_=new xn(1,0,0,0);function rr(n,e,t=!1){let i=n.face.n.y*e.face.n.y<-.99999,s=e.face.q.clone().multiply(i?I_:Op);t&&s.multiply(Op),s.multiply(n.face.q.clone().invert()).normalize();let r=St(e)/St(n),o=n.center.clone();return{rotation:s,point(a){return a.clone().sub(o).applyQuaternion(s).multiplyScalar(r).add(e.center)},vector(a){return a.clone().applyQuaternion(s)}}}function zp(n,e,t){let i=n.vector(e),s=i;return Math.hypot(i.x,i.z)<.001&&(s=n.vector(new O(-Math.sin(t),0,-Math.cos(t)))),{yaw:Math.hypot(s.x,s.z)<.001?t:Math.atan2(-s.x,-s.z),pitch:Math.asin(Ye(i.y,-1,1))}}function kp(n,e,t,i){return n.findIndex(s=>s!==i&&s.face.n.y>.99999&&!s.face.air&&Math.abs(s.center.y-t)<1e-6&&Math.max(Math.abs(s.center.x-e.x),Math.abs(s.center.z-e.z))<St(s))}var tn=1.6,or=1.1,dt=.8602,es=.607,oi=[],hn=1e-7;function Vp(n,e,t,i){let s=new sn(new O(-e,t,-e),new O(e,i,e));s.kind=n,oi.push(s)}Vp("base",or,0,es);Vp("slab",tn,es,dt);var Lh=["x","y","z"];function Ss(n,e,t){let i=null;for(let s of oi){let r=-1/0,o=1/0,a=null,l=0;for(let c of Lh){let h=e[c]-n[c],u=s.min[c]-t,f=s.max[c]+t;if(Math.abs(h)<hn){if(n[c]<=u+hn||n[c]>=f-hn){o=-1/0;break}continue}let d=((h>0?u:f)-n[c])/h,m=((h>0?f:u)-n[c])/h;d>r&&(r=d,a=c,l=h>0?-1:1),o=Math.min(o,m)}if(a&&r>=-hn&&r<=1+hn&&o>Math.max(r,0)+hn&&(!i||r<i.t)){let c=Math.min(1,Math.max(0,r)),h=n.clone().lerp(e,c);h[a]=(l===1?s.max:s.min)[a]+l*t,i={t:c,p:h,box:s,axis:a,sign:l}}}return i}function Cl(n,e){return oi.some(t=>Lh.every(i=>n[i]>t.min[i]-e+hn&&n[i]<t.max[i]+e-hn))}function ar(n,e){if(!Cl(n,e))return n;let t=1/0,i,s=n.clone();for(let r of oi)for(let o of Lh)for(let a of[-1,1]){s.copy(n),s[o]=(a>0?r.max:r.min)[o]+a*e;let l=Math.abs(s[o]-n[o]);l>=t||s.y<e-hn||Cl(s,e)||(i=s.clone(),t=l)}return i?n.copy(i):n}function Rl(n,e,t){ar(n,t);let i=e.clone();for(let s=0;s<3;s++){let r=Ss(n,i,t);if(!r)return n.copy(i);n.copy(r.p),i[r.axis]=n[r.axis]}return n}function Hp(n,e,{min:t,max:i}){let s=Math.max(t.x-n.x,n.x-i.x,0),r=Math.max(t.z-n.z,n.z-i.z,0);return s*s+r*r<(e-hn)**2}function ws(n,e,t=!1){let i=e.radius;if(Math.max(Math.abs(n.x),Math.abs(n.z))>=tn+i)return 0;let s=Math.max(0,n.y-e.eye),r=0;for(let o of oi)Hp(n,i,o)&&(s>=o.max.y-hn||t&&s+e.height>o.min.y+hn)&&(r=Math.max(r,o.max.y),s=Math.max(s,r));return r}function Dh(n,e){let t=n.y-e.eye+e.height;if(t>dt||Math.max(Math.abs(n.x),Math.abs(n.z))>=tn+e.radius)return 1/0;for(let i of oi)if(t<=i.min.y+hn&&Hp(n,e.radius,i))return i.min.y;return 1/0}function Uh(n,e,t,i){let s=n.y-t.eye,r=t.radius;if(s>=dt-hn)return;let o=tn+r;if(Math.min(n.x,e.x)>o||Math.max(n.x,e.x)<-o||Math.min(n.z,e.z)>o||Math.max(n.z,e.z)<-o)return;function a(l,c,h){let u=n[l],f=e[l];if(u!==f){for(let{min:d,max:m}of oi){if(s>=m.y-hn||s+t.height<=d.y+hn)continue;let x=Math.max(d[c]-h,h-m[c],0);if(x>=r-hn)continue;let g=Math.sqrt(r*r-x*x),p=d[l]-g,y=m[l]+g;u<=p+hn&&e[l]>p&&(e[l]=p),u>=y-hn&&e[l]<y&&(e[l]=y)}f!==e[l]&&(i[l]=0)}}a("x","z",n.z),a("z","x",e.x)}var ue=(n=0,e=0,t=0)=>new O(n,e,t),Jt=8,ai=7.2,ns=1.88,P_=ue();var Xp=1.02,L_=.36,Di=ue(-4.25,0,-3.65),la=ue(0,1.94,4.9),yn=n=>n<0?"1:"+6**-n:6**n+":1",Ye=It.clamp,$t=[[ue(0,0,1),ue(0,0,-Jt)],[ue(0,0,-1),ue(0,0,Jt)],[ue(1,0,0),ue(-Jt)],[ue(-1,0,0),ue(Jt)],[ue(0,1,0),ue()],[ue(0,-1,0),ue(0,ai)]].map(([n,e],t)=>{let i=t<4?ue(n.z,0,-n.x):ue(1),s=n.clone().cross(i),r=new xn().setFromRotationMatrix(new Qe().makeBasis(i,s,n));return{id:t,n,p:e,right:i,up:s,q:r,width:Jt*2,h:t<4?ai:Jt*2}}),Rn={...$t[4],id:6,p:ue(0,dt,0),width:tn*2,h:tn*2},Jn={...$t[5],id:12,p:ue(0,es-2e-4,0),width:tn*2,h:tn*2},St=n=>n.size??(n.face===Rn?Xp:ns),Li=(n,e=0)=>Math.max(Math.abs(n.x),Math.abs(n.z))<=tn+e,D_=$t,eo=$t.slice(0,4).map((n,e)=>({...n,id:7+e,extra:!0,p:n.n.clone().multiplyScalar(tn+2e-4).setY(dt*.5),width:tn*2,h:dt}));function Qr(n,e){let t=e.clone().sub(n.center);return Math.max(Math.abs(t.dot(n.face.right)),Math.abs(t.dot(n.face.up)))}var Es=[{title:"\u0423\u0432\u0435\u043B\u0438\u0447\u044C\u0442\u0435 \u043A\u0443\u0431",name:"\u041F\u0435\u0440\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434",type:0,exponent:0,need:1,side:0},{title:"\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u0435 \u043A\u0443\u0431",name:"\u041C\u0438\u043A\u0440\u043E\u043C\u0438\u0440",type:1,exponent:0,need:-1,side:1},{title:"\u0423\u0432\u0435\u043B\u0438\u0447\u044C\u0442\u0435 \u043A\u0443\u0431 \u0434\u0432\u0430\u0436\u0434\u044B",name:"\u0414\u0432\u043E\u0439\u043D\u043E\u0439 \u0440\u043E\u0441\u0442",type:0,exponent:-1,need:1,side:0},{title:"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C",name:"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C",type:0,exponent:0},{title:"\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u0435 \u0436\u0451\u043B\u0442\u044B\u0439 \u043A\u0443\u0431",name:"\u0414\u0443\u044D\u043B\u044C \u0441 \u0418\u0418",type:0,exponent:0,need:-1,side:1,duel:!0}];function Nh(){return[-1,1].map(n=>({face:$t[0],center:ue(n*3.36,2.03,-Jt)}))}function U_(n,e){let t=1/0,i=null;for(let s of $t){let r=s.n.dot(e);if(r>=-1e-8)continue;let o=s.n.dot(s.p.clone().sub(n))/r;o<0||o>=t||(t=o,i={face:s,distance:o,center:n.clone().addScaledVector(e,o)})}return i}function to(n,e){let t=U_(n,e);if(e.y<-1e-8&&n.y>=dt){let i=(dt-n.y)/e.y,s=n.clone().addScaledVector(e,i);if(i<t.distance&&Li(s,1e-7))return{face:Rn,center:s,distance:i}}if(e.y>1e-8&&n.y<=Jn.p.y){let i=(Jn.p.y-n.y)/e.y,s=n.clone().addScaledVector(e,i);i<t.distance&&Li(s)&&Math.max(Math.abs(s.x),Math.abs(s.z))>or&&(t={face:Jn,center:s,distance:i})}for(let i of eo){let s=i.n.dot(e);if(!(s>=-1e-8))for(let r of oi){let o=(r.max.x+2e-4-i.n.dot(n))/s;if(o<0||o>=t.distance)continue;let a=n.clone().addScaledVector(e,o);a.y>=r.min.y&&a.y<=r.max.y&&Math.abs(a.dot(i.right))<=r.max.x+1e-7&&(t={face:i,center:a,distance:o})}}return t}function qp(n){let{face:e}=n;if(e.air)return n;let t=e===Rn,i=eo.includes(e),s=e===Jn,r=i?oi[n.center.y>=es?1:0]:null,o=i?e.n.clone().multiplyScalar(r.max.x+2e-4).setY((r.max.y+r.min.y)*.5):e.p,a=n.center.clone().sub(o),l=a.dot(e.right),c=e.id<4?ai/2:0,h=a.dot(e.up)-c,u=i?r.max.x:e.width*.5,f=i?(r.max.y-r.min.y)*.5:e.h*.5,d=t?.075:i||s?.01:.001,m=s?(tn-or)*.5-d:t?Xp:i?f-d:ns,x=s?.12:t?.46:i?Math.min(m,.18):.66,g=Math.min(u-Math.abs(l),f-Math.abs(h))-d,p=s?or+d:e.id===4?tn+.025:0;p&&(g=Math.min(g,Math.max(Math.abs(l),Math.abs(h))-p));let y=Ye(g,x,m),S=Ye(l,-u+y+d,u-y-d),v=Ye(h,-f+y+d,f-y-d),T=p+y;p&&Math.max(Math.abs(S),Math.abs(v))<T&&(Math.abs(S)>Math.abs(v)?S=Math.sign(S)*T:v=Math.sign(v||1)*T);let A=o.clone().addScaledVector(e.right,S).addScaledVector(e.up,v+c);return{...n,center:A,size:y}}function Yp(n,e,t){let i=to(n,e),s=Math.min(t,i.distance*.93),r=e.clone().negate().normalize(),o=ue(r.z,0,-r.x).normalize();o.lengthSq()||o.set(1,0,0);let a=r.clone().cross(o),l=new xn().setFromRotationMatrix(new Qe().makeBasis(o,a,r)),c=n.clone().addScaledVector(e,s),h=Math.min(1.46,s*.38);for(let f of $t){let d=Math.abs(f.n.dot(o))+Math.abs(f.n.dot(a));d>1e-6&&(h=Math.min(h,(f.n.dot(c)-f.n.dot(f.p)-.006)/d))}Li(c)&&c.y>dt&&Math.abs(a.y)>.001&&(h=Math.min(h,(c.y-dt)/Math.abs(a.y)));let u={id:11,extra:!0,air:!0,p:c.clone(),right:o,up:a,n:r,q:l};return{center:c,face:u,distance:s,size:Math.max(.025,h)}}function Ts(n,e){if(n.face.air||e.face.air){if(Math.abs(n.face.n.dot(e.face.n))<.99||Math.abs(n.face.n.dot(n.center.clone().sub(e.center)))>.09)return!1}else if(n.face!==e.face)return!1;return Qr(n,e.center)<St(n)+St(e)+.035}function Zp(n,e,t){let i=1-e;if(n[i].placed!==!1&&Ts(t,n[i])){let s=n[e];if(s.placed!==!1&&!Ts(t,s))n[i]=s;else{let r=$t.slice(0,4).reduce((o,a)=>a.p.distanceToSquared(t.center)>o.p.distanceToSquared(t.center)?a:o);n[i]={face:r,center:r.p.clone().setY(2.03),placed:!0}}}n[e]=t}function bi(n,e){return e.findIndex(t=>t.face===n.face&&Qr(t,n.center)<=St(t))}function As(n,e,t=[]){let i=to(n,e);for(let s of t){if(!s.face.extra)continue;let{n:r}=s.face,o=r.dot(e);if(Math.abs(o)<1e-8)continue;let a=r.dot(s.center.clone().sub(n))/o;if(a<.001||a>i.distance+.001)continue;let l=n.clone().addScaledVector(e,a);Qr(s,l)<=St(s)&&(i={face:s.face,center:l,distance:a})}return i}function jr(n,e){return e===0?n<1:n>-1}var Jp=n=>L_*6**n;function ts(n,e){return n.x=Ye(n.x,e-Jt,Jt-e),n.y=Ye(n.y,e,ai-e),n.z=Ye(n.z,e-Jt,Jt-e),n}function Pl(n){let e=n.exponent,t=Jp(e);return{type:n.type,exponent:e,r:t,p:P_.clone().setY(dt+t+.075),v:ue(),mode:"float",transition:null,cooldown:0,flight:0}}var Gp=new Ai,Wp=new sn,Fh=ue(),F_=ue();function $p(n,e,t,i=[],s=6.6){return!(n.mode==="pass"||n.mode==="held"||n.p.distanceToSquared(e)>(s+n.r)**2||(Gp.set(e,t),Wp.setFromCenterAndSize(n.p,F_.setScalar(2*(n.r+.004))),!Gp.intersectBox(Wp,Fh))||Ss(e,Fh,0)||i.some(r=>r.face.air&&r.placed!==!1)&&As(e,t,i).distance+.001<e.distanceTo(Fh))}function ua(n,e,t){let i=n.r,s=ue(-t.z,0,t.x).normalize();s.lengthSq()||s.set(1,0,0);let r=s.clone().cross(t),o=Ye(4.63*i,1.055,4.88),a=Math.max(o*.354,i*1.52),l=e.clone().addScaledVector(t,o).addScaledVector(r,-o*(.205-.04*Math.max(0,-t.y)**6));function c(f){return ts(f,i+.025),i>dt&&e.y>dt&&(f.y=Math.max(f.y,dt+i+.035)),Li(f,i)&&f.y-i<dt+.035&&(f.y+i<es&&!Cl(f,i)||(f.y=dt+i+.035)),f}let h=c(l.clone().addScaledVector(s,-a));if(Li(h,i)&&!Li(e,i)){let f=c(l.clone().addScaledVector(s,a));if(!Li(f,i))return f}if(Math.abs(h.clone().sub(e).dot(s))>i*1.16)return h;let u=c(l.addScaledVector(s,a));return u.clone().sub(e).cross(t).length()>h.clone().sub(e).cross(t).length()?u:h}function no(n,e,t,i,s,r=15){let o=As(e,t,i);if(s?.height&&t.y<-1e-8){let u=(s.height-e.y)/t.y;if(u>=0&&u<o.distance){let f=e.clone().addScaledVector(t,u);s(f,n.r)>0&&(o={face:$t[4],center:f,distance:u})}}let a=o.face.n,l=o.face.air?0:n.r;if(o.end=ts(o.center.clone().addScaledVector(a,l),n.r),n.r>dt&&o.face.id<4&&o.center.y>=dt&&n.p.y>=dt+n.r&&(o.end.y=Math.max(o.end.y,dt+n.r+.001)),!o.face.extra){let u=a.dot(n.p)-a.dot(o.end);u<.001&&n.p.addScaledVector(a,.001-u)}let c=o.end.clone().sub(n.p),h=c.length();n.mode="free",n.flight=Math.max(1e-4,h/r),n.cooldown=0,n.aim=o,n.v.copy(h>.001?c.normalize():t).multiplyScalar(r)}function Il(n,e,t,i){let s=e[t],r=e[t^1],o=n.exponent+(t%2?-1:1),a=Jp(o),c=rr(s,r,s.face.air&&n.v.dot(s.face.n)>0).point(n.p),h=r.face.n;c.addScaledVector(h,a+.02-h.dot(c)+h.dot(r.center)),ts(c,a+.02),r.face===Jn&&c.y+a>es&&(c.y=dt+a+.02);let u=Ye((n.r+a+.02)/Math.max(n.v.length(),.001),1/30,.2);ar(c,a),n.transition={time:0,duration:u,start:n.p.clone(),from:s,to:r,i:t,endExp:o,endR:a,startR:n.r,pos:c},n.mode="pass",n.flight=0,n.aim=null,i("enter",t)}function Ll(n,e,t,i,s){if(n.mode==="pass"){let u=n.transition;u.time+=t;let f=Math.min(1,u.time/u.duration),d=u.startR/(u.startR+u.endR);if(n.r=u.startR+(u.endR-u.startR)*f*f*(3-2*f),f<d){let m=u.from.face.n;n.p.copy(u.start).addScaledVector(m,(m.dot(u.from.center)-m.dot(u.start))*f/d)}else{let m=u.to.face.n;n.p.copy(u.pos).addScaledVector(m,(m.dot(u.to.center)-m.dot(u.pos))*(1-f)/(1-d)),ts(n.p,0)}if(f>=1){n.r=u.endR,n.exponent=u.endExp;let m=u.from.face.air&&n.v.dot(u.from.face.n)>0;n.v.copy(rr(u.from,u.to,m).vector(n.v)),n.mode="free",n.cooldown=0,n.transition=null,i("pass",u.i)}return}if(n.mode!=="free")return;n.cooldown=Math.max(0,n.cooldown-t);let{p:r,v:o,r:a}=n;ar(r,a);let l=r.clone(),c=null;n.flight>0&&n.aim?(n.flight=Math.max(0,n.flight-t),n.flight?r.addScaledVector(o,t):(c=n.aim,n.aim=null,r.copy(c.end))):(o.y-=10.6*t,r.addScaledVector(o,t));let h=Ss(l,r,a);if(h){let{axis:u,sign:f}=h;r.copy(h.p);let d=u==="y"?f>0?Rn:Jn:eo.find(S=>S.n[u]===f),m=c?.face===d?c.center:r.clone().addScaledVector(d.n,-a),x=n.aim||c,p=x&&eo.includes(x.face)&&x.face===d&&Qr({face:d,center:x.center},r)<a+.005?bi(x,e):e.findIndex(S=>S.face===d&&Math.abs(S.center[u]-(r[u]-f*a))<.003&&Qr(S,m)<=St(S)+1e-5);if(n.flight=0,n.aim=null,p>=0&&!n.cooldown){if(jr(n.exponent,p%2)){Il(n,e,p,i);return}i("limit",p),n.cooldown=.4}let y=Math.abs(o[u]);if(o[u]=y<1?0:f*y*.21,u==="y"&&f===1){let S=Math.exp(-t*8);o.x*=S,o.z*=S}y>2&&i("land");return}if(!n.flight){if(c?.face.extra){let u=bi(c,e);if(u!==-1&&jr(n.exponent,u%2)){Il(n,e,u,i);return}u!==-1&&i("limit",u),o.reflect(c.face.n).multiplyScalar(.18),n.cooldown=.35;return}if(!c&&!n.cooldown)for(let u=0;u<e.length;u++){let f=e[u];if(!f.face.extra)continue;let d=f.face.n,m=d.dot(r)-d.dot(f.center)-(f.face.air?0:a),x=d.dot(o);if(!(!f.face.air&&x>=0)&&!(m*(m-x*t)>0||Math.abs(x)<1e-6||Qr(f,r)>St(f))){if(jr(n.exponent,u%2)){Il(n,e,u,i);return}i("limit",u),n.cooldown=.4,o.reflect(d).multiplyScalar(.3)}}for(let u of D_){if(c&&c.face!==u)continue;let f=u.n,d=f.dot(r)-f.dot(u.p),m=o.dot(f);if(u===$t[4]&&s&&m<=0){let x=s(r,a);if(x>0&&r.y-a<=x+.001&&(c||r.y-a-m*t>=x-.001)){r.y=x+a,o.setScalar(0),-m>2&&i("land");return}}if(!(m>=0||d>a+.001)){if(!n.cooldown){let x=c?c.center:r.clone().addScaledVector(f,-d),g=bi({face:u,center:x},e);if(g>=0){if(jr(n.exponent,g%2)){Il(n,e,g,i);return}n.cooldown=.4,i("limit",g)}}if(r.addScaledVector(f,a-d),o.addScaledVector(f,-m*(Math.abs(m)<1?1:1.21)),c&&o.multiplyScalar(.58),n.flight=0,-m>2&&i("land"),u.n.y>0){let x=Math.exp(-t*8);o.x*=x,o.z*=x,Math.abs(o.y)<.22&&(o.y=0)}}}ar(r,a),ts(r,a),n.v.lengthSq()<8e-4&&n.v.setScalar(0)}}function Kp(n){return n.mode==="free"&&n.p.y<n.r+.14&&Math.max(Math.abs(n.p.x-Di.x),Math.abs(n.p.z-Di.z))<1.05}var jp=Math.PI/2-1e-4,Bh=n=>Math.max(-jp,Math.min(jp,n));function Qp(n,e,t){if(t===1)return e;let i=n+(e-n)*t;return Math.abs(i-e)<1e-8?e:i}function em(n=0,e=-.215){e=Bh(e);let t=n,i=e;return{get yaw(){return n},get pitch(){return e},reset(s=0,r=-.215){t=n=s,i=e=Bh(r)},cancel(){t=n,i=e},add(s,r,o){!Number.isFinite(s)||!Number.isFinite(r)||!Number.isFinite(o)||(t-=s*o,i=Bh(i-r*o))},update(s,r=28){if(r>0&&!(s>0))return;let o=r>0?-Math.expm1(-1e3*s/r):1;n=Qp(n,t,o),e=Qp(e,i,o)}}}function Dl(n,e,t,i){let s=e-1,r=n<20?-1:n>s-20?1:0;if(!r||(t||i)*r<=0)return 0;let o=Math.min(1,1-Math.min(n,s-n)/20);return r*o*o*(3-2*o)}function tm(n,e,t,i,s){let r=t-e;return Math.abs(r)>i-40&&Math.abs(n)>i/2?r-Math.sign(r)*i:s&&Math.abs(n)>20?0:n}function nm(n,{look:e,fire:t,pause:i,activate:s}){let r=!1,o=!1,a=null,l=!0,c=()=>document.pointerLockElement===n,h=()=>r&&!o&&!document.pointerLockElement,u=()=>!!a&&performance.now()<a.deadline,f,d,m=0,x=0,g=-1;function p(){f=d=void 0,m=x=0,g=-1}function y(E){if(!h()||!m&&!x||!(E>0))return;if(g>=0){let _=Math.min(1,g+E);if(E=(_-g)*(1-(g+_)/2),g=_,E<=0)return}let M=1040*E/Math.max(1,Math.hypot(m,x));e(m*M,x*M)}function S(E){if(!(E!==a||!h())&&(a=null,E.raw))return l=!1,v()}function v(){if(!h()||u()||typeof n.requestPointerLock!="function")return;a?.raw&&(l=!1);let E=a={raw:l,legacy:!1,deadline:performance.now()+1200};try{let M=l?n.requestPointerLock({unadjustedMovement:!0}):n.requestPointerLock();if(E.legacy=typeof M?.then!="function",!E.legacy)return Promise.resolve(M).then(()=>{a===E&&(a=null)},()=>S(E))}catch{return S(E)}}function T(){return r||(document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur(),r=!0,p(),document.body.classList.add("looking"),s()),v()}function A(){r=o=!1,p(),a=null,document.body.classList.remove("looking"),c()&&document.exitPointerLock()}document.addEventListener("pointerlockerror",()=>{let E=a;E&&queueMicrotask(()=>{E.legacy&&S(E)})}),document.addEventListener("pointerlockchange",()=>{p(),c()?(a=null,r?o=!0:document.exitPointerLock()):o&&(o=!1,i())}),document.addEventListener("mousemove",E=>{if(!r)return;if(c()){e(E.movementX,E.movementY);return}if(!h()||E.sourceCapabilities?.firesTouchEvents)return;let M=tm(E.movementX,f,E.clientX,window.innerWidth,g>=0),_=tm(E.movementY,d,E.clientY,window.innerHeight,g>=0);g>=0&&p(),f=E.clientX,d=E.clientY,m=Dl(f,window.innerWidth,M,m),x=Dl(d,window.innerHeight,_,x),(M||_)&&e(M,_)});function b(E){!h()||g>=0||E.relatedTarget||(g=0,!m&&!x&&(m=Dl(E.clientX,window.innerWidth,E.clientX-f,0),x=Dl(E.clientY,window.innerHeight,E.clientY-d,0)))}return document.addEventListener("mouseout",b),document.addEventListener("mouseleave",b),window.addEventListener("resize",p),window.addEventListener("blur",p),n.addEventListener("pointerdown",E=>{if(!(E.pointerType!=="mouse"||E.button!==0&&E.button!==2)){if(!r)return T();h()&&v(),t(E.button===0?0:1)}}),{get active(){return r},get limited(){return h()},get pending(){return u()},start:T,stop:A,update:y,retry:v,clearMotion:p}}function im({pause:n,resume:e,status:t,mute:i}){let s=document.getElementById("console"),r=document.getElementById("consoleInput"),o=document.getElementById("consoleLog"),a=[],l=0,c="";function h(x,g=""){let p=document.createElement("div");for(p.className=g,p.textContent=x,o.append(p);o.childElementCount>80;)o.firstElementChild.remove();o.scrollTop=o.scrollHeight}function u(){n(),l=a.length,r.value=c="",s.showModal(),r.focus({preventScroll:!0}),o.scrollTop=o.scrollHeight}function f(){s.open&&(s.close(),e())}function d(x){let g=x.trim();if(g){switch(a.at(-1)!==g&&a.push(g),a.length>40&&a.shift(),l=a.length,r.value=c="",h("\u203A "+g,"request"),g.toLowerCase()){case"help":case"\u043F\u043E\u043C\u043E\u0449\u044C":case"?":h(`status   \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u0438\u0433\u0440\u044B
mute     \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0438\u043B\u0438 \u0432\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A
clear    \u043E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u043A\u043E\u043D\u0441\u043E\u043B\u044C
close    \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u0432 \u0438\u0433\u0440\u0443`);break;case"status":case"\u0441\u0442\u0430\u0442\u0443\u0441":h(t());break;case"mute":case"\u0437\u0432\u0443\u043A":h(i()?"\u0417\u0432\u0443\u043A \u0432\u043A\u043B\u044E\u0447\u0451\u043D":"\u0417\u0432\u0443\u043A \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D");break;case"clear":case"\u043E\u0447\u0438\u0441\u0442\u0438\u0442\u044C":o.replaceChildren();break;case"close":case"\u0437\u0430\u043A\u0440\u044B\u0442\u044C":f();return;default:h("\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u0430\u044F \u043A\u043E\u043C\u0430\u043D\u0434\u0430. \u0412\u0432\u0435\u0434\u0438\u0442\u0435 help \u0434\u043B\u044F \u0441\u043F\u0440\u0430\u0432\u043A\u0438.","warning")}r.focus({preventScroll:!0})}}document.getElementById("consoleClose").onclick=f,r.form.onsubmit=x=>{x.preventDefault(),d(r.value)},s.oncancel=x=>{x.preventDefault(),f()};function m(x){return x.isComposing?s.open:!x.ctrlKey&&!x.metaKey&&!x.altKey&&(x.code==="Backquote"||x.key==="~"||x.key==="`"||x.key==="\u0451"||x.key==="\u0401")?(x.preventDefault(),x.repeat||(s.open?f():u()),!0):s.open?(x.key==="Escape"?(x.preventDefault(),f()):x.target===r&&(x.key==="ArrowUp"||x.key==="ArrowDown")&&(x.preventDefault(),l===a.length&&(c=r.value),l=Math.max(0,Math.min(a.length,l+(x.key==="ArrowUp"?-1:1))),r.value=a[l]??c,r.setSelectionRange(r.value.length,r.value.length)),!0):!1}return{handleKey:m,get open(){return s.open}}}var sm=["KeyW","KeyA","KeyS","KeyD","KeyT","Digit3","Digit4"],N_=n=>n==="ControlLeft"||n==="ControlRight";function rm(n,e){let t=new Set,i=null;function s(){if(t.clear(),i){try{i.unlock()}catch{}i=null}}function r(){s(),n.removeEventListener("beforeunload",o)}function o(c){t.size&&(c.preventDefault(),c.returnValue=!0,s(),setTimeout(()=>{t.size||r()},0),e())}function a(c,h){if(!N_(c.code))return!1;if(c.preventDefault(),c.repeat||t.has(c.code)||(t.add(c.code),t.size>1))return!0;if(h(),n.addEventListener("beforeunload",o),n.document.fullscreenElement)try{let u=n.navigator.keyboard;u?.lock&&u.unlock&&(i=u,u.lock(sm).catch(()=>{}))}catch{i=null}return!0}function l(c){t.delete(c)&&!t.size&&r()}return{press:a,release:l,clear:r,get held(){return t.size>0},accepts(c){return t.size>0&&sm.includes(c)}}}var Oh=n=>Ye(Math.round(n),-4,4),kt=1e-8,Ul=(n=0)=>1.94-.74*n;function Si(n=0,e=0){n=Oh(n),e=Ye(e,0,1);let t=6**n,i=n>0?1+.34*n:t,s=Ul(e)*i;return{step:n,real:t,body:i,unit:i/t,eye:s,crouch:e,height:s+.205*i,radius:Math.max(.006,.29*i),speed:3.92*Math.max(.35,i)*(1-.48*e),near:Math.min(.024,Math.max(8e-4,Ul()*i*.25)),jump:5.65*Math.sqrt(Math.max(.35,i))}}function om(n,e){return Oh(Oh(n)+(e===0?1:-1))}function ci(n,e){let t=2*St(n),i=({y:s})=>e.height*Math.abs(s)+2*e.radius*Math.sqrt(Math.max(0,1-s*s));return Math.max(i(n.face.right),i(n.face.up))<=t+kt}function B_(n,e,t,i){let{face:s,center:r}=t,{n:o,right:a,up:l}=s,c=St(t),h=n.y-i.eye,u=h<=kt&&Math.abs(o.y)<kt?Math.max(.17,i.eye):i.eye,f=ue(n.x-r.x,h+u*.5-r.y,n.z-r.z),d=e.dot(o),m=f.dot(o),x=Math.abs(o.y)<kt,g=Math.abs(o.y)>1-kt,p=x&&!s.air?i.radius:0;if(s.air){if(Math.abs(d)<kt||m*d>=0)return 1/0}else if(g){if(d>kt||m<u*.5-kt)return 1/0}else if(d>=-kt||m<-kt)return 1/0;let y=0,S=1;function v(T,A,b){if(Math.abs(A)<kt)return Math.abs(T)<=b+kt;let E=(-b-T)/A,M=(b-T)/A;return y=Math.max(y,Math.min(E,M)),S=Math.min(S,Math.max(E,M)),y<=S+kt}if(!v(f.dot(a),e.dot(a),c)||!v(f.dot(l),e.dot(l),c+Math.abs(l.y)*u*.5)||!v(m,d,p+Math.abs(o.y)*u*.5))return 1/0;if(!x&&!g){let T=ue(-a.z,0,a.x);if(!v(f.dot(T),e.dot(T),c*Math.abs(o.y)))return 1/0}return y<=kt&&(g||s.air)?1/0:y}function O_(n,e,t,i){if(t.face!==Rn||n.y-i.eye>=dt-kt)return 1/0;let s=tn+i.radius,r=St(t),o=1/0;for(let a of["x","z"]){let l=Math.sign(n[a]);if(Math.abs(n[a])<s-kt||e[a]*l>=-kt)continue;let c=(l*s-n[a])/e[a];if(c<-kt||c>1+kt||n.y-i.eye+i.height+c*e.y<dt-kt)continue;let h=a==="x"?"z":"x",u=n[h]+c*e[h];Math.abs(u-t.center[h])<=r+kt&&(o=Math.min(o,Math.max(0,c)))}return o}function am(n,e,t,i,s=null,r=!1){let o=e.clone().sub(n);if(o.lengthSq()<kt*kt)return null;let a=1/0,l=-1;for(let c=0;c<t.length;c++){if(t[c]===s)continue;let h=r&&!t[c].face.air&&t[c].face.n.y>.99999,u=Math.min(h?1/0:B_(n,o,t[c],i),O_(n,o,t[c],i));u<a&&(a=u,l=c)}return l<0?null:{index:l,time:a,fits:ci(t[l],i)}}function cm(n,e){let{n:t,air:i}=n.face,{eye:s,radius:r,body:o}=e,a=r+Math.max(.008,.18*o),l=a+(i?Math.max(0,t.y)*s:0),c=n.center.clone().addScaledVector(t,l),h=Math.abs(t.y)>1-kt;Math.abs(t.y)<kt&&n.center.y-St(n)<=.17+kt?c.y=s:h&&t.y>0&&(c.y=n.center.y+s+(i?a:0));let f=Jt-r;c.x=Ye(c.x,-f,f),c.z=Ye(c.z,-f,f);let d=ai-Math.max(.01,r);c.y=Ye(c.y,s+ws(c,e,!0),d);let m=t.x*t.x+t.z*t.z;if(i&&m>.05){let y=l-c.clone().sub(n.center).dot(t);if(y>kt){let S=Math.min(y/m,3*a/Math.sqrt(m));c.x=Ye(c.x+S*t.x,-f,f),c.z=Ye(c.z+S*t.z,-f,f),c.y=Math.max(c.y,s+ws(c,e,!0))}}let x=h?ue(-c.x,0,-c.z):ue(t.x,0,t.z),g=x.lengthSq()<kt?0:Math.atan2(-x.x,-x.z),p=e.step<0?.15:-.16-.095*e.step;return{position:c,yaw:g,pitch:p,air:Math.max(0,c.y-s)}}function lm(){let n=ue(),e=ue(),t=ue(),i=ue(),s=null,r=null,o=!1,a=1,l=0,c=0,h=0,u=0,f=0,d=1,m=0,x=0,g={constrain:b,cancel:v,get active(){return o&&r==null}},p=1,y=1;function S(E,M=1,_={}){return p=_.winch||1,y=_.kick||1,v(),E?.point?(n.copy(E.point),E.normal?e.copy(E.normal):e.setScalar(0),r=E.target??null,o=!0,a=M<0?-1:1,!0):!1}function v(){s?.tether(null),o=!1,s=r=null,c=h=u=l=f=m=0}function T(){if(o&&s&&r==null&&a===1){let E=s.velocity,M=E.length();if(M>.35){let _=y*Math.min(2.25*d,M*.245)*Math.min(1,l/.16);s.impulse(i.copy(E).multiplyScalar(_/M))}}v()}function A(E,M,_,w,I){if(!o||!(E>0))return null;let D=m;if(m=t.subVectors(n,M).length(),m>1e-6?t.multiplyScalar(1/m):e.lengthSq()?t.copy(e).normalize().negate():I&&t.copy(I).normalize(),s||(s=w,s.tether(g),d=Math.sqrt(Ye(_.body,.42,1.55)),x=Math.min(m,Math.max(_.radius*1.5,Math.min(2.25*d,m*(.17+.2*Math.max(0,t.y))))),c=m),l+=E,r!=null){let U=D>0?Ye((m-D)/E,-25,25):0,F=a>0?-Ye((m-1.06)*3.9,0,9.2):11.6,B=Ye((F-U)*6.4,-45,51);return c=m,h=0,u+=(Math.min(1,Math.abs(B)/31)-u)*(1-Math.exp(-E*24)),i.copy(t).multiplyScalar(B*E)}if(a<0)c=m,h=0;else{let U=Math.min(7.8*d*p,Math.sqrt(44*d*Math.max(0,c-x))),F=f;f+=Ye(U-f,-22*d*E,38*d*E*p),c=Math.max(x,c-(f+F)*.5*E,m-.13*d),h=Math.max(0,c-m)}return null}function b(E,M){let _=M.dot(t),w;if(a<0){let D=8.648*(Math.exp(-(l-E)/.092)-Math.exp(-l/.092)),U=Ye(28-m*3,8,21);w=-Math.max(0,Math.min(_+11.2*d,(E*U+D)*d))}else{let D=Math.max(0,M.lengthSq()-_*_),U=Math.sqrt(Math.max(0,c*c-D*E*E)),F=(m-U)/E,B=E*(69*d+Math.min(75,D/Math.max(.4,c))),Y=Math.sqrt(Math.max(0,196*d*d-D)),k=Math.min(9*d*p,Y,Math.max(_,0)+B);w=Ye(F-_,0,Math.max(0,k-_))}M.addScaledVector(t,w);let I=Ye(Math.abs(w)/(25*E),0,1);u+=(I-u)*(1-Math.exp(-E*22))}return{start:S,step:A,release:T,cancel:v,point:n,normal:e,get active(){return o},get target(){return r},get polarity(){return a},get age(){return l},get length(){return c},get tension(){return u},get slack(){return h}}}var is=[{name:"\u041F\u043E\u0440\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u0443\u0448\u043A\u0430",mods:[{title:"\u0423\u0441\u043A\u043E\u0440\u0438\u0442\u0435\u043B\u044C",info:"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0431\u0440\u043E\u0441\u043A\u0430 +40%",icon:"fast",throwSpeed:21},{title:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0437\u0430\u0445\u0432\u0430\u0442",info:"\u0414\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0437\u0430\u0445\u0432\u0430\u0442\u0430 +50%",icon:"range",reach:9.9},{title:"\u0421\u0435\u0440\u0432\u043E\u043F\u0440\u0438\u0432\u043E\u0434",info:"\u0412\u0440\u0435\u043C\u044F \u0437\u0430\u0445\u0432\u0430\u0442\u0430 \u221240%",icon:"servo",pullTime:.6}],skins:[{title:"\u041A\u0440\u0430\u0441\u043D\u0430\u044F \u044D\u043C\u0430\u043B\u044C",colors:[14623514,8656915,14785605,16769709]},{title:"\u0410\u0440\u043A\u0442\u0438\u043A\u0430",colors:[15265781,6520989,3305957,1651545]},{title:"\u041E\u0431\u0441\u0438\u0434\u0438\u0430\u043D",colors:[2631219,1052442,16034885,16375183]}]},{name:"\u0413\u0440\u0430\u0432\u0438\u0442\u043E\u043D\u043E\u043C\u0435\u0442\u0440",mods:[{title:"\u041B\u0435\u0431\u0451\u0434\u043A\u0430",info:"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u043D\u0430\u043C\u043E\u0442\u043A\u0438 +35%",icon:"spool",winch:1.35},{title:"\u041A\u0430\u0442\u0430\u043F\u0443\u043B\u044C\u0442\u0430",info:"\u0418\u043C\u043F\u0443\u043B\u044C\u0441 \u043F\u0440\u0438 \u043E\u0442\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0438 \xD72",icon:"burst",kick:2},{title:"\u0418\u043D\u0434\u0443\u043A\u0442\u043E\u0440",info:"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u043A\u0443\u0431\u0430 \u0432 \u043F\u043E\u043B\u0435 +40%",icon:"force",cube:1.4}],skins:[{title:"\u0413\u0440\u0430\u0444\u0438\u0442",colors:[2109502,1382691,11256005,1474691]},{title:"\u0410\u043C\u0435\u0442\u0438\u0441\u0442",colors:[7617490,3479672,15582975,16737214]},{title:"\u041C\u0430\u043B\u0430\u0445\u0438\u0442",colors:[1212259,869180,15248734,16508844]}]}],um=n=>"#"+n.toString(16).padStart(6,"0");function hm(n){return is.map(({mods:e,skins:t},i)=>{let{mod:s,skin:r}=n?.[i]||{};return{mod:Number.isInteger(s)&&e[s-1]?s:0,skin:Number.isInteger(r)&&t[r]?r:0}})}var z_={};function fm(n,e){return is[e].mods[n[e].mod-1]||z_}var k_={fast:"M3 8h7L7 4 M1 12h12M3 16h7l-3 4M13 4l8 8-8 8",range:"M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M12 7v10M7 12h10",servo:"M3 7l4 4M5 15a8 8 0 1 0 3-9M11 2h5m-3 0v3m0 8 4-4M1 12h6m-4 5h4",spool:"M6 6h12v12H6zM3 4v16m18-16v16M9 6l-2 9m6-9-3 12m7-12-3 12",burst:"M14 2 4 14h7l-1 8 10-13h-7z",force:"M2 6l4 4m12 4 4 4M2 18l4-4m12-4 4-4M12 5l5 3v8l-5 3-5-3V8zm-5 3 5 3 5-3m-5 3v8"},ha=(n,e)=>[n*Math.cos(e*Math.PI/180),n*Math.sin(e*Math.PI/180)],io=(n,e)=>ha(n,e).map(t=>t.toFixed(2)).join(" ");function V_(n){let[e,t,i,s]=n.map(um);return'<svg viewBox="0 0 32 32" class="swatch"><path fill="'+e+'" d="M16 1 29 8.5V23.5L16 31 3 23.5V8.5Z"/><path fill="'+t+'" d="M16 16 29 8.5V23.5L16 31Z"/><path fill="'+i+'" d="M3 8.5 16 1 29 8.5 16 16Z"/><path fill="'+s+'" d="m3 14 13 7.5v3L3 17Z"/><path stroke="#ffffffaa" stroke-width=".9" d="M16 1 29 8.5V23.5L16 31 3 23.5V8.5Z"/></svg>'}var $n=[],dm="",pm="";for(let[n,e]of is.entries())for(let t of["mod","skin"]){let i=t==="mod"?e.mods:e.skins;for(let[s,r]of i.entries()){let o=t==="mod"?s+1:s,a=(t==="mod"?-1:1)*(21.5+s*27),l=n?a:180-a,c=l-12.75,h=l+12.75,[u,f]=ha(118,l),d=n?"mag-side":"gate-side",m=t==="mod"?'<svg viewBox="0 0 24 24"><path d="'+k_[r.icon]+'"/></svg>':V_(r.colors);$n.push({tool:n,kind:t,index:o,angle:l,part:r}),dm+='<g class="socket '+d+'"><path d="M'+io(141,c)+" A141 141 0 0 1 "+io(141,h)+" L"+io(94,h)+" A94 94 0 0 0 "+io(94,c)+'Z"/><path class="edge" d="M'+io(141,c)+" A141 141 0 0 1 "+io(141,h)+'"/><path class="check" transform="rotate('+l+')" d="M138 -4 134 0 138 4 142 0Z"/></g>',pm+='<button class="part '+d+'" data-kind="'+t+'" data-index="'+o+'" data-tool="'+n+'" type="button" tabindex="-1" aria-label="'+e.name+" \xB7 "+(t==="mod"?"\u0423\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u0435":"\u0421\u043A\u0438\u043D")+" \xB7 "+r.title+'" style="left:'+(50+u/3.1)+"%;top:"+(50+f/3.1)+'%">'+m+"</button>"}}function H_(n,e,t=0){let i=Math.hypot(n,e);if(i<29)return{tool:t,slot:-1};Math.abs(n)>1&&(t=+(n>0));let s=Math.atan2(Math.abs(e),Math.abs(n))*180/Math.PI;return i<94||s<8?{tool:t,slot:-1}:{tool:t,slot:t*6+(e>0?3:0)+Math.min(2,Math.floor((s-8)/27))}}function mm(n){let e=document.createElement("div");e.className="selector",e.hidden=!0,e.innerHTML=`
    <div class="wheel" role="group" aria-label="\u041E\u0440\u0443\u0436\u0438\u0435, \u0443\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u044F \u0438 \u0441\u043A\u0438\u043D\u044B">
      <svg viewBox="-155 -155 310 310" class="disc" aria-hidden="true">
        <circle r="148" class="ticks" pathLength="192"/>
        <circle r="145" class="rim"/>
        ${dm}
        <g transform="scale(.645)">
        <g class="arc portal-sector">
          <path d="M-4-135a135 135 0 0 0 0 270L-4 54a54 54 0 0 1 0-108Z"/>
          <path class="lit" d="M-4-135a135 135 0 0 0 0 270"/>
        </g>
        <g class="arc gravity-sector" transform="rotate(180)">
          <path d="M-4-135a135 135 0 0 0 0 270L-4 54a54 54 0 0 1 0-108Z"/>
          <path class="lit" d="M-4-135a135 135 0 0 0 0 270"/>
        </g>
        <circle class="hub" r="48"/>
        <g class="needle"><path d="M38 -5 44 0 38 5Z"/></g>
        </g>
        <path class="flank" d="M-106 -5l-6 5 6 5m212-10 6 5-6 5"/>
      </svg>
      ${pm}
      <button class="sector portal-sector" type="button" aria-label="\u041F\u043E\u0440\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u0443\u0448\u043A\u0430" tabindex="-1">
        <svg viewBox="0 0 90 58"><path fill="currentColor" stroke="none" fill-rule="evenodd"
          d="M4 14h8V9h24l5-5h21l5 5h12l7 8v14l-6 6H64l-3 5 5 10H52l-6-15H32l-4 10H16l6-16H12v-4H4ZM44 13v5h23v-5Zm4 9v5h19v-5ZM9 18v5h4v-5Z"/>
          <path d="M17 16v8m6-8v8m6-8v8" class="vents"/></svg>
        <small>01</small>
      </button>
      <button class="sector gravity-sector" type="button" aria-label="\u0413\u0440\u0430\u0432\u0438\u0442\u043E\u043D\u043E\u043C\u0435\u0442\u0440" tabindex="-1">
        <svg viewBox="0 0 90 58"><path fill="currentColor" stroke="none" fill-rule="evenodd"
          d="M3 6h29l7 6h30l9 7v3h9v8h-9v5l-8 5H60l3 12H49l-6-12h-7l-5 6H3v-9h24l7-9v-5l-7-8H3Zm45 13v5h19v-5Zm0 9v5h12v-5Z"/>
          <path d="M10 22h12m-15 5h18m-15 5h12"/></svg>
        <small>02</small>
      </button>
      <div class="tool-state" aria-hidden="true">
        <div class="portal-pair"><b>\xD76</b><b>\xF76</b></div>
        <div class="magnet-pair">
          <svg viewBox="0 0 40 24"><path d="M2 12H15M10 6l6 6-6 6M38 12H25m5-6-6 6 6 6"/></svg>
          <svg viewBox="0 0 40 24"><path d="M16 12H3m6-6-6 6 6 6M24 12H37m-6-6 6 6-6 6"/></svg>
        </div>
      </div>
      <div class="band mods">\u0423\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u044F</div><div class="band skins">\u0421\u043A\u0438\u043D\u044B</div>
      <div class="selector-cursor"></div>
    </div>
    <div class="weapon-label" aria-live="polite"><strong></strong><span></span></div>`;let t=e.querySelector(".wheel"),i=e.querySelector(".needle"),s=[...e.querySelectorAll(".sector")],r=[...e.querySelectorAll(".part")],o=[...e.querySelectorAll(".socket")],a=e.querySelector(".selector-cursor"),l=e.querySelector("strong"),c=e.querySelector(".weapon-label span"),h=0,u=0,f=0,d=-1,m="",x,g=null,p=_=>x[$n[_].tool][$n[_].kind]===$n[_].index;function y(_,w=-1){f=_,d=w,e.dataset.selected=String(_);let I=$n[w],D=is[_];e.dataset.kind=I?.kind||"gun";for(let U=0;U<2;U++)s[U].setAttribute("aria-pressed",String(U===_));for(let U=0;U<$n.length;U++){let F=p(U);o[U].classList.toggle("installed",F),o[U].classList.toggle("target",U===w),r[U].setAttribute("aria-pressed",String(F)),r[U].classList.toggle("target",U===w)}if(I)l.textContent=I.part.title,c.textContent=I.kind==="mod"?(p(w)?"\u2713  ":"")+I.part.info:(p(w)?"\u2713  ":"")+"\u0421\u043A\u0438\u043D  \xB7  "+D.name;else{l.textContent=D.name;let{mod:U,skin:F}=x[_];c.textContent=(D.mods[U-1]?.title||"\u0411\u0435\u0437 \u043C\u043E\u0434\u0443\u043B\u044F")+"  \xB7  "+D.skins[F].title}}function S(_,w){i.setAttribute("transform","rotate("+_+")"),a.hidden=w<25||m==="tap";let[I,D]=ha(w>94?149:Math.min(86,w),_);a.style.left=50+I/3.1+"%",a.style.top=50+D/3.1+"%"}function v(_,w,I=!1){if(!m)return;h=(I?0:h)+_,u=(I?0:u)+w;let D=Math.max(1,Math.hypot(h,u)/146);h/=D,u/=D;let U=Math.hypot(h,u);if(m==="pad"&&d>=0&&U<94){let[B,Y]=ha(1,$n[d].angle);if(U<32||h*B+u*Y>U*.93)return}let F=H_(h,u,f);(F.tool!==f||F.slot!==d)&&y(F.tool,F.slot),S(U>15?Math.atan2(u,h)*180/Math.PI:f?0:180,U)}function T(_,w){if(!m||!_)return;let I=f*6+(w==="skin"?3:0),D=w?3:6,U=d>=I&&d<I+D?(d-I+_+D)%D:_>0?0:D-1;v(...ha(120,$n[I+U].angle),!0)}function A(_){_==="Enter"&&b(),(_==="ArrowLeft"||_==="ArrowRight")&&v(_==="ArrowLeft"?-63:63,0,!0),(_==="ArrowUp"||_==="ArrowDown")&&T(1,_==="ArrowUp"?"mod":"skin")}function b(_=!0){m&&(e.hidden=!0,e.parentElement?.classList.remove("picking"),m="",g=null,_&&n(f===1,$n[d]))}function E(_,w,I,D,U){x=U,e.querySelectorAll(".portal-pair b").forEach((F,B)=>F.classList.toggle("on",!!D[B]?.placed)),_.appendChild(e),_.classList.add("picking"),m=w,e.dataset.source=w,e.hidden=!1,y(Number(I)),v(0,0,!0)}function M(_){let w=t.getBoundingClientRect(),I=(_.clientX-w.left)*310/w.width-155,D=(_.clientY-w.top)*310/w.height-155;return{dx:I,dy:D,r:Math.hypot(I,D)}}return e.addEventListener("pointerdown",_=>{if(m!=="tap"||_.button!==0||g!==null)return;let{dx:w,dy:I,r:D}=M(_);if(D>153||D<29){b(!1);return}g=_.pointerId,e.setPointerCapture(g),v(w,I,!0)}),e.addEventListener("pointermove",_=>{if(m!=="tap"||_.pointerId!==g&&_.pointerType!=="mouse")return;let{dx:w,dy:I,r:D}=M(_);D<155&&D>28&&v(w,I,!0)}),e.addEventListener("pointerup",_=>{if(_.pointerId!==g||m!=="tap")return;g=null;let{dx:w,dy:I,r:D}=M(_);if(D>155||D<29){b(!1);return}if(v(w,I,!0),d<0){b();return}n(f===1,$n[d]),y(f,d)}),e.addEventListener("lostpointercapture",_=>{_.pointerId===g&&(g=null)}),e.addEventListener("click",_=>{if(!m||_.detail||_.pointerType)return;let w=_.target.closest("button");if(s.includes(w))y(s.indexOf(w)),b();else if(r.includes(w)){let I=r.indexOf(w);y($n[I].tool,I),b()}}),{open:E,point:v,key:A,cycle:T,close:b,get source(){return m},get active(){return!!m},get magnetic(){return!!f},get preview(){return m?$n[d]?.kind==="skin"?$n[d].index:x[f].skin:null}}}var kh=2.4,zh=.3,gm=n=>n*n*(3-2*n);function Fl(n,{instantWalk:e=!1}={}){let t=ue(),i=!0,s=null,r=null,o=null,a=null,l=0,c=1,h="",u=0,f=0,d=0;function m(){c=1,h="",f=u=d=0}let x=!1,g=0,p=0,y=!1,S=0,v=0,T=-1,A=0,b=!1;function E(){T<0&&(T=0)}function M(){T=-1,v=A=0,b=!1}function _(ie,ee=!1,Z=0){let V=T>=0&&Math.max(T,Z)<zh-1e-8;return M(),V&&F(ie,ee)}function w(){p=0,T>=0&&y&&S<=0&&M(),v||(y=!1,S=0)}function I(){m(),a?.cancel(),a=null,l=0,i=!0,t.setScalar(0),s=r=o=null,x=!1,g=0,M(),w()}function D(ie){t.add(ie),t.y>0&&(i=!1),l=.52}function U(ie,ee){if(l<=0){let W=e&&i?1:1-Math.exp(-ie*(i?17:ee.lengthSq()?5.5:.6));t.x+=(ee.x-t.x)*W,t.z+=(ee.z-t.z)*W;return}let Z=Math.exp(-ie*(i?3.6:.12));t.x*=Z,t.z*=Z;let V=ee.lengthSq();if(V>1e-8){let W=Ye(1-t.dot(ee)/V,0,ie*5.8);t.x+=ee.x*W,t.z+=ee.z*W}l=Math.max(0,l-ie*(i?1:.18))}function F(ie,ee=!1){if(h){let V=-u;t[h]=V*ie.speed*1.24,h="",d=.29,l=.085,p=0}if(p>=2)return!1;c=ee&&!x?Math.min(3,c+1):1;let Z=p===1?.28*Ye(t.y,0,ie.jump):0;return t.y=ie.jump+Z,i=!1,p++,!0}function B(ie,ee){if(!ee||T<0||e){M();return}let Z=T;T+=ie;let V=Math.max(0,T-Math.max(zh,Z));V<1e-9||(y||(S=kh,y=!0),S=Math.max(0,S-V),S<1e-9&&(S=0),v=gm(Math.min(1,(T-zh)/.16,S/.22)),v>0&&i&&(b=!0,i=!1),(v>=1||S===0)&&(b=!1))}function Y(ie,ee){let Z=Math.sqrt(Math.max(.45,ee.body)),V=(b?0:-14*(1-v))+v*8*(2.85*Z-t.y);t.y=Math.max(-23,t.y+V*ie)}function k(ie,ee,Z){let V=-Math.sin(Z),W=-Math.cos(Z),ne=ee.speed*(1.6*c+.75),me=Math.max(0,ne-ie.x*V-ie.z*W)*v;ie.x+=V*me,ie.z+=W*me,ie.clampLength(0,ne)}function j(ie,ee,Z,V){if(d=Math.max(0,d-ie),!V||x){m();return}if(!ee.lengthSq()||r||a?.active||v>0||d>0){h="";return}let W=Z.radius,ne=["x","z"].find(oe=>Jt-W-Math.abs(n[oe])<.105&&Math.abs(ee[oe==="x"?"z":"x"])>ee.length()*.5&&Math.sign(n[oe])*ee[oe]>=-.01);if(!ne){h="",i&&(f=0);return}if(f>=1.45){h="";return}h||(u=Math.sign(n[ne]),t.y=Math.max(t.y,Z.jump*.55)),h=ne,f+=ie,i=!1,t.y=Math.max(-.6,t.y);let me=ne==="x"?"z":"x";ee[me]=Math.sign(ee[me])*ee.length(),ee[ne]=u*.95}function le(ie,ee,Z,V,W,ne,me=!1,oe=!1,he=0,Pe=ie){if(g!==Number(x)){let $=Ye(g+(x?1:-1)*ie/.19,0,1),L=Si(Z.step,gm($));(x||n.y-Z.eye+L.height<=Dh(n,Z))&&(g=$,n.y+=L.eye-Z.eye,Object.assign(Z,L))}V.includes(s)||(s=null),o=null,r&&(!V.includes(r)||!ci(r,Z))&&(r.face===Rn&&(n.y=dt+Z.eye),r=null);let N=n.clone(),$e=n.y-Z.eye,Ce=Z.radius;if(s){let $=n.clone().sub(s.center),L=s.face.n;($.dot(L)-Math.max(0,L.y)*Z.eye>.004||Math.abs($.dot(s.face.right))>St(s)||Math.abs($.dot(s.face.up))>St(s)+Z.eye)&&(s=null)}let Le=a?.active;if(Le&&(l=.52),B(Pe,oe),!e){if(me&&!x){let $=i||h||c>1;ee=ee.clone().multiplyScalar($?1.6*c:1),!i&&v>0&&k(ee,Z,he)}j(ie,ee,Z,me)}U(ie,ee),A=me&&!x&&v>0?v*Ye((-Math.sin(he)*t.x-Math.cos(he)*t.z)/(2*Z.speed),0,1):0,Le&&(Y(ie,Z),a.constrain(ie,t),t.y>0&&(i=!1)),n.x+=t.x*ie,n.z+=t.z*ie;let De=n.x,pt=n.z;r||Uh(N,n,Z,t);let Me=Math.max(ws(n,Z),ne?.(n,0)||0),Ke=Dh(n,Z);if(!r&&W&&(W.mode==="float"||W.mode==="free"&&!W.flight)){let $=W.r+Ce,L=W.p.y+W.r,R=W.p.y-W.r,q=n.x-W.p.x,re=n.z-W.p.z;if(Math.max(Math.abs(q),Math.abs(re))<$)if($e>=L-.001)Me=Math.max(Me,L);else if($e+Z.height<R+.001)Ke=Math.min(Ke,R);else{let fe=Math.abs(q)>Math.abs(re)?"x":"z",se=Math.sign(N[fe]-W.p[fe])||Math.sign(n[fe]-W.p[fe])||1;n[fe]=W.p[fe]+se*$,t[fe]*se<0&&(t[fe]=0),Uh(N,n,Z,t),Me=Math.max(ws(n,Z),ne?.(n,0)||0)}}let wt=kp(V,n,Me,s);if(wt>=0&&!ci(V[wt],Z)&&($e<=Me+.001&&t.y<=0&&(o=V[wt]),wt=-1),wt>=0&&t.y<=0&&$e<=Me+1e-5&&(r=V[wt]),(!i||wt>=0||r||$e>Me+1e-6)&&(h?t.y=Math.max(-.6,t.y-4.7*ie):Le||Y(ie,Z),n.y+=t.y*ie),!r&&n.y-Z.eye+Z.height>Ke){if(Ke===es&&t.y>0){let $=V.findIndex(L=>L!==s&&L.face===Jn&&Math.max(Math.abs(n.x-L.center.x),Math.abs(n.z-L.center.z))<=St(L));if($>=0){if(ci(V[$],Z))return $;o=V[$]}}n.y=Ke-Z.height+Z.eye,t.y=Math.min(0,t.y)}if(r&&t.y>0&&n.y-Z.eye>=r.center.y&&(r=null),!r&&wt>=0&&t.y<=0&&n.y-Z.eye<=Me&&(r=V[wt]),r){let $=r,L=St($)-1e-4;for(let R of["x","z"]){let q=n[R]-$.center[R];Math.abs(q)>L&&(n[R]=$.center[R]+Math.sign(q)*L,q*t[R]>0&&(t[R]=0))}if(i=!1,n.y-$.center.y<=Math.min(Z.near*1.35,Z.eye*.32))return V.indexOf($)}else{let $=n.x!==De||n.z!==pt,L=am(N,$?ue(De,n.y,pt):n,V,Z,s,!0);if(L?.fits)return L.index;if(L&&(o=V[L.index],o.face.air)){let R=o.face.n,q=t.dot(R);n.addScaledVector(R,-q*ie*(1-L.time)-Math.sign(q)*1e-5),t.addScaledVector(R,-q)}i=n.y<=Me+Z.eye+1e-7&&t.y<=0,i&&(n.y=Me+Z.eye,t.y=0,w(),h=""),n.y>ai-.002&&(n.y=ai-.002,t.y=Math.min(t.y,0))}for(let $ of["x","z"]){let L=Ye(n[$],Ce-Jt,Jt-Ce);(l>0||A>0)&&L!==n[$]&&(t[$]=0),n[$]=L}return-1}function ae(ie,ee,Z,V,W,ne){h="",f=0,d=.14,a?.cancel(),a=null;let me=rr(ie,ee,ie.face.air&&t.dot(ie.face.n)>0),oe=cm(ee,Z),he=ne?zp(me,V,W):oe,Pe=ee.face.n;if(t.copy(me.vector(t)),e&&(l=Math.max(l,.27)),ne){let $e=me.point(n).sub(ee.center),Ce=St(ee)*.9995,{up:Le,right:De}=ee.face;n.copy(ee.center);for(let Me of[De,Le]){let Ke=Ye($e.dot(Me),-Ce,Ce);n.addScaledVector(Me,Ke)}ie.face===Rn&&!r&&n.copy(ee.center),Pe.y<-.99999?(n.y=ee.center.y-Ye($e.dot(Pe),.004,.25),ee.face===Jn&&(n.y-=Z.height-Z.eye)):Pe.y>.99999?n.y=ee.center.y+Z.eye+.001:ee.face.air?n.copy(oe.position):(n.addScaledVector(Pe,Z.radius+.01),i&&ee.center.y-St(ee)<.18&&(n.y=Z.eye));for(let Me of["x","z"])n[Me]=Ye(n[Me],Z.radius-Jt,Jt-Z.radius);let pt=ws(n,Z,!0);n.y=Ye(n.y,pt+Z.eye,ai-.002)}else n.copy(oe.position);return i=Math.abs(t.y)<1e-8&&n.y<=Z.eye+ws(n,Z)+1e-6,i&&(t.y=0,w()),r=o=null,s=ee,he}function we(ie,ee,Z,V,W,ne=!0){let me=ie[ee],oe=ie[ee^1];if(!me||!oe||!ci(me,Z))return null;let he=Si(om(Z.step,ee&1),Z.crouch),Pe=ae(me,oe,he,V,W,ne);return{player:he,pose:Pe}}return{velocity:t,step:le,reset:I,transfer:ae,cross:we,jump:F,beginJump:E,finishJump:_,releaseJump:M,impulse:D,get pressing(){return T>=0},tether(ie){a=ie},snapshot(ie){return{velocity:t.toArray(),supported:i,low:x,stance:g,jumps:p,jetUsed:y,remaining:S,thrust:v,drive:A,glide:l,gear:c,wallTime:f,exit:ie.indexOf(s),fallingIn:ie.indexOf(r)}},restore(ie,ee){a?.cancel(),a=null,l=ie.glide||0,m(),c=[1,2,3].includes(ie.gear)?ie.gear:1,f=ie.wallTime||0,{supported:i,low:x,stance:g,jumps:p,jetUsed:y,remaining:S}=ie,M(),t.fromArray(ie.velocity),s=ee[ie.exit]||null,r=ee[ie.fallingIn]||null,o=null},toggleCrouch(){x=!x},get crouched(){return x},get jumps(){return p},get jetRemaining(){return S},get thrust(){return v},get drive(){return A},get jetUsed(){return y},get grounded(){return i},get multiplier(){return c},get wall(){return h},get wallSide(){return u},get blocked(){return o},get falling(){return!!r},get speed(){return Math.hypot(t.x,t.z)},stopWalking(){t.x=t.z=0}}}var Cs=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),xm=(n,e,t,i=t)=>({l:n-t,r:n+t,b:e-i,t:e+i}),Nl=(n,e)=>n.x>e.l+1e-7&&n.x<e.r-1e-7&&n.z>e.b+1e-7&&n.z<e.t-1e-7,Vh=new WeakMap;function vm(n,e,t){let i=0,s=1;for(let[r,o,a]of[["x",t.l+1e-7,t.r-1e-7],["z",t.b+1e-7,t.t-1e-7]]){let l=e[r]-n[r];if(Math.abs(l)<1e-9){if(n[r]<=o||n[r]>=a)return!1;continue}let c=(o-n[r])/l,h=(a-n[r])/l;if(i=Math.max(i,Math.min(c,h)),s=Math.min(s,Math.max(c,h)),s<=i)return!1}return!0}function Hh(n,e){if(!e||!e.face.air&&e.face.id!==4&&e.face.id!==6)return;let t=n.avoided??(n.avoided=[]);t.some(i=>i.distanceToSquared(e.center)<1e-4)||(t.push(e.center.clone()),Vh.delete(n))}function G_(n,e,t){let i=Jt-e.radius-.025,r=[xm(0,0,tn+e.radius+.025)],o=[];n.avoided&&(n.avoided=n.avoided.filter(p=>t.some(y=>p.distanceToSquared(y.center)<1e-4)));for(let p of t){if(!n.avoided?.some(v=>v.distanceToSquared(p.center)<1e-4))continue;let y=v=>St(p)*(Math.abs(p.face.right[v])+Math.abs(p.face.up[v]))+.21,S=xm(p.center.x,p.center.z,y("x"),y("z"));r.push(S),p.face.id===4&&o.push(S)}let a=p=>Math.max(Math.abs(p.x),Math.abs(p.z))<=i&&!r.some(y=>Nl(p,y)),l=(p,y)=>!r.some(S=>vm(p,y,S)),c=[];for(let p of r)for(let y of[p.l,p.r])for(let S of[p.b,p.t]){let v=ue(y,0,S);a(v)&&c.push(v)}let h=c.map(p=>c.map(y=>l(p,y)?Cs(p,y):1/0));function u(p){let y=c.slice();for(let S of r){let v=Ye(p.x,S.l,S.r),T=Ye(p.z,S.b,S.t);for(let A of[ue(v,0,S.b),ue(v,0,S.t),ue(S.l,0,T),ue(S.r,0,T)])a(A)&&y.push(A)}return y}function f(p,y){if(a(y)&&l(p,y))return[y];let S=a(y)?[y]:u(y),v=[...c,...S],T=v.length,A=v.map(I=>l(p,I)?Cs(p,I):1/0),b=new Set,E=Array(T).fill(-1);for(let I=0;I<T;I++){let D=-1;for(let U=0;U<T;U++)!b.has(U)&&A[U]<1/0&&(D<0||A[U]<A[D])&&(D=U);if(D<0)break;if(b.add(D),!(D>=c.length))for(let U=0;U<T;U++){if(b.has(U))continue;let F=U<c.length?h[D][U]:l(v[D],v[U])?Cs(v[D],v[U]):1/0;A[D]+F<A[U]&&(A[U]=A[D]+F,E[U]=D)}}let M=1/0,_=-1;for(let I=c.length;I<T;I++){let D=A[I]+Cs(y,v[I])*3;D<M&&(M=D,_=I)}if(_<0)return[];let w=[];for(;_>=0;)w.unshift(v[_]),_=E[_];return w}function d(p){let y=u(p).filter(T=>r.every(A=>Nl(p,A)||!vm(p,T,A))),S=null,v=1/0;for(let T of y){let A=Cs(p,T);A<v&&(v=A,S=T)}return S}let m=null,x=[];function g(p,y){if(r.some(v=>Nl(p,v)))return m=null,{point:d(p)||y,arrived:!1};for((!m||Cs(m,y)>.001||!x.length||!l(p,x[0]))&&(m=y,x=f(p,y));x.length>1&&Cs(p,x[0])<1e-5;)x.shift();let S=x[0]||y;return{point:S,arrived:x.length===1&&Cs(p,S)<.027}}return{step:n.step,gates:t.slice(),safe:a,seek:g,escape:d,overHole:p=>o.some(y=>Nl(p,y)),detouring:r.length>1}}function ym(n,e,t){let i=Vh.get(n);return(!i||i.step!==n.step||i.gates.length!==t.length||t.some((s,r)=>i.gates[r]!==s))&&(i=G_(n,e,t),Vh.set(n,i)),i}function Gh(n,e,t){let i=ue(-e.z,0,e.x).normalize(),s=n.clone().addScaledVector(e,1.28).addScaledVector(i,-.32);return s.y=Math.max(.61,s.y-.26),Li(s,t)&&(s.y=Math.max(s.y,dt+t+.015)),ts(s,t)}function _m(n,e,t,i,s,r=()=>!0,o=0){let a=n.gates[1],l=a.center.equals(e);if(l&&!t.includes(a))return null;let c=l?null:Object.assign(()=>e.y,{height:e.y}),h=null;function u(m){if(Math.max(Math.abs(m.x),Math.abs(m.z))>Jt-i.radius||Li(m,i.radius))return null;let x=m.clone().setY(i.eye),g=e.clone().sub(x).normalize(),p=n.ball.r,y={p:Gh(x,g,p),v:ue(),r:p},S=!l&&x.y<=e.y?y.p:x;no(y,S,e.clone().sub(S).normalize(),t,c);let v=y.aim;if((l?t[bi(v,t)]!==a:v.face!==$t[4]||v.center.distanceToSquared(e)>1e-8)||!r(m))return null;let T={spot:m,target:e};return h??(h=T),o>0?(o--,null):T}let f=u(s);if(f)return f;let d=Math.atan2(s.z-e.z,s.x-e.x);for(let m of l?[3.8,2,5.5]:[2,3.5])for(let x of[1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7,8,0]){let g=d+x*Math.PI/8,p=ue(e.x+m*Math.cos(g),0,e.z+m*Math.sin(g));if(p.distanceToSquared(s)<.04)continue;let y=u(p);if(y)return y}return h}var pa=4,nn=ue(-2.83,.18,.18),Xh=.86,Kn=Object.assign((n,e=0)=>Math.max(Math.abs(n.x-nn.x),Math.abs(n.z-nn.z))<=Xh?nn.y:0,{height:nn.y});function Bl(n){return n.exponent===-1&&n.mode==="free"&&!n.flight&&Kn(n.p)>0&&Math.abs(n.p.y-n.r-nn.y)<.012&&n.v.lengthSq()<.04}function ma(n){let e=Math.floor(n*10);return String(Math.floor(e/600)).padStart(2,"0")+":"+String(Math.floor(e/10)%60).padStart(2,"0")+","+e%10}var fa=[ue(8,1.85,-3.72),ue(8,1.85,3.62),ue(8,1.85,0),ue(8,1.85,-6.25),ue(8,1.85,6.25)],wm=(n,e)=>Math.atan2(Math.sin(e-n),Math.cos(e-n)),Mm=(n,e,t)=>n+Ye(wm(n,e),-t*2.65,t*2.65),Ui=[ue(4.55,0,2.84),ue(2.38,0,-.43),ue(4.05,0,3.6),ue(4.05,0,-3.42),ue(-2.83,0,-3.42),ue(-2.83,0,-1.78)],W_=Array.from({length:9},(n,e)=>Si(e-4)),bm=new WeakMap;function X_(n,e,t,i,s,r){let o=n.misses||0,a=bm.get(n);if(!a||a.nav!==s||a.target!==e||a.retry!==o||a.r!==n.ball.r){let l=_m(n,e,t,i,r,s.safe,o);a={nav:s,target:e,retry:o,r:n.ball.r,shot:l},bm.set(n,a)}return a.shot}var Wh=new WeakMap;function so(n){if(!Wh.has(n)){let e=Si(n.step??0);n.body=e.body,n.step=e.step,Wh.set(n,Fl(n.eye,{instantWalk:!0}))}return Wh.get(n)}var Ol=1.7;function da(n,e,t=Ol,i=!0){return{face:n,center:e.clone().setY(t+.15),size:t,placed:i}}function Tm(){let n=Pl({exponent:0,type:0});return n.p.set(1.03,n.p.y,-.68),{eye:ue(2.54,1.94,-.38),yaw:2.53,pitch:-.18,side:1,phase:0,speed:0,step:0,body:1,elapsed:0,shot:0,beaming:!1,dir:ue(),goal:null,ball:n,settle:0,gates:fa.slice(0,2).map(e=>da($t[3],e,Ol,!1))}}function Em(n,e){return n.step==null&&(n.gates=n.gates.map(t=>{let i=da(t.face,t.center,Ol,t.placed);return![...e,...n.gates].some(r=>r!==t&&r.placed&&Ts(r,i))&&t.size===1.43?i:da(t.face,t.center,t.size,t.placed)}),n.goal=null),so(n)}function Am(n,e){for(let t of n.gates)t.placed&&e.some(i=>i.placed&&Ts(i,t))&&(t.placed=!1)}function Sm(n,e,t){let i=n.gates[1-e],s=[...t,i].filter(a=>a.placed),r=(e+(e?n.newInlet||0:n.newOutlet||0))%fa.length,o=fa.slice(r).concat(fa.slice(0,r));for(let a of[Ol,1.44,1.12,.8])for(let l of o){let c=da($t[3],l,a);if(!s.some(h=>Ts(c,h)))return c}for(let a of[1,0])for(let l of[5.7,3.15,.95]){let c=da($t[a],ue(l,0,$t[a].p.z),1.08);if(!s.some(h=>Ts(c,h)))return c}return null}function Cm(n,e,t,i,s,r){let{eye:o,ball:a,dir:l}=n,c=so(n),h=W_[n.step+4],u=ue(),f=ym(n,h,s);n.tactic="",n.elapsed+=e,n.shot=Math.max(0,n.shot-e),n.speed=0,n.beaming=!1;function d(b){n.phase=b,n.elapsed=0,n.goal=null}function m(b){let E=n.gates[b],M=fa.findIndex(w=>w.x===E.center.x&&w.z===E.center.z),_=b?"newInlet":"newOutlet";n[_]=M<0?(n[_]||0)+1:M+1-b,E.placed=!1,n.misses=0,r("relink")}function x(){l.set(-Math.sin(n.yaw)*Math.cos(n.pitch),Math.sin(n.pitch),-Math.cos(n.yaw)*Math.cos(n.pitch))}function g(b){let E=b.clone().sub(o),M=Math.atan2(-E.x,-E.z),_=Math.atan2(E.y,Math.hypot(E.x,E.z));return n.yaw=Mm(n.yaw,M,e),n.pitch=Mm(n.pitch,_,e),x(),Math.abs(wm(n.yaw,M))+.5*Math.abs(n.pitch-_)<.009}function p(b,E){if(!c.grounded)return!1;let{point:M,arrived:_}=f.seek(o,b);if(_)return!0;f.detouring&&(M!==b||t-n.crossTime<3)&&(n.tactic="\u041E\u0431\u0445\u043E\u0434\u0438\u0442 \u043F\u043E\u0440\u0442\u0430\u043B");let w=Math.hypot(M.x-o.x,M.z-o.z);g(M.clone().setY(o.y-.06));let I=Math.min(E*h.speed/3.92,w/e);return w>0&&u.subVectors(M,o).setY(0).multiplyScalar(I/w),!1}function y(b){if(a.mode==="pass"||a.flight)return;let E=g(a.p);n.elapsed>.53&&E&&(n.beaming=!0,n.phase===9&&b===5&&(n.misses=(n.misses||0)+1),b===10&&n.phase===9&&n.fromReduction&&(n.misses=0),b===5&&n.intercepted&&m(0),n.intercepted=!1,n.fromReduction=!1,a.mode="held",a.v.setScalar(0),a.flight=0,a.aim=null,r("grab"),d(b))}function S(b,E,M){if(!g(b)||n.elapsed<M)return;let _=b===nn&&o.y<=b.y?a.p:o,w=_===o?l:b.clone().sub(_).normalize();no(a,_,w,s,Kn),r("throw"),d(E)}function v(b,E,M){let _=X_(n,b,s,h,f,E);return _?(_.spot!==E&&(n.tactic="\u041C\u0435\u043D\u044F\u0435\u0442 \u0443\u0433\u043E\u043B \u0431\u0440\u043E\u0441\u043A\u0430"),p(_.spot,M)):(b===nn?(n.tactic="\u041F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u043A \u0446\u0435\u043B\u0438",p(nn,1.83)&&Kn(o)&&(a.p.copy(nn),a.p.y+=a.r,a.v.setScalar(0),a.mode="free",a.flight=0,a.aim=null,d(13))):(m(1),d(6)),!1)}switch(n.phase){case 0:n.elapsed>.8&&p(Ui[0],1.6)&&d(1);break;case 1:case 2:{if(!p(Ui[0],1.6))break;let b=n.phase-1;if((!n.goal||i.some(E=>E.placed&&Ts(E,n.goal)))&&(n.goal=Sm(n,b,i)),!n.goal)break;n.side=b,g(n.goal.center)&&n.elapsed>1.44&&(n.gates[b]=n.goal,n.shot=.27,r("place",b),d(b?3:2));break}case 3:p(Ui[1],1.71)&&d(4);break;case 4:p(Ui[1],1.71)&&y(5);break;case 5:case 6:{let b=n.gates.findIndex(E=>!E.placed);if(b<0){let E=n.gates[1].center;v(E,Ui[2],1.67)&&(n.phase===5?d(6):(n.side=1,S(E,7,1.18)))}else{if(n.tactic=b?"\u041C\u0435\u043D\u044F\u0435\u0442 \u0432\u0445\u043E\u0434":"\u041C\u0435\u043D\u044F\u0435\u0442 \u0432\u044B\u0445\u043E\u0434",!p(Ui[2],1.67))break;n.side=b;let E=Sm(n,b,i);E&&g(E.center)&&n.elapsed>.7&&(n.gates[b]=E,n.shot=.27,r("place",b),n.elapsed=0)}break}case 7:g(a.p),a.mode==="free"&&!a.flight&&n.elapsed>.55&&(n.fromReduction=a.exponent===-1,n.fromReduction||(n.misses=(n.misses||0)+1),d(a.exponent===-1?8:4));break;case 8:p(Ui[3],2.18)&&d(9);break;case 9:p(Ui[3],2.18)&&y(a.exponent===-1?10:5);break;case 10:p(Ui[4],1.94)&&d(11);break;case 11:case 12:v(nn,Ui[5],1.63)&&(n.phase===11?d(12):S(nn,13,1.26));break;case 13:g(a.p),!Bl(a)&&a.mode==="free"&&!a.flight&&n.elapsed>.75&&(n.misses=(n.misses||0)+1,d(9));break}if(f.overHole(o)&&!c.falling){let b=f.escape(o);if(b){let E=o.y-h.eye;(c.grounded||E<1.05&&c.velocity.y<0&&c.jumps<2)&&c.jump(h),u.subVectors(b,o).setY(0).setLength(h.speed*1.6),g(b.clone().setY(o.y)),n.tactic="\u0412\u044B\u0445\u043E\u0434\u0438\u0442 \u0438\u0437 \u043B\u043E\u0432\u0443\u0448\u043A\u0438"}}let T=c.step(e,u,h,s,null,Kn);if(c.blocked&&Hh(n,c.blocked),T>=0){x();let{player:b,pose:E}=c.cross(s,T,h,l,n.yaw);Hh(n,s[T]),n.step=b.step,n.body=b.body,n.yaw=E.yaw,n.pitch=E.pitch,x(),n.crossTime=t,r("cross",T)}n.speed=c.speed,n.grounded=c.grounded,n.vertical=c.velocity.y;let A=-Math.sin(n.yaw)*c.velocity.x-Math.cos(n.yaw)*c.velocity.z;if(n.drive=c.grounded?0:Math.min(.78,Math.max(0,A/h.speed-.9)),a.mode==="held"){let b=Gh(o,l,a.r);T>=0?a.p.copy(b):a.p.lerp(b,1-Math.exp(-e*11))}else a.mode==="float"?a.p.y=dt+a.r+.075+.014*Math.sin(t*1.88+1):Ll(a,s,e,(b,E)=>{b==="enter"&&a.exponent===-1&&n.phase>=7&&n.phase<=9&&i.includes(s[E])&&(n.intercepted=!0),r("object",b,E)},Kn);n.settle=Bl(a)?n.settle+e:0}function qh(n,e=ue()){return e.copy(n.eye).addScaledVector(zl,-(.73-.38*(n.crouch||0))*(n.body||1))}var zl=ue(0,1,0);function Rm(n,e,t,i=!1,s=[]){let r=to(n,e),o={point:r.center,normal:r.face.n,target:null,distance:r.distance};if(i&&e.y<0){let h=(Kn.height-n.y)/e.y;if(h>0&&h<o.distance){let u=n.clone().addScaledVector(e,h);Kn(u)>0&&Object.assign(o,{distance:h,point:u,normal:zl})}}let a=new Ai(n,e),l=new vn,c=ue();for(let[h,u]of t){let f=u.body||1,d=u.crouch||0,m=qh(u);for(let[x,g]of[[.02,.3],[.44,.39],[.83,.36],[1.22,.29],[1.66,.27]])if(l.center.copy(u.eye).addScaledVector(zl,-x*f*(1-.41*d)),l.radius=g*f,a.intersectSphere(l,c)){let p=c.distanceTo(n);p<o.distance&&Object.assign(o,{distance:p,point:m,normal:e.clone().negate(),target:h})}}for(let[h,u]of s){if(!u||u.mode==="held"||u.mode==="pass")continue;let f=new sn().setFromCenterAndSize(u.p,ue().setScalar(2*u.r));a.intersectBox(f,c)&&c.distanceTo(n)<o.distance&&Object.assign(o,{distance:c.distanceTo(n),point:u.p.clone(),normal:e.clone().negate(),target:h})}return o}function Im(n,e,t,i,s,r=1){if(n.mode==="held"||n.mode==="pass")return!1;n.mode="free",n.flight=0,n.aim=null;let o=n.p.clone().sub(e);if(i<0){let a=o.lengthSq()>1e-8?o.normalize():t.clone();n.v.addScaledVector(a,Math.min(55*s*r,Math.max(0,13*r-n.v.dot(a))))}else{let l=t.clone().multiplyScalar(Math.max(1.06,n.r*3.75)).sub(o).multiplyScalar(95*r*r).addScaledVector(n.v,-18*r);l.y+=10.6,n.v.addScaledVector(l.clampLength(0,85*r*r),s).clampLength(0,11*r)}return!0}function Yh(n){let e=new Ct;n.add(e),e.visible=!1;let t=26,i=6,s=[],r=new Ut(new Float32Array((t+1)*i*3),3),o=new Ut(new Float32Array(r.count*2),2);r.setUsage(lh);for(let M=0;M<=t;M++)for(let _=0;_<i;_++){let w=M*i+_,I=M*i+(_+1)%i;o.setXY(w,M/t,.6+.4*Math.cos(_/i*2*Math.PI)),M<t&&s.push(w,I,w+i,I,I+i,w+i)}let a=new Ot;a.setIndex(s),a.setAttribute("position",r),a.setAttribute("uv",o);let l=new qe,c={tint:{value:l},phase:{value:0},amount:{value:0},span:{value:0}},h=new Ne(a,new bt({uniforms:c,side:pn,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform vec3 tint;uniform float phase,amount,span;
      void main(){
        float t=p.x*span;
        float stripe=.5+.5*sin(t*45.);
        float pulse=pow(.5+.5*cos(t*5.+phase),6.);
        vec3 sheath=vec3(.011,.032,.044)+tint*(.26+.42*p.y+.18*stripe+.44*amount);
        gl_FragColor=vec4(mix(sheath,vec3(1.),pulse*.94),1.);
        #include <colorspace_fragment>
      }`}));h.frustumCulled=!1;let u=new Ne(new Qo(1,.075,5,24),new Zt({color:4259794})),f=new Ne(new jo(.5),new Zt({color:15532023}));u.add(f),e.add(h,u);let d=ue(),m=ue(),x=ue(),g=ue(),p=ue(),y=ue(),S=ue(),v=ue(),T=ue(),A=ue(0,0,1);function b(M,_,w,I,D,U){if(e.visible=!!M?.active,!e.visible)return;D&&U?(U.muzzle.getWorldPosition(d).project(U.camera),d.z=0,d.unproject(D).sub(D.position).normalize().multiplyScalar(Ye(_*.47,.006,.54)).add(D.position)):I.muzzle.getWorldPosition(d),T.copy(M.normal),M.target!=null&&T.subVectors(d,M.point).normalize(),m.copy(M.point).addScaledVector(T,M.target!=null?.19:.014);let F=m.distanceTo(d);if(F<.02){e.visible=!1;return}let B=M.polarity<0?0:Math.min(2.3,.58*Math.sqrt(2*F*M.slack+M.slack**2)+Math.min(.22,F*.034)*(1-M.tension)),Y=Ye(_,.06,1.26),k=.009*Y+.002;l.setHex(M.polarity>0?3210455:16729725),u.material.color.copy(l),u.position.copy(m),u.quaternion.setFromUnitVectors(A,T),u.scale.setScalar(Math.min(.18,Math.max(.038,F*.019))*(1+.12*Math.sin(w*16))*Math.sqrt(Y)),c.amount.value=M.tension,c.phase.value=w*16*M.polarity,c.span.value=F,x.subVectors(m,d),g.crossVectors(x,zl),g.lengthSq()<1e-5?g.set(1,0,0):g.normalize();for(let j=0;j<=t;j++){let le=j/t;y.lerpVectors(d,m,le),y.y=Math.max(k,y.y-4*le*(1-le)*B),S.copy(x),S.y-=4*(1-2*le)*B,p.crossVectors(S,g).normalize();for(let ae=0;ae<i;ae++){let we=ae*2*Math.PI/i;v.copy(y).addScaledVector(g,k*Math.cos(we)).addScaledVector(p,k*Math.sin(we)),r.setXYZ(j*i+ae,v.x,v.y,v.z)}}r.needsUpdate=!0}function E(){n.remove(e);for(let M of[u,h,f])M.material.dispose(),M.geometry.dispose()}return{group:e,update:b,dispose:E}}var Zh=new Map;function Dm(n){if(Zh.has(n))return Zh.get(n);let e=1403,t=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296-.5,i=128,s=new Uint8Array(i*i*4),r=s.slice(),o=Array.from({length:i},t);for(let c=0;c<i;c++)for(let h=0;h<i;h++){let u=4*(c*i+h),f=t(),d=o[c],m=n?.64*d+.36*f:f;s.fill(Math.round(127+m*102),u,u+3),s[u+3]=255,r.fill(Math.round(247+m*14),u,u+3),r[u+3]=255}function a(c){let h=new qn(c,i,i,an);return h.magFilter=jt,h.minFilter=An,h.wrapS=h.wrapT=si,h.generateMipmaps=!0,h.repeat.set(n?1.9:2.35,n?3.6:2.35),h.anisotropy=2,h.needsUpdate=!0,h}let l={bump:a(s),map:a(r)};return Zh.set(n,l),l}var Um=()=>Dm(!1).bump,Pm=new WeakSet,Lm=new WeakSet;function kl(n){if(n.userData.componentAO||Pm.has(n))return;Pm.add(n);let e=n.attributes.position,t=n.attributes.normal;if(!t||!e||!e.count)return;let i=n.attributes.color||new Ut(new Float32Array(e.count*3).fill(1),3),s=n.index?.count??e.count,r=x=>n.index?n.index.getX(x):x,o=new O,a=o.clone(),l=o.clone(),c=o.clone(),h=o.clone(),u=[];n.computeBoundingSphere();let f=n.boundingSphere.radius*.42,d=f*f,m=3*Math.max(1,Math.ceil(s/3/280));for(let x=0;x<s;x+=m){o.fromBufferAttribute(e,r(x)),a.fromBufferAttribute(e,r(x+1)),l.fromBufferAttribute(e,r(x+2)),h.copy(o).add(a).add(l).multiplyScalar(1/3),c.crossVectors(a.sub(o),l.sub(o));let g=c.length()*m/6;g<1e-10||(c.normalize(),u.push(h.x,h.y,h.z,c.x,c.y,c.z,g/Math.PI))}for(let x=0;x<e.count;x++){o.fromBufferAttribute(e,x),c.fromBufferAttribute(t,x);let g=0;for(let y=0;y<u.length;y+=7){let S=u[y]-o.x,v=u[y+1]-o.y,T=u[y+2]-o.z,A=S*S+v*v+T*T;if(A>d||A<1e-10)continue;let b=c.x*S+c.y*v+c.z*T;if(b<=0)continue;let E=-u[y+3]*S-u[y+4]*v-u[y+5]*T;E<=0||(g+=(1-A/d)*(b*E/A)*(u[y+6]/(u[y+6]+A)))}let p=.64+.36*Math.exp(-1.45*g);i.setXYZ(x,p*i.getX(x),p*i.getY(x),p*i.getZ(x))}n.setAttribute("color",i),i.needsUpdate=!0}function Vl(n){n.traverse(e=>{let t=e.material,i=e.geometry;if(!e.isMesh||!(t.isMeshStandardMaterial||t.isMeshLambertMaterial)||(kl(i),Lm.has(t)))return;Lm.add(t);let s=Dm((t.metalness||0)>.22);t.vertexColors=!0,i.attributes.uv&&(t.map??(t.map=s.map),t.bumpMap=s.bump,t.bumpScale=t.metalness>.22?.21:.135),t.needsUpdate=!0})}function q_(){let n=[],e=[],t=[],i=[];function s(a,l,c,h,u,f,d,m){return e.push(h,u,f),t.push(d,m),n.push(a,l,c)/3-1}function r(a,l,c,h){i.push(a,l,c,a,c,h)}function o(){let a=new Ot;return a.setAttribute("position",new ot(n,3)),a.setAttribute("normal",new ot(e,3)),a.setAttribute("uv",new ot(t,2)),a.setIndex(i),a}return{vertex:s,quad:r,finish:o}}function li(n,e,t,i=0){let s=Math.min(n,e,t);if(!i||i<=.017&&s<=.048){let y=new En(n,e,t),{uv:S}=y.attributes;for(let v=0;v<24;v++)S.setXY(v,S.getX(v)*(v<8?t:n),S.getY(v)*(v>=8&&v<16?t:e));return y}let r=(s===n?t:n)*.5,o=(s!==n&&s===e?t:e)*.5,a=s*.5,l=Math.min(a*.91,i),{vertex:c,quad:h,finish:u}=q_(),f=l>.047?2:1,d=[];for(let y=0;y<4;y++){let S=y===1||y===2?-1:1,v=y>=2?-1:1;for(let T=0;T<=f;T++){let A=(y+T/f)*Math.PI/2;d.push([S*(r-l),v*(o-l),Math.cos(A),Math.sin(A)])}}let m=d.length,x=[],g=[0];for(let y=0;y<m;y++){let[S,v,T,A]=d[y],[b,E,M,_]=d[(y+1)%m];g.push(g[y]+Math.hypot(b-S+l*(M-T),E-v+l*(_-A)))}for(let[y,S,v]of[[-a,.36*l,-1],[-a+l,l,0],[a-l,l,0],[a,.36*l,1]]){let T=[];for(let A=0;A<=m;A++){let[b,E,M,_]=d[A%m],w=b+S*M,I=E+S*_;if(T.push(c(w,I,y,v?0:M,v?0:_,v,g[A],y+a)),x.length&&A){let D=x[x.length-1];h(D[A-1],D[A],T[A],T[A-1])}}x.push(T)}for(let y of[-1,1]){let S=c(0,0,a*y,0,0,y,r,o),v=d.map(([T,A,b,E])=>{let M=T+.36*l*b,_=A+.36*l*E;return c(M,_,a*y,0,0,y,r+M,o+_)});for(let T=0;T<m;T+=2){let A=v[T],b=v[T+1],E=v[(T+2)%m];y>0?h(S,A,b,E):h(S,E,b,A)}}let p=u();return s===n?p.rotateY(Math.PI/2):s===e&&p.rotateX(-Math.PI/2),p}function ui(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ot,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Fm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let m=Fm(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Fm(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ut(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Nm=40,Bm=.26,Jh=.52;function Om(n){return{size:1-(1-It.clamp(n/Bm,0,1))**3,burst:(n-Bm)/Jh}}function Hl(n,e){let t=new Ot,i=[];for(let a=0;a<Nm;a++){let l=a%4,c=2*((Math.floor(a/4)+.14+.7*(a*.34629%1))/(Nm/4))-1;for(let h of[0,1])i.push(l,c,h)}t.setAttribute("position",new ot(i,3));let s={age:{value:1},tint:{value:new qe(e)},span:{value:n}},r=new bt({transparent:!0,depthWrite:!1,uniforms:s,vertexShader:`
    uniform float age,span;
    varying float alpha;
    void main(){
      float s=position.x,u=position.y;
      float seed=fract(113.17*u+5.348*s);
      float t=clamp((age-.10*seed)*(.98+.58*fract(seed*17.)),0.,1.);
      vec2 outDir=s<.5?vec2(1.,0.):s<1.5?vec2(0.,1.):s<2.5?vec2(-1.,0.):vec2(0.,-1.);
      vec2 edge=vec2(-outDir.y,outDir.x);
      float hop=t*(1.75-.75*t);
      vec2 vel=(.09+.26*seed)*outDir+edge*(fract(13.1*seed)-.5)*.23;
      vec2 p=outDir+edge*u+vel*(hop+position.z*.14*(1.-t));
      p.y-=.078*t*t;
      vec3 pos=span*vec3(p,.012+hop*(.04+.095*seed));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
      alpha=smoothstep(0.,.055,t)*(1.-smoothstep(.28,1.,t))*(.56+.44*position.z);
    }`,fragmentShader:`
    uniform vec3 tint;
    varying float alpha;
    void main(){
      gl_FragColor=vec4(tint,alpha);
      #include <colorspace_fragment>
    }`}),o=new Zo(t,r);return o.frustumCulled=!1,o.renderOrder=4,o.visible=!1,o.userData.progress=a=>{o.visible=a>=0&&a<1,o.visible&&(s.age.value=a)},o}function zm(n,e){let t=new en,i=new rt,s=new lt,r=new sn,o=new Ri,a=new Qe,l=new O,c=new zt(2.94,2.94),h={value:null},u={value:i},f={value:s},d=e.map(x=>{let g={screen:h,pixel:u,windowRect:f,age:{value:0},tint:x.uniforms.color},p=new Ne(c,new bt({uniforms:g,transparent:!0,side:pn,depthWrite:!1,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-8,vertexShader:`varying vec2 p;
        void main(){
          p=position.xy;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`uniform sampler2D screen;
        uniform vec2 pixel;
        uniform vec4 windowRect;
        uniform float age;
        uniform vec3 tint;
        varying vec2 p;
        void main(){
          float d=max(abs(p.x),abs(p.y));
          float t=1.-(1.-age)*(1.-age);
          float x=(d-(.985+.345*t))/.095;
          float envelope=1.-smoothstep(.08,1.48,abs(x));
          if(envelope<.002)discard;
          vec2 n=vec2(dFdx(d),dFdy(d));
          float w=max(length(n),.000001);
          float k=smoothstep(0.,.10,age)*(1.-smoothstep(.14,1.,age));
          float displacement=min(.028/w,windowRect.w*.011)*sin(3.*x)*k;
          vec2 uv=clamp(gl_FragCoord.xy+n/w*displacement,windowRect.xy+vec2(.5),
                       windowRect.xy+windowRect.zw-vec2(.5))/pixel;
          vec3 col=texture2D(screen,uv).rgb;
          col=mix(col,sqrt(tint),.21*k*exp(-x*x*11.));
          gl_FragColor=vec4(col,envelope*k);
        }`}));return p.visible=!1,t.add(p),p});function m(x){if(!e.some(y=>y.root.visible&&y.burst>=0&&y.burst<1))return;o.setFromProjectionMatrix(a.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse));let g=!1;if(e.forEach((y,S)=>{let{root:v,size:T,burst:A}=y,b=d[S];b.visible=!1,!(!v.visible||A<0||A>=1)&&o.intersectsBox(r.setFromCenterAndSize(v.position,l.setScalar(T*3)))&&(l.set(0,0,1).applyQuaternion(v.quaternion),!(y.plane.material.side===Xn&&l.dot(x.position)<l.dot(v.position))&&(b.position.copy(v.position).addScaledVector(l,.001),b.quaternion.copy(v.quaternion),b.scale.setScalar(T),b.material.uniforms.age.value=A,b.visible=g=!0))}),!g)return;n.getDrawingBufferSize(i),n.getCurrentViewport(s);let p=h.value;if(!p||p.image.width!==i.x||p.image.height!==i.y){p?.dispose();let y=new Jo(i.x,i.y);y.minFilter=y.magFilter=jt,h.value=y}n.copyFramebufferToTexture(h.value),n.render(t,x)}return m}var Y_=[16777215,1191320],Rs=[2490306,12998911],$h=new WeakMap,km=`
varying vec2 v;
varying vec4 projected;
void main(){
  v=uv;
  projected=projectionMatrix*modelViewMatrix*vec4(position,1.);
  gl_Position=projected;
}`,Z_=`
varying vec2 v;
varying vec4 projected;
uniform sampler2D through;
uniform float time;
uniform vec3 color, core;
uniform float side,flash,linked,player;
float hash(vec2 p){
  vec3 p3 = fract(vec3(p.xyx) * .1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float noise(vec2 p){
  vec2 f=fract(p),i=floor(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
void main(){
  vec2 p=(v-.5)*2.9;
  float r=max(abs(p.x),abs(p.y));
  if(r>1.44)discard;
  float a=atan(p.y,p.x),x=r-1.,t=time*side;
  vec2 d=p/max(.01,length(p));
  float c=cos(t*.65),s=sin(t*.65);
  vec2 flow=mat2(c,s,-s,c)*d;
  float h=noise(flow*6.+time*.33);
  float j=noise(flow*36.+time*.95);
  float g=noise(flow*97.+time*1.2);
  float ripples=.015*(h-.5)+.011*(j-.5)+.006*(g-.5);
  float boundary=abs(x+ripples);
  float glow=exp(-boundary*8.)*.88+exp(-boundary*24.)*.56;
  float filaments=0.;
  for(int i=0;i<5;i++){
    float f=float(i);
    float offset=sin((5.+f)*a+t*(2.+f*.7)+sin(3.*a-t))* (.016+.008*f)
              +.019*cos(17.*a-t+f*2.5)+ripples;
    filaments+=pow(.0018/(abs(x+offset)+.0018),1.5);
  }
  float fade=1.-smoothstep(.975,1.,r);
  vec2 tex=projected.xy/projected.w*.5+.5;

  vec3 view=linked>.5?texture2D(through,clamp(tex,.001,.999)).rgb:vec3(.015,.024,.034)+color*(.08*h+.06*j);
  float light=dot(view,vec3(.299,.587,.114));
  view=mix(view,light*color,.10*r*r)+color*(.012*r+pow(r,5.)*.052);
  float opacity=clamp(fade+glow*1.6+filaments+exp(-boundary*11.)*flash,0.,1.);
  vec3 col=view*fade +color*(glow*(.66+.22*h+.14*g)+filaments*.86);
  col+=core*(1.75*exp(-boundary*98.)+.28*filaments);
  col+=color*.28*exp(-abs(x+.065)*28.)*(.25+j);
  col+=core*flash*(.4*fade+glow);
  vec3 result=col/max(opacity,.001);
  if(player>.5){
    // A dark lip keeps the white core legible against the ceramic panels.
    float lip=smoothstep(.015,.032,boundary)*(1.-smoothstep(.032,.105,boundary));
    float ribbon=1.-smoothstep(.012,.046,boundary);
    float thread=exp(-boundary*158.);
    if(side<0.){
      result=mix(result,vec3(.095,.15,.22),lip*.75);
      result=mix(result,vec3(1.),ribbon);
    }else{
      result=mix(result,vec3(.003,.011,.114),lip*.82);
      result=mix(result,color,ribbon);
      result+=vec3(.12,.26,.8)*(thread+.39*filaments+.20*flash);
    }
  }
  gl_FragColor=vec4(result,opacity*(1.-smoothstep(1.18,1.42,r)));
  #include <colorspace_fragment>
}`;function Kh(n,e,t=!1,{bot:i=!1}={}){let s=new Ct;s.name=i?"Rival portals":"Player portals",n.add(s),$h.has(n)||$h.set(n,[]);let r=$h.get(n);r.push(s);let o=[0,1].map(I=>{let D=new qe(i?Rs[I]:Y_[I]),U=i?I?16495359:11272156:I?2510550:16777215,F=new Ct;s.add(F),F.visible=!1,F.position.set(900,900,900);let B=new Dn(1,1),Y=new Ht,k={through:{value:B.texture},time:{value:0},color:{value:D},side:{value:I?1:-1},player:{value:i?0:1},core:{value:new qe(U)},flash:{value:0},linked:{value:0}},j=ns*2.9,le=new Ne(new zt(j,j),new bt({transparent:!0,uniforms:k,vertexShader:km,fragmentShader:Z_,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-6}));le.renderOrder=2,F.add(le);let ae=new _i(i?Rs[I]:I?2640874:15989247,14,5.4,1.6);ae.position.copy(F.position),n.add(ae);let we=Hl(ns,i?U:I?2706687:16777215);return we.layers.set(2),F.add(we),{root:F,light:ae,uniforms:k,lens:Y,target:B,sparks:we,plane:le,age:1,burst:1,size:ns,radius:{value:ns}}}),a=new Ne(new zt(2.25,2.25),new bt({transparent:!0,depthWrite:!1,vertexShader:km,uniforms:{intensity:{value:0},outline:{value:new qe(14875647)},rim:{value:new qe}},fragmentShader:`
      varying vec2 v;
      uniform float intensity;
      uniform vec3 outline,rim;
      void main(){
        vec2 p=abs((v-.5)*2.25);
        float d=max(p.x,p.y)-1.;
        float w=max(.0002,length(vec2(dFdx(d),dFdy(d))));
        float corner=step(.825,min(p.x,p.y));
        float width=mix(.41,.74,intensity)+corner*.67;
        float a=1.-smoothstep(width-.5,width+.5,abs(d)/w);
        float border=1.-smoothstep(width+.05,width+.88,abs(d)/w);
        vec3 c=mix(rim,outline,a);
        gl_FragColor=vec4(c,border*mix(.39,.94,intensity));
        #include <colorspace_fragment>
      }`}));a.renderOrder=4,a.visible=!1,s.add(a);function l(I,D,U){let{face:F,center:B}=I,Y=D.findIndex(j=>j.placed!==!1&&(j.face===F||j.face.air&&F.air)&&B.distanceTo(j.center)<.016*St(j)&&Math.abs(St(j)-St(I))<.02);if(a.visible=!U&&Y===-1,!a.visible)return;a.quaternion.copy(F.q),a.scale.setScalar(St(I)),a.position.copy(B).addScaledVector(F.n,Math.min(5e-4,St(I)*.001)),a.material.uniforms.intensity.value=F.id>=6?1:.78;let k=F===Rn;a.material.uniforms.outline.value.setHex(k?1524055:F.air?7536597:14940927),a.material.uniforms.rim.value.setHex(k?15990783:2571330)}function c(I){let D=o.every((U,F)=>I[F]&&I[F].placed!==!1);o.forEach(({root:U,light:F,uniforms:B},Y)=>{let k=I[Y];if(B.linked.value=D?1:0,U.visible=!!k&&k.placed!==!1,!U.visible){U.position.set(900,900,900),F.position.copy(U.position),h(o[Y]);return}o[Y].radius.value=o[Y].size=St(k);let j=o[Y].plane.material,le=k.face.air?pn:Xn;j.side!==le&&(j.side=le,j.forceSinglePass=!0,j.needsUpdate=!0),U.position.copy(k.center),U.quaternion.copy(k.face.q),F.position.copy(k.center).addScaledVector(k.face.n,1.17)})}function h(I){I.age=I.burst=1,I.sparks.visible=!1,I.uniforms.flash.value=0}function u(){o.forEach(h)}function f(I,D=!1){D&&(o[I].age=0,o[I].burst=-1,o[I].sparks.visible=!1),o[I].uniforms.flash.value=1}function d(I,D){for(let U of o){let{root:F,uniforms:B,light:Y,sparks:k}=U;if(!F.visible)continue;B.time.value=I,B.flash.value=Math.max(0,B.flash.value-D*5.25),U.age=Math.min(1,U.age+D);let{size:j,burst:le}=Om(U.age);U.burst=le,F.scale.setScalar(j*U.size/ns),Y.intensity=(13+B.flash.value*14)*U.size/ns,k.userData.progress(le)}}let m=t||i?2:3,x=Array.from({length:m-1},()=>({target:new Dn(1,1),lens:new Ht})),g=new Ri,p=new Qe,y=new vn,S=new ii,v=new lt,T=new lt,A=new rt;function b(I,D){return!D.face.air&&D.face.n.dot(I.position)<D.face.n.dot(D.center)?!1:(p.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),g.setFromProjectionMatrix(p),g.intersectsSphere(y.set(D.center,St(D)*1.48)))}function E(I,D,U,F,B){let Y=F.face.air&&F.face.n.dot(D.position)<F.face.n.dot(F.center),k=rr(F,B,Y);I.position.copy(k.point(D.position)),I.quaternion.copy(k.rotation).multiply(D.quaternion),I.updateMatrixWorld(),I.projectionMatrix.copy(U.projectionMatrix);let j=I.projectionMatrix.elements;S.setFromNormalAndCoplanarPoint(B.face.n,B.center),S.constant-=Math.min(.0015,St(B)*.001),S.applyMatrix4(I.matrixWorldInverse);let le=S.normal;v.set(le.x,le.y,le.z,Math.min(-1e-4,S.constant)),T.set(Math.sign(le.x),Math.sign(le.y),1,1).applyMatrix4(U.projectionMatrixInverse),T.w=1/Math.max(U.far,I.position.length()+40);let ae=v.dot(T);return ae<1e-6?!1:(v.multiplyScalar(2/ae),j[2]=v.x,j[6]=v.y,j[10]=v.z+1,j[14]=v.w,I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),!0)}let M=new lt;function _(I,D,U){let F=1,B=-1,Y=1,k=-1,{right:j,up:le}=U.face;p.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse);let ae=St(U)*1.06;I.scissorTest=!1;for(let ne of[-ae,ae])for(let me of[-ae,ae]){if(M.copy(U.center).setW(1),M.x+=ne*j.x+me*le.x,M.y+=ne*j.y+me*le.y,M.z+=ne*j.z+me*le.z,M.applyMatrix4(p),M.w<=.001)return;let oe=.5+.5*M.x/M.w,he=.5+.5*M.y/M.w;F=Math.min(F,oe),B=Math.max(B,oe),Y=Math.min(Y,he),k=Math.max(k,he)}let we=I.width,ie=I.height,ee=Math.max(0,Math.floor((F-.02)*we)-2),Z=Math.max(0,Math.floor((Y-.02)*ie)-2),V=Math.min(we,Math.ceil((B+.02)*we)+2)-ee,W=Math.min(ie,Math.ceil((k+.02)*ie)+2)-Z;V>0&&W>0&&(I.scissor.set(ee,Z,V,W),I.scissorTest=!0)}function w(I,D,U=!1,F=0){if(!o[0].uniforms.linked.value)return;let B=a.visible;a.visible=!1;let Y=r.filter(ae=>ae!==s&&ae.visible);for(let ae of Y)ae.visible=!1;let k=e.getRenderTarget();F?A.set(F,F):e.getDrawingBufferSize(A),U&&(A.x>=A.y?A.x*=.5:A.y*=.5);let j=Math.min(1,Math.sqrt((t?34e4:92e4)/(A.x*A.y)));o.forEach(ae=>ae.root.visible=!1);function le(ae,we,ie){let ee=o[ae],Z=D[ae],V=D[1-ae],{target:W,lens:ne}=ie?x[ie-1]:ee;if(!b(we,Z)||!E(ne,we,I,Z,V))return null;let me=j*(ie===0?1:ie===1?.53:.3);W.setSize(Math.max(2,Math.round(A.x*me)),Math.max(2,Math.round(A.y*me)));let oe=ie+1<(U?2:m)?le(ae,ne,ie+1):null;return ee.root.visible=!!oe,oe&&(ee.uniforms.through.value=oe),_(W,we,Z),e.setRenderTarget(W),e.clear(),e.render(n,ne),ee.root.visible=!1,W.texture}try{for(let ae=0;ae<2;ae++)le(ae,I,0),o[ae].uniforms.through.value=o[ae].target.texture}finally{e.setRenderTarget(k),o.forEach(ae=>ae.root.visible=!0),a.visible=B;for(let ae of Y)ae.visible=!0}}return{sync:c,update:d,render:w,pulse:f,parts:o,preview:l,reset:u}}var Fi=(n,e,t)=>new O(n,e,t),{clamp:Is}=It,Gl=1056829,J_=396833,$_=1595058,ga=16186367,qm={observer:{shell:ga,trim:$_,joint:Gl,lens:9035007},polar:{shell:16317951,trim:1466823,joint:664915,lens:8055551},rival:{shell:9920996,trim:5711520,joint:2234689,lens:Rs[0]}},K_=new rn({vertexColors:!0,metalness:.12,roughness:.5}),j_=new rn({vertexColors:!0,metalness:.31,roughness:.41}),Wl=n=>new Zt({color:n}),Vm=[16777215,2313168].map(Wl),Hm=Rs.map(Wl),Gm=Wl(2239546),Ni=new Map;function Ym(n){let e=[];n((i,s,r,o,a,l,c,h=0)=>{let u=li(a,l,c,h).translate(s,r,o);u.clearGroups();let f=new qe(i),d=new Float32Array(u.attributes.position.count*3);for(let m=0;m<d.length;m+=3)f.toArray(d,m);u.setAttribute("color",new Ut(d,3)),e.push(u)});let t=ui(e);return e.forEach(i=>i.dispose()),t}function Qh(n,e,t=!0){if(!Ni.has(n)){let i=Ym(e);t&&kl(i),Ni.set(n,i)}return Ni.get(n)}function Q_(n,e){let t=[],i=[];function s(o,a){let l=new kr;l.name=o;let c=t.push(l)-1;if(n.add(l),!Ni.has(e)){let h=Ym(a);kl(h);let u=h.attributes.position.count,f=new Uint16Array(u*4),d=new Float32Array(u*4);for(let m=0;m<u*4;m+=4)f[m]=c,d[m]=1;h.setAttribute("skinIndex",new Ut(f,4)),h.setAttribute("skinWeight",new Ut(d,4)),i.push(h)}return l}function r(){if(!Ni.has(e)){let a=ui(i);a.userData.componentAO=!0,Ni.set(e,a),i.forEach(l=>l.dispose())}let o=new Xo(Ni.get(e),K_);return o.name="Suit \xB7 "+e,o.bind(new qo(t,t.map(()=>new Qe)),new Qe),o.boundingSphere=new vn(Fi(0,1,0),1.62),n.add(o),o.skeleton}return{joint:s,bind:r}}function eM(n,e,{shell:t,trim:i,joint:s}){return n("Chassis",r=>{r(s,0,.167,0,.364,.526,.276,.032),r(i,0,.01,0,.424,.175,.309,.033),r(t,0,.456,0,e?.524:.493,.417,.357,.046),r(i,0,.319,-.179,.346,.054,.012),r(s,0,.691,0,.238,.155,.226),r(s,0,.407,.238,.457,.458,.173,.032),r(i,0,.419,.326,.365,.337,.043),r(t,0,.438,.351,.202,.041,.013);for(let o of[-1,1])r(s,.182*o,.149,.245,.115,.118,.133)})}var jh=new Map;function tM(n,e,{shell:t,trim:i,lens:s}){let r=n("Helmet",a=>{a(t,0,.004,0,e?.484:.429,e?.345:.39,.373,.044),a(J_,0,-.002,-.116,e?.493:.442,.199,.186,.042),a(i,0,-.001,.183,.335,.069,.024)});jh.has(s)||jh.set(s,Wl(s));let o=new Ne(Qh(e?"optic":"visor",a=>{a(ga,0,0,-.211,e?.309:.273,.034,.01)},!1),jh.get(s));return o.name="Optics",r.add(o),r}var nM=new Zt({vertexColors:!0,transparent:!0,depthWrite:!1,blending:$s,toneMapped:!1});function iM(n,e){if(!Ni.has("exhaust")){let i=[.056,.036].map((s,r)=>{let o=r?.33:.64,a=new Ys(s,.003,o,6,2,!0).translate(0,-o/2,0),l=a.getAttribute("position"),c=[],h=new qe(r?16777215:9435903),u=new qe(r?5434879:1276159);for(let f=0;f<l.count;f++){let d=Is(-l.getY(f)/o,0,1),m=h.clone().lerp(u,Math.min(1,d*2.5));c.push(m.r,m.g,m.b,(r?1:.78)*(1-d))}return a.setAttribute("color",new ot(c,4)),a});Ni.set("exhaust",ui(i)),i.forEach(s=>s.dispose())}let t=new Ne(Ni.get("exhaust"),nM);return t.name="Jet exhaust",t.position.set(e*.182,.091,.245),t.rotation.set(-.12,0,e*.14),t.visible=!1,n.add(t),t}function sM(n,e,t){let{shell:i,trim:s,joint:r}=qm[t];function o(d,m){return Qh(e?t+" tool":(d?"magnet ":"portal ")+m,x=>{let[g,p,y,S]=e?[s,r,i,i]:is[+d].skins[m].colors;if(x(Gl,0,-.008,0,.118,.149,.131),x(Gl,-.05,-.005,-.235,.159,.119,.141),x(g,0,.105,-.128,.203,.173,.437,.034),x(y,0,.108,-.274,.206,.176,.035),x(p,0,.107,-.345,.17,.14,.104),d)for(let v of[-1,1])x(Gl,v*.09,.103,-.48,.073,.154,.257,.022),x(S,v*.09,.103,-.567,.076,.156,.039);else{let v=e?.374:.236;x(r,0,.102,-.372-v/2,.157,.141,v,.022),x(S,0,.102,-.32-v,.176,.159,.039)}})}function a(d){return Qh(e?"rival muzzle":d?"induction lamps":"aperture lamps",m=>{if(d)for(let x of[-1,1])m(ga,x*.09,.102,-.612,.04,.101,.012);else m(ga,0,.102,e?-.75:-.612,.101,.089,.012),m(ga,0,.102,e?-.51:-.421,.163,.146,.044)},!1)}let l=new Ne(o(!1,0),j_),c=new Ne(a(!1),Gm);l.name="Projector",c.name="Muzzle light",l.add(c),n.add(l);let h=!1,u=0;function f(d,m,x,g){if(e){c.material=t==="polar"?Vm[0]:Hm[m?1:0];return}(h!==d||g!==u)&&(h=d,u=g,l.geometry=o(d,g),c.geometry=a(d)),c.material=h?Hm[0]:x?Vm[x===3?m?1:0:x-1]:Gm}return{gun:l,leds:c,select:f}}var Wm=Fi(0,-1,0);function Xm(n,e,t,i,{shell:s,trim:r,joint:o}){let a=n(t?"Upper arm":"Thigh",x=>{let g=t?.134:.171,p=t?.353:.472;x(o,0,-p*.5,0,g,p,g),t?(x(s,0,-.044,0,.219,.215,.239,.04),x(r,0,-.157,0,.186,.045,.194)):x(i?r:s,0,-.209,0,.197,.266,.211,.032)}),l=n(t?i?"Rival arm lower":"gauntlet":"Shin",x=>{let g=t?.119:.14,p=t?.345:.467;x(o,0,-p*.44,0,g,p*1.12,g),t?(x(i?r:s,0,-.148,0,.179,.219,.181,.031),x(o,0,-.314,0,.144,.123,.143,.025)):(x(s,0,-.19,-.018,.195,.348,.209,.035),x(r,0,-.312,-.02,.197,.045,.21))}),c=t?.348:.472,h=t?.345:.467,u=Fi(),f=Fi(),d=Fi();function m(x,g,p=0,y=0){u.subVectors(g,x);let S=Math.max(1e-4,u.length());u.divideScalar(S),t?f.set(e*(.59-.29*y),-1,.31+.63*y):f.set(e*(.066+.33*p+.23*y),-.62*y,-1),f.addScaledVector(u,-f.dot(u)).normalize();let v=(c*c-h*h+S*S)/(2*S),T=Math.sqrt(Math.max(0,c*c-v*v));a.position.copy(x),l.position.copy(x).addScaledVector(u,v).addScaledVector(f,T),a.quaternion.setFromUnitVectors(Wm,d.subVectors(l.position,x).normalize()),l.quaternion.setFromUnitVectors(Wm,d.subVectors(g,l.position).normalize())}return m}function rM(n,e,{shell:t,trim:i,joint:s}){return n(e?"Rival split boot":"boot",r=>{r(s,0,-.103,-.058,.22,.06,.346),r(e?i:t,0,-.019,-.064,.213,.131,.33,.03)})}function cr({bot:n=!1,polar:e=!1}={}){let t=new Ct;t.name=n?"Rival automaton":"Field observer";let i=n?e?"polar":"rival":"observer",s=qm[i],r=Q_(t,i),o=eM(r.joint,n,s),a=tM(r.joint,n,s),{gun:l,select:c}=sM(t,n,i),h=new Yt;h.position.set(0,.102,n?-.751:-.613),l.add(h);let u=[-1,1].map(v=>({sign:v,arm:Xm(r.joint,v,!0,n,s),leg:Xm(r.joint,v,!1,n,s),shoulder:Fi(),handle:v===1?Fi(.033,-.008,.019):Fi(-.088,-.006,-.235),foot:rM(r.joint,n,s),jet:iM(o,v)})),f=r.bind(),d=Fi(),m=Fi(),x=0,g=0,p=0,y=0;function S(v,{eye:T,yaw:A=0,pitch:b=0,body:E=1,speed:M=0,vertical:_=0,grounded:w=!0,time:I=0,side:D=0,crouch:U=0,thrust:F=0,graviton:B=!1,gait:Y=null,mask:k=0,drive:j=0,skin:le=0}){let ae=Ul(U);t.position.copy(T),t.position.y-=E*ae,t.rotation.y=A,t.scale.setScalar(E);let we=Is(M/Math.max(.35,E),0,6.5),ie=1-Math.exp(-v*18);g+=((w?Is(we/3.3,0,1):0)-g)*ie,p+=((w?0:1)-p)*ie,y+=(Is(j,0,1)*(1-U)-y)*(1-Math.exp(-v*(j>y?13:9))),y<1e-4&&(y=0),x+=v*(5+we*1.3),Y&&(x=Y.phase,g=Y.stride);let ee=Math.sin(x)*g,Z=Math.cos(x*2)*g,V=Is(-_*.15,0,1)*p,W=.053*g-.028*Z+.016*p,ne=Is(b*.115,-.16,.13)-.054*g-.37*U-.056*F-.51*y,me=1.05-.666*U-W*(1-.55*U)+.12*y,oe=.21*U+.32*y;o.position.set(.025*ee,me,oe),o.rotation.set(ne,.1*ee-.085*y,-.028*ee-.07*y),a.position.set(.013*ee,ae-W*.35+.004*Math.sin(I*2.8),oe-.023+.65*ne),a.rotation.set(Is(b*.78+(Y?.lookUp||0),-1.04,.94),Y?.lookSide||0,-.02*ee);let he=Is(b*(.91-.22*y),-1.26,1.29)-.07*V-.08*y;l.rotation.set(he,.16,-.045-.07*V,"YXZ"),l.position.set(.142+.025*ee,ae-.413-W+.198*Math.sin(he),-.313+.17*ne),l.position.x-=.029*y,l.position.y-=.032*y,l.rotation.z-=.115*y,c(!!B,D,k,le);for(let{sign:Pe,shoulder:N,handle:$e}of u)N.set(Pe*.303,.542,0).applyQuaternion(o.quaternion).add(o.position),m.copy(N).sub(d.copy($e).applyQuaternion(l.quaternion)),l.position.sub(m).clampLength(0,.686).add(m);for(let{sign:Pe,arm:N,leg:$e,foot:Ce,jet:Le,shoulder:De,handle:pt}of u){if(Le.visible=F>.005,Le.visible){Le.rotation.x=-.12-.34*y;let L=Math.sqrt(F);Le.scale.set(L,F*(1+.062*Math.sin(44*I+Pe)),L)}d.copy(pt).applyQuaternion(l.quaternion).add(l.position),N(De,d,0,y);let Me=-Pe*Math.cos(x),Ke=Math.max(0,Me)*g,wt=p*(Pe===1?.074:.183)*(1-.5*F),$=Pe*(.045+.263*ee+.114*p)*(1-.62*U)+.157*U+.09*F;if(Ce.position.set(Pe*(.147+.075*p+.046*U),.133+(.147*Ke+wt)*(1-.62*U),$),Ce.rotation.set(-.34*Ke-.3*V-.24*F,-Pe*(.1+.17*U),-.046*p*Pe),Y){let L=Y.feet[Pe===1?1:0];Ce.position.copy(L.p),Ce.rotation.set(L.roll,L.yaw,0)}if(m.set(.025*ee+Pe*.127,me,oe),y>0){let L=.035*Math.sin(x*.74)*Pe,R=Ce.position;R.x+=(Pe*.217-R.x)*y,R.y+=(.547-.029*Pe+L-R.y)*y,R.z+=(oe+.565+.133*Pe+L-R.z)*y,R.sub(m).clampLength(.02,.934).add(m),Ce.rotation.x-=y*(.52+.13*Pe)}$e(m,Ce.position,U,y)}}return{root:t,update:S,muzzle:h,dispose:()=>f.dispose()}}function oM(n){return{face:n.face.id,center:n.center.toArray(),size:St(n),placed:!!n.placed,normal:n.face.air?n.face.n.toArray():void 0}}function Xl(n){let e=ue().fromArray(n.center),t=n.face===12?Jn:[...$t,Rn,...eo][n.face];if(n.face===11){let i=ue().fromArray(n.normal).normalize(),s=ue(i.z,0,-i.x).normalize();s.lengthSq()||s.set(1,0,0);let r=i.clone().cross(s),o=new xn().setFromRotationMatrix(new Qe().makeBasis(s,r,i));t={id:11,air:!0,extra:!0,n:i,right:s,up:r,q:o,p:e.clone()}}return{face:t,center:e,size:n.size,placed:n.placed}}var Zm=n=>Math.atan2(Math.sin(n),Math.cos(n));function Jm({onStatus:n,onGates:e,onImpulse:t}){if(location.hash!=="#coop"||location.protocol!=="http:")return null;let i=new Map,s=new Map,r=new EventSource("/events"),o=null,a,l=0,c=0,h=0,u=1,f=null,d=!1,m=ue(),x=ue(),g=null,p=()=>n("\u0412 \u0441\u0435\u0442\u0438 \xB7 "+(s.size+1)+"/4");n("\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u2026");function y(b,E){if(!E){s.set(b,null);return}let M={crouch:0,thrust:0,drive:0,skin:0,mask:0,...E,eye:ue().fromArray(E.eye)},_=E.cable;M.cable=_?.active?{..._,point:ue().fromArray(_.point),normal:ue().fromArray(_.normal)}:null,s.set(b,M);let w=i.get(b);(!w||w.body!==E.body||w.eye.distanceToSquared(M.eye)>4)&&i.set(b,{...M,eye:M.eye.clone()})}r.onmessage=b=>{let E=JSON.parse(b.data);if(E.full){r.close(),n("\u041B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u044F \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u0430");return}if(E.token){a=E.id,o=E.token,l=E.version,g=null,m.setScalar(0),i.clear(),s.clear();for(let M of E.roster)y(M.id,M.pose);E.gates&&(f=null,e(E.gates.map(Xl))),p();return}E.joined&&(y(E.joined,null),p()),E.left&&(g===E.left&&(g=null,m.setScalar(0)),i.delete(E.left),s.delete(E.left),p()),E.impulse&&t?.(ue().fromArray(E.impulse)),E.pose&&y(E.id,E.pose),E.gates&&(E.version>l||E.conflict===h)&&(l=E.version,E.writer!==a&&(f=null,e(E.gates.map(Xl))))},r.onerror=()=>{o=g=null,m.setScalar(0),i.clear(),s.clear(),n("\u0421\u0432\u044F\u0437\u044C \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u0430")},window.addEventListener("pagehide",()=>r.close(),{once:!0});function S(b,E){!o||!i.has(b)||!Number.isFinite(E.lengthSq())||(g!==b&&m.setScalar(0),g=b,m.add(E))}async function v(b){if(!o||d)return;d=!0;let E=f;f=null;let M={token:o,seq:++c,version:l,pose:b,gates:E};if(b&&g!=null){let _=b.cable;if(_?.target===g){x.fromArray(_.point).sub(ue().fromArray(b.eye)).normalize().multiplyScalar(-_.polarity);let w=Math.min(4,m.dot(x));w>1e-4&&(M.impulse={target:g,delta:x.multiplyScalar(w).toArray()})}g=null,m.setScalar(0)}E&&(h=c);try{!(await fetch("/input",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(M)})).ok&&M.token===o&&n("\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0442\u0438")}catch{M.token===o&&n("\u0421\u0432\u044F\u0437\u044C \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u0430")}finally{d=!1}}function T(b,E){let M=1-Math.exp(-b*24);for(let[W,ne]of i){let me=s.get(W);ne.eye.lerp(me.eye,M),ne.yaw+=Zm(me.yaw-ne.yaw)*M,ne.pitch+=(me.pitch-ne.pitch)*M,ne.speed+=(me.speed-ne.speed)*M,ne.crouch+=(me.crouch-ne.crouch)*M,ne.thrust+=(me.thrust-ne.thrust)*M,ne.drive+=(me.drive-ne.drive)*M,ne.skin=me.skin,ne.mask=me.mask,ne.grounded=me.grounded,ne.vertical=me.vertical,ne.side=me.side,ne.time=me.time,ne.graviton=!!me.graviton;let oe=me.cable;oe?!ne.cable||ne.cable.target!==oe.target||ne.cable.polarity!==oe.polarity||ne.cable.point.distanceToSquared(oe.point)>4?ne.cable={...oe,point:oe.point.clone(),normal:oe.normal.clone()}:(ne.cable.point.lerp(oe.point,M),ne.cable.normal.copy(oe.normal),ne.cable.tension+=(oe.tension-ne.cable.tension)*M,ne.cable.slack+=(oe.slack-ne.cable.slack)*M):ne.cable=null}if(u+=b,!o||d||!f&&u<1/20)return;u=0;let{eye:_,yaw:w,pitch:I,body:D,speed:U,vertical:F,grounded:B,time:Y,side:k,crouch:j,thrust:le,drive:ae,mask:we,skin:ie,graviton:ee,cable:Z}=E,V=ee&&Z?.active?{active:!0,point:Z.point.toArray(),normal:Z.normal.toArray(),polarity:Z.polarity,tension:Z.tension,slack:Z.slack,target:Z.target??null}:null;v({eye:_.toArray(),yaw:Zm(w),pitch:I,body:D,speed:U,vertical:F,grounded:B,time:Y,side:k,crouch:j,thrust:le,drive:ae,mask:we,skin:ie,graviton:!!ee,cable:V})}function A(b){f=b.map(oM),v()}return{update:T,sendGates:A,peers:i,impulse:S}}var xa=ue(),ef=ue(),va=ue();function tf(n,e,t,i){xa.copy(e.p).applyMatrix4(n.matrixWorldInverse);let s=n.near,r=n.projectionMatrix,o=1/0,a=-1/0,l=1/0,c=-1/0,h=!!Ss(n.position,e.p,0);for(let x of[-1,1])for(let g of[-1,1])for(let p of[-1,1]){if(ef.set(x,g,p).multiplyScalar(e.r).add(e.p),h&&!Ss(n.position,ef,0)&&(h=!1),va.copy(ef).applyMatrix4(n.matrixWorldInverse),va.z>=-s)continue;va.applyMatrix4(r);let y=(1+va.x)*t/2,S=(1-va.y)*i/2;o=Math.min(o,y),a=Math.max(a,y),l=Math.min(l,S),c=Math.max(c,S)}if(!h&&o<t&&a>0&&l<i&&c>0)return{edge:!1,left:o,right:a,top:l,bottom:c};let u=xa.x,f=-xa.y;xa.z>0&&(u=(u<0?-1:1)*Math.hypot(u,xa.z),f*=.6),Math.abs(u)+Math.abs(f)<1e-6&&(f=1);let d=Ye(Math.min(t,i)*.054,23,48),m=Math.min((t/2-d)/Math.max(1e-6,Math.abs(u)),(i/2-d)/Math.max(1e-6,Math.abs(f)));return{edge:!0,x:t/2+u*m,y:i/2+f*m,angle:Math.atan2(f,u)}}function $m(n){let e={radius:{value:0},width:{value:0},power:{value:0}},t=new bt({transparent:!0,depthWrite:!1,side:on,uniforms:e,vertexShader:`varying vec3 offset,ray;
      void main(){
        vec4 world=modelMatrix*vec4(position,1.);
        offset=cameraPosition-modelMatrix[3].xyz;
        ray=world.xyz-cameraPosition;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`varying vec3 offset,ray;
      uniform float radius,width,power;
      void main(){
        vec3 d=normalize(ray),a=abs(d);
        vec3 sep=abs(cross(offset,d))-radius*(a.yzx+a.zxy);
        sep/=max(sqrt(max(vec3(0.),vec3(1.)-d*d)),vec3(.00001));
        float x=max(max(sep.x,sep.y),sep.z)/width;
        if(x<-.08||x>=1.)discard;
        float rim=1.-smoothstep(.018,.113,abs(x));
        float halo=exp(-max(0.,x)*3.7)*(1.-smoothstep(.76,1.,x));
        vec3 tint=mix(vec3(1.,.39,.038),vec3(1.,.92,.55),rim);
        gl_FragColor=vec4(tint,power*min(1.,.68*halo+.56*rim));
        #include <colorspace_fragment>
      }`}),i=new Ne(new En(2,2,2),t);return i.name="Pickup outline",i.visible=!1,i.renderOrder=5,n.add(i),{mesh:i,show(s,r,o,a){if(i.visible=a>0,!i.visible)return;let l=Math.max(.05,s.p.distanceTo(r.position)-s.r),c=Ye(l*2*16/(r.projectionMatrix.elements[5]*o),.002,s.r*.63);e.radius.value=s.r,e.power.value=a,e.width.value=c,i.position.copy(s.p),i.scale.setScalar(s.r+c*1.1)}}}function nf(n,e){let t=document.createElement("button");t.type="button",t.hidden=!0,t.className="pickup-hand",t.tabIndex=-1,t.setAttribute("aria-label","\u0412\u0437\u044F\u0442\u044C \u043A\u0443\u0431"),t.innerHTML=`<svg viewBox="0 0 48 48" aria-hidden="true">
    <g fill="#fcf6e5" stroke="#102030" stroke-width="1.3" stroke-linejoin="round">
      <path fill="#ffb64c" d="M13 39h24v6H13z"/>
      <path d="M11 18h27v14l-5 7H17l-9-7-5-10 4-3 6 7z"/>
      <path d="M11 17V8l2-2h3l2 2v9zm8 0V4l2-2h3l2 2v13zm8 0V6l2-2h3l2 2v11zm8 3V11l2-2h3l2 2v11l-4 9v-9z"/>
      <path fill="#1c3042" d="M17 24l3-3h10l3 3v7l-3 3H20l-3-3z"/>
      <path stroke-width="2" d="M11 12h7m1-3h7m1 2h7m1 4h7M9 25l-4 3"/>
      <path fill="#ffbd55" stroke="none" d="M22 25h6v6h-6z"/>
    </g></svg><b></b>`,t.onclick=r=>{r.stopPropagation(),e()};let i=document.createElement("div");i.hidden=!0,i.className="cargo-edge",i.setAttribute("aria-label","\u041D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043A \u043A\u0443\u0431\u0443"),i.innerHTML='<svg viewBox="0 0 32 32"><path d="M5 10 16 4l11 6v12l-11 6-11-6z" fill="#142031" stroke="#ffbf50" stroke-width="2.2"/><path d="m5 10 11 6 11-6M16 16v12" fill="none" stroke="#ffbf50" stroke-width="2.2"/></svg><i></i>';let s=t.querySelector("b");return n.append(t,i),{update(r,o,a,l,c,h,u){if(t.hidden=!l||!r||r.edge,i.hidden=!r?.edge,n.classList.toggle("has-cargo",h),n.classList.toggle("can-grab",!t.hidden),!t.hidden){s.textContent!==c&&(s.textContent=c);let f=Ye(r.right+13,o*.5+31,o-(c==="\u0412\u0437\u044F\u0442\u044C"?54:86)),d=Ye((r.top+r.bottom)*.5,Math.max(32,a/2-58),Math.min(a-32,a/2+58));u&&!u.edge&&u.left<f+82&&u.right>f&&u.top<d+24&&u.bottom>d-24&&(f=Ye(r.right-27,o/2+3,o-84),d=Ye(Math.min(r.top,u.top)-26,34,a/2-30)),t.style.left=f+"px",t.style.top=d+"px"}i.hidden||(i.style.left=r.x+"px",i.style.top=r.y+"px",i.style.setProperty("--turn",r.angle+"rad"))}}}function Km(n,e,t,i=1){let s=n.p.distanceTo(e),r=t&&!!Ss(n.p,e,n.r);return{start:n.p.clone(),time:0,duration:i*Ye(.245+s*.038,.25,.58),above:r}}function jm(n,e,t,i,s){n.time=Math.min(n.duration,n.time+t);let r=n.time/n.duration,o=r*r*(3-2*r),a=n.start.clone().lerp(e,o),l=Math.sin(Math.PI*r);if(a.y+=l*.14,n.above){let c=Ye(r*5,0,1),h=Ye((1-r)*5,0,1);a.y+=Math.max(0,s+i+.09-a.y)*c*h}return a}var ql=10267312,Yl=3029576,ro=1317410,Zl=15918286,Qm=12133917,e0=16760148,sf=new Map;function Jl(n,e,t){if(!sf.has(n)){let s=t.map(([r,o,a,l,c,h,u,f=0,d=0])=>{let m=li(c,h,u,f).rotateZ(d).translate(o,a,l),x=new qe(r),g=m.attributes.position.count,p=new Float32Array(3*g);for(let y=0;y<g;y++)x.toArray(p,y*3);return m.setAttribute("color",new Ut(p,3)),m});sf.set(n,ui(s)),s.forEach(r=>r.dispose())}let i=new Ne(sf.get(n),aM);return e.add(i),i}var aM=new rn({vertexColors:!0,roughness:.44,metalness:.24});function t0(n,e){let t=new Ct;t.visible=!1,n.add(t),n.add(new yi(16252159,9866881,1.57));let i=new Zn(16773849,2.18);i.position.set(-.36,.92,.46),n.add(i);let s=Jl("palm",t,[[ro,0,-.25,-.05,.64,.49,.26,.07],[Yl,0,-.26,.06,.7,.34,.18,.05],[Qm,0,-.31,.155,.61,.19,.07,.027],[e0,0,-.26,.198,.27,.025,.02],[ql,0,-.48,.022,.56,.12,.27,.04],[ro,0,-.64,0,.54,.23,.23,.03],[Qm,0,-1.15,.005,.79,1,.44,.08],[Zl,0,-.79,.01,.8,.055,.45,.027]]),r=[];for(let a=0;a<4;a++){let l=Jl("base",s,[[ro,0,.125,0,.147,.335,.15,.026],[ql,0,.008,.04,.145,.079,.12,.019],[Zl,0,.145,.063,.152,.176,.091,.026],[Yl,0,.139,.104,.085,.04,.018],[e0,0,.139,.117,.054,.014,.013]]);l.position.set((a-1.5)*.173,-.094+.036*Math.sin(a*1.25),.057),l.scale.y=[.82,1,1.05,.9][a];let c=Jl("knuckle",l,[[Yl,0,.056,-.004,.15,.175,.154,.035],[Zl,0,.117,.04,.145,.136,.114,.031],[ro,0,.21,-.015,.127,.093,.138,.025],[ql,0,.2,.039,.121,.057,.053,.02]]);c.position.y=.267,r.push({finger:l,tip:c})}let o=Jl("thumb",s,[[ro,.11,.03,-.044,.277,.166,.16,.043,.27],[ql,.137,.062,.006,.196,.134,.147,.034,.31],[Yl,.245,.183,-.064,.193,.263,.137,.034,-.22],[Zl,.249,.21,-.012,.174,.206,.14,.036,-.22],[ro,.247,.346,-.06,.16,.107,.125,.021]]);return o.position.set(.26,-.21,-.024),function(l,c,h,u,f){if(t.visible=!!l&&!l.edge&&u>0&&!f,!t.visible)return;let d=It.clamp((l.right-l.left)*.58,.17*h,Math.min(.31*h,.42*c)),m=It.clamp((l.left+l.right)*.5,d*.33,c-d*.35),x=It.clamp(l.bottom+d*.04,h*.56,h+d*.09),g=2*Math.tan(It.degToRad(e.fov/2))/h,p=It.smootherstep(u,0,.8),y=It.smootherstep(u,.48,1),S=m<c/2?1:-1;t.scale.setScalar(g*d),t.scale.x*=S,t.position.set((m-c/2)*g,(h/2-x-(1-p)*h*.72)*g,-1),t.rotation.set(-.22-.28*(1-p),-.13*S,-.14*S),r.forEach(({finger:v,tip:T},A)=>{v.rotation.z=(1.5-A)*(.18-.13*y),v.rotation.x=-.11-.27*y,T.rotation.x=-.16-.96*y}),o.rotation.z=.2+.48*y}}var $l=class extends en{constructor(){super();let e=new En;e.deleteAttribute("uv");let t=new rn({side:on}),i=new rn,s=new _i(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ne(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Yo(e,i,6),a=new Yt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Ne(e,oo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ne(e,oo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ne(e,oo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Ne(e,oo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Ne(e,oo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Ne(e,oo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function oo(n){return new Zs({color:0,emissive:16777215,emissiveIntensity:n})}function cM(){let e=new Uint8Array(65536),t=3803;for(let s=0;s<e.length;s+=4){t=Math.imul(t,1664525)+1013904223>>>0;let r=234+(t>>>28);e[s]=e[s+1]=e[s+2]=r,e[s+3]=255}let i=new qn(e,128,128,an);return i.magFilter=jt,i.minFilter=An,i.wrapS=i.wrapT=si,i.repeat.set(2,2),i.anisotropy=4,i.generateMipmaps=!0,i.needsUpdate=!0,new rn({map:i,color:10265509,metalness:.025,roughness:.78})}function n0(){let n=new Ct;n.name="\u0420\u0430\u0431\u043E\u0447\u0438\u0439 \u0441\u0442\u043E\u043B";let e=cM();for(let{min:t,max:i,kind:s}of oi){let r=s==="slab"?e:e.clone();s==="base"&&r.color.setHex(8489353);let o=new Ne(li(i.x-t.x,i.y-t.y,i.z-t.z,.012),r);o.position.addVectors(t,i).multiplyScalar(.5),o.castShadow=o.receiveShadow=!0,n.add(o)}return n}var rf=11767;function hi(){return rf=rf*16807%2147483647,rf/2147483647}function of(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new $i(i);return s.colorSpace=gn,s.anisotropy=4,s}function lM(n,e,t,i,s,...r){let o=n.createLinearGradient(e,t,i,s);r.forEach(([a,l])=>o.addColorStop(a,l)),n.fillStyle=o}function uM(n,e,t,i){let s=n.getImageData(0,0,e,t),r=s.data;for(let o=0;o<r.length;o+=4){let a=(hi()-.5)*i;r[o]+=a,r[o+1]+=a,r[o+2]+=a}n.putImageData(s,0,0)}function i0(n,e,t,i=!1){let s=i?10:4,r=i?10:9,o=e/r,a=t/s;n.fillStyle=i?"#303b44":"#596467",n.fillRect(0,0,e,t);for(let l=0;l<s;l++)for(let c=0;c<r;c++){let h=c*o,u=l*a,f=Math.round((i?126:201)+hi()*(i?8:6));n.fillStyle=i?"rgb("+f+","+(f+9)+","+(f+15)+")":"rgb("+f+","+(f+3)+","+(f+2)+")",n.fillRect(h+1.1,u+1.1,o-2.2,a-2.2),n.fillStyle=i?"#ffffff70":"#ffffffbb",n.fillRect(h+2,u+2,o-4,1.5),n.fillRect(h+2,u+2,1,a-4),n.fillStyle="#12202a44",n.fillRect(h+2,u+a-3,o-3,1.4),n.fillRect(h+o-3,u+2,1,a-4),i||(lM(n,0,u,0,u+a,[0,"#ffffff07"],[.88,"#6e797900"],[1,"#4750510c"]),n.fillRect(h+2,u+2,o-4,a-4))}for(let l=0;l<850;l++){let c=6+hi()*105,h=hi()*e,u=hi()*t,f=n.createRadialGradient(h,u,0,h,u,c);f.addColorStop(0,hi()<.56?"#27313208":"#ffffff0b"),f.addColorStop(1,"#a0a0a000"),n.fillStyle=f,n.fillRect(h-c,u-c,2*c,2*c)}if(i){n.strokeStyle="#e9eeec99",n.lineWidth=3,n.strokeRect(e/2-240,t/2-240,480,480),n.strokeStyle="#ffffff70",n.lineWidth=4,n.strokeRect(102,102,e-204,t-204);for(let l=0;l<75;l++)n.strokeStyle="#20252710",n.lineWidth=hi()*2,n.beginPath(),n.arc(hi()*e,hi()*t,hi()*460,hi()*4,hi()*5),n.stroke()}uM(n,e,t,i?21:18)}var Kl=`
varying vec2 tex; varying vec3 pos;
void main(){
  tex=uv;
  pos=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,af=`
varying vec2 tex; varying vec3 pos;
uniform sampler2D base;
uniform sampler2D reliefMap;
uniform vec3 mintGate,violetGate;
uniform float mintSize,violetSize;
// A tangent-space height gradient with a soft bevel at the edges of a tile.
float relief(vec2 metres,vec2 tile){
  vec2 p=metres*.97;
  vec2 stepUV=vec2(.0078125,0.);
  float h=texture2D(reliefMap,p).r;
  vec2 grad=vec2(texture2D(reliefMap,p+stepUV.xy).r-h,texture2D(reliefMap,p+stepUV.yx).r-h)*.108;
  vec2 s=fract(tile)-.5;
  vec2 edge=smoothstep(vec2(.483),vec2(.499),abs(s));
  grad+=sign(s)*edge*.20;
  vec3 n=normalize(vec3(-grad,1.));
  return (1.+.62*(dot(n,normalize(vec3(-.55,.72,1.)))-.740))*(1.-.13*max(edge.x,edge.y));
}
uniform vec3 orange, blue;
uniform float orangeSize,blueSize;
float gradientLight(vec3 anchor,float radius) {
  vec3 delta=abs(pos-anchor);
  float dist=max(max(delta.x,delta.y),delta.z);
  return exp(-max(0.,dist-radius)*2.16)*.63+.08*exp(-dist*.34);
}
vec3 gates(){
  return gradientLight(orange,orangeSize)*vec3(.65,.72,.79)+gradientLight(blue,blueSize)*vec3(.009,.039,.59)
    +gradientLight(mintGate,mintSize)*vec3(.014,.65,.39)+gradientLight(violetGate,violetSize)*vec3(.63,.105,.8);
}
float band(float x,float l,float h,float blur){return smoothstep(l-blur,l+blur,x)*(1.-smoothstep(h-blur,h+blur,x));}
float sunlight(){
  float u=pos.x+pos.y*.93+pos.z*.47;
  float z=pos.z+pos.y*.47;
  return band(u,-10.,.33,.12)*(1.-band(u,-3.2,-2.92,.088))*(1.-band(u,-6.63,-6.44,.075))
    *band(z,-7.35,1.8,.13)*(1.-band(z,-4.65,-4.32,.081))*(1.-band(z,-1.33,-1.13,.12));
}
`,hM=af+`
uniform float id;
void main(){
  vec3 albedo=texture2D(base,tex).rgb;
  float x=(tex.x-.5)*16.;
  float y=pos.y;
  float edge=8.-abs(x);
  float lit=id==0.?1.:id==1.?.76:id==2.?.72:.9;
  float wash=exp(-max(0.,7.08-y)*.82);
  float ao=(.64+.36*smoothstep(0.,1.25,edge))*(1.-.34*exp(-max(0.,y-.11)*3.3));
  vec3 tint=vec3(.85,.9,.96)*lit+sunlight()*vec3(.5,.424,.31);
  // Broad diffuse light from the ceiling and two inset reveals on the far wall.
  float reveal=id==1.?exp(-abs(abs(x)-4.46)*3.2)*band(y,.15,4.8,.75):0.;
  tint+=vec3(.74,.86,1.)*(wash*.86+reveal*.62);
  vec3 col=albedo*tint*ao*relief(vec2(x,y),tex*vec2(9.,4.));
  col=mix(col,vec3(.046,.065,.079),1.-smoothstep(.104,.117,y));
  col*=1.-.39*band(y,.116,.139,.006);
  col+=vec3(.8,.92,1.)*(.22*exp(-abs(y-.148)*12.));
  col+=gates()*(albedo*.91+.24);
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
}`,fM=af+`
uniform vec3 item;
uniform float itemR;
void main(){
  vec3 a=texture2D(base,tex).rgb;
  float ao=smoothstep(0.,1.6,8.-max(abs(pos.x),abs(pos.z)));
  float shade=1.-.65*exp(-pow(length(item.xz-pos.xz)/max(.14,itemR*1.11),2.))*exp(-max(0.,item.y-itemR)*.88);
  float d=max(abs(pos.x),abs(pos.z));
  shade*=.42+.58*smoothstep(.95,2.08,d);
  float plinth=length(max(abs(pos.xz)-vec2(${or}),vec2(0.)));
  shade*=.32+.68*smoothstep(0.,.33,plinth);
  vec3 col=a*(vec3(.645,.716,.81)+sunlight()*vec3(1.45,1.28,1.1)+gates()*1.5) * (.5+.5*ao)*relief(pos.xz,tex*10.);
  gl_FragColor=vec4(col*shade,1.);
  #include <colorspace_fragment>
}`;function s0(n,e,t,i){let s=new $r(e),r=new $l;n.environment=s.fromScene(r,.032).texture,r.dispose(),s.dispose(),n.environmentIntensity=.48,n.background=new qe(3293266);let o=new yi(16120831,8688556,1.96),a=new Zn(16773595,2.24);a.position.set(-4,8,4),n.add(a,o);let l={item:{value:ue()},itemR:{value:.36}},c={orange:{value:t[0].root.position},blue:{value:t[1].root.position},orangeSize:t[0].radius,blueSize:t[1].radius,mintGate:{value:i[0].root.position},violetGate:{value:i[1].root.position},mintSize:i[0].radius,violetSize:i[1].radius,reliefMap:{value:Um()}},h=of(2560,1152,i0),u=of(2048,2048,(...w)=>i0(...w,!0)),f=new Ne(new zt(16.4,16.4),new bt({uniforms:{...c,base:{value:u},...l},vertexShader:Kl,fragmentShader:fM}));f.rotation.x=-Math.PI/2,f.position.y=-6e-5,n.add(f);let d=2568760,m=4806237,x=new Map,g,p=new En;function y(w,I,D,U,F,B,Y,k=!0){let j=Y+(k?0:16777216);x.has(j)||x.set(j,{set:[],material:k?new Zs({color:Y}):new Zt({color:Y})});let le=p.clone().scale(U,F,B).translate(w,I,D).applyMatrix4(g.matrixWorld);x.get(j).set.push(le)}function S(w,I,D,U,F,B){let Y=new Ne(new zt(U,F),B);return Y.position.set(w,I,D),g.add(Y),Y}for(let w of $t.slice(0,4)){g=new Ct,n.add(g),g.position.copy(w.p).addScaledVector(w.n,-.055),g.quaternion.copy(w.q),g.updateMatrixWorld();let I=new bt({uniforms:{...c,id:{value:w.id},base:{value:h}},vertexShader:Kl,fragmentShader:hM});if(S(0,3.6,0,16.12,7.2,I),w.id===1)for(let D of[-1,1])y(D*4.46,2.52,.011,.124,4.72,.018,d),y(D*4.46,2.52,.025,.063,4.64,.013,15924735,!1);y(0,7.083,.017,16.12,.233,.026,d),y(0,7.014,.035,15.85,.072,.009,15924479,!1),y(0,6.945,.017,16.12,.03,.026,m),y(-8.015,3.5,.023,.054,7,.048,m)}let v=new Ne(new zt(16.22,16.22),new bt({uniforms:c,vertexShader:Kl,fragmentShader:af+`
    void main(){
      vec2 cell=pos.xz*.5;
      float edge=8.-max(abs(pos.x),abs(pos.z));
      float strip=abs(mod(pos.x,4.)-2.);
      float aa=max(.001,fwidth(strip));
      vec3 color=vec3(.091,.122,.146)*relief(pos.xz,cell)*(.64+.36*smoothstep(.0,.84,edge));
      color+=gates()*.43+vec3(.055,.073,.08)*exp(-strip*3.3);
      color=mix(color,vec3(.025,.034,.044),1.-smoothstep(.27-aa,.27+aa,strip));
      color=mix(color,vec3(.86,.966,1.),(1.-smoothstep(.21-aa,.21+aa,strip))*smoothstep(.125,.20,edge));
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`}));v.rotation.x=Math.PI/2,v.position.y=7.218,n.add(v);let T=n0();n.add(T);let A=new Ne(new zt(3.18,3.18),new bt({vertexShader:Kl,uniforms:l,transparent:!0,depthWrite:!1,fragmentShader:`varying vec3 pos;uniform vec3 item;uniform float itemR;
    void main(){
      float h=item.y-itemR-pos.y;
      vec2 cubeDelta=abs(pos.xz-item.xz);
      float d=max(cubeDelta.x,cubeDelta.y)/max(.07,itemR+.17*abs(h));
      float shade=(.65*exp(-1.6*d*d)+.24*exp(-.35*d*d))*exp(-1.8*abs(h));
      gl_FragColor=vec4(.015,.025,.04,shade);
    }`}));A.position.y=.861,A.rotation.x=-Math.PI/2,T.add(A);for(let{set:w,material:I}of x.values()){let D=ui(w);n.add(new Ne(D,I)),w.forEach(U=>U.dispose())}let b=new Ct;b.position.copy(Di),n.add(b);let E=new Zt({color:6881236});for(let[w,I]of[[1.05,.065],[.78,.028]])for(let D of[-1,1])for(let U of[!0,!1]){let F=new Ne(new zt(U?I:w*2,U?w*2:I),E);F.rotation.x=-Math.PI/2,F.position.set(U?D*(w-I/2):0,.017,U?0:D*(w-I/2)),b.add(F)}let M=new Ne(new zt(1.1,1.1),new Zt({map:of(256,256,w=>{w.strokeStyle="#65ffcf",w.lineWidth=21,w.beginPath(),w.moveTo(30,75),w.lineTo(128,165),w.lineTo(226,75),w.stroke()}),transparent:!0}));M.rotation.x=-Math.PI/2,M.position.y=.022,b.add(M);function _(w){l.item.value.copy(w.p),l.itemR.value=w.r}return{updateShadow:_,receiv:b,stage(w){b.visible=w===1||w===2}}}var lo=O,uo=Math.PI,_a=It.clamp,Bi=(n,e=.2)=>[new qe(n),e],ao=Bi(4016208,.46),r0=Bi(11256005,.62),ya=Bi(1382691,.2),co=Bi(461582,.06),Ps=Bi(16777215,-1),Ls=new Qe;function Rt(n,e,t,i=0,s=0,r=0,o=Ls){return new Qe().makeRotationFromEuler(new Nn(i,s,r,"ZXY")).setPosition(n,e,t).premultiply(o)}var cf;function dM(){if(cf)return cf;let n=128,e=new Float32Array(n*n),t=new Uint8Array(n*n*4),i=17492,s=()=>(i=1664525*i+1013904223>>>0)/4294967296-.5;for(let o=0;o<n;o++){let a=s()*.44;for(let l=0;l<n;l++)e[o*n+l]=a+s()*.45}for(let o=0;o<n;o++)for(let a=0;a<n;a++){let l=o*n+a;t[l*4]=128+125*(e[o*n+(a+1)%n]-e[l]),t[l*4+1]=128+125*(e[(o+1)%n*n+a]-e[l]),t[l*4+2]=128+150*e[l],t[l*4+3]=255}let r=cf=new qn(t,n,n,an);return r.wrapS=r.wrapT=si,r.magFilter=jt,r.minFilter=An,r.generateMipmaps=!0,r.needsUpdate=!0,r}function pM(){let n=[],e=[],t=[],i=[],s=[],r=new lo,o=new lo,a=new lo;function l(m,x,g,p,[y,S]){let v=n.length/3;a.crossVectors(r.subVectors(x,m),o.subVectors(p,m)).normalize();for(let T of[m,x,g,p])n.push(T.x,T.y,T.z),e.push(a.x,a.y,a.z),t.push(y.r,y.g,y.b),i.push(S);s.push(v,v+1,v+2,v,v+2,v+3)}function c(m,x){if(m.length===4)l(...m,x);else{let[g,p,y,S,v,T,A,b]=m;l(g,p,y,b,x),l(b,y,S,A,x),l(A,S,v,T,x)}}function h(m,x,g,p=3){let y;for(let[S,v,T,A,b]of g){let M=(b?[[-v+b,T],[v-b,T],[v,T+b],[v,A-b],[v-b,A],[-v+b,A],[-v,A-b],[-v,T+b]]:[[-v,T],[v,T],[v,A],[-v,A]]).map(([_,w])=>new lo(_,w,S).applyMatrix4(m));if(y)for(let _=0;_<M.length;_++){let w=(_+1)%M.length;l(y[_],y[w],M[w],M[_],x)}else p&1&&c([...M].reverse(),x);y=M}p&2&&c(y,x)}function u(m,x,g,p,y,S=0,v=0){let T=g/2,A=p/2,b=y/2;if(!v){h(m,x,[[-b,T,-A,A,S],[b,T,-A,A,S]]);return}v=Math.min(v,T*.4,A*.4,b*.65),S=Math.min(Math.max(S,2*v),T*.9,A*.9),h(m,x,[[-b,T-v,-A+v,A-v,S-v],[-b+v,T,-A,A,S],[b-v,T,-A,A,S],[b,T-v,-A+v,A-v,S-v]])}function f(m,x,g,p){let y=(S,v)=>new lo(S*g*.5,v*p*.5,0).applyMatrix4(m);l(y(-1,-1),y(1,-1),y(1,1),y(-1,1),x)}function d(){let m=new Ot;return m.setAttribute("position",new ot(n,3)),m.setAttribute("normal",new ot(e,3)),m.setAttribute("color",new ot(t,3)),m.setAttribute("finish",new ot(i,1)),m.setIndex(s),m.computeBoundingSphere(),m}return{loft:h,block:u,face:f,geometry:d}}function mM(n,e,t){let{loft:i,block:s,face:r,geometry:o}=pM(),[a,l,c,h]=is[Number(n)].skins[t].colors,u=Bi(a,n?.34:.39),f=Bi(l,.29),d=Bi(c,.65),m=u,x=u,g=f,p=d,y=Bi(h,.39),S=Bi(h,.27);i(Ls,ya,[[-1175,123,-114,91,24],[-1036,154,-138,117,26],[-930,169,-145,120,34],[-441,155,-148,34,23]]),i(Ls,u,[[-1099,153,-110,134,26],[-1085,168,-124,149,30],[-985,168,-124,149,30],[-803,168,-124,116,31],[-792,159,-115,109,28]]),i(Ls,f,[[-792,156,-118,82,25],[-779,164,-123,73,27],[-465,164,-123,73,27],[-437,147,-110,56,22]]),i(Ls,u,[[-758,164,-116,73,28],[-750,171,-125,80,30],[-521,171,-125,80,30],[-490,161,-120,65,26]]);for(let[A,b,E]of[[-1062,19,n?y:S],[-1037,6,d],[-772,8,d]]){let M=A<-800?150:74;i(Ls,E,[[A,169,-125,M,30],[A+b,169,-125,M,30]],0)}let v=(A,b,E)=>Rt(-A,b,E,0,-uo/2);s(v(169,4,-908),f,142,108,8,12,2);for(let A=0;A<5;A++){let b=-960+A*25;r(v(174,5,b),co,13,79),r(v(175,7,b+6),d,2.5,72)}s(v(170,5,-630),f,192,106,10,14,3);for(let A=0;A<4;A++){let b=-27+A*20;r(v(176,b,-633),co,160,11),r(v(177,b+5,-633),d,160,1.5)}s(Rt(0,80,-585),f,211,14,137,10,3);for(let A=0;A<5;A++){let b=-632+A*22;r(Rt(0,88,b,-uo/2),co,182,12),r(Rt(0,89,b+6,-uo/2),d,182,2)}if(n){s(Rt(0,10,-1170),ao,276,217,184,20,7),s(Rt(0,14,-1238),y,282,217,21,19),s(Rt(0,70,-1283),co,139,113,140,12,4),s(Rt(0,129,-1284),Ps,77,11,103,4);for(let A of[-1,1]){let b=A*106;s(Rt(b,43,-1474),m,83,181,518,11,4),s(Rt(b,142,-1487),r0,78,30,425,5),s(Rt(b,160,-1487),Ps,42,13,413,4),s(Rt(b,63,-1689),y,101,220,119,18,6),s(Rt(b,63,-1717),ya,108,224,58,17,6),s(Rt(b,63,-1650),Ps,106,223,16,16),s(Rt(b,55,-1285),ya,92,209,116,14,5),s(Rt(b,162,-1288),y,68,14,93,5);for(let E=0;E<3;E++)s(Rt(b,172,-1312+E*24),Ps,48,6,11);s(Rt(b-43,65,-1471),Ps,8,62,304);for(let E=0;E<4;E++)s(Rt(b-48,66,-1588+E*64),ao,12,98,31)}}else{s(Rt(0,8,-1394),co,206,179,592,15,5),s(Rt(0,7,-1642),ao,229,205,73,19,6),s(Rt(0,7,-1598),Ps,222,198,17,18),s(Rt(0,8,-1492),x,250,230,198,23,7);for(let[A,b,E]of[[-1561,11,p],[-1538,22,S],[-1515,7,S],[-1420,9,p]])i(Ls,E,[[A,126,-108,124,23],[A+b,126,-108,124,23]],0);s(Rt(0,8,-1389),g,239,215,33,23),s(Rt(0,8,-1248),Ps,202,174,248,21);for(let A=0;A<5;A++){let b=-1362+A*44;i(Ls,A%2?ao:p,[[b,110,-88,104,22],[b+27,110,-88,104,22]])}for(let A of[-70,70])s(Rt(A,110,-1242),co,46,31,270,6),s(Rt(A,124,-1242),p,26,9,252,3);s(Rt(0,4,-1140),ao,265,227,75,23,6),s(Rt(0,4,-1118),Ps,269,231,13,23)}let T=(A,b,E)=>Rt(A,b,E,0,0,0,e);s(T(0,-88,-36),ya,242,48,38,8,4),s(T(0,-98,-14),d,207,6,7,2),s(T(0,0,-56),f,287,167,101,17,6),s(T(0,0,-20),u,297,171,33,16,5),s(T(0,0,-4),d,283,158,12,12,3),s(T(0,0,3),ya,274,150,8,9,2);for(let A of[-132,132])for(let b of[-62,62])s(T(A,b,7.5),ao,8,8,3,2),r(T(A,b,9.3),r0,5,1.5);return o()}function gM(){return new bt({vertexColors:!0,uniforms:{flux:{value:new qe},pulse:{value:0},grain:{value:dM()}},vertexShader:`
      attribute float finish;
      varying vec3 n,v,p,rgb;
      varying float gloss;
      void main(){
        vec4 pos=modelViewMatrix*vec4(position,1.);
        n=normalMatrix*normal;p=position;v=-pos.xyz;rgb=color;gloss=finish;
        gl_Position=projectionMatrix*pos;
      }`,fragmentShader:`
      uniform vec3 flux;
      uniform float pulse;
      uniform sampler2D grain;
      varying vec3 n,v,p,rgb;
      varying float gloss;
      void main(){
        vec3 N=normalize(n),V=normalize(v),W=abs(N);
        vec3 T=abs(N.z)>.75?vec3(1.,0.,0.):vec3(0.,0.,1.);
        vec3 B=normalize(cross(N,T)); T=cross(B,N);
        vec2 uv=W.x>max(W.y,W.z)?p.zy:(W.y>W.z?p.zx:p.xy);
        vec3 micro=texture2D(grain,uv*vec2(.0048,.008)).xyz-.5;
        N=normalize(N+.13*(T*micro.x+B*micro.y));
        vec3 R=reflect(-V,N);
        float F=pow(1.-clamp(dot(N,V),0.,1.),3.);
        vec3 key=normalize(vec3(-.54,.8,-.47));
        vec3 env=mix(vec3(.19,.2,.24),vec3(.81,.85,.9),N.y*.5+.5);
        env+=vec3(.48,.43,.37)*max(0.,dot(N,key));
        env+=vec3(.19,.235,.28)*max(0.,dot(N,normalize(vec3(.5,.28,.6))));
        float ao=.72+.28*smoothstep(-116.,99.,p.y);
        ao*=1.-.36*exp(-abs(p.z+781.)*.027);
        ao*=1.-.33*exp(-abs(p.z+1103.)*.029);
        ao*=1.-.26*exp(-abs(p.z+1400.)*.044);
        ao*=1.-.42*exp(-length(vec2((p.z+724.)*.012,(p.y-111.)*.058)));
        float strip=pow(max(0.,dot(R,normalize(vec3(-.48,.52,-.72)))),21.);
        float broad=pow(max(0.,dot(R,normalize(vec3(.65,.62,-.32)))),7.);
        vec3 sheen=vec3(.95,.89,.79)*(.025+.46*strip+.31*broad+.38*F);
        vec3 col=(rgb*(1.+.14*micro.z)*env+sheen*max(0.,gloss))*ao;
        col+=flux*(.045+.34*pulse)*exp(-abs(p.z+1260.)*.009);
        if(gloss<0.)col=flux*1.48+.12+.57*pulse;
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`})}function xM(n){let e=document.createElement("canvas");e.width=512,e.height=272;let t=e.getContext("2d"),i=new $i(e);i.colorSpace=gn,i.anisotropy=4;let s=new Ne(new zt(253,134.4),new Zt({map:i}));s.applyMatrix4(Rt(0,0,7.7,0,0,0,n));let r=t.createLinearGradient(0,0,35,e.height);r.addColorStop(0,"#1e2c35"),r.addColorStop(1,"#070f16");function o(u,f,d,m){t.save(),t.translate(u,f+d/2),t.scale(d/100,d/100),t.fillStyle=m,t.beginPath(),t.arc(0,-88,11,0,uo*2),t.fill(),t.fillRect(-13,-71,26,39),t.strokeStyle=m,t.lineWidth=10,t.lineCap="round",t.lineJoin="round",t.beginPath(),t.moveTo(-23,-41),t.lineTo(-19,-63),t.lineTo(-12,-67),t.lineTo(12,-67),t.lineTo(19,-63),t.lineTo(23,-41),t.stroke(),t.lineWidth=12,t.beginPath();for(let x of[-1,1])t.moveTo(7*x,-35),t.lineTo(9*x,-6);t.stroke(),t.restore()}let a,l,c;function h(u,f,d){a===f&&l===u&&c===d||(a=f,l=u,c=d,t.fillStyle=r,t.fillRect(0,0,e.width,e.height),o(98,136,148+18*_a(f,-4,4),d?"#63ffed":"#ffb343"),t.textAlign="center",t.textBaseline="middle",t.font="bold 116px Arial",t.fillStyle="#f5f8fa",t.fillText(u,324,141,300),i.needsUpdate=!0)}return{screen:s,display:h}}var vM=[[],[]];function o0(n,e,t){var s;let i=Number(n);return(s=vM[i])[t]??(s[t]=mM(n,e,t))}function a0(){let n=new en,e=new Ht(54,16/9,.01,6),t=new Ct;t.scale.setScalar(.001),n.add(t);let i=new Yt,s=Rt(4,184,-711,-.39,-.57,-.05).scale(new lo(.904,.904,1)),r=gM(),o=new Ne(o0(!1,s,0),r),{screen:a,display:l}=xM(s);t.add(o,a,i);let c=[16777215,1522636,1638369,16727704].map(x=>new qe(x)),h,u=0,f=0,d=0;function m(x,{aspect:g=16/9,time:p=0,speed:y=0,shot:S=0,side:v=0,scale:T="1:1",step:A=0,graviton:b=!1,polarity:E=1,tension:M=0,zoom:_=0,touchHeight:w=0,mask:I=0,drive:D=0,skin:U=0}){let F=_a(g/1.7777777777777777,.24,2.2),B=Math.pow(F,-.375)*(1+Math.max(0,.62-F)*.38);g!==h&&(h=g,e.aspect=g,e.fov=2*Math.atan(Math.tan(27*uo/180)*B)*180/uo,e.updateProjectionMatrix(),e.updateMatrixWorld()),u+=x*y*10,f+=(y-f)*(1-Math.exp(-x*10)),d+=(D-d)*(1-Math.exp(-x*10));let Y=f*Math.sin(u),k=f*Math.sin(u*2),j=w&&g<1?_a(147/w-.075,0,.15):0,le=w&&g>=1?_a(150/w-.09*g,0,.235):0,ae=.178*Math.min(F,1),we=.052*_a((1.68-g)*1.3,0,1)+.019*S;t.position.set((.407-.19*Math.max(0,.57-F))*F*B+.72*Math.sin(ae)+.012*Y+.002*Math.sin(p*1.37)-we-.71*B*le,(-.347+.71*j)*B+.007*k+.0025*Math.sin(p*1.88)-(w?.025:.073)*_,.029*S+.005*Math.cos(u)*f-.72*(1-Math.cos(ae))),t.rotation.set(.012*S+.0015*Math.sin(p*1.15),ae+.004*Y,-.024+Y*.013),t.position.y-=.017*d*B,t.position.z-=.038*d,t.rotation.z-=.115*d,t.rotation.x-=.028*d,o.geometry=o0(b,s,U),i.position.set(0,b?145:8,b?-1750:-1680),t.updateMatrixWorld(!0);let ie=I===3?v?1:0:I===2?1:0;r.uniforms.flux.value.copy(c[b?E<0?3:2:ie]),!b&&!I&&r.uniforms.flux.value.setScalar(0),r.uniforms.pulse.value=Math.max(S,b?M*.65:0),l(String(T),A,b)}return m(0,{}),{scene:n,camera:e,update:m,muzzle:i}}function c0(){function n(e){let t=new Ct,i=new Map;t.name=e?"\u0413\u0440\u0430\u0444\u0438\u0442\u043E\u0432\u044B\u0439 \u043A\u0443\u0431":"\u041A\u0435\u0440\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u0443\u0431";let s=(h,u=.22,f=.38)=>new rn({color:h,metalness:u,roughness:f}),r=s(e?3621974:13160143),o=s(1384497,.44),a=s(15837708),l=s(16760869);l.emissive.setHex(16750344),l.emissiveIntensity=1.35;function c(h,u){i.has(h)||i.set(h,[]),i.get(h).push(u)}c(o,li(1.87,1.87,1.87,.11));for(let h=0;h<6;h++){let u=h<4?new Qe().makeRotationY(h*Math.PI/2):new Qe().makeRotationX(h===4?Math.PI/2:-Math.PI/2),f=(d,m,x,g,p,y,S,v)=>c(d,li(p,y,S,v).translate(m,x,g).applyMatrix4(u));f(r,0,0,.919,1.77,1.77,.114,.05),f(o,0,0,.977,1.03,1.03,.017,.008),f(a,0,0,.988,.89,.89,.016,.007),f(o,0,0,.996,.665,.665,.006,.002),f(l,0,0,.999,.515,.515,.002,8e-4);for(let d of[-1,1]){f(a,-d*.28,d*.704,.978,.91,.124,.016,.005);for(let m=0;m<3;m++)f(o,d*(.38+.145*m),d*.704,.978,.064,.122,.013,.004)}}for(let h of[-1,1])for(let u of[-1,1])for(let f of[-1,1])c(a,li(.233,.233,.233,.041).translate(.8835*h,.8835*u,.8835*f));for(let[h,u]of i){let f=new Ne(ui(u),h);f.castShadow=f.receiveShadow=!0,t.add(f);for(let d of u)d.dispose()}return t}return{primary:n(!1),cube:n(!0)}}function l0(){let n,e,t,i,s=.45,r=new Map,o={step:.13,land:.095,drop:.08,deny:.14};function a(){let u=globalThis.AudioContext||globalThis.webkitAudioContext;if(u)try{if(!n||n.state==="closed"){n=new u,i=null,e=n.createGain(),e.gain.value=s;let f=n.createDynamicsCompressor();f.threshold.value=-9,f.knee.value=6,f.ratio.value=12,f.attack.value=.003,f.release.value=.12,e.connect(f).connect(n.destination),t=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let d=t.getChannelData(0);for(let m=0;m<d.length;m++)d[m]=Math.random()*2-1;r.clear()}n.state!=="running"&&n.resume().catch(()=>{})}catch{n?.close?.().catch(()=>{}),n=null}}function l(u){Number.isFinite(u)&&(s=Math.max(0,Math.min(1,u)),n&&n.state!=="closed"&&e.gain.setTargetAtTime(s,n.currentTime,.012))}function c(u){if(!(!n||n.state==="closed")){if(!u){if(!i)return;i.gain.gain.setTargetAtTime(0,n.currentTime,.025),i.source.stop(n.currentTime+.15),i=null;return}if(!i){let f=n.createBufferSource(),d=n.createBiquadFilter(),m=n.createGain();f.buffer=t,f.loop=!0,d.type="lowpass",m.gain.value=0,f.connect(d).connect(m).connect(e),f.onended=()=>{f.disconnect(),d.disconnect(),m.disconnect()},f.start(),i={source:f,filter:d,gain:m}}i.filter.frequency.setTargetAtTime(270+u*760,n.currentTime,.045),i.gain.gain.setTargetAtTime(u*.25,n.currentTime,.03)}}function h(u,f=0){if(!n||n.state==="closed"||!s)return;let d=n.currentTime;if(d-r.get(u)<(o[u]||.025))return;r.set(u,d);function m(g,p,y,S,v,T=0,A=.004){let b=d+T,E=n.createGain(),M=g==="air",_=M?n.createBufferSource():n.createOscillator(),w=M?n.createBiquadFilter():_;M?(_.buffer=t,w.type="bandpass",w.Q.value=1.1,_.connect(w)):_.type=g,w.frequency.setValueAtTime(p,b),w.frequency.exponentialRampToValueAtTime(y,b+v*.85),E.gain.setValueAtTime(0,b),E.gain.linearRampToValueAtTime(S,b+A),E.gain.exponentialRampToValueAtTime(1e-4,b+v),w.connect(E).connect(e),_.onended=()=>{_.disconnect(),M&&w.disconnect(),E.disconnect()},M?_.start(b,Math.random()):_.start(b),_.stop(b+v+.005)}let x=.93+Math.random()*.14;switch(u){case"link":m("air",f?4750:510,f?485:3450,.28,.32,0,.011),m("triangle",f?420:80,f?51:288,.14,.25,.01,.006),m("sine",920,166,.075,.078);break;case"unlink":m("air",1430,195,.21,.24),m("triangle",196,49,.16,.115);break;case"boost":m("air",630,3040,.33,.21,0,.014),m("air",1420,360,.21,.27,.027,.023),m("sine",95,163,.105,.15);break;case"jump":m("air",f?410:980,f?2460:280,.19,f?.31:.15,0,.03),m("sine",f?112:140,f?265:55,.1,.14);break;case"place":m("air",3900,390,.23,.27),m("sine",187,48,.32,.25),m("triangle",f?1080:695,f?215:127,.145,.33,.012,.009),m("air",530,f?2900:1660,.095,.38,.058,.042);break;case"pass":m("air",f?390:2410,f?3e3:165,.34,.63,0,.112),m("sine",f?205:590,f?1020:63,.155,.55,0,.11),m("sine",f?210:132,f?90:39,.32,.49,.16,.013),m("air",3400,740,.17,.37,.16);break;case"grab":m("air",840,2e3,.14,.155),m("sine",155,520,.17,.19,0,.025),m("triangle",1230,302,.07,.048,.07);break;case"throw":m("air",570,2800,.25,.28,0,.04),m("sine",226,52,.24,.19);break;case"drop":m("sine",321,119,.118,.15),m("air",1670,480,.105,.1);break;case"success":m("air",520,3300,.145,.71,0,.11),m("sine",116,57,.26,.58,.105),m("sine",766,769,.12,.86,.11),m("sine",1233,1228,.05,.66,.11);break;case"deny":m("triangle",147,78,.17,.165),m("air",820,354,.105,.125);break;case"reset":m("air",2100,175,.22,.43,0,.045),m("sine",396,90,.125,.33);break;case"step":m("air",844*x,273,.13,.124),m("sine",111*x,58,.098,.139),m("air",2190*x,595,.042,.093,.042);break;case"land":m("air",950*x,271,.23,.207),m("sine",155*x,46,.225,.229);break;case"click":m("air",2850,1020,.12,.056,0,.001),m("sine",743,451,.066,.075);break}}return{unlock:a,setVolume:l,play:h,jet:c}}var d0=["jump","crouch","use","grab","air","zoom","blue","orange","select","menu","sprint","travel","up","down","left","right"],u0=new Map(d0.map((n,e)=>[n,1<<e])),yM={jump:"A",crouch:"B",use:"X",grab:"Y",orange:"RT",blue:"LT",air:"LB",menu:"Start",select:"View"},_M={jump:"\xD7",crouch:"\u25CB",use:"\u25A1",grab:"\u25B3",orange:"R2",blue:"L2",air:"L1",menu:"Options",select:"Create"};function lr(n=""){return/054c|dualsense|dualshock|playstation/i.test(n)?_M:yM}function MM(n,e){let t=0;for(let i=0;i<d0.length;i++){let s=n[i];if(!s)continue;let r=typeof s=="number"?s:s.value,o=1<<i,a=i===6||i===7?e&o?.32:.48:.5;(r>0?r>=a:s===!0||s.pressed)&&(t|=o)}return t}function h0(n,e,t,i=!1){let s=Number.isFinite(n[e])?n[e]:0,r=Number.isFinite(n[e+1])?n[e+1]:0,o=Math.hypot(s,r);if(o<=t)return[0,0];let a=Math.min(1,(o-t)/(.98-t)),l=a*(i?.25+.75*a:1)/o;return[s*l,r*l]}function f0({index:n,id:e,pad:t},i,s){let[r,o]=h0(t.axes,0,.16),[a,l]=h0(t.axes,2,.14,!0),c=MM(t.buttons,i),h=s?0:c&~i;return{index:n,id:e,mask:c,frame:{index:n,id:e,moveX:r,moveY:o,lookX:a,lookY:l,down:f=>!!(c&u0.get(f)),pressed:f=>!!(h&u0.get(f)),active:!!(r||o||a||l||c)}}}function p0(n=()=>globalThis.navigator?.getGamepads?.()){let e=[],t=!1,i=!1;function s(){t=!0}function r(){let o;try{o=n(),i=!1}catch{return i=!0,s(),[]}let a=new Map;for(let c=0;c<(o?.length||0);c++){let h=o[c];if(!h||h.connected===!1||!h.axes||!h.buttons||h.mapping!=="standard"&&(h.mapping||h.axes.length<4||h.buttons.length<12))continue;let u=h.index??c;a.set(u,{index:u,id:h.id||"",pad:h})}if(!a.size)return e=[],[];let l=e.map(c=>{let h=a.get(c.index);return!h||h.id!==c.id?null:(a.delete(c.index),f0(h,c.mask,t))});for(let c of a.values()){let h=l.indexOf(null);if(h<0&&l.length===2)break;l[h<0?l.length:h]=f0(c,0,t)}return t=!1,e=l.filter(Boolean),e.map(c=>c.frame)}return{poll:r,reset:s,get unavailable(){return i}}}function bM(){let n=new Ct;n.position.set(nn.x,0,nn.z);let e=2*Xh,t=(f,d=.27)=>new rn({color:f,metalness:d,roughness:.36}),i=t(3151642),s=t(14686503),r=t(11208727),o=new Zt({color:16747385});function a(f,d,m,x){let g=new Ne(li(f,d,f,Math.min(.035,d/3)),x);g.position.y=m,n.add(g)}a(e+.065,.064,.035,i),a(e,.109,.105,r),a(e+.006,.019,.105,o),a(e,.05,nn.y-.025,s);let l=document.createElement("canvas");l.width=l.height=512;let c=l.getContext("2d");c.lineWidth=8,c.strokeStyle="#ffe4d8",c.strokeRect(120,120,272,272),c.lineWidth=4,c.strokeRect(100,100,312,312);for(let f=0;f<4;f++)c.lineWidth=12,c.beginPath(),c.moveTo(32,102),c.lineTo(32,32),c.lineTo(102,32),c.stroke(),c.fillStyle="#ffe4d8",c.beginPath(),c.moveTo(232,46),c.lineTo(280,46),c.lineTo(256,71),c.fill(),c.translate(512,0),c.rotate(Math.PI/2);let h=new Ne(new zt(e,e),new Zt({map:new $i(l),transparent:!0,depthWrite:!1}));h.position.y=nn.y+.002,h.rotation.x=-Math.PI/2,n.add(h);let u=new _i(16721190,1.25,1.65);return u.position.y=.43,n.add(u),n}function m0(){let n=new bt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){gl_FragColor=vec4(.02,.025,.04,.45*pow(max(0.,1.-dot(st,st)),2.));}"}),e=new Ne(new zt(1,1),n);return e.rotation.x=-Math.PI/2,e}function g0(n,e){let t=cr({bot:!0}),i=bM(),s=e.clone(),r=new Map([[15837708,9644782],[13160143,6705279],[16760869,13860351],[16772502,16764671]]);for(let m of s.children){let x=r.get(m.material.color.getHex());x&&(m.material=m.material.clone(),m.material.color.setHex(x),m.material.emissiveIntensity>1&&m.material.emissive.setHex(11750143))}let o=m0(),a=m0(),l=new Ct,c=new Ne(new Ys(.014,.008,1,8),new Zt({color:Rs[0],transparent:!0,depthWrite:!1,blending:$s}));l.add(t.root,o,s,i,c,a),n.add(l);let h=ue(0,1,0),u=ue(),f=ue();function d(m,x,g,p=!0){if(l.visible=!!m,!m)return;p&&t.update(x,{...m,time:g,grounded:m.grounded??!0}),t.root.visible=p;let y=m.body??1,S=m.eye.y-y*1.94,v=S>=dt-.001&&Math.max(Math.abs(m.eye.x),Math.abs(m.eye.z))<=tn?dt:0;o.visible=p&&S>=v-.001,o.position.copy(m.eye).setY(v+.002),o.scale.set(1.48*y,.96*y,1);let T=m.ball;s.position.copy(T.p),s.scale.setScalar(T.r);let A=Math.max(Math.abs(T.p.x),Math.abs(T.p.z))<1.56&&T.p.y>dt;a.position.copy(T.p).setY(A?dt+.002:.003),a.scale.setScalar(T.r*4.3),a.visible=T.mode!=="pass"&&T.p.y-a.position.y-T.r<.6,c.visible=m.shot>0||m.beaming,c.visible&&(t.muzzle.getWorldPosition(u),f.copy(m.beaming?T.p:m.gates[m.side].center).sub(u),c.position.copy(u).addScaledVector(f,.5),c.scale.y=f.length(),c.quaternion.setFromUnitVectors(h,f.normalize()),c.material.color.setHex(Rs[m.side]),c.material.opacity=m.beaming?.53:Ye(m.shot*6,0,1))}return{root:l,avatar:t,update:d}}var{clamp:Ma,lerp:x0}=It,v0=Math.PI,Ql=n=>n*n*(3-2*n),jl=(n,e,t)=>Ql(Ma((t-n)/(e-n),0,1)),uf=6.8,eu=22,Bn=4.32;function y0(n,e){let t=n<=e,i=t?e*(e<=730?.7:.77):e,s=t?Math.max(n*1.07/1672,i/941):Math.max(Math.min(n*1.06/1672,e*1.34/941),e*1.06/941),r=1672*s,o=941*s,a=t?Math.min(-.023*r,n*.45-s*355,n-625*s):Math.min(-.025*r,(n-r)*.19),l=t?-o*.023:(i-o)*.55;return{x:a,y:l,width:r,height:o,scale:s,anchorX:355*s,anchorY:606*s,side:266*s}}var lf=[[-.68,-1.34,3.49],[-.56,-1.05,3.5],[-.38,-.61,3.57],[-.14,-.15,3.69],[.19,.28,3.9],[.63,.54,4.36],[1.12,.61,4.69],[1.64,.58,4.82],[2.1,.53,4.8],[2.48,.46,4.49],[2.65,.4,3.92],[2.65,.4,3.3],[2.65,.4,3.12]],SM=[lf.at(-1),[2.65,.4,2.54],[2.65,.4,1.95],[2.47,.43,1.62],[2.06,.51,1.7],[1.56,.56,1.64],[1.04,.59,1.54],[.56,.49,1.19],[.16,.25,.78],[-.14,-.15,.55],[-.38,-.61,.43],[-.56,-1.05,.36],[-.68,-1.34,.35],[-.68,-1.34,1.04],[-.68,-1.34,1.88],[-.68,-1.34,2.69],lf[0]],_0=new O(0,1,0);function M0(n,e){let t=Ma(e,0,n.length-1),i=Math.floor(t),s=t-i,r=h=>n[Ma(h,0,n.length-1)],o=r(i-1),a=r(i),l=r(i+1),c=r(i+2);return a.map((h,u)=>x0(h,l[u],Ql(s))+.5*s*(1-s)*((1-s)*(l[u]-o[u])-s*(c[u]-h)))}function wM(n,e,t){let[i,s,r]=M0(n,e);return{p:new O(t*.143,.133,0).applyAxisAngle(_0,r).add(new O(i,0,s)),yaw:r}}function TM(n,e,t,i,s,r){let o=t?1:-1,a=Math.floor((e-t)*.5)*2+t,l=Ma(e-a,0,1),c=Math.sin(v0*l)**2,h=n.length-1,u=x=>wM(n,x<=.5?0:x>=h-.5?h:x,o),f=u(a-.5),d=u(a+1.5),m=f.p.lerp(d.p,Ql(l));return m.x-=i,m.z-=s,m.y+=c*.125,m.applyAxisAngle(_0,-r),{p:m,yaw:x0(f.yaw,d.yaw,Ql(l))-r-o*.08,roll:-.25*c}}function hf(n,e=0,t=0){let i=n%eu,s=i>=14.6,r=s?SM:lf,o=Ma((i-(s?14.6:.22))/.405,0,r.length-1),[a,l,c]=M0(r,o),h=jl(0,1,o)*(1-jl(r.length-2,r.length-1,o)),u=jl(4.3,5.1,i)*(1-jl(14,14.65,i)),f=u*(-.32+.31*Math.sin(1.23*i)+.28*e),d=u*(.36+.095*Math.sin(1.58*i)-.12*t);return{eye:new O(a,1.94,l),yaw:c,pitch:-.27-.16*u+.021*Math.sin(i*2.1),time:i,grounded:!0,gait:{phase:v0*(o-.5),stride:h*.76,lookSide:f,lookUp:d,feet:[0,1].map(m=>TM(r,o,m,a,l,c))}}}var rs=4.58,df=1.95,tu=355,fr=266*rs/Bn,pf=606-df*266/Bn,Qn=-16.75,b0=2*Math.PI,{sin:In,cos:S0}=Math,{lerp:ss,clamp:zi}=It,Kt=(n,e,t)=>new O(n,e,t),Pn=(n,e,t)=>Kt((n-tu)*t/fr,df+(pf-e)*t/fr,rs-t),ur=(n,e,t=Qn)=>Kt((n-tu)*e/fr,t,rs-e),hr=(n,e,t)=>n.map((i,s)=>ss(i,e[s],zi(t,0,1))),_n=n=>[n>>16,n>>8&255,n&255],jn=(n,e)=>n.map(t=>t*e),On=_n(16383487),Un=_n(8765424),Oi=_n(4491986);function ff(n,e){let t=0;for(;t+2<n.length&&n[t+1][0]<e;)t++;let[i,s]=n[t],[r,o]=n[t+1];return ss(s,o,zi((e-i)/(r-i),0,1))}function w0(){let n=[],e=[],t=[],i=Kt(),s=Kt(),r=Kt(-.7,.74,.27).normalize();function o(u,f){n.push(u.x,u.y,u.z),t.push(...u.cover||[-1,0]),e.push(zi(f[0],0,255),zi(f[1],0,255),zi(f[2],0,255))}function a(u,f,d,m,x=m,g=m){o(u,m),o(f,x),o(d,g)}function l(u,f,d,m,x,g=1){let p=i.subVectors(f,u).cross(s.subVectors(d,u)).normalize();p.x*u.x+p.y*(u.y-df)+p.z*(u.z-rs)>0&&p.negate();let y=zi(.31+.72*p.dot(r)+.23*p.y,0,1);a(u,f,d,jn(hr(m,x,y),g))}function c(u,f,d,m,x,g=x){a(u,f,d,x,x,g),a(u,d,m,x,g,g)}function h(){let u=new Ot;return u.setAttribute("position",new ot(n,3)),u.setAttribute("color",new ko(e,3,!0)),u.setAttribute("uv",new ot(t,2)),u.computeBoundingSphere(),u}return{face:a,lit:l,quad:c,finish:h}}function T0(){let n=713821,e=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,t=()=>2*e()-1,i=w0(),s=w0();function r(x,g,p,y,S,v=!1){let T=x[0][0],A=x.at(-1)[0],b=Array.from({length:g+1},(M,_)=>{let w=(_+(_===0||_===g?0:t()*.24))/g,I=ss(T,A,w),D=ff(x,I)+t()*(v?8:6),U=In(w*63)+.67*In(w*102+1.6)+.37*t();return{t:w,x:I,y:D,fluting:U,drift:t()}}),E;for(let M=0;M<=p;M++){let _=b.map(({t:w,x:I,y:D,fluting:U,drift:F},B)=>{let Y=M/p,k=Y*(.45+.55*Y),j=In(18*w+k*1.3)+.49*In(37*w-k),le=ss(D,S,k)+Y*(1-Y)*(22*t()-j*52),ae=I+k*(236*(w-.59)-54+F*10)+In(Y*6)*U*4,we=y-(v?14:12)*k-2*j-1.17*U-.32*t(),ie=Pn(ae,le,we),ee=b[Math.max(0,B-1)],Z=b[Math.min(g,B+1)],V=(Z.y-ee.y)/(Z.x-ee.x),W=zi(V*.38+.24*(ee.fluting-Z.fluting),-.5,.5),ne=.17*Math.cos(14*Y+4*w+j*1.3),me=.61+.165*U+.11*j-.185*Math.abs(V)+ne+(M===0?.23:0)+.43*k+.09*t(),oe=.612-.243*Math.tanh((w-.54)*14)-W*.74+.13*F+.12*t();return ie.cover=[zi(me,.01,1),zi(oe,0,1)],ie});if(E)for(let w=0;w<g;w++){let I=E[w],D=E[w+1],U=_[w+1],F=_[w];i.lit(I,D,U,Un,On),i.lit(I,U,F,Un,On)}E=_}}r([[-451,321],[-93,248],[15,300],[87,244],[109,259],[183,226],[243,307],[288,290],[372,354],[683,395]],41,3,82,601,!0),r([[282,372],[551,295],[687,238],[746,252],[834,174],[871,200],[904,190],[942,241],[1060,149],[1108,183],[1172,157],[1249,254],[1520,283],[1944,295]],59,3,80,595,!0),r([[458,360],[671,318],[743,292],[772,300],[860,241],[945,267],[1013,226],[1058,242],[1205,194],[1354,334],[1560,371]],43,3,64,555,!0),r([[-205,471],[41,387],[140,369],[234,296],[292,290],[345,242],[388,221],[410,191],[440,199],[512,130],[524,136],[553,103],[577,122],[588,121],[607,150],[635,136],[656,144],[689,202],[701,198],[725,241],[754,268],[793,286],[804,327],[875,351],[1029,411],[1224,443]],81,6,50,531);let o=[[-300,499],[48,515],[181,501],[319,484],[401,497],[476,459],[550,472],[614,445],[678,453],[723,448],[770,428],[838,418],[884,402],[1030,423],[1370,387]],a=x=>ff(o,x),l=-282;for(;l<1240;){let x=l+9+e()*24,g=l<747&&x>641,p=g?27.55:25.5+1.43*In(l*.031)+1.35*e(),y=a(l)+(g?0:t()*6),S=a(x)+(g?0:t()*6),v=jn(_n(1527185),.69+.43*e()),T=Pn(l-1,y,p),A=Pn(ss(l,x,.54),ss(y,S,.5)+t()*3,p-.3-e()*.42),b=Pn(x+1,S,p+.1),E=ur(l-12,p-.85,Qn-.8),M=ur(ss(l,x,.55)-6,p-1.35,Qn-.8),_=ur(x+2,p-.96,Qn-.8);i.quad(T,A,M,E,jn(v,1.18),_n(3702724)),i.quad(A,b,_,M,jn(v,.76),_n(2186660));let w=Pn(l-1,y-16,30.7),I=Pn(x+1,S-19,31),D=hr(On,Un,e()*.4);i.face(T,A,w,D),i.face(A,b,I,On),i.face(w,A,I,D);let U=T.clone().lerp(E,.04+e()*.2);U.z+=.21,i.face(T,T.clone().lerp(A,.73),U,D,D,Oi);let F=Pn(l-2,a(l)-42+13*In(.018*l),34),B=Pn(x+2,a(x)-42+13*In(.018*x),34);if(i.quad(F,B,I,w,Un,D),!g){let Y=Pn(l-37,y+137+19*In(l*.069),p-2.16);i.face(T,Y,E,jn(v,1.13),v,Oi),i.face(Y,E,ur(l-53,p-4,Qn-.13),jn(v,1.37),Oi,Un)}l=x}i.quad(Pn(-295,525,33),Pn(1250,477,33),ur(1250,33,Qn-1),ur(-295,33,Qn-1),Oi,_n(2121901));function c(x,g,p,y,S,v,T){let A=x.at(-1)[0],b;for(let E=0;E<5;E++){let M=[];for(let _=0;_<=g;_++){let w=_/g,I=ss(x[0][0],A,w),D=E*.25,U=p-y*(.78*D+.18*In(31*w)+.12*t()),F=ff(x,I)+t()*9+In(117*w)*7,B=I-D*(86+38*In(31*w))+t()*7,Y=Pn(B,F,U);if(Y.y=ss(Y.y,Qn-1,D),E>0&&E<4&&(Y.y+=t()*.81),p>=10&&p<21&&(Y.cover=[-1,(1-D)*(p>16?1:.72)]),M.push(Y),E&&_){let k=b[_-1],j=b[_],le=Y,ae=M[_-1],we=.91+e()*.15;if(E===1&&p<10&&k.x>31){let ie=.17+.085*In(_*2.55),ee=k.clone().lerp(ae,ie),Z=j.clone().lerp(le,.17+.085*In((_+1)*2.55));i.quad(k,j,Z,ee,jn(Un,.84),v),i.lit(ee,Z,le,S,v,we),i.lit(ee,le,ae,S,v,we);continue}if(i.lit(k,j,le,S,v,we),i.lit(k,le,ae,S,v,we),E===1&&e()<T){let ie=k.clone().lerp(ae,.17+e()*.26);p>=20&&(ie.z+=.14,i.face(k,j,ie,Un,On,v))}}}b=M}}c([[-320,459],[42,572],[185,611],[300,629],[462,734]],22,24,4,_n(1463710),Oi,.76),c([[695,828],[756,734],[843,625],[914,558],[996,456],[1103,356],[1246,280],[1399,116],[1477,67],[1610,-125],[2900,-538]],57,19,4.9,_n(336723),_n(1066372),.11),c([[729,970],[879,838],[936,815],[1137,702],[1298,508],[1410,455],[1605,296],[1760,252],[1964,89],[2900,-51]],44,13.8,4,_n(401227),_n(734830),.02),c([[946,1050],[1274,888],[1474,839],[1552,780],[1639,752],[1771,653],[2360,528],[3e3,220]],44,9.2,1.61,_n(137274),_n(735342),.65);for(let x=0;x<30;x++){let g=x===0?695:120+e()*762,p=x===0?14.56:11+e()*13.5,y=ur(g,p,Qn+.1+e()*.19),S=x===0?2.84:.28+e()**3*1.48,v=[];for(let T=0;T<7;T++){let A=b0*T/7,b=S*(.69+.37*e());v.push(Kt(y.x+S0(A)*b,y.y-.09*e(),y.z+.29*In(A)*b))}for(let T=0;T<7;T++){let A=v[T],b=v[(T+1)%7];i.face(A,b,y,hr(On,Un,.44*e())),i.quad(A,b,Kt(b.x,Qn-.14,b.z),Kt(A.x,Qn-.14,A.z),Un,Oi)}}let h=_n(335431),u=_n(2516134),f=x=>{let g=Math.max(Math.abs(x.x-.32)-2.96,0),p=Math.max(Math.abs(x.z-.05)-.84,0),y=Math.exp(-Math.sqrt(g*g+p*p)*6);return hr(hr(On,Un,.32*e()),_n(4490696),y*.89)},d=[Kt(-10,-.366,-1.06),Kt(3.21,-.366,-1.05),Kt(3.21,-.366,1.1),Kt(-10,-.366,1.1)];s.quad(...d,On,Oi);function m(x,g,p,y){let S=[],v=Kt(x,y,g),T=t()*.17;for(let A=0;A<6;A++){let b=T+A*b0/6,E=p*(.9+.19*e());S.push(Kt(x+S0(b)*E,y-.055*e(),g+In(b)*E))}for(let A=0;A<6;A++){let b=S[A],E=S[(A+1)%6];if(s.face(b,E,v,f(b),f(E),f(v)),(E.x-b.x)*(rs-b.z)+(E.z-b.z)*b.x>=0)continue;let M=b.clone().add(Kt(0,-.062-.089*e(),0)),_=E.clone().add(Kt(0,-.083-.115*e(),0)),w=M.clone().add(Kt(-2.29,-9,.16)),I=_.clone().add(Kt(-2.29,-9,.16));s.quad(b,E,_,M,hr(Un,On,.35),Oi);let D=hr(h,u,zi(.14+e()*.41+(E.z-b.z)/p*.36,0,1)),U=M.clone().lerp(w,.071+.44*e()),F=M.clone().lerp(_,.069+e()*.28),B=e()<.36;s.face(M,F,U,B?Un:jn(D,1.68),B?Oi:jn(D,1.17),jn(D,.77)),s.face(F,_,U,D,D,D),s.face(U,_,I,D,D,jn(D,.21)),s.face(U,I,w,D,jn(D,.21),jn(D,.21))}}for(let x=-7;x<3.22;){let g=.275+e()*.353;m(x,.965+t()*.102,g,-.303-.109*e()),x+=1.12*g}for(let x=0;x<9;x++)m(3.1+t()*.09,.91-x*.36,.349+e()*.143,-.37-.141*e());for(let x=0;x<15;x++)m(-3.1-1.1*e(),-2.04+3.03*e(),.27+.37*e(),-.35+.41*e());for(let[x,g,p]of[[-3.5,.87,.6],[-2.78,1.09,.42],[-2.52,1.21,.23],[2.61,1.16,.46],[3.08,1.09,.37]]){let y=Kt(x,-.31+p*.21,g),S=Kt(x-p,-.4,g+.03),v=Kt(x+.59*p,-.36,g-.128),T=Kt(x+.77*p,-.364,g+.133);s.face(S,v,y,On,Un,On),s.face(y,v,T,On,Un,Oi),s.face(S,y,T,On,On,Un)}return{land:i.finish(),near:s.finish()}}var mf=`
vec4 aerial(vec3 pigment,float dist,vec3 world){
  float altitude=world.y;
  float depth=smoothstep(20.,76.,dist);
  float low=1.-smoothstep(-17.,8.,altitude);
  float mist=.59*depth+.40*low*smoothstep(16.,28.,dist);
  vec3 airlight=mix(vec3(.51,.774,1.),vec3(.865,.943,1.),low);
  float coc=clamp(1.-focus/max(dist,.001),0.,1.);
  vec3 color=mix(pigment,airlight,mist);
  if(dist>29.){
    vec2 breeze=vec2(world.x*.006-seconds*.004,altitude*.022);
    float strand=texture2D(details,breeze).b;
    float belt=abs(altitude-4.65+4.85*(strand-.5));
    float fog=smoothstep(28.,49.,dist)*(1.-smoothstep(1.,9.7,belt));
    color=mix(color,vec3(.896,.96,1.),(.28+.54*strand)*fog);
  }
  // Project the mist onto the sightline, fading it out in front of the
  // plunge pool. The rocks, water and falling stream share this volume.
  if(altitude<1.&&dist>17.){
    vec3 ray=world-cameraPosition;
    vec3 center=vec3(26.9,-16.46,-18.5);
    float plane=(center.z-cameraPosition.z)/min(-.1,ray.z);
    vec3 delta=(cameraPosition-center)+ray*plane;
    vec2 drift=delta.xy*.0037-vec2(.009,.006)*seconds;
    float billow=texture2D(details,drift*11.).b;
    float radius=length((delta.xy-vec2(.42,1.1))*vec2(.132,.163));
    float vapor=1.-smoothstep(.045,1.3,radius+.7*(billow-.54));
    color=mix(color,vec3(.91,.98,1.),vapor*smoothstep(17.,22.3,dist));
  }
  return vec4(color,coc*coc*coc);
}
`,E0=`
  varying vec3 pigment,world;
  varying vec2 cover;
  varying float dist;
  void main(){
    world=position;
    pigment=color;
    cover=uv;
    vec4 view=modelViewMatrix*vec4(position,1.);
    dist=-view.z;
    gl_Position=projectionMatrix*view;
  }`,A0=`
  varying vec3 pigment,world;
  varying vec2 cover;
  varying float dist;
  uniform float focus,seconds;
  uniform sampler2D details;
  ${mf}
  // Two tilted projections break up the snow line in world space. The
  // large wind scours and the finer fractures move with the actual ridges.
  vec3 mountains(vec2 p){
    vec2 stratum=vec2(p.x+.32*p.y,p.y-.17*p.x);
    vec2 g=texture2D(details,stratum*vec2(.043,.021)).ba-.5;
    vec2 cleft=texture2D(details,stratum*vec2(.164,.081)+g*.075).ba-.5;
    vec2 talus=texture2D(details,(p+cleft*.67)*vec2(.29,.58)).ba-.5;
    vec2 snowdrift=texture2D(details,stratum*vec2(1.27,.31)+.26*talus).ba-.5;
    float mantle=cover.x+g.x*.73+cleft.x*.71+talus.x*.34+snowdrift.x*.29+
       g.y*.37+.15*(pigment.r-.75);
    float light=clamp(cover.y+.23*(pigment.r-.74)+.42*g.y+.28*cleft.y+.14*talus.y,0.,1.);
    float rim=smoothstep(.31,.98,light);
    vec3 basalt=mix(vec3(.021,.088,.189),vec3(.312,.497,.668),light);
    basalt+=.18*cleft.x+.123*talus.y+.072*talus.x;
    vec3 ice=mix(vec3(.315,.572,.832),vec3(.992,1.,1.),rim);
    ice+=.073*cleft.y+.088*talus.y+.116*snowdrift.y;
    float snow=smoothstep(.394,.475,mantle);
    return mix(basalt,ice,snow);
  }

  vec3 outcrop(vec3 face,vec2 p){
    vec2 faults=texture2D(details,p*vec2(.095,.052)).ba-.5;
    vec2 schist=vec2(p.x+.33*p.y,p.y-.57*p.x);
    vec2 seams=texture2D(details,schist*vec2(.187,.498)+faults*.18).ba-.5;
    vec2 fissure=texture2D(details,schist*vec2(.93,1.83)+.11*seams).ba-.5;
    float dark=1.-smoothstep(.29,.79,face.r);
    float broken=.094*faults.y+.068*seams.y+.083*fissure.y+.062*seams.x;
    vec3 color=face+broken*vec3(.58,.88,1.)*(.38+.62*dark);
    float chip=smoothstep(.255,.443,seams.y+.4*fissure.x);
    color+=chip*vec3(.044,.075,.097)*dark;
    #ifdef FOREGROUND
      float drift=smoothstep(-1.27,-.447,world.y+.24*seams.y);
      float dust=smoothstep(.297,.582,faults.x+.5*seams.x+fissure.x*.28);
      color+=vec3(.25,.35,.44)*dark*drift*(.81*dust+chip*.49);
    #else
      float edge=cover.y;
      float deposit=smoothstep(.74,.99,.71*edge+.44*faults.x+.41*seams.y+.29*fissure.x+.26*face.b);
      color=mix(color,vec3(.512,.752,.955),dark*deposit*edge);
      color+=vec3(.094,.153,.205)*edge*edge;
      color+=vec3(.108,.156,.173)*smoothstep(.48,.74,.65*face.b+.4*seams.x+.23*fissure.y)*dark;
    #endif
    return max(vec3(.01,.047,.126),color);
  }
  void main(){
    #ifdef FOREGROUND
      vec2 p=vec2(world.x-.249*world.y-.63*world.z,world.y+.32*world.x);
      vec3 color=outcrop(pigment,2.1*p);
      color=mix(color,vec3(.008,.068,.176),smoothstep(.6,4.2,-world.y)*.72);
      float contact=length(max(abs(world.xz-vec2(.32,.05))-vec2(2.95,.84),0.));
      color*=1.-.26*exp(-7.*contact);
      gl_FragColor=vec4(color,1.);
    #else
      vec2 p=vec2(world.x+.39*world.z,world.y+.148*world.z);
      vec3 surface=cover.x<0.?outcrop(pigment,p):mountains(p);
      gl_FragColor=aerial(surface,dist,world);
    #endif
  }`,C0=`
  varying vec2 tex;
  void main(){tex=position.xy*.5+.5;gl_Position=vec4(position.xy,1.,1.);}`,EM=`
  varying vec2 tex;
  uniform vec4 viewRect;
  uniform float seconds;
  uniform sampler2D details;
  void main(){
    vec2 p=tex*viewRect.xy+viewRect.zw;
    float altitude=smoothstep(-95.,402.,p.y);
    vec3 color=mix(vec3(.029,.351,.697),vec3(.77,.897,.983),altitude);
    float d=distance(p,vec2(143.,85.));
    color+=vec3(.42,.258,.098)*exp(-.006*d)+vec3(.209,.125,.054)*exp(-abs(d-44.)*.038);
    // A high cirrus layer crosses the illuminated edge of a lower bank.
    vec2 wind=vec2(p.x-2.15*seconds,p.y+.095*p.x);
    vec2 q=wind*vec2(.00078,.00162);
    vec2 billow=texture2D(details,q+vec2(.11,.23)).ba-.5;
    vec2 wisp=texture2D(details,q*vec2(3.8,4.7)+billow*.067).ba-.5;
    float feather=texture2D(details,wind*vec2(.0016,.015)+wisp*.096).b-.5;
    float mass=billow.x+.48*wisp.x+.16*feather+.22*altitude;
    float density=smoothstep(.01,.29,mass);
    float rim=texture2D(details,q+vec2(.081,.186)).b;
    vec3 clouds=mix(vec3(.583,.77,.927),vec3(.992,1.,1.),clamp(.42+rim+billow.y-.67*mass,0.,1.));
    float cirrus=smoothstep(.27,.69,wisp.y+.5*feather+.2);
    color=mix(color,vec3(.97,.982,1.),cirrus*.26);
    color=mix(color,clouds,density*.93*smoothstep(52.,218.,d));
    color=mix(color,vec3(.992,.998,1.),1.-smoothstep(34.5,36.5,d));
    gl_FragColor=vec4(color,1.);
  }`,R0=`
  varying vec3 world;
  varying vec2 st;
  varying float dist;
  void main(){
    world=position;st=uv;
    vec4 view=modelViewMatrix*vec4(position,1.);
    dist=-view.z;
    gl_Position=projectionMatrix*view;
  }`,AM=`
  varying vec3 world;
  varying vec2 st;
  varying float dist;
  uniform float focus,seconds;
  uniform sampler2D details;
  ${mf}
  void main(){
    vec2 p=world.xz;
    vec2 wind=vec2(.006,.017)*seconds;
    vec2 swell=texture2D(details,p*vec2(.004,.048)+wind).rg;
    float glint=texture2D(details,p*vec2(.0011,.042)-wind).r;
    float farShore=smoothstep(10.,27.,dist);
    float u=355.+282.*world.x/dist;
    float reflected=abs(u-689.+52.*(swell.x-.5));
    vec3 water=mix(vec3(.014,.236,.55),vec3(.255,.588,.886),farShore);
    water+=.09*(glint-.48)+.094*(swell.y-.5);
    water+=vec3(.31,.31,.21)*(1.-smoothstep(0.,74.,reflected))*(.18+.82*farShore)*swell.x;
    water=mix(water,vec3(.842,.946,1.),.54*smoothstep(.68,.84,glint*.73+swell.x*.27));
    // Sea spray at the foot of the falls.
    float foam=length((p-vec2(26.9,-18.5))*vec2(.215,.45));
    water=mix(water,vec3(.86,.956,1.),1.-smoothstep(.32,1.3,foam+.46*swell.x));
    gl_FragColor=aerial(water,dist,world);
  }`,CM=`
  varying vec3 world;
  varying vec2 st;
  varying float dist;
  uniform sampler2D details;
  uniform float seconds,focus;
  ${mf}
  void main(){
    float stream=texture2D(details,vec2(.13*st.x,.055*st.y-seconds*.064)).r;
    float flow=texture2D(details,vec2(.085*st.x,.029*st.y-seconds*.049)).g;
    float froth=texture2D(details,vec2(world.x*.84,st.y*.74-seconds*.49)).b;
    float edge=abs(st.x-.5)*2.;
    if(edge>.936+.25*(froth-.5))discard;
    float band=sin(st.x*32.+st.y*4.)*.11+.17*flow+.29*(froth-.5)-.27*edge*edge;
    vec3 water=mix(vec3(.32,.69,.975),vec3(1.),clamp(.329+stream*.71+band,0.,1.));
    water=mix(water,vec3(.97,.994,1.),smoothstep(.71,.97,st.y));
    gl_FragColor=aerial(water,dist,world);
  }`,RM=`
  uniform sampler2D vista;
  uniform vec2 radius;
  uniform float shade;
  varying vec2 tex;
  void main(){
    vec4 core=texture2D(vista,tex);
    vec2 r=radius*core.a;
    vec3 color=core.rgb*2.;
    #ifdef COMPACT
      color+=texture2D(vista,tex+r*vec2(.77,0.)).rgb;
      color+=texture2D(vista,tex+r*vec2(-.77,0.)).rgb;
      color+=texture2D(vista,tex+r*vec2(.385,.666)).rgb;
      color+=texture2D(vista,tex+r*vec2(.385,-.666)).rgb;
      color+=texture2D(vista,tex+r*vec2(-.385,.666)).rgb;
      color+=texture2D(vista,tex+r*vec2(-.385,-.666)).rgb;
      color*=.125;
    #else
    color+=texture2D(vista,tex+r*vec2(.28,.07)).rgb;
    color+=texture2D(vista,tex+r*vec2(-.32,.32)).rgb;
    color+=texture2D(vista,tex+r*vec2(-.08,-.54)).rgb;
    color+=texture2D(vista,tex+r*vec2(.44,.54)).rgb;
    color+=texture2D(vista,tex+r*vec2(-.74,-.13)).rgb;
    color+=texture2D(vista,tex+r*vec2(.73,-.43)).rgb;
    color+=texture2D(vista,tex+r*vec2(-.31,.86)).rgb;
    color+=texture2D(vista,tex+r*vec2(-.49,-.82)).rgb;
    color*=.1;
    #endif
    float veil=smoothstep(.401,.697,tex.x+.13*(tex.y-.5));
    float type=1.-smoothstep(.0,.32,length((tex-vec2(.705,.55))*vec2(1.,.73)));
    color=mix(color,vec3(.008,.069,.202),shade*(.37*veil+.32*type));
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    gl_FragColor=vec4(color+(grain-.5)*.017,1.);
  }`;function IM(){let n=[],e=[],t=[];for(let[s,r,o]of[[677,3,-21],[687,8,-18],[699,15,-17],[711,9,-12],[720,4,-13],[728,1.9,-8]]){let a=n.length/3;for(let l=0;l<=10;l++){let c=l/10;for(let h of[-1,1]){let u=s+o*c+Math.sin(.139*s+7*c)*2*c+h*r*.5*(.98-.53*c+1.03*c*c),f=448+(s-686)*.047+16*c+253*c*c,d=Pn(u,f,26.83-3.75*c);n.push(d.x,d.y,d.z),e.push(.5+.5*h,c)}if(l>0){let h=a+l*2;t.push(h-2,h-1,h,h,h-1,h+1)}}}let i=new Ot;return i.setAttribute("position",new ot(n,3)),i.setAttribute("uv",new ot(e,2)),i.setIndex(t),i}function PM(){let n=[],e=[];for(let[i,s,r,o]of[[251,190,14.9,23],[195,236,12.85,20]])for(let a of[-1,1]){let l;for(let[c,h,u,f]of[[0,0,0,8],[.45,-7,.15,4.7],[1,-4,-.06,0]]){let d=Pn(i+a*c*o,s+h,r+u),m=Pn(i+a*c*o,s+h+f,r+u+.13),x=(g,p,y,S,v,T)=>{n.push(...g.toArray(),...p.toArray(),...y.toArray()),e.push(S,i,v,i,T,i)};l&&(x(l.tip,l.edge,d,l.s,l.s,c),x(l.edge,m,d,l.s,c,c)),l={tip:d,edge:m,s:c}}}let t=new Ot;return t.setAttribute("position",new ot(n,3)),t.setAttribute("uv",new ot(e,2)),t}var LM=`
  uniform float seconds;
  void main(){
    float t=seconds*.37+uv.y*.025;
    vec3 p=position;
    p.x+=1.74*sin(t);
    p.y+=.36*cos(t*1.24)+uv.x*.34*sin(t*9.)*smoothstep(.18,.85,sin(t*1.27));
    p.z+=.44*cos(t);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`;function DM(){let t=new Uint8Array(262144),i=1147,s=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,r=new Float32Array(65536),o=new Float32Array(65536),a=h=>h*h*(3-2*h);for(let h=4,u=1;h<=256;h*=2,u*=.62){let f=Float32Array.from({length:h*h},()=>s()-.5),d=256/h;for(let m=0;m<256;m++){let x=Math.floor(m/d),g=x*h,p=(x+1)%h*h,y=a(m/d-x);for(let S=0;S<256;S++){let v=m*256+S,T=Math.floor(S/d),A=(T+1)%h,b=a(S/d-T),E=(f[g+T]*(1-b)+f[g+A]*b)*(1-y)+(f[p+T]*(1-b)+f[p+A]*b)*y;r[v]+=u*E,o[v]+=u*(.19-Math.abs(E))}}}let l=h=>Math.min(255,Math.max(0,128+230*h));for(let h=0;h<65536;h++)t[4*h]=s()*256,t[4*h+1]=s()*256,t[4*h+2]=l(r[h]*.83),t[4*h+3]=l(o[h]*1.41);let c=new qn(t,256,256);return c.wrapS=c.wrapT=si,c.generateMipmaps=!0,c.minFilter=An,c.magFilter=jt,c.needsUpdate=!0,c}function UM(n,e,t,i){let s=i?41e4:84e4,r=Math.min(t*.85,Math.sqrt(s/(n*e)));return[Math.max(1,Math.floor(n*r)),Math.max(1,Math.floor(e*r))]}function I0(n,e){let t=new en,i=new en,s=new en,r=new Ht(50,1,.12,165),o=new Dn(1,1,{depthBuffer:!0,stencilBuffer:!1}),a=new Ot;a.setAttribute("position",new ot([-1,-1,0,3,-1,0,-1,3,0],3));let l={seconds:{value:0},focus:{value:rs},details:{value:DM()},viewRect:{value:new lt},vista:{value:o.texture},radius:{value:new rt},shade:{value:1}};function c(y,S,v,T,A,b={}){let E=new Ne(v,new bt({uniforms:l,vertexShader:T,fragmentShader:A,side:pn,...b}));return E.name=S,y.add(E),v===a&&(E.frustumCulled=!1),E}let{land:h,near:u}=T0(),f={depthWrite:!1,depthTest:!1};c(t,"Arctic sky",a,C0,EM,{depthWrite:!1}).renderOrder=2,c(t,"Fjord",h,E0,A0,{vertexColors:!0});let d=new zt(390,40).rotateX(-Math.PI/2).translate(76,Qn,-15.4);c(t,"Sea",d,R0,AM),c(t,"Cataract",IM(),R0,CM),c(t,"Gulls",PM(),LM,"void main(){gl_FragColor=vec4(1.,1.,1.,.19);}"),c(i,"Lens",a,C0,RM,{...f,defines:e?{COMPACT:1}:{}}),c(s,"Basalt",u,E0,A0,{vertexColors:!0,defines:{FOREGROUND:1}});let m=!1;function x(y,S){let[v,T]=UM(y,S,n.getPixelRatio(),e);o.setSize(v,T);let A=Math.min(2.45,Math.max(1.05,S*.00193));l.radius.value.set(A/y,A/S),l.shade.value=y>S?1:0,m=!0}function g(y,S,v,T,A,b,E,M,_){m||x(M,_);let{width:w,height:I,scale:D}=S,U=M<=_?Math.min(-.02*w,Math.max(M-w+10*D,M*.55-585*D)):Math.min(-.005*w,Math.max(S.x,85-100*D)),F=Math.max(S.y,-.045*I),B=v.sx+(1-b)*(U-S.x+T*D*(31+.32*fr/rs)),Y=v.sy+(1-b)*(S.y-F+A*D*(-17+.15*fr/rs));r.position.copy(y.position),r.quaternion.copy(y.quaternion);let k=r.near/v.focal;r.projectionMatrix.makePerspective(-B*k,(M-B)*k,(_-Y)*k,-Y*k,r.near,r.far),r.projectionMatrixInverse.copy(r.projectionMatrix).invert();let j=fr/v.focal;l.viewRect.value.set(M*j,-_*j,tu-B*j,pf+Y*j),l.focus.value=Math.max(.1,v.d),l.seconds.value=E,n.setRenderTarget(o),n.clear(),n.render(t,r),n.setRenderTarget(null),n.setViewport(0,0,M,_),n.render(i,r),n.render(s,y)}function p(){m&&o.dispose(),m=!1}return{draw:g,resize:x,release:p}}function P0(){let n=new en,e=[[],[]];function t(u,f,d,m,x,g,p,y=!1){let S=new En(m,x,g).translate(u,f,d);S.clearGroups();let v=new qe(p),T=new Float32Array(S.attributes.position.count*3);for(let A=0;A<T.length;A+=3)v.toArray(T,A);S.setAttribute("color",new Ut(T,3)),e[+y].push(S)}let i=new yi(15661823,4417950,1.62),s=new Zn(13889279,3.1);s.position.set(-4,5,1);let r=new Zn(12245503,1.24);r.position.set(1,2,5),n.add(i,s,r);let o=Bn/2,a=3364745,l=532033,c=11720436,h=10152703;t(.32,-.27,.05,5.78,.2,1.58,l),t(.32,-.145,.05,5.94,.12,1.71,a),t(.32,-.045,.05,6.04,.09,1.78,c),t(.32,-.15,.915,5.92,.061,.025,l);for(let u of[-1,1])t(.32+u*2.46,-.15,.934,.67,.027,.02,h,!0),t(.32+u*2.06,-.15,.934,.05,.027,.02,h,!0);for(let u=-3;u<=3;u++)t(.32+u*.72,-.148,.938,.42,.016,.01,7511754,!0);t(0,o+.087,-.21,4.97,4.75,.34,l),t(0,o+.07,-.058,4.77,4.59,.051,a);for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++)t(f*1.466,o+u*1.46,-.024,1.45,1.444,.019,1258341);t(0,4.53,-.016,4.85,.17,.165,c),t(0,4.635,-.052,4.51,.04,.12,14940927,!0),t(0,4.53,.07,.94,.07,.02,l);for(let u=-1;u<=1;u++)t(.12*u,4.53,.087,.064,.036,.02,h,!0);for(let u of[-1,1]){let f=u*2.36;t(f,2.2,-.01,.21,4.42,.16,c),t(f,2.2,.077,.12,3.84,.03,l),t(f,2.2,.096,.027,3.5,.018,14940927,!0);for(let d of[.23,4.17])t(f,d,.063,.275,.46,.17,a),t(f,d,.159,.12,.168,.035,l),t(f,d,.18,.067,.063,.016,h,!0)}return e.forEach((u,f)=>{let d=f?new Zt({vertexColors:!0}):new rn({vertexColors:!0,roughness:.54,metalness:.22});n.add(new Ne(ui(u),d)),u.forEach(m=>m.dispose())}),n}function gf(n,e,t,i,s,r,o,a,l,c=0){n.position.set(e,t,i),n.rotation.x=c;let h=n.near/s;n.projectionMatrix.makePerspective(-r*h,(a-r)*h,(l-o)*h,-o*h,n.near,n.far),n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),n.updateMatrixWorld()}var ba=1.16,iu=2.36,{lerp:ho,smoothstep:nu}=It;function L0({w:n,h:e,cx:t,bottom:i,side:s,x:r,y:o,phase:a,fov:l,goal:c,turn:h,detour:u}){let f=nu(a,0,1),d=nu(a,0,.52),m=ho(7.92,c.z,f),x=m-3.34,g=s*4.58/Bn,p=ho(g,e*.5/Math.tan(l*Math.PI/360),nu(a,0,.81)),y=ho(t-r*s/Bn,n/2,d),S=ho(i+o*s/Bn,e/2,d),v=ho(r,c.x,f)+u*Math.sin(Math.PI*f)**2,T=ho(o,c.y,f)+.46*Math.sin(Math.PI*f),A=h*nu(a,.54,1),b=p/Math.max(.001,x);return{eyeX:v,eyeY:T,z:m,d:x,pitch:A,sx:y,sy:S,focal:p,pixels:b,middleX:y-v*b,middleY:S+(Bn/2-T)*b}}var Sa=Bn/2,su=It.clamp,vf=`
  varying vec2 st;
  void main(){
    st=uv*2.-1.;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`;function FM(n,e){let t=new bt({transparent:!0,depthWrite:!1,uniforms:{clock:e,age:{value:1}},vertexShader:vf,fragmentShader:`
    uniform float clock,age;
    varying vec2 st;
    void main(){
      vec2 p=st*1.28;
      float edge=max(abs(p.x),abs(p.y))-1.;
      float u=abs(p.x)>abs(p.y)?p.y:p.x;
      float k=sin(35.*u+clock*2.5)*sin(20.*u-clock*3.7);
      float d=abs(edge+.0025*k);
      float line=1.-smoothstep(.009,.013+fwidth(d)*.5,d);
      float rays=exp(-d*42.)*(.55+.14*k)+.39*exp(-d*12.);
      float wave=exp(-pow(abs(edge-.25*age)*27.,2.))*sin(age*3.14159)*.36;
      float a=(max(line,rays)+wave)*(1.-smoothstep(.20,.28,d));
      vec3 tint=mix(vec3(.76,.89,1.),vec3(1.),smoothstep(.18,.97,a));
      gl_FragColor=vec4(tint,a);
    }`}),i=new Ne(new zt(Bn*1.28,Bn*1.28),t);i.position.y=Sa,i.renderOrder=2,n.add(i);let s=new Ne(new zt(6.3,2.1),new bt({transparent:!0,depthWrite:!1,vertexShader:vf,fragmentShader:`varying vec2 st;void main(){
      float beam=exp(-abs(st.y)*5.)*(1.-smoothstep(.58,1.,abs(st.x)));
      gl_FragColor=vec4(.89,.94,1.,.64*beam);
    }`}));s.position.y=.004,s.rotation.x=-Math.PI/2,n.add(s);let r=Hl(Sa,16777215);return r.position.y=Sa,n.add(r),o=>{r.userData.progress(o),t.uniforms.age.value=su(o,0,1)}}function xf(n,e,t){let i=new Ne(new zt(e,t),new bt({transparent:!0,depthWrite:!1,vertexShader:vf,fragmentShader:`varying vec2 st;void main(){
      gl_FragColor=vec4(.06,.045,.13,.74*pow(max(0.,1.-dot(st,st)),2.));
    }`}));return i.rotation.x=-Math.PI/2,i.renderOrder=1,n.add(i),i}function NM(n){let e=cr({bot:!0,polar:!0});n.add(e.root);let t=xf(n,1.9,.93),i=[xf(n,.57,.61),xf(n,.57,.61)],s=new yi(15005183,5275049,1.5),r=new Zn(15202047,3.45);r.position.set(-4,3,-1);let o=new Zn(11984639,1.24);o.position.set(2,5,4);let a=new _i(12578815,4,5,1.4);return n.add(s,r,o,a),(l,c,h,u)=>{let f=hf(l,h,u);e.update(c,f);let d=e.root.position,m=It.smoothstep(d.z,-.52,.38);s.intensity=2.1-1.19*m,r.intensity=1.25+2.42*m,o.intensity=1.8-.56*m,a.position.set(Sa,1.62,0),a.intensity=m*2.5,t.position.set(d.x+.09,.006,d.z);for(let x=0;x<2;x++){let g=f.gait.feet[x],p=i[x];p.position.copy(g.p).applyQuaternion(e.root.quaternion).add(d),p.scale.setScalar(1+(p.position.y-.133)*2),p.position.y=.008}}}function D0(n,e,t,i,s,r,o){let a=new en,l=P0(),c=new en,h=new Ct;c.add(h);let u=new Ht(50,1,.025,60),f=new Ht(50,1,.025,60),d={value:0},m=FM(h,d),x=NM(a),g=I0(n,o),p=matchMedia("(prefers-reduced-motion: reduce)"),y,S=!0,v=null,T=0,A=0,b=0,E=0,M=0,_,w,I,D=null,U,F=document.getElementById("opening");function B(ie){ie.isPrimary&&(E=su(2*ie.clientX/innerWidth-1,-1,1),M=su(2*ie.clientY/innerHeight-1,-1,1))}function Y(){E=M=0}F.addEventListener("pointerdown",B),F.addEventListener("pointermove",B,{passive:!0}),F.addEventListener("pointerleave",Y),F.addEventListener("pointercancel",Y),p.addEventListener("change",()=>{S=!0});function k(){y=y0(innerWidth,innerHeight),g.resize(innerWidth,innerHeight),S=!0}function j(ie,ee,Z,V){_=ie,w=ee,I=Z,U=V,T=A=b=E=M=0,v=null,D=null,k(),i.preview(_[0],_,!0),we(0)}function le(){let ie=(Math.max(0,T-ba)+iu*.52)%eu;D={age:0,detour:hf(ie).eye.x<0?.87:-.87}}function ae(ie,ee){if(p.matches&&!S&&!D||!S&&!D&&v!=null&&ie-v<1e3/40-1)return;let Z=v==null?0:su((ie-v)/1e3,0,D?.22:.1);v=ie;let V=1-Math.exp(-Z*5.5);return A+=((D?0:ee?.lookX||E)-A)*V,b+=((D?0:ee?.lookY||M)-b)*V,T+=Z,D&&(D.age+=Z,p.matches||D.age>=iu)?(D=null,!0):(we(Z),!1)}function we(ie){S=!1;let ee=p.matches,Z=d.value=ee?uf:Math.max(0,T-ba)%eu,V=D?D.age/iu:0,W=ee?1:It.smootherstep(T+(D?.age||0)*1.7,0,ba),ne=ee?0:.82*A+.18*Math.sin(Z*Math.PI/11),me=ee?0:.8*b+.2*Math.sin(Z*Math.PI/5.5),{scale:oe,anchorX:he,anchorY:Pe,side:N}=y,$e=innerWidth,Ce=innerHeight,Le=y.x-ne*oe*36,De=y.y-me*oe*20,pt=Le+he,Me=Ce-De-Pe,Ke=It.smoothstep(V,0,.52),wt=L0({w:$e,h:Ce,cx:pt,bottom:Me,side:N,x:.32*ne,y:1.95-.15*me,phase:V,fov:U.fov,goal:U.position,turn:U.rotation.x,detour:D?.detour||0}),{eyeX:$,eyeY:L,z:R,d:q,pitch:re,sx:fe,sy:se,focal:Ve,pixels:xe,middleX:ke,middleY:Oe}=wt;gf(u,$,L,R,Ve,fe,se,$e,Ce,re),gf(f,$,L,q,Ve,fe,se,$e,Ce,re),m(ee?1:(T+(D?.age||0)*1.7-ba)/Jh),h.scale.setScalar(Math.max(.001,W)),h.position.y=Sa*(1-W),h.visible=W>.005,x(Z,ie,ne,me);let pe=W*Bn*xe,Te=Math.max(0,Math.floor(ke-pe/2)),je=Math.min($e,Math.ceil(ke+pe/2)),Ee=Math.max(0,Math.floor(Oe-pe/2)),Se=Math.min(Ce,Math.ceil(Oe+pe/2)),nt=()=>{n.setScissor(Te,Ee,je-Te,Se-Ee),n.setScissorTest(!0)};r.position.copy(w.p),r.scale.setScalar(w.r),r.rotation.set(0,0,0),s.update(I,ie,Z,!1),t.updateShadow(w),i.update(Z,ie),n.setScissorTest(!1),n.setViewport(0,0,$e,Ce),n.setClearColor(0,0),n.clear(),q>0&&(Te>0||je<$e||Ee>0||Se<Ce)&&(g.draw(f,y,wt,ne,me,Ke,ee?uf:T,$e,Ce),n.render(l,f)),!(pe<1||je<=Te||Se<=Ee)&&(i.render(u,_,!1,V>.35?0:Math.max(96,Math.min(480,Math.ceil(pe*n.getPixelRatio())))),n.setViewport(0,0,$e,Ce),q>0&&nt(),n.clearDepth(),n.render(e,u),n.setScissorTest(!1),!(q<=0)&&(n.clearDepth(),W<1&&nt(),n.render(a,f),n.setScissorTest(!1),n.render(c,f)))}return{start:j,frame:ae,resize:k,fly:le,release:g.release}}var F0="px.match.1";function BM(n){let e=new Map;return JSON.stringify(n,(t,i)=>i?.isVector3?{vector:i.toArray()}:t==="face"&&i?i.air?(e.has(i)||e.set(i,e.size),{surface:i.id,air:e.get(i),normal:i.n.toArray(),center:i.p.toArray()}):{surface:i.id}:i)}function U0(n){if(!n?.p?.isVector3||!n.v?.isVector3||!(n.r>0)||![-1,0,1].includes(n.exponent))return!1;if(n.mode==="pass"){let e=n.transition;return e?.duration>0&&e.time>=0&&e.time<e.duration&&e.start?.isVector3&&e.pos?.isVector3&&e.from?.center?.isVector3&&e.to?.center?.isVector3&&e.from.face?.n&&e.to.face?.n&&e.startR>0&&e.endR>0}return n.flight>0&&(!n.aim?.end?.isVector3||!n.aim.face?.n)?!1:["float","free","held"].includes(n.mode)}function OM(n){let e=new Map,t=JSON.parse(n,(i,s)=>{if(s?.vector){if(s.vector.length!==3||!s.vector.every(Number.isFinite))throw Error("vector");return ue().fromArray(s.vector)}if(i==="face"&&s){if(e.has(s.air))return e.get(s.air);let r=Xl({face:s.surface,normal:s.normal,center:s.center||[0,0,0]}).face;if(!r)throw Error("surface");return r.air&&e.set(s.air,r),r}return s});if(!t||!Number.isInteger(t.level)||!Es[t.level]||!Number.isFinite(t.time)||t.time<0||!t.players?.[0]?.eye?.isVector3||!t.players[0].motion?.velocity||t.gates?.length!==2||!t.gates.every(i=>i.center?.isVector3&&i.face?.n)||!U0(t.item)||Es[t.level].duel&&(!t.bot?.eye?.isVector3||!t.bot.dir?.isVector3||!U0(t.bot.ball)||t.bot.gates?.length!==2||!t.bot.gates.every(i=>i.center?.isVector3&&i.face?.n)||!Number.isInteger(t.bot.phase)||t.bot.phase<0||t.bot.phase>13))throw Error("match");return t}function yf(){try{return OM(localStorage.getItem(F0))}catch{return null}}function N0(n){try{return localStorage.setItem(F0,BM(n)),!0}catch{return!1}}function _f(n){let e=document.createElement("section");e.className="pilot",e.id="pilot"+(n+1),e.setAttribute("aria-label","\u0418\u0433\u0440\u043E\u043A "+(n+1)),e.innerHTML=`
    <div class="pilot-head"><div class="pilot-name">
      <svg><use href="#pad-icon"/></svg>0${n+1}
    </div><h2></h2><div class="pilot-race"></div></div>
    <div class="pilot-stats">
      <div><svg><use href="#person"/></svg><strong class="pilot-scale"></strong></div>
      <span class="pilot-air"></span>
    </div>
    <div class="run-speed" hidden></div>
    <div class="pilot-notice"></div>
    <div class="pilot-jet" hidden><svg><use href="#jetpack"/></svg><span></span></div>
    <div class="pilot-action"></div>
    <div class="pilot-keys"><b class="orange">RT \xD76</b><b class="blue">LT \xF76</b></div>`;let t=T=>e.querySelector(T),i=document.getElementById("aim").cloneNode(!0);i.removeAttribute("id"),i.className="pilot-aim";let s="arc-"+n;i.querySelector("defs path").id=s;for(let T of i.querySelectorAll("use"))T.setAttribute("href","#"+s);e.appendChild(i),document.getElementById("duo").appendChild(e);let r=t("h2"),o=t(".pilot-scale"),a=t(".pilot-stats use"),l=t(".pilot-air"),c=t(".pilot-notice"),h=t(".pilot-action"),u=t(".pilot-jet"),f=u.querySelector("span");function d(T,A){T.textContent!==A&&(T.textContent=A)}let m=t(".pilot-keys .orange"),x=t(".pilot-keys .blue"),g=t(".pilot-race"),p=document.createElement("span"),y=document.createElement("b"),S=document.createElement("b");y.setAttribute("aria-label","\u0412\u0430\u0448 \u043A\u0443\u0431"),S.setAttribute("aria-label","\u041A\u0443\u0431 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430"),g.append(y,p,S);function v({graviton:T,negative:A,keys:b,task:E,size:M,crouched:_,flight:w,message:I,action:D,remaining:U,ready:F,gates:B,shot:Y,side:k,locked:j,race:le,our:ae,rival:we}){e.classList.toggle("magnetic",T),e.classList.toggle("repel",A),g.hidden=!le,le&&(d(p,le),d(y,ae==="1:1"?"":ae),d(S,we==="1:1"?"":we)),d(m,b.orange+(T?" \u0422\u044F\u0433\u0430":" \xD76")),d(x,b.blue+(T?" \u0422\u043E\u043B\u0447\u043E\u043A":" \xF76")),d(r,E),d(o,M),o.classList.contains("crouching")!==_&&(o.classList.toggle("crouching",_),a.setAttribute("href",_?"#crouch":"#person")),d(l,w),d(c,I),d(h,D),u.hidden=!U&&!F,u.hidden||d(f,F?"\u0414\u0435\u0440\u0436\u0438\u0442\u0435 "+b.jump:(Math.ceil(10*U)/10).toFixed(1).replace(".",",")+" \u0441"),i.classList.toggle("orange-on",B[0].placed),i.classList.toggle("blue-on",B[1].placed),i.classList.toggle("locked",j),i.classList.toggle("flash",Y>.65),Y>.65&&(i.dataset.shot=k?"blue":"orange")}return{root:e,render:v,jet:u,speed:t(".run-speed")}}function B0(n,e,t,i){let s=n.pressed;if(s("menu")||s("crouch")||s("select")){t();return}let r=Array.from(e.querySelectorAll("[data-tab]")),o=r.findIndex(u=>u.classList.contains("active"));if(s("air")||s("zoom")){let u=r[(o+(s("air")?-1:1)+r.length)%r.length];i(u.dataset.tab),u.focus();return}let a=[...e.querySelectorAll("button:enabled,input:enabled")].filter(u=>u.getClientRects().length),l=document.activeElement,c=Number(s("right"))-Number(s("left"));if(c&&l?.type==="range"){l.value=Number(l.value)+c*5,l.dispatchEvent(new Event("input"));return}let h=Number(s("down"))-Number(s("up"))||c;if(h){let u=a[(a.indexOf(l)+h+a.length)%a.length];u?.focus(),u?.scrollIntoView({block:"nearest"})}else s("jump")&&(a.includes(l)?l.click():t())}var z=n=>document.getElementById(n),os=z("world"),gt=z("panel"),wi=n=>'<svg><use href="#'+n+'"/></svg>',xt=l0(),fo=document.documentElement.hasAttribute("data-demo"),ht=!matchMedia("(any-pointer:fine) and (any-hover:hover)").matches&&(matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0&&matchMedia("(hover:none)").matches);document.body.classList.toggle("mobile",ht);var Mf=(n,e)=>{if(fo)return e;try{return JSON.parse(localStorage.getItem("px."+n))??e}catch{return e}},wa=(n,e)=>{if(!fo)try{localStorage.setItem("px."+n,JSON.stringify(e))}catch{}};function zM(){let n=new El({canvas:os,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.autoClear=!1;let e=new en,t=new Map,i=c0(),s=Kh(e,n,ht),r=Kh(e,n,ht,{bot:!0}),o=zm(n,[...s.parts,...r.parts]),a=s0(e,n,s.parts,r.parts),l=g0(e,i.primary),c=new Ct;c.add(i.primary,i.cube),e.add(c),Vl(e);let h=$m(e),u=null,f=()=>+!!M[0].placed+2*+!!M[1].placed,d=new Set,m=new Set(Mf("cleared",[])),x=ue(),g=p0(),p=rm(window,zn),y=[],S=lr(),v=!1,T=!1,A=!1,b=null,E=-1,M,_=[],w,I=0,D,U=!1,F=0,B=0,Y=0,k=null,j=null,le=45,ae=!1,we=null,ie=null,ee={sens:75,smooth:ht?28:0,fov:62,vol:45,tips:!0,...Mf("settings",{})},Z=(C,G)=>{C.textContent!==G&&(C.textContent=G)},V=Jm({onImpulse(C){!gt.open&&!q.open&&$.motion.impulse(C)},onStatus(C){z("online").hidden=!1,Z(z("online"),C)},onGates(C){C.forEach((G,ce)=>{G.placed&&(!M?.[ce]?.placed||G.center.distanceToSquared(M[ce].center)>1e-8)&&s.pulse(ce,!0)}),M=C,pe(!1)}}),W=!V,ne=V||fo?null:yf(),me=0,oe="",he=null,Pe=[],N=0,$e=null,Ce=!1,Le=!1,De=!1,pt=ue(0,2.38,-3.65),Me=[_f(0),_f(1)],Ke=nf(z("hud"),()=>{Q()&&($.grab(),P())}),wt=Me.map(C=>nf(C.root,()=>{})),$=de(0),L=nm(os,{look:(C,G)=>{W||$.look(C,G)},fire:C=>{W||$.fire(C)},pause:kn,activate:()=>xe(!1)}),R=!1,q=im({pause(){R=L.active,L.stop(),Ue(),xe(!1),xt.jet(0)},resume(){Y=0,g.reset(),R&&Fs&&!gt.open&&(Q()||Ce)&&L.start()},status(){if(W)return"\u0413\u043B\u0430\u0432\u043D\u043E\u0435 \u043C\u0435\u043D\u044E";let C=[yn($.snapshot().step)];return v&&C.push(yn(b.snapshot().step)),[Es[I].name,"\u0420\u043E\u0441\u0442 "+C.join(" / "),"\u041A\u0443\u0431 "+yn(w.exponent),"\u041F\u043E\u0440\u0442\u0430\u043B\u044B "+M.filter(G=>G.placed).length+"/2"].join("  \xB7  ")},mute(){return Ve(),ee.vol>0}});function re(){let C=v&&innerHeight>innerWidth;document.body.classList.toggle("stacked",C);let G=v&&!C?innerWidth/2:innerWidth,ce=C?innerHeight/2:innerHeight,Ae=v?165e4:ht?116e4:245e4;n.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt(Ae/(innerWidth*innerHeight)),ht?1.85:1.75)),n.setSize(innerWidth,innerHeight,!1),W&&$e?.resize(),$.resize(0,C?ce:0,G,ce),v&&b.resize(C?0:G,0,G,ce)}function fe(){$.updateLens(),v&&b.updateLens()}function se(){for(let C of["sens","smooth","fov","vol","tips"]){let G=z(C),ce=G.type==="checkbox";ce?G.checked=ee[C]:(G.value=ee[C],Z(z(C+"Out"),G.value+(C==="fov"?"\xB0":C==="smooth"?" \u043C\u0441":"%"))),G.oninput=()=>{ee[C]=ce?G.checked:Number(G.value),wa("settings",ee),se(),C==="vol"&&xt.play("click")}}xt.setVolume(ee.vol/100),z("audio").innerHTML=wi(ee.vol>0?"volume":"muted"),z("audio").setAttribute("aria-pressed",ee.vol>0),fe()}function Ve(){ee.vol&&(le=ee.vol),ee.vol=ee.vol?0:le,wa("settings",ee),se(),xt.play("click")}function xe(C){z("routes").hidden=!C,z("player").setAttribute("aria-expanded",C)}function ke(){r.sync(he?.gates||[]),Pe=he?.gates.every(C=>C.placed)?_.concat(he.gates):_}let Oe=C=>he&&Pe[C]===he.gates[C&1]?r:s;function pe(C=!0){$.resetLaps(),v&&b.resetLaps(),_=M.every(G=>G.placed)?M:[],he&&Am(he,M),s.sync(M),ke(),$.updateRoutes(),C&&V?.sendGates(M),_.length&&w.mode==="float"&&bi({face:Rn,center:w.p},_)!==-1&&ze()}function Te(){M=Nh().map(C=>({...C,placed:!1})),pe(),be("\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0435 \u0434\u0432\u0430 \u043F\u043E\u0440\u0442\u0430\u043B\u0430")}function je(){Ee(3),M=[4,5].map(C=>({face:$t[C],center:ue(la.x,C===4?0:ai,la.z),placed:!0})),pe(),s.pulse(0,!0),s.pulse(1,!0),$.aim.reset(0,-1.365),W&&($e?.release(),document.body.classList.remove("welcome"),z("opening").hidden=!0,W=!1),gt.open?X():P()}function Ee(C,G,ce=Le&&C===0){Le=ce&&C===0,Le||(De=!1),I=C,D={...Es[I]},oe="",z("result").hidden=!0,he=D.duel?Tm():null,document.body.classList.toggle("racing",!!he),z("raceHud").hidden=!he,z("receiver").setAttribute("aria-label",he?"\u0424\u0438\u043D\u0438\u0448":"\u041F\u0440\u0438\u0451\u043C\u043D\u0438\u043A"),me=0,C===3&&G!==void 0&&(D.type=G),(!V||!M)&&(M=Nh().map(Ae=>({...Ae,placed:C!==3||!!V}))),s.reset(),r.reset(),u=null,w=Pl(D),E=-1,F=B=0,U=!1,ae=!1,Le&&w.p.copy(pt),p.clear(),d.clear(),ie=null,x.setScalar(0),z("tzoom").setAttribute("aria-pressed",!1),$.reset(),v&&b.reset(),a.stage(he?0:C),pe(!1),i.primary.visible=!w.type,i.cube.visible=!!w.type,z("next").hidden=!0,Se(),nt(),ht&&C===3?(z("progress").onclick=()=>Ee(3,1-w.type),z("progress").style.pointerEvents="auto",z("progress").style.cursor="pointer"):(z("progress").onclick=null,z("progress").style.pointerEvents="none")}function Se(){let C=T?S.orange:ht?"\xD76":"\u041B\u041A\u041C",G=T?S.blue:ht?"\xF76":"\u041F\u041A\u041C",ce=T?S.grab:ht?"\xAB\u041F\u0440\u0438\u0442\u044F\u043D\u0443\u0442\u044C\xBB":"Q",Ae=T?S.orange:ht?"\xAB\u0411\u0440\u043E\u0441\u0438\u0442\u044C\xBB":"\u041B\u041A\u041C";Z(z("tip"),[Le?"\u041F\u0440\u0438\u0442\u044F\u043D\u0438\u0442\u0435 \u043A\u0443\u0431 ("+ce+"), \u043D\u0430\u0432\u0435\u0434\u0438\u0442\u0435\u0441\u044C \u043D\u0430 \u0431\u0435\u043B\u044B\u0439 \u043F\u043E\u0440\u0442\u0430\u043B \u0438 \u0431\u0440\u043E\u0441\u044C\u0442\u0435 \u0435\u0433\u043E ("+Ae+").":"\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0431\u0435\u043B\u044B\u0439 \u043F\u043E\u0440\u0442\u0430\u043B \u043F\u043E\u0434 \u043A\u0443\u0431\u043E\u043C ("+C+").","\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0442\u0451\u043C\u043D\u043E-\u0441\u0438\u043D\u0438\u0439 \u043F\u043E\u0440\u0442\u0430\u043B \u043F\u043E\u0434 \u043A\u0443\u0431\u043E\u043C ("+G+"). \u0411\u0440\u043E\u0441\u044C\u0442\u0435 \u043A\u0443\u0431 \u0432 \u0437\u0435\u043B\u0451\u043D\u044B\u0439 \u043A\u0432\u0430\u0434\u0440\u0430\u0442.","\u0414\u0432\u0430\u0436\u0434\u044B \u0431\u0440\u043E\u0441\u044C\u0442\u0435 \u043A\u0443\u0431 \u0432 \u0431\u0435\u043B\u044B\u0439 \u043F\u043E\u0440\u0442\u0430\u043B ("+C+"). \u0412\u0435\u0440\u043D\u0438\u0442\u0435 \u0435\u0433\u043E \u0441 \u043F\u043E\u043C\u043E\u0449\u044C\u044E "+ce+".","\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u2014 "+(T?"\u2191":ht?"\u043A\u043D\u043E\u043F\u043A\u0430 \u21BB":"C")+".","\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u0435 \u0436\u0451\u043B\u0442\u044B\u0439 \u043A\u0443\u0431 ("+G+"), \u043F\u0440\u0438\u0442\u044F\u043D\u0438\u0442\u0435 ("+ce+") \u0438 \u0431\u0440\u043E\u0441\u044C\u0442\u0435 \u043D\u0430 \u043A\u0440\u0430\u0441\u043D\u0443\u044E \u043F\u043E\u0434\u0441\u0442\u0430\u0432\u043A\u0443 ("+Ae+") \u0440\u0430\u043D\u044C\u0448\u0435 \u0440\u043E\u0431\u043E\u0442\u0430."][I])}function nt(){N=F+4;let C=w.exponent===D.need;if(he){Z(z("task"),C?"\u041D\u0430 \u043A\u0440\u0430\u0441\u043D\u0443\u044E \u043F\u043E\u0434\u0441\u0442\u0430\u0432\u043A\u0443":D.title),z("progress").hidden=!0;return}Z(z("task"),U?"\u0418\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u043E":I>0&&C?"\u0414\u043E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043A\u0443\u0431 \u043D\u0430 \u043F\u0440\u0438\u0451\u043C\u043D\u0438\u043A":D.title),z("progress").hidden=U||I<2,Z(z("progress"),I===3?T?"\u2191  \xB7  \u041F\u0440\u0435\u0434\u043C\u0435\u0442":ht?"\u041F\u0440\u0435\u0434\u043C\u0435\u0442 \u21BB":"C  \xB7  \u041F\u0440\u0435\u0434\u043C\u0435\u0442":C?"6:1":w.exponent+1+" / 2")}function H(){U=!0,m.add(I),wa("cleared",[...m]),xt.play("success"),nt(),z("next").hidden=!1,Z(z("next").querySelector("span"),I===2?"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C":"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u043A\u0430\u043C\u0435\u0440\u0430")}function _e(C,G){let ce=G&1,Ae=Oe(G);C==="limit"?(be(ce?"\u041C\u0438\u043D\u0438\u043C\u0443\u043C 1:6":"\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C 6:1"),xt.play("deny")):C==="enter"?(Ae.pulse(ce),v||$.setSide(ce)):C==="pass"?(Ae.pulse(1-ce),xt.play("pass",ce),he||be(yn(w.exponent-1+2*ce)+"  \u2192  "+yn(w.exponent),1.4),nt(),!U&&I===0&&w.exponent===D.need&&H()):xt.play(C)}function be(C,G){$.notice(C,G),v&&b.notice(C,G)}function ze(){u=null,E=-1,w.mode="free",w.v.setScalar(0),w.flight=0,w.cooldown=0,xt.play("drop")}function ge(C,G,ce){let Ae=z("action");Ae.hidden=!G||!ee.tips&&(ht||L.active||T),k=ce,G&&Ae.dataset.state!==C+G&&(Ae.dataset.state=C+G,Ae.innerHTML="<kbd>"+C+"</kbd>"+G)}function de(C){let G=new Ht(62,1,.024,70);G.rotation.order="YXZ";let ce=cr(),Ae=a0(),at=t0(Ae.scene,Ae.camera);Vl(ce.root),e.add(ce.root),ce.root.visible=!1;let He=em(),Xe=Fl(G.position),it=ue(),mn=Me[C],Gt=new lt,qt=0,Vt=0,Vn=0,Hn=0,di=0,yt=Si(),ei=!1,mo=3,Ti=-1,gr=null,Ra="",Fe=lm(),bf=Yh(e),Tt=!1,Ns="",xr=!1,Vi=-1,go=!1,Sf="armory."+C,xo=hm(Mf(Sf,null)),wf=()=>xo[Number(Tt)],vo=()=>fm(xo,Number(Tt)),ru=()=>$p(w,G.position,it,Pe,vo().reach),Dt=mm((K,ye)=>{if(ye){let Ze=xo[Number(K)],{kind:We,index:Bt}=ye;Ze[We]=We==="mod"&&Ze.mod===Bt?0:Bt,wa(Sf,xo)}O0(K),xt.play("click"),!Dt.active&&!C&&!ht&&!T&&!L.active&&P()});function ou(){C||v||(z("hud").classList.toggle("magnetic",Tt),z("fieldLegend").hidden=!Tt,z("fieldReadout").hidden=!0,z("tgrow").innerHTML=Tt?wi("pull-mark"):"\xD76",z("tshrink").innerHTML=Tt?wi("push-mark"):"\xF76",z("tgrow").setAttribute("aria-label",Tt?"\u041F\u0440\u0438\u0442\u044F\u043D\u0443\u0442\u044C":"\u0411\u0435\u043B\u044B\u0439 \u043F\u043E\u0440\u0442\u0430\u043B"),z("tshrink").setAttribute("aria-label",Tt?"\u041E\u0442\u0442\u043E\u043B\u043A\u043D\u0443\u0442\u044C":"\u0422\u0451\u043C\u043D\u043E-\u0441\u0438\u043D\u0438\u0439 \u043F\u043E\u0440\u0442\u0430\u043B"),z("armory").setAttribute("aria-pressed",String(Tt)))}function Tf(){Xe.releaseJump(),Dt.close(!1),Fe.cancel(),xr=!1,Vi=-1,go=!1,bf.group.visible=!1,Ns=""}function O0(K){Fe.cancel(),xr=!1,Ns="",Tt=K,Tt&&yo(!1),ou()}function Ef(K){Dt.active||W||oe||gt.open||(Fe.cancel(),He.cancel(),xe(!1),C||L.clearMotion(),Dt.open(v?mn.root:z("hud"),K,Tt,M,xo))}function Af(K){return K==="robot"?he:K==="local"?v?(C?$:b).playerPose():null:V?.peers.get(K)}function au(){let K=[];return he&&K.push(["robot",he]),v&&K.push(["local",Af("local")]),V&&K.push(...V.peers),Rm(G.position,it,K,!!he,[["cube",w],["rivalCube",he?.ball]])}function Cf(K,ye){if(Dt.active||gt.open||W||oe)return;Hi();let Ze=au();Fe.start(Ze,K?-1:1,vo()),Ns=ye,xr=!1,Vn=1,xt.play("link",K)}function cu(K,ye){if(!(Ns!==ye||!Fe.active||+(Fe.polarity<0)!==K)){if(Fe.age<.064){xr=!0;return}Fe.release(),xr=!1,Ns="",xt.play("unlink")}}function z0(K){if(!Fe.active)return;let ye=Fe.target,Ze=ye==="cube"?w:ye==="rivalCube"?he?.ball:null;if(Ze){if(!Im(Ze,G.position,it,Fe.polarity,K,vo().cube)){Fe.cancel();return}Fe.point.copy(Ze.p)}else if(ye!=null){let Bt=Af(ye);if(!Bt){Fe.cancel();return}qh(Bt,Fe.point)}let We=Fe.step(K,G.position,yt,Xe,it);We&&!Ze&&(ye==="robot"?so(he).impulse(We):ye==="local"?(C?$:b).motion.impulse(We):V?.impulse(ye,We)),xr&&Fe.age>=.064&&cu(+(Fe.polarity<0),Ns)}function k0(K,ye){if(Ns==="pad"&&Fe.active&&!K?.down(Fe.polarity>0?"orange":"blue")&&cu(+(Fe.polarity<0),"pad"),!K||gt.open||W||oe){Vi=-1,go=!1,Dt.source==="pad"&&Dt.close(!1);return}if(Math.hypot(K.lookX,K.lookY)<=.11&&(go=!1),K.down("travel")){if(Vi<0&&(Vi=0),Vi+=ye,Vi>=.19&&Ef("pad"),Dt.source==="pad"&&Math.hypot(K.lookX,K.lookY)>.11)go=!0,Dt.point(148*K.lookX,148*K.lookY,!0);else if(Dt.source==="pad")for(let Ze of["up","down","left","right"])K.pressed(Ze)&&Dt.key("Arrow"+Ze[0].toUpperCase()+Ze.slice(1))}else Vi>=0&&(Dt.source==="pad"?Dt.close():Dt.active||Ff(),Vi=-1)}function lu(K){bf.update(Fe,yt.body,F,ce,K?G:null,K?Ae:null)}function Rf(){let K=Fe.active?Fe:au(),ye=K.target,Ze=ye==="cube"||ye==="rivalCube"?"\u041A\u0443\u0431":ye==="robot"?"\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A":ye!=null?"\u0418\u0433\u0440\u043E\u043A":Fe.active?Fe.polarity<0?"\u0422\u043E\u043B\u0447\u043E\u043A":Fe.slack>.12?"\u041F\u0440\u043E\u0432\u0438\u0441\u0430\u043D\u0438\u0435":"\u0422\u044F\u0433\u0430":"\u0417\u0430\u0446\u0435\u043F",We=K.point.distanceTo(G.position);return Ze+"  \xB7  "+We.toFixed(1).replace(".",",")+" \u043C"}let Bs=()=>w.mode==="held"&&E===C;function V0(K,ye,Ze,We){Gt.set(K,ye,Ze,We),G.aspect=Ze/We,vr()}function H0(){Tf(),Pa=0,Tt=!1,ou(),yt=Si(),ei=!1,G.near=yt.near,Vt=D.side||0,Vn=di=Hn=qt=0,Ti=-1,gr=null,Xe.reset(),G.position.copy(la),C?(G.position.x=$.camera.position.x<0?2.45:-2.45,He.reset(Math.atan2(G.position.x,la.z),-.196)):(He.reset(),uu(),yo(!1),fu(),Uf(),Le&&(G.position.set(0,dt+yt.eye,0),He.reset(0,Math.atan2(pt.y-G.position.y,-pt.z)))),vr(),Hi()}function vr(){let K=It.radToDeg(2*Math.atan(Math.tan(It.degToRad(ee.fov*.5))*Math.max(1,1.17/G.aspect)));G.fov=Math.min(110,K)*(1-.36*di),G.updateProjectionMatrix()}function Os(K,ye=1.85,Ze=null){gr=Ze,Ti=F+ye,Ra=K,C||(Z(z("notice"),K),z("notice").hidden=!1)}function Ia(){if(!C)for(let[K,ye]of["viaOrange","viaBlue"].entries()){let Ze=z(ye),We=_.length&&!ci(M[K],yt);Ze.disabled=!_.length||!!We,Z(Ze.querySelector("span"),(We?"\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B ":"\u041F\u0440\u043E\u0439\u0442\u0438 ")+(K?"\xF76":"\xD76"))}}function If(K){let ye=!Xe.crouched&&ci(K,Si(yt.step,1)),Ze=T||v?"\u041D\u0430\u0436\u043C\u0438\u0442\u0435 "+lr(y[C]?.id).crouch+", \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u0438\u0441\u0435\u0441\u0442\u044C":ht?"\u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u043F\u0440\u0438\u0441\u0435\u0441\u0442\u044C":"\u041D\u0430\u0436\u043C\u0438\u0442\u0435 B, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u0438\u0441\u0435\u0441\u0442\u044C";Os(ye?"\u041F\u043E\u0440\u0442\u0430\u043B \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B. "+Ze:"\u041F\u043E\u0440\u0442\u0430\u043B \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B",1.85,K),xt.play("deny")}function uu(){C||(Z(z("playerScale"),yn(yt.step)),z("player").dataset.color=yt.step===0?"base":yt.step>0?"orange":"blue",z("player").style.setProperty("--person-size",1+yt.step*.06),[...z("ticks").children].forEach((K,ye)=>K.classList.toggle("lit",ye===4+yt.step)))}function hu(K){return!Xe.crouched&&!!(K?.down("sprint")||!C&&(d.has("ShiftLeft")||d.has("ShiftRight")||x.length()>.96))}let Pa=0,yr=0;function Pf(K=0){Dt.active||gt.open||W||oe||Xe.pressing||(yr=K,Xe.beginJump())}function Lf(K=0){if(Dt.active||gt.open||W||oe){Xe.releaseJump();return}if(y[C]?.down("jump")||!C&&(d.has("Space")||ie!==null))return;let ye=yr&&K?Math.max(0,K-yr)*.001:0;Xe.finishJump(yt,hu(y[C]),ye)&&xt.play("jump",Xe.jumps-1)}function fu(){if(C)return;let K=Xe.crouched;z("tcrouch").setAttribute("aria-pressed",K),z("player").querySelector("use").setAttribute("href",K?"#crouch":"#person"),z("player").classList.toggle("crouching",K)}function Df(){Xe.toggleCrouch(),fu()}function Uf(){let K=Xe.jetRemaining,ye=Xe.jumps===2&&!Xe.jetUsed,Ze=Xe.thrust>0,We=K>0||ye&&ee.tips;if(z("jet").hidden=!We,We&&(z("jet").classList.toggle("ready",ye),z("jet").classList.toggle("burning",Ze),Z(z("jetTime"),ye?"\u0414\u0435\u0440\u0436\u0438\u0442\u0435 "+(T?S.jump:ht?"\u2191":"\u043F\u0440\u043E\u0431\u0435\u043B"):(Math.ceil(K*10)/10).toFixed(1).replace(".",",")+" \u0441"),z("jetTrack").firstChild.style.transform="scaleX("+K/kh+")"),ht){let Bt=z("tjump"),ct=Ze?"active":K>0||ye?"ready":"jump";Bt.dataset.state!==ct&&(Bt.dataset.state=ct,Bt.querySelector("use").setAttribute("href",ct==="jump"?"#jump":"#jetpack"),Bt.setAttribute("aria-label",ct==="jump"?"\u041F\u0440\u044B\u0436\u043E\u043A":"\u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439\u0442\u0435 \u0434\u043B\u044F \u0442\u044F\u0433\u0438"))}}function yo(K=!ei){K&&Tt||(ei=K,!C&&(z("mode").setAttribute("aria-pressed",K),z("depth").hidden=!K,xe(!1)))}function du(K){mo=Ye(Math.round((mo+K)*10)/10,.5,16)}let La=()=>ei?Yp(G.position,it,mo):qp(to(G.position,it));function _o(K,ye=!1,Ze=_){if(K<0)return;let We=K&1;if(!Ze.length){Os("\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0435 \u043E\u0431\u0430 \u043F\u043E\u0440\u0442\u0430\u043B\u0430");return}let Bt=yt.step,ct=Xe.cross(Ze,K,yt,it,He.yaw,ye);if(!ct){If(Ze[K]);return}Fe.cancel(),yt=ct.player,Ia();let{pose:ti}=ct;G.near=yt.near,Hn=0,He.reset(ti.yaw,ti.pitch),Hi(),vr(),Bs()&&(u=null,w.p.copy(ua(w,G.position,it))),Vt=We,uu(),xt.play("pass",We);let Ei=Oe(K);if(Ei.pulse(1-We),ye){qt++,Ti=0;return}xe(!1),qt=0,v||(z("warp").style.setProperty("--tint",Ei===r?We?"#cf72ff":"#45ffc9":We?"#2543bb":"#ffffff"),z("warp").getAnimations().forEach(ls=>ls.cancel()),z("warp").animate([{opacity:.96},{opacity:0}],{duration:430,easing:"ease-out"})),Os(Bt===yt.step?"\u041F\u0440\u0435\u0434\u0435\u043B \u0440\u043E\u0441\u0442\u0430  \xB7  "+yn(yt.step):yn(Bt)+"  \u2192  "+yn(yt.step),1.45)}function Hi(){G.rotation.set(He.pitch,He.yaw,Pa,"YXZ"),G.updateMatrixWorld(),G.getWorldDirection(it)}function G0(K,ye,Ze=!1){if(Dt.active){Dt.source!=="tap"&&Dt.point(K,ye);return}let We=Ze?Ye(2.23/Math.min(innerWidth,innerHeight),.0026,.007):.00225;He.add(K,ye,We*ee.sens/75*(1-.45*di)),ee.smooth||He.update(0,0)}function W0(K=As(G.position,it,Pe)){if(!he||w.exponent!==-1||it.y>=-1e-5)return null;let ye=(nn.y-G.position.y)/it.y;if(ye<=0||ye>=K.distance)return null;let Ze=G.position.clone().addScaledVector(it,ye);return Kn(Ze,w.r)?Ze:null}function pu(){if(!Bs())return;let K=W0();K&&K.distanceTo(G.position)<=3.25&&w.p.copy(K).setY(nn.y+w.r+.04),ze()}function Mo(K=!1){if(w.mode==="pass")return;if(w.mode==="held"&&E!==C){Os("\u041F\u0440\u0435\u0434\u043C\u0435\u0442 \u0443 \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u0430");return}if(Hi(),Bs()&&!K){pu();return}if(!K&&!ru()){Os("\u041D\u0430\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0440\u0438\u0446\u0435\u043B \u043D\u0430 \u043A\u0443\u0431 \u0438\u043B\u0438 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 "+(T?lr(y[C]?.id).grab:"Q"));return}E=C,w.mode="held",w.v.setScalar(0),w.flight=0,w.cooldown=0,ar(w.p,w.r);let ye=ua(w,G.position,it);u=Km(w,ye,K,vo().pullTime),Fe.target==="cube"&&Fe.cancel(),Ti=0,xt.play("grab")}function bo(K,ye=!1,Ze="mouse"){if(Dt.active)return;if(Tt&&!ye&&Ze!=="item"){Cf(K,Ze);return}if(w.mode==="pass")return;if(Hi(),xe(!1),Bs()&&!ye){let Bt=As(G.position,it,Pe);if(K===1){pu();return}let ct=bi(Bt,Pe);ct!==-1&&(Vt=ct&1),Rl(w.p,ua(w,G.position,it),w.r),u=null,E=-1,no(w,G.position,it,Pe,he?Kn:null,vo().throwSpeed),xt.play("throw"),Vn=1;return}let We=La();We.placed=!0,Zp(M,K,We),pe(),Vt=K,Vn=1,C||(z("aim").dataset.shot=K?"blue":"orange"),s.pulse(K,!0),xt.play("place",K),Ti=0}function Ff(){Hi();let K=bi(As(G.position,it,Pe),Pe);K<0?Os("\u041D\u0430\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0440\u0438\u0446\u0435\u043B \u043D\u0430 \u043F\u043E\u0440\u0442\u0430\u043B"):_o(K,!1,Pe)}function Da(K,ye,Ze){let We=ye.clone().project(G);K.hidden=We.z>1||We.z<0||Math.abs(We.x)>.97||Math.abs(We.y)>.88,K.hidden||(K.style.left=(We.x*.5+.5)*100+"%",K.style.top="calc("+(1-We.y)*50+"% - "+Ze+"px)")}function X0(K,ye){let Ze=v?mn.speed:z("running");Ze.hidden=!hu(y[C]),Ze.hidden||(Z(Ze,(Xe.wall?"\u25B0  ":"")+"\xD7"+Xe.multiplier),Ze.classList.toggle("wall",!!Xe.wall));let We=Bs(),Bt=As(G.position,it,Pe),ct=bi(Bt,Pe);if(!C){let Wt=Le&&!U;if(document.body.classList.toggle("briefing",Wt||F<N),z("lessonTarget").hidden=!0,Wt){let Mn=T?"\u041F\u0440\u0430\u0432\u044B\u0439 \u0441\u0442\u0438\u043A":ht?"\u041F\u0440\u043E\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0430\u043B\u044C\u0446\u0435\u043C":"\u041C\u044B\u0448\u044C",fn=T?ye?S.use:S.grab:ht?"":ye?"E":"Q",So=T?S.orange:ht?"\u0411\u0440\u043E\u0441\u0438\u0442\u044C":"\u041B\u041A\u041C",pi=Tt&&We?"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043F\u043E\u0440\u0442\u0430\u043B\u044C\u043D\u0443\u044E \u043F\u0443\u0448\u043A\u0443":Tt&&Fe.active&&Fe.target==="cube"&&Fe.polarity>0&&!ye?"\u041F\u043E\u0434\u0442\u044F\u043D\u0438\u0442\u0435 \u043A\u0443\u0431 \u0431\u043B\u0438\u0436\u0435":w.mode==="pass"||w.flight?"\u0423\u0432\u0435\u043B\u0438\u0447\u044C\u0442\u0435 \u043A\u0443\u0431":_.length?w.mode!=="held"?(fn?fn+" \xB7 ":"")+(ye?"\u0412\u0437\u044F\u0442\u044C \u043A\u0443\u0431":"\u041F\u0440\u0438\u0442\u044F\u043D\u0443\u0442\u044C \u043A\u0443\u0431"):ct===0?ht?"\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u0411\u0440\u043E\u0441\u0438\u0442\u044C\xBB":So+" \xB7 \u0411\u0440\u043E\u0441\u0438\u0442\u044C \u043A\u0443\u0431":Mn+" \xB7 \u0412 \u0431\u0435\u043B\u044B\u0439 \u043F\u043E\u0440\u0442\u0430\u043B":"\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043E\u0431\u0430 \u043F\u043E\u0440\u0442\u0430\u043B\u0430";Z(z("task"),pi),!v&&_.length&&We&&!u&&ct!==0&&Da(z("lessonTarget"),M[0].center,0)}}gr&&(!Pe.includes(gr)||ci(gr,yt))&&(Ti=-1,gr=null),We&&ct!==-1&&(Vt=ct&1);let ti=(w.mode==="free"||w.mode==="float")&&(w.exponent===-1||it.dot(w.p.clone().sub(G.position).normalize())>.965);if(v){let Wt=lr(y[C].id),Mn=w.mode==="held"&&!We,fn="";Tt?fn=Rf():U?fn="\u2191  \u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u043A\u0430\u043C\u0435\u0440\u0430":We?fn=Wt.orange+"  \u0411\u0440\u043E\u0441\u0438\u0442\u044C   \xB7   "+Wt.blue+"  \u041F\u043E\u043B\u043E\u0436\u0438\u0442\u044C":ct>=0?fn=ci(Pe[ct],yt)?"R3  \u041F\u0440\u043E\u0439\u0442\u0438 "+(ct&1?"\xF76":"\xD76"):"\u041F\u043E\u0440\u0442\u0430\u043B \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B":Mn?fn="\u041F\u0440\u0435\u0434\u043C\u0435\u0442 \u0443 \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u0430":ye?fn="":ti&&(fn=Wt.grab+"  \u041F\u0440\u0438\u0442\u044F\u043D\u0443\u0442\u044C"),mn.render({graviton:Tt,negative:Fe.active&&Fe.polarity<0,keys:Wt,task:z("task").textContent,size:yn(yt.step),crouched:Xe.crouched,race:he?ma(F).split(",")[0]:"",our:yn(w.exponent),rival:he?yn(he.ball.exponent):"",flight:ei?"\u0412 \u0432\u043E\u0437\u0434\u0443\u0445\u0435  \xB7  "+La().distance.toFixed(1).replace(".",",")+" \u043C":"",message:Ti>=F?Ra:"",action:K?"\xD7"+qt:ee.tips||U?fn:"",ready:Xe.jumps===2&&!Xe.jetUsed,remaining:Xe.jetRemaining,gates:M,side:Vt,shot:Vn,locked:We?ct!==-1:ye&&!Mn});return}Uf();let Ei=p.held&&Xe.crouched&&ee.tips&&Ti<F;z("notice").hidden=!Ei&&Ti<F,z("notice").hidden||Z(z("notice"),Ei?"\u041E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435 Ctrl \xB7 \u041F\u0440\u0438\u0441\u0435\u0434 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F":Ra),z("hud").classList.toggle("in-flight",K);let ls=he&&w.exponent===-1&&!We&&!K&&Oe(ct)!==r;if(z("hud").classList.toggle("at-gate",!Tt&&ct>=0&&!We&&!ls&&(L.active||ht||T)),z("laps").hidden=!K,K&&Z(z("laps").querySelector("span"),"\xD7"+qt),z("travel").hidden=Tt||ct<0||K||ls,ct>=0){let Wt=ci(Pe[ct],yt);z("travel").disabled=!Wt,z("travel").classList.toggle("beneath",Pe[ct].face===Jn),z("travel").style.color=Wt?Oe(ct)===r?ct&1?"#dc95ff":"#45ffc9":ct&1?"var(--blue-gate)":"var(--white-gate)":"#ffbb91",Z(z("travel").querySelector("span"),Wt?ct&1?"\u041F\u0440\u043E\u0439\u0442\u0438 \xF76":"\u041F\u0440\u043E\u0439\u0442\u0438 \xD76":"\u041F\u043E\u0440\u0442\u0430\u043B \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B")}ei&&Z(z("distance"),La().distance.toLocaleString("ru-RU",{maximumFractionDigits:1})+" \u043C"),z("aim").classList.toggle("locked",We?ct!==-1:ye),z("aim").classList.toggle("orange-on",M[0].placed),z("aim").classList.toggle("blue-on",M[1].placed),z("edgeHint").hidden=!L.limited||L.pending||T,z("aim").classList.toggle("flash",Vn>.65),z("fieldReadout").hidden=!Tt,z("aim").classList.toggle("repel",Tt&&Fe.active&&Fe.polarity<0),Tt&&(Z(z("fieldReadout"),Rf()),z("fieldReadout").classList.toggle("negative",Fe.active&&Fe.polarity<0),z("aim").classList.toggle("locked",Fe.active));let us="\u043A\u0443\u0431";if(ht){z("tgrow").classList.toggle("firing",Fe.active&&Fe.polarity>0),z("tshrink").classList.toggle("firing",Fe.active&&Fe.polarity<0),z("tdrop").hidden=!We,z("tgrab").disabled=w.mode==="pass",Z(z("tgrab").querySelector("span"),We?"\u0411\u0440\u043E\u0441\u0438\u0442\u044C":ye?"\u0412\u0437\u044F\u0442\u044C":"\u041F\u0440\u0438\u0442\u044F\u043D\u0443\u0442\u044C");let Wt=We?"#arrow":ye?"#palm":"#pull-mark",Mn=z("tgrab").querySelector("use");Mn.getAttribute("href")!==Wt&&Mn.setAttribute("href",Wt)}if(!ht&&!L.active&&!T)ge("\u041B\u041A\u041C","\u0418\u0433\u0440\u0430\u0442\u044C",null);else if(Tt){let Wt=Fe.active?Fe.target:au().target,Mn=Fe.active?Fe.polarity<0?"\u041E\u0442\u0442\u0430\u043B\u043A\u0438\u0432\u0430\u043D\u0438\u0435":Wt==null?"\u041E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0434\u043B\u044F \u0440\u044B\u0432\u043A\u0430":"\u041F\u0440\u0438\u0442\u044F\u0436\u0435\u043D\u0438\u0435":Wt==="cube"||Wt==="rivalCube"?"\u041F\u0440\u0438\u0442\u044F\u043D\u0443\u0442\u044C \u043A\u0443\u0431":Wt!=null?"\u041F\u0440\u0438\u0442\u044F\u043D\u0443\u0442\u044C \u0438\u0433\u0440\u043E\u043A\u0430":"\u0417\u0430\u0446\u0435\u043F\u0438\u0442\u044C\u0441\u044F";ge(T?Fe.polarity<0&&Fe.active?S.blue:S.orange:Fe.polarity<0&&Fe.active?"\u041F\u041A\u041C":"\u041B\u041A\u041C",Mn,null)}else if(We){let Wt=ct!==-1&&jr(w.exponent,ct&1),Mn=T?S.orange:ht?"\xD76":"\u041B\u041A\u041C",fn=Wt?ct&1?"\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u044C":"\u0423\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C":"\u0411\u0440\u043E\u0441\u0438\u0442\u044C";ge(Mn,fn,()=>bo(0))}else w.mode==="pass"||w.flight?ge():he&&w.mode==="float"&&Bt.face===Rn&&Math.max(Math.abs(Bt.center.x-w.p.x),Math.abs(Bt.center.z-w.p.z))<.96?ge(T?S.blue:ht?"\xF76":"\u041F\u041A\u041C","\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u044C",()=>bo(1,!0)):ye?ge(T?S.use:"E",he?"\u0412\u0437\u044F\u0442\u044C":"\u0412\u0437\u044F\u0442\u044C "+us,()=>Mo()):ti?ge(T?S.grab:"Q","\u041F\u0440\u0438\u0442\u044F\u043D\u0443\u0442\u044C",()=>Mo(!0)):ge();Le&&!U&&_.length&&!Tt&&(L.active||T||ht)&&ge(),z("mark").hidden=!0,!ye&&!We&&w.mode!=="pass"&&(w.exponent===-1||w.r<.04)&&!w.flight&&Da(z("mark"),w.p.clone().add(ue(0,w.r+.035,0)),3),z("receiver").hidden=!0,he&&w.exponent===-1&&Da(z("receiver"),nn.clone().add(ue(0,.38,0)),3),a.receiv.visible&&!U&&w.exponent===D.need&&Da(z("receiver"),Di.clone().add(ue(0,.41,0)),3),Z(z("mini"),(ht?"\u041A\u0443\u0431  ":"")+yn(w.exponent)),z("legend").style.opacity=We?".55":"1"}function q0(K){if(!K||Dt.active)return;let ye=K.pressed;ye("jump")&&Pf(),ye("crouch")&&Df(),ye("air")&&yo(),ye("use")&&Mo(),ye("grab")&&Mo(!0),ye("orange")&&bo(0,!1,"pad"),ye("blue")&&bo(1,!1,"pad"),ye("left")&&_o(0),ye("right")&&_o(1),ei&&!U?(ye("up")&&du(.5),ye("down")&&du(-.5)):ye("down")&&Te()}function Y0(K,ye,Ze){let We=(So,pi)=>Number(d.has(So))-Number(d.has(pi));!Dt.active&&!C&&(d.has("ArrowRight")||d.has("ArrowLeft")||d.has("ArrowUp")||d.has("ArrowDown"))&&He.add(We("ArrowRight","ArrowLeft")*1.46,We("ArrowDown","ArrowUp")*1.23,K*(1-.6*di)),ye&&!Dt.active&&Vi<0&&!go&&He.add(ye.lookX*3.15,ye.lookY*2.42,K*ee.sens/75*(1-.55*di)),He.update(K,ee.smooth),Hi();let Bt=ue(ye?.moveX||0,0,ye?.moveY||0);C||Bt.add(ue(We("KeyD","KeyA")+x.x,0,We("KeyS","KeyW")+x.z)),Bt.clampLength(0,1);let ct=hu(ye);Bt.applyAxisAngle(ue(0,1,0),He.yaw).multiplyScalar(yt.speed);let ti=!Xe.grounded&&Xe.velocity.y<-.4,Ei=Xe.blocked,ls=yt.crouch;z0(K);let us=!Dt.active&&!!(ye?.down("jump")||!C&&(d.has("Space")||ie!==null));!us&&Xe.pressing&&ye&&!Dt.active&&Lf();let Wt=yr&&yr<=Y?Ye((Ze-yr)*.001,0,K):K,Mn=Xe.step(K,Bt,yt,Pe,w,he?Kn:null,ct,us,He.yaw,Wt),fn=Xe.wall?Xe.wallSide*(Xe.wall==="x"?Math.cos(He.yaw):-Math.sin(He.yaw))*.115:0;if(Pa+=(fn-Pa)*(1-Math.exp(-K*10)),Mn>=0){_o(Mn,!0,Pe);return}yt.crouch!==ls&&Ia(),Xe.blocked&&Ei!==Xe.blocked&&F>Ti&&If(Xe.blocked),Xe.grounded&&(Hn+=Xe.speed*K,(Hn>1.93||ti)&&(Hn=0,xt.play("step")))}function Z0(){let K=Fe.active?{point:Fe.point,normal:Fe.normal,polarity:Fe.polarity,active:!0,tension:Fe.tension,slack:Fe.slack,target:typeof Fe.target=="number"?Fe.target:null}:null;return{eye:G.position,yaw:He.yaw,pitch:He.pitch,body:yt.body,graviton:Tt,cable:K,crouch:yt.crouch,thrust:Xe.thrust,drive:Xe.drive,skin:wf().skin,speed:Xe.speed,vertical:Xe.velocity.y,grounded:Xe.grounded,time:F,side:Vt,mask:f()}}function J0(K,ye,Ze){let We=ye?.down("zoom")||!C&&(d.has("KeyZ")||ae)?1:0;di!==We&&(di=It.lerp(di,We,1-Math.exp(-K*15)),Math.abs(di-We)<.002&&(di=We),vr()),Hi(),Vn=Math.max(0,Vn-K*4.25);let Bt=!Xe.grounded&&Xe.velocity.y<0&&Pe.some(pi=>pi.face.n.y>.99999)&&Pe.some(pi=>pi.face.n.y<-.99999),ct=Bs(),ti=w.mode==="pass"?null:tf(G,w,Gt.z,Gt.w),Ei=!Dt.active&&!!ti&&!ti.edge&&ru(),ls=v?lr(y[C].id).use:T?S.use:ht?"\u0412\u0437\u044F\u0442\u044C":"E",us=Ei&&!Fe.active&&(ee.tips||Le)&&!oe&&!W,Wt=v?wt[C]:Ke,Mn=us&&he?tf(G,he.ball,Gt.z,Gt.w):null;Wt.update(ct?null:ti,Gt.z,Gt.w,us,ls,ct,Mn),s.preview(La(),M,Tt||Le&&!U&&_.length&&w.mode==="float"||(!ht||T)&&Bs()||w.mode==="pass"||Bt&&!ei&&bi(As(G.position,it,Pe),Pe)!==-1),Ae.update(K,{time:F,aspect:G.aspect,speed:Xe.grounded?Math.min(1,Xe.speed/5):0,drive:Xe.drive,skin:Dt.preview??wf().skin,shot:Vn,side:Vt,holding:ct,mask:f(),scale:yn(yt.step),step:yt.step,graviton:Dt.active?Dt.magnetic:Tt,polarity:Fe.active?Fe.polarity:1,tension:Fe.tension,zoom:di,touchHeight:ht&&!T?innerHeight:0}),n.setViewport(Gt),n.setScissor(Gt),n.setScissorTest(v);for(let pi of t.values())pi.root.visible=!0;Ze&&(Ze.avatar.root.visible=!0),ce.root.visible=!0,he&&(l.avatar.root.visible=!0),lu(!1),Ze?.cableView(!1),s.render(G,M,v),he&&r.render(G,he.gates,v),ce.root.visible=!1,he&&(l.avatar.root.visible=he.eye.distanceTo(G.position)>.48*he.body),Ze&&(Ze.avatar.root.visible=Ze.camera.position.distanceTo(G.position)>.35*Ze.size);for(let[pi,Q0]of t){let Bf=V.peers.get(pi);Q0.root.visible=Bf.eye.distanceTo(G.position)>.32*Bf.body}lu(!0);let fn=u?u.time/u.duration:1;at(ct?ti:null,Gt.z,Gt.w,fn,Tt);let So=Fe.active&&Fe.target==="cube"&&Fe.polarity>0;h.show(w,G,Gt.w,ct?.31+.64*(1-fn):So?.37:us?.96:0),n.clear(),G.layers.enable(2),n.render(e,G),G.layers.disable(2),h.mesh.visible=!1,o(G),n.clearDepth(),n.render(Ae.scene,Ae.camera),X0(Bt,Ei)}function Nf(){uu(),fu(),Ia(),yo(ei),ou(),Z(z("notice"),Ra),z("aim").dataset.shot=Vt?"blue":"orange"}function $0(){return{graviton:Tt,eye:G.position.clone(),yaw:He.yaw,pitch:He.pitch,step:yt.step,crouch:yt.crouch,motion:Xe.snapshot(Pe),side:Vt,flightMode:ei,depth:mo,laps:qt}}function K0(K){Tt=!!K.graviton,G.position.copy(K.eye),He.reset(K.yaw,K.pitch),yt=Si(K.step,K.crouch),Xe.restore(K.motion,Pe),{side:Vt,flightMode:ei,depth:mo,laps:qt}=K,G.near=yt.near,Hi(),vr(),C||Nf()}function j0(K){C=K,mn=Me[K]}return{selector:Dt,choose:Ef,cancelTool:Tf,release:cu,engage:Cf,updateController:k0,cableView:lu,get graviton(){return Tt},snapshot:$0,restore:K0,putDown:pu,assignSlot:j0,showSingle:Nf,reset:H0,resize:V0,updateLens:vr,updateRoutes:Ia,padActions:q0,step:Y0,playerPose:Z0,drawView:J0,camera:G,dir:it,aim:He,motion:Xe,avatar:ce,notice:Os,canPick:ru,jump:Pf,finishJump:Lf,crouch:Df,look:G0,fire:bo,grab:Mo,enterAimed:Ff,toggleAir:yo,changeDepth:du,through:_o,detachFrom(K){Fe.target===K&&Fe.cancel()},resetLaps(){qt=0},setSide(K){Vt=K},get size(){return yt.body},get air(){return ei}}}function Ge(C,G){$.step(C,y[0],G),v&&b.step(C,y[1],G);let ce=E===1?b:$;if(w.mode==="held"){let Ae=ua(w,ce.camera.position,ce.dir);if(u){let at=jm(u,Ae,C,w.r,dt);Rl(w.p,at,w.r),u.time>=u.duration&&(u=null)}else Rl(w.p,w.p.clone().lerp(Ae,1-Math.exp(-C*26)),w.r);ts(w.p,w.r)}else w.mode==="float"?w.p.y=(Le?pt.y:dt+w.r+.075)+.014*Math.sin(F*1.88):Ll(w,Pe,C,_e,he?Kn:null);if(he){Cm(he,C,F,M,Pe,ki),B=Bl(w)?B+C:0,(B>.18||he.settle>.18)&&dr(B===he.settle?"tie":B>he.settle?"player":"bot");return}!U&&a.receiv.visible&&w.exponent===D.need&&(w.mode==="free"&&!w.flight&&Math.max(Math.abs(w.p.x-Di.x),Math.abs(w.p.z-Di.z))<1.19&&w.p.y<=w.r+.3&&(w.v.x*=.75,w.v.z*=.75,w.p.x+=(Di.x-w.p.x)*C*3,w.p.z+=(Di.z-w.p.z)*C*3),B=Kp(w)?B+C:0,B>.22&&H())}function st(C){let G=$.playerPose();if($.avatar.update(C,G),v&&b.avatar.update(C,b.playerPose()),!!V){V.update(C,G);for(let[ce,Ae]of t)V.peers.has(ce)||(Ae.rope.dispose(),Ae.dispose(),e.remove(Ae.root),t.delete(ce));for(let[ce,Ae]of V.peers){if(!t.has(ce)){let He=cr();Vl(He.root),He.rope=Yh(e),t.set(ce,He),e.add(He.root)}let at=t.get(ce);at.update(C,Ae),at.rope.update(Ae.cable,Ae.body,F,at),at.root.visible=!0}}}function At(C){a.updateShadow(w);let G=E===1?b:$;c.position.copy(w.p),c.scale.setScalar(w.r),c.rotation.set(0,0,0),s.update(F,C),l.update(he,C,F),he&&(r.update(F,C),Z(z("raceClock"),ma(F).split(",")[0]),z("ownTeam").classList.toggle("reduced",w.exponent===-1),z("otherTeam").classList.toggle("reduced",he.ball.exponent===-1),z("ownTeam").classList.toggle("normal",w.exponent===0),z("otherTeam").classList.toggle("normal",he.ball.exponent===0),Z(z("rivalSize"),yn(he.ball.exponent)),Z(z("ourSize"),yn(w.exponent))),st(C),$.drawView(C,y[0],v?b:null),v&&b.drawView(C,y[1],$),xt.jet(Math.max($.motion.thrust,v?b.motion.thrust:0))}function vt(C){let G=lr(y[0]?.id);if(T===C&&S===G)return;S=G,T=C,document.body.classList.toggle("controller",C),z("armory").querySelector("kbd").textContent=C?"R3":"\u041C3";let ce=z("fieldLegend").querySelectorAll("b");Z(ce[0],C?S.orange:"\u041B\u041A\u041C"),Z(ce[1],C?S.blue:"\u041F\u041A\u041C"),z("travel").querySelector("kbd").textContent=C?"R3":"T",z("next").querySelector("kbd").textContent=C?"\u2191":"Enter",z("mode").querySelector("kbd").textContent=C?S.air:"G",z("menu").querySelector("kbd").textContent=C?S.menu:"Esc",z("help").innerHTML=C?wi("pad-icon")+"<span>\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435</span><kbd>"+S.select+"</kbd>":ht?wi("question"):wi("keyboard")+"<span>\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435</span>",z("legend").querySelector(".orange").dataset.key=S.orange,z("legend").querySelector(".blue").dataset.key=S.blue,z("padHelp").hidden=z("padNote").hidden=!C,z("note").hidden=C,Se(),nt(),z("controls").hidden=C}function fi(){let C=y,G=g.poll();if(g.unavailable){y=C.map(({id:ce,index:Ae})=>({id:ce,index:Ae,down:()=>!1,pressed:()=>!1}));return}y=G,(y.length!==C.length||y[0]?.id!==C[0]?.id)&&(document.body.dataset.pads=String(y.length),Z(z("padCount"),y.length?"\xD7"+y.length:""),y.length?vt(!0):vt(!1),v!==(y.length===2)&&($.cancelTool(),b?.cancelTool(),v=y.length===2,v?(b||(b=de(1)),b.reset()):(y.length&&y[0].index===C[1].index&&y[0].id===C[1].id&&([$,b]=[b,$],$.assignSlot(0),b.assignSlot(1),E!==-1&&(E=1-E)),E===1&&ze(),b.avatar.root.visible=!1,$.showSingle()),document.body.classList.toggle("split",v),z("duo").hidden=!v,xe(!1),re()))}let Fn="";function Ta(){let C=y.find(Ae=>Ae.active),G=y.find(Ae=>Math.max(Math.abs(Ae.moveX),Math.abs(Ae.moveY))>.28);G||(Fn="");let ce="";if(G&&(gt.open||W||oe)&&!Fn&&Math.max(Math.abs(G.moveX),Math.abs(G.moveY))>.62&&(ce=Fn=Math.abs(G.moveX)>Math.abs(G.moveY)?G.moveX<0?"left":"right":G.moveY<0?"up":"down"),!C)return!1;vt(!0),L.limited&&L.clearMotion(),Aa||(xt.unlock(),Aa=!0),A=!0;try{let Ae=y.find(at=>at.pressed("menu")||at.pressed("select"));if(gt.open){let at=Ae||y.find(He=>["jump","crouch","left","right","up","down","air","zoom"].some(He.pressed))||C;return B0(ce?{pressed:He=>ce===He||at.pressed(He)}:at,gt,X,mr),!0}if(W||oe){let at=He=>He===ce||y.some(Xe=>Xe.pressed(He));return at("jump")||at("menu")?Us(0,!0):at("up")||at("left")?Us(-1):at("down")||at("right")?Us(1):at("select")&&W?kn("howView"):at("crouch")&&oe&&cs(),!W}if(Ae)return kn(Ae.pressed("select")?"howView":"pauseView"),z("resume").focus({preventScroll:!0}),!0;if(U&&y.some((at,He)=>at.pressed("up")&&!(He?b:$).selector.active))return Ee(I+1),!0;if(I===3&&y.some((at,He)=>at.pressed("up")&&!(He?b:$).selector.active&&!(He?b:$).air))return Ee(3,1-w.type),!0;$.padActions(y[0]),v&&b.padActions(y[1])}finally{A=!1}return!1}function ki(C,G,ce){C==="relink"?ke():C==="place"?(ke(),r.pulse(G,!0),xt.play("place",G)):C==="cross"?($.detachFrom("robot"),v&&b.detachFrom("robot"),Oe(G).pulse(G&1^1),xt.play("pass",G&1)):C==="object"?(G==="enter"||G==="pass")&&(Oe(ce).pulse(ce&1^(G==="pass"?1:0)),G==="pass"&&xt.play("pass",ce&1)):xt.play(C)}function zn(){if(fo||W||V||De)return;let C=[$.snapshot()];v&&C.push(b.snapshot());let G=N0({level:I,lesson:Le,players:C,gates:M,item:w,bot:he,botMotion:he?so(he).snapshot(Pe):void 0,owner:E,time:F,settle:B,finished:U,winner:oe});z("saveWarning").hidden=G,me=F+1}function Ea(C){Ee(C.level,C.item.type,!!C.lesson),{time:F,settle:B,owner:E,item:w,bot:he,gates:M,finished:U,winner:oe}=C,!v&&E===1&&(E=0),he&&Em(he,M),pe(!1),he&&C.botMotion&&so(he).restore(C.botMotion,Pe),$.restore(C.players[0]),v&&C.players[1]&&b.restore(C.players[1]),nt(),U&&!he&&(z("next").hidden=!1,Z(z("next").querySelector("span"),I===2?"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C":"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u043A\u0430\u043C\u0435\u0440\u0430")),oe&&po()}function po(){Z(z("resultTitle"),oe==="tie"?"\u041D\u0438\u0447\u044C\u044F":oe==="player"?v?"\u0412\u044B \u043F\u043E\u0431\u0435\u0434\u0438\u043B\u0438":"\u041F\u043E\u0431\u0435\u0434\u0430":"\u0411\u043E\u0442 \u043F\u043E\u0431\u0435\u0434\u0438\u043B"),Z(z("resultTime"),ma(F)),z("result").hidden=!1,z("again").focus({preventScroll:!0})}function dr(C){oe=C,U=!0,oe==="player"&&(m.add(I),wa("cleared",[...m])),L.stop(),Ue(),xt.jet(0),xt.play(oe==="bot"?"deny":"success"),po(),zn()}function pr(C,G=!1,ce=!0){if(gt.open&&gt.close(),$e?.release(),document.body.classList.remove("welcome"),z("opening").hidden=!0,W=!1,G&&ne)try{Ea(ne)}catch{Ee(pa)}else Ee(C,void 0,!1);re(),Y=0,me=0,!oe&&ce&&!T&&P(),At(0),zn(),xt.play("click")}function Ds(C=!1){if(!(Ce||!W)){if(ne&&!C){pr(ne.level,!0);return}gt.open&&gt.close(),De=C,Ce=!0,document.body.classList.add("entering"),z("opening").inert=!0,!ht&&!T&&!A&&L.start(),xt.play("pass",0),$e.fly()}}function as(C=!1){if(Ce=!1,document.body.classList.remove("entering"),z("opening").inert=!1,C){L.stop(),cs();return}z("opening").hidden=!0,$e?.release(),document.body.classList.remove("welcome"),W=!1,Y=0,L.clearMotion(),Ue(),re(),At(0),zn()}function cs(){W||zn(),L.stop(),Ue(),xt.jet(0),gt.open&&gt.close(),ne=fo?null:yf(),W=!0,De=!1,Ee(0,void 0,!0),z("opening").hidden=!1,document.body.classList.add("welcome"),Z(z("startLabel"),ne?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u041D\u0430\u0447\u0430\u0442\u044C"),z("newDuel").hidden=!ne,z("start").title=ne?Es[ne.level].name+" \xB7 "+ma(ne.time):"\u0414\u0443\u044D\u043B\u044C \u0441 \u0418\u0418",$.avatar.root.visible=!1,b&&(b.avatar.root.visible=!1),$e??($e=D0(n,e,a,s,l,c,ht)),$e.start(M,w,he,$.camera),T&&z("start").focus({preventScroll:!0})}function Us(C=0,G=!1){let Ae=[...z(W?"opening":"result").querySelectorAll("button,a")].filter(Xe=>Xe.getClientRects().length),at=Ae.indexOf(document.activeElement);if(G){Ae[Math.max(0,at)]?.click();return}let He=at<0?C>0?1:Ae.length-1:(at+C+Ae.length)%Ae.length;Ae[He]?.focus()}let Aa=!1,Fs=!0;function Ca(C){requestAnimationFrame(Ca);let G=$.motion.pressing||v&&b.motion.pressing?.5:.1,ce=Y?Math.min((C-Y)/1e3,G):.016;if(Y=C,q.open){V&&V.update(ce,$.playerPose());return}if(!document.hidden&&Fs){if(fi(),$.updateController(y[0],ce),v&&b.updateController(y[1],ce),Ce){if(y.some(He=>He.pressed("crouch"))){as(!0);return}}else if(Ta())return}if(gt.open||document.hidden||!Fs&&y.length){V&&V.update(ce,$.playerPose());return}if(W){$e.frame(C,y[0])&&Ce&&as();return}if(oe)return;!v&&!V&&$.selector.active&&(ce*=.16),L.update(ce);let Ae=Math.max(1,Math.ceil(ce*120)),at=ce/Ae;for(let He=0;He<Ae&&!oe;He++)F+=at,Ge(at,C-(Ae-He-1)*at*1e3);At(ce),oe&&xt.jet(0),!V&&F>=me&&zn()}function mr(C){for(let G of gt.querySelectorAll("[data-tab]"))G.classList.toggle("active",G.dataset.tab===C),z(G.dataset.tab).hidden=G.dataset.tab!==C;gt.scrollTop=0}function kn(C="pauseView"){if(Ce){as(!0);return}if(!oe){if(W||zn(),z("home").hidden=W||!!V,Z(z("pauseHeading"),W?"\u0420\u0435\u0436\u0438\u043C\u044B":"\u041F\u0430\u0443\u0437\u0430"),Z(z("pauseGoal"),W||I===3?"":z("task").textContent),Z(z("resumeLabel"),W?"\u041D\u0430\u0437\u0430\u0434":"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C"),L.stop(),Ue(),xe(!1),xt.jet(0),gt.open){mr(C);return}if(z("levels").replaceChildren(),W&&ne){let G=document.createElement("button");G.id="introReplay",G.innerHTML="<span>\u21BB</span>\u041E\u0431\u0443\u0447\u0435\u043D\u0438\u0435"+wi("arrow"),G.onclick=()=>Ds(!0),z("levels").appendChild(G)}Es.forEach((G,ce)=>{if(V&&ce!==3)return;let Ae=document.createElement("button");Ae.classList.toggle("current",ce===I),Ae.classList.toggle("won",m.has(ce)),Ae.innerHTML="<span>"+(ce===3?"\u221E":ce===pa?"VS":"0"+(ce+1))+"</span>"+G.name+wi(m.has(ce)?"check":"arrow"),Ae.onclick=()=>pr(ce,!1,!W||ce===pa),z("levels").appendChild(Ae)}),gt.showModal(),mr(C)}}function P(){!ht&&!A&&Q()&&L.start()}function X(){gt.close(),!W&&!T&&P(),Y=0,xt.play("click")}os.addEventListener("pointerdown",C=>{C.pointerType!=="touch"&&C.pointerType!=="pen"||gt.open||j||L.active||(j={id:C.pointerId,x:C.clientX,y:C.clientY},os.setPointerCapture(C.pointerId))}),os.addEventListener("pointermove",C=>{C.pointerId!==j?.id||gt.open||L.active||($.look(C.clientX-j.x,C.clientY-j.y,!0),j.x=C.clientX,j.y=C.clientY)});function te(C){j?.id===C.pointerId&&(j=null,$.aim.cancel())}os.addEventListener("pointercancel",te),os.addEventListener("lostpointercapture",te),os.addEventListener("pointerup",C=>{C.pointerId===j?.id&&(j=null)}),os.addEventListener("wheel",C=>{if($.selector.active){C.preventDefault(),$.selector.cycle(Math.sign(C.deltaY));return}$.air&&!gt.open&&(C.preventDefault(),$.changeDepth(-Math.sign(C.deltaY)*.25))},{passive:!1});let Q=()=>!W&&!oe&&!gt.open&&!q.open,J=C=>C===2?1:0;function ve(C){C.button!==1||!Q()||C.pointerType==="touch"||(C.preventDefault(),!$.selector.active&&(!L.active&&!ht&&L.start(),$.choose("mouse")))}window.addEventListener("mousedown",ve,!0),window.addEventListener("pointerdown",ve,!0),window.addEventListener("auxclick",C=>{C.button===1&&C.preventDefault()});function Re(C){q.open||C.pointerType&&C.pointerType!=="mouse"||(C.button===1?($.selector.source==="mouse"&&$.selector.close(),C.preventDefault()):(C.button===0||C.button===2)&&$.release(J(C.button),"mouse"))}window.addEventListener("mouseup",Re,!0),window.addEventListener("pointerup",Re,!0),window.addEventListener("pointercancel",C=>{C.pointerType==="mouse"&&$.cancelTool()}),document.addEventListener("mousemove",C=>{$.selector.active&&!L.active&&$.selector.source!=="tap"&&$.selector.point(C.movementX,C.movementY)}),z("armory").onclick=()=>$.choose("tap");for(let[C,G]of["tgrow","tshrink"].entries()){let ce=z(G);ce.onpointerdown=Ae=>{!$.graviton||!Q()||(Ae.preventDefault(),ce.setPointerCapture(Ae.pointerId),$.engage(C,"touch"))},ce.onpointerup=()=>$.release(C,"touch"),ce.onpointercancel=()=>$.cancelTool(),ce.onclick=()=>{$.graviton||$.fire(C,!0)}}window.addEventListener("contextmenu",C=>{q.open||C.preventDefault()}),window.addEventListener("pointerdown",C=>{q.open||(C.pointerType==="mouse"&&ht&&(ht=!1,document.body.classList.remove("mobile"),z("controls").innerHTML=mt,z("help").innerHTML=wi("keyboard")+"<span>\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435</span>",Z(z("note"),Pt),Se(),nt(),re()),!v&&!C.target.closest("#help")&&vt(!1),xt.unlock())},!0),window.addEventListener("keydown",C=>{if(!q.handleKey(C)&&!(C.altKey||C.metaKey)){if(Ce){C.code==="Escape"&&as(!0);return}if(Q()&&p.press(C,$.crouch)){v||vt(!1);return}if(C.ctrlKey){if(!Q()||!p.accepts(C.code)&&C.code!=="Space")return;C.preventDefault()}if(Q()&&C.code==="Tab"){C.preventDefault(),C.repeat||$.choose("keyboard");return}if($.selector.active&&C.code==="Escape"){C.preventDefault(),$.selector.close(!1);return}if($.selector.active&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter","Space","KeyE","KeyQ","Digit1","Digit2"].includes(C.code)){C.preventDefault(),C.repeat||$.selector.key(C.code);return}if((W||oe)&&!gt.open){["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Enter","Space"].includes(C.code)&&(C.preventDefault(),xt.unlock(),C.repeat||(C.code==="Enter"||C.code==="Space"?Us(0,!0):Us(C.code==="ArrowDown"||C.code==="ArrowRight"?1:-1))),C.code==="Escape"&&oe&&cs(),C.code==="KeyH"&&W&&kn("howView");return}if(v||vt(!1),xt.unlock(),gt.open){!W&&C.code==="KeyR"&&!C.repeat&&(Ee(I,D.type),X()),C.code==="KeyP"&&!C.repeat&&X();return}if(["Tab","ArrowDown","ArrowUp","ArrowRight","ArrowLeft","Space","Enter","Escape"].includes(C.code)&&C.preventDefault(),!C.repeat)switch(d.add(C.code),C.code){case"KeyB":$.crouch();break;case"Space":$.jump(C.timeStamp);break;case"KeyE":$.grab(),P();break;case"KeyQ":$.grab(!0),P();break;case"KeyR":Ee(I,D.type),xt.play("reset");break;case"KeyC":I===3&&Ee(3,1-w.type);break;case"KeyM":Ve();break;case"KeyF":et();break;case"KeyV":je();break;case"KeyX":Te();break;case"KeyH":kn("howView");break;case"Escape":case"KeyP":kn();break;case"KeyG":$.toggleAir();break;case"Minus":case"NumpadSubtract":$.changeDepth(-.5);break;case"Equal":case"NumpadAdd":$.changeDepth(.5);break;case"Digit1":$.fire(0,!0);break;case"Digit2":$.fire(1,!0);break;case"Digit3":$.through(0);break;case"Digit4":$.through(1);break;case"KeyT":$.enterAimed();break;case"Enter":U?Ee(I+1):L.active?w.mode==="held"&&$.fire(0):P();break}}}),window.addEventListener("keyup",C=>{q.open||(C.code==="Tab"&&$.selector.source==="keyboard"&&(C.preventDefault(),$.selector.close()),p.release(C.code),d.delete(C.code),C.code==="Space"&&$.finishJump(C.timeStamp))});function Ue(){p.clear(),$.cancelTool(),v&&(b.cancelTool(),b.aim.cancel(),b.motion.grounded&&b.motion.stopWalking()),d.clear(),ie=null,Lt(),$.motion.grounded&&$.motion.stopWalking(),j=null,$.aim.cancel()}function Be(){g.reset(),zn(),Q()&&(L.active||y.length||he)?kn():Ue()}window.addEventListener("pagehide",zn),window.addEventListener("blur",()=>{Fs=!1,Be()}),window.addEventListener("focus",()=>{Fs=!0,Y=0}),document.addEventListener("visibilitychange",()=>{Y=0,document.hidden&&(xt.jet(0),Be())}),window.addEventListener("resize",()=>{Ue(),re(),oe&&At(0)});function et(){!ht&&!T&&!gt.open&&L.start(),(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>$.notice("\u041F\u043E\u043B\u043D\u043E\u044D\u043A\u0440\u0430\u043D\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D"))}document.addEventListener("fullscreenchange",()=>{z("full").innerHTML=wi(document.fullscreenElement?"compress":"expand"),re()}),z("action").onclick=()=>{k&&k(),P()},z("start").onclick=()=>Ds(),z("newDuel").onclick=z("again").onclick=()=>pr(pa),z("toMenu").onclick=z("home").onclick=cs,z("missions").onclick=()=>kn(),z("options").onclick=()=>kn("settingsView"),z("travel").onclick=()=>$.enterAimed(),z("loopTest").onclick=je,z("clearPair").onclick=()=>{Te(),X()},z("player").onclick=()=>xe(z("routes").hidden),z("viaOrange").onclick=()=>$.through(0),z("viaBlue").onclick=()=>$.through(1),z("mode").onclick=()=>$.toggleAir(),z("near").onclick=()=>$.changeDepth(-.5),z("far").onclick=()=>$.changeDepth(.5),z("next").onclick=()=>{Ee(I+1),P()},z("reset").onclick=()=>{Ee(I,D.type),X()},z("duoMenu").onclick=z("menu").onclick=()=>kn(),z("audio").onclick=Ve,z("help").onclick=()=>kn("howView"),z("full").onclick=et,z("resume").onclick=z("closePanel").onclick=X;let tt=null;function Je(C){let G=gt.getBoundingClientRect();return C.target===gt&&(C.clientX<G.left||C.clientX>G.right||C.clientY<G.top||C.clientY>G.bottom)}gt.addEventListener("pointerdown",C=>{tt=C.button===0&&Je(C)?C.pointerId:null}),gt.addEventListener("pointercancel",()=>{tt=null}),gt.addEventListener("click",C=>{let G=tt!==null&&Je(C);tt=null,G&&gt.open&&(C.preventDefault(),X())}),gt.oncancel=C=>{C.preventDefault(),X()};for(let C of gt.querySelectorAll("[data-tab]"))C.onclick=()=>mr(C.dataset.tab);let mt=z("controls").innerHTML,Pt=z("note").textContent;ht&&(z("help").innerHTML=wi("question"),z("controls").innerHTML=[["\u041E\u0440\u0443\u0436\u0438\u0435 \u0438 \u0441\u043D\u0430\u0440\u044F\u0436\u0435\u043D\u0438\u0435","\u0417\u043D\u0430\u0447\u043E\u043A \u043F\u0440\u0438\u0446\u0435\u043B\u0430"],["\u0423\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u044F \xB7 \u0421\u043A\u0438\u043D\u044B","\u0421\u0432\u0435\u0440\u0445\u0443 \xB7 \u0421\u043D\u0438\u0437\u0443"],["\u0422\u044F\u0433\u0430 \xB7 \u0422\u043E\u043B\u0447\u043E\u043A","\u0421\u0432\u043E\u0434\u0438\u0442\u044C \xB7 \u0420\u0430\u0437\u0432\u043E\u0434\u0438\u0442\u044C"],["\u0418\u0434\u0442\u0438 \xB7 \u0411\u0435\u0436\u0430\u0442\u044C","\u0414\u0436\u043E\u0439\u0441\u0442\u0438\u043A \u0441\u043B\u0435\u0432\u0430"],["\u041E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F","\u041F\u0440\u043E\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u043E \u0441\u0446\u0435\u043D\u0435"],["\u041F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u043E\u0440\u0442\u0430\u043B","\xD76 \u0438\u043B\u0438 \xF76"],["\u0412 \u0432\u043E\u0437\u0434\u0443\u0445\u0435 \xB7 \u0414\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C","\u041A\u0443\u0431 \xB7 \u041A\u043D\u043E\u043F\u043A\u0438 \u2212 \u0438 +"],["\u0412\u0437\u044F\u0442\u044C \xB7 \u0411\u0440\u043E\u0441\u0438\u0442\u044C","\u041A\u043D\u043E\u043F\u043A\u0430 \u0441\u043F\u0440\u0430\u0432\u0430"],["\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0445\u043E\u0434","\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u0412\u044B\xBB"],["\u041F\u0440\u0438\u0441\u0435\u0441\u0442\u044C \u0438\u043B\u0438 \u0432\u0441\u0442\u0430\u0442\u044C","\u0421\u043E\u0433\u043D\u0443\u0442\u0430\u044F \u0444\u0438\u0433\u0443\u0440\u0430"],["\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C \xB7 \u041F\u0440\u044B\u0433\u043D\u0443\u0442\u044C","\u041B\u0443\u043F\u0430 \xB7 \u0421\u0442\u0440\u0435\u043B\u043A\u0430 \u0432\u0432\u0435\u0440\u0445"],["\u0412\u0442\u043E\u0440\u043E\u0439 \u043F\u0440\u044B\u0436\u043E\u043A","\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u2191 \u0435\u0449\u0451 \u0440\u0430\u0437"],["\u0414\u0436\u0435\u0442\u043F\u0430\u043A \xB7 2,4 \u0441","\u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439\u0442\u0435 \u2191"],["\u0420\u0430\u0437\u0433\u043E\u043D \u0432\u043F\u0435\u0440\u0451\u0434","\u2191 \u0438 \u0441\u0442\u0438\u043A \u0434\u043E \u043A\u0440\u0430\u044F"]].map(([C,G])=>"<div><span>"+C+"</span><b>"+G+"</b></div>").join(""),Z(z("note"),"\u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439\u0442\u0435 \u2191 \u0434\u043B\u044F \u043F\u043E\u043B\u0451\u0442\u0430. \u041E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u0441\u0431\u0435\u0440\u0435\u0447\u044C \u0437\u0430\u0440\u044F\u0434 \u0434\u043E \u043F\u043E\u0441\u0430\u0434\u043A\u0438.")),document.fullscreenEnabled||(z("full").hidden=!0),z("tgrab").onclick=()=>w.mode==="held"?$.fire(0,!1,"item"):$.grab(!$.canPick()),z("tdrop").onclick=()=>$.putDown();let Ft=z("tjump");Ft.onpointerdown=C=>{C.button!==0||!Q()||ie!==null||(C.preventDefault(),ie=C.pointerId,Ft.setPointerCapture(ie),$.jump(C.timeStamp))},Ft.onpointerup=Ft.onpointercancel=Ft.onlostpointercapture=C=>{ie===C.pointerId&&(ie=null,C.type==="pointerup"?$.finishJump(C.timeStamp):!d.has("Space")&&!y[0]?.down("jump")&&$.motion.releaseJump())},Ft.onclick=C=>{!C.detail&&C.pointerType!=="touch"&&($.jump(),$.finishJump())},z("tcrouch").onclick=()=>$.crouch(),z("tzoom").onclick=()=>{ae=!ae,z("tzoom").setAttribute("aria-pressed",ae)};let _t=z("stick");_t.onpointerdown=C=>{we===null&&(we=C.pointerId,_t.setPointerCapture(C.pointerId),_t.onpointermove(C))},_t.onpointermove=C=>{if(C.pointerId!==we)return;let G=_t.getBoundingClientRect(),ce=G.width*.35;x.set((C.clientX-G.left-G.width/2)/ce,0,(C.clientY-G.top-G.height/2)/ce).clampLength(0,1),x.length()<.1&&x.setScalar(0),_t.firstChild.style.transform="translate("+x.x*ce*.88+"px,"+x.z*ce*.88+"px)"};function Lt(){we=null,x.setScalar(0),_t.firstChild.style.transform=""}_t.onpointerup=_t.onpointercancel=_t.onlostpointercapture=C=>{C.pointerId===we&&Lt()},document.body.dataset.pads="0",re(),se(),V?(Ee(3),At(.016)):fo?(Ee(0,void 0,!0),as()):cs(),window.pxBoot.ready(),requestAnimationFrame(Ca)}try{zM()}catch(n){window.pxBoot.error("\u0414\u043B\u044F \u0437\u0430\u043F\u0443\u0441\u043A\u0430 \u043D\u0443\u0436\u0435\u043D WebGL 2. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430."),console.error(n)}})();
