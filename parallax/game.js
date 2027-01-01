(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var md=0,Zu=1,gd=2;var Ju=1,xd=2,Pi=3,Vn=0,on=1,pn=2,ji=0,Hs=1,Zs=2,$u=3,Ku=4,vd=5,_s=100,yd=101,_d=102,Md=103,bd=104,Sd=200,wd=201,Td=202,Ed=203,tc=204,nc=205,Ad=206,Cd=207,Rd=208,Id=209,Pd=210,Ld=211,Dd=212,Ud=213,Fd=214,Cc=0,Rc=1,Ic=2,Gs=3,Pc=4,Lc=5,Dc=6,Uc=7,Fc=0,Nd=1,Bd=2,Qi=0,Od=1,zd=2,kd=3,Vd=4,Hd=5,Gd=6,Wd=7,zu="attached",Xd="detached",ju=300,Js=301,$s=302,Nc=303,Bc=304,na=306,ii=1e3,ys=1001,ic=1002,bn=1003,qd=1004;var ia=1005;var Kt=1006,Oc=1007;var Tn=1008;var _i=1009,Qu=1010,eh=1011,Gr=1012,zc=1013,Ss=1014,si=1015,Wr=1016,kc=1017,Vc=1018,Xr=1020,th=35902,nh=35899,ih=1021,sh=1022,an=1023,Fr=1026,qr=1027,Hc=1028,Gc=1029,rh=1030,Wc=1031;var Xc=1033,sa=33776,ra=33777,oa=33778,aa=33779,qc=35840,Yc=35841,Zc=35842,Jc=35843,$c=36196,Kc=37492,jc=37496,Qc=37808,el=37809,tl=37810,nl=37811,il=37812,sl=37813,rl=37814,ol=37815,al=37816,cl=37817,ll=37818,ul=37819,hl=37820,fl=37821,dl=36492,pl=36494,ml=36495,gl=36283,xl=36284,vl=36285,yl=36286;var Uo=2300,sc=2301,ec=2302,ku=2400,Vu=2401,Hu=2402;var Yd=3200,Zd=3201;var _l=0,Jd=1,es="",mn="srgb",Ws="srgb-linear",Fo="linear",Dt="srgb";var Vs=7680;var Gu=519,$d=512,Kd=513,jd=514,oh=515,Qd=516,ep=517,tp=518,np=519,Wu=35044,ah=35048;var ch="300 es",xi=2e3,No=2001;var $i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nf=1234567,Lo=Math.PI/180,Nr=180/Math.PI;function Ks(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function Mt(n,e,t){return Math.max(e,Math.min(t,n))}function lh(n,e){return(n%e+e)%e}function K0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function j0(n,e,t){return n!==e?(t-n)/(e-n):0}function Do(n,e,t){return(1-t)*n+t*e}function Q0(n,e,t,i){return Do(n,e,1-Math.exp(-t*i))}function eg(n,e=1){return e-Math.abs(lh(n,e*2)-e)}function tg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ng(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ig(n,e){return n+Math.floor(Math.random()*(e-n+1))}function sg(n,e){return n+Math.random()*(e-n)}function rg(n){return n*(.5-Math.random())}function og(n){n!==void 0&&(Nf=n);let e=Nf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ag(n){return n*Lo}function cg(n){return n*Nr}function lg(n){return(n&n-1)===0&&n!==0}function ug(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function hg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function fg(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Pn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var It={DEG2RAD:Lo,RAD2DEG:Nr,generateUUID:Ks,clamp:Mt,euclideanModulo:lh,mapLinear:K0,inverseLerp:j0,lerp:Do,damp:Q0,pingpong:eg,smoothstep:tg,smootherstep:ng,randInt:ig,randFloat:sg,randFloatSpread:rg,seededRandom:og,degToRad:ag,radToDeg:cg,isPowerOfTwo:lg,ceilPowerOfTwo:ug,floorPowerOfTwo:hg,setQuaternionFromProperEuler:fg,normalize:Pn,denormalize:Dr},ot=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,y=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let T=Math.sqrt(S),A=Math.atan2(T,p*y);g=Math.sin(g*A)/T,a=Math.sin(a*A)/T}let v=a*y;if(l=l*g+f*v,c=c*g+d*v,h=h*g+m*v,u=u*g+x*v,g===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return du.copy(this).projectOnVector(e),this.sub(du)}reflect(e){return this.sub(du.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},du=new O,Bf=new gn,ht=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],y=s[1],S=s[4],v=s[7],T=s[2],A=s[5],b=s[8];return r[0]=o*x+a*y+l*T,r[3]=o*g+a*S+l*A,r[6]=o*p+a*v+l*b,r[1]=c*x+h*y+u*T,r[4]=c*g+h*S+u*A,r[7]=c*p+h*v+u*b,r[2]=f*x+d*y+m*T,r[5]=f*g+d*S+m*A,r[8]=f*p+d*v+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=t*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(pu.makeScale(e,t)),this}rotate(e){return this.premultiply(pu.makeRotation(-e)),this}translate(e,t){return this.premultiply(pu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pu=new ht;function uh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Bo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ip(){let n=Bo("canvas");return n.style.display="block",n}var Of={};function Br(n){n in Of||(Of[n]=!0,console.warn(n))}function sp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var zf=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kf=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dg(){let n={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Dt&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Dt&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?Fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ws]:{primaries:e,whitePoint:i,transfer:Fo,toXYZ:zf,fromXYZ:kf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:i,transfer:Dt,toXYZ:zf,fromXYZ:kf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),n}var At=dg();function Ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _r,rc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_r===void 0&&(_r=Bo("canvas")),_r.width=e.width,_r.height=e.height;let s=_r.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=_r}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ji(t[i]/255)*255):t[i]=Ji(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pg=0,Or=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Ks(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mu(s[o].image)):r.push(mu(s[o]))}else r=mu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function mu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mg=0,gu=new O,Sn=class n extends $i{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ys,s=ys,r=Kt,o=Tn,a=an,l=_i,c=n.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Ks(),this.name="",this.source=new Or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gu).x}get height(){return this.source.getSize(gu).y}get depth(){return this.source.getSize(gu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ju)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ii:e.x=e.x-Math.floor(e.x);break;case ys:e.x=e.x<0?0:1;break;case ic:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ii:e.y=e.y-Math.floor(e.y);break;case ys:e.y=e.y<0?0:1;break;case ic:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=ju;Sn.DEFAULT_ANISOTROPY=1;var ut=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,v=(d+1)/2,T=(p+1)/2,A=(h+f)/4,b=(u+x)/4,E=(m+g)/4;return S>v&&S>T?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=A/i,r=b/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=A/s,r=E/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=b/r,s=E/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oc=class extends $i{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Sn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Or(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends oc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Oo=class extends Sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ac=class extends Sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),La.copy(i.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),Da.subVectors(this.max,wo),Mr.subVectors(e.a,wo),br.subVectors(e.b,wo),Sr.subVectors(e.c,wo),fs.subVectors(br,Mr),ds.subVectors(Sr,br),Bs.subVectors(Mr,Sr);let t=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-Bs.z,Bs.y,fs.z,0,-fs.x,ds.z,0,-ds.x,Bs.z,0,-Bs.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-Bs.y,Bs.x,0];return!xu(t,Mr,br,Sr,Da)||(t=[1,0,0,0,1,0,0,0,1],!xu(t,Mr,br,Sr,Da))?!1:(Ua.crossVectors(fs,ds),t=[Ua.x,Ua.y,Ua.z],xu(t,Mr,br,Sr,Da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Wi=[new O,new O,new O,new O,new O,new O,new O,new O],pi=new O,La=new sn,Mr=new O,br=new O,Sr=new O,fs=new O,ds=new O,Bs=new O,wo=new O,Da=new O,Ua=new O,Os=new O;function xu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Os.fromArray(n,r);let a=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),l=e.dot(Os),c=t.dot(Os),h=i.dot(Os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var gg=new sn,To=new O,vu=new O,xn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):gg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let t=To.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(To,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(vu)),this.expandByPoint(To.copy(e.center).sub(vu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xi=new O,yu=new O,Fa=new O,ps=new O,_u=new O,Na=new O,Mu=new O,Ci=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){yu.copy(e).add(t).multiplyScalar(.5),Fa.copy(t).sub(e).normalize(),ps.copy(this.origin).sub(yu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fa),a=ps.dot(this.direction),l=-ps.dot(Fa),c=ps.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yu).addScaledVector(Fa,f),d}intersectSphere(e,t){Xi.subVectors(e.center,this.origin);let i=Xi.dot(this.direction),s=Xi.dot(Xi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,i,s,r){_u.subVectors(t,e),Na.subVectors(i,e),Mu.crossVectors(_u,Na);let o=this.direction.dot(Mu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ps.subVectors(this.origin,e);let l=a*this.direction.dot(Na.crossVectors(ps,Na));if(l<0)return null;let c=a*this.direction.dot(_u.cross(ps));if(c<0||l+c>o)return null;let h=-a*ps.dot(Mu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},et=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,f,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,d,m,x,g)}set(e,t,i,s,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/wr.setFromMatrixColumn(e,0).length(),r=1/wr.setFromMatrixColumn(e,1).length(),o=1/wr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xg,e,vg)}lookAt(e,t,i){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ms.crossVectors(i,zn),ms.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ms.crossVectors(i,zn)),ms.normalize(),Ba.crossVectors(zn,ms),s[0]=ms.x,s[4]=Ba.x,s[8]=zn.x,s[1]=ms.y,s[5]=Ba.y,s[9]=zn.y,s[2]=ms.z,s[6]=Ba.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],y=i[3],S=i[7],v=i[11],T=i[15],A=s[0],b=s[4],E=s[8],M=s[12],_=s[1],w=s[5],I=s[9],D=s[13],U=s[2],F=s[6],B=s[10],q=s[14],k=s[3],j=s[7],le=s[11],ce=s[15];return r[0]=o*A+a*_+l*U+c*k,r[4]=o*b+a*w+l*F+c*j,r[8]=o*E+a*I+l*B+c*le,r[12]=o*M+a*D+l*q+c*ce,r[1]=h*A+u*_+f*U+d*k,r[5]=h*b+u*w+f*F+d*j,r[9]=h*E+u*I+f*B+d*le,r[13]=h*M+u*D+f*q+d*ce,r[2]=m*A+x*_+g*U+p*k,r[6]=m*b+x*w+g*F+p*j,r[10]=m*E+x*I+g*B+p*le,r[14]=m*M+x*D+g*q+p*ce,r[3]=y*A+S*_+v*U+T*k,r[7]=y*b+S*w+v*F+T*j,r[11]=y*E+S*I+v*B+T*le,r[15]=y*M+S*D+v*q+T*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,S=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,v=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,T=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,A=t*y+i*S+s*v+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/A;return e[0]=y*b,e[1]=(x*f*r-u*g*r-x*s*d+i*g*d+u*s*p-i*f*p)*b,e[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*p+i*l*p)*b,e[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*b,e[4]=S*b,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*b,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*b,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*b,e[8]=v*b,e[9]=(m*u*r-h*x*r-m*i*d+t*x*d+h*i*p-t*u*p)*b,e[10]=(o*x*r-m*a*r+m*i*c-t*x*c-o*i*p+t*a*p)*b,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*d-t*a*d)*b,e[12]=T*b,e[13]=(h*x*s-m*u*s+m*i*f-t*x*f-h*i*g+t*u*g)*b,e[14]=(m*a*s-o*x*s-m*i*l+t*x*l+o*i*g-t*a*g)*b,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*f+t*a*f)*b,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,y=l*c,S=l*h,v=l*u,T=i.x,A=i.y,b=i.z;return s[0]=(1-(x+p))*T,s[1]=(d+v)*T,s[2]=(m-S)*T,s[3]=0,s[4]=(d-v)*A,s[5]=(1-(f+p))*A,s[6]=(g+y)*A,s[7]=0,s[8]=(m+S)*b,s[9]=(g-y)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),a=wr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],mi.copy(this);let c=1/r,h=1/o,u=1/a;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,t.setFromRotationMatrix(mi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=xi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===xi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===No)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=xi,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===xi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===No)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},wr=new O,mi=new et,xg=new O(0,0,0),vg=new O(1,1,1),ms=new O,Ba=new O,zn=new O,Vf=new et,Hf=new gn,Un=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hf.setFromEuler(this),this.setFromQuaternion(Hf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var zo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yg=0,Gf=new O,Tr=new gn,qi=new et,Oa=new O,Eo=new O,_g=new O,Mg=new gn,Wf=new O(1,0,0),Xf=new O(0,1,0),qf=new O(0,0,1),Yf={type:"added"},bg={type:"removed"},Er={type:"childadded",child:null},bu={type:"childremoved",child:null},Xt=class n extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new Un,i=new gn,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new ht}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(Wf,e)}rotateY(e){return this.rotateOnAxis(Xf,e)}rotateZ(e){return this.rotateOnAxis(qf,e)}translateOnAxis(e,t){return Gf.copy(e).applyQuaternion(this.quaternion),this.position.add(Gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wf,e)}translateY(e){return this.translateOnAxis(Xf,e)}translateZ(e){return this.translateOnAxis(qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Oa.copy(e):Oa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Eo,Oa,this.up):qi.lookAt(Oa,Eo,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(qi),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yf),Er.child=e,this.dispatchEvent(Er),Er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bg),bu.child=e,this.dispatchEvent(bu),bu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yf),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,e,_g),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,Mg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Xt.DEFAULT_UP=new O(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new O,Yi=new O,Su=new O,Zi=new O,Ar=new O,Cr=new O,Zf=new O,wu=new O,Tu=new O,Eu=new O,Au=new ut,Cu=new ut,Ru=new ut,vs=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gi.subVectors(e,t),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gi.subVectors(s,t),Yi.subVectors(i,t),Su.subVectors(e,t);let o=gi.dot(gi),a=gi.dot(Yi),l=gi.dot(Su),c=Yi.dot(Yi),h=Yi.dot(Su),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(o,Zi.y),l.addScaledVector(a,Zi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Au.setScalar(0),Cu.setScalar(0),Ru.setScalar(0),Au.fromBufferAttribute(e,t),Cu.fromBufferAttribute(e,i),Ru.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Au,r.x),o.addScaledVector(Cu,r.y),o.addScaledVector(Ru,r.z),o}static isFrontFacing(e,t,i,s){return gi.subVectors(i,t),Yi.subVectors(e,t),gi.cross(Yi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),gi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ar.subVectors(s,i),Cr.subVectors(r,i),wu.subVectors(e,i);let l=Ar.dot(wu),c=Cr.dot(wu);if(l<=0&&c<=0)return t.copy(i);Tu.subVectors(e,s);let h=Ar.dot(Tu),u=Cr.dot(Tu);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Ar,o);Eu.subVectors(e,r);let d=Ar.dot(Eu),m=Cr.dot(Eu);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Cr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Zf.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Zf,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(Ar,o).addScaledVector(Cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},za={h:0,s:0,l:0};function Iu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=i,At.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=At.workingColorSpace){if(e=lh(e,1),t=Mt(t,0,1),i=Mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Iu(o,r,e+1/3),this.g=Iu(o,r,e),this.b=Iu(o,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=mn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let i=rp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return At.workingToColorSpace(Mn.copy(this),e),Math.round(Mt(Mn.r*255,0,255))*65536+Math.round(Mt(Mn.g*255,0,255))*256+Math.round(Mt(Mn.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Mn.copy(this),t);let i=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=mn){At.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,i=Mn.g,s=Mn.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+t,gs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gs),e.getHSL(za);let i=Do(gs.h,za.h,t),s=Do(gs.s,za.s,t),r=Do(gs.l,za.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Ye;Ye.NAMES=rp;var Sg=0,Ri=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Ks(),this.name="",this.type="Material",this.blending=Hs,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=nc,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(i.blending=this.blending),this.side!==Vn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==tc&&(i.blendSrc=this.blendSrc),this.blendDst!==nc&&(i.blendDst=this.blendDst),this.blendEquation!==_s&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qt=class extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new O,ka=new ot,wg=0,Lt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wu,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ka.fromBufferAttribute(this,t),ka.applyMatrix3(e),this.setXY(t,ka.x,ka.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Dr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Pn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Pn(t,this.array),i=Pn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Pn(t,this.array),i=Pn(i,this.array),s=Pn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Pn(t,this.array),i=Pn(i,this.array),s=Pn(s,this.array),r=Pn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wu&&(e.usage=this.usage),e}};var ko=class extends Lt{constructor(e,t,i){super(new Uint8Array(e),t,i)}};var Vo=class extends Lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ho=class extends Lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var at=class extends Lt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Tg=0,ti=new et,Pu=new Xt,Rr=new O,kn=new sn,Ao=new sn,dn=new O,Nt=class n extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uh(e)?Ho:Vo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ht().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,i){return ti.makeTranslation(e,t,i),this.applyMatrix4(ti),this}scale(e,t,i){return ti.makeScale(e,t,i),this.applyMatrix4(ti),this}lookAt(e){return Pu.lookAt(e),Pu.updateMatrix(),this.applyMatrix4(Pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ao.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(kn.min,Ao.min),kn.expandByPoint(dn),dn.addVectors(kn.max,Ao.max),kn.expandByPoint(dn)):(kn.expandByPoint(Ao.min),kn.expandByPoint(Ao.max))}kn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)dn.fromBufferAttribute(a,c),l&&(Rr.fromBufferAttribute(e,c),dn.add(Rr)),s=Math.max(s,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new O,l[E]=new O;let c=new O,h=new O,u=new O,f=new ot,d=new ot,m=new ot,x=new O,g=new O;function p(E,M,_){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,_),f.fromBufferAttribute(r,E),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,_),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let w=1/(d.x*m.y-m.x*d.y);isFinite(w)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(w),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(w),a[E].add(x),a[M].add(x),a[_].add(x),l[E].add(g),l[M].add(g),l[_].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,M=y.length;E<M;++E){let _=y[E],w=_.start,I=_.count;for(let D=w,U=w+I;D<U;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let S=new O,v=new O,T=new O,A=new O;function b(E){T.fromBufferAttribute(s,E),A.copy(T);let M=a[E];S.copy(M),S.sub(T.multiplyScalar(T.dot(M))).normalize(),v.crossVectors(A,M);let w=v.dot(l[E])<0?-1:1;o.setXYZW(E,S.x,S.y,S.z,w)}for(let E=0,M=y.length;E<M;++E){let _=y[E],w=_.start,I=_.count;for(let D=w,U=w+I;D<U;D+=3)b(e.getX(D+0)),b(e.getX(D+1)),b(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Lt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jf=new et,zs=new Ci,Va=new xn,$f=new O,Ha=new O,Ga=new O,Wa=new O,Lu=new O,Xa=new O,Kf=new O,qa=new O,Ne=class extends Xt{constructor(e=new Nt,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Xa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Lu.fromBufferAttribute(u,e),o?Xa.addScaledVector(Lu,h):Xa.addScaledVector(Lu.sub(t),h))}t.add(Xa)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(Va.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Va,$f)===null||zs.origin.distanceToSquared($f)>(e.far-e.near)**2))&&(Jf.copy(r).invert(),zs.copy(e.ray).applyMatrix4(Jf),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),S=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,T=S;v<T;v+=3){let A=a.getX(v),b=a.getX(v+1),E=a.getX(v+2);s=Ya(this,p,e,i,c,h,u,A,b,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),S=a.getX(g+1),v=a.getX(g+2);s=Ya(this,o,e,i,c,h,u,y,S,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,T=S;v<T;v+=3){let A=v,b=v+1,E=v+2;s=Ya(this,p,e,i,c,h,u,A,b,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,S=g+1,v=g+2;s=Ya(this,o,e,i,c,h,u,y,S,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Eg(n,e,t,i,s,r,o,a){let l;if(e.side===on?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Vn,a),l===null)return null;qa.copy(a),qa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(qa);return c<t.near||c>t.far?null:{distance:c,point:qa.clone(),object:n}}function Ya(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Ha),n.getVertexPosition(l,Ga),n.getVertexPosition(c,Wa);let h=Eg(n,e,t,i,Ha,Ga,Wa,Kf);if(h){let u=new O;vs.getBarycoord(Kf,Ha,Ga,Wa,u),s&&(h.uv=vs.getInterpolatedAttribute(s,a,l,c,u,new ot)),r&&(h.uv1=vs.getInterpolatedAttribute(r,a,l,c,u,new ot)),o&&(h.normal=vs.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};vs.getNormal(Ha,Ga,Wa,f.normal),h.face=f,h.barycoord=u}return h}var wn=class n extends Nt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(h,3)),this.setAttribute("uv",new at(u,2));function m(x,g,p,y,S,v,T,A,b,E,M){let _=v/b,w=T/E,I=v/2,D=T/2,U=A/2,F=b+1,B=E+1,q=0,k=0,j=new O;for(let le=0;le<B;le++){let ce=le*w-D;for(let Te=0;Te<F;Te++){let se=Te*_-I;j[x]=se*y,j[g]=ce*S,j[p]=U,c.push(j.x,j.y,j.z),j[x]=0,j[g]=0,j[p]=A>0?1:-1,h.push(j.x,j.y,j.z),u.push(Te/b),u.push(1-le/E),q+=1}}for(let le=0;le<E;le++)for(let ce=0;ce<b;ce++){let Te=f+ce+F*le,se=f+ce+F*(le+1),Q=f+(ce+1)+F*(le+1),Y=f+(ce+1)+F*le;l.push(Te,se,Y),l.push(se,Q,Y),k+=6}a.addGroup(d,k,M),d+=k,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function js(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function En(n){let e={};for(let t=0;t<n.length;t++){let i=js(n[t]);for(let s in i)e[s]=i[s]}return e}function Ag(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function hh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var op={clone:js,merge:En},Cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cg,this.fragmentShader=Rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=Ag(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Go=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xs=new O,jf=new ot,Qf=new ot,zt=class extends Go{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,jf,Qf),t.subVectors(Qf,jf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ir=-90,Pr=1,cc=class extends Xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(Ir,Pr,e,t);s.layers=this.layers,this.add(s);let r=new zt(Ir,Pr,e,t);r.layers=this.layers,this.add(r);let o=new zt(Ir,Pr,e,t);o.layers=this.layers,this.add(o);let a=new zt(Ir,Pr,e,t);a.layers=this.layers,this.add(a);let l=new zt(Ir,Pr,e,t);l.layers=this.layers,this.add(l);let c=new zt(Ir,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===No)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Wo=class extends Sn{constructor(e=[],t=Js,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lc=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Wo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new bt({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:ji});r.uniforms.tEquirect.value=t;let o=new Ne(s,r),a=t.minFilter;return t.minFilter===Tn&&(t.minFilter=Kt),new cc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Ct=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ig={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ig)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var en=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ed=new O,td=new ut,nd=new ut,Pg=new O,id=new et,Za=new O,Du=new xn,sd=new et,Uu=new Ci,Xo=class extends Ne{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zu,this.bindMatrix=new et,this.bindMatrixInverse=new et,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new sn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Za),this.boundingBox.expandByPoint(Za)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Za),this.boundingSphere.expandByPoint(Za)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Du.copy(this.boundingSphere),Du.applyMatrix4(s),e.ray.intersectsSphere(Du)!==!1&&(sd.copy(s).invert(),Uu.copy(e.ray).applyMatrix4(sd),!(this.boundingBox!==null&&Uu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Uu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;td.fromBufferAttribute(s.attributes.skinIndex,e),nd.fromBufferAttribute(s.attributes.skinWeight,e),ed.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=nd.getComponent(r);if(o!==0){let a=td.getComponent(r);id.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Pg.copy(ed).applyMatrix4(id),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},kr=class extends Xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hn=class extends Sn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=bn,h=bn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rd=new et,Lg=new et,qo=class n{constructor(e=[],t=[]){this.uuid=Ks(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new et)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new et;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Lg;rd.multiplyMatrices(a,t[r]),rd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Hn(t,e,e,an,si);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new kr),this.bones.push(o),this.boneInverses.push(new et().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Vr=class extends Lt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Lr=new et,od=new et,Ja=[],ad=new sn,Dg=new et,Co=new Ne,Ro=new xn,Yo=class extends Ne{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Dg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lr),ad.copy(e.boundingBox).applyMatrix4(Lr),this.boundingBox.union(ad)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lr),Ro.copy(e.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(i),e.ray.intersectsSphere(Ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lr),od.multiplyMatrices(i,Lr),Co.matrixWorld=od,Co.raycast(e,Ja);for(let o=0,a=Ja.length;o<a;o++){let l=Ja[o];l.instanceId=r,l.object=this,t.push(l)}Ja.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hn(new Float32Array(s*this.count),s,this.count,Hc,si));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fu=new O,Ug=new O,Fg=new ht,ni=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Fu.subVectors(i,t).cross(Ug.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Fu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Fg.getNormalMatrix(e),s=this.coplanarPoint(Fu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ks=new xn,Ng=new ot(.5,.5),$a=new O,Ii=class{constructor(e=new ni,t=new ni,i=new ni,s=new ni,r=new ni,o=new ni){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],y=r[12],S=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,d-h,p-m,T-y).normalize(),s[1].setComponents(c+o,d+h,p+m,T+y).normalize(),s[2].setComponents(c+a,d+u,p+x,T+S).normalize(),s[3].setComponents(c-a,d-u,p-x,T-S).normalize(),i)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,d-f,p-g,T-v).normalize();else if(s[4].setComponents(c-l,d-f,p-g,T-v).normalize(),t===xi)s[5].setComponents(c+l,d+f,p+g,T+v).normalize();else if(t===No)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=Ng.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if($a.x=s.normal.x>0?e.max.x:e.min.x,$a.y=s.normal.y>0?e.max.y:e.min.y,$a.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var uc=class extends Ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hc=new O,fc=new O,cd=new et,Io=new Ci,Ka=new xn,Nu=new O,ld=new O,dc=class extends Xt{constructor(e=new Nt,t=new uc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)hc.fromBufferAttribute(t,s-1),fc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=hc.distanceTo(fc);e.setAttribute("lineDistance",new at(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,e.ray.intersectsSphere(Ka)===!1)return;cd.copy(s).invert(),Io.copy(e.ray).applyMatrix4(cd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=h.getX(x),y=h.getX(x+1),S=ja(this,e,Io,l,p,y,x);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=ja(this,e,Io,l,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=ja(this,e,Io,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=ja(this,e,Io,l,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ja(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(hc.fromBufferAttribute(a,s),fc.fromBufferAttribute(a,r),t.distanceSqToSegment(hc,fc,Nu,ld)>i)return;Nu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Nu);if(!(c<e.near||c>e.far))return{distance:c,point:ld.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var ud=new O,hd=new O,Zo=class extends dc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)ud.fromBufferAttribute(t,s),hd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ud.distanceTo(hd);e.setAttribute("lineDistance",new at(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Jo=class extends Sn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=bn,this.minFilter=bn,this.generateMipmaps=!1,this.needsUpdate=!0}};var Ki=class extends Sn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$o=class extends Sn{constructor(e,t,i=Ss,s,r,o,a=bn,l=bn,c,h=Fr,u=1){if(h!==Fr&&h!==qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ko=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Xs=class n extends Nt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=i/2,p=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new at(u,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(d,2));function y(){let v=new O,T=new O,A=0,b=(t-e)/i;for(let E=0;E<=r;E++){let M=[],_=E/r,w=_*(t-e)+e;for(let I=0;I<=s;I++){let D=I/s,U=D*l+a,F=Math.sin(U),B=Math.cos(U);T.x=w*F,T.y=-_*i+g,T.z=w*B,u.push(T.x,T.y,T.z),v.set(F,b,B).normalize(),f.push(v.x,v.y,v.z),d.push(D,1-_),M.push(m++)}x.push(M)}for(let E=0;E<s;E++)for(let M=0;M<r;M++){let _=x[M][E],w=x[M+1][E],I=x[M+1][E+1],D=x[M][E+1];(e>0||M!==0)&&(h.push(_,w,D),A+=3),(t>0||M!==r-1)&&(h.push(w,I,D),A+=3)}c.addGroup(p,A,0),p+=A}function S(v){let T=m,A=new ot,b=new O,E=0,M=v===!0?e:t,_=v===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,g*_,0),f.push(0,_,0),d.push(.5,.5),m++;let w=m;for(let I=0;I<=s;I++){let U=I/s*l+a,F=Math.cos(U),B=Math.sin(U);b.x=M*B,b.y=g*_,b.z=M*F,u.push(b.x,b.y,b.z),f.push(0,_,0),A.x=F*.5+.5,A.y=B*.5*_+.5,d.push(A.x,A.y),m++}for(let I=0;I<s;I++){let D=T+I,U=w+I;v===!0?h.push(U,U+1,D):h.push(U+1,U,D),E+=3}c.addGroup(p,E,v===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pc=class n extends Nt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(r.slice(),3)),this.setAttribute("uv",new at(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new O,v=new O,T=new O;for(let A=0;A<t.length;A+=3)d(t[A+0],S),d(t[A+1],v),d(t[A+2],T),l(S,v,T,y)}function l(y,S,v,T){let A=T+1,b=[];for(let E=0;E<=A;E++){b[E]=[];let M=y.clone().lerp(v,E/A),_=S.clone().lerp(v,E/A),w=A-E;for(let I=0;I<=w;I++)I===0&&E===A?b[E][I]=M:b[E][I]=M.clone().lerp(_,I/w)}for(let E=0;E<A;E++)for(let M=0;M<2*(A-E)-1;M++){let _=Math.floor(M/2);M%2===0?(f(b[E][_+1]),f(b[E+1][_]),f(b[E][_])):(f(b[E][_+1]),f(b[E+1][_+1]),f(b[E+1][_]))}}function c(y){let S=new O;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(y),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let y=new O;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let v=g(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;o.push(v,1-T)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){let S=o[y+0],v=o[y+2],T=o[y+4],A=Math.max(S,v,T),b=Math.min(S,v,T);A>.9&&b<.1&&(S<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,S){let v=y*3;S.x=e[v+0],S.y=e[v+1],S.z=e[v+2]}function m(){let y=new O,S=new O,v=new O,T=new O,A=new ot,b=new ot,E=new ot;for(let M=0,_=0;M<r.length;M+=9,_+=6){y.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),A.set(o[_+0],o[_+1]),b.set(o[_+2],o[_+3]),E.set(o[_+4],o[_+5]),T.copy(y).add(S).add(v).divideScalar(3);let w=g(T);x(A,_+0,y,w),x(b,_+2,S,w),x(E,_+4,v,w)}}function x(y,S,v,T){T<0&&y.x===1&&(o[S]=y.x-1),v.x===0&&v.z===0&&(o[S]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var jo=class n extends pc{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Bt=class n extends Nt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let y=p*f-o;for(let S=0;S<c;S++){let v=S*u-r;m.push(v,-y,0),x.push(0,0,1),g.push(S/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let S=y+c*p,v=y+c*(p+1),T=y+1+c*(p+1),A=y+1+c*p;d.push(S,v,A),d.push(v,T,A)}this.setIndex(d),this.setAttribute("position",new at(m,3)),this.setAttribute("normal",new at(x,3)),this.setAttribute("uv",new at(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Qo=class n extends Nt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new O,u=new O,f=new O;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,y=(s+1)*d+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var rn=class extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var qs=class extends Ri{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mc=class extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gc=class extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Qa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Bg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ys=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xc=class extends Ys{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ku,endingEnd:ku}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vu:r=e,a=2*t-i;break;case Hu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Vu:o=e,l=2*i-t;break;case Hu:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,S=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+y*o[c+T]+S*o[l+T]+v*o[u+T];return r}},vc=class extends Ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},yc=class extends Ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Gn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qa(t,this.TimeBufferType),this.values=Qa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Qa(e.times,Array),values:Qa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Uo:t=this.InterpolantFactoryMethodDiscrete;break;case sc:t=this.InterpolantFactoryMethodLinear;break;case ec:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return sc;case this.InterpolantFactoryMethodSmooth:return ec}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Bg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ec,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=sc;var Ms=class extends Gn{constructor(e,t,i){super(e,t,i)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Uo;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}};_c.prototype.ValueTypeName="color";var Mc=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}};Mc.prototype.ValueTypeName="number";var bc=class extends Ys{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)gn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ea=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends Gn{constructor(e,t,i){super(e,t,i)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Uo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Sc=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}};Sc.prototype.ValueTypeName="vector";var wc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ap=new wc,Tc=class{constructor(e){this.manager=e!==void 0?e:ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hr=class extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},vi=class extends Hr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Bu=new et,fd=new O,dd=new O,Ec=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ii,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;fd.setFromMatrixPosition(e.matrixWorld),t.position.copy(fd),dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dd),t.updateMatrixWorld(),Bu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var pd=new et,Po=new O,Ou=new O,Xu=class extends Ec{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Po.setFromMatrixPosition(e.matrixWorld),i.position.copy(Po),Ou.copy(i.position),Ou.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ou),i.updateMatrixWorld(),s.makeTranslation(-Po.x,-Po.y,-Po.z),pd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pd,i.coordinateSystem,i.reversedDepth)}},yi=class extends Hr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Xu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ta=class extends Go{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qu=class extends Ec{constructor(){super(new ta(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wn=class extends Hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new qu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ac=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var fh="\\[\\]\\.:\\/",Og=new RegExp("["+fh+"]","g"),dh="[^"+fh+"]",zg="[^"+fh.replace("\\.","")+"]",kg=/((?:WC+[\/:])*)/.source.replace("WC",dh),Vg=/(WCOD+)?/.source.replace("WCOD",zg),Hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dh),Gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dh),Wg=new RegExp("^"+kg+Vg+Hg+Gg+"$"),Xg=["material","materials","bones","map"],Yu=class{constructor(e,t,i){let s=i||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Og,"")}static parseTrackName(e){let t=Wg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Xg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Yu;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BM=new Float32Array(1);function ph(n,e,t,i){let s=qg(i);switch(t){case ih:return n*e;case Hc:return n*e/s.components*s.byteLength;case Gc:return n*e/s.components*s.byteLength;case rh:return n*e*2/s.components*s.byteLength;case Wc:return n*e*2/s.components*s.byteLength;case sh:return n*e*3/s.components*s.byteLength;case an:return n*e*4/s.components*s.byteLength;case Xc:return n*e*4/s.components*s.byteLength;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oa:case aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yc:case Jc:return Math.max(n,16)*Math.max(e,8)/4;case qc:case Zc:return Math.max(n,8)*Math.max(e,8)/2;case $c:case Kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case tl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case nl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case il:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case sl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case cl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ll:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case dl:case pl:case ml:return Math.ceil(n/4)*Math.ceil(e/4)*16;case gl:case xl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case vl:case yl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qg(n){switch(n){case _i:case Qu:return{byteLength:1,components:1};case Gr:case eh:case Wr:return{byteLength:2,components:1};case kc:case Vc:return{byteLength:2,components:4};case Ss:case zc:case si:return{byteLength:4,components:1};case th:case nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Pp(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Qg(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tx=`#ifdef USE_ALPHAHASH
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
#endif`,nx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ox=`#ifdef USE_AOMAP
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
#endif`,ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cx=`#ifdef USE_BATCHING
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
#endif`,lx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dx=`#ifdef USE_IRIDESCENCE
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
#endif`,px=`#ifdef USE_BUMPMAP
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
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sx=`#define PI 3.141592653589793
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
} // validated`,wx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",Px=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vx=`#ifdef USE_GRADIENTMAP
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
}`,Hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xx=`uniform bool receiveShadow;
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
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kx=`PhysicalMaterial material;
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
#endif`,jx=`struct PhysicalMaterial {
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
}`,Qx=`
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
#endif`,ev=`#if defined( RE_IndirectDiffuse )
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
#endif`,tv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ov=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lv=`#if defined( USE_POINTS_UV )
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
#endif`,uv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mv=`#ifdef USE_MORPHTARGETS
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
#endif`,gv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bv=`#ifdef USE_NORMALMAP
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
#endif`,Sv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ev=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Av=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Iv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ov=`float getShadowMask() {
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
}`,zv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kv=`#ifdef USE_SKINNING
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
#endif`,Vv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hv=`#ifdef USE_SKINNING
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
#endif`,Gv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yv=`#ifdef USE_TRANSMISSION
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
#endif`,Zv=`#ifdef USE_TRANSMISSION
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
#endif`,Jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ey=`uniform sampler2D t2D;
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
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ny=`#ifdef ENVMAP_TYPE_CUBE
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`#include <common>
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
}`,oy=`#if DEPTH_PACKING == 3200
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
}`,ay=`#define DISTANCE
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
}`,cy=`#define DISTANCE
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`uniform float scale;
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
}`,fy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,py=`uniform vec3 diffuse;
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
}`,my=`#define LAMBERT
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
}`,gy=`#define LAMBERT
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
}`,xy=`#define MATCAP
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
}`,vy=`#define MATCAP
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
}`,yy=`#define NORMAL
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
}`,_y=`#define NORMAL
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
}`,My=`#define PHONG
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
}`,by=`#define PHONG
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
}`,Sy=`#define STANDARD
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
}`,wy=`#define STANDARD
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
}`,Ty=`#define TOON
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
}`,Ey=`#define TOON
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
}`,Ay=`uniform float size;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,Ry=`#include <common>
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
}`,Iy=`uniform vec3 color;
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
}`,Py=`uniform float rotation;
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
}`,Ly=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:ex,alphahash_pars_fragment:tx,alphamap_fragment:nx,alphamap_pars_fragment:ix,alphatest_fragment:sx,alphatest_pars_fragment:rx,aomap_fragment:ox,aomap_pars_fragment:ax,batching_pars_vertex:cx,batching_vertex:lx,begin_vertex:ux,beginnormal_vertex:hx,bsdfs:fx,iridescence_fragment:dx,bumpmap_pars_fragment:px,clipping_planes_fragment:mx,clipping_planes_pars_fragment:gx,clipping_planes_pars_vertex:xx,clipping_planes_vertex:vx,color_fragment:yx,color_pars_fragment:_x,color_pars_vertex:Mx,color_vertex:bx,common:Sx,cube_uv_reflection_fragment:wx,defaultnormal_vertex:Tx,displacementmap_pars_vertex:Ex,displacementmap_vertex:Ax,emissivemap_fragment:Cx,emissivemap_pars_fragment:Rx,colorspace_fragment:Ix,colorspace_pars_fragment:Px,envmap_fragment:Lx,envmap_common_pars_fragment:Dx,envmap_pars_fragment:Ux,envmap_pars_vertex:Fx,envmap_physical_pars_fragment:qx,envmap_vertex:Nx,fog_vertex:Bx,fog_pars_vertex:Ox,fog_fragment:zx,fog_pars_fragment:kx,gradientmap_pars_fragment:Vx,lightmap_pars_fragment:Hx,lights_lambert_fragment:Gx,lights_lambert_pars_fragment:Wx,lights_pars_begin:Xx,lights_toon_fragment:Yx,lights_toon_pars_fragment:Zx,lights_phong_fragment:Jx,lights_phong_pars_fragment:$x,lights_physical_fragment:Kx,lights_physical_pars_fragment:jx,lights_fragment_begin:Qx,lights_fragment_maps:ev,lights_fragment_end:tv,logdepthbuf_fragment:nv,logdepthbuf_pars_fragment:iv,logdepthbuf_pars_vertex:sv,logdepthbuf_vertex:rv,map_fragment:ov,map_pars_fragment:av,map_particle_fragment:cv,map_particle_pars_fragment:lv,metalnessmap_fragment:uv,metalnessmap_pars_fragment:hv,morphinstance_vertex:fv,morphcolor_vertex:dv,morphnormal_vertex:pv,morphtarget_pars_vertex:mv,morphtarget_vertex:gv,normal_fragment_begin:xv,normal_fragment_maps:vv,normal_pars_fragment:yv,normal_pars_vertex:_v,normal_vertex:Mv,normalmap_pars_fragment:bv,clearcoat_normal_fragment_begin:Sv,clearcoat_normal_fragment_maps:wv,clearcoat_pars_fragment:Tv,iridescence_pars_fragment:Ev,opaque_fragment:Av,packing:Cv,premultiplied_alpha_fragment:Rv,project_vertex:Iv,dithering_fragment:Pv,dithering_pars_fragment:Lv,roughnessmap_fragment:Dv,roughnessmap_pars_fragment:Uv,shadowmap_pars_fragment:Fv,shadowmap_pars_vertex:Nv,shadowmap_vertex:Bv,shadowmask_pars_fragment:Ov,skinbase_vertex:zv,skinning_pars_vertex:kv,skinning_vertex:Vv,skinnormal_vertex:Hv,specularmap_fragment:Gv,specularmap_pars_fragment:Wv,tonemapping_fragment:Xv,tonemapping_pars_fragment:qv,transmission_fragment:Yv,transmission_pars_fragment:Zv,uv_pars_fragment:Jv,uv_pars_vertex:$v,uv_vertex:Kv,worldpos_vertex:jv,background_vert:Qv,background_frag:ey,backgroundCube_vert:ty,backgroundCube_frag:ny,cube_vert:iy,cube_frag:sy,depth_vert:ry,depth_frag:oy,distanceRGBA_vert:ay,distanceRGBA_frag:cy,equirect_vert:ly,equirect_frag:uy,linedashed_vert:hy,linedashed_frag:fy,meshbasic_vert:dy,meshbasic_frag:py,meshlambert_vert:my,meshlambert_frag:gy,meshmatcap_vert:xy,meshmatcap_frag:vy,meshnormal_vert:yy,meshnormal_frag:_y,meshphong_vert:My,meshphong_frag:by,meshphysical_vert:Sy,meshphysical_frag:wy,meshtoon_vert:Ty,meshtoon_frag:Ey,points_vert:Ay,points_frag:Cy,shadow_vert:Ry,shadow_frag:Iy,sprite_vert:Py,sprite_frag:Ly},Re={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Li={basic:{uniforms:En([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:En([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:En([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:En([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:En([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ye(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:En([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:En([Re.points,Re.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:En([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:En([Re.common,Re.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:En([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:En([Re.sprite,Re.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:En([Re.common,Re.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:En([Re.lights,Re.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Li.physical={uniforms:En([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Ml={r:0,b:0,g:0},Qs=new Un,Dy=new et;function Uy(n,e,t,i,s,r,o){let a=new Ye(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?t:e).get(v)),v}function x(S){let v=!1,T=m(S);T===null?p(a,l):T&&T.isColor&&(p(T,1),v=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(S,v){let T=m(v);T&&(T.isCubeTexture||T.mapping===na)?(h===void 0&&(h=new Ne(new wn(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:js(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qs.copy(v.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(Qs)),h.material.toneMapped=At.getTransfer(T.colorSpace)!==Dt,(u!==T||f!==T.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Ne(new Bt(2,2),new bt({name:"BackgroundMaterial",uniforms:js(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=At.getTransfer(T.colorSpace)!==Dt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,v){S.getRGB(Ml,hh(n)),i.buffers.color.setClear(Ml.r,Ml.g,Ml.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:x,addToRenderList:g,dispose:y}}function Fy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(_,w,I,D,U){let F=!1,B=u(D,I,w);r!==B&&(r=B,c(r.object)),F=d(_,D,I,U),F&&m(_,D,I,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,v(_,w,I,D),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,w,I){let D=I.wireframe===!0,U=i[_.id];U===void 0&&(U={},i[_.id]=U);let F=U[w.id];F===void 0&&(F={},U[w.id]=F);let B=F[D];return B===void 0&&(B=f(l()),F[D]=B),B}function f(_){let w=[],I=[],D=[];for(let U=0;U<t;U++)w[U]=0,I[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:I,attributeDivisors:D,object:_,attributes:{},index:null}}function d(_,w,I,D){let U=r.attributes,F=w.attributes,B=0,q=I.getAttributes();for(let k in q)if(q[k].location>=0){let le=U[k],ce=F[k];if(ce===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(ce=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(ce=_.instanceColor)),le===void 0||le.attribute!==ce||ce&&le.data!==ce.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function m(_,w,I,D){let U={},F=w.attributes,B=0,q=I.getAttributes();for(let k in q)if(q[k].location>=0){let le=F[k];le===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(le=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(le=_.instanceColor));let ce={};ce.attribute=le,le&&le.data&&(ce.data=le.data),U[k]=ce,B++}r.attributes=U,r.attributesNum=B,r.index=D}function x(){let _=r.newAttributes;for(let w=0,I=_.length;w<I;w++)_[w]=0}function g(_){p(_,0)}function p(_,w){let I=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;I[_]=1,D[_]===0&&(n.enableVertexAttribArray(_),D[_]=1),U[_]!==w&&(n.vertexAttribDivisor(_,w),U[_]=w)}function y(){let _=r.newAttributes,w=r.enabledAttributes;for(let I=0,D=w.length;I<D;I++)w[I]!==_[I]&&(n.disableVertexAttribArray(I),w[I]=0)}function S(_,w,I,D,U,F,B){B===!0?n.vertexAttribIPointer(_,w,I,U,F):n.vertexAttribPointer(_,w,I,D,U,F)}function v(_,w,I,D){x();let U=D.attributes,F=I.getAttributes(),B=w.defaultAttributeValues;for(let q in F){let k=F[q];if(k.location>=0){let j=U[q];if(j===void 0&&(q==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),q==="instanceColor"&&_.instanceColor&&(j=_.instanceColor)),j!==void 0){let le=j.normalized,ce=j.itemSize,Te=e.get(j);if(Te===void 0)continue;let se=Te.buffer,Q=Te.type,Y=Te.bytesPerElement,H=Q===n.INT||Q===n.UNSIGNED_INT||j.gpuType===zc;if(j.isInterleavedBufferAttribute){let W=j.data,ee=W.stride,pe=j.offset;if(W.isInstancedInterleavedBuffer){for(let oe=0;oe<k.locationSize;oe++)p(k.location+oe,W.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let oe=0;oe<k.locationSize;oe++)g(k.location+oe);n.bindBuffer(n.ARRAY_BUFFER,se);for(let oe=0;oe<k.locationSize;oe++)S(k.location+oe,ce/k.locationSize,Q,le,ee*Y,(pe+ce/k.locationSize*oe)*Y,H)}else{if(j.isInstancedBufferAttribute){for(let W=0;W<k.locationSize;W++)p(k.location+W,j.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let W=0;W<k.locationSize;W++)g(k.location+W);n.bindBuffer(n.ARRAY_BUFFER,se);for(let W=0;W<k.locationSize;W++)S(k.location+W,ce/k.locationSize,Q,le,ce*Y,ce/k.locationSize*W*Y,H)}}else if(B!==void 0){let le=B[q];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(k.location,le);break;case 3:n.vertexAttrib3fv(k.location,le);break;case 4:n.vertexAttrib4fv(k.location,le);break;default:n.vertexAttrib1fv(k.location,le)}}}}y()}function T(){E();for(let _ in i){let w=i[_];for(let I in w){let D=w[I];for(let U in D)h(D[U].object),delete D[U];delete w[I]}delete i[_]}}function A(_){if(i[_.id]===void 0)return;let w=i[_.id];for(let I in w){let D=w[I];for(let U in D)h(D[U].object),delete D[U];delete w[I]}delete i[_.id]}function b(_){for(let w in i){let I=i[w];if(I[_.id]===void 0)continue;let D=I[_.id];for(let U in D)h(D[U].object),delete D[U];delete I[_.id]}}function E(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Ny(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function By(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==an&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let E=b===Wr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==_i&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==si&&!E)}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:T,maxSamples:A}}function Oy(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ni,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:i,S=y*4,v=p.clippingState||null;l.value=v,v=h(m,f,S,d);for(let T=0;T!==S;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,v=d;S!==x;++S,v+=4)o.copy(u[S]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function zy(n){let e=new WeakMap;function t(o,a){return a===Nc?o.mapping=Js:a===Bc&&(o.mapping=$s),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Nc||a===Bc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new lc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Zr=4,cp=[.125,.215,.35,.446,.526,.582],nr=20,mh=new ta,lp=new Ye,gh=null,xh=0,vh=0,yh=!1,tr=(1+Math.sqrt(5))/2,Yr=1/tr,up=[new O(-tr,Yr,0),new O(tr,Yr,0),new O(-Yr,0,tr),new O(Yr,0,tr),new O(0,tr,-Yr),new O(0,tr,Yr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],ky=new O,$r=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=ky}=r;gh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gh,xh,vh),this._renderer.xr.enabled=yh,e.scissorTest=!1,bl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Js||e.mapping===$s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:Wr,format:an,colorSpace:Ws,depthBuffer:!1},s=hp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vy(r)),this._blurMaterial=Hy(r,e,t)}return s}_compileMaterial(e){let t=new Ne(this._lodPlanes[0],e);this._renderer.compile(t,mh)}_sceneToCubeUV(e,t,i,s,r){let l=new zt(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(lp),u.toneMapping=Qi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new qt({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new Ne(new wn,x),p=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(lp),p=!0);for(let S=0;S<6;S++){let v=S%3;v===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):v===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let T=this._cubeSize;bl(s,v*T,S>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Js||e.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;bl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,mh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=up[(s-r-1)%up.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ne(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*nr-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):nr;g>nr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${nr}`);let p=[],y=0;for(let b=0;b<nr;++b){let E=b/x,M=Math.exp(-E*E/2);p.push(M),b===0?y+=M:b<g&&(y+=2*M)}for(let b=0;b<p.length;b++)p[b]=p[b]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=m,f.mipInt.value=S-i;let v=this._sizeLods[s],T=3*v*(s>S-Zr?s-S+Zr:0),A=4*(this._cubeSize-v);bl(t,T,A,3*v,2*v),l.setRenderTarget(t),l.render(u,mh)}};function Vy(n){let e=[],t=[],i=[],s=n,r=n-Zr+1+cp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-Zr?l=cp[o-n+Zr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),S=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let A=0;A<d;A++){let b=A%3*2/3-1,E=A>2?0:-1,M=[b,E,0,b+2/3,E,0,b+2/3,E+1,0,b,E,0,b+2/3,E+1,0,b,E+1,0];y.set(M,x*m*A),S.set(f,g*m*A);let _=[A,A,A,A,A,A];v.set(_,p*m*A)}let T=new Nt;T.setAttribute("position",new Lt(y,x)),T.setAttribute("uv",new Lt(S,g)),T.setAttribute("faceIndex",new Lt(v,p)),e.push(T),s>Zr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function hp(n,e,t){let i=new Ln(n,e,t);return i.texture.mapping=na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Hy(n,e,t){let i=new Float32Array(nr),s=new O(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function fp(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rh(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function dp(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Rh(){return`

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
	`}function Gy(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Nc||l===Bc,h=l===Js||l===$s;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new $r(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new $r(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Wy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Br("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Xy(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let S=0,v=y.length;S<v;S+=3){let T=y[S+0],A=y[S+1],b=y[S+2];f.push(T,A,A,b,b,T)}}else if(m!==void 0){let y=m.array;x=m.version;for(let S=0,v=y.length/3-1;S<v;S+=3){let T=S+0,A=S+1,b=S+2;f.push(T,A,A,b,b,T)}}else return;let g=new(uh(f)?Ho:Vo)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function qy(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),t.update(d,i,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Yy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Zy(n,e,t){let i=new WeakMap,s=new ut;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let M=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let v=a.attributes.position.count*S,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let A=new Float32Array(v*T*4*u),b=new Oo(A,v,T,u);b.type=si,b.needsUpdate=!0;let E=S*4;for(let _=0;_<u;_++){let w=g[_],I=p[_],D=y[_],U=v*T*4*_;for(let F=0;F<w.count;F++){let B=F*E;d===!0&&(s.fromBufferAttribute(w,F),A[U+B+0]=s.x,A[U+B+1]=s.y,A[U+B+2]=s.z,A[U+B+3]=0),m===!0&&(s.fromBufferAttribute(I,F),A[U+B+4]=s.x,A[U+B+5]=s.y,A[U+B+6]=s.z,A[U+B+7]=0),x===!0&&(s.fromBufferAttribute(D,F),A[U+B+8]=s.x,A[U+B+9]=s.y,A[U+B+10]=s.z,A[U+B+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:b,size:new ot(v,T)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Jy(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Lp=new Sn,pp=new $o(1,1),Dp=new Oo,Up=new ac,Fp=new Wo,mp=[],gp=[],xp=new Float32Array(16),vp=new Float32Array(9),yp=new Float32Array(4);function Kr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=mp[s];if(r===void 0&&(r=new Float32Array(s),mp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Tl(n,e){let t=gp[e];t===void 0&&(t=new Int32Array(e),gp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $y(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2fv(this.addr,e),ln(t,e)}}function jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;n.uniform3fv(this.addr,e),ln(t,e)}}function Qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4fv(this.addr,e),ln(t,e)}}function e1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,i))return;yp.set(i),n.uniformMatrix2fv(this.addr,!1,yp),ln(t,i)}}function t1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,i))return;vp.set(i),n.uniformMatrix3fv(this.addr,!1,vp),ln(t,i)}}function n1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,i))return;xp.set(i),n.uniformMatrix4fv(this.addr,!1,xp),ln(t,i)}}function i1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function s1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2iv(this.addr,e),ln(t,e)}}function r1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3iv(this.addr,e),ln(t,e)}}function o1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4iv(this.addr,e),ln(t,e)}}function a1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function c1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2uiv(this.addr,e),ln(t,e)}}function l1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3uiv(this.addr,e),ln(t,e)}}function u1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4uiv(this.addr,e),ln(t,e)}}function h1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(pp.compareFunction=oh,r=pp):r=Lp,t.setTexture2D(e||r,s)}function f1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Up,s)}function d1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Fp,s)}function p1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Dp,s)}function m1(n){switch(n){case 5126:return $y;case 35664:return Ky;case 35665:return jy;case 35666:return Qy;case 35674:return e1;case 35675:return t1;case 35676:return n1;case 5124:case 35670:return i1;case 35667:case 35671:return s1;case 35668:case 35672:return r1;case 35669:case 35673:return o1;case 5125:return a1;case 36294:return c1;case 36295:return l1;case 36296:return u1;case 35678:case 36198:case 36298:case 36306:case 35682:return h1;case 35679:case 36299:case 36307:return f1;case 35680:case 36300:case 36308:case 36293:return d1;case 36289:case 36303:case 36311:case 36292:return p1}}function g1(n,e){n.uniform1fv(this.addr,e)}function x1(n,e){let t=Kr(e,this.size,2);n.uniform2fv(this.addr,t)}function v1(n,e){let t=Kr(e,this.size,3);n.uniform3fv(this.addr,t)}function y1(n,e){let t=Kr(e,this.size,4);n.uniform4fv(this.addr,t)}function _1(n,e){let t=Kr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function M1(n,e){let t=Kr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function b1(n,e){let t=Kr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function S1(n,e){n.uniform1iv(this.addr,e)}function w1(n,e){n.uniform2iv(this.addr,e)}function T1(n,e){n.uniform3iv(this.addr,e)}function E1(n,e){n.uniform4iv(this.addr,e)}function A1(n,e){n.uniform1uiv(this.addr,e)}function C1(n,e){n.uniform2uiv(this.addr,e)}function R1(n,e){n.uniform3uiv(this.addr,e)}function I1(n,e){n.uniform4uiv(this.addr,e)}function P1(n,e,t){let i=this.cache,s=e.length,r=Tl(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Lp,r[o])}function L1(n,e,t){let i=this.cache,s=e.length,r=Tl(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Up,r[o])}function D1(n,e,t){let i=this.cache,s=e.length,r=Tl(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Fp,r[o])}function U1(n,e,t){let i=this.cache,s=e.length,r=Tl(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Dp,r[o])}function F1(n){switch(n){case 5126:return g1;case 35664:return x1;case 35665:return v1;case 35666:return y1;case 35674:return _1;case 35675:return M1;case 35676:return b1;case 5124:case 35670:return S1;case 35667:case 35671:return w1;case 35668:case 35672:return T1;case 35669:case 35673:return E1;case 5125:return A1;case 36294:return C1;case 36295:return R1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return L1;case 35680:case 36300:case 36308:case 36293:return D1;case 36289:case 36303:case 36311:case 36292:return U1}}var Mh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=m1(t.type)}},bh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F1(t.type)}},Sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},_h=/(\w+)(\])?(\[|\.)?/g;function _p(n,e){n.seq.push(e),n.map[e.id]=e}function N1(n,e,t){let i=n.name,s=i.length;for(_h.lastIndex=0;;){let r=_h.exec(i),o=_h.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){_p(t,c===void 0?new Mh(a,n,e):new bh(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Sh(a),_p(t,u)),t=u}}}var Jr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);N1(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Mp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var B1=37297,O1=0;function z1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var bp=new ht;function k1(n){At._getMatrix(bp,At.workingColorSpace,n);let e=`mat3( ${bp.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(n)){case Fo:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Sp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+z1(n.getShaderSource(e),a)}else return r}function V1(n,e){let t=k1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function H1(n,e){let t;switch(e){case Od:t="Linear";break;case zd:t="Reinhard";break;case kd:t="Cineon";break;case Vd:t="ACESFilmic";break;case Gd:t="AgX";break;case Wd:t="Neutral";break;case Hd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sl=new O;function G1(){At.getLuminanceCoefficients(Sl);let n=Sl.x.toFixed(4),e=Sl.y.toFixed(4),t=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function X1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function q1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ca(n){return n!==""}function wp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function wh(n){return n.replace(Y1,J1)}var Z1=new Map;function J1(n,e){let t=dt[e];if(t===void 0){let i=Z1.get(e);if(i!==void 0)t=dt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return wh(t)}var $1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ep(n){return n.replace($1,K1)}function K1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ap(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function j1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ju?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===xd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Pi&&(e="SHADOWMAP_TYPE_VSM"),e}function Q1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Js:case $s:e="ENVMAP_TYPE_CUBE";break;case na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function e_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case $s:e="ENVMAP_MODE_REFRACTION";break}return e}function t_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Fc:e="ENVMAP_BLENDING_MULTIPLY";break;case Nd:e="ENVMAP_BLENDING_MIX";break;case Bd:e="ENVMAP_BLENDING_ADD";break}return e}function n_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function i_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=j1(t),c=Q1(t),h=e_(t),u=t_(t),f=n_(t),d=W1(t),m=X1(r),x=s.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ca).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ca).join(`
`),p.length>0&&(p+=`
`)):(g=[Ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),p=[Ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qi?"#define TONE_MAPPING":"",t.toneMapping!==Qi?dt.tonemapping_pars_fragment:"",t.toneMapping!==Qi?H1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,V1("linearToOutputTexel",t.outputColorSpace),G1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ca).join(`
`)),o=wh(o),o=wp(o,t),o=Tp(o,t),a=wh(a),a=wp(a,t),a=Tp(a,t),o=Ep(o),a=Ep(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=y+g+o,v=y+p+a,T=Mp(s,s.VERTEX_SHADER,S),A=Mp(s,s.FRAGMENT_SHADER,v);s.attachShader(x,T),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(w){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(T)||"",U=s.getShaderInfoLog(A)||"",F=I.trim(),B=D.trim(),q=U.trim(),k=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,T,A);else{let le=Sp(s,T,"vertex"),ce=Sp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+F+`
`+le+`
`+ce)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(B===""||q==="")&&(j=!1);j&&(w.diagnostics={runnable:k,programLog:F,vertexShader:{log:B,prefix:g},fragmentShader:{log:q,prefix:p}})}s.deleteShader(T),s.deleteShader(A),E=new Jr(s,x),M=q1(s,x)}let E;this.getUniforms=function(){return E===void 0&&b(this),E};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,B1)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}var s_=0,Th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Eh(e),t.set(e,i)),i}},Eh=class{constructor(e){this.id=s_++,this.code=e,this.usedTimes=0}};function r_(n,e,t,i,s,r,o){let a=new zo,l=new Th,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,_,w,I,D){let U=I.fog,F=D.geometry,B=M.isMeshStandardMaterial?I.environment:null,q=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),k=q&&q.mapping===na?q.image.height:null,j=m[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let le=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ce=le!==void 0?le.length:0,Te=0;F.morphAttributes.position!==void 0&&(Te=1),F.morphAttributes.normal!==void 0&&(Te=2),F.morphAttributes.color!==void 0&&(Te=3);let se,Q,Y,H;if(j){let Tt=Li[j];se=Tt.vertexShader,Q=Tt.fragmentShader}else se=M.vertexShader,Q=M.fragmentShader,l.update(M),Y=l.getVertexShaderID(M),H=l.getFragmentShaderID(M);let W=n.getRenderTarget(),ee=n.state.buffers.depth.getReversed(),pe=D.isInstancedMesh===!0,oe=D.isBatchedMesh===!0,he=!!M.map,Ie=!!M.matcap,N=!!q,Ke=!!M.aoMap,Ae=!!M.lightMap,Pe=!!M.bumpMap,Le=!!M.normalMap,xt=!!M.displacementMap,we=!!M.emissiveMap,je=!!M.metalnessMap,wt=!!M.roughnessMap,$=M.anisotropy>0,P=M.clearcoat>0,C=M.dispersion>0,Z=M.iridescence>0,ae=M.sheen>0,fe=M.transmission>0,re=$&&!!M.anisotropyMap,Ge=P&&!!M.clearcoatMap,_e=P&&!!M.clearcoatNormalMap,Be=P&&!!M.clearcoatRoughnessMap,Ve=Z&&!!M.iridescenceMap,me=Z&&!!M.iridescenceThicknessMap,xe=ae&&!!M.sheenColorMap,$e=ae&&!!M.sheenRoughnessMap,Ue=!!M.specularMap,Ee=!!M.specularColorMap,st=!!M.specularIntensityMap,V=fe&&!!M.transmissionMap,ye=fe&&!!M.thicknessMap,be=!!M.gradientMap,ze=!!M.alphaMap,ve=M.alphaTest>0,de=!!M.alphaHash,ke=!!M.extensions,nt=Qi;M.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(nt=n.toneMapping);let Ut={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:se,fragmentShader:Q,defines:M.defines,customVertexShaderID:Y,customFragmentShaderID:H,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:oe,batchingColor:oe&&D._colorsTexture!==null,instancing:pe,instancingColor:pe&&D.instanceColor!==null,instancingMorph:pe&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Ws,alphaToCoverage:!!M.alphaToCoverage,map:he,matcap:Ie,envMap:N,envMapMode:N&&q.mapping,envMapCubeUVHeight:k,aoMap:Ke,lightMap:Ae,bumpMap:Pe,normalMap:Le,displacementMap:f&&xt,emissiveMap:we,normalMapObjectSpace:Le&&M.normalMapType===Jd,normalMapTangentSpace:Le&&M.normalMapType===_l,metalnessMap:je,roughnessMap:wt,anisotropy:$,anisotropyMap:re,clearcoat:P,clearcoatMap:Ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:Be,dispersion:C,iridescence:Z,iridescenceMap:Ve,iridescenceThicknessMap:me,sheen:ae,sheenColorMap:xe,sheenRoughnessMap:$e,specularMap:Ue,specularColorMap:Ee,specularIntensityMap:st,transmission:fe,transmissionMap:V,thicknessMap:ye,gradientMap:be,opaque:M.transparent===!1&&M.blending===Hs&&M.alphaToCoverage===!1,alphaMap:ze,alphaTest:ve,alphaHash:de,combine:M.combine,mapUv:he&&x(M.map.channel),aoMapUv:Ke&&x(M.aoMap.channel),lightMapUv:Ae&&x(M.lightMap.channel),bumpMapUv:Pe&&x(M.bumpMap.channel),normalMapUv:Le&&x(M.normalMap.channel),displacementMapUv:xt&&x(M.displacementMap.channel),emissiveMapUv:we&&x(M.emissiveMap.channel),metalnessMapUv:je&&x(M.metalnessMap.channel),roughnessMapUv:wt&&x(M.roughnessMap.channel),anisotropyMapUv:re&&x(M.anisotropyMap.channel),clearcoatMapUv:Ge&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:_e&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:me&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:$e&&x(M.sheenRoughnessMap.channel),specularMapUv:Ue&&x(M.specularMap.channel),specularColorMapUv:Ee&&x(M.specularColorMap.channel),specularIntensityMapUv:st&&x(M.specularIntensityMap.channel),transmissionMapUv:V&&x(M.transmissionMap.channel),thicknessMapUv:ye&&x(M.thicknessMap.channel),alphaMapUv:ze&&x(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Le||$),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(he||ze),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ee,skinning:D.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Te,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:nt,decodeVideoTexture:he&&M.map.isVideoTexture===!0&&At.getTransfer(M.map.colorSpace)===Dt,decodeVideoTextureEmissive:we&&M.emissiveMap.isVideoTexture===!0&&At.getTransfer(M.emissiveMap.colorSpace)===Dt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===pn,flipSided:M.side===on,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ke&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&M.extensions.multiDraw===!0||oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function p(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let w in M.defines)_.push(w),_.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(y(_,M),S(_,M),_.push(n.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function y(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function S(M,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let _=m[M.type],w;if(_){let I=Li[_];w=op.clone(I.uniforms)}else w=M.uniforms;return w}function T(M,_){let w;for(let I=0,D=h.length;I<D;I++){let U=h[I];if(U.cacheKey===_){w=U,++w.usedTimes;break}}return w===void 0&&(w=new i_(n,_,M,r),h.push(w)),w}function A(M){if(--M.usedTimes===0){let _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function b(M){l.remove(M)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:A,releaseShaderCache:b,programs:h,dispose:E}}function o_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function a_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Cp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Rp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,m,x,g){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||a_),i.length>1&&i.sort(f||Cp),s.length>1&&s.sort(f||Cp)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function c_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Rp,n.set(i,[o])):s>=r.length?(o=new Rp,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function l_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ye};break;case"SpotLight":t={position:new O,direction:new O,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function u_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var h_=0;function f_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function d_(n){let e=new l_,t=u_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,r=new et,o=new et;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,S=0,v=0,T=0,A=0,b=0;c.sort(f_);for(let M=0,_=c.length;M<_;M++){let w=c[M],I=w.color,D=w.intensity,U=w.distance,F=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=I.r*D,u+=I.g*D,f+=I.b*D;else if(w.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(w.sh.coefficients[B],D);b++}else if(w.isDirectionalLight){let B=e.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let q=w.shadow,k=t.get(w);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,i.directionalShadow[d]=k,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=w.shadow.matrix,y++}i.directional[d]=B,d++}else if(w.isSpotLight){let B=e.get(w);B.position.setFromMatrixPosition(w.matrixWorld),B.color.copy(I).multiplyScalar(D),B.distance=U,B.coneCos=Math.cos(w.angle),B.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),B.decay=w.decay,i.spot[x]=B;let q=w.shadow;if(w.map&&(i.spotLightMap[T]=w.map,T++,q.updateMatrices(w),w.castShadow&&A++),i.spotLightMatrix[x]=q.matrix,w.castShadow){let k=t.get(w);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,i.spotShadow[x]=k,i.spotShadowMap[x]=F,v++}x++}else if(w.isRectAreaLight){let B=e.get(w);B.color.copy(I).multiplyScalar(D),B.halfWidth.set(w.width*.5,0,0),B.halfHeight.set(0,w.height*.5,0),i.rectArea[g]=B,g++}else if(w.isPointLight){let B=e.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),B.distance=w.distance,B.decay=w.decay,w.castShadow){let q=w.shadow,k=t.get(w);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,k.shadowCameraNear=q.camera.near,k.shadowCameraFar=q.camera.far,i.pointShadow[m]=k,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=w.shadow.matrix,S++}i.point[m]=B,m++}else if(w.isHemisphereLight){let B=e.get(w);B.skyColor.copy(w.color).multiplyScalar(D),B.groundColor.copy(w.groundColor).multiplyScalar(D),i.hemi[p]=B,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let E=i.hash;(E.directionalLength!==d||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==y||E.numPointShadows!==S||E.numSpotShadows!==v||E.numSpotMaps!==T||E.numLightProbes!==b)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=v+T-A,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=b,E.directionalLength=d,E.pointLength=m,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=y,E.numPointShadows=S,E.numSpotShadows=v,E.numSpotMaps=T,E.numLightProbes=b,i.version=h_++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let S=c[p];if(S.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(S.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(S.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Ip(n){let e=new d_(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function p_(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ip(n),e.set(s,[a])):r>=o.length?(a=new Ip(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var m_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g_=`uniform sampler2D shadow_pass;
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
}`;function x_(n,e,t){let i=new Ii,s=new ot,r=new ot,o=new ut,a=new mc({depthPacking:Zd}),l=new gc,c={},h=t.maxTextureSize,u={[Vn]:on,[on]:Vn,[pn]:pn},f=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:m_,fragmentShader:g_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Nt;m.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ne(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ju;let p=this.type;this.render=function(A,b,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let M=n.getRenderTarget(),_=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),I=n.state;I.setBlending(ji),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=p!==Pi&&this.type===Pi,U=p===Pi&&this.type!==Pi;for(let F=0,B=A.length;F<B;F++){let q=A[F],k=q.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();if(s.multiply(j),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,k.mapSize.y=r.y)),k.map===null||D===!0||U===!0){let ce=this.type!==Pi?{minFilter:bn,magFilter:bn}:{};k.map!==null&&k.map.dispose(),k.map=new Ln(s.x,s.y,ce),k.map.texture.name=q.name+".shadowMap",k.camera.updateProjectionMatrix()}n.setRenderTarget(k.map),n.clear();let le=k.getViewportCount();for(let ce=0;ce<le;ce++){let Te=k.getViewport(ce);o.set(r.x*Te.x,r.y*Te.y,r.x*Te.z,r.y*Te.w),I.viewport(o),k.updateMatrices(q,ce),i=k.getFrustum(),v(b,E,k.camera,q,this.type)}k.isPointLightShadow!==!0&&this.type===Pi&&y(k,E),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(M,_,w)};function y(A,b){let E=e.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ln(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(b,null,E,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(b,null,E,d,x,null)}function S(A,b,E,M){let _=null,w=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)_=w;else if(_=E.isPointLight===!0?l:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let I=_.uuid,D=b.uuid,U=c[I];U===void 0&&(U={},c[I]=U);let F=U[D];F===void 0&&(F=_.clone(),U[D]=F,b.addEventListener("dispose",T)),_=F}if(_.visible=b.visible,_.wireframe=b.wireframe,M===Pi?_.side=b.shadowSide!==null?b.shadowSide:b.side:_.side=b.shadowSide!==null?b.shadowSide:u[b.side],_.alphaMap=b.alphaMap,_.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,_.map=b.map,_.clipShadows=b.clipShadows,_.clippingPlanes=b.clippingPlanes,_.clipIntersection=b.clipIntersection,_.displacementMap=b.displacementMap,_.displacementScale=b.displacementScale,_.displacementBias=b.displacementBias,_.wireframeLinewidth=b.wireframeLinewidth,_.linewidth=b.linewidth,E.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let I=n.properties.get(_);I.light=E}return _}function v(A,b,E,M,_){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Pi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let D=e.update(A),U=A.material;if(Array.isArray(U)){let F=D.groups;for(let B=0,q=F.length;B<q;B++){let k=F[B],j=U[k.materialIndex];if(j&&j.visible){let le=S(A,j,M,_);A.onBeforeShadow(n,A,b,E,D,le,k),n.renderBufferDirect(E,null,D,le,A,k),A.onAfterShadow(n,A,b,E,D,le,k)}}}else if(U.visible){let F=S(A,U,M,_);A.onBeforeShadow(n,A,b,E,D,F,null),n.renderBufferDirect(E,null,D,F,A,null),A.onAfterShadow(n,A,b,E,D,F,null)}}let I=A.children;for(let D=0,U=I.length;D<U;D++)v(I[D],b,E,M,_)}function T(A){A.target.removeEventListener("dispose",T);for(let E in c){let M=c[E],_=A.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var v_={[Cc]:Rc,[Ic]:Dc,[Pc]:Uc,[Gs]:Lc,[Rc]:Cc,[Dc]:Ic,[Uc]:Pc,[Lc]:Gs};function y_(n,e){function t(){let V=!1,ye=new ut,be=null,ze=new ut(0,0,0,0);return{setMask:function(ve){be!==ve&&!V&&(n.colorMask(ve,ve,ve,ve),be=ve)},setLocked:function(ve){V=ve},setClear:function(ve,de,ke,nt,Ut){Ut===!0&&(ve*=nt,de*=nt,ke*=nt),ye.set(ve,de,ke,nt),ze.equals(ye)===!1&&(n.clearColor(ve,de,ke,nt),ze.copy(ye))},reset:function(){V=!1,be=null,ze.set(-1,0,0,0)}}}function i(){let V=!1,ye=!1,be=null,ze=null,ve=null;return{setReversed:function(de){if(ye!==de){let ke=e.get("EXT_clip_control");de?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),ye=de;let nt=ve;ve=null,this.setClear(nt)}},getReversed:function(){return ye},setTest:function(de){de?W(n.DEPTH_TEST):ee(n.DEPTH_TEST)},setMask:function(de){be!==de&&!V&&(n.depthMask(de),be=de)},setFunc:function(de){if(ye&&(de=v_[de]),ze!==de){switch(de){case Cc:n.depthFunc(n.NEVER);break;case Rc:n.depthFunc(n.ALWAYS);break;case Ic:n.depthFunc(n.LESS);break;case Gs:n.depthFunc(n.LEQUAL);break;case Pc:n.depthFunc(n.EQUAL);break;case Lc:n.depthFunc(n.GEQUAL);break;case Dc:n.depthFunc(n.GREATER);break;case Uc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ze=de}},setLocked:function(de){V=de},setClear:function(de){ve!==de&&(ye&&(de=1-de),n.clearDepth(de),ve=de)},reset:function(){V=!1,be=null,ze=null,ve=null,ye=!1}}}function s(){let V=!1,ye=null,be=null,ze=null,ve=null,de=null,ke=null,nt=null,Ut=null;return{setTest:function(Tt){V||(Tt?W(n.STENCIL_TEST):ee(n.STENCIL_TEST))},setMask:function(Tt){ye!==Tt&&!V&&(n.stencilMask(Tt),ye=Tt)},setFunc:function(Tt,hi,$n){(be!==Tt||ze!==hi||ve!==$n)&&(n.stencilFunc(Tt,hi,$n),be=Tt,ze=hi,ve=$n)},setOp:function(Tt,hi,$n){(de!==Tt||ke!==hi||nt!==$n)&&(n.stencilOp(Tt,hi,$n),de=Tt,ke=hi,nt=$n)},setLocked:function(Tt){V=Tt},setClear:function(Tt){Ut!==Tt&&(n.clearStencil(Tt),Ut=Tt)},reset:function(){V=!1,ye=null,be=null,ze=null,ve=null,de=null,ke=null,nt=null,Ut=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,S=null,v=null,T=null,A=null,b=new Ye(0,0,0),E=0,M=!1,_=null,w=null,I=null,D=null,U=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,q=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=q>=1):k.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=q>=2);let j=null,le={},ce=n.getParameter(n.SCISSOR_BOX),Te=n.getParameter(n.VIEWPORT),se=new ut().fromArray(ce),Q=new ut().fromArray(Te);function Y(V,ye,be,ze){let ve=new Uint8Array(4),de=n.createTexture();n.bindTexture(V,de),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<be;ke++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(ye,0,n.RGBA,1,1,ze,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(ye+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return de}let H={};H[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),H[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),H[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(n.DEPTH_TEST),o.setFunc(Gs),Pe(!1),Le(Zu),W(n.CULL_FACE),Ke(ji);function W(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function ee(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function pe(V,ye){return u[V]!==ye?(n.bindFramebuffer(V,ye),u[V]=ye,V===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ye),V===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ye),!0):!1}function oe(V,ye){let be=d,ze=!1;if(V){be=f.get(ye),be===void 0&&(be=[],f.set(ye,be));let ve=V.textures;if(be.length!==ve.length||be[0]!==n.COLOR_ATTACHMENT0){for(let de=0,ke=ve.length;de<ke;de++)be[de]=n.COLOR_ATTACHMENT0+de;be.length=ve.length,ze=!0}}else be[0]!==n.BACK&&(be[0]=n.BACK,ze=!0);ze&&n.drawBuffers(be)}function he(V){return m!==V?(n.useProgram(V),m=V,!0):!1}let Ie={[_s]:n.FUNC_ADD,[yd]:n.FUNC_SUBTRACT,[_d]:n.FUNC_REVERSE_SUBTRACT};Ie[Md]=n.MIN,Ie[bd]=n.MAX;let N={[Sd]:n.ZERO,[wd]:n.ONE,[Td]:n.SRC_COLOR,[tc]:n.SRC_ALPHA,[Pd]:n.SRC_ALPHA_SATURATE,[Rd]:n.DST_COLOR,[Ad]:n.DST_ALPHA,[Ed]:n.ONE_MINUS_SRC_COLOR,[nc]:n.ONE_MINUS_SRC_ALPHA,[Id]:n.ONE_MINUS_DST_COLOR,[Cd]:n.ONE_MINUS_DST_ALPHA,[Ld]:n.CONSTANT_COLOR,[Dd]:n.ONE_MINUS_CONSTANT_COLOR,[Ud]:n.CONSTANT_ALPHA,[Fd]:n.ONE_MINUS_CONSTANT_ALPHA};function Ke(V,ye,be,ze,ve,de,ke,nt,Ut,Tt){if(V===ji){x===!0&&(ee(n.BLEND),x=!1);return}if(x===!1&&(W(n.BLEND),x=!0),V!==vd){if(V!==g||Tt!==M){if((p!==_s||v!==_s)&&(n.blendEquation(n.FUNC_ADD),p=_s,v=_s),Tt)switch(V){case Hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zs:n.blendFunc(n.ONE,n.ONE);break;case $u:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ku:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $u:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ku:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}y=null,S=null,T=null,A=null,b.set(0,0,0),E=0,g=V,M=Tt}return}ve=ve||ye,de=de||be,ke=ke||ze,(ye!==p||ve!==v)&&(n.blendEquationSeparate(Ie[ye],Ie[ve]),p=ye,v=ve),(be!==y||ze!==S||de!==T||ke!==A)&&(n.blendFuncSeparate(N[be],N[ze],N[de],N[ke]),y=be,S=ze,T=de,A=ke),(nt.equals(b)===!1||Ut!==E)&&(n.blendColor(nt.r,nt.g,nt.b,Ut),b.copy(nt),E=Ut),g=V,M=!1}function Ae(V,ye){V.side===pn?ee(n.CULL_FACE):W(n.CULL_FACE);let be=V.side===on;ye&&(be=!be),Pe(be),V.blending===Hs&&V.transparent===!1?Ke(ji):Ke(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let ze=V.stencilWrite;a.setTest(ze),ze&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),we(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?W(n.SAMPLE_ALPHA_TO_COVERAGE):ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(V){_!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),_=V)}function Le(V){V!==md?(W(n.CULL_FACE),V!==w&&(V===Zu?n.cullFace(n.BACK):V===gd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ee(n.CULL_FACE),w=V}function xt(V){V!==I&&(B&&n.lineWidth(V),I=V)}function we(V,ye,be){V?(W(n.POLYGON_OFFSET_FILL),(D!==ye||U!==be)&&(n.polygonOffset(ye,be),D=ye,U=be)):ee(n.POLYGON_OFFSET_FILL)}function je(V){V?W(n.SCISSOR_TEST):ee(n.SCISSOR_TEST)}function wt(V){V===void 0&&(V=n.TEXTURE0+F-1),j!==V&&(n.activeTexture(V),j=V)}function $(V,ye,be){be===void 0&&(j===null?be=n.TEXTURE0+F-1:be=j);let ze=le[be];ze===void 0&&(ze={type:void 0,texture:void 0},le[be]=ze),(ze.type!==V||ze.texture!==ye)&&(j!==be&&(n.activeTexture(be),j=be),n.bindTexture(V,ye||H[V]),ze.type=V,ze.texture=ye)}function P(){let V=le[j];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ae(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function fe(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function re(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ge(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _e(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Be(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ve(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function me(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xe(V){se.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),se.copy(V))}function $e(V){Q.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),Q.copy(V))}function Ue(V,ye){let be=c.get(ye);be===void 0&&(be=new WeakMap,c.set(ye,be));let ze=be.get(V);ze===void 0&&(ze=n.getUniformBlockIndex(ye,V.name),be.set(V,ze))}function Ee(V,ye){let ze=c.get(ye).get(V);l.get(ye)!==ze&&(n.uniformBlockBinding(ye,ze,V.__bindingPointIndex),l.set(ye,ze))}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},j=null,le={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,S=null,v=null,T=null,A=null,b=new Ye(0,0,0),E=0,M=!1,_=null,w=null,I=null,D=null,U=null,se.set(0,0,n.canvas.width,n.canvas.height),Q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:ee,bindFramebuffer:pe,drawBuffers:oe,useProgram:he,setBlending:Ke,setMaterial:Ae,setFlipSided:Pe,setCullFace:Le,setLineWidth:xt,setPolygonOffset:we,setScissorTest:je,activeTexture:wt,bindTexture:$,unbindTexture:P,compressedTexImage2D:C,compressedTexImage3D:Z,texImage2D:Ve,texImage3D:me,updateUBOMapping:Ue,uniformBlockBinding:Ee,texStorage2D:_e,texStorage3D:Be,texSubImage2D:ae,texSubImage3D:fe,compressedTexSubImage2D:re,compressedTexSubImage3D:Ge,scissor:xe,viewport:$e,reset:st}}function __(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,C){return d?new OffscreenCanvas(P,C):Bo("canvas")}function x(P,C,Z){let ae=1,fe=$(P);if((fe.width>Z||fe.height>Z)&&(ae=Z/Math.max(fe.width,fe.height)),ae<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let re=Math.floor(ae*fe.width),Ge=Math.floor(ae*fe.height);u===void 0&&(u=m(re,Ge));let _e=C?m(re,Ge):u;return _e.width=re,_e.height=Ge,_e.getContext("2d").drawImage(P,0,0,re,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+re+"x"+Ge+")."),_e}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(P,C,Z,ae,fe=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let re=C;if(C===n.RED&&(Z===n.FLOAT&&(re=n.R32F),Z===n.HALF_FLOAT&&(re=n.R16F),Z===n.UNSIGNED_BYTE&&(re=n.R8)),C===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(re=n.R8UI),Z===n.UNSIGNED_SHORT&&(re=n.R16UI),Z===n.UNSIGNED_INT&&(re=n.R32UI),Z===n.BYTE&&(re=n.R8I),Z===n.SHORT&&(re=n.R16I),Z===n.INT&&(re=n.R32I)),C===n.RG&&(Z===n.FLOAT&&(re=n.RG32F),Z===n.HALF_FLOAT&&(re=n.RG16F),Z===n.UNSIGNED_BYTE&&(re=n.RG8)),C===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(re=n.RG8UI),Z===n.UNSIGNED_SHORT&&(re=n.RG16UI),Z===n.UNSIGNED_INT&&(re=n.RG32UI),Z===n.BYTE&&(re=n.RG8I),Z===n.SHORT&&(re=n.RG16I),Z===n.INT&&(re=n.RG32I)),C===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(re=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(re=n.RGB16UI),Z===n.UNSIGNED_INT&&(re=n.RGB32UI),Z===n.BYTE&&(re=n.RGB8I),Z===n.SHORT&&(re=n.RGB16I),Z===n.INT&&(re=n.RGB32I)),C===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(re=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(re=n.RGBA16UI),Z===n.UNSIGNED_INT&&(re=n.RGBA32UI),Z===n.BYTE&&(re=n.RGBA8I),Z===n.SHORT&&(re=n.RGBA16I),Z===n.INT&&(re=n.RGBA32I)),C===n.RGB&&(Z===n.UNSIGNED_INT_5_9_9_9_REV&&(re=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(re=n.R11F_G11F_B10F)),C===n.RGBA){let Ge=fe?Fo:At.getTransfer(ae);Z===n.FLOAT&&(re=n.RGBA32F),Z===n.HALF_FLOAT&&(re=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(re=Ge===Dt?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function v(P,C){let Z;return P?C===null||C===Ss||C===Xr?Z=n.DEPTH24_STENCIL8:C===si?Z=n.DEPTH32F_STENCIL8:C===Gr&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ss||C===Xr?Z=n.DEPTH_COMPONENT24:C===si?Z=n.DEPTH_COMPONENT32F:C===Gr&&(Z=n.DEPTH_COMPONENT16),Z}function T(P,C){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==bn&&P.minFilter!==Kt?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function A(P){let C=P.target;C.removeEventListener("dispose",A),E(C),C.isVideoTexture&&h.delete(C)}function b(P){let C=P.target;C.removeEventListener("dispose",b),_(C)}function E(P){let C=i.get(P);if(C.__webglInit===void 0)return;let Z=P.source,ae=f.get(Z);if(ae){let fe=ae[C.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&M(P),Object.keys(ae).length===0&&f.delete(Z)}i.remove(P)}function M(P){let C=i.get(P);n.deleteTexture(C.__webglTexture);let Z=P.source,ae=f.get(Z);delete ae[C.__cacheKey],o.memory.textures--}function _(P){let C=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(C.__webglFramebuffer[ae]))for(let fe=0;fe<C.__webglFramebuffer[ae].length;fe++)n.deleteFramebuffer(C.__webglFramebuffer[ae][fe]);else n.deleteFramebuffer(C.__webglFramebuffer[ae]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[ae])}else{if(Array.isArray(C.__webglFramebuffer))for(let ae=0;ae<C.__webglFramebuffer.length;ae++)n.deleteFramebuffer(C.__webglFramebuffer[ae]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ae=0;ae<C.__webglColorRenderbuffer.length;ae++)C.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[ae]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Z=P.textures;for(let ae=0,fe=Z.length;ae<fe;ae++){let re=i.get(Z[ae]);re.__webglTexture&&(n.deleteTexture(re.__webglTexture),o.memory.textures--),i.remove(Z[ae])}i.remove(P)}let w=0;function I(){w=0}function D(){let P=w;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),w+=1,P}function U(P){let C=[];return C.push(P.wrapS),C.push(P.wrapT),C.push(P.wrapR||0),C.push(P.magFilter),C.push(P.minFilter),C.push(P.anisotropy),C.push(P.internalFormat),C.push(P.format),C.push(P.type),C.push(P.generateMipmaps),C.push(P.premultiplyAlpha),C.push(P.flipY),C.push(P.unpackAlignment),C.push(P.colorSpace),C.join()}function F(P,C){let Z=i.get(P);if(P.isVideoTexture&&je(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Z.__version!==P.version){let ae=P.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(Z,P,C);return}}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+C)}function B(P,C){let Z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){H(Z,P,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+C)}function q(P,C){let Z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){H(Z,P,C);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+C)}function k(P,C){let Z=i.get(P);if(P.version>0&&Z.__version!==P.version){W(Z,P,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+C)}let j={[ii]:n.REPEAT,[ys]:n.CLAMP_TO_EDGE,[ic]:n.MIRRORED_REPEAT},le={[bn]:n.NEAREST,[qd]:n.NEAREST_MIPMAP_NEAREST,[ia]:n.NEAREST_MIPMAP_LINEAR,[Kt]:n.LINEAR,[Oc]:n.LINEAR_MIPMAP_NEAREST,[Tn]:n.LINEAR_MIPMAP_LINEAR},ce={[$d]:n.NEVER,[np]:n.ALWAYS,[Kd]:n.LESS,[oh]:n.LEQUAL,[jd]:n.EQUAL,[tp]:n.GEQUAL,[Qd]:n.GREATER,[ep]:n.NOTEQUAL};function Te(P,C){if(C.type===si&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Kt||C.magFilter===Oc||C.magFilter===ia||C.magFilter===Tn||C.minFilter===Kt||C.minFilter===Oc||C.minFilter===ia||C.minFilter===Tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,j[C.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,j[C.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,j[C.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,le[C.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,le[C.minFilter]),C.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ce[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===bn||C.minFilter!==ia&&C.minFilter!==Tn||C.type===si&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function se(P,C){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",A));let ae=C.source,fe=f.get(ae);fe===void 0&&(fe={},f.set(ae,fe));let re=U(C);if(re!==P.__cacheKey){fe[re]===void 0&&(fe[re]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),fe[re].usedTimes++;let Ge=fe[P.__cacheKey];Ge!==void 0&&(fe[P.__cacheKey].usedTimes--,Ge.usedTimes===0&&M(C)),P.__cacheKey=re,P.__webglTexture=fe[re].texture}return Z}function Q(P,C,Z){return Math.floor(Math.floor(P/Z)/C)}function Y(P,C,Z,ae){let re=P.updateRanges;if(re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,Z,ae,C.data);else{re.sort((me,xe)=>me.start-xe.start);let Ge=0;for(let me=1;me<re.length;me++){let xe=re[Ge],$e=re[me],Ue=xe.start+xe.count,Ee=Q($e.start,C.width,4),st=Q(xe.start,C.width,4);$e.start<=Ue+1&&Ee===st&&Q($e.start+$e.count-1,C.width,4)===Ee?xe.count=Math.max(xe.count,$e.start+$e.count-xe.start):(++Ge,re[Ge]=$e)}re.length=Ge+1;let _e=n.getParameter(n.UNPACK_ROW_LENGTH),Be=n.getParameter(n.UNPACK_SKIP_PIXELS),Ve=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let me=0,xe=re.length;me<xe;me++){let $e=re[me],Ue=Math.floor($e.start/4),Ee=Math.ceil($e.count/4),st=Ue%C.width,V=Math.floor(Ue/C.width),ye=Ee,be=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,st),n.pixelStorei(n.UNPACK_SKIP_ROWS,V),t.texSubImage2D(n.TEXTURE_2D,0,st,V,ye,be,Z,ae,C.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,_e),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Be),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ve)}}function H(P,C,Z){let ae=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ae=n.TEXTURE_3D);let fe=se(P,C),re=C.source;t.bindTexture(ae,P.__webglTexture,n.TEXTURE0+Z);let Ge=i.get(re);if(re.version!==Ge.__version||fe===!0){t.activeTexture(n.TEXTURE0+Z);let _e=At.getPrimaries(At.workingColorSpace),Be=C.colorSpace===es?null:At.getPrimaries(C.colorSpace),Ve=C.colorSpace===es||_e===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let me=x(C.image,!1,s.maxTextureSize);me=wt(C,me);let xe=r.convert(C.format,C.colorSpace),$e=r.convert(C.type),Ue=S(C.internalFormat,xe,$e,C.colorSpace,C.isVideoTexture);Te(ae,C);let Ee,st=C.mipmaps,V=C.isVideoTexture!==!0,ye=Ge.__version===void 0||fe===!0,be=re.dataReady,ze=T(C,me);if(C.isDepthTexture)Ue=v(C.format===qr,C.type),ye&&(V?t.texStorage2D(n.TEXTURE_2D,1,Ue,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,Ue,me.width,me.height,0,xe,$e,null));else if(C.isDataTexture)if(st.length>0){V&&ye&&t.texStorage2D(n.TEXTURE_2D,ze,Ue,st[0].width,st[0].height);for(let ve=0,de=st.length;ve<de;ve++)Ee=st[ve],V?be&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Ee.width,Ee.height,xe,$e,Ee.data):t.texImage2D(n.TEXTURE_2D,ve,Ue,Ee.width,Ee.height,0,xe,$e,Ee.data);C.generateMipmaps=!1}else V?(ye&&t.texStorage2D(n.TEXTURE_2D,ze,Ue,me.width,me.height),be&&Y(C,me,xe,$e)):t.texImage2D(n.TEXTURE_2D,0,Ue,me.width,me.height,0,xe,$e,me.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){V&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,Ue,st[0].width,st[0].height,me.depth);for(let ve=0,de=st.length;ve<de;ve++)if(Ee=st[ve],C.format!==an)if(xe!==null)if(V){if(be)if(C.layerUpdates.size>0){let ke=ph(Ee.width,Ee.height,C.format,C.type);for(let nt of C.layerUpdates){let Ut=Ee.data.subarray(nt*ke/Ee.data.BYTES_PER_ELEMENT,(nt+1)*ke/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,nt,Ee.width,Ee.height,1,xe,Ut)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,Ee.width,Ee.height,me.depth,xe,Ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ve,Ue,Ee.width,Ee.height,me.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?be&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,Ee.width,Ee.height,me.depth,xe,$e,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ve,Ue,Ee.width,Ee.height,me.depth,0,xe,$e,Ee.data)}else{V&&ye&&t.texStorage2D(n.TEXTURE_2D,ze,Ue,st[0].width,st[0].height);for(let ve=0,de=st.length;ve<de;ve++)Ee=st[ve],C.format!==an?xe!==null?V?be&&t.compressedTexSubImage2D(n.TEXTURE_2D,ve,0,0,Ee.width,Ee.height,xe,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,ve,Ue,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?be&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Ee.width,Ee.height,xe,$e,Ee.data):t.texImage2D(n.TEXTURE_2D,ve,Ue,Ee.width,Ee.height,0,xe,$e,Ee.data)}else if(C.isDataArrayTexture)if(V){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,Ue,me.width,me.height,me.depth),be)if(C.layerUpdates.size>0){let ve=ph(me.width,me.height,C.format,C.type);for(let de of C.layerUpdates){let ke=me.data.subarray(de*ve/me.data.BYTES_PER_ELEMENT,(de+1)*ve/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,de,me.width,me.height,1,xe,$e,ke)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,xe,$e,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ue,me.width,me.height,me.depth,0,xe,$e,me.data);else if(C.isData3DTexture)V?(ye&&t.texStorage3D(n.TEXTURE_3D,ze,Ue,me.width,me.height,me.depth),be&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,xe,$e,me.data)):t.texImage3D(n.TEXTURE_3D,0,Ue,me.width,me.height,me.depth,0,xe,$e,me.data);else if(C.isFramebufferTexture){if(ye)if(V)t.texStorage2D(n.TEXTURE_2D,ze,Ue,me.width,me.height);else{let ve=me.width,de=me.height;for(let ke=0;ke<ze;ke++)t.texImage2D(n.TEXTURE_2D,ke,Ue,ve,de,0,xe,$e,null),ve>>=1,de>>=1}}else if(st.length>0){if(V&&ye){let ve=$(st[0]);t.texStorage2D(n.TEXTURE_2D,ze,Ue,ve.width,ve.height)}for(let ve=0,de=st.length;ve<de;ve++)Ee=st[ve],V?be&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,xe,$e,Ee):t.texImage2D(n.TEXTURE_2D,ve,Ue,xe,$e,Ee);C.generateMipmaps=!1}else if(V){if(ye){let ve=$(me);t.texStorage2D(n.TEXTURE_2D,ze,Ue,ve.width,ve.height)}be&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,$e,me)}else t.texImage2D(n.TEXTURE_2D,0,Ue,xe,$e,me);g(C)&&p(ae),Ge.__version=re.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function W(P,C,Z){if(C.image.length!==6)return;let ae=se(P,C),fe=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Z);let re=i.get(fe);if(fe.version!==re.__version||ae===!0){t.activeTexture(n.TEXTURE0+Z);let Ge=At.getPrimaries(At.workingColorSpace),_e=C.colorSpace===es?null:At.getPrimaries(C.colorSpace),Be=C.colorSpace===es||Ge===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let Ve=C.isCompressedTexture||C.image[0].isCompressedTexture,me=C.image[0]&&C.image[0].isDataTexture,xe=[];for(let de=0;de<6;de++)!Ve&&!me?xe[de]=x(C.image[de],!0,s.maxCubemapSize):xe[de]=me?C.image[de].image:C.image[de],xe[de]=wt(C,xe[de]);let $e=xe[0],Ue=r.convert(C.format,C.colorSpace),Ee=r.convert(C.type),st=S(C.internalFormat,Ue,Ee,C.colorSpace),V=C.isVideoTexture!==!0,ye=re.__version===void 0||ae===!0,be=fe.dataReady,ze=T(C,$e);Te(n.TEXTURE_CUBE_MAP,C);let ve;if(Ve){V&&ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,st,$e.width,$e.height);for(let de=0;de<6;de++){ve=xe[de].mipmaps;for(let ke=0;ke<ve.length;ke++){let nt=ve[ke];C.format!==an?Ue!==null?V?be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke,0,0,nt.width,nt.height,Ue,nt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke,st,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke,0,0,nt.width,nt.height,Ue,Ee,nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke,st,nt.width,nt.height,0,Ue,Ee,nt.data)}}}else{if(ve=C.mipmaps,V&&ye){ve.length>0&&ze++;let de=$(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ze,st,de.width,de.height)}for(let de=0;de<6;de++)if(me){V?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,xe[de].width,xe[de].height,Ue,Ee,xe[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,st,xe[de].width,xe[de].height,0,Ue,Ee,xe[de].data);for(let ke=0;ke<ve.length;ke++){let Ut=ve[ke].image[de].image;V?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke+1,0,0,Ut.width,Ut.height,Ue,Ee,Ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke+1,st,Ut.width,Ut.height,0,Ue,Ee,Ut.data)}}else{V?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ue,Ee,xe[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,st,Ue,Ee,xe[de]);for(let ke=0;ke<ve.length;ke++){let nt=ve[ke];V?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke+1,0,0,Ue,Ee,nt.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke+1,st,Ue,Ee,nt.image[de])}}}g(C)&&p(n.TEXTURE_CUBE_MAP),re.__version=fe.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function ee(P,C,Z,ae,fe,re){let Ge=r.convert(Z.format,Z.colorSpace),_e=r.convert(Z.type),Be=S(Z.internalFormat,Ge,_e,Z.colorSpace),Ve=i.get(C),me=i.get(Z);if(me.__renderTarget=C,!Ve.__hasExternalTextures){let xe=Math.max(1,C.width>>re),$e=Math.max(1,C.height>>re);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,re,Be,xe,$e,C.depth,0,Ge,_e,null):t.texImage2D(fe,re,Be,xe,$e,0,Ge,_e,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),we(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,fe,me.__webglTexture,0,xt(C)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,fe,me.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(P,C,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,P),C.depthBuffer){let ae=C.depthTexture,fe=ae&&ae.isDepthTexture?ae.type:null,re=v(C.stencilBuffer,fe),Ge=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=xt(C);we(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e,re,C.width,C.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,re,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,re,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ge,n.RENDERBUFFER,P)}else{let ae=C.textures;for(let fe=0;fe<ae.length;fe++){let re=ae[fe],Ge=r.convert(re.format,re.colorSpace),_e=r.convert(re.type),Be=S(re.internalFormat,Ge,_e,re.colorSpace),Ve=xt(C);Z&&we(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Be,C.width,C.height):we(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve,Be,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Be,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function oe(P,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=i.get(C.depthTexture);ae.__renderTarget=C,(!ae.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),F(C.depthTexture,0);let fe=ae.__webglTexture,re=xt(C);if(C.depthTexture.format===Fr)we(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0);else if(C.depthTexture.format===qr)we(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0,re):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function he(P){let C=i.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){let ae=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ae){let fe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ae.removeEventListener("dispose",fe)};ae.addEventListener("dispose",fe),C.__depthDisposeCallback=fe}C.__boundDepthTexture=ae}if(P.depthTexture&&!C.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let ae=P.texture.mipmaps;ae&&ae.length>0?oe(C.__webglFramebuffer[0],P):oe(C.__webglFramebuffer,P)}else if(Z){C.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[ae]),C.__webglDepthbuffer[ae]===void 0)C.__webglDepthbuffer[ae]=n.createRenderbuffer(),pe(C.__webglDepthbuffer[ae],P,!1);else{let fe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=C.__webglDepthbuffer[ae];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,re)}}else{let ae=P.texture.mipmaps;if(ae&&ae.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),pe(C.__webglDepthbuffer,P,!1);else{let fe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,re)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ie(P,C,Z){let ae=i.get(P);C!==void 0&&ee(ae.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&he(P)}function N(P){let C=P.texture,Z=i.get(P),ae=i.get(C);P.addEventListener("dispose",b);let fe=P.textures,re=P.isWebGLCubeRenderTarget===!0,Ge=fe.length>1;if(Ge||(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=C.version,o.memory.textures++),re){Z.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(C.mipmaps&&C.mipmaps.length>0){Z.__webglFramebuffer[_e]=[];for(let Be=0;Be<C.mipmaps.length;Be++)Z.__webglFramebuffer[_e][Be]=n.createFramebuffer()}else Z.__webglFramebuffer[_e]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Z.__webglFramebuffer=[];for(let _e=0;_e<C.mipmaps.length;_e++)Z.__webglFramebuffer[_e]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Ge)for(let _e=0,Be=fe.length;_e<Be;_e++){let Ve=i.get(fe[_e]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&we(P)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let _e=0;_e<fe.length;_e++){let Be=fe[_e];Z.__webglColorRenderbuffer[_e]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[_e]);let Ve=r.convert(Be.format,Be.colorSpace),me=r.convert(Be.type),xe=S(Be.internalFormat,Ve,me,Be.colorSpace,P.isXRRenderTarget===!0),$e=xt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,$e,xe,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Z.__webglColorRenderbuffer[_e])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),pe(Z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),Te(n.TEXTURE_CUBE_MAP,C);for(let _e=0;_e<6;_e++)if(C.mipmaps&&C.mipmaps.length>0)for(let Be=0;Be<C.mipmaps.length;Be++)ee(Z.__webglFramebuffer[_e][Be],P,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Be);else ee(Z.__webglFramebuffer[_e],P,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);g(C)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let _e=0,Be=fe.length;_e<Be;_e++){let Ve=fe[_e],me=i.get(Ve),xe=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(xe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,me.__webglTexture),Te(xe,Ve),ee(Z.__webglFramebuffer,P,Ve,n.COLOR_ATTACHMENT0+_e,xe,0),g(Ve)&&p(xe)}t.unbindTexture()}else{let _e=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(_e=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,ae.__webglTexture),Te(_e,C),C.mipmaps&&C.mipmaps.length>0)for(let Be=0;Be<C.mipmaps.length;Be++)ee(Z.__webglFramebuffer[Be],P,C,n.COLOR_ATTACHMENT0,_e,Be);else ee(Z.__webglFramebuffer,P,C,n.COLOR_ATTACHMENT0,_e,0);g(C)&&p(_e),t.unbindTexture()}P.depthBuffer&&he(P)}function Ke(P){let C=P.textures;for(let Z=0,ae=C.length;Z<ae;Z++){let fe=C[Z];if(g(fe)){let re=y(P),Ge=i.get(fe).__webglTexture;t.bindTexture(re,Ge),p(re),t.unbindTexture()}}}let Ae=[],Pe=[];function Le(P){if(P.samples>0){if(we(P)===!1){let C=P.textures,Z=P.width,ae=P.height,fe=n.COLOR_BUFFER_BIT,re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ge=i.get(P),_e=C.length>1;if(_e)for(let Ve=0;Ve<C.length;Ve++)t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer);let Be=P.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Ve=0;Ve<C.length;Ve++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),_e){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[Ve]);let me=i.get(C[Ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,me,0)}n.blitFramebuffer(0,0,Z,ae,0,0,Z,ae,fe,n.NEAREST),l===!0&&(Ae.length=0,Pe.length=0,Ae.push(n.COLOR_ATTACHMENT0+Ve),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ae.push(re),Pe.push(re),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_e)for(let Ve=0;Ve<C.length;Ve++){t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[Ve]);let me=i.get(C[Ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.TEXTURE_2D,me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let C=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function xt(P){return Math.min(s.maxSamples,P.samples)}function we(P){let C=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function je(P){let C=o.render.frame;h.get(P)!==C&&(h.set(P,C),P.update())}function wt(P,C){let Z=P.colorSpace,ae=P.format,fe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Z!==Ws&&Z!==es&&(At.getTransfer(Z)===Dt?(ae!==an||fe!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),C}function $(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=F,this.setTexture2DArray=B,this.setTexture3D=q,this.setTextureCube=k,this.rebindTextures=Ie,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=we}function M_(n,e){function t(i,s=es){let r,o=At.getTransfer(s);if(i===_i)return n.UNSIGNED_BYTE;if(i===kc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===th)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qu)return n.BYTE;if(i===eh)return n.SHORT;if(i===Gr)return n.UNSIGNED_SHORT;if(i===zc)return n.INT;if(i===Ss)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===Wr)return n.HALF_FLOAT;if(i===ih)return n.ALPHA;if(i===sh)return n.RGB;if(i===an)return n.RGBA;if(i===Fr)return n.DEPTH_COMPONENT;if(i===qr)return n.DEPTH_STENCIL;if(i===Hc)return n.RED;if(i===Gc)return n.RED_INTEGER;if(i===rh)return n.RG;if(i===Wc)return n.RG_INTEGER;if(i===Xc)return n.RGBA_INTEGER;if(i===sa||i===ra||i===oa||i===aa)if(o===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qc||i===Yc||i===Zc||i===Jc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$c||i===Kc||i===jc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$c||i===Kc)return o===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Qc||i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===cl||i===ll||i===ul||i===hl||i===fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Qc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===el)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===il)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ol)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===al)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ll)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ul)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dl||i===pl||i===ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===dl)return o===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gl||i===xl||i===vl||i===yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===gl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var b_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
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

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ko(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bt({vertexShader:b_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new Bt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ch=class extends $i{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Ah,p={},y=t.getContextAttributes(),S=null,v=null,T=[],A=[],b=new ot,E=null,M=new zt;M.viewport=new ut;let _=new zt;_.viewport=new ut;let w=[M,_],I=new Ac,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let W=T[H];return W===void 0&&(W=new zr,T[H]=W),W.getTargetRaySpace()},this.getControllerGrip=function(H){let W=T[H];return W===void 0&&(W=new zr,T[H]=W),W.getGripSpace()},this.getHand=function(H){let W=T[H];return W===void 0&&(W=new zr,T[H]=W),W.getHandSpace()};function F(H){let W=A.indexOf(H.inputSource);if(W===-1)return;let ee=T[W];ee!==void 0&&(ee.update(H.inputSource,H.frame,c||o),ee.dispatchEvent({type:H.type,data:H.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let H=0;H<T.length;H++){let W=A[H];W!==null&&(A[H]=null,T[H].disconnect(W))}D=null,U=null,g.reset();for(let H in p)delete p[H];e.setRenderTarget(S),d=null,f=null,u=null,s=null,v=null,Y.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,pe=null,oe=null;y.depth&&(oe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=y.stencil?qr:Fr,pe=y.stencil?Xr:Ss);let he={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(he),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Ln(f.textureWidth,f.textureHeight,{format:an,type:_i,depthTexture:new $o(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ee={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ln(d.framebufferWidth,d.framebufferHeight,{format:an,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(H){for(let W=0;W<H.removed.length;W++){let ee=H.removed[W],pe=A.indexOf(ee);pe>=0&&(A[pe]=null,T[pe].disconnect(ee))}for(let W=0;W<H.added.length;W++){let ee=H.added[W],pe=A.indexOf(ee);if(pe===-1){for(let he=0;he<T.length;he++)if(he>=A.length){A.push(ee),pe=he;break}else if(A[he]===null){A[he]=ee,pe=he;break}if(pe===-1)break}let oe=T[pe];oe&&oe.connect(ee)}}let k=new O,j=new O;function le(H,W,ee){k.setFromMatrixPosition(W.matrixWorld),j.setFromMatrixPosition(ee.matrixWorld);let pe=k.distanceTo(j),oe=W.projectionMatrix.elements,he=ee.projectionMatrix.elements,Ie=oe[14]/(oe[10]-1),N=oe[14]/(oe[10]+1),Ke=(oe[9]+1)/oe[5],Ae=(oe[9]-1)/oe[5],Pe=(oe[8]-1)/oe[0],Le=(he[8]+1)/he[0],xt=Ie*Pe,we=Ie*Le,je=pe/(-Pe+Le),wt=je*-Pe;if(W.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(wt),H.translateZ(je),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),oe[10]===-1)H.projectionMatrix.copy(W.projectionMatrix),H.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{let $=Ie+je,P=N+je,C=xt-wt,Z=we+(pe-wt),ae=Ke*N/P*$,fe=Ae*N/P*$;H.projectionMatrix.makePerspective(C,Z,ae,fe,$,P),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function ce(H,W){W===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(W.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let W=H.near,ee=H.far;g.texture!==null&&(g.depthNear>0&&(W=g.depthNear),g.depthFar>0&&(ee=g.depthFar)),I.near=_.near=M.near=W,I.far=_.far=M.far=ee,(D!==I.near||U!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,U=I.far),I.layers.mask=H.layers.mask|6,M.layers.mask=I.layers.mask&3,_.layers.mask=I.layers.mask&5;let pe=H.parent,oe=I.cameras;ce(I,pe);for(let he=0;he<oe.length;he++)ce(oe[he],pe);oe.length===2?le(I,M,_):I.projectionMatrix.copy(M.projectionMatrix),Te(H,I,pe)};function Te(H,W,ee){ee===null?H.matrix.copy(W.matrixWorld):(H.matrix.copy(ee.matrixWorld),H.matrix.invert(),H.matrix.multiply(W.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(W.projectionMatrix),H.projectionMatrixInverse.copy(W.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Nr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(H){return p[H]};let se=null;function Q(H,W){if(h=W.getViewerPose(c||o),m=W,h!==null){let ee=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let pe=!1;ee.length!==I.cameras.length&&(I.cameras.length=0,pe=!0);for(let N=0;N<ee.length;N++){let Ke=ee[N],Ae=null;if(d!==null)Ae=d.getViewport(Ke);else{let Le=u.getViewSubImage(f,Ke);Ae=Le.viewport,N===0&&(e.setRenderTargetTextures(v,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(v))}let Pe=w[N];Pe===void 0&&(Pe=new zt,Pe.layers.enable(N),Pe.viewport=new ut,w[N]=Pe),Pe.matrix.fromArray(Ke.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Ke.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),N===0&&(I.matrix.copy(Pe.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),pe===!0&&I.cameras.push(Pe)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let N=u.getDepthInformation(ee[0]);N&&N.isValid&&N.texture&&g.init(N,s.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let N=0;N<ee.length;N++){let Ke=ee[N].camera;if(Ke){let Ae=p[Ke];Ae||(Ae=new Ko,p[Ke]=Ae);let Pe=u.getCameraImage(Ke);Ae.sourceTexture=Pe}}}}for(let ee=0;ee<T.length;ee++){let pe=A[ee],oe=T[ee];pe!==null&&oe!==void 0&&oe.update(pe,W,c||o)}se&&se(H,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),m=null}let Y=new Pp;Y.setAnimationLoop(Q),this.setAnimationLoop=function(H){se=H},this.dispose=function(){}}},er=new Un,w_=new et;function T_(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,hh(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===on&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===on&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),S=y.envMap,v=y.envMapRotation;S&&(g.envMap.value=S,er.copy(v),er.x*=-1,er.y*=-1,er.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),g.envMapRotation.value.setFromMatrix4(w_.makeRotationFromEuler(er)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function E_(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){let v=S.program;i.uniformBlockBinding(y,v)}function c(y,S){let v=s[y.id];v===void 0&&(m(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",g));let T=S.program;i.updateUBOMapping(y,T);let A=e.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function h(y){let S=u();y.__bindingPointIndex=S;let v=n.createBuffer(),T=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let S=s[y.id],v=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let A=0,b=v.length;A<b;A++){let E=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,_=E.length;M<_;M++){let w=E[M];if(d(w,A,M,T)===!0){let I=w.__offset,D=Array.isArray(w.value)?w.value:[w.value],U=0;for(let F=0;F<D.length;F++){let B=D[F],q=x(B);typeof B=="number"||typeof B=="boolean"?(w.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,I+U,w.__data)):B.isMatrix3?(w.__data[0]=B.elements[0],w.__data[1]=B.elements[1],w.__data[2]=B.elements[2],w.__data[3]=0,w.__data[4]=B.elements[3],w.__data[5]=B.elements[4],w.__data[6]=B.elements[5],w.__data[7]=0,w.__data[8]=B.elements[6],w.__data[9]=B.elements[7],w.__data[10]=B.elements[8],w.__data[11]=0):(B.toArray(w.__data,U),U+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,S,v,T){let A=y.value,b=S+"_"+v;if(T[b]===void 0)return typeof A=="number"||typeof A=="boolean"?T[b]=A:T[b]=A.clone(),!0;{let E=T[b];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return T[b]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function m(y){let S=y.uniforms,v=0,T=16;for(let b=0,E=S.length;b<E;b++){let M=Array.isArray(S[b])?S[b]:[S[b]];for(let _=0,w=M.length;_<w;_++){let I=M[_],D=Array.isArray(I.value)?I.value:[I.value];for(let U=0,F=D.length;U<F;U++){let B=D[U],q=x(B),k=v%T,j=k%q.boundary,le=k+j;v+=j,le!==0&&T-le<q.storage&&(v+=T-le),I.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=q.storage}}}let A=v%T;return A>0&&(v+=T-A),y.__size=v,y.__cache={},this}function x(y){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function g(y){let S=y.target;S.removeEventListener("dispose",g);let v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var wl=class{constructor(e={}){let{canvas:t=ip(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=mn;let A=0,b=0,E=null,M=-1,_=null,w=new ut,I=new ut,D=null,U=new Ye(0),F=0,B=t.width,q=t.height,k=1,j=null,le=null,ce=new ut(0,0,B,q),Te=new ut(0,0,B,q),se=!1,Q=new Ii,Y=!1,H=!1,W=new et,ee=new O,pe=new ut,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function Ie(){return E===null?k:1}let N=i;function Ke(L,X){return t.getContext(L,X)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",ve,!1),N===null){let X="webgl2";if(N=Ke(X,L),N===null)throw Ke(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Ae,Pe,Le,xt,we,je,wt,$,P,C,Z,ae,fe,re,Ge,_e,Be,Ve,me,xe,$e,Ue,Ee,st;function V(){Ae=new Wy(N),Ae.init(),Ue=new M_(N,Ae),Pe=new By(N,Ae,e,Ue),Le=new y_(N,Ae),Pe.reversedDepthBuffer&&f&&Le.buffers.depth.setReversed(!0),xt=new Yy(N),we=new o_,je=new __(N,Ae,Le,we,Pe,Ue,xt),wt=new zy(v),$=new Gy(v),P=new Qg(N),Ee=new Fy(N,P),C=new Xy(N,P,xt,Ee),Z=new Jy(N,C,P,xt),me=new Zy(N,Pe,je),_e=new Oy(we),ae=new r_(v,wt,$,Ae,Pe,Ee,_e),fe=new T_(v,we),re=new c_,Ge=new p_(Ae),Ve=new Uy(v,wt,$,Le,Z,d,l),Be=new x_(v,Z,Pe),st=new E_(N,xt,Pe,Le),xe=new Ny(N,Ae,xt),$e=new qy(N,Ae,xt),xt.programs=ae.programs,v.capabilities=Pe,v.extensions=Ae,v.properties=we,v.renderLists=re,v.shadowMap=Be,v.state=Le,v.info=xt}V();let ye=new Ch(v,N);this.xr=ye,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let L=Ae.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ae.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(L){L!==void 0&&(k=L,this.setSize(B,q,!1))},this.getSize=function(L){return L.set(B,q)},this.setSize=function(L,X,te=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=L,q=X,t.width=Math.floor(L*k),t.height=Math.floor(X*k),te===!0&&(t.style.width=L+"px",t.style.height=X+"px"),this.setViewport(0,0,L,X)},this.getDrawingBufferSize=function(L){return L.set(B*k,q*k).floor()},this.setDrawingBufferSize=function(L,X,te){B=L,q=X,k=te,t.width=Math.floor(L*te),t.height=Math.floor(X*te),this.setViewport(0,0,L,X)},this.getCurrentViewport=function(L){return L.copy(w)},this.getViewport=function(L){return L.copy(ce)},this.setViewport=function(L,X,te,ie){L.isVector4?ce.set(L.x,L.y,L.z,L.w):ce.set(L,X,te,ie),Le.viewport(w.copy(ce).multiplyScalar(k).round())},this.getScissor=function(L){return L.copy(Te)},this.setScissor=function(L,X,te,ie){L.isVector4?Te.set(L.x,L.y,L.z,L.w):Te.set(L,X,te,ie),Le.scissor(I.copy(Te).multiplyScalar(k).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(L){Le.setScissorTest(se=L)},this.setOpaqueSort=function(L){j=L},this.setTransparentSort=function(L){le=L},this.getClearColor=function(L){return L.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(L=!0,X=!0,te=!0){let ie=0;if(L){let J=!1;if(E!==null){let ge=E.texture.format;J=ge===Xc||ge===Wc||ge===Gc}if(J){let ge=E.texture.type,Ce=ge===_i||ge===Ss||ge===Gr||ge===Xr||ge===kc||ge===Vc,He=Ve.getClearColor(),De=Ve.getClearAlpha(),tt=He.r,it=He.g,Qe=He.b;Ce?(m[0]=tt,m[1]=it,m[2]=Qe,m[3]=De,N.clearBufferuiv(N.COLOR,0,m)):(x[0]=tt,x[1]=it,x[2]=Qe,x[3]=De,N.clearBufferiv(N.COLOR,0,x))}else ie|=N.COLOR_BUFFER_BIT}X&&(ie|=N.DEPTH_BUFFER_BIT),te&&(ie|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ve.dispose(),re.dispose(),Ge.dispose(),we.dispose(),wt.dispose(),$.dispose(),Z.dispose(),Ee.dispose(),st.dispose(),ae.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",$n),ye.removeEventListener("sessionend",Kn),Vi.stop()};function be(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ze(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let L=xt.autoReset,X=Be.enabled,te=Be.autoUpdate,ie=Be.needsUpdate,J=Be.type;V(),xt.autoReset=L,Be.enabled=X,Be.autoUpdate=te,Be.needsUpdate=ie,Be.type=J}function ve(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function de(L){let X=L.target;X.removeEventListener("dispose",de),ke(X)}function ke(L){nt(L),we.remove(L)}function nt(L){let X=we.get(L).programs;X!==void 0&&(X.forEach(function(te){ae.releaseProgram(te)}),L.isShaderMaterial&&ae.releaseShaderCache(L))}this.renderBufferDirect=function(L,X,te,ie,J,ge){X===null&&(X=oe);let Ce=J.isMesh&&J.matrixWorld.determinant()<0,He=pr(L,X,te,ie,J);Le.setMaterial(ie,Ce);let De=te.index,tt=1;if(ie.wireframe===!0){if(De=C.getWireframeAttribute(te),De===void 0)return;tt=2}let it=te.drawRange,Qe=te.attributes.position,ct=it.start*tt,mt=(it.start+it.count)*tt;ge!==null&&(ct=Math.max(ct,ge.start*tt),mt=Math.min(mt,(ge.start+ge.count)*tt)),De!==null?(ct=Math.max(ct,0),mt=Math.min(mt,De.count)):Qe!=null&&(ct=Math.max(ct,0),mt=Math.min(mt,Qe.count));let kt=mt-ct;if(kt<0||kt===1/0)return;Ee.setup(J,ie,He,te,De);let R,G=xe;if(De!==null&&(R=P.get(De),G=$e,G.setIndex(R)),J.isMesh)ie.wireframe===!0?(Le.setLineWidth(ie.wireframeLinewidth*Ie()),G.setMode(N.LINES)):G.setMode(N.TRIANGLES);else if(J.isLine){let ne=ie.linewidth;ne===void 0&&(ne=1),Le.setLineWidth(ne*Ie()),J.isLineSegments?G.setMode(N.LINES):J.isLineLoop?G.setMode(N.LINE_LOOP):G.setMode(N.LINE_STRIP)}else J.isPoints?G.setMode(N.POINTS):J.isSprite&&G.setMode(N.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),G.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))G.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let ne=J._multiDrawStarts,Se=J._multiDrawCounts,Oe=J._multiDrawCount,We=De?P.get(De).bytesPerElement:1,Xe=we.get(ie).currentProgram.getUniforms();for(let yt=0;yt<Oe;yt++)Xe.setValue(N,"_gl_DrawID",yt),G.render(ne[yt]/We,Se[yt])}else if(J.isInstancedMesh)G.renderInstances(ct,kt,J.count);else if(te.isInstancedBufferGeometry){let ne=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Se=Math.min(te.instanceCount,ne);G.renderInstances(ct,kt,Se)}else G.render(ct,kt)};function Ut(L,X,te){L.transparent===!0&&L.side===pn&&L.forceSinglePass===!1?(L.side=on,L.needsUpdate=!0,wi(L,X,te),L.side=Vn,L.needsUpdate=!0,wi(L,X,te),L.side=pn):wi(L,X,te)}this.compile=function(L,X,te=null){te===null&&(te=L),p=Ge.get(te),p.init(X),S.push(p),te.traverseVisible(function(J){J.isLight&&J.layers.test(X.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),L!==te&&L.traverseVisible(function(J){J.isLight&&J.layers.test(X.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let ie=new Set;return L.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let ge=J.material;if(ge)if(Array.isArray(ge))for(let Ce=0;Ce<ge.length;Ce++){let He=ge[Ce];Ut(He,te,J),ie.add(He)}else Ut(ge,te,J),ie.add(ge)}),p=S.pop(),ie},this.compileAsync=function(L,X,te=null){let ie=this.compile(L,X,te);return new Promise(J=>{function ge(){if(ie.forEach(function(Ce){we.get(Ce).currentProgram.isReady()&&ie.delete(Ce)}),ie.size===0){J(L);return}setTimeout(ge,10)}Ae.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Tt=null;function hi(L){Tt&&Tt(L)}function $n(){Vi.stop()}function Kn(){Vi.start()}let Vi=new Pp;Vi.setAnimationLoop(hi),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(L){Tt=L,ye.setAnimationLoop(L),L===null?Vi.stop():Vi.start()},ye.addEventListener("sessionstart",$n),ye.addEventListener("sessionend",Kn),this.render=function(L,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(X),X=ye.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,X,E),p=Ge.get(L,S.length),p.init(X),S.push(p),W.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Q.setFromProjectionMatrix(W,xi,X.reversedDepth),H=this.localClippingEnabled,Y=_e.init(this.clippingPlanes,H),g=re.get(L,y.length),g.init(),y.push(g),ye.enabled===!0&&ye.isPresenting===!0){let ge=v.xr.getDepthSensingMesh();ge!==null&&fr(ge,X,-1/0,v.sortObjects)}fr(L,X,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(j,le),he=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,he&&Ve.addToRenderList(g,L),this.info.render.frame++,Y===!0&&_e.beginShadows();let te=p.state.shadowsArray;Be.render(te,L,X),Y===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=g.opaque,J=g.transmissive;if(p.setupLights(),X.isArrayCamera){let ge=X.cameras;if(J.length>0)for(let Ce=0,He=ge.length;Ce<He;Ce++){let De=ge[Ce];dr(ie,J,L,De)}he&&Ve.render(L);for(let Ce=0,He=ge.length;Ce<He;Ce++){let De=ge[Ce];Ta(g,L,De,De.viewport)}}else J.length>0&&dr(ie,J,L,X),he&&Ve.render(L),Ta(g,L,X);E!==null&&b===0&&(je.updateMultisampleRenderTarget(E),je.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(v,L,X),Ee.resetDefaultState(),M=-1,_=null,S.pop(),S.length>0?(p=S[S.length-1],Y===!0&&_e.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function fr(L,X,te,ie){if(L.visible===!1)return;if(L.layers.test(X.layers)){if(L.isGroup)te=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(X);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Q.intersectsSprite(L)){ie&&pe.setFromMatrixPosition(L.matrixWorld).applyMatrix4(W);let Ce=Z.update(L),He=L.material;He.visible&&g.push(L,Ce,He,te,pe.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Q.intersectsObject(L))){let Ce=Z.update(L),He=L.material;if(ie&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),pe.copy(L.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),pe.copy(Ce.boundingSphere.center)),pe.applyMatrix4(L.matrixWorld).applyMatrix4(W)),Array.isArray(He)){let De=Ce.groups;for(let tt=0,it=De.length;tt<it;tt++){let Qe=De[tt],ct=He[Qe.materialIndex];ct&&ct.visible&&g.push(L,Ce,ct,te,pe.z,Qe)}}else He.visible&&g.push(L,Ce,He,te,pe.z,null)}}let ge=L.children;for(let Ce=0,He=ge.length;Ce<He;Ce++)fr(ge[Ce],X,te,ie)}function Ta(L,X,te,ie){let J=L.opaque,ge=L.transmissive,Ce=L.transparent;p.setupLightsView(te),Y===!0&&_e.setGlobalState(v.clippingPlanes,te),ie&&Le.viewport(w.copy(ie)),J.length>0&&Ds(J,X,te),ge.length>0&&Ds(ge,X,te),Ce.length>0&&Ds(Ce,X,te),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function dr(L,X,te,ie){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ie.id]===void 0&&(p.state.transmissionRenderTarget[ie.id]=new Ln(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?Wr:_i,minFilter:Tn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));let ge=p.state.transmissionRenderTarget[ie.id],Ce=ie.viewport||w;ge.setSize(Ce.z*v.transmissionResolutionScale,Ce.w*v.transmissionResolutionScale);let He=v.getRenderTarget(),De=v.getActiveCubeFace(),tt=v.getActiveMipmapLevel();v.setRenderTarget(ge),v.getClearColor(U),F=v.getClearAlpha(),F<1&&v.setClearColor(16777215,.5),v.clear(),he&&Ve.render(te);let it=v.toneMapping;v.toneMapping=Qi;let Qe=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),p.setupLightsView(ie),Y===!0&&_e.setGlobalState(v.clippingPlanes,ie),Ds(L,te,ie),je.updateMultisampleRenderTarget(ge),je.updateRenderTargetMipmap(ge),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let mt=0,kt=X.length;mt<kt;mt++){let R=X[mt],G=R.object,ne=R.geometry,Se=R.material,Oe=R.group;if(Se.side===pn&&G.layers.test(ie.layers)){let We=Se.side;Se.side=on,Se.needsUpdate=!0,cs(G,te,ie,ne,Se,Oe),Se.side=We,Se.needsUpdate=!0,ct=!0}}ct===!0&&(je.updateMultisampleRenderTarget(ge),je.updateRenderTargetMipmap(ge))}v.setRenderTarget(He,De,tt),v.setClearColor(U,F),Qe!==void 0&&(ie.viewport=Qe),v.toneMapping=it}function Ds(L,X,te){let ie=X.isScene===!0?X.overrideMaterial:null;for(let J=0,ge=L.length;J<ge;J++){let Ce=L[J],He=Ce.object,De=Ce.geometry,tt=Ce.group,it=Ce.material;it.allowOverride===!0&&ie!==null&&(it=ie),He.layers.test(te.layers)&&cs(He,X,te,De,it,tt)}}function cs(L,X,te,ie,J,ge){L.onBeforeRender(v,X,te,ie,J,ge),L.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),J.onBeforeRender(v,X,te,ie,L,ge),J.transparent===!0&&J.side===pn&&J.forceSinglePass===!1?(J.side=on,J.needsUpdate=!0,v.renderBufferDirect(te,X,ie,J,L,ge),J.side=Vn,J.needsUpdate=!0,v.renderBufferDirect(te,X,ie,J,L,ge),J.side=pn):v.renderBufferDirect(te,X,ie,J,L,ge),L.onAfterRender(v,X,te,ie,J,ge)}function wi(L,X,te){X.isScene!==!0&&(X=oe);let ie=we.get(L),J=p.state.lights,ge=p.state.shadowsArray,Ce=J.state.version,He=ae.getParameters(L,J.state,ge,X,te),De=ae.getProgramCacheKey(He),tt=ie.programs;ie.environment=L.isMeshStandardMaterial?X.environment:null,ie.fog=X.fog,ie.envMap=(L.isMeshStandardMaterial?$:wt).get(L.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&L.envMap===null?X.environmentRotation:L.envMapRotation,tt===void 0&&(L.addEventListener("dispose",de),tt=new Map,ie.programs=tt);let it=tt.get(De);if(it!==void 0){if(ie.currentProgram===it&&ie.lightsStateVersion===Ce)return po(L,He),it}else He.uniforms=ae.getUniforms(L),L.onBeforeCompile(He,v),it=ae.acquireProgram(He,De),tt.set(De,it),ie.uniforms=He.uniforms;let Qe=ie.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Qe.clippingPlanes=_e.uniform),po(L,He),ie.needsLights=mr(L),ie.lightsStateVersion=Ce,ie.needsLights&&(Qe.ambientLightColor.value=J.state.ambient,Qe.lightProbe.value=J.state.probe,Qe.directionalLights.value=J.state.directional,Qe.directionalLightShadows.value=J.state.directionalShadow,Qe.spotLights.value=J.state.spot,Qe.spotLightShadows.value=J.state.spotShadow,Qe.rectAreaLights.value=J.state.rectArea,Qe.ltc_1.value=J.state.rectAreaLTC1,Qe.ltc_2.value=J.state.rectAreaLTC2,Qe.pointLights.value=J.state.point,Qe.pointLightShadows.value=J.state.pointShadow,Qe.hemisphereLights.value=J.state.hemi,Qe.directionalShadowMap.value=J.state.directionalShadowMap,Qe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Qe.spotShadowMap.value=J.state.spotShadowMap,Qe.spotLightMatrix.value=J.state.spotLightMatrix,Qe.spotLightMap.value=J.state.spotLightMap,Qe.pointShadowMap.value=J.state.pointShadowMap,Qe.pointShadowMatrix.value=J.state.pointShadowMatrix),ie.currentProgram=it,ie.uniformsList=null,it}function ls(L){if(L.uniformsList===null){let X=L.currentProgram.getUniforms();L.uniformsList=Jr.seqWithValue(X.seq,L.uniforms)}return L.uniformsList}function po(L,X){let te=we.get(L);te.outputColorSpace=X.outputColorSpace,te.batching=X.batching,te.batchingColor=X.batchingColor,te.instancing=X.instancing,te.instancingColor=X.instancingColor,te.instancingMorph=X.instancingMorph,te.skinning=X.skinning,te.morphTargets=X.morphTargets,te.morphNormals=X.morphNormals,te.morphColors=X.morphColors,te.morphTargetsCount=X.morphTargetsCount,te.numClippingPlanes=X.numClippingPlanes,te.numIntersection=X.numClipIntersection,te.vertexAlphas=X.vertexAlphas,te.vertexTangents=X.vertexTangents,te.toneMapping=X.toneMapping}function pr(L,X,te,ie,J){X.isScene!==!0&&(X=oe),je.resetTextureUnits();let ge=X.fog,Ce=ie.isMeshStandardMaterial?X.environment:null,He=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ws,De=(ie.isMeshStandardMaterial?$:wt).get(ie.envMap||Ce),tt=ie.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,it=!!te.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Qe=!!te.morphAttributes.position,ct=!!te.morphAttributes.normal,mt=!!te.morphAttributes.color,kt=Qi;ie.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(kt=v.toneMapping);let R=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,G=R!==void 0?R.length:0,ne=we.get(ie),Se=p.state.lights;if(Y===!0&&(H===!0||L!==_)){let Ht=L===_&&ie.id===M;_e.setState(ie,L,Ht)}let Oe=!1;ie.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Se.state.version||ne.outputColorSpace!==He||J.isBatchedMesh&&ne.batching===!1||!J.isBatchedMesh&&ne.batching===!0||J.isBatchedMesh&&ne.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&ne.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&ne.instancing===!1||!J.isInstancedMesh&&ne.instancing===!0||J.isSkinnedMesh&&ne.skinning===!1||!J.isSkinnedMesh&&ne.skinning===!0||J.isInstancedMesh&&ne.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ne.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ne.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ne.instancingMorph===!1&&J.morphTexture!==null||ne.envMap!==De||ie.fog===!0&&ne.fog!==ge||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==_e.numPlanes||ne.numIntersection!==_e.numIntersection)||ne.vertexAlphas!==tt||ne.vertexTangents!==it||ne.morphTargets!==Qe||ne.morphNormals!==ct||ne.morphColors!==mt||ne.toneMapping!==kt||ne.morphTargetsCount!==G)&&(Oe=!0):(Oe=!0,ne.__version=ie.version);let We=ne.currentProgram;Oe===!0&&(We=wi(ie,X,J));let Xe=!1,yt=!1,Ti=!1,_t=We.getUniforms(),$t=ne.uniforms;if(Le.useProgram(We.program)&&(Xe=!0,yt=!0,Ti=!0),ie.id!==M&&(M=ie.id,yt=!0),Xe||_!==L){Le.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),_t.setValue(N,"projectionMatrix",L.projectionMatrix),_t.setValue(N,"viewMatrix",L.matrixWorldInverse);let jt=_t.map.cameraPosition;jt!==void 0&&jt.setValue(N,ee.setFromMatrixPosition(L.matrixWorld)),Pe.logarithmicDepthBuffer&&_t.setValue(N,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&_t.setValue(N,"isOrthographic",L.isOrthographicCamera===!0),_!==L&&(_=L,yt=!0,Ti=!0)}if(J.isSkinnedMesh){_t.setOptional(N,J,"bindMatrix"),_t.setOptional(N,J,"bindMatrixInverse");let Ht=J.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),_t.setValue(N,"boneTexture",Ht.boneTexture,je))}J.isBatchedMesh&&(_t.setOptional(N,J,"batchingTexture"),_t.setValue(N,"batchingTexture",J._matricesTexture,je),_t.setOptional(N,J,"batchingIdTexture"),_t.setValue(N,"batchingIdTexture",J._indirectTexture,je),_t.setOptional(N,J,"batchingColorTexture"),J._colorsTexture!==null&&_t.setValue(N,"batchingColorTexture",J._colorsTexture,je));let Vt=te.morphAttributes;if((Vt.position!==void 0||Vt.normal!==void 0||Vt.color!==void 0)&&me.update(J,te,We),(yt||ne.receiveShadow!==J.receiveShadow)&&(ne.receiveShadow=J.receiveShadow,_t.setValue(N,"receiveShadow",J.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&($t.envMap.value=De,$t.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&X.environment!==null&&($t.envMapIntensity.value=X.environmentIntensity),yt&&(_t.setValue(N,"toneMappingExposure",v.toneMappingExposure),ne.needsLights&&Ea($t,Ti),ge&&ie.fog===!0&&fe.refreshFogUniforms($t,ge),fe.refreshMaterialUniforms($t,ie,k,q,p.state.transmissionRenderTarget[L.id]),Jr.upload(N,ls(ne),$t,je)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Jr.upload(N,ls(ne),$t,je),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&_t.setValue(N,"center",J.center),_t.setValue(N,"modelViewMatrix",J.modelViewMatrix),_t.setValue(N,"normalMatrix",J.normalMatrix),_t.setValue(N,"modelMatrix",J.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let Ht=ie.uniformsGroups;for(let jt=0,In=Ht.length;jt<In;jt++){let rt=Ht[jt];st.update(rt,We),st.bind(rt,We)}}return We}function Ea(L,X){L.ambientLightColor.needsUpdate=X,L.lightProbe.needsUpdate=X,L.directionalLights.needsUpdate=X,L.directionalLightShadows.needsUpdate=X,L.pointLights.needsUpdate=X,L.pointLightShadows.needsUpdate=X,L.spotLights.needsUpdate=X,L.spotLightShadows.needsUpdate=X,L.rectAreaLights.needsUpdate=X,L.hemisphereLights.needsUpdate=X}function mr(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,X,te){let ie=we.get(L);ie.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),we.get(L.texture).__webglTexture=X,we.get(L.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:te,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,X){let te=we.get(L);te.__webglFramebuffer=X,te.__useDefaultFramebuffer=X===void 0};let On=N.createFramebuffer();this.setRenderTarget=function(L,X=0,te=0){E=L,A=X,b=te;let ie=!0,J=null,ge=!1,Ce=!1;if(L){let De=we.get(L);if(De.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(N.FRAMEBUFFER,null),ie=!1;else if(De.__webglFramebuffer===void 0)je.setupRenderTarget(L);else if(De.__hasExternalTextures)je.rebindTextures(L,we.get(L.texture).__webglTexture,we.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Qe=L.depthTexture;if(De.__boundDepthTexture!==Qe){if(Qe!==null&&we.has(Qe)&&(L.width!==Qe.image.width||L.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(L)}}let tt=L.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Ce=!0);let it=we.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(it[X])?J=it[X][te]:J=it[X],ge=!0):L.samples>0&&je.useMultisampledRTT(L)===!1?J=we.get(L).__webglMultisampledFramebuffer:Array.isArray(it)?J=it[te]:J=it,w.copy(L.viewport),I.copy(L.scissor),D=L.scissorTest}else w.copy(ce).multiplyScalar(k).floor(),I.copy(Te).multiplyScalar(k).floor(),D=se;if(te!==0&&(J=On),Le.bindFramebuffer(N.FRAMEBUFFER,J)&&ie&&Le.drawBuffers(L,J),Le.viewport(w),Le.scissor(I),Le.setScissorTest(D),ge){let De=we.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+X,De.__webglTexture,te)}else if(Ce){let De=X;for(let tt=0;tt<L.textures.length;tt++){let it=we.get(L.textures[tt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+tt,it.__webglTexture,te,De)}}else if(L!==null&&te!==0){let De=we.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,De.__webglTexture,te)}M=-1},this.readRenderTargetPixels=function(L,X,te,ie,J,ge,Ce,He=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=we.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De){Le.bindFramebuffer(N.FRAMEBUFFER,De);try{let tt=L.textures[He],it=tt.format,Qe=tt.type;if(!Pe.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=L.width-ie&&te>=0&&te<=L.height-J&&(L.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+He),N.readPixels(X,te,ie,J,Ue.convert(it),Ue.convert(Qe),ge))}finally{let tt=E!==null?we.get(E).__webglFramebuffer:null;Le.bindFramebuffer(N.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(L,X,te,ie,J,ge,Ce,He=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=we.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ce!==void 0&&(De=De[Ce]),De)if(X>=0&&X<=L.width-ie&&te>=0&&te<=L.height-J){Le.bindFramebuffer(N.FRAMEBUFFER,De);let tt=L.textures[He],it=tt.format,Qe=tt.type;if(!Pe.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ct),N.bufferData(N.PIXEL_PACK_BUFFER,ge.byteLength,N.STREAM_READ),L.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+He),N.readPixels(X,te,ie,J,Ue.convert(it),Ue.convert(Qe),0);let mt=E!==null?we.get(E).__webglFramebuffer:null;Le.bindFramebuffer(N.FRAMEBUFFER,mt);let kt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await sp(N,kt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ct),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ge),N.deleteBuffer(ct),N.deleteSync(kt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,X=null,te=0){let ie=Math.pow(2,-te),J=Math.floor(L.image.width*ie),ge=Math.floor(L.image.height*ie),Ce=X!==null?X.x:0,He=X!==null?X.y:0;je.setTexture2D(L,0),N.copyTexSubImage2D(N.TEXTURE_2D,te,0,0,Ce,He,J,ge),Le.unbindTexture()};let jn=N.createFramebuffer(),fi=N.createFramebuffer();this.copyTextureToTexture=function(L,X,te=null,ie=null,J=0,ge=null){ge===null&&(J!==0?(Br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=J,J=0):ge=0);let Ce,He,De,tt,it,Qe,ct,mt,kt,R=L.isCompressedTexture?L.mipmaps[ge]:L.image;if(te!==null)Ce=te.max.x-te.min.x,He=te.max.y-te.min.y,De=te.isBox3?te.max.z-te.min.z:1,tt=te.min.x,it=te.min.y,Qe=te.isBox3?te.min.z:0;else{let Vt=Math.pow(2,-J);Ce=Math.floor(R.width*Vt),He=Math.floor(R.height*Vt),L.isDataArrayTexture?De=R.depth:L.isData3DTexture?De=Math.floor(R.depth*Vt):De=1,tt=0,it=0,Qe=0}ie!==null?(ct=ie.x,mt=ie.y,kt=ie.z):(ct=0,mt=0,kt=0);let G=Ue.convert(X.format),ne=Ue.convert(X.type),Se;X.isData3DTexture?(je.setTexture3D(X,0),Se=N.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(je.setTexture2DArray(X,0),Se=N.TEXTURE_2D_ARRAY):(je.setTexture2D(X,0),Se=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,X.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,X.unpackAlignment);let Oe=N.getParameter(N.UNPACK_ROW_LENGTH),We=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Xe=N.getParameter(N.UNPACK_SKIP_PIXELS),yt=N.getParameter(N.UNPACK_SKIP_ROWS),Ti=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,R.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,R.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,tt),N.pixelStorei(N.UNPACK_SKIP_ROWS,it),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Qe);let _t=L.isDataArrayTexture||L.isData3DTexture,$t=X.isDataArrayTexture||X.isData3DTexture;if(L.isDepthTexture){let Vt=we.get(L),Ht=we.get(X),jt=we.get(Vt.__renderTarget),In=we.get(Ht.__renderTarget);Le.bindFramebuffer(N.READ_FRAMEBUFFER,jt.__webglFramebuffer),Le.bindFramebuffer(N.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let rt=0;rt<De;rt++)_t&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,we.get(L).__webglTexture,J,Qe+rt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,we.get(X).__webglTexture,ge,kt+rt)),N.blitFramebuffer(tt,it,Ce,He,ct,mt,Ce,He,N.DEPTH_BUFFER_BIT,N.NEAREST);Le.bindFramebuffer(N.READ_FRAMEBUFFER,null),Le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(J!==0||L.isRenderTargetTexture||we.has(L)){let Vt=we.get(L),Ht=we.get(X);Le.bindFramebuffer(N.READ_FRAMEBUFFER,jn),Le.bindFramebuffer(N.DRAW_FRAMEBUFFER,fi);for(let jt=0;jt<De;jt++)_t?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Vt.__webglTexture,J,Qe+jt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Vt.__webglTexture,J),$t?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ht.__webglTexture,ge,kt+jt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ht.__webglTexture,ge),J!==0?N.blitFramebuffer(tt,it,Ce,He,ct,mt,Ce,He,N.COLOR_BUFFER_BIT,N.NEAREST):$t?N.copyTexSubImage3D(Se,ge,ct,mt,kt+jt,tt,it,Ce,He):N.copyTexSubImage2D(Se,ge,ct,mt,tt,it,Ce,He);Le.bindFramebuffer(N.READ_FRAMEBUFFER,null),Le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else $t?L.isDataTexture||L.isData3DTexture?N.texSubImage3D(Se,ge,ct,mt,kt,Ce,He,De,G,ne,R.data):X.isCompressedArrayTexture?N.compressedTexSubImage3D(Se,ge,ct,mt,kt,Ce,He,De,G,R.data):N.texSubImage3D(Se,ge,ct,mt,kt,Ce,He,De,G,ne,R):L.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ge,ct,mt,Ce,He,G,ne,R.data):L.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ge,ct,mt,R.width,R.height,G,R.data):N.texSubImage2D(N.TEXTURE_2D,ge,ct,mt,Ce,He,G,ne,R);N.pixelStorei(N.UNPACK_ROW_LENGTH,Oe),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,We),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Xe),N.pixelStorei(N.UNPACK_SKIP_ROWS,yt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ti),ge===0&&X.generateMipmaps&&N.generateMipmap(Se),Le.unbindTexture()},this.initRenderTarget=function(L){we.get(L).__webglFramebuffer===void 0&&je.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?je.setTextureCube(L,0):L.isData3DTexture?je.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?je.setTexture2DArray(L,0):je.setTexture2D(L,0),Le.unbindTexture()},this.resetState=function(){A=0,b=0,E=null,Le.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var Np=new gn(0,1,0,0),A_=new gn(1,0,0,0);function ir(n,e,t=!1){let i=n.face.n.y*e.face.n.y<-.99999,s=e.face.q.clone().multiply(i?A_:Np);t&&s.multiply(Np),s.multiply(n.face.q.clone().invert()).normalize();let r=St(e)/St(n),o=n.center.clone();return{rotation:s,point(a){return a.clone().sub(o).applyQuaternion(s).multiplyScalar(r).add(e.center)},vector(a){return a.clone().applyQuaternion(s)}}}function Bp(n,e,t){let i=n.vector(e),s=i;return Math.hypot(i.x,i.z)<.001&&(s=n.vector(new O(-Math.sin(t),0,-Math.cos(t)))),{yaw:Math.hypot(s.x,s.z)<.001?t:Math.atan2(-s.x,-s.z),pitch:Math.asin(Ze(i.y,-1,1))}}function Op(n,e,t,i){return n.findIndex(s=>s!==i&&s.face.n.y>.99999&&!s.face.air&&Math.abs(s.center.y-t)<1e-6&&Math.max(Math.abs(s.center.x-e.x),Math.abs(s.center.z-e.z))<St(s))}var tn=1.6,sr=1.1,pt=.8602,ts=.607,ri=[],hn=1e-7;function zp(n,e,t,i){let s=new sn(new O(-e,t,-e),new O(e,i,e));s.kind=n,ri.push(s)}zp("base",sr,0,ts);zp("slab",tn,ts,pt);var Ih=["x","y","z"];function ws(n,e,t){let i=null;for(let s of ri){let r=-1/0,o=1/0,a=null,l=0;for(let c of Ih){let h=e[c]-n[c],u=s.min[c]-t,f=s.max[c]+t;if(Math.abs(h)<hn){if(n[c]<=u+hn||n[c]>=f-hn){o=-1/0;break}continue}let d=((h>0?u:f)-n[c])/h,m=((h>0?f:u)-n[c])/h;d>r&&(r=d,a=c,l=h>0?-1:1),o=Math.min(o,m)}if(a&&r>=-hn&&r<=1+hn&&o>Math.max(r,0)+hn&&(!i||r<i.t)){let c=Math.min(1,Math.max(0,r)),h=n.clone().lerp(e,c);h[a]=(l===1?s.max:s.min)[a]+l*t,i={t:c,p:h,box:s,axis:a,sign:l}}}return i}function El(n,e){return ri.some(t=>Ih.every(i=>n[i]>t.min[i]-e+hn&&n[i]<t.max[i]+e-hn))}function rr(n,e){if(!El(n,e))return n;let t=1/0,i,s=n.clone();for(let r of ri)for(let o of Ih)for(let a of[-1,1]){s.copy(n),s[o]=(a>0?r.max:r.min)[o]+a*e;let l=Math.abs(s[o]-n[o]);l>=t||s.y<e-hn||El(s,e)||(i=s.clone(),t=l)}return i?n.copy(i):n}function Al(n,e,t){rr(n,t);let i=e.clone();for(let s=0;s<3;s++){let r=ws(n,i,t);if(!r)return n.copy(i);n.copy(r.p),i[r.axis]=n[r.axis]}return n}function kp(n,e,{min:t,max:i}){let s=Math.max(t.x-n.x,n.x-i.x,0),r=Math.max(t.z-n.z,n.z-i.z,0);return s*s+r*r<(e-hn)**2}function Ts(n,e,t=!1){let i=e.radius;if(Math.max(Math.abs(n.x),Math.abs(n.z))>=tn+i)return 0;let s=Math.max(0,n.y-e.eye),r=0;for(let o of ri)kp(n,i,o)&&(s>=o.max.y-hn||t&&s+e.height>o.min.y+hn)&&(r=Math.max(r,o.max.y),s=Math.max(s,r));return r}function Ph(n,e){let t=n.y-e.eye+e.height;if(t>pt||Math.max(Math.abs(n.x),Math.abs(n.z))>=tn+e.radius)return 1/0;for(let i of ri)if(t<=i.min.y+hn&&kp(n,e.radius,i))return i.min.y;return 1/0}function Lh(n,e,t,i){let s=n.y-t.eye,r=t.radius;if(s>=pt-hn)return;let o=tn+r;if(Math.min(n.x,e.x)>o||Math.max(n.x,e.x)<-o||Math.min(n.z,e.z)>o||Math.max(n.z,e.z)<-o)return;function a(l,c,h){let u=n[l],f=e[l];if(u!==f){for(let{min:d,max:m}of ri){if(s>=m.y-hn||s+t.height<=d.y+hn)continue;let x=Math.max(d[c]-h,h-m[c],0);if(x>=r-hn)continue;let g=Math.sqrt(r*r-x*x),p=d[l]-g,y=m[l]+g;u<=p+hn&&e[l]>p&&(e[l]=p),u>=y-hn&&e[l]<y&&(e[l]=y)}f!==e[l]&&(i[l]=0)}}a("x","z",n.z),a("z","x",e.x)}var ue=(n=0,e=0,t=0)=>new O(n,e,t),Yt=8,oi=7.2,is=1.88,C_=ue();var Gp=1.02,R_=.36,Ui=ue(-4.25,0,-3.65),la=ue(0,1.94,4.9),Fn=n=>n<0?"1:"+6**-n:6**n+":1",Ze=It.clamp,Zt=[[ue(0,0,1),ue(0,0,-Yt)],[ue(0,0,-1),ue(0,0,Yt)],[ue(1,0,0),ue(-Yt)],[ue(-1,0,0),ue(Yt)],[ue(0,1,0),ue()],[ue(0,-1,0),ue(0,oi)]].map(([n,e],t)=>{let i=t<4?ue(n.z,0,-n.x):ue(1),s=n.clone().cross(i),r=new gn().setFromRotationMatrix(new et().makeBasis(i,s,n));return{id:t,n,p:e,right:i,up:s,q:r,width:Yt*2,h:t<4?oi:Yt*2}}),An={...Zt[4],id:6,p:ue(0,pt,0),width:tn*2,h:tn*2},Xn={...Zt[5],id:12,p:ue(0,ts-2e-4,0),width:tn*2,h:tn*2},St=n=>n.size??(n.face===An?Gp:is),Di=(n,e=0)=>Math.max(Math.abs(n.x),Math.abs(n.z))<=tn+e,I_=Zt,eo=Zt.slice(0,4).map((n,e)=>({...n,id:7+e,extra:!0,p:n.n.clone().multiplyScalar(tn+2e-4).setY(pt*.5),width:tn*2,h:pt}));function Qr(n,e){let t=e.clone().sub(n.center);return Math.max(Math.abs(t.dot(n.face.right)),Math.abs(t.dot(n.face.up)))}var or=[{title:"\u0423\u0432\u0435\u043B\u0438\u0447\u044C\u0442\u0435 \u043A\u0443\u0431",name:"\u041F\u0435\u0440\u0432\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434",type:0,exponent:0,need:1,side:0},{title:"\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u0435 \u043A\u0443\u0431",name:"\u041C\u0438\u043A\u0440\u043E\u043C\u0438\u0440",type:1,exponent:0,need:-1,side:1},{title:"\u0423\u0432\u0435\u043B\u0438\u0447\u044C\u0442\u0435 \u043A\u0443\u0431 \u0434\u0432\u0430\u0436\u0434\u044B",name:"\u0414\u0432\u043E\u0439\u043D\u043E\u0439 \u0440\u043E\u0441\u0442",type:0,exponent:-1,need:1,side:0},{title:"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C",name:"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C",type:0,exponent:0},{title:"\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u0435 \u0436\u0451\u043B\u0442\u044B\u0439 \u043A\u0443\u0431",name:"\u0414\u0443\u044D\u043B\u044C \u0441 \u0418\u0418",type:0,exponent:0,need:-1,side:1,duel:!0}];function Uh(){return[-1,1].map(n=>({face:Zt[0],center:ue(n*3.36,2.03,-Yt)}))}function P_(n,e){let t=1/0,i=null;for(let s of Zt){let r=s.n.dot(e);if(r>=-1e-8)continue;let o=s.n.dot(s.p.clone().sub(n))/r;o<0||o>=t||(t=o,i={face:s,distance:o,center:n.clone().addScaledVector(e,o)})}return i}function to(n,e){let t=P_(n,e);if(e.y<-1e-8&&n.y>=pt){let i=(pt-n.y)/e.y,s=n.clone().addScaledVector(e,i);if(i<t.distance&&Di(s,1e-7))return{face:An,center:s,distance:i}}if(e.y>1e-8&&n.y<=Xn.p.y){let i=(Xn.p.y-n.y)/e.y,s=n.clone().addScaledVector(e,i);i<t.distance&&Di(s)&&Math.max(Math.abs(s.x),Math.abs(s.z))>sr&&(t={face:Xn,center:s,distance:i})}for(let i of eo){let s=i.n.dot(e);if(!(s>=-1e-8))for(let r of ri){let o=(r.max.x+2e-4-i.n.dot(n))/s;if(o<0||o>=t.distance)continue;let a=n.clone().addScaledVector(e,o);a.y>=r.min.y&&a.y<=r.max.y&&Math.abs(a.dot(i.right))<=r.max.x+1e-7&&(t={face:i,center:a,distance:o})}}return t}function Wp(n){let{face:e}=n;if(e.air)return n;let t=e===An,i=eo.includes(e),s=e===Xn,r=i?ri[n.center.y>=ts?1:0]:null,o=i?e.n.clone().multiplyScalar(r.max.x+2e-4).setY((r.max.y+r.min.y)*.5):e.p,a=n.center.clone().sub(o),l=a.dot(e.right),c=e.id<4?oi/2:0,h=a.dot(e.up)-c,u=i?r.max.x:e.width*.5,f=i?(r.max.y-r.min.y)*.5:e.h*.5,d=t?.075:i||s?.01:.001,m=s?(tn-sr)*.5-d:t?Gp:i?f-d:is,x=s?.12:t?.46:i?Math.min(m,.18):.66,g=Math.min(u-Math.abs(l),f-Math.abs(h))-d,p=s?sr+d:e.id===4?tn+.025:0;p&&(g=Math.min(g,Math.max(Math.abs(l),Math.abs(h))-p));let y=Ze(g,x,m),S=Ze(l,-u+y+d,u-y-d),v=Ze(h,-f+y+d,f-y-d),T=p+y;p&&Math.max(Math.abs(S),Math.abs(v))<T&&(Math.abs(S)>Math.abs(v)?S=Math.sign(S)*T:v=Math.sign(v||1)*T);let A=o.clone().addScaledVector(e.right,S).addScaledVector(e.up,v+c);return{...n,center:A,size:y}}function Xp(n,e,t){let i=to(n,e),s=Math.min(t,i.distance*.93),r=e.clone().negate().normalize(),o=ue(r.z,0,-r.x).normalize();o.lengthSq()||o.set(1,0,0);let a=r.clone().cross(o),l=new gn().setFromRotationMatrix(new et().makeBasis(o,a,r)),c=n.clone().addScaledVector(e,s),h=Math.min(1.46,s*.38);for(let f of Zt){let d=Math.abs(f.n.dot(o))+Math.abs(f.n.dot(a));d>1e-6&&(h=Math.min(h,(f.n.dot(c)-f.n.dot(f.p)-.006)/d))}Di(c)&&c.y>pt&&Math.abs(a.y)>.001&&(h=Math.min(h,(c.y-pt)/Math.abs(a.y)));let u={id:11,extra:!0,air:!0,p:c.clone(),right:o,up:a,n:r,q:l};return{center:c,face:u,distance:s,size:Math.max(.025,h)}}function Es(n,e){if(n.face.air||e.face.air){if(Math.abs(n.face.n.dot(e.face.n))<.99||Math.abs(n.face.n.dot(n.center.clone().sub(e.center)))>.09)return!1}else if(n.face!==e.face)return!1;return Qr(n,e.center)<St(n)+St(e)+.035}function qp(n,e,t){let i=1-e;if(n[i].placed!==!1&&Es(t,n[i])){let s=n[e];if(s.placed!==!1&&!Es(t,s))n[i]=s;else{let r=Zt.slice(0,4).reduce((o,a)=>a.p.distanceToSquared(t.center)>o.p.distanceToSquared(t.center)?a:o);n[i]={face:r,center:r.p.clone().setY(2.03),placed:!0}}}n[e]=t}function Mi(n,e){return e.findIndex(t=>t.face===n.face&&Qr(t,n.center)<=St(t))}function As(n,e,t=[]){let i=to(n,e);for(let s of t){if(!s.face.extra)continue;let{n:r}=s.face,o=r.dot(e);if(Math.abs(o)<1e-8)continue;let a=r.dot(s.center.clone().sub(n))/o;if(a<.001||a>i.distance+.001)continue;let l=n.clone().addScaledVector(e,a);Qr(s,l)<=St(s)&&(i={face:s.face,center:l,distance:a})}return i}function jr(n,e){return e===0?n<1:n>-1}var Yp=n=>R_*6**n;function ns(n,e){return n.x=Ze(n.x,e-Yt,Yt-e),n.y=Ze(n.y,e,oi-e),n.z=Ze(n.z,e-Yt,Yt-e),n}function Rl(n){let e=n.exponent,t=Yp(e);return{type:n.type,exponent:e,r:t,p:C_.clone().setY(pt+t+.075),v:ue(),mode:"float",transition:null,cooldown:0,flight:0}}var Vp=new Ci,Hp=new sn,Dh=ue(),L_=ue();function Zp(n,e,t,i=[],s=6.6){return!(n.mode==="pass"||n.mode==="held"||n.p.distanceToSquared(e)>(s+n.r)**2||(Vp.set(e,t),Hp.setFromCenterAndSize(n.p,L_.setScalar(2*(n.r+.004))),!Vp.intersectBox(Hp,Dh))||ws(e,Dh,0)||i.some(r=>r.face.air&&r.placed!==!1)&&As(e,t,i).distance+.001<e.distanceTo(Dh))}function ua(n,e,t){let i=n.r,s=ue(-t.z,0,t.x).normalize();s.lengthSq()||s.set(1,0,0);let r=s.clone().cross(t),o=Ze(4.63*i,1.055,4.88),a=Math.max(o*.354,i*1.52),l=e.clone().addScaledVector(t,o).addScaledVector(r,-o*(.205-.04*Math.max(0,-t.y)**6));function c(f){return ns(f,i+.025),i>pt&&e.y>pt&&(f.y=Math.max(f.y,pt+i+.035)),Di(f,i)&&f.y-i<pt+.035&&(f.y+i<ts&&!El(f,i)||(f.y=pt+i+.035)),f}let h=c(l.clone().addScaledVector(s,-a));if(Di(h,i)&&!Di(e,i)){let f=c(l.clone().addScaledVector(s,a));if(!Di(f,i))return f}if(Math.abs(h.clone().sub(e).dot(s))>i*1.16)return h;let u=c(l.addScaledVector(s,a));return u.clone().sub(e).cross(t).length()>h.clone().sub(e).cross(t).length()?u:h}function no(n,e,t,i,s,r=15){let o=As(e,t,i);if(s?.height&&t.y<-1e-8){let u=(s.height-e.y)/t.y;if(u>=0&&u<o.distance){let f=e.clone().addScaledVector(t,u);s(f,n.r)>0&&(o={face:Zt[4],center:f,distance:u})}}let a=o.face.n,l=o.face.air?0:n.r;if(o.end=ns(o.center.clone().addScaledVector(a,l),n.r),n.r>pt&&o.face.id<4&&o.center.y>=pt&&n.p.y>=pt+n.r&&(o.end.y=Math.max(o.end.y,pt+n.r+.001)),!o.face.extra){let u=a.dot(n.p)-a.dot(o.end);u<.001&&n.p.addScaledVector(a,.001-u)}let c=o.end.clone().sub(n.p),h=c.length();n.mode="free",n.flight=Math.max(1e-4,h/r),n.cooldown=0,n.aim=o,n.v.copy(h>.001?c.normalize():t).multiplyScalar(r)}function Cl(n,e,t,i){let s=e[t],r=e[t^1],o=n.exponent+(t%2?-1:1),a=Yp(o),c=ir(s,r,s.face.air&&n.v.dot(s.face.n)>0).point(n.p),h=r.face.n;c.addScaledVector(h,a+.02-h.dot(c)+h.dot(r.center)),ns(c,a+.02),r.face===Xn&&c.y+a>ts&&(c.y=pt+a+.02);let u=Ze((n.r+a+.02)/Math.max(n.v.length(),.001),1/30,.2);rr(c,a),n.transition={time:0,duration:u,start:n.p.clone(),from:s,to:r,i:t,endExp:o,endR:a,startR:n.r,pos:c},n.mode="pass",n.flight=0,n.aim=null,i("enter",t)}function Il(n,e,t,i,s){if(n.mode==="pass"){let u=n.transition;u.time+=t;let f=Math.min(1,u.time/u.duration),d=u.startR/(u.startR+u.endR);if(n.r=u.startR+(u.endR-u.startR)*f*f*(3-2*f),f<d){let m=u.from.face.n;n.p.copy(u.start).addScaledVector(m,(m.dot(u.from.center)-m.dot(u.start))*f/d)}else{let m=u.to.face.n;n.p.copy(u.pos).addScaledVector(m,(m.dot(u.to.center)-m.dot(u.pos))*(1-f)/(1-d)),ns(n.p,0)}if(f>=1){n.r=u.endR,n.exponent=u.endExp;let m=u.from.face.air&&n.v.dot(u.from.face.n)>0;n.v.copy(ir(u.from,u.to,m).vector(n.v)),n.mode="free",n.cooldown=0,n.transition=null,i("pass",u.i)}return}if(n.mode!=="free")return;n.cooldown=Math.max(0,n.cooldown-t);let{p:r,v:o,r:a}=n;rr(r,a);let l=r.clone(),c=null;n.flight>0&&n.aim?(n.flight=Math.max(0,n.flight-t),n.flight?r.addScaledVector(o,t):(c=n.aim,n.aim=null,r.copy(c.end))):(o.y-=10.6*t,r.addScaledVector(o,t));let h=ws(l,r,a);if(h){let{axis:u,sign:f}=h;r.copy(h.p);let d=u==="y"?f>0?An:Xn:eo.find(S=>S.n[u]===f),m=c?.face===d?c.center:r.clone().addScaledVector(d.n,-a),x=n.aim||c,p=x&&eo.includes(x.face)&&x.face===d&&Qr({face:d,center:x.center},r)<a+.005?Mi(x,e):e.findIndex(S=>S.face===d&&Math.abs(S.center[u]-(r[u]-f*a))<.003&&Qr(S,m)<=St(S)+1e-5);if(n.flight=0,n.aim=null,p>=0&&!n.cooldown){if(jr(n.exponent,p%2)){Cl(n,e,p,i);return}i("limit",p),n.cooldown=.4}let y=Math.abs(o[u]);if(o[u]=y<1?0:f*y*.21,u==="y"&&f===1){let S=Math.exp(-t*8);o.x*=S,o.z*=S}y>2&&i("land");return}if(!n.flight){if(c?.face.extra){let u=Mi(c,e);if(u!==-1&&jr(n.exponent,u%2)){Cl(n,e,u,i);return}u!==-1&&i("limit",u),o.reflect(c.face.n).multiplyScalar(.18),n.cooldown=.35;return}if(!c&&!n.cooldown)for(let u=0;u<e.length;u++){let f=e[u];if(!f.face.extra)continue;let d=f.face.n,m=d.dot(r)-d.dot(f.center)-(f.face.air?0:a),x=d.dot(o);if(!(!f.face.air&&x>=0)&&!(m*(m-x*t)>0||Math.abs(x)<1e-6||Qr(f,r)>St(f))){if(jr(n.exponent,u%2)){Cl(n,e,u,i);return}i("limit",u),n.cooldown=.4,o.reflect(d).multiplyScalar(.3)}}for(let u of I_){if(c&&c.face!==u)continue;let f=u.n,d=f.dot(r)-f.dot(u.p),m=o.dot(f);if(u===Zt[4]&&s&&m<=0){let x=s(r,a);if(x>0&&r.y-a<=x+.001&&(c||r.y-a-m*t>=x-.001)){r.y=x+a,o.setScalar(0),-m>2&&i("land");return}}if(!(m>=0||d>a+.001)){if(!n.cooldown){let x=c?c.center:r.clone().addScaledVector(f,-d),g=Mi({face:u,center:x},e);if(g>=0){if(jr(n.exponent,g%2)){Cl(n,e,g,i);return}n.cooldown=.4,i("limit",g)}}if(r.addScaledVector(f,a-d),o.addScaledVector(f,-m*(Math.abs(m)<1?1:1.21)),c&&o.multiplyScalar(.58),n.flight=0,-m>2&&i("land"),u.n.y>0){let x=Math.exp(-t*8);o.x*=x,o.z*=x,Math.abs(o.y)<.22&&(o.y=0)}}}rr(r,a),ns(r,a),n.v.lengthSq()<8e-4&&n.v.setScalar(0)}}function Jp(n){return n.mode==="free"&&n.p.y<n.r+.14&&Math.max(Math.abs(n.p.x-Ui.x),Math.abs(n.p.z-Ui.z))<1.05}var $p=Math.PI/2-1e-4,Fh=n=>Math.max(-$p,Math.min($p,n));function Kp(n,e,t){if(t===1)return e;let i=n+(e-n)*t;return Math.abs(i-e)<1e-8?e:i}function jp(n=0,e=-.215){e=Fh(e);let t=n,i=e;return{get yaw(){return n},get pitch(){return e},reset(s=0,r=-.215){t=n=s,i=e=Fh(r)},cancel(){t=n,i=e},add(s,r,o){!Number.isFinite(s)||!Number.isFinite(r)||!Number.isFinite(o)||(t-=s*o,i=Fh(i-r*o))},update(s,r=28){if(r>0&&!(s>0))return;let o=r>0?-Math.expm1(-1e3*s/r):1;n=Kp(n,t,o),e=Kp(e,i,o)}}}function Pl(n,e,t,i){let s=e-1,r=n<20?-1:n>s-20?1:0;if(!r||(t||i)*r<=0)return 0;let o=Math.min(1,1-Math.min(n,s-n)/20);return r*o*o*(3-2*o)}function Qp(n,e,t,i,s){let r=t-e;return Math.abs(r)>i-40&&Math.abs(n)>i/2?r-Math.sign(r)*i:s&&Math.abs(n)>20?0:n}function em(n,{look:e,fire:t,pause:i,activate:s}){let r=!1,o=!1,a=null,l=!0,c=()=>document.pointerLockElement===n,h=()=>r&&!o&&!document.pointerLockElement,u=()=>!!a&&performance.now()<a.deadline,f,d,m=0,x=0,g=-1;function p(){f=d=void 0,m=x=0,g=-1}function y(E){if(!h()||!m&&!x||!(E>0))return;if(g>=0){let _=Math.min(1,g+E);if(E=(_-g)*(1-(g+_)/2),g=_,E<=0)return}let M=1040*E/Math.max(1,Math.hypot(m,x));e(m*M,x*M)}function S(E){if(!(E!==a||!h())&&(a=null,E.raw))return l=!1,v()}function v(){if(!h()||u()||typeof n.requestPointerLock!="function")return;a?.raw&&(l=!1);let E=a={raw:l,legacy:!1,deadline:performance.now()+1200};try{let M=l?n.requestPointerLock({unadjustedMovement:!0}):n.requestPointerLock();if(E.legacy=typeof M?.then!="function",!E.legacy)return Promise.resolve(M).then(()=>{a===E&&(a=null)},()=>S(E))}catch{return S(E)}}function T(){return r||(document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur(),r=!0,p(),document.body.classList.add("looking"),s()),v()}function A(){r=o=!1,p(),a=null,document.body.classList.remove("looking"),c()&&document.exitPointerLock()}document.addEventListener("pointerlockerror",()=>{let E=a;E&&queueMicrotask(()=>{E.legacy&&S(E)})}),document.addEventListener("pointerlockchange",()=>{p(),c()?(a=null,r?o=!0:document.exitPointerLock()):o&&(o=!1,i())}),document.addEventListener("mousemove",E=>{if(!r)return;if(c()){e(E.movementX,E.movementY);return}if(!h()||E.sourceCapabilities?.firesTouchEvents)return;let M=Qp(E.movementX,f,E.clientX,window.innerWidth,g>=0),_=Qp(E.movementY,d,E.clientY,window.innerHeight,g>=0);g>=0&&p(),f=E.clientX,d=E.clientY,m=Pl(f,window.innerWidth,M,m),x=Pl(d,window.innerHeight,_,x),(M||_)&&e(M,_)});function b(E){!h()||g>=0||E.relatedTarget||(g=0,!m&&!x&&(m=Pl(E.clientX,window.innerWidth,E.clientX-f,0),x=Pl(E.clientY,window.innerHeight,E.clientY-d,0)))}return document.addEventListener("mouseout",b),document.addEventListener("mouseleave",b),window.addEventListener("resize",p),window.addEventListener("blur",p),n.addEventListener("pointerdown",E=>{if(!(E.pointerType!=="mouse"||E.button!==0&&E.button!==2)){if(!r)return T();h()&&v(),t(E.button===0?0:1)}}),{get active(){return r},get limited(){return h()},get pending(){return u()},start:T,stop:A,update:y,retry:v,clearMotion:p}}var tm=["KeyW","KeyA","KeyS","KeyD","KeyT","Digit3","Digit4"],D_=n=>n==="ControlLeft"||n==="ControlRight";function nm(n,e){let t=new Set,i=null;function s(){if(t.clear(),i){try{i.unlock()}catch{}i=null}}function r(){s(),n.removeEventListener("beforeunload",o)}function o(c){t.size&&(c.preventDefault(),c.returnValue=!0,s(),setTimeout(()=>{t.size||r()},0),e())}function a(c,h){if(!D_(c.code))return!1;if(c.preventDefault(),c.repeat||t.has(c.code)||(t.add(c.code),t.size>1))return!0;if(h(),n.addEventListener("beforeunload",o),n.document.fullscreenElement)try{let u=n.navigator.keyboard;u?.lock&&u.unlock&&(i=u,u.lock(tm).catch(()=>{}))}catch{i=null}return!0}function l(c){t.delete(c)&&!t.size&&r()}return{press:a,release:l,clear:r,get held(){return t.size>0},accepts(c){return t.size>0&&tm.includes(c)}}}var Nh=n=>Ze(Math.round(n),-4,4),Ot=1e-8,Ll=(n=0)=>1.94-.74*n;function bi(n=0,e=0){n=Nh(n),e=Ze(e,0,1);let t=6**n,i=n>0?1+.34*n:t,s=Ll(e)*i;return{step:n,real:t,body:i,unit:i/t,eye:s,crouch:e,height:s+.205*i,radius:Math.max(.006,.29*i),speed:3.92*Math.max(.35,i)*(1-.48*e),near:Math.min(.024,Math.max(8e-4,Ll()*i*.25)),jump:5.65*Math.sqrt(Math.max(.35,i))}}function im(n,e){return Nh(Nh(n)+(e===0?1:-1))}function ai(n,e){let t=2*St(n),i=({y:s})=>e.height*Math.abs(s)+2*e.radius*Math.sqrt(Math.max(0,1-s*s));return Math.max(i(n.face.right),i(n.face.up))<=t+Ot}function U_(n,e,t,i){let{face:s,center:r}=t,{n:o,right:a,up:l}=s,c=St(t),h=n.y-i.eye,u=h<=Ot&&Math.abs(o.y)<Ot?Math.max(.17,i.eye):i.eye,f=ue(n.x-r.x,h+u*.5-r.y,n.z-r.z),d=e.dot(o),m=f.dot(o),x=Math.abs(o.y)<Ot,g=Math.abs(o.y)>1-Ot,p=x&&!s.air?i.radius:0;if(s.air){if(Math.abs(d)<Ot||m*d>=0)return 1/0}else if(g){if(d>Ot||m<u*.5-Ot)return 1/0}else if(d>=-Ot||m<-Ot)return 1/0;let y=0,S=1;function v(T,A,b){if(Math.abs(A)<Ot)return Math.abs(T)<=b+Ot;let E=(-b-T)/A,M=(b-T)/A;return y=Math.max(y,Math.min(E,M)),S=Math.min(S,Math.max(E,M)),y<=S+Ot}if(!v(f.dot(a),e.dot(a),c)||!v(f.dot(l),e.dot(l),c+Math.abs(l.y)*u*.5)||!v(m,d,p+Math.abs(o.y)*u*.5))return 1/0;if(!x&&!g){let T=ue(-a.z,0,a.x);if(!v(f.dot(T),e.dot(T),c*Math.abs(o.y)))return 1/0}return y<=Ot&&(g||s.air)?1/0:y}function F_(n,e,t,i){if(t.face!==An||n.y-i.eye>=pt-Ot)return 1/0;let s=tn+i.radius,r=St(t),o=1/0;for(let a of["x","z"]){let l=Math.sign(n[a]);if(Math.abs(n[a])<s-Ot||e[a]*l>=-Ot)continue;let c=(l*s-n[a])/e[a];if(c<-Ot||c>1+Ot||n.y-i.eye+i.height+c*e.y<pt-Ot)continue;let h=a==="x"?"z":"x",u=n[h]+c*e[h];Math.abs(u-t.center[h])<=r+Ot&&(o=Math.min(o,Math.max(0,c)))}return o}function sm(n,e,t,i,s=null,r=!1){let o=e.clone().sub(n);if(o.lengthSq()<Ot*Ot)return null;let a=1/0,l=-1;for(let c=0;c<t.length;c++){if(t[c]===s)continue;let h=r&&!t[c].face.air&&t[c].face.n.y>.99999,u=Math.min(h?1/0:U_(n,o,t[c],i),F_(n,o,t[c],i));u<a&&(a=u,l=c)}return l<0?null:{index:l,time:a,fits:ai(t[l],i)}}function rm(n,e){let{n:t,air:i}=n.face,{eye:s,radius:r,body:o}=e,a=r+Math.max(.008,.18*o),l=a+(i?Math.max(0,t.y)*s:0),c=n.center.clone().addScaledVector(t,l),h=Math.abs(t.y)>1-Ot;Math.abs(t.y)<Ot&&n.center.y-St(n)<=.17+Ot?c.y=s:h&&t.y>0&&(c.y=n.center.y+s+(i?a:0));let f=Yt-r;c.x=Ze(c.x,-f,f),c.z=Ze(c.z,-f,f);let d=oi-Math.max(.01,r);c.y=Ze(c.y,s+Ts(c,e,!0),d);let m=t.x*t.x+t.z*t.z;if(i&&m>.05){let y=l-c.clone().sub(n.center).dot(t);if(y>Ot){let S=Math.min(y/m,3*a/Math.sqrt(m));c.x=Ze(c.x+S*t.x,-f,f),c.z=Ze(c.z+S*t.z,-f,f),c.y=Math.max(c.y,s+Ts(c,e,!0))}}let x=h?ue(-c.x,0,-c.z):ue(t.x,0,t.z),g=x.lengthSq()<Ot?0:Math.atan2(-x.x,-x.z),p=e.step<0?.15:-.16-.095*e.step;return{position:c,yaw:g,pitch:p,air:Math.max(0,c.y-s)}}function om(){let n=ue(),e=ue(),t=ue(),i=ue(),s=null,r=null,o=!1,a=1,l=0,c=0,h=0,u=0,f=0,d=1,m=0,x=0,g={constrain:b,cancel:v,get active(){return o&&r==null}},p=1,y=1;function S(E,M=1,_={}){return p=_.winch||1,y=_.kick||1,v(),E?.point?(n.copy(E.point),E.normal?e.copy(E.normal):e.setScalar(0),r=E.target??null,o=!0,a=M<0?-1:1,!0):!1}function v(){s?.tether(null),o=!1,s=r=null,c=h=u=l=f=m=0}function T(){if(o&&s&&r==null&&a===1){let E=s.velocity,M=E.length();if(M>.35){let _=y*Math.min(2.25*d,M*.245)*Math.min(1,l/.16);s.impulse(i.copy(E).multiplyScalar(_/M))}}v()}function A(E,M,_,w,I){if(!o||!(E>0))return null;let D=m;if(m=t.subVectors(n,M).length(),m>1e-6?t.multiplyScalar(1/m):e.lengthSq()?t.copy(e).normalize().negate():I&&t.copy(I).normalize(),s||(s=w,s.tether(g),d=Math.sqrt(Ze(_.body,.42,1.55)),x=Math.min(m,Math.max(_.radius*1.5,Math.min(2.25*d,m*(.17+.2*Math.max(0,t.y))))),c=m),l+=E,r!=null){let U=D>0?Ze((m-D)/E,-25,25):0,F=a>0?-Ze((m-1.06)*3.9,0,9.2):11.6,B=Ze((F-U)*6.4,-45,51);return c=m,h=0,u+=(Math.min(1,Math.abs(B)/31)-u)*(1-Math.exp(-E*24)),i.copy(t).multiplyScalar(B*E)}if(a<0)c=m,h=0;else{let U=Math.min(7.8*d*p,Math.sqrt(44*d*Math.max(0,c-x))),F=f;f+=Ze(U-f,-22*d*E,38*d*E*p),c=Math.max(x,c-(f+F)*.5*E,m-.13*d),h=Math.max(0,c-m)}return null}function b(E,M){let _=M.dot(t),w;if(a<0){let D=8.648*(Math.exp(-(l-E)/.092)-Math.exp(-l/.092)),U=Ze(28-m*3,8,21);w=-Math.max(0,Math.min(_+11.2*d,(E*U+D)*d))}else{let D=Math.max(0,M.lengthSq()-_*_),U=Math.sqrt(Math.max(0,c*c-D*E*E)),F=(m-U)/E,B=E*(69*d+Math.min(75,D/Math.max(.4,c))),q=Math.sqrt(Math.max(0,196*d*d-D)),k=Math.min(9*d*p,q,Math.max(_,0)+B);w=Ze(F-_,0,Math.max(0,k-_))}M.addScaledVector(t,w);let I=Ze(Math.abs(w)/(25*E),0,1);u+=(I-u)*(1-Math.exp(-E*22))}return{start:S,step:A,release:T,cancel:v,point:n,normal:e,get active(){return o},get target(){return r},get polarity(){return a},get age(){return l},get length(){return c},get tension(){return u},get slack(){return h}}}var ss=[{name:"\u041F\u043E\u0440\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u0443\u0448\u043A\u0430",mods:[{title:"\u0423\u0441\u043A\u043E\u0440\u0438\u0442\u0435\u043B\u044C",info:"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0431\u0440\u043E\u0441\u043A\u0430 +40%",icon:"fast",throwSpeed:21},{title:"\u0414\u0430\u043B\u044C\u043D\u0438\u0439 \u0437\u0430\u0445\u0432\u0430\u0442",info:"\u0414\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0437\u0430\u0445\u0432\u0430\u0442\u0430 +50%",icon:"range",reach:9.9},{title:"\u0421\u0435\u0440\u0432\u043E\u043F\u0440\u0438\u0432\u043E\u0434",info:"\u0412\u0440\u0435\u043C\u044F \u0437\u0430\u0445\u0432\u0430\u0442\u0430 \u221240%",icon:"servo",pullTime:.6}],skins:[{title:"\u041A\u0440\u0430\u0441\u043D\u0430\u044F \u044D\u043C\u0430\u043B\u044C",colors:[14623514,8656915,14785605,16769709]},{title:"\u0410\u0440\u043A\u0442\u0438\u043A\u0430",colors:[15265781,6520989,3305957,1651545]},{title:"\u041E\u0431\u0441\u0438\u0434\u0438\u0430\u043D",colors:[2631219,1052442,16034885,16375183]}]},{name:"\u0413\u0440\u0430\u0432\u0438\u0442\u043E\u043D\u043E\u043C\u0435\u0442\u0440",mods:[{title:"\u041B\u0435\u0431\u0451\u0434\u043A\u0430",info:"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u043D\u0430\u043C\u043E\u0442\u043A\u0438 +35%",icon:"spool",winch:1.35},{title:"\u041A\u0430\u0442\u0430\u043F\u0443\u043B\u044C\u0442\u0430",info:"\u0418\u043C\u043F\u0443\u043B\u044C\u0441 \u043F\u0440\u0438 \u043E\u0442\u0446\u0435\u043F\u043B\u0435\u043D\u0438\u0438 \xD72",icon:"burst",kick:2},{title:"\u0418\u043D\u0434\u0443\u043A\u0442\u043E\u0440",info:"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u043A\u0443\u0431\u0430 \u0432 \u043F\u043E\u043B\u0435 +40%",icon:"force",cube:1.4}],skins:[{title:"\u0413\u0440\u0430\u0444\u0438\u0442",colors:[2109502,1382691,11256005,1474691]},{title:"\u0410\u043C\u0435\u0442\u0438\u0441\u0442",colors:[7617490,3479672,15582975,16737214]},{title:"\u041C\u0430\u043B\u0430\u0445\u0438\u0442",colors:[1212259,869180,15248734,16508844]}]}],am=n=>"#"+n.toString(16).padStart(6,"0");function cm(n){return ss.map(({mods:e,skins:t},i)=>{let{mod:s,skin:r}=n?.[i]||{};return{mod:Number.isInteger(s)&&e[s-1]?s:0,skin:Number.isInteger(r)&&t[r]?r:0}})}var N_={};function lm(n,e){return ss[e].mods[n[e].mod-1]||N_}var B_={fast:"M3 8h7L7 4 M1 12h12M3 16h7l-3 4M13 4l8 8-8 8",range:"M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M12 7v10M7 12h10",servo:"M3 7l4 4M5 15a8 8 0 1 0 3-9M11 2h5m-3 0v3m0 8 4-4M1 12h6m-4 5h4",spool:"M6 6h12v12H6zM3 4v16m18-16v16M9 6l-2 9m6-9-3 12m7-12-3 12",burst:"M14 2 4 14h7l-1 8 10-13h-7z",force:"M2 6l4 4m12 4 4 4M2 18l4-4m12-4 4-4M12 5l5 3v8l-5 3-5-3V8zm-5 3 5 3 5-3m-5 3v8"},ha=(n,e)=>[n*Math.cos(e*Math.PI/180),n*Math.sin(e*Math.PI/180)],io=(n,e)=>ha(n,e).map(t=>t.toFixed(2)).join(" ");function O_(n){let[e,t,i,s]=n.map(am);return'<svg viewBox="0 0 32 32" class="swatch"><path fill="'+e+'" d="M16 1 29 8.5V23.5L16 31 3 23.5V8.5Z"/><path fill="'+t+'" d="M16 16 29 8.5V23.5L16 31Z"/><path fill="'+i+'" d="M3 8.5 16 1 29 8.5 16 16Z"/><path fill="'+s+'" d="m3 14 13 7.5v3L3 17Z"/><path stroke="#ffffffaa" stroke-width=".9" d="M16 1 29 8.5V23.5L16 31 3 23.5V8.5Z"/></svg>'}var qn=[],um="",hm="";for(let[n,e]of ss.entries())for(let t of["mod","skin"]){let i=t==="mod"?e.mods:e.skins;for(let[s,r]of i.entries()){let o=t==="mod"?s+1:s,a=(t==="mod"?-1:1)*(21.5+s*27),l=n?a:180-a,c=l-12.75,h=l+12.75,[u,f]=ha(118,l),d=n?"mag-side":"gate-side",m=t==="mod"?'<svg viewBox="0 0 24 24"><path d="'+B_[r.icon]+'"/></svg>':O_(r.colors);qn.push({tool:n,kind:t,index:o,angle:l,part:r}),um+='<g class="socket '+d+'"><path d="M'+io(141,c)+" A141 141 0 0 1 "+io(141,h)+" L"+io(94,h)+" A94 94 0 0 0 "+io(94,c)+'Z"/><path class="edge" d="M'+io(141,c)+" A141 141 0 0 1 "+io(141,h)+'"/><path class="check" transform="rotate('+l+')" d="M138 -4 134 0 138 4 142 0Z"/></g>',hm+='<button class="part '+d+'" data-kind="'+t+'" data-index="'+o+'" data-tool="'+n+'" type="button" tabindex="-1" aria-label="'+e.name+" \xB7 "+(t==="mod"?"\u0423\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u0435":"\u0421\u043A\u0438\u043D")+" \xB7 "+r.title+'" style="left:'+(50+u/3.1)+"%;top:"+(50+f/3.1)+'%">'+m+"</button>"}}function z_(n,e,t=0){let i=Math.hypot(n,e);if(i<29)return{tool:t,slot:-1};Math.abs(n)>1&&(t=+(n>0));let s=Math.atan2(Math.abs(e),Math.abs(n))*180/Math.PI;return i<94||s<8?{tool:t,slot:-1}:{tool:t,slot:t*6+(e>0?3:0)+Math.min(2,Math.floor((s-8)/27))}}function fm(n){let e=document.createElement("div");e.className="selector",e.hidden=!0,e.innerHTML=`
    <div class="wheel" role="group" aria-label="\u041E\u0440\u0443\u0436\u0438\u0435, \u0443\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u044F \u0438 \u0441\u043A\u0438\u043D\u044B">
      <svg viewBox="-155 -155 310 310" class="disc" aria-hidden="true">
        <circle r="148" class="ticks" pathLength="192"/>
        <circle r="145" class="rim"/>
        ${um}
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
      ${hm}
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
    <div class="weapon-label" aria-live="polite"><strong></strong><span></span></div>`;let t=e.querySelector(".wheel"),i=e.querySelector(".needle"),s=[...e.querySelectorAll(".sector")],r=[...e.querySelectorAll(".part")],o=[...e.querySelectorAll(".socket")],a=e.querySelector(".selector-cursor"),l=e.querySelector("strong"),c=e.querySelector(".weapon-label span"),h=0,u=0,f=0,d=-1,m="",x,g=null,p=_=>x[qn[_].tool][qn[_].kind]===qn[_].index;function y(_,w=-1){f=_,d=w,e.dataset.selected=String(_);let I=qn[w],D=ss[_];e.dataset.kind=I?.kind||"gun";for(let U=0;U<2;U++)s[U].setAttribute("aria-pressed",String(U===_));for(let U=0;U<qn.length;U++){let F=p(U);o[U].classList.toggle("installed",F),o[U].classList.toggle("target",U===w),r[U].setAttribute("aria-pressed",String(F)),r[U].classList.toggle("target",U===w)}if(I)l.textContent=I.part.title,c.textContent=I.kind==="mod"?(p(w)?"\u2713  ":"")+I.part.info:(p(w)?"\u2713  ":"")+"\u0421\u043A\u0438\u043D  \xB7  "+D.name;else{l.textContent=D.name;let{mod:U,skin:F}=x[_];c.textContent=(D.mods[U-1]?.title||"\u0411\u0435\u0437 \u043C\u043E\u0434\u0443\u043B\u044F")+"  \xB7  "+D.skins[F].title}}function S(_,w){i.setAttribute("transform","rotate("+_+")"),a.hidden=w<25||m==="tap";let[I,D]=ha(w>94?149:Math.min(86,w),_);a.style.left=50+I/3.1+"%",a.style.top=50+D/3.1+"%"}function v(_,w,I=!1){if(!m)return;h=(I?0:h)+_,u=(I?0:u)+w;let D=Math.max(1,Math.hypot(h,u)/146);h/=D,u/=D;let U=Math.hypot(h,u);if(m==="pad"&&d>=0&&U<94){let[B,q]=ha(1,qn[d].angle);if(U<32||h*B+u*q>U*.93)return}let F=z_(h,u,f);(F.tool!==f||F.slot!==d)&&y(F.tool,F.slot),S(U>15?Math.atan2(u,h)*180/Math.PI:f?0:180,U)}function T(_,w){if(!m||!_)return;let I=f*6+(w==="skin"?3:0),D=w?3:6,U=d>=I&&d<I+D?(d-I+_+D)%D:_>0?0:D-1;v(...ha(120,qn[I+U].angle),!0)}function A(_){_==="Enter"&&b(),(_==="ArrowLeft"||_==="ArrowRight")&&v(_==="ArrowLeft"?-63:63,0,!0),(_==="ArrowUp"||_==="ArrowDown")&&T(1,_==="ArrowUp"?"mod":"skin")}function b(_=!0){m&&(e.hidden=!0,e.parentElement?.classList.remove("picking"),m="",g=null,_&&n(f===1,qn[d]))}function E(_,w,I,D,U){x=U,e.querySelectorAll(".portal-pair b").forEach((F,B)=>F.classList.toggle("on",!!D[B]?.placed)),_.appendChild(e),_.classList.add("picking"),m=w,e.dataset.source=w,e.hidden=!1,y(Number(I)),v(0,0,!0)}function M(_){let w=t.getBoundingClientRect(),I=(_.clientX-w.left)*310/w.width-155,D=(_.clientY-w.top)*310/w.height-155;return{dx:I,dy:D,r:Math.hypot(I,D)}}return e.addEventListener("pointerdown",_=>{if(m!=="tap"||_.button!==0||g!==null)return;let{dx:w,dy:I,r:D}=M(_);if(D>153||D<29){b(!1);return}g=_.pointerId,e.setPointerCapture(g),v(w,I,!0)}),e.addEventListener("pointermove",_=>{if(m!=="tap"||_.pointerId!==g&&_.pointerType!=="mouse")return;let{dx:w,dy:I,r:D}=M(_);D<155&&D>28&&v(w,I,!0)}),e.addEventListener("pointerup",_=>{if(_.pointerId!==g||m!=="tap")return;g=null;let{dx:w,dy:I,r:D}=M(_);if(D>155||D<29){b(!1);return}if(v(w,I,!0),d<0){b();return}n(f===1,qn[d]),y(f,d)}),e.addEventListener("lostpointercapture",_=>{_.pointerId===g&&(g=null)}),e.addEventListener("click",_=>{if(!m||_.detail||_.pointerType)return;let w=_.target.closest("button");if(s.includes(w))y(s.indexOf(w)),b();else if(r.includes(w)){let I=r.indexOf(w);y(qn[I].tool,I),b()}}),{open:E,point:v,key:A,cycle:T,close:b,get source(){return m},get active(){return!!m},get magnetic(){return!!f},get preview(){return m?qn[d]?.kind==="skin"?qn[d].index:x[f].skin:null}}}var Oh=2.4,Bh=.3,dm=n=>n*n*(3-2*n);function Dl(n,{instantWalk:e=!1}={}){let t=ue(),i=!0,s=null,r=null,o=null,a=null,l=0,c=1,h="",u=0,f=0,d=0;function m(){c=1,h="",f=u=d=0}let x=!1,g=0,p=0,y=!1,S=0,v=0,T=-1,A=0,b=!1;function E(){T<0&&(T=0)}function M(){T=-1,v=A=0,b=!1}function _(se,Q=!1,Y=0){let H=T>=0&&Math.max(T,Y)<Bh-1e-8;return M(),H&&F(se,Q)}function w(){p=0,T>=0&&y&&S<=0&&M(),v||(y=!1,S=0)}function I(){m(),a?.cancel(),a=null,l=0,i=!0,t.setScalar(0),s=r=o=null,x=!1,g=0,M(),w()}function D(se){t.add(se),t.y>0&&(i=!1),l=.52}function U(se,Q){if(l<=0){let W=e&&i?1:1-Math.exp(-se*(i?17:Q.lengthSq()?5.5:.6));t.x+=(Q.x-t.x)*W,t.z+=(Q.z-t.z)*W;return}let Y=Math.exp(-se*(i?3.6:.12));t.x*=Y,t.z*=Y;let H=Q.lengthSq();if(H>1e-8){let W=Ze(1-t.dot(Q)/H,0,se*5.8);t.x+=Q.x*W,t.z+=Q.z*W}l=Math.max(0,l-se*(i?1:.18))}function F(se,Q=!1){if(h){let H=-u;t[h]=H*se.speed*1.24,h="",d=.29,l=.085,p=0}if(p>=2)return!1;c=Q&&!x?Math.min(3,c+1):1;let Y=p===1?.28*Ze(t.y,0,se.jump):0;return t.y=se.jump+Y,i=!1,p++,!0}function B(se,Q){if(!Q||T<0||e){M();return}let Y=T;T+=se;let H=Math.max(0,T-Math.max(Bh,Y));H<1e-9||(y||(S=Oh,y=!0),S=Math.max(0,S-H),S<1e-9&&(S=0),v=dm(Math.min(1,(T-Bh)/.16,S/.22)),v>0&&i&&(b=!0,i=!1),(v>=1||S===0)&&(b=!1))}function q(se,Q){let Y=Math.sqrt(Math.max(.45,Q.body)),H=(b?0:-14*(1-v))+v*8*(2.85*Y-t.y);t.y=Math.max(-23,t.y+H*se)}function k(se,Q,Y){let H=-Math.sin(Y),W=-Math.cos(Y),ee=Q.speed*(1.6*c+.75),pe=Math.max(0,ee-se.x*H-se.z*W)*v;se.x+=H*pe,se.z+=W*pe,se.clampLength(0,ee)}function j(se,Q,Y,H){if(d=Math.max(0,d-se),!H||x){m();return}if(!Q.lengthSq()||r||a?.active||v>0||d>0){h="";return}let W=Y.radius,ee=["x","z"].find(oe=>Yt-W-Math.abs(n[oe])<.105&&Math.abs(Q[oe==="x"?"z":"x"])>Q.length()*.5&&Math.sign(n[oe])*Q[oe]>=-.01);if(!ee){h="",i&&(f=0);return}if(f>=1.45){h="";return}h||(u=Math.sign(n[ee]),t.y=Math.max(t.y,Y.jump*.55)),h=ee,f+=se,i=!1,t.y=Math.max(-.6,t.y);let pe=ee==="x"?"z":"x";Q[pe]=Math.sign(Q[pe])*Q.length(),Q[ee]=u*.95}function le(se,Q,Y,H,W,ee,pe=!1,oe=!1,he=0,Ie=se){if(g!==Number(x)){let $=Ze(g+(x?1:-1)*se/.19,0,1),P=bi(Y.step,dm($));(x||n.y-Y.eye+P.height<=Ph(n,Y))&&(g=$,n.y+=P.eye-Y.eye,Object.assign(Y,P))}H.includes(s)||(s=null),o=null,r&&(!H.includes(r)||!ai(r,Y))&&(r.face===An&&(n.y=pt+Y.eye),r=null);let N=n.clone(),Ke=n.y-Y.eye,Ae=Y.radius;if(s){let $=n.clone().sub(s.center),P=s.face.n;($.dot(P)-Math.max(0,P.y)*Y.eye>.004||Math.abs($.dot(s.face.right))>St(s)||Math.abs($.dot(s.face.up))>St(s)+Y.eye)&&(s=null)}let Pe=a?.active;if(Pe&&(l=.52),B(Ie,oe),!e){if(pe&&!x){let $=i||h||c>1;Q=Q.clone().multiplyScalar($?1.6*c:1),!i&&v>0&&k(Q,Y,he)}j(se,Q,Y,pe)}U(se,Q),A=pe&&!x&&v>0?v*Ze((-Math.sin(he)*t.x-Math.cos(he)*t.z)/(2*Y.speed),0,1):0,Pe&&(q(se,Y),a.constrain(se,t),t.y>0&&(i=!1)),n.x+=t.x*se,n.z+=t.z*se;let Le=n.x,xt=n.z;r||Lh(N,n,Y,t);let we=Math.max(Ts(n,Y),ee?.(n,0)||0),je=Ph(n,Y);if(!r&&W&&(W.mode==="float"||W.mode==="free"&&!W.flight)){let $=W.r+Ae,P=W.p.y+W.r,C=W.p.y-W.r,Z=n.x-W.p.x,ae=n.z-W.p.z;if(Math.max(Math.abs(Z),Math.abs(ae))<$)if(Ke>=P-.001)we=Math.max(we,P);else if(Ke+Y.height<C+.001)je=Math.min(je,C);else{let fe=Math.abs(Z)>Math.abs(ae)?"x":"z",re=Math.sign(N[fe]-W.p[fe])||Math.sign(n[fe]-W.p[fe])||1;n[fe]=W.p[fe]+re*$,t[fe]*re<0&&(t[fe]=0),Lh(N,n,Y,t),we=Math.max(Ts(n,Y),ee?.(n,0)||0)}}let wt=Op(H,n,we,s);if(wt>=0&&!ai(H[wt],Y)&&(Ke<=we+.001&&t.y<=0&&(o=H[wt]),wt=-1),wt>=0&&t.y<=0&&Ke<=we+1e-5&&(r=H[wt]),(!i||wt>=0||r||Ke>we+1e-6)&&(h?t.y=Math.max(-.6,t.y-4.7*se):Pe||q(se,Y),n.y+=t.y*se),!r&&n.y-Y.eye+Y.height>je){if(je===ts&&t.y>0){let $=H.findIndex(P=>P!==s&&P.face===Xn&&Math.max(Math.abs(n.x-P.center.x),Math.abs(n.z-P.center.z))<=St(P));if($>=0){if(ai(H[$],Y))return $;o=H[$]}}n.y=je-Y.height+Y.eye,t.y=Math.min(0,t.y)}if(r&&t.y>0&&n.y-Y.eye>=r.center.y&&(r=null),!r&&wt>=0&&t.y<=0&&n.y-Y.eye<=we&&(r=H[wt]),r){let $=r,P=St($)-1e-4;for(let C of["x","z"]){let Z=n[C]-$.center[C];Math.abs(Z)>P&&(n[C]=$.center[C]+Math.sign(Z)*P,Z*t[C]>0&&(t[C]=0))}if(i=!1,n.y-$.center.y<=Math.min(Y.near*1.35,Y.eye*.32))return H.indexOf($)}else{let $=n.x!==Le||n.z!==xt,P=sm(N,$?ue(Le,n.y,xt):n,H,Y,s,!0);if(P?.fits)return P.index;if(P&&(o=H[P.index],o.face.air)){let C=o.face.n,Z=t.dot(C);n.addScaledVector(C,-Z*se*(1-P.time)-Math.sign(Z)*1e-5),t.addScaledVector(C,-Z)}i=n.y<=we+Y.eye+1e-7&&t.y<=0,i&&(n.y=we+Y.eye,t.y=0,w(),h=""),n.y>oi-.002&&(n.y=oi-.002,t.y=Math.min(t.y,0))}for(let $ of["x","z"]){let P=Ze(n[$],Ae-Yt,Yt-Ae);(l>0||A>0)&&P!==n[$]&&(t[$]=0),n[$]=P}return-1}function ce(se,Q,Y,H,W,ee){h="",f=0,d=.14,a?.cancel(),a=null;let pe=ir(se,Q,se.face.air&&t.dot(se.face.n)>0),oe=rm(Q,Y),he=ee?Bp(pe,H,W):oe,Ie=Q.face.n;if(t.copy(pe.vector(t)),e&&(l=Math.max(l,.27)),ee){let Ke=pe.point(n).sub(Q.center),Ae=St(Q)*.9995,{up:Pe,right:Le}=Q.face;n.copy(Q.center);for(let we of[Le,Pe]){let je=Ze(Ke.dot(we),-Ae,Ae);n.addScaledVector(we,je)}se.face===An&&!r&&n.copy(Q.center),Ie.y<-.99999?(n.y=Q.center.y-Ze(Ke.dot(Ie),.004,.25),Q.face===Xn&&(n.y-=Y.height-Y.eye)):Ie.y>.99999?n.y=Q.center.y+Y.eye+.001:Q.face.air?n.copy(oe.position):(n.addScaledVector(Ie,Y.radius+.01),i&&Q.center.y-St(Q)<.18&&(n.y=Y.eye));for(let we of["x","z"])n[we]=Ze(n[we],Y.radius-Yt,Yt-Y.radius);let xt=Ts(n,Y,!0);n.y=Ze(n.y,xt+Y.eye,oi-.002)}else n.copy(oe.position);return i=Math.abs(t.y)<1e-8&&n.y<=Y.eye+Ts(n,Y)+1e-6,i&&(t.y=0,w()),r=o=null,s=Q,he}function Te(se,Q,Y,H,W,ee=!0){let pe=se[Q],oe=se[Q^1];if(!pe||!oe||!ai(pe,Y))return null;let he=bi(im(Y.step,Q&1),Y.crouch),Ie=ce(pe,oe,he,H,W,ee);return{player:he,pose:Ie}}return{velocity:t,step:le,reset:I,transfer:ce,cross:Te,jump:F,beginJump:E,finishJump:_,releaseJump:M,impulse:D,get pressing(){return T>=0},tether(se){a=se},snapshot(se){return{velocity:t.toArray(),supported:i,low:x,stance:g,jumps:p,jetUsed:y,remaining:S,thrust:v,drive:A,glide:l,gear:c,wallTime:f,exit:se.indexOf(s),fallingIn:se.indexOf(r)}},restore(se,Q){a?.cancel(),a=null,l=se.glide||0,m(),c=[1,2,3].includes(se.gear)?se.gear:1,f=se.wallTime||0,{supported:i,low:x,stance:g,jumps:p,jetUsed:y,remaining:S}=se,M(),t.fromArray(se.velocity),s=Q[se.exit]||null,r=Q[se.fallingIn]||null,o=null},toggleCrouch(){x=!x},get crouched(){return x},get jumps(){return p},get jetRemaining(){return S},get thrust(){return v},get drive(){return A},get jetUsed(){return y},get grounded(){return i},get multiplier(){return c},get wall(){return h},get wallSide(){return u},get blocked(){return o},get falling(){return!!r},get speed(){return Math.hypot(t.x,t.z)},stopWalking(){t.x=t.z=0}}}var Cs=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),pm=(n,e,t,i=t)=>({l:n-t,r:n+t,b:e-i,t:e+i}),Ul=(n,e)=>n.x>e.l+1e-7&&n.x<e.r-1e-7&&n.z>e.b+1e-7&&n.z<e.t-1e-7,zh=new WeakMap;function mm(n,e,t){let i=0,s=1;for(let[r,o,a]of[["x",t.l+1e-7,t.r-1e-7],["z",t.b+1e-7,t.t-1e-7]]){let l=e[r]-n[r];if(Math.abs(l)<1e-9){if(n[r]<=o||n[r]>=a)return!1;continue}let c=(o-n[r])/l,h=(a-n[r])/l;if(i=Math.max(i,Math.min(c,h)),s=Math.min(s,Math.max(c,h)),s<=i)return!1}return!0}function kh(n,e){if(!e||!e.face.air&&e.face.id!==4&&e.face.id!==6)return;let t=n.avoided??(n.avoided=[]);t.some(i=>i.distanceToSquared(e.center)<1e-4)||(t.push(e.center.clone()),zh.delete(n))}function k_(n,e,t){let i=Yt-e.radius-.025,r=[pm(0,0,tn+e.radius+.025)],o=[];n.avoided&&(n.avoided=n.avoided.filter(p=>t.some(y=>p.distanceToSquared(y.center)<1e-4)));for(let p of t){if(!n.avoided?.some(v=>v.distanceToSquared(p.center)<1e-4))continue;let y=v=>St(p)*(Math.abs(p.face.right[v])+Math.abs(p.face.up[v]))+.21,S=pm(p.center.x,p.center.z,y("x"),y("z"));r.push(S),p.face.id===4&&o.push(S)}let a=p=>Math.max(Math.abs(p.x),Math.abs(p.z))<=i&&!r.some(y=>Ul(p,y)),l=(p,y)=>!r.some(S=>mm(p,y,S)),c=[];for(let p of r)for(let y of[p.l,p.r])for(let S of[p.b,p.t]){let v=ue(y,0,S);a(v)&&c.push(v)}let h=c.map(p=>c.map(y=>l(p,y)?Cs(p,y):1/0));function u(p){let y=c.slice();for(let S of r){let v=Ze(p.x,S.l,S.r),T=Ze(p.z,S.b,S.t);for(let A of[ue(v,0,S.b),ue(v,0,S.t),ue(S.l,0,T),ue(S.r,0,T)])a(A)&&y.push(A)}return y}function f(p,y){if(a(y)&&l(p,y))return[y];let S=a(y)?[y]:u(y),v=[...c,...S],T=v.length,A=v.map(I=>l(p,I)?Cs(p,I):1/0),b=new Set,E=Array(T).fill(-1);for(let I=0;I<T;I++){let D=-1;for(let U=0;U<T;U++)!b.has(U)&&A[U]<1/0&&(D<0||A[U]<A[D])&&(D=U);if(D<0)break;if(b.add(D),!(D>=c.length))for(let U=0;U<T;U++){if(b.has(U))continue;let F=U<c.length?h[D][U]:l(v[D],v[U])?Cs(v[D],v[U]):1/0;A[D]+F<A[U]&&(A[U]=A[D]+F,E[U]=D)}}let M=1/0,_=-1;for(let I=c.length;I<T;I++){let D=A[I]+Cs(y,v[I])*3;D<M&&(M=D,_=I)}if(_<0)return[];let w=[];for(;_>=0;)w.unshift(v[_]),_=E[_];return w}function d(p){let y=u(p).filter(T=>r.every(A=>Ul(p,A)||!mm(p,T,A))),S=null,v=1/0;for(let T of y){let A=Cs(p,T);A<v&&(v=A,S=T)}return S}let m=null,x=[];function g(p,y){if(r.some(v=>Ul(p,v)))return m=null,{point:d(p)||y,arrived:!1};for((!m||Cs(m,y)>.001||!x.length||!l(p,x[0]))&&(m=y,x=f(p,y));x.length>1&&Cs(p,x[0])<1e-5;)x.shift();let S=x[0]||y;return{point:S,arrived:x.length===1&&Cs(p,S)<.027}}return{step:n.step,gates:t.slice(),safe:a,seek:g,escape:d,overHole:p=>o.some(y=>Ul(p,y)),detouring:r.length>1}}function gm(n,e,t){let i=zh.get(n);return(!i||i.step!==n.step||i.gates.length!==t.length||t.some((s,r)=>i.gates[r]!==s))&&(i=k_(n,e,t),zh.set(n,i)),i}function Vh(n,e,t){let i=ue(-e.z,0,e.x).normalize(),s=n.clone().addScaledVector(e,1.28).addScaledVector(i,-.32);return s.y=Math.max(.61,s.y-.26),Di(s,t)&&(s.y=Math.max(s.y,pt+t+.015)),ns(s,t)}function xm(n,e,t,i,s,r=()=>!0,o=0){let a=n.gates[1],l=a.center.equals(e);if(l&&!t.includes(a))return null;let c=l?null:Object.assign(()=>e.y,{height:e.y}),h=null;function u(m){if(Math.max(Math.abs(m.x),Math.abs(m.z))>Yt-i.radius||Di(m,i.radius))return null;let x=m.clone().setY(i.eye),g=e.clone().sub(x).normalize(),p=n.ball.r,y={p:Vh(x,g,p),v:ue(),r:p},S=!l&&x.y<=e.y?y.p:x;no(y,S,e.clone().sub(S).normalize(),t,c);let v=y.aim;if((l?t[Mi(v,t)]!==a:v.face!==Zt[4]||v.center.distanceToSquared(e)>1e-8)||!r(m))return null;let T={spot:m,target:e};return h??(h=T),o>0?(o--,null):T}let f=u(s);if(f)return f;let d=Math.atan2(s.z-e.z,s.x-e.x);for(let m of l?[3.8,2,5.5]:[2,3.5])for(let x of[1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7,8,0]){let g=d+x*Math.PI/8,p=ue(e.x+m*Math.cos(g),0,e.z+m*Math.sin(g));if(p.distanceToSquared(s)<.04)continue;let y=u(p);if(y)return y}return h}var pa=4,nn=ue(-2.83,.18,.18),Gh=.86,Yn=Object.assign((n,e=0)=>Math.max(Math.abs(n.x-nn.x),Math.abs(n.z-nn.z))<=Gh?nn.y:0,{height:nn.y});function Fl(n){return n.exponent===-1&&n.mode==="free"&&!n.flight&&Yn(n.p)>0&&Math.abs(n.p.y-n.r-nn.y)<.012&&n.v.lengthSq()<.04}function ma(n){let e=Math.floor(n*10);return String(Math.floor(e/600)).padStart(2,"0")+":"+String(Math.floor(e/10)%60).padStart(2,"0")+","+e%10}var fa=[ue(8,1.85,-3.72),ue(8,1.85,3.62),ue(8,1.85,0),ue(8,1.85,-6.25),ue(8,1.85,6.25)],Mm=(n,e)=>Math.atan2(Math.sin(e-n),Math.cos(e-n)),vm=(n,e,t)=>n+Ze(Mm(n,e),-t*2.65,t*2.65),Fi=[ue(4.55,0,2.84),ue(2.38,0,-.43),ue(4.05,0,3.6),ue(4.05,0,-3.42),ue(-2.83,0,-3.42),ue(-2.83,0,-1.78)],V_=Array.from({length:9},(n,e)=>bi(e-4)),ym=new WeakMap;function H_(n,e,t,i,s,r){let o=n.misses||0,a=ym.get(n);if(!a||a.nav!==s||a.target!==e||a.retry!==o||a.r!==n.ball.r){let l=xm(n,e,t,i,r,s.safe,o);a={nav:s,target:e,retry:o,r:n.ball.r,shot:l},ym.set(n,a)}return a.shot}var Hh=new WeakMap;function so(n){if(!Hh.has(n)){let e=bi(n.step??0);n.body=e.body,n.step=e.step,Hh.set(n,Dl(n.eye,{instantWalk:!0}))}return Hh.get(n)}var Nl=1.7;function da(n,e,t=Nl,i=!0){return{face:n,center:e.clone().setY(t+.15),size:t,placed:i}}function bm(){let n=Rl({exponent:0,type:0});return n.p.set(1.03,n.p.y,-.68),{eye:ue(2.54,1.94,-.38),yaw:2.53,pitch:-.18,side:1,phase:0,speed:0,step:0,body:1,elapsed:0,shot:0,beaming:!1,dir:ue(),goal:null,ball:n,settle:0,gates:fa.slice(0,2).map(e=>da(Zt[3],e,Nl,!1))}}function Sm(n,e){return n.step==null&&(n.gates=n.gates.map(t=>{let i=da(t.face,t.center,Nl,t.placed);return![...e,...n.gates].some(r=>r!==t&&r.placed&&Es(r,i))&&t.size===1.43?i:da(t.face,t.center,t.size,t.placed)}),n.goal=null),so(n)}function wm(n,e){for(let t of n.gates)t.placed&&e.some(i=>i.placed&&Es(i,t))&&(t.placed=!1)}function _m(n,e,t){let i=n.gates[1-e],s=[...t,i].filter(a=>a.placed),r=(e+(e?n.newInlet||0:n.newOutlet||0))%fa.length,o=fa.slice(r).concat(fa.slice(0,r));for(let a of[Nl,1.44,1.12,.8])for(let l of o){let c=da(Zt[3],l,a);if(!s.some(h=>Es(c,h)))return c}for(let a of[1,0])for(let l of[5.7,3.15,.95]){let c=da(Zt[a],ue(l,0,Zt[a].p.z),1.08);if(!s.some(h=>Es(c,h)))return c}return null}function Tm(n,e,t,i,s,r){let{eye:o,ball:a,dir:l}=n,c=so(n),h=V_[n.step+4],u=ue(),f=gm(n,h,s);n.tactic="",n.elapsed+=e,n.shot=Math.max(0,n.shot-e),n.speed=0,n.beaming=!1;function d(b){n.phase=b,n.elapsed=0,n.goal=null}function m(b){let E=n.gates[b],M=fa.findIndex(w=>w.x===E.center.x&&w.z===E.center.z),_=b?"newInlet":"newOutlet";n[_]=M<0?(n[_]||0)+1:M+1-b,E.placed=!1,n.misses=0,r("relink")}function x(){l.set(-Math.sin(n.yaw)*Math.cos(n.pitch),Math.sin(n.pitch),-Math.cos(n.yaw)*Math.cos(n.pitch))}function g(b){let E=b.clone().sub(o),M=Math.atan2(-E.x,-E.z),_=Math.atan2(E.y,Math.hypot(E.x,E.z));return n.yaw=vm(n.yaw,M,e),n.pitch=vm(n.pitch,_,e),x(),Math.abs(Mm(n.yaw,M))+.5*Math.abs(n.pitch-_)<.009}function p(b,E){if(!c.grounded)return!1;let{point:M,arrived:_}=f.seek(o,b);if(_)return!0;f.detouring&&(M!==b||t-n.crossTime<3)&&(n.tactic="\u041E\u0431\u0445\u043E\u0434\u0438\u0442 \u043F\u043E\u0440\u0442\u0430\u043B");let w=Math.hypot(M.x-o.x,M.z-o.z);g(M.clone().setY(o.y-.06));let I=Math.min(E*h.speed/3.92,w/e);return w>0&&u.subVectors(M,o).setY(0).multiplyScalar(I/w),!1}function y(b){if(a.mode==="pass"||a.flight)return;let E=g(a.p);n.elapsed>.53&&E&&(n.beaming=!0,n.phase===9&&b===5&&(n.misses=(n.misses||0)+1),b===10&&n.phase===9&&n.fromReduction&&(n.misses=0),b===5&&n.intercepted&&m(0),n.intercepted=!1,n.fromReduction=!1,a.mode="held",a.v.setScalar(0),a.flight=0,a.aim=null,r("grab"),d(b))}function S(b,E,M){if(!g(b)||n.elapsed<M)return;let _=b===nn&&o.y<=b.y?a.p:o,w=_===o?l:b.clone().sub(_).normalize();no(a,_,w,s,Yn),r("throw"),d(E)}function v(b,E,M){let _=H_(n,b,s,h,f,E);return _?(_.spot!==E&&(n.tactic="\u041C\u0435\u043D\u044F\u0435\u0442 \u0443\u0433\u043E\u043B \u0431\u0440\u043E\u0441\u043A\u0430"),p(_.spot,M)):(b===nn?(n.tactic="\u041F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u043A \u0446\u0435\u043B\u0438",p(nn,1.83)&&Yn(o)&&(a.p.copy(nn),a.p.y+=a.r,a.v.setScalar(0),a.mode="free",a.flight=0,a.aim=null,d(13))):(m(1),d(6)),!1)}switch(n.phase){case 0:n.elapsed>.8&&p(Fi[0],1.6)&&d(1);break;case 1:case 2:{if(!p(Fi[0],1.6))break;let b=n.phase-1;if((!n.goal||i.some(E=>E.placed&&Es(E,n.goal)))&&(n.goal=_m(n,b,i)),!n.goal)break;n.side=b,g(n.goal.center)&&n.elapsed>1.44&&(n.gates[b]=n.goal,n.shot=.27,r("place",b),d(b?3:2));break}case 3:p(Fi[1],1.71)&&d(4);break;case 4:p(Fi[1],1.71)&&y(5);break;case 5:case 6:{let b=n.gates.findIndex(E=>!E.placed);if(b<0){let E=n.gates[1].center;v(E,Fi[2],1.67)&&(n.phase===5?d(6):(n.side=1,S(E,7,1.18)))}else{if(n.tactic=b?"\u041C\u0435\u043D\u044F\u0435\u0442 \u0432\u0445\u043E\u0434":"\u041C\u0435\u043D\u044F\u0435\u0442 \u0432\u044B\u0445\u043E\u0434",!p(Fi[2],1.67))break;n.side=b;let E=_m(n,b,i);E&&g(E.center)&&n.elapsed>.7&&(n.gates[b]=E,n.shot=.27,r("place",b),n.elapsed=0)}break}case 7:g(a.p),a.mode==="free"&&!a.flight&&n.elapsed>.55&&(n.fromReduction=a.exponent===-1,n.fromReduction||(n.misses=(n.misses||0)+1),d(a.exponent===-1?8:4));break;case 8:p(Fi[3],2.18)&&d(9);break;case 9:p(Fi[3],2.18)&&y(a.exponent===-1?10:5);break;case 10:p(Fi[4],1.94)&&d(11);break;case 11:case 12:v(nn,Fi[5],1.63)&&(n.phase===11?d(12):S(nn,13,1.26));break;case 13:g(a.p),!Fl(a)&&a.mode==="free"&&!a.flight&&n.elapsed>.75&&(n.misses=(n.misses||0)+1,d(9));break}if(f.overHole(o)&&!c.falling){let b=f.escape(o);if(b){let E=o.y-h.eye;(c.grounded||E<1.05&&c.velocity.y<0&&c.jumps<2)&&c.jump(h),u.subVectors(b,o).setY(0).setLength(h.speed*1.6),g(b.clone().setY(o.y)),n.tactic="\u0412\u044B\u0445\u043E\u0434\u0438\u0442 \u0438\u0437 \u043B\u043E\u0432\u0443\u0448\u043A\u0438"}}let T=c.step(e,u,h,s,null,Yn);if(c.blocked&&kh(n,c.blocked),T>=0){x();let{player:b,pose:E}=c.cross(s,T,h,l,n.yaw);kh(n,s[T]),n.step=b.step,n.body=b.body,n.yaw=E.yaw,n.pitch=E.pitch,x(),n.crossTime=t,r("cross",T)}n.speed=c.speed,n.grounded=c.grounded,n.vertical=c.velocity.y;let A=-Math.sin(n.yaw)*c.velocity.x-Math.cos(n.yaw)*c.velocity.z;if(n.drive=c.grounded?0:Math.min(.78,Math.max(0,A/h.speed-.9)),a.mode==="held"){let b=Vh(o,l,a.r);T>=0?a.p.copy(b):a.p.lerp(b,1-Math.exp(-e*11))}else a.mode==="float"?a.p.y=pt+a.r+.075+.014*Math.sin(t*1.88+1):Il(a,s,e,(b,E)=>{b==="enter"&&a.exponent===-1&&n.phase>=7&&n.phase<=9&&i.includes(s[E])&&(n.intercepted=!0),r("object",b,E)},Yn);n.settle=Fl(a)?n.settle+e:0}function Wh(n,e=ue()){return e.copy(n.eye).addScaledVector(Bl,-(.73-.38*(n.crouch||0))*(n.body||1))}var Bl=ue(0,1,0);function Em(n,e,t,i=!1,s=[]){let r=to(n,e),o={point:r.center,normal:r.face.n,target:null,distance:r.distance};if(i&&e.y<0){let h=(Yn.height-n.y)/e.y;if(h>0&&h<o.distance){let u=n.clone().addScaledVector(e,h);Yn(u)>0&&Object.assign(o,{distance:h,point:u,normal:Bl})}}let a=new Ci(n,e),l=new xn,c=ue();for(let[h,u]of t){let f=u.body||1,d=u.crouch||0,m=Wh(u);for(let[x,g]of[[.02,.3],[.44,.39],[.83,.36],[1.22,.29],[1.66,.27]])if(l.center.copy(u.eye).addScaledVector(Bl,-x*f*(1-.41*d)),l.radius=g*f,a.intersectSphere(l,c)){let p=c.distanceTo(n);p<o.distance&&Object.assign(o,{distance:p,point:m,normal:e.clone().negate(),target:h})}}for(let[h,u]of s){if(!u||u.mode==="held"||u.mode==="pass")continue;let f=new sn().setFromCenterAndSize(u.p,ue().setScalar(2*u.r));a.intersectBox(f,c)&&c.distanceTo(n)<o.distance&&Object.assign(o,{distance:c.distanceTo(n),point:u.p.clone(),normal:e.clone().negate(),target:h})}return o}function Am(n,e,t,i,s,r=1){if(n.mode==="held"||n.mode==="pass")return!1;n.mode="free",n.flight=0,n.aim=null;let o=n.p.clone().sub(e);if(i<0){let a=o.lengthSq()>1e-8?o.normalize():t.clone();n.v.addScaledVector(a,Math.min(55*s*r,Math.max(0,13*r-n.v.dot(a))))}else{let l=t.clone().multiplyScalar(Math.max(1.06,n.r*3.75)).sub(o).multiplyScalar(95*r*r).addScaledVector(n.v,-18*r);l.y+=10.6,n.v.addScaledVector(l.clampLength(0,85*r*r),s).clampLength(0,11*r)}return!0}function Xh(n){let e=new Ct;n.add(e),e.visible=!1;let t=26,i=6,s=[],r=new Lt(new Float32Array((t+1)*i*3),3),o=new Lt(new Float32Array(r.count*2),2);r.setUsage(ah);for(let M=0;M<=t;M++)for(let _=0;_<i;_++){let w=M*i+_,I=M*i+(_+1)%i;o.setXY(w,M/t,.6+.4*Math.cos(_/i*2*Math.PI)),M<t&&s.push(w,I,w+i,I,I+i,w+i)}let a=new Nt;a.setIndex(s),a.setAttribute("position",r),a.setAttribute("uv",o);let l=new Ye,c={tint:{value:l},phase:{value:0},amount:{value:0},span:{value:0}},h=new Ne(a,new bt({uniforms:c,side:pn,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform vec3 tint;uniform float phase,amount,span;
      void main(){
        float t=p.x*span;
        float stripe=.5+.5*sin(t*45.);
        float pulse=pow(.5+.5*cos(t*5.+phase),6.);
        vec3 sheath=vec3(.011,.032,.044)+tint*(.26+.42*p.y+.18*stripe+.44*amount);
        gl_FragColor=vec4(mix(sheath,vec3(1.),pulse*.94),1.);
        #include <colorspace_fragment>
      }`}));h.frustumCulled=!1;let u=new Ne(new Qo(1,.075,5,24),new qt({color:4259794})),f=new Ne(new jo(.5),new qt({color:15532023}));u.add(f),e.add(h,u);let d=ue(),m=ue(),x=ue(),g=ue(),p=ue(),y=ue(),S=ue(),v=ue(),T=ue(),A=ue(0,0,1);function b(M,_,w,I,D,U){if(e.visible=!!M?.active,!e.visible)return;D&&U?(U.muzzle.getWorldPosition(d).project(U.camera),d.z=0,d.unproject(D).sub(D.position).normalize().multiplyScalar(Ze(_*.47,.006,.54)).add(D.position)):I.muzzle.getWorldPosition(d),T.copy(M.normal),M.target!=null&&T.subVectors(d,M.point).normalize(),m.copy(M.point).addScaledVector(T,M.target!=null?.19:.014);let F=m.distanceTo(d);if(F<.02){e.visible=!1;return}let B=M.polarity<0?0:Math.min(2.3,.58*Math.sqrt(2*F*M.slack+M.slack**2)+Math.min(.22,F*.034)*(1-M.tension)),q=Ze(_,.06,1.26),k=.009*q+.002;l.setHex(M.polarity>0?3210455:16729725),u.material.color.copy(l),u.position.copy(m),u.quaternion.setFromUnitVectors(A,T),u.scale.setScalar(Math.min(.18,Math.max(.038,F*.019))*(1+.12*Math.sin(w*16))*Math.sqrt(q)),c.amount.value=M.tension,c.phase.value=w*16*M.polarity,c.span.value=F,x.subVectors(m,d),g.crossVectors(x,Bl),g.lengthSq()<1e-5?g.set(1,0,0):g.normalize();for(let j=0;j<=t;j++){let le=j/t;y.lerpVectors(d,m,le),y.y=Math.max(k,y.y-4*le*(1-le)*B),S.copy(x),S.y-=4*(1-2*le)*B,p.crossVectors(S,g).normalize();for(let ce=0;ce<i;ce++){let Te=ce*2*Math.PI/i;v.copy(y).addScaledVector(g,k*Math.cos(Te)).addScaledVector(p,k*Math.sin(Te)),r.setXYZ(j*i+ce,v.x,v.y,v.z)}}r.needsUpdate=!0}function E(){n.remove(e);for(let M of[u,h,f])M.material.dispose(),M.geometry.dispose()}return{group:e,update:b,dispose:E}}var qh=new Map;function Im(n){if(qh.has(n))return qh.get(n);let e=1403,t=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296-.5,i=128,s=new Uint8Array(i*i*4),r=s.slice(),o=Array.from({length:i},t);for(let c=0;c<i;c++)for(let h=0;h<i;h++){let u=4*(c*i+h),f=t(),d=o[c],m=n?.64*d+.36*f:f;s.fill(Math.round(127+m*102),u,u+3),s[u+3]=255,r.fill(Math.round(247+m*14),u,u+3),r[u+3]=255}function a(c){let h=new Hn(c,i,i,an);return h.magFilter=Kt,h.minFilter=Tn,h.wrapS=h.wrapT=ii,h.generateMipmaps=!0,h.repeat.set(n?1.9:2.35,n?3.6:2.35),h.anisotropy=2,h.needsUpdate=!0,h}let l={bump:a(s),map:a(r)};return qh.set(n,l),l}var Pm=()=>Im(!1).bump,Cm=new WeakSet,Rm=new WeakSet;function Ol(n){if(n.userData.componentAO||Cm.has(n))return;Cm.add(n);let e=n.attributes.position,t=n.attributes.normal;if(!t||!e||!e.count)return;let i=n.attributes.color||new Lt(new Float32Array(e.count*3).fill(1),3),s=n.index?.count??e.count,r=x=>n.index?n.index.getX(x):x,o=new O,a=o.clone(),l=o.clone(),c=o.clone(),h=o.clone(),u=[];n.computeBoundingSphere();let f=n.boundingSphere.radius*.42,d=f*f,m=3*Math.max(1,Math.ceil(s/3/280));for(let x=0;x<s;x+=m){o.fromBufferAttribute(e,r(x)),a.fromBufferAttribute(e,r(x+1)),l.fromBufferAttribute(e,r(x+2)),h.copy(o).add(a).add(l).multiplyScalar(1/3),c.crossVectors(a.sub(o),l.sub(o));let g=c.length()*m/6;g<1e-10||(c.normalize(),u.push(h.x,h.y,h.z,c.x,c.y,c.z,g/Math.PI))}for(let x=0;x<e.count;x++){o.fromBufferAttribute(e,x),c.fromBufferAttribute(t,x);let g=0;for(let y=0;y<u.length;y+=7){let S=u[y]-o.x,v=u[y+1]-o.y,T=u[y+2]-o.z,A=S*S+v*v+T*T;if(A>d||A<1e-10)continue;let b=c.x*S+c.y*v+c.z*T;if(b<=0)continue;let E=-u[y+3]*S-u[y+4]*v-u[y+5]*T;E<=0||(g+=(1-A/d)*(b*E/A)*(u[y+6]/(u[y+6]+A)))}let p=.64+.36*Math.exp(-1.45*g);i.setXYZ(x,p*i.getX(x),p*i.getY(x),p*i.getZ(x))}n.setAttribute("color",i),i.needsUpdate=!0}function zl(n){n.traverse(e=>{let t=e.material,i=e.geometry;if(!e.isMesh||!(t.isMeshStandardMaterial||t.isMeshLambertMaterial)||(Ol(i),Rm.has(t)))return;Rm.add(t);let s=Im((t.metalness||0)>.22);t.vertexColors=!0,i.attributes.uv&&(t.map??(t.map=s.map),t.bumpMap=s.bump,t.bumpScale=t.metalness>.22?.21:.135),t.needsUpdate=!0})}function G_(){let n=[],e=[],t=[],i=[];function s(a,l,c,h,u,f,d,m){return e.push(h,u,f),t.push(d,m),n.push(a,l,c)/3-1}function r(a,l,c,h){i.push(a,l,c,a,c,h)}function o(){let a=new Nt;return a.setAttribute("position",new at(n,3)),a.setAttribute("normal",new at(e,3)),a.setAttribute("uv",new at(t,2)),a.setIndex(i),a}return{vertex:s,quad:r,finish:o}}function ci(n,e,t,i=0){let s=Math.min(n,e,t);if(!i||i<=.017&&s<=.048){let y=new wn(n,e,t),{uv:S}=y.attributes;for(let v=0;v<24;v++)S.setXY(v,S.getX(v)*(v<8?t:n),S.getY(v)*(v>=8&&v<16?t:e));return y}let r=(s===n?t:n)*.5,o=(s!==n&&s===e?t:e)*.5,a=s*.5,l=Math.min(a*.91,i),{vertex:c,quad:h,finish:u}=G_(),f=l>.047?2:1,d=[];for(let y=0;y<4;y++){let S=y===1||y===2?-1:1,v=y>=2?-1:1;for(let T=0;T<=f;T++){let A=(y+T/f)*Math.PI/2;d.push([S*(r-l),v*(o-l),Math.cos(A),Math.sin(A)])}}let m=d.length,x=[],g=[0];for(let y=0;y<m;y++){let[S,v,T,A]=d[y],[b,E,M,_]=d[(y+1)%m];g.push(g[y]+Math.hypot(b-S+l*(M-T),E-v+l*(_-A)))}for(let[y,S,v]of[[-a,.36*l,-1],[-a+l,l,0],[a-l,l,0],[a,.36*l,1]]){let T=[];for(let A=0;A<=m;A++){let[b,E,M,_]=d[A%m],w=b+S*M,I=E+S*_;if(T.push(c(w,I,y,v?0:M,v?0:_,v,g[A],y+a)),x.length&&A){let D=x[x.length-1];h(D[A-1],D[A],T[A],T[A-1])}}x.push(T)}for(let y of[-1,1]){let S=c(0,0,a*y,0,0,y,r,o),v=d.map(([T,A,b,E])=>{let M=T+.36*l*b,_=A+.36*l*E;return c(M,_,a*y,0,0,y,r+M,o+_)});for(let T=0;T<m;T+=2){let A=v[T],b=v[T+1],E=v[(T+2)%m];y>0?h(S,A,b,E):h(S,E,b,A)}}let p=u();return s===n?p.rotateY(Math.PI/2):s===e&&p.rotateX(-Math.PI/2),p}function li(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Nt,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Lm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let m=Lm(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Lm(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Lt(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Dm=40,Um=.26,Yh=.52;function Fm(n){return{size:1-(1-It.clamp(n/Um,0,1))**3,burst:(n-Um)/Yh}}function kl(n,e){let t=new Nt,i=[];for(let a=0;a<Dm;a++){let l=a%4,c=2*((Math.floor(a/4)+.14+.7*(a*.34629%1))/(Dm/4))-1;for(let h of[0,1])i.push(l,c,h)}t.setAttribute("position",new at(i,3));let s={age:{value:1},tint:{value:new Ye(e)},span:{value:n}},r=new bt({transparent:!0,depthWrite:!1,uniforms:s,vertexShader:`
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
    }`}),o=new Zo(t,r);return o.frustumCulled=!1,o.renderOrder=4,o.visible=!1,o.userData.progress=a=>{o.visible=a>=0&&a<1,o.visible&&(s.age.value=a)},o}function Nm(n,e){let t=new en,i=new ot,s=new ut,r=new sn,o=new Ii,a=new et,l=new O,c=new Bt(2.94,2.94),h={value:null},u={value:i},f={value:s},d=e.map(x=>{let g={screen:h,pixel:u,windowRect:f,age:{value:0},tint:x.uniforms.color},p=new Ne(c,new bt({uniforms:g,transparent:!0,side:pn,depthWrite:!1,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-8,vertexShader:`varying vec2 p;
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
        }`}));return p.visible=!1,t.add(p),p});function m(x){if(!e.some(y=>y.root.visible&&y.burst>=0&&y.burst<1))return;o.setFromProjectionMatrix(a.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse));let g=!1;if(e.forEach((y,S)=>{let{root:v,size:T,burst:A}=y,b=d[S];b.visible=!1,!(!v.visible||A<0||A>=1)&&o.intersectsBox(r.setFromCenterAndSize(v.position,l.setScalar(T*3)))&&(l.set(0,0,1).applyQuaternion(v.quaternion),!(y.plane.material.side===Vn&&l.dot(x.position)<l.dot(v.position))&&(b.position.copy(v.position).addScaledVector(l,.001),b.quaternion.copy(v.quaternion),b.scale.setScalar(T),b.material.uniforms.age.value=A,b.visible=g=!0))}),!g)return;n.getDrawingBufferSize(i),n.getCurrentViewport(s);let p=h.value;if(!p||p.image.width!==i.x||p.image.height!==i.y){p?.dispose();let y=new Jo(i.x,i.y);y.minFilter=y.magFilter=Kt,h.value=y}n.copyFramebufferToTexture(h.value),n.render(t,x)}return m}var W_=[16777215,1191320],Rs=[2490306,12998911],Zh=new WeakMap,Bm=`
varying vec2 v;
varying vec4 projected;
void main(){
  v=uv;
  projected=projectionMatrix*modelViewMatrix*vec4(position,1.);
  gl_Position=projected;
}`,X_=`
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
}`;function Jh(n,e,t=!1,{bot:i=!1}={}){let s=new Ct;s.name=i?"Rival portals":"Player portals",n.add(s),Zh.has(n)||Zh.set(n,[]);let r=Zh.get(n);r.push(s);let o=[0,1].map(I=>{let D=new Ye(i?Rs[I]:W_[I]),U=i?I?16495359:11272156:I?2510550:16777215,F=new Ct;s.add(F),F.visible=!1,F.position.set(900,900,900);let B=new Ln(1,1),q=new zt,k={through:{value:B.texture},time:{value:0},color:{value:D},side:{value:I?1:-1},player:{value:i?0:1},core:{value:new Ye(U)},flash:{value:0},linked:{value:0}},j=is*2.9,le=new Ne(new Bt(j,j),new bt({transparent:!0,uniforms:k,vertexShader:Bm,fragmentShader:X_,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-6}));le.renderOrder=2,F.add(le);let ce=new yi(i?Rs[I]:I?2640874:15989247,14,5.4,1.6);ce.position.copy(F.position),n.add(ce);let Te=kl(is,i?U:I?2706687:16777215);return Te.layers.set(2),F.add(Te),{root:F,light:ce,uniforms:k,lens:q,target:B,sparks:Te,plane:le,age:1,burst:1,size:is,radius:{value:is}}}),a=new Ne(new Bt(2.25,2.25),new bt({transparent:!0,depthWrite:!1,vertexShader:Bm,uniforms:{intensity:{value:0},outline:{value:new Ye(14875647)},rim:{value:new Ye}},fragmentShader:`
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
      }`}));a.renderOrder=4,a.visible=!1,s.add(a);function l(I,D,U){let{face:F,center:B}=I,q=D.findIndex(j=>j.placed!==!1&&(j.face===F||j.face.air&&F.air)&&B.distanceTo(j.center)<.016*St(j)&&Math.abs(St(j)-St(I))<.02);if(a.visible=!U&&q===-1,!a.visible)return;a.quaternion.copy(F.q),a.scale.setScalar(St(I)),a.position.copy(B).addScaledVector(F.n,Math.min(5e-4,St(I)*.001)),a.material.uniforms.intensity.value=F.id>=6?1:.78;let k=F===An;a.material.uniforms.outline.value.setHex(k?1524055:F.air?7536597:14940927),a.material.uniforms.rim.value.setHex(k?15990783:2571330)}function c(I){let D=o.every((U,F)=>I[F]&&I[F].placed!==!1);o.forEach(({root:U,light:F,uniforms:B},q)=>{let k=I[q];if(B.linked.value=D?1:0,U.visible=!!k&&k.placed!==!1,!U.visible){U.position.set(900,900,900),F.position.copy(U.position),h(o[q]);return}o[q].radius.value=o[q].size=St(k);let j=o[q].plane.material,le=k.face.air?pn:Vn;j.side!==le&&(j.side=le,j.forceSinglePass=!0,j.needsUpdate=!0),U.position.copy(k.center),U.quaternion.copy(k.face.q),F.position.copy(k.center).addScaledVector(k.face.n,1.17)})}function h(I){I.age=I.burst=1,I.sparks.visible=!1,I.uniforms.flash.value=0}function u(){o.forEach(h)}function f(I,D=!1){D&&(o[I].age=0,o[I].burst=-1,o[I].sparks.visible=!1),o[I].uniforms.flash.value=1}function d(I,D){for(let U of o){let{root:F,uniforms:B,light:q,sparks:k}=U;if(!F.visible)continue;B.time.value=I,B.flash.value=Math.max(0,B.flash.value-D*5.25),U.age=Math.min(1,U.age+D);let{size:j,burst:le}=Fm(U.age);U.burst=le,F.scale.setScalar(j*U.size/is),q.intensity=(13+B.flash.value*14)*U.size/is,k.userData.progress(le)}}let m=t||i?2:3,x=Array.from({length:m-1},()=>({target:new Ln(1,1),lens:new zt})),g=new Ii,p=new et,y=new xn,S=new ni,v=new ut,T=new ut,A=new ot;function b(I,D){return!D.face.air&&D.face.n.dot(I.position)<D.face.n.dot(D.center)?!1:(p.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),g.setFromProjectionMatrix(p),g.intersectsSphere(y.set(D.center,St(D)*1.48)))}function E(I,D,U,F,B){let q=F.face.air&&F.face.n.dot(D.position)<F.face.n.dot(F.center),k=ir(F,B,q);I.position.copy(k.point(D.position)),I.quaternion.copy(k.rotation).multiply(D.quaternion),I.updateMatrixWorld(),I.projectionMatrix.copy(U.projectionMatrix);let j=I.projectionMatrix.elements;S.setFromNormalAndCoplanarPoint(B.face.n,B.center),S.constant-=Math.min(.0015,St(B)*.001),S.applyMatrix4(I.matrixWorldInverse);let le=S.normal;v.set(le.x,le.y,le.z,Math.min(-1e-4,S.constant)),T.set(Math.sign(le.x),Math.sign(le.y),1,1).applyMatrix4(U.projectionMatrixInverse),T.w=1/Math.max(U.far,I.position.length()+40);let ce=v.dot(T);return ce<1e-6?!1:(v.multiplyScalar(2/ce),j[2]=v.x,j[6]=v.y,j[10]=v.z+1,j[14]=v.w,I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),!0)}let M=new ut;function _(I,D,U){let F=1,B=-1,q=1,k=-1,{right:j,up:le}=U.face;p.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse);let ce=St(U)*1.06;I.scissorTest=!1;for(let ee of[-ce,ce])for(let pe of[-ce,ce]){if(M.copy(U.center).setW(1),M.x+=ee*j.x+pe*le.x,M.y+=ee*j.y+pe*le.y,M.z+=ee*j.z+pe*le.z,M.applyMatrix4(p),M.w<=.001)return;let oe=.5+.5*M.x/M.w,he=.5+.5*M.y/M.w;F=Math.min(F,oe),B=Math.max(B,oe),q=Math.min(q,he),k=Math.max(k,he)}let Te=I.width,se=I.height,Q=Math.max(0,Math.floor((F-.02)*Te)-2),Y=Math.max(0,Math.floor((q-.02)*se)-2),H=Math.min(Te,Math.ceil((B+.02)*Te)+2)-Q,W=Math.min(se,Math.ceil((k+.02)*se)+2)-Y;H>0&&W>0&&(I.scissor.set(Q,Y,H,W),I.scissorTest=!0)}function w(I,D,U=!1,F=0){if(!o[0].uniforms.linked.value)return;let B=a.visible;a.visible=!1;let q=r.filter(ce=>ce!==s&&ce.visible);for(let ce of q)ce.visible=!1;let k=e.getRenderTarget();F?A.set(F,F):e.getDrawingBufferSize(A),U&&(A.x>=A.y?A.x*=.5:A.y*=.5);let j=Math.min(1,Math.sqrt((t?34e4:92e4)/(A.x*A.y)));o.forEach(ce=>ce.root.visible=!1);function le(ce,Te,se){let Q=o[ce],Y=D[ce],H=D[1-ce],{target:W,lens:ee}=se?x[se-1]:Q;if(!b(Te,Y)||!E(ee,Te,I,Y,H))return null;let pe=j*(se===0?1:se===1?.53:.3);W.setSize(Math.max(2,Math.round(A.x*pe)),Math.max(2,Math.round(A.y*pe)));let oe=se+1<(U?2:m)?le(ce,ee,se+1):null;return Q.root.visible=!!oe,oe&&(Q.uniforms.through.value=oe),_(W,Te,Y),e.setRenderTarget(W),e.clear(),e.render(n,ee),Q.root.visible=!1,W.texture}try{for(let ce=0;ce<2;ce++)le(ce,I,0),o[ce].uniforms.through.value=o[ce].target.texture}finally{e.setRenderTarget(k),o.forEach(ce=>ce.root.visible=!0),a.visible=B;for(let ce of q)ce.visible=!0}}return{sync:c,update:d,render:w,pulse:f,parts:o,preview:l,reset:u}}var Ni=(n,e,t)=>new O(n,e,t),{clamp:Is}=It,Vl=1056829,q_=396833,Y_=1595058,ga=16186367,Gm={observer:{shell:ga,trim:Y_,joint:Vl,lens:9035007},polar:{shell:16317951,trim:1466823,joint:664915,lens:8055551},rival:{shell:9920996,trim:5711520,joint:2234689,lens:Rs[0]}},Z_=new rn({vertexColors:!0,metalness:.12,roughness:.5}),J_=new rn({vertexColors:!0,metalness:.31,roughness:.41}),Hl=n=>new qt({color:n}),Om=[16777215,2313168].map(Hl),zm=Rs.map(Hl),km=Hl(2239546),Bi=new Map;function Wm(n){let e=[];n((i,s,r,o,a,l,c,h=0)=>{let u=ci(a,l,c,h).translate(s,r,o);u.clearGroups();let f=new Ye(i),d=new Float32Array(u.attributes.position.count*3);for(let m=0;m<d.length;m+=3)f.toArray(d,m);u.setAttribute("color",new Lt(d,3)),e.push(u)});let t=li(e);return e.forEach(i=>i.dispose()),t}function Kh(n,e,t=!0){if(!Bi.has(n)){let i=Wm(e);t&&Ol(i),Bi.set(n,i)}return Bi.get(n)}function $_(n,e){let t=[],i=[];function s(o,a){let l=new kr;l.name=o;let c=t.push(l)-1;if(n.add(l),!Bi.has(e)){let h=Wm(a);Ol(h);let u=h.attributes.position.count,f=new Uint16Array(u*4),d=new Float32Array(u*4);for(let m=0;m<u*4;m+=4)f[m]=c,d[m]=1;h.setAttribute("skinIndex",new Lt(f,4)),h.setAttribute("skinWeight",new Lt(d,4)),i.push(h)}return l}function r(){if(!Bi.has(e)){let a=li(i);a.userData.componentAO=!0,Bi.set(e,a),i.forEach(l=>l.dispose())}let o=new Xo(Bi.get(e),Z_);return o.name="Suit \xB7 "+e,o.bind(new qo(t,t.map(()=>new et)),new et),o.boundingSphere=new xn(Ni(0,1,0),1.62),n.add(o),o.skeleton}return{joint:s,bind:r}}function K_(n,e,{shell:t,trim:i,joint:s}){return n("Chassis",r=>{r(s,0,.167,0,.364,.526,.276,.032),r(i,0,.01,0,.424,.175,.309,.033),r(t,0,.456,0,e?.524:.493,.417,.357,.046),r(i,0,.319,-.179,.346,.054,.012),r(s,0,.691,0,.238,.155,.226),r(s,0,.407,.238,.457,.458,.173,.032),r(i,0,.419,.326,.365,.337,.043),r(t,0,.438,.351,.202,.041,.013);for(let o of[-1,1])r(s,.182*o,.149,.245,.115,.118,.133)})}var $h=new Map;function j_(n,e,{shell:t,trim:i,lens:s}){let r=n("Helmet",a=>{a(t,0,.004,0,e?.484:.429,e?.345:.39,.373,.044),a(q_,0,-.002,-.116,e?.493:.442,.199,.186,.042),a(i,0,-.001,.183,.335,.069,.024)});$h.has(s)||$h.set(s,Hl(s));let o=new Ne(Kh(e?"optic":"visor",a=>{a(ga,0,0,-.211,e?.309:.273,.034,.01)},!1),$h.get(s));return o.name="Optics",r.add(o),r}var Q_=new qt({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Zs,toneMapped:!1});function eM(n,e){if(!Bi.has("exhaust")){let i=[.056,.036].map((s,r)=>{let o=r?.33:.64,a=new Xs(s,.003,o,6,2,!0).translate(0,-o/2,0),l=a.getAttribute("position"),c=[],h=new Ye(r?16777215:9435903),u=new Ye(r?5434879:1276159);for(let f=0;f<l.count;f++){let d=Is(-l.getY(f)/o,0,1),m=h.clone().lerp(u,Math.min(1,d*2.5));c.push(m.r,m.g,m.b,(r?1:.78)*(1-d))}return a.setAttribute("color",new at(c,4)),a});Bi.set("exhaust",li(i)),i.forEach(s=>s.dispose())}let t=new Ne(Bi.get("exhaust"),Q_);return t.name="Jet exhaust",t.position.set(e*.182,.091,.245),t.rotation.set(-.12,0,e*.14),t.visible=!1,n.add(t),t}function tM(n,e,t){let{shell:i,trim:s,joint:r}=Gm[t];function o(d,m){return Kh(e?t+" tool":(d?"magnet ":"portal ")+m,x=>{let[g,p,y,S]=e?[s,r,i,i]:ss[+d].skins[m].colors;if(x(Vl,0,-.008,0,.118,.149,.131),x(Vl,-.05,-.005,-.235,.159,.119,.141),x(g,0,.105,-.128,.203,.173,.437,.034),x(y,0,.108,-.274,.206,.176,.035),x(p,0,.107,-.345,.17,.14,.104),d)for(let v of[-1,1])x(Vl,v*.09,.103,-.48,.073,.154,.257,.022),x(S,v*.09,.103,-.567,.076,.156,.039);else{let v=e?.374:.236;x(r,0,.102,-.372-v/2,.157,.141,v,.022),x(S,0,.102,-.32-v,.176,.159,.039)}})}function a(d){return Kh(e?"rival muzzle":d?"induction lamps":"aperture lamps",m=>{if(d)for(let x of[-1,1])m(ga,x*.09,.102,-.612,.04,.101,.012);else m(ga,0,.102,e?-.75:-.612,.101,.089,.012),m(ga,0,.102,e?-.51:-.421,.163,.146,.044)},!1)}let l=new Ne(o(!1,0),J_),c=new Ne(a(!1),km);l.name="Projector",c.name="Muzzle light",l.add(c),n.add(l);let h=!1,u=0;function f(d,m,x,g){if(e){c.material=t==="polar"?Om[0]:zm[m?1:0];return}(h!==d||g!==u)&&(h=d,u=g,l.geometry=o(d,g),c.geometry=a(d)),c.material=h?zm[0]:x?Om[x===3?m?1:0:x-1]:km}return{gun:l,leds:c,select:f}}var Vm=Ni(0,-1,0);function Hm(n,e,t,i,{shell:s,trim:r,joint:o}){let a=n(t?"Upper arm":"Thigh",x=>{let g=t?.134:.171,p=t?.353:.472;x(o,0,-p*.5,0,g,p,g),t?(x(s,0,-.044,0,.219,.215,.239,.04),x(r,0,-.157,0,.186,.045,.194)):x(i?r:s,0,-.209,0,.197,.266,.211,.032)}),l=n(t?i?"Rival arm lower":"gauntlet":"Shin",x=>{let g=t?.119:.14,p=t?.345:.467;x(o,0,-p*.44,0,g,p*1.12,g),t?(x(i?r:s,0,-.148,0,.179,.219,.181,.031),x(o,0,-.314,0,.144,.123,.143,.025)):(x(s,0,-.19,-.018,.195,.348,.209,.035),x(r,0,-.312,-.02,.197,.045,.21))}),c=t?.348:.472,h=t?.345:.467,u=Ni(),f=Ni(),d=Ni();function m(x,g,p=0,y=0){u.subVectors(g,x);let S=Math.max(1e-4,u.length());u.divideScalar(S),t?f.set(e*(.59-.29*y),-1,.31+.63*y):f.set(e*(.066+.33*p+.23*y),-.62*y,-1),f.addScaledVector(u,-f.dot(u)).normalize();let v=(c*c-h*h+S*S)/(2*S),T=Math.sqrt(Math.max(0,c*c-v*v));a.position.copy(x),l.position.copy(x).addScaledVector(u,v).addScaledVector(f,T),a.quaternion.setFromUnitVectors(Vm,d.subVectors(l.position,x).normalize()),l.quaternion.setFromUnitVectors(Vm,d.subVectors(g,l.position).normalize())}return m}function nM(n,e,{shell:t,trim:i,joint:s}){return n(e?"Rival split boot":"boot",r=>{r(s,0,-.103,-.058,.22,.06,.346),r(e?i:t,0,-.019,-.064,.213,.131,.33,.03)})}function ar({bot:n=!1,polar:e=!1}={}){let t=new Ct;t.name=n?"Rival automaton":"Field observer";let i=n?e?"polar":"rival":"observer",s=Gm[i],r=$_(t,i),o=K_(r.joint,n,s),a=j_(r.joint,n,s),{gun:l,select:c}=tM(t,n,i),h=new Xt;h.position.set(0,.102,n?-.751:-.613),l.add(h);let u=[-1,1].map(v=>({sign:v,arm:Hm(r.joint,v,!0,n,s),leg:Hm(r.joint,v,!1,n,s),shoulder:Ni(),handle:v===1?Ni(.033,-.008,.019):Ni(-.088,-.006,-.235),foot:nM(r.joint,n,s),jet:eM(o,v)})),f=r.bind(),d=Ni(),m=Ni(),x=0,g=0,p=0,y=0;function S(v,{eye:T,yaw:A=0,pitch:b=0,body:E=1,speed:M=0,vertical:_=0,grounded:w=!0,time:I=0,side:D=0,crouch:U=0,thrust:F=0,graviton:B=!1,gait:q=null,mask:k=0,drive:j=0,skin:le=0}){let ce=Ll(U);t.position.copy(T),t.position.y-=E*ce,t.rotation.y=A,t.scale.setScalar(E);let Te=Is(M/Math.max(.35,E),0,6.5),se=1-Math.exp(-v*18);g+=((w?Is(Te/3.3,0,1):0)-g)*se,p+=((w?0:1)-p)*se,y+=(Is(j,0,1)*(1-U)-y)*(1-Math.exp(-v*(j>y?13:9))),y<1e-4&&(y=0),x+=v*(5+Te*1.3),q&&(x=q.phase,g=q.stride);let Q=Math.sin(x)*g,Y=Math.cos(x*2)*g,H=Is(-_*.15,0,1)*p,W=.053*g-.028*Y+.016*p,ee=Is(b*.115,-.16,.13)-.054*g-.37*U-.056*F-.51*y,pe=1.05-.666*U-W*(1-.55*U)+.12*y,oe=.21*U+.32*y;o.position.set(.025*Q,pe,oe),o.rotation.set(ee,.1*Q-.085*y,-.028*Q-.07*y),a.position.set(.013*Q,ce-W*.35+.004*Math.sin(I*2.8),oe-.023+.65*ee),a.rotation.set(Is(b*.78+(q?.lookUp||0),-1.04,.94),q?.lookSide||0,-.02*Q);let he=Is(b*(.91-.22*y),-1.26,1.29)-.07*H-.08*y;l.rotation.set(he,.16,-.045-.07*H,"YXZ"),l.position.set(.142+.025*Q,ce-.413-W+.198*Math.sin(he),-.313+.17*ee),l.position.x-=.029*y,l.position.y-=.032*y,l.rotation.z-=.115*y,c(!!B,D,k,le);for(let{sign:Ie,shoulder:N,handle:Ke}of u)N.set(Ie*.303,.542,0).applyQuaternion(o.quaternion).add(o.position),m.copy(N).sub(d.copy(Ke).applyQuaternion(l.quaternion)),l.position.sub(m).clampLength(0,.686).add(m);for(let{sign:Ie,arm:N,leg:Ke,foot:Ae,jet:Pe,shoulder:Le,handle:xt}of u){if(Pe.visible=F>.005,Pe.visible){Pe.rotation.x=-.12-.34*y;let P=Math.sqrt(F);Pe.scale.set(P,F*(1+.062*Math.sin(44*I+Ie)),P)}d.copy(xt).applyQuaternion(l.quaternion).add(l.position),N(Le,d,0,y);let we=-Ie*Math.cos(x),je=Math.max(0,we)*g,wt=p*(Ie===1?.074:.183)*(1-.5*F),$=Ie*(.045+.263*Q+.114*p)*(1-.62*U)+.157*U+.09*F;if(Ae.position.set(Ie*(.147+.075*p+.046*U),.133+(.147*je+wt)*(1-.62*U),$),Ae.rotation.set(-.34*je-.3*H-.24*F,-Ie*(.1+.17*U),-.046*p*Ie),q){let P=q.feet[Ie===1?1:0];Ae.position.copy(P.p),Ae.rotation.set(P.roll,P.yaw,0)}if(m.set(.025*Q+Ie*.127,pe,oe),y>0){let P=.035*Math.sin(x*.74)*Ie,C=Ae.position;C.x+=(Ie*.217-C.x)*y,C.y+=(.547-.029*Ie+P-C.y)*y,C.z+=(oe+.565+.133*Ie+P-C.z)*y,C.sub(m).clampLength(.02,.934).add(m),Ae.rotation.x-=y*(.52+.13*Ie)}Ke(m,Ae.position,U,y)}}return{root:t,update:S,muzzle:h,dispose:()=>f.dispose()}}function iM(n){return{face:n.face.id,center:n.center.toArray(),size:St(n),placed:!!n.placed,normal:n.face.air?n.face.n.toArray():void 0}}function Gl(n){let e=ue().fromArray(n.center),t=n.face===12?Xn:[...Zt,An,...eo][n.face];if(n.face===11){let i=ue().fromArray(n.normal).normalize(),s=ue(i.z,0,-i.x).normalize();s.lengthSq()||s.set(1,0,0);let r=i.clone().cross(s),o=new gn().setFromRotationMatrix(new et().makeBasis(s,r,i));t={id:11,air:!0,extra:!0,n:i,right:s,up:r,q:o,p:e.clone()}}return{face:t,center:e,size:n.size,placed:n.placed}}var Xm=n=>Math.atan2(Math.sin(n),Math.cos(n));function qm({onStatus:n,onGates:e,onImpulse:t}){if(location.hash!=="#coop"||location.protocol!=="http:")return null;let i=new Map,s=new Map,r=new EventSource("/events"),o=null,a,l=0,c=0,h=0,u=1,f=null,d=!1,m=ue(),x=ue(),g=null,p=()=>n("\u0412 \u0441\u0435\u0442\u0438 \xB7 "+(s.size+1)+"/4");n("\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u2026");function y(b,E){if(!E){s.set(b,null);return}let M={crouch:0,thrust:0,drive:0,skin:0,mask:0,...E,eye:ue().fromArray(E.eye)},_=E.cable;M.cable=_?.active?{..._,point:ue().fromArray(_.point),normal:ue().fromArray(_.normal)}:null,s.set(b,M);let w=i.get(b);(!w||w.body!==E.body||w.eye.distanceToSquared(M.eye)>4)&&i.set(b,{...M,eye:M.eye.clone()})}r.onmessage=b=>{let E=JSON.parse(b.data);if(E.full){r.close(),n("\u041B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u044F \u0437\u0430\u043F\u043E\u043B\u043D\u0435\u043D\u0430");return}if(E.token){a=E.id,o=E.token,l=E.version,g=null,m.setScalar(0),i.clear(),s.clear();for(let M of E.roster)y(M.id,M.pose);E.gates&&(f=null,e(E.gates.map(Gl))),p();return}E.joined&&(y(E.joined,null),p()),E.left&&(g===E.left&&(g=null,m.setScalar(0)),i.delete(E.left),s.delete(E.left),p()),E.impulse&&t?.(ue().fromArray(E.impulse)),E.pose&&y(E.id,E.pose),E.gates&&(E.version>l||E.conflict===h)&&(l=E.version,E.writer!==a&&(f=null,e(E.gates.map(Gl))))},r.onerror=()=>{o=g=null,m.setScalar(0),i.clear(),s.clear(),n("\u0421\u0432\u044F\u0437\u044C \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u0430")},window.addEventListener("pagehide",()=>r.close(),{once:!0});function S(b,E){!o||!i.has(b)||!Number.isFinite(E.lengthSq())||(g!==b&&m.setScalar(0),g=b,m.add(E))}async function v(b){if(!o||d)return;d=!0;let E=f;f=null;let M={token:o,seq:++c,version:l,pose:b,gates:E};if(b&&g!=null){let _=b.cable;if(_?.target===g){x.fromArray(_.point).sub(ue().fromArray(b.eye)).normalize().multiplyScalar(-_.polarity);let w=Math.min(4,m.dot(x));w>1e-4&&(M.impulse={target:g,delta:x.multiplyScalar(w).toArray()})}g=null,m.setScalar(0)}E&&(h=c);try{!(await fetch("/input",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(M)})).ok&&M.token===o&&n("\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0442\u0438")}catch{M.token===o&&n("\u0421\u0432\u044F\u0437\u044C \u043F\u0440\u0435\u0440\u0432\u0430\u043D\u0430")}finally{d=!1}}function T(b,E){let M=1-Math.exp(-b*24);for(let[W,ee]of i){let pe=s.get(W);ee.eye.lerp(pe.eye,M),ee.yaw+=Xm(pe.yaw-ee.yaw)*M,ee.pitch+=(pe.pitch-ee.pitch)*M,ee.speed+=(pe.speed-ee.speed)*M,ee.crouch+=(pe.crouch-ee.crouch)*M,ee.thrust+=(pe.thrust-ee.thrust)*M,ee.drive+=(pe.drive-ee.drive)*M,ee.skin=pe.skin,ee.mask=pe.mask,ee.grounded=pe.grounded,ee.vertical=pe.vertical,ee.side=pe.side,ee.time=pe.time,ee.graviton=!!pe.graviton;let oe=pe.cable;oe?!ee.cable||ee.cable.target!==oe.target||ee.cable.polarity!==oe.polarity||ee.cable.point.distanceToSquared(oe.point)>4?ee.cable={...oe,point:oe.point.clone(),normal:oe.normal.clone()}:(ee.cable.point.lerp(oe.point,M),ee.cable.normal.copy(oe.normal),ee.cable.tension+=(oe.tension-ee.cable.tension)*M,ee.cable.slack+=(oe.slack-ee.cable.slack)*M):ee.cable=null}if(u+=b,!o||d||!f&&u<1/20)return;u=0;let{eye:_,yaw:w,pitch:I,body:D,speed:U,vertical:F,grounded:B,time:q,side:k,crouch:j,thrust:le,drive:ce,mask:Te,skin:se,graviton:Q,cable:Y}=E,H=Q&&Y?.active?{active:!0,point:Y.point.toArray(),normal:Y.normal.toArray(),polarity:Y.polarity,tension:Y.tension,slack:Y.slack,target:Y.target??null}:null;v({eye:_.toArray(),yaw:Xm(w),pitch:I,body:D,speed:U,vertical:F,grounded:B,time:q,side:k,crouch:j,thrust:le,drive:ce,mask:Te,skin:se,graviton:!!Q,cable:H})}function A(b){f=b.map(iM),v()}return{update:T,sendGates:A,peers:i,impulse:S}}var xa=ue(),jh=ue(),va=ue();function Qh(n,e,t,i){xa.copy(e.p).applyMatrix4(n.matrixWorldInverse);let s=n.near,r=n.projectionMatrix,o=1/0,a=-1/0,l=1/0,c=-1/0,h=!!ws(n.position,e.p,0);for(let x of[-1,1])for(let g of[-1,1])for(let p of[-1,1]){if(jh.set(x,g,p).multiplyScalar(e.r).add(e.p),h&&!ws(n.position,jh,0)&&(h=!1),va.copy(jh).applyMatrix4(n.matrixWorldInverse),va.z>=-s)continue;va.applyMatrix4(r);let y=(1+va.x)*t/2,S=(1-va.y)*i/2;o=Math.min(o,y),a=Math.max(a,y),l=Math.min(l,S),c=Math.max(c,S)}if(!h&&o<t&&a>0&&l<i&&c>0)return{edge:!1,left:o,right:a,top:l,bottom:c};let u=xa.x,f=-xa.y;xa.z>0&&(u=(u<0?-1:1)*Math.hypot(u,xa.z),f*=.6),Math.abs(u)+Math.abs(f)<1e-6&&(f=1);let d=Ze(Math.min(t,i)*.054,23,48),m=Math.min((t/2-d)/Math.max(1e-6,Math.abs(u)),(i/2-d)/Math.max(1e-6,Math.abs(f)));return{edge:!0,x:t/2+u*m,y:i/2+f*m,angle:Math.atan2(f,u)}}function Ym(n){let e={radius:{value:0},width:{value:0},power:{value:0}},t=new bt({transparent:!0,depthWrite:!1,side:on,uniforms:e,vertexShader:`varying vec3 offset,ray;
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
      }`}),i=new Ne(new wn(2,2,2),t);return i.name="Pickup outline",i.visible=!1,i.renderOrder=5,n.add(i),{mesh:i,show(s,r,o,a){if(i.visible=a>0,!i.visible)return;let l=Math.max(.05,s.p.distanceTo(r.position)-s.r),c=Ze(l*2*16/(r.projectionMatrix.elements[5]*o),.002,s.r*.63);e.radius.value=s.r,e.power.value=a,e.width.value=c,i.position.copy(s.p),i.scale.setScalar(s.r+c*1.1)}}}function ef(n,e){let t=document.createElement("button");t.type="button",t.hidden=!0,t.className="pickup-hand",t.tabIndex=-1,t.setAttribute("aria-label","\u0412\u0437\u044F\u0442\u044C \u043A\u0443\u0431"),t.innerHTML=`<svg viewBox="0 0 48 48" aria-hidden="true">
    <g fill="#fcf6e5" stroke="#102030" stroke-width="1.3" stroke-linejoin="round">
      <path fill="#ffb64c" d="M13 39h24v6H13z"/>
      <path d="M11 18h27v14l-5 7H17l-9-7-5-10 4-3 6 7z"/>
      <path d="M11 17V8l2-2h3l2 2v9zm8 0V4l2-2h3l2 2v13zm8 0V6l2-2h3l2 2v11zm8 3V11l2-2h3l2 2v11l-4 9v-9z"/>
      <path fill="#1c3042" d="M17 24l3-3h10l3 3v7l-3 3H20l-3-3z"/>
      <path stroke-width="2" d="M11 12h7m1-3h7m1 2h7m1 4h7M9 25l-4 3"/>
      <path fill="#ffbd55" stroke="none" d="M22 25h6v6h-6z"/>
    </g></svg><b></b>`,t.onclick=r=>{r.stopPropagation(),e()};let i=document.createElement("div");i.hidden=!0,i.className="cargo-edge",i.setAttribute("aria-label","\u041D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043A \u043A\u0443\u0431\u0443"),i.innerHTML='<svg viewBox="0 0 32 32"><path d="M5 10 16 4l11 6v12l-11 6-11-6z" fill="#142031" stroke="#ffbf50" stroke-width="2.2"/><path d="m5 10 11 6 11-6M16 16v12" fill="none" stroke="#ffbf50" stroke-width="2.2"/></svg><i></i>';let s=t.querySelector("b");return n.append(t,i),{update(r,o,a,l,c,h,u){if(t.hidden=!l||!r||r.edge,i.hidden=!r?.edge,n.classList.toggle("has-cargo",h),n.classList.toggle("can-grab",!t.hidden),!t.hidden){s.textContent!==c&&(s.textContent=c);let f=Ze(r.right+13,o*.5+31,o-(c==="\u0412\u0437\u044F\u0442\u044C"?54:86)),d=Ze((r.top+r.bottom)*.5,Math.max(32,a/2-58),Math.min(a-32,a/2+58));u&&!u.edge&&u.left<f+82&&u.right>f&&u.top<d+24&&u.bottom>d-24&&(f=Ze(r.right-27,o/2+3,o-84),d=Ze(Math.min(r.top,u.top)-26,34,a/2-30)),t.style.left=f+"px",t.style.top=d+"px"}i.hidden||(i.style.left=r.x+"px",i.style.top=r.y+"px",i.style.setProperty("--turn",r.angle+"rad"))}}}function Zm(n,e,t,i=1){let s=n.p.distanceTo(e),r=t&&!!ws(n.p,e,n.r);return{start:n.p.clone(),time:0,duration:i*Ze(.245+s*.038,.25,.58),above:r}}function Jm(n,e,t,i,s){n.time=Math.min(n.duration,n.time+t);let r=n.time/n.duration,o=r*r*(3-2*r),a=n.start.clone().lerp(e,o),l=Math.sin(Math.PI*r);if(a.y+=l*.14,n.above){let c=Ze(r*5,0,1),h=Ze((1-r)*5,0,1);a.y+=Math.max(0,s+i+.09-a.y)*c*h}return a}var Wl=10267312,Xl=3029576,ro=1317410,ql=15918286,$m=12133917,Km=16760148,tf=new Map;function Yl(n,e,t){if(!tf.has(n)){let s=t.map(([r,o,a,l,c,h,u,f=0,d=0])=>{let m=ci(c,h,u,f).rotateZ(d).translate(o,a,l),x=new Ye(r),g=m.attributes.position.count,p=new Float32Array(3*g);for(let y=0;y<g;y++)x.toArray(p,y*3);return m.setAttribute("color",new Lt(p,3)),m});tf.set(n,li(s)),s.forEach(r=>r.dispose())}let i=new Ne(tf.get(n),sM);return e.add(i),i}var sM=new rn({vertexColors:!0,roughness:.44,metalness:.24});function jm(n,e){let t=new Ct;t.visible=!1,n.add(t),n.add(new vi(16252159,9866881,1.57));let i=new Wn(16773849,2.18);i.position.set(-.36,.92,.46),n.add(i);let s=Yl("palm",t,[[ro,0,-.25,-.05,.64,.49,.26,.07],[Xl,0,-.26,.06,.7,.34,.18,.05],[$m,0,-.31,.155,.61,.19,.07,.027],[Km,0,-.26,.198,.27,.025,.02],[Wl,0,-.48,.022,.56,.12,.27,.04],[ro,0,-.64,0,.54,.23,.23,.03],[$m,0,-1.15,.005,.79,1,.44,.08],[ql,0,-.79,.01,.8,.055,.45,.027]]),r=[];for(let a=0;a<4;a++){let l=Yl("base",s,[[ro,0,.125,0,.147,.335,.15,.026],[Wl,0,.008,.04,.145,.079,.12,.019],[ql,0,.145,.063,.152,.176,.091,.026],[Xl,0,.139,.104,.085,.04,.018],[Km,0,.139,.117,.054,.014,.013]]);l.position.set((a-1.5)*.173,-.094+.036*Math.sin(a*1.25),.057),l.scale.y=[.82,1,1.05,.9][a];let c=Yl("knuckle",l,[[Xl,0,.056,-.004,.15,.175,.154,.035],[ql,0,.117,.04,.145,.136,.114,.031],[ro,0,.21,-.015,.127,.093,.138,.025],[Wl,0,.2,.039,.121,.057,.053,.02]]);c.position.y=.267,r.push({finger:l,tip:c})}let o=Yl("thumb",s,[[ro,.11,.03,-.044,.277,.166,.16,.043,.27],[Wl,.137,.062,.006,.196,.134,.147,.034,.31],[Xl,.245,.183,-.064,.193,.263,.137,.034,-.22],[ql,.249,.21,-.012,.174,.206,.14,.036,-.22],[ro,.247,.346,-.06,.16,.107,.125,.021]]);return o.position.set(.26,-.21,-.024),function(l,c,h,u,f){if(t.visible=!!l&&!l.edge&&u>0&&!f,!t.visible)return;let d=It.clamp((l.right-l.left)*.58,.17*h,Math.min(.31*h,.42*c)),m=It.clamp((l.left+l.right)*.5,d*.33,c-d*.35),x=It.clamp(l.bottom+d*.04,h*.56,h+d*.09),g=2*Math.tan(It.degToRad(e.fov/2))/h,p=It.smootherstep(u,0,.8),y=It.smootherstep(u,.48,1),S=m<c/2?1:-1;t.scale.setScalar(g*d),t.scale.x*=S,t.position.set((m-c/2)*g,(h/2-x-(1-p)*h*.72)*g,-1),t.rotation.set(-.22-.28*(1-p),-.13*S,-.14*S),r.forEach(({finger:v,tip:T},A)=>{v.rotation.z=(1.5-A)*(.18-.13*y),v.rotation.x=-.11-.27*y,T.rotation.x=-.16-.96*y}),o.rotation.z=.2+.48*y}}var Zl=class extends en{constructor(){super();let e=new wn;e.deleteAttribute("uv");let t=new rn({side:on}),i=new rn,s=new yi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ne(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Yo(e,i,6),a=new Xt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Ne(e,oo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ne(e,oo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ne(e,oo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Ne(e,oo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Ne(e,oo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Ne(e,oo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function oo(n){return new qs({color:0,emissive:16777215,emissiveIntensity:n})}function rM(){let e=new Uint8Array(65536),t=3803;for(let s=0;s<e.length;s+=4){t=Math.imul(t,1664525)+1013904223>>>0;let r=234+(t>>>28);e[s]=e[s+1]=e[s+2]=r,e[s+3]=255}let i=new Hn(e,128,128,an);return i.magFilter=Kt,i.minFilter=Tn,i.wrapS=i.wrapT=ii,i.repeat.set(2,2),i.anisotropy=4,i.generateMipmaps=!0,i.needsUpdate=!0,new rn({map:i,color:10265509,metalness:.025,roughness:.78})}function Qm(){let n=new Ct;n.name="\u0420\u0430\u0431\u043E\u0447\u0438\u0439 \u0441\u0442\u043E\u043B";let e=rM();for(let{min:t,max:i,kind:s}of ri){let r=s==="slab"?e:e.clone();s==="base"&&r.color.setHex(8489353);let o=new Ne(ci(i.x-t.x,i.y-t.y,i.z-t.z,.012),r);o.position.addVectors(t,i).multiplyScalar(.5),o.castShadow=o.receiveShadow=!0,n.add(o)}return n}var nf=11767;function ui(){return nf=nf*16807%2147483647,nf/2147483647}function sf(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Ki(i);return s.colorSpace=mn,s.anisotropy=4,s}function oM(n,e,t,i,s,...r){let o=n.createLinearGradient(e,t,i,s);r.forEach(([a,l])=>o.addColorStop(a,l)),n.fillStyle=o}function aM(n,e,t,i){let s=n.getImageData(0,0,e,t),r=s.data;for(let o=0;o<r.length;o+=4){let a=(ui()-.5)*i;r[o]+=a,r[o+1]+=a,r[o+2]+=a}n.putImageData(s,0,0)}function e0(n,e,t,i=!1){let s=i?10:4,r=i?10:9,o=e/r,a=t/s;n.fillStyle=i?"#303b44":"#596467",n.fillRect(0,0,e,t);for(let l=0;l<s;l++)for(let c=0;c<r;c++){let h=c*o,u=l*a,f=Math.round((i?126:201)+ui()*(i?8:6));n.fillStyle=i?"rgb("+f+","+(f+9)+","+(f+15)+")":"rgb("+f+","+(f+3)+","+(f+2)+")",n.fillRect(h+1.1,u+1.1,o-2.2,a-2.2),n.fillStyle=i?"#ffffff70":"#ffffffbb",n.fillRect(h+2,u+2,o-4,1.5),n.fillRect(h+2,u+2,1,a-4),n.fillStyle="#12202a44",n.fillRect(h+2,u+a-3,o-3,1.4),n.fillRect(h+o-3,u+2,1,a-4),i||(oM(n,0,u,0,u+a,[0,"#ffffff07"],[.88,"#6e797900"],[1,"#4750510c"]),n.fillRect(h+2,u+2,o-4,a-4))}for(let l=0;l<850;l++){let c=6+ui()*105,h=ui()*e,u=ui()*t,f=n.createRadialGradient(h,u,0,h,u,c);f.addColorStop(0,ui()<.56?"#27313208":"#ffffff0b"),f.addColorStop(1,"#a0a0a000"),n.fillStyle=f,n.fillRect(h-c,u-c,2*c,2*c)}if(i){n.strokeStyle="#e9eeec99",n.lineWidth=3,n.strokeRect(e/2-240,t/2-240,480,480),n.strokeStyle="#ffffff70",n.lineWidth=4,n.strokeRect(102,102,e-204,t-204);for(let l=0;l<75;l++)n.strokeStyle="#20252710",n.lineWidth=ui()*2,n.beginPath(),n.arc(ui()*e,ui()*t,ui()*460,ui()*4,ui()*5),n.stroke()}aM(n,e,t,i?21:18)}var Jl=`
varying vec2 tex; varying vec3 pos;
void main(){
  tex=uv;
  pos=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,rf=`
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
`,cM=rf+`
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
}`,lM=rf+`
uniform vec3 item;
uniform float itemR;
void main(){
  vec3 a=texture2D(base,tex).rgb;
  float ao=smoothstep(0.,1.6,8.-max(abs(pos.x),abs(pos.z)));
  float shade=1.-.65*exp(-pow(length(item.xz-pos.xz)/max(.14,itemR*1.11),2.))*exp(-max(0.,item.y-itemR)*.88);
  float d=max(abs(pos.x),abs(pos.z));
  shade*=.42+.58*smoothstep(.95,2.08,d);
  float plinth=length(max(abs(pos.xz)-vec2(${sr}),vec2(0.)));
  shade*=.32+.68*smoothstep(0.,.33,plinth);
  vec3 col=a*(vec3(.645,.716,.81)+sunlight()*vec3(1.45,1.28,1.1)+gates()*1.5) * (.5+.5*ao)*relief(pos.xz,tex*10.);
  gl_FragColor=vec4(col*shade,1.);
  #include <colorspace_fragment>
}`;function t0(n,e,t,i){let s=new $r(e),r=new Zl;n.environment=s.fromScene(r,.032).texture,r.dispose(),s.dispose(),n.environmentIntensity=.48,n.background=new Ye(3293266);let o=new vi(16120831,8688556,1.96),a=new Wn(16773595,2.24);a.position.set(-4,8,4),n.add(a,o);let l={item:{value:ue()},itemR:{value:.36}},c={orange:{value:t[0].root.position},blue:{value:t[1].root.position},orangeSize:t[0].radius,blueSize:t[1].radius,mintGate:{value:i[0].root.position},violetGate:{value:i[1].root.position},mintSize:i[0].radius,violetSize:i[1].radius,reliefMap:{value:Pm()}},h=sf(2560,1152,e0),u=sf(2048,2048,(...w)=>e0(...w,!0)),f=new Ne(new Bt(16.4,16.4),new bt({uniforms:{...c,base:{value:u},...l},vertexShader:Jl,fragmentShader:lM}));f.rotation.x=-Math.PI/2,f.position.y=-6e-5,n.add(f);let d=2568760,m=4806237,x=new Map,g,p=new wn;function y(w,I,D,U,F,B,q,k=!0){let j=q+(k?0:16777216);x.has(j)||x.set(j,{set:[],material:k?new qs({color:q}):new qt({color:q})});let le=p.clone().scale(U,F,B).translate(w,I,D).applyMatrix4(g.matrixWorld);x.get(j).set.push(le)}function S(w,I,D,U,F,B){let q=new Ne(new Bt(U,F),B);return q.position.set(w,I,D),g.add(q),q}for(let w of Zt.slice(0,4)){g=new Ct,n.add(g),g.position.copy(w.p).addScaledVector(w.n,-.055),g.quaternion.copy(w.q),g.updateMatrixWorld();let I=new bt({uniforms:{...c,id:{value:w.id},base:{value:h}},vertexShader:Jl,fragmentShader:cM});if(S(0,3.6,0,16.12,7.2,I),w.id===1)for(let D of[-1,1])y(D*4.46,2.52,.011,.124,4.72,.018,d),y(D*4.46,2.52,.025,.063,4.64,.013,15924735,!1);y(0,7.083,.017,16.12,.233,.026,d),y(0,7.014,.035,15.85,.072,.009,15924479,!1),y(0,6.945,.017,16.12,.03,.026,m),y(-8.015,3.5,.023,.054,7,.048,m)}let v=new Ne(new Bt(16.22,16.22),new bt({uniforms:c,vertexShader:Jl,fragmentShader:rf+`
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
    }`}));v.rotation.x=Math.PI/2,v.position.y=7.218,n.add(v);let T=Qm();n.add(T);let A=new Ne(new Bt(3.18,3.18),new bt({vertexShader:Jl,uniforms:l,transparent:!0,depthWrite:!1,fragmentShader:`varying vec3 pos;uniform vec3 item;uniform float itemR;
    void main(){
      float h=item.y-itemR-pos.y;
      vec2 cubeDelta=abs(pos.xz-item.xz);
      float d=max(cubeDelta.x,cubeDelta.y)/max(.07,itemR+.17*abs(h));
      float shade=(.65*exp(-1.6*d*d)+.24*exp(-.35*d*d))*exp(-1.8*abs(h));
      gl_FragColor=vec4(.015,.025,.04,shade);
    }`}));A.position.y=.861,A.rotation.x=-Math.PI/2,T.add(A);for(let{set:w,material:I}of x.values()){let D=li(w);n.add(new Ne(D,I)),w.forEach(U=>U.dispose())}let b=new Ct;b.position.copy(Ui),n.add(b);let E=new qt({color:6881236});for(let[w,I]of[[1.05,.065],[.78,.028]])for(let D of[-1,1])for(let U of[!0,!1]){let F=new Ne(new Bt(U?I:w*2,U?w*2:I),E);F.rotation.x=-Math.PI/2,F.position.set(U?D*(w-I/2):0,.017,U?0:D*(w-I/2)),b.add(F)}let M=new Ne(new Bt(1.1,1.1),new qt({map:sf(256,256,w=>{w.strokeStyle="#65ffcf",w.lineWidth=21,w.beginPath(),w.moveTo(30,75),w.lineTo(128,165),w.lineTo(226,75),w.stroke()}),transparent:!0}));M.rotation.x=-Math.PI/2,M.position.y=.022,b.add(M);function _(w){l.item.value.copy(w.p),l.itemR.value=w.r}return{updateShadow:_,receiv:b,stage(w){b.visible=w===1||w===2}}}var lo=O,uo=Math.PI,_a=It.clamp,Oi=(n,e=.2)=>[new Ye(n),e],ao=Oi(4016208,.46),n0=Oi(11256005,.62),ya=Oi(1382691,.2),co=Oi(461582,.06),Ps=Oi(16777215,-1),Ls=new et;function Rt(n,e,t,i=0,s=0,r=0,o=Ls){return new et().makeRotationFromEuler(new Un(i,s,r,"ZXY")).setPosition(n,e,t).premultiply(o)}var of;function uM(){if(of)return of;let n=128,e=new Float32Array(n*n),t=new Uint8Array(n*n*4),i=17492,s=()=>(i=1664525*i+1013904223>>>0)/4294967296-.5;for(let o=0;o<n;o++){let a=s()*.44;for(let l=0;l<n;l++)e[o*n+l]=a+s()*.45}for(let o=0;o<n;o++)for(let a=0;a<n;a++){let l=o*n+a;t[l*4]=128+125*(e[o*n+(a+1)%n]-e[l]),t[l*4+1]=128+125*(e[(o+1)%n*n+a]-e[l]),t[l*4+2]=128+150*e[l],t[l*4+3]=255}let r=of=new Hn(t,n,n,an);return r.wrapS=r.wrapT=ii,r.magFilter=Kt,r.minFilter=Tn,r.generateMipmaps=!0,r.needsUpdate=!0,r}function hM(){let n=[],e=[],t=[],i=[],s=[],r=new lo,o=new lo,a=new lo;function l(m,x,g,p,[y,S]){let v=n.length/3;a.crossVectors(r.subVectors(x,m),o.subVectors(p,m)).normalize();for(let T of[m,x,g,p])n.push(T.x,T.y,T.z),e.push(a.x,a.y,a.z),t.push(y.r,y.g,y.b),i.push(S);s.push(v,v+1,v+2,v,v+2,v+3)}function c(m,x){if(m.length===4)l(...m,x);else{let[g,p,y,S,v,T,A,b]=m;l(g,p,y,b,x),l(b,y,S,A,x),l(A,S,v,T,x)}}function h(m,x,g,p=3){let y;for(let[S,v,T,A,b]of g){let M=(b?[[-v+b,T],[v-b,T],[v,T+b],[v,A-b],[v-b,A],[-v+b,A],[-v,A-b],[-v,T+b]]:[[-v,T],[v,T],[v,A],[-v,A]]).map(([_,w])=>new lo(_,w,S).applyMatrix4(m));if(y)for(let _=0;_<M.length;_++){let w=(_+1)%M.length;l(y[_],y[w],M[w],M[_],x)}else p&1&&c([...M].reverse(),x);y=M}p&2&&c(y,x)}function u(m,x,g,p,y,S=0,v=0){let T=g/2,A=p/2,b=y/2;if(!v){h(m,x,[[-b,T,-A,A,S],[b,T,-A,A,S]]);return}v=Math.min(v,T*.4,A*.4,b*.65),S=Math.min(Math.max(S,2*v),T*.9,A*.9),h(m,x,[[-b,T-v,-A+v,A-v,S-v],[-b+v,T,-A,A,S],[b-v,T,-A,A,S],[b,T-v,-A+v,A-v,S-v]])}function f(m,x,g,p){let y=(S,v)=>new lo(S*g*.5,v*p*.5,0).applyMatrix4(m);l(y(-1,-1),y(1,-1),y(1,1),y(-1,1),x)}function d(){let m=new Nt;return m.setAttribute("position",new at(n,3)),m.setAttribute("normal",new at(e,3)),m.setAttribute("color",new at(t,3)),m.setAttribute("finish",new at(i,1)),m.setIndex(s),m.computeBoundingSphere(),m}return{loft:h,block:u,face:f,geometry:d}}function fM(n,e,t){let{loft:i,block:s,face:r,geometry:o}=hM(),[a,l,c,h]=ss[Number(n)].skins[t].colors,u=Oi(a,n?.34:.39),f=Oi(l,.29),d=Oi(c,.65),m=u,x=u,g=f,p=d,y=Oi(h,.39),S=Oi(h,.27);i(Ls,ya,[[-1175,123,-114,91,24],[-1036,154,-138,117,26],[-930,169,-145,120,34],[-441,155,-148,34,23]]),i(Ls,u,[[-1099,153,-110,134,26],[-1085,168,-124,149,30],[-985,168,-124,149,30],[-803,168,-124,116,31],[-792,159,-115,109,28]]),i(Ls,f,[[-792,156,-118,82,25],[-779,164,-123,73,27],[-465,164,-123,73,27],[-437,147,-110,56,22]]),i(Ls,u,[[-758,164,-116,73,28],[-750,171,-125,80,30],[-521,171,-125,80,30],[-490,161,-120,65,26]]);for(let[A,b,E]of[[-1062,19,n?y:S],[-1037,6,d],[-772,8,d]]){let M=A<-800?150:74;i(Ls,E,[[A,169,-125,M,30],[A+b,169,-125,M,30]],0)}let v=(A,b,E)=>Rt(-A,b,E,0,-uo/2);s(v(169,4,-908),f,142,108,8,12,2);for(let A=0;A<5;A++){let b=-960+A*25;r(v(174,5,b),co,13,79),r(v(175,7,b+6),d,2.5,72)}s(v(170,5,-630),f,192,106,10,14,3);for(let A=0;A<4;A++){let b=-27+A*20;r(v(176,b,-633),co,160,11),r(v(177,b+5,-633),d,160,1.5)}s(Rt(0,80,-585),f,211,14,137,10,3);for(let A=0;A<5;A++){let b=-632+A*22;r(Rt(0,88,b,-uo/2),co,182,12),r(Rt(0,89,b+6,-uo/2),d,182,2)}if(n){s(Rt(0,10,-1170),ao,276,217,184,20,7),s(Rt(0,14,-1238),y,282,217,21,19),s(Rt(0,70,-1283),co,139,113,140,12,4),s(Rt(0,129,-1284),Ps,77,11,103,4);for(let A of[-1,1]){let b=A*106;s(Rt(b,43,-1474),m,83,181,518,11,4),s(Rt(b,142,-1487),n0,78,30,425,5),s(Rt(b,160,-1487),Ps,42,13,413,4),s(Rt(b,63,-1689),y,101,220,119,18,6),s(Rt(b,63,-1717),ya,108,224,58,17,6),s(Rt(b,63,-1650),Ps,106,223,16,16),s(Rt(b,55,-1285),ya,92,209,116,14,5),s(Rt(b,162,-1288),y,68,14,93,5);for(let E=0;E<3;E++)s(Rt(b,172,-1312+E*24),Ps,48,6,11);s(Rt(b-43,65,-1471),Ps,8,62,304);for(let E=0;E<4;E++)s(Rt(b-48,66,-1588+E*64),ao,12,98,31)}}else{s(Rt(0,8,-1394),co,206,179,592,15,5),s(Rt(0,7,-1642),ao,229,205,73,19,6),s(Rt(0,7,-1598),Ps,222,198,17,18),s(Rt(0,8,-1492),x,250,230,198,23,7);for(let[A,b,E]of[[-1561,11,p],[-1538,22,S],[-1515,7,S],[-1420,9,p]])i(Ls,E,[[A,126,-108,124,23],[A+b,126,-108,124,23]],0);s(Rt(0,8,-1389),g,239,215,33,23),s(Rt(0,8,-1248),Ps,202,174,248,21);for(let A=0;A<5;A++){let b=-1362+A*44;i(Ls,A%2?ao:p,[[b,110,-88,104,22],[b+27,110,-88,104,22]])}for(let A of[-70,70])s(Rt(A,110,-1242),co,46,31,270,6),s(Rt(A,124,-1242),p,26,9,252,3);s(Rt(0,4,-1140),ao,265,227,75,23,6),s(Rt(0,4,-1118),Ps,269,231,13,23)}let T=(A,b,E)=>Rt(A,b,E,0,0,0,e);s(T(0,-88,-36),ya,242,48,38,8,4),s(T(0,-98,-14),d,207,6,7,2),s(T(0,0,-56),f,287,167,101,17,6),s(T(0,0,-20),u,297,171,33,16,5),s(T(0,0,-4),d,283,158,12,12,3),s(T(0,0,3),ya,274,150,8,9,2);for(let A of[-132,132])for(let b of[-62,62])s(T(A,b,7.5),ao,8,8,3,2),r(T(A,b,9.3),n0,5,1.5);return o()}function dM(){return new bt({vertexColors:!0,uniforms:{flux:{value:new Ye},pulse:{value:0},grain:{value:uM()}},vertexShader:`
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
      }`})}function pM(n){let e=document.createElement("canvas");e.width=512,e.height=272;let t=e.getContext("2d"),i=new Ki(e);i.colorSpace=mn,i.anisotropy=4;let s=new Ne(new Bt(253,134.4),new qt({map:i}));s.applyMatrix4(Rt(0,0,7.7,0,0,0,n));let r=t.createLinearGradient(0,0,35,e.height);r.addColorStop(0,"#1e2c35"),r.addColorStop(1,"#070f16");function o(u,f,d,m){t.save(),t.translate(u,f+d/2),t.scale(d/100,d/100),t.fillStyle=m,t.beginPath(),t.arc(0,-88,11,0,uo*2),t.fill(),t.fillRect(-13,-71,26,39),t.strokeStyle=m,t.lineWidth=10,t.lineCap="round",t.lineJoin="round",t.beginPath(),t.moveTo(-23,-41),t.lineTo(-19,-63),t.lineTo(-12,-67),t.lineTo(12,-67),t.lineTo(19,-63),t.lineTo(23,-41),t.stroke(),t.lineWidth=12,t.beginPath();for(let x of[-1,1])t.moveTo(7*x,-35),t.lineTo(9*x,-6);t.stroke(),t.restore()}let a,l,c;function h(u,f,d){a===f&&l===u&&c===d||(a=f,l=u,c=d,t.fillStyle=r,t.fillRect(0,0,e.width,e.height),o(98,136,148+18*_a(f,-4,4),d?"#63ffed":"#ffb343"),t.textAlign="center",t.textBaseline="middle",t.font="bold 116px Arial",t.fillStyle="#f5f8fa",t.fillText(u,324,141,300),i.needsUpdate=!0)}return{screen:s,display:h}}var mM=[[],[]];function i0(n,e,t){var s;let i=Number(n);return(s=mM[i])[t]??(s[t]=fM(n,e,t))}function s0(){let n=new en,e=new zt(54,16/9,.01,6),t=new Ct;t.scale.setScalar(.001),n.add(t);let i=new Xt,s=Rt(4,184,-711,-.39,-.57,-.05).scale(new lo(.904,.904,1)),r=dM(),o=new Ne(i0(!1,s,0),r),{screen:a,display:l}=pM(s);t.add(o,a,i);let c=[16777215,1522636,1638369,16727704].map(x=>new Ye(x)),h,u=0,f=0,d=0;function m(x,{aspect:g=16/9,time:p=0,speed:y=0,shot:S=0,side:v=0,scale:T="1:1",step:A=0,graviton:b=!1,polarity:E=1,tension:M=0,zoom:_=0,touchHeight:w=0,mask:I=0,drive:D=0,skin:U=0}){let F=_a(g/1.7777777777777777,.24,2.2),B=Math.pow(F,-.375)*(1+Math.max(0,.62-F)*.38);g!==h&&(h=g,e.aspect=g,e.fov=2*Math.atan(Math.tan(27*uo/180)*B)*180/uo,e.updateProjectionMatrix(),e.updateMatrixWorld()),u+=x*y*10,f+=(y-f)*(1-Math.exp(-x*10)),d+=(D-d)*(1-Math.exp(-x*10));let q=f*Math.sin(u),k=f*Math.sin(u*2),j=w&&g<1?_a(147/w-.075,0,.15):0,le=w&&g>=1?_a(150/w-.09*g,0,.235):0,ce=.178*Math.min(F,1),Te=.052*_a((1.68-g)*1.3,0,1)+.019*S;t.position.set((.407-.19*Math.max(0,.57-F))*F*B+.72*Math.sin(ce)+.012*q+.002*Math.sin(p*1.37)-Te-.71*B*le,(-.347+.71*j)*B+.007*k+.0025*Math.sin(p*1.88)-(w?.025:.073)*_,.029*S+.005*Math.cos(u)*f-.72*(1-Math.cos(ce))),t.rotation.set(.012*S+.0015*Math.sin(p*1.15),ce+.004*q,-.024+q*.013),t.position.y-=.017*d*B,t.position.z-=.038*d,t.rotation.z-=.115*d,t.rotation.x-=.028*d,o.geometry=i0(b,s,U),i.position.set(0,b?145:8,b?-1750:-1680),t.updateMatrixWorld(!0);let se=I===3?v?1:0:I===2?1:0;r.uniforms.flux.value.copy(c[b?E<0?3:2:se]),!b&&!I&&r.uniforms.flux.value.setScalar(0),r.uniforms.pulse.value=Math.max(S,b?M*.65:0),l(String(T),A,b)}return m(0,{}),{scene:n,camera:e,update:m,muzzle:i}}function r0(){function n(e){let t=new Ct,i=new Map;t.name=e?"\u0413\u0440\u0430\u0444\u0438\u0442\u043E\u0432\u044B\u0439 \u043A\u0443\u0431":"\u041A\u0435\u0440\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u0443\u0431";let s=(h,u=.22,f=.38)=>new rn({color:h,metalness:u,roughness:f}),r=s(e?3621974:13160143),o=s(1384497,.44),a=s(15837708),l=s(16760869);l.emissive.setHex(16750344),l.emissiveIntensity=1.35;function c(h,u){i.has(h)||i.set(h,[]),i.get(h).push(u)}c(o,ci(1.87,1.87,1.87,.11));for(let h=0;h<6;h++){let u=h<4?new et().makeRotationY(h*Math.PI/2):new et().makeRotationX(h===4?Math.PI/2:-Math.PI/2),f=(d,m,x,g,p,y,S,v)=>c(d,ci(p,y,S,v).translate(m,x,g).applyMatrix4(u));f(r,0,0,.919,1.77,1.77,.114,.05),f(o,0,0,.977,1.03,1.03,.017,.008),f(a,0,0,.988,.89,.89,.016,.007),f(o,0,0,.996,.665,.665,.006,.002),f(l,0,0,.999,.515,.515,.002,8e-4);for(let d of[-1,1]){f(a,-d*.28,d*.704,.978,.91,.124,.016,.005);for(let m=0;m<3;m++)f(o,d*(.38+.145*m),d*.704,.978,.064,.122,.013,.004)}}for(let h of[-1,1])for(let u of[-1,1])for(let f of[-1,1])c(a,ci(.233,.233,.233,.041).translate(.8835*h,.8835*u,.8835*f));for(let[h,u]of i){let f=new Ne(li(u),h);f.castShadow=f.receiveShadow=!0,t.add(f);for(let d of u)d.dispose()}return t}return{primary:n(!1),cube:n(!0)}}function o0(){let n,e,t,i,s=.45,r=new Map,o={step:.13,land:.095,drop:.08,deny:.14};function a(){let u=globalThis.AudioContext||globalThis.webkitAudioContext;if(u)try{if(!n||n.state==="closed"){n=new u,i=null,e=n.createGain(),e.gain.value=s;let f=n.createDynamicsCompressor();f.threshold.value=-9,f.knee.value=6,f.ratio.value=12,f.attack.value=.003,f.release.value=.12,e.connect(f).connect(n.destination),t=n.createBuffer(1,n.sampleRate*2,n.sampleRate);let d=t.getChannelData(0);for(let m=0;m<d.length;m++)d[m]=Math.random()*2-1;r.clear()}n.state!=="running"&&n.resume().catch(()=>{})}catch{n?.close?.().catch(()=>{}),n=null}}function l(u){Number.isFinite(u)&&(s=Math.max(0,Math.min(1,u)),n&&n.state!=="closed"&&e.gain.setTargetAtTime(s,n.currentTime,.012))}function c(u){if(!(!n||n.state==="closed")){if(!u){if(!i)return;i.gain.gain.setTargetAtTime(0,n.currentTime,.025),i.source.stop(n.currentTime+.15),i=null;return}if(!i){let f=n.createBufferSource(),d=n.createBiquadFilter(),m=n.createGain();f.buffer=t,f.loop=!0,d.type="lowpass",m.gain.value=0,f.connect(d).connect(m).connect(e),f.onended=()=>{f.disconnect(),d.disconnect(),m.disconnect()},f.start(),i={source:f,filter:d,gain:m}}i.filter.frequency.setTargetAtTime(270+u*760,n.currentTime,.045),i.gain.gain.setTargetAtTime(u*.25,n.currentTime,.03)}}function h(u,f=0){if(!n||n.state==="closed"||!s)return;let d=n.currentTime;if(d-r.get(u)<(o[u]||.025))return;r.set(u,d);function m(g,p,y,S,v,T=0,A=.004){let b=d+T,E=n.createGain(),M=g==="air",_=M?n.createBufferSource():n.createOscillator(),w=M?n.createBiquadFilter():_;M?(_.buffer=t,w.type="bandpass",w.Q.value=1.1,_.connect(w)):_.type=g,w.frequency.setValueAtTime(p,b),w.frequency.exponentialRampToValueAtTime(y,b+v*.85),E.gain.setValueAtTime(0,b),E.gain.linearRampToValueAtTime(S,b+A),E.gain.exponentialRampToValueAtTime(1e-4,b+v),w.connect(E).connect(e),_.onended=()=>{_.disconnect(),M&&w.disconnect(),E.disconnect()},M?_.start(b,Math.random()):_.start(b),_.stop(b+v+.005)}let x=.93+Math.random()*.14;switch(u){case"link":m("air",f?4750:510,f?485:3450,.28,.32,0,.011),m("triangle",f?420:80,f?51:288,.14,.25,.01,.006),m("sine",920,166,.075,.078);break;case"unlink":m("air",1430,195,.21,.24),m("triangle",196,49,.16,.115);break;case"boost":m("air",630,3040,.33,.21,0,.014),m("air",1420,360,.21,.27,.027,.023),m("sine",95,163,.105,.15);break;case"jump":m("air",f?410:980,f?2460:280,.19,f?.31:.15,0,.03),m("sine",f?112:140,f?265:55,.1,.14);break;case"place":m("air",3900,390,.23,.27),m("sine",187,48,.32,.25),m("triangle",f?1080:695,f?215:127,.145,.33,.012,.009),m("air",530,f?2900:1660,.095,.38,.058,.042);break;case"pass":m("air",f?390:2410,f?3e3:165,.34,.63,0,.112),m("sine",f?205:590,f?1020:63,.155,.55,0,.11),m("sine",f?210:132,f?90:39,.32,.49,.16,.013),m("air",3400,740,.17,.37,.16);break;case"grab":m("air",840,2e3,.14,.155),m("sine",155,520,.17,.19,0,.025),m("triangle",1230,302,.07,.048,.07);break;case"throw":m("air",570,2800,.25,.28,0,.04),m("sine",226,52,.24,.19);break;case"drop":m("sine",321,119,.118,.15),m("air",1670,480,.105,.1);break;case"success":m("air",520,3300,.145,.71,0,.11),m("sine",116,57,.26,.58,.105),m("sine",766,769,.12,.86,.11),m("sine",1233,1228,.05,.66,.11);break;case"deny":m("triangle",147,78,.17,.165),m("air",820,354,.105,.125);break;case"reset":m("air",2100,175,.22,.43,0,.045),m("sine",396,90,.125,.33);break;case"step":m("air",844*x,273,.13,.124),m("sine",111*x,58,.098,.139),m("air",2190*x,595,.042,.093,.042);break;case"land":m("air",950*x,271,.23,.207),m("sine",155*x,46,.225,.229);break;case"click":m("air",2850,1020,.12,.056,0,.001),m("sine",743,451,.066,.075);break}}return{unlock:a,setVolume:l,play:h,jet:c}}var u0=["jump","crouch","use","grab","air","zoom","blue","orange","select","menu","sprint","travel","up","down","left","right"],a0=new Map(u0.map((n,e)=>[n,1<<e])),gM={jump:"A",crouch:"B",use:"X",grab:"Y",orange:"RT",blue:"LT",air:"LB",menu:"Start",select:"View"},xM={jump:"\xD7",crouch:"\u25CB",use:"\u25A1",grab:"\u25B3",orange:"R2",blue:"L2",air:"L1",menu:"Options",select:"Create"};function cr(n=""){return/054c|dualsense|dualshock|playstation/i.test(n)?xM:gM}function vM(n,e){let t=0;for(let i=0;i<u0.length;i++){let s=n[i];if(!s)continue;let r=typeof s=="number"?s:s.value,o=1<<i,a=i===6||i===7?e&o?.32:.48:.5;(r>0?r>=a:s===!0||s.pressed)&&(t|=o)}return t}function c0(n,e,t,i=!1){let s=Number.isFinite(n[e])?n[e]:0,r=Number.isFinite(n[e+1])?n[e+1]:0,o=Math.hypot(s,r);if(o<=t)return[0,0];let a=Math.min(1,(o-t)/(.98-t)),l=a*(i?.25+.75*a:1)/o;return[s*l,r*l]}function l0({index:n,id:e,pad:t},i,s){let[r,o]=c0(t.axes,0,.16),[a,l]=c0(t.axes,2,.14,!0),c=vM(t.buttons,i),h=s?0:c&~i;return{index:n,id:e,mask:c,frame:{index:n,id:e,moveX:r,moveY:o,lookX:a,lookY:l,down:f=>!!(c&a0.get(f)),pressed:f=>!!(h&a0.get(f)),active:!!(r||o||a||l||c)}}}function h0(n=()=>globalThis.navigator?.getGamepads?.()){let e=[],t=!1,i=!1;function s(){t=!0}function r(){let o;try{o=n(),i=!1}catch{return i=!0,s(),[]}let a=new Map;for(let c=0;c<(o?.length||0);c++){let h=o[c];if(!h||h.connected===!1||!h.axes||!h.buttons||h.mapping!=="standard"&&(h.mapping||h.axes.length<4||h.buttons.length<12))continue;let u=h.index??c;a.set(u,{index:u,id:h.id||"",pad:h})}if(!a.size)return e=[],[];let l=e.map(c=>{let h=a.get(c.index);return!h||h.id!==c.id?null:(a.delete(c.index),l0(h,c.mask,t))});for(let c of a.values()){let h=l.indexOf(null);if(h<0&&l.length===2)break;l[h<0?l.length:h]=l0(c,0,t)}return t=!1,e=l.filter(Boolean),e.map(c=>c.frame)}return{poll:r,reset:s,get unavailable(){return i}}}function yM(){let n=new Ct;n.position.set(nn.x,0,nn.z);let e=2*Gh,t=(f,d=.27)=>new rn({color:f,metalness:d,roughness:.36}),i=t(3151642),s=t(14686503),r=t(11208727),o=new qt({color:16747385});function a(f,d,m,x){let g=new Ne(ci(f,d,f,Math.min(.035,d/3)),x);g.position.y=m,n.add(g)}a(e+.065,.064,.035,i),a(e,.109,.105,r),a(e+.006,.019,.105,o),a(e,.05,nn.y-.025,s);let l=document.createElement("canvas");l.width=l.height=512;let c=l.getContext("2d");c.lineWidth=8,c.strokeStyle="#ffe4d8",c.strokeRect(120,120,272,272),c.lineWidth=4,c.strokeRect(100,100,312,312);for(let f=0;f<4;f++)c.lineWidth=12,c.beginPath(),c.moveTo(32,102),c.lineTo(32,32),c.lineTo(102,32),c.stroke(),c.fillStyle="#ffe4d8",c.beginPath(),c.moveTo(232,46),c.lineTo(280,46),c.lineTo(256,71),c.fill(),c.translate(512,0),c.rotate(Math.PI/2);let h=new Ne(new Bt(e,e),new qt({map:new Ki(l),transparent:!0,depthWrite:!1}));h.position.y=nn.y+.002,h.rotation.x=-Math.PI/2,n.add(h);let u=new yi(16721190,1.25,1.65);return u.position.y=.43,n.add(u),n}function f0(){let n=new bt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){gl_FragColor=vec4(.02,.025,.04,.45*pow(max(0.,1.-dot(st,st)),2.));}"}),e=new Ne(new Bt(1,1),n);return e.rotation.x=-Math.PI/2,e}function d0(n,e){let t=ar({bot:!0}),i=yM(),s=e.clone(),r=new Map([[15837708,9644782],[13160143,6705279],[16760869,13860351],[16772502,16764671]]);for(let m of s.children){let x=r.get(m.material.color.getHex());x&&(m.material=m.material.clone(),m.material.color.setHex(x),m.material.emissiveIntensity>1&&m.material.emissive.setHex(11750143))}let o=f0(),a=f0(),l=new Ct,c=new Ne(new Xs(.014,.008,1,8),new qt({color:Rs[0],transparent:!0,depthWrite:!1,blending:Zs}));l.add(t.root,o,s,i,c,a),n.add(l);let h=ue(0,1,0),u=ue(),f=ue();function d(m,x,g,p=!0){if(l.visible=!!m,!m)return;p&&t.update(x,{...m,time:g,grounded:m.grounded??!0}),t.root.visible=p;let y=m.body??1,S=m.eye.y-y*1.94,v=S>=pt-.001&&Math.max(Math.abs(m.eye.x),Math.abs(m.eye.z))<=tn?pt:0;o.visible=p&&S>=v-.001,o.position.copy(m.eye).setY(v+.002),o.scale.set(1.48*y,.96*y,1);let T=m.ball;s.position.copy(T.p),s.scale.setScalar(T.r);let A=Math.max(Math.abs(T.p.x),Math.abs(T.p.z))<1.56&&T.p.y>pt;a.position.copy(T.p).setY(A?pt+.002:.003),a.scale.setScalar(T.r*4.3),a.visible=T.mode!=="pass"&&T.p.y-a.position.y-T.r<.6,c.visible=m.shot>0||m.beaming,c.visible&&(t.muzzle.getWorldPosition(u),f.copy(m.beaming?T.p:m.gates[m.side].center).sub(u),c.position.copy(u).addScaledVector(f,.5),c.scale.y=f.length(),c.quaternion.setFromUnitVectors(h,f.normalize()),c.material.color.setHex(Rs[m.side]),c.material.opacity=m.beaming?.53:Ze(m.shot*6,0,1))}return{root:l,avatar:t,update:d}}var{clamp:Ma,lerp:p0}=It,m0=Math.PI,Kl=n=>n*n*(3-2*n),$l=(n,e,t)=>Kl(Ma((t-n)/(e-n),0,1)),cf=6.8,jl=22,Nn=4.32;function g0(n,e){let t=n<=e,i=t?e*(e<=730?.7:.77):e,s=t?Math.max(n*1.07/1672,i/941):Math.max(Math.min(n*1.06/1672,e*1.34/941),e*1.06/941),r=1672*s,o=941*s,a=t?Math.min(-.023*r,n*.45-s*355,n-625*s):Math.min(-.025*r,(n-r)*.19),l=t?-o*.023:(i-o)*.55;return{x:a,y:l,width:r,height:o,scale:s,anchorX:355*s,anchorY:606*s,side:266*s}}var af=[[-.68,-1.34,3.49],[-.56,-1.05,3.5],[-.38,-.61,3.57],[-.14,-.15,3.69],[.19,.28,3.9],[.63,.54,4.36],[1.12,.61,4.69],[1.64,.58,4.82],[2.1,.53,4.8],[2.48,.46,4.49],[2.65,.4,3.92],[2.65,.4,3.3],[2.65,.4,3.12]],_M=[af.at(-1),[2.65,.4,2.54],[2.65,.4,1.95],[2.47,.43,1.62],[2.06,.51,1.7],[1.56,.56,1.64],[1.04,.59,1.54],[.56,.49,1.19],[.16,.25,.78],[-.14,-.15,.55],[-.38,-.61,.43],[-.56,-1.05,.36],[-.68,-1.34,.35],[-.68,-1.34,1.04],[-.68,-1.34,1.88],[-.68,-1.34,2.69],af[0]],x0=new O(0,1,0);function v0(n,e){let t=Ma(e,0,n.length-1),i=Math.floor(t),s=t-i,r=h=>n[Ma(h,0,n.length-1)],o=r(i-1),a=r(i),l=r(i+1),c=r(i+2);return a.map((h,u)=>p0(h,l[u],Kl(s))+.5*s*(1-s)*((1-s)*(l[u]-o[u])-s*(c[u]-h)))}function MM(n,e,t){let[i,s,r]=v0(n,e);return{p:new O(t*.143,.133,0).applyAxisAngle(x0,r).add(new O(i,0,s)),yaw:r}}function bM(n,e,t,i,s,r){let o=t?1:-1,a=Math.floor((e-t)*.5)*2+t,l=Ma(e-a,0,1),c=Math.sin(m0*l)**2,h=n.length-1,u=x=>MM(n,x<=.5?0:x>=h-.5?h:x,o),f=u(a-.5),d=u(a+1.5),m=f.p.lerp(d.p,Kl(l));return m.x-=i,m.z-=s,m.y+=c*.125,m.applyAxisAngle(x0,-r),{p:m,yaw:p0(f.yaw,d.yaw,Kl(l))-r-o*.08,roll:-.25*c}}function lf(n,e=0,t=0){let i=n%jl,s=i>=14.6,r=s?_M:af,o=Ma((i-(s?14.6:.22))/.405,0,r.length-1),[a,l,c]=v0(r,o),h=$l(0,1,o)*(1-$l(r.length-2,r.length-1,o)),u=$l(4.3,5.1,i)*(1-$l(14,14.65,i)),f=u*(-.32+.31*Math.sin(1.23*i)+.28*e),d=u*(.36+.095*Math.sin(1.58*i)-.12*t);return{eye:new O(a,1.94,l),yaw:c,pitch:-.27-.16*u+.021*Math.sin(i*2.1),time:i,grounded:!0,gait:{phase:m0*(o-.5),stride:h*.76,lookSide:f,lookUp:d,feet:[0,1].map(m=>bM(r,o,m,a,l,c))}}}var os=4.58,hf=1.95,Ql=355,hr=266*os/Nn,ff=606-hf*266/Nn,Jn=-16.75,y0=2*Math.PI,{sin:Cn,cos:_0}=Math,{lerp:rs,clamp:ki}=It,Jt=(n,e,t)=>new O(n,e,t),Rn=(n,e,t)=>Jt((n-Ql)*t/hr,hf+(ff-e)*t/hr,os-t),lr=(n,e,t=Jn)=>Jt((n-Ql)*e/hr,t,os-e),ur=(n,e,t)=>n.map((i,s)=>rs(i,e[s],ki(t,0,1))),vn=n=>[n>>16,n>>8&255,n&255],Zn=(n,e)=>n.map(t=>t*e),Bn=vn(16383487),Dn=vn(8765424),zi=vn(4491986);function uf(n,e){let t=0;for(;t+2<n.length&&n[t+1][0]<e;)t++;let[i,s]=n[t],[r,o]=n[t+1];return rs(s,o,ki((e-i)/(r-i),0,1))}function M0(){let n=[],e=[],t=[],i=Jt(),s=Jt(),r=Jt(-.7,.74,.27).normalize();function o(u,f){n.push(u.x,u.y,u.z),t.push(...u.cover||[-1,0]),e.push(ki(f[0],0,255),ki(f[1],0,255),ki(f[2],0,255))}function a(u,f,d,m,x=m,g=m){o(u,m),o(f,x),o(d,g)}function l(u,f,d,m,x,g=1){let p=i.subVectors(f,u).cross(s.subVectors(d,u)).normalize();p.x*u.x+p.y*(u.y-hf)+p.z*(u.z-os)>0&&p.negate();let y=ki(.31+.72*p.dot(r)+.23*p.y,0,1);a(u,f,d,Zn(ur(m,x,y),g))}function c(u,f,d,m,x,g=x){a(u,f,d,x,x,g),a(u,d,m,x,g,g)}function h(){let u=new Nt;return u.setAttribute("position",new at(n,3)),u.setAttribute("color",new ko(e,3,!0)),u.setAttribute("uv",new at(t,2)),u.computeBoundingSphere(),u}return{face:a,lit:l,quad:c,finish:h}}function b0(){let n=713821,e=()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296,t=()=>2*e()-1,i=M0(),s=M0();function r(x,g,p,y,S,v=!1){let T=x[0][0],A=x.at(-1)[0],b=Array.from({length:g+1},(M,_)=>{let w=(_+(_===0||_===g?0:t()*.24))/g,I=rs(T,A,w),D=uf(x,I)+t()*(v?8:6),U=Cn(w*63)+.67*Cn(w*102+1.6)+.37*t();return{t:w,x:I,y:D,fluting:U,drift:t()}}),E;for(let M=0;M<=p;M++){let _=b.map(({t:w,x:I,y:D,fluting:U,drift:F},B)=>{let q=M/p,k=q*(.45+.55*q),j=Cn(18*w+k*1.3)+.49*Cn(37*w-k),le=rs(D,S,k)+q*(1-q)*(22*t()-j*52),ce=I+k*(236*(w-.59)-54+F*10)+Cn(q*6)*U*4,Te=y-(v?14:12)*k-2*j-1.17*U-.32*t(),se=Rn(ce,le,Te),Q=b[Math.max(0,B-1)],Y=b[Math.min(g,B+1)],H=(Y.y-Q.y)/(Y.x-Q.x),W=ki(H*.38+.24*(Q.fluting-Y.fluting),-.5,.5),ee=.17*Math.cos(14*q+4*w+j*1.3),pe=.61+.165*U+.11*j-.185*Math.abs(H)+ee+(M===0?.23:0)+.43*k+.09*t(),oe=.612-.243*Math.tanh((w-.54)*14)-W*.74+.13*F+.12*t();return se.cover=[ki(pe,.01,1),ki(oe,0,1)],se});if(E)for(let w=0;w<g;w++){let I=E[w],D=E[w+1],U=_[w+1],F=_[w];i.lit(I,D,U,Dn,Bn),i.lit(I,U,F,Dn,Bn)}E=_}}r([[-451,321],[-93,248],[15,300],[87,244],[109,259],[183,226],[243,307],[288,290],[372,354],[683,395]],41,3,82,601,!0),r([[282,372],[551,295],[687,238],[746,252],[834,174],[871,200],[904,190],[942,241],[1060,149],[1108,183],[1172,157],[1249,254],[1520,283],[1944,295]],59,3,80,595,!0),r([[458,360],[671,318],[743,292],[772,300],[860,241],[945,267],[1013,226],[1058,242],[1205,194],[1354,334],[1560,371]],43,3,64,555,!0),r([[-205,471],[41,387],[140,369],[234,296],[292,290],[345,242],[388,221],[410,191],[440,199],[512,130],[524,136],[553,103],[577,122],[588,121],[607,150],[635,136],[656,144],[689,202],[701,198],[725,241],[754,268],[793,286],[804,327],[875,351],[1029,411],[1224,443]],81,6,50,531);let o=[[-300,499],[48,515],[181,501],[319,484],[401,497],[476,459],[550,472],[614,445],[678,453],[723,448],[770,428],[838,418],[884,402],[1030,423],[1370,387]],a=x=>uf(o,x),l=-282;for(;l<1240;){let x=l+9+e()*24,g=l<747&&x>641,p=g?27.55:25.5+1.43*Cn(l*.031)+1.35*e(),y=a(l)+(g?0:t()*6),S=a(x)+(g?0:t()*6),v=Zn(vn(1527185),.69+.43*e()),T=Rn(l-1,y,p),A=Rn(rs(l,x,.54),rs(y,S,.5)+t()*3,p-.3-e()*.42),b=Rn(x+1,S,p+.1),E=lr(l-12,p-.85,Jn-.8),M=lr(rs(l,x,.55)-6,p-1.35,Jn-.8),_=lr(x+2,p-.96,Jn-.8);i.quad(T,A,M,E,Zn(v,1.18),vn(3702724)),i.quad(A,b,_,M,Zn(v,.76),vn(2186660));let w=Rn(l-1,y-16,30.7),I=Rn(x+1,S-19,31),D=ur(Bn,Dn,e()*.4);i.face(T,A,w,D),i.face(A,b,I,Bn),i.face(w,A,I,D);let U=T.clone().lerp(E,.04+e()*.2);U.z+=.21,i.face(T,T.clone().lerp(A,.73),U,D,D,zi);let F=Rn(l-2,a(l)-42+13*Cn(.018*l),34),B=Rn(x+2,a(x)-42+13*Cn(.018*x),34);if(i.quad(F,B,I,w,Dn,D),!g){let q=Rn(l-37,y+137+19*Cn(l*.069),p-2.16);i.face(T,q,E,Zn(v,1.13),v,zi),i.face(q,E,lr(l-53,p-4,Jn-.13),Zn(v,1.37),zi,Dn)}l=x}i.quad(Rn(-295,525,33),Rn(1250,477,33),lr(1250,33,Jn-1),lr(-295,33,Jn-1),zi,vn(2121901));function c(x,g,p,y,S,v,T){let A=x.at(-1)[0],b;for(let E=0;E<5;E++){let M=[];for(let _=0;_<=g;_++){let w=_/g,I=rs(x[0][0],A,w),D=E*.25,U=p-y*(.78*D+.18*Cn(31*w)+.12*t()),F=uf(x,I)+t()*9+Cn(117*w)*7,B=I-D*(86+38*Cn(31*w))+t()*7,q=Rn(B,F,U);if(q.y=rs(q.y,Jn-1,D),E>0&&E<4&&(q.y+=t()*.81),p>=10&&p<21&&(q.cover=[-1,(1-D)*(p>16?1:.72)]),M.push(q),E&&_){let k=b[_-1],j=b[_],le=q,ce=M[_-1],Te=.91+e()*.15;if(E===1&&p<10&&k.x>31){let se=.17+.085*Cn(_*2.55),Q=k.clone().lerp(ce,se),Y=j.clone().lerp(le,.17+.085*Cn((_+1)*2.55));i.quad(k,j,Y,Q,Zn(Dn,.84),v),i.lit(Q,Y,le,S,v,Te),i.lit(Q,le,ce,S,v,Te);continue}if(i.lit(k,j,le,S,v,Te),i.lit(k,le,ce,S,v,Te),E===1&&e()<T){let se=k.clone().lerp(ce,.17+e()*.26);p>=20&&(se.z+=.14,i.face(k,j,se,Dn,Bn,v))}}}b=M}}c([[-320,459],[42,572],[185,611],[300,629],[462,734]],22,24,4,vn(1463710),zi,.76),c([[695,828],[756,734],[843,625],[914,558],[996,456],[1103,356],[1246,280],[1399,116],[1477,67],[1610,-125],[2900,-538]],57,19,4.9,vn(336723),vn(1066372),.11),c([[729,970],[879,838],[936,815],[1137,702],[1298,508],[1410,455],[1605,296],[1760,252],[1964,89],[2900,-51]],44,13.8,4,vn(401227),vn(734830),.02),c([[946,1050],[1274,888],[1474,839],[1552,780],[1639,752],[1771,653],[2360,528],[3e3,220]],44,9.2,1.61,vn(137274),vn(735342),.65);for(let x=0;x<30;x++){let g=x===0?695:120+e()*762,p=x===0?14.56:11+e()*13.5,y=lr(g,p,Jn+.1+e()*.19),S=x===0?2.84:.28+e()**3*1.48,v=[];for(let T=0;T<7;T++){let A=y0*T/7,b=S*(.69+.37*e());v.push(Jt(y.x+_0(A)*b,y.y-.09*e(),y.z+.29*Cn(A)*b))}for(let T=0;T<7;T++){let A=v[T],b=v[(T+1)%7];i.face(A,b,y,ur(Bn,Dn,.44*e())),i.quad(A,b,Jt(b.x,Jn-.14,b.z),Jt(A.x,Jn-.14,A.z),Dn,zi)}}let h=vn(335431),u=vn(2516134),f=x=>{let g=Math.max(Math.abs(x.x-.32)-2.96,0),p=Math.max(Math.abs(x.z-.05)-.84,0),y=Math.exp(-Math.sqrt(g*g+p*p)*6);return ur(ur(Bn,Dn,.32*e()),vn(4490696),y*.89)},d=[Jt(-10,-.366,-1.06),Jt(3.21,-.366,-1.05),Jt(3.21,-.366,1.1),Jt(-10,-.366,1.1)];s.quad(...d,Bn,zi);function m(x,g,p,y){let S=[],v=Jt(x,y,g),T=t()*.17;for(let A=0;A<6;A++){let b=T+A*y0/6,E=p*(.9+.19*e());S.push(Jt(x+_0(b)*E,y-.055*e(),g+Cn(b)*E))}for(let A=0;A<6;A++){let b=S[A],E=S[(A+1)%6];if(s.face(b,E,v,f(b),f(E),f(v)),(E.x-b.x)*(os-b.z)+(E.z-b.z)*b.x>=0)continue;let M=b.clone().add(Jt(0,-.062-.089*e(),0)),_=E.clone().add(Jt(0,-.083-.115*e(),0)),w=M.clone().add(Jt(-2.29,-9,.16)),I=_.clone().add(Jt(-2.29,-9,.16));s.quad(b,E,_,M,ur(Dn,Bn,.35),zi);let D=ur(h,u,ki(.14+e()*.41+(E.z-b.z)/p*.36,0,1)),U=M.clone().lerp(w,.071+.44*e()),F=M.clone().lerp(_,.069+e()*.28),B=e()<.36;s.face(M,F,U,B?Dn:Zn(D,1.68),B?zi:Zn(D,1.17),Zn(D,.77)),s.face(F,_,U,D,D,D),s.face(U,_,I,D,D,Zn(D,.21)),s.face(U,I,w,D,Zn(D,.21),Zn(D,.21))}}for(let x=-7;x<3.22;){let g=.275+e()*.353;m(x,.965+t()*.102,g,-.303-.109*e()),x+=1.12*g}for(let x=0;x<9;x++)m(3.1+t()*.09,.91-x*.36,.349+e()*.143,-.37-.141*e());for(let x=0;x<15;x++)m(-3.1-1.1*e(),-2.04+3.03*e(),.27+.37*e(),-.35+.41*e());for(let[x,g,p]of[[-3.5,.87,.6],[-2.78,1.09,.42],[-2.52,1.21,.23],[2.61,1.16,.46],[3.08,1.09,.37]]){let y=Jt(x,-.31+p*.21,g),S=Jt(x-p,-.4,g+.03),v=Jt(x+.59*p,-.36,g-.128),T=Jt(x+.77*p,-.364,g+.133);s.face(S,v,y,Bn,Dn,Bn),s.face(y,v,T,Bn,Dn,zi),s.face(S,y,T,Bn,Bn,Dn)}return{land:i.finish(),near:s.finish()}}var df=`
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
`,S0=`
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
  }`,w0=`
  varying vec3 pigment,world;
  varying vec2 cover;
  varying float dist;
  uniform float focus,seconds;
  uniform sampler2D details;
  ${df}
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
  }`,T0=`
  varying vec2 tex;
  void main(){tex=position.xy*.5+.5;gl_Position=vec4(position.xy,1.,1.);}`,SM=`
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
  }`,E0=`
  varying vec3 world;
  varying vec2 st;
  varying float dist;
  void main(){
    world=position;st=uv;
    vec4 view=modelViewMatrix*vec4(position,1.);
    dist=-view.z;
    gl_Position=projectionMatrix*view;
  }`,wM=`
  varying vec3 world;
  varying vec2 st;
  varying float dist;
  uniform float focus,seconds;
  uniform sampler2D details;
  ${df}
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
  }`,TM=`
  varying vec3 world;
  varying vec2 st;
  varying float dist;
  uniform sampler2D details;
  uniform float seconds,focus;
  ${df}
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
  }`,EM=`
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
  }`;function AM(){let n=[],e=[],t=[];for(let[s,r,o]of[[677,3,-21],[687,8,-18],[699,15,-17],[711,9,-12],[720,4,-13],[728,1.9,-8]]){let a=n.length/3;for(let l=0;l<=10;l++){let c=l/10;for(let h of[-1,1]){let u=s+o*c+Math.sin(.139*s+7*c)*2*c+h*r*.5*(.98-.53*c+1.03*c*c),f=448+(s-686)*.047+16*c+253*c*c,d=Rn(u,f,26.83-3.75*c);n.push(d.x,d.y,d.z),e.push(.5+.5*h,c)}if(l>0){let h=a+l*2;t.push(h-2,h-1,h,h,h-1,h+1)}}}let i=new Nt;return i.setAttribute("position",new at(n,3)),i.setAttribute("uv",new at(e,2)),i.setIndex(t),i}function CM(){let n=[],e=[];for(let[i,s,r,o]of[[251,190,14.9,23],[195,236,12.85,20]])for(let a of[-1,1]){let l;for(let[c,h,u,f]of[[0,0,0,8],[.45,-7,.15,4.7],[1,-4,-.06,0]]){let d=Rn(i+a*c*o,s+h,r+u),m=Rn(i+a*c*o,s+h+f,r+u+.13),x=(g,p,y,S,v,T)=>{n.push(...g.toArray(),...p.toArray(),...y.toArray()),e.push(S,i,v,i,T,i)};l&&(x(l.tip,l.edge,d,l.s,l.s,c),x(l.edge,m,d,l.s,c,c)),l={tip:d,edge:m,s:c}}}let t=new Nt;return t.setAttribute("position",new at(n,3)),t.setAttribute("uv",new at(e,2)),t}var RM=`
  uniform float seconds;
  void main(){
    float t=seconds*.37+uv.y*.025;
    vec3 p=position;
    p.x+=1.74*sin(t);
    p.y+=.36*cos(t*1.24)+uv.x*.34*sin(t*9.)*smoothstep(.18,.85,sin(t*1.27));
    p.z+=.44*cos(t);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`;function IM(){let t=new Uint8Array(262144),i=1147,s=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,r=new Float32Array(65536),o=new Float32Array(65536),a=h=>h*h*(3-2*h);for(let h=4,u=1;h<=256;h*=2,u*=.62){let f=Float32Array.from({length:h*h},()=>s()-.5),d=256/h;for(let m=0;m<256;m++){let x=Math.floor(m/d),g=x*h,p=(x+1)%h*h,y=a(m/d-x);for(let S=0;S<256;S++){let v=m*256+S,T=Math.floor(S/d),A=(T+1)%h,b=a(S/d-T),E=(f[g+T]*(1-b)+f[g+A]*b)*(1-y)+(f[p+T]*(1-b)+f[p+A]*b)*y;r[v]+=u*E,o[v]+=u*(.19-Math.abs(E))}}}let l=h=>Math.min(255,Math.max(0,128+230*h));for(let h=0;h<65536;h++)t[4*h]=s()*256,t[4*h+1]=s()*256,t[4*h+2]=l(r[h]*.83),t[4*h+3]=l(o[h]*1.41);let c=new Hn(t,256,256);return c.wrapS=c.wrapT=ii,c.generateMipmaps=!0,c.minFilter=Tn,c.magFilter=Kt,c.needsUpdate=!0,c}function PM(n,e,t,i){let s=i?41e4:84e4,r=Math.min(t*.85,Math.sqrt(s/(n*e)));return[Math.max(1,Math.floor(n*r)),Math.max(1,Math.floor(e*r))]}function A0(n,e){let t=new en,i=new en,s=new en,r=new zt(50,1,.12,165),o=new Ln(1,1,{depthBuffer:!0,stencilBuffer:!1}),a=new Nt;a.setAttribute("position",new at([-1,-1,0,3,-1,0,-1,3,0],3));let l={seconds:{value:0},focus:{value:os},details:{value:IM()},viewRect:{value:new ut},vista:{value:o.texture},radius:{value:new ot},shade:{value:1}};function c(y,S,v,T,A,b={}){let E=new Ne(v,new bt({uniforms:l,vertexShader:T,fragmentShader:A,side:pn,...b}));return E.name=S,y.add(E),v===a&&(E.frustumCulled=!1),E}let{land:h,near:u}=b0(),f={depthWrite:!1,depthTest:!1};c(t,"Arctic sky",a,T0,SM,{depthWrite:!1}).renderOrder=2,c(t,"Fjord",h,S0,w0,{vertexColors:!0});let d=new Bt(390,40).rotateX(-Math.PI/2).translate(76,Jn,-15.4);c(t,"Sea",d,E0,wM),c(t,"Cataract",AM(),E0,TM),c(t,"Gulls",CM(),RM,"void main(){gl_FragColor=vec4(1.,1.,1.,.19);}"),c(i,"Lens",a,T0,EM,{...f,defines:e?{COMPACT:1}:{}}),c(s,"Basalt",u,S0,w0,{vertexColors:!0,defines:{FOREGROUND:1}});let m=!1;function x(y,S){let[v,T]=PM(y,S,n.getPixelRatio(),e);o.setSize(v,T);let A=Math.min(2.45,Math.max(1.05,S*.00193));l.radius.value.set(A/y,A/S),l.shade.value=y>S?1:0,m=!0}function g(y,S,v,T,A,b,E,M,_){m||x(M,_);let{width:w,height:I,scale:D}=S,U=M<=_?Math.min(-.02*w,Math.max(M-w+10*D,M*.55-585*D)):Math.min(-.005*w,Math.max(S.x,85-100*D)),F=Math.max(S.y,-.045*I),B=v.sx+(1-b)*(U-S.x+T*D*(31+.32*hr/os)),q=v.sy+(1-b)*(S.y-F+A*D*(-17+.15*hr/os));r.position.copy(y.position),r.quaternion.copy(y.quaternion);let k=r.near/v.focal;r.projectionMatrix.makePerspective(-B*k,(M-B)*k,(_-q)*k,-q*k,r.near,r.far),r.projectionMatrixInverse.copy(r.projectionMatrix).invert();let j=hr/v.focal;l.viewRect.value.set(M*j,-_*j,Ql-B*j,ff+q*j),l.focus.value=Math.max(.1,v.d),l.seconds.value=E,n.setRenderTarget(o),n.clear(),n.render(t,r),n.setRenderTarget(null),n.setViewport(0,0,M,_),n.render(i,r),n.render(s,y)}function p(){m&&o.dispose(),m=!1}return{draw:g,resize:x,release:p}}function C0(){let n=new en,e=[[],[]];function t(u,f,d,m,x,g,p,y=!1){let S=new wn(m,x,g).translate(u,f,d);S.clearGroups();let v=new Ye(p),T=new Float32Array(S.attributes.position.count*3);for(let A=0;A<T.length;A+=3)v.toArray(T,A);S.setAttribute("color",new Lt(T,3)),e[+y].push(S)}let i=new vi(15661823,4417950,1.62),s=new Wn(13889279,3.1);s.position.set(-4,5,1);let r=new Wn(12245503,1.24);r.position.set(1,2,5),n.add(i,s,r);let o=Nn/2,a=3364745,l=532033,c=11720436,h=10152703;t(.32,-.27,.05,5.78,.2,1.58,l),t(.32,-.145,.05,5.94,.12,1.71,a),t(.32,-.045,.05,6.04,.09,1.78,c),t(.32,-.15,.915,5.92,.061,.025,l);for(let u of[-1,1])t(.32+u*2.46,-.15,.934,.67,.027,.02,h,!0),t(.32+u*2.06,-.15,.934,.05,.027,.02,h,!0);for(let u=-3;u<=3;u++)t(.32+u*.72,-.148,.938,.42,.016,.01,7511754,!0);t(0,o+.087,-.21,4.97,4.75,.34,l),t(0,o+.07,-.058,4.77,4.59,.051,a);for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++)t(f*1.466,o+u*1.46,-.024,1.45,1.444,.019,1258341);t(0,4.53,-.016,4.85,.17,.165,c),t(0,4.635,-.052,4.51,.04,.12,14940927,!0),t(0,4.53,.07,.94,.07,.02,l);for(let u=-1;u<=1;u++)t(.12*u,4.53,.087,.064,.036,.02,h,!0);for(let u of[-1,1]){let f=u*2.36;t(f,2.2,-.01,.21,4.42,.16,c),t(f,2.2,.077,.12,3.84,.03,l),t(f,2.2,.096,.027,3.5,.018,14940927,!0);for(let d of[.23,4.17])t(f,d,.063,.275,.46,.17,a),t(f,d,.159,.12,.168,.035,l),t(f,d,.18,.067,.063,.016,h,!0)}return e.forEach((u,f)=>{let d=f?new qt({vertexColors:!0}):new rn({vertexColors:!0,roughness:.54,metalness:.22});n.add(new Ne(li(u),d)),u.forEach(m=>m.dispose())}),n}function pf(n,e,t,i,s,r,o,a,l,c=0){n.position.set(e,t,i),n.rotation.x=c;let h=n.near/s;n.projectionMatrix.makePerspective(-r*h,(a-r)*h,(l-o)*h,-o*h,n.near,n.far),n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),n.updateMatrixWorld()}var ba=1.16,tu=2.36,{lerp:ho,smoothstep:eu}=It;function R0({w:n,h:e,cx:t,bottom:i,side:s,x:r,y:o,phase:a,fov:l,goal:c,turn:h,detour:u}){let f=eu(a,0,1),d=eu(a,0,.52),m=ho(7.92,c.z,f),x=m-3.34,g=s*4.58/Nn,p=ho(g,e*.5/Math.tan(l*Math.PI/360),eu(a,0,.81)),y=ho(t-r*s/Nn,n/2,d),S=ho(i+o*s/Nn,e/2,d),v=ho(r,c.x,f)+u*Math.sin(Math.PI*f)**2,T=ho(o,c.y,f)+.46*Math.sin(Math.PI*f),A=h*eu(a,.54,1),b=p/Math.max(.001,x);return{eyeX:v,eyeY:T,z:m,d:x,pitch:A,sx:y,sy:S,focal:p,pixels:b,middleX:y-v*b,middleY:S+(Nn/2-T)*b}}var Sa=Nn/2,nu=It.clamp,gf=`
  varying vec2 st;
  void main(){
    st=uv*2.-1.;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`;function LM(n,e){let t=new bt({transparent:!0,depthWrite:!1,uniforms:{clock:e,age:{value:1}},vertexShader:gf,fragmentShader:`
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
    }`}),i=new Ne(new Bt(Nn*1.28,Nn*1.28),t);i.position.y=Sa,i.renderOrder=2,n.add(i);let s=new Ne(new Bt(6.3,2.1),new bt({transparent:!0,depthWrite:!1,vertexShader:gf,fragmentShader:`varying vec2 st;void main(){
      float beam=exp(-abs(st.y)*5.)*(1.-smoothstep(.58,1.,abs(st.x)));
      gl_FragColor=vec4(.89,.94,1.,.64*beam);
    }`}));s.position.y=.004,s.rotation.x=-Math.PI/2,n.add(s);let r=kl(Sa,16777215);return r.position.y=Sa,n.add(r),o=>{r.userData.progress(o),t.uniforms.age.value=nu(o,0,1)}}function mf(n,e,t){let i=new Ne(new Bt(e,t),new bt({transparent:!0,depthWrite:!1,vertexShader:gf,fragmentShader:`varying vec2 st;void main(){
      gl_FragColor=vec4(.06,.045,.13,.74*pow(max(0.,1.-dot(st,st)),2.));
    }`}));return i.rotation.x=-Math.PI/2,i.renderOrder=1,n.add(i),i}function DM(n){let e=ar({bot:!0,polar:!0});n.add(e.root);let t=mf(n,1.9,.93),i=[mf(n,.57,.61),mf(n,.57,.61)],s=new vi(15005183,5275049,1.5),r=new Wn(15202047,3.45);r.position.set(-4,3,-1);let o=new Wn(11984639,1.24);o.position.set(2,5,4);let a=new yi(12578815,4,5,1.4);return n.add(s,r,o,a),(l,c,h,u)=>{let f=lf(l,h,u);e.update(c,f);let d=e.root.position,m=It.smoothstep(d.z,-.52,.38);s.intensity=2.1-1.19*m,r.intensity=1.25+2.42*m,o.intensity=1.8-.56*m,a.position.set(Sa,1.62,0),a.intensity=m*2.5,t.position.set(d.x+.09,.006,d.z);for(let x=0;x<2;x++){let g=f.gait.feet[x],p=i[x];p.position.copy(g.p).applyQuaternion(e.root.quaternion).add(d),p.scale.setScalar(1+(p.position.y-.133)*2),p.position.y=.008}}}function I0(n,e,t,i,s,r,o){let a=new en,l=C0(),c=new en,h=new Ct;c.add(h);let u=new zt(50,1,.025,60),f=new zt(50,1,.025,60),d={value:0},m=LM(h,d),x=DM(a),g=A0(n,o),p=matchMedia("(prefers-reduced-motion: reduce)"),y,S=!0,v=null,T=0,A=0,b=0,E=0,M=0,_,w,I,D=null,U,F=document.getElementById("opening");function B(se){se.isPrimary&&(E=nu(2*se.clientX/innerWidth-1,-1,1),M=nu(2*se.clientY/innerHeight-1,-1,1))}function q(){E=M=0}F.addEventListener("pointerdown",B),F.addEventListener("pointermove",B,{passive:!0}),F.addEventListener("pointerleave",q),F.addEventListener("pointercancel",q),p.addEventListener("change",()=>{S=!0});function k(){y=g0(innerWidth,innerHeight),g.resize(innerWidth,innerHeight),S=!0}function j(se,Q,Y,H){_=se,w=Q,I=Y,U=H,T=A=b=E=M=0,v=null,D=null,k(),i.preview(_[0],_,!0),Te(0)}function le(){let se=(Math.max(0,T-ba)+tu*.52)%jl;D={age:0,detour:lf(se).eye.x<0?.87:-.87}}function ce(se,Q){if(p.matches&&!S&&!D||!S&&!D&&v!=null&&se-v<1e3/40-1)return;let Y=v==null?0:nu((se-v)/1e3,0,D?.22:.1);v=se;let H=1-Math.exp(-Y*5.5);return A+=((D?0:Q?.lookX||E)-A)*H,b+=((D?0:Q?.lookY||M)-b)*H,T+=Y,D&&(D.age+=Y,p.matches||D.age>=tu)?(D=null,!0):(Te(Y),!1)}function Te(se){S=!1;let Q=p.matches,Y=d.value=Q?cf:Math.max(0,T-ba)%jl,H=D?D.age/tu:0,W=Q?1:It.smootherstep(T+(D?.age||0)*1.7,0,ba),ee=Q?0:.82*A+.18*Math.sin(Y*Math.PI/11),pe=Q?0:.8*b+.2*Math.sin(Y*Math.PI/5.5),{scale:oe,anchorX:he,anchorY:Ie,side:N}=y,Ke=innerWidth,Ae=innerHeight,Pe=y.x-ee*oe*36,Le=y.y-pe*oe*20,xt=Pe+he,we=Ae-Le-Ie,je=It.smoothstep(H,0,.52),wt=R0({w:Ke,h:Ae,cx:xt,bottom:we,side:N,x:.32*ee,y:1.95-.15*pe,phase:H,fov:U.fov,goal:U.position,turn:U.rotation.x,detour:D?.detour||0}),{eyeX:$,eyeY:P,z:C,d:Z,pitch:ae,sx:fe,sy:re,focal:Ge,pixels:_e,middleX:Be,middleY:Ve}=wt;pf(u,$,P,C,Ge,fe,re,Ke,Ae,ae),pf(f,$,P,Z,Ge,fe,re,Ke,Ae,ae),m(Q?1:(T+(D?.age||0)*1.7-ba)/Yh),h.scale.setScalar(Math.max(.001,W)),h.position.y=Sa*(1-W),h.visible=W>.005,x(Y,se,ee,pe);let me=W*Nn*_e,xe=Math.max(0,Math.floor(Be-me/2)),$e=Math.min(Ke,Math.ceil(Be+me/2)),Ue=Math.max(0,Math.floor(Ve-me/2)),Ee=Math.min(Ae,Math.ceil(Ve+me/2)),st=()=>{n.setScissor(xe,Ue,$e-xe,Ee-Ue),n.setScissorTest(!0)};r.position.copy(w.p),r.scale.setScalar(w.r),r.rotation.set(0,0,0),s.update(I,se,Y,!1),t.updateShadow(w),i.update(Y,se),n.setScissorTest(!1),n.setViewport(0,0,Ke,Ae),n.setClearColor(0,0),n.clear(),Z>0&&(xe>0||$e<Ke||Ue>0||Ee<Ae)&&(g.draw(f,y,wt,ee,pe,je,Q?cf:T,Ke,Ae),n.render(l,f)),!(me<1||$e<=xe||Ee<=Ue)&&(i.render(u,_,!1,H>.35?0:Math.max(96,Math.min(480,Math.ceil(me*n.getPixelRatio())))),n.setViewport(0,0,Ke,Ae),Z>0&&st(),n.clearDepth(),n.render(e,u),n.setScissorTest(!1),!(Z<=0)&&(n.clearDepth(),W<1&&st(),n.render(a,f),n.setScissorTest(!1),n.render(c,f)))}return{start:j,frame:ce,resize:k,fly:le,release:g.release}}var L0="px.match.1";function UM(n){let e=new Map;return JSON.stringify(n,(t,i)=>i?.isVector3?{vector:i.toArray()}:t==="face"&&i?i.air?(e.has(i)||e.set(i,e.size),{surface:i.id,air:e.get(i),normal:i.n.toArray(),center:i.p.toArray()}):{surface:i.id}:i)}function P0(n){if(!n?.p?.isVector3||!n.v?.isVector3||!(n.r>0)||![-1,0,1].includes(n.exponent))return!1;if(n.mode==="pass"){let e=n.transition;return e?.duration>0&&e.time>=0&&e.time<e.duration&&e.start?.isVector3&&e.pos?.isVector3&&e.from?.center?.isVector3&&e.to?.center?.isVector3&&e.from.face?.n&&e.to.face?.n&&e.startR>0&&e.endR>0}return n.flight>0&&(!n.aim?.end?.isVector3||!n.aim.face?.n)?!1:["float","free","held"].includes(n.mode)}function FM(n){let e=new Map,t=JSON.parse(n,(i,s)=>{if(s?.vector){if(s.vector.length!==3||!s.vector.every(Number.isFinite))throw Error("vector");return ue().fromArray(s.vector)}if(i==="face"&&s){if(e.has(s.air))return e.get(s.air);let r=Gl({face:s.surface,normal:s.normal,center:s.center||[0,0,0]}).face;if(!r)throw Error("surface");return r.air&&e.set(s.air,r),r}return s});if(!t||!Number.isInteger(t.level)||!or[t.level]||!Number.isFinite(t.time)||t.time<0||!t.players?.[0]?.eye?.isVector3||!t.players[0].motion?.velocity||t.gates?.length!==2||!t.gates.every(i=>i.center?.isVector3&&i.face?.n)||!P0(t.item)||or[t.level].duel&&(!t.bot?.eye?.isVector3||!t.bot.dir?.isVector3||!P0(t.bot.ball)||t.bot.gates?.length!==2||!t.bot.gates.every(i=>i.center?.isVector3&&i.face?.n)||!Number.isInteger(t.bot.phase)||t.bot.phase<0||t.bot.phase>13))throw Error("match");return t}function xf(){try{return FM(localStorage.getItem(L0))}catch{return null}}function D0(n){try{return localStorage.setItem(L0,UM(n)),!0}catch{return!1}}function vf(n){let e=document.createElement("section");e.className="pilot",e.id="pilot"+(n+1),e.setAttribute("aria-label","\u0418\u0433\u0440\u043E\u043A "+(n+1)),e.innerHTML=`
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
    <div class="pilot-keys"><b class="orange">RT \xD76</b><b class="blue">LT \xF76</b></div>`;let t=T=>e.querySelector(T),i=document.getElementById("aim").cloneNode(!0);i.removeAttribute("id"),i.className="pilot-aim";let s="arc-"+n;i.querySelector("defs path").id=s;for(let T of i.querySelectorAll("use"))T.setAttribute("href","#"+s);e.appendChild(i),document.getElementById("duo").appendChild(e);let r=t("h2"),o=t(".pilot-scale"),a=t(".pilot-stats use"),l=t(".pilot-air"),c=t(".pilot-notice"),h=t(".pilot-action"),u=t(".pilot-jet"),f=u.querySelector("span");function d(T,A){T.textContent!==A&&(T.textContent=A)}let m=t(".pilot-keys .orange"),x=t(".pilot-keys .blue"),g=t(".pilot-race"),p=document.createElement("span"),y=document.createElement("b"),S=document.createElement("b");y.setAttribute("aria-label","\u0412\u0430\u0448 \u043A\u0443\u0431"),S.setAttribute("aria-label","\u041A\u0443\u0431 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430"),g.append(y,p,S);function v({graviton:T,negative:A,keys:b,task:E,size:M,crouched:_,flight:w,message:I,action:D,remaining:U,ready:F,gates:B,shot:q,side:k,locked:j,race:le,our:ce,rival:Te}){e.classList.toggle("magnetic",T),e.classList.toggle("repel",A),g.hidden=!le,le&&(d(p,le),d(y,ce==="1:1"?"":ce),d(S,Te==="1:1"?"":Te)),d(m,b.orange+(T?" \u0422\u044F\u0433\u0430":" \xD76")),d(x,b.blue+(T?" \u0422\u043E\u043B\u0447\u043E\u043A":" \xF76")),d(r,E),d(o,M),o.classList.contains("crouching")!==_&&(o.classList.toggle("crouching",_),a.setAttribute("href",_?"#crouch":"#person")),d(l,w),d(c,I),d(h,D),u.hidden=!U&&!F,u.hidden||d(f,F?"\u0414\u0435\u0440\u0436\u0438\u0442\u0435 "+b.jump:(Math.ceil(10*U)/10).toFixed(1).replace(".",",")+" \u0441"),i.classList.toggle("orange-on",B[0].placed),i.classList.toggle("blue-on",B[1].placed),i.classList.toggle("locked",j),i.classList.toggle("flash",q>.65),q>.65&&(i.dataset.shot=k?"blue":"orange")}return{root:e,render:v,jet:u,speed:t(".run-speed")}}function U0(n,e,t,i){let s=n.pressed;if(s("menu")||s("crouch")||s("select")){t();return}let r=Array.from(e.querySelectorAll("[data-tab]")),o=r.findIndex(u=>u.classList.contains("active"));if(s("air")||s("zoom")){let u=r[(o+(s("air")?-1:1)+r.length)%r.length];i(u.dataset.tab),u.focus();return}let a=[...e.querySelectorAll("button:enabled,input:enabled")].filter(u=>u.getClientRects().length),l=document.activeElement,c=Number(s("right"))-Number(s("left"));if(c&&l?.type==="range"){l.value=Number(l.value)+c*5,l.dispatchEvent(new Event("input"));return}let h=Number(s("down"))-Number(s("up"))||c;if(h){let u=a[(a.indexOf(l)+h+a.length)%a.length];u?.focus(),u?.scrollIntoView({block:"nearest"})}else s("jump")&&(a.includes(l)?l.click():t())}var z=n=>document.getElementById(n),as=z("world"),gt=z("panel"),Si=n=>'<svg><use href="#'+n+'"/></svg>',vt=o0(),fo=document.documentElement.hasAttribute("data-demo"),ft=!matchMedia("(any-pointer:fine) and (any-hover:hover)").matches&&(matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0&&matchMedia("(hover:none)").matches);document.body.classList.toggle("mobile",ft);var yf=(n,e)=>{if(fo)return e;try{return JSON.parse(localStorage.getItem("px."+n))??e}catch{return e}},wa=(n,e)=>{if(!fo)try{localStorage.setItem("px."+n,JSON.stringify(e))}catch{}};function NM(){let n=new wl({canvas:as,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.autoClear=!1;let e=new en,t=new Map,i=r0(),s=Jh(e,n,ft),r=Jh(e,n,ft,{bot:!0}),o=Nm(n,[...s.parts,...r.parts]),a=t0(e,n,s.parts,r.parts),l=d0(e,i.primary),c=new Ct;c.add(i.primary,i.cube),e.add(c),zl(e);let h=Ym(e),u=null,f=()=>+!!M[0].placed+2*+!!M[1].placed,d=new Set,m=new Set(yf("cleared",[])),x=ue(),g=h0(),p=nm(window,Kn),y=[],S=cr(),v=!1,T=!1,A=!1,b=null,E=-1,M,_=[],w,I=0,D,U=!1,F=0,B=0,q=0,k=null,j=null,le=45,ce=!1,Te=null,se=null,Q={sens:75,smooth:ft?28:0,fov:62,vol:45,tips:!0,...yf("settings",{})},Y=(R,G)=>{R.textContent!==G&&(R.textContent=G)},H=qm({onImpulse(R){gt.open||$.motion.impulse(R)},onStatus(R){z("online").hidden=!1,Y(z("online"),R)},onGates(R){R.forEach((G,ne)=>{G.placed&&(!M?.[ne]?.placed||G.center.distanceToSquared(M[ne].center)>1e-8)&&s.pulse(ne,!0)}),M=R,Be(!1)}}),W=!H,ee=H||fo?null:xf(),pe=0,oe="",he=null,Ie=[],N=0,Ke=null,Ae=!1,Pe=!1,Le=!1,xt=ue(0,2.38,-3.65),we=[vf(0),vf(1)],je=ef(z("hud"),()=>{X()&&($.grab(),jn())}),wt=we.map(R=>ef(R.root,()=>{})),$=ze(0),P=em(as,{look:(R,G)=>{W||$.look(R,G)},fire:R=>{W||$.fire(R)},pause:On,activate:()=>re(!1)});function C(){let R=v&&innerHeight>innerWidth;document.body.classList.toggle("stacked",R);let G=v&&!R?innerWidth/2:innerWidth,ne=R?innerHeight/2:innerHeight,Se=v?165e4:ft?116e4:245e4;n.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt(Se/(innerWidth*innerHeight)),ft?1.85:1.75)),n.setSize(innerWidth,innerHeight,!1),W&&Ke?.resize(),$.resize(0,R?ne:0,G,ne),v&&b.resize(R?0:G,0,G,ne)}function Z(){$.updateLens(),v&&b.updateLens()}function ae(){for(let R of["sens","smooth","fov","vol","tips"]){let G=z(R),ne=G.type==="checkbox";ne?G.checked=Q[R]:(G.value=Q[R],Y(z(R+"Out"),G.value+(R==="fov"?"\xB0":R==="smooth"?" \u043C\u0441":"%"))),G.oninput=()=>{Q[R]=ne?G.checked:Number(G.value),wa("settings",Q),ae(),R==="vol"&&vt.play("click")}}vt.setVolume(Q.vol/100),z("audio").innerHTML=Si(Q.vol>0?"volume":"muted"),z("audio").setAttribute("aria-pressed",Q.vol>0),Z()}function fe(){Q.vol&&(le=Q.vol),Q.vol=Q.vol?0:le,wa("settings",Q),ae(),vt.play("click")}function re(R){z("routes").hidden=!R,z("player").setAttribute("aria-expanded",R)}function Ge(){r.sync(he?.gates||[]),Ie=he?.gates.every(R=>R.placed)?_.concat(he.gates):_}let _e=R=>he&&Ie[R]===he.gates[R&1]?r:s;function Be(R=!0){$.resetLaps(),v&&b.resetLaps(),_=M.every(G=>G.placed)?M:[],he&&wm(he,M),s.sync(M),Ge(),$.updateRoutes(),R&&H?.sendGates(M),_.length&&w.mode==="float"&&Mi({face:An,center:w.p},_)!==-1&&ye()}function Ve(){M=Uh().map(R=>({...R,placed:!1})),Be(),V("\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0435 \u0434\u0432\u0430 \u043F\u043E\u0440\u0442\u0430\u043B\u0430")}function me(){xe(3),M=[4,5].map(R=>({face:Zt[R],center:ue(la.x,R===4?0:oi,la.z),placed:!0})),Be(),s.pulse(0,!0),s.pulse(1,!0),$.aim.reset(0,-1.365),W&&(Ke?.release(),document.body.classList.remove("welcome"),z("opening").hidden=!0,W=!1),gt.open?fi():jn()}function xe(R,G,ne=Pe&&R===0){Pe=ne&&R===0,Pe||(Le=!1),I=R,D={...or[I]},oe="",z("result").hidden=!0,he=D.duel?bm():null,document.body.classList.toggle("racing",!!he),z("raceHud").hidden=!he,z("receiver").setAttribute("aria-label",he?"\u0424\u0438\u043D\u0438\u0448":"\u041F\u0440\u0438\u0451\u043C\u043D\u0438\u043A"),pe=0,R===3&&G!==void 0&&(D.type=G),(!H||!M)&&(M=Uh().map(Se=>({...Se,placed:R!==3||!!H}))),s.reset(),r.reset(),u=null,w=Rl(D),E=-1,F=B=0,U=!1,ce=!1,Pe&&w.p.copy(xt),p.clear(),d.clear(),se=null,x.setScalar(0),z("tzoom").setAttribute("aria-pressed",!1),$.reset(),v&&b.reset(),a.stage(he?0:R),Be(!1),i.primary.visible=!w.type,i.cube.visible=!!w.type,z("next").hidden=!0,$e(),Ue(),ft&&R===3?(z("progress").onclick=()=>xe(3,1-w.type),z("progress").style.pointerEvents="auto",z("progress").style.cursor="pointer"):(z("progress").onclick=null,z("progress").style.pointerEvents="none")}function $e(){let R=T?S.orange:ft?"\xD76":"\u041B\u041A\u041C",G=T?S.blue:ft?"\xF76":"\u041F\u041A\u041C",ne=T?S.grab:ft?"\xAB\u041F\u0440\u0438\u0442\u044F\u043D\u0443\u0442\u044C\xBB":"Q",Se=T?S.orange:ft?"\xAB\u0411\u0440\u043E\u0441\u0438\u0442\u044C\xBB":"\u041B\u041A\u041C";Y(z("tip"),[Pe?"\u041F\u0440\u0438\u0442\u044F\u043D\u0438\u0442\u0435 \u043A\u0443\u0431 ("+ne+"), \u043D\u0430\u0432\u0435\u0434\u0438\u0442\u0435\u0441\u044C \u043D\u0430 \u0431\u0435\u043B\u044B\u0439 \u043F\u043E\u0440\u0442\u0430\u043B \u0438 \u0431\u0440\u043E\u0441\u044C\u0442\u0435 \u0435\u0433\u043E ("+Se+").":"\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0431\u0435\u043B\u044B\u0439 \u043F\u043E\u0440\u0442\u0430\u043B \u043F\u043E\u0434 \u043A\u0443\u0431\u043E\u043C ("+R+").","\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0442\u0451\u043C\u043D\u043E-\u0441\u0438\u043D\u0438\u0439 \u043F\u043E\u0440\u0442\u0430\u043B \u043F\u043E\u0434 \u043A\u0443\u0431\u043E\u043C ("+G+"). \u0411\u0440\u043E\u0441\u044C\u0442\u0435 \u043A\u0443\u0431 \u0432 \u0437\u0435\u043B\u0451\u043D\u044B\u0439 \u043A\u0432\u0430\u0434\u0440\u0430\u0442.","\u0414\u0432\u0430\u0436\u0434\u044B \u0431\u0440\u043E\u0441\u044C\u0442\u0435 \u043A\u0443\u0431 \u0432 \u0431\u0435\u043B\u044B\u0439 \u043F\u043E\u0440\u0442\u0430\u043B ("+R+"). \u0412\u0435\u0440\u043D\u0438\u0442\u0435 \u0435\u0433\u043E \u0441 \u043F\u043E\u043C\u043E\u0449\u044C\u044E "+ne+".","\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u2014 "+(T?"\u2191":ft?"\u043A\u043D\u043E\u043F\u043A\u0430 \u21BB":"C")+".","\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u0435 \u0436\u0451\u043B\u0442\u044B\u0439 \u043A\u0443\u0431 ("+G+"), \u043F\u0440\u0438\u0442\u044F\u043D\u0438\u0442\u0435 ("+ne+") \u0438 \u0431\u0440\u043E\u0441\u044C\u0442\u0435 \u043D\u0430 \u043A\u0440\u0430\u0441\u043D\u0443\u044E \u043F\u043E\u0434\u0441\u0442\u0430\u0432\u043A\u0443 ("+Se+") \u0440\u0430\u043D\u044C\u0448\u0435 \u0440\u043E\u0431\u043E\u0442\u0430."][I])}function Ue(){N=F+4;let R=w.exponent===D.need;if(he){Y(z("task"),R?"\u041D\u0430 \u043A\u0440\u0430\u0441\u043D\u0443\u044E \u043F\u043E\u0434\u0441\u0442\u0430\u0432\u043A\u0443":D.title),z("progress").hidden=!0;return}Y(z("task"),U?"\u0418\u0441\u043F\u044B\u0442\u0430\u043D\u0438\u0435 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u043E":I>0&&R?"\u0414\u043E\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043A\u0443\u0431 \u043D\u0430 \u043F\u0440\u0438\u0451\u043C\u043D\u0438\u043A":D.title),z("progress").hidden=U||I<2,Y(z("progress"),I===3?T?"\u2191  \xB7  \u041F\u0440\u0435\u0434\u043C\u0435\u0442":ft?"\u041F\u0440\u0435\u0434\u043C\u0435\u0442 \u21BB":"C  \xB7  \u041F\u0440\u0435\u0434\u043C\u0435\u0442":R?"6:1":w.exponent+1+" / 2")}function Ee(){U=!0,m.add(I),wa("cleared",[...m]),vt.play("success"),Ue(),z("next").hidden=!1,Y(z("next").querySelector("span"),I===2?"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C":"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u043A\u0430\u043C\u0435\u0440\u0430")}function st(R,G){let ne=G&1,Se=_e(G);R==="limit"?(V(ne?"\u041C\u0438\u043D\u0438\u043C\u0443\u043C 1:6":"\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C 6:1"),vt.play("deny")):R==="enter"?(Se.pulse(ne),v||$.setSide(ne)):R==="pass"?(Se.pulse(1-ne),vt.play("pass",ne),he||V(Fn(w.exponent-1+2*ne)+"  \u2192  "+Fn(w.exponent),1.4),Ue(),!U&&I===0&&w.exponent===D.need&&Ee()):vt.play(R)}function V(R,G){$.notice(R,G),v&&b.notice(R,G)}function ye(){u=null,E=-1,w.mode="free",w.v.setScalar(0),w.flight=0,w.cooldown=0,vt.play("drop")}function be(R,G,ne){let Se=z("action");Se.hidden=!G||!Q.tips&&(ft||P.active||T),k=ne,G&&Se.dataset.state!==R+G&&(Se.dataset.state=R+G,Se.innerHTML="<kbd>"+R+"</kbd>"+G)}function ze(R){let G=new zt(62,1,.024,70);G.rotation.order="YXZ";let ne=ar(),Se=s0(),Oe=jm(Se.scene,Se.camera);zl(ne.root),e.add(ne.root),ne.root.visible=!1;let We=jp(),Xe=Dl(G.position),yt=ue(),Ti=we[R],_t=new ut,$t=0,Vt=0,Ht=0,jt=0,In=0,rt=bi(),Qn=!1,mo=3,Ei=-1,gr=null,Aa="",Fe=om(),_f=Xh(e),Et=!1,Us="",xr=!1,Hi=-1,go=!1,Mf="armory."+R,xo=cm(yf(Mf,null)),bf=()=>xo[Number(Et)],vo=()=>lm(xo,Number(Et)),iu=()=>Zp(w,G.position,yt,Ie,vo().reach),Pt=fm((K,Me)=>{if(Me){let Je=xo[Number(K)],{kind:qe,index:Ft}=Me;Je[qe]=qe==="mod"&&Je.mod===Ft?0:Ft,wa(Mf,xo)}F0(K),vt.play("click"),!Pt.active&&!R&&!ft&&!T&&!P.active&&jn()});function su(){R||v||(z("hud").classList.toggle("magnetic",Et),z("fieldLegend").hidden=!Et,z("fieldReadout").hidden=!0,z("tgrow").innerHTML=Et?Si("pull-mark"):"\xD76",z("tshrink").innerHTML=Et?Si("push-mark"):"\xF76",z("tgrow").setAttribute("aria-label",Et?"\u041F\u0440\u0438\u0442\u044F\u043D\u0443\u0442\u044C":"\u0411\u0435\u043B\u044B\u0439 \u043F\u043E\u0440\u0442\u0430\u043B"),z("tshrink").setAttribute("aria-label",Et?"\u041E\u0442\u0442\u043E\u043B\u043A\u043D\u0443\u0442\u044C":"\u0422\u0451\u043C\u043D\u043E-\u0441\u0438\u043D\u0438\u0439 \u043F\u043E\u0440\u0442\u0430\u043B"),z("armory").setAttribute("aria-pressed",String(Et)))}function Sf(){Xe.releaseJump(),Pt.close(!1),Fe.cancel(),xr=!1,Hi=-1,go=!1,_f.group.visible=!1,Us=""}function F0(K){Fe.cancel(),xr=!1,Us="",Et=K,Et&&yo(!1),su()}function wf(K){Pt.active||W||oe||gt.open||(Fe.cancel(),We.cancel(),re(!1),R||P.clearMotion(),Pt.open(v?Ti.root:z("hud"),K,Et,M,xo))}function Tf(K){return K==="robot"?he:K==="local"?v?(R?$:b).playerPose():null:H?.peers.get(K)}function ru(){let K=[];return he&&K.push(["robot",he]),v&&K.push(["local",Tf("local")]),H&&K.push(...H.peers),Em(G.position,yt,K,!!he,[["cube",w],["rivalCube",he?.ball]])}function Ef(K,Me){if(Pt.active||gt.open||W||oe)return;Gi();let Je=ru();Fe.start(Je,K?-1:1,vo()),Us=Me,xr=!1,Ht=1,vt.play("link",K)}function ou(K,Me){if(!(Us!==Me||!Fe.active||+(Fe.polarity<0)!==K)){if(Fe.age<.064){xr=!0;return}Fe.release(),xr=!1,Us="",vt.play("unlink")}}function N0(K){if(!Fe.active)return;let Me=Fe.target,Je=Me==="cube"?w:Me==="rivalCube"?he?.ball:null;if(Je){if(!Am(Je,G.position,yt,Fe.polarity,K,vo().cube)){Fe.cancel();return}Fe.point.copy(Je.p)}else if(Me!=null){let Ft=Tf(Me);if(!Ft){Fe.cancel();return}Wh(Ft,Fe.point)}let qe=Fe.step(K,G.position,rt,Xe,yt);qe&&!Je&&(Me==="robot"?so(he).impulse(qe):Me==="local"?(R?$:b).motion.impulse(qe):H?.impulse(Me,qe)),xr&&Fe.age>=.064&&ou(+(Fe.polarity<0),Us)}function B0(K,Me){if(Us==="pad"&&Fe.active&&!K?.down(Fe.polarity>0?"orange":"blue")&&ou(+(Fe.polarity<0),"pad"),!K||gt.open||W||oe){Hi=-1,go=!1,Pt.source==="pad"&&Pt.close(!1);return}if(Math.hypot(K.lookX,K.lookY)<=.11&&(go=!1),K.down("travel")){if(Hi<0&&(Hi=0),Hi+=Me,Hi>=.19&&wf("pad"),Pt.source==="pad"&&Math.hypot(K.lookX,K.lookY)>.11)go=!0,Pt.point(148*K.lookX,148*K.lookY,!0);else if(Pt.source==="pad")for(let Je of["up","down","left","right"])K.pressed(Je)&&Pt.key("Arrow"+Je[0].toUpperCase()+Je.slice(1))}else Hi>=0&&(Pt.source==="pad"?Pt.close():Pt.active||Df(),Hi=-1)}function au(K){_f.update(Fe,rt.body,F,ne,K?G:null,K?Se:null)}function Af(){let K=Fe.active?Fe:ru(),Me=K.target,Je=Me==="cube"||Me==="rivalCube"?"\u041A\u0443\u0431":Me==="robot"?"\u0421\u043E\u043F\u0435\u0440\u043D\u0438\u043A":Me!=null?"\u0418\u0433\u0440\u043E\u043A":Fe.active?Fe.polarity<0?"\u0422\u043E\u043B\u0447\u043E\u043A":Fe.slack>.12?"\u041F\u0440\u043E\u0432\u0438\u0441\u0430\u043D\u0438\u0435":"\u0422\u044F\u0433\u0430":"\u0417\u0430\u0446\u0435\u043F",qe=K.point.distanceTo(G.position);return Je+"  \xB7  "+qe.toFixed(1).replace(".",",")+" \u043C"}let Fs=()=>w.mode==="held"&&E===R;function O0(K,Me,Je,qe){_t.set(K,Me,Je,qe),G.aspect=Je/qe,vr()}function z0(){Sf(),Ra=0,Et=!1,su(),rt=bi(),Qn=!1,G.near=rt.near,Vt=D.side||0,Ht=In=jt=$t=0,Ei=-1,gr=null,Xe.reset(),G.position.copy(la),R?(G.position.x=$.camera.position.x<0?2.45:-2.45,We.reset(Math.atan2(G.position.x,la.z),-.196)):(We.reset(),cu(),yo(!1),uu(),Lf(),Pe&&(G.position.set(0,pt+rt.eye,0),We.reset(0,Math.atan2(xt.y-G.position.y,-xt.z)))),vr(),Gi()}function vr(){let K=It.radToDeg(2*Math.atan(Math.tan(It.degToRad(Q.fov*.5))*Math.max(1,1.17/G.aspect)));G.fov=Math.min(110,K)*(1-.36*In),G.updateProjectionMatrix()}function Ns(K,Me=1.85,Je=null){gr=Je,Ei=F+Me,Aa=K,R||(Y(z("notice"),K),z("notice").hidden=!1)}function Ca(){if(!R)for(let[K,Me]of["viaOrange","viaBlue"].entries()){let Je=z(Me),qe=_.length&&!ai(M[K],rt);Je.disabled=!_.length||!!qe,Y(Je.querySelector("span"),(qe?"\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B ":"\u041F\u0440\u043E\u0439\u0442\u0438 ")+(K?"\xF76":"\xD76"))}}function Cf(K){let Me=!Xe.crouched&&ai(K,bi(rt.step,1)),Je=T||v?"\u041D\u0430\u0436\u043C\u0438\u0442\u0435 "+cr(y[R]?.id).crouch+", \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u0438\u0441\u0435\u0441\u0442\u044C":ft?"\u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u043F\u0440\u0438\u0441\u0435\u0441\u0442\u044C":"\u041D\u0430\u0436\u043C\u0438\u0442\u0435 B, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u0438\u0441\u0435\u0441\u0442\u044C";Ns(Me?"\u041F\u043E\u0440\u0442\u0430\u043B \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B. "+Je:"\u041F\u043E\u0440\u0442\u0430\u043B \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B",1.85,K),vt.play("deny")}function cu(){R||(Y(z("playerScale"),Fn(rt.step)),z("player").dataset.color=rt.step===0?"base":rt.step>0?"orange":"blue",z("player").style.setProperty("--person-size",1+rt.step*.06),[...z("ticks").children].forEach((K,Me)=>K.classList.toggle("lit",Me===4+rt.step)))}function lu(K){return!Xe.crouched&&!!(K?.down("sprint")||!R&&(d.has("ShiftLeft")||d.has("ShiftRight")||x.length()>.96))}let Ra=0,yr=0;function Rf(K=0){Pt.active||gt.open||W||oe||Xe.pressing||(yr=K,Xe.beginJump())}function If(K=0){if(Pt.active||gt.open||W||oe){Xe.releaseJump();return}if(y[R]?.down("jump")||!R&&(d.has("Space")||se!==null))return;let Me=yr&&K?Math.max(0,K-yr)*.001:0;Xe.finishJump(rt,lu(y[R]),Me)&&vt.play("jump",Xe.jumps-1)}function uu(){if(R)return;let K=Xe.crouched;z("tcrouch").setAttribute("aria-pressed",K),z("player").querySelector("use").setAttribute("href",K?"#crouch":"#person"),z("player").classList.toggle("crouching",K)}function Pf(){Xe.toggleCrouch(),uu()}function Lf(){let K=Xe.jetRemaining,Me=Xe.jumps===2&&!Xe.jetUsed,Je=Xe.thrust>0,qe=K>0||Me&&Q.tips;if(z("jet").hidden=!qe,qe&&(z("jet").classList.toggle("ready",Me),z("jet").classList.toggle("burning",Je),Y(z("jetTime"),Me?"\u0414\u0435\u0440\u0436\u0438\u0442\u0435 "+(T?S.jump:ft?"\u2191":"\u043F\u0440\u043E\u0431\u0435\u043B"):(Math.ceil(K*10)/10).toFixed(1).replace(".",",")+" \u0441"),z("jetTrack").firstChild.style.transform="scaleX("+K/Oh+")"),ft){let Ft=z("tjump"),lt=Je?"active":K>0||Me?"ready":"jump";Ft.dataset.state!==lt&&(Ft.dataset.state=lt,Ft.querySelector("use").setAttribute("href",lt==="jump"?"#jump":"#jetpack"),Ft.setAttribute("aria-label",lt==="jump"?"\u041F\u0440\u044B\u0436\u043E\u043A":"\u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439\u0442\u0435 \u0434\u043B\u044F \u0442\u044F\u0433\u0438"))}}function yo(K=!Qn){K&&Et||(Qn=K,!R&&(z("mode").setAttribute("aria-pressed",K),z("depth").hidden=!K,re(!1)))}function hu(K){mo=Ze(Math.round((mo+K)*10)/10,.5,16)}let Ia=()=>Qn?Xp(G.position,yt,mo):Wp(to(G.position,yt));function _o(K,Me=!1,Je=_){if(K<0)return;let qe=K&1;if(!Je.length){Ns("\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0435 \u043E\u0431\u0430 \u043F\u043E\u0440\u0442\u0430\u043B\u0430");return}let Ft=rt.step,lt=Xe.cross(Je,K,rt,yt,We.yaw,Me);if(!lt){Cf(Je[K]);return}Fe.cancel(),rt=lt.player,Ca();let{pose:ei}=lt;G.near=rt.near,jt=0,We.reset(ei.yaw,ei.pitch),Gi(),vr(),Fs()&&(u=null,w.p.copy(ua(w,G.position,yt))),Vt=qe,cu(),vt.play("pass",qe);let Ai=_e(K);if(Ai.pulse(1-qe),Me){$t++,Ei=0;return}re(!1),$t=0,v||(z("warp").style.setProperty("--tint",Ai===r?qe?"#cf72ff":"#45ffc9":qe?"#2543bb":"#ffffff"),z("warp").getAnimations().forEach(us=>us.cancel()),z("warp").animate([{opacity:.96},{opacity:0}],{duration:430,easing:"ease-out"})),Ns(Ft===rt.step?"\u041F\u0440\u0435\u0434\u0435\u043B \u0440\u043E\u0441\u0442\u0430  \xB7  "+Fn(rt.step):Fn(Ft)+"  \u2192  "+Fn(rt.step),1.45)}function Gi(){G.rotation.set(We.pitch,We.yaw,Ra,"YXZ"),G.updateMatrixWorld(),G.getWorldDirection(yt)}function k0(K,Me,Je=!1){if(Pt.active){Pt.source!=="tap"&&Pt.point(K,Me);return}let qe=Je?Ze(2.23/Math.min(innerWidth,innerHeight),.0026,.007):.00225;We.add(K,Me,qe*Q.sens/75*(1-.45*In)),Q.smooth||We.update(0,0)}function V0(K=As(G.position,yt,Ie)){if(!he||w.exponent!==-1||yt.y>=-1e-5)return null;let Me=(nn.y-G.position.y)/yt.y;if(Me<=0||Me>=K.distance)return null;let Je=G.position.clone().addScaledVector(yt,Me);return Yn(Je,w.r)?Je:null}function fu(){if(!Fs())return;let K=V0();K&&K.distanceTo(G.position)<=3.25&&w.p.copy(K).setY(nn.y+w.r+.04),ye()}function Mo(K=!1){if(w.mode==="pass")return;if(w.mode==="held"&&E!==R){Ns("\u041F\u0440\u0435\u0434\u043C\u0435\u0442 \u0443 \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u0430");return}if(Gi(),Fs()&&!K){fu();return}if(!K&&!iu()){Ns("\u041D\u0430\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0440\u0438\u0446\u0435\u043B \u043D\u0430 \u043A\u0443\u0431 \u0438\u043B\u0438 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 "+(T?cr(y[R]?.id).grab:"Q"));return}E=R,w.mode="held",w.v.setScalar(0),w.flight=0,w.cooldown=0,rr(w.p,w.r);let Me=ua(w,G.position,yt);u=Zm(w,Me,K,vo().pullTime),Fe.target==="cube"&&Fe.cancel(),Ei=0,vt.play("grab")}function bo(K,Me=!1,Je="mouse"){if(Pt.active)return;if(Et&&!Me&&Je!=="item"){Ef(K,Je);return}if(w.mode==="pass")return;if(Gi(),re(!1),Fs()&&!Me){let Ft=As(G.position,yt,Ie);if(K===1){fu();return}let lt=Mi(Ft,Ie);lt!==-1&&(Vt=lt&1),Al(w.p,ua(w,G.position,yt),w.r),u=null,E=-1,no(w,G.position,yt,Ie,he?Yn:null,vo().throwSpeed),vt.play("throw"),Ht=1;return}let qe=Ia();qe.placed=!0,qp(M,K,qe),Be(),Vt=K,Ht=1,R||(z("aim").dataset.shot=K?"blue":"orange"),s.pulse(K,!0),vt.play("place",K),Ei=0}function Df(){Gi();let K=Mi(As(G.position,yt,Ie),Ie);K<0?Ns("\u041D\u0430\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0440\u0438\u0446\u0435\u043B \u043D\u0430 \u043F\u043E\u0440\u0442\u0430\u043B"):_o(K,!1,Ie)}function Pa(K,Me,Je){let qe=Me.clone().project(G);K.hidden=qe.z>1||qe.z<0||Math.abs(qe.x)>.97||Math.abs(qe.y)>.88,K.hidden||(K.style.left=(qe.x*.5+.5)*100+"%",K.style.top="calc("+(1-qe.y)*50+"% - "+Je+"px)")}function H0(K,Me){let Je=v?Ti.speed:z("running");Je.hidden=!lu(y[R]),Je.hidden||(Y(Je,(Xe.wall?"\u25B0  ":"")+"\xD7"+Xe.multiplier),Je.classList.toggle("wall",!!Xe.wall));let qe=Fs(),Ft=As(G.position,yt,Ie),lt=Mi(Ft,Ie);if(!R){let Gt=Pe&&!U;if(document.body.classList.toggle("briefing",Gt||F<N),z("lessonTarget").hidden=!0,Gt){let yn=T?"\u041F\u0440\u0430\u0432\u044B\u0439 \u0441\u0442\u0438\u043A":ft?"\u041F\u0440\u043E\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0430\u043B\u044C\u0446\u0435\u043C":"\u041C\u044B\u0448\u044C",fn=T?Me?S.use:S.grab:ft?"":Me?"E":"Q",So=T?S.orange:ft?"\u0411\u0440\u043E\u0441\u0438\u0442\u044C":"\u041B\u041A\u041C",di=Et&&qe?"\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043F\u043E\u0440\u0442\u0430\u043B\u044C\u043D\u0443\u044E \u043F\u0443\u0448\u043A\u0443":Et&&Fe.active&&Fe.target==="cube"&&Fe.polarity>0&&!Me?"\u041F\u043E\u0434\u0442\u044F\u043D\u0438\u0442\u0435 \u043A\u0443\u0431 \u0431\u043B\u0438\u0436\u0435":w.mode==="pass"||w.flight?"\u0423\u0432\u0435\u043B\u0438\u0447\u044C\u0442\u0435 \u043A\u0443\u0431":_.length?w.mode!=="held"?(fn?fn+" \xB7 ":"")+(Me?"\u0412\u0437\u044F\u0442\u044C \u043A\u0443\u0431":"\u041F\u0440\u0438\u0442\u044F\u043D\u0443\u0442\u044C \u043A\u0443\u0431"):lt===0?ft?"\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u0411\u0440\u043E\u0441\u0438\u0442\u044C\xBB":So+" \xB7 \u0411\u0440\u043E\u0441\u0438\u0442\u044C \u043A\u0443\u0431":yn+" \xB7 \u0412 \u0431\u0435\u043B\u044B\u0439 \u043F\u043E\u0440\u0442\u0430\u043B":"\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043E\u0431\u0430 \u043F\u043E\u0440\u0442\u0430\u043B\u0430";Y(z("task"),di),!v&&_.length&&qe&&!u&&lt!==0&&Pa(z("lessonTarget"),M[0].center,0)}}gr&&(!Ie.includes(gr)||ai(gr,rt))&&(Ei=-1,gr=null),qe&&lt!==-1&&(Vt=lt&1);let ei=(w.mode==="free"||w.mode==="float")&&(w.exponent===-1||yt.dot(w.p.clone().sub(G.position).normalize())>.965);if(v){let Gt=cr(y[R].id),yn=w.mode==="held"&&!qe,fn="";Et?fn=Af():U?fn="\u2191  \u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u043A\u0430\u043C\u0435\u0440\u0430":qe?fn=Gt.orange+"  \u0411\u0440\u043E\u0441\u0438\u0442\u044C   \xB7   "+Gt.blue+"  \u041F\u043E\u043B\u043E\u0436\u0438\u0442\u044C":lt>=0?fn=ai(Ie[lt],rt)?"R3  \u041F\u0440\u043E\u0439\u0442\u0438 "+(lt&1?"\xF76":"\xD76"):"\u041F\u043E\u0440\u0442\u0430\u043B \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B":yn?fn="\u041F\u0440\u0435\u0434\u043C\u0435\u0442 \u0443 \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u0430":Me?fn="":ei&&(fn=Gt.grab+"  \u041F\u0440\u0438\u0442\u044F\u043D\u0443\u0442\u044C"),Ti.render({graviton:Et,negative:Fe.active&&Fe.polarity<0,keys:Gt,task:z("task").textContent,size:Fn(rt.step),crouched:Xe.crouched,race:he?ma(F).split(",")[0]:"",our:Fn(w.exponent),rival:he?Fn(he.ball.exponent):"",flight:Qn?"\u0412 \u0432\u043E\u0437\u0434\u0443\u0445\u0435  \xB7  "+Ia().distance.toFixed(1).replace(".",",")+" \u043C":"",message:Ei>=F?Aa:"",action:K?"\xD7"+$t:Q.tips||U?fn:"",ready:Xe.jumps===2&&!Xe.jetUsed,remaining:Xe.jetRemaining,gates:M,side:Vt,shot:Ht,locked:qe?lt!==-1:Me&&!yn});return}Lf();let Ai=p.held&&Xe.crouched&&Q.tips&&Ei<F;z("notice").hidden=!Ai&&Ei<F,z("notice").hidden||Y(z("notice"),Ai?"\u041E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435 Ctrl \xB7 \u041F\u0440\u0438\u0441\u0435\u0434 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F":Aa),z("hud").classList.toggle("in-flight",K);let us=he&&w.exponent===-1&&!qe&&!K&&_e(lt)!==r;if(z("hud").classList.toggle("at-gate",!Et&&lt>=0&&!qe&&!us&&(P.active||ft||T)),z("laps").hidden=!K,K&&Y(z("laps").querySelector("span"),"\xD7"+$t),z("travel").hidden=Et||lt<0||K||us,lt>=0){let Gt=ai(Ie[lt],rt);z("travel").disabled=!Gt,z("travel").classList.toggle("beneath",Ie[lt].face===Xn),z("travel").style.color=Gt?_e(lt)===r?lt&1?"#dc95ff":"#45ffc9":lt&1?"var(--blue-gate)":"var(--white-gate)":"#ffbb91",Y(z("travel").querySelector("span"),Gt?lt&1?"\u041F\u0440\u043E\u0439\u0442\u0438 \xF76":"\u041F\u0440\u043E\u0439\u0442\u0438 \xD76":"\u041F\u043E\u0440\u0442\u0430\u043B \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043C\u0430\u043B")}Qn&&Y(z("distance"),Ia().distance.toLocaleString("ru-RU",{maximumFractionDigits:1})+" \u043C"),z("aim").classList.toggle("locked",qe?lt!==-1:Me),z("aim").classList.toggle("orange-on",M[0].placed),z("aim").classList.toggle("blue-on",M[1].placed),z("edgeHint").hidden=!P.limited||P.pending||T,z("aim").classList.toggle("flash",Ht>.65),z("fieldReadout").hidden=!Et,z("aim").classList.toggle("repel",Et&&Fe.active&&Fe.polarity<0),Et&&(Y(z("fieldReadout"),Af()),z("fieldReadout").classList.toggle("negative",Fe.active&&Fe.polarity<0),z("aim").classList.toggle("locked",Fe.active));let hs="\u043A\u0443\u0431";if(ft){z("tgrow").classList.toggle("firing",Fe.active&&Fe.polarity>0),z("tshrink").classList.toggle("firing",Fe.active&&Fe.polarity<0),z("tdrop").hidden=!qe,z("tgrab").disabled=w.mode==="pass",Y(z("tgrab").querySelector("span"),qe?"\u0411\u0440\u043E\u0441\u0438\u0442\u044C":Me?"\u0412\u0437\u044F\u0442\u044C":"\u041F\u0440\u0438\u0442\u044F\u043D\u0443\u0442\u044C");let Gt=qe?"#arrow":Me?"#palm":"#pull-mark",yn=z("tgrab").querySelector("use");yn.getAttribute("href")!==Gt&&yn.setAttribute("href",Gt)}if(!ft&&!P.active&&!T)be("\u041B\u041A\u041C","\u0418\u0433\u0440\u0430\u0442\u044C",null);else if(Et){let Gt=Fe.active?Fe.target:ru().target,yn=Fe.active?Fe.polarity<0?"\u041E\u0442\u0442\u0430\u043B\u043A\u0438\u0432\u0430\u043D\u0438\u0435":Gt==null?"\u041E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0434\u043B\u044F \u0440\u044B\u0432\u043A\u0430":"\u041F\u0440\u0438\u0442\u044F\u0436\u0435\u043D\u0438\u0435":Gt==="cube"||Gt==="rivalCube"?"\u041F\u0440\u0438\u0442\u044F\u043D\u0443\u0442\u044C \u043A\u0443\u0431":Gt!=null?"\u041F\u0440\u0438\u0442\u044F\u043D\u0443\u0442\u044C \u0438\u0433\u0440\u043E\u043A\u0430":"\u0417\u0430\u0446\u0435\u043F\u0438\u0442\u044C\u0441\u044F";be(T?Fe.polarity<0&&Fe.active?S.blue:S.orange:Fe.polarity<0&&Fe.active?"\u041F\u041A\u041C":"\u041B\u041A\u041C",yn,null)}else if(qe){let Gt=lt!==-1&&jr(w.exponent,lt&1),yn=T?S.orange:ft?"\xD76":"\u041B\u041A\u041C",fn=Gt?lt&1?"\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u044C":"\u0423\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C":"\u0411\u0440\u043E\u0441\u0438\u0442\u044C";be(yn,fn,()=>bo(0))}else w.mode==="pass"||w.flight?be():he&&w.mode==="float"&&Ft.face===An&&Math.max(Math.abs(Ft.center.x-w.p.x),Math.abs(Ft.center.z-w.p.z))<.96?be(T?S.blue:ft?"\xF76":"\u041F\u041A\u041C","\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u044C",()=>bo(1,!0)):Me?be(T?S.use:"E",he?"\u0412\u0437\u044F\u0442\u044C":"\u0412\u0437\u044F\u0442\u044C "+hs,()=>Mo()):ei?be(T?S.grab:"Q","\u041F\u0440\u0438\u0442\u044F\u043D\u0443\u0442\u044C",()=>Mo(!0)):be();Pe&&!U&&_.length&&!Et&&(P.active||T||ft)&&be(),z("mark").hidden=!0,!Me&&!qe&&w.mode!=="pass"&&(w.exponent===-1||w.r<.04)&&!w.flight&&Pa(z("mark"),w.p.clone().add(ue(0,w.r+.035,0)),3),z("receiver").hidden=!0,he&&w.exponent===-1&&Pa(z("receiver"),nn.clone().add(ue(0,.38,0)),3),a.receiv.visible&&!U&&w.exponent===D.need&&Pa(z("receiver"),Ui.clone().add(ue(0,.41,0)),3),Y(z("mini"),(ft?"\u041A\u0443\u0431  ":"")+Fn(w.exponent)),z("legend").style.opacity=qe?".55":"1"}function G0(K){if(!K||Pt.active)return;let Me=K.pressed;Me("jump")&&Rf(),Me("crouch")&&Pf(),Me("air")&&yo(),Me("use")&&Mo(),Me("grab")&&Mo(!0),Me("orange")&&bo(0,!1,"pad"),Me("blue")&&bo(1,!1,"pad"),Me("left")&&_o(0),Me("right")&&_o(1),Qn&&!U?(Me("up")&&hu(.5),Me("down")&&hu(-.5)):Me("down")&&Ve()}function W0(K,Me,Je){let qe=(So,di)=>Number(d.has(So))-Number(d.has(di));!Pt.active&&!R&&(d.has("ArrowRight")||d.has("ArrowLeft")||d.has("ArrowUp")||d.has("ArrowDown"))&&We.add(qe("ArrowRight","ArrowLeft")*1.46,qe("ArrowDown","ArrowUp")*1.23,K*(1-.6*In)),Me&&!Pt.active&&Hi<0&&!go&&We.add(Me.lookX*3.15,Me.lookY*2.42,K*Q.sens/75*(1-.55*In)),We.update(K,Q.smooth),Gi();let Ft=ue(Me?.moveX||0,0,Me?.moveY||0);R||Ft.add(ue(qe("KeyD","KeyA")+x.x,0,qe("KeyS","KeyW")+x.z)),Ft.clampLength(0,1);let lt=lu(Me);Ft.applyAxisAngle(ue(0,1,0),We.yaw).multiplyScalar(rt.speed);let ei=!Xe.grounded&&Xe.velocity.y<-.4,Ai=Xe.blocked,us=rt.crouch;N0(K);let hs=!Pt.active&&!!(Me?.down("jump")||!R&&(d.has("Space")||se!==null));!hs&&Xe.pressing&&Me&&!Pt.active&&If();let Gt=yr&&yr<=q?Ze((Je-yr)*.001,0,K):K,yn=Xe.step(K,Ft,rt,Ie,w,he?Yn:null,lt,hs,We.yaw,Gt),fn=Xe.wall?Xe.wallSide*(Xe.wall==="x"?Math.cos(We.yaw):-Math.sin(We.yaw))*.115:0;if(Ra+=(fn-Ra)*(1-Math.exp(-K*10)),yn>=0){_o(yn,!0,Ie);return}rt.crouch!==us&&Ca(),Xe.blocked&&Ai!==Xe.blocked&&F>Ei&&Cf(Xe.blocked),Xe.grounded&&(jt+=Xe.speed*K,(jt>1.93||ei)&&(jt=0,vt.play("step")))}function X0(){let K=Fe.active?{point:Fe.point,normal:Fe.normal,polarity:Fe.polarity,active:!0,tension:Fe.tension,slack:Fe.slack,target:typeof Fe.target=="number"?Fe.target:null}:null;return{eye:G.position,yaw:We.yaw,pitch:We.pitch,body:rt.body,graviton:Et,cable:K,crouch:rt.crouch,thrust:Xe.thrust,drive:Xe.drive,skin:bf().skin,speed:Xe.speed,vertical:Xe.velocity.y,grounded:Xe.grounded,time:F,side:Vt,mask:f()}}function q0(K,Me,Je){let qe=Me?.down("zoom")||!R&&(d.has("KeyZ")||ce)?1:0;In!==qe&&(In=It.lerp(In,qe,1-Math.exp(-K*15)),Math.abs(In-qe)<.002&&(In=qe),vr()),Gi(),Ht=Math.max(0,Ht-K*4.25);let Ft=!Xe.grounded&&Xe.velocity.y<0&&Ie.some(di=>di.face.n.y>.99999)&&Ie.some(di=>di.face.n.y<-.99999),lt=Fs(),ei=w.mode==="pass"?null:Qh(G,w,_t.z,_t.w),Ai=!Pt.active&&!!ei&&!ei.edge&&iu(),us=v?cr(y[R].id).use:T?S.use:ft?"\u0412\u0437\u044F\u0442\u044C":"E",hs=Ai&&!Fe.active&&(Q.tips||Pe)&&!oe&&!W,Gt=v?wt[R]:je,yn=hs&&he?Qh(G,he.ball,_t.z,_t.w):null;Gt.update(lt?null:ei,_t.z,_t.w,hs,us,lt,yn),s.preview(Ia(),M,Et||Pe&&!U&&_.length&&w.mode==="float"||(!ft||T)&&Fs()||w.mode==="pass"||Ft&&!Qn&&Mi(As(G.position,yt,Ie),Ie)!==-1),Se.update(K,{time:F,aspect:G.aspect,speed:Xe.grounded?Math.min(1,Xe.speed/5):0,drive:Xe.drive,skin:Pt.preview??bf().skin,shot:Ht,side:Vt,holding:lt,mask:f(),scale:Fn(rt.step),step:rt.step,graviton:Pt.active?Pt.magnetic:Et,polarity:Fe.active?Fe.polarity:1,tension:Fe.tension,zoom:In,touchHeight:ft&&!T?innerHeight:0}),n.setViewport(_t),n.setScissor(_t),n.setScissorTest(v);for(let di of t.values())di.root.visible=!0;Je&&(Je.avatar.root.visible=!0),ne.root.visible=!0,he&&(l.avatar.root.visible=!0),au(!1),Je?.cableView(!1),s.render(G,M,v),he&&r.render(G,he.gates,v),ne.root.visible=!1,he&&(l.avatar.root.visible=he.eye.distanceTo(G.position)>.48*he.body),Je&&(Je.avatar.root.visible=Je.camera.position.distanceTo(G.position)>.35*Je.size);for(let[di,$0]of t){let Ff=H.peers.get(di);$0.root.visible=Ff.eye.distanceTo(G.position)>.32*Ff.body}au(!0);let fn=u?u.time/u.duration:1;Oe(lt?ei:null,_t.z,_t.w,fn,Et);let So=Fe.active&&Fe.target==="cube"&&Fe.polarity>0;h.show(w,G,_t.w,lt?.31+.64*(1-fn):So?.37:hs?.96:0),n.clear(),G.layers.enable(2),n.render(e,G),G.layers.disable(2),h.mesh.visible=!1,o(G),n.clearDepth(),n.render(Se.scene,Se.camera),H0(Ft,Ai)}function Uf(){cu(),uu(),Ca(),yo(Qn),su(),Y(z("notice"),Aa),z("aim").dataset.shot=Vt?"blue":"orange"}function Y0(){return{graviton:Et,eye:G.position.clone(),yaw:We.yaw,pitch:We.pitch,step:rt.step,crouch:rt.crouch,motion:Xe.snapshot(Ie),side:Vt,flightMode:Qn,depth:mo,laps:$t}}function Z0(K){Et=!!K.graviton,G.position.copy(K.eye),We.reset(K.yaw,K.pitch),rt=bi(K.step,K.crouch),Xe.restore(K.motion,Ie),{side:Vt,flightMode:Qn,depth:mo,laps:$t}=K,G.near=rt.near,Gi(),vr(),R||Uf()}function J0(K){R=K,Ti=we[K]}return{selector:Pt,choose:wf,cancelTool:Sf,release:ou,engage:Ef,updateController:B0,cableView:au,get graviton(){return Et},snapshot:Y0,restore:Z0,putDown:fu,assignSlot:J0,showSingle:Uf,reset:z0,resize:O0,updateLens:vr,updateRoutes:Ca,padActions:G0,step:W0,playerPose:X0,drawView:q0,camera:G,dir:yt,aim:We,motion:Xe,avatar:ne,notice:Ns,canPick:iu,jump:Rf,finishJump:If,crouch:Pf,look:k0,fire:bo,grab:Mo,enterAimed:Df,toggleAir:yo,changeDepth:hu,through:_o,detachFrom(K){Fe.target===K&&Fe.cancel()},resetLaps(){$t=0},setSide(K){Vt=K},get size(){return rt.body},get air(){return Qn}}}function ve(R,G){$.step(R,y[0],G),v&&b.step(R,y[1],G);let ne=E===1?b:$;if(w.mode==="held"){let Se=ua(w,ne.camera.position,ne.dir);if(u){let Oe=Jm(u,Se,R,w.r,pt);Al(w.p,Oe,w.r),u.time>=u.duration&&(u=null)}else Al(w.p,w.p.clone().lerp(Se,1-Math.exp(-R*26)),w.r);ns(w.p,w.r)}else w.mode==="float"?w.p.y=(Pe?xt.y:pt+w.r+.075)+.014*Math.sin(F*1.88):Il(w,Ie,R,st,he?Yn:null);if(he){Tm(he,R,F,M,Ie,$n),B=Fl(w)?B+R:0,(B>.18||he.settle>.18)&&Ta(B===he.settle?"tie":B>he.settle?"player":"bot");return}!U&&a.receiv.visible&&w.exponent===D.need&&(w.mode==="free"&&!w.flight&&Math.max(Math.abs(w.p.x-Ui.x),Math.abs(w.p.z-Ui.z))<1.19&&w.p.y<=w.r+.3&&(w.v.x*=.75,w.v.z*=.75,w.p.x+=(Ui.x-w.p.x)*R*3,w.p.z+=(Ui.z-w.p.z)*R*3),B=Jp(w)?B+R:0,B>.22&&Ee())}function de(R){let G=$.playerPose();if($.avatar.update(R,G),v&&b.avatar.update(R,b.playerPose()),!!H){H.update(R,G);for(let[ne,Se]of t)H.peers.has(ne)||(Se.rope.dispose(),Se.dispose(),e.remove(Se.root),t.delete(ne));for(let[ne,Se]of H.peers){if(!t.has(ne)){let We=ar();zl(We.root),We.rope=Xh(e),t.set(ne,We),e.add(We.root)}let Oe=t.get(ne);Oe.update(R,Se),Oe.rope.update(Se.cable,Se.body,F,Oe),Oe.root.visible=!0}}}function ke(R){a.updateShadow(w);let G=E===1?b:$;c.position.copy(w.p),c.scale.setScalar(w.r),c.rotation.set(0,0,0),s.update(F,R),l.update(he,R,F),he&&(r.update(F,R),Y(z("raceClock"),ma(F).split(",")[0]),z("ownTeam").classList.toggle("reduced",w.exponent===-1),z("otherTeam").classList.toggle("reduced",he.ball.exponent===-1),z("ownTeam").classList.toggle("normal",w.exponent===0),z("otherTeam").classList.toggle("normal",he.ball.exponent===0),Y(z("rivalSize"),Fn(he.ball.exponent)),Y(z("ourSize"),Fn(w.exponent))),de(R),$.drawView(R,y[0],v?b:null),v&&b.drawView(R,y[1],$),vt.jet(Math.max($.motion.thrust,v?b.motion.thrust:0))}function nt(R){let G=cr(y[0]?.id);if(T===R&&S===G)return;S=G,T=R,document.body.classList.toggle("controller",R),z("armory").querySelector("kbd").textContent=R?"R3":"\u041C3";let ne=z("fieldLegend").querySelectorAll("b");Y(ne[0],R?S.orange:"\u041B\u041A\u041C"),Y(ne[1],R?S.blue:"\u041F\u041A\u041C"),z("travel").querySelector("kbd").textContent=R?"R3":"T",z("next").querySelector("kbd").textContent=R?"\u2191":"Enter",z("mode").querySelector("kbd").textContent=R?S.air:"G",z("menu").querySelector("kbd").textContent=R?S.menu:"Esc",z("help").innerHTML=R?Si("pad-icon")+"<span>\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435</span><kbd>"+S.select+"</kbd>":ft?Si("question"):Si("keyboard")+"<span>\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435</span>",z("legend").querySelector(".orange").dataset.key=S.orange,z("legend").querySelector(".blue").dataset.key=S.blue,z("padHelp").hidden=z("padNote").hidden=!R,z("note").hidden=R,$e(),Ue(),z("controls").hidden=R}function Ut(){let R=y,G=g.poll();if(g.unavailable){y=R.map(({id:ne,index:Se})=>({id:ne,index:Se,down:()=>!1,pressed:()=>!1}));return}y=G,(y.length!==R.length||y[0]?.id!==R[0]?.id)&&(document.body.dataset.pads=String(y.length),Y(z("padCount"),y.length?"\xD7"+y.length:""),y.length?nt(!0):nt(!1),v!==(y.length===2)&&($.cancelTool(),b?.cancelTool(),v=y.length===2,v?(b||(b=ze(1)),b.reset()):(y.length&&y[0].index===R[1].index&&y[0].id===R[1].id&&([$,b]=[b,$],$.assignSlot(0),b.assignSlot(1),E!==-1&&(E=1-E)),E===1&&ye(),b.avatar.root.visible=!1,$.showSingle()),document.body.classList.toggle("split",v),z("duo").hidden=!v,re(!1),C()))}let Tt="";function hi(){let R=y.find(Se=>Se.active),G=y.find(Se=>Math.max(Math.abs(Se.moveX),Math.abs(Se.moveY))>.28);G||(Tt="");let ne="";if(G&&(gt.open||W||oe)&&!Tt&&Math.max(Math.abs(G.moveX),Math.abs(G.moveY))>.62&&(ne=Tt=Math.abs(G.moveX)>Math.abs(G.moveY)?G.moveX<0?"left":"right":G.moveY<0?"up":"down"),!R)return!1;nt(!0),P.limited&&P.clearMotion(),po||(vt.unlock(),po=!0),A=!0;try{let Se=y.find(Oe=>Oe.pressed("menu")||Oe.pressed("select"));if(gt.open){let Oe=Se||y.find(We=>["jump","crouch","left","right","up","down","air","zoom"].some(We.pressed))||R;return U0(ne?{pressed:We=>ne===We||Oe.pressed(We)}:Oe,gt,fi,mr),!0}if(W||oe){let Oe=We=>We===ne||y.some(Xe=>Xe.pressed(We));return Oe("jump")||Oe("menu")?ls(0,!0):Oe("up")||Oe("left")?ls(-1):Oe("down")||Oe("right")?ls(1):Oe("select")&&W?On("howView"):Oe("crouch")&&oe&&wi(),!W}if(Se)return On(Se.pressed("select")?"howView":"pauseView"),z("resume").focus({preventScroll:!0}),!0;if(U&&y.some((Oe,We)=>Oe.pressed("up")&&!(We?b:$).selector.active))return xe(I+1),!0;if(I===3&&y.some((Oe,We)=>Oe.pressed("up")&&!(We?b:$).selector.active&&!(We?b:$).air))return xe(3,1-w.type),!0;$.padActions(y[0]),v&&b.padActions(y[1])}finally{A=!1}return!1}function $n(R,G,ne){R==="relink"?Ge():R==="place"?(Ge(),r.pulse(G,!0),vt.play("place",G)):R==="cross"?($.detachFrom("robot"),v&&b.detachFrom("robot"),_e(G).pulse(G&1^1),vt.play("pass",G&1)):R==="object"?(G==="enter"||G==="pass")&&(_e(ne).pulse(ne&1^(G==="pass"?1:0)),G==="pass"&&vt.play("pass",ne&1)):vt.play(R)}function Kn(){if(fo||W||H||Le)return;let R=[$.snapshot()];v&&R.push(b.snapshot());let G=D0({level:I,lesson:Pe,players:R,gates:M,item:w,bot:he,botMotion:he?so(he).snapshot(Ie):void 0,owner:E,time:F,settle:B,finished:U,winner:oe});z("saveWarning").hidden=G,pe=F+1}function Vi(R){xe(R.level,R.item.type,!!R.lesson),{time:F,settle:B,owner:E,item:w,bot:he,gates:M,finished:U,winner:oe}=R,!v&&E===1&&(E=0),he&&Sm(he,M),Be(!1),he&&R.botMotion&&so(he).restore(R.botMotion,Ie),$.restore(R.players[0]),v&&R.players[1]&&b.restore(R.players[1]),Ue(),U&&!he&&(z("next").hidden=!1,Y(z("next").querySelector("span"),I===2?"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C":"\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u043A\u0430\u043C\u0435\u0440\u0430")),oe&&fr()}function fr(){Y(z("resultTitle"),oe==="tie"?"\u041D\u0438\u0447\u044C\u044F":oe==="player"?v?"\u0412\u044B \u043F\u043E\u0431\u0435\u0434\u0438\u043B\u0438":"\u041F\u043E\u0431\u0435\u0434\u0430":"\u0411\u043E\u0442 \u043F\u043E\u0431\u0435\u0434\u0438\u043B"),Y(z("resultTime"),ma(F)),z("result").hidden=!1,z("again").focus({preventScroll:!0})}function Ta(R){oe=R,U=!0,oe==="player"&&(m.add(I),wa("cleared",[...m])),P.stop(),ge(),vt.jet(0),vt.play(oe==="bot"?"deny":"success"),fr(),Kn()}function dr(R,G=!1,ne=!0){if(gt.open&&gt.close(),Ke?.release(),document.body.classList.remove("welcome"),z("opening").hidden=!0,W=!1,G&&ee)try{Vi(ee)}catch{xe(pa)}else xe(R,void 0,!1);C(),q=0,pe=0,!oe&&ne&&!T&&jn(),ke(0),Kn(),vt.play("click")}function Ds(R=!1){if(!(Ae||!W)){if(ee&&!R){dr(ee.level,!0);return}gt.open&&gt.close(),Le=R,Ae=!0,document.body.classList.add("entering"),z("opening").inert=!0,!ft&&!T&&!A&&P.start(),vt.play("pass",0),Ke.fly()}}function cs(R=!1){if(Ae=!1,document.body.classList.remove("entering"),z("opening").inert=!1,R){P.stop(),wi();return}z("opening").hidden=!0,Ke?.release(),document.body.classList.remove("welcome"),W=!1,q=0,P.clearMotion(),ge(),C(),ke(0),Kn()}function wi(){W||Kn(),P.stop(),ge(),vt.jet(0),gt.open&&gt.close(),ee=fo?null:xf(),W=!0,Le=!1,xe(0,void 0,!0),z("opening").hidden=!1,document.body.classList.add("welcome"),Y(z("startLabel"),ee?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u041D\u0430\u0447\u0430\u0442\u044C"),z("newDuel").hidden=!ee,z("start").title=ee?or[ee.level].name+" \xB7 "+ma(ee.time):"\u0414\u0443\u044D\u043B\u044C \u0441 \u0418\u0418",$.avatar.root.visible=!1,b&&(b.avatar.root.visible=!1),Ke??(Ke=I0(n,e,a,s,l,c,ft)),Ke.start(M,w,he,$.camera),T&&z("start").focus({preventScroll:!0})}function ls(R=0,G=!1){let Se=[...z(W?"opening":"result").querySelectorAll("button,a")].filter(Xe=>Xe.getClientRects().length),Oe=Se.indexOf(document.activeElement);if(G){Se[Math.max(0,Oe)]?.click();return}let We=Oe<0?R>0?1:Se.length-1:(Oe+R+Se.length)%Se.length;Se[We]?.focus()}let po=!1,pr=!0;function Ea(R){requestAnimationFrame(Ea);let G=$.motion.pressing||v&&b.motion.pressing?.5:.1,ne=q?Math.min((R-q)/1e3,G):.016;if(q=R,!document.hidden&&pr){if(Ut(),$.updateController(y[0],ne),v&&b.updateController(y[1],ne),Ae){if(y.some(We=>We.pressed("crouch"))){cs(!0);return}}else if(hi())return}if(gt.open||document.hidden||!pr&&y.length){H&&H.update(ne,$.playerPose());return}if(W){Ke.frame(R,y[0])&&Ae&&cs();return}if(oe)return;!v&&!H&&$.selector.active&&(ne*=.16),P.update(ne);let Se=Math.max(1,Math.ceil(ne*120)),Oe=ne/Se;for(let We=0;We<Se&&!oe;We++)F+=Oe,ve(Oe,R-(Se-We-1)*Oe*1e3);ke(ne),oe&&vt.jet(0),!H&&F>=pe&&Kn()}function mr(R){for(let G of gt.querySelectorAll("[data-tab]"))G.classList.toggle("active",G.dataset.tab===R),z(G.dataset.tab).hidden=G.dataset.tab!==R;gt.scrollTop=0}function On(R="pauseView"){if(Ae){cs(!0);return}if(!oe){if(W||Kn(),z("home").hidden=W||!!H,Y(z("pauseHeading"),W?"\u0420\u0435\u0436\u0438\u043C\u044B":"\u041F\u0430\u0443\u0437\u0430"),Y(z("pauseGoal"),W||I===3?"":z("task").textContent),Y(z("resumeLabel"),W?"\u041D\u0430\u0437\u0430\u0434":"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C"),P.stop(),ge(),re(!1),vt.jet(0),gt.open){mr(R);return}if(z("levels").replaceChildren(),W&&ee){let G=document.createElement("button");G.id="introReplay",G.innerHTML="<span>\u21BB</span>\u041E\u0431\u0443\u0447\u0435\u043D\u0438\u0435"+Si("arrow"),G.onclick=()=>Ds(!0),z("levels").appendChild(G)}or.forEach((G,ne)=>{if(H&&ne!==3)return;let Se=document.createElement("button");Se.classList.toggle("current",ne===I),Se.classList.toggle("won",m.has(ne)),Se.innerHTML="<span>"+(ne===3?"\u221E":ne===pa?"VS":"0"+(ne+1))+"</span>"+G.name+Si(m.has(ne)?"check":"arrow"),Se.onclick=()=>dr(ne,!1,!W||ne===pa),z("levels").appendChild(Se)}),gt.showModal(),mr(R)}}function jn(){!ft&&!gt.open&&!A&&!W&&!oe&&P.start()}function fi(){gt.close(),!W&&!T&&jn(),q=0,vt.play("click")}as.addEventListener("pointerdown",R=>{R.pointerType!=="touch"&&R.pointerType!=="pen"||gt.open||j||P.active||(j={id:R.pointerId,x:R.clientX,y:R.clientY},as.setPointerCapture(R.pointerId))}),as.addEventListener("pointermove",R=>{R.pointerId!==j?.id||gt.open||P.active||($.look(R.clientX-j.x,R.clientY-j.y,!0),j.x=R.clientX,j.y=R.clientY)});function L(R){j?.id===R.pointerId&&(j=null,$.aim.cancel())}as.addEventListener("pointercancel",L),as.addEventListener("lostpointercapture",L),as.addEventListener("pointerup",R=>{R.pointerId===j?.id&&(j=null)}),as.addEventListener("wheel",R=>{if($.selector.active){R.preventDefault(),$.selector.cycle(Math.sign(R.deltaY));return}$.air&&!gt.open&&(R.preventDefault(),$.changeDepth(-Math.sign(R.deltaY)*.25))},{passive:!1});let X=()=>!W&&!oe&&!gt.open,te=R=>R===2?1:0;function ie(R){R.button!==1||!X()||R.pointerType==="touch"||(R.preventDefault(),!$.selector.active&&(!P.active&&!ft&&P.start(),$.choose("mouse")))}window.addEventListener("mousedown",ie,!0),window.addEventListener("pointerdown",ie,!0),window.addEventListener("auxclick",R=>{R.button===1&&R.preventDefault()});function J(R){R.pointerType&&R.pointerType!=="mouse"||(R.button===1?($.selector.source==="mouse"&&$.selector.close(),R.preventDefault()):(R.button===0||R.button===2)&&$.release(te(R.button),"mouse"))}window.addEventListener("mouseup",J,!0),window.addEventListener("pointerup",J,!0),window.addEventListener("pointercancel",R=>{R.pointerType==="mouse"&&$.cancelTool()}),document.addEventListener("mousemove",R=>{$.selector.active&&!P.active&&$.selector.source!=="tap"&&$.selector.point(R.movementX,R.movementY)}),z("armory").onclick=()=>$.choose("tap");for(let[R,G]of["tgrow","tshrink"].entries()){let ne=z(G);ne.onpointerdown=Se=>{!$.graviton||!X()||(Se.preventDefault(),ne.setPointerCapture(Se.pointerId),$.engage(R,"touch"))},ne.onpointerup=()=>$.release(R,"touch"),ne.onpointercancel=()=>$.cancelTool(),ne.onclick=()=>{$.graviton||$.fire(R,!0)}}window.addEventListener("contextmenu",R=>R.preventDefault()),window.addEventListener("pointerdown",R=>{R.pointerType==="mouse"&&ft&&(ft=!1,document.body.classList.remove("mobile"),z("controls").innerHTML=it,z("help").innerHTML=Si("keyboard")+"<span>\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435</span>",Y(z("note"),Qe),$e(),Ue(),C()),!v&&!R.target.closest("#help")&&nt(!1),vt.unlock()},!0),window.addEventListener("keydown",R=>{if(!(R.altKey||R.metaKey)){if(Ae){R.code==="Escape"&&cs(!0);return}if(X()&&p.press(R,$.crouch)){v||nt(!1);return}if(R.ctrlKey){if(!X()||!p.accepts(R.code)&&R.code!=="Space")return;R.preventDefault()}if(X()&&R.code==="Tab"){R.preventDefault(),R.repeat||$.choose("keyboard");return}if($.selector.active&&R.code==="Escape"){R.preventDefault(),$.selector.close(!1);return}if($.selector.active&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter","Space","KeyE","KeyQ","Digit1","Digit2"].includes(R.code)){R.preventDefault(),R.repeat||$.selector.key(R.code);return}if((W||oe)&&!gt.open){["ArrowDown","ArrowUp","ArrowLeft","ArrowRight","Enter","Space"].includes(R.code)&&(R.preventDefault(),vt.unlock(),R.repeat||(R.code==="Enter"||R.code==="Space"?ls(0,!0):ls(R.code==="ArrowDown"||R.code==="ArrowRight"?1:-1))),R.code==="Escape"&&oe&&wi(),R.code==="KeyH"&&W&&On("howView");return}if(v||nt(!1),vt.unlock(),gt.open){!W&&R.code==="KeyR"&&!R.repeat&&(xe(I,D.type),fi()),R.code==="KeyP"&&!R.repeat&&fi();return}if(["Tab","ArrowDown","ArrowUp","ArrowRight","ArrowLeft","Space","Enter","Escape"].includes(R.code)&&R.preventDefault(),!R.repeat)switch(d.add(R.code),R.code){case"KeyB":$.crouch();break;case"Space":$.jump(R.timeStamp);break;case"KeyE":$.grab(),jn();break;case"KeyQ":$.grab(!0),jn();break;case"KeyR":xe(I,D.type),vt.play("reset");break;case"KeyC":I===3&&xe(3,1-w.type);break;case"KeyM":fe();break;case"KeyF":He();break;case"KeyV":me();break;case"KeyX":Ve();break;case"KeyH":On("howView");break;case"Escape":case"KeyP":On();break;case"KeyG":$.toggleAir();break;case"Minus":case"NumpadSubtract":$.changeDepth(-.5);break;case"Equal":case"NumpadAdd":$.changeDepth(.5);break;case"Digit1":$.fire(0,!0);break;case"Digit2":$.fire(1,!0);break;case"Digit3":$.through(0);break;case"Digit4":$.through(1);break;case"KeyT":$.enterAimed();break;case"Enter":U?xe(I+1):P.active?w.mode==="held"&&$.fire(0):jn();break}}}),window.addEventListener("keyup",R=>{R.code==="Tab"&&$.selector.source==="keyboard"&&(R.preventDefault(),$.selector.close()),p.release(R.code),d.delete(R.code),R.code==="Space"&&$.finishJump(R.timeStamp)});function ge(){p.clear(),$.cancelTool(),v&&(b.cancelTool(),b.aim.cancel(),b.motion.grounded&&b.motion.stopWalking()),d.clear(),se=null,kt(),$.motion.grounded&&$.motion.stopWalking(),j=null,$.aim.cancel()}function Ce(){g.reset(),Kn(),!W&&!oe&&!gt.open&&(P.active||y.length||he)?On():ge()}window.addEventListener("pagehide",Kn),window.addEventListener("blur",()=>{pr=!1,Ce()}),window.addEventListener("focus",()=>{pr=!0,q=0}),document.addEventListener("visibilitychange",()=>{q=0,document.hidden&&(vt.jet(0),Ce())}),window.addEventListener("resize",()=>{ge(),C(),oe&&ke(0)});function He(){!ft&&!T&&!gt.open&&P.start(),(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>$.notice("\u041F\u043E\u043B\u043D\u043E\u044D\u043A\u0440\u0430\u043D\u043D\u044B\u0439 \u0440\u0435\u0436\u0438\u043C \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D"))}document.addEventListener("fullscreenchange",()=>{z("full").innerHTML=Si(document.fullscreenElement?"compress":"expand"),C()}),z("action").onclick=()=>{k&&k(),jn()},z("start").onclick=()=>Ds(),z("newDuel").onclick=z("again").onclick=()=>dr(pa),z("toMenu").onclick=z("home").onclick=wi,z("missions").onclick=()=>On(),z("options").onclick=()=>On("settingsView"),z("travel").onclick=()=>$.enterAimed(),z("loopTest").onclick=me,z("clearPair").onclick=()=>{Ve(),fi()},z("player").onclick=()=>re(z("routes").hidden),z("viaOrange").onclick=()=>$.through(0),z("viaBlue").onclick=()=>$.through(1),z("mode").onclick=()=>$.toggleAir(),z("near").onclick=()=>$.changeDepth(-.5),z("far").onclick=()=>$.changeDepth(.5),z("next").onclick=()=>{xe(I+1),jn()},z("reset").onclick=()=>{xe(I,D.type),fi()},z("duoMenu").onclick=z("menu").onclick=()=>On(),z("audio").onclick=fe,z("help").onclick=()=>On("howView"),z("full").onclick=He,z("resume").onclick=z("closePanel").onclick=fi;let De=null;function tt(R){let G=gt.getBoundingClientRect();return R.target===gt&&(R.clientX<G.left||R.clientX>G.right||R.clientY<G.top||R.clientY>G.bottom)}gt.addEventListener("pointerdown",R=>{De=R.button===0&&tt(R)?R.pointerId:null}),gt.addEventListener("pointercancel",()=>{De=null}),gt.addEventListener("click",R=>{let G=De!==null&&tt(R);De=null,G&&gt.open&&(R.preventDefault(),fi())}),gt.oncancel=R=>{R.preventDefault(),fi()};for(let R of gt.querySelectorAll("[data-tab]"))R.onclick=()=>mr(R.dataset.tab);let it=z("controls").innerHTML,Qe=z("note").textContent;ft&&(z("help").innerHTML=Si("question"),z("controls").innerHTML=[["\u041E\u0440\u0443\u0436\u0438\u0435 \u0438 \u0441\u043D\u0430\u0440\u044F\u0436\u0435\u043D\u0438\u0435","\u0417\u043D\u0430\u0447\u043E\u043A \u043F\u0440\u0438\u0446\u0435\u043B\u0430"],["\u0423\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u044F \xB7 \u0421\u043A\u0438\u043D\u044B","\u0421\u0432\u0435\u0440\u0445\u0443 \xB7 \u0421\u043D\u0438\u0437\u0443"],["\u0422\u044F\u0433\u0430 \xB7 \u0422\u043E\u043B\u0447\u043E\u043A","\u0421\u0432\u043E\u0434\u0438\u0442\u044C \xB7 \u0420\u0430\u0437\u0432\u043E\u0434\u0438\u0442\u044C"],["\u0418\u0434\u0442\u0438 \xB7 \u0411\u0435\u0436\u0430\u0442\u044C","\u0414\u0436\u043E\u0439\u0441\u0442\u0438\u043A \u0441\u043B\u0435\u0432\u0430"],["\u041E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F","\u041F\u0440\u043E\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u043E \u0441\u0446\u0435\u043D\u0435"],["\u041F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u043F\u043E\u0440\u0442\u0430\u043B","\xD76 \u0438\u043B\u0438 \xF76"],["\u0412 \u0432\u043E\u0437\u0434\u0443\u0445\u0435 \xB7 \u0414\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C","\u041A\u0443\u0431 \xB7 \u041A\u043D\u043E\u043F\u043A\u0438 \u2212 \u0438 +"],["\u0412\u0437\u044F\u0442\u044C \xB7 \u0411\u0440\u043E\u0441\u0438\u0442\u044C","\u041A\u043D\u043E\u043F\u043A\u0430 \u0441\u043F\u0440\u0430\u0432\u0430"],["\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0445\u043E\u0434","\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u0412\u044B\xBB"],["\u041F\u0440\u0438\u0441\u0435\u0441\u0442\u044C \u0438\u043B\u0438 \u0432\u0441\u0442\u0430\u0442\u044C","\u0421\u043E\u0433\u043D\u0443\u0442\u0430\u044F \u0444\u0438\u0433\u0443\u0440\u0430"],["\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C \xB7 \u041F\u0440\u044B\u0433\u043D\u0443\u0442\u044C","\u041B\u0443\u043F\u0430 \xB7 \u0421\u0442\u0440\u0435\u043B\u043A\u0430 \u0432\u0432\u0435\u0440\u0445"],["\u0412\u0442\u043E\u0440\u043E\u0439 \u043F\u0440\u044B\u0436\u043E\u043A","\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u2191 \u0435\u0449\u0451 \u0440\u0430\u0437"],["\u0414\u0436\u0435\u0442\u043F\u0430\u043A \xB7 2,4 \u0441","\u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439\u0442\u0435 \u2191"],["\u0420\u0430\u0437\u0433\u043E\u043D \u0432\u043F\u0435\u0440\u0451\u0434","\u2191 \u0438 \u0441\u0442\u0438\u043A \u0434\u043E \u043A\u0440\u0430\u044F"]].map(([R,G])=>"<div><span>"+R+"</span><b>"+G+"</b></div>").join(""),Y(z("note"),"\u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439\u0442\u0435 \u2191 \u0434\u043B\u044F \u043F\u043E\u043B\u0451\u0442\u0430. \u041E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u0441\u0431\u0435\u0440\u0435\u0447\u044C \u0437\u0430\u0440\u044F\u0434 \u0434\u043E \u043F\u043E\u0441\u0430\u0434\u043A\u0438.")),document.fullscreenEnabled||(z("full").hidden=!0),z("tgrab").onclick=()=>w.mode==="held"?$.fire(0,!1,"item"):$.grab(!$.canPick()),z("tdrop").onclick=()=>$.putDown();let ct=z("tjump");ct.onpointerdown=R=>{R.button!==0||!X()||se!==null||(R.preventDefault(),se=R.pointerId,ct.setPointerCapture(se),$.jump(R.timeStamp))},ct.onpointerup=ct.onpointercancel=ct.onlostpointercapture=R=>{se===R.pointerId&&(se=null,R.type==="pointerup"?$.finishJump(R.timeStamp):!d.has("Space")&&!y[0]?.down("jump")&&$.motion.releaseJump())},ct.onclick=R=>{!R.detail&&R.pointerType!=="touch"&&($.jump(),$.finishJump())},z("tcrouch").onclick=()=>$.crouch(),z("tzoom").onclick=()=>{ce=!ce,z("tzoom").setAttribute("aria-pressed",ce)};let mt=z("stick");mt.onpointerdown=R=>{Te===null&&(Te=R.pointerId,mt.setPointerCapture(R.pointerId),mt.onpointermove(R))},mt.onpointermove=R=>{if(R.pointerId!==Te)return;let G=mt.getBoundingClientRect(),ne=G.width*.35;x.set((R.clientX-G.left-G.width/2)/ne,0,(R.clientY-G.top-G.height/2)/ne).clampLength(0,1),x.length()<.1&&x.setScalar(0),mt.firstChild.style.transform="translate("+x.x*ne*.88+"px,"+x.z*ne*.88+"px)"};function kt(){Te=null,x.setScalar(0),mt.firstChild.style.transform=""}mt.onpointerup=mt.onpointercancel=mt.onlostpointercapture=R=>{R.pointerId===Te&&kt()},document.body.dataset.pads="0",C(),ae(),H?(xe(3),ke(.016)):fo?(xe(0,void 0,!0),cs()):wi(),window.pxBoot.ready(),requestAnimationFrame(Ea)}try{NM()}catch(n){window.pxBoot.error("\u0414\u043B\u044F \u0437\u0430\u043F\u0443\u0441\u043A\u0430 \u043D\u0443\u0436\u0435\u043D WebGL 2. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430."),console.error(n)}})();
