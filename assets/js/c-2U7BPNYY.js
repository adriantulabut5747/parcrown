import{a as Mn,b as Ui,c as ls,d as Ji,e as bi,f as Qi,g as ji,h as Sn,i as Ie,j as ra,k as wl}from"./c-NKGXWUMF.js";import{A as cs,B as en,C as El,E as Bh,a as Ki,m as Fh,p as Oh,q as aa,z as tn}from"./c-G7DFKARL.js";var _u=0,oc=1,vu=2;var Kn=1,yu=2,Fs=3,Vi=0,ni=1,He=2,Jn=0,Os=1,lc=2,cc=3,hc=4,Bs=5;var Qn=100,Mu=101,Su=102,bu=103,wu=104,zs=200,mn=201,Eu=202,Tu=203,uc=204,jn=205,Au=206,Ru=207,Cu=208,Iu=209,Pu=210,Lu=211,Du=212,Nu=213,Uu=214,Fa=0,Es=1,Oa=2,Ts=3,Ba=4,za=5,ka=6,Ha=7,dc=0,Fu=1,Ou=2,Wi=0,fc=1,pc=2,mc=3,gc=4,xc=5,_c=6,ts=7,Ql="attached",Bu="detached",vc=300,gn=301,Dn=302,es=303,Or=304,As=1e3,Bi=1001,Ga=1002,fe=1003,ho=1004;var yc=1005;var ae=1006,zu=1007;var si=1008;var ri=1009,Mc=1010,Sc=1011,ks=1012,uo=1013,Ii=1014,Je=1015,di=1016,fo=1017,po=1018,is=1020,bc=35902,wc=35899,Ec=1021,Tc=1022,ue=1023,ki=1026,Xi=1027,mo=1028,go=1029,Pi=1030,xo=1031;var _o=1033,Br=33776,zr=33777,kr=33778,Hr=33779,vo=35840,yo=35841,Mo=35842,So=35843,bo=36196,wo=37492,Eo=37496,To=37488,Ao=37489,Gr=37490,Ro=37491,Co=37808,Io=37809,Po=37810,Lo=37811,Do=37812,No=37813,Uo=37814,Fo=37815,Oo=37816,Bo=37817,zo=37818,ko=37819,Ho=37820,Go=37821,Vo=36492,Wo=36494,Xo=36495,qo=36283,Yo=36284,Vr=36285,Zo=36286;var dr=2300,Va=2301,Na=2302,jl=2303,tc=2400,ec=2401,ic=2402;var ku=3200,Ac=3201;var $o=0,Hu=1,fi="",De="srgb",fr="srgb-linear",pr="linear",re="srgb";var Ua=7680;var Gu=519,Vu=512,Wu=513,Xu=514,Rc=515,qu=516,Yu=517,Cc=518,Ic=519,Zu=35044,Hs=35048;var Pc="300 es",_i=2e3,Rs=2001;function gf(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var xf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(xf.Float16Array=Float16Array);function _f(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function mr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function $u(){let r=mr("canvas");return r.style.display="block",r}var zh={},Cs=null;function Lc(...r){let t="THREE."+r.shift();Cs?Cs("log",t,...r):console.log(t,...r)}function Ku(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Lt(...r){r=Ku(r);let t="THREE."+r.shift();if(Cs)Cs("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Ft(...r){r=Ku(r);let t="THREE."+r.shift();if(Cs)Cs("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function zi(...r){let t=r.join(" ");t in zh||(zh[t]=!0,Lt(...r))}function Ju(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Qu={[Fa]:Fa,[Oa]:ka,[Ba]:Ba,[Ts]:za,[Es]:Es,[ka]:Oa,[Ha]:Ha,[za]:Ts},Hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Tl=Math.PI/180,Wa=180/Math.PI;function Gs(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[r&255]+Ze[r>>8&255]+Ze[r>>16&255]+Ze[r>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function $t(r,t,e){return Math.max(t,Math.min(e,r))}function vf(r,t){return(r%t+t)%t}function Al(r,t,e){return(1-e)*r+e*t}function Ko(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Dc(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yf(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Dc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Mf(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Dc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var Bc=class Bc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bc.prototype.isVector2=!0;var Gt=Bc,Te=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=s[a+0],f=s[a+1],p=s[a+2],_=s[a+3];if(u!==_||l!==d||c!==f||h!==p){let x=l*d+c*f+h*p+u*_;x<0&&(d=-d,f=-f,p=-p,_=-_,x=-x);let g=1-o;if(x<.9995){let v=Math.acos(x),b=Math.sin(v);g=Math.sin(g*v)/b,o=Math.sin(o*v)/b,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+_*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(s/2),d=l(i/2),f=l(n/2),p=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zc=class zc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-s*n),u=2*(s*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=n+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Rl.copy(this).projectOnVector(t),this.sub(Rl)}reflect(t){return this.sub(Rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zc.prototype.isVector3=!0;var F=zc,Rl=new F,kh=new Te,kc=class kc{constructor(t,e,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c)}set(t,e,i,n,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],_=n[0],x=n[3],g=n[6],v=n[1],b=n[4],M=n[7],T=n[2],E=n[5],m=n[8];return s[0]=a*_+o*v+l*T,s[3]=a*x+o*b+l*E,s[6]=a*g+o*M+l*m,s[1]=c*_+h*v+u*T,s[4]=c*x+h*b+u*E,s[7]=c*g+h*M+u*m,s[2]=d*_+f*v+p*T,s[5]=d*x+f*b+p*E,s[8]=d*g+f*M+p*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(n*c-h*i)*_,t[2]=(o*i-n*a)*_,t[3]=d*_,t[4]=(h*e-n*l)*_,t[5]=(n*s-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cl.makeScale(t,e)),this}rotate(t){return zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cl.makeRotation(-t)),this}translate(t,e){return zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};kc.prototype.isMatrix3=!0;var zt=kc,Cl=new zt,Hh=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gh=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sf(){let r={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===re&&(n.r=cn(n.r),n.g=cn(n.g),n.b=cn(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(n.r=ws(n.r),n.g=ws(n.g),n.b=ws(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===fi?pr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[fr]:{primaries:t,whitePoint:i,transfer:pr,toXYZ:Hh,fromXYZ:Gh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:i,transfer:re,toXYZ:Hh,fromXYZ:Gh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),r}var Qt=Sf();function cn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ws(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var hs,Xa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{hs===void 0&&(hs=mr("canvas")),hs.width=t.width,hs.height=t.height;let n=hs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=hs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=cn(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(cn(e[i]/255)*255):e[i]=cn(e[i]);return{data:e,width:t.width,height:t.height}}else return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bf=0,Is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Il(n[a].image)):s.push(Il(n[a]))}else s=Il(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function Il(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Xa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}var wf=0,Pl=new F,ei=class r extends Hi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=Bi,n=Bi,s=ae,a=si,o=ue,l=ri,c=r.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Gs(),this.name="",this.source=new Is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pl).x}get height(){return this.source.getSize(Pl).y}get depth(){return this.source.getSize(Pl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Lt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case As:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case As:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=vc;ei.DEFAULT_ANISOTROPY=1;var Hc=class Hc{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],x=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+x)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(f+1)/2,T=(g+1)/2,E=(h+d)/4,m=(u+_)/4,w=(p+x)/4;return b>M&&b>T?b<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(b),n=E/i,s=m/i):M>T?M<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(M),i=E/n,s=w/n):T<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(T),i=m/s,n=w/s),this.set(i,n,s,e),this}let v=Math.sqrt((x-p)*(x-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(x-p)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hc.prototype.isVector4=!0;var Bt=Hc,qa=class extends Hi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ae,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Bt(0,0,t,e),this.scissorTest=!1,this.viewport=new Bt(0,0,t,e),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new ei({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ae,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Is(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends qa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},gr=class extends ei{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=fe,this.minFilter=fe,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends ei{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=fe,this.minFilter=fe,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var co=class co{constructor(t,e,i,n,s,a,o,l,c,h,u,d,f,p,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c,h,u,d,f,p,_,x)}set(t,e,i,n,s,a,o,l,c,h,u,d,f,p,_,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new co().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/us.setFromMatrixColumn(t,0).length(),s=1/us.setFromMatrixColumn(t,1).length(),a=1/us.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d+_*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ef,t,Tf)}lookAt(t,e,i){let n=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),bn.crossVectors(i,li),bn.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),bn.crossVectors(i,li)),bn.normalize(),oa.crossVectors(li,bn),n[0]=bn.x,n[4]=oa.x,n[8]=li.x,n[1]=bn.y,n[5]=oa.y,n[9]=li.y,n[2]=bn.z,n[6]=oa.z,n[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],_=i[6],x=i[10],g=i[14],v=i[3],b=i[7],M=i[11],T=i[15],E=n[0],m=n[4],w=n[8],C=n[12],A=n[1],D=n[5],N=n[9],P=n[13],H=n[2],G=n[6],q=n[10],O=n[14],Q=n[3],X=n[7],J=n[11],rt=n[15];return s[0]=a*E+o*A+l*H+c*Q,s[4]=a*m+o*D+l*G+c*X,s[8]=a*w+o*N+l*q+c*J,s[12]=a*C+o*P+l*O+c*rt,s[1]=h*E+u*A+d*H+f*Q,s[5]=h*m+u*D+d*G+f*X,s[9]=h*w+u*N+d*q+f*J,s[13]=h*C+u*P+d*O+f*rt,s[2]=p*E+_*A+x*H+g*Q,s[6]=p*m+_*D+x*G+g*X,s[10]=p*w+_*N+x*q+g*J,s[14]=p*C+_*P+x*O+g*rt,s[3]=v*E+b*A+M*H+T*Q,s[7]=v*m+b*D+M*G+T*X,s[11]=v*w+b*N+M*q+T*J,s[15]=v*C+b*P+M*O+T*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],x=t[11],g=t[15],v=l*f-c*d,b=o*f-c*u,M=o*d-l*u,T=a*f-c*h,E=a*d-l*h,m=a*u-o*h;return e*(_*v-x*b+g*M)-i*(p*v-x*T+g*E)+n*(p*b-_*T+g*m)-s*(p*M-_*E+x*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(s*h-o*l)+n*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],x=t[14],g=t[15],v=e*o-i*a,b=e*l-n*a,M=e*c-s*a,T=i*l-n*o,E=i*c-s*o,m=n*c-s*l,w=h*_-u*p,C=h*x-d*p,A=h*g-f*p,D=u*x-d*_,N=u*g-f*_,P=d*g-f*x,H=v*P-b*N+M*D+T*A-E*C+m*w;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/H;return t[0]=(o*P-l*N+c*D)*G,t[1]=(n*N-i*P-s*D)*G,t[2]=(_*m-x*E+g*T)*G,t[3]=(d*E-u*m-f*T)*G,t[4]=(l*A-a*P-c*C)*G,t[5]=(e*P-n*A+s*C)*G,t[6]=(x*M-p*m-g*b)*G,t[7]=(h*m-d*M+f*b)*G,t[8]=(a*N-o*A+c*w)*G,t[9]=(i*A-e*N-s*w)*G,t[10]=(p*E-_*M+g*v)*G,t[11]=(u*M-h*E-f*v)*G,t[12]=(o*C-a*D-l*w)*G,t[13]=(e*D-i*C+n*w)*G,t[14]=(_*b-p*T-x*v)*G,t[15]=(h*T-u*b+d*v)*G,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,p=s*u,_=a*h,x=a*u,g=o*u,v=l*c,b=l*h,M=l*u,T=i.x,E=i.y,m=i.z;return n[0]=(1-(_+g))*T,n[1]=(f+M)*T,n[2]=(p-b)*T,n[3]=0,n[4]=(f-M)*E,n[5]=(1-(d+g))*E,n[6]=(x+v)*E,n[7]=0,n[8]=(p+b)*m,n[9]=(x-v)*m,n[10]=(1-(d+_))*m,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=us.set(n[0],n[1],n[2]).length(),o=us.set(n[4],n[5],n[6]).length(),l=us.set(n[8],n[9],n[10]).length();s<0&&(a=-a),wi.copy(this);let c=1/a,h=1/o,u=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,e.setFromRotationMatrix(wi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,a,o=_i,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),p,_;if(l)p=s/(a-s),_=a*s/(a-s);else if(o===_i)p=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Rs)p=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=_i,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),p,_;if(l)p=1/(a-s),_=a/(a-s);else if(o===_i)p=-2/(a-s),_=-(a+s)/(a-s);else if(o===Rs)p=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};co.prototype.isMatrix4=!0;var Wt=co,us=new F,wi=new Wt,Ef=new F(0,0,0),Tf=new F(1,1,1),bn=new F,oa=new F,li=new F,Vh=new Wt,Wh=new Te,ii=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin($t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Af=0,Xh=new F,ds=new Te,nn=new Wt,la=new F,sr=new F,Rf=new F,Cf=new Te,qh=new F(1,0,0),Yh=new F(0,1,0),Zh=new F(0,0,1),$h={type:"added"},If={type:"removed"},fs={type:"childadded",child:null},Ll={type:"childremoved",child:null},Dl=!0,Nl=!0,Ke=class r extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new F,e=new ii,i=new Te,n=new F(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Wt},normalMatrix:{value:new zt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=Dl,this.matrixWorldAutoUpdate=Nl,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(qh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis(Zh,t)}translateOnAxis(t,e){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis(Zh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(nn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?la.copy(t):la.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nn.lookAt(sr,la,this.up):nn.lookAt(la,sr,this.up),this.quaternion.setFromRotationMatrix(nn),n&&(nn.extractRotation(n.matrixWorld),ds.setFromRotationMatrix(nn),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),fs.child=t,this.dispatchEvent(fs),fs.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(If),Ll.child=t,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,Rf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,Cf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nl=t}};Ke.DEFAULT_UP=new F(0,1,0);var Yn=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pf={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,i),g=this._getHandJoint(c,_);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Yn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Gn={h:0,s:0,l:0};function Ul(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var It=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Qt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Qt.workingColorSpace){if(t=vf(t,1),e=$t(e,0,1),i=$t(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Ul(a,s,t+1/3),this.g=Ul(a,s,t),this.b=Ul(a,s,t-1/3)}return Qt.colorSpaceToWorking(this,n),this}setStyle(t,e=De){function i(s){s!==void 0&&parseFloat(s)<1&&Lt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Lt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let i=ju[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cn(t.r),this.g=cn(t.g),this.b=cn(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return Qt.workingToColorSpace($e.copy(this),t),Math.round($t($e.r*255,0,255))*65536+Math.round($t($e.g*255,0,255))*256+Math.round($t($e.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace($e.copy(this),e);let i=$e.r,n=$e.g,s=$e.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=De){Qt.workingToColorSpace($e.copy(this),t);let e=$e.r,i=$e.g,n=$e.b;return t!==De?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ei),this.setHSL(Ei.h+t,Ei.s+e,Ei.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ei),t.getHSL(Gn),Ei.s===0&&(Ei.h=Gn.h),Gn.s===0&&(Gn.h=Ei.h);let i=Al(Ei.h,Gn.h,e),n=Al(Ei.s,Gn.s,e),s=Al(Ei.l,Gn.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new It;It.NAMES=ju;var Zn=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ti=new F,sn=new F,Fl=new F,rn=new F,ps=new F,ms=new F,Kh=new F,Ol=new F,Bl=new F,zl=new F,kl=new Bt,Hl=new Bt,Gl=new Bt,_r=class r{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ti.subVectors(t,e),n.cross(Ti);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Ti.subVectors(n,e),sn.subVectors(i,e),Fl.subVectors(t,e);let a=Ti.dot(Ti),o=Ti.dot(sn),l=Ti.dot(Fl),c=sn.dot(sn),h=sn.dot(Fl),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,rn)===null?!1:rn.x>=0&&rn.y>=0&&rn.x+rn.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,rn.x),l.addScaledVector(a,rn.y),l.addScaledVector(o,rn.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return kl.setScalar(0),Hl.setScalar(0),Gl.setScalar(0),kl.fromBufferAttribute(t,e),Hl.fromBufferAttribute(t,i),Gl.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(kl,s.x),a.addScaledVector(Hl,s.y),a.addScaledVector(Gl,s.z),a}static isFrontFacing(t,e,i,n){return Ti.subVectors(i,e),sn.subVectors(t,e),Ti.cross(sn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),sn.subVectors(this.a,this.b),Ti.cross(sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;ps.subVectors(n,i),ms.subVectors(s,i),Ol.subVectors(t,i);let l=ps.dot(Ol),c=ms.dot(Ol);if(l<=0&&c<=0)return e.copy(i);Bl.subVectors(t,n);let h=ps.dot(Bl),u=ms.dot(Bl);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ps,a);zl.subVectors(t,s);let f=ps.dot(zl),p=ms.dot(zl);if(p>=0&&f<=p)return e.copy(s);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(ms,o);let x=h*p-f*u;if(x<=0&&u-h>=0&&f-p>=0)return Kh.subVectors(s,n),o=(u-h)/(u-h+(f-p)),e.copy(n).addScaledVector(Kh,o);let g=1/(x+_+d);return a=_*g,o=d*g,e.copy(i).addScaledVector(ps,a).addScaledVector(ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ci=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ai):Ai.fromBufferAttribute(s,a),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ca.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ca.copy(i.boundingBox)),ca.applyMatrix4(t.matrixWorld),this.union(ca)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(rr),ha.subVectors(this.max,rr),gs.subVectors(t.a,rr),xs.subVectors(t.b,rr),_s.subVectors(t.c,rr),!Vl(Lf,gs,xs,_s,ha)))return!1;wn.subVectors(xs,gs),En.subVectors(_s,xs),Vn.subVectors(gs,_s);let e=[0,-wn.z,wn.y,0,-En.z,En.y,0,-Vn.z,Vn.y,wn.z,0,-wn.x,En.z,0,-En.x,Vn.z,0,-Vn.x,-wn.y,wn.x,0,-En.y,En.x,0,-Vn.y,Vn.x,0];return Vl(e,gs,xs,_s,ha)?(ua.crossVectors(wn,En),e=[ua.x,ua.y,ua.z],Vl(e,gs,xs,_s,ha)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(an),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},an=[new F,new F,new F,new F,new F,new F,new F,new F],Ai=new F,ca=new Ci,gs=new F,xs=new F,_s=new F,wn=new F,En=new F,Vn=new F,rr=new F,ha=new F,ua=new F,Wn=new F,Lf=[1,0,0,0,1,0,0,0,1];function Vl(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Wn.fromArray(r,s);let o=n.x*Math.abs(Wn.x)+n.y*Math.abs(Wn.y)+n.z*Math.abs(Wn.z),l=t.dot(Wn),c=e.dot(Wn),h=i.dot(Wn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Le=new F,da=new Gt,Df=0,Zt=class extends Hi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Df++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zu,this.updateRanges=[],this.gpuType=Je,this.version=0,this._normalizationScale=t!==void 0?Dc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)da.fromBufferAttribute(this,e),da.applyMatrix3(t),this.setXY(e,da.x,da.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mf(t,this.array)}};var vr=class extends Zt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var yr=class extends Zt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ee=class extends Zt{constructor(t,e,i){super(new Float32Array(t),e,i)}},Nf=new Ci,ar=new F,Wl=new F,vi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Nf.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);let e=ar.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ar,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(Wl)),this.expandByPoint(ar.copy(t.center).sub(Wl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Uf=0,xi=new Wt,Xl=new Ke,vs=new F,ci=new Ci,or=new Ci,Fi=new F,fa=new F,pa=new F,be=class r extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gf(t)?yr:vr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new zt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,i){return xi.makeTranslation(t,e,i),this.applyMatrix4(xi),this}scale(t,e,i){return xi.makeScale(t,e,i),this.applyMatrix4(xi),this}lookAt(t){return Xl.lookAt(t),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];ci.setFromBufferAttribute(s),this.morphTargetsRelative?(fa.addVectors(this.boundingBox.min,ci.min),pa.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(fa),this.boundingBox.expandByPoint(pa)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];or.setFromBufferAttribute(o),this.morphTargetsRelative?(fa.addVectors(ci.min,or.min),pa.addVectors(ci.max,or.max),ci.expandByPoint(fa),ci.expandByPoint(pa)):(ci.expandByPoint(or.min),ci.expandByPoint(or.max))}ci.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)Fi.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Fi));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Fi.fromBufferAttribute(o,c),l&&(vs.fromBufferAttribute(t,c),Fi.add(vs)),n=Math.max(n,i.distanceToSquared(Fi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new F,l[C]=new F;let h=new F,u=new F,d=new F,f=new Gt,p=new Gt,_=new Gt,x=new F,g=new F;function v(C,A,D){c[C]=c[A]=c[D]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,D),f.fromBufferAttribute(s,C),p.fromBufferAttribute(s,A),_.fromBufferAttribute(s,D),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(N),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(N),o[C].add(x),o[A].add(x),o[D].add(x),l[C].add(g),l[A].add(g),l[D].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,A=b.length;C<A;++C){let D=b[C],N=D.start,P=D.count;for(let H=N,G=Math.min(t.count,N+P);H<G;H+=3)v(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let M=new F,T=new F,E=new F,m=new F;function w(C){E.fromBufferAttribute(n,C),m.copy(E);let A=o[C];M.copy(A),M.sub(E.multiplyScalar(E.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(m.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(m,M).normalize()),T.crossVectors(m,A);let N=T.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,N)}for(let C=0,A=i.count;C<A;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Zt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new F,s=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),x=t.getX(d+2);n.fromBufferAttribute(e,p),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,x),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,x),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fi.fromBufferAttribute(t,e),Fi.normalize(),t.setXYZ(e,Fi.x,Fi.y,Fi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,x=l.length;_<x;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Zt(d,h,u)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ql=new F,Ff=new F,Of=new zt,Ri=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=ql.subVectors(i,e).cross(Ff.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(ql),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Of.getNormalMatrix(t),n=this.coplanarPoint(ql).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Bf=0,hn=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=Os,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uc,this.blendDst=jn,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Lt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Lt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ri().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var on=new F,Yl=new F,ma=new F,ga=new F,Mr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,on)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=on.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(on.copy(this.origin).addScaledVector(this.direction,e),on.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Yl.copy(t).add(e).multiplyScalar(.5),ma.copy(e).sub(t).normalize(),ga.copy(this.origin).sub(Yl);let s=t.distanceTo(e)*.5,a=-this.direction.dot(ma),o=ga.dot(this.direction),l=-ga.dot(ma),c=ga.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Yl).addScaledVector(ma,d),f}intersectSphere(t,e){if(t.radius<0)return null;on.subVectors(t.center,this.origin);let i=on.dot(this.direction),n=on.dot(on)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,on)!==null}intersectTriangle(t,e,i,n,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,x=e.z-a.z,g=i.x-a.x,v=i.y-a.y,b=i.z-a.z,M=Math.abs(l),T=Math.abs(c),E=Math.abs(h),m,w,C,A,D,N,P,H,G,q,O,Q;if(M>=T&&M>=E?(C=l,N=u,G=p,Q=g,l>=0?(m=c,w=h,A=d,D=f,P=_,H=x,q=v,O=b):(m=h,w=c,A=f,D=d,P=x,H=_,q=b,O=v)):T>=E?(C=c,N=d,G=_,Q=v,c>=0?(m=h,w=l,A=f,D=u,P=x,H=p,q=b,O=g):(m=l,w=h,A=u,D=f,P=p,H=x,q=g,O=b)):(C=h,N=f,G=x,Q=b,h>=0?(m=l,w=c,A=u,D=d,P=p,H=_,q=g,O=v):(m=c,w=l,A=d,D=u,P=_,H=p,q=v,O=g)),C===0)return null;let X=m/C,J=w/C,rt=1/C,gt=A-X*N,Dt=D-J*N,Y=P-X*G,st=H-J*G,pt=q-X*Q,Mt=O-J*Q,ot=pt*st-Mt*Y,Rt=gt*Mt-Dt*pt,Kt=Y*Dt-st*gt;if(n){if(ot<0||Rt<0||Kt<0)return null}else if((ot<0||Rt<0||Kt<0)&&(ot>0||Rt>0||Kt>0))return null;let Et=ot+Rt+Kt;if(Et===0)return null;let jt=rt*(ot*N+Rt*G+Kt*Q);return(Et>0?jt<0:jt>0)?null:this.at(jt/Et,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},An=class extends hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Jh=new Wt,Xn=new Mr,xa=new vi,Qh=new F,_a=new F,va=new F,ya=new F,jh=new F,tu=new F,eu=new F,Ma=new Gt,Sa=new Gt,ba=new Gt,Zl=new Bt,wa=new Bt,iu=new F,Ea=new F,le=class extends Ke{constructor(t=new be,e=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(a&&l){wa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Zl.fromBufferAttribute(a[c],e),o?wa.addScaledVector(Zl,u):wa.addScaledVector(Zl.sub(i),u))}i.add(wa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(s),Xn.copy(t.ray).recast(t.near),!(xa.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(xa,Qh)===null||Xn.origin.distanceToSquared(Qh)>(t.far-t.near)**2))&&(Jh.copy(s).invert(),Xn.copy(t.ray).applyMatrix4(Jh),!(i.boundingBox!==null&&Xn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xn)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let x=d[p],g=a[x.materialIndex],v=Math.max(x.start,f.start),b=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let M=v,T=b;M<T;M+=3){let E=o.getX(M),m=o.getX(M+1),w=o.getX(M+2);n=Ta(this,g,t,i,c,h,u,E,m,w),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=x.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let x=p,g=_;x<g;x+=3){let v=o.getX(x),b=o.getX(x+1),M=o.getX(x+2);n=Ta(this,a,t,i,c,h,u,v,b,M),n&&(n.faceIndex=Math.floor(x/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let x=d[p],g=a[x.materialIndex],v=Math.max(x.start,f.start),b=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let M=v,T=b;M<T;M+=3){let E=M,m=M+1,w=M+2;n=Ta(this,g,t,i,c,h,u,E,m,w),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=x.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let x=p,g=_;x<g;x+=3){let v=x,b=x+1,M=x+2;n=Ta(this,a,t,i,c,h,u,v,b,M),n&&(n.faceIndex=Math.floor(x/3),e.push(n))}}}};function zf(r,t,e,i,n,s,a,o){let l;if(t.side===ni?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===Vi,o),l===null)return null;Ea.copy(o),Ea.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Ea);return c<e.near||c>e.far?null:{distance:c,point:Ea.clone(),object:r}}function Ta(r,t,e,i,n,s,a,o,l,c){r.getVertexAttribute("position",o,_a),r.getVertexAttribute("position",l,va),r.getVertexAttribute("position",c,ya);let h=zf(r,t,e,i,_a,va,ya,iu);if(h){let u=new F;_r.getBarycoord(iu,_a,va,ya,u),n&&(r.getVertexAttribute("uv",o,Ma),r.getVertexAttribute("uv",l,Sa),r.getVertexAttribute("uv",c,ba),h.uv=new Gt().addScaledVector(Ma,u.x).addScaledVector(Sa,u.y).addScaledVector(ba,u.z)),s&&(r.getVertexAttribute("uv1",o,Ma),r.getVertexAttribute("uv1",l,Sa),r.getVertexAttribute("uv1",c,ba),h.uv1=new Gt().addScaledVector(Ma,u.x).addScaledVector(Sa,u.y).addScaledVector(ba,u.z)),a&&(r.getVertexAttribute("normal",o,jh),r.getVertexAttribute("normal",l,tu),r.getVertexAttribute("normal",c,eu),h.normal=new F().addScaledVector(jh,u.x).addScaledVector(tu,u.y).addScaledVector(eu,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};_r.getNormal(_a,va,ya,d.normal),h.face=d,h.barycoord=u}return h}var lr=new Bt,nu=new Bt,su=new Bt,ru=new Bt,cr=new Bt,Aa=new F,$l=new vi,au=new Wt,Kl=new Mr,Sr=class extends le{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ql,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ci),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Aa),this.boundingBox.expandByPoint(Aa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Aa),this.boundingSphere.expandByPoint(Aa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$l.copy(this.boundingSphere),$l.applyMatrix4(n),t.ray.intersectsSphere($l)!==!1&&(au.copy(n).invert(),Kl.copy(t.ray).applyMatrix4(au),!(this.boundingBox!==null&&Kl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Kl)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(cr.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,cr),i.x=cr.x,i.y=cr.y,i.z=cr.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Bt,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ql?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Lt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;nu.fromBufferAttribute(n.attributes.skinIndex,t),su.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(lr.copy(e),e.set(0,0,0,0)):(lr.set(e.x,e.y,e.z,1),e.set(0,0,0)),lr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=su.getComponent(s);if(a!==0){let o=nu.getComponent(s);ru.copy(lr).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(ru,a)}}return e.isVector4&&(e.w=lr.w),e.applyMatrix4(this.bindMatrixInverse)}},Ls=class extends Ke{constructor(){super(),this.isBone=!0,this.type="Bone"}},_e=class extends ei{constructor(t=null,e=1,i=1,n,s,a,o,l,c=fe,h=fe,u,d){super(null,a,o,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ou=new Wt,kf=new Wt,br=class r{constructor(t=[],e=[]){this.uuid=Gs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Lt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Wt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,a=t.length;s<a;s++){let o=t[s]?t[s].matrixWorld:kf;ou.multiplyMatrices(o,e[s]),ou.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new _e(e,t,t,ue,Je);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let s=t.bones[i],a=e[s];a===void 0&&(Lt("Skeleton: No bone found with UUID:",s),a=new Ls),this.bones.push(a),this.boneInverses.push(new Wt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,s=e.length;n<s;n++){let a=e[n];t.bones.push(a.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},Gi=class extends Zt{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ys=new Wt,lu=new Wt,Ra=[],cu=new Ci,Hf=new Wt,hr=new le,ur=new vi,Rn=class extends le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Hf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),cu.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),ur.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(i),t.ray.intersectsSphere(ur)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,ys),lu.multiplyMatrices(i,ys),hr.matrixWorld=lu,hr.raycast(t,Ra);for(let a=0,o=Ra.length;a<o;a++){let l=Ra[a];l.instanceId=s,l.object=this,e.push(l)}Ra.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new _e(new Float32Array(n*this.count),n,this.count,mo,Je));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qn=new vi,Gf=new Gt(.5,.5),Ca=new F,Cn=class{constructor(t=new Ri,e=new Ri,i=new Ri,n=new Ri,s=new Ri,a=new Ri){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=_i,i=!1){let n=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],_=s[9],x=s[10],g=s[11],v=s[12],b=s[13],M=s[14],T=s[15];if(n[0].setComponents(c-a,f-h,g-p,T-v).normalize(),n[1].setComponents(c+a,f+h,g+p,T+v).normalize(),n[2].setComponents(c+o,f+u,g+_,T+b).normalize(),n[3].setComponents(c-o,f-u,g-_,T-b).normalize(),i)n[4].setComponents(l,d,x,M).normalize(),n[5].setComponents(c-l,f-d,g-x,T-M).normalize();else if(n[4].setComponents(c-l,f-d,g-x,T-M).normalize(),e===_i)n[5].setComponents(c+l,f+d,g+x,T+M).normalize();else if(e===Rs)n[5].setComponents(l,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qn)}intersectsSprite(t){qn.center.set(0,0,0);let e=Gf.distanceTo(t.center);return qn.radius=.7071067811865476+e,qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(qn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ca.x=n.normal.x>0?t.max.x:t.min.x,Ca.y=n.normal.y>0?t.max.y:t.min.y,Ca.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hu=new Wt,Za=class r{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];hu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new Cn),i[n].setFromProjectionMatrix(hu,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Cn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new r().copy(this)}};var wr=class extends ei{constructor(t=[],e=gn,i,n,s,a,o,l,c,h){super(t,e,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Er=class extends ei{constructor(t,e,i,n,s,a,o,l,c){super(t,e,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var un=class extends ei{constructor(t,e,i=Ii,n,s,a,o=fe,l=fe,c,h=ki,u=1){if(h!==ki&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Tr=class extends un{constructor(t,e=Ii,i=gn,n,s,a=fe,o=fe,l,c=ki){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ar=class extends ei{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ds=class r extends be{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,s,0),p("z","y","x",1,-1,i,e,-t,a,s,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,s,4),p("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2));function p(_,x,g,v,b,M,T,E,m,w,C){let A=M/m,D=T/w,N=M/2,P=T/2,H=E/2,G=m+1,q=w+1,O=0,Q=0,X=new F;for(let J=0;J<q;J++){let rt=J*D-P;for(let gt=0;gt<G;gt++){let Dt=gt*A-N;X[_]=Dt*v,X[x]=rt*b,X[g]=H,c.push(X.x,X.y,X.z),X[_]=0,X[x]=0,X[g]=E>0?1:-1,h.push(X.x,X.y,X.z),u.push(gt/m),u.push(1-J/w),O+=1}}for(let J=0;J<w;J++)for(let rt=0;rt<m;rt++){let gt=d+rt+G*J,Dt=d+rt+G*(J+1),Y=d+(rt+1)+G*(J+1),st=d+(rt+1)+G*J;l.push(gt,Dt,st),l.push(Dt,Y,st),Q+=6}o.addGroup(f,Q,C),f+=Q,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var $a=class r extends be{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],a=[];o(n),c(i),h(),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(s.slice(),3)),this.setAttribute("uv",new Ee(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new F,M=new F,T=new F;for(let E=0;E<e.length;E+=3)f(e[E+0],b),f(e[E+1],M),f(e[E+2],T),l(b,M,T,v)}function l(v,b,M,T){let E=T+1,m=[];for(let w=0;w<=E;w++){m[w]=[];let C=v.clone().lerp(M,w/E),A=b.clone().lerp(M,w/E),D=E-w;for(let N=0;N<=D;N++)N===0&&w===E?m[w][N]=C:m[w][N]=C.clone().lerp(A,N/D)}for(let w=0;w<E;w++)for(let C=0;C<2*(E-w)-1;C++){let A=Math.floor(C/2);C%2===0?(d(m[w][A+1]),d(m[w+1][A]),d(m[w][A])):(d(m[w][A+1]),d(m[w+1][A+1]),d(m[w+1][A]))}}function c(v){let b=new F;for(let M=0;M<s.length;M+=3)b.x=s[M+0],b.y=s[M+1],b.z=s[M+2],b.normalize().multiplyScalar(v),s[M+0]=b.x,s[M+1]=b.y,s[M+2]=b.z}function h(){let v=new F;for(let b=0;b<s.length;b+=3){v.x=s[b+0],v.y=s[b+1],v.z=s[b+2];let M=x(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;a.push(M,1-T)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let b=a[v+0],M=a[v+2],T=a[v+4],E=Math.max(b,M,T),m=Math.min(b,M,T);E>.9&&m<.1&&(b<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,b){let M=v*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function p(){let v=new F,b=new F,M=new F,T=new F,E=new Gt,m=new Gt,w=new Gt;for(let C=0,A=0;C<s.length;C+=9,A+=6){v.set(s[C+0],s[C+1],s[C+2]),b.set(s[C+3],s[C+4],s[C+5]),M.set(s[C+6],s[C+7],s[C+8]),E.set(a[A+0],a[A+1]),m.set(a[A+2],a[A+3]),w.set(a[A+4],a[A+5]),T.copy(v).add(b).add(M).divideScalar(3);let D=x(T);_(E,A+0,v,D),_(m,A+2,b,D),_(w,A+4,M,D)}}function _(v,b,M,T){T<0&&v.x===1&&(a[b]=v.x-1),M.x===0&&M.z===0&&(a[b]=T/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var Rr=class r extends $a{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var dn=class r extends be{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],_=[],x=[];for(let g=0;g<h;g++){let v=g*d-a;for(let b=0;b<c;b++){let M=b*u-s;p.push(M,-v,0),_.push(0,0,1),x.push(b/o),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let b=v+c*g,M=v+c*(g+1),T=v+1+c*(g+1),E=v+1+c*g;f.push(b,M,E),f.push(M,T,E)}this.setIndex(f),this.setAttribute("position",new Ee(p,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var Cr=class extends hn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new It(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function ns(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(uu(n))n.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(uu(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Qe(r){let t={};for(let e=0;e<r.length;e++){let i=ns(r[e]);for(let n in i)t[n]=i[n]}return t}function uu(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Vf(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Nc(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var td={clone:ns,merge:Qe},Wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ae=class extends hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wf,this.fragmentShader=Xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=Vf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new It().setHex(n.value);break;case"v2":this.uniforms[i].value=new Gt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new F().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Bt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new zt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Wt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ka=class extends Ae{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fn=class extends hn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ns=class extends hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ja=class extends hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ms(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Ia(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var In=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qa=class extends In{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tc,endingEnd:tc}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case ec:s=t,o=2*e-i;break;case ic:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ec:a=t,l=2*i-e;break;case ic:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),_=p*p,x=_*p,g=-d*x+2*d*_-d*p,v=(1+d)*x+(-1.5-2*d)*_+(-.5+d)*p+1,b=(-1-f)*x+(1.5+f)*_+.5*p,M=f*x-f*_;for(let T=0;T!==o;++T)s[T]=g*a[h+T]+v*a[c+T]+b*a[l+T]+M*a[u+T];return s}},ja=class extends In{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},to=class extends In{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},eo=class extends In{interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),_=1-p;for(let x=0;x!==o;++x)s[x]=a[c+x]*_+a[l+x]*p;return s}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let _=a[c+p],x=a[l+p],g=f*d+p*2,v=u[g],b=u[g+1],M=t*d+p*2,T=h[M],E=h[M+1],m=Yf(i,e,v,T,n);s[p]=ed(m,_,b,E,x)}return s}};function ed(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function qf(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function Yf(r,t,e,i,n){let s=(r-t)/(n-t);for(let a=0;a<8;a++){let o=ed(s,t,e,i,n)-r;if(Math.abs(o)<1e-10)break;let l=qf(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var ui=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ms(e,this.TimeBufferType),this.values=Ms(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ms(t.times,Array),values:Ms(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Ia(t.settings)&&(i.settings={inTangents:Ms(t.settings.inTangents,Array),outTangents:Ms(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new eo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case dr:e=this.InterpolantFactoryMethodDiscrete;break;case Va:e=this.InterpolantFactoryMethodLinear;break;case Na:e=this.InterpolantFactoryMethodSmooth;break;case jl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Lt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return Na;case this.InterpolantFactoryMethodBezier:return jl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Ia(this.settings)&&(du(this.settings.inTangents,t),du(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Ia(this.settings)&&(fu(this.settings.inTangents,t),fu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&_f(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Na,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Ia(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function du(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function fu(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=Va;var Pn=class extends ui{constructor(t,e,i){super(t,e,i)}};Pn.prototype.ValueTypeName="bool";Pn.prototype.ValueBufferType=Array;Pn.prototype.DefaultInterpolation=dr;Pn.prototype.InterpolantFactoryMethodLinear=void 0;Pn.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends ui{constructor(t,e,i,n){super(t,e,i,n)}};io.prototype.ValueTypeName="color";var no=class extends ui{constructor(t,e,i,n){super(t,e,i,n)}};no.prototype.ValueTypeName="number";var so=class extends In{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Te.slerpFlat(s,0,a,c-o,a,c,l);return s}},Ir=class extends ui{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new so(this.times,this.values,this.getValueSize(),t)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Ln=class extends ui{constructor(t,e,i){super(t,e,i)}};Ln.prototype.ValueTypeName="string";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=dr;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends ui{constructor(t,e,i,n){super(t,e,i,n)}};ro.prototype.ValueTypeName="vector";var ao=class{constructor(t,e,i){let n=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},id=new ao,oo=class{constructor(t){this.manager=t!==void 0?t:id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};oo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pr=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Jl=new Wt,pu=new F,mu=new F,Lr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cn,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;pu.setFromMatrixPosition(t.matrixWorld),e.position.copy(pu),mu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Jl,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;t.coordinateSystem===Rs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Pa=new F,La=new Te,Oi=new F,Dr=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pa,La,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,La,Oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Pa,La,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,La,Oi.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Tn=new F,gu=new Gt,xu=new Gt,ke=class extends Dr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wa*2*Math.atan(Math.tan(Tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Tn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z),Tn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z)}getViewSize(t,e){return this.getViewBounds(t,gu,xu),e.subVectors(xu,gu)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var nc=class extends Lr{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0}},Nr=class extends Pr{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new nc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ur=class extends Dr{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sc=class extends Lr{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$n=class extends Pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new sc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var pn=class extends be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ss=-90,bs=1,Us=class extends Ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ke(Ss,bs,t,e);n.layers=this.layers,this.add(n);let s=new ke(Ss,bs,t,e);s.layers=this.layers,this.add(s);let a=new ke(Ss,bs,t,e);a.layers=this.layers,this.add(a);let o=new ke(Ss,bs,t,e);o.layers=this.layers,this.add(o);let l=new ke(Ss,bs,t,e);l.layers=this.layers,this.add(l);let c=new ke(Ss,bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===_i)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,n),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},lo=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uc="\\[\\]\\.:\\/",Zf=new RegExp("["+Uc+"]","g"),Fc="[^"+Uc+"]",$f="[^"+Uc.replace("\\.","")+"]",Kf=/((?:WC+[\/:])*)/.source.replace("WC",Fc),Jf=/(WCOD+)?/.source.replace("WCOD",$f),Qf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fc),jf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fc),tp=new RegExp("^"+Kf+Jf+Qf+jf+"$"),ep=["material","materials","bones","map"],Da=["__proto__","constructor","prototype"],rc=class{constructor(t,e,i){let n=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zf,"")}static parseTrackName(t){let e=tp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);ep.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Da.includes(i)||Da.includes(e.objectIndex)||Da.includes(n)||Da.includes(s)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=rc;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zx=new Float32Array(1);var Gc=class Gc{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};Gc.prototype.isMatrix2=!0;var ac=Gc;var ln=ip();function ip(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}function np(r){Math.abs(r)>65504&&Lt("DataUtils.toHalfFloat(): Value out of range."),r=$t(r,-65504,65504),ln.floatView[0]=r;let t=ln.uint32View[0],e=t>>23&511;return ln.baseTable[e]+((t&8388607)>>ln.shiftTable[e])}function sp(r){let t=r>>10;return ln.uint32View[0]=ln.mantissaTable[ln.offsetTable[t]+(r&1023)]+ln.exponentTable[t],ln.floatView[0]}var Fr=class{static toHalfFloat(t){return np(t)}static fromHalfFloat(t){return sp(t)}};function Oc(r,t,e,i){let n=rp(i);switch(e){case Ec:return r*t;case mo:return r*t/n.components*n.byteLength;case go:return r*t/n.components*n.byteLength;case Pi:return r*t*2/n.components*n.byteLength;case xo:return r*t*2/n.components*n.byteLength;case Tc:return r*t*3/n.components*n.byteLength;case ue:return r*t*4/n.components*n.byteLength;case _o:return r*t*4/n.components*n.byteLength;case Br:case zr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case kr:case Hr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case yo:case So:return Math.max(r,16)*Math.max(t,8)/4;case vo:case Mo:return Math.max(r,8)*Math.max(t,8)/2;case bo:case wo:case To:case Ao:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Eo:case Gr:case Ro:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Co:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Io:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Po:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Do:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case No:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case zo:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case ko:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Go:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Vo:case Wo:case Xo:return Math.ceil(r/4)*Math.ceil(t/4)*16;case qo:case Yo:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Vr:case Zo:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rp(r){switch(r){case ri:case Mc:return{byteLength:1,components:1};case ks:case Sc:case di:return{byteLength:2,components:1};case fo:case po:return{byteLength:2,components:4};case Ii:case uo:case Je:return{byteLength:4,components:1};case bc:case wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wd(){let r=null,t=!1,e=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function op(r){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=r.HALF_FLOAT;else if(h instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=r.SHORT;else if(h instanceof Uint32Array)p=r.UNSIGNED_INT;else if(h instanceof Int32Array)p=r.INT;else if(h instanceof Int8Array)p=r.BYTE;else if(h instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(r.bindBuffer(h,l),d.length===0)r.bufferSubData(h,0,u);else{d.sort(n);let f=0;for(let p=1;p<d.length;p++){let _=d[f],x=d[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let x=d[p];r.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cp=`#ifdef USE_ALPHAHASH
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
#endif`,hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gp=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_p=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mp=`#ifdef USE_IRIDESCENCE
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
#endif`,Sp=`#ifdef USE_BUMPMAP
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Pp=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Lp=`vec3 transformedNormal = objectNormal;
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
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Op="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,jp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,t0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,r0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,a0=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x0=`#if defined( USE_POINTS_UV )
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
#endif`,_0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b0=`#ifdef USE_MORPHTARGETS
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
#endif`,w0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,T0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,I0=`#ifdef USE_NORMALMAP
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
#endif`,P0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,X0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,q0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,J0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,em=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,im=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lm=`uniform sampler2D t2D;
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`#include <common>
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
}`,pm=`#if DEPTH_PACKING == 3200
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
}`,mm=`#define DISTANCE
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
}`,gm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`uniform float scale;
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
}`,ym=`uniform vec3 diffuse;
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
}`,Mm=`#include <common>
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
}`,Sm=`uniform vec3 diffuse;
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
}`,bm=`#define LAMBERT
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
}`,wm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Em=`#define MATCAP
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
}`,Tm=`#define MATCAP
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
}`,Am=`#define NORMAL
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
}`,Rm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Cm=`#define PHONG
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
}`,Im=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Pm=`#define STANDARD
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
}`,Lm=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Dm=`#define TOON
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
}`,Nm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Um=`uniform float size;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Bm=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,zm=`uniform float rotation;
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
}`,km=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:lp,alphahash_pars_fragment:cp,alphamap_fragment:hp,alphamap_pars_fragment:up,alphatest_fragment:dp,alphatest_pars_fragment:fp,aomap_fragment:pp,aomap_pars_fragment:mp,batching_pars_vertex:gp,batching_vertex:xp,begin_vertex:_p,beginnormal_vertex:vp,bsdfs:yp,iridescence_fragment:Mp,bumpmap_pars_fragment:Sp,clipping_planes_fragment:bp,clipping_planes_pars_fragment:wp,clipping_planes_pars_vertex:Ep,clipping_planes_vertex:Tp,color_fragment:Ap,color_pars_fragment:Rp,color_pars_vertex:Cp,color_vertex:Ip,common:Pp,defaultnormal_vertex:Lp,displacementmap_pars_vertex:Dp,displacementmap_vertex:Np,emissivemap_fragment:Up,emissivemap_pars_fragment:Fp,colorspace_fragment:Op,colorspace_pars_fragment:Bp,envmap_fragment:zp,envmap_common_pars_fragment:kp,envmap_pars_fragment:Hp,envmap_pars_vertex:Gp,envmap_physical_pars_fragment:jp,envmap_vertex:Vp,fog_vertex:Wp,fog_pars_vertex:Xp,fog_fragment:qp,fog_pars_fragment:Yp,gradientmap_pars_fragment:Zp,lightmap_pars_fragment:$p,lights_lambert_fragment:Kp,lights_lambert_pars_fragment:Jp,lights_pars_begin:Qp,lights_toon_fragment:t0,lights_toon_pars_fragment:e0,lights_phong_fragment:i0,lights_phong_pars_fragment:n0,lights_physical_fragment:s0,lights_physical_pars_fragment:r0,lights_fragment_begin:a0,lights_fragment_maps:o0,lights_fragment_end:l0,lightprobes_pars_fragment:c0,logdepthbuf_fragment:h0,logdepthbuf_pars_fragment:u0,logdepthbuf_pars_vertex:d0,logdepthbuf_vertex:f0,map_fragment:p0,map_pars_fragment:m0,map_particle_fragment:g0,map_particle_pars_fragment:x0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:v0,morphinstance_vertex:y0,morphcolor_vertex:M0,morphnormal_vertex:S0,morphtarget_pars_vertex:b0,morphtarget_vertex:w0,normal_fragment_begin:E0,normal_fragment_maps:T0,normal_pars_fragment:A0,normal_pars_vertex:R0,normal_vertex:C0,normalmap_pars_fragment:I0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:D0,iridescence_pars_fragment:N0,opaque_fragment:U0,packing:F0,premultiplied_alpha_fragment:O0,project_vertex:B0,dithering_fragment:z0,dithering_pars_fragment:k0,roughnessmap_fragment:H0,roughnessmap_pars_fragment:G0,shadowmap_pars_fragment:V0,shadowmap_pars_vertex:W0,shadowmap_vertex:X0,shadowmask_pars_fragment:q0,skinbase_vertex:Y0,skinning_pars_vertex:Z0,skinning_vertex:$0,skinnormal_vertex:K0,specularmap_fragment:J0,specularmap_pars_fragment:Q0,tonemapping_fragment:j0,tonemapping_pars_fragment:tm,transmission_fragment:em,transmission_pars_fragment:im,uv_pars_fragment:nm,uv_pars_vertex:sm,uv_vertex:rm,worldpos_vertex:am,background_vert:om,background_frag:lm,backgroundCube_vert:cm,backgroundCube_frag:hm,cube_vert:um,cube_frag:dm,depth_vert:fm,depth_frag:pm,distance_vert:mm,distance_frag:gm,equirect_vert:xm,equirect_frag:_m,linedashed_vert:vm,linedashed_frag:ym,meshbasic_vert:Mm,meshbasic_frag:Sm,meshlambert_vert:bm,meshlambert_frag:wm,meshmatcap_vert:Em,meshmatcap_frag:Tm,meshnormal_vert:Am,meshnormal_frag:Rm,meshphong_vert:Cm,meshphong_frag:Im,meshphysical_vert:Pm,meshphysical_frag:Lm,meshtoon_vert:Dm,meshtoon_frag:Nm,points_vert:Um,points_frag:Fm,shadow_vert:Om,shadow_frag:Bm,sprite_vert:zm,sprite_frag:km},qr=class extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new wr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ds(5,5,5),s=new Ae({name:"CubemapFromEquirect",uniforms:ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ni,blending:Jn});s.uniforms.tEquirect.value=e;let a=new le(n,s),o=e.minFilter;return e.minFilter===si&&(e.minFilter=ae),new Us(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},jo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Us(1,10,null),this._boxMesh=new le(new Ds(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===gn||t.mapping===Dn?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tl(r,t,e){return new qr(r,{minFilter:si,generateMipmaps:t,type:di,colorSpace:fr,depthBuffer:e})}function Xs(r,t,e){return new Ae({name:r,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:ni,blending:Jn,depthTest:!1,depthWrite:!1})}function nd(r){return Xs(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function sd(r){return Xs(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Hm=256,rd=256,Gm=512,Xc=class{constructor(t){this._cubeMapGenerator=new jo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Ko(6/s),16),Hm),o=Math.min(2*a,rd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=tl(a,!1,!1),i.texture.minFilter=ae);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Vm());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===gn||t.mapping===Dn?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Ko(n),rd),Gm);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tl(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Vm(){return Xs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var vt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Yi={basic:{uniforms:Qe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Qe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Qe([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Qe([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Qe([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new It(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Qe([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Qe([vt.points,vt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Qe([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Qe([vt.common,vt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Qe([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Qe([vt.sprite,vt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:Qe([vt.common,vt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:Qe([vt.lights,vt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Yi.physical={uniforms:Qe([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Jo={r:0,b:0,g:0},Wm=new Wt,Ed=new zt;Ed.set(-1,0,0,0,1,0,0,0,1);function Xm(r,t,e,i,n,s){let a=new It(0),o=n===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function _(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let m=E.mapping;(m===gn||m===Dn||m===es||m===Or)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=x(T):E=t.get(E)}return E}function x(T){let E=T.background,m=f.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(T,m));let w=T.backgroundBlurriness;if(m.texture!==E||m.version!==E.pmremVersion||m.blurriness!==w){let C=E.image;if(!(C&&(E.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Xc(r)),m.renderTarget=p.fromTexture(E,w,m.renderTarget),m.texture!==E&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),E.addEventListener("dispose",m.onTextureDispose),m.texture=E),m.version=E.pmremVersion,m.blurriness=w}return m.renderTarget.texture}function g(T){let E=!1,m=_(T);m===null?b(a,o):m&&m.isColor&&(b(m,1),E=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(T,E){let m=_(E);m&&m.isCubeTexture?(c===void 0&&(c=new le(new Ds(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:ns(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wm.makeRotationFromEuler(E.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ed),c.material.toneMapped=Qt.getTransfer(m.colorSpace)!==re,(h!==m||u!==m.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=m,u=m.version,d=r.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new le(new dn(2,2),new Ae({name:"BackgroundMaterial",uniforms:ns(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(m.colorSpace)!==re,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=m,u=m.version,d=r.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,E){T.getRGB(Jo,Nc(r)),e.buffers.color.setClear(Jo.r,Jo.g,Jo.b,E,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),o=E,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,b(a,o)},render:g,addToRenderList:v,dispose:M}}function qm(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,a=!1;function o(D,N,P,H,G){let q=!1,O=u(D,H,P,N);s!==O&&(s=O,c(s.object)),q=f(D,H,P,G),q&&p(D,H,P,G),G!==null&&t.update(G,r.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(D,N,P,H),G!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return r.createVertexArray()}function c(D){return r.bindVertexArray(D)}function h(D){return r.deleteVertexArray(D)}function u(D,N,P,H){let G=H.wireframe===!0,q=i[N.id];q===void 0&&(q={},i[N.id]=q);let O=D.isInstancedMesh===!0?D.id:0,Q=q[O];Q===void 0&&(Q={},q[O]=Q);let X=Q[P.id];X===void 0&&(X={},Q[P.id]=X);let J=X[G];return J===void 0&&(J=d(l()),X[G]=J),J}function d(D){let N=[],P=[],H=[];for(let G=0;G<e;G++)N[G]=0,P[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:P,attributeDivisors:H,object:D,attributes:{},index:null}}function f(D,N,P,H){let G=s.attributes,q=N.attributes,O=0,Q=P.getAttributes();for(let X in Q)if(Q[X].location>=0){let rt=G[X],gt=q[X];if(gt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(gt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(gt=D.instanceColor)),rt===void 0||rt.attribute!==gt||gt&&rt.data!==gt.data)return!0;O++}return s.attributesNum!==O||s.index!==H}function p(D,N,P,H){let G={},q=N.attributes,O=0,Q=P.getAttributes();for(let X in Q)if(Q[X].location>=0){let rt=q[X];rt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(rt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(rt=D.instanceColor));let gt={};gt.attribute=rt,rt&&rt.data&&(gt.data=rt.data),G[X]=gt,O++}s.attributes=G,s.attributesNum=O,s.index=H}function _(){let D=s.newAttributes;for(let N=0,P=D.length;N<P;N++)D[N]=0}function x(D){g(D,0)}function g(D,N){let P=s.newAttributes,H=s.enabledAttributes,G=s.attributeDivisors;P[D]=1,H[D]===0&&(r.enableVertexAttribArray(D),H[D]=1),G[D]!==N&&(r.vertexAttribDivisor(D,N),G[D]=N)}function v(){let D=s.newAttributes,N=s.enabledAttributes;for(let P=0,H=N.length;P<H;P++)N[P]!==D[P]&&(r.disableVertexAttribArray(P),N[P]=0)}function b(D,N,P,H,G,q,O){O===!0?r.vertexAttribIPointer(D,N,P,G,q):r.vertexAttribPointer(D,N,P,H,G,q)}function M(D,N,P,H){_();let G=H.attributes,q=P.getAttributes(),O=N.defaultAttributeValues;for(let Q in q){let X=q[Q];if(X.location>=0){let J=G[Q];if(J===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),J!==void 0){let rt=J.normalized,gt=J.itemSize,Dt=t.get(J);if(Dt===void 0)continue;let Y=Dt.buffer,st=Dt.type,pt=Dt.bytesPerElement,Mt=st===r.INT||st===r.UNSIGNED_INT||J.gpuType===uo;if(J.isInterleavedBufferAttribute){let ot=J.data,Rt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,Kt=J.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Et=0;Et<X.locationSize;Et++)g(X.location+Et,ot.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Et=0;Et<X.locationSize;Et++)x(X.location+Et);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let Et=0;Et<X.locationSize;Et++)b(X.location+Et,gt/X.locationSize,st,rt,Rt*pt,(Kt+gt/X.locationSize*Et)*pt,Mt)}else{if(J.isInstancedBufferAttribute){for(let ot=0;ot<X.locationSize;ot++)g(X.location+ot,J.meshPerAttribute);D.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ot=0;ot<X.locationSize;ot++)x(X.location+ot);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let ot=0;ot<X.locationSize;ot++)b(X.location+ot,gt/X.locationSize,st,rt,gt*pt,gt/X.locationSize*ot*pt,Mt)}}else if(O!==void 0){let rt=O[Q];if(rt!==void 0)switch(rt.length){case 2:r.vertexAttrib2fv(X.location,rt);break;case 3:r.vertexAttrib3fv(X.location,rt);break;case 4:r.vertexAttrib4fv(X.location,rt);break;default:r.vertexAttrib1fv(X.location,rt)}}}}v()}function T(){C();for(let D in i){let N=i[D];for(let P in N){let H=N[P];for(let G in H){let q=H[G];for(let O in q)h(q[O].object),delete q[O];delete H[G]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;let N=i[D.id];for(let P in N){let H=N[P];for(let G in H){let q=H[G];for(let O in q)h(q[O].object),delete q[O];delete H[G]}}delete i[D.id]}function m(D){for(let N in i){let P=i[N];for(let H in P){let G=P[H];if(G[D.id]===void 0)continue;let q=G[D.id];for(let O in q)h(q[O].object),delete q[O];delete G[D.id]}}}function w(D){for(let N in i){let P=i[N],H=D.isInstancedMesh===!0?D.id:0,G=P[H];if(G!==void 0){for(let q in G){let O=G[q];for(let Q in O)h(O[Q].object),delete O[Q];delete G[q]}delete P[H],Object.keys(P).length===0&&delete i[N]}}}function C(){A(),a=!0,s!==n&&(s=n,c(s.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:x,disableUnusedAttributes:v}}function Ym(r,t,e){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Zm(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(m){return!(m!==ue&&i.convert(m)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let w=m===di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==ri&&m!==Je&&!w&&i.convert(m)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Lt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),x=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:M,maxSamples:T,samples:E}}function $m(r){let t=this,e=null,i=0,n=!1,s=!1,a=new Ri,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,x=u.clipShadows,g=r.get(u);if(!n||p===null||p.length===0||s&&!x)s?h(null):c();else{let v=s?0:i,b=v*4,M=g.clippingState||null;l.value=M,M=h(p,d,b,f);for(let T=0;T!==b;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,x=null;if(_!==0){if(x=l.value,p!==!0||x===null){let g=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(x===null||x.length<g)&&(x=new Float32Array(g));for(let b=0,M=f;b!==_;++b,M+=4)a.copy(u[b]).applyMatrix4(v,o),a.normal.toArray(x,M),x[M+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}var ad=256,Km=3,Jm=20,Td=256,Ad=16,Qm=3,jm=new F,tg=new It,Ws=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:a=256,position:o=jm}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(tg));let x=new Us(i,n,h);return x.position.copy(o),x.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ad,Ko(t))}_fromTexture(t,e){t.mapping===gn||t.mapping===Dn?this._setSize(t.image.length===0?ad:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=tl(t,!1,!1),i=Math.log2(t)-Km;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=tl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=eg(),this._integrationMaterial=ig());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Ad);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-Qm)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Td*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ng());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function eg(){return Xs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Td}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ig(){return Xs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ad}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ng(){return Xs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function sg(r){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===es||f===Or)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new qr(p.height);return _.fromEquirectangularTexture(r,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===es||f===Or,_=f===gn||f===Dn;if(p||_){let x=e.get(d),g=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Ws(r)),x=p?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new Ws(r)),x=p?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function o(d,f){return f===es?d.mapping=gn:f===Or&&(d.mapping=Dn),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function rg(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&zi("WebGLRenderer: "+i+" extension not supported."),n}}}function ag(r,t,e,i){let n={},s=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let _=s.get(p);_&&(t.remove(_),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return n[_.id]!==void 0||(_.addEventListener("dispose",o),n[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let x in _)t.update(_[x],r.ARRAY_BUFFER)}function u(p){let _=p.index,x=p.attributes.position,g=0;if(x===void 0)return;let v=_!==null?_.count:x.count-1,b=x.count>=65535?yr:vr,M=new b(Math.ceil(v/3)*6,1),T=M.array;if(_!==null){let m=_.array;g=_.version;for(let w=0,C=0;w<v;w+=3){let A=m[w+0],D=m[w+1],N=m[w+2];T[C++]=A,T[C++]=D,T[C++]=D,T[C++]=N,T[C++]=N,T[C++]=A}}else{g=x.version;for(let m=0,w=0;m<v;m+=3){let C=m+0,A=m+1,D=m+2;T[w++]=C,T[w++]=A,T[w++]=A,T[w++]=D,T[w++]=D,T[w++]=C}}M.version=g;let E=s.get(p);E&&t.remove(E),s.set(p,M)}function d(p){let _=s.get(p);if(_){let x=p.index;x!==null&&_.version<x.version&&u(p)}else u(p);return s.get(p)}function f(){for(let p in n){let _=n[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function og(r,t,e){let i;function n(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){r.drawElements(i,d,s,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(r.drawElementsInstanced(i,d,s,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,f);let _=0;for(let x=0;x<f;x++)_+=d[x];e.update(_,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function lg(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function cg(r,t,e){let i=new WeakMap,n=new Bt;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let C=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let M=o.attributes.position.count*b,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*T*4*u),m=new gr(E,M,T,u);m.type=Je,m.needsUpdate=!0;let w=b*4;for(let A=0;A<u;A++){let D=x[A],N=g[A],P=v[A],H=M*T*4*A;for(let G=0;G<D.count;G++){let q=G*w;f===!0&&(n.fromBufferAttribute(D,G),E[H+q+0]=n.x,E[H+q+1]=n.y,E[H+q+2]=n.z,E[H+q+3]=0),p===!0&&(n.fromBufferAttribute(N,G),E[H+q+4]=n.x,E[H+q+5]=n.y,E[H+q+6]=n.z,E[H+q+7]=0),_===!0&&(n.fromBufferAttribute(P,G),E[H+q+8]=n.x,E[H+q+9]=n.y,E[H+q+10]=n.z,E[H+q+11]=P.itemSize===4?n.w:1)}}d={count:u,texture:m,size:new Gt(M,T)},i.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function hg(r,t,e,i,n){let s=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var ug={[fc]:"LINEAR_TONE_MAPPING",[pc]:"REINHARD_TONE_MAPPING",[mc]:"CINEON_TONE_MAPPING",[gc]:"ACES_FILMIC_TONE_MAPPING",[_c]:"AGX_TONE_MAPPING",[ts]:"NEUTRAL_TONE_MAPPING",[xc]:"CUSTOM_TONE_MAPPING"};function dg(r,t,e,i,n,s){let a=new hi(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new be;h.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let u=new Ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new le(h,u),f=new Ur(-1,1,1,-1,0,1),p=null,_=null,x=!1,g,v=null,b=[],M=!1,T=performance.now();this.setSize=function(E,m){a.setSize(E,m),o!==null&&o.setSize(E,m),l!==null&&l.setSize(E,m);for(let w=0;w<b.length;w++){let C=b[w];C.setSize&&C.setSize(E,m)}},this.setEffects=function(E){b=E,M=b.length>0&&b[0].isRenderPass===!0;let m=a.width,w=a.height;b.length>0&&o===null&&(o=new hi(m,w,{type:di,depthBuffer:!1,stencilBuffer:!1}),l=new hi(m,w,{type:di,depthBuffer:!1,stencilBuffer:!1}));let C=n===!0&&b.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new un(m,w),s===!0&&(c.format=Xi,c.type=is)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<b.length;A++){let D=b[A];D.setSize&&D.setSize(m,w),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(E,m){if(x||E.toneMapping===Wi&&b.length===0)return!1;if(v=m,m!==null){let w=m.width,C=m.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return M===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Wi,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=g,x=!0;let m=performance.now(),w=(m-T)/1e3;T=m;let C=a,A=o;for(let D=0;D<b.length;D++){let N=b[D];N.enabled!==!1&&(N.render(E,A,C,w),N.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(p!==E.outputColorSpace||_!==E.toneMapping){p=E.outputColorSpace,_=E.toneMapping,u.defines={},Qt.getTransfer(p)===re&&(u.defines.SRGB_TRANSFER="");let D=ug[_];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,E.setRenderTarget(v),E.render(d,f),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Rd=new ei,Cd=new un(1,1),Id=new Tr(1),Pd=new gr,Ld=new Ya,Dd=new wr,od=[],ld=[],cd=new Float32Array(16),hd=new Float32Array(9),ud=new Float32Array(4);function qs(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=od[n];if(s===void 0&&(s=new Float32Array(n),od[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Fe(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Oe(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function il(r,t){let e=ld[t];e===void 0&&(e=new Int32Array(t),ld[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function fg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function pg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;r.uniform2fv(this.addr,t),Oe(e,t)}}function mg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;r.uniform3fv(this.addr,t),Oe(e,t)}}function gg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;r.uniform4fv(this.addr,t),Oe(e,t)}}function xg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;ud.set(i),r.uniformMatrix2fv(this.addr,!1,ud),Oe(e,i)}}function _g(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;hd.set(i),r.uniformMatrix3fv(this.addr,!1,hd),Oe(e,i)}}function vg(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,i))return;cd.set(i),r.uniformMatrix4fv(this.addr,!1,cd),Oe(e,i)}}function yg(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Mg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;r.uniform2iv(this.addr,t),Oe(e,t)}}function Sg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;r.uniform3iv(this.addr,t),Oe(e,t)}}function bg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;r.uniform4iv(this.addr,t),Oe(e,t)}}function wg(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Eg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;r.uniform2uiv(this.addr,t),Oe(e,t)}}function Tg(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;r.uniform3uiv(this.addr,t),Oe(e,t)}}function Ag(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;r.uniform4uiv(this.addr,t),Oe(e,t)}}function nl(r){return r.version===0&&(r.compareFunction=Ic,r.needsUpdate=!0),r}function Rg(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=nl(Cd):s=Rd,e.setTexture2D(t||s,n)}function Cg(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Ld,n)}function Ig(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=nl(Id):s=Dd,e.setTextureCube(t||s,n)}function Pg(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Pd,n)}function Lg(r){switch(r){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return xg;case 35675:return _g;case 35676:return vg;case 5124:case 35670:return yg;case 35667:case 35671:return Mg;case 35668:case 35672:return Sg;case 35669:case 35673:return bg;case 5125:return wg;case 36294:return Eg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Pg}}function Dg(r,t){r.uniform1fv(this.addr,t)}function Ng(r,t){let e=qs(t,this.size,2);r.uniform2fv(this.addr,e)}function Ug(r,t){let e=qs(t,this.size,3);r.uniform3fv(this.addr,e)}function Fg(r,t){let e=qs(t,this.size,4);r.uniform4fv(this.addr,e)}function Og(r,t){let e=qs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Bg(r,t){let e=qs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function zg(r,t){let e=qs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function kg(r,t){r.uniform1iv(this.addr,t)}function Hg(r,t){r.uniform2iv(this.addr,t)}function Gg(r,t){r.uniform3iv(this.addr,t)}function Vg(r,t){r.uniform4iv(this.addr,t)}function Wg(r,t){r.uniform1uiv(this.addr,t)}function Xg(r,t){r.uniform2uiv(this.addr,t)}function qg(r,t){r.uniform3uiv(this.addr,t)}function Yg(r,t){r.uniform4uiv(this.addr,t)}function Zg(r,t,e){let i=this.cache,n=t.length,s=il(e,n);Fe(i,s)||(r.uniform1iv(this.addr,s),Oe(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=nl(Cd):a=Rd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,s[o])}function $g(r,t,e){let i=this.cache,n=t.length,s=il(e,n);Fe(i,s)||(r.uniform1iv(this.addr,s),Oe(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Ld,s[a])}function Kg(r,t,e){let i=this.cache,n=t.length,s=il(e,n);Fe(i,s)||(r.uniform1iv(this.addr,s),Oe(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=nl(Id):a=Dd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,s[o])}function Jg(r,t,e){let i=this.cache,n=t.length,s=il(e,n);Fe(i,s)||(r.uniform1iv(this.addr,s),Oe(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Pd,s[a])}function Qg(r){switch(r){case 5126:return Dg;case 35664:return Ng;case 35665:return Ug;case 35666:return Fg;case 35674:return Og;case 35675:return Bg;case 35676:return zg;case 5124:case 35670:return kg;case 35667:case 35671:return Hg;case 35668:case 35672:return Gg;case 35669:case 35673:return Vg;case 5125:return Wg;case 36294:return Xg;case 36295:return qg;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Jg}}var qc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Lg(e.type)}},Yc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qg(e.type)}},Zc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},Vc=/(\w+)(\])?(\[|\.)?/g;function dd(r,t){r.seq.push(t),r.map[t.id]=t}function jg(r,t,e){let i=r.name,n=i.length;for(Vc.lastIndex=0;;){let s=Vc.exec(i),a=Vc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){dd(e,c===void 0?new qc(o,r,t):new Yc(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new Zc(o),dd(e,u)),e=u}}}var Vs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);jg(o,l,this)}let n=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function fd(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var t1=37297,e1=0;function i1(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var pd=new zt;function n1(r){Qt._getMatrix(pd,Qt.workingColorSpace,r);let t=`mat3( ${pd.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(r)){case pr:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function md(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+i1(r.getShaderSource(t),o)}else return s}function s1(r,t){let e=n1(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var r1={[fc]:"Linear",[pc]:"Reinhard",[mc]:"Cineon",[gc]:"ACESFilmic",[_c]:"AgX",[ts]:"Neutral",[xc]:"Custom"};function a1(r,t){let e=r1[t];return e===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qo=new F;function o1(){Qt.getLuminanceCoefficients(Qo);let r=Qo.x.toFixed(4),t=Qo.y.toFixed(4),e=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function c1(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function h1(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Xr(r){return r!==""}function gd(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u1=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(r){return r.replace(u1,d1)}function d1(r,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $c(e)}var f1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _d(r){return r.replace(f1,p1)}function p1(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function vd(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var m1={[Kn]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function g1(r){return m1[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x1={[Dn]:"ENVMAP_MODE_REFRACTION"};function _1(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":x1[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v1={[dc]:"ENVMAP_BLENDING_MULTIPLY",[Fu]:"ENVMAP_BLENDING_MIX",[Ou]:"ENVMAP_BLENDING_ADD"};function y1(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":v1[r.combine]||"ENVMAP_BLENDING_NONE"}function M1(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=g1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_1(e),u=y1(e),d=l1(e),f=c1(s),p=n.createProgram(),_,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xr).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xr).join(`
`),x.length>0&&(x+=`
`)):(_=[vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),x=[vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?qt.tonemapping_pars_fragment:"",e.toneMapping!==Wi?a1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,s1("linearToOutputTexel",e.outputColorSpace),o1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),a=$c(a),a=gd(a,e),a=xd(a,e),o=$c(o),o=gd(o,e),o=xd(o,e),a=_d(a),o=_d(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",e.glslVersion===Pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=g+_+a,b=g+x+o,M=fd(n,n.VERTEX_SHADER,v),T=fd(n,n.FRAGMENT_SHADER,b);n.attachShader(p,M),n.attachShader(p,T),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function E(A){if(r.debug.checkShaderErrors){let D=n.getProgramInfoLog(p)||"",N=n.getShaderInfoLog(M)||"",P=n.getShaderInfoLog(T)||"",H=D.trim(),G=N.trim(),q=P.trim(),O=!0,Q=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,p,M,T);else{let X=md(n,M,"vertex"),J=md(n,T,"fragment");Ft("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+H+`
`+X+`
`+J)}else H!==""?Lt("WebGLProgram: Program Info Log:",H):(G===""||q==="")&&(Q=!1);Q&&(A.diagnostics={runnable:O,programLog:H,vertexShader:{log:G,prefix:_},fragmentShader:{log:q,prefix:x}})}n.deleteShader(M),n.deleteShader(T),m=new Vs(n,p),w=h1(n,p)}let m;this.getUniforms=function(){return m===void 0&&E(this),m};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(p,t1)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var S1=0,Kc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Jc(t),e.set(t,i)),i}},Jc=class{constructor(t){this.id=S1++,this.code=t,this.usedTimes=0}};function b1(r){return r===Pi||r===Gr||r===Vr}function w1(r,t,e,i,n,s){let a=new xr,o=new Kc,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,w,C,A,D,N){let P=A.fog,H=D.geometry,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?A.environment:null,q=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,O=t.get(m.envMap||G,q),Q=d[m.type],X=i.precision;m.precision!==null&&(X=i.getMaxPrecision(m.precision),X!==m.precision&&Lt("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let J=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,rt=J!==void 0?J.length:0,gt=0;H.morphAttributes.position!==void 0&&(gt=1),H.morphAttributes.normal!==void 0&&(gt=2),H.morphAttributes.color!==void 0&&(gt=3);let Dt,Y,st,pt;if(Q){let _t=Yi[Q];Dt=_t.vertexShader,Y=_t.fragmentShader}else{Dt=m.vertexShader,Y=m.fragmentShader;let _t=o.getVertexShaderStage(m),Xt=o.getFragmentShaderStage(m);o.update(m,_t,Xt),st=_t.id,pt=Xt.id}let Mt=r.getRenderTarget(),ot=r.state.buffers.depth.getReversed(),Rt=D.isInstancedMesh===!0,Kt=D.isBatchedMesh===!0,Et=!!m.map,jt=!!m.matcap,ee=!!O,kt=ee&&O.isPMREMTexture===!0,pe=!!m.aoMap,oe=!!m.lightMap,Ve=!!m.bumpMap&&m.wireframe===!1,he=!!m.normalMap,je=!!m.displacementMap,Ce=!!m.emissiveMap,Ge=!!m.metalnessMap,We=!!m.roughnessMap,Xe=m.anisotropy>0,U=m.clearcoat>0,gi=m.diffuseRoughness>0,ve=m.dispersion>0,ye=m.retroreflectivity>0,ht=m.iridescence>0,Ne=m.sheen>0,Nt=m.transmission>0,Ht=Xe&&!!m.anisotropyMap,R=U&&!!m.clearcoatMap,y=U&&!!m.clearcoatNormalMap,z=U&&!!m.clearcoatRoughnessMap,et=gi&&!!m.diffuseRoughnessMap,tt=ht&&!!m.iridescenceMap,lt=ht&&!!m.iridescenceThicknessMap,ut=Ne&&!!m.sheenColorMap,$=Ne&&!!m.sheenRoughnessMap,K=!!m.specularMap,ct=!!m.specularColorMap,St=!!m.specularIntensityMap,I=Nt&&!!m.transmissionMap,Z=Nt&&!!m.thicknessMap,it=!!m.gradientMap,at=!!m.alphaMap,mt=m.alphaTest>0,xt=!!m.alphaHash,Ut=!!m.extensions,nt=Wi;m.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(nt=r.toneMapping);let Vt=kt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ct={shaderID:Q,shaderType:m.type,shaderName:m.name,vertexShader:Dt,fragmentShader:Y,defines:m.defines,customVertexShaderID:st,customFragmentShaderID:pt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:Kt,batchingColor:Kt&&D._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&D.instanceColor!==null,instancingMorph:Rt&&D.morphTexture!==null,outputColorSpace:Mt===null?r.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Et,matcap:jt,envMap:ee,envMapMode:ee&&O.mapping,envMapPMREM:kt,envMapMaxLod:kt?Vt.length-1:null,envMapSize:kt?Vt[0].width:null,aoMap:pe,lightMap:oe,bumpMap:Ve,normalMap:he,displacementMap:je,emissiveMap:Ce,normalMapObjectSpace:he&&m.normalMapType===Hu,normalMapTangentSpace:he&&m.normalMapType===$o,packedNormalMap:he&&m.normalMapType===$o&&b1(m.normalMap.format),metalnessMap:Ge,roughnessMap:We,anisotropy:Xe,anisotropyMap:Ht,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:z,diffuseRoughness:gi,diffuseRoughnessMap:et,dispersion:ve,retroreflection:ye,iridescence:ht,iridescenceMap:tt,iridescenceThicknessMap:lt,sheen:Ne,sheenColorMap:ut,sheenRoughnessMap:$,specularMap:K,specularColorMap:ct,specularIntensityMap:St,transmission:Nt,transmissionMap:I,thicknessMap:Z,gradientMap:it,opaque:m.transparent===!1&&m.blending===Os&&m.alphaToCoverage===!1,alphaMap:at,alphaTest:mt,alphaHash:xt,combine:m.combine,mapUv:Et&&f(m.map.channel),aoMapUv:pe&&f(m.aoMap.channel),lightMapUv:oe&&f(m.lightMap.channel),bumpMapUv:Ve&&f(m.bumpMap.channel),normalMapUv:he&&f(m.normalMap.channel),displacementMapUv:je&&f(m.displacementMap.channel),emissiveMapUv:Ce&&f(m.emissiveMap.channel),metalnessMapUv:Ge&&f(m.metalnessMap.channel),roughnessMapUv:We&&f(m.roughnessMap.channel),anisotropyMapUv:Ht&&f(m.anisotropyMap.channel),clearcoatMapUv:R&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(m.sheenRoughnessMap.channel),specularMapUv:K&&f(m.specularMap.channel),specularColorMapUv:ct&&f(m.specularColorMap.channel),specularIntensityMapUv:St&&f(m.specularIntensityMap.channel),transmissionMapUv:I&&f(m.transmissionMap.channel),thicknessMapUv:Z&&f(m.thicknessMap.channel),alphaMapUv:at&&f(m.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(he||Xe),vertexNormals:!!H.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(Et||at),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||H.attributes.normal===void 0&&he===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ot,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:gt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(_t=>_t.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:nt,decodeVideoTexture:Et&&m.map.isVideoTexture===!0&&Qt.getTransfer(m.map.colorSpace)===re,decodeVideoTextureEmissive:Ce&&m.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(m.emissiveMap.colorSpace)===re,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===He,flipSided:m.side===ni,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ut&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&m.extensions.multiDraw===!0||Kt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function _(m){let w=[];if(m.shaderID?w.push(m.shaderID):(w.push(m.customVertexShaderID),w.push(m.customFragmentShaderID)),m.defines!==void 0)for(let C in m.defines)w.push(C),w.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(x(w,m),g(w,m)),w.push(m.customProgramCacheKey),w.join()}function x(m,w){m.push(w.precision),m.push(w.outputColorSpace),m.push(w.envMapMode),m.push(w.envMapPMREM),m.push(w.envMapMaxLod),m.push(w.envMapSize),m.push(w.mapUv),m.push(w.alphaMapUv),m.push(w.lightMapUv),m.push(w.aoMapUv),m.push(w.bumpMapUv),m.push(w.normalMapUv),m.push(w.displacementMapUv),m.push(w.emissiveMapUv),m.push(w.metalnessMapUv),m.push(w.roughnessMapUv),m.push(w.anisotropyMapUv),m.push(w.clearcoatMapUv),m.push(w.clearcoatNormalMapUv),m.push(w.clearcoatRoughnessMapUv),m.push(w.diffuseRoughnessMapUv),m.push(w.iridescenceMapUv),m.push(w.iridescenceThicknessMapUv),m.push(w.sheenColorMapUv),m.push(w.sheenRoughnessMapUv),m.push(w.specularMapUv),m.push(w.specularColorMapUv),m.push(w.specularIntensityMapUv),m.push(w.transmissionMapUv),m.push(w.thicknessMapUv),m.push(w.combine),m.push(w.fogExp2),m.push(w.sizeAttenuation),m.push(w.morphTargetsCount),m.push(w.numSunLights),m.push(w.numDirLights),m.push(w.numPointLights),m.push(w.numSpotLights),m.push(w.numSpotLightMaps),m.push(w.numHemiLights),m.push(w.numRectAreaLights),m.push(w.numSunLightShadows),m.push(w.numDirLightShadows),m.push(w.numPointLightShadows),m.push(w.numSpotLightShadows),m.push(w.numSpotLightShadowsWithMaps),m.push(w.numLightProbeGrids),m.push(w.shadowMapType),m.push(w.toneMapping),m.push(w.numClippingPlanes),m.push(w.numClipIntersection),m.push(w.depthPacking)}function g(m,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function v(m){let w=d[m.type],C;if(w){let A=Yi[w];C=td.clone(A.uniforms)}else C=m.uniforms;return C}function b(m,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new M1(r,w,m,n),c.push(C),h.set(w,C)),C}function M(m){if(--m.usedTimes===0){let w=c.indexOf(m);c[w]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function T(m){o.remove(m)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:E}}function E1(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function T1(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function yd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Md(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,x,g){let v=r[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:x,group:g},r[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=x,v.group=g),t++,v}function l(d,f,p,_,x,g,v){v.reversedDepth===!0&&(x=-x);let b=o(d,f,p,_,x,g);p.transmission>0?i.push(b):p.transparent===!0?n.push(b):e.push(b)}function c(d,f,p,_,x,g){let v=o(d,f,p,_,x,g);p.transmission>0?i.unshift(v):p.transparent===!0?n.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||T1),i.length>1&&i.sort(f||yd),n.length>1&&n.sort(f||yd)}function u(){for(let d=t,f=r.length;d<f;d++){let p=r[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:u,sort:h}}function A1(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new Md,r.set(i,[a])):n>=s.length?(a=new Md,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function R1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new It};break;case"SpotLight":e={position:new F,direction:new F,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new F,halfWidth:new F,halfHeight:new F};break}return r[t.id]=e,e}}}function C1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var I1=0;function P1(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function L1(r){let t=new R1,e=C1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new F,s=new Wt,a=new Wt;function o(c){let h=0,u=0,d=0,f=0,p=0,_=0,x=0,g=0,v=0,b=0,M=0,T=0,E=0,m=0,w=0,C=0;c.sort(P1);for(let D=0,N=c.length;D<N;D++){let P=c[D],H=P.color,G=P.intensity,q=P.distance,O=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Pi?O=P.shadow.map.texture:O=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=H.r*G,u+=H.g*G,d+=H.b*G;else if(P.isSunLight){let Q=t.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,J=e.get(P);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=J,i.sunShadowMap[p]=O;let rt=X.getViewportCount();for(let gt=0;gt<rt;gt++)i.sunShadowMatrix[_+gt]=X.getMatrix(gt),i.sunShadowCascade[_+gt]=X._cascadeData[gt];_+=rt,p++}i.sun[f]=Q,f++}else if(P.isDirectionalLight){let Q=t.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,J=e.get(P);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,i.directionalShadow[x]=J,i.directionalShadowMap[x]=O,i.directionalShadowMatrix[x]=P.shadow.matrix,T++}i.directional[x]=Q,x++}else if(P.isSpotLight){let Q=t.get(P);Q.position.setFromMatrixPosition(P.matrixWorld),Q.color.copy(H).multiplyScalar(G),Q.distance=q,Q.coneCos=Math.cos(P.angle),Q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Q.decay=P.decay,i.spot[v]=Q;let X=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,X.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[v]=X.matrix,P.castShadow){let J=e.get(P);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,i.spotShadow[v]=J,i.spotShadowMap[v]=O,m++}v++}else if(P.isRectAreaLight){let Q=t.get(P);Q.color.copy(H).multiplyScalar(G),Q.halfWidth.set(P.width*.5,0,0),Q.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=Q,b++}else if(P.isPointLight){let Q=t.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),Q.distance=P.distance,Q.decay=P.decay,P.castShadow){let X=P.shadow,J=e.get(P);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,J.shadowCameraNear=X.camera.near,J.shadowCameraFar=X.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=P.shadow.matrix,E++}i.point[g]=Q,g++}else if(P.isHemisphereLight){let Q=t.get(P);Q.skyColor.copy(P.color).multiplyScalar(G),Q.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[M]=Q,M++}}b>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.sunLength!==f||A.directionalLength!==x||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==b||A.hemiLength!==M||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==E||A.numSpotShadows!==m||A.numSpotMaps!==w)&&(i.sun.length=f,i.directional.length=x,i.spot.length=v,i.rectArea.length=b,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,A.sunLength=f,A.directionalLength=x,A.pointLength=g,A.spotLength=v,A.rectAreaLength=b,A.hemiLength=M,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=E,A.numSpotShadows=m,A.numSpotMaps=w,i.version=I1++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,x=0,g=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let M=c[v];if(M.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),d++}else if(M.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),a.identity(),s.copy(M.matrixWorld),s.premultiply(g),a.extractRotation(s),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let T=i.hemi[x];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function Sd(r){let t=new L1(r),e=[],i=[],n=[];function s(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function D1(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),o;return a===void 0?(o=new Sd(r),t.set(n,[o])):s>=a.length?(o=new Sd(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var N1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,F1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],O1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],bd=new Wt,Wr=new F,Wc=new F;function B1(r,t,e){let i=new Cn,n=new Gt,s=new Gt,a=new Bt,o=new Ns,l=new Ja,c={},h=e.maxTextureSize,u={[Vi]:ni,[ni]:Vi,[He]:He},d=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:N1,fragmentShader:U1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new be;p.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new le(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kn;let g=this.type;this.render=function(E,m,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===yu&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kn);let C=r.getRenderTarget(),A=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),N=r.state;N.setBlending(Jn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=g!==this.type;P&&m.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(G=>G.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,G=E.length;H<G;H++){let q=E[H],O=q.shadow;if(O===void 0){Lt("WebGLShadowMap:",q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);let Q=O.getFrameExtents();n.multiply(Q),s.copy(O.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/Q.x),n.x=s.x*Q.x,O.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/Q.y),n.y=s.y*Q.y,O.mapSize.y=s.y));let X=r.state.buffers.depth.getReversed();if(O.camera._reversedDepth=X,O.map===null||P===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Fs){if(q.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new hi(n.x,n.y,{format:Pi,type:di,minFilter:ae,magFilter:ae,generateMipmaps:!1}),O.map.texture.name=q.name+".shadowMap",O.map.depthTexture=new un(n.x,n.y,Je),O.map.depthTexture.name=q.name+".shadowMapDepth",O.map.depthTexture.format=ki,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=fe,O.map.depthTexture.magFilter=fe}else q.isPointLight?(O.map=new qr(n.x),O.map.depthTexture=new Tr(n.x,Ii)):(O.map=new hi(n.x,n.y),O.map.depthTexture=new un(n.x,n.y,Ii)),O.map.depthTexture.name=q.name+".shadowMap",O.map.depthTexture.format=ki,this.type===Kn?(O.map.depthTexture.compareFunction=X?Cc:Rc,O.map.depthTexture.minFilter=ae,O.map.depthTexture.magFilter=ae):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=fe,O.map.depthTexture.magFilter=fe);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==n.x||O.map.height!==n.y)&&O.map.setSize(n.x,n.y);let J=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();q.isPointLight!==!0&&O.updateMatrices(q,w);let rt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let gt=0;gt<J;gt++){let Dt=O.getCamera(gt);if(q.isPointLight){let Y=O.camera,st=O.matrix,pt=q.distance||Y.far;pt!==Y.far&&(Y.far=pt,Y.updateProjectionMatrix()),Wr.setFromMatrixPosition(q.matrixWorld),Y.position.copy(Wr),Wc.copy(Y.position),Wc.add(F1[gt]),Y.up.copy(O1[gt]),Y.lookAt(Wc),Y.updateMatrixWorld(),st.makeTranslation(-Wr.x,-Wr.y,-Wr.z),bd.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),O._frustum.setFromProjectionMatrix(bd,Y.coordinateSystem,Y.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)r.setRenderTarget(O.map,gt),r.clear();else{gt===0&&(r.setRenderTarget(O.map),r.clear());let Y=O.getViewport(gt);a.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),N.viewport(a)}i=O.getFrustum(gt),M(m,w,Dt,q,rt,this.type)}O.isPointLightShadow!==!0&&this.type===Fs&&v(O,w),O.needsUpdate=!1}g=this.type,x.needsUpdate=!1,r.setRenderTarget(C,A,D)};function v(E,m){let w=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new hi(n.x,n.y,{format:Pi,type:di}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(m,null,w,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(m,null,w,f,_,null)}function b(E,m,w,C){let A=null,D=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)A=D;else if(A=w.isPointLight===!0?l:o,r.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let N=A.uuid,P=m.uuid,H=c[N];H===void 0&&(H={},c[N]=H);let G=H[P];G===void 0&&(G=A.clone(),H[P]=G,m.addEventListener("dispose",T)),A=G}if(A.visible=m.visible,A.wireframe=m.wireframe,C===Fs?A.side=m.shadowSide!==null?m.shadowSide:m.side:A.side=m.shadowSide!==null?m.shadowSide:u[m.side],A.alphaMap=m.alphaMap,A.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,A.map=m.map,A.clipShadows=m.clipShadows,A.clippingPlanes=m.clippingPlanes,A.clipIntersection=m.clipIntersection,A.displacementMap=m.displacementMap,A.displacementScale=m.displacementScale,A.displacementBias=m.displacementBias,A.wireframeLinewidth=m.wireframeLinewidth,A.linewidth=m.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=r.properties.get(A);N.light=w}return A}function M(E,m,w,C,A,D){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Fs)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let H=t.update(E),G=E.material;if(Array.isArray(G)){let q=H.groups;for(let O=0,Q=q.length;O<Q;O++){let X=q[O],J=G[X.materialIndex];if(J&&J.visible){let rt=b(E,J,C,D);E.onBeforeShadow(r,E,m,w,H,rt,X),r.renderBufferDirect(w,null,H,rt,E,X),E.onAfterShadow(r,E,m,w,H,rt,X)}}}else if(G.visible){let q=b(E,G,C,D);E.onBeforeShadow(r,E,m,w,H,q,null),r.renderBufferDirect(w,null,H,q,E,null),E.onAfterShadow(r,E,m,w,H,q,null)}}let P=E.children;for(let H=0,G=P.length;H<G;H++)M(P[H],m,w,C,A,D)}function T(E){E.target.removeEventListener("dispose",T);for(let w in c){let C=c[w],A=E.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function z1(r,t){function e(){let I=!1,Z=new Bt,it=null,at=new Bt(0,0,0,0);return{setMask:function(mt){it!==mt&&!I&&(r.colorMask(mt,mt,mt,mt),it=mt)},setLocked:function(mt){I=mt},setClear:function(mt,xt,Ut,nt,Vt){Vt===!0&&(mt*=nt,xt*=nt,Ut*=nt),Z.set(mt,xt,Ut,nt),at.equals(Z)===!1&&(r.clearColor(mt,xt,Ut,nt),at.copy(Z))},reset:function(){I=!1,it=null,at.set(-1,0,0,0)}}}function i(){let I=!1,Z=!1,it=null,at=null,mt=null;return{setReversed:function(xt){if(Z!==xt){let Ut=t.get("EXT_clip_control");xt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),Z=xt;let nt=mt;mt=null,this.setClear(nt)}},getReversed:function(){return Z},setTest:function(xt){xt?ot(r.DEPTH_TEST):Rt(r.DEPTH_TEST)},setMask:function(xt){it!==xt&&!I&&(r.depthMask(xt),it=xt)},setFunc:function(xt){if(Z&&(xt=Qu[xt]),at!==xt){switch(xt){case Fa:r.depthFunc(r.NEVER);break;case Es:r.depthFunc(r.ALWAYS);break;case Oa:r.depthFunc(r.LESS);break;case Ts:r.depthFunc(r.LEQUAL);break;case Ba:r.depthFunc(r.EQUAL);break;case za:r.depthFunc(r.GEQUAL);break;case ka:r.depthFunc(r.GREATER);break;case Ha:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}at=xt}},setLocked:function(xt){I=xt},setClear:function(xt){mt!==xt&&(mt=xt,Z&&(xt=1-xt),r.clearDepth(xt))},reset:function(){I=!1,it=null,at=null,mt=null,Z=!1}}}function n(){let I=!1,Z=null,it=null,at=null,mt=null,xt=null,Ut=null,nt=null,Vt=null;return{setTest:function(Ct){I||(Ct?ot(r.STENCIL_TEST):Rt(r.STENCIL_TEST))},setMask:function(Ct){Z!==Ct&&!I&&(r.stencilMask(Ct),Z=Ct)},setFunc:function(Ct,_t,Xt){(it!==Ct||at!==_t||mt!==Xt)&&(r.stencilFunc(Ct,_t,Xt),it=Ct,at=_t,mt=Xt)},setOp:function(Ct,_t,Xt){(xt!==Ct||Ut!==_t||nt!==Xt)&&(r.stencilOp(Ct,_t,Xt),xt=Ct,Ut=_t,nt=Xt)},setLocked:function(Ct){I=Ct},setClear:function(Ct){Vt!==Ct&&(r.clearStencil(Ct),Vt=Ct)},reset:function(){I=!1,Z=null,it=null,at=null,mt=null,xt=null,Ut=null,nt=null,Vt=null}}}let s=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,x=!1,g=null,v=null,b=null,M=null,T=null,E=null,m=null,w=new It(0,0,0),C=0,A=!1,D=null,N=null,P=null,H=null,G=null,q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Q=0,X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=Q>=2);let J=null,rt={},gt=r.getParameter(r.SCISSOR_BOX),Dt=r.getParameter(r.VIEWPORT),Y=new Bt().fromArray(gt),st=new Bt().fromArray(Dt);function pt(I,Z,it,at){let mt=new Uint8Array(4),xt=r.createTexture();r.bindTexture(I,xt),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ut=0;Ut<it;Ut++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D(Z,0,r.RGBA,1,1,at,0,r.RGBA,r.UNSIGNED_BYTE,mt):r.texImage2D(Z+Ut,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,mt);return xt}let Mt={};Mt[r.TEXTURE_2D]=pt(r.TEXTURE_2D,r.TEXTURE_2D,1),Mt[r.TEXTURE_CUBE_MAP]=pt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[r.TEXTURE_2D_ARRAY]=pt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Mt[r.TEXTURE_3D]=pt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(r.DEPTH_TEST),a.setFunc(Ts),he(!1),je(oc),ot(r.CULL_FACE),oe(Jn);function ot(I){h[I]!==!0&&(r.enable(I),h[I]=!0)}function Rt(I){h[I]!==!1&&(r.disable(I),h[I]=!1)}function Kt(I,Z){return I===r.FRAMEBUFFER?d[r.DRAW_FRAMEBUFFER]===Z&&d[r.READ_FRAMEBUFFER]===Z?!1:(r.bindFramebuffer(r.FRAMEBUFFER,Z),d[r.DRAW_FRAMEBUFFER]=Z,d[r.READ_FRAMEBUFFER]=Z,!0):d[I]===Z?!1:(r.bindFramebuffer(I,Z),d[I]=Z,!0)}function Et(I){return I===r.FRAMEBUFFER&&(I=r.DRAW_FRAMEBUFFER),d[I]||null}function jt(I,Z){let it=p,at=!1;if(I){it=f.get(Z),it===void 0&&(it=[],f.set(Z,it));let mt=I.textures;if(it.length!==mt.length||it[0]!==r.COLOR_ATTACHMENT0){for(let xt=0,Ut=mt.length;xt<Ut;xt++)it[xt]=r.COLOR_ATTACHMENT0+xt;it.length=mt.length,at=!0}}else it[0]!==r.BACK&&(it[0]=r.BACK,at=!0);at&&r.drawBuffers(it)}function ee(I){return _!==I?(r.useProgram(I),_=I,!0):!1}let kt={[Qn]:r.FUNC_ADD,[Mu]:r.FUNC_SUBTRACT,[Su]:r.FUNC_REVERSE_SUBTRACT};kt[bu]=r.MIN,kt[wu]=r.MAX;let pe={[zs]:r.ZERO,[mn]:r.ONE,[Eu]:r.SRC_COLOR,[uc]:r.SRC_ALPHA,[Pu]:r.SRC_ALPHA_SATURATE,[Cu]:r.DST_COLOR,[Au]:r.DST_ALPHA,[Tu]:r.ONE_MINUS_SRC_COLOR,[jn]:r.ONE_MINUS_SRC_ALPHA,[Iu]:r.ONE_MINUS_DST_COLOR,[Ru]:r.ONE_MINUS_DST_ALPHA,[Lu]:r.CONSTANT_COLOR,[Du]:r.ONE_MINUS_CONSTANT_COLOR,[Nu]:r.CONSTANT_ALPHA,[Uu]:r.ONE_MINUS_CONSTANT_ALPHA};function oe(I,Z,it,at,mt,xt,Ut,nt,Vt,Ct){if(I===Jn){x===!0&&(Rt(r.BLEND),x=!1);return}if(x===!1&&(ot(r.BLEND),x=!0),I!==Bs){if(I!==g||Ct!==A){if((v!==Qn||T!==Qn)&&(r.blendEquation(r.FUNC_ADD),v=Qn,T=Qn),Ct)switch(I){case Os:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case lc:r.blendFunc(r.ONE,r.ONE);break;case cc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case hc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Ft("WebGLState: Invalid blending: ",I);break}else switch(I){case Os:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case lc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case cc:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hc:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",I);break}b=null,M=null,E=null,m=null,w.set(0,0,0),C=0,g=I,A=Ct}return}mt=mt||Z,xt=xt||it,Ut=Ut||at,(Z!==v||mt!==T)&&(r.blendEquationSeparate(kt[Z],kt[mt]),v=Z,T=mt),(it!==b||at!==M||xt!==E||Ut!==m)&&(r.blendFuncSeparate(pe[it],pe[at],pe[xt],pe[Ut]),b=it,M=at,E=xt,m=Ut),(nt.equals(w)===!1||Vt!==C)&&(r.blendColor(nt.r,nt.g,nt.b,Vt),w.copy(nt),C=Vt),g=I,A=!1}function Ve(I,Z){I.side===He?Rt(r.CULL_FACE):ot(r.CULL_FACE);let it=I.side===ni;Z&&(it=!it),he(it),I.blending===Os&&I.transparent===!1?oe(Jn):oe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);let at=I.stencilWrite;o.setTest(at),at&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ge(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ot(r.SAMPLE_ALPHA_TO_COVERAGE):Rt(r.SAMPLE_ALPHA_TO_COVERAGE)}function he(I){D!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),D=I)}function je(I){I!==_u?(ot(r.CULL_FACE),I!==N&&(I===oc?r.cullFace(r.BACK):I===vu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Rt(r.CULL_FACE),N=I}function Ce(I){I!==P&&(O&&r.lineWidth(I),P=I)}function Ge(I,Z,it){I?(ot(r.POLYGON_OFFSET_FILL),(H!==Z||G!==it)&&(H=Z,G=it,a.getReversed()&&(Z=-Z,it=-it),r.polygonOffset(Z,it))):Rt(r.POLYGON_OFFSET_FILL)}function We(I){I?ot(r.SCISSOR_TEST):Rt(r.SCISSOR_TEST)}function Xe(I){I===void 0&&(I=r.TEXTURE0+q-1),J!==I&&(r.activeTexture(I),J=I)}function U(I,Z,it){it===void 0&&(J===null?it=r.TEXTURE0+q-1:it=J);let at=rt[it];at===void 0&&(at={type:void 0,texture:void 0},rt[it]=at),(at.type!==I||at.texture!==Z)&&(J!==it&&(r.activeTexture(it),J=it),r.bindTexture(I,Z||Mt[I]),at.type=I,at.texture=Z)}function gi(){let I=rt[J];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ve(){try{r.compressedTexImage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function ye(){try{r.compressedTexImage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function ht(){try{r.texSubImage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function Ne(){try{r.texSubImage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function Nt(){try{r.compressedTexSubImage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function Ht(){try{r.compressedTexSubImage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function R(){try{r.texStorage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function y(){try{r.texStorage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function z(){try{r.texImage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function et(){try{r.texImage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function tt(I){return u[I]!==void 0?u[I]:r.getParameter(I)}function lt(I,Z){u[I]!==Z&&(r.pixelStorei(I,Z),u[I]=Z)}function ut(I){Y.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),Y.copy(I))}function $(I){st.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),st.copy(I))}function K(I,Z){let it=c.get(Z);it===void 0&&(it=new WeakMap,c.set(Z,it));let at=it.get(I);at===void 0&&(at=r.getUniformBlockIndex(Z,I.name),r.uniformBlockBinding(Z,at,at),it.set(I,at))}function ct(I,Z,it){let mt=c.get(Z).get(I);l[mt]!==it&&(r.bindBufferBase(r.UNIFORM_BUFFER,mt,it),l[mt]=it)}function St(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,rt={},d={},l={},f=new WeakMap,p=[],_=null,x=!1,g=null,v=null,b=null,M=null,T=null,E=null,m=null,w=new It(0,0,0),C=0,A=!1,D=null,N=null,P=null,H=null,G=null,Y.set(0,0,r.canvas.width,r.canvas.height),st.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ot,disable:Rt,bindFramebuffer:Kt,getBoundFramebuffer:Et,drawBuffers:jt,useProgram:ee,setBlending:oe,setMaterial:Ve,setFlipSided:he,setCullFace:je,setLineWidth:Ce,setPolygonOffset:Ge,setScissorTest:We,activeTexture:Xe,bindTexture:U,unbindTexture:gi,compressedTexImage2D:ve,compressedTexImage3D:ye,texImage2D:z,texImage3D:et,pixelStorei:lt,getParameter:tt,updateUBOMapping:K,uniformBlockBinding:ct,texStorage2D:R,texStorage3D:y,texSubImage2D:ht,texSubImage3D:Ne,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Ht,scissor:ut,viewport:$,reset:St}}function k1(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Gt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,y){return x?new OffscreenCanvas(R,y):mr("canvas")}function v(R,y,z){let et=1,tt=Ht(R);if((tt.width>z||tt.height>z)&&(et=z/Math.max(tt.width,tt.height)),et<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let lt=Math.floor(et*tt.width),ut=Math.floor(et*tt.height);d===void 0&&(d=g(lt,ut));let $=y?g(lt,ut):d;return $.width=lt,$.height=ut,$.getContext("2d").drawImage(R,0,0,lt,ut),Lt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+lt+"x"+ut+")."),$}else return"data"in R&&Lt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function b(R){return R.type===Je&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){r.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function E(R,y,z,et,tt,lt=!1){if(R!==null){if(r[R]!==void 0)return r[R];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ut;et&&(ut=t.get("EXT_texture_norm16"),ut||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=y;if(y===r.RED&&(z===r.FLOAT&&($=r.R32F),z===r.HALF_FLOAT&&($=r.R16F),z===r.UNSIGNED_BYTE&&($=r.R8),z===r.UNSIGNED_SHORT&&ut&&($=ut.R16_EXT),z===r.SHORT&&ut&&($=ut.R16_SNORM_EXT)),y===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&($=r.R8UI),z===r.UNSIGNED_SHORT&&($=r.R16UI),z===r.UNSIGNED_INT&&($=r.R32UI),z===r.BYTE&&($=r.R8I),z===r.SHORT&&($=r.R16I),z===r.INT&&($=r.R32I)),y===r.RG&&(z===r.FLOAT&&($=r.RG32F),z===r.HALF_FLOAT&&($=r.RG16F),z===r.UNSIGNED_BYTE&&($=r.RG8),z===r.UNSIGNED_SHORT&&ut&&($=ut.RG16_EXT),z===r.SHORT&&ut&&($=ut.RG16_SNORM_EXT)),y===r.RG_INTEGER&&(z===r.UNSIGNED_BYTE&&($=r.RG8UI),z===r.UNSIGNED_SHORT&&($=r.RG16UI),z===r.UNSIGNED_INT&&($=r.RG32UI),z===r.BYTE&&($=r.RG8I),z===r.SHORT&&($=r.RG16I),z===r.INT&&($=r.RG32I)),y===r.RGB_INTEGER&&(z===r.UNSIGNED_BYTE&&($=r.RGB8UI),z===r.UNSIGNED_SHORT&&($=r.RGB16UI),z===r.UNSIGNED_INT&&($=r.RGB32UI),z===r.BYTE&&($=r.RGB8I),z===r.SHORT&&($=r.RGB16I),z===r.INT&&($=r.RGB32I)),y===r.RGBA_INTEGER&&(z===r.UNSIGNED_BYTE&&($=r.RGBA8UI),z===r.UNSIGNED_SHORT&&($=r.RGBA16UI),z===r.UNSIGNED_INT&&($=r.RGBA32UI),z===r.BYTE&&($=r.RGBA8I),z===r.SHORT&&($=r.RGBA16I),z===r.INT&&($=r.RGBA32I)),y===r.RGB&&(z===r.UNSIGNED_SHORT&&ut&&($=ut.RGB16_EXT),z===r.SHORT&&ut&&($=ut.RGB16_SNORM_EXT),z===r.UNSIGNED_INT_5_9_9_9_REV&&($=r.RGB9_E5),z===r.UNSIGNED_INT_10F_11F_11F_REV&&($=r.R11F_G11F_B10F)),y===r.RGBA){let K=lt?pr:Qt.getTransfer(tt);z===r.FLOAT&&($=r.RGBA32F),z===r.HALF_FLOAT&&($=r.RGBA16F),z===r.UNSIGNED_BYTE&&($=K===re?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT&&ut&&($=ut.RGBA16_EXT),z===r.SHORT&&ut&&($=ut.RGBA16_SNORM_EXT),z===r.UNSIGNED_SHORT_4_4_4_4&&($=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&($=r.RGB5_A1)}return($===r.R16F||$===r.R32F||$===r.RG16F||$===r.RG32F||$===r.RGBA16F||$===r.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function m(R,y){let z;return R?y===null||y===Ii||y===is?z=r.DEPTH24_STENCIL8:y===Je?z=r.DEPTH32F_STENCIL8:y===ks&&(z=r.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ii||y===is?z=r.DEPTH_COMPONENT24:y===Je?z=r.DEPTH_COMPONENT32F:y===ks&&(z=r.DEPTH_COMPONENT16),z}function w(R,y){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==fe&&R.minFilter!==ae?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function C(R){let y=new WeakRef(R);i.get(R).__ref=y,p.add(y),_.register(R,y,y)}function A(R){let y=i.get(R).__ref;y!==void 0&&(p.delete(y),_.unregister(y))}function D(R){P(R.target)}function N(R){H(R.target)}function P(R){R.removeEventListener("dispose",D),A(R),q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function H(R){R.removeEventListener("dispose",N),A(R),Q(R)}function G(){for(let R of p){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?H(y):P(y))}p.clear(),u.clear()}function q(R){let y=i.get(R);if(y.__webglInit===void 0)return;let z=R.source,et=f.get(z);if(et){let tt=et[y.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&O(R),Object.keys(et).length===0&&f.delete(z)}i.remove(R)}function O(R){let y=i.get(R);r.deleteTexture(y.__webglTexture);let z=R.source,et=f.get(z);delete et[y.__cacheKey],a.memory.textures--}function Q(R){let y=i.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&P(z),R.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(y.__webglFramebuffer[tt]))for(let lt=0;lt<y.__webglFramebuffer[tt].length;lt++)r.deleteFramebuffer(y.__webglFramebuffer[tt][lt]);else r.deleteFramebuffer(y.__webglFramebuffer[tt]);y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer[tt])}else{if(Array.isArray(y.__webglFramebuffer))for(let tt=0;tt<y.__webglFramebuffer.length;tt++)r.deleteFramebuffer(y.__webglFramebuffer[tt]);else r.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let tt=0;tt<y.__webglColorRenderbuffer.length;tt++)y.__webglColorRenderbuffer[tt]&&r.deleteRenderbuffer(y.__webglColorRenderbuffer[tt]);y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let et=R.textures;for(let tt=0,lt=et.length;tt<lt;tt++){let ut=i.get(et[tt]);ut.__webglTexture&&(r.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(et[tt])}i.remove(R)}let X=0;function J(){X=0}function rt(){return X}function gt(R){X=R}function Dt(){let R=X;return R>=n.maxTextures&&Lt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,R}function Y(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function st(R,y){let z=i.get(R);if(R.isVideoTexture&&Ne(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let et=R.image;if(et===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Lt("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(z,R,y);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+y)}function pt(R,y){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){oe(z,R,y);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+y)}function Mt(R,y){let z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){oe(z,R,y);return}e.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+y)}function ot(R,y){let z=i.get(R);if(R.version>0&&z.__version!==R.version){Ve(z,R,y);return}e.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+y)}let Rt={[As]:r.REPEAT,[Bi]:r.CLAMP_TO_EDGE,[Ga]:r.MIRRORED_REPEAT},Kt={[fe]:r.NEAREST,[ho]:r.NEAREST_MIPMAP_NEAREST,[yc]:r.NEAREST_MIPMAP_LINEAR,[ae]:r.LINEAR,[zu]:r.LINEAR_MIPMAP_NEAREST,[si]:r.LINEAR_MIPMAP_LINEAR},Et={[Vu]:r.NEVER,[Ic]:r.ALWAYS,[Wu]:r.LESS,[Rc]:r.LEQUAL,[Xu]:r.EQUAL,[Cc]:r.GEQUAL,[qu]:r.GREATER,[Yu]:r.NOTEQUAL};function jt(R,y){let z=y.magFilter,et=y.minFilter;if(y.type===Je&&y.format!==ki&&y.format!==Xi&&t.has("OES_texture_float_linear")===!1&&((z!==fe||et!==fe&&et!==ho)&&zi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=fe,et=et!==fe&&et!==ae&&y.mipmaps.length>0?ho:fe),r.texParameteri(R,r.TEXTURE_WRAP_S,Rt[y.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,Rt[y.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,Rt[y.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,Kt[z]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,Kt[et]),y.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,Et[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===fe||y.minFilter!==yc&&y.minFilter!==si||y.type===Je&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ee(R,y){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",D),C(y));let et=y.source,tt=f.get(et);tt===void 0&&(tt={},f.set(et,tt));let lt=Y(y);if(lt!==R.__cacheKey){tt[lt]===void 0&&(tt[lt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,z=!0),tt[lt].usedTimes++;let ut=tt[R.__cacheKey];ut!==void 0&&(tt[R.__cacheKey].usedTimes--,ut.usedTimes===0&&O(y)),R.__cacheKey=lt,R.__webglTexture=tt[lt].texture}return z}function kt(R,y,z){return Math.floor(Math.floor(R/z)/y)}function pe(R,y,z,et){let lt=R.updateRanges;if(lt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,y.width,y.height,z,et,y.data);else{lt.sort((St,I)=>St.start-I.start);let ut=0;for(let St=1;St<lt.length;St++){let I=lt[ut],Z=lt[St],it=I.start+I.count,at=kt(Z.start,y.width,4),mt=kt(I.start,y.width,4);Z.start<=it+1&&at===mt&&kt(Z.start+Z.count-1,y.width,4)===at?I.count=Math.max(I.count,Z.start+Z.count-I.start):(++ut,lt[ut]=Z)}lt.length=ut+1;let $=e.getParameter(r.UNPACK_ROW_LENGTH),K=e.getParameter(r.UNPACK_SKIP_PIXELS),ct=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,y.width);for(let St=0,I=lt.length;St<I;St++){let Z=lt[St],it=Math.floor(Z.start/4),at=Math.ceil(Z.count/4),mt=it%y.width,xt=Math.floor(it/y.width),Ut=at,nt=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(r.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(r.TEXTURE_2D,0,mt,xt,Ut,nt,z,et,y.data)}R.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,$),e.pixelStorei(r.UNPACK_SKIP_PIXELS,K),e.pixelStorei(r.UNPACK_SKIP_ROWS,ct)}}function oe(R,y,z){let et=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(et=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&(et=r.TEXTURE_3D);let tt=ee(R,y),lt=y.source;e.bindTexture(et,R.__webglTexture,r.TEXTURE0+z);let ut=i.get(lt);if(lt.version!==ut.__version||tt===!0){if(e.activeTexture(r.TEXTURE0+z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let nt=Qt.getPrimaries(Qt.workingColorSpace),Vt=y.colorSpace===fi?null:Qt.getPrimaries(y.colorSpace),Ct=y.colorSpace===fi||nt===Vt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment);let K=v(y.image,!1,n.maxTextureSize);K=Nt(y,K);let ct=s.convert(y.format,y.colorSpace),St=s.convert(y.type),I=E(y.internalFormat,ct,St,y.normalized,y.colorSpace,y.isVideoTexture);jt(et,y);let Z,it=y.mipmaps,at=y.isVideoTexture!==!0,mt=ut.__version===void 0||tt===!0,xt=lt.dataReady,Ut=w(y,K);if(y.isDepthTexture)I=m(y.format===Xi,y.type),mt&&(at?e.texStorage2D(r.TEXTURE_2D,1,I,K.width,K.height):e.texImage2D(r.TEXTURE_2D,0,I,K.width,K.height,0,ct,St,null));else if(y.isDataTexture)if(it.length>0){at&&mt&&e.texStorage2D(r.TEXTURE_2D,Ut,I,it[0].width,it[0].height);for(let nt=0,Vt=it.length;nt<Vt;nt++)Z=it[nt],at?xt&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,Z.width,Z.height,ct,St,Z.data):e.texImage2D(r.TEXTURE_2D,nt,I,Z.width,Z.height,0,ct,St,Z.data);y.generateMipmaps=!1}else at?(mt&&e.texStorage2D(r.TEXTURE_2D,Ut,I,K.width,K.height),xt&&pe(y,K,ct,St)):e.texImage2D(r.TEXTURE_2D,0,I,K.width,K.height,0,ct,St,K.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){at&&mt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Ut,I,it[0].width,it[0].height,K.depth);for(let nt=0,Vt=it.length;nt<Vt;nt++)if(Z=it[nt],y.format!==ue)if(ct!==null)if(at){if(xt)if(y.layerUpdates.size>0){let Ct=Oc(Z.width,Z.height,y.format,y.type);for(let _t of y.layerUpdates){let Xt=Z.data.subarray(_t*Ct/Z.data.BYTES_PER_ELEMENT,(_t+1)*Ct/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,_t,Z.width,Z.height,1,ct,Xt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,K.depth,ct,Z.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,nt,I,Z.width,Z.height,K.depth,0,Z.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?xt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,K.depth,ct,St,Z.data):e.texImage3D(r.TEXTURE_2D_ARRAY,nt,I,Z.width,Z.height,K.depth,0,ct,St,Z.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{at&&mt&&e.texStorage2D(r.TEXTURE_2D,Ut,I,it[0].width,it[0].height);for(let nt=0,Vt=it.length;nt<Vt;nt++)Z=it[nt],y.format!==ue?ct!==null?at?xt&&e.compressedTexSubImage2D(r.TEXTURE_2D,nt,0,0,Z.width,Z.height,ct,Z.data):e.compressedTexImage2D(r.TEXTURE_2D,nt,I,Z.width,Z.height,0,Z.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?xt&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,Z.width,Z.height,ct,St,Z.data):e.texImage2D(r.TEXTURE_2D,nt,I,Z.width,Z.height,0,ct,St,Z.data)}else if(y.isDataArrayTexture)if(at){if(mt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Ut,I,K.width,K.height,K.depth),xt)if(y.layerUpdates.size>0){let nt=Oc(K.width,K.height,y.format,y.type);for(let Vt of y.layerUpdates){let Ct=K.data.subarray(Vt*nt/K.data.BYTES_PER_ELEMENT,(Vt+1)*nt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Vt,K.width,K.height,1,ct,St,Ct)}y.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ct,St,K.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,I,K.width,K.height,K.depth,0,ct,St,K.data);else if(y.isData3DTexture)at?(mt&&e.texStorage3D(r.TEXTURE_3D,Ut,I,K.width,K.height,K.depth),xt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ct,St,K.data)):e.texImage3D(r.TEXTURE_3D,0,I,K.width,K.height,K.depth,0,ct,St,K.data);else if(y.isFramebufferTexture){if(mt)if(at)e.texStorage2D(r.TEXTURE_2D,Ut,I,K.width,K.height);else{let nt=K.width,Vt=K.height;for(let Ct=0;Ct<Ut;Ct++)e.texImage2D(r.TEXTURE_2D,Ct,I,nt,Vt,0,ct,St,null),nt>>=1,Vt>>=1}}else if(y.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let nt=r.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==nt){nt.appendChild(K),u.add(y),nt.onpaint=Xt=>{let Pe=Xt.changedElements;for(let Mi of u)Pe.includes(Mi.image)&&(Mi.needsUpdate=!0)},nt.requestPaint();return}let Vt;try{Vt=nt.getElementImageDefaultSize(K)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;nt.requestPaint();return}let Ct=Math.ceil(Vt.width),_t=Math.ceil(Vt.height);if(Ct===0||_t===0)return;(mt||R.__width!==Ct||R.__height!==_t)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Ct,_t,0,r.RGBA,r.UNSIGNED_BYTE,null),R.__width=Ct,R.__height=_t),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,K,{width:Ct,height:_t}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(it.length>0){if(at&&mt){let nt=Ht(it[0]);e.texStorage2D(r.TEXTURE_2D,Ut,I,nt.width,nt.height)}for(let nt=0,Vt=it.length;nt<Vt;nt++)Z=it[nt],at?xt&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,ct,St,Z):e.texImage2D(r.TEXTURE_2D,nt,I,ct,St,Z);y.generateMipmaps=!1}else if(at){if(mt){let nt=Ht(K);e.texStorage2D(r.TEXTURE_2D,Ut,I,nt.width,nt.height)}xt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ct,St,K)}else e.texImage2D(r.TEXTURE_2D,0,I,ct,St,K);b(y)&&y.mipmapsAutoUpdate===!0&&M(et),ut.__version=lt.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Ve(R,y,z){if(y.image.length!==6)return;let et=ee(R,y),tt=y.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+z);let lt=i.get(tt);if(tt.version!==lt.__version||et===!0){e.activeTexture(r.TEXTURE0+z);let ut=Qt.getPrimaries(Qt.workingColorSpace),$=y.colorSpace===fi?null:Qt.getPrimaries(y.colorSpace),K=y.colorSpace===fi||ut===$?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ct=y.isCompressedTexture||y.image[0].isCompressedTexture,St=y.image[0]&&y.image[0].isDataTexture,I=[];for(let _t=0;_t<6;_t++)!ct&&!St?I[_t]=v(y.image[_t],!0,n.maxCubemapSize):I[_t]=St?y.image[_t].image:y.image[_t],I[_t]=Nt(y,I[_t]);let Z=I[0],it=s.convert(y.format,y.colorSpace),at=s.convert(y.type),mt=E(y.internalFormat,it,at,y.normalized,y.colorSpace),xt=y.isVideoTexture!==!0,Ut=lt.__version===void 0||et===!0,nt=tt.dataReady,Vt=w(y,Z);jt(r.TEXTURE_CUBE_MAP,y);let Ct;if(y.isDepthTexture){if(mt=m(y.format===Xi,y.type),Ut)if(xt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,mt,Z.width,Z.height);else for(let _t=0;_t<6;_t++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,Z.width,Z.height,0,it,at,null)}else if(ct){xt&&Ut&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Vt,mt,Z.width,Z.height);for(let _t=0;_t<6;_t++){Ct=I[_t].mipmaps;for(let Xt=0;Xt<Ct.length;Xt++){let Pe=Ct[Xt];y.format!==ue?it!==null?xt?nt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt,0,0,Pe.width,Pe.height,it,Pe.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt,mt,Pe.width,Pe.height,0,Pe.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt,0,0,Pe.width,Pe.height,it,at,Pe.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt,mt,Pe.width,Pe.height,0,it,at,Pe.data)}}}else{if(Ct=y.mipmaps,xt&&Ut){Ct.length>0&&Vt++;let _t=Ht(I[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Vt,mt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(St){xt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,I[_t].width,I[_t].height,it,at,I[_t].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,I[_t].width,I[_t].height,0,it,at,I[_t].data);for(let Xt=0;Xt<Ct.length;Xt++){let Mi=Ct[Xt].image[_t].image;xt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt+1,0,0,Mi.width,Mi.height,it,at,Mi.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt+1,mt,Mi.width,Mi.height,0,it,at,Mi.data)}}else{xt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,it,at,I[_t]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,it,at,I[_t]);for(let Xt=0;Xt<Ct.length;Xt++){let Pe=Ct[Xt];xt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt+1,0,0,it,at,Pe.image[_t]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt+1,mt,it,at,Pe.image[_t])}}}b(y)&&y.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),lt.__version=tt.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function he(R,y,z,et,tt,lt){let ut=s.convert(z.format,z.colorSpace),$=s.convert(z.type),K=E(z.internalFormat,ut,$,z.normalized,z.colorSpace),ct=i.get(y),St=i.get(z);if(St.__renderTarget=y,!ct.__hasExternalTextures){let I=Math.max(1,y.width>>lt),Z=Math.max(1,y.height>>lt);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,lt,K,I,Z,y.depth,0,ut,$,null):e.texImage2D(tt,lt,K,I,Z,0,ut,$,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),ht(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,et,tt,St.__webglTexture,0,ye(y)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,et,tt,St.__webglTexture,lt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function je(R,y,z){if(r.bindRenderbuffer(r.RENDERBUFFER,R),y.depthBuffer){let et=y.depthTexture,tt=et&&et.isDepthTexture?et.type:null,lt=m(y.stencilBuffer,tt),ut=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ht(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ye(y),lt,y.width,y.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,ye(y),lt,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,lt,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ut,r.RENDERBUFFER,R)}else{let et=y.textures;for(let tt=0;tt<et.length;tt++){let lt=et[tt],ut=s.convert(lt.format,lt.colorSpace),$=s.convert(lt.type),K=E(lt.internalFormat,ut,$,lt.normalized,lt.colorSpace);ht(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ye(y),K,y.width,y.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,ye(y),K,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,K,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ce(R,y,z){let et=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(y.depthTexture);tt.__renderTarget=y;let lt=et?y.depthTexture.image[0]:y.depthTexture.image;(!tt.__webglTexture||lt.width!==y.width||lt.height!==y.height)&&(lt.width=y.width,lt.height=y.height,y.depthTexture.needsUpdate=!0),et?ot(y.depthTexture,0):st(y.depthTexture,0);let ut=tt.__webglTexture,$=ye(y),K=et?r.TEXTURE_CUBE_MAP_POSITIVE_X+z:r.TEXTURE_2D,ct=y.depthTexture.format===Xi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(y.depthTexture.format===ki)ht(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ct,K,ut,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,ct,K,ut,0);else if(y.depthTexture.format===Xi)ht(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ct,K,ut,0,$):r.framebufferTexture2D(r.FRAMEBUFFER,ct,K,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(R){let y=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let et=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),et){let tt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,et.removeEventListener("dispose",tt)};et.addEventListener("dispose",tt),y.__depthDisposeCallback=tt}y.__boundDepthTexture=et}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(z)for(let et=0;et<6;et++)Ce(y.__webglFramebuffer[et],R,et);else R.texture.mipmaps.length>0?Ce(y.__webglFramebuffer[0],R,0):Ce(y.__webglFramebuffer,R,0);else if(z){y.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[et]),y.__webglDepthbuffer[et]===void 0)y.__webglDepthbuffer[et]=r.createRenderbuffer(),je(y.__webglDepthbuffer[et],R,!1);else{let tt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=y.__webglDepthbuffer[et];r.bindRenderbuffer(r.RENDERBUFFER,lt),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,lt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=r.createRenderbuffer(),je(y.__webglDepthbuffer,R,!1);else{let tt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=y.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,lt),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,lt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function We(R,y,z){let et=i.get(R);y!==void 0&&he(et.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&Ge(R)}function Xe(R){let y=R.texture,z=i.get(R),et=i.get(y);R.addEventListener("dispose",N),C(R);let tt=R.textures,lt=R.isWebGLCubeRenderTarget===!0,ut=tt.length>1;if(ut||(et.__webglTexture===void 0&&(et.__webglTexture=r.createTexture()),et.__version=y.version,a.memory.textures++),lt){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(y.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let K=0;K<y.mipmaps.length;K++)z.__webglFramebuffer[$][K]=r.createFramebuffer()}else z.__webglFramebuffer[$]=r.createFramebuffer()}else{if(y.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<y.mipmaps.length;$++)z.__webglFramebuffer[$]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(ut)for(let $=0,K=tt.length;$<K;$++){let ct=i.get(tt[$]);ct.__webglTexture===void 0&&(ct.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&ht(R)===!1){z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<tt.length;$++){let K=tt[$];z.__webglColorRenderbuffer[$]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[$]);let ct=s.convert(K.format,K.colorSpace),St=s.convert(K.type),I=E(K.internalFormat,ct,St,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),Z=ye(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,Z,I,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+$,r.RENDERBUFFER,z.__webglColorRenderbuffer[$])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),je(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(lt){e.bindTexture(r.TEXTURE_CUBE_MAP,et.__webglTexture),jt(r.TEXTURE_CUBE_MAP,y);for(let $=0;$<6;$++)if(y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)he(z.__webglFramebuffer[$][K],R,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+$,K);else he(z.__webglFramebuffer[$],R,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);b(y)?M(r.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let $=0,K=tt.length;$<K;$++){let ct=tt[$],St=i.get(ct),I=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(I,St.__webglTexture),jt(I,ct),he(z.__webglFramebuffer,R,ct,r.COLOR_ATTACHMENT0+$,I,0),b(ct)&&M(I)}e.unbindTexture()}else{let $=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture($,et.__webglTexture),jt($,y),y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)he(z.__webglFramebuffer[K],R,y,r.COLOR_ATTACHMENT0,$,K);else he(z.__webglFramebuffer,R,y,r.COLOR_ATTACHMENT0,$,0);b(y)?M($):y.mipmaps.length>0&&r.texParameteri($,r.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Ge(R)}function U(R){let y=R.textures;for(let z=0,et=y.length;z<et;z++){let tt=y[z];if(b(tt)&&tt.mipmapsAutoUpdate===!0){let lt=T(R),ut=i.get(tt).__webglTexture;e.bindTexture(lt,ut),M(lt),e.unbindTexture()}}}let gi=[];function ve(R){if(R.samples>0){if(ht(R)===!1){let y=R.textures,z=R.width,et=R.height,tt=r.COLOR_BUFFER_BIT,lt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=i.get(R),$=y.length>1;if($)for(let ct=0;ct<y.length;ct++)e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ct,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ct,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ct=0;ct<y.length;ct++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),$){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let St=i.get(y[ct]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,St,0)}r.blitFramebuffer(0,0,z,et,0,0,z,et,tt,r.NEAREST),l===!0&&(gi.length=0,gi.push(r.COLOR_ATTACHMENT0+ct),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&gi.push(lt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,gi))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),$)for(let ct=0;ct<y.length;ct++){e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ct,r.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let St=i.get(y[ct]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,ut.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ct,r.TEXTURE_2D,St,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let y=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[y])}}}function ye(R){return Math.min(n.maxSamples,R.samples)}function ht(R){let y=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ne(R){let y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Nt(R,y){let z=R.colorSpace,et=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==fr&&z!==fi&&(Qt.getTransfer(z)===re?(et!==ue||tt!==ri)&&Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",z)),y}function Ht(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Dt,this.resetTextureUnits=J,this.getTextureUnits=rt,this.setTextureUnits=gt,this.setTexture2D=st,this.setTexture2DArray=pt,this.setTexture3D=Mt,this.setTextureCube=ot,this.rebindTextures=We,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ht,this.dispose=G}function H1(r,t){function e(i,n=fi){let s,a=Qt.getTransfer(n);if(i===ri)return r.UNSIGNED_BYTE;if(i===fo)return r.UNSIGNED_SHORT_4_4_4_4;if(i===po)return r.UNSIGNED_SHORT_5_5_5_1;if(i===bc)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===wc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mc)return r.BYTE;if(i===Sc)return r.SHORT;if(i===ks)return r.UNSIGNED_SHORT;if(i===uo)return r.INT;if(i===Ii)return r.UNSIGNED_INT;if(i===Je)return r.FLOAT;if(i===di)return r.HALF_FLOAT;if(i===Ec)return r.ALPHA;if(i===Tc)return r.RGB;if(i===ue)return r.RGBA;if(i===ki)return r.DEPTH_COMPONENT;if(i===Xi)return r.DEPTH_STENCIL;if(i===mo)return r.RED;if(i===go)return r.RED_INTEGER;if(i===Pi)return r.RG;if(i===xo)return r.RG_INTEGER;if(i===_o)return r.RGBA_INTEGER;if(i===Br||i===zr||i===kr||i===Hr)if(a===re)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Br)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Br)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vo||i===yo||i===Mo||i===So)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===vo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===So)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bo||i===wo||i===Eo||i===To||i===Ao||i===Gr||i===Ro)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===bo||i===wo)return a===re?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Eo)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===To)return s.COMPRESSED_R11_EAC;if(i===Ao)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Gr)return s.COMPRESSED_RG11_EAC;if(i===Ro)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Co||i===Io||i===Po||i===Lo||i===Do||i===No||i===Uo||i===Fo||i===Oo||i===Bo||i===zo||i===ko||i===Ho||i===Go)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Co)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Io)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Po)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lo)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Do)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===No)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uo)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fo)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oo)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bo)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zo)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ko)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ho)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Go)return a===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vo||i===Wo||i===Xo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Vo)return a===re?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qo||i===Yo||i===Vr||i===Zo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===qo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Yo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===is?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var G1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V1=`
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

}`,Qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ae({vertexShader:G1,fragmentShader:V1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jc=class extends Hi{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",x=new Qc,g={},v=e.getContextAttributes(),b=null,M=null,T=[],E=[],m=new Gt,w=null,C=null,A=new ke;A.viewport=new Bt;let D=new ke;D.viewport=new Bt;let N=[A,D],P=new lo,H=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let st=T[Y];return st===void 0&&(st=new Ps,T[Y]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Y){let st=T[Y];return st===void 0&&(st=new Ps,T[Y]=st),st.getGripSpace()},this.getHand=function(Y){let st=T[Y];return st===void 0&&(st=new Ps,T[Y]=st),st.getHandSpace()};function q(Y){let st=E.indexOf(Y.inputSource);if(st===-1)return;let pt=T[st];pt!==void 0&&(pt.update(Y.inputSource,Y.frame,c||a),pt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){n.removeEventListener("select",q),n.removeEventListener("selectstart",q),n.removeEventListener("selectend",q),n.removeEventListener("squeeze",q),n.removeEventListener("squeezestart",q),n.removeEventListener("squeezeend",q),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<T.length;Y++){let st=E[Y];st!==null&&(E[Y]=null,T[Y].disconnect(st))}H=null,G=null,x.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(b),f=null,d=null,u=null,n=null,M=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(m.width,m.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(b=t.getRenderTarget(),n.addEventListener("select",q),n.addEventListener("selectstart",q),n.addEventListener("selectend",q),n.addEventListener("squeeze",q),n.addEventListener("squeezestart",q),n.addEventListener("squeezeend",q),n.addEventListener("end",O),n.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Mt=null,ot=null;v.depth&&(ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=v.stencil?Xi:ki,Mt=v.stencil?is:Ii);let Rt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Rt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new hi(d.textureWidth,d.textureHeight,{format:ue,type:ri,depthTexture:new un(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let pt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,pt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new hi(f.framebufferWidth,f.framebufferHeight,{format:ue,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Dt.setContext(n),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(Y){for(let st=0;st<Y.removed.length;st++){let pt=Y.removed[st],Mt=E.indexOf(pt);Mt>=0&&(E[Mt]=null,T[Mt].disconnect(pt))}for(let st=0;st<Y.added.length;st++){let pt=Y.added[st],Mt=E.indexOf(pt);if(Mt===-1){for(let Rt=0;Rt<T.length;Rt++)if(Rt>=E.length){E.push(pt),Mt=Rt;break}else if(E[Rt]===null){E[Rt]=pt,Mt=Rt;break}if(Mt===-1)break}let ot=T[Mt];ot&&ot.connect(pt)}}function X(Y,st){st===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(st.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let st=Y.near,pt=Y.far;x.texture!==null&&(x.depthNear>0&&(st=x.depthNear),x.depthFar>0&&(pt=x.depthFar)),P.near=D.near=A.near=st,P.far=D.far=A.far=pt,(H!==P.near||G!==P.far)&&(n.updateRenderState({depthNear:P.near,depthFar:P.far}),H=P.near,G=P.far),P.layers.mask=Y.layers.mask|6,A.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let Mt=Y.parent,ot=P.cameras;X(P,Mt);for(let Rt=0;Rt<ot.length;Rt++)X(ot[Rt],Mt);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),J(Y,P,Mt)};function J(Y,st,pt){pt===null?Y.matrix.copy(st.matrixWorld):(Y.matrix.copy(pt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(st.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(st.projectionMatrix),Y.projectionMatrixInverse.copy(st.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Wa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(Y){return g[Y]};let rt=null;function gt(Y,st){if(h=st.getViewerPose(c||a),p=st,h!==null){let pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Mt=!1;pt.length!==P.cameras.length&&(P.cameras.length=0,Mt=!0);for(let Et=0;Et<pt.length;Et++){let jt=pt[Et],ee=null;if(f!==null)ee=f.getViewport(jt);else{let pe=u.getViewSubImage(d,jt);ee=pe.viewport,Et===0&&(t.setRenderTargetTextures(M,pe.colorTexture,pe.depthStencilTexture),t.setRenderTarget(M))}let kt=N[Et];kt===void 0&&(kt=new ke,kt.layers.enable(Et),kt.viewport=new Bt,N[Et]=kt),kt.matrix.fromArray(jt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(jt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(ee.x,ee.y,ee.width,ee.height),Et===0&&(P.matrix.copy(kt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Mt===!0&&P.cameras.push(kt)}let ot=n.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Et=u.getDepthInformation(pt[0]);Et&&Et.isValid&&Et.texture&&x.init(Et,n.renderState)}if(ot&&ot.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let Et=0;Et<pt.length;Et++){let jt=pt[Et].camera;if(jt){let ee=g[jt];ee||(ee=new Ar,g[jt]=ee);let kt=u.getCameraImage(jt);ee.sourceTexture=kt}}}}for(let pt=0;pt<T.length;pt++){let Mt=E[pt],ot=T[pt];Mt!==null&&ot!==void 0&&ot.update(Mt,st,c||a)}rt&&rt(Y,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),p=null}let Dt=new wd;Dt.setAnimationLoop(gt),this.setAnimationLoop=function(Y){rt=Y},this.dispose=function(){}}},W1=new Wt,Nd=new zt;Nd.set(-1,0,0,0,1,0,0,0,1);function X1(r,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function i(x,g){g.color.getRGB(x.fogColor.value,Nc(r)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function n(x,g,v,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(x,g):g.isMeshLambertMaterial?(s(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(x,g),u(x,g)):g.isMeshPhongMaterial?(s(x,g),h(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(x,g),d(x,g),g.isMeshPhysicalMaterial&&f(x,g,M)):g.isMeshMatcapMaterial?(s(x,g),p(x,g)):g.isMeshDepthMaterial?s(x,g):g.isMeshDistanceMaterial?(s(x,g),_(x,g)):g.isMeshNormalMaterial?s(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?l(x,g,v,b):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===ni&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===ni&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let v=t.get(g),b=v.envMap,M=v.envMapRotation;b&&(x.envMap.value=b,x.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Nd),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,v,b){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*v,x.scale.value=b*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function u(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function d(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function f(x,g,v){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ni&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,g){g.matcap&&(x.matcap.value=g.matcap)}function _(x,g){let v=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function q1(r,t,e,i){let n={},s={};function a(v,b){let M=b.program;i.uniformBlockBinding(v,M,n[v.id])}function o(v,b){let M=n[v.id];M===void 0&&(p(v),M=l(v),n[v.id]=M,v.addEventListener("dispose",x));let T=b.program;i.updateUBOMapping(v,T);let E=t.render.frame;s[v.id]!==E&&(c(v),s[v.id]=E)}function l(v){let b=r.createBuffer(),M=v.__size,T=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,M,T),r.bindBuffer(r.UNIFORM_BUFFER,null),b}function c(v){let b=n[v.id],M=v.uniforms,T=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let E=0,m=M.length;E<m;E++){let w=M[E];if(Array.isArray(w))for(let C=0,A=w.length;C<A;C++)h(w[C],E,C,T);else h(w,E,0,T)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(v,b,M,T){if(d(v,b,M,T)===!0){let E=v.__offset,m=v.value;if(Array.isArray(m)){let w=0;for(let C=0;C<m.length;C++){let A=m[C],D=_(A,!0);u(A,v.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,E,v.__data)}}function u(v,b,M){typeof v=="number"||typeof v=="boolean"?b[M]=v:v.isMatrix3?(b[M]=v.elements[0],b[M+1]=v.elements[1],b[M+2]=v.elements[2],b[M+3]=0,b[M+4]=v.elements[3],b[M+5]=v.elements[4],b[M+6]=v.elements[5],b[M+7]=0,b[M+8]=v.elements[6],b[M+9]=v.elements[7],b[M+10]=v.elements[8],b[M+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-M),M):v.toArray(b,M)}function d(v,b,M,T){let E=v.value,m=b+"_"+M;if(Array.isArray(E)){T[m]===void 0&&(T[m]=[]);let w=T[m],C=!1;for(let A=0;A<E.length;A++)f(E[A],w,A)===!0&&(C=!0);return C}return f(E,T,m)}function f(v,b,M){if(b[M]===void 0)return typeof v=="number"||typeof v=="boolean"?b[M]=v:ArrayBuffer.isView(v)?b[M]=v.slice():b[M]=v.clone(),!0;{let T=b[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return b[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let b=v.uniforms,M=0,T=16;for(let m=0,w=b.length;m<w;m++){let C=Array.isArray(b[m])?b[m]:[b[m]];for(let A=0,D=C.length;A<D;A++){let N=C[A],P=Array.isArray(N.value)?N.value:[N.value],H=Array.isArray(b[m])||Array.isArray(N.value),G=M;for(let O=0,Q=P.length;O<Q;O++){let X=P[O],J=_(X,H),rt=M%T,gt=rt%J.boundary,Dt=rt+gt;M+=gt,Dt!==0&&T-Dt<J.storage&&(M+=T-Dt),O===0&&(G=M),M+=J.storage}let q=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new q((M-G)/Float32Array.BYTES_PER_ELEMENT),N.__offset=G}}let E=M%T;return E>0&&(M+=T-E),v.__size=M,v.__cache={},this}function _(v,b){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(v){let b=v.target;b.removeEventListener("dispose",x),r.deleteBuffer(n[b.id]),delete n[b.id],delete s[b.id]}function g(){for(let v in n)r.deleteBuffer(n[v]);n={},s={}}return{bind:a,update:o,dispose:g}}var Y1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function Z1(){return qi===null&&(qi=new _e(Y1,16,16,Pi,di),qi.name="DFG_LUT",qi.minFilter=ae,qi.magFilter=ae,qi.wrapS=Bi,qi.wrapT=Bi,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var el=class{constructor(t={}){let{canvas:e=$u(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ri}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=f,x=new Set([_o,xo,go]),g=new Set([ri,Ii,ks,is,fo,po]),v=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,E=null,m=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,N=null,P=null,H=null,G=null;this._outputColorSpace=De;let q=0,O=0,Q=null,X=-1,J=null,rt=new Bt,gt=new Bt,Dt=null,Y=new It(0),st=0,pt=e.width,Mt=e.height,ot=1,Rt=null,Kt=null,Et=new Bt(0,0,pt,Mt),jt=new Bt(0,0,pt,Mt),ee=!1,kt=new Cn,pe=new Za,oe=!1,Ve=!1,he=new Wt,je=new F,Ce=new Bt,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function Xe(){return Q===null?ot:1}let U=i;function gi(S,L){return e.getContext(S,L)}let ve,ye,ht,Ne,Nt,Ht,R,y,z,et,tt,lt,ut,$,K,ct,St,I,Z,it,at,mt,xt;try{let S={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",_t,!1),U===null){let L="webgl2";if(U=gi(L,S),U===null)throw gi(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(S){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Ft("WebGLRenderer: "+S.message),S}function Ut(){ve=new rg(U),ve.init(),at=new H1(U,ve),ye=new Zm(U,ve,t,at),ht=new z1(U,ve),ye.reversedDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),P=U.createFramebuffer(),H=U.createFramebuffer(),G=U.createFramebuffer(),Ne=new lg(U),Nt=new E1,Ht=new k1(U,ve,ht,Nt,ye,at,Ne),R=new sg(A),y=new op(U),mt=new qm(U,y),z=new ag(U,y,Ne,mt),et=new hg(U,z,y,mt,Ne),I=new cg(U,ye,Ht),K=new $m(Nt),tt=new w1(A,R,ve,ye,mt,K),lt=new X1(A,Nt),ut=new A1,$=new D1(ve),St=new Xm(A,R,ht,et,p,l),ct=new B1(A,et,ye),xt=new q1(U,Ne,ye,ht),Z=new Ym(U,ve,Ne),it=new og(U,ve,Ne),Ne.programs=tt.programs,A.capabilities=ye,A.extensions=ve,A.properties=Nt,A.renderLists=ut,A.shadowMap=ct,A.state=ht,A.info=Ne}_!==ri&&(C=new dg(_,e.width,e.height,o,n,s));let nt=new jc(A,U);this.xr=nt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=ve.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ve.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(S){S===void 0||S===ot||(ot=S,this.setSize(pt,Mt,!1))},this.getSize=function(S){return S.set(pt,Mt)},this.setSize=function(S,L,W=!0){if(nt.isPresenting){Lt("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=S,Mt=L,e.width=Math.floor(S*ot),e.height=Math.floor(L*ot),W===!0&&(e.style.width=S+"px",e.style.height=L+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,S,L)},this.getDrawingBufferSize=function(S){return S.set(pt*ot,Mt*ot).floor()},this.setDrawingBufferSize=function(S,L,W){pt=S,Mt=L,ot=W,e.width=Math.floor(S*W),e.height=Math.floor(L*W),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,S,L)},this.setEffects=function(S){if(_===ri){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let L=0;L<S.length;L++)if(S[L].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(rt)},this.getViewport=function(S){return S.copy(Et)},this.setViewport=function(S,L,W,k){S.isVector4?Et.set(S.x,S.y,S.z,S.w):Et.set(S,L,W,k),ht.viewport(rt.copy(Et).multiplyScalar(Xe()).round())},this.getScissor=function(S){return S.copy(jt)},this.setScissor=function(S,L,W,k){S.isVector4?jt.set(S.x,S.y,S.z,S.w):jt.set(S,L,W,k),ht.scissor(gt.copy(jt).multiplyScalar(Xe()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(S){ht.setScissorTest(ee=S)},this.setOpaqueSort=function(S){Rt=S},this.setTransparentSort=function(S){Kt=S},this.getClearColor=function(S){return S.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(S=!0,L=!0,W=!0){let k=0;if(S){let V=!1;if(Q!==null){let dt=Q.texture.format;V=x.has(dt)}if(V){let dt=Q.texture.type,bt=g.has(dt),ft=St.getClearColor(),yt=St.getClearAlpha(),Pt=ft.r,Ot=ft.g,Jt=ft.b;bt?(v[0]=Pt,v[1]=Ot,v[2]=Jt,v[3]=yt,U.clearBufferuiv(U.COLOR,0,v)):(b[0]=Pt,b[1]=Ot,b[2]=Jt,b[3]=yt,U.clearBufferiv(U.COLOR,0,b))}else k|=U.COLOR_BUFFER_BIT}L&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),N=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),C!==null&&C.dispose(),St.dispose(),ut.dispose(),$.dispose(),Ht.dispose(),Nt.dispose(),R.dispose(),et.dispose(),z.dispose(),mt.dispose(),xt.dispose(),tt.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Th),nt.removeEventListener("sessionend",Ah),zn.stop()};function Vt(S){S.preventDefault(),Lc("WebGLRenderer: Context Lost."),D=!0}function Ct(){Lc("WebGLRenderer: Context Restored."),D=!1;let S=Ne.autoReset,L=ct.enabled,W=ct.autoUpdate,k=ct.needsUpdate,V=ct.type;Ut(),Ne.autoReset=S,ct.enabled=L,ct.autoUpdate=W,ct.needsUpdate=k,ct.type=V}function _t(S){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Xt(S){let L=S.target;L.removeEventListener("dispose",Xt),Pe(L)}function Pe(S){Mi(S),Nt.remove(S)}function Mi(S){let L=Nt.get(S).programs;L!==void 0&&(L.forEach(function(W){tt.releaseProgram(W)}),(S.isShaderMaterial||S.isNodeMaterial)&&tt.releaseShaderCache(S))}this.renderBufferDirect=function(S,L,W,k,V,dt){L===null&&(L=Ge);let bt=V.isMesh&&V.matrixWorld.determinantAffine()<0,ft=ff(S,L,W,k,V);ht.setMaterial(k,bt);let yt=W.index,Pt=1;if(k.wireframe===!0){if(yt=z.getWireframeAttribute(W),yt===void 0)return;Pt=2}let Ot=W.drawRange,Jt=W.attributes.position,At=Ot.start*Pt,Yt=(Ot.start+Ot.count)*Pt;dt!==null&&(At=Math.max(At,dt.start*Pt),Yt=Math.min(Yt,(dt.start+dt.count)*Pt)),yt!==null?(At=Math.max(At,0),Yt=Math.min(Yt,yt.count)):Jt!=null&&(At=Math.max(At,0),Yt=Math.min(Yt,Jt.count));let we=Yt-At;if(we<0||we===1/0)return;mt.setup(V,k,ft,W,yt);let me,de=Z;if(yt!==null&&(me=y.get(yt),de=it,de.setIndex(me)),V.isMesh)k.wireframe===!0?(ht.setLineWidth(k.wireframeLinewidth*Xe()),de.setMode(U.LINES)):de.setMode(U.TRIANGLES);else if(V.isLine){let qe=k.linewidth;qe===void 0&&(qe=1),ht.setLineWidth(qe*Xe()),V.isLineSegments?de.setMode(U.LINES):V.isLineLoop?de.setMode(U.LINE_LOOP):de.setMode(U.LINE_STRIP)}else V.isPoints?de.setMode(U.POINTS):V.isSprite&&de.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))de.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let qe=V._multiDrawStarts,wt=V._multiDrawCounts,ti=V._multiDrawCount,se=yt?y.get(yt).bytesPerElement:1,kn=Nt.get(k).currentProgram.getUniforms();for(let Ye=0;Ye<ti;Ye++)kn.setValue(U,"_gl_DrawID",Ye),de.render(qe[Ye]/se,wt[Ye])}else if(V.isInstancedMesh)de.renderInstances(At,we,V.count);else if(W.isInstancedBufferGeometry){let qe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,wt=Math.min(W.instanceCount,qe);de.renderInstances(At,we,wt)}else de.render(At,we)};function Eh(S,L,W,k){N!==null&&S.isNodeMaterial&&N.setObject(k,S),oe===!0&&K.setState(S,W,!1),S.transparent===!0&&S.side===He&&S.forceSinglePass===!1?(S.side=ni,S.needsUpdate=!0,nr(S,L,k),S.side=Vi,S.needsUpdate=!0,nr(S,L,k),S.side=He):nr(S,L,k)}this.compile=function(S,L,W=null){W===null&&(W=S),N!==null&&N.renderStart(S,L,W),E=$.get(W),E.init(L),w.push(E),W.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),S!==W&&S.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),Ve=this.localClippingEnabled,oe=K.init(this.clippingPlanes,Ve),oe===!0&&K.setGlobalState(this.clippingPlanes,L),N!==null&&ct.render(E.state.shadowsArray,W,L);let k=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let dt=V.material;if(dt)if(Array.isArray(dt))for(let bt=0;bt<dt.length;bt++){let ft=dt[bt];Eh(ft,W,L,V),k.add(ft)}else Eh(dt,W,L,V),k.add(dt)}),E=w.pop(),N!==null&&N.renderEnd(),k},this.compileAsync=function(S,L,W=null){let k=this.compile(S,L,W);return new Promise(V=>{function dt(){if(k.forEach(function(bt){let yt=Nt.get(bt).currentProgram;(yt===void 0||yt.isReady())&&k.delete(bt)}),k.size===0){V(S);return}setTimeout(dt,10)}ve.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Sl=null;function uf(S){Sl&&Sl(S)}function Th(){zn.stop()}function Ah(){zn.start()}let zn=new wd;zn.setAnimationLoop(uf),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(S){Sl=S,nt.setAnimationLoop(S),S===null?zn.stop():zn.start()},nt.addEventListener("sessionstart",Th),nt.addEventListener("sessionend",Ah),this.render=function(S,L){if(L!==void 0&&L.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(S,L);let W=nt.enabled===!0&&nt.isPresenting===!0,k=C!==null&&(Q===null||W)&&C.begin(A,Q);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(L),L=nt.getCamera()),S.isScene===!0&&S.onBeforeRender(A,S,L,Q),E=$.get(S,w.length),E.init(L),E.state.textureUnits=Ht.getTextureUnits(),w.push(E),he.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?pe.setFromArrayCamera(L):kt.setFromProjectionMatrix(he,_i,L.reversedDepth),Ve=this.localClippingEnabled,oe=K.init(this.clippingPlanes,Ve),T=ut.get(S,m.length),T.init(),m.push(T),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let bt=A.xr.getDepthSensingMesh();bt!==null&&bl(bt,L,-1/0,A.sortObjects)}bl(S,L,0,A.sortObjects),T.finish(),N!==null&&N.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(Rt,Kt),We=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,We&&St.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),oe===!0&&K.beginShadows();let V=E.state.shadowsArray;if(ct.render(V,S,L),oe===!0&&K.endShadows(),(k&&C.hasRenderPass())===!1){let bt=T.opaque,ft=T.transmissive;if(E.setupLights(),L.isArrayCamera){let yt=L.cameras;if(ft.length>0)for(let Pt=0,Ot=yt.length;Pt<Ot;Pt++){let Jt=yt[Pt];Ch(bt,ft,S,Jt)}We&&St.render(S);for(let Pt=0,Ot=yt.length;Pt<Ot;Pt++){let Jt=yt[Pt];Rh(T,S,Jt,Jt.viewport)}}else ft.length>0&&Ch(bt,ft,S,L),We&&St.render(S),Rh(T,S,L)}Q!==null&&O===0&&(Ht.updateMultisampleRenderTarget(Q),Ht.updateRenderTargetMipmap(Q)),k&&C.end(A),S.isScene===!0&&S.onAfterRender(A,S,L),mt.resetDefaultState(),X=-1,J=null,w.pop(),w.length>0?(E=w[w.length-1],Ht.setTextureUnits(E.state.textureUnits),oe===!0&&K.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,N!==null&&N.renderEnd()};function bl(S,L,W,k){if(S.visible===!1)return;if(S.layers.test(L.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(L);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let bt=L.isArrayCamera?pe:kt;if(!S.frustumCulled||S.intersectsFrustum(bt)){k&&Ce.setFromMatrixPosition(S.matrixWorld).applyMatrix4(he);let ft=et.update(S),yt=S.material;yt.visible&&T.push(S,ft,yt,W,Ce.z,null,L)}}else if(S.isMesh||S.isLine||S.isPoints){let bt=L.isArrayCamera?pe:kt;if(!S.frustumCulled||S.intersectsFrustum(bt)){let ft=et.update(S),yt=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ce.copy(S.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ce.copy(ft.boundingSphere.center)),Ce.applyMatrix4(S.matrixWorld).applyMatrix4(he)),Array.isArray(yt)){let Pt=ft.groups;for(let Ot=0,Jt=Pt.length;Ot<Jt;Ot++){let At=Pt[Ot],Yt=yt[At.materialIndex];Yt&&Yt.visible&&T.push(S,ft,Yt,W,Ce.z,At,L)}}else yt.visible&&T.push(S,ft,yt,W,Ce.z,null,L)}}}let dt=S.children;for(let bt=0,ft=dt.length;bt<ft;bt++)bl(dt[bt],L,W,k)}function Rh(S,L,W,k){let{opaque:V,transmissive:dt,transparent:bt}=S;E.setupLightsView(W),oe===!0&&K.setGlobalState(A.clippingPlanes,W),k&&ht.viewport(rt.copy(k)),V.length>0&&na(V,L,W),dt.length>0&&na(dt,L,W),bt.length>0&&na(bt,L,W),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Ch(S,L,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[k.id]===void 0){let At=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[k.id]=new hi(1,1,{generateMipmaps:!0,type:At?di:ri,minFilter:si,samples:Math.max(4,ye.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let dt=E.state.transmissionRenderTarget[k.id],bt=k.viewport||rt;dt.setSize(bt.z*A.transmissionResolutionScale,bt.w*A.transmissionResolutionScale);let ft=A.getRenderTarget(),yt=A.getActiveCubeFace(),Pt=A.getActiveMipmapLevel();A.setRenderTarget(dt),A.getClearColor(Y),st=A.getClearAlpha(),st<1&&A.setClearColor(16777215,.5),A.clear(),We&&St.render(W);let Ot=A.toneMapping;A.toneMapping=Wi;let Jt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),E.setupLightsView(k),oe===!0&&K.setGlobalState(A.clippingPlanes,k),na(S,W,k),Ht.updateMultisampleRenderTarget(dt),Ht.updateRenderTargetMipmap(dt),ve.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Yt=0,we=L.length;Yt<we;Yt++){let me=L[Yt],{object:de,geometry:qe,material:wt,group:ti}=me;if(wt.side===He&&de.layers.test(k.layers)){let se=wt.side;wt.side=ni,wt.needsUpdate=!0,Ih(de,W,k,qe,wt,ti),wt.side=se,wt.needsUpdate=!0,At=!0}}At===!0&&(Ht.updateMultisampleRenderTarget(dt),Ht.updateRenderTargetMipmap(dt))}A.setRenderTarget(ft,yt,Pt),A.setClearColor(Y,st),Jt!==void 0&&(k.viewport=Jt),A.toneMapping=Ot}function na(S,L,W){let k=L.isScene===!0?L.overrideMaterial:null;for(let V=0,dt=S.length;V<dt;V++){let bt=S[V],{object:ft,geometry:yt,group:Pt}=bt,Ot=bt.material;Ot.allowOverride===!0&&k!==null&&(Ot=k),ft.layers.test(W.layers)&&Ih(ft,L,W,yt,Ot,Pt)}}function Ih(S,L,W,k,V,dt){N!==null&&V.isNodeMaterial&&N.setObject(S,V),S.onBeforeRender(A,L,W,k,V,dt),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(A,L,W,k,S,dt),V.transparent===!0&&V.side===He&&V.forceSinglePass===!1?(V.side=ni,V.needsUpdate=!0,A.renderBufferDirect(W,L,k,V,S,dt),V.side=Vi,V.needsUpdate=!0,A.renderBufferDirect(W,L,k,V,S,dt),V.side=He):A.renderBufferDirect(W,L,k,V,S,dt),S.onAfterRender(A,L,W,k,V,dt)}function Ph(S){let L=0;for(let W of S)W.texture!==null&&L++;return L}function nr(S,L,W){L.isScene!==!0&&(L=Ge);let k=Nt.get(S),V=E.state.lights,dt=E.state.shadowsArray,bt=V.state.version,ft=tt.getParameters(S,V.state,dt,L,W,E.state.lightProbeGridArray),yt=tt.getProgramCacheKey(ft),Pt=k.programs;k.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?L.environment:null,k.fog=L.fog;let Ot=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;k.envMap=R.get(S.envMap||k.environment,Ot),k.envMapRotation=k.environment!==null&&S.envMap===null?L.environmentRotation:S.envMapRotation,Pt===void 0&&(S.addEventListener("dispose",Xt),Pt=new Map,k.programs=Pt,k.programVariants=new Map);let Jt=Pt.get(yt);if(Jt!==void 0){if(k.currentProgram===Jt&&k.lightsStateVersion===bt)return Dh(S,ft),Jt}else ft.uniforms=tt.getUniforms(S),N!==null&&S.isNodeMaterial&&N.build(S,W,ft),S.onBeforeCompile(ft,A),Jt=tt.acquireProgram(ft,yt),Pt.set(yt,Jt),k.uniforms=ft.uniforms;let At=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(At.clippingPlanes=K.uniform),Dh(S,ft),k.needsLights=mf(S),k.lightsStateVersion=bt,k.needsLights&&(At.ambientLightColor.value=V.state.ambient,At.sunLights.value=V.state.sun,At.sunLightShadows.value=V.state.sunShadow,At.directionalLights.value=V.state.directional,At.directionalLightShadows.value=V.state.directionalShadow,At.spotLights.value=V.state.spot,At.spotLightShadows.value=V.state.spotShadow,At.rectAreaLights.value=V.state.rectArea,At.ltc_1.value=V.state.rectAreaLTC1,At.ltc_2.value=V.state.rectAreaLTC2,At.pointLights.value=V.state.point,At.pointLightShadows.value=V.state.pointShadow,At.hemisphereLights.value=V.state.hemi,At.sunShadowMatrix.value=V.state.sunShadowMatrix,At.sunShadowCascade.value=V.state.sunShadowCascade,At.directionalShadowMatrix.value=V.state.directionalShadowMatrix,At.spotLightMatrix.value=V.state.spotLightMatrix,At.spotLightMap.value=V.state.spotLightMap,At.pointShadowMatrix.value=V.state.pointShadowMatrix),k.numLightProbeGrids=Ph(E.state.lightProbeGridArray),k.currentProgram=Jt,k.uniformsList=null,Jt}function df(S,L,W,k,V){let dt=Nt.get(S),bt=dt.currentProgram.id+","+k+","+V,ft=dt.programVariants.get(bt);return ft===void 0?(ft=nr(S,L,W),dt.programVariants.set(bt,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=k,dt.toneMapping=V),ft}function Lh(S){if(S.uniformsList===null){let L=S.currentProgram.getUniforms();S.uniformsList=Vs.seqWithValue(L.seq,S.uniforms)}return S.uniformsList}function Dh(S,L){let W=Nt.get(S);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function ff(S,L,W,k,V){L.isScene!==!0&&(L=Ge),Ht.resetTextureUnits();let dt=L.fog,bt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?L.environment:null,ft=Q===null?A.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Qt.workingColorSpace,yt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Pt=R.get(k.envMap||bt,yt),Ot=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Jt=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),At=!!W.morphAttributes.position,Yt=!!W.morphAttributes.normal,we=!!W.morphAttributes.color,me=Wi;k.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(me=A.toneMapping);let de=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,qe=de!==void 0?de.length:0,wt=Nt.get(k),ti=E.state.lights;if(oe===!0&&(Ve===!0||S!==J)){let ge=S===J&&k.id===X;K.setState(k,S,ge)}let se=!1,kn=!1;k.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==ti.state.version||V.isBatchedMesh&&wt.batching===!1||!V.isBatchedMesh&&wt.batching===!0||V.isBatchedMesh&&wt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&wt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&wt.instancing===!1||!V.isInstancedMesh&&wt.instancing===!0||V.isSkinnedMesh&&wt.skinning===!1||!V.isSkinnedMesh&&wt.skinning===!0||V.isInstancedMesh&&wt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&wt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&wt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&wt.instancingMorph===!1&&V.morphTexture!==null||wt.envMap!==Pt||k.fog===!0&&wt.fog!==dt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==K.numPlanes||wt.numIntersection!==K.numIntersection)||wt.vertexAlphas!==Ot||wt.vertexTangents!==Jt||wt.morphTargets!==At||wt.morphNormals!==Yt||wt.morphColors!==we||wt.morphTargetsCount!==qe||wt.numLightProbeGrids!==Ph(E.state.lightProbeGridArray)?se=!0:(wt.outputColorSpace!==ft||wt.toneMapping!==me)&&(kn=!0):(se=!0,wt.__version=k.version);let Ye=wt.currentProgram;(se===!0||kn===!0)&&(Ye=kn===!0?df(k,L,V,ft,me):nr(k,L,V),N&&k.isNodeMaterial&&N.onUpdateProgram(k,Ye,wt));let sa=!1,yn=!1,Hn=!1,ie=Ye.getUniforms(),ze=wt.uniforms;if(ht.useProgram(Ye.program)&&(sa=!0,yn=!0,Hn=!0),k.id!==X&&(X=k.id,yn=!0),sa||J!==S){ht.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ie.setValue(U,"projectionMatrix",S.projectionMatrix),ie.setValue(U,"viewMatrix",S.matrixWorldInverse);let Ue=ie.map.cameraPosition;Ue!==void 0&&Ue.setValue(U,je.setFromMatrixPosition(S.matrixWorld)),ye.logarithmicDepthBuffer&&ie.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ie.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),J!==S&&(J=S,yn=!0,Hn=!0)}if(wt.needsLights&&(ti.state.sunShadowMap.length>0&&ie.setValue(U,"sunShadowMap",ti.state.sunShadowMap,Ht),ti.state.directionalShadowMap.length>0&&ie.setValue(U,"directionalShadowMap",ti.state.directionalShadowMap,Ht),ti.state.spotShadowMap.length>0&&ie.setValue(U,"spotShadowMap",ti.state.spotShadowMap,Ht),ti.state.pointShadowMap.length>0&&ie.setValue(U,"pointShadowMap",ti.state.pointShadowMap,Ht)),V.isSkinnedMesh){ie.setOptional(U,V,"bindMatrix"),ie.setOptional(U,V,"bindMatrixInverse");let ge=V.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),ie.setValue(U,"boneTexture",ge.boneTexture,Ht))}V.isBatchedMesh&&(ie.setOptional(U,V,"batchingTexture"),ie.setValue(U,"batchingTexture",V._matricesTexture,Ht),ie.setOptional(U,V,"batchingIdTexture"),ie.setValue(U,"batchingIdTexture",V._indirectTexture,Ht),ie.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&ie.setValue(U,"batchingColorTexture",V._colorsTexture,Ht));let Si=W.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&I.update(V,W,Ye),(yn||wt.receiveShadow!==V.receiveShadow)&&(wt.receiveShadow=V.receiveShadow,ie.setValue(U,"receiveShadow",V.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&L.environment!==null&&(ze.envMapIntensity.value=L.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=Z1()),yn){if(ie.setValue(U,"toneMappingExposure",A.toneMappingExposure),wt.needsLights&&pf(ze,Hn),dt&&k.fog===!0&&lt.refreshFogUniforms(ze,dt),lt.refreshMaterialUniforms(ze,k,ot,Mt,E.state.transmissionRenderTarget[S.id]),wt.needsLights&&wt.numLightProbeGrids>0){let ge=M,Ue=0;for(let Ni of E.state.lightProbeGridArray)Ni.texture!==null&&(ge.textures[Ue]=Ni.texture,ge.min[Ue]=Ni.boundingBox.min,ge.max[Ue]=Ni.boundingBox.max,ge.resolution[Ue]=Ni.resolution,ge.intensity[Ue]=Ni.intensity,Ue++);for(let Ni in ge)ge[Ni].length=Ue;ze.probesSH.value=ge.textures,ze.probesMin.value=ge.min,ze.probesMax.value=ge.max,ze.probesResolution.value=ge.resolution,ze.probesIntensity.value=ge.intensity}Vs.upload(U,Lh(wt),ze,Ht)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Vs.upload(U,Lh(wt),ze,Ht),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ie.setValue(U,"center",V.center),ie.setValue(U,"modelViewMatrix",V.modelViewMatrix),ie.setValue(U,"normalMatrix",V.normalMatrix),ie.setValue(U,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){let ge=k.uniformsGroups;for(let Ue=0,Ni=ge.length;Ue<Ni;Ue++){let Uh=ge[Ue];xt.update(Uh,Ye),xt.bind(Uh,Ye)}}return Ye}function pf(S,L){S.ambientLightColor.needsUpdate=L,S.sunLights.needsUpdate=L,S.sunLightShadows.needsUpdate=L,S.directionalLights.needsUpdate=L,S.directionalLightShadows.needsUpdate=L,S.pointLights.needsUpdate=L,S.pointLightShadows.needsUpdate=L,S.spotLights.needsUpdate=L,S.spotLightShadows.needsUpdate=L,S.rectAreaLights.needsUpdate=L,S.hemisphereLights.needsUpdate=L}function mf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(S,L,W){let k=Nt.get(S);k.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Nt.get(S.texture).__webglTexture=L,Nt.get(S.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,L){let W=Nt.get(S);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(S,L=0,W=0){Q=S,q=L,O=W;let k=null,V=!1,dt=!1;if(S){let ft=Nt.get(S);if(ft.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(U.FRAMEBUFFER,ft.__webglFramebuffer),rt.copy(S.viewport),gt.copy(S.scissor),Dt=S.scissorTest,ht.viewport(rt),ht.scissor(gt),ht.setScissorTest(Dt),X=-1;return}else if(ft.__webglFramebuffer===void 0)Ht.setupRenderTarget(S);else if(ft.__hasExternalTextures)Ht.rebindTextures(S,Nt.get(S.texture).__webglTexture,Nt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ot=S.depthTexture;if(ft.__boundDepthTexture!==Ot){if(Ot!==null&&Nt.has(Ot)&&(S.width!==Ot.image.width||S.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(S)}}let yt=S.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(dt=!0);let Pt=Nt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Pt[L])?k=Pt[L][W]:k=Pt[L],V=!0):S.samples>0&&Ht.useMultisampledRTT(S)===!1?k=Nt.get(S).__webglMultisampledFramebuffer:Array.isArray(Pt)?k=Pt[W]:k=Pt,rt.copy(S.viewport),gt.copy(S.scissor),Dt=S.scissorTest}else rt.copy(Et).multiplyScalar(ot).round(),gt.copy(jt).multiplyScalar(ot).round(),Dt=ee;if(W!==0&&(k=P),ht.bindFramebuffer(U.FRAMEBUFFER,k)&&ht.drawBuffers(S,k),ht.viewport(rt),ht.scissor(gt),ht.setScissorTest(Dt),V){let ft=Nt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,ft.__webglTexture,W)}else if(dt){let ft=L;for(let yt=0;yt<S.textures.length;yt++){let Pt=Nt.get(S.textures[yt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+yt,Pt.__webglTexture,W,ft)}}else if(S!==null&&W!==0){let ft=Nt.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ft.__webglTexture,W)}X=-1};function Nh(S){let L=Nt.get(S);return(L.__readFormat!==S.format||L.__readType!==S.type)&&(L.__readFormat=S.format,L.__readType=S.type,L.__formatReadable=ye.textureFormatReadable(S.format),L.__typeReadable=ye.textureTypeReadable(S.type)),L}this.readRenderTargetPixels=function(S,L,W,k,V,dt,bt,ft=0){if(!(S&&S.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Nt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&bt!==void 0&&(yt=yt[bt]),Array.isArray(yt)&&(yt=yt[0]),yt){let Pt=ht.getBoundFramebuffer(U.READ_FRAMEBUFFER);ht.bindFramebuffer(U.READ_FRAMEBUFFER,yt);try{let Ot=S.textures[ft],Jt=Ot.format,At=Ot.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ft);let Yt=Nh(Ot);if(Yt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=S.width-k&&W>=0&&W<=S.height-V&&U.readPixels(L,W,k,V,at.convert(Jt),at.convert(At),dt)}finally{ht.bindFramebuffer(U.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(S,L,W,k,V,dt,bt,ft=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Nt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&bt!==void 0&&(yt=yt[bt]),Array.isArray(yt)&&(yt=yt[0]),yt)if(L>=0&&L<=S.width-k&&W>=0&&W<=S.height-V){let Pt=ht.getBoundFramebuffer(U.READ_FRAMEBUFFER);ht.bindFramebuffer(U.READ_FRAMEBUFFER,yt);let Ot=S.textures[ft],Jt=Ot.format,At=Ot.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ft);let Yt=Nh(Ot);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,we),U.bufferData(U.PIXEL_PACK_BUFFER,dt.byteLength,U.STREAM_READ),U.readPixels(L,W,k,V,at.convert(Jt),at.convert(At),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(U.READ_FRAMEBUFFER,Pt);let me=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ju(U,me,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,we),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,dt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(we),U.deleteSync(me),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,L=null,W=0){let k=Math.pow(2,-W),V=Math.floor(S.image.width*k),dt=Math.floor(S.image.height*k),bt=L!==null?L.x:0,ft=L!==null?L.y:0;Ht.setTexture2D(S,0),ht.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,bt,ft,V,dt),ht.unbindTexture()},this.copyTextureToTexture=function(S,L,W=null,k=null,V=0,dt=0){let bt,ft,yt,Pt,Ot,Jt,At,Yt,we,me=S.isCompressedTexture?S.mipmaps[dt]:S.image;if(W!==null)bt=W.max.x-W.min.x,ft=W.max.y-W.min.y,yt=W.isBox3?W.max.z-W.min.z:1,Pt=W.min.x,Ot=W.min.y,Jt=W.isBox3?W.min.z:0;else{let ie=Math.pow(2,-V);bt=Math.floor(S.width*ie),ft=Math.floor(S.height*ie),S.isDataArrayTexture?yt=me.depth:S.isData3DTexture?yt=Math.floor(me.depth*ie):yt=1,Pt=0,Ot=0,Jt=0}k!==null?(At=k.x,Yt=k.y,we=k.z):(At=0,Yt=0,we=0);let de=at.convert(L.format),qe=at.convert(L.type),wt;L.isData3DTexture?(Ht.setTexture3D(L,0),wt=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ht.setTexture2DArray(L,0),wt=U.TEXTURE_2D_ARRAY):(Ht.setTexture2D(L,0),wt=U.TEXTURE_2D),ht.activeTexture(U.TEXTURE0),ht.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),ht.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ht.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let ti=ht.getParameter(U.UNPACK_ROW_LENGTH),se=ht.getParameter(U.UNPACK_IMAGE_HEIGHT),kn=ht.getParameter(U.UNPACK_SKIP_PIXELS),Ye=ht.getParameter(U.UNPACK_SKIP_ROWS),sa=ht.getParameter(U.UNPACK_SKIP_IMAGES);ht.pixelStorei(U.UNPACK_ROW_LENGTH,me.width),ht.pixelStorei(U.UNPACK_IMAGE_HEIGHT,me.height),ht.pixelStorei(U.UNPACK_SKIP_PIXELS,Pt),ht.pixelStorei(U.UNPACK_SKIP_ROWS,Ot),ht.pixelStorei(U.UNPACK_SKIP_IMAGES,Jt);let yn=S.isDataArrayTexture||S.isData3DTexture,Hn=L.isDataArrayTexture||L.isData3DTexture;if(S.isDepthTexture){let ie=Nt.get(S),ze=Nt.get(L),Si=Nt.get(ie.__renderTarget),ge=Nt.get(ze.__renderTarget);ht.bindFramebuffer(U.READ_FRAMEBUFFER,Si.__webglFramebuffer),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ue=0;Ue<yt;Ue++)yn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Nt.get(S).__webglTexture,V,Jt+Ue),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Nt.get(L).__webglTexture,dt,we+Ue)),U.blitFramebuffer(Pt,Ot,Pt+bt,Ot+ft,At,Yt,At+bt,Yt+ft,U.DEPTH_BUFFER_BIT,U.NEAREST);ht.bindFramebuffer(U.READ_FRAMEBUFFER,null),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||Nt.has(S)){let ie=Nt.get(S),ze=Nt.get(L);ht.bindFramebuffer(U.READ_FRAMEBUFFER,H),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let Si=0;Si<yt;Si++)yn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ie.__webglTexture,V,Jt+Si):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ie.__webglTexture,V),Hn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ze.__webglTexture,dt,we+Si):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ze.__webglTexture,dt),V!==0?U.blitFramebuffer(Pt,Ot,Pt+bt,Ot+ft,At,Yt,At+bt,Yt+ft,U.COLOR_BUFFER_BIT,U.NEAREST):Hn?U.copyTexSubImage3D(wt,dt,At,Yt,we+Si,Pt,Ot,bt,ft):U.copyTexSubImage2D(wt,dt,At,Yt,Pt,Ot,bt,ft);ht.bindFramebuffer(U.READ_FRAMEBUFFER,null),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Hn?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(wt,dt,At,Yt,we,bt,ft,yt,de,qe,me.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(wt,dt,At,Yt,we,me.width,me.height,yt,de,me.data):U.texSubImage3D(wt,dt,At,Yt,we,bt,ft,yt,de,qe,me):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,dt,At,Yt,bt,ft,de,qe,me.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,dt,At,Yt,me.width,me.height,de,me.data):U.texSubImage2D(U.TEXTURE_2D,dt,At,Yt,bt,ft,de,qe,me);ht.pixelStorei(U.UNPACK_ROW_LENGTH,ti),ht.pixelStorei(U.UNPACK_IMAGE_HEIGHT,se),ht.pixelStorei(U.UNPACK_SKIP_PIXELS,kn),ht.pixelStorei(U.UNPACK_SKIP_ROWS,Ye),ht.pixelStorei(U.UNPACK_SKIP_IMAGES,sa),dt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&U.generateMipmap(wt),ht.unbindTexture()},this.initRenderTarget=function(S){Nt.get(S).__webglFramebuffer===void 0&&Ht.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ht.setTextureCube(S,0):S.isData3DTexture?Ht.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ht.setTexture2DArray(S,0):Ht.setTexture2D(S,0),ht.unbindTexture()},this.resetState=function(){q=0,O=0,Q=null,ht.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var{sin:th,cos:eh,min:Ud,max:$1}=Math,Fd=th(Mn)*Ui,Od=eh(Mn)*Ui,Yr=64;function Bd(r){let t=new DataView(r).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,t))),i=4+t,n={};for(let s in e){let a=e[s],o=i+a.at,l=new Int16Array(r.slice(o,o+=a.v*6)),c=new Int8Array(r.slice(o,o+=a.v*3));o&1&&o++;let h=new Uint16Array(r.slice(o,o+=a.v*2)),u=new Int16Array(r.slice(o,o+=a.n*6)),d=new Int16Array(r.slice(o,o+=a.f*a.n*6)),f=new Int16Array(r.slice(o,o+=a.f*a.n*8)),p=new be,_=new Float32Array(a.v*3),x=new Float32Array(a.v*3),g=new Float32Array(a.v*2);for(let v=0;v<_.length;v++)_[v]=l[v]/8e3,x[v]=c[v]/127;for(let v=0;v<a.v;v++)g[v*2]=h[v]>>1,g[v*2+1]=h[v]&1;p.setAttribute("position",new Zt(_,3)),p.setAttribute("normal",new Zt(x,3)),p.setAttribute("aI",new Zt(g,2)),n[s]={...a,g:p,rest:Float32Array.from(u,v=>v/4e3),P:d,Q:f}}return n}var K1=`attribute vec2 aI; uniform vec4 uP[${Yr}], uQ[${Yr}]; uniform vec3 uR[${Yr}]; uniform vec3 uAt; uniform vec4 uBox; uniform float uSpin; varying vec2 vU; varying vec3 vN,vO,vL; varying float vF,vOut,vH;
vec3 turn(vec4 q, vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); }
void main(){ int i=int(aI.x+.5); vec4 P=uP[i], Q=uQ[i]; vec3 r=position+uR[i], n=normal; r.xz*=uSpin; n.xz*=uSpin; vO=r+uAt; float ry=vO.y-${Fd.toFixed(5)}, rz=vO.z-${Od.toFixed(5)}, zc=-ry*${th(Mn).toFixed(6)}-rz*${eh(Mn).toFixed(6)}; vec2 s=vec2(vO.x,ry*${eh(Mn).toFixed(6)}-rz*${th(Mn).toFixed(6)})/zc*${Ui.toFixed(1)}; vec2 u=(s/vec2(${ls.toFixed(2)},${Ji.toFixed(2)})+1.)*.5; vU=(u-uBox.xy)/uBox.zw;
 float see=dot(n,normalize(vec3(-vO.x,${Fd.toFixed(3)}-vO.y,${Od.toFixed(3)}-vO.z))); vOut=aI.y*smoothstep(.06,.22,see); vec3 w=turn(Q,position), m=turn(Q,normal); w+=P.xyz; w.xz*=uSpin; m.xz*=uSpin; vN=m; vL=n; vF=P.w; vH=w.y; gl_Position=projectionMatrix*viewMatrix*vec4(w+uAt,1.); }`,J1=`uniform sampler2D tA; uniform vec3 uSunD, uStone; uniform float uDim; varying vec2 vU; varying vec3 vN,vO,vL; varying float vF,vOut,vH;
float h3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
void main(){ if(h3(floor(gl_FragCoord.xyx*vec3(1.,1.,0.)))>vF) discard; vec3 n=normalize(vN), r=normalize(vL); float a=.40+.75*max(0.,dot(n,uSunD))+.12*n.y, b=.40+.75*max(0.,dot(r,uSunD))+.12*r.y; vec3 p=vO*9.; float g=n3(p)*.6+n3(p*2.7)*.4; float lit=max(0.,dot(n,uSunD)); vec3 raw=uStone*(.30+.85*g)*(.34+1.0*lit+.16*max(0.,n.y))*mix(vec3(.80,.90,1.08),vec3(1.13,1.03,.86),smoothstep(0.,.6,lit)); vec3 pic=texture2D(tA,vU).rgb*clamp(a/b,.35,1.7); float k=vOut*step(0.,vU.x)*step(vU.x,1.)*step(0.,vU.y)*step(vU.y,1.); vec3 c=mix(raw,pic,k)*uDim*(.62+.38*smoothstep(0.,.5,vH));
 gl_FragColor=vec4(mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(.41666))-.055,step(.0031308,c)),1.); }`,Zr=class{constructor(t,e,i,n,s,a,o){let l=this.tex=new _e(e.data,e.w,e.h,ue);l.colorSpace=De,l.minFilter=l.magFilter=ae,l.needsUpdate=!0,this.c=t,this.t=0;let c=()=>Array.from({length:Yr},()=>new Bt);this.P=c(),this.Q=c();let h=Array.from({length:Yr},(u,d)=>new F(t.rest[d*3]||0,t.rest[d*3+1]||0,t.rest[d*3+2]||0));this.m=new le(t.g,new Ae({vertexShader:K1,fragmentShader:J1,toneMapped:!1,uniforms:{tA:{value:l},uP:{value:this.P},uQ:{value:this.Q},uR:{value:h},uAt:{value:new F(...n)},uBox:{value:new Bt(...i)},uSpin:{value:s},uStone:{value:new It(a)},uSunD:{value:new F(...o).normalize()},uDim:{value:1}}})),this.m.frustumCulled=!1,this.pose(0)}pose(t){let{n:e,f:i,fps:n,P:s,Q:a}=this.c,o=Ud(i-1.001,t*n),l=o|0,c=o-l,h=l*e,u=(l+1)*e,d=i/n;for(let f=0;f<e;f++){let p=this.P[f],_=this.Q[f],x=(h+f)*3,g=(u+f)*3,v=(h+f)*4,b=(u+f)*4,M=$1(0,Ud(1,(t-d-f%7*.13-.2)/.7));p.set((s[x]+(s[g]-s[x])*c)/4e3,(s[x+1]+(s[g+1]-s[x+1])*c)/4e3-M*.35,(s[x+2]+(s[g+2]-s[x+2])*c)/4e3,1-M),_.set(a[v]+(a[b]-a[v])*c,a[v+1]+(a[b+1]-a[v+1])*c,a[v+2]+(a[b+2]-a[v+2])*c,a[v+3]+(a[b+3]-a[v+3])*c).normalize()}}update(t){return this.t+=t,this.pose(this.t),this.t<this.c.f/this.c.fps+1.9}dispose(){this.tex.dispose(),this.m.material.dispose()}};function zd(r){let t=new DataView(r),e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(r,8,e))),n=8+e,{n:s,f:a,lo:o,size:l}=i,c=new Uint16Array(r.slice(n,n+s*6));n+=s*6;let h=new Uint16Array(r.slice(n,n+s*4));n+=s*4;let u=new Int8Array(r.slice(n,n+s*3));n+=s*3;let d=new Uint8Array(r.slice(n,n+s*4));n+=s*4;let f=new Uint8Array(r.slice(n,n+s*4));n+=s*4,n+=n%2;let p=new Uint16Array(r.slice(n,n+a*6)),_=new Float32Array(s*3),x=new Int8Array(s*4);for(let v=0;v<s;v++)for(let b=0;b<3;b++)_[v*3+b]=o[b]+c[v*3+b]/65535*l[b],x[v*4+b]=u[v*3+b];let g=new be;return g.setAttribute("position",new Zt(_,3)),g.setAttribute("normal",new Zt(x,4,!0)),g.setAttribute("uv",new Zt(h,2,!0)),g.setAttribute("skinIndex",new Zt(d,4)),g.setAttribute("skinWeight",new Zt(f,4,!0)),g.setIndex(new Zt(p,1)),g.computeBoundingSphere(),g.boundingSphere.radius*=1.8,{geo:g,bones:i.bones,meta:i.meta||{},lo:o,size:l}}function kd(r,t,e=4){let i=r.width,n=i>>1,s=new Uint8Array(i*i*4),a=new Uint8Array(i*i*4),o=r.data,l=t.data,c=t.width;for(let u=0;u<i;u++)for(let d=0;d<i;d++){let f=(u*i+d)*4,p=((i+(u>>1))*c+(d>>1))*4;s[f]=o[f],s[f+1]=o[f+1],s[f+2]=o[f+2],s[f+3]=l[p+n*8],a[f]=l[(u*c+d)*4],a[f+1]=l[(u*c+d+i)*4],a[f+2]=l[p],a[f+3]=l[p+n*4]}let h=(u,d)=>{let f=new _e(u,i,i,ue);return f.colorSpace=d?De:fi,f.generateMipmaps=!0,f.minFilter=si,f.magFilter=ae,f.anisotropy=e,f.needsUpdate=!0,f};return{a:h(s,!0),b:h(a,!1)}}var ai={uTime:{value:0},uRim:{value:new It(.3,.34,.42)},uRimDir:{value:new F(-.3,.75,-.6)},uWet:{value:0},uDeep:{value:new F(1.15,.42,.5)},uScat:{value:new F(.02,.085,.07)}},Q1=`flat varying vec4 cA, cB, cC, cD, cE;
#define uTeam cA.rgb
#define uFlash cA.a
#define uTint cB
#define uGain cC
#define uDis cD.x
#define uSun cD.y
#define uGhost cD.z
#define uGlow cD.w
#define uFlashCol cE.rgb
`;function $r(r,t={}){let e=new fn({map:r.a,normalMap:r.b,roughness:1,metalness:1,envMapIntensity:1,side:t.double?He:Vi}),i=e.userData.u={uTeam:{value:new It("#3f86ff")},uFlash:{value:0},uFlashCol:{value:new It(1,1,1)},uDis:{value:0},uDisCol:{value:new It(1,.6,.2)},uTint:{value:new Bt(1,1,1,0)},uSun:{value:1},uGhost:{value:0},uGlow:{value:1},uGain:{value:new Bt(1,1,1,.05)}};return e.onBeforeCompile=n=>{Object.assign(n.uniforms,i,ai),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
${t.crowd?Q1:"uniform vec3 uTeam, uFlashCol; uniform vec4 uTint, uGain; uniform float uFlash, uDis, uSun, uGhost, uGlow;"} uniform vec3 uDisCol, uRim, uRimDir, uDeep, uScat; uniform float uWet, uTime; float gTeam; vec4 gB; float gGlow;
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}`).replace("#include <map_fragment>",`vec4 tA=texture2D(map,vMapUv); gTeam=tA.a; gB=texture2D(normalMap,vNormalMapUv);
diffuseColor.rgb=mix(tA.rgb*uGain.rgb, uTeam*(tA.r*1.55), gTeam);
float disN=0.;
if(uDis>0.){ disN=h13(floor(vec3(vMapUv*46.,1.)))*.55+h13(floor(vec3(vMapUv*13.,2.)))*.45; if(disN<uDis) discard; }
diffuseColor.rgb=mix(diffuseColor.rgb,uTint.rgb,uTint.a);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(gB.b,.08,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=gB.a<.49?clamp(gB.a/.47,0.,1.):0.; gGlow=gB.a>.49?clamp((gB.a-.5)*2.,0.,1.):0.;").replace("#include <normal_fragment_maps>","vec3 mapN=vec3(gB.rg*2.-1.,0.); mapN.z=sqrt(max(1.-dot(mapN.xy,mapN.xy),.02)); normal=normalize(tbn*mapN);").replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=diffuseColor.rgb*gGlow*2.6*uGlow;
{ vec3 vd=normalize(vViewPosition); float fr=pow(1.-clamp(dot(normal,vd),0.,1.),3.4); vec3 rd=normalize((viewMatrix*vec4(uRimDir,0.)).xyz);
  float rk=fr*smoothstep(-.25,.7,dot(normal,rd)); totalEmissiveRadiance+=uRim*rk*.85*(.35+.65*uSun)+uTeam*fr*uGain.w;
  float fk=clamp(dot(normal,normalize(vd+vec3(.12,-.42,0.)))*1.25-.25,0.,1.); totalEmissiveRadiance+=diffuseColor.rgb*(uRim*.5+.07)*fk*(1.-metalnessFactor); } // light thrown back up by the ground, so faces under a brim stay readable
totalEmissiveRadiance+=uFlashCol*(.10+diffuseColor.rgb*1.3)*uFlash;
if(uDis>0.) totalEmissiveRadiance+=uDisCol*3.*smoothstep(uDis+.09,uDis,disN);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=uSun; reflectedLight.directSpecular*=uSun;`).replace("#include <opaque_fragment>",`if(uGhost>0.){ vec3 vd=normalize(vViewPosition); float fr=pow(1.-clamp(dot(normal,vd),0.,1.),2.2); outgoingLight=mix(outgoingLight*1.15,uTeam*(1.1+1.7*fr),.06+.8*fr); diffuseColor.a=uGhost*(.86+.14*fr);}
if(uWet>0.){ vec3 vq=-vViewPosition-viewMatrix[3].xyz; float wy=dot(viewMatrix[1].xyz,vq), wz=dot(viewMatrix[2].xyz,vq), wx=dot(viewMatrix[0].xyz,vq), dd=${Ie.toFixed(3)}-wy+sin(wx*5.+uTime*2.6)*.018+sin(wz*7.-uTime*2.1+wx*3.)*.016;
  if(abs(wz)<1.62&&dd>0.){ outgoingLight=outgoingLight*exp(-uDeep*dd*3.4)*(1.-.25*smoothstep(0.,.3,dd))+uScat*(1.-exp(-dd*3.2)); outgoingLight=mix(outgoingLight,vec3(.72,.84,.82),smoothstep(1.9,.5,dd/max(fwidth(dd),1e-4))*.7*step(dd,.09)); } else if(abs(wz)<1.62&&dd>-.10) outgoingLight*=.62+.38*smoothstep(0.,-.10,dd); }
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"unit7",e}function ih(r){let t=[],e={};return r.bones.forEach(([i,n,s],a)=>{let o=new Ls;if(o.name=i,t.push(o),e[i]=o,o.userData.at=s,n>=0){let l=r.bones[n][2];o.position.set(s[0]-l[0],s[1]-l[1],s[2]-l[2]),t[n].add(o)}else o.position.set(...s);o.userData.rest=o.position.clone()}),{bones:t,by:e,root:t[0]}}function Hd(r,t){let e=new Sr(r.geo,t),i=ih(r);for(let n of i.bones)n.parent||e.add(n);return e.updateMatrixWorld(!0),e.bind(new br(i.bones)),e.frustumCulled=!1,e.castShadow=!0,e.receiveShadow=!0,{mesh:e,...i,model:r}}function j1(r,[t,e,i],n=[-.62,.72,.3]){let o=new Uint16Array(8192),l=Fr.toHalfFloat,c=Math.hypot(...n),h=n.map(p=>p/c);for(let p=0;p<32;p++)for(let _=0;_<64;_++){let x=(p+.5)/32*Math.PI,g=((_+.5)/64-.5)*2*Math.PI,v=Math.cos(x),b=Math.sin(x)*Math.cos(g),M=Math.sin(x)*Math.sin(g),T=(p*64+_)*4,E=Math.max(0,b*h[0]+v*h[1]+M*h[2]);for(let m=0;m<3;m++){let w=v>0?e[m]+(t[m]-e[m])*Math.min(1,v*1.7):e[m]*.5+(i[m]-e[m]*.5)*Math.min(1,-v*3);w+=[5,4.2,3][m]*e[m]*Math.pow(E,14),o[T+m]=l(w)}o[T+3]=l(1)}let u=new _e(o,64,32,ue,di);u.mapping=es,u.minFilter=u.magFilter=ae,u.needsUpdate=!0;let d=new Ws(r),f=d.fromEquirectangular(u).texture;return d.dispose(),u.dispose(),f}var nh=class{constructor(t){this.io=t,this.units={},this.wait={},this.arenas={},this.env=j1}unit(t){return this.wait["u"+t]||(this.wait["u"+t]=Promise.all([this.io.buf(`u/${t}.bin`),this.io.pixels(`u/${t}.webp`),this.io.pixels(`u/${t}_d.webp`)]).then(([e,i,n])=>this.units[t]={model:zd(e),tex:kd(i,n)}))}common(){let t=e=>{let i=e.width>>1,n=e.height,s=e.data,a=new Uint8Array(i*n*4);for(let o=0;o<n;o++)for(let l=0;l<i;l++){let c=(o*i*2+l)*4,h=(o*i+l)*4;a[h]=s[c],a[h+1]=s[c+1],a[h+2]=s[c+2],a[h+3]=s[c+i*4]}return{data:a,width:i,height:n}};return this.wait.common||(this.wait.common=Promise.all([this.io.pixels("fx/fx.webp"),this.io.pixels("fx/water.webp"),this.io.pixels("fx/gas.webp"),this.io.buf("fx/topple.bin")]).then(([e,i,n,s])=>{this.topple=Bd(s);let a=n.width,o=n.height/3,l=new Uint8Array(a*o*4);for(let d=0;d<a*o;d++)l[d*4]=n.data[d*4],l[d*4+1]=n.data[(d+a*o)*4],l[d*4+3]=n.data[(d+a*o*2)*4];let c=this.gas=new _e(l,a,o,ue);c.generateMipmaps=!0,c.minFilter=si,c.magFilter=ae,c.needsUpdate=!0;let h=t(e),u=new _e(h.data,h.width,h.height,ue);u.flipY=!1,u.generateMipmaps=!0,u.minFilter=si,u.magFilter=ae,u.needsUpdate=!0,this.fx=u,this.water=t(i)}))}light(){return this.wait.light||(this.wait.light=this.io.buf("u/lod.bin").then(t=>{let e=new DataView(t).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),n={},s=4+e;for(let a in i)n[a]=i[a].map(o=>{let l=new Uint16Array(t,s,o);return s+=o*2,l});this.lods=n}).catch(()=>{this.lods={}}))}arena(t){return this.arenas[t]||(this.arenas[t]=Promise.all([this.io.pixels(`a/${t}_c0.webp`),this.io.pixels(`a/${t}_h0.webp`),this.io.pixels(`a/${t}_m0.webp`),this.io.json(`a/${t}.json`),this.light()]).then(([e,i,n,s])=>({c0:e,h0:i,m0:n,meta:s})))}async broken(t,e){let i=(this.pieces||(this.pieces={}))[t];if(i){e.patch=i;return}for(let n of[1,2])try{let[s,a,o]=await Promise.all([this.io.pixels(`a/${t}_c${n}.webp`),this.io.pixels(`a/${t}_h${n}.webp`),this.io.pixels(`a/${t}_m${n}.webp`)]);e.tC&&e.addState(n,{c:s,h:a,m:o})}catch(s){this.io.warn&&this.io.warn(s)}Object.keys(e.patch).length===12&&(this.pieces={[t]:e.patch})}};var x2=new F(0,Qi,-bi),sl=new F(0,Ui*bi,Ui*Qi),tx="varying vec2 vS; uniform vec4 uView; void main(){ vS=uView.xy+position.xy*uView.zw; gl_Position=vec4(position.xy,1.,1.); }",ex=`
precision highp float; precision highp sampler2DShadow;
varying vec2 vS; uniform sampler2D tC, tM, tW; uniform sampler2DShadow tS; uniform mat4 uShM; uniform float uT, uShOn, uWind, uZone, uGrid, uPx, uQ, uFlash, uDark; uniform sampler2D tG; uniform vec3 uDeep, uScat, uSky, uSunC; uniform vec4 uL[4]; uniform vec3 uLC[4]; uniform vec4 uRing; uniform vec3 uZC;
const float ST=${bi}, CT=${Qi}, D=${Ui.toFixed(1)}; const vec3 E=vec3(0.,${sl.y},${sl.z});
vec3 at(vec2 s,float h,out float t){ vec3 P=vec3(s.x,s.y*CT,-s.y*ST); t=(h-E.y)/(P.y-E.y); return E+t*(P-E); }
float sh(vec3 w){ if(uShOn<.5) return 1.; vec4 c=uShM*vec4(w,1.); vec3 q=c.xyz/c.w; if(any(greaterThan(abs(q.xy-.5),vec2(.495)))) return 1.; q.z-=.0012; vec2 px=vec2(1.1)/vec2(textureSize(tS,0));
  return (texture(tS,q+vec3(-px.x,-px.y*.4,0.))+texture(tS,q+vec3(px.x*.4,-px.y,0.))+texture(tS,q+vec3(px.x,px.y*.4,0.))+texture(tS,q+vec3(-px.x*.4,px.y,0.)))*.25; }
void main(){
  vec2 uv=vec2(vS.x/${ls},vS.y/${Ji})*.5+.5, m=texture2D(tM,uv).rg; float fall=smoothstep(.505,.53,m.g), wd=min(m.g,.45)*(1.-fall);
  if(wd>.02){ float a=vS.x*.8+vS.y*.33; uv+=vec2(sin(uT*1.5+a)*.62+sin(uT*2.9+a*2.7+vS.y)*.3, sin(uT*1.9+a*1.3)*.22)*wd*uWind*vec2(.0062,.0030); }
  vec4 c=texture2D(tC,uv); float h=c.a*7.*1.0039-1., t; if(abs(h)<.03) h=0.; vec3 w=at(vS,h,t); float ratio=m.r, d=0., gl=0.; vec3 col=c.rgb;
  if(h<${Ie}&&fall<.5){
    float ts; vec3 s=at(vS,${Ie},ts); d=${Ie}-h; bool river=abs(s.z)<1.7; vec2 fl=river?vec2(1.,.06):vec2(.15,1.); vec2 p=s.xz*.21;
    vec4 a=texture2D(tW,p*vec2(1.,1.25)-fl*uT*.050), b=texture2D(tW,p.yx*1.9+.37-fl.yx*uT*.085); vec2 n=(a.rg+b.gr)-1., nb=(texture2D(tW,p*vec2(.8,1.)-fl*uT*.045,3.).rg+texture2D(tW,p.yx*1.3+.37-fl.yx*uT*.07,3.).gr)-1.; // the bed bends in long slow swells, not in splinters
    vec2 u2=uv+nb*vec2(.0085,.0042)*min(d*1.6,1.); vec4 c2=texture2D(tC,u2); if(c2.a*7.-1.<${Ie}) { col=c2.rgb; d=mix(d,${Ie}-(c2.a*7.-1.),.5); }
    float net=texture2D(tW,s.xz*.33+n*.09+uT*vec2(.012,.02)).a*texture2D(tW,s.zx*.27-n*.07-uT*vec2(.016,.01)).a; float lit=1.-ratio; col*=1.+net*3.2*lit*exp(-d*1.4);
    vec3 ab=exp(-uDeep*d*2.3); col=col*ab+uScat*(1.-exp(-d*1.7))*(.45+.55*(1.-ratio*.5));
    float spec=smoothstep(.30,.52,n.x*.7-n.y*.75)*lit; col+=uSky*(.045+.10*clamp(n.y*1.6+.3,0.,1.)); col+=uSunC*spec*.55;
    if(d<.3){ vec2 q=vec2(2./1200.,2./2502.); float lo=min(min(texture2D(tC,uv+vec2(q.x,0.)).a,texture2D(tC,uv-vec2(q.x,0.)).a),min(texture2D(tC,uv+vec2(0.,q.y)).a,texture2D(tC,uv-vec2(0.,q.y)).a)); d=max(d,${Ie}-(lo*7.-1.)-.10); } // foam lies on shallows, not on the outline of whatever stands in front
    float edge=smoothstep(.24,.03,d+(a.b-.5)*.20+sin(uT*1.3+s.x*2.+s.z*3.)*.03); float fm=edge*smoothstep(.18,.75,b.b*.7+a.a*.5)*.85+smoothstep(.45,.9,a.b*b.b*1.5)*.28; col=mix(col,vec3(.78,.87,.85)*(1.-ratio*.45),clamp(fm,0.,.62)); w=s; h=${Ie};
  } else if(fall>.02){ // water coming down in strands, faster as it falls, over the wet rock painted behind it
    float al=clamp((m.g-.5)*2.4,0.,1.);
    float X=vS.x+sin(vS.y*1.7+vS.x*3.)*.05+sin(vS.y*.6+1.)*.06, Y=vS.y+sin(vS.x*7.)*.12; float g0=texture2D(tW,vec2(X*.23,Y*.020+uT*.10)).b, g1=texture2D(tW,vec2(X*.62+.21,Y*.055+uT*.33)).b, g2=texture2D(tW,vec2(X*1.7+.31,Y*.13+uT*.80)).b, g3=texture2D(tW,vec2(X*4.3+.13,Y*.29+uT*1.75)).b, g4=texture2D(tW,vec2(X*1.3+.71,vS.y*.004)).b;
    float up=(texture2D(tM,uv+vec2(0.,.0035)).g+texture2D(tM,uv+vec2(0.,.0075)).g+texture2D(tM,uv+vec2(0.,.0125)).g+texture2D(tM,uv+vec2(0.,.0180)).g)*.5-1., dn=texture2D(tM,uv-vec2(0.,.004+.030*g3*g2)).g*.5+texture2D(tM,uv-vec2(0.,.040*g1)).g*.5; up=clamp(up*2.2-.1,0.,1.); float foot=smoothstep(.68,.40,dn), rag=al+(g4-.5)*1.1+(g1-.5)*.5+(g3-.5)*.25;
    float q=g0*.36+g1*.34+g2*.20+g3*.10; float body=smoothstep(.20,.46,q+(al-.5)*.26), white=smoothstep(.36,.66,q+(al-.5)*.14+foot*.15+(1.-up)*.05), glint=smoothstep(.62,.82,g2*.5+g3*.5);
    vec3 tone=mix(vec3(1.),uSky*1.7/max(max(uSky.r,uSky.g),uSky.b)*.62,.55); vec3 wt=mix(col*.50+vec3(.030,.050,.052),vec3(.34,.42,.42),body); wt=mix(wt,vec3(.80,.87,.86),white*.86); wt+=vec3(.12,.13,.12)*glint*body; wt*=tone*(1.-ratio*.30); col=mix(col,wt,smoothstep(.02,.50,rag)*smoothstep(0.,.55,up+(g4-.5)*.9+(g2-.5)*.4+.10)*(.50+.50*body)); }
  float cl=sin(w.x*.21+uT*.10)*sin(w.z*.17-uT*.07+1.)+.5*sin(w.x*.37-uT*.13+w.z*.29); col*=1.-(1.-ratio)*.34*smoothstep(.15,.95,cl);
  float s=sh(w+vec3(0.,.01,0.)); col*=mix(min(ratio*1.05,1.),1.,s);
  for(int i=0;i<4;i++){ if(uL[i].w>0.){ vec3 q=w-uL[i].xyz; float r=dot(q,q)/(uL[i].w*uL[i].w); if(r<1.) col+=(col*2.6+.03)*uLC[i]*(1.-r)*(1.-r); } }
  if(uGrid>0.&&h<.6&&abs(w.x)<9.&&abs(w.z)<16.){
    vec2 g=w.xz+vec2(9.,16.), id=floor(g), f=g-id-.5, q=abs(f); vec4 k=texture2D(tG,(id+.5)/vec2(18.,32.)); float a=uPx, sd=length(max(q-.335,0.))-.105, tile=smoothstep(a,-a,sd), rim=smoothstep(a*1.6,a*.2,abs(sd+a)), ch=mod(id.x+id.y,2.);
    if(uZone>0.){ float il=uZone*(1.-k.r); vec3 dk=mix(vec3(dot(col,vec3(.3,.5,.2))),col,.45)*vec3(.62,.36,.33)+vec3(.030,.004,.004); dk+=vec3(.10,.012,.010)*rim; col=mix(col,dk,il*.60);
      float le=k.r*uZone; vec3 lt=col*(1.16+.16*ch)+vec3(.030,.042,.055)*(.6+.8*ch); col=mix(col,mix(col*.93,lt,tile),le); col+=vec3(.16,.20,.25)*rim*le*.55;
      vec2 n=vec2(texture2D(tG,(id+vec2(sign(f.x),0.)+.5)/vec2(18.,32.)).r,texture2D(tG,(id+vec2(0.,sign(f.y))+.5)/vec2(18.,32.)).r); vec2 bd=step(n,vec2(.4))*step(.4,k.r)*(smoothstep(a*4.2,a*2.6,.5-q)+.30*exp(-(.5-q)*9.)); col+=vec3(.55,.80,1.)*max(bd.x,bd.y)*le*.85; }
    if(k.g>.004){ float z=k.g, sq=smoothstep(a,-a,max(q.x,q.y)-.47*min(1.,z*1.5+.12)); col=mix(col,uZC*(.55+.45*z)+col*.35,sq*z*.62); col+=uZC*rim*z*.75; }
    vec2 rp=k.ba; if(rp.x+rp.y>.004){ float z=max(rp.x,rp.y), sq=smoothstep(a,-a,max(q.x,q.y)-.49*min(1.,z*1.35)); vec3 tc=rp.x>=rp.y?vec3(.16,.50,1.):vec3(1.,.20,.10); col=mix(col,tc*1.05+vec3(.22)*z*z,sq*z*.74); }
  }
  if(uRing.w>0.&&h<.6){ float q=length(w.xz-uRing.xy), r=uRing.z, an=atan(w.z-uRing.y,w.x-uRing.x), dash=smoothstep(.0,.10,abs(fract(an*floor(r*3.6+4.)/3.14159*.5+uT*.12)-.5)-.13); float ins=smoothstep(r,r-.06,q); col=mix(col,col*(.85+uZC*.45)+uZC*.03,ins*uRing.w*.40*smoothstep(r*.45,r,q)); col+=uZC*uRing.w*(smoothstep(uPx*2.4,uPx*1.2,abs(q-r))*(.35+.65*dash)*1.0+exp(-abs(q-r)*5.)*.12); }
  col=mix(col,vec3(.75,.85,1.)*(.10+col*1.6),uFlash); col*=uDark; vec2 v=vS/vec2(11.,23.5); col*=1.-.30*smoothstep(.72,1.25,length(v));
  gl_FragColor=vec4(mix(col*12.92,1.055*pow(max(col,vec3(1e-5)),vec3(.41666))-.055,step(.0031308,col)),1.);
  float zc=t*D; gl_FragDepth=clamp(.5+.5*(${((Sn+ji)/(Sn-ji)).toFixed(7)}-${(2*Sn*ji/(Sn-ji)).toFixed(5)}/zc),0.,1.);
}`,rl=class{constructor(t,e,i,n=1){let{width:s,height:a}=t.c0;this.W=s,this.H=a,this.look=i,this.meta=t.meta;let o=this.pack(t.c0,t.h0);this.tC=new _e(o,s,a,ue),this.tC.colorSpace=De,this.tC.minFilter=this.tC.magFilter=ae,this.tC.generateMipmaps=!1,this.tC.needsUpdate=!0,this.mw=t.m0.width>>1,this.mh=t.m0.height,this.mask=this.packMask(t.m0),this.tM=new _e(this.mask,this.mw,this.mh,Pi),this.tM.minFilter=this.tM.magFilter=ae,this.tM.needsUpdate=!0,this.tW=new _e(new Uint8Array(e.data.buffer.slice(e.data.byteOffset,e.data.byteOffset+e.data.byteLength)),e.width,e.height,ue),this.tW.wrapS=this.tW.wrapT=As,this.tW.generateMipmaps=!0,this.tW.minFilter=si,this.tW.magFilter=ae,this.tW.needsUpdate=!0;let l=h=>new F(...h),c=this.u={tC:{value:this.tC},tM:{value:this.tM},tW:{value:this.tW},tS:{value:null},uShM:{value:new Wt},uShOn:{value:0},uT:{value:0},uWind:{value:1},uZone:{value:0},uQ:{value:1},uFlash:{value:0},uDark:{value:1},tG:{value:null},uGrid:{value:0},uPx:{value:.03},uDeep:{value:l(i.deep)},uScat:{value:l(i.scat)},uSky:{value:l(i.sky)},uSunC:{value:l(i.sun)},uView:{value:new Bt(0,0,ls,Ji)},uL:{value:[0,0,0,0].map(()=>new Bt)},uLC:{value:[0,0,0,0].map(()=>new F)},uRing:{value:new Bt},uZC:{value:new F(1,1,1)}};this.mesh=new le(new be().setAttribute("position",new Zt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),new Ae({vertexShader:tx,fragmentShader:ex,uniforms:c,depthFunc:Es,depthWrite:!0,toneMapped:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-100,this.states=[0,0,0,0,0,0],this.patch={},this.ready={}}pack(t,e,i=0,n=0,s=t.width,a=t.height){let o=new Uint8Array(s*a*4),l=t.data,c=e.data,h=t.width,u=t.height;for(let d=0;d<a;d++){let p=((u-1-(n+d))*h+i)*4,_=d*s*4;for(let x=0;x<s;x++,p+=4,_+=4)o[_]=l[p],o[_+1]=l[p+1],o[_+2]=l[p+2],o[_+3]=c[p]}return o}packMask(t,e=0,i=0,n=t.width>>1,s=t.height){let a=new Uint8Array(n*s*2),o=t.width,l=o>>1,c=t.data;for(let h=0;h<s;h++){let u=(t.height-1-i-h)*o;for(let d=0;d<n;d++){let f=(h*n+d)*2;a[f]=c[(u+e+d)*4],a[f+1]=c[(u+l+e+d)*4]}}return a}addState(t,e){this.meta.boxes.forEach((i,n)=>{let s=Math.round(i[0]*this.W),a=Math.round(i[2]*this.H),o=Math.min(this.W-s,Math.round((i[1]-i[0])*this.W)),l=Math.min(this.H-a,Math.round((i[3]-i[2])*this.H)),c=s>>1,h=a>>1,u=o>>1,d=l>>1,f=(this.meta.from||[])[n],p=f?Math.round(f[0]*this.W):s,_=f?Math.round(f[1]*this.H):a;this.patch[t+"_"+n]={x:s,y:a,w:o,h:l,c:this.soft(this.pack(e.c,e.h,p,_,o,l),this.tC.image.data,o,l,4,s,a,this.W,30),mx:c,my:h,mw:u,mh:d,m:this.soft(this.packMask(e.m,p>>1,_>>1,u,d),this.mask,u,d,2,c,h,this.mw,15)}})}soft(t,e,i,n,s,a,o,l,c){for(let h=0;h<n;h++)for(let u=0;u<i;u++){let d=Math.min(u,h,i-1-u,n-1-h);if(d>=c){u=Math.max(u,i-1-c);continue}let f=d/c;f=f*f*(3-2*f);let p=(h*i+u)*s,_=((o+h)*l+a+u)*s;for(let x=0;x<s;x++)t[p+x]=e[_+x]+(t[p+x]-e[_+x])*f+.5}return t}*blend(t,e,i,n,s,a,o,l,c){let h=new Uint8Array(o*l*n),u=[];t.forEach((d,f)=>{let p=d&&this.patch[d+"_"+f];p&&u.push(c==="c"?[p.c,p.x,p.y,p.w,p.h]:[p.m,p.mx,p.my,p.mw,p.mh])});for(let d=0;d<l;d++){(d&3)===3&&(yield);for(let f=0;f<o;f++){let p=((a+d)*i+s+f)*n,_=(d*o+f)*n,x=-1,g=e,v=p;for(let b of u){let M=s+f-b[1],T=a+d-b[2];if(M<0||T<0||M>=b[3]||T>=b[4])continue;let E=(T*b[3]+M)*n,m=b[0],w=0;for(let C=0;C<n;C++)w+=Math.abs(m[E+C]-e[p+C]);w>x&&(x=w,g=m,v=E)}for(let b=0;b<n;b++)h[_+b]=g[v+b]}}return h}*piece(t,e){let i=this.patch[e+"_"+t],n=this.states.slice();n[t]=e;let s=t+":"+n.join("");if(!i||this.ready[s])return this.ready[s];let a=yield*this.blend(n,this.tC.image.data,this.W,4,i.x,i.y,i.w,i.h,"c"),o=yield*this.blend(n,this.mask,this.mw,2,i.mx,i.my,i.mw,i.mh,"m");return this.ready[s]={c:a,m:o}}prep(t){let e=performance.now()+t;do{if(!this.job){let i=this.states.join("");if(this.done===i)return!1;if(this.for!==i){this.for=i,this.ready={},this.todo=[];for(let s of[1,2])for(let a=0;a<6;a++)this.states[a]+s<=2&&this.patch[this.states[a]+s+"_"+a]&&this.todo.push([a,this.states[a]+s])}let n=this.todo.shift();if(!n)return this.done=i,!1;this.job=this.piece(...n)}this.job.next().done&&(this.job=null)}while(performance.now()<e);return!0}setTower(t,e,i){let n=this.patch[i+"_"+e];if(!n||this.states[e]===i)return!1;let s=this.piece(e,i),a=s.next();for(;!a.done;)a=s.next();let o=a.value;this.states[e]=i,this.job=null;let l=(c,h,u,d,f,p,_,x)=>{let g=new _e(c,h,u,d);x&&(g.colorSpace=De),g.needsUpdate=!0,t.copyTextureToTexture(g,f,null,new Gt(p,_)),g.dispose()};return l(o.c,n.w,n.h,ue,this.tC,n.x,n.y,!0),l(o.m,n.mw,n.mh,Pi,this.tM,n.mx,n.my),!0}sunAt(t,e){let[i,n]=ra(t,0,e),s=Math.min(this.mw-1,Math.max(0,(i/ls+1)/2*this.mw|0)),a=Math.min(this.mh-1,Math.max(0,(n/Ji+1)/2*this.mh|0)),o=this.mask[(a*this.mw+s)*2]/255;return Math.min(1,Math.max(.12,1.5-o*1.45))}dispose(){this.tC.dispose(),this.tM.dispose(),this.tW.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};var sh={walk:{n:24,t:1.267,e:{hips:[6,0,-2,6,0,2,6,0,4,5,-1,5,4,-1,4,4,0,3,3,2,2,4,3,2,5,4,2,5,5,2,6,6,3,6,7,3,6,0,2,6,0,-2,6,0,-4,5,1,-5,4,1,-4,4,0,-3,3,-2,-2,4,-3,-2,5,-4,-2,5,-5,-2,6,-6,-3,6,-7,-3],chest:[1,5,-1,0,5,-4,-1,5,-6,-1,5,-6,0,4,-5,0,3,-3,0,2,-2,0,2,-2,0,2,-1,0,2,-2,0,1,-2,0,1,-2,1,-5,1,0,-5,4,-1,-5,6,-1,-5,6,0,-4,5,0,-3,3,0,-2,2,0,-2,2,0,-2,1,0,-2,2,0,-1,2,0,-1,2],neck:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],legR:[9,-10,3,5,-10,-3,-3,-8,-8,-12,-3,-9,-19,-1,-9,-25,0,-9,-30,-1,-9,-33,-2,-9,-34,-4,-10,-34,-8,-10,-31,-12,-10,-31,-11,-9,-30,-7,1,-28,-6,5,-25,-7,7,-20,-8,8,-15,-7,8,-9,-7,7,-5,-7,6,-2,-7,6,0,-6,5,3,-6,5,6,-7,5,8,-7,3],shinR:[22,0,0,36,0,0,55,0,0,69,0,0,76,0,0,77,0,0,72,0,0,59,0,0,41,0,0,22,0,0,6,0,0,6,0,0,14,0,0,20,0,0,23,0,0,22,0,0,19,0,0,17,0,0,14,0,0,13,0,0,13,0,0,12,0,0,13,0,0,15,0,0],footR:[-16,8,-11,-10,11,-9,-1,12,-3,14,12,1,17,9,0,10,7,-4,1,4,-7,-3,1,-7,0,-1,-7,1,1,-5,1,5,-3,0,3,0,-1,4,1,-1,2,-1,-5,2,-4,-8,2,-5,-10,3,-5,-11,4,-5,-13,6,-5,-14,8,-4,-16,8,-4,-16,9,-3,-17,11,-2,-17,12,-2],armR:[-9,18,-21,-7,17,-18,-5,13,-15,-3,10,-13,0,8,-12,3,5,-12,7,-1,-12,10,-6,-11,12,-10,-11,14,-14,-10,16,-18,-10,16,-19,-10,15,10,-9,15,10,-9,12,13,-11,8,15,-11,5,17,-12,2,20,-14,-2,24,-17,-5,28,-19,-9,29,-20,-11,29,-20,-12,30,-21,-12,31,-20],foreR:[-33,0,0,-31,0,0,-29,0,0,-25,0,0,-20,0,0,-16,0,0,-14,0,0,-11,0,0,-9,0,0,-8,0,0,-9,0,0,-9,0,0,-10,0,0,-10,0,0,-10,0,0,-12,0,0,-15,0,0,-20,0,0,-24,0,0,-27,0,0,-30,0,0,-31,0,0,-33,0,0,-34,0,0],legL:[-30,7,-1,-28,6,-5,-25,7,-7,-20,8,-8,-15,7,-8,-9,7,-7,-5,7,-6,-2,7,-6,0,6,-5,3,6,-5,6,7,-5,8,7,-3,9,10,-3,5,10,3,-3,8,8,-12,3,9,-19,1,9,-25,0,9,-30,1,9,-33,2,9,-34,4,10,-34,8,10,-31,12,10,-31,11,9],shinL:[14,0,0,20,0,0,23,0,0,22,0,0,19,0,0,17,0,0,14,0,0,13,0,0,13,0,0,12,0,0,13,0,0,15,0,0,22,0,0,36,0,0,55,0,0,69,0,0,76,0,0,77,0,0,72,0,0,59,0,0,41,0,0,22,0,0,6,0,0,6,0,0],footL:[-1,-4,-1,-1,-2,1,-5,-2,4,-8,-2,5,-10,-3,5,-11,-4,5,-13,-6,5,-14,-8,4,-16,-8,4,-16,-9,3,-17,-11,2,-17,-12,2,-16,-8,11,-10,-11,9,-1,-12,3,14,-12,-1,17,-9,0,10,-7,4,1,-4,7,-3,-1,7,0,1,7,1,-1,5,1,-5,3,0,-3,0],armL:[15,-10,9,15,-10,9,12,-13,11,8,-15,11,5,-17,12,2,-20,14,-2,-24,17,-5,-28,19,-9,-29,20,-11,-29,20,-12,-30,21,-12,-31,20,-9,-18,21,-7,-17,18,-5,-13,15,-3,-10,13,0,-8,12,3,-5,12,7,1,12,10,6,11,12,10,11,14,14,10,16,18,10,16,19,10],foreL:[-10,0,0,-10,0,0,-10,0,0,-12,0,0,-15,0,0,-20,0,0,-24,0,0,-27,0,0,-30,0,0,-31,0,0,-33,0,0,-34,0,0,-33,0,0,-31,0,0,-29,0,0,-25,0,0,-20,0,0,-16,0,0,-14,0,0,-11,0,0,-9,0,0,-8,0,0,-9,0,0,-9,0,0]},lift:[15,4,0,0,3,6,9,13,18,24,34,44,15,4,0,0,3,6,9,13,18,24,34,44],side:[0,8,14,17,18,17,17,15,13,11,6,-1,0,-8,-14,-17,-18,-17,-17,-15,-13,-11,-6,1],hy:[848,848,851,859,867,872,874,873,871,866,861,856,848,848,851,859,867,872,874,873,871,866,861,856]},run:{n:24,t:.8,e:{hips:[30,2,-1,26,2,-1,23,1,-2,20,2,-3,18,3,-2,22,0,7,23,6,8,25,8,7,28,7,6,31,5,4,32,0,2,32,-2,2,30,-2,1,26,-2,1,23,-1,2,20,-2,3,18,-3,2,22,0,-7,23,-6,-8,25,-8,-7,28,-7,-6,31,-5,-4,32,0,-2,32,2,-2],chest:[3,3,-6,4,4,-5,6,4,-4,6,4,-4,6,3,-5,5,2,-10,6,0,-10,6,-1,-9,6,-1,-6,3,-1,-1,2,-2,3,2,-3,5,3,-3,6,4,-4,5,6,-4,4,6,-4,4,6,-3,5,5,-2,10,6,0,10,6,1,9,6,1,6,3,1,1,2,2,-3,2,3,-5],neck:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],legR:[6,-10,-2,9,-10,-4,11,-1,-3,11,2,-3,9,1,-4,-10,-6,-9,-26,-6,-14,-44,-2,-15,-61,4,-12,-73,7,-7,-78,8,-2,-78,5,0,-74,2,0,-65,-2,-1,-57,-9,-2,-51,-11,-1,-44,-9,1,-55,-2,7,-53,0,12,-48,3,13,-39,3,10,-26,3,6,-12,-1,2,0,2,0],shinR:[5,0,0,24,0,0,43,0,0,62,0,0,80,0,0,81,0,0,98,0,0,105,0,0,101,0,0,88,0,0,70,0,0,51,0,0,34,0,0,20,0,0,14,0,0,17,0,0,22,0,0,47,0,0,53,0,0,53,0,0,45,0,0,29,0,0,13,0,0,1,0,0],footR:[23,3,17,22,1,8,22,2,12,22,3,20,15,0,19,6,-3,18,2,-5,20,-3,-7,19,-8,-9,21,-11,-12,22,-14,-10,18,-14,-7,13,-14,-8,14,-13,-9,16,-12,-9,18,-13,-9,16,-15,-9,15,-22,0,0,-31,1,-1,-38,1,-1,-40,3,-2,-34,3,-3,-15,6,-10,9,0,4],armR:[-39,28,-42,-29,29,-41,-18,29,-37,-8,29,-33,1,28,-28,4,21,-35,16,23,-34,31,30,-38,48,29,-42,57,19,-42,62,8,-41,63,-2,-39,62,-10,-36,61,-15,-33,58,-15,-30,53,-13,-30,46,-10,-31,19,11,-31,2,20,-30,-17,30,-29,-34,35,-27,-44,33,-28,-46,28,-34,-45,26,-40],foreR:[-105,0,0,-102,0,0,-96,0,0,-87,0,0,-76,0,0,-79,0,0,-61,0,0,-43,0,0,-46,0,0,-53,0,0,-58,0,0,-62,0,0,-66,0,0,-70,0,0,-73,0,0,-75,0,0,-75,0,0,-78,0,0,-79,0,0,-83,0,0,-89,0,0,-97,0,0,-104,0,0,-107,0,0],legL:[-74,-2,0,-65,2,1,-57,9,2,-51,11,1,-44,9,-1,-55,2,-7,-53,0,-12,-48,-3,-13,-39,-3,-10,-26,-3,-6,-12,1,-2,0,-2,0,6,10,2,9,10,4,11,1,3,11,-2,3,9,-1,4,-10,6,9,-26,6,14,-44,2,15,-61,-4,12,-73,-7,7,-78,-8,2,-78,-5,0],shinL:[34,0,0,20,0,0,14,0,0,17,0,0,22,0,0,47,0,0,53,0,0,53,0,0,45,0,0,29,0,0,13,0,0,1,0,0,5,0,0,24,0,0,43,0,0,62,0,0,80,0,0,81,0,0,98,0,0,105,0,0,101,0,0,88,0,0,70,0,0,51,0,0],footL:[-14,8,-14,-13,9,-16,-12,9,-18,-13,9,-16,-15,9,-15,-22,0,0,-31,-1,1,-38,-1,1,-40,-3,2,-34,-3,3,-15,-6,10,9,0,-4,23,-3,-17,22,-1,-8,22,-2,-12,22,-3,-20,15,0,-19,6,3,-18,2,5,-20,-3,7,-19,-8,9,-21,-11,12,-22,-14,10,-18,-14,7,-13],armL:[62,10,36,61,15,33,58,15,30,53,13,30,46,10,31,19,-11,31,2,-20,30,-17,-30,29,-34,-35,27,-44,-33,28,-46,-28,34,-45,-26,40,-39,-28,42,-29,-29,41,-18,-29,37,-8,-29,33,1,-28,28,4,-21,35,16,-23,34,31,-30,38,48,-29,42,57,-19,42,62,-8,41,63,2,39],foreL:[-66,0,0,-70,0,0,-73,0,0,-75,0,0,-75,0,0,-78,0,0,-79,0,0,-83,0,0,-89,0,0,-97,0,0,-104,0,0,-107,0,0,-105,0,0,-102,0,0,-96,0,0,-87,0,0,-76,0,0,-79,0,0,-61,0,0,-43,0,0,-46,0,0,-53,0,0,-58,0,0,-62,0,0]},lift:[182,181,159,72,0,3,3,2,9,31,94,166,182,181,159,72,0,3,3,2,9,31,94,166],side:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],hy:[884,890,888,844,801,781,769,769,785,812,843,868,884,890,888,844,801,781,769,769,785,812,843,868]},dance:{n:72,t:2.533,e:{hips:[18,0,14,18,0,14,17,-1,12,15,0,9,12,2,5,10,4,2,9,6,0,8,7,-1,7,9,-1,7,11,-2,8,13,-2,9,16,-2,12,17,-2,14,17,-2,13,17,-2,12,18,-4,11,18,-4,8,17,-1,6,16,1,4,15,0,2,15,-1,1,16,0,1,18,2,1,20,2,2,23,3,1,25,4,1,27,5,1,29,7,1,31,8,2,33,8,2,35,8,2,37,7,5,39,5,8,40,2,9,41,0,10,43,-2,10,44,-5,11,44,-7,11,44,-9,10,43,-9,7,40,-7,5,36,-4,4,33,-2,3,31,0,2,29,0,2,27,0,3,25,-1,4,24,-2,5,23,-4,8,22,-5,10,22,-5,10,23,-3,9,23,-1,8,21,1,7,21,1,5,20,2,3,19,3,2,18,2,3,16,0,4,15,1,5,14,2,5,12,2,6,11,3,7,8,3,8,6,2,8,4,1,8,2,1,9,2,3,11,2,6,11,2,9,12,2,12,12,2,14],chest:[-1,1,-3,-1,1,-4,0,1,-5,1,0,-4,2,0,-4,3,0,-3,4,0,-3,4,0,-3,4,0,-3,4,0,-3,4,0,-2,3,0,-1,2,0,-1,1,-1,-1,1,-1,-1,1,-1,-1,2,-1,-1,2,-1,-3,3,-1,-3,4,0,-3,5,0,-4,6,0,-3,6,0,-2,5,0,-1,5,0,0,4,0,1,4,-1,2,3,-1,3,2,-1,3,1,-1,4,1,-1,5,1,-1,5,0,-2,6,0,-2,7,0,-3,7,0,-3,8,1,-2,8,1,-2,8,2,-2,8,3,-1,7,4,-1,5,5,-1,2,6,-1,1,6,-1,0,6,-1,-1,6,-1,-1,6,-1,-1,5,-1,-1,5,0,-2,3,0,-2,2,0,0,2,0,2,3,0,3,3,0,3,3,0,3,4,0,2,5,0,1,5,0,0,5,0,-2,5,0,-2,4,0,-3,2,0,-3,1,0,-3,1,0,-3,0,1,-4,0,1,-3,0,1,-3,-1,1,-3,-1,1,-2,-1,1,-2,-1,1,-2,0,0,-3],neck:[21,7,-11,24,6,-10,28,5,-10,31,5,-11,32,3,-11,33,2,-10,32,1,-8,30,-1,-7,27,-2,-5,24,-3,-2,22,-4,-1,20,-5,0,19,-6,1,17,-8,3,15,-9,4,15,-9,4,16,-10,2,18,-10,2,20,-9,3,21,-8,3,22,-8,3,23,-8,5,24,-7,8,23,-7,10,23,-7,13,21,-7,15,20,-7,17,18,-8,18,16,-9,18,15,-9,18,14,-10,18,13,-11,17,12,-11,17,10,-11,17,9,-11,17,8,-11,17,9,-10,17,12,-10,19,15,-9,20,19,-9,21,21,-8,22,22,-7,23,22,-6,21,22,-6,19,21,-6,18,19,-6,16,17,-5,14,15,-5,13,14,-4,12,13,-3,12,11,-2,10,9,0,6,9,1,4,10,2,3,13,3,2,15,3,3,16,3,3,17,3,3,18,3,1,17,3,-1,16,3,-2,15,4,-4,13,5,-6,13,6,-8,12,7,-10,12,9,-12,13,10,-13,13,10,-14,13,9,-12,13,9,-12,13,8,-12,15,8,-12],legR:[8,-7,13,6,-10,13,4,-15,10,-1,-20,6,-7,-22,0,-15,-23,-8,-22,-21,-18,-28,-18,-28,-31,-13,-35,-32,-11,-39,-31,-11,-39,-29,-13,-37,-24,-12,-34,-19,-6,-32,-16,-3,-31,-21,-9,-28,-22,-9,-27,-20,-9,-28,-21,-12,-27,-23,-9,-25,-25,-7,-24,-27,-7,-21,-29,-10,-19,-30,-12,-15,-29,-12,-11,-28,-13,-6,-27,-15,-3,-26,-16,1,-24,-17,4,-23,-18,7,-22,-19,11,-21,-20,13,-22,-22,16,-25,-24,17,-28,-26,17,-30,-26,17,-32,-25,19,-32,-25,19,-32,-26,18,-32,-24,16,-32,-20,12,-33,-17,7,-33,-15,3,-33,-13,-1,-31,-12,-5,-28,-12,-9,-25,-13,-13,-20,-14,-17,-14,-16,-19,-9,-13,-19,-7,-10,-21,-9,-16,-23,-10,-19,-27,-11,-19,-31,-9,-14,-31,-6,-9,-28,-5,-6,-24,-6,-5,-20,-10,-7,-16,-11,-14,-11,-10,-21,-7,-7,-26,-2,-2,-31,4,2,-31,9,4,-25,11,4,-17,12,4,-11,11,7,-11,10,8,-9,11,9,-6,13,8,-5,14,7,-10,15],shinR:[10,0,0,13,0,0,21,0,0,35,0,0,54,0,0,71,0,0,83,0,0,89,0,0,88,0,0,79,0,0,64,0,0,44,0,0,23,0,0,9,0,0,1,0,0,1,0,0,7,0,0,15,0,0,24,0,0,35,0,0,44,0,0,51,0,0,55,0,0,57,0,0,58,0,0,57,0,0,56,0,0,55,0,0,53,0,0,52,0,0,50,0,0,49,0,0,49,0,0,51,0,0,55,0,0,58,0,0,62,0,0,63,0,0,64,0,0,64,0,0,65,0,0,66,0,0,66,0,0,66,0,0,63,0,0,58,0,0,49,0,0,34,0,0,16,0,0,-1,0,0,-2,0,0,7,0,0,16,0,0,27,0,0,39,0,0,51,0,0,63,0,0,73,0,0,79,0,0,79,0,0,75,0,0,69,0,0,60,0,0,50,0,0,39,0,0,31,0,0,30,0,0,25,0,0,19,0,0,14,0,0,14,0,0,16,0,0],footR:[-3,15,16,-3,18,21,-3,25,36,-4,30,44,-10,25,43,-15,20,39,-19,16,35,-23,13,28,-23,9,21,-20,7,14,-13,5,9,2,5,9,17,6,12,23,5,15,26,1,22,30,6,24,33,13,17,13,13,19,-5,12,19,-16,9,17,-22,10,17,-26,10,15,-28,10,14,-30,9,14,-31,7,14,-32,5,12,-32,3,11,-32,1,10,-32,0,9,-32,-1,8,-32,-1,9,-32,0,10,-32,1,13,-32,2,17,-32,4,20,-31,6,23,-30,7,22,-30,10,16,-31,11,9,-31,11,6,-31,10,5,-32,8,4,-33,7,6,-33,6,7,-32,8,10,-30,10,12,-25,13,15,-16,16,17,0,19,17,20,14,25,22,0,31,19,3,17,15,6,11,10,5,10,5,3,8,4,2,8,7,5,8,12,8,9,20,13,14,29,22,19,34,29,22,33,32,29,31,31,35,32,30,40,29,29,35,25,24,35,16,24,29,11,26,23,8,30,17,7,28,11,6,25,7,7,27,6],armR:[-139,75,94,-158,76,111,-168,79,122,-198,84,156,-295,83,258,-327,71,297,-332,55,307,-332,38,311,-330,22,310,-328,9,306,-325,2,304,-322,-2,304,-319,-4,307,-316,-5,309,-313,-4,311,-310,-2,312,-308,1,314,-306,0,319,-306,-1,324,-308,0,327,-312,0,328,-315,-2,329,-318,-4,330,-321,-7,332,-325,-9,334,-328,-9,335,-330,-9,338,-331,-8,340,-332,-8,342,-331,-6,344,-331,-5,345,-331,-4,347,-331,0,347,-333,5,347,-336,11,346,-339,14,344,-341,14,342,-340,8,340,-339,0,338,-338,-9,335,-337,-17,332,-338,-26,328,-344,-34,321,-356,-40,308,-374,-40,290,-390,-34,274,-399,-25,264,-401,-15,258,-399,-6,254,-392,1,248,-377,3,239,-359,-2,230,-362,1,227,-377,12,229,-395,23,237,-413,24,253,-422,16,266,-426,6,277,-425,-4,292,-420,-15,308,-410,-24,323,-400,-27,338,-390,-25,350,-385,-16,355,-385,5,353,-390,39,350,-362,79,315,-216,80,166,-206,81,161,-151,87,113,-120,86,84,-156,85,119],foreR:[-48,0,0,-63,0,0,-76,0,0,-86,0,0,-91,0,0,-93,0,0,-92,0,0,-92,0,0,-94,0,0,-93,0,0,-89,0,0,-82,0,0,-75,0,0,-69,0,0,-63,0,0,-57,0,0,-52,0,0,-48,0,0,-43,0,0,-37,0,0,-33,0,0,-32,0,0,-34,0,0,-35,0,0,-37,0,0,-38,0,0,-39,0,0,-40,0,0,-41,0,0,-41,0,0,-40,0,0,-38,0,0,-35,0,0,-32,0,0,-29,0,0,-30,0,0,-35,0,0,-45,0,0,-58,0,0,-72,0,0,-85,0,0,-96,0,0,-105,0,0,-109,0,0,-110,0,0,-108,0,0,-101,0,0,-91,0,0,-78,0,0,-61,0,0,-38,0,0,-18,0,0,-11,0,0,-16,0,0,-28,0,0,-48,0,0,-69,0,0,-86,0,0,-100,0,0,-109,0,0,-113,0,0,-110,0,0,-104,0,0,-93,0,0,-74,0,0,-53,0,0,-40,0,0,-41,0,0,-47,0,0,-50,0,0,-52,0,0,-55,0,0],legL:[-35,16,-16,-36,17,-14,-36,17,-13,-36,16,-10,-36,15,-6,-35,15,-2,-34,15,2,-32,14,5,-29,14,9,-25,13,12,-19,13,16,-12,12,19,-7,9,21,-9,12,24,-13,20,26,-14,25,29,-11,25,29,-6,23,26,-4,20,24,-4,19,21,-4,22,18,-6,23,16,-9,25,13,-8,28,9,-6,32,6,-2,35,2,2,37,-2,7,37,-6,11,36,-9,13,33,-11,14,27,-11,16,22,-11,17,19,-10,17,18,-10,17,16,-10,17,15,-10,16,15,-10,15,16,-11,14,19,-12,11,25,-11,5,30,-8,-4,32,-3,-14,31,6,-23,28,15,-27,23,23,-29,20,29,-29,17,33,-28,20,35,-27,23,35,-27,24,35,-24,22,33,-17,12,30,-10,2,27,-11,3,24,-16,15,23,-18,13,20,-21,9,17,-22,12,16,-23,13,13,-25,12,9,-25,11,6,-26,10,2,-26,10,-1,-26,10,-4,-25,12,-8,-24,14,-10,-24,17,-12,-24,18,-13,-27,18,-13,-28,16,-14,-30,16,-14,-30,18,-13],shinL:[55,0,0,56,0,0,57,0,0,59,0,0,61,0,0,62,0,0,62,0,0,59,0,0,54,0,0,45,0,0,31,0,0,13,0,0,-3,0,0,-4,0,0,2,0,0,8,0,0,14,0,0,21,0,0,33,0,0,47,0,0,60,0,0,72,0,0,79,0,0,81,0,0,79,0,0,74,0,0,67,0,0,59,0,0,49,0,0,39,0,0,33,0,0,26,0,0,18,0,0,12,0,0,9,0,0,8,0,0,8,0,0,10,0,0,14,0,0,24,0,0,41,0,0,60,0,0,77,0,0,88,0,0,91,0,0,89,0,0,82,0,0,72,0,0,60,0,0,46,0,0,31,0,0,17,0,0,8,0,0,9,0,0,16,0,0,26,0,0,37,0,0,42,0,0,44,0,0,45,0,0,46,0,0,47,0,0,47,0,0,46,0,0,45,0,0,44,0,0,44,0,0,46,0,0,48,0,0,50,0,0,52,0,0,53,0,0],footL:[-30,-6,-6,-31,-8,-7,-31,-7,-7,-31,-4,-6,-32,-2,-7,-32,-1,-8,-32,-1,-10,-32,-1,-12,-30,-2,-14,-24,-2,-18,-14,-3,-20,4,-2,-22,25,3,-29,24,12,-28,16,12,-13,9,13,-11,4,8,-10,-2,2,-13,-7,1,-15,-10,4,-15,-10,4,-13,-8,0,-17,-5,-9,-25,-4,-17,-32,-5,-23,-39,-5,-24,-43,-5,-20,-40,-6,-15,-40,-6,-12,-35,-5,-7,-30,-9,-5,-20,-9,-4,-8,-10,-6,4,-12,-5,14,-14,-3,19,-16,0,21,-19,2,23,-20,3,24,-20,1,23,-18,-5,16,-14,-14,-2,-8,-18,-21,-10,-16,-17,-12,-14,-15,-14,-11,-12,-15,-12,-13,-11,-30,-19,-10,-18,-19,-14,2,-7,-16,11,5,-5,9,-1,7,2,-4,17,2,-10,14,4,-21,-2,-7,-18,-13,-3,-17,-19,-1,-16,-22,-3,-14,-24,-2,-13,-25,-1,-12,-26,0,-10,-26,2,-9,-26,2,-9,-27,3,-9,-27,4,-9,-28,4,-10,-29,2,-11,-30,-1,-12,-31,-2,-12,-32,-3,-12,-32,-5,-12,-32,-8,-13],armL:[15,22,6,15,24,5,17,25,5,18,24,5,21,22,6,22,20,12,23,18,23,19,22,40,5,26,66,-11,23,91,-20,16,106,-22,9,115,-21,1,122,-18,-7,128,-16,-13,133,-25,-22,134,-42,-33,128,-49,-38,123,-45,-36,124,-47,-29,121,-54,-20,115,-57,-11,108,-58,-2,99,-53,7,87,-41,13,70,-30,12,51,-22,6,34,-19,1,21,-19,-5,12,-19,-14,7,-22,-27,4,-28,-45,0,-46,-68,-14,-95,-79,-62,-115,-77,-83,-108,-75,-79,-97,-74,-68,-92,-75,-63,-80,-77,-51,-52,-76,-23,-25,-69,2,-9,-60,17,0,-48,25,6,-36,30,11,-28,34,16,-20,37,21,-14,38,26,-10,38,29,-7,36,32,-7,35,34,-11,35,35,-12,34,33,-12,32,31,-9,29,30,-5,26,31,-1,22,30,1,19,29,2,17,30,4,14,30,4,13,29,5,12,28,6,10,29,7,9,31,10,7,33,13,5,35,15,3,34,16,1,30,14,2,23,9,5,16,5,7,11,3,9,7,4,11],foreL:[-27,0,0,-36,0,0,-48,0,0,-61,0,0,-75,0,0,-89,0,0,-103,0,0,-114,0,0,-118,0,0,-114,0,0,-103,0,0,-87,0,0,-67,0,0,-41,0,0,-16,0,0,-2,0,0,-2,0,0,-6,0,0,-15,0,0,-35,0,0,-59,0,0,-82,0,0,-102,0,0,-119,0,0,-129,0,0,-131,0,0,-125,0,0,-116,0,0,-104,0,0,-90,0,0,-75,0,0,-58,0,0,-44,0,0,-35,0,0,-29,0,0,-22,0,0,-17,0,0,-15,0,0,-16,0,0,-19,0,0,-23,0,0,-26,0,0,-27,0,0,-27,0,0,-26,0,0,-25,0,0,-25,0,0,-24,0,0,-22,0,0,-20,0,0,-19,0,0,-19,0,0,-19,0,0,-19,0,0,-21,0,0,-24,0,0,-24,0,0,-26,0,0,-31,0,0,-34,0,0,-38,0,0,-41,0,0,-46,0,0,-50,0,0,-53,0,0,-54,0,0,-51,0,0,-43,0,0,-32,0,0,-22,0,0,-19,0,0,-22,0,0]},lift:[0,0,0,0,1,4,5,3,0,0,0,12,43,63,73,72,64,32,11,9,17,24,25,25,24,23,21,18,16,13,10,8,6,8,12,14,4,0,7,13,13,13,15,18,17,14,8,5,13,40,59,67,59,37,14,6,15,16,16,16,16,14,13,10,6,3,2,2,2,2,0,0],side:[429,418,406,396,385,375,362,346,322,290,249,201,148,95,42,-12,-62,-110,-155,-195,-230,-262,-291,-314,-336,-355,-372,-386,-401,-415,-431,-445,-460,-473,-480,-482,-479,-470,-452,-429,-405,-382,-362,-339,-310,-275,-233,-184,-132,-82,-29,27,84,141,194,235,267,293,313,329,344,357,370,384,399,414,428,438,442,442,436,429],hy:[784,778,774,773,771,770,772,778,793,818,852,890,921,939,947,944,931,904,877,856,840,825,814,808,804,804,805,807,811,814,816,816,813,806,797,787,777,768,763,763,765,764,765,768,777,794,819,853,890,920,936,940,933,916,891,870,856,846,840,836,833,831,829,828,828,827,823,817,810,804,792,784]},flip:{n:40,t:1.75,e:{hips:[2,0,3,3,1,3,4,1,3,5,2,3,8,2,3,11,2,3,16,2,3,21,2,3,25,2,3,26,2,2,21,3,1,7,5,0,-2,5,0,-13,4,-1,-25,2,0,-42,0,0,-54,-3,-1,-63,-5,-1,-76,-4,0,-96,-5,1,-117,-3,0,-140,2,-2,-164,2,0,-186,4,1,-208,6,2,-231,5,1,-251,6,1,-273,8,2,-295,10,2,-303,11,1,-308,14,1,-316,14,2,-330,12,3,-336,8,3,-342,5,3,-347,4,3,-348,6,3,-350,6,3,-353,4,3,-358,0,3],chest:[-1,0,0,0,0,0,1,0,0,3,0,0,5,0,0,8,0,0,10,0,1,11,0,2,10,0,2,8,0,2,7,0,2,8,0,1,5,0,1,3,1,0,2,2,-1,1,1,-2,2,2,-2,4,2,-2,8,1,-2,13,2,-2,15,2,-2,14,1,0,11,0,-1,8,3,-6,7,6,-8,9,10,-3,6,6,-3,6,3,-2,7,-1,0,8,-1,0,8,-1,1,8,-1,1,10,1,1,7,1,0,5,1,0,2,1,-1,2,0,-1,2,0,-1,1,0,-1,-1,0,0],neck:[16,-1,0,17,-1,1,17,-1,1,16,-1,1,17,-1,2,18,-1,2,14,-1,1,7,-1,1,1,-1,1,-3,-2,0,-4,-2,0,0,-1,0,-4,-1,0,-6,-2,0,-2,-4,1,21,-4,1,27,-3,1,25,-3,2,23,-3,3,13,-4,3,4,-5,3,-2,-6,3,-5,-5,2,-5,-8,2,-3,-12,1,2,-13,0,9,-10,1,14,-6,1,17,-3,1,20,-3,2,20,-3,2,20,-3,2,23,-4,2,22,-4,3,21,-5,3,20,-6,4,20,-9,4,19,-12,5,18,-10,4,16,-1,3],legR:[4,0,-3,2,0,-4,-2,-1,-4,-8,-1,-5,-18,0,-5,-32,0,-6,-47,0,-7,-62,0,-7,-74,-1,-7,-83,-1,-6,-85,-2,-5,-73,-3,-2,-65,-5,-3,-51,-7,-4,-27,-10,-7,1,-13,-11,0,-11,-16,-18,-6,-19,-41,1,-20,-63,5,-16,-82,5,-13,-99,1,-13,-115,-2,-12,-130,-2,-13,-141,-3,-14,-145,-6,-11,-134,2,-9,-128,3,-7,-128,0,-7,-122,-2,-9,-111,0,-11,-92,1,-12,-63,-3,-12,-41,-4,-8,-22,-3,-6,-9,-2,-4,-9,-3,-3,-8,-3,-3,-4,-2,-3,4,0,-3],shinR:[1,0,0,1,0,0,1,0,0,2,0,0,9,0,0,22,0,0,35,0,0,47,0,0,58,0,0,69,0,0,80,0,0,87,0,0,89,0,0,83,0,0,68,0,0,47,0,0,57,0,0,78,0,0,88,0,0,80,0,0,70,0,0,60,0,0,50,0,0,52,0,0,65,0,0,87,0,0,66,0,0,64,0,0,81,0,0,86,0,0,75,0,0,59,0,0,42,0,0,26,0,0,13,0,0,5,0,0,5,0,0,5,0,0,5,0,0,4,0,0],footR:[-4,-12,1,8,-12,2,16,-11,3,21,-10,2,22,-6,1,22,-5,0,21,-4,0,19,-3,0,14,-4,0,4,-7,0,-5,-9,0,-8,-8,-1,-8,-7,-1,-5,-3,-1,3,1,0,20,2,-2,23,10,-4,20,19,-6,20,19,-6,20,19,-6,20,19,-6,20,19,-6,20,16,-5,16,14,-4,12,11,-4,8,8,-3,3,5,-3,-5,2,-2,-15,2,-2,-15,6,-1,-15,6,0,-15,4,0,-15,0,-1,-12,0,0,-8,0,1,-5,-1,2,-6,-1,2,-5,-7,2,-4,-11,1,-4,-12,1],armR:[-9,-14,-1,-14,-20,-12,-19,-22,-25,-20,-21,-40,-10,-22,-54,3,-35,-59,10,-53,-60,8,-73,-62,-86,-80,-148,-49,-73,-260,23,-47,-359,-18,7,-370,-62,28,-360,-90,39,-361,-98,45,-377,-68,38,-412,-53,16,-431,-45,-6,-437,-37,-9,-431,-35,5,-419,-31,19,-406,-24,31,-393,-10,39,-390,-13,33,-392,-22,25,-395,-30,22,-399,-27,23,-400,-32,24,-393,-43,23,-381,-44,18,-373,-40,15,-370,-34,11,-367,-28,4,-365,-25,4,-364,-20,5,-364,-15,8,-364,-13,17,-363,-13,21,-363,-11,12,-363,-9,-14,-361],foreR:[-14,0,0,-13,0,0,-13,0,0,-14,0,0,-17,0,0,-19,0,0,-19,0,0,-17,0,0,-14,0,0,-12,0,0,-13,0,0,-22,0,0,-34,0,0,-41,0,0,-42,0,0,-48,0,0,-55,0,0,-59,0,0,-57,0,0,-48,0,0,-38,0,0,-29,0,0,-40,0,0,-46,0,0,-50,0,0,-50,0,0,-44,0,0,-35,0,0,-25,0,0,-20,0,0,-21,0,0,-23,0,0,-21,0,0,-22,0,0,-24,0,0,-26,0,0,-31,0,0,-32,0,0,-27,0,0,-14,0,0],legL:[1,-1,-2,-2,-1,-2,-7,-1,-1,-13,-1,0,-23,3,2,-36,5,2,-50,5,2,-65,3,2,-77,2,2,-85,2,2,-85,2,1,-75,1,0,-68,1,1,-54,2,3,-30,6,8,0,10,11,1,10,13,-16,6,13,-40,-1,13,-60,0,13,-80,0,12,-97,-2,10,-107,3,8,-120,7,8,-130,8,8,-137,8,8,-129,5,4,-124,6,0,-122,9,-3,-117,10,-1,-106,11,-2,-88,11,-3,-60,10,1,-42,7,-1,-26,2,-3,-13,-2,-4,-13,-3,-3,-13,-4,-4,-9,-4,-4,1,-5,-2],shinL:[2,0,0,3,0,0,6,0,0,11,0,0,19,0,0,29,0,0,40,0,0,50,0,0,61,0,0,70,0,0,79,0,0,86,0,0,89,0,0,84,0,0,71,0,0,49,0,0,62,0,0,83,0,0,83,0,0,78,0,0,69,0,0,57,0,0,47,0,0,48,0,0,59,0,0,85,0,0,63,0,0,65,0,0,87,0,0,89,0,0,75,0,0,57,0,0,42,0,0,31,0,0,20,0,0,11,0,0,12,0,0,12,0,0,9,0,0,2,0,0],footL:[1,12,-1,9,12,-2,16,11,-3,21,10,-2,22,6,-1,22,5,0,21,4,0,19,3,0,14,4,0,4,7,0,-5,9,0,-8,8,1,-8,7,1,-5,3,1,3,-1,0,20,-2,2,23,-10,4,20,-19,6,20,-19,6,20,-19,6,20,-19,6,20,-19,6,20,-16,5,16,-14,4,12,-11,4,8,-8,3,3,-5,3,-5,-2,2,-15,-2,2,-15,-6,1,-15,-6,0,-15,-4,0,-15,0,1,-15,0,1,-11,0,0,-5,1,-2,-6,1,-2,-5,7,-2,-5,11,-2,-4,12,-3],armL:[-11,-3,6,-15,3,17,-11,1,31,2,-4,46,27,2,60,34,17,59,36,35,51,30,55,44,-78,58,135,-110,69,146,-89,64,101,-32,-5,23,-65,-35,-3,-89,-56,6,-82,-74,47,-42,-50,93,-33,-17,100,-32,9,83,-10,4,53,-20,-15,44,-25,-36,40,-19,-56,41,-6,-52,47,12,-56,61,18,-62,68,-7,-68,53,-16,-64,48,-29,-54,39,-43,-44,27,-44,-42,20,-42,-37,16,-38,-31,14,-34,-26,14,-34,-25,14,-24,-17,12,-9,-7,8,-10,-17,4,-16,-20,0,-18,-15,-1,-11,-3,6],foreL:[-9,0,0,-9,0,0,-13,0,0,-17,0,0,-24,0,0,-23,0,0,-19,0,0,-13,0,0,-11,0,0,-12,0,0,-13,0,0,-9,0,0,-31,0,0,-47,0,0,-50,0,0,-53,0,0,-57,0,0,-56,0,0,-44,0,0,-37,0,0,-34,0,0,-37,0,0,-43,0,0,-50,0,0,-53,0,0,-47,0,0,-37,0,0,-29,0,0,-24,0,0,-21,0,0,-20,0,0,-19,0,0,-14,0,0,-14,0,0,-12,0,0,-10,0,0,-14,0,0,-11,0,0,-8,0,0,-9,0,0]},lift:[4,23,39,50,49,60,68,69,59,41,25,25,35,38,39,112,328,634,999,1492,1833,1941,1507,1064,720,593,225,30,5,9,5,0,0,0,1,1,0,1,2,4],side:[-12,-13,-14,-14,-15,-14,-12,-9,-7,-7,-9,-10,-8,-4,2,8,12,15,16,13,12,12,11,10,10,10,10,10,10,10,10,11,14,7,-3,-12,-12,-12,-12,-12],hy:[887,903,917,925,918,904,877,836,783,717,655,631,625,658,735,869,976,1044,1049,1025,1028,1065,1139,1171,1155,1075,916,764,642,630,675,740,808,852,874,879,880,882,884,887]}};var ix=Math.PI/180,{sin:ch,cos:hh,sqrt:Nn,abs:Zs,min:ah,max:Xd,exp:uh,PI:oh}=Math,nx=oh*2,dh=["hips","chest","neck","legR","shinR","footR","armR","foreR","legL","shinL","footL","armL","foreL"],$s={};for(let r in sh){let t=sh[r],e=$s[r]={n:t.n,t:t.t,e:{},m:{},lift:t.lift.map(i=>i/1e3),side:t.side.map(i=>i/1e3),hy:t.hy.map(i=>(i-t.hy[0])/890)};for(let i of dh){let n=e.e[i]=Float32Array.from(t.e[i]),s=e.m[i]=[0,0,0];for(let a=0;a<n.length;a++)s[a%3]+=n[a]/t.n}}var sx=[0,0,0],lh=(r,t,e,i,n,s=sx)=>{let a=r.e[t];for(let o=0;o<3;o++)s[o]=a[e*3+o]+(a[i*3+o]-a[e*3+o])*n;return s},rx=[0,0,0],ax=[0,0,0],ox={hips:[1,1.9,2.4],chest:[1.3,2,2],legL:[1.12,1,1],legR:[1.12,1,1],armL:[1.5,.5,.5],armR:[1.5,.5,.5],foreL:[.9,1,1],foreR:[.9,1,1]},lx=[1,1,1];function qd(r,t,e,i,n,s){let o=(t/nx%1+1)%1*24,l=o|0,c=(l+1)%24,h=o-l,u=$s.walk,d=$s.run;for(let p of dh){if(p==="neck")continue;let _=lh(u,p,l,c,h,rx),x=lh(d,p,l,c,h,ax),g=ox[p]||lx,v=p[0]==="a"||p.startsWith("fore"),b=v?(p.endsWith("L")?n:s)*i:i,M=u.m[p],T=d.m[p],E=v||p==="hips"||p==="chest",m=w=>{let C=E?M[w]:0,A=E?T[w]:0;return((_[w]-C)*(1-e)+(x[w]-A)*e)*g[w]*b};p==="chest"?(r.add("spine",m(0)*.5,m(1)*.5,m(2)*.5),r.add("chest",m(0)*.5,m(1)*.5,m(2)*.5)):r.add(p,m(0),m(1),m(2))}let f=p=>p[l]+(p[c]-p[l])*h;r.lift=(f(u.lift)*(1-e)*1.6+f(d.lift)*e*1.15)*i,r.sway=f(u.side)*(1-e)*3.2*i}function Yd(r,t,e,i,n){let s=$s[t],a=ah(s.n-1.001,Xd(0,n?(1-Zs(e/s.t%2-1))*(s.n-1):e/s.t*(s.n-1))),o=a|0,l=ah(s.n-1,o+1),c=a-o;for(let h of dh){let u=lh(s,h,o,l,c);h==="chest"?(r.add("spine",u[0]*.5*i,u[1]*.5*i,u[2]*.5*i),r.add("chest",u[0]*.5*i,u[1]*.5*i,u[2]*.5*i)):r.add(h==="neck"?"head":h,u[0]*i,u[1]*i,u[2]*i)}return(s.hy[o]+(s.hy[l]-s.hy[o])*c)*i}var Zd={dance:$s.dance.t,flip:$s.flip.t},Gd={hips:[62,.85],body:[62,.8],spine:[54,.75],chest:[44,.62],neck:[36,.52],shell:[50,.6],head:[33,.46],jaw:[60,.7],armL:[40,.55],armR:[44,.6],foreL:[36,.5],foreR:[42,.55],wL:[36,.5],wR:[46,.55],handL:[34,.5],handR:[40,.5],shield:[44,.55]},ol={dt:-1,k:{}},cx=r=>{if(ol.dt!==r){ol.dt=r;for(let t in Gd){let[e,i]=Gd[t],n=e*Nn(1-i*i),s=uh(-i*e*r),a=hh(n*r),o=ch(n*r),l=i*e/n;ol.k[t]=[s*(a+l*o),s*o/n,-s*o*(n+l*l*n),s*(a-l*o)]}}},ll=class{constructor(){this.s={}}reset(){this.s={}}kick(t,e,i,n){let s=this.s[t];s&&(s[3]+=e,s[4]+=i,s[5]+=n)}step(t,e,i){cx(i);let n=ol.k[t];if(!n)return e;let s=this.s[t];if(!s)return this.s[t]=[e[0],e[1],e[2],0,0,0,e[0],e[1],e[2]],e;for(let a=0;a<3;a++){let o=e[a],l=o-s[6+a];l>200?s[a]+=360:l<-200&&(s[a]-=360),s[6+a]=o;let c=s[a]-o,h=s[3+a];e[a]=s[a]=o+c*n[0]+h*n[1],s[3+a]=c*n[2]+h*n[3]}return e}},hx=[[/^cape/,[46,6.5,6,85,1]],[/^pony/,[70,5,7,95,0]],[/^sash/,[44,5,6,100,0]],[/^ear/,[260,11,3,45,0]],[/^beard/,[80,5.5,5,80,0]],[/^cap$/,[190,9,2,24,0]]],ux={masked:[52,5,6,110,0],fox:[120,8,2.5,60,0],hounds:[190,9,2,55,0],monkeys:[105,7,1.5,65,0],croc:[230,15,0,38,0],goat:[240,10,2,50,0],snapper:[160,11,1,40,0],tortoise:[160,11,1,40,0],parrot:[120,8,1,45,0],swifts:[140,9,1,45,0]},Vd={spine:[150,6,8,40,0],chest:[120,5,8,45,0],neck:[60,4,12,60,0],head:[46,3.5,13,65,0],jaw:[60,5,8,40,0],wR:[60,4,6,60,0],wL:[60,4,6,60,0],limb:[13,2.6,15,100,0]},rh=(r,t,e,i,n,s)=>{let a=r[t],o=r[t+1],l=r[t+2],c=r[t+3],h=e[i],u=e[i+1],d=e[i+2],f=e[i+3];n[s]=c*h+a*f+o*d-l*u,n[s+1]=c*u-a*d+o*f+l*h,n[s+2]=c*d+a*u-o*h+l*f,n[s+3]=c*f-a*h-o*u-l*d},Wd=(r,t,e,i,n,s)=>{let a=r[t],o=r[t+1],l=r[t+2],c=r[t+3],h=2*(o*n-l*i),u=2*(l*e-a*n),d=2*(a*i-o*e);s[0]=e+c*h+o*d-l*u,s[1]=i+c*u+l*h-a*d,s[2]=n+c*d+a*u-o*h},Ys=new Float32Array(4),yi=new Float32Array(4),xn=new Float32Array(4),oi=new Float32Array(4),al=[0,0,0],ss=[0,0,0],cl=class{constructor(t,e){let i=t.bones,n=i.length,s=i.map(a=>a.userData.at);this.u=t,t.rig=this,this.par=i.map(a=>i.indexOf(a.parent)),this.W=t.W||(t.W=new Float32Array(n*12)),this.Q=new Float32Array(n*4),this.J=new Array(n).fill(null),this.soft=[],this.limbs=[],this.floor=0,this.wind=0,this.limp=0,this.t=Math.random()*50;for(let a=0;a<n;a++){let o=this.par[a],l=i[a].name;if(o<0)continue;let c=null,h=-1;for(let p=a+1;p<n;p++)if(this.par[p]===a&&!/^(ear|jaw|tail1$|pony1|sash1|cape1|beard|cap$|hat)/.test(i[p].name)||this.par[p]===a&&/^(tail|cape|pony|sash)/.test(l)){h=p;break}h>0?c=[0,1,2].map(p=>s[h][p]-s[a][p]):l==="head"||l==="cap"?c=[0,.24,0]:/^w[LR]$/.test(l)?c=[0,-.14,0]:c=[0,1,2].map(p=>(s[a][p]-s[o][p])*.9);let u=Math.hypot(...c);u<.03&&(c=[0,-.12,0],u=.12);let d=hx.find(p=>p[0].test(l))?.[1];!d&&/^tail/.test(l)&&(d=ux[e]);let f=this.J[a]={b:i[a],x:0,y:0,z:0,vx:0,vy:0,vz:0,ax:c[0]/u,ay:c[1]/u,az:c[2]/u,L:u,s:d,d:Vd[l]||Vd.limb,soft:!!d,on:!!d,set:!1};(d?this.soft:this.limbs).push(f)}}reset(){this.limp=0;for(let t of this.J)t&&(t.on=t.soft,t.set=!1)}drop(){if(!this.limp){this.limp=1;for(let t of this.limbs)t.on=!0,t.set=!1}}solve(t){let e=this.u,i=this.W,n=this.Q,s=e.bones,a=this.par,o=e.mesh,l=o.quaternion,c=o.scale,h=o.position,u=l.x,d=l.y,f=l.z,p=l.w,_=(c.x+c.y+c.z)/3,x=(1-2*(d*d+f*f))*c.x,g=2*(u*d-f*p)*c.y,v=2*(u*f+d*p)*c.z,b=h.x,M=2*(u*d+f*p)*c.x,T=(1-2*(u*u+f*f))*c.y,E=2*(d*f-u*p)*c.z,m=h.y,w=2*(u*f-d*p)*c.x,C=2*(d*f+u*p)*c.y,A=(1-2*(u*u+d*d))*c.z,D=h.z;Ys[0]=u,Ys[1]=d,Ys[2]=f,Ys[3]=p,this.t+=t;for(let N=0,P=0;N<s.length;N++,P+=12){let H=s[N],G=a[N],q=G*12,O=this.J[N];l=H.quaternion,c=H.scale,h=H.position;let Q=h.x,X=h.y,J=h.z,rt=x,gt=g,Dt=v,Y=b,st=M,pt=T,Mt=E,ot=m,Rt=w,Kt=C,Et=A,jt=D;G>=0&&(rt=i[q],gt=i[q+1],Dt=i[q+2],Y=i[q+3],st=i[q+4],pt=i[q+5],Mt=i[q+6],ot=i[q+7],Rt=i[q+8],Kt=i[q+9],Et=i[q+10],jt=i[q+11]);let ee=rt*Q+gt*X+Dt*J+Y,kt=st*Q+pt*X+Mt*J+ot,pe=Rt*Q+Kt*X+Et*J+jt;yi[0]=l.x,yi[1]=l.y,yi[2]=l.z,yi[3]=l.w,rh(G>=0?n:Ys,G>=0?G*4:0,yi,0,xn,0),O&&O.on&&this.swing(O,t,ee,kt,pe,_,G>=0?G*4:-1,l),n[N*4]=xn[0],n[N*4+1]=xn[1],n[N*4+2]=xn[2],n[N*4+3]=xn[3],u=l.x,d=l.y,f=l.z,p=l.w;let oe=(1-2*(d*d+f*f))*c.x,Ve=2*(u*d-f*p)*c.y,he=2*(u*f+d*p)*c.z,je=2*(u*d+f*p)*c.x,Ce=(1-2*(u*u+f*f))*c.y,Ge=2*(d*f-u*p)*c.z,We=2*(u*f-d*p)*c.x,Xe=2*(d*f+u*p)*c.y,U=(1-2*(u*u+d*d))*c.z;i[P]=rt*oe+gt*je+Dt*We,i[P+1]=rt*Ve+gt*Ce+Dt*Xe,i[P+2]=rt*he+gt*Ge+Dt*U,i[P+3]=ee,i[P+4]=st*oe+pt*je+Mt*We,i[P+5]=st*Ve+pt*Ce+Mt*Xe,i[P+6]=st*he+pt*Ge+Mt*U,i[P+7]=kt,i[P+8]=Rt*oe+Kt*je+Et*We,i[P+9]=Rt*Ve+Kt*Ce+Et*Xe,i[P+10]=Rt*he+Kt*Ge+Et*U,i[P+11]=pe}this.fresh=1}swing(t,e,i,n,s,a,o,l){Wd(xn,0,t.ax,t.ay,t.az,al);let c=t.L*a,h=this.limp&&!t.soft?t.d:t.s,u=al[0],d=al[1],f=al[2];if(!t.set||Zs(t.x-i)+Zs(t.y-n)+Zs(t.z-s)>c*9+1.5){t.x=i+u*c,t.y=n+d*c,t.z=s+f*c,t.vx=t.vy=t.vz=0,t.set=!0;return}e<=0&&(e=1e-5);let p=e>.02?2:1,_=e/p,x=this.limp&&t.soft?h[0]*.5:h[0],g=uh(-h[1]*_),v=this.wind*(.6+.4*ch(this.t*5.1+i*1.7+s))*(h[0]<110?1:0),b=hh(h[3]*ix),M=this.floor+.05*a,T=t.x,E=t.y,m=t.z,w=t.vx,C=t.vy,A=t.vz,D,N,P;for(let rt=0;rt<p;rt++){w=(w+((i+u*c-T)*x+v)*_)*g,C=(C+((n+d*c-E)*x-h[2])*_)*g,A=(A+(s+f*c-m)*x*_)*g;let gt=T,Dt=E,Y=m;T+=w*_,E+=C*_,m+=A*_,E<M&&(E=M),D=T-i,N=E-n,P=m-s;let st=Nn(D*D+N*N+P*P)||1e-6;if(D/=st,N/=st,P/=st,h[4]&&o>=0){Wd(this.Q,o,0,0,1,ss);let Mt=D*ss[0]+N*ss[1]+P*ss[2]-.05;Mt>0&&(D-=ss[0]*Mt,N-=ss[1]*Mt,P-=ss[2]*Mt,st=Nn(D*D+N*N+P*P)||1,D/=st,N/=st,P/=st)}let pt=D*u+N*d+P*f;if(pt<b){let Mt=D-u*pt,ot=N-d*pt,Rt=P-f*pt;st=Nn(Mt*Mt+ot*ot+Rt*Rt)||1;let Kt=Nn(1-b*b)/st;D=u*b+Mt*Kt,N=d*b+ot*Kt,P=f*b+Rt*Kt}T=i+D*c,E=n+N*c,m=s+P*c,_>1e-4&&(w=(T-gt)/_,C=(E-Dt)/_,A=(m-Y)/_)}t.x=T,t.y=E,t.z=m;let H=26,G=Nn(w*w+C*C+A*A),q=G>H?H/G:1;t.vx=w*q,t.vy=C*q,t.vz=A*q;let O=1+u*D+d*N+f*P;if(O<.02)return;oi[0]=d*P-f*N,oi[1]=f*D-u*P,oi[2]=u*N-d*D,oi[3]=O;let Q=1/Nn(oi[0]**2+oi[1]**2+oi[2]**2+O*O);for(let rt=0;rt<4;rt++)oi[rt]*=Q;rh(oi,0,xn,0,yi,0),xn.set(yi);let X=o>=0?this.Q:Ys,J=o>=0?o:0;oi[0]=-X[J],oi[1]=-X[J+1],oi[2]=-X[J+2],oi[3]=X[J+3],rh(oi,0,xn,0,yi,0),l.set(yi[0],yi[1],yi[2],yi[3])}},hl=class{constructor(t,e,i,n,s,a=0){let o=Math.hypot(t,e)||1;this.dx=t/o,this.dz=e/o,this.H=n,this.r=s,this.x=this.z=0,this.y=n+a,this.vx=this.dx*3.1*i,this.vz=this.dz*3.1*i,this.vy=a?1.2:4.4*Nn(i),this.a=0,this.w=(a?7:6.2)*(.85+Math.random()*.3),this.n=0,this.hit=0,this.t=0,this.floor=a?-99:0}step(t){this.t+=t,this.hit=0;let e=t>.02?2:1,i=t/e;for(let n=0;n<e;n++){this.vy-=19*i,this.x+=this.vx*i,this.z+=this.vz*i,this.y+=this.vy*i,this.a+=this.w*i;let s=Zs(hh(this.a))*this.H+Zs(ch(this.a))*this.r;if(this.y<=s){this.y=s;let a=(Math.floor(this.a/oh)+.5)*oh;if(this.vy<-1.5)this.n++||(this.hit=ah(1,-this.vy/6)),this.vy*=-.34,this.vx*=.62,this.vz*=.62,this.w*=.55;else{this.vy=Xd(0,this.vy);let o=uh(-7*i);this.vx*=o,this.vz*=o,this.w+=((a-this.a)*130-this.w*13)*i}}}}};var Di=Math.PI/180,{sin:j,cos:Be,max:ne,min:te,abs:Un,exp:$d,PI:Me}=Math,Ks=Me*2,pi=(r,t,e)=>{let i=te(1,ne(0,(e-r)/(t-r)));return i*i*(3-2*i)},mi=(r,t,e)=>r+(t-r)*e,Kr={moss:1.55,monkeys:1.4,swifts:1.7,fox:1.5,hounds:1.4,parrot:1.75,croc:1.45,goat:1.6,snapper:1.18,tortoise:1.55,trapper:1.5,masked:1.34,fans:1.38,shields:1.36,kennel:1.55,sergeant:1.55,watch:1.12,cog:1.35,furnace:1.12,xbow:1.32,lancer:1.32,henry:1.62,trap:1.25,boulder:1.1,shark:1.5};for(let r in Kr)["watch","cog","furnace","xbow","lancer","henry","trap","boulder","shark"].includes(r)||(Kr[r]*=r==="snapper"?1.2:1.44);var Jr={swifts:1.45,parrot:1.75},dx={moss:"moss",tortoise:"turtle",snapper:"turtle",fox:"quad",hounds:"quad",goat:"quad",croc:"croc",monkeys:"monkey",parrot:"bird",swifts:"bird",watch:"watch",cog:"cog",furnace:"furnace",trap:"trap",boulder:"still",shark:"shark"};var fx={masked:{S:{spine:[10,0,0],chest:[4,-8,0],head:[-16,6,0],armR:[-28,0,-26],foreR:[-58,0,0],wR:[70,0,24],armL:[-22,0,24],foreL:[-62,0,0],wL:[70,0,-24],legL:[-20,0,6],shinL:[26,0,0],legR:[14,0,-8],shinR:[18,0,0]},A:{chest:[-6,-42,0],spine:[-4,-16,0],armR:[-150,0,-40],foreR:[-50,0,0],wR:[121,57,60],armL:[-46,0,26],root:[0,.03,-.1]},B:{chest:[18,44,0],spine:[16,18,0],armR:[-46,0,34],foreR:[-8,0,0],wR:[96,0,0],armL:[30,0,40],legL:[-34,0,0],legR:[30,0,0],root:[0,-.04,.24]},A2:{chest:[-4,40,0],spine:[-2,14,0],armL:[-64,0,76],foreL:[-70,0,0],wL:[40,0,40],root:[0,0,-.08]},B2:{chest:[12,-46,0],spine:[12,-16,0],armL:[-74,0,-40],foreL:[-12,0,0],wL:[92,0,-20],armR:[24,0,-36],legR:[-34,0,0],legL:[28,0,0],root:[0,-.04,.22]}},fans:{S:{spine:[2,0,0],chest:[-2,10,0],head:[-10,-4,4],armR:[-34,0,-40],foreR:[-86,0,0],wR:[100,0,54],armL:[-16,0,34],foreL:[-64,0,0],wL:[34,0,26],hips:[0,0,3],legL:[-8,0,4],shinL:[12,0,0],legR:[8,0,-5]},A:{chest:[-4,-58,0],spine:[-2,-30,0],head:[0,46,0],armR:[-60,0,-84],foreR:[-58,0,0],armL:[-60,0,10],root:[0,.04,-.06],legR:[-26,0,0],shinR:[50,0,0],wR:[60,0,0]},B:{chest:[6,62,0],spine:[8,34,0],head:[0,-50,0],armR:[-92,0,36],foreR:[-4,0,0],wR:[130,0,0],armL:[20,0,60],foreL:[-20,0,0],legL:[-24,0,0],legR:[28,0,0],root:[0,-.02,.12]}},trapper:{S:{spine:[9,0,0],chest:[2,0,0],head:[-16,0,0],armR:[-22,0,-22],foreR:[-50,0,0],wR:[40,0,0],armL:[-10,0,24],foreL:[-36,0,0],legL:[-10,0,7],shinL:[16,0,0],legR:[8,0,-7],shinR:[8,0,0]},A:{chest:[-14,-30,0],spine:[-10,-14,0],head:[6,24,0],armR:[-184,0,-18],foreR:[-66,0,0],wR:[200,37,21],armL:[-78,0,6],foreL:[-10,0,0],legL:[-26,0,0],shinL:[10,0,0],root:[0,.02,-.1]},B:{chest:[24,34,0],spine:[18,14,0],head:[-14,-20,0],armR:[-48,0,14],foreR:[-4,0,0],wR:[90,0,0],armL:[30,0,30],legL:[-28,0,0],legR:[30,0,0],root:[0,-.04,.14]}},shields:{S:{spine:[8,0,0],chest:[0,-14,0],head:[-14,14,0],armL:[-52,0,8],foreL:[-46,0,0],shield:[84,-10,0],armR:[-22,0,-28],foreR:[-80,0,0],wR:[103,0,20],legL:[-20,0,6],shinL:[26,0,0],legR:[16,0,-7],shinR:[12,0,0]},A:{chest:[-2,-34,0],spine:[-4,-12,0],armR:[34,0,-34],foreR:[-112,0,0],wR:[137,0,-34],root:[0,0,-.1]},B:{chest:[10,34,0],spine:[12,12,0],armR:[-88,0,6],foreR:[-4,0,0],wR:[160,0,34],armL:[-44,0,22],legL:[-30,0,0],legR:[32,0,0],root:[0,-.03,.22]}},sergeant:{S:{spine:[-2,0,0],chest:[-6,0,0],head:[-8,0,0],armR:[-10,0,-30],foreR:[-96,0,0],wR:[65,0,10],armL:[6,0,42],foreL:[-84,0,-40],legL:[-6,0,6],legR:[6,0,-6]},A:{chest:[-10,-36,0],spine:[-6,-14,0],armR:[-158,0,-34],foreR:[-48,0,0],wR:[200,61,-13],armL:[-30,0,40],root:[0,.03,-.09]},B:{chest:[20,42,0],spine:[16,16,0],armR:[-44,0,30],foreR:[-6,0,0],wR:[112,0,0],armL:[26,0,40],foreL:[-60,0,0],legL:[-32,0,0],legR:[30,0,0],root:[0,-.03,.2]}},kennel:{S:{spine:[6,0,0],chest:[2,0,0],head:[-14,0,0],armR:[-26,0,-26],foreR:[-62,0,0],wR:[82,0,0],armL:[-8,0,30],foreL:[-40,0,0],legL:[-8,0,7],legR:[8,0,-7]},A:{chest:[-6,-40,0],spine:[-6,-14,0],armR:[10,0,-60],foreR:[-104,0,0],wR:[165,0,-30],armL:[-60,0,10],root:[0,0,-.1]},B:{chest:[14,40,0],spine:[14,16,0],armR:[-84,0,14],foreR:[-4,0,0],wR:[126,0,52],armL:[20,0,40],legL:[-30,0,0],legR:[30,0,0],root:[0,-.03,.2]}},xbow:{S:{spine:[2,0,0],chest:[0,-20,0],head:[-10,20,0],armR:[-58,0,-14],foreR:[-66,0,0],armL:[-74,0,-10],foreL:[-26,0,0],wR:[35,-7,-141],legL:[-14,0,6],shinL:[12,0,0],legR:[12,0,-6]},A:{chest:[2,-8,0],head:[6,8,6],armR:[-66,0,-10],foreR:[-60,0,0],armL:[-84,0,-14],foreL:[-14,0,0],root:[0,0,.02],wR:[32,-7,-143]},B:{chest:[-12,4,0],spine:[-8,0,0],armR:[-70,0,-14],foreR:[-78,0,0],armL:[-92,0,-10],foreL:[-30,0,0],head:[-6,0,0],root:[0,0,-.09],wR:[62,-3,-151]}},lancer:{S:{spine:[2,0,0],chest:[0,-10,0],head:[-10,10,0],armR:[-40,0,-30],foreR:[-100,0,0],wR:[154,0,13],armL:[-14,0,26],foreL:[-40,0,0],legL:[-14,0,6],legR:[12,0,-6]},A:{chest:[-14,-50,0],spine:[-10,-14,0],head:[6,50,0],armR:[-140,0,-50],foreR:[-34,0,0],wR:[14,0,-36],armL:[-84,0,0],foreL:[-6,0,0],legL:[-24,0,0],root:[0,.02,-.12]},B:{chest:[22,46,0],spine:[18,16,0],head:[-14,-36,0],armR:[-60,0,10],foreR:[-4,0,0],wR:[113,0,53],armL:[30,0,30],legL:[-20,0,0],legR:[26,0,0],root:[0,-.03,.1]}},henry:{S:{spine:[-2,0,0],chest:[-3,0,0],head:[-8,0,0],armR:[-28,0,-20],foreR:[-58,0,0],armL:[6,0,34],foreL:[-74,0,-30],wR:[-38,-25,-175],legL:[-6,0,8],legR:[6,0,-8]},A:{chest:[-4,-30,0],spine:[-2,-8,0],head:[2,34,0],armR:[-60,0,-12],foreR:[-34,0,0],armL:[-54,0,0],foreL:[20,0,40],root:[0,0,-.04],wR:[10,-1,-132]},B:{chest:[-14,-20,0],spine:[-10,-8,0],head:[-6,26,0],armR:[-78,0,-12],foreR:[-44,0,0],armL:[-40,0,0],foreL:[10,0,30],root:[0,.02,-.12],wR:[41,1,-140]}},monkeys:{S:{spine:[26,0,0],chest:[10,0,0],neck:[-14,0,0],head:[-24,0,0],armR:[-34,0,-10],foreR:[-16,0,0],armL:[-28,0,10],foreL:[-20,0,0],legL:[-36,0,14],shinL:[44,0,0],legR:[-30,0,-14],shinR:[40,0,0]},A:{chest:[-10,-36,0],spine:[-24,-10,0],armR:[-140,0,-40],foreR:[-40,0,0],armL:[-120,0,40],foreL:[-40,0,0],jaw:[22,0,0],root:[0,.1,-.06]},B:{chest:[22,32,0],spine:[10,8,0],armR:[-52,0,24],foreR:[-4,0,0],armL:[-60,0,-20],jaw:[30,0,0],root:[0,.03,.24]}}};var px={hips:1,spine:1,chest:1,head:1,legL:1,legR:1,shinL:1,shinR:1,footL:1,footR:1,armL:1,armR:1,foreL:1,foreR:1},Fn=class{constructor(t=90,e=9){this.k=t,this.c=e,this.x=0,this.v=0}step(t,e=0){return this.v+=((e-this.x)*this.k-this.v*this.c)*t,this.x+=this.v*t,this.x}},Js=class{constructor(t,e){this.card=t,this.u=e,this.by=e.by,this.kind=dx[t]||"human",this.h=fx[t],this.scale=Kr[t]||1,this.fly=Jr[t]||0,this.rig=new cl(e,t),this.fol=new ll,this.late=!["watch","cog","furnace","trap","still","shark"].includes(this.kind);{let i=9,n=-9;for(let s of e.bones)i=te(i,s.userData.at[1]),n=ne(n,s.userData.at[1]);this.half=ne(.2,(e.model?.size?.[1]||n+.25)*.42)}this.reset(),this.rest={};for(let i of e.bones)this.rest[i.name]=i.userData.rest;if(e.by.shield){let i=e.by.shield.position.copy(this.rest.shield);i.y-=.078,i.z+=.016}this.leg=this.kind==="human"||this.kind==="monkey"?[e.by.legL&&Kd(e.by.legL,e.by.shinL),e.by.shinL&&Kd(e.by.shinL,e.by.footL)]:this.kind==="quad"?[.2,.15]:null}reset(t=Math.random()){this.t=t*40,this.sd=t,this.ph=t*6,this.w=0,this.run=0,this.hitT=9,this.wind=.4,this.atk=9,this.alt=0,this.drop=-1,this.deadT=-1,this.look=0,this.lookT=0,this.lookTo=0,this.act={},this.shellK=0,this.flatK=0,this.aim=0,this.heat=0,this.spin=0,this.air=1,this.sx=new Fn(150,11),this.sz=new Fn(150,11),this.sq=new Fn(260,14),this.lag=new Fn(46,6),this.turn=new Fn(52,6),this.vert=new Fn(70,7),this.gone={},this.fallX=1,this.fallZ=0,this.R={},this.T={},this.y0=0,this.fall=null,this.stop=0,this.owe=0,this.held=-9,this.lift=this.sway=0,this.perf=null,this.stretch=0,this.fol.reset(),this.rig.reset();for(let e of this.rig.soft)this.R[e.b.name]=[0,0,0]}swing(t){this.wind=ne(.08,t),this.atk=-this.wind,this.alt^=1}hold(t){this.t-this.held<.5||(this.held=this.t,this.stop=t)}hit(t=0,e=0,i=1){this.sx.v+=e*190*i,this.sz.v+=-t*190*i,this.sq.v-=1.6*i,this.hitT=0;let n=this.fol;n.kick("chest",e*620*i,0,-t*620*i),n.kick("head",e*1050*i,260*i*(this.alt?1:-1),-t*1050*i),n.kick("armL",0,0,500*i),n.kick("armR",0,0,-500*i)}land(){this.sq.v-=15,this.vert.v-=5,this.fol.kick("head",700,0,0),this.fol.kick("chest",420,0,0),this.fol.kick("armL",0,0,900),this.fol.kick("armR",0,0,-900)}play(t){this.perf={name:t,t:0}}do(t,e=.6){this.act[t]={t:0,d:e}}die(t=0,e=1,i=1,n=0){this.deadT=0,this.late&&this.card!=="snapper"&&(this.fall=new hl(t,e,i,this.half*this.scale,.15*this.scale,n),this.rig.drop());let s=Math.hypot(t,e)||1;this.fallX=e/s,this.fallZ=-t/s,this.sq.v+=2}add(t,e=0,i=0,n=0){let s=this.R[t]||(this.R[t]=[0,0,0]);s[0]+=e,s[1]+=i,s[2]+=n}mix(t,e){if(e)for(let i in t)i==="root"?(this.ox+=t.root[0]*e,this.oy+=t.root[1]*e,this.oz+=t.root[2]*e):this.add(i,t[i][0]*e,t[i][1]*e,t[i][2]*e)}blend(t,e){let i=this.h.S;for(let n in t)if(n==="root")this.ox+=t.root[0]*e,this.oy+=t.root[1]*e,this.oz+=t.root[2]*e;else{let s=i[n]||[0,0,0];if(n[0]==="a"||n[0]==="f"||n[0]==="w")this.add(n,(t[n][0]-s[0])*e,(t[n][1]-s[1])*e,(t[n][2]-s[2])*e);else{let o=(n==="spine"||n==="chest")&&t[n][0]>0?.6:1;this.add(n,t[n][0]*e*o,t[n][1]*e,t[n][2]*e)}}}update(t,e=0,i=0){if(t=te(t,.05),this.stop>0)this.stop-=t,this.owe+=t*.94,t*=.06;else if(this.owe>0){let p=te(this.owe,t*.4);this.owe-=p,t+=p}this.t+=t,this.atk+=t,this.hitT+=t;let n=e;this.w+=((e>.06?1:0)-this.w)*te(1,t*12),this.lag.step(t,te(1.6,n*.45)),this.turn.step(t,ne(-1,te(1,i*.12))),this.vert.step(t,0);let s=this.sq.step(t,0);this.sx.step(t),this.sz.step(t);for(let p in this.act){let _=this.act[p];_.t+=t,_.t>_.d&&delete this.act[p]}for(let p in this.R){let _=this.R[p];_[0]=_[1]=_[2]=0}this.ox=this.oy=this.oz=0,this.rx=this.ry=this.rz=0,this.sy=1,(this.lookT-=t)<0&&(this.lookT=.8+Math.random()*2.4,this.lookTo=(Math.random()-.5)*50),this.look+=(this.lookTo*(1-this.w)-this.look)*te(1,t*4);let a=1+this.atk/this.wind,o=0,l=0;if(this.atk<0)o=a<.62?pi(0,.62,a):1-pi(.66,.98,a),l=a<.68?0:((a-.68)/.32)**2.2;else if(this.atk<.62){let p=this.atk;l=p<.09?1+.1*j(p/.09*Me):1-pi(.12,.6,p)}this.A=o,this.B=l,this[this.kind](t,n,o,l),this.common(t,s);for(let p of this.u.bones){let _=this.R[p.name];_&&(this.late&&(_=this.fol.step(p.name,_,t)),p.rotation.set(_[0]*Di,_[1]*Di,_[2]*Di));let x=this.gone[p.name];x!==void 0&&p.scale.setScalar(ne(.001,x))}let c=this.u.mesh,h=this.u.root,u=this.scale;h.position.copy(this.rest[h.name]),h.position.x+=this.ox,h.position.y+=this.oy,h.position.z+=this.oz;let d=ne(.3,this.sy*(1+s*.22+(this.stretch||0))),f=1/Math.sqrt(ne(.4,d));c.scale.set(u*f,u*d,u*f),c.userData.tilt=[this.rx*Di,this.ry*Di,this.rz*Di]}common(t,e){let i=this.u.root.name,n=this.kind;if(n!=="still"){if(this.add(i,this.sx.x,0,this.sz.x),this.by.head&&this.add("head",-this.sx.x*.9,0,-this.sz.x*.8),this.deadT>=0&&this.fall)this.deadT+=t,this.fall.step(t),this.fall.hit&&(this.sq.v-=5*this.fall.hit);else if(this.deadT>=0){let s=this.deadT+=t,a=te(1,(s/.42)**2),o=s>.42?Un(j((s-.42)*13))*$d(-(s-.42)*9)*10:0,l=a*88-o;if(n==="watch"||n==="cog"||n==="furnace")this.sy=1-.45*pi(0,.5,s),this.rx=7*pi(0,.5,s)*this.fallX,this.rz=9*pi(0,.5,s)*this.fallZ;else if(this.fly)this.rx=l*.9*this.fallX,this.rz=l*.7+s*300*(1-a),this.air=1-a;else if(n==="moss"||n==="turtle")if(this.card==="snapper"){let c=this.sd>.5?1:-1;this.rz=c*(30*a-o*.5),this.rx=9*a,this.oy+=.34*j(a*Me)+.1*a;for(let h of["fL","fR","bL","bR"])this.gone[h]=1-.35*a;this.add("neck",40*a,26*c*a,30*c*a)}else this.add("body",0,0,l*1.75),this.oy+=.17*a+.3*j(a*Me);else if(n==="croc")this.add("hips",0,0,(this.sd>.5?1:-1)*l*1.85),this.oy+=.28*j(a*Me)-.06*a,this.add("jaw",30*a,0,0);else if(n==="quad"){this.rz=(this.sd>.5?1:-1)*l,this.oy+=a*.12;for(let c of["fUpL","fUpR","bUpL","bUpR"])this.add(c,-24*a+14*o*.1,0,0)}else this.rx=l*this.fallX,this.rz=l*this.fallZ,this.oy+=.06*a,this.add("armL",-50*a,0,60*a),this.add("armR",-40*a,0,-64*a),this.add("legL",-20*a,0,10*a),this.add("legR",14*a,0,-8*a),this.add("head",14*o*.1,0,0)}}}chain(t,e,i,n=1,s=0){for(let a=0;a<t.length;a++){let o=a/t.length,l=j(this.t*i[1]-a*.9+this.sd*9)*i[0]*(.5+o);this.add(t[a],e[a]||0,s?0:l,s?l*.4:0)}}human(t,e,i,n){let s=this.card,a=this.h.S,o=this.t,l=this.w,c=1-l;this.ph+=Ks*t*te(1,e*4)*(.8+.56*e);let h=this.ph,u=j(o*2.6)*c;for(let g in a){let b=g[0]==="l"||g.startsWith("shin")?c:1;this.add(g,a[g][0]*b,a[g][1]*b,a[g][2]*b)}let d=this.run=mi(this.run,te(1,ne(0,(e-1.05)/.45)),te(1,t*6)),f=s==="shields"?.25:s==="xbow"||s==="henry"?.2:.85;qd(this,h,d,l,f,s==="shields"||s==="kennel"?.5:f*.75),this.add("spine",(6+7*d)*l,0,0),this.ox+=this.sway,this.oy+=this.lift*(this.leg[0]+this.leg[1]);{let g=this.R;this.add("head",-7*l*d,-((g.hips?.[1]||0)+(g.chest?.[1]||0))*.55*l,-((g.hips?.[2]||0)+(g.spine?.[2]||0))*.7*l),this.sy=1+.045*l*Be(2*h+.6)}{let g=j(o*.8+this.sd*20)*c;this.add("hips",0,g*3,g*2.6),this.add("chest",0,-g*2,-g*3.4),this.ox+=g*.012}if(this.add("chest",-u*1.8,0,0),this.add("armL",u*1.6,0,u*1.5),this.add("armR",u*1.6,0,-u*1.5),this.add("head",u*1.5+j(o*.9+2)*2*c,this.look*(i+n>0?0:.55),j(o*.7)*2*c),this.oy+=u*.004,this.perf){let g=this.perf,v=Zd[g.name],b=g.name==="dance";g.t+=t*(b?1:1.5);let M=te(1,g.t*8)*(b?1:te(1,ne(0,(v-g.t)*6)));if(!b&&g.t>=v)this.perf=null;else{for(let T in this.R)if(px[T]){let E=this.R[T];E[0]*=1-M,E[1]*=1-M,E[2]*=1-M}this.high=Yd(this,g.name,g.t,M,b),b||(this.oy+=this.high*(this.leg[0]+this.leg[1])*1.25)}}let p=this.h.A2&&this.alt;this.blend(p?this.h.A2:this.h.A,i),this.blend(p?this.h.B2:this.h.B,n);{let g=this.R,v=(g.spine?.[0]||0)+(g.chest?.[0]||0)+(g.hips?.[0]||0);v>6&&this.add("head",-(v-6),0,0)}let _=g=>{let v=this.act[g];return v?j(te(1,v.t/v.d)*Me)**.6:0},x;(x=_("whistle"))&&(this.add("armL",-100*x,0,-10*x),this.add("foreL",-84*x,0,0),this.add("head",-14*x,0,0),this.add("chest",-8*x,0,0)),(x=_("lay"))&&(this.add("spine",34*x,0,0),this.add("legL",-46*x,0,0),this.add("shinL",74*x,0,0),this.add("legR",-34*x,0,0),this.add("shinR",66*x,0,0),this.oy-=.1*x,this.add("armL",-40*x,0,0)),(x=_("cheer"))&&(this.add("armR",-130*x+j(o*14)*12*x,0,0),this.add("armL",-140*x-j(o*14)*12*x,0,0),this.oy+=Un(j(o*9))*.09*x,this.add("head",-8*x,0,0)),(x=_("order"))&&(this.add("armR",-86*x,0,24*x),this.add("foreR",80*x,0,0),this.add("wR",60*x,0,0),this.add("chest",0,20*x,0)),(x=_("block"))&&(this.add("armL",-24*x,0,-14*x),this.add("shield",14*x,-6*x,0),this.add("spine",8*x,0,0),this.oz-=.06*x),(x=_("roar"))&&(this.add("armR",-90*x,0,-30*x),this.add("armL",-90*x,0,40*x),this.add("foreL",60*x,0,0),this.add("head",-14*x,j(o*30)*3*x,0),this.add("chest",-14*x,0,0),this.oy+=.04*x),this.gone.wR=(s==="fans"||s==="trapper"||s==="lancer")&&this.atk>.02&&this.atk<(this.back??(s==="fans"?1.6:.55))?0:1,this.by.cape1&&this.chain(this.by.cape3?["cape1","cape2","cape3"]:["cape1","cape2"],[2,3,3],[2.4,1.7],1,1),this.by.pony1&&this.chain(["pony1","pony2","pony3"],[0,2,4],[6,2.1],1.2),this.by.tail1&&this.chain(["tail1","tail2"],[0,8],[9,3],1.4),this.by.sash1&&this.chain(["sash1","sash2"],[0,0],[3,2.2],-.8,1),(!this.perf||this.perf.name==="dance")&&this.ground2(["L","R"])}ground2(t){let e=this.R,[i,n]=this.leg,s=e.hips||[0,0,0],a=9;for(let o of t){let l=((e["leg"+o]?.[0]||0)+s[0])*Di,c=(e["shin"+o]?.[0]||0)*Di,h=(e["leg"+o]?.[2]||0)*Di;a=te(a,-(i*Be(l)+n*Be(l+c))*Be(h))}this.oy+=-(i+n)-a}monkey(t,e,i,n){let s=this.h.S,a=this.w,o=this.t,l=1-a;this.ph+=Ks*t*te(1,e*4)*(.9+.6*e);let c=this.ph;for(let p in s)this.add(p,...s[p]);let h=j(c),u=j(c+.5);this.add("armL",h*52*a-14*a,0,0),this.add("armR",u*52*a-14*a,0,0),this.add("legL",-j(c+2.6)*44*a,0,0),this.add("legR",-j(c+3)*44*a,0,0),this.add("spine",(12+12*Be(c))*a,0,0),this.add("head",(-14-8*Be(c))*a,0,0),this.oy+=ne(0,j(c+1.2))*.15*a;let d=ne(0,j(o*.9+this.sd*9)-.86)*7*l;this.add("armR",-90*d,0,20*d),this.add("foreR",-100*d+j(o*26)*16*d,0,0),this.add("head",j(o*2)*3*l,this.look*.9,d*16),this.add("chest",-j(o*3)*2*l,0,0),this.add("jaw",4+4*j(o*2.2),0,0),this.add("earL",0,j(o*7)*5,0),this.add("earR",0,-j(o*7)*5,0),this.blend(this.h.A,i),this.blend(this.h.B,n);let f=this.act.steal;if(f){let p=j(te(1,f.t/f.d)*Me);this.oy+=p*.32,this.ry+=te(1,f.t/f.d)*360,this.add("armR",-120*p,0,0),this.add("armL",-120*p,0,0)}this.chain(["tail1","tail2","tail3","tail4"],[-6,-10,-8,14],[13,2.6],-.9),this.ground2(["L","R"])}quad(t,e,i,n){let s=this.card,a=this.w,o=this.t,l=1-a,c=this.run=mi(this.run,this.charge?1:s==="goat"?0:te(1,ne(0,(e-1.2)*4)),te(1,t*6));this.ph+=Ks*t*te(1,e*4)*mi(1+.55*e,te(2.5,1+.62*e),c);let h=this.ph,u=(g,v,b,M)=>{let T=-j(b)*M,E=ne(0,j(b+2))*M*1.35,m=g==="f";this.add(g+"Up"+v,T*a,0,0),this.add(g+"Lo"+v,(m?-1:1)*0+(m?E*.9:E*.75)*a,0,0),this.add(g+"Ft"+v,(-T*.35-E*.25)*a,0,0)},d=mi(30,52,c),f=c;u("f","L",mi(h,h,f),d),u("f","R",mi(h+Me,h+.55,f),d),u("b","R",mi(h+.15,h+Me+.2,f),d),u("b","L",mi(h+Me+.15,h+Me+.75,f),d),this.oy+=(Un(Be(h))*.035*(1-c)+ne(0,j(h+.9))*.17*c)*a;let p=j(h+.4)*c*a;this.add("hips",p*11,0,0),this.add("spine",-p*13,0,0),this.add("chest",-p*6+3*a,j(h)*3*a*(1-c),0),this.add("neck",(10*c+j(h*2)*3)*a,0,0),this.add("head",p*9-4*c*a-6,0,0);let _=j(o*2.6)*l;this.add("chest",_*1.2,0,0),this.add("neck",_*1.6,this.look*.5,0),this.add("head",0,this.look*.5,j(o*.8)*5*l);let x=ne(0,j(o*1.7+this.sd*5)-.9)*10;if(this.add("earL",0,x*26,-c*22),this.add("earR",0,0,c*22+x*20),this.add("jaw",s==="hounds"?8+6*j(o*11):0,0,0),s==="goat"){if(this.add("neck",-16*i+40*n+(this.charge?26:0),0,0),this.add("head",-8*i+34*n+(this.charge?24:0),0,0),this.add("hips",-26*i+6*n,0,0),this.add("fUpL",-46*i,0,0),this.add("fUpR",-58*i,0,0),this.add("fLoL",60*i,0,0),this.add("fLoR",70*i,0,0),this.oz+=-.16*i+.3*n,this.oy+=.18*i,this.chain(["beard"],[0],[7,2.4],-1.2),this.chain(["tail1"],[0],[16,9],.3),l>.5&&i+n<.05){let g=ne(0,j(o*.8+this.sd*7)-.8)*5;this.add("fUpR",-30*g*Un(j(o*6)),0,0),this.add("neck",14*g,0,0)}}else if(this.add("hips",9*i-6*n,0,0),this.add("chest",10*i-10*n,0,0),this.add("neck",14*i-12*n,0,0),this.add("head",-16*i+6*n,0,n*(this.alt?16:-16)),this.add("jaw",34*i+26*n*(this.atk<0?1:ne(0,1-this.atk*12)),0,0),this.add("fUpL",20*i-44*n,0,0),this.add("fUpR",16*i-34*n,0,0),this.add("bUpL",-12*i+34*n,0,0),this.add("bUpR",-12*i+30*n,0,0),this.oy+=-.07*i+.1*n,this.oz+=-.13*i+.32*n,this.chain(["tail1","tail2","tail3"],s==="fox"?[-4,-4,-6]:[10,4,0],s==="fox"?[9,1.9]:[17,8-3*a],s==="fox"?-.9:-.3),s==="fox"){for(let m=1;m<4;m++)this.add("tail"+m,j(h-.7-m*.8)*(7+5*m)*a*(.5+.5*c),j(h*.5-m*.9)*(9+5*m)*a,0);this.add("hips",0,j(h*.5)*6*a,j(h*.5)*7*a),this.oy+=ne(0,j(h+.9))*.07*c*a;let g=1+this.atk/this.wind,v=this.atk<0?ne(0,(g-.46)/.54):1,b=this.atk<0?j(v*Me*.94):0,M=this.atk<0?pi(0,.2,g)*(1-pi(.4,.52,g)):0,T=this.atk>.13&&this.atk<.46?j((this.atk-.13)/.33*Me):0,E=this.atk<0?pi(.45,1,v):1-pi(.06,.34,this.atk);this.oy+=b*.46-M*.05+T*.15,this.add("hips",M*-4-34*b*(1-E)+40*E-10*T,0,j(o*44)*7*M),this.add("neck",-18*E,0,0);for(let m of["L","R"])this.add("fUp"+m,-44*b,0,0),this.add("fLo"+m,40*b*(1-E),0,0),this.add("bUp"+m,40*b*(1-E)-20*E,0,0);this.add("tail1",26*b-30*E,0,0),this.add("tail2",16*b-14*E,j(o*30)*12*M,0)}if(this.act.howl){let g=j(te(1,this.act.howl.t/this.act.howl.d)*Me);this.add("neck",-30*g,0,0),this.add("head",-34*g,0,0),this.add("jaw",24*g,0,0)}}four(t,e,i){this.add("fL",-j(t)*e*i,0,ne(0,Be(t))*14*i),this.add("bR",-j(t+.3)*e*i,0,-ne(0,Be(t))*14*i),this.add("fR",j(t)*e*i,0,-ne(0,-Be(t))*14*i),this.add("bL",j(t+.3)*e*i,0,ne(0,-Be(t))*14*i)}moss(t,e,i,n){let s=this.w,a=this.t,o=1-s;this.ph+=Ks*t*te(1,e*4)*(.7+.95*e);let l=this.ph;this.four(l,38,s),this.add("body",0,j(l)*6*s,j(l)*9*s),this.oy+=Un(Be(l))*.05*s,this.add("head",j(a*1.9)*4*o-6,this.look*.8,-j(l)*5*s),this.add("jaw",ne(0,j(a*1.1+this.sd*8)-.8)*50,0,0),this.add("cap",this.lag.x*-5+this.vert.x*8+j(a*2.2)*2,0,this.turn.x*12),this.add("body",-16*i+30*n,0,0),this.add("head",-20*i+12*n,0,0),this.add("jaw",26*i,0,0),this.oz+=-.1*i+.26*n,this.oy+=.06*i+.05*n;let c=this.flatK=mi(this.flatK,this.flat?1:0,te(1,t*(this.flat?14:9)));if(c>.01){this.add("body",0,0,178*c),this.oy+=.17*c+(c<.98?.5*j(c*Me):0);for(let[h,u]of[["fL",0],["fR",1.6],["bL",3],["bR",4.4]])this.add(h,j(a*13+u)*34*c,0,0);this.add("head",-14*c+j(a*9)*8*c,0,0)}this.hh=.62}turtle(t,e,i,n){let s=this.card,a=s==="snapper",o=this.w,l=this.t,c=1-o;this.ph+=Ks*t*te(1,e*4)*(a?.35+.6*e:.55+.9*e);let h=this.ph;if(this.four(h,a?24:26,o),this.add("body",j(h*2)*1.6*o,j(h)*3*o,j(h)*4*o),this.oy+=Un(Be(h))*.022*o+j(l*1.5)*.006,this.add("neck",j(l*1.2)*4+j(h*2)*3*o,this.look*.5*c+j(h)*5*o,0),this.add("head",-j(l*1.2)*4-6,this.look*.4,0),this.add("jaw",ne(0,j(l*.7+this.sd*4)-.75)*30,0,0),this.chain(["tail1","tail2"],[0,0],[10,1.6],-.3),a)this.add("neck",-26*i+22*n,0,0),this.add("head",8*i-14*n,0,0),this.add("jaw",42*i+10*n*(this.atk<0?1:0),0,0),this.add("body",-11*i+9*n,0,0),this.add("fL",-34*i+10*n,0,0),this.add("fR",-34*i+10*n,0,0),this.oy+=.16*i-.05*n,this.oz+=-.1*i+.22*n;else{this.add("neck",-16*i+18*n,0,0),this.add("head",-14*i+12*n,0,0),this.add("jaw",24*i,0,0),this.oz+=-.05*i+.14*n;let f=this.act.ink;if(f){let p=j(te(1,f.t/f.d)*Me);this.oy+=p*.08,this.add("shell",0,0,j(f.t*26)*5*p),this.add("neck",-20*p,0,0)}}let u=this.shellK=mi(this.shellK,this.hill||this.shell?1:0,te(1,t*(this.hill?30:this.shell?16:5)));if(u>.004){let f=1-u*.97;for(let p of["neck","tail1","fL","fR","bL","bR"])this.gone[p]=f;this.oy-=(a?.34:.17)*u,this.shell&&this.add("shell",j(l*40)*1.2*u,0,0)}else for(let f of["neck","tail1","fL","fR","bL","bR"])this.gone[f]=1;let d=this.act.wake;if(d){let f=d.t/d.d;this.add("body",j(f*30)*5*(1-f),0,Be(f*34)*6*(1-f)),this.add("neck",-24*j(f*Me),0,0),this.add("jaw",40*j(f*Me),0,0),this.oy+=.25*j(te(1,f*1.6)*Me)}}croc(t,e,i,n){let s=this.w,a=this.t,o=1-s,l=this.swim?1:0;this.ph+=Ks*t*te(1,e*4)*(.6+.65*e);let c=this.ph;for(let[u,d,f]of[["fUpL",0,1],["bUpR",.2,-1],["fUpR",Me,-1],["bUpL",Me+.2,1]])this.add(u,0,Be(c+d)*30*s*f,ne(0,-j(c+d))*22*s*f+(l?-40*f:0)),this.add(u.replace("Up","Lo"),0,0,-ne(0,-j(c+d))*14*s*f);let h=u=>j(c-u)*mi(13,14,l)*s+j(a*1.4-u)*3*o;this.add("hips",0,h(.8),0),this.add("spine",0,-h(.3)*.9,0),this.add("hips",0,0,-j(c)*7*s*(1-l)),this.add("chest",0,h(0)*.7,j(c)*10*s*(1-l)),this.add("head",-4+j(a*1.3)*3*o,h(-.8)*.75+this.look*.5,0);for(let u=1;u<5;u++)this.add("tail"+u,u===1?-3:-2,h(.8+u*.75)*(1+u*.3)+this.turn.x*14,0);if(this.oy+=Un(Be(c))*.02*s-l*.16,this.add("jaw",ne(0,j(a*.6+this.sd*6)-.5)*34*(.5+.5*o),0,0),this.add("chest",-14*i+6*n,0,0),this.add("head",-26*i+12*n,0,n*(this.alt?30:-30)*(this.atk>0?Be(this.atk*26):1)),this.add("jaw",46*i+34*n*(this.atk<0?1-this.B:0),0,0),this.oz+=-.14*i+.34*n,this.oy+=.05*i,this.add("tail1",0,26*i-30*n,0),this.add("tail3",0,30*i-36*n,0),this.alt&&this.atk>0&&this.atk<.62&&!l){let u=pi(.02,.56,this.atk),d=j(u*Me),f=this.sd>.5?1:-1;this.add("hips",0,0,360*u*f),this.oy+=.27*d,this.oz+=.1*d,this.add("jaw",-14*d,0,0);for(let p of["fUpL","bUpL","fUpR","bUpR"])this.add(p,0,0,(p.endsWith("L")?-34:34)*d);for(let p=1;p<5;p++)this.add("tail"+p,0,j(this.atk*22-p)*14*d,0)}}bird(t,e,i,n){let s=this.card==="parrot",a=this.t,o=this.w,l=this.down=mi(this.down||0,this.ground?1:0,te(1,t*9)),c=(s?11:19)*(1+.25*o),h=s?0:pi(.55,.9,j(a*1.1+this.sd*12))*o;this.ph+=t*c*(1-h*.85);let u=this.ph,d=j(u),f=(s?48:52)*(1-h*.8)*(1-l*.6),p=(_,x)=>{this.add("w1"+x,0,_*Be(u)*12,_*(d*f+8)-_*l*34),this.add("w2"+x,0,-_*ne(0,-Be(u))*14,_*(j(u-.8)*f*.62)),this.by["w3"+x]&&this.add("w3"+x,0,0,_*j(u-1.5)*f*.5)};if(p(1,"L"),p(-1,"R"),this.oy+=(-d*(s?.055:.03)+j(a*2.1+this.sd*9)*.05)*(1-l),this.add("body",(s?-20:-4)+24*o*(s?1:.7)+l*10,0,this.turn.x*-26+(l?j(a*22)*8*l:0)),this.add("head",(s?12:0)-18*o*(s?1:.4)+j(a*1.7)*4,this.look*.6,0),this.add("tail1",j(a*3)*6+d*5-10*this.lag.x,this.turn.x*16,0),s&&(this.add("tail2",j(a*3-1)*8,this.turn.x*20,0),this.add("legL",40*o-10,0,0),this.add("legR",40*o-14,0,0),this.add("jaw",this.act.echo?Un(j(a*16))*30:ne(0,j(a*1.3)-.8)*60,0,0),this.act.echo)){let _=j(te(1,this.act.echo.t/this.act.echo.d)*Me);this.add("w1L",0,0,40*_),this.add("w1R",0,0,-40*_),this.oy+=.15*_,this.add("head",-16*_,j(a*12)*14*_,0)}s?(this.add("neck",-30*i+30*n,0,0),this.add("head",-16*i+18*n,0,0),this.add("jaw",20*n,0,0),this.oz+=-.06*i-.05*n):(this.add("body",-24*i+44*n,0,0),this.oz+=-.2*i+.5*n,this.oy+=.22*i-.42*n,this.add("w1L",0,40*n,20*i),this.add("w1R",0,-40*n,-20*i))}watch(t,e,i,n){let s=this.t;this.add("turn",0,this.aim/Di,0),this.add("head",j(s*1.4)*4-6*i,i+n>.02?0:this.look*.6,0),this.add("bow",-3+4*i-9*n,0,0),this.T.bow=-.1*n;let a=j(s*3.1),o=j(s*3.1-1),l=j(s*3.1-2);this.add("flag",0,a*14,0),this.add("flag2",0,o*24,0),this.add("flag3",0,l*30,0),this.add("top",j(s*.9)*.5,0,j(s*.7)*.6+this.sz.x*.3),this.rise(),this.slide("bow",this.T.bow)}cog(t,e,i,n){this.spin+=t*(60+900*i+400*n),this.add("turn",0,this.aim/Di,0),this.add("drum",0,this.spin,0),this.add("key",-this.spin*.5,0,0),this.add("gb",0,0,this.spin*.45),this.add("gs",0,0,-this.spin*.79),this.add("arm",-8*i+16*n,0,0),this.slide("arm",.03*i-.13*n),this.add("turn",4*i-7*n,0,j(this.t*31)*(.3+i)),this.oz+=-.05*n,this.rise()}furnace(t){let e=this.heat,i=this.t;this.add("body",0,0,j(i*(18+30*e))*1.6*e),this.sy=1+j(i*(4+10*e))*(.012+.035*e),this.rise()}slide(t,e){let i=this.by[t];i&&(i.position.z=this.rest[t].z+e)}rise(){if(this.build!==void 0&&this.build<1){let t=this.build,e=1+2.2*(t-1)**3+1.2*(t-1)**2;this.sy*=ne(.04,e),this.oy-=(1-pi(0,.8,t))*.3}}trap(t){let e=this.jaw=mi(this.jaw??0,this.shut?1:0,te(1,t*40)),i=this.shut?j(this.t*50)*4*$d(-(this.shutT=(this.shutT||0)+t)*8):0;this.add("jawL",0,0,82*e+i),this.add("jawR",0,0,-82*e-i)}still(){}shark(t){this.ph+=t*7;let e=this.ph,i=this.act.bite,n=i?j(te(1,i.t/i.d)*Me):0;this.add("chest",-30*n,j(e)*6,0),this.add("body",8*n,-j(e-.6)*9,0),this.add("tail1",0,-j(e-1.3)*16,0),this.add("tail2",0,-j(e-2)*20,0),this.add("tail3",0,-j(e-2.6)*24,0),this.add("jaw",46*n*(i&&i.t/i.d<.55?1:.1),0,0),this.add("head",-16*n,0,0),this.add("finL",0,0,j(e)*10),this.add("finR",0,0,-j(e)*10),this.oy+=n*.55}},Kd=(r,t)=>Math.hypot(r.userData.at[0]-t.userData.at[0],r.userData.at[1]-t.userData.at[1],r.userData.at[2]-t.userData.at[2]);var as=(r,t,e)=>r+(t-r)*e,Zi=Math.random,fh=(r,t,e)=>r<t?t:r>e?e:r,mx=`attribute vec4 aP,aS,aC,aX; varying vec2 vU; varying vec4 vC; varying vec2 vX; void main(){ float c=cos(aP.w), s=sin(aP.w); vec2 q=(position.xy+vec2(0.,aX.z))*aS.xy; q=vec2(q.x*c-q.y*s,q.x*s+q.y*c); vec3 w=aS.w>.5?aP.xyz+vec3(q.x,0.,-q.y):aP.xyz+vec3(q.x,q.y*${Qi.toFixed(6)},-q.y*${bi.toFixed(6)}); vec3 e=normalize(cameraPosition-w); if(w.y<.05) w+=e*((.05-w.y)/e.y);
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); gl_Position.z-=aX.w*gl_Position.w; float n=floor(aS.z+.5), tall=n>=48.&&n<56.&&mod(n,8.)<4.?2.:1.; vec2 o=vec2(mod(n,8.),floor(n/8.)); vec2 uv=vec2(position.x+.5,(.5-position.y)*tall); vU=(o+clamp(uv,vec2(.012),vec2(.988,tall-.012)))/8.; vC=aC; vX=aX.xy; }`,gx="uniform sampler2D tA; varying vec2 vU; varying vec4 vC; varying vec2 vX; void main(){ vec4 t=texture2D(tA,vU); float a=t.a*vC.a; if(a<.004) discard; vec3 c=t.r*vC.rgb+vX.y*t.r*t.r*t.r*vec3(1.,.92,.72); gl_FragColor=vec4(c*a,a*(1.-vX.x)); }",Qs=new It,Jd=new Map,os=r=>{if(Array.isArray(r))return r;let t=Jd.get(r);if(!t){Qs.set(r);let e=Qs.convertLinearToSRGB();t=[e.r,e.g,e.b],Jd.set(r,t)}return t},Qr=class{constructor(t,e,i,n=!0){this.cap=e;let s=this.g=new pn;s.setAttribute("position",new Zt(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),s.setIndex([0,1,2,0,2,3]);for(let a of["aP","aS","aC","aX"]){let o=this[a]=new Gi(new Float32Array(e*4),4);o.setUsage(Hs),s.setAttribute(a,o)}this.m=new le(s,new Ae({vertexShader:mx,fragmentShader:gx,uniforms:{tA:{value:t}},transparent:!0,depthWrite:!1,depthTest:n,blending:Bs,blendSrc:mn,blendDst:jn,blendSrcAlpha:zs,blendDstAlpha:mn,toneMapped:!1})),this.m.frustumCulled=!1,this.m.renderOrder=i,this.n=0}put(t,e,i,n,s,a,o,l,c,h,u,d,f,p,_,x){if(this.n>=this.cap)return;let g=this.n++*4,v=this.aP.array,b=this.aS.array,M=this.aC.array,T=this.aX.array;v[g]=t,v[g+1]=e,v[g+2]=i,v[g+3]=n,b[g]=s,b[g+1]=a,b[g+2]=o,b[g+3]=l,M[g]=c,M[g+1]=h,M[g+2]=u,M[g+3]=d,T[g]=f,T[g+1]=p,T[g+2]=_,T[g+3]=x}done(){this.g.instanceCount=this.n;for(let t of["aP","aS","aC","aX"]){let e=this[t];e.clearUpdateRanges(),this.n&&(e.addUpdateRange(0,this.n*4),e.needsUpdate=!0)}this.m.visible=this.n>0}},xx={x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,drag:0,s0:.5,s1:.5,asp:1,rot:0,vr:0,life:.5,wait:0,c:0,fr:1,loop:0,c0:null,c1:null,a:1,in:.08,out:.5,add:0,hot:0,flat:0,piv:0,bias:.0016,stick:0,bounce:0,wob:0,along:0,top:0,follow:null,grow:.5},ul=class{constructor(t,e=620){this.flat=new Qr(t,220,2),this.air=new Qr(t,e,20),this.over=new Qr(t,160,30,!1),this.L=[],this.cap=e,this.k=1,this.groups=[this.flat.m,this.air.m,this.over.m],this.shapes=[]}add(t){if(this.L.length>=this.cap){if(t.flat)return null;this.L.shift()}let e={...xx,...t,t:0};return e.c0=os(e.c0||"#ffffff"),e.c1=e.c1?os(e.c1):e.c0,this.L.push(e),e}many(t,e){t=Math.max(1,Math.round(t*this.k));for(let i=0;i<t;i++){let n=e(i,t);n&&this.add(n)}}update(t,e){let i=this.L,n=0;for(let s=0;s<i.length;s++){let a=i[s];if(a.wait>0){a.wait-=t,i[n++]=a;continue}if(a.t+=t,a.t>=a.life){a.end&&a.end(a);continue}if(i[n++]=a,a.follow){let o=a.follow;a.x=o.X+ph(a.ox),a.y=o.Y+ph(a.oy),a.z=o.Z+ph(a.oz)}else{let o=Math.max(0,1-a.drag*t);a.vx*=o,a.vy=a.vy*o-a.g*t,a.vz*=o,a.x+=a.vx*t+(a.wob?Math.sin(a.t*3+a.rot)*a.wob*t:0),a.y+=a.vy*t,a.z+=a.vz*t,a.y<.03&&a.vy<0&&(a.bounce||a.stick)&&(a.y=.03,a.bounce?(a.vy*=-a.bounce,a.vx*=.6,a.vz*=.6,a.vr*=.5):a.vy=a.vx=a.vz=a.g=a.vr=0)}a.rot+=a.vr*t}i.length=n}draw(){let t=this.flat,e=this.air,i=this.over;t.n=e.n=i.n=0;for(let n of this.L){if(n.wait>0)continue;let s=n.t/n.life,a=1-(1-s)**(1/Math.max(.05,1-n.grow)),o=as(n.s0,n.s1,n.grow?a:s),l=n.a*(s<n.in?s/n.in:1)*(s>n.out?1-(s-n.out)/(1-n.out):1),c=n.fr>1?n.c+(n.loop?(n.t*n.loop+n.rot*9|0)%n.fr:Math.min(n.fr-1,s*n.fr|0)):n.c,h=n.rot;if(n.along){let u=n.vx,d=n.vy*Qi-n.vz*bi;h=Math.atan2(d,u)}(n.flat?t:n.top?i:e).put(n.x,n.y,n.z,h,o*n.asp,o,c,n.flat?1:0,as(n.c0[0],n.c1[0],s),as(n.c0[1],n.c1[1],s),as(n.c0[2],n.c1[2],s),l,n.add,n.hot*(1-s),n.piv,n.bias)}for(let n of this.shapes)n(t,e,i)}clear(){this.L.length=0}flush(){this.flat.done(),this.air.done(),this.over.done()}},ph=r=>r||0,_x={dust:[0,5,.1,1.15,1.45],fall:[1,7,.5,2.2,1.3],boom:[2,4.6,.62,1.25,1.5],puff:[3,3.5,.62,1.05,1.3],streak:[4,4.2,.2,.85,1.3],spray:[5,3.6,.55,.75,1.15],fire:[6,2.6,.62,.9,1]},vx=`attribute vec4 aP,aS,aC,aD; varying vec2 vA,vB,vU; varying vec4 vC,vD; varying float vK; void main(){ vU=position.xy+.5; float c=cos(aP.w), s=sin(aP.w); vec2 q=position.xy*vec2(aS.x,abs(aS.x)); q=vec2(q.x*c-q.y*s,q.x*s+q.y*c); q.y+=aS.w; vec3 w=aP.xyz+vec3(q.x,q.y*${Qi.toFixed(6)},-q.y*${bi.toFixed(6)}); vec3 e=normalize(cameraPosition-w); if(w.y<.05) w+=e*((.05-w.y)/e.y);
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); gl_Position.z-=.012*gl_Position.w; float row=floor(aS.y+.5), f=floor(aS.z), g=row>5.5?mod(f+1.,16.):min(f+1.,15.); vK=aS.z-f; vec2 uv=clamp(vec2(position.x+.5,.5-position.y),vec2(.01),vec2(.99)); vA=(vec2(f,row)+uv)/vec2(16.,7.); vB=(vec2(g,row)+uv)/vec2(16.,7.); vC=aC; vD=aD; }`,yx="uniform sampler2D tA; varying vec2 vA,vB,vU; varying vec4 vC,vD; varying float vK; void main(){ vec4 t=mix(texture2D(tA,vA),texture2D(tA,vB),vK); vec2 q=abs(vU-vec2(.5,.52))/vec2(.5,.5); q*=q; q*=q; t*=1.-smoothstep(.50,.98,pow(q.x+q.y,.25)+(.45-t.a)*.34); float a=t.a; if(a<.006) discard; float l=smoothstep(.42,.98,t.r/max(a,.01)), h=t.g*vD.w; vec3 c=mix(vD.rgb,vC.rgb,l)*a; vec3 e=vec3(smoothstep(.0,.40,h),smoothstep(.14,.78,h)*.95,smoothstep(.50,1.05,h)*.8); float k=min(1.,h*1.7); c=c*(1.-k*.85)+e; gl_FragColor=vec4(c,a*(1.-k*.45))*vC.a; }",dl=class{constructor(t,e){this.cap=e,this.L=[];let i=this.g=new pn;i.setAttribute("position",new Zt(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),i.setIndex([0,1,2,0,2,3]);for(let n of["aP","aS","aC","aD"]){let s=this[n]=new Gi(new Float32Array(e*4),4);s.setUsage(Hs),i.setAttribute(n,s)}this.m=new le(i,new Ae({vertexShader:vx,fragmentShader:yx,uniforms:{tA:{value:t}},side:He,transparent:!0,depthWrite:!1,blending:Bs,blendSrc:mn,blendDst:jn,blendSrcAlpha:zs,blendDstAlpha:mn,toneMapped:!1})),this.m.frustumCulled=!1,this.m.renderOrder=19}add(t,e,i,n,s,a={}){this.L.length>=this.cap&&this.L.shift();let o=_x[t],l={K:o,x:e,y:i,z:n,s,vx:0,vy:0,vz:0,t:0,wait:0,a:1,rot:0,fl:Zi()<.4?-1:1,grow:0,heat:t==="boom"||t==="fire"?1:0,f0:t==="fire"?Zi()*16:0,...a};return l.life=(a.life||1)*o[3],l.c0=os(a.c0||"#efe6d2"),l.c1=os(a.c1||"#8d7f68"),this.L.push(l),l}update(t){let e=this.L,i=0;for(let n of e){if(n.wait>0){n.wait-=t,e[i++]=n;continue}if(n.t+=t,n.t>=n.life)continue;let s=Math.exp(-2.2*t);n.vx*=s,n.vz*=s,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,e[i++]=n}e.length=i}flush(){let t=this.L,e=this.aP.array,i=this.aS.array,n=this.aC.array,s=this.aD.array,a=0;t.length>1&&t.sort((o,l)=>o.z-l.z);for(let o of t){if(o.wait>0)continue;let l=a++*4,[c,h,u,,d]=o.K,f=o.t/o.life,p=o.s*(1+o.grow*f);e[l]=o.x,e[l+1]=o.y,e[l+2]=o.z,e[l+3]=o.rot,i[l]=h*p*o.fl,i[l+1]=c,i[l+2]=c===6?(o.f0+o.t*17)%16:Math.min(14.99,15*f**(1/d)),i[l+3]=u*p,n[l]=o.c0[0],n[l+1]=o.c0[1],n[l+2]=o.c0[2],n[l+3]=o.a*(c===6?fh(o.t*9,0,1)*fh((o.life-o.t)*4,0,1):fh(o.t*30,.3,1)),s[l]=o.c1[0],s[l+1]=o.c1[1],s[l+2]=o.c1[2],s[l+3]=o.heat}this.g.instanceCount=a;for(let o of["aP","aS","aC","aD"]){let l=this[o];l.clearUpdateRanges(),a&&(l.addUpdateRange(0,a*4),l.needsUpdate=!0)}this.m.visible=a>0}clear(){this.L.length=0}},rs=18,fl=class{constructor(t=14){this.cap=t,this.L=[];let e=t*rs*2,i=[];for(let s=0;s<t;s++)for(let a=0;a<rs-1;a++){let o=(s*rs+a)*2;i.push(o,o+1,o+2,o+2,o+1,o+3)}let n=this.g=new be;this.p=new Zt(new Float32Array(e*3),3),this.c=new Zt(new Float32Array(e*4),4),this.e=new Zt(new Float32Array(e*2),2);for(let s of[this.p,this.c,this.e])s.setUsage(Hs);n.setAttribute("position",this.p),n.setAttribute("aC",this.c),n.setAttribute("aE",this.e),n.setIndex(i),this.m=new le(n,new Ae({vertexShader:"attribute vec4 aC; attribute vec2 aE; varying vec4 vC; varying vec2 vE; void main(){ vC=aC; vE=aE; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); gl_Position.z-=.004*gl_Position.w; }",fragmentShader:"varying vec4 vC; varying vec2 vE; void main(){ float x=vE.x, o=vE.y, body=pow(x,1.6)*(1.-smoothstep(.90,1.,x)), edge=smoothstep(.70,.90,x)*(1.-smoothstep(.92,1.,x)); float a=(body*.8+edge)*o*sqrt(o)*vC.a; vec3 c=mix(vC.rgb,vec3(1.),edge*.8*o); gl_FragColor=vec4(c*a,a*.35); }",side:He,transparent:!0,depthWrite:!1,blending:Bs,blendSrc:mn,blendDst:jn,blendSrcAlpha:zs,blendDstAlpha:mn,toneMapped:!1})),this.m.frustumCulled=!1,this.m.renderOrder=21}push(t,e,i,n,s,a,o=.2){let l=this.L.find(c=>c.key===t);if(!l){if(n<.05||this.L.length>=this.cap)return;l={key:t,S:[],col:s,keep:o},this.L.push(l)}l.live=1,l.S.unshift({t:0,k:n,a:e.slice(),b:i.slice()}),l.S.length>24&&l.S.pop()}update(t){let e=0,i=this.p.array,n=this.c.array,s=this.e.array;this.L=this.L.filter(a=>{for(let o of a.S)o.t+=t;if(!a.live)for(let o of a.S)o.t+=t*.5;for(a.live=0;a.S.length&&a.S[a.S.length-1].t>a.keep;)a.S.pop();return a.S.length>0});for(let a of this.L){let o=a.S,l=o.length-1;if(!(l<1)){for(let c=0;c<rs;c++){let h=c/(rs-1)*l,u=Math.min(l-1,h|0),d=h-u,f=o[Math.max(0,u-1)],p=o[u],_=o[u+1],x=o[Math.min(l,u+2)],g=d*d,v=g*d,b=-.5*v+g-.5*d,M=1.5*v-2.5*g+1,T=-1.5*v+2*g+.5*d,E=.5*v-.5*g,m=(e*rs+c)*2,w=as(p.t,_.t,d)/a.keep,C=as(p.k,_.k,d);for(let A=0;A<3;A++)i[m*3+A]=f.a[A]*b+p.a[A]*M+_.a[A]*T+x.a[A]*E,i[m*3+3+A]=f.b[A]*b+p.b[A]*M+_.b[A]*T+x.b[A]*E;for(let[A,D]of[[0,1],[1,0]])n[(m+A)*4]=a.col[0],n[(m+A)*4+1]=a.col[1],n[(m+A)*4+2]=a.col[2],n[(m+A)*4+3]=C,s[(m+A)*2]=D,s[(m+A)*2+1]=Math.max(0,1-w)}e++}}if(this.m.visible=e>0,this.g.setDrawRange(0,e*(rs-1)*6),e)for(let a of[this.p,this.c,this.e])a.needsUpdate=!0}clear(){this.L.length=0}},Mx=`attribute vec4 aA,aB; attribute vec3 aT; varying vec2 vQ; varying vec4 vB; varying vec3 vT; varying float vW; void main(){ vec2 q=position.xy*vec2(aA.w,aB.w); vec3 w=aA.xyz+vec3(q.x,q.y*${Qi.toFixed(6)},-q.y*${bi.toFixed(6)}); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); vQ=position.xy+.5; vB=aB; vT=aT; vW=aA.w/aB.w; }`,Sx=`varying vec2 vQ; varying vec4 vB; varying vec3 vT; varying float vW; void main(){ vec2 p=(vQ-.5)*vec2(vW,1.); vec2 d=abs(p)-vec2(vW*.5-.5,0.); float r=length(max(d,0.))-.5; float aa=fwidth(r)*1.2, o=smoothstep(aa*.5,-aa*.5,r); if(o<.01) discard; float inn=smoothstep(aa,-aa*.2,r+.20); float x=clamp((vQ.x*vW-.22)/(vW-.44),0.,1.);
 vec3 bg=vec3(.055,.05,.05), c=vT*(1.18-.55*smoothstep(.35,.85,1.-vQ.y))+.22*smoothstep(.60,.72,vQ.y)*smoothstep(.86,.74,vQ.y); vec3 col=mix(bg,x<vB.x?c:(x<vB.y?vec3(1.,.95,.82):vec3(.16,.14,.13)),inn); float n=vB.z; if(n>1.){ float q=fract(x*n); col*=1.-.35*inn*step(q,.05*n/vW*1.6); } gl_FragColor=vec4(col,o); }`,pl=class{constructor(t=90){this.cap=t;let e=this.g=new pn;e.setAttribute("position",new Zt(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),e.setIndex([0,1,2,0,2,3]);for(let[i,n]of[["aA",4],["aB",4],["aT",3]]){let s=this[i]=new Gi(new Float32Array(t*n),n);s.setUsage(Hs),e.setAttribute(i,s)}this.m=new le(e,new Ae({vertexShader:Mx,fragmentShader:Sx,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.m.frustumCulled=!1,this.m.renderOrder=40,this.n=0}put(t,e,i,n,s,a,o,l,c){if(this.n>=this.cap)return;let h=this.n++;this.aA.array.set([t,e,i,n],h*4),this.aB.array.set([a,o,l,s],h*4),this.aT.array.set(c,h*3)}flush(){this.g.instanceCount=this.n;for(let t of["aA","aB","aT"])this[t].needsUpdate=!0;this.m.visible=this.n>0,this.n=0}},bx={block:[[1,0,0,.46],[-1,.1,0,.4],[0,1,0,.27],[0,-1,0,.27],[0,0,1,.33],[.05,0,-1,.31],[.8,.55,.3,.37],[-.5,.2,.85,.36]],shard:[[1,.3,0,.42],[-.9,.2,.2,.3],[.1,1,.2,.2],[-.1,-1,.1,.2],[.2,.3,1,.36],[.1,-.2,-1,.27],[.7,.6,-.5,.31],[-.6,-.3,.8,.3]],lump:[[1,.2,.1,.36],[-1,.15,0,.33],[.1,1,-.1,.31],[0,-1,.2,.29],[.2,.1,1,.35],[-.2,0,-1,.32],[.6,.7,.5,.34],[-.7,.5,-.4,.33],[.5,-.6,.6,.35],[-.3,-.6,-.7,.34]],plank:[[1,.35,.25,1.05],[-1,.3,-.4,1],[0,1,0,.075],[0,-1,0,.075],[0,.05,1,.17],[0,0,-1,.16]],tile:[[1,0,.06,.36],[-1,0,0,.33],[0,1,0,.06],[0,-1,0,.06],[0,0,1,.42],[.1,0,-1,.36],[.7,0,.72,.37]]},On=(r,t,e)=>{let i=Math.sin(r*127.1+t*311.7+e*74.7)*43758.5453;return i-Math.floor(i)},Qd=(r,t,e)=>{let i=Math.floor(r),n=Math.floor(t),s=Math.floor(e),a=r-i,o=t-n,l=e-s,c=p=>p*p*(3-2*p),h=c(a),u=c(o),d=c(l),f=as;return f(f(f(On(i,n,s),On(i+1,n,s),h),f(On(i,n+1,s),On(i+1,n+1,s),h),u),f(f(On(i,n,s+1),On(i+1,n,s+1),h),f(On(i,n+1,s+1),On(i+1,n+1,s+1),h),u),d)};function wx(r,t,e){let i=bx[r].map(([_,x,g,v])=>{let b=Math.hypot(_,x,g);return[_/b,x/b,g/b,v]}),n=r==="plank"||r==="tile",s=r==="plank"?[1.1,.16,.2]:r==="tile"?[.4,.12,.4]:[1,1,1],a=n?26:13,o=r==="plank"?.008:r==="tile"?.006:.026,l=(_,x,g)=>{_*=s[0],x*=s[1],g*=s[2];let v=Math.hypot(_,x,g);_/=v,x/=v,g/=v;let b=0,M=0,T=0;for(let[P,H,G,q]of i){let O=(_*P+x*H+g*G)/q;O<=0||(b+=O**a,O>M?(T=M,M=O):O>T&&(T=O))}let E=b**(-1/a),m=Math.max(0,1-(M-T)/M/.14),w=_*E,C=x*E,A=g*E,D=Qd(w*5+t,C*5,A*5)-.5+(Qd(w*13,C*13+t,A*13)-.5)*.5,N=1-o*(m*2.2*(1-D)-D*1.6)/Math.max(.1,E);return w*=N,C*=N,A*=N,r==="tile"&&(C-=A*0+w*w*.75-.04),[w,C,A,m]},c=new Rr(1,e),h=c.attributes.position,u=c.attributes.normal,d=new Float32Array(h.count),f=[],p=[];for(let _=0;_<h.count;_++){let x=h.getX(_),g=h.getY(_),v=h.getZ(_),b=Math.hypot(x,g,v),M=[x/b,g/b,v/b],T=Math.abs(M[1])<.9?[M[2],0,-M[0]]:[0,-M[2],M[1]],E=Math.hypot(...T),m=T.map(O=>O/E),w=[M[1]*m[2]-M[2]*m[1],M[2]*m[0]-M[0]*m[2],M[0]*m[1]-M[1]*m[0]],C=.035,A=l(...M),D=l(M[0]+m[0]*C,M[1]+m[1]*C,M[2]+m[2]*C),N=l(M[0]-m[0]*C,M[1]-m[1]*C,M[2]-m[2]*C),P=l(M[0]+w[0]*C,M[1]+w[1]*C,M[2]+w[2]*C),H=l(M[0]-w[0]*C,M[1]-w[1]*C,M[2]-w[2]*C);for(let O=0;O<3;O++)f[O]=D[O]-N[O],p[O]=P[O]-H[O];let G=[f[1]*p[2]-f[2]*p[1],f[2]*p[0]-f[0]*p[2],f[0]*p[1]-f[1]*p[0]],q=Math.hypot(...G)*(G[0]*A[0]+G[1]*A[1]+G[2]*A[2]<0?-1:1);h.setXYZ(_,A[0],A[1],A[2]),u.setXYZ(_,G[0]/q,G[1]/q,G[2]/q),d[_]=A[3]}return c.setAttribute("aE",new Zt(d,1)),c.deleteAttribute("uv"),c}var Ex=`varying vec3 vO; varying float vE; float rh(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); } float rn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(rh(i),rh(i+vec3(1,0,0)),f.x),mix(rh(i+vec3(0,1,0)),rh(i+vec3(1,1,0)),f.x),f.y),mix(mix(rh(i+vec3(0,0,1)),rh(i+vec3(1,0,1)),f.x),mix(rh(i+vec3(0,1,1)),rh(i+1.),f.x),f.y),f.z); }
`,Tx={stone:`float n1=rn(vO*3.2+vS), n2=rn(vO*8.+4.), n3=rn(vO*20.); float ck=1.-smoothstep(.0,.05,abs(rn(vO*2.4+vS+9.)-.5)); float hgt=n2*.022+n3*.006-ck*.02; float ew=smoothstep(.35,.95,vE+(n2-.5)*.5);
 vec3 dc=diffuseColor.rgb*(.74+.36*n1+.16*(n3-.5)); dc=mix(dc,dc*vec3(1.06,.98,.86),n2); dc=mix(dc,dc*1.32+.015,ew*.8); dc*=1.-.38*ck*(1.-ew);`,wood:`float w=rn(vec3(vO.x*1.6,vO.y*9.,vO.z*9.)+3.); float gr=rn(vec3(vO.x*2.2,vO.y*40.,vO.z*46.+w*7.)); float n2=rn(vec3(vO.x*7.,vO.yz*70.)); float ew=smoothstep(.45,1.,vE+(n2-.5)*.6), en=smoothstep(.80,.95,abs(vO.x)); float hgt=gr*.020+n2*.008;
 vec3 dc=diffuseColor.rgb*(.55+.75*gr+.25*(n2-.5)); dc=mix(dc,dc*1.6+vec3(.05,.035,.015),max(ew*.5,en*.8)); dc*=1.-.35*smoothstep(.62,.8,w);`,tile:"float n1=rn(vO*4.+vS), n2=rn(vO*17.), n3=rn(vO*46.); float ew=smoothstep(.35,.95,vE+(n2-.5)*.8); float hgt=n2*.014+n3*.008; vec3 dc=diffuseColor.rgb*(.62+.55*n1+.2*(n3-.5)); dc=mix(dc,vec3(.36,.20,.13)*(.7+.6*n2),ew*.85); dc*=1.-.3*smoothstep(.55,.8,rn(vO*7.+5.));"};function Ax(r){let t=new fn({roughness:r==="tile"?.55:.93,metalness:0});return t.onBeforeCompile=e=>{e.vertexShader=`attribute float aE; varying vec3 vO; varying float vE,vS;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vO=position; vE=aE; vS=fract(instanceColor.r*431.)*40.;`),e.fragmentShader=`varying float vS;
`+Ex+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Tx[r]+" diffuseColor.rgb=dc;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 { vec3 px=dFdx(-vViewPosition), py=dFdy(-vViewPosition), r1=cross(py,normal), r2=cross(normal,px); float dt=dot(px,r1); vec2 dh=clamp(vec2(dFdx(hgt),dFdy(hgt)),-.02,.02)*1.4; normal=normalize(abs(dt)*normal-sign(dt)*(dh.x*r1+dh.y*r2)); }`)},t.customProgramCacheKey=()=>"rub"+r,t}var Rx=new Wt,Cx=new Te,Ix=new ii,Px=new F,Lx=new F,ml=class{constructor(t=90,e=1){let i=[["block","stone"],["shard","stone"],["lump","stone"],["plank","wood"],["tile","tile"]],n={};this.sets=i.map(([s,a],o)=>{let l=new Rn(wx(s,o*3.7+1,e?4:2),n[a]||(n[a]=Ax(a)),Math.ceil(t/4));return l.instanceColor=new Gi(new Float32Array(l.count*3),3),l.castShadow=!0,l.frustumCulled=!1,l.visible=!1,{m:l,L:[],cap:l.count,k:[.42,.34,.6,.22,.2][o]}}),this.groups=this.sets.map(s=>s.m),this.live=0}add(t,e){let i=this.sets[t==="plank"?3:t==="tile"?4:t%3];i.L.length>=i.cap&&i.L.shift();let n=.8+Zi()*.4;Qs.set(e.c||"#8a8272"),i.L.push({t:0,life:2.6+Zi()*1.4,rx:Zi()*6,ry:Zi()*6,rz:Zi()*6,wx:(Zi()-.5)*16,wy:(Zi()-.5)*16,wz:(Zi()-.5)*16,s:.2,...e,C:[Qs.r*n,Qs.g*n,Qs.b*n]})}demo(){for(let t=0;t<5;t++)this.add(t===3?"plank":t===4?"tile":t,{x:t*2-4,y:1,z:0,vx:0,vy:0,vz:0,s:.3})}clear(){for(let t of this.sets)t.L.length=0;this.update(0)}update(t){for(let e of this.sets){let i=0,n=e.L;for(let s=0;s<n.length;s++){let a=n[s];if(a.t+=t,a.t>a.life)continue;a.vy-=15*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t;let o=a.s*e.k;a.y<o&&a.vy<0&&(a.y=o,a.vy*=-.34,a.vx*=.55,a.vz*=.55,a.wx*=.45,a.wy*=.45,a.wz*=.45,Math.abs(a.vy)<.5&&(a.vy=0)),a.rx+=a.wx*t,a.ry+=a.wy*t,a.rz+=a.wz*t;let l=a.t>a.life-.5?(a.life-a.t)/.5:1;e.m.setMatrixAt(i,Rx.compose(Px.set(a.x,a.y-(1-l)*.1,a.z),Cx.setFromEuler(Ix.set(a.rx,a.ry,a.rz)),Lx.setScalar(a.s*l))),e.m.instanceColor.array.set(a.C,i*3),n[i++]=a}n.length=i,e.m.count=i,e.m.visible=i>0,i&&(e.m.instanceMatrix.needsUpdate=e.m.instanceColor.needsUpdate=!0)}}},jr=class{constructor(){let e=[],i=[];for(let s=0;s<=14;s++)for(let a=0;a<=28;a++){let o=s/14,l=a/28*6.2832;e.push(Math.cos(l)*o,0,Math.sin(l)*o)}for(let s=0;s<14;s++)for(let a=0;a<28;a++){let o=s*29+a;i.push(o,o+29,o+1,o+1,o+29,o+30)}let n=new be;n.setAttribute("position",new Zt(new Float32Array(e),3)),n.setIndex(i),this.u={uK:{value:0},uA:{value:1},uT:{value:0},uC:{value:new It("#d9c08a")}},this.m=new le(n,new Ae({uniforms:this.u,side:He,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:"uniform float uK,uT; varying vec2 vP; varying float vH; void main(){ vP=position.xz; float r=length(position.xz); vec3 p=position; float open=smoothstep(0.,.55,uK); p.xz*=.25+.75*open; float drop=smoothstep(.45,1.,uK); float belly=(1.-r*r)*.34*(1.-drop)+sin(position.x*9.+uT*14.)*.05*(1.-drop); float lie=.10+.13*max(0.,sin(position.x*7.3+1.)*sin(position.z*8.1))*(1.-r*.4); p.y=mix(belly+.02*r,lie,drop); vH=p.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"uniform float uA; uniform vec3 uC; varying vec2 vP; varying float vH; void main(){ vec2 q=mat2(.7071,.7071,-.7071,.7071)*vP*6.5; vec2 f=abs(fract(q)-.5); float d=min(f.x,f.y), kn=length(f); float w=.075; float r=length(vP); float mesh=max(smoothstep(w,w*.55,d),smoothstep(.17,.12,kn))*step(r,.95); float an=atan(vP.y,vP.x), rd=abs(r-.945), hem=smoothstep(.042,.030,rd); float k=2.5465, wd=length(vec2((fract(an*k)-.5)/k,r-.945)), lead=smoothstep(.062,.050,wd); float rope=max(max(mesh,hem),lead); if(r>1.||rope<.05) discard; float tw=.78+.22*sin((q.x+q.y)*42.); float sh=.70+.5*(1.-min(d/w,1.)*.8); vec3 c=pow(uC,vec3(.4545)); vec3 col=c*tw*sh; col=mix(col,c*vec3(.86,.78,.66)*(.72+.2*sin(an*110.+(r-.945)*70.)+.3*(1.-rd/.042)),hem); vec2 l=vec2((fract(an*k)-.5)/k,r-.945)/.056; col=mix(col,vec3(.36,.35,.36)*(.65+.75*smoothstep(1.1,0.,length(l-vec2(-.3,-.35)))),lead); gl_FragColor=vec4(col,rope*uA); }"})),this.m.frustumCulled=!1,this.m.renderOrder=18}};var jd={rootwater:{name:"Rootwater",stone:"#a09c94",pall:["#a79c88","#d0c6b2"],sun:[-.62,.72,.3],sunC:"#ffdcaa",sunK:3.7,env:[[.42,.56,.62],[.74,.8,.66],[.2,.24,.12]],envK:1.05,rim:[.34,.36,.3],water:{deep:[1.15,.42,.5],scat:[.02,.085,.07],sky:[.42,.62,.62],sun:[1,.92,.7]},dust:"#d6c496",bits:["#5f7a35","#7d9440","#8a7a4a"],air:"leaf",airC:["#7f9a45","#a8a24e","#5d7d3a"],mist:"#b9c7b0"},larchfall:{name:"Larchfall",stone:"#9d9890",pall:["#a5988c","#d2c4b6"],sun:[-.55,.62,.36],sunC:"#ffd09a",sunK:4.1,env:[[.52,.56,.72],[.98,.78,.56],[.26,.18,.11]],envK:1.08,rim:[.6,.46,.3],water:{deep:[.95,.42,.34],scat:[.022,.07,.085],sky:[.66,.58,.52],sun:[1,.78,.5]},dust:"#e2be8c",bits:["#c4762c","#d39a34","#8b5a2c"],air:"leaf",airC:["#d9882f","#e2ad3c","#b5541f"],mist:"#dcc3a0"},lanternrow:{name:"Lantern Row",stone:"#948c86",pall:["#8c909a","#c6cad2"],sun:[-.42,.8,-.3],sunC:"#dfe8fb",sunK:4,env:[[.34,.42,.6],[.92,.76,.62],[.34,.26,.2]],envK:1.6,rim:[.46,.58,.82],water:{deep:[.9,.55,.42],scat:[.01,.03,.06],sky:[.34,.42,.66],sun:[.75,.85,1]},dust:"#c2bdb8",bits:["#7d7872","#5e5a58","#94826a"],air:"snow",airC:["#dfe8f5","#c8d6ea","#ffffff"],mist:"#7484a6"}};var js="#2b78f0",gl="#e2412e";var tf=(r,t,e)=>r<t?t:r>e?e:r,xl=class{constructor(){this.d=new Uint8Array(en*4),this.tex=new _e(this.d,tn,cs,ue),this.tex.minFilter=this.tex.magFilter=fe,this.tex.needsUpdate=!0,this.want=new Uint8Array(en),this.L=new Float32Array(en),this.G=new Float32Array(en),this.B=new Float32Array(en),this.A=new Float32Array(en),this.cov=new Float32Array(en),this.on=!1,this.k=0,this.t=0,this.drops=[],this.busy=!1,this.key=""}show(t,e,i){let n=i.card+t.es.length;(!this.on||i.card!==this.card)&&(this.t=0,this.on=!0,this.card=i.card,this.key=""),(n!==this.key||t.tick-this.at>5)&&(this.key=n,this.at=t.tick,El(t,e,i.card,this.want));let s=Math.floor(e?tn-i.x:i.x),a=Math.floor((e?i.y:cs-i.y)-(Ki[i.card].where==="river"?0:1e-6));this.i=s,this.j=a,this.cov.fill(0);for(let[o,l,c]of Bh(i.card)){let h=s+o,u=a+l;h>=0&&u>=0&&h<tn&&u<cs&&(this.cov[u*tn+h]=c)}}open(t,e,i){(!this.on||i!==this.card)&&(this.t=0,this.on=!0,this.card=i,this.key="",this.i=9,this.j=cs);let n=i+t.es.length;(n!==this.key||t.tick-this.at>5)&&(this.key=n,this.at=t.tick,El(t,e,i,this.want)),this.cov.fill(0)}hide(){this.on=!1}drop(t,e,i,n=2,s=1){this.drops.length>7&&this.drops.shift(),this.drops.push({i:Math.floor(t+9)+.5,j:Math.floor(e+16)+.5,x:t+9,y:e+16,mine:i,r:n,k:s,t:0})}update(t){this.t+=t;let{L:e,G:i,B:n,A:s,d:a}=this;if(this.k+=((this.on?1:0)-this.k)*Math.min(1,t*(this.on?16:11)),!(this.k>.004||this.drops.length))return this.busy&&(this.busy=!1,e.fill(0),i.fill(0),a.fill(0),this.tex.needsUpdate=!0),!1;this.busy=!0,n.fill(0),s.fill(0);let c=0;for(let h of this.drops){h.t+=t;let u=h.t/(.3+h.r*.085);if(u>=1)continue;this.drops[c++]=h;let d=h.r*(1-(1-u)*(1-u))+.3,f=h.mine?n:s,p=Math.ceil(h.r+1);for(let _=-p;_<=p;_++)for(let x=-p;x<=p;x++){let g=Math.floor(h.i)+_,v=Math.floor(h.j)+x;if(g<0||v<0||g>=tn||v>=cs)continue;let b=Math.hypot(g+.5-h.x,v+.5-h.y),M=tf(1-Math.abs(b-d)/.95,0,1)*(1-u*u)*h.k,T=v*tn+g;M>f[T]&&(f[T]=M)}}this.drops.length=c;for(let h=0;h<en;h++){let u=h%tn,d=h/tn|0,f=this.on&&this.want[h]?1:0;if(f&&this.t<1){let x=Math.hypot(u-this.i,(d-this.j)*.8);f=tf((this.t-x*.011)/.1,0,1)}e[h]+=(f-e[h])*Math.min(1,t*(f>e[h]?40:14));let p=this.on?this.cov[h]:0;i[h]+=(p-i[h])*Math.min(1,t*(p>i[h]?34:11));let _=h*4;a[_]=e[h]*255,a[_+1]=i[h]*255,a[_+2]=n[h]*255,a[_+3]=s[h]*255}return this.tex.needsUpdate=!0,!0}};var mh=83,_l=120,Dx="attribute vec4 skinIndex, skinWeight; uniform highp sampler2D tBones; uniform int uStart; vec4 cM0, cM1, cM2;",ef=`{ int r=uStart+gl_InstanceID; ivec4 k=ivec4(skinIndex+.5)*3+5; vec4 w=skinWeight/max(dot(skinWeight,vec4(1.)),1e-4);
cM0=texelFetch(tBones,ivec2(k.x,r),0)*w.x+texelFetch(tBones,ivec2(k.y,r),0)*w.y+texelFetch(tBones,ivec2(k.z,r),0)*w.z+texelFetch(tBones,ivec2(k.w,r),0)*w.w;
cM1=texelFetch(tBones,ivec2(k.x+1,r),0)*w.x+texelFetch(tBones,ivec2(k.y+1,r),0)*w.y+texelFetch(tBones,ivec2(k.z+1,r),0)*w.z+texelFetch(tBones,ivec2(k.w+1,r),0)*w.w;
cM2=texelFetch(tBones,ivec2(k.x+2,r),0)*w.x+texelFetch(tBones,ivec2(k.y+2,r),0)*w.y+texelFetch(tBones,ivec2(k.z+2,r),0)*w.z+texelFetch(tBones,ivec2(k.w+2,r),0)*w.w; }`,Nx="{ vec4 p=vec4(transformed,1.); transformed=vec3(dot(cM0,p),dot(cM1,p),dot(cM2,p)); }",_n=r=>`#include <${r}>`,vl=class{constructor(t){this.scene=t,this.data=new Float32Array(mh*_l*4),this.tex=new _e(this.data,mh,_l,ue,Je),this.tex.minFilter=this.tex.magFilter=fe,this.tex.needsUpdate=!0,this.kinds=new Map,this.live=0,this.box=new vi(new F,100)}kind(t,e,i){let n=this.kinds.get(t);if(n)return n;let s=e.geo,a=s.index.array,o=this.lods?.[t],l=s.index,c=null;if(o){let p=a.length,_=o[0].length,x=o[1].length,g=new Uint16Array(p+_+x);g.set(a),g.set(o[0],p),g.set(o[1],p+_),l=new Zt(g,1),c=[[0,p],[p,_],[p+_,x]]}let h=p=>{let _=new pn;for(let x of["position","normal","uv","skinIndex","skinWeight"])_.setAttribute(x,s.attributes[x]);return _.setIndex(l),_.instanceCount=0,_.boundingSphere=this.box,_},u=this.mesh(h(),$r(i,{crowd:1}),!0),d=this.mesh(h(),$r(i,{crowd:1}),!1),f=this.mesh(h(),new An({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2}),!1);if(c){let p=(_,x)=>_.geometry.setDrawRange(c[x][0],c[x][1]);for(let _ of[u,d,f])p(_,this.fine?0:1);u.onBeforeShadow=()=>p(u,2),u.onAfterShadow=()=>p(u,this.fine?0:1)}return d.material.transparent=!0,d.renderOrder=3,f.renderOrder=2,f.material.transparent=!0,this.scene.add(u,d,f),this.kinds.set(t,n={name:t,model:e,solid:u,ghost:d,pre:f,live:[]}),n}mesh(t,e,i){let n=new le(t,e),s={value:0},a={value:this.tex},o=(l,c)=>(l.uniforms.uStart=s,l.uniforms.tBones=a,l.vertexShader.replace(_n("common"),`${_n("common")}
${Dx}${c?`
flat varying vec4 cA, cB, cC, cD, cE;`:""}`).replace(_n("skinbase_vertex"),ef+(c?`
{ int r=uStart+gl_InstanceID; cA=texelFetch(tBones,ivec2(0,r),0); cB=texelFetch(tBones,ivec2(1,r),0); cC=texelFetch(tBones,ivec2(2,r),0); cD=texelFetch(tBones,ivec2(3,r),0); cE=texelFetch(tBones,ivec2(4,r),0); }`:"")).replace(_n("skinnormal_vertex"),"objectNormal=vec3(dot(cM0.xyz,objectNormal),dot(cM1.xyz,objectNormal),dot(cM2.xyz,objectNormal));").replace(_n("skinning_vertex"),Nx));if(e.isMeshStandardMaterial){let l=e.onBeforeCompile;e.onBeforeCompile=(c,h)=>{l(c,h),c.vertexShader=o(c,!0)},e.customProgramCacheKey=()=>"crowd1"}else e.onBeforeCompile=l=>{l.vertexShader=o(l,!1).replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 0").replace(_n("begin_vertex"),ef+`
`+_n("begin_vertex"))},e.customProgramCacheKey=()=>"crowdP1";if(i){let l=new Ns({depthPacking:Ac});l.onBeforeCompile=c=>{c.vertexShader=o(c,!1).replace(_n("project_vertex"),`if(texelFetch(tBones,ivec2(4,uStart+gl_InstanceID),0).w<.5) transformed=vec3(0.,-90.,0.);
${_n("project_vertex")}`)},l.customProgramCacheKey=()=>"crowdD1",n.customDepthMaterial=l,n.castShadow=!0}return n.receiveShadow=i,n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.visible=!1,n.userData.start=s,n}make(t){let e=this.kinds.get(t),i=ih(e.model),n=new Ke;n.castShadow=!0;for(let c of i.bones)c.matrixAutoUpdate=!1;let s=i.bones.length,a={mesh:n,...i,model:e.model,par:e.model.bones.map(c=>c[1]),W:new Float32Array(s*12)},o=c=>({value:c}),l={uTeam:o(new It),uFlash:o(0),uFlashCol:o(new It(1,1,1)),uDis:o(0),uTint:o(new Bt(1,1,1,0)),uSun:o(1),uGhost:o(0),uGlow:o(1),uGain:o(new Bt(1,1,1,.05))};return n.material={userData:{u:l}},{u:a,un:l,K:e,mat:{}}}add(t){t.K.live.push(t),this.live++}remove(t){let e=t.K.live,i=e.indexOf(t);i>=0&&(e[i]=e[e.length-1],e.pop(),this.live--)}solve(t){let e=t.W,i=t.bones,n=t.par,s=t.mesh,a=s.quaternion,o=s.scale,l=s.position,c=a.x,h=a.y,u=a.z,d=a.w,f=(1-2*(h*h+u*u))*o.x,p=2*(c*h-u*d)*o.y,_=2*(c*u+h*d)*o.z,x=l.x,g=2*(c*h+u*d)*o.x,v=(1-2*(c*c+u*u))*o.y,b=2*(h*u-c*d)*o.z,M=l.y,T=2*(c*u-h*d)*o.x,E=2*(h*u+c*d)*o.y,m=(1-2*(c*c+h*h))*o.z,w=l.z;for(let C=0,A=0;C<i.length;C++,A+=12){let D=i[C],N=n[C]*12;a=D.quaternion,o=D.scale,l=D.position,c=a.x,h=a.y,u=a.z,d=a.w;let P=l.x,H=l.y,G=l.z,q=(1-2*(h*h+u*u))*o.x,O=2*(c*h-u*d)*o.y,Q=2*(c*u+h*d)*o.z,X=2*(c*h+u*d)*o.x,J=(1-2*(c*c+u*u))*o.y,rt=2*(h*u-c*d)*o.z,gt=2*(c*u-h*d)*o.x,Dt=2*(h*u+c*d)*o.y,Y=(1-2*(c*c+h*h))*o.z,st=f,pt=p,Mt=_,ot=x,Rt=g,Kt=v,Et=b,jt=M,ee=T,kt=E,pe=m,oe=w;N>=0&&(st=e[N],pt=e[N+1],Mt=e[N+2],ot=e[N+3],Rt=e[N+4],Kt=e[N+5],Et=e[N+6],jt=e[N+7],ee=e[N+8],kt=e[N+9],pe=e[N+10],oe=e[N+11]),e[A]=st*q+pt*X+Mt*gt,e[A+1]=st*O+pt*J+Mt*Dt,e[A+2]=st*Q+pt*rt+Mt*Y,e[A+3]=st*P+pt*H+Mt*G+ot,e[A+4]=Rt*q+Kt*X+Et*gt,e[A+5]=Rt*O+Kt*J+Et*Dt,e[A+6]=Rt*Q+Kt*rt+Et*Y,e[A+7]=Rt*P+Kt*H+Et*G+jt,e[A+8]=ee*q+kt*X+pe*gt,e[A+9]=ee*O+kt*J+pe*Dt,e[A+10]=ee*Q+kt*rt+pe*Y,e[A+11]=ee*P+kt*H+pe*G+oe}}row(t,e){let i=t.u,n=t.un,s=i.W,a=this.data,o=i.bones,l=e*mh*4;i.rig?.fresh?i.rig.fresh=0:this.solve(i);let c=n.uTeam.value,h=n.uTint.value,u=n.uGain.value,d=n.uFlashCol.value;a[l]=c.r,a[l+1]=c.g,a[l+2]=c.b,a[l+3]=n.uFlash.value,a[l+4]=h.x,a[l+5]=h.y,a[l+6]=h.z,a[l+7]=h.w,a[l+8]=u.x,a[l+9]=u.y,a[l+10]=u.z,a[l+11]=u.w,a[l+12]=n.uDis.value,a[l+13]=n.uSun.value,a[l+14]=n.uGhost.value,a[l+15]=n.uGlow.value,a[l+16]=d.r,a[l+17]=d.g,a[l+18]=d.b,a[l+19]=i.mesh.castShadow&&!n.uGhost.value&&!n.uDis.value?1:0,l+=20;for(let f=0,p=0;f<o.length;f++,p+=12,l+=12){let _=o[f].userData.at,x=_[0],g=_[1],v=_[2];for(let b=0;b<12;b+=4){let M=s[p+b],T=s[p+b+1],E=s[p+b+2];a[l+b]=M,a[l+b+1]=T,a[l+b+2]=E,a[l+b+3]=s[p+b+3]-M*x-T*g-E*v}}}update(){let t=0;for(let e of this.kinds.values()){let i=e.live,n=t;for(let a=0;a<i.length&&t<_l;a++)i[a].u.mesh.visible&&!(i[a].un.uGhost.value>0)&&this.row(i[a],t++);let s=t;for(let a=0;a<i.length&&t<_l;a++)i[a].u.mesh.visible&&i[a].un.uGhost.value>0&&this.row(i[a],t++);this.set(e.solid,n,s-n),this.set(e.ghost,s,t-s),this.set(e.pre,s,t-s)}this.rows=t,t&&(this.tex.needsUpdate=!0)}set(t,e,i){t.userData.start.value=e,t.geometry.instanceCount=i,t.visible=i>0}at(t,e,i=0,n=0,s=0,a=[0,0,0]){let o=t.u.bones.indexOf(t.u.by[e])*12,l=t.u.W;if(o<0)return null;for(let c=0;c<3;c++)a[c]=l[o+c*4]*i+l[o+c*4+1]*n+l[o+c*4+2]*s+l[o+c*4+3];return a}dispose(){this.tex.dispose();for(let t of this.kinds.values())for(let e of[t.solid,t.ghost,t.pre])e.geometry.dispose(),e.material.dispose(),e.customDepthMaterial?.dispose()}};var Se=(r,t,e)=>r+(t-r)*e,Re=(r,t,e)=>r<t?t:r>e?e:r,Tt=Math.random,B=(r,t)=>r+(t-r)*Tt(),ce=Math.PI,yl=new Te().setFromAxisAngle(new F(1,0,0),-26*ce/180),$i=new ii(0,0,0,"YXZ"),ta=new F,sf=new Te,ea=new Te,rf=new Te,Ux={king:"henry",left:"xbow",right:"lancer"},af={king:3.02,left:2.62,right:2.62},gh={king:[0,.35],left:[0,0],right:[0,0]},of=["bolt","spear","nut","hatchet","cog","fan","log","leash"],Fx={bolt:1.7,spear:1.35,nut:2,hatchet:1.6,cog:1.5,fan:1.5,log:1.5},xh={moss:2.05,monkeys:2.4,swifts:1.8,fox:2.6,hounds:2.4,parrot:2.7,croc:2,goat:3.5,snapper:2.75,tortoise:2.3,trapper:3.4,masked:3,fans:3.1,shields:3.3,kennel:3.3,sergeant:3.65,watch:4.2,cog:2.8,furnace:2.9},lf={moss:1.2,monkeys:1.3,swifts:.7,fox:1.4,hounds:1.35,parrot:1.2,croc:.8,goat:1.9,snapper:2.1,tortoise:1.3,watch:3.6,cog:1.9,furnace:2.2,henry:2.3,xbow:1.7,lancer:1.7};for(let r in xh)["watch","cog","furnace"].includes(r)||(xh[r]*=1.13,lf[r]*=1.13);var Bn=new It,Ox={croc:[1.35,1.85,1.95],snapper:[1.2,1.15,1.05],moss:[1.18,1.16,1.1],trapper:[1.2,1.15,1.1],kennel:[1.2,1.17,1.05],sergeant:[1.15,1.13,1.05]},_h=class{constructor(t,e,{arena:i="rootwater",me:n=0,quality:s=2,sfx:a=()=>{},on:o=()=>{}}={}){this.r=t,this.kit=e,this.me=n,this.sfx=a,this.on=o,this.look=jd[i],this.q=s;let l=this.scene=new Zn,c=this.look;this.ground=new rl(e.ground,e.water,c.water),l.add(this.ground.mesh),this.tiles=new xl,this.ground.u.tG.value=this.tiles.tex,this.cam=new ke(30,1,ji,Sn),this.cam.position.copy(sl),this.cam.lookAt(0,0,0),this.cam.updateMatrixWorld(!0),this.cam.updateProjectionMatrix=()=>{};let h=this.sun=new $n(c.sunC,c.sunK),u=new F(...c.sun).normalize().multiplyScalar(30);h.position.copy(u),l.add(h,h.target);let d=h.shadow.camera;Object.assign(d,{left:-14,right:14,top:15.5,bottom:-15.5,near:8,far:52}),d.updateProjectionMatrix(),h.shadow.bias=-.0012,h.shadow.normalBias=.035,h.shadow.radius=1.6,l.environment=e.env(t,c.env),l.environmentIntensity=c.envK,ai.uRim.value.setRGB(...c.rim),ai.uRimDir.value.set(-c.sun[0]*.5,.75,-.62),ai.uWet.value=1,ai.uDeep.value.set(...c.water.deep),ai.uScat.value.set(...c.water.scat),this.fx=new ul(e.fx,s>1?620:s?380:220),this.fx.k=[.45,.75,1][s],this.bars=new pl,this.rub=new ml(s?100:48,s),this.gas=new dl(e.gas,[44,80,120][s]),this.trails=new fl,this.push=[0,0],l.add(...this.fx.groups,this.gas.m,this.trails.m,this.bars.m,...this.rub.groups),this.fx.shapes.push((f,p,_)=>this.marks(f,p,_)),this.crowd=new vl(l),this.crowd.lods=this.kit.lods,this.pool={},this.ents=new Map,this.dead=[],this.shots=new Map,this.zones=new Map,this.nets=[],this.props=[],this.lights=[],this.bitGeo=this.splitBits(),this.bitPool={},this.t=0,this.shakeK=0,this.kick=[0,0],this.view={cx:0,cy:-.3,hw:9.95,hh:22},this.zoom=1,this.zoomTo=1,this.focus=null,this.dark=1,this.darkTo=1,this.flash=0,this.zoneK=0,this.ghosts=[],this.ghostKey="",this.slow=1,this.S=null,this.air=0,this.ringK=0,this.setQuality(s)}setQuality(t){this.q=t;let e=[512,768,1024][t],i=this.sun;i.castShadow=!0,i.shadow.mapSize.x!==e&&(i.shadow.mapSize.set(e,e),i.shadow.map?.dispose(),i.shadow.map=null),this.fx.k=[.45,.75,1][t]}X(t){return this.me?9-t:t-9}Z(t){return this.me?t-16:16-t}toField(t,e){let i=this.now,n=i.cx+(t/this.w*2-1)*i.hw,s=i.cy+(1-e/this.h*2)*i.hh,[a,o]=wl(n,s,0);return this.me?{x:9-a,y:o+16}:{x:a+9,y:16-o}}toScreen(t,e,i){let n=this.now,[s,a]=ra(t,e,i);return[((s-n.cx)/n.hw+1)/2*this.w,(1-(a-n.cy)/n.hh)/2*this.h]}layout(t,e,i=.06,n=.21){this.w=t,this.h=e;let s=t/e,a=Math.max(9.9/s,29.2/(2*(1-i-n))),o=Math.min(11.7,a*s),l=o/s;this.view={cx:0,cy:Re(l-2*l*n-13.6,-24.6+l,24.6-l),hw:o,hh:l},this.aim()}aim(){let t=this.view,e=this.zoom,i=t.cx+this.kick[0],n=t.cy+this.kick[1];if(this.focus){let l=Re((e-1)/.5,0,1);i=Se(i,this.focus[0],l),n=Se(n,this.focus[1],l)}let s=t.hw/e,a=t.hh/e;i=Re(i,-11.8+s,11.8-s),n=Re(n,-Ji+a,Ji-a),this.now={cx:i,cy:n,hw:s,hh:a};let o=ji/Ui;this.cam.projectionMatrix.makePerspective((i-s)*o,(i+s)*o,(n+a)*o,(n-a)*o,ji,Sn),this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert(),this.ground.u.uView.value.set(i,n,s,a),this.ground.u.uPx.value=2*s/Math.max(1,this.w*this.r.getPixelRatio())}splitBits(){let t=this.kit.units.bits;if(!t)return{};let e=t.model.geo,i=e.attributes.position,n=e.attributes.normal,s=e.attributes.uv,a=e.index.array,o={};return of.forEach((l,c)=>{let h=new Map,u=[],d=[],f=[],p=[];for(let v=0;v<a.length;v+=3){let b=(i.getX(a[v])+i.getX(a[v+1])+i.getX(a[v+2]))/3;if(Math.round(b/2)===c)for(let M=0;M<3;M++){let T=a[v+M],E=h.get(T);E===void 0&&(E=u.length/3,h.set(T,E),u.push(i.getX(T)-c*2,i.getY(T),i.getZ(T)),d.push(n.getX(T),n.getY(T),n.getZ(T)),f.push(s.getX(T),s.getY(T))),p.push(E)}}let _=new be;_.setAttribute("position",new Ee(u,3)),_.setAttribute("normal",new Ee(d,3)),_.setAttribute("uv",new Ee(f,2));let x=u.length/3,g=new Uint8Array(x*4);for(let v=0;v<x;v++)g[v*4]=255;_.setAttribute("skinIndex",new Zt(new Uint8Array(x*4),4)),_.setAttribute("skinWeight",new Zt(g,4,!0)),_.setIndex(p),o[l]=_}),o}bit(t,e){let n=(this.bitPool[t]||(this.bitPool[t]=[])).pop();n||(this.crowd.kind("bit:"+t,{geo:this.bitGeo[t],bones:[["b",-1,[0,0,0]]]},this.kit.units.bits.tex),n=this.crowd.make("bit:"+t),n.un.uGain.value.w=.05,n.u.mesh.userData.k=t,n.u.mesh.userData.o=n),n.un.uTeam.value.set(e?js:gl);let s=n.u.mesh;return s.scale.setScalar(Fx[t]||1.4),s.visible=!0,this.crowd.add(n),s}unbit(t){this.crowd.remove(t.userData.o),this.bitPool[t.userData.k].push(t.userData.o)}take(t,e){let n=(this.pool[t]||(this.pool[t]=[])).pop();if(!n){let a=this.kit.units[t];if(!a)return null;this.crowd.kind(t,a.model,a.tex),n=this.crowd.make(t),n.act=new Js(t,n.u)}n.act.reset();for(let a of n.u.bones)a.scale.setScalar(1),a.position.copy(a.userData.rest);let s=n.un;s.uTeam.value.set(e?js:gl),s.uGain.value.set(...Ox[t]||[1,1,1],.17),s.uFlash.value=0,s.uDis.value=0,s.uGhost.value=0,s.uTint.value.set(1,1,1,0),s.uSun.value=1,s.uGlow.value=1,n.u.mesh.castShadow=!0,n.u.mesh.visible=!0;for(let a of["charge","flat","shell","hill","swim","ground","heat","aim","build","shut","shutT","back"])n.act[a]=a==="heat"||a==="aim"?0:void 0;return this.crowd.add(n),n}give(t,e){this.crowd.remove(e),(this.pool[t]||(this.pool[t]=[])).push(e)}warm(t){this.cards=t;for(let e of t)if(this.kit.units[e]){let i=Math.min(6,(Ki[e]?.n||1)*2),n=[];for(let s=0;s<i;s++)n.push(this.take(e,!0));for(let s of n)this.give(e,s)}for(let e of of){let i=[this.bit(e,!0),this.bit(e,!0),this.bit(e,!1)];for(let n of i)this.unbit(n)}}async prewarm(t=()=>new Promise(e=>setTimeout(e,0))){let e=this.r,i=this.crowd,n=this.ground;for(let f of i.kinds.values()){let p=f.solid.material;e.initTexture(p.map),e.initTexture(p.normalMap),await t()}e.initTexture(n.tC),await t(),e.initTexture(n.tM),e.initTexture(n.tW),await t();let s=[],a=0;for(let[f,p]of i.kinds)for(let _=0;_<3;_++){let x=i.make(f);x.un.uGhost.value=_===2?.8:0,x.un.uDis.value=_===1?.01:0,x.u.mesh.position.set(a%9*2-8,.2,(a/9|0)*2.4-12),i.add(x),s.push(x),a++}let o=new jr;this.scene.add(o.m),this.rub.demo?.();let l=this.kit.topple?["side","king"].map((f,p)=>{let _=new Zr(this.kit.topple[f],{data:new Uint8Array([200,190,170,255]),w:1,h:1},[0,0,1,1],[p*6-3,0,0],1,this.look.stone,this.look.sun);return this.scene.add(_.m),_}):[];for(let f=0;f<60;f++)this.fx.add({x:B(-8,8),z:B(-14,14),y:Tt(),s0:.6,s1:1.2,life:3,c:f&63,a:.5,add:f&1});this.weather(5);let c=new Uint8Array(4),h=e.getContext(),u=()=>{this.frame(.016,0),h.readPixels(0,0,1,1,h.RGBA,h.UNSIGNED_BYTE,c)};u(),await t(),u(),await t();let d=[];for(let f=0;f<7;f++){let p=performance.now();if(u(),d.push(performance.now()-p),d.reduce((_,x)=>_+x)>500)break;await t()}for(let f of l)this.scene.remove(f.m),f.tex.dispose();this.warmT=l;for(let f of s)i.remove(f);for(this.scene.remove(o.m),this.fx.clear?.(),this.gas.clear(),this.trails.clear(),this.rub.clear?.();n.prep(6);)await t();return d.sort((f,p)=>f-p),d[d.length>>1]}sync(t){this.S=t;let e=this.seen||(this.seen=new Set);e.clear();for(let s of t.es){let a=this.ents.get(s.id);a||(a=this.enter(s,t)),e.add(s.id),a.px=a.cx,a.py=a.cy,a.cx=this.X(s.x),a.cy=this.Z(s.y);let o=a.e||(a.e={});o.hp=s.hp,o.max=s.max,o.dep=s.dep,o.hold=s.hold,o.hidden=s.hidden&&!s.rev,o.under=s.under,o.flat=s.flat,o.shell=s.shell,o.hill=s.hill,o.shield=s.shield,o.smax=s.smax,o.ground=s.ground,o.run=s.run,o.slow=s.slow,o.life=s.life,o.lmax=s.lmax,o.haste=s.haste,o.awake=s.awake,o.target=s.target,o.y=s.y,o.x=s.x,o.r=s.r,o.t=s.t,o.swing=s.swing,a.fx=this.me?-s.fx:s.fx,a.fz=this.me?s.fy:-s.fy}for(let[s,a]of this.ents)!e.has(s)&&!a.gone&&(a.gone=1);let i=this.seenP||(this.seenP=new Set);i.clear();for(let s of t.ps){i.add(s.id);let a=this.shots.get(s.id),o=this.X(s.x),l=this.Z(s.y);if(!a){let h=this.ents.get(s.src),u=h?h.tower?af[h.tower]+.9:h.card==="watch"?2.55:h.card==="cog"?1.15:(h.alt||0)+.85:1;a={m:this.bit(s.k,s.team===this.me),k:s.k,x:o,z:l,px:o,pz:l,h0:u,d0:0,u:0,pu:0,t:0,sp:0,n:0},h?.muz&&(a.px=a.x=h.muz[0],a.pz=a.z=h.muz[1]),this.shots.set(s.id,a),a.px=h?h.x:o,a.pz=h?h.z:l}a.px=a.x,a.pz=a.z,a.x=o,a.z=l;let c=this.ents.get(s.target);if(s.k==="fan")a.pu=a.u,a.u=s.t/s.T;else{let h=this.X(s.tx),u=this.Z(s.ty),d=Math.hypot(h-o,u-l);(!a.d0||s.n!==a.n)&&(a.d0=d+.4,a.n=s.n,s.n&&(a.h0=.5),a.u=0),a.pu=a.u,a.u=Re(1-d/a.d0,0,1),a.h1=c?c.tower?c.tower==="king"?2.2:1.7:(c.alt||0)+(c.tall||1)*.45:.3}}for(let[s,a]of this.shots)i.has(s)||(this.unbit(a.m),this.shots.delete(s));let n=this.seenZ||(this.seenZ=new Set);n.clear();for(let s of t.zs){if(!["boulder","trap","net","storm","shark"].includes(s.k))continue;n.add(s.id);let a=this.zones.get(s.id);a||this.zones.set(s.id,a=this.zoneIn(s)),a.px=a.x,a.pz=a.z,a.x=this.X(s.x),a.z=this.Z(s.y),a.t=s.t,a.vx=this.me?-s.vx:s.vx,a.cd=s.cd}for(let[s,a]of this.zones)n.has(s)||(this.zones.delete(s),this.zoneOut(a));for(let s of t.ev){let a=this["e_"+s.t];a&&a.call(this,s,t)}this.ruins(t)}ruins(t){let e=this.late,i=!e;i&&(this.late=[0,0,0,0,0,0]);let n=this.ground,s=this.late;for(let a=0;a<6;a++){if(n.states[a]===2)continue;let o=a<3?this.me:1-this.me,l=["king","left","right"][a%3],c=null;for(let u of t.es)if(u.kind==="tower"&&u.team===o&&u.card===l){c=u;break}let h=!c||c.dead?2:c.hp<c.max*.5?1:0;if(h<=n.states[a]){s[a]=0;continue}if(i||++s[a]>12){n.setTower(this.r,a,h),s[a]=0;let u=c&&this.ents.get(c.id);u&&(u.cr=1)}}}enter(t,e){let i=this.X(t.x),n=this.Z(t.y),s=t.team===this.me,a=t.kind==="tower"?t.card:null,o=a?Ux[a]:t.card,l=this.take(o,s),c={id:t.id,card:o,team:t.team,mine:s,tower:a,building:t.kind==="building",o:l,act:l.act,un:l.un,mesh:l.u.mesh,x:i,z:n,px:i,py:n,cx:i,cy:n,yaw:s?ce:0,w:0,alt:0,base:0,born:this.t,fl:0,dis:0,seenHp:t.hp/t.max,ghostHp:t.hp/t.max,tall:lf[o]||1.95,bar:xh[o]||2.4,fly:Jr[o]||0,air:Jr[o]?1:0,idx:a?(s?0:3)+["king","left","right"].indexOf(a):-1,alpha:1,r:t.r};return a?(c.base=af[a],c.x+=gh[a][0]):t.dep>0&&!c.building&&o!=="snapper"&&(c.drop=o==="swifts"?-1:0,c.drop||(c.dt=-(t.side||0)*.055,l.u.mesh.visible=!1)),c.building&&(l.act.build=0),o==="snapper"&&(c.rise=0,l.act.hill=1,l.act.shellK=1),c.sun=this.ground.sunAt(i,n),this.ents.set(t.id,c),c}zoneIn(t){let e=this.X(t.x),i=this.Z(t.y),n=t.team===this.me,s={id:t.id,k:t.k,team:t.team,mine:n,x:e,z:i,px:e,pz:i,t:0,r:t.r,echo:t.echo,roll:0};if((t.k==="boulder"||t.k==="shark")&&(s.o=this.take(t.k,n)),t.k==="trap"&&n&&(s.o=this.take("trap",n),s.o.act.update(.01)),t.k==="net"){let a=this.nets.find(o=>!o.on)||(this.nets.push({n:new jr}),this.nets[this.nets.length-1]);a.on=s,a.t=0,a.hold=0,a.n.m.position.set(e,0,i),a.n.m.scale.setScalar(t.r),a.n.u.uK.value=0,a.n.u.uA.value=1,a.n.u.uC.value.set(n?"#d8c08e":"#d8a58e"),this.scene.add(a.n.m),s.net=a}if(t.k==="storm"){this.darkTo=.62;for(let a=0;a<9;a++){let o=Tt()*6.28,l=Math.sqrt(Tt())*t.r*.9;this.fx.add({x:e+Math.cos(o)*l,z:i+Math.sin(o)*l*.7,y:5.4+Tt()*1,s0:2.2,s1:3.6,life:1.9,c:16+(a&3),a:.8,in:.18,out:.6,c0:"#4a5258",c1:"#7b858c",vr:B(-.25,.25),rot:B(-.4,.4),vx:B(-.2,.2)})}}return s}zoneOut(t){t.o&&t.k!=="trap"&&this.give(t.k,t.o),t.o&&t.k==="trap"&&!t.kept&&this.give("trap",t.o),t.k==="storm"&&(this.darkTo=1)}frame(t,e){this.t+=t,ai.uTime.value=this.t,this.gust=2.2+2.6*Math.sin(this.t*.31)*Math.sin(this.t*.17+1);let i=this.ground,n=i.u;n.uT.value=this.t,this.kit.wind!==0&&(n.uWind.value=1+.6*Math.sin(this.t*.31)*Math.sin(this.t*.17+1)),this.dark+=(this.darkTo-this.dark)*Math.min(1,t*5),n.uDark.value=this.dark,this.flash=Math.max(0,this.flash-t*6),n.uFlash.value=Math.min(.6,this.flash),this.sun.intensity=this.look.sunK*(.35+.65*this.dark)*(1+this.flash),this.scene.environmentIntensity=this.look.envK*(.6+.4*this.dark)*(1+this.flash);for(let d of this.ents.values())this.unit(d,t,e);for(let d of this.shots.values())this.shot(d,t,e);for(let d of this.zones.values())this.zone(d,t,e);for(let d of this.nets)d.on&&this.net(d,t);this.loose(t),this.shakeK=Math.max(0,this.shakeK-t*(1.2+this.shakeK*3.2));let s=this.shakeK*this.shakeK*.42,a=this.t,o=this.push,l=Math.exp(-15*t);if(o[0]*=l,o[1]*=l,this.kick[0]=o[0]+(Math.sin(a*41)+.6*Math.sin(a*67+2))*s,this.kick[1]=o[1]+(Math.sin(a*47+1)+.6*Math.sin(a*59+4))*s,this.zoom+=(this.zoomTo-this.zoom)*Math.min(1,t*3.2),this.aim(),n.uGrid.value=this.tiles.update(t)?1:0,n.uZone.value=this.tiles.k<.01?0:this.tiles.k,this.ringK+=((this.rng?1:0)-this.ringK)*Math.min(1,t*14),this.rng){let d=n.uRing.value,f=this.ringK<.05?1:Math.min(1,t*26);d.x=Se(d.x,this.rng.x,f),d.y=Se(d.y,this.rng.z,f),d.z=Se(d.z,this.rng.r,f)}n.uRing.value.w=this.ringK<.02?0:this.ringK;let c=0;this.lights.length&&(this.lights=this.lights.filter(d=>(d.t+=t)<d.life));for(let d of this.lights.sort((f,p)=>p.k*(1-p.t/p.life)-f.k*(1-f.t/f.life))){if(c>3)break;let f=(1-d.t/d.life)*d.k*(d.fl?.8+.2*Math.sin(this.t*37+d.x):1);n.uL.value[c].set(d.x,d.y,d.z,d.r),n.uLC.value[c++].set(d.c[0]*f,d.c[1]*f,d.c[2]*f)}for(;c<4;c++)n.uL.value[c].w=0;this.ground.prep(.8);let h=this.q>0;this.sun.shadow.autoUpdate!==h&&(this.sun.shadow.autoUpdate=h),h||(this.sun.shadow.needsUpdate=this.odd=!this.odd),this.weather(t),this.fx.update(t),this.rub.update(t),this.crowd.update(),this.blades(t),this.gas.update(t),this.gas.flush(),this.fx.draw(),this.fx.flush(),this.bars.flush();let u=this.sun.shadow;this.sun.castShadow&&u.map?(n.tS.value=u.map.depthTexture,n.uShM.value.copy(u.matrix),n.uShOn.value=1):n.uShOn.value=0,this.r.render(this.scene,this.cam)}light(t,e,i,n,s,a,o,l){this.lights.push({x:t,y:e,z:i,r:n,c:os(s),k:a,life:o,t:0,fl:l})}shake(t){this.shakeK=Math.min(1.15,Math.max(this.shakeK,t))}weather(t){let e=this.look,i=this.fx;if((this.air-=t)<0){this.air=[.9,.5,.34][this.q];let s=B(-17,15);if(e.air==="leaf")i.add({x:B(-14,4),z:s,y:B(4,6.5),vx:B(1.1,2.2),vy:-B(.45,.9),vz:B(-.2,.5),wob:1.3,vr:B(-3,3),rot:Tt()*6,s0:.26,s1:.26,life:7,c:26+(Tt()*2|0),c0:e.airC[Tt()*3|0],a:.95,stick:1,out:.85,grow:0});else for(let a=0;a<3;a++)i.add({x:B(-12,12),z:B(-17,17),y:7,vx:B(-.5,.3),vy:-B(1.1,1.7),wob:.7,s0:.09,s1:.09,life:5.5,c:55,c0:e.airC[Tt()*3|0],a:.75,grow:0,out:.9})}(this.mst=(this.mst||0)-t)<0&&(this.mst=1.5,i.add({x:B(-12,10),z:B(-21,-17.5),y:.6,vx:B(.15,.4),s0:4,s1:6,life:8,c:16+(Tt()*4|0),a:.1,c0:e.mist,in:.35,out:.55,vr:.03,rot:Tt()*6}));let n=this.ground.meta.fall;if(n&&(this.fl=(this.fl||0)-t)<0){this.fl=[.26,.16,.11][this.q];let s=n[0]+B(-1,1)*n[3],a=n[2]+B(0,.5);i.add({x:s,z:a,y:n[1]+.1,vx:B(-.25,.35),vy:B(.35,.8),s0:.55,s1:B(1.3,2.1),life:B(1.2,1.9),c:16+(Tt()*4|0),a:.5,c0:"#eef6f4",in:.2,out:.5,vr:B(-.25,.25),rot:B(-.4,.4),bias:.006}),i.add({x:s,z:a,y:n[1],vx:B(-.7,.7),vy:B(1.2,2.4),g:7,s0:.12,s1:.06,life:.5,c:30,c0:"#eef8f6",a:.8,grow:0,bias:.006})}}dustC(){return this.look.dust}height(t,e){if(Math.abs(e)>1.75||Math.abs(Math.abs(t)-5.5)>1.5)return 0;let i=1-Math.abs(e)/1.75;return t<0?.16*Math.min(1,i*3):.12+.12*Math.sin(Math.min(1,i*1.4)*ce/2)}unit(t,e,i){let n=t.e,s=t.act,a=t.mesh,o=t.un;if(!n)return;let l=t.x,c=t.z,h=Se(t.px,t.cx,i),u=Se(t.py,t.cy,i);if(!t.tower&&!t.building&&!t.gone){let m=t.sm||(t.sm=[h,u,0,0]),w=26,C=Math.exp(-w*e);if(Math.abs(h-m[0])+Math.abs(u-m[1])>1.6)m[0]=h,m[1]=u,m[2]=m[3]=0;else for(let A=0;A<2;A++){let D=A?u:h,N=m[A]-D,P=(m[A+2]+w*N)*e;m[A]=D+(N+P)*C,m[A+2]=(m[A+2]-w*P)*C}h=m[0],u=m[1]}t.gone&&(h=t.cx,u=t.cy),t.tower&&(h+=gh[t.tower][0],u+=gh[t.tower][1]*(t.mine?-1:1)),t.x=h,t.z=u;let d=e>0?Math.hypot(h-l,u-c)/e:0;(this.t-t.born<.1||t.gone||t.tower||t.building||d>14)&&(d=0),t.sp=Se(t.sp||0,d,Math.min(1,e*14)),(n.dep||n.hold||n.flat||n.shell||n.under)&&(t.sp=0);let f=t.building?t.mine?ce:0:t.fx||t.fz?Math.atan2(t.fx,t.fz):t.mine?ce:0;if(t.tower){let m=this.ents.get(n.target);m&&!m.gone&&n.awake&&s.atk<1.6&&this.t-t.born>.5?f=Math.atan2(m.x-h,m.z-u):f=t.mine?ce:0}let p=((f-t.yaw+ce)%(2*ce)+2*ce)%(2*ce)-ce,_=t.gone?0:Re(p*13,-13,13);if(t.w+=(_-t.w)*Math.min(1,e*16),Math.abs(p)<.01&&Math.abs(t.w)<.05&&(t.w=0),t.yaw+=t.w*e,t.building&&n.target){let m=this.ents.get(n.target);if(m&&!m.gone){let C=Math.atan2(m.x-h,m.z-u)-t.yaw;C=((C+ce)%(2*ce)+2*ce)%(2*ce)-ce,t.aimTo=C}let w=(((t.aimTo||0)-s.aim+ce)%(2*ce)+2*ce)%(2*ce)-ce;s.aim+=w*Math.min(1,e*9)}s.charge=n.run?1:0,s.flat=n.flat>6?1:0,s.shell=n.shell?1:0,s.hill=n.hill?1:0;let x=!t.fly&&!t.tower&&Oh(n.y)&&!aa(n.x);if(s.swim=x&&t.card==="croc",s.ground=n.ground?1:0,t.card==="furnace"){let m=Re((n.lmax-n.life)/260,0,1);s.heat=m,o.uGlow.value=.5+1.8*m+Math.sin(this.t*13)*.2*m}t.building&&s.build!==void 0&&s.build<1&&(s.build=Math.min(1,s.build+e/.85)),s.update(e,t.sp,t.w);let g=t.base||this.height(h,u);if(t.fly){let m=n.ground?.12:t.fly;t.alt=Se(t.alt||(t.drop===-1?0:t.fly),m,Math.min(1,e*(n.ground?11:5))),g=t.alt*(t.gone?s.air:1)}if(t.drop!==void 0)if(t.dt=(t.dt||0)+e,t.drop===-1){let m=Re(t.dt/.5,0,1);g=-.4+(t.alt+.4)*m*(2-m),m>=1&&(t.drop=void 0)}else{let m=Re(t.dt/.22,0,1);g+=(1-m*m)*5.4,s.stretch=.3*m,m>=1&&(t.drop=void 0,s.stretch=0,this.tiles.drop(h,u,t.mine,t.r>.8?3.4:t.fly?1.5:1.5+t.r),t.fly||(s.land(),s.rig.solve(0),this.thump(h,u,t.r)))}if(t.rise!==void 0&&t.rise<1&&(t.rise=Math.min(1,t.rise+e/.7),g-=(1-t.rise)**2*1.5,Tt()<e*30*this.fx.k&&this.dust(h+B(-1,1),u+B(-.7,.9),1,.8)),(t.card==="croc"||x)&&(t.wade=Se(t.wade||0,x&&t.card!=="goat"?1:0,Math.min(1,e*8))),t.wade&&(g-=(t.card==="croc"?.8:.5)*t.wade),t.card==="goat"&&!t.gone){let m=n.y;m>14.4&&m<17.6&&!aa(n.x)&&(g+=Math.max(0,1-((m-16)/1.6)**2)*1.25)}if(n.under?(t.sink=Math.min(1,(t.sink||0)+e*3),g=Se(g,-1.7,t.sink),Tt()<e*26&&this.fx.add({x:h+B(-.5,.5),z:u+B(-.4,.4),y:Ie+.02,s0:.1,s1:.26,vy:.25,life:.6,c:47,a:.8}),Tt()<e*7&&this.ripple(h,u,1.5)):t.sink&&(t.sink=Math.max(0,t.sink-e*5),g=Se(g,-1.7,t.sink)),t.knock){t.knock.t+=e;let m=t.knock.t/.32;m>=1?t.knock=null:g+=Math.sin(m*ce)*t.knock.h}x&&!t.fly&&t.sp>.3&&t.card!=="goat"&&Tt()<e*11&&this.ripple(h-t.fx*.4,u-t.fz*.4,1.2);let v=a.userData.tilt;$i.set(v[0],t.yaw+v[1],v[2]),ea.setFromEuler($i),t.gone?(t.lean=Math.max(0,(t.lean??1)-e*4),rf.identity().slerp(yl,t.lean),a.quaternion.copy(rf).multiply(ea)):a.quaternion.copy(yl).multiply(ea),a.position.set(h,g,u),t.y=g;let b=t.gone&&s.fall;if(b){sf.setFromAxisAngle(ta.set(b.dz,0,-b.dx),b.a),a.quaternion.premultiply(sf),ta.set(0,b.H,0).applyQuaternion(a.quaternion);let m=t.fly||t.tower?0:g;a.position.set(h+b.x-ta.x,m+b.y-ta.y,u+b.z-ta.z),t.bx=h+b.x,t.bz=u+b.z,b.hit&&!t.wet0&&(this.dust(t.bx,t.bz,4+t.r*3,.55+t.r*.75),t.r>.7&&(this.shake(.3),this.jolt(0,.08)))}if(!t.gone&&!t.fly&&!t.building&&!t.tower&&!x&&t.sp>.55&&this.q){let m=Math.floor(s.ph/ce);if(m!==t.step){if(t.step=m,t.r>.5||t.sp>1.25||n.run||(m+t.id)%2){let w=.1+.12*t.r+(n.run?.2:0)+(t.sp>1.3?.03:0);this.gas.add("puff",h-t.fx*.18+(m&1?.1:-.1),.02,u-t.fz*.18,w,{c0:this.dustC(),c1:this.shadeC(),a:.62,life:.5,vx:-t.fx*.7,vz:-t.fz*.7})}t.r>.8&&this.shake(.12)}}if(s.late){let m=s.rig;m.floor=t.tower&&!t.gone?t.base:t.fly&&!t.gone?-9:t.wade?-2:this.height(h,u),m.wind=this.gust,m.solve(e)}t.sun=Se(t.sun,t.tower?1:this.ground.sunAt(h,u),Math.min(1,e*8)),o.uSun.value=t.sun,t.fl=Math.max(0,t.fl-e*8),o.uFlash.value=Math.min(1,t.fl*1.5)*.8,n.hold&&!t.gone?o.uTint.value.set(.8,.78,.72,.09):t.card==="furnace"&&!t.gone?this.stoke(t,o,h,u,e):o.uTint.value.w=0;let M=0,T=!(t.drop===0&&t.dt<0);n.hidden&&!t.gone&&(t.mine?M=.62:T=!1),n.under&&t.sink>.95&&(T=!1);let E=M>0?M:0;if(o.uGhost.value=E,a.visible=T,a.castShadow=T&&!M&&!t.dis,t.gone){t.goneT=(t.goneT||0)+e;let m=t.building?.18:t.tower?.6:.62,w=(t.goneT-m)/.55;if(w>0&&(o.uDis.value=Math.min(1,w),t.dis=1,t.building&&(a.position.y-=w*.4),Tt()<e*26*this.fx.k&&this.fx.add({x:(t.bx??h)+B(-.4,.4),z:(t.bz??u)+B(-.3,.3),y:(b?.1:g)+Tt()*.6,vy:B(.6,1.5),s0:.12,s1:.03,life:.6,c:55,c0:t.mine?"#7fb4ff":"#ff9a80",add:1})),t.goneT>m+.58){this.give(t.card,t.o),this.ents.delete(t.id);return}}this.life(t,n,h,g,u,T,e)}stoke(t,e,i,n,s){let a=Re((t.e.t||0)/260,0,1),o=Re(((t.e.t||0)-480)/80,0,1),l=.5+.5*Math.sin(this.t*(5+16*o)),c=this.fx;t.act.heat=a,e.uTint.value.set(1,.36,.08,.07*a*(.7+.3*l)+.22*o*l),(t.puf=(t.puf||0)-s)<0&&(t.puf=.42-.2*a,this.gas.add("puff",i,2.1,n-.1,B(.22,.3)*(1+.5*a),{c0:a>.6?"#8a7a6e":"#c9c1b5",c1:a>.6?"#3a302a":"#7f776c",a:.8,vx:.5,vy:1.3,life:1.25,grow:.7,rot:B(-.6,.6)})),Tt()<s*(2+20*a+26*o)&&c.add({x:i+B(-.1,.1),z:n-.1,y:2.1,vx:B(-.9,1.1),vz:B(-.5,.5),vy:B(1.6,3.4),g:2.4,drag:.6,s0:.13,s1:.03,life:B(.5,1),c:55,c0:"#ffb24a",c1:"#ff5a1c",add:1,wob:1}),(t.gl=(t.gl||0)-s)<0&&(t.gl=.16,c.add({flat:1,x:i,z:n+.15,y:.05,s0:4.6,s1:5.4,life:.5,c:20,c0:"#ff7a2c",a:(.07+.2*a)*(.8+.4*l),add:.95,in:.35,out:.4}),c.add({x:i,z:n,y:2.1,s0:.7,s1:1+.5*a,life:.4,c:20,c0:"#ff9a3c",a:.3+.5*a,add:1,in:.3,out:.4,bias:.01}))}life(t,e,i,n,s,a,o){let l=Math.max(0,e.hp/e.max);if(t.seenHp+=(l-t.seenHp)*Math.min(1,o*18),l<t.ghostHp?t.ghostHp=Math.max(l,t.ghostHp-o*(t.lagT>0?0:.7)):t.ghostHp=l,t.lagT=Math.max(0,(t.lagT||0)-o),t.gone||!a)return;let c=t.mine?[.22,.56,1]:[.98,.25,.17];if(t.tower){let d=t.tower==="king";(!d||e.awake||l<1)&&this.bars.put(i,d?6.3:5.25,s+0,d?3.1:2.3,.34,t.seenHp,t.ghostHp,0,c);return}if(e.hill)return;let h=Re(.95+t.r*.75,1.05,2),u=n+t.bar;(!e.dep||t.building)&&this.bars.put(i,u,s,h,l<.999||t.building?.27:.2,t.seenHp,t.ghostHp,0,c),e.smax&&e.shield>0&&this.bars.put(i,u+.34,s,h,.22,e.shield/e.smax,e.shield/e.smax,0,[.93,.68,.28])}marks(t,e,i){for(let n of this.ents.values()){if(n.tower||!n.e||!n.mesh.visible)continue;let s=n.e,a=n.gone?Math.max(0,1-(n.goneT||0)*1.4):1,o=n.building?n.r*1.25:Math.max(.42,n.r*1.25),l=Re(1-(n.y-.2)/4,.25,1);if(!n.wade&&n.y>-.3&&t.put(n.x,.03+this.height(n.x,n.z),n.z+.04,0,o*2.5*(n.fly?.7:1),o*1.9*(n.fly?.7:1),60,1,0,0,0,(n.building?.42:.26)*a*l,0,0,0,9e-4),n.gone||s.hill)continue;let c=n.mine?[.25,.6,1]:[1,.28,.2];if(!n.building){let h=.04+this.height(n.x,n.z),u=(s.hidden?.5:1)*(n.wade?0:1);t.put(n.x,h,n.z,0,o*2.9,o*2.5,60,1,c[0]*.9,c[1]*.9,c[2]*.9,.3*u,.5,0,0,.001),t.put(n.x,h,n.z,0,o*2.6,o*2.2,22,1,c[0]*1.15,c[1]*1.15,c[2]*1.15,.95*u,.35,0,0,.0011)}if(s.dep>0&&!n.fly){let h=s.dep/(n.building?20:Ki[n.card]?.dep||20);t.put(n.x,.05,n.z,0,o*(2.4+2.2*h),o*(2+1.9*h),22,1,1,.95,.75,.75,.6,0,0,.0012)}if(s.hold>3)for(let h=0;h<3;h++){let u=this.t*5+h*2.09;e.put(n.x+Math.cos(u)*.42,n.y+n.bar*.92,n.z+Math.sin(u)*.3,u,.2,.2,53,0,1,.86,.35,1,.1,.3,0,.003)}}if(this.S){for(let n of this.ents.values())if(n.card==="sergeant"&&!n.gone&&!n.e.dep){let s=(this.t*.55+n.id*.3)%1,a=n.mine?[.55,.78,1]:[1,.6,.45];t.put(n.x,.05,n.z,0,7.6*s,7.6*s,22,1,a[0],a[1],a[2],.34*(1-s),.7,0,0,9e-4)}}for(let n of this.ents.values())if(n.e?.haste>1.2&&n.card!=="hounds"&&!n.gone&&!n.tower&&!n.building&&n.card!=="sergeant"){let s=(this.t*1.5+n.id*.37)%1;e.put(n.x+(n.id%2?.3:-.3),n.y+.5+s*.9,n.z,0,.26,.26,62,0,1,.85,.35,Math.sin(s*ce)*.9,.3,.2,0,.002)}if(this.drops)for(let n of this.drops)t.put(n.x,.05,n.z,this.t*.6,n.r*2.1,n.r*2.1,61,1,n.c[0],n.c[1],n.c[2],n.a,.3,0,0,.0012)}shot(t,e,i){t.t+=e;let n=t.m,s=Se(t.px,t.x,i),a=Se(t.pz,t.z,i),o=Se(t.pu,t.u,i),l={bolt:.05,spear:.16,nut:.14,hatchet:.17,cog:.1,fan:0}[t.k]*(t.d0||0),c=t.k==="fan"?.85:Se(t.h0,t.h1??.6,o)+l*4*o*(1-o),h=t.x-t.px,u=t.z-t.pz,d=Math.hypot(h,u)||.001,f=t.oy??c;t.oy=c;let p=-Math.atan2((c-f)/Math.max(e,.001),d*20);n.position.set(s,c,a),$i.set(t.k==="bolt"||t.k==="spear"?Re(p,-1.2,1.2):0,Math.atan2(h,u),0),n.quaternion.setFromEuler($i),t.sp+=e;let _=this.fx;t.k==="hatchet"&&n.rotateX(t.sp*17),t.k==="nut"&&n.rotateX(t.sp*9),t.k==="cog"&&(n.rotateX(ce/2-.5),n.rotateZ(t.sp*20)),t.k==="fan"&&(n.rotateX(.25),n.rotateY(t.sp*22)),n.visible=t.t>.02||t.k==="fan",(t.tr=(t.tr||0)-e)<0&&(t.tr=.022,t.k==="bolt"?_.add({x:s,y:c,z:a,s0:.16,s1:.04,life:.16,c:55,c0:"#ffe9b8",a:.55,add:.8,grow:0}):t.k==="cog"?(_.add({x:s,y:c,z:a,vx:B(-1,1),vy:B(0,1.5),vz:B(-1,1),g:6,s0:.12,s1:.03,life:.28,c:55,c0:"#ffb650",add:1,grow:0}),_.add({x:s,y:c,z:a,s0:.5,s1:.3,life:.13,c:24,rot:t.sp*20,c0:"#ffd98a",a:.4,add:.7,grow:0})):t.k==="fan"?_.add({x:s,y:c,z:a,s0:.95,s1:.8,life:.14,c:24,rot:-t.sp*22,c0:t.m.material.userData.u.uTeam.value.getStyle?"#ffe2a6":"#fff",a:.36,add:.6,grow:0}):t.k==="hatchet"?_.add({x:s,y:c,z:a,s0:.62,s1:.5,life:.1,c:25,rot:-t.sp*17,c0:"#e8eef5",a:.35,add:.6,grow:0}):t.k==="spear"&&_.add({x:s,y:c,z:a,s0:.14,s1:.05,life:.18,c:55,c0:"#dfe8f2",a:.35,add:.6,grow:0}))}zone(t,e,i){let n=Se(t.px,t.x,i),s=Se(t.pz,t.z,i),a=this.fx;if(t.k==="boulder"&&t.o){let o=t.o.u.mesh,l=(t.t+i)/12,c=t.echo?.8:1.12;t.o.act.update(e),o.scale.setScalar(c);let h=l<1?7.5*(1-l*l):Math.abs(Math.sin((t.t+i-12)*.5))*.22*Math.max(0,1-(t.t-12)/14);l>=1&&(t.roll+=e*7.2/c*(t.mine?-1:1)),ea.setFromEuler($i.set(t.roll,0,0)),o.quaternion.copy(ea),o.rotateY(t.id);let[,u]=[0,1*c];o.position.set(n,h+u,s);let d=t.o.u.root;d.position.y=-1,t.o.un.uSun.value=this.ground.sunAt(n,s),l>=1&&(t.dt=(t.dt||0)-e)<0&&(t.dt=.035,this.dust(n+B(-.9,.9),s-(t.mine?-.7:.7),1,1),this.rub.add(Tt()*3|0,{x:n+B(-.9,.9),y:.1,z:s,vx:B(-1.6,1.6),vy:B(1.5,3.4),vz:B(-1,1),s:B(.1,.22),life:1,c:"#7d7568"}),a.add({flat:1,x:n+B(-.05,.05),z:s,y:.02,s0:1.7,s1:1.7,life:3.2,c:46,a:.3,c0:"#6a5636",out:.6,rot:(Tt()<.5?ce:0)+B(-.08,.08)}),this.shake(.13))}else if(t.k==="shark"&&t.o){let o=t.o,l=o.u.mesh,c=o.act;c.update(e,2);let h=t.vx>0?ce/2:-ce/2;t.yaw=t.yaw??h;let u=h-t.yaw;t.yaw+=Re(u*4,-5,5)*e,t.up=Se(t.up||0,t.t>14?1:0,Math.min(1,e*3));let d=c.act.bite?1:0;t.jump=Se(t.jump||0,d,Math.min(1,e*14)),t.dip=Se(t.dip||0,!d&&Math.abs(Math.abs(n+t.vx*.12)-5.5)<1.75?1:0,Math.min(1,e*9)),l.quaternion.setFromEuler($i.set(0,t.yaw,0)),!t.jump||t.jump<.3?l.quaternion.copy(l.quaternion):l.quaternion.premultiply(yl),l.position.set(n,Ie-1.42+.44*t.up+t.jump*1.15-.7*t.dip,s),t.t>12&&t.dip<.4&&Tt()<e*16&&(this.ripple(n-t.vx*.1,s,1.3),a.add({x:n-t.vx*B(.2,.6),z:s+B(-.1,.1),y:Ie+.05,vx:-t.vx*.6,vy:B(.4,1),g:4,s0:.12,s1:.2,life:.35,c:30,c0:"#e8f6f6",a:.8}))}else if(t.k==="trap"&&t.o){let o=t.o.u.mesh;t.o.act.update(e),o.position.set(n,.02-Math.max(0,1-(t.t+i)/12)*.5,s),o.quaternion.setFromEuler($i.set(0,t.id*1.7,0)),o.scale.setScalar(t.echo?.85:1.25),t.o.un.uSun.value=this.ground.sunAt(n,s),t.o.un.uGhost.value!==.8&&(t.o.un.uGhost.value=.8,o.castShadow=!1)}else t.k==="storm"&&(t.ring=(t.ring||0)+e,Tt()<e*9&&a.add({x:n+B(-1,1)*t.r*.8,z:s+B(-1,1)*t.r*.5,y:5.5,s0:2.4,s1:2.2,life:.12,c:20,c0:"#9ec0ff",a:.55,add:1}))}net(t,e){t.t+=e;let i=t.on,n=t.n.u;n.uT.value=this.t,t.hold?(n.uK.value=1,t.n.m.position.y=0,t.hold-=e,t.hold<.35&&(n.uA.value=Math.max(0,t.hold/.35)),t.hold<=0&&(t.on=null,this.scene.remove(t.n.m))):(n.uK.value=Re((i.t+1)/14,0,.99),t.n.m.position.y=Math.max(0,1-i.t/14)**.8*4.2)}loose(t){this.props=this.props.filter(e=>{e.t+=t;let i=e.f(e,t);return i||e.end(),i})}shadeC(){if(this.dsh)return this.dsh;let t=os(this.dustC());return this.dsh=[t[0]*.52,t[1]*.47,t[2]*.42]}dust(t,e,i=4,n=1,s=.08){let a=this.dustC(),o=this.shadeC(),l=this.gas;if(i<3){for(let c=0;c<i;c++)l.add("puff",t+B(-.2,.2)*n,s,e+B(-.15,.15)*n,.3*n*B(.8,1.25),{c0:a,c1:o,a:.8,life:B(.55,.85),rot:B(-.5,.5),vx:B(-.4,.4),vz:B(-.3,.3)});return}if(l.add("dust",t,s,e+.05,.84*n*(.75+i*.02),{c0:a,c1:o,life:.62+.2*n,rot:B(-.12,.12)}),i>8)for(let c=0;c<Math.round(1+this.q);c++){let h=Tt()*6.28;l.add("puff",t+Math.cos(h)*n*.8,s,e+Math.sin(h)*n*.6,.42*n*B(.7,1.1),{c0:a,c1:o,wait:B(.02,.12),life:B(.9,1.3),vx:Math.cos(h)*1.3,vz:Math.sin(h),rot:B(-.3,.3)})}}bits(t,e,i,n=1,s=.1){let a=this.look.bits;this.fx.many(i,()=>{let o=Tt()*6.28,l=B(.8,2.4)*n;return{x:t,z:e,y:s,vx:Math.cos(o)*l,vz:Math.sin(o)*l*.7,vy:B(2,4.2)*n,g:11,s0:B(.1,.2),s1:.1,life:B(.5,.8),c:Tt()<.5?46:32+(Tt()*3|0),c0:a[Tt()*3|0],vr:B(-12,12),stick:1,grow:0}})}thump(t,e,i){this.dust(t,e,5+i*4,.75+i*.75),this.bits(t,e,4+i*5,.7+i*.4),this.fx.add({flat:1,x:t,z:e,y:.05,s0:i*1.4,s1:i*5,life:.26,c:22,c0:"#fff6dc",a:.75,add:.5,out:.1}),i>.5&&(this.shake(.16+i*.24),this.jolt(0,i*.1))}sparks(t,e,i,n,s="#ffd27a",a=1,o=0,l=0){let c=o||l,h=Math.atan2(l,o);this.fx.many(n,u=>{let d=c?h+(Tt()+Tt()-1)*1.1:Tt()*6.28,f=B(1.8,6.5)*a*(u%3?1:1.35);return{x:t,y:e,z:i,vx:Math.cos(d)*f,vz:Math.sin(d)*f*.6,vy:B(.5,4.8)*a,g:14,drag:1.6,s0:B(.3,.52)*a,s1:.06,asp:1.7,life:B(.16,.38),c:21,c0:u%3?s:"#fff8e4",c1:s,add:1,hot:.8,along:1,grow:0}})}strike(t,e,i,n,s,a,o){a*=1.45;let l=this.fx,c=Tt()*6.28;l.add({x:t,y:e,z:i,s0:.5*a,s1:1.7*a,life:.16,c:39,rot:c,vr:3,c0:"#fffaf0",add:1,hot:.6,out:.35,top:1}),l.add({x:t,y:e,z:i,s0:1*a,s1:.7*a,life:.16,c:20,c0:o,a:.85,add:1,hot:.6,top:1}),l.add({x:t,y:e,z:i,s0:.35*a,s1:1.5*a,life:.2,c:22,c0:"#fff2d2",a:.7,add:.8,out:.15,top:1}),this.sparks(t,e,i,3+4*a,o,.62+.3*a,n,s),a>.9&&this.gas.add("puff",t+n*.1,e-.25,i+s*.1,.17*a,{c0:"#fff7ea",c1:"#b8a88e",a:.55,life:.42,vx:n*1.6,vz:s*1.4})}jolt(t,e){let i=this.push;i[0]=Re(i[0]+t,-.3,.3),i[1]=Re(i[1]+e,-.3,.3)}ring(t,e,i,n,s=.4,a=.8,o=.7,l=.06){this.fx.add({flat:1,x:t,z:e,y:l,s0:i*.3,s1:i*2.2,life:s,c:22,c0:n,a,add:o,out:.35})}ripple(t,e,i){this.fx.add({flat:1,x:t,z:e,y:Ie+.03,s0:.3*i,s1:1.5*i,life:.9,c:42,a:.55,c0:"#dff2ee",out:.25,rot:Tt()*6})}splash(t,e,i=1){let n=this.fx;this.gas.add("spray",t,Ie,e,.62*i,{c0:"#f4fcff",c1:"#7fb2bc",a:.95,life:.9+.15*i}),n.add({x:t,z:e,y:Ie,s0:.5*i,s1:1.9*i,life:.36,c:31,piv:.36,a:.7,c0:"#e6f6f5",out:.4}),n.many(11*i,()=>{let s=Tt()*6.28,a=B(.7,2.9)*i;return{x:t,z:e,y:Ie,vx:Math.cos(s)*a,vz:Math.sin(s)*a*.6,vy:B(2.8,6)*i**.5,g:14,s0:B(.12,.24),s1:.07,life:B(.45,.75),c:30,c0:"#e2f4f4",a:.95,grow:0}}),this.ripple(t,e,1.7*i),n.add({flat:1,x:t,z:e,y:Ie+.02,s0:.6*i,s1:2.6*i,life:1.3,wait:.12,c:42,a:.5,c0:"#dff2ee",out:.2}),n.add({flat:1,x:t,z:e,y:Ie+.02,s0:1*i,s1:3.6*i,life:1.5,wait:.3,c:42,a:.32,c0:"#dff2ee",out:.2})}smoke(t,e,i,n,s,a,o,l=.8,c=.8){let h=Math.max(1,Math.round(n/3));for(let u=0;u<h;u++){let d=Tt()*6.28,f=h>1?.35*s:0;this.gas.add("puff",t+Math.cos(d)*f,e-.2,i+Math.sin(d)*f*.7,.48*s*B(.85,1.2),{c0:o||a,c1:a,vx:Math.cos(d)*s*.7,vz:Math.sin(d)*s*.5,vy:l*.6,life:c*B(1,1.35),wait:u*.04,rot:B(-.4,.4)})}}fire(t,e,i,n,s,a=1.6){let o=Math.max(1,Math.round(n/3));for(let l=0;l<o;l++)this.gas.add("fire",t+(o>1?B(-.5,.5)*s:0),e-.1,i+(o>1?B(-.3,.3)*s:0),.62*s*B(.8,1.25),{c0:"#5a4a40",c1:"#2a211d",life:B(.55,.85),vy:a*.15,wait:l*.03});this.fx.many(n*.7,()=>({x:t+B(-.3,.3)*s,y:e+Tt()*s*.6,z:i,vx:B(-.7,.7),vy:B(1,2.8)*a*.6,drag:.6,wob:1.2,s0:.12,s1:.03,life:B(.35,.8),c:55,c0:"#ffc25a",c1:"#ff5a1c",add:1,grow:0}))}ink(t,e,i,n=1){this.fx.add({flat:1,x:t,z:e,y:.035,s0:.4*n,s1:1.5*n,life:2.4,c:37,c0:i?"#16305e":"#5e1a16",a:.62,out:.45,rot:Tt()*6,grow:.85}),this.fx.many(6,()=>{let s=Tt()*6.28,a=B(.8,2.2);return{x:t,z:e,y:.5,vx:Math.cos(s)*a,vz:Math.sin(s)*a*.7,vy:B(1.6,3.4),g:11,s0:.2*n,s1:.1,life:.55,c:36,c0:i?"#2a62c8":"#c8392a",stick:1,grow:0}})}mid(t,e=.5){return[t.x,t.y+t.tall*e,t.z]}boom(t,e,i,n="#ffb14d"){let s=this.gas,a=this.fx;this.light(t,1,e,i*3.2,n,3.2,.55),this.flash=Math.max(this.flash,.22),a.add({x:t,z:e,y:.6,s0:i*1.6,s1:i*3.2,life:.16,c:20,c0:"#ffe2a8",a:1,add:1,hot:1,bias:.03}),a.add({x:t,z:e,y:.6,s0:i*.8,s1:i*3,life:.14,c:39,rot:.4,c0:"#fff2d0",add:1,bias:.03}),s.add("boom",t,.05,e,i*.66,{c0:"#8d7a68",c1:"#2b2320",heat:1.25,life:1.15});for(let o=0;o<3;o++){let l=o*2.1+Tt();s.add("boom",t+Math.cos(l)*i*.5,.05,e+Math.sin(l)*i*.38,i*B(.28,.4),{c0:"#8d7a68",c1:"#2b2320",heat:1.1,wait:.05+o*.05,vx:Math.cos(l)*1.6,vz:Math.sin(l)*1.2})}s.add("dust",t,.05,e+.1,i*.55,{c0:this.dustC(),c1:this.shadeC(),life:1.1}),this.ring(t,e,i*1.15,"#ffe0a0",.32),this.sparks(t,.5,e,22,"#ffb04a",1.7),a.many(16,()=>({x:t,z:e,y:.5,vx:B(-4,4),vz:B(-2.6,2.6),vy:B(2,6),g:7,drag:1,wob:1,s0:.17,s1:.03,life:B(.5,1.1),c:55,c0:"#ffc25a",c1:"#ff4a14",add:1,grow:0})),a.add({flat:1,x:t,z:e,y:.03,s0:i*1.6,s1:i*1.8,life:4,c:41,a:.8,out:.5,rot:Tt()*6}),this.shake(.8)}e_play(t){let e=this.X(t.x),i=this.Z(t.y),n=t.team===this.me,s=Ki[t.card];this.on("play",{...t,mine:n}),s.type==="spell"&&(n||t.card!=="trap")&&this.tiles.drop(e,i,n,s.radius+1),s.type!=="spell"&&(this.fx.add({flat:1,x:e,z:i,y:.05,s0:.4,s1:s.type==="building"?4:3,life:.45,c:23,c0:n?"#4d9aff":"#ff6a50",a:.8,add:.6,out:.2}),this.fx.many(8,(a,o)=>({x:e+Math.cos(a/o*6.28)*.9,z:i+Math.sin(a/o*6.28)*.7,y:.1,vy:B(1.6,3),s0:.1,s1:.03,life:.5,c:55,c0:n?"#8fc0ff":"#ff9c86",add:1,grow:0}))),this.sfx("play_"+t.card,{x:e/9,mine:n})}e_spawn(t){let e=this.ents.get(t.id);e&&(e.building&&(this.tiles.drop(e.x,e.z,e.mine,3.2),e.act.build=0,this.dust(e.x,e.z,9,1.4),this.shake(.2)),e.card==="swifts"&&(this.dust(e.x,e.z,2,.8),this.bits(e.x,e.z,4)))}e_land(t){let e=this.ents.get(t.id);e&&!e.fly&&e.drop!==void 0&&(e.drop=void 0)}e_swing(t){let e=this.ents.get(t.id);if(!e)return;let i=e.tower?Fh[e.tower].wind:Ki[e.card].wind;e.act.swing(i/20/(e.e?.haste||1)),e.card==="fans"&&(e.act.back=1.55),e.act.fly||(e.slashAt=1)}e_shoot(t){let e=this.ents.get(t.src);if(!e)return;let i=e.tower?e.base+.9:e.card==="watch"?2.55:(e.alt||0)+.9,n=e.yaw+(e.building?e.act.aim:0),s=e.x+Math.sin(n)*.5,a=e.z+Math.cos(n)*.5;t.k==="cog"&&(this.sparks(s,1.2,a,6,"#ffb64a"),this.smoke(s,1.1,a,1,.5,"#b8a890","#d8ccb8",.5,.4)),this.sfx("shoot_"+t.k,{x:s/9,far:e.tower?1:0})}e_land_shot(t){let e=this.X(t.x),i=this.Z(t.y),n=this.ents.get(t.hit),s=n?n.tower?1.6:n.y+n.tall*.5:.1;if(!n){this.dust(e,i,1,.5);return}this.sparks(e,s,i,t.k==="cog"?7:4,t.k==="cog"?"#ffb64a":"#fff0c8",.8),this.fx.add({x:e,y:s,z:i,s0:.3,s1:.8,life:.12,c:39,c0:"#fff3d0",add:1,rot:Tt()*6}),this.sfx("hit_"+t.k,{x:e/9})}e_bounce(){}e_hit(t){let e=this.ents.get(t.id);if(!e)return;let i=this.ents.get(t.src),n=0,s=0;if(i){n=e.x-i.x,s=e.z-i.z;let a=Math.hypot(n,s)||1;n/=a,s/=a,e.hx=n,e.hz=s,e.hk=t.amt/Math.max(60,(e.e?.max||300)*.3)}if(e.lagT=.28,t.how==="burn"){if(e.fl=Math.max(e.fl,.22),e.un.uFlashCol.value.set("#ff7a2a"),Tt()<.6){let[a,o,l]=this.mid(e,.5);this.fire(a,o,l,1,.5)}return}if(e.un.uFlashCol.value.set("#ffffff"),e.fl=e.tower?0:1,e.tower||e.act.hit(n,s,Re(t.amt/Math.max(60,e.e?.max*.18||60),.35,1.5)),t.how==="melee"&&i){let a=t.amt>150?.085:.05;i.act.hold(a),e.tower||e.act.hold(a*.8);let o=e.tower||e.building?1.1:e.tall*.55,l=e.x-n*(e.r*.7),c=e.z-s*(e.r*.7),h=(e.tower?0:e.y)+o,u=Math.atan2(-s*bi,n),d=i.act.kind,f=["masked","sergeant"].includes(i.card),p=d==="quad"||d==="croc"||d==="monkey"||d==="bird"||i.card==="moss"||d==="turtle",_=Re(.55+t.amt/260,.6,1.35);p&&!f&&this.fx.add({x:l,y:h,z:c,s0:.75*_,s1:1.15*_,life:.2,c:d==="monkey"||d==="bird"?43:44,rot:u+B(-.4,.4),c0:"#fff6e4",a:.95,add:.4,bias:.008}),this.strike(l,h,c,n,s,_,e.tower||e.building?"#ffc56a":e.mine?"#ff9a7a":"#8fc4ff"),t.amt>150&&this.jolt(n*.07,-s*.05),e.tower&&Tt()<.5&&this.rub.add(Tt()*3|0,{x:l+n*.4,y:1.2,z:c+s*.4,vx:-n*2+B(-1,1),vy:2.4,vz:-s*2+B(-1,1),s:B(.08,.18),life:.9,c:"#8f8878"}),this.sfx("melee_"+i.card,{x:l/9,big:t.amt>150})}if(e.tower){e.act.hit(n*.2,s*.2,.4),e.mine&&this.on("towerhit",e);let a=(t.hp??e.e?.hp??0)/(e.e?.max||1);this.crack(e,this.S.es.find(o=>o.id===e.id))}t.how==="spell"&&(e.knock=e.knock||{t:0,h:e.tower||e.building||e.r>.8?0:.45})}crack(t,e){if(!(!e||t.cr)&&e.hp<e.max*.5){t.cr=1,this.ground.setTower(this.r,t.idx,1);let i=t.cx,n=t.cy,s=t.tower==="king"?3:2.2;this.dust(i,n,10,1.7,s*.6);for(let a=0;a<12;a++)this.rub.add(a,{x:i+B(-1.2,1.2),y:s*B(.4,1),z:n+B(-.4,1.4),vx:B(-2.4,2.4),vy:B(.5,3.4),vz:B(-.6,3),s:B(.16,.46),c:this.look.stone});this.shake(.55),this.sfx("crack",{x:i/9})}}e_die(t){let e=this.ents.get(t.id);if(!e)return;let i=e.cx,n=e.cy;if(t.kind==="tower"){this.fall(e);return}if(e.gone=1,e.act.die(e.hx??-e.fx,e.hz??-e.fz,Re(e.hk||1,.7,1.7),e.fly&&e.alt||0),e.wade||t.y>15.1&&t.y<16.9&&!aa(t.x)&&!e.fly?(this.splash(i,n,1.2),e.wet0=1):e.building||(e.act.fall||ia(this,.42,()=>this.dust(i,n,3,.7+e.r)),this.ink(i,n,e.mine,.6+e.r)),e.building&&e.card!=="furnace"){this.dust(i,n,10,1.6,.5);for(let s=0;s<16;s++)this.rub.add(e.card==="watch"||s%3?"plank":s,{x:i+B(-.6,.6),y:B(.4,2),z:n+B(-.4,.4),vx:B(-3,3),vy:B(1,4.5),vz:B(-2,3),s:B(.14,.34),c:e.card==="watch"?"#7a5433":s%3?"#6a4a30":"#a8793a"});this.shake(.35)}this.sfx("die_"+t.card,{x:i/9,mine:e.mine})}topple(t,e,i,n){let s=this.kit.topple?.[e?"king":"side"],a=this.ground,o=a.patch["1_"+t.idx];if(!s||!o)return!1;let l=new Zr(s,{data:o.c,w:o.w,h:o.h},[o.x/a.W,o.y/a.H,o.w/a.W,o.h/a.H],[i,0,n],t.mine?-1:1,this.look.stone,this.look.sun);return l.m.renderOrder=1,this.scene.add(l.m),a.setTower(this.r,t.idx,2),this.props.push({t:0,f:(c,h)=>l.update(h),end:()=>{this.scene.remove(l.m),l.dispose()}}),!0}fall(t){let e=t.tower==="king",i=t.cx,n=t.cy,s=e?4.2:3,a=this;t.gone=1,t.act.die(B(-.8,.8),t.mine?1:.6,1.25,t.base),t.goneT=-.35,t.base=0,this.shake(1),this.jolt(0,.22),this.slowmo=e?1.5:.35,this.light(i,1.5,n,6,"#ffcf8a",1.2,.5),this.sfx(e?"fall_king":"fall",{x:i/9}),this.on("towerfall",t);let o=this.topple(t,e,i,n),l=o?e?5:3:e?11:8,c=this.look.pall,h=this.gas;o||(this.ground.setTower(this.r,t.idx,1),ia(this,.16,()=>{a.ground.setTower(a.r,t.idx,2)}));for(let u=0;u<(e?7:5);u++){let d=u*1.26+Tt();h.add("puff",i+Math.cos(d)*1.1,s*B(.15,.7),n+Math.sin(d)*.9,B(.5,.8)*(e?1.35:1),{c0:c[1],c1:c[0],a:.8,vx:Math.cos(d)*1.8,vz:Math.sin(d)*1.4,life:.8,wait:u*.05,rot:B(-.5,.5)})}h.add("dust",i,.05,n+.4,e?1.9:1.45,{c0:c[1],c1:c[0],a:.95,life:1.35,wait:.3}),h.add("fall",i,.1,n+.2,e?1.35:.95,{c0:c[1],c1:c[0],a:.72,life:1.15,wait:.42,vx:.4}),h.add("dust",i+.6,.05,n+1.1,e?1.4:1,{c0:c[1],c1:c[0],a:.8,life:1.2,wait:.62}),ia(this,.5,()=>{a.shake(.8),a.jolt(0,-.16),a.ring(i,n,e?6:4.4,"#ffe6b8",.5,.6)});for(let u=0;u<4;u++)ia(this,u*.11,()=>{for(let d=0;d<l;d++){let f=Tt()<.25,p=!f&&Tt()<.3;a.rub.add(f?"tile":p?"plank":d,{x:i+B(-1.3,1.3),y:s*B(.3,.9),z:n+B(-1,1.2),vx:B(-3.4,3.4),vy:B(0,4.6),vz:B(-2.4,3.6),s:f?B(.4,.7):p?B(.3,.55):B(.12,o?.34:.7),life:3.2,c:f?t.mine?"#2f62b4":"#b4372a":p?"#6a4c36":a.look.stone})}});this.sparks(i,1.5,n,12,"#ffd890",1.6)}cheer(t){let e=0;for(let i of this.ents.values())!i.gone&&i.team===t&&i.act.kind==="human"&&ia(this,.25+e++%7*.09,()=>i.act.play("dance"))}e_crown(t){this.on("crown",t)}e_wake(t){let e=this.ents.get(t.id);e&&(e.act.do("roar",1.2),this.sfx("henry_wake",{x:e.x/9}),this.ring(e.x,e.z,3,"#ffd27a",.6))}e_awake(){}e_steal(t){let e=this.X(t.x),i=this.Z(t.y);this.ents.get(t.id)?.act.do("steal",.55);let s=t.team===this.me;this.fx.many(7,a=>({x:e,z:i,y:1,vx:B(-1.5,1.5),vy:B(2.4,4.4),vz:B(-1,1),g:8,s0:.3,s1:.18,life:.7,c:36,c0:s?"#3f7df0":"#e04a38",wait:a*.02,grow:0})),this.on("steal",{mine:s,at:this.toScreen(e,1,i)}),this.sfx("steal",{x:e/9})}e_reveal(t){let e=this.ents.get(t.id);e&&(this.fx.many(9,()=>{let i=Tt()*6.28;return{x:e.x,z:e.z,y:.5,vx:Math.cos(i)*2,vz:Math.sin(i)*1.4,vy:B(1,3),g:5,drag:1,s0:.24,s1:.2,life:.7,c:26+(Tt()*2|0),c0:this.look.bits[Tt()*2|0],vr:6,grow:0}}),this.fx.add({x:e.x,z:e.z,y:.7,s0:.6,s1:2.2,life:.25,c:20,c0:"#ffb070",a:.8,add:1}),this.sfx("reveal",{x:e.x/9}))}e_charge(t){let e=this.ents.get(t.id);e&&(this.dust(e.x,e.z,5,1),this.sfx("charge",{x:e.x/9}))}e_ram(t){let e=this.X(t.x),i=this.Z(t.y),n=this.ents.get(t.id);this.shake(.55),this.dust(e,i,7,1.4),this.sparks(e,1,i+.6,12,"#ffe0a0",1.3),n&&this.ring(n.x,n.z,2.4,"#fff0c8");for(let s=0;s<6;s++)this.rub.add(s,{x:n?n.x:e,y:.8,z:n?n.z:i,vx:B(-3,3),vy:B(2,4),vz:B(-1,3),s:B(.1,.24),c:"#8f8878",life:1.4});this.sfx("ram",{x:e/9})}e_drag(t){let e=this.X(t.x),i=this.Z(t.y);this.splash(e,i,1.7),this.sfx("drag",{x:e/9}),this.shake(.25)}e_surface(t){this.splash(this.X(t.x),this.Z(t.y),1.5),this.sfx("splash",{x:this.X(t.x)/9})}e_dodge(t){let e=this.X(t.x),i=this.Z(t.y),n=this.ents.get(t.id);this.smoke(e,.5,i,7,.95,"#cfd3da","#9aa0ab",.7,.75),n&&(n.act.play("flip"),this.smoke(this.X(t.x2),.5,this.Z(t.y2),3,.6,"#cfd3da","#9aa0ab",.6,.45));let s=this.bit("log",!0),a={m:s,t:0,y:1,vy:2.2,r:Tt()*6,end:()=>this.unbit(s),f:(o,l)=>(o.vy-=12*l,o.y+=o.vy*l,o.y<.22&&o.vy<0&&(o.y=.22,o.vy*=-.35),s.position.set(e,o.y,i),s.quaternion.setFromEuler($i.set(.25,o.r,o.y>.3?o.t*7:.1)),s.scale.setScalar(1.5*Math.min(1,(1.25-o.t)*4)),o.t<1.2)};this.props.push(a),this.sfx("dodge",{x:e/9})}e_block(t){let e=this.ents.get(t.id),i=this.X(t.x),n=this.Z(t.y);e?.act.do("block",.25),this.sparks(i,.8,n,6,"#ffc860"),this.fx.add({x:i,z:n,y:.8,s0:.3,s1:.95,life:.14,c:39,c0:"#ffd98a",add:1}),this.sfx("block",{x:i/9})}e_shieldbreak(t){let e=this.ents.get(t.id);if(e){e.act.by.shield&&(e.act.gone.shield=0);for(let i=0;i<7;i++)this.rub.add("tile",{x:e.x,y:.8,z:e.z,vx:B(-3,3),vy:B(1.5,4),vz:B(-2,2),s:B(.24,.46),c:e.mine?"#2f62b4":"#b4372a",life:1.4});this.sparks(e.x,.8,e.z,10,"#ffc860",1.2),this.sfx("shieldbreak",{x:e.x/9})}}e_shell(t){let e=this.ents.get(t.id);e&&(this.ring(e.x,e.z,1.8,"#d8f0b0"),this.dust(e.x,e.z,8,1.2),this.sfx("shell",{x:e.x/9}))}e_unshell(){}e_hillwake(t){let e=this.X(t.x),i=this.Z(t.y);this.ents.get(t.id)?.act.do("wake",.9),this.shake(.85),this.dust(e,i,16,2),this.bits(e,i,18,1.4,.8),this.ring(e,i,3,"#e8dca8",.5),this.fx.add({flat:1,x:e,z:i,y:.03,s0:4.6,s1:5,life:3.4,c:40,a:.85,rot:Tt()*6,out:.5}),this.sfx("hillwake",{x:e/9})}e_stomp(t){let e=this.X(t.x),i=this.Z(t.y);this.shake(.32),this.dust(e,i,8,1.3),this.ring(e,i,1.5,"#e8dca8",.35,.6),this.fx.add({flat:1,x:e,z:i,y:.03,s0:2.2,s1:2.4,life:2.2,c:40,a:.7,rot:Tt()*6}),this.sfx("stomp",{x:e/9})}e_burst(t){let e=this.X(t.x),i=this.Z(t.y);this.dust(e,i,12,1.5),this.bits(e,i,20,1.5);for(let n=0;n<8;n++)this.rub.add(n,{x:e,y:.1,z:i,vx:B(-2.6,2.6),vy:B(3,6),vz:B(-2,2),s:B(.1,.24),c:"#6b5a3a",life:1.3});this.ring(e,i,1.8,"#f0dca0",.4),this.fx.add({flat:1,x:e,z:i,y:.03,s0:2.6,s1:2.9,life:3,c:40,a:.8,rot:Tt()*6}),this.shake(.35),this.sfx("burst",{x:e/9})}e_burn(t){let e=this.ents.get(t.id);if(!e)return;let i=.6+t.heat;this.fx.add({flat:1,x:e.x,z:e.z,y:.06,s0:1.4,s1:6.4,life:.5,c:23,c0:"#ff9a3c",c1:"#e0401a",a:.35+.35*t.heat,add:.9,out:.15});let n=5+Math.round(t.heat*5),s=Tt()*6.28,a=this.gas;for(let o=0;o<n;o++){let l=s+(o+B(-.25,.25))/n*6.28,c=Math.cos(l),h=Math.sin(l);a.add("fire",e.x+c*1.15,.1,e.z+h*1+.1,B(.52,.72)*i,{c0:"#5a4a40",c1:"#2a211d",life:B(.42,.6),vx:c*3.6,vz:h*3.1,wait:Tt()*.05})}this.fx.many(8+t.heat*8,()=>{let o=Tt()*6.28;return{x:e.x+Math.cos(o),z:e.z+Math.sin(o)*.9,y:B(.2,.7),vx:Math.cos(o)*B(2,4),vz:Math.sin(o)*B(1.6,3.4),vy:B(.8,2.6),drag:1.6,wob:1,s0:.12,s1:.03,life:B(.4,.8),c:55,c0:"#ffd07a",c1:"#ff5a1c",add:1,grow:0}}),this.light(e.x,.8,e.z,4.5,"#ff8a30",.7*i,.55,1),this.sfx("burn",{x:e.x/9,k:t.heat})}e_boom(t){this.boom(this.X(t.x),this.Z(t.y),t.r);for(let e=0;e<18;e++)this.rub.add(e,{x:this.X(t.x),y:.8,z:this.Z(t.y),vx:B(-5,5),vy:B(2,7),vz:B(-4,4),s:B(.16,.4),c:e%3?"#8a3f28":"#3a3634"});this.sfx("boom",{x:this.X(t.x)/9})}e_laytrap(t){this.ents.get(t.id)?.act.do("lay",.7),this.dust(this.X(t.x),this.Z(t.y),2,.6),t.team===this.me&&this.sfx("laytrap",{x:this.X(t.x)/9})}e_snap(t){let e=this.X(t.x),i=this.Z(t.y),n=null;for(let c of this.zones.values())c.id===t.id&&(n=c);let s=n?.o;n&&(n.kept=1),s?s.un.uGhost.value=0:(s=this.take("trap",t.team===this.me),s.act.update(.01)),s.act.shut=1,s.act.shutT=0;let a=t.echo?.85:1.25,o=s.u.mesh,l=t.id*1.7;this.props.push({t:0,f:(c,h)=>(s.act.update(h),o.position.set(e,.05,i),o.quaternion.setFromEuler($i.set(0,l,0)),o.scale.setScalar(a),c.t>1.5&&(s.un.uDis.value=Math.min(1,(c.t-1.5)/.4)),c.t<1.9),end:()=>this.give("trap",s)}),this.sparks(e,.5,i,10,"#ffe4b0",1.1),this.dust(e,i,5,.9),this.ring(e,i,1.2,"#fff2d0",.3),this.fx.add({x:e,z:i,y:.5,s0:1.2,s1:1.6,life:.2,c:44,c0:"#ffffff",a:.9,add:.6}),this.shake(t.echo?.2:.35),this.sfx("snap",{x:e/9})}e_trapgone(){}e_whistle(t){let e=this.ents.get(t.id);if(e){e.act.do("whistle",.7);for(let i=0;i<3;i++)this.fx.add({x:e.x+.25,z:e.z,y:1.35,s0:.2,s1:1.1,life:.4,wait:.12+i*.12,c:22,c0:"#fff2c0",a:.7,add:.4});this.sfx("whistle",{x:e.x/9})}}e_ink(t){let e=this.ents.get(t.id);if(!e)return;e.act.do("ink",.7);let i=t.team===this.me;this.fx.many(9,n=>({x:e.x+B(-.4,.4),z:e.z,y:1.1,vx:B(-.8,.8),vy:B(1.6,3.4),s0:.22,s1:.12,life:.75,wait:n*.03,c:n%3?36:39,c0:n%3?i?"#3f7df0":"#e04a38":"#ffe08a",add:n%3?0:1,grow:0})),this.fx.add({x:e.x,z:e.z,y:1,s0:.8,s1:2.4,life:.5,c:20,c0:"#ffd35c",a:.6,add:1}),this.on("inkgift",{mine:i,at:this.toScreen(e.x,1.2,e.z)}),this.sfx("inkgift",{x:e.x/9,mine:i})}e_echo(t){let e=this.ents.get(t.id);if(e){e.act.do("echo",.9);for(let i=0;i<4;i++)this.fx.add({x:e.x,z:e.z,y:e.y+1,s0:.3,s1:1.7,life:.5,wait:i*.13,c:22,c0:["#ff6a4a","#ffd34a","#5ac8ff","#7be06a"][i],a:.8,add:.4});this.sfx("echo",{x:e.x/9})}}e_cast(t){let e=this.X(t.x),i=this.Z(t.y),n=t.team===this.me;if(!(t.card==="trap"&&!n)){if(t.card==="shark"){this.splash(e,i,1.3);return}this.fx.add({flat:1,x:e,z:i,y:.05,s0:t.r*2.3,s1:t.r*2,life:.75,c:61,c0:n?"#6fb0ff":"#ff7a62",a:.85,add:.5,vr:.8,in:.05})}}e_thud(t){let e=this.X(t.x),i=this.Z(t.y);this.shake(.6),this.dust(e,i,12,1.6),this.bits(e,i,10,1.2),this.fx.add({flat:1,x:e,z:i,y:.03,s0:3,s1:3.2,life:3,c:40,a:.85,rot:Tt()*6}),this.ring(e,i,1.9,"#e8dca8",.4),this.sfx("thud",{x:e/9})}e_crumble(t){let e=this.X(t.x),i=this.Z(t.y);this.dust(e,i,12,1.7);for(let n=0;n<22;n++)this.rub.add(n%3,{x:e+B(-.6,.6),y:B(.3,1.6),z:i+B(-.5,.5),vx:B(-3,3),vy:B(1,4),vz:B(-3,3),s:B(.2,.55),c:"#857d6f"});this.shake(.3),this.sfx("crumble",{x:e/9})}e_netland(t){let e=this.X(t.x),i=this.Z(t.y);for(let n of this.nets)n.on&&n.on.id===t.id&&(n.hold=2.5);this.dust(e,i,8,1.3),this.ring(e,i,t.r,"#f4e4b8",.35,.6),this.sfx("net",{x:e/9})}e_pulled(t){let e=this.ents.get(t.id);e&&this.fx.many(5,()=>({x:e.x,z:e.z,y:e.y+.4,vx:B(-1,1),vy:B(0,1.2),g:1.4,drag:1,wob:1,s0:.26,s1:.24,life:1.2,c:28,c0:e.card==="parrot"?"#e8452e":"#46617a",vr:3,rot:Tt()*6,grow:0}))}e_fly(){}e_hold(){}e_free(){}e_bolt(t){let e=this.X(t.x),i=this.Z(t.y),n=this.fx,s=Tt()*4|0;for(let[a,o,l,c]of[[0,.09,s,1],[.11,.24,s+1&3,.95]])n.add({x:e,z:i,y:0,s0:7.2,s1:7.2,asp:.5,life:o,wait:a,c:48+l,c0:"#8fb4ff",a:c,add:.7,hot:.55,piv:.5,in:.01,out:.45,grow:0,bias:.01});n.add({x:e,z:i,y:.35,s0:1.1,s1:2.6,life:.2,c:20,c0:"#8fb2ff",a:.8,add:1,hot:.4}),this.light(e,1,i,5.2,"#7fa4ff",1.5,.3),this.flash=Math.max(this.flash||0,.14),this.sparks(e,.4,i,14,"#cfe0ff",1.4),n.add({flat:1,x:e,z:i,y:.03,s0:2,s1:2.2,life:3.2,c:41,a:.85,rot:Tt()*6}),this.gas.add("boom",e,.05,i,.42,{c0:"#aab4cc",c1:"#3a4052",heat:0,life:.9}),this.gas.add("dust",e,.05,i,.42,{c0:this.dustC(),c1:this.shadeC(),life:.8}),this.strike(e,.5,i,0,0,1.5,"#8fb4ff"),this.jolt(0,-.18),this.shake(.75),this.sfx("bolt",{x:e/9})}e_bite(t){let e=this.X(t.x),i=this.Z(t.y);this.zones.get(t.id)?.o?.act.do("bite",.7),this.splash(e,i,1.9),this.shake(.45),this.sfx("bite",{x:e/9})}e_sharkgone(){}e_flat(t){let e=this.ents.get(t.id);e&&(this.thump(e.x,e.z,.6),this.sfx("flat",{x:e.x/9}))}e_rise(t){let e=this.ents.get(t.id);e&&(this.dust(e.x,e.z,3,.7),this.sfx("rise",{x:e.x/9}))}e_double(t){this.on("double",t)}e_triple(t){this.on("triple",t)}e_overtime(t){this.on("overtime",t)}e_over(t){this.on("over",t)}setGhost(t){let e=t?t.card:"";if(e!==this.ghostKey){for(let o of this.ghosts)this.give(o.card,o.o);if(this.ghosts=[],this.ghostKey=e,this.drops=null,t){let o=Ki[t.card],l=o.type==="troop"?o.form:t.card==="trap"||t.card==="shark"||t.card==="boulder"||o.type==="building"?[[0,0]]:[];for(let[c,h]of l){let u=this.take(t.card,!0);u&&(u.un.uGhost.value=.85,u.u.mesh.castShadow=!1,u.act.look=0,t.card==="snapper"&&(u.act.hill=1,u.act.shellK=1),this.ghosts.push({card:t.card,o:u,fx:c,fy:h}))}}}if(!t){this.gat=null,this.rng=null,this.picked&&this.S?this.tiles.open(this.S,this.me,this.picked):this.tiles.hide();return}let i=Ki[t.card],n=this.X(t.x),s=this.Z(t.y),a=i.type==="spell"?i.radius:i.range+i.r;this.S&&this.tiles.show(this.S,this.me,t),this.rng=t.card==="boulder"||t.card==="shark"||i.type!=="spell"&&a<2?null:{x:n,z:s,r:a,c:t.ok?"#8fd0ff":"#ff6a50"},Bn.set(t.ok?"#8fd0ff":"#ff6a50"),this.ground.u.uZC.value.set(Bn.r,Bn.g,Bn.b),this.gat={x:n,z:s,ok:t.ok,card:t.card}}setPick(t){this.picked=t||null,this.gat||this.setGhost(null)}ghostFrame(t){let e=this.gat;if(!e&&this.picked&&this.S&&(this.tiles.open(this.S,this.me,this.picked),Bn.set("#8fd0ff"),this.ground.u.uZC.value.set(Bn.r,Bn.g,Bn.b)),!this.ghosts.length||!e)return;let i=Math.min(1,t*26);for(let n of this.ghosts){let s=n.o.u.mesh,a=e.x+n.fx,o=e.z-n.fy;n.x=n.x===void 0?a:Se(n.x,a,i),n.z=n.z===void 0?o:Se(n.z,o,i);let l=n.o.act.late;n.o.act.update(t,0,0);let c=s.userData.tilt;s.quaternion.setFromEuler($i.set(c[0],ce+c[1],c[2])).premultiply(yl),s.position.set(n.x,(Jr[n.card]||0)+(e.card==="boulder"?1:e.card==="shark"?Ie-.75:.02),n.z),e.card==="boulder"&&(n.o.u.root.position.y=-1),l&&(n.o.act.rig.floor=-9,n.o.act.rig.solve(t)),n.o.un.uTeam.value.set(e.ok?js:gl)}}blade(t){let e=this.edges||(this.edges={});if(t in e)return e[t];let i=this.kit.units[t]?.model;if(!i)return null;let n=null,s=i.bones.map(a=>a[0]);for(let a of t==="monkeys"?["handR","handL"]:["wR"]){let o=s.indexOf(a);if(o<0)continue;let l=i.geo.attributes.position,c=i.geo.attributes.skinIndex,h=i.geo.attributes.skinWeight,u=i.bones[o][2],d=0,f=null;for(let p=0;p<l.count;p+=2){let _=-1,x=0;for(let T=0;T<4;T++)h.array[p*4+T]>x&&(x=h.array[p*4+T],_=c.array[p*4+T]);if(_!==o)continue;let g=l.getX(p)-u[0],v=l.getY(p)-u[1],b=l.getZ(p)-u[2],M=g*g+v*v+b*b;M>d&&(d=M,f=[g,v,b])}f&&(n||(n=[])).push({bone:a,tip:f,mid:f.map(p=>p*(t==="monkeys"?-.6:.3))})}return e[t]=n}blades(t){if(!(t<.002)){for(let e of this.ents.values()){let i=e.act;if(!e.e||e.building||e.tower||e.fly||e.gone||!e.mesh.visible||i.atk>.24||i.atk<-i.wind*.5){e.tipO=null;continue}let n=this.blade(e.card);if(!n)continue;let s=e.tipO||(e.tipO=[]);n.forEach((a,o)=>{let l=this.crowd.at(e.o,a.bone,...a.tip,s[o]?.n||[0,0,0]),c=this.crowd.at(e.o,a.bone,...a.mid,s[o]?.b||[0,0,0]);if(!l)return;let h=s[o]||(s[o]={n:l,b:c,l:l.slice()}),u=Math.hypot(l[0]-h.l[0],l[1]-h.l[1],l[2]-h.l[2])/t;h.l[0]=l[0],h.l[1]=l[1],h.l[2]=l[2],this.trails.push(e.id*4+o,l,c,Re((u-5)/7,0,1),e.mine?[.62,.84,1]:[1,.7,.52],t)})}this.trails.update(t)}}dispose(){this.crowd.dispose(),this.ground.dispose(),this.scene.environment?.dispose()}};function ia(r,t,e){r.props.push({t:0,f:i=>i.t<t,end:e})}var Sh=Math.PI*2,vn=(r,t,e)=>new F(r,t,e),tr=null;function cf(){if(tr)return tr;let r=[[0,.115],[.8,.115],[.845,.155],[.945,.155],[1,.105],[1,-.105],[.945,-.155],[.845,-.155],[.8,-.115],[0,-.115]],t=20,e=[],i=[],n=(o,l)=>{e.push(...o),i.push(...l)};for(let o=0;o<r.length-1;o++){let[l,c]=r[o],[h,u]=r[o+1],d=Math.hypot(h-l,u-c),f=-(u-c)/d,p=(h-l)/d;for(let _=0;_<t;_++){let x=_/t*Sh,g=(_+1)/t*Sh,v=(M,T,E)=>[Math.sin(E)*M,T,Math.cos(E)*M],b=M=>[Math.sin(M)*f,p,Math.cos(M)*f];n(v(l,c,x),b(x)),n(v(h,u,x),b(x)),n(v(h,u,g),b(g)),l&&(n(v(l,c,x),b(x)),n(v(h,u,g),b(g)),n(v(l,c,g),b(g)))}}let s=[[-.44,.36],[.44,.36],[.54,-.26],[.25,.04],[0,-.44],[-.25,.04],[-.54,-.26]],a=[[0,1,3],[1,2,3],[0,3,5],[3,4,5],[0,5,6]];for(let o of[1,-1]){let l=.112*o,c=.165*o;for(let h of a){let u=o>0?h:[h[0],h[2],h[1]];for(let d of u)n([s[d][0],c,s[d][1]],[0,o,0])}for(let h=0;h<7;h++){let u=s[h],d=s[(h+1)%7],f=d[0]-u[0],p=d[1]-u[1],_=Math.hypot(f,p),x=[-p/_,0,f/_].map(v=>v),g=[[u[0],l,u[1]],[d[0],l,d[1]],[d[0],c,d[1]],[u[0],c,u[1]]];for(let v of[0,1,2,0,2,3])n(g[v],x)}}return tr=new be,tr.setAttribute("position",new Ee(e,3)),tr.setAttribute("normal",new Ee(i,3)),tr}var vh=new Wt,er=new Te,yh=vn(0,1,0),ir=vn(1,1,1),Mh=vn(0,0,0),Ml=class{constructor(t=0){let e=7919+t*104729,i=()=>(e=e*16807%2147483647)/2147483647,n=()=>i()+i()+i()-1.5,s=78,a=[9,13,18,26][t];this.r=i,this.mat=new fn({color:"#fff",metalness:1,roughness:.3,side:He});let o=(h,u)=>h.setColorAt(u,new It().setHSL(.098+i()*.014,.9,.47+i()*.11)),l=this.heap=new Rn(cf(),this.mat,s),c=this.fly=new Rn(cf(),this.mat,a);l.castShadow=l.receiveShadow=c.castShadow=c.receiveShadow=!0,l.frustumCulled=c.frustumCulled=!1,c.visible=!1;for(let h=0;h<s;h++){let u=(h*.618%1*2-1)*.6+n()*.03,d=((h+.5)/s*2-1)*.34+n()*.03,f=.475+.085*(1-(u/.7)**2)*(1-(d/.42)**2)+.03*Math.sin(u*9+t)*Math.cos(d*11)+i()*.035;er.setFromUnitVectors(yh,vn(n()*.75,1,n()*.75+.16).normalize()),er.multiply(new Te().setFromAxisAngle(yh,i()*Sh)),ir.setScalar(.074+i()*.018),l.setMatrixAt(h,vh.compose(Mh.set(u,f,d),er,ir)),o(l,h)}this.c=[];for(let h=0;h<a;h++)o(c,h),this.c.push(null)}burst(t){this.fly.visible=!0;let e=this.r,i=Math.cos(t),n=Math.sin(t);for(let s=0;s<this.c.length;s++){let a=(e()-.5)*.9,o=(e()-.4)*.3,l=(e()-.5)*2.5,c=.7+e()*1.2;this.c[s]={p:vn(a*i+o*n,.62+e()*.08,-a*n+o*i),v:vn(Math.sin(l)*c,2.7+e()*2.1,Math.cos(l)*c*.9+.25),q:new Te().setFromAxisAngle(vn(e(),e(),e()).normalize(),e()*6),w:vn(e()-.5,e()-.5,e()-.5).multiplyScalar(26),s:.078+e()*.014,on:0,wait:e()*.16}}}step(t,e){if(this.fly.visible){t=Math.min(t,.034);for(let i=0;i<this.c.length;i++){let n=this.c[i];if(n){if(n.wait>0){n.wait-=t,ir.setScalar(1e-4),this.fly.setMatrixAt(i,vh.compose(n.p,n.q,ir));continue}if(n.on<2){n.v.y-=11*t,n.p.addScaledVector(n.v,t);let s=n.w.length();s>.01&&n.q.premultiply(er.setFromAxisAngle(Mh.copy(n.w).divideScalar(s),s*t));let a=Mh.copy(yh).applyQuaternion(n.q),o=n.s*(.155*Math.abs(a.y)+Math.sqrt(Math.max(0,1-a.y*a.y)));if(n.p.y<o&&n.v.y<0&&(n.p.y=o,n.v.y<-.8?(e?.(Math.min(1,-n.v.y/4)),n.v.y*=-.34,n.v.x*=.62,n.v.z*=.62,n.w.multiplyScalar(.55),n.w.x+=(this.r()-.5)*7,n.w.z+=(this.r()-.5)*7):(n.v.y=0,n.on=1)),n.on===1){n.v.x*=Math.exp(-7*t),n.v.z*=Math.exp(-7*t),n.w.multiplyScalar(Math.exp(-9*t));let l=Math.sign(a.y)||1;er.setFromUnitVectors(a.clone(),vn(0,l,0)),n.q.premultiply(new Te().slerp(er,Math.min(1,t*11))),Math.abs(a.y)>.9995&&n.v.lengthSq()<1e-4&&(n.on=2)}}ir.setScalar(n.s),this.fly.setMatrixAt(i,vh.compose(n.p,n.q,ir))}}this.fly.instanceMatrix.needsUpdate=!0}}dispose(){this.heap.dispose(),this.fly.dispose(),this.mat.dispose()}};var bh=Math.PI;var Bx=new ii(0,0,0,"YXZ"),hf={rootwater:{sun:[-.62,.72,.42],c:"#ffdcaa",k:3.5,env:[[.42,.56,.62],[.74,.8,.66],[.2,.24,.12]],e:1.05,rim:[.4,.42,.34],air:[-.1,.12,.55,0]},larchfall:{sun:[-.55,.52,.52],c:"#ffc27a",k:3.3,env:[[.52,.56,.72],[.98,.78,.56],[.26,.18,.11]],e:.75,rim:[.5,.36,.22],air:[.42,.3,.95,1]},lanternrow:{sun:[-.42,.7,.55],c:"#ffcf98",k:2.3,env:[[.1,.15,.3],[.4,.34,.36],[.2,.14,.1]],e:1.1,rim:[.34,.46,.76],air:[.75,.16,.9,0]},gold:{sun:[-.45,.8,.6],c:"#ffe2b0",k:3.4,env:[[.62,.6,.62],[.86,.72,.52],[.22,.15,.09]],e:.95,rim:[.5,.42,.28]}},wh=class{constructor(t,e){this.r=t,this.kit=e,this.scene=new Zn,this.cam=new ke(24,1,.5,60),this.envs={},this.t=0,this.yaw=0,this.yawTo=0,this.spin=0,this.w=this.h=1,this.parts=[];let i=this.lamp=new Nr("#ffb14a",0,4.5,1.5);i.position.set(0,.86,.1),this.scene.add(i);let n=this.sun=new $n("#fff",3);n.castShadow=!0,n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:1,far:26}),n.shadow.bias=-.0015,n.shadow.normalBias=.02,n.shadow.radius=3,this.scene.add(n,n.target);let s=new dn(14,14);s.rotateX(-bh/2),this.floor=new le(s,new Cr({opacity:.5,color:"#0a0805"})),this.floor.receiveShadow=!0,this.floor.renderOrder=1,this.scene.add(this.floor);let a=64,o=new Uint8Array(a*a*4);for(let h=0;h<a;h++)for(let u=0;u<a;u++){let d=Math.max(0,1-Math.hypot(u-31.5,h-31.5)/31.5);o[(h*a+u)*4+3]=255*d*d*(3-2*d)*.72}let l=new _e(o,a,a);l.needsUpdate=!0,l.magFilter=ae;let c=new dn(1,1);c.rotateX(-bh/2),this.blob=new le(c,new An({map:l,color:"#0a0805",transparent:!0,depthWrite:!1,toneMapped:!1})),this.blob.position.y=.004,this.blob.renderOrder=2,this.scene.add(this.blob),this.back=new le(new dn(2,2),new Ae({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},k:{value:new Bt(1,1,0,0)},dim:{value:1},vig:{value:.3},time:ai.uTime,air:{value:new Bt},asp:{value:.5}},vertexShader:"varying vec2 u; void main(){u=uv; gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`uniform sampler2D t; uniform vec4 k; uniform float dim,vig,time,asp; uniform vec4 air; varying vec2 u;
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
vec4 bits(float n,float sp,float seed){ vec2 p=vec2(u.x*asp,u.y)*n; p.y+=air.x*time*sp; p.x+=seed*7.3+air.y*time*sp+sin(time*.35+p.y*.6+seed)*.35; vec2 g=floor(p),f=fract(p)-.5; float r=h(g+seed),r2=h(g.yx+seed*3.1); if(r>.42) return vec4(0.); f-=vec2(r2-.5,fract(r*17.)-.5)*.62; float a=time*(1.+r2*2.)*air.w+r2*6.3; f=mat2(cos(a),-sin(a),sin(a),cos(a))*f; f.y/=mix(1.,.30+.55*abs(sin(a*1.3+r)),step(.01,air.w)); float s=.045+.05*r2, d; if(air.w>.0){ s*=1.5; float q=max(length(f-vec2(0.,s*.62)),length(f+vec2(0.,s*.62))); d=smoothstep(s,s*.9,q); r2=clamp(r2+(f.y>0.?.18:-.12),0.,1.); } else d=smoothstep(s,s*.2,length(f)); return vec4(vec3(r2),d); }
void main(){ vec3 c=texture2D(t,(u-.5)*k.xy+.5+k.zw).rgb; if(air.z>.0){ for(int i=0;i<3;i++){ float z=float(i); vec4 b=bits(15.-z*4.5,.8+z*.5,z+1.); vec3 q=air.w>0.?mix(vec3(.62,.27,.09),vec3(.90,.60,.18),b.r):(air.x>.5?vec3(.90,.94,1.):vec3(1.,.95,.72)); float tw=air.x>.5||air.w>0.?1.:.35+.65*abs(sin(time*.9+b.r*20.)); c=mix(c,q,b.a*air.z*tw*(air.w>0.?1.:.75)); } } vec2 q=u-.5; c*=dim*(1.-vig*dot(q,q)*2.6); gl_FragColor=vec4(c,1.); }`})),this.back.frustumCulled=!1,this.back.renderOrder=-10,this.back.visible=!1,this.scene.add(this.back),this.scene.background=new It("#0c0a08"),this.mood("rootwater")}mood(t){let e=hf[t]||hf.rootwater;this.scene.environment=this.envs[t]||(this.envs[t]=this.kit.env(this.r,e.env,e.sun)),this.scene.environmentIntensity=e.e,this.back.material.uniforms.air.value.set(...e.air||[0,0,0,0]),this.sun.color.set(e.c),this.sun.intensity=e.k,this.sun.position.set(...e.sun).normalize().multiplyScalar(12),this.rim=e.rim,this.rimDir=[-e.sun[0],.7,-.7]}backdrop(t,{soft:e=0,dim:i=1,vig:n=.3,zoom:s=1,at:a=0}={}){this.zoom=s,this.at=a;let o=this.back.material.uniforms;if(!t||!(t.naturalWidth||t.width)){this.back.visible=!1;return}let l=t.naturalWidth||t.width,c=t.naturalHeight||t.height,h=document.createElement("canvas"),u=e?e/l:Math.min(1,1400/c);h.width=Math.round(l*u),h.height=Math.round(c*u);let d=h.getContext("2d");if(d.imageSmoothingQuality="high",e){let p=document.createElement("canvas");p.width=h.width*4,p.height=h.height*4;let _=p.getContext("2d");_.imageSmoothingQuality="high",_.drawImage(t,0,0,p.width,p.height),d.drawImage(p,0,0,h.width,h.height)}else d.drawImage(t,0,0,h.width,h.height);o.t.value?.dispose();let f=new Er(h);f.generateMipmaps=!1,f.minFilter=f.magFilter=ae,f.colorSpace=fi,o.t.value=f,o.dim.value=i,o.vig.value=n,this.ba=l/c,this.back.visible=!0,this.fit()}fit(){let t=this.w/this.h,e=this.back.material.uniforms,i=e.k.value,n=(this.zoom||1)*1.05;if(!this.ba)return;e.asp.value=t;let s=t>this.ba?1:t/this.ba,a=t>this.ba?this.ba/t:1;i.set(s/n,a/n,0,0),this.sway=Math.min(.03,(1-i.x)/2),i.w=Math.max(-(1-i.y)/2,Math.min((1-i.y)/2,this.at||0))}size(t,e,i){this.w=t,this.h=e,this.r.setPixelRatio(i),this.r.setSize(t,e,!1),this.fit(),this.place()}drop(){this.lamp.intensity=0,this.o&&(this.scene.remove(this.o.u.mesh),this.o.coins&&(this.scene.remove(this.o.coins.fly),this.o.coins.dispose()),this.o.mat.dispose(),this.o=null)}async show(t,{tall:e=.5,feet:i=.24,turn:n=-.42,wide:s=.86,chest:a=!1}={}){let o=this.want={},l=await this.kit.unit(t);if(this.want!==o)return null;this.drop();let c=$r(l.tex),h=Hd(l.model,c);c.userData.u.uTeam.value.set(js);let u=a?null:new Js(t,h);this.o={card:t,u:h,mat:c,act:u,chest:a,open:0,openV:0,openTo:0,y:0},u&&(u.build=1,u.hill=0,u.update(.016),(t==="net"||t==="storm")&&(u.kind="still"));let d=l.model.size,f=l.model.lo,p=a?1:Kr[t]||1;if(this.boxY=a?1.75:(d[1]+Math.max(0,f[1]))*p,(t==="swifts"||t==="parrot")&&(this.boxY*=1.25),this.boxX=Math.max(d[0],d[2]*(d[2]>d[1]*1.4?.66:.9))*p,this.o.fly=t==="swifts"?.75:t==="parrot"?.6:0,this.o.y0=t==="shark"?.35:0,this.look={tall:e,feet:i,wide:s},this.home=n,this.yaw=n-.9,this.yawTo=n,this.scene.add(h.mesh),a){let _=this.o.coins=new Ml({chest_oak:0,chest_bronze:1,chest_gold:2,chest_crown:3}[t]||0);h.mesh.add(_.heap),this.scene.add(_.fly)}return this.place(),this.o}place(){if(!this.o)return;let{tall:t,feet:e,wide:i}=this.look,n=this.w/this.h,s=Math.tan(this.cam.fov*bh/360),a=Math.max((this.boxY+this.o.fly*1.2)/t,this.boxX/(i*n)),o=a/2/s,l=.16,c=a*(.5-e);this.cam.aspect=n,this.cam.position.set(0,c+Math.sin(l)*o,Math.cos(l)*o),this.cam.lookAt(0,c,0),this.cam.far=o+30,this.cam.near=Math.max(.1,o-12),this.cam.updateProjectionMatrix();let h=this.boxX*1.15+.35;this.blob.scale.set(h,1,h*.9);let u=Math.max(2.2,this.boxY*.9,this.boxX*1.1),d=this.sun.shadow.camera;Object.assign(d,{left:-u,right:u,top:u*1.3,bottom:-u}),d.updateProjectionMatrix(),this.sun.target.position.set(0,this.boxY*.4,0)}poke(){let t=this.o,e=t?.act;e&&(e.atk>.7&&e.swing(.34),this.pokes=(this.pokes||0)+1,this.pokes%3===0&&e.do({kennel:"whistle",parrot:"echo",trapper:"lay",tortoise:"ink",sergeant:"order"}[t.card]||"none",.8))}drag(t){this.yawTo+=t*.012,this.held=.8}openLid(){let t=this.o;t&&(t.openTo=1.75,t.openV=6,t.coins?.burst(this.yaw))}shakeLid(t=1){this.o&&(this.o.sh=t)}frame(t){this.t+=t,ai.uTime.value=this.t,ai.uRim.value.setRGB(...this.rim),ai.uRimDir.value.set(...this.rimDir),ai.uWet.value=0;let e=this.o;if(this.held>0?this.held-=t:e?.chest||(this.yawTo+=(this.home+Math.sin(this.t*.45)*.22-this.yawTo)*Math.min(1,t*1.6)),this.yaw+=(this.yawTo-this.yaw)*Math.min(1,t*5),this.back.visible&&this.ba&&(this.back.material.uniforms.k.value.z=this.sway*Math.sin((this.yaw-(this.home||0))*.9)),e){let i=e.u.mesh;if(e.act){e.act.update(t,0,0);let n=i.userData.tilt||[0,0,0];i.quaternion.setFromEuler(Bx.set(n[0],this.yaw+n[1],n[2])),i.position.y=e.y0+(e.fly?e.fly+Math.sin(this.t*1.7)*.07:0),e.act.late&&(e.act.rig.floor=-9,e.act.rig.wind=1.5,e.act.rig.solve(t));let s=e.mat.userData.u;s.uSun.value=1,s.uGlow.value=e.card==="furnace"?1.5+.3*Math.sin(this.t*11):1}else{e.openV+=((e.openTo-e.open)*90-e.openV*7)*t,e.open=Math.max(0,e.open+e.openV*t),e.u.by.lid&&(e.u.by.lid.rotation.x=-e.open),e.sh=Math.max(0,(e.sh||0)-t*1.9);let n=e.sh*e.sh,s=Math.max(0,Math.sin(this.t*17))*n*.1;i.rotation.set(0,this.yaw,Math.sin(this.t*34)*.035*n),i.position.y=s+(e.fall!==void 0?e.fall:0),e.fall!==void 0&&(e.fv=(e.fv||0)-26*t,e.fall+=e.fv*t,e.fall<=0&&(e.fv<-2.4?(e.fv*=-.22,e.fall=.001,e.sh=.55,this.onland?.()):e.fall=void 0)),e.mat.userData.u.uGlow.value=.35+Math.min(1.6,e.open*1.4),this.lamp.intensity=Math.min(1,e.open)*(1.7+.18*Math.sin(this.t*7)+.1*Math.sin(this.t*17)),e.coins?.step(t,this.onping)}this.blob.material.opacity=Math.max(.25,1-i.position.y*.35)}this.r.toneMapping=ts,this.r.render(this.scene,this.cam)}};function iM(r,t){let e={canvas:r,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"},i=r.getContext("webgl2",{antialias:!0,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"});if(!i)return null;let n=new el({...e,context:i});return n.shadowMap.enabled=!0,n.shadowMap.type=Kn,n.toneMapping=ts,n.debug.checkShaderErrors=!0,n.debug.onShaderError=(s,a,o,l)=>t?.([s.getProgramInfoLog(a),s.getShaderInfoLog(o),s.getShaderInfoLog(l)].filter(Boolean).join(" | ").slice(0,600)),n}export{_h as BattleView,nh as Kit,wh as Stage,iM as makeRenderer};
