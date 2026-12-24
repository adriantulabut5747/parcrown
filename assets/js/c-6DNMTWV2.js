import{a as Gn,b as Ir,c as En,d as Ci,e as an,f as Gi,g as on,h as Ie,i as Pr,j as Zo}from"./c-LVWUAVQX.js";import{a as Vn,m as Xc,p as qc,q as Lr,r as Jo}from"./c-Z5HYY5E7.js";var Eh=0,Pl=1,Ah=2;var Un=1,Rh=2,xs=3,Oi=0,$e=1,Xe=2,Fn=0,_s=1,Ll=2,Dl=3,Nl=4,Oa=5;var On=100,Ch=101,Ih=102,Ph=103,Lh=104,Ba=200,hr=201,Dh=202,Nh=203,Ul=204,ur=205,Uh=206,Fh=207,Oh=208,Bh=209,zh=210,kh=211,Hh=212,Vh=213,Gh=214,la=0,rs=1,ca=2,as=3,ha=4,ua=5,da=6,fa=7,Fl=0,Wh=1,Xh=2,Bi=0,Ol=1,Bl=2,zl=3,kl=4,Hl=5,Vl=6,Bn=7,Sl="attached",qh="detached",Gl=300,en=301,xn=302,zn=303,dr=304,os=1e3,Li=1001,pa=1002,pe=1003,za=1004;var Wl=1005;var ne=1006,Yh=1007;var oi=1008;var je=1009,Xl=1010,ql=1011,vs=1012,ka=1013,wi=1014,qe=1015,Ti=1016,Ha=1017,Va=1018,kn=1020,Yl=35902,Zl=35899,Jl=1021,Kl=1022,Me=1023,Ni=1026,zi=1027,Ga=1028,Wa=1029,Ei=1030,Xa=1031;var qa=1033,fr=33776,pr=33777,mr=33778,gr=33779,Ya=35840,Za=35841,Ja=35842,Ka=35843,$a=36196,Qa=37492,ja=37496,to=37488,eo=37489,xr=37490,io=37491,no=37808,so=37809,ro=37810,ao=37811,oo=37812,lo=37813,co=37814,ho=37815,uo=37816,fo=37817,po=37818,mo=37819,go=37820,xo=37821,_o=36492,vo=36494,yo=36495,Mo=36283,So=36284,_r=36285,bo=36286;var ks=2300,ma=2301,aa=2302,bl=2303,wl=2400,Tl=2401,El=2402;var Zh=3200;var wo=0,Jh=1,li="",Ne="srgb",Hs="srgb-linear",Vs="linear",jt="srgb";var oa=7680;var Kh=519,$h=512,Qh=513,jh=514,$l=515,tu=516,eu=517,Ql=518,jl=519,iu=35044,To=35048;var tc="300 es",pi=2e3,ls=2001;function ad(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var od={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(od.Float16Array=Float16Array);function ld(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Gs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function nu(){let r=Gs("canvas");return r.style.display="block",r}var Yc={},cs=null;function ec(...r){let t="THREE."+r.shift();cs?cs("log",t,...r):console.log(t,...r)}function su(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ct(...r){r=su(r);let t="THREE."+r.shift();if(cs)cs("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Nt(...r){r=su(r);let t="THREE."+r.shift();if(cs)cs("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Di(...r){let t=r.join(" ");t in Yc||(Yc[t]=!0,Ct(...r))}function ru(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var au={[la]:la,[ca]:da,[ha]:ha,[as]:ua,[rs]:rs,[da]:ca,[fa]:fa,[ua]:as},Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ko=Math.PI/180,ga=180/Math.PI;function ys(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[r&255]+Ge[r>>8&255]+Ge[r>>16&255]+Ge[r>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function Kt(r,t,e){return Math.max(t,Math.min(e,r))}function cd(r,t){return(r%t+t)%t}function $o(r,t,e){return(1-e)*r+e*t}function Eo(r){return Math.pow(2,Math.floor(Math.log2(r)))}function ic(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hd(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function ud(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var oc=class oc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};oc.prototype.isVector2=!0;var Bt=oc,ye=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=s[a+0],f=s[a+1],x=s[a+2],_=s[a+3];if(d!==_||l!==u||c!==f||h!==x){let g=l*u+c*f+h*x+d*_;g<0&&(u=-u,f=-f,x=-x,_=-_,g=-g);let p=1-o;if(g<.9995){let S=Math.acos(g),w=Math.sin(S);p=Math.sin(p*S)/w,o=Math.sin(o*S)/w,l=l*p+u*o,c=c*p+f*o,h=h*p+x*o,d=d*p+_*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+x*o,d=d*p+_*o;let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[a],u=s[a+1],f=s[a+2],x=s[a+3];return t[e]=o*x+h*d+l*f-c*u,t[e+1]=l*x+h*u+c*d-o*f,t[e+2]=c*x+h*f+o*u-l*d,t[e+3]=h*x-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(s/2),u=l(i/2),f=l(n/2),x=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"YXZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"ZXY":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"ZYX":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"YZX":this._x=u*h*d+c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d-u*f*x;break;case"XZY":this._x=u*h*d-c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d+u*f*x;break;default:Ct("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(s-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lc=class lc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-s*n),d=2*(s*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=n+l*d+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Qo.copy(this).projectOnVector(t),this.sub(Qo)}reflect(t){return this.sub(Qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lc.prototype.isVector3=!0;var U=lc,Qo=new U,Zc=new ye,cc=class cc{constructor(t,e,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c)}set(t,e,i,n,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],x=i[8],_=n[0],g=n[3],p=n[6],S=n[1],w=n[4],b=n[7],A=n[2],M=n[5],m=n[8];return s[0]=a*_+o*S+l*A,s[3]=a*g+o*w+l*M,s[6]=a*p+o*b+l*m,s[1]=c*_+h*S+d*A,s[4]=c*g+h*w+d*M,s[7]=c*p+h*b+d*m,s[2]=u*_+f*S+x*A,s[5]=u*g+f*w+x*M,s[8]=u*p+f*b+x*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*s,f=c*s-a*l,x=e*d+i*u+n*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=d*_,t[1]=(n*c-h*i)*_,t[2]=(o*i-n*a)*_,t[3]=u*_,t[4]=(h*e-n*l)*_,t[5]=(n*s-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jo.makeScale(t,e)),this}rotate(t){return Di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jo.makeRotation(-t)),this}translate(t,e){return Di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};cc.prototype.isMatrix3=!0;var Ft=cc,jo=new Ft,Jc=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kc=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dd(){let r={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===jt&&(n.r=Ji(n.r),n.g=Ji(n.g),n.b=Ji(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(n.r=ss(n.r),n.g=ss(n.g),n.b=ss(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===li?Vs:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Hs]:{primaries:t,whitePoint:i,transfer:Vs,toXYZ:Jc,fromXYZ:Kc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:i,transfer:jt,toXYZ:Jc,fromXYZ:Kc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),r}var Jt=dd();function Ji(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ss(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Wn,xa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Wn===void 0&&(Wn=Gs("canvas")),Wn.width=t.width,Wn.height=t.height;let n=Wn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Wn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=Ji(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ji(e[i]/255)*255):e[i]=Ji(e[i]);return{data:e,width:t.width,height:t.height}}else return Ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fd=0,hs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(tl(n[a].image)):s.push(tl(n[a]))}else s=tl(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function tl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?xa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ct("Texture: Unable to serialize Texture."),{})}var pd=0,el=new U,Je=class r extends Ui{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=Li,n=Li,s=ne,a=oi,o=Me,l=je,c=r.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=ys(),this.name="",this.source=new hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(el).x}get height(){return this.source.getSize(el).y}get depth(){return this.source.getSize(el).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ct(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ct(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case os:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case os:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Gl;Je.DEFAULT_ANISOTROPY=1;var hc=class hc{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Kt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],x=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(x+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(f+1)/2,A=(p+1)/2,M=(h+u)/4,m=(d+_)/4,T=(x+g)/4;return w>b&&w>A?w<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(w),n=M/i,s=m/i):b>A?b<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(b),i=M/n,s=T/n):A<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(A),i=m/s,n=T/s),this.set(i,n,s,e),this}let S=Math.sqrt((g-x)*(g-x)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(g-x)/S,this.y=(d-_)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hc.prototype.isVector4=!0;var Vt=hc,_a=class extends Ui{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ne,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Vt(0,0,t,e),this.scissorTest=!1,this.viewport=new Vt(0,0,t,e),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new Je({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ne,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new hs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends _a{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ws=class extends Je{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=pe,this.minFilter=pe,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var va=class extends Je{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=pe,this.minFilter=pe,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fa=class Fa{constructor(t,e,i,n,s,a,o,l,c,h,d,u,f,x,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c,h,d,u,f,x,_,g)}set(t,e,i,n,s,a,o,l,c,h,d,u,f,x,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=x,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fa().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Xn.setFromMatrixColumn(t,0).length(),s=1/Xn.setFromMatrixColumn(t,1).length(),a=1/Xn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let u=a*h,f=a*d,x=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+x*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,x=c*h,_=c*d;e[0]=u+_*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,x=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,x=o*h,_=o*d;e[0]=l*h,e[4]=x*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=x*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+x,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-x,e[2]=x*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(md,t,gd)}lookAt(t,e,i){let n=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),ln.crossVectors(i,ni),ln.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),ln.crossVectors(i,ni)),ln.normalize(),Dr.crossVectors(ni,ln),n[0]=ln.x,n[4]=Dr.x,n[8]=ni.x,n[1]=ln.y,n[5]=Dr.y,n[9]=ni.y,n[2]=ln.z,n[6]=Dr.z,n[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],x=i[2],_=i[6],g=i[10],p=i[14],S=i[3],w=i[7],b=i[11],A=i[15],M=n[0],m=n[4],T=n[8],I=n[12],R=n[1],N=n[5],H=n[9],D=n[13],V=n[2],W=n[6],K=n[10],B=n[14],j=n[3],X=n[7],tt=n[11],_t=n[15];return s[0]=a*M+o*R+l*V+c*j,s[4]=a*m+o*N+l*W+c*X,s[8]=a*T+o*H+l*K+c*tt,s[12]=a*I+o*D+l*B+c*_t,s[1]=h*M+d*R+u*V+f*j,s[5]=h*m+d*N+u*W+f*X,s[9]=h*T+d*H+u*K+f*tt,s[13]=h*I+d*D+u*B+f*_t,s[2]=x*M+_*R+g*V+p*j,s[6]=x*m+_*N+g*W+p*X,s[10]=x*T+_*H+g*K+p*tt,s[14]=x*I+_*D+g*B+p*_t,s[3]=S*M+w*R+b*V+A*j,s[7]=S*m+w*N+b*W+A*X,s[11]=S*T+w*H+b*K+A*tt,s[15]=S*I+w*D+b*B+A*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],x=t[3],_=t[7],g=t[11],p=t[15],S=l*f-c*u,w=o*f-c*d,b=o*u-l*d,A=a*f-c*h,M=a*u-l*h,m=a*d-o*h;return e*(_*S-g*w+p*b)-i*(x*S-g*A+p*M)+n*(x*w-_*A+p*m)-s*(x*b-_*M+g*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(s*h-o*l)+n*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],x=t[12],_=t[13],g=t[14],p=t[15],S=e*o-i*a,w=e*l-n*a,b=e*c-s*a,A=i*l-n*o,M=i*c-s*o,m=n*c-s*l,T=h*_-d*x,I=h*g-u*x,R=h*p-f*x,N=d*g-u*_,H=d*p-f*_,D=u*p-f*g,V=S*D-w*H+b*N+A*R-M*I+m*T;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/V;return t[0]=(o*D-l*H+c*N)*W,t[1]=(n*H-i*D-s*N)*W,t[2]=(_*m-g*M+p*A)*W,t[3]=(u*M-d*m-f*A)*W,t[4]=(l*R-a*D-c*I)*W,t[5]=(e*D-n*R+s*I)*W,t[6]=(g*b-x*m-p*w)*W,t[7]=(h*m-u*b+f*w)*W,t[8]=(a*H-o*R+c*T)*W,t[9]=(i*R-e*H-s*T)*W,t[10]=(x*M-_*b+p*S)*W,t[11]=(d*b-h*M-f*S)*W,t[12]=(o*I-a*N-l*T)*W,t[13]=(e*N-i*I+n*T)*W,t[14]=(_*w-x*A-g*S)*W,t[15]=(h*A-d*w+u*S)*W,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,d=o+o,u=s*c,f=s*h,x=s*d,_=a*h,g=a*d,p=o*d,S=l*c,w=l*h,b=l*d,A=i.x,M=i.y,m=i.z;return n[0]=(1-(_+p))*A,n[1]=(f+b)*A,n[2]=(x-w)*A,n[3]=0,n[4]=(f-b)*M,n[5]=(1-(u+p))*M,n[6]=(g+S)*M,n[7]=0,n[8]=(x+w)*m,n[9]=(g-S)*m,n[10]=(1-(u+_))*m,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=Xn.set(n[0],n[1],n[2]).length(),o=Xn.set(n[4],n[5],n[6]).length(),l=Xn.set(n[8],n[9],n[10]).length();s<0&&(a=-a),_i.copy(this);let c=1/a,h=1/o,d=1/l;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=d,_i.elements[9]*=d,_i.elements[10]*=d,e.setFromRotationMatrix(_i),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,a,o=pi,l=!1){let c=this.elements,h=2*s/(e-t),d=2*s/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),x,_;if(l)x=s/(a-s),_=a*s/(a-s);else if(o===pi)x=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===ls)x=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=pi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n),x,_;if(l)x=1/(a-s),_=a/(a-s);else if(o===pi)x=-2/(a-s),_=-(a+s)/(a-s);else if(o===ls)x=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Fa.prototype.isMatrix4=!0;var Ht=Fa,Xn=new U,_i=new Ht,md=new U(0,0,0),gd=new U(1,1,1),ln=new U,Dr=new U,ni=new U,$c=new Ht,Qc=new ye,Ke=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return $c.makeRotationFromQuaternion(t),this.setFromRotationMatrix($c,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qc.setFromEuler(this),this.setFromQuaternion(Qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ke.DEFAULT_ORDER="XYZ";var Xs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xd=0,jc=new U,qn=new ye,Wi=new Ht,Nr=new U,Ls=new U,_d=new U,vd=new ye,th=new U(1,0,0),eh=new U(0,1,0),ih=new U(0,0,1),nh={type:"added"},yd={type:"removed"},Yn={type:"childadded",child:null},il={type:"childremoved",child:null},nl=!0,sl=!0,Qe=class r extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new U,e=new Ke,i=new ye,n=new U(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ht},normalMatrix:{value:new Ft}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=nl,this.matrixWorldAutoUpdate=sl,this.matrixWorldNeedsUpdate=!1,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qn.setFromAxisAngle(t,e),this.quaternion.multiply(qn),this}rotateOnWorldAxis(t,e){return qn.setFromAxisAngle(t,e),this.quaternion.premultiply(qn),this}rotateX(t){return this.rotateOnAxis(th,t)}rotateY(t){return this.rotateOnAxis(eh,t)}rotateZ(t){return this.rotateOnAxis(ih,t)}translateOnAxis(t,e){return jc.copy(t).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(th,t)}translateY(t){return this.translateOnAxis(eh,t)}translateZ(t){return this.translateOnAxis(ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Nr.copy(t):Nr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Ls,Nr,this.up):Wi.lookAt(Nr,Ls,this.up),this.quaternion.setFromRotationMatrix(Wi),n&&(Wi.extractRotation(n.matrixWorld),qn.setFromRotationMatrix(Wi),this.quaternion.premultiply(qn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nh),Yn.child=t,this.dispatchEvent(Yn),Yn.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yd),il.child=t,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nh),Yn.child=t,this.dispatchEvent(Yn),Yn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,t,_d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sl=t}};Qe.DEFAULT_UP=new U(0,1,0);var Ln=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Md={type:"move"},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,x=.005;c.inputState.pinching&&u>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Md)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ln;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},An={h:0,s:0,l:0};function rl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var It=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Jt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Jt.workingColorSpace){if(t=cd(t,1),e=Kt(e,0,1),i=Kt(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=rl(a,s,t+1/3),this.g=rl(a,s,t),this.b=rl(a,s,t-1/3)}return Jt.colorSpaceToWorking(this,n),this}setStyle(t,e=Ne){function i(s){s!==void 0&&parseFloat(s)<1&&Ct("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Ct("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Ct("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let i=ou[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ct("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return Jt.workingToColorSpace(We.copy(this),t),Math.round(Kt(We.r*255,0,255))*65536+Math.round(Kt(We.g*255,0,255))*256+Math.round(Kt(We.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(We.copy(this),e);let i=We.r,n=We.g,s=We.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Ne){Jt.workingToColorSpace(We.copy(this),t);let e=We.r,i=We.g,n=We.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(An),vi.s===0&&(vi.h=An.h),An.s===0&&(An.h=vi.h);let i=$o(vi.h,An.h,e),n=$o(vi.s,An.s,e),s=$o(vi.l,An.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new It;It.NAMES=ou;var Dn=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ke,this.environmentIntensity=1,this.environmentRotation=new Ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},yi=new U,Xi=new U,al=new U,qi=new U,Zn=new U,Jn=new U,sh=new U,ol=new U,ll=new U,cl=new U,hl=new Vt,ul=new Vt,dl=new Vt,qs=class r{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),yi.subVectors(t,e),n.cross(yi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){yi.subVectors(n,e),Xi.subVectors(i,e),al.subVectors(t,e);let a=yi.dot(yi),o=yi.dot(Xi),l=yi.dot(al),c=Xi.dot(Xi),h=Xi.dot(al),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,x=(a*h-o*l)*u;return s.set(1-f-x,x,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qi.x),l.addScaledVector(a,qi.y),l.addScaledVector(o,qi.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return hl.setScalar(0),ul.setScalar(0),dl.setScalar(0),hl.fromBufferAttribute(t,e),ul.fromBufferAttribute(t,i),dl.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(hl,s.x),a.addScaledVector(ul,s.y),a.addScaledVector(dl,s.z),a}static isFrontFacing(t,e,i,n){return yi.subVectors(i,e),Xi.subVectors(t,e),yi.cross(Xi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),yi.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;Zn.subVectors(n,i),Jn.subVectors(s,i),ol.subVectors(t,i);let l=Zn.dot(ol),c=Jn.dot(ol);if(l<=0&&c<=0)return e.copy(i);ll.subVectors(t,n);let h=Zn.dot(ll),d=Jn.dot(ll);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Zn,a);cl.subVectors(t,s);let f=Zn.dot(cl),x=Jn.dot(cl);if(x>=0&&f<=x)return e.copy(s);let _=f*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(Jn,o);let g=h*x-f*d;if(g<=0&&d-h>=0&&f-x>=0)return sh.subVectors(s,n),o=(d-h)/(d-h+(f-x)),e.copy(n).addScaledVector(sh,o);let p=1/(g+_+u);return a=_*p,o=u*p,e.copy(i).addScaledVector(Zn,a).addScaledVector(Jn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mi):Mi.fromBufferAttribute(s,a),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ur.copy(i.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ds),Fr.subVectors(this.max,Ds),Kn.subVectors(t.a,Ds),$n.subVectors(t.b,Ds),Qn.subVectors(t.c,Ds),!fl(Sd,Kn,$n,Qn,Fr)))return!1;cn.subVectors($n,Kn),hn.subVectors(Qn,$n),Rn.subVectors(Kn,Qn);let e=[0,-cn.z,cn.y,0,-hn.z,hn.y,0,-Rn.z,Rn.y,cn.z,0,-cn.x,hn.z,0,-hn.x,Rn.z,0,-Rn.x,-cn.y,cn.x,0,-hn.y,hn.x,0,-Rn.y,Rn.x,0];return fl(e,Kn,$n,Qn,Fr)?(Or.crossVectors(cn,hn),e=[Or.x,Or.y,Or.z],fl(e,Kn,$n,Qn,Fr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new U,new U,new U,new U,new U,new U,new U,new U],Mi=new U,Ur=new bi,Kn=new U,$n=new U,Qn=new U,cn=new U,hn=new U,Rn=new U,Ds=new U,Fr=new U,Or=new U,Cn=new U,Sd=[1,0,0,0,1,0,0,0,1];function fl(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Cn.fromArray(r,s);let o=n.x*Math.abs(Cn.x)+n.y*Math.abs(Cn.y)+n.z*Math.abs(Cn.z),l=t.dot(Cn),c=e.dot(Cn),h=i.dot(Cn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Te=new U,Br=new Bt,bd=0,le=class extends Ui{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=iu,this.updateRanges=[],this.gpuType=qe,this.version=0,this._normalizationScale=t!==void 0?ic(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ud(t,this.array)}};var Ys=class extends le{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Zs=class extends le{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var _e=class extends le{constructor(t,e,i){super(new Float32Array(t),e,i)}},wd=new bi,Ns=new U,pl=new U,Fi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):wd.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ns.subVectors(t,this.center);let e=Ns.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ns,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ns.copy(t.center).add(pl)),this.expandByPoint(Ns.copy(t.center).sub(pl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Td=0,fi=new Ht,ml=new Qe,jn=new U,si=new bi,Us=new bi,Ii=new U,zr=new U,kr=new U,Ee=class r extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ad(t)?Zs:Ys)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ft().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,i){return fi.makeTranslation(t,e,i),this.applyMatrix4(fi),this}scale(t,e,i){return fi.makeScale(t,e,i),this.applyMatrix4(fi),this}lookAt(t){return ml.lookAt(t),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jn).negate(),this.translate(jn.x,jn.y,jn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];si.setFromBufferAttribute(s),this.morphTargetsRelative?(zr.addVectors(this.boundingBox.min,si.min),kr.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(zr),this.boundingBox.expandByPoint(kr)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Us.setFromBufferAttribute(o),this.morphTargetsRelative?(zr.addVectors(si.min,Us.min),kr.addVectors(si.max,Us.max),si.expandByPoint(zr),si.expandByPoint(kr)):(si.expandByPoint(Us.min),si.expandByPoint(Us.max))}si.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)Ii.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Ii));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ii.fromBufferAttribute(o,c),l&&(jn.fromBufferAttribute(t,c),Ii.add(jn)),n=Math.max(n,i.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new le(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new U,l[I]=new U;let h=new U,d=new U,u=new U,f=new Bt,x=new Bt,_=new Bt,g=new U,p=new U;function S(I,R,N){c[I]=c[R]=c[N]=1,h.fromBufferAttribute(i,I),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,N),f.fromBufferAttribute(s,I),x.fromBufferAttribute(s,R),_.fromBufferAttribute(s,N),d.sub(h),u.sub(h),x.sub(f),_.sub(f);let H=1/(x.x*_.y-_.x*x.y);isFinite(H)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(u,-x.y).multiplyScalar(H),p.copy(u).multiplyScalar(x.x).addScaledVector(d,-_.x).multiplyScalar(H),o[I].add(g),o[R].add(g),o[N].add(g),l[I].add(p),l[R].add(p),l[N].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,R=w.length;I<R;++I){let N=w[I],H=N.start,D=N.count;for(let V=H,W=Math.min(t.count,H+D);V<W;V+=3)S(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let b=new U,A=new U,M=new U,m=new U;function T(I){M.fromBufferAttribute(n,I),m.copy(M);let R=o[I];b.copy(R),b.sub(M.multiplyScalar(M.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(m.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(m,b).normalize()),A.crossVectors(m,R);let H=A.dot(l[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,H)}for(let I=0,R=i.count;I<R;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new U,s=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let x=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,x),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ii.fromBufferAttribute(t,e),Ii.normalize(),t.setXYZ(e,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,x=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)u[x++]=c[f++]}return new le(u,h,d)}if(this.index===null)return Ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gl=new U,Ed=new U,Ad=new Ft,Si=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=gl.subVectors(i,e).cross(Ed.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(gl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Ad.getNormalMatrix(t),n=this.coplanarPoint(gl).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Rd=0,Ki=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=_s,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ul,this.blendDst=ur,this.blendEquation=On,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oa,this.stencilZFail=oa,this.stencilZPass=oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ct(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ct(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Si().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Bt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Zi=new U,xl=new U,Hr=new U,Vr=new U,Js=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){xl.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),Vr.copy(this.origin).sub(xl);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Hr),o=Vr.dot(this.direction),l=-Vr.dot(Hr),c=Vr.lengthSq(),h=Math.abs(1-a*a),d,u,f,x;if(h>0)if(d=a*l-o,u=a*o-l,x=s*h,d>=0)if(u>=-x)if(u<=x){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(xl).addScaledVector(Hr,u),f}intersectSphere(t,e){if(t.radius<0)return null;Zi.subVectors(t.center,this.origin);let i=Zi.dot(this.direction),n=Zi.dot(Zi)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,i,n,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,x=e.x-a.x,_=e.y-a.y,g=e.z-a.z,p=i.x-a.x,S=i.y-a.y,w=i.z-a.z,b=Math.abs(l),A=Math.abs(c),M=Math.abs(h),m,T,I,R,N,H,D,V,W,K,B,j;if(b>=A&&b>=M?(I=l,H=d,W=x,j=p,l>=0?(m=c,T=h,R=u,N=f,D=_,V=g,K=S,B=w):(m=h,T=c,R=f,N=u,D=g,V=_,K=w,B=S)):A>=M?(I=c,H=u,W=_,j=S,c>=0?(m=h,T=l,R=f,N=d,D=g,V=x,K=w,B=p):(m=l,T=h,R=d,N=f,D=x,V=g,K=p,B=w)):(I=h,H=f,W=g,j=w,h>=0?(m=l,T=c,R=d,N=u,D=x,V=_,K=p,B=S):(m=c,T=l,R=u,N=d,D=_,V=x,K=S,B=p)),I===0)return null;let X=m/I,tt=T/I,_t=1/I,vt=R-X*H,qt=N-tt*H,J=D-X*W,mt=V-tt*W,St=K-X*j,Rt=B-tt*j,gt=St*mt-Rt*J,zt=vt*Rt-qt*St,be=J*qt-mt*vt;if(n){if(gt<0||zt<0||be<0)return null}else if((gt<0||zt<0||be<0)&&(gt>0||zt>0||be>0))return null;let Pt=gt+zt+be;if(Pt===0)return null;let te=_t*(gt*H+zt*W+be*j);return(Pt>0?te<0:te>0)?null:this.at(te/Pt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ds=class extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rh=new Ht,In=new Js,Gr=new Fi,ah=new U,Wr=new U,Xr=new U,qr=new U,oh=new U,lh=new U,ch=new U,Yr=new Bt,Zr=new Bt,Jr=new Bt,_l=new Vt,Kr=new Vt,hh=new U,$r=new U,ce=class extends Qe{constructor(t=new Ee,e=new ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(a&&l){Kr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(_l.fromBufferAttribute(a[c],e),o?Kr.addScaledVector(_l,d):Kr.addScaledVector(_l.sub(i),d))}i.add(Kr)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gr.copy(i.boundingSphere),Gr.applyMatrix4(s),In.copy(t.ray).recast(t.near),!(Gr.containsPoint(In.origin)===!1&&(In.intersectSphere(Gr,ah)===null||In.origin.distanceToSquared(ah)>(t.far-t.near)**2))&&(rh.copy(s).invert(),In.copy(t.ray).applyMatrix4(rh),!(i.boundingBox!==null&&In.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,In)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let g=u[x],p=a[g.materialIndex],S=Math.max(g.start,f.start),w=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=S,A=w;b<A;b+=3){let M=o.getX(b),m=o.getX(b+1),T=o.getX(b+2);n=Qr(this,p,t,i,c,h,d,M,m,T),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let x=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=x,p=_;g<p;g+=3){let S=o.getX(g),w=o.getX(g+1),b=o.getX(g+2);n=Qr(this,a,t,i,c,h,d,S,w,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let g=u[x],p=a[g.materialIndex],S=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=S,A=w;b<A;b+=3){let M=b,m=b+1,T=b+2;n=Qr(this,p,t,i,c,h,d,M,m,T),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let x=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=x,p=_;g<p;g+=3){let S=g,w=g+1,b=g+2;n=Qr(this,a,t,i,c,h,d,S,w,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function Cd(r,t,e,i,n,s,a,o){let l;if(t.side===$e?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===Oi,o),l===null)return null;$r.copy(o),$r.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo($r);return c<e.near||c>e.far?null:{distance:c,point:$r.clone(),object:r}}function Qr(r,t,e,i,n,s,a,o,l,c){r.getVertexAttribute("position",o,Wr),r.getVertexAttribute("position",l,Xr),r.getVertexAttribute("position",c,qr);let h=Cd(r,t,e,i,Wr,Xr,qr,hh);if(h){let d=new U;qs.getBarycoord(hh,Wr,Xr,qr,d),n&&(r.getVertexAttribute("uv",o,Yr),r.getVertexAttribute("uv",l,Zr),r.getVertexAttribute("uv",c,Jr),h.uv=new Bt().addScaledVector(Yr,d.x).addScaledVector(Zr,d.y).addScaledVector(Jr,d.z)),s&&(r.getVertexAttribute("uv1",o,Yr),r.getVertexAttribute("uv1",l,Zr),r.getVertexAttribute("uv1",c,Jr),h.uv1=new Bt().addScaledVector(Yr,d.x).addScaledVector(Zr,d.y).addScaledVector(Jr,d.z)),a&&(r.getVertexAttribute("normal",o,oh),r.getVertexAttribute("normal",l,lh),r.getVertexAttribute("normal",c,ch),h.normal=new U().addScaledVector(oh,d.x).addScaledVector(lh,d.y).addScaledVector(ch,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};qs.getNormal(Wr,Xr,qr,u.normal),h.face=u,h.barycoord=d}return h}var Fs=new Vt,uh=new Vt,dh=new Vt,fh=new Vt,Os=new Vt,jr=new U,vl=new Fi,ph=new Ht,yl=new Js,Ks=class extends ce{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sl,this.bindMatrix=new Ht,this.bindMatrixInverse=new Ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new bi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,jr),this.boundingBox.expandByPoint(jr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,jr),this.boundingSphere.expandByPoint(jr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vl.copy(this.boundingSphere),vl.applyMatrix4(n),t.ray.intersectsSphere(vl)!==!1&&(ph.copy(n).invert(),yl.copy(t.ray).applyMatrix4(ph),!(this.boundingBox!==null&&yl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,yl)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(Os.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,Os),i.x=Os.x,i.y=Os.y,i.z=Os.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Vt,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Sl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qh?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ct("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;uh.fromBufferAttribute(n.attributes.skinIndex,t),dh.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(Fs.copy(e),e.set(0,0,0,0)):(Fs.set(e.x,e.y,e.z,1),e.set(0,0,0)),Fs.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=dh.getComponent(s);if(a!==0){let o=uh.getComponent(s);fh.copy(Fs).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(fh,a)}}return e.isVector4&&(e.w=Fs.w),e.applyMatrix4(this.bindMatrixInverse)}},fs=class extends Qe{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fe=class extends Je{constructor(t=null,e=1,i=1,n,s,a,o,l,c=pe,h=pe,d,u){super(null,a,o,l,c,h,n,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mh=new Ht,Id=new Ht,$s=class r{constructor(t=[],e=[]){this.uuid=ys(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ct("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Ht)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Ht;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,a=t.length;s<a;s++){let o=t[s]?t[s].matrixWorld:Id;mh.multiplyMatrices(o,e[s]),mh.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Fe(e,t,t,Me,qe);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let s=t.bones[i],a=e[s];a===void 0&&(Ct("Skeleton: No bone found with UUID:",s),a=new fs),this.bones.push(a),this.boneInverses.push(new Ht().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,s=e.length;n<s;n++){let a=e[n];t.bones.push(a.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},$i=class extends le{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ts=new Ht,gh=new Ht,ta=[],xh=new bi,Pd=new Ht,Bs=new ce,zs=new Fi,dn=class extends ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $i(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Pd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ts),xh.copy(t.boundingBox).applyMatrix4(ts),this.boundingBox.union(xh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ts),zs.copy(t.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(i),t.ray.intersectsSphere(zs)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,ts),gh.multiplyMatrices(i,ts),Bs.matrixWorld=gh,Bs.raycast(t,ta);for(let a=0,o=ta.length;a<o;a++){let l=ta[a];l.instanceId=s,l.object=this,e.push(l)}ta.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fe(new Float32Array(n*this.count),n,this.count,Ga,qe));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Pn=new Fi,Ld=new Bt(.5,.5),ea=new U,fn=class{constructor(t=new Si,e=new Si,i=new Si,n=new Si,s=new Si,a=new Si){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=pi,i=!1){let n=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],x=s[8],_=s[9],g=s[10],p=s[11],S=s[12],w=s[13],b=s[14],A=s[15];if(n[0].setComponents(c-a,f-h,p-x,A-S).normalize(),n[1].setComponents(c+a,f+h,p+x,A+S).normalize(),n[2].setComponents(c+o,f+d,p+_,A+w).normalize(),n[3].setComponents(c-o,f-d,p-_,A-w).normalize(),i)n[4].setComponents(l,u,g,b).normalize(),n[5].setComponents(c-l,f-u,p-g,A-b).normalize();else if(n[4].setComponents(c-l,f-u,p-g,A-b).normalize(),e===pi)n[5].setComponents(c+l,f+u,p+g,A+b).normalize();else if(e===ls)n[5].setComponents(l,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pn)}intersectsSprite(t){Pn.center.set(0,0,0);let e=Ld.distanceTo(t.center);return Pn.radius=.7071067811865476+e,Pn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ea.x=n.normal.x>0?t.max.x:t.min.x,ea.y=n.normal.y>0?t.max.y:t.min.y,ea.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_h=new Ht,ya=class r{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];_h.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new fn),i[n].setFromProjectionMatrix(_h,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new fn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new r().copy(this)}};var Qs=class extends Je{constructor(t=[],e=en,i,n,s,a,o,l,c,h){super(t,e,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},js=class extends Je{constructor(t,e,i,n,s,a,o,l,c){super(t,e,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qi=class extends Je{constructor(t,e,i=wi,n,s,a,o=pe,l=pe,c,h=Ni,d=1){if(h!==Ni&&h!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},tr=class extends Qi{constructor(t,e=wi,i=en,n,s,a=pe,o=pe,l,c=Ni){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},er=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ps=class r extends Ee{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;x("z","y","x",-1,-1,i,e,t,a,s,0),x("z","y","x",1,-1,i,e,-t,a,s,1),x("x","z","y",1,1,t,i,e,n,a,2),x("x","z","y",1,-1,t,i,-e,n,a,3),x("x","y","z",1,-1,t,e,i,n,s,4),x("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(d,2));function x(_,g,p,S,w,b,A,M,m,T,I){let R=b/m,N=A/T,H=b/2,D=A/2,V=M/2,W=m+1,K=T+1,B=0,j=0,X=new U;for(let tt=0;tt<K;tt++){let _t=tt*N-D;for(let vt=0;vt<W;vt++){let qt=vt*R-H;X[_]=qt*S,X[g]=_t*w,X[p]=V,c.push(X.x,X.y,X.z),X[_]=0,X[g]=0,X[p]=M>0?1:-1,h.push(X.x,X.y,X.z),d.push(vt/m),d.push(1-tt/T),B+=1}}for(let tt=0;tt<T;tt++)for(let _t=0;_t<m;_t++){let vt=u+_t+W*tt,qt=u+_t+W*(tt+1),J=u+(_t+1)+W*(tt+1),mt=u+(_t+1)+W*tt;l.push(vt,qt,mt),l.push(qt,J,mt),j+=6}o.addGroup(f,j,I),f+=j,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ma=class r extends Ee{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],a=[];o(n),c(i),h(),this.setAttribute("position",new _e(s,3)),this.setAttribute("normal",new _e(s.slice(),3)),this.setAttribute("uv",new _e(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let w=new U,b=new U,A=new U;for(let M=0;M<e.length;M+=3)f(e[M+0],w),f(e[M+1],b),f(e[M+2],A),l(w,b,A,S)}function l(S,w,b,A){let M=A+1,m=[];for(let T=0;T<=M;T++){m[T]=[];let I=S.clone().lerp(b,T/M),R=w.clone().lerp(b,T/M),N=M-T;for(let H=0;H<=N;H++)H===0&&T===M?m[T][H]=I:m[T][H]=I.clone().lerp(R,H/N)}for(let T=0;T<M;T++)for(let I=0;I<2*(M-T)-1;I++){let R=Math.floor(I/2);I%2===0?(u(m[T][R+1]),u(m[T+1][R]),u(m[T][R])):(u(m[T][R+1]),u(m[T+1][R+1]),u(m[T+1][R]))}}function c(S){let w=new U;for(let b=0;b<s.length;b+=3)w.x=s[b+0],w.y=s[b+1],w.z=s[b+2],w.normalize().multiplyScalar(S),s[b+0]=w.x,s[b+1]=w.y,s[b+2]=w.z}function h(){let S=new U;for(let w=0;w<s.length;w+=3){S.x=s[w+0],S.y=s[w+1],S.z=s[w+2];let b=g(S)/2/Math.PI+.5,A=p(S)/Math.PI+.5;a.push(b,1-A)}x(),d()}function d(){for(let S=0;S<a.length;S+=6){let w=a[S+0],b=a[S+2],A=a[S+4],M=Math.max(w,b,A),m=Math.min(w,b,A);M>.9&&m<.1&&(w<.2&&(a[S+0]+=1),b<.2&&(a[S+2]+=1),A<.2&&(a[S+4]+=1))}}function u(S){s.push(S.x,S.y,S.z)}function f(S,w){let b=S*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function x(){let S=new U,w=new U,b=new U,A=new U,M=new Bt,m=new Bt,T=new Bt;for(let I=0,R=0;I<s.length;I+=9,R+=6){S.set(s[I+0],s[I+1],s[I+2]),w.set(s[I+3],s[I+4],s[I+5]),b.set(s[I+6],s[I+7],s[I+8]),M.set(a[R+0],a[R+1]),m.set(a[R+2],a[R+3]),T.set(a[R+4],a[R+5]),A.copy(S).add(w).add(b).divideScalar(3);let N=g(A);_(M,R+0,S,N),_(m,R+2,w,N),_(T,R+4,b,N)}}function _(S,w,b,A){A<0&&S.x===1&&(a[w]=S.x-1),b.x===0&&b.z===0&&(a[w]=A/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var ir=class r extends Ma{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var ji=class r extends Ee{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,f=[],x=[],_=[],g=[];for(let p=0;p<h;p++){let S=p*u-a;for(let w=0;w<c;w++){let b=w*d-s;x.push(b,-S,0),_.push(0,0,1),g.push(w/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let w=S+c*p,b=S+c*(p+1),A=S+1+c*(p+1),M=S+1+c*p;f.push(w,b,M),f.push(b,A,M)}this.setIndex(f),this.setAttribute("position",new _e(x,3)),this.setAttribute("normal",new _e(_,3)),this.setAttribute("uv",new _e(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var nr=class extends Ki{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new It(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Hn(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(vh(n))n.isRenderTargetTexture?(Ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(vh(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Ye(r){let t={};for(let e=0;e<r.length;e++){let i=Hn(r[e]);for(let n in i)t[n]=i[n]}return t}function vh(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Dd(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function nc(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var lu={clone:Hn,merge:Ye},Nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nd,this.fragmentShader=Ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hn(t.uniforms),this.uniformsGroups=Dd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new It().setHex(n.value);break;case"v2":this.uniforms[i].value=new Bt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new U().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Vt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ft().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ht().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Sa=class extends Oe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tn=class extends Ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ba=class extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wa=class extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function es(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function ia(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var pn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ta=class extends pn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tl:s=t,o=2*e-i;break;case El:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Tl:a=t,l=2*i-e;break;case El:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(i-e)/(n-e),_=x*x,g=_*x,p=-u*g+2*u*_-u*x,S=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*x+1,w=(-1-f)*g+(1.5+f)*_+.5*x,b=f*g-f*_;for(let A=0;A!==o;++A)s[A]=p*a[h+A]+S*a[c+A]+w*a[l+A]+b*a[d+A];return s}},Ea=class extends pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},Aa=class extends pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ra=class extends pn{interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(i-e)/(n-e),_=1-x;for(let g=0;g!==o;++g)s[g]=a[c+g]*_+a[l+g]*x;return s}let u=o*2,f=t-1;for(let x=0;x!==o;++x){let _=a[c+x],g=a[l+x],p=f*u+x*2,S=d[p],w=d[p+1],b=t*u+x*2,A=h[b],M=h[b+1],m=Od(i,e,S,A,n);s[x]=cu(m,_,w,M,g)}return s}};function cu(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function Fd(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function Od(r,t,e,i,n){let s=(r-t)/(n-t);for(let a=0;a<8;a++){let o=cu(s,t,e,i,n)-r;if(Math.abs(o)<1e-10)break;let l=Fd(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var ai=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=es(e,this.TimeBufferType),this.values=es(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:es(t.times,Array),values:es(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),ia(t.settings)&&(i.settings={inTangents:es(t.settings.inTangents,Array),outTangents:es(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ra(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ks:e=this.InterpolantFactoryMethodDiscrete;break;case ma:e=this.InterpolantFactoryMethodLinear;break;case aa:e=this.InterpolantFactoryMethodSmooth;break;case bl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ct("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return aa;case this.InterpolantFactoryMethodBezier:return bl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;ia(this.settings)&&(yh(this.settings.inTangents,t),yh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;ia(this.settings)&&(Mh(this.settings.inTangents,t),Mh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&ld(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Nt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===aa,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let x=0;x!==i;++x){let _=e[d+x];if(_!==e[u+x]||_!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,ia(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function yh(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function Mh(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=ma;var mn=class extends ai{constructor(t,e,i){super(t,e,i)}};mn.prototype.ValueTypeName="bool";mn.prototype.ValueBufferType=Array;mn.prototype.DefaultInterpolation=ks;mn.prototype.InterpolantFactoryMethodLinear=void 0;mn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}};Ca.prototype.ValueTypeName="color";var Ia=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}};Ia.prototype.ValueTypeName="number";var Pa=class extends pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)ye.slerpFlat(s,0,a,c-o,a,c,l);return s}},sr=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}};sr.prototype.ValueTypeName="quaternion";sr.prototype.InterpolantFactoryMethodSmooth=void 0;var gn=class extends ai{constructor(t,e,i){super(t,e,i)}};gn.prototype.ValueTypeName="string";gn.prototype.ValueBufferType=Array;gn.prototype.DefaultInterpolation=ks;gn.prototype.InterpolantFactoryMethodLinear=void 0;gn.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}};La.prototype.ValueTypeName="vector";var Da=class{constructor(t,e,i){let n=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],x=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hu=new Da,Na=class{constructor(t){this.manager=t!==void 0?t:hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Na.DEFAULT_MATERIAL_NAME="__DEFAULT";var rr=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Ml=new Ht,Sh=new U,bh=new U,ar=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=je,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fn,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sh),bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ml,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;t.coordinateSystem===ls||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ml)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},na=new U,sa=new ye,Pi=new U,or=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(na,sa,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,sa,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(na,sa,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,sa,Pi.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},un=new U,wh=new Bt,Th=new Bt,Ue=class extends or{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(un.x,un.y).multiplyScalar(-t/un.z),un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(un.x,un.y).multiplyScalar(-t/un.z)}getViewSize(t,e){return this.getViewBounds(t,wh,Th),e.subVectors(Th,wh)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ko*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Al=class extends ar{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0}},lr=class extends rr{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Al}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},cr=class extends or{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rl=class extends ar{constructor(){super(new cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nn=class extends rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Rl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ms=class extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var is=-90,ns=1,gs=class extends Qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ue(is,ns,t,e);n.layers=this.layers,this.add(n);let s=new Ue(is,ns,t,e);s.layers=this.layers,this.add(s);let a=new Ue(is,ns,t,e);a.layers=this.layers,this.add(a);let o=new Ue(is,ns,t,e);o.layers=this.layers,this.add(o);let l=new Ue(is,ns,t,e);l.layers=this.layers,this.add(l);let c=new Ue(is,ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===pi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ls)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Ua=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var sc="\\[\\]\\.:\\/",Bd=new RegExp("["+sc+"]","g"),rc="[^"+sc+"]",zd="[^"+sc.replace("\\.","")+"]",kd=/((?:WC+[\/:])*)/.source.replace("WC",rc),Hd=/(WCOD+)?/.source.replace("WCOD",zd),Vd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rc),Gd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rc),Wd=new RegExp("^"+kd+Hd+Vd+Gd+"$"),Xd=["material","materials","bones","map"],ra=["__proto__","constructor","prototype"],Cl=class{constructor(t,e,i){let n=i||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},oe=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bd,"")}static parseTrackName(t){let e=Wd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Xd.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(ra.includes(i)||ra.includes(e.objectIndex)||ra.includes(n)||ra.includes(s)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=Cl;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hx=new Float32Array(1);var uc=class uc{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};uc.prototype.isMatrix2=!0;var Il=uc;function ac(r,t,e,i){let n=qd(i);switch(e){case Jl:return r*t;case Ga:return r*t/n.components*n.byteLength;case Wa:return r*t/n.components*n.byteLength;case Ei:return r*t*2/n.components*n.byteLength;case Xa:return r*t*2/n.components*n.byteLength;case Kl:return r*t*3/n.components*n.byteLength;case Me:return r*t*4/n.components*n.byteLength;case qa:return r*t*4/n.components*n.byteLength;case fr:case pr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case mr:case gr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Za:case Ka:return Math.max(r,16)*Math.max(t,8)/4;case Ya:case Ja:return Math.max(r,8)*Math.max(t,8)/2;case $a:case Qa:case to:case eo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ja:case xr:case io:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case no:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case so:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case ro:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ao:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case oo:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case lo:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case co:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case ho:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case uo:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case fo:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case po:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case mo:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case go:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case xo:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case _o:case vo:case yo:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Mo:case So:return Math.ceil(r/4)*Math.ceil(t/4)*8;case _r:case bo:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qd(r){switch(r){case je:case Xl:return{byteLength:1,components:1};case vs:case ql:case Ti:return{byteLength:2,components:1};case Ha:case Va:return{byteLength:2,components:4};case wi:case ka:case qe:return{byteLength:4,components:1};case Yl:case Zl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Lu(){let r=null,t=!1,e=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Zd(r){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,h,d),l.onUploadCallback();let x;if(h instanceof Float32Array)x=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=r.HALF_FLOAT;else if(h instanceof Uint16Array)x=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=r.SHORT;else if(h instanceof Uint32Array)x=r.UNSIGNED_INT;else if(h instanceof Int32Array)x=r.INT;else if(h instanceof Int8Array)x=r.BYTE;else if(h instanceof Uint8Array)x=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(r.bindBuffer(h,l),u.length===0)r.bufferSubData(h,0,d);else{u.sort(n);let f=0;for(let x=1;x<u.length;x++){let _=u[f],g=u[x];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,u[f]=g)}u.length=f+1;for(let x=0,_=u.length;x<_;x++){let g=u[x];r.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var Jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kd=`#ifdef USE_ALPHAHASH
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
#endif`,$d=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ef=`#ifdef USE_AOMAP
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
#endif`,nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sf=`#ifdef USE_BATCHING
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
#endif`,rf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cf=`#ifdef USE_IRIDESCENCE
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
#endif`,hf=`#ifdef USE_BUMPMAP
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vf=`#define PI 3.141592653589793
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
} // validated`,yf=`vec3 transformedNormal = objectNormal;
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
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ef=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Af=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Df=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ff=`#ifdef USE_GRADIENTMAP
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
}`,Of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hf=`#ifdef USE_ANISOTROPY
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
#endif`,Vf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qf=`PhysicalMaterial material;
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
#endif`,Yf=`uniform sampler2D dfgLUT;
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
}`,Zf=`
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
#endif`,Jf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$f=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rp=`#if defined( USE_POINTS_UV )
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
#endif`,ap=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cp=`#if defined( USE_MORPHCOLORS )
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
#endif`,hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,up=`#ifdef USE_MORPHTARGETS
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
#endif`,dp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_p=`#ifdef USE_NORMALMAP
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
#endif`,vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ap=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ip=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Np=`float getShadowMask() {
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
}`,Up=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fp=`#ifdef USE_SKINNING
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
#endif`,Op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bp=`#ifdef USE_SKINNING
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
#endif`,zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#ifdef USE_TRANSMISSION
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kp=`uniform sampler2D t2D;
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qp=`uniform float backgroundBlurriness;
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`#include <common>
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
}`,im=`#if DEPTH_PACKING == 3200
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
}`,nm=`#define DISTANCE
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
}`,sm=`#define DISTANCE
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`uniform float scale;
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#include <common>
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#define LAMBERT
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
}`,dm=`#define LAMBERT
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
}`,fm=`#define MATCAP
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
}`,pm=`#define MATCAP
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
}`,mm=`#define NORMAL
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
}`,gm=`#define NORMAL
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
}`,xm=`#define PHONG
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
}`,_m=`#define PHONG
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
}`,vm=`#define STANDARD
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
}`,ym=`#define STANDARD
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
}`,Mm=`#define TOON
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
}`,Sm=`#define TOON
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
}`,bm=`uniform float size;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,Em=`uniform vec3 color;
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
}`,Am=`uniform float rotation;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Jd,alphahash_pars_fragment:Kd,alphamap_fragment:$d,alphamap_pars_fragment:Qd,alphatest_fragment:jd,alphatest_pars_fragment:tf,aomap_fragment:ef,aomap_pars_fragment:nf,batching_pars_vertex:sf,batching_vertex:rf,begin_vertex:af,beginnormal_vertex:of,bsdfs:lf,iridescence_fragment:cf,bumpmap_pars_fragment:hf,clipping_planes_fragment:uf,clipping_planes_pars_fragment:df,clipping_planes_pars_vertex:ff,clipping_planes_vertex:pf,color_fragment:mf,color_pars_fragment:gf,color_pars_vertex:xf,color_vertex:_f,common:vf,defaultnormal_vertex:yf,displacementmap_pars_vertex:Mf,displacementmap_vertex:Sf,emissivemap_fragment:bf,emissivemap_pars_fragment:wf,colorspace_fragment:Tf,colorspace_pars_fragment:Ef,envmap_fragment:Af,envmap_common_pars_fragment:Rf,envmap_pars_fragment:Cf,envmap_pars_vertex:If,envmap_physical_pars_fragment:Hf,envmap_vertex:Pf,fog_vertex:Lf,fog_pars_vertex:Df,fog_fragment:Nf,fog_pars_fragment:Uf,gradientmap_pars_fragment:Ff,lightmap_pars_fragment:Of,lights_lambert_fragment:Bf,lights_lambert_pars_fragment:zf,lights_pars_begin:kf,lights_toon_fragment:Vf,lights_toon_pars_fragment:Gf,lights_phong_fragment:Wf,lights_phong_pars_fragment:Xf,lights_physical_fragment:qf,lights_physical_pars_fragment:Yf,lights_fragment_begin:Zf,lights_fragment_maps:Jf,lights_fragment_end:Kf,lightprobes_pars_fragment:$f,logdepthbuf_fragment:Qf,logdepthbuf_pars_fragment:jf,logdepthbuf_pars_vertex:tp,logdepthbuf_vertex:ep,map_fragment:ip,map_pars_fragment:np,map_particle_fragment:sp,map_particle_pars_fragment:rp,metalnessmap_fragment:ap,metalnessmap_pars_fragment:op,morphinstance_vertex:lp,morphcolor_vertex:cp,morphnormal_vertex:hp,morphtarget_pars_vertex:up,morphtarget_vertex:dp,normal_fragment_begin:fp,normal_fragment_maps:pp,normal_pars_fragment:mp,normal_pars_vertex:gp,normal_vertex:xp,normalmap_pars_fragment:_p,clearcoat_normal_fragment_begin:vp,clearcoat_normal_fragment_maps:yp,clearcoat_pars_fragment:Mp,iridescence_pars_fragment:Sp,opaque_fragment:bp,packing:wp,premultiplied_alpha_fragment:Tp,project_vertex:Ep,dithering_fragment:Ap,dithering_pars_fragment:Rp,roughnessmap_fragment:Cp,roughnessmap_pars_fragment:Ip,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Lp,shadowmap_vertex:Dp,shadowmask_pars_fragment:Np,skinbase_vertex:Up,skinning_pars_vertex:Fp,skinning_vertex:Op,skinnormal_vertex:Bp,specularmap_fragment:zp,specularmap_pars_fragment:kp,tonemapping_fragment:Hp,tonemapping_pars_fragment:Vp,transmission_fragment:Gp,transmission_pars_fragment:Wp,uv_pars_fragment:Xp,uv_pars_vertex:qp,uv_vertex:Yp,worldpos_vertex:Zp,background_vert:Jp,background_frag:Kp,backgroundCube_vert:$p,backgroundCube_frag:Qp,cube_vert:jp,cube_frag:tm,depth_vert:em,depth_frag:im,distance_vert:nm,distance_frag:sm,equirect_vert:rm,equirect_frag:am,linedashed_vert:om,linedashed_frag:lm,meshbasic_vert:cm,meshbasic_frag:hm,meshlambert_vert:um,meshlambert_frag:dm,meshmatcap_vert:fm,meshmatcap_frag:pm,meshnormal_vert:mm,meshnormal_frag:gm,meshphong_vert:xm,meshphong_frag:_m,meshphysical_vert:vm,meshphysical_frag:ym,meshtoon_vert:Mm,meshtoon_frag:Sm,points_vert:bm,points_frag:wm,shadow_vert:Tm,shadow_frag:Em,sprite_vert:Am,sprite_frag:Rm},Mr=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Qs(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ps(5,5,5),s=new Oe({name:"CubemapFromEquirect",uniforms:Hn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$e,blending:Fn});s.uniforms.tEquirect.value=e;let a=new ce(n,s),o=e.minFilter;return e.minFilter===oi&&(e.minFilter=ne),new gs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},Co=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new gs(1,10,null),this._boxMesh=new ce(new ps(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===en||t.mapping===xn?(this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Io(r,t,e){return new Mr(r,{minFilter:oi,generateMipmaps:t,type:Ti,colorSpace:Hs,depthBuffer:e})}function bs(r,t,e){return new Oe({name:r,uniforms:t,vertexShader:Wt.cube_vert,fragmentShader:e,side:$e,blending:Fn,depthTest:!1,depthWrite:!1})}function uu(r){return bs(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function du(r){return bs(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Cm=256,fu=256,Im=512,pc=class{constructor(t){this._cubeMapGenerator=new Co(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Eo(6/s),16),Cm),o=Math.min(2*a,fu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Io(a,!1,!1),i.texture.minFilter=ne);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Pm());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===en||t.mapping===xn?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Eo(n),fu),Im);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Io(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Pm(){return bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var pt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Hi={basic:{uniforms:Ye([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ye([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ye([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ye([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ye([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new It(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ye([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ye([pt.points,pt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ye([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ye([pt.common,pt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ye([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ye([pt.sprite,pt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:Ye([pt.common,pt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:Ye([pt.lights,pt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Hi.physical={uniforms:Ye([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Ao={r:0,b:0,g:0},Lm=new Ht,Du=new Ft;Du.set(-1,0,0,0,1,0,0,0,1);function Dm(r,t,e,i,n,s){let a=new It(0),o=n===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,x=null;function _(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let m=M.mapping;(m===en||m===xn||m===zn||m===dr)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(A):M=t.get(M)}return M}function g(A){let M=A.background,m=f.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(A,m));let T=A.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==T){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;x===null&&(x=new pc(r)),m.renderTarget=x.fromTexture(M,T,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=T}return m.renderTarget.texture}function p(A){let M=!1,m=_(A);m===null?w(a,o):m&&m.isColor&&(w(m,1),M=!0);let T=r.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function S(A,M){let m=_(M);m&&m.isCubeTexture?(c===void 0&&(c=new ce(new ps(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:Hn(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Lm.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Du),c.material.toneMapped=Jt.getTransfer(m.colorSpace)!==jt,(h!==m||d!==m.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=r.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ce(new ji(2,2),new Oe({name:"BackgroundMaterial",uniforms:Hn(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(m.colorSpace)!==jt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=r.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,M){A.getRGB(Ao,nc(r)),e.buffers.color.setClear(Ao.r,Ao.g,Ao.b,M,s)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(A,M=1){a.set(A),o=M,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,w(a,o)},render:p,addToRenderList:S,dispose:b}}function Nm(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null),s=n,a=!1;function o(N,H,D,V,W){let K=!1,B=d(N,V,D,H);s!==B&&(s=B,c(s.object)),K=f(N,V,D,W),K&&x(N,V,D,W),W!==null&&t.update(W,r.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,b(N,H,D,V),W!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return r.createVertexArray()}function c(N){return r.bindVertexArray(N)}function h(N){return r.deleteVertexArray(N)}function d(N,H,D,V){let W=V.wireframe===!0,K=i[H.id];K===void 0&&(K={},i[H.id]=K);let B=N.isInstancedMesh===!0?N.id:0,j=K[B];j===void 0&&(j={},K[B]=j);let X=j[D.id];X===void 0&&(X={},j[D.id]=X);let tt=X[W];return tt===void 0&&(tt=u(l()),X[W]=tt),tt}function u(N){let H=[],D=[],V=[];for(let W=0;W<e;W++)H[W]=0,D[W]=0,V[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:D,attributeDivisors:V,object:N,attributes:{},index:null}}function f(N,H,D,V){let W=s.attributes,K=H.attributes,B=0,j=D.getAttributes();for(let X in j)if(j[X].location>=0){let _t=W[X],vt=K[X];if(vt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(vt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(vt=N.instanceColor)),_t===void 0||_t.attribute!==vt||vt&&_t.data!==vt.data)return!0;B++}return s.attributesNum!==B||s.index!==V}function x(N,H,D,V){let W={},K=H.attributes,B=0,j=D.getAttributes();for(let X in j)if(j[X].location>=0){let _t=K[X];_t===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(_t=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(_t=N.instanceColor));let vt={};vt.attribute=_t,_t&&_t.data&&(vt.data=_t.data),W[X]=vt,B++}s.attributes=W,s.attributesNum=B,s.index=V}function _(){let N=s.newAttributes;for(let H=0,D=N.length;H<D;H++)N[H]=0}function g(N){p(N,0)}function p(N,H){let D=s.newAttributes,V=s.enabledAttributes,W=s.attributeDivisors;D[N]=1,V[N]===0&&(r.enableVertexAttribArray(N),V[N]=1),W[N]!==H&&(r.vertexAttribDivisor(N,H),W[N]=H)}function S(){let N=s.newAttributes,H=s.enabledAttributes;for(let D=0,V=H.length;D<V;D++)H[D]!==N[D]&&(r.disableVertexAttribArray(D),H[D]=0)}function w(N,H,D,V,W,K,B){B===!0?r.vertexAttribIPointer(N,H,D,W,K):r.vertexAttribPointer(N,H,D,V,W,K)}function b(N,H,D,V){_();let W=V.attributes,K=D.getAttributes(),B=H.defaultAttributeValues;for(let j in K){let X=K[j];if(X.location>=0){let tt=W[j];if(tt===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(tt=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(tt=N.instanceColor)),tt!==void 0){let _t=tt.normalized,vt=tt.itemSize,qt=t.get(tt);if(qt===void 0)continue;let J=qt.buffer,mt=qt.type,St=qt.bytesPerElement,Rt=mt===r.INT||mt===r.UNSIGNED_INT||tt.gpuType===ka;if(tt.isInterleavedBufferAttribute){let gt=tt.data,zt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,be=tt.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Pt=0;Pt<X.locationSize;Pt++)p(X.location+Pt,gt.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Pt=0;Pt<X.locationSize;Pt++)g(X.location+Pt);r.bindBuffer(r.ARRAY_BUFFER,J);for(let Pt=0;Pt<X.locationSize;Pt++)w(X.location+Pt,vt/X.locationSize,mt,_t,zt*St,(be+vt/X.locationSize*Pt)*St,Rt)}else{if(tt.isInstancedBufferAttribute){for(let gt=0;gt<X.locationSize;gt++)p(X.location+gt,tt.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let gt=0;gt<X.locationSize;gt++)g(X.location+gt);r.bindBuffer(r.ARRAY_BUFFER,J);for(let gt=0;gt<X.locationSize;gt++)w(X.location+gt,vt/X.locationSize,mt,_t,vt*St,vt/X.locationSize*gt*St,Rt)}}else if(B!==void 0){let _t=B[j];if(_t!==void 0)switch(_t.length){case 2:r.vertexAttrib2fv(X.location,_t);break;case 3:r.vertexAttrib3fv(X.location,_t);break;case 4:r.vertexAttrib4fv(X.location,_t);break;default:r.vertexAttrib1fv(X.location,_t)}}}}S()}function A(){I();for(let N in i){let H=i[N];for(let D in H){let V=H[D];for(let W in V){let K=V[W];for(let B in K)h(K[B].object),delete K[B];delete V[W]}}delete i[N]}}function M(N){if(i[N.id]===void 0)return;let H=i[N.id];for(let D in H){let V=H[D];for(let W in V){let K=V[W];for(let B in K)h(K[B].object),delete K[B];delete V[W]}}delete i[N.id]}function m(N){for(let H in i){let D=i[H];for(let V in D){let W=D[V];if(W[N.id]===void 0)continue;let K=W[N.id];for(let B in K)h(K[B].object),delete K[B];delete W[N.id]}}}function T(N){for(let H in i){let D=i[H],V=N.isInstancedMesh===!0?N.id:0,W=D[V];if(W!==void 0){for(let K in W){let B=W[K];for(let j in B)h(B[j].object),delete B[j];delete W[K]}delete D[V],Object.keys(D).length===0&&delete i[H]}}}function I(){R(),a=!0,s!==n&&(s=n,c(s.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function Um(r,t,e){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Fm(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(m){return!(m!==Me&&i.convert(m)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let T=m===Ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==je&&m!==qe&&!T&&i.convert(m)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ct("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),S=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),b=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=r.getParameter(r.MAX_SAMPLES),M=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:b,maxSamples:A,samples:M}}function Om(r){let t=this,e=null,i=0,n=!1,s=!1,a=new Si,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let x=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=r.get(d);if(!n||x===null||x.length===0||s&&!g)s?h(null):c();else{let S=s?0:i,w=S*4,b=p.clippingState||null;l.value=b,b=h(x,u,w,f);for(let A=0;A!==w;++A)b[A]=e[A];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,x){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,x!==!0||g===null){let p=f+_*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,b=f;w!==_;++w,b+=4)a.copy(d[w]).applyMatrix4(S,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var pu=256,Bm=3,zm=20,Nu=256,Uu=16,km=3,Hm=new U,Vm=new It,Ss=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Co(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:a=256,position:o=Hm}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Vm));let g=new gs(i,n,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=x,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pu,Eo(t))}_fromTexture(t,e){t.mapping===en||t.mapping===xn?this._setSize(t.image.length===0?pu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Io(t,!1,!1),i=Math.log2(t)-Bm;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Io(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gm(),this._integrationMaterial=Wm());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Uu);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-km)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Nu*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Xm());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function Gm(){return bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nu}u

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
	`)}function Wm(){return bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uu}},`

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
	`)}function Xm(){return bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zm}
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
	`)}function qm(r){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?a(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===zn||f===dr)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let _=new Mr(x.height);return _.fromEquirectangularTexture(r,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,x=f===zn||f===dr,_=f===en||f===xn;if(x||_){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Ss(r)),g=x?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let S=u.image;return x&&S&&S.height>0||_&&S&&l(S)?(i===null&&(i=new Ss(r)),g=x?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===zn?u.mapping=en:f===dr&&(u.mapping=xn),u}function l(u){let f=0,x=6;for(let _=0;_<x;_++)u[_]!==void 0&&f++;return f===x}function c(u){let f=u.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function Ym(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Di("WebGLRenderer: "+i+" extension not supported."),n}}}function Zm(r,t,e,i){let n={},s=new WeakMap,a=new FinalizationRegistry(x=>delete n[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let g in x.attributes)t.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete n[x.id],a.unregister(x);let _=s.get(x);_&&(t.remove(_),s.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,_){return n[_.id]!==void 0||(_.addEventListener("dispose",o),n[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(x){let _=x.attributes;for(let g in _)t.update(_[g],r.ARRAY_BUFFER)}function d(x){let _=x.index,g=x.attributes.position,p=0;if(g===void 0)return;let S=_!==null?_.count:g.count-1,w=g.count>=65535?Zs:Ys,b=new w(Math.ceil(S/3)*6,1),A=b.array;if(_!==null){let m=_.array;p=_.version;for(let T=0,I=0;T<S;T+=3){let R=m[T+0],N=m[T+1],H=m[T+2];A[I++]=R,A[I++]=N,A[I++]=N,A[I++]=H,A[I++]=H,A[I++]=R}}else{p=g.version;for(let m=0,T=0;m<S;m+=3){let I=m+0,R=m+1,N=m+2;A[T++]=I,A[T++]=R,A[T++]=R,A[T++]=N,A[T++]=N,A[T++]=I}}b.version=p;let M=s.get(x);M&&t.remove(M),s.set(x,b)}function u(x){let _=s.get(x);if(_){let g=x.index;g!==null&&_.version<g.version&&d(x)}else d(x);return s.get(x)}function f(){for(let x in n){let _=n[x].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Jm(r,t,e){let i;function n(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,u){r.drawElements(i,u,s,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(r.drawElementsInstanced(i,u,s,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g];e.update(_,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Km(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function $m(r,t,e){let i=new WeakMap,n=new Vt;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let I=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],w=0;f===!0&&(w=1),x===!0&&(w=2),_===!0&&(w=3);let b=o.attributes.position.count*w,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*A*4*d),m=new Ws(M,b,A,d);m.type=qe,m.needsUpdate=!0;let T=w*4;for(let R=0;R<d;R++){let N=g[R],H=p[R],D=S[R],V=b*A*4*R;for(let W=0;W<N.count;W++){let K=W*T;f===!0&&(n.fromBufferAttribute(N,W),M[V+K+0]=n.x,M[V+K+1]=n.y,M[V+K+2]=n.z,M[V+K+3]=0),x===!0&&(n.fromBufferAttribute(H,W),M[V+K+4]=n.x,M[V+K+5]=n.y,M[V+K+6]=n.z,M[V+K+7]=0),_===!0&&(n.fromBufferAttribute(D,W),M[V+K+8]=n.x,M[V+K+9]=n.y,M[V+K+10]=n.z,M[V+K+11]=D.itemSize===4?n.w:1)}}u={count:d,texture:m,size:new Bt(b,A)},i.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",x),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Qm(r,t,e,i,n){let s=new WeakMap;function a(c){let h=n.render.frame,d=c.geometry,u=t.get(c,d);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var jm={[Ol]:"LINEAR_TONE_MAPPING",[Bl]:"REINHARD_TONE_MAPPING",[zl]:"CINEON_TONE_MAPPING",[kl]:"ACES_FILMIC_TONE_MAPPING",[Vl]:"AGX_TONE_MAPPING",[Bn]:"NEUTRAL_TONE_MAPPING",[Hl]:"CUSTOM_TONE_MAPPING"};function t0(r,t,e,i,n,s){let a=new ri(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ee;h.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _e([0,2,0,0,2,0],2));let d=new Sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ce(h,d),f=new cr(-1,1,1,-1,0,1),x=null,_=null,g=!1,p,S=null,w=[],b=!1,A=performance.now();this.setSize=function(M,m){a.setSize(M,m),o!==null&&o.setSize(M,m),l!==null&&l.setSize(M,m);for(let T=0;T<w.length;T++){let I=w[T];I.setSize&&I.setSize(M,m)}},this.setEffects=function(M){w=M,b=w.length>0&&w[0].isRenderPass===!0;let m=a.width,T=a.height;w.length>0&&o===null&&(o=new ri(m,T,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new ri(m,T,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let I=n===!0&&w.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Qi(m,T),s===!0&&(c.format=zi,c.type=kn)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<w.length;R++){let N=w[R];N.setSize&&N.setSize(m,T),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,m){if(g||M.toneMapping===Bi&&w.length===0)return!1;if(S=m,m!==null){let T=m.width,I=m.height;(a.width!==T||a.height!==I)&&this.setSize(T,I)}return b===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=Bi,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=p,g=!0;let m=performance.now(),T=(m-A)/1e3;A=m;let I=a,R=o;for(let N=0;N<w.length;N++){let H=w[N];H.enabled!==!1&&(H.render(M,R,I,T),H.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(x!==M.outputColorSpace||_!==M.toneMapping){x=M.outputColorSpace,_=M.toneMapping,d.defines={},Jt.getTransfer(x)===jt&&(d.defines.SRGB_TRANSFER="");let N=jm[_];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(S),M.render(u,f),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Fu=new Je,Ou=new Qi(1,1),Bu=new tr(1),zu=new Ws,ku=new va,Hu=new Qs,mu=[],gu=[],xu=new Float32Array(16),_u=new Float32Array(9),vu=new Float32Array(4);function ws(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=mu[n];if(s===void 0&&(s=new Float32Array(n),mu[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Pe(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Le(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function Lo(r,t){let e=gu[t];e===void 0&&(e=new Int32Array(t),gu[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function e0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function i0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;r.uniform2fv(this.addr,t),Le(e,t)}}function n0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;r.uniform3fv(this.addr,t),Le(e,t)}}function s0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;r.uniform4fv(this.addr,t),Le(e,t)}}function r0(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;vu.set(i),r.uniformMatrix2fv(this.addr,!1,vu),Le(e,i)}}function a0(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;_u.set(i),r.uniformMatrix3fv(this.addr,!1,_u),Le(e,i)}}function o0(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;xu.set(i),r.uniformMatrix4fv(this.addr,!1,xu),Le(e,i)}}function l0(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function c0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;r.uniform2iv(this.addr,t),Le(e,t)}}function h0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;r.uniform3iv(this.addr,t),Le(e,t)}}function u0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;r.uniform4iv(this.addr,t),Le(e,t)}}function d0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function f0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;r.uniform2uiv(this.addr,t),Le(e,t)}}function p0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;r.uniform3uiv(this.addr,t),Le(e,t)}}function m0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;r.uniform4uiv(this.addr,t),Le(e,t)}}function Do(r){return r.version===0&&(r.compareFunction=jl,r.needsUpdate=!0),r}function g0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=Do(Ou):s=Fu,e.setTexture2D(t||s,n)}function x0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||ku,n)}function _0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Do(Bu):s=Hu,e.setTextureCube(t||s,n)}function v0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||zu,n)}function y0(r){switch(r){case 5126:return e0;case 35664:return i0;case 35665:return n0;case 35666:return s0;case 35674:return r0;case 35675:return a0;case 35676:return o0;case 5124:case 35670:return l0;case 35667:case 35671:return c0;case 35668:case 35672:return h0;case 35669:case 35673:return u0;case 5125:return d0;case 36294:return f0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return x0;case 35680:case 36300:case 36308:case 36293:return _0;case 36289:case 36303:case 36311:case 36292:return v0}}function M0(r,t){r.uniform1fv(this.addr,t)}function S0(r,t){let e=ws(t,this.size,2);r.uniform2fv(this.addr,e)}function b0(r,t){let e=ws(t,this.size,3);r.uniform3fv(this.addr,e)}function w0(r,t){let e=ws(t,this.size,4);r.uniform4fv(this.addr,e)}function T0(r,t){let e=ws(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function E0(r,t){let e=ws(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function A0(r,t){let e=ws(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function R0(r,t){r.uniform1iv(this.addr,t)}function C0(r,t){r.uniform2iv(this.addr,t)}function I0(r,t){r.uniform3iv(this.addr,t)}function P0(r,t){r.uniform4iv(this.addr,t)}function L0(r,t){r.uniform1uiv(this.addr,t)}function D0(r,t){r.uniform2uiv(this.addr,t)}function N0(r,t){r.uniform3uiv(this.addr,t)}function U0(r,t){r.uniform4uiv(this.addr,t)}function F0(r,t,e){let i=this.cache,n=t.length,s=Lo(e,n);Pe(i,s)||(r.uniform1iv(this.addr,s),Le(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=Do(Ou):a=Fu;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,s[o])}function O0(r,t,e){let i=this.cache,n=t.length,s=Lo(e,n);Pe(i,s)||(r.uniform1iv(this.addr,s),Le(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||ku,s[a])}function B0(r,t,e){let i=this.cache,n=t.length,s=Lo(e,n);Pe(i,s)||(r.uniform1iv(this.addr,s),Le(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=Do(Bu):a=Hu;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,s[o])}function z0(r,t,e){let i=this.cache,n=t.length,s=Lo(e,n);Pe(i,s)||(r.uniform1iv(this.addr,s),Le(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||zu,s[a])}function k0(r){switch(r){case 5126:return M0;case 35664:return S0;case 35665:return b0;case 35666:return w0;case 35674:return T0;case 35675:return E0;case 35676:return A0;case 5124:case 35670:return R0;case 35667:case 35671:return C0;case 35668:case 35672:return I0;case 35669:case 35673:return P0;case 5125:return L0;case 36294:return D0;case 36295:return N0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return B0;case 36289:case 36303:case 36311:case 36292:return z0}}var mc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=y0(e.type)}},gc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=k0(e.type)}},xc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},dc=/(\w+)(\])?(\[|\.)?/g;function yu(r,t){r.seq.push(t),r.map[t.id]=t}function H0(r,t,e){let i=r.name,n=i.length;for(dc.lastIndex=0;;){let s=dc.exec(i),a=dc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){yu(e,c===void 0?new mc(o,r,t):new gc(o,r,t));break}else{let d=e.map[o];d===void 0&&(d=new xc(o),yu(e,d)),e=d}}}var Ms=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);H0(o,l,this)}let n=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Mu(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var V0=37297,G0=0;function W0(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Su=new Ft;function X0(r){Jt._getMatrix(Su,Jt.workingColorSpace,r);let t=`mat3( ${Su.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(r)){case Vs:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return Ct("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function bu(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+W0(r.getShaderSource(t),o)}else return s}function q0(r,t){let e=X0(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Y0={[Ol]:"Linear",[Bl]:"Reinhard",[zl]:"Cineon",[kl]:"ACESFilmic",[Vl]:"AgX",[Bn]:"Neutral",[Hl]:"Custom"};function Z0(r,t){let e=Y0[t];return e===void 0?(Ct("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ro=new U;function J0(){Jt.getLuminanceCoefficients(Ro);let r=Ro.x.toFixed(4),t=Ro.y.toFixed(4),e=Ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function $0(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Q0(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function yr(r){return r!==""}function wu(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tu(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var j0=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(r){return r.replace(j0,tg)}function tg(r,t){let e=Wt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _c(e)}var eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eu(r){return r.replace(eg,ig)}function ig(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Au(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var ng={[Un]:"SHADOWMAP_TYPE_PCF",[xs]:"SHADOWMAP_TYPE_VSM"};function sg(r){return ng[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rg={[xn]:"ENVMAP_MODE_REFRACTION"};function ag(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":rg[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var og={[Fl]:"ENVMAP_BLENDING_MULTIPLY",[Wh]:"ENVMAP_BLENDING_MIX",[Xh]:"ENVMAP_BLENDING_ADD"};function lg(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":og[r.combine]||"ENVMAP_BLENDING_NONE"}function cg(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=sg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ag(e),d=lg(e),u=K0(e),f=$0(s),x=n.createProgram(),_,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(yr).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(yr).join(`
`),g.length>0&&(g+=`
`)):(_=[Au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),g=[Au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Bi?Z0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,q0("linearToOutputTexel",e.outputColorSpace),J0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),a=_c(a),a=wu(a,e),a=Tu(a,e),o=_c(o),o=wu(o,e),o=Tu(o,e),a=Eu(a),o=Eu(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=p+_+a,w=p+g+o,b=Mu(n,n.VERTEX_SHADER,S),A=Mu(n,n.FRAGMENT_SHADER,w);n.attachShader(x,b),n.attachShader(x,A),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function M(R){if(r.debug.checkShaderErrors){let N=n.getProgramInfoLog(x)||"",H=n.getShaderInfoLog(b)||"",D=n.getShaderInfoLog(A)||"",V=N.trim(),W=H.trim(),K=D.trim(),B=!0,j=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,x,b,A);else{let X=bu(n,b,"vertex"),tt=bu(n,A,"fragment");Nt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+X+`
`+tt)}else V!==""?Ct("WebGLProgram: Program Info Log:",V):(W===""||K==="")&&(j=!1);j&&(R.diagnostics={runnable:B,programLog:V,vertexShader:{log:W,prefix:_},fragmentShader:{log:K,prefix:g}})}n.deleteShader(b),n.deleteShader(A),m=new Ms(n,x),T=Q0(n,x)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=n.getProgramParameter(x,V0)),I},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=G0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=A,this}var hg=0,vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new yc(t),e.set(t,i)),i}},yc=class{constructor(t){this.id=hg++,this.code=t,this.usedTimes=0}};function ug(r){return r===Ei||r===xr||r===_r}function dg(r,t,e,i,n,s){let a=new Xs,o=new vc,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function x(m,T,I,R,N,H){let D=R.fog,V=N.geometry,W=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,K=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,B=t.get(m.envMap||W,K),j=u[m.type],X=i.precision;m.precision!==null&&(X=i.getMaxPrecision(m.precision),X!==m.precision&&Ct("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let tt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,_t=tt!==void 0?tt.length:0,vt=0;V.morphAttributes.position!==void 0&&(vt=1),V.morphAttributes.normal!==void 0&&(vt=2),V.morphAttributes.color!==void 0&&(vt=3);let qt,J,mt,St;if(j){let ft=Hi[j];qt=ft.vertexShader,J=ft.fragmentShader}else{qt=m.vertexShader,J=m.fragmentShader;let ft=o.getVertexShaderStage(m),Gt=o.getFragmentShaderStage(m);o.update(m,ft,Gt),mt=ft.id,St=Gt.id}let Rt=r.getRenderTarget(),gt=r.state.buffers.depth.getReversed(),zt=N.isInstancedMesh===!0,be=N.isBatchedMesh===!0,Pt=!!m.map,te=!!m.matcap,he=!!B,Yt=he&&B.isPMREMTexture===!0,Be=!!m.aoMap,ge=!!m.lightMap,ci=!!m.bumpMap&&m.wireframe===!1,ue=!!m.normalMap,mi=!!m.displacementMap,ze=!!m.emissiveMap,ii=!!m.metalnessMap,hi=!!m.roughnessMap,ui=m.anisotropy>0,L=m.clearcoat>0,di=m.diffuseRoughness>0,de=m.dispersion>0,fe=m.retroreflectivity>0,ot=m.iridescence>0,Re=m.sheen>0,Lt=m.transmission>0,Ot=ui&&!!m.anisotropyMap,E=L&&!!m.clearcoatMap,v=L&&!!m.clearcoatNormalMap,F=L&&!!m.clearcoatRoughnessMap,et=di&&!!m.diffuseRoughnessMap,$=ot&&!!m.iridescenceMap,rt=ot&&!!m.iridescenceThicknessMap,lt=Re&&!!m.sheenColorMap,Y=Re&&!!m.sheenRoughnessMap,Z=!!m.specularMap,at=!!m.specularColorMap,yt=!!m.specularIntensityMap,C=Lt&&!!m.transmissionMap,q=Lt&&!!m.thicknessMap,it=!!m.gradientMap,st=!!m.alphaMap,ut=m.alphaTest>0,dt=!!m.alphaHash,Dt=!!m.extensions,nt=Bi;m.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(nt=r.toneMapping);let kt=Yt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Et={shaderID:j,shaderType:m.type,shaderName:m.name,vertexShader:qt,fragmentShader:J,defines:m.defines,customVertexShaderID:mt,customFragmentShaderID:St,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:be,batchingColor:be&&N._colorsTexture!==null,instancing:zt,instancingColor:zt&&N.instanceColor!==null,instancingMorph:zt&&N.morphTexture!==null,outputColorSpace:Rt===null?r.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Pt,matcap:te,envMap:he,envMapMode:he&&B.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?kt.length-1:null,envMapSize:Yt?kt[0].width:null,aoMap:Be,lightMap:ge,bumpMap:ci,normalMap:ue,displacementMap:mi,emissiveMap:ze,normalMapObjectSpace:ue&&m.normalMapType===Jh,normalMapTangentSpace:ue&&m.normalMapType===wo,packedNormalMap:ue&&m.normalMapType===wo&&ug(m.normalMap.format),metalnessMap:ii,roughnessMap:hi,anisotropy:ui,anisotropyMap:Ot,clearcoat:L,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:F,diffuseRoughness:di,diffuseRoughnessMap:et,dispersion:de,retroreflection:fe,iridescence:ot,iridescenceMap:$,iridescenceThicknessMap:rt,sheen:Re,sheenColorMap:lt,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:at,specularIntensityMap:yt,transmission:Lt,transmissionMap:C,thicknessMap:q,gradientMap:it,opaque:m.transparent===!1&&m.blending===_s&&m.alphaToCoverage===!1,alphaMap:st,alphaTest:ut,alphaHash:dt,combine:m.combine,mapUv:Pt&&f(m.map.channel),aoMapUv:Be&&f(m.aoMap.channel),lightMapUv:ge&&f(m.lightMap.channel),bumpMapUv:ci&&f(m.bumpMap.channel),normalMapUv:ue&&f(m.normalMap.channel),displacementMapUv:mi&&f(m.displacementMap.channel),emissiveMapUv:ze&&f(m.emissiveMap.channel),metalnessMapUv:ii&&f(m.metalnessMap.channel),roughnessMapUv:hi&&f(m.roughnessMap.channel),anisotropyMapUv:Ot&&f(m.anisotropyMap.channel),clearcoatMapUv:E&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(m.sheenRoughnessMap.channel),specularMapUv:Z&&f(m.specularMap.channel),specularColorMapUv:at&&f(m.specularColorMap.channel),specularIntensityMapUv:yt&&f(m.specularIntensityMap.channel),transmissionMapUv:C&&f(m.transmissionMap.channel),thicknessMapUv:q&&f(m.thicknessMap.channel),alphaMapUv:st&&f(m.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ue||ui),vertexNormals:!!V.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Pt||st),fog:!!D,useFog:m.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||V.attributes.normal===void 0&&ue===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:gt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:vt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(ft=>ft.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:nt,decodeVideoTexture:Pt&&m.map.isVideoTexture===!0&&Jt.getTransfer(m.map.colorSpace)===jt,decodeVideoTextureEmissive:ze&&m.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(m.emissiveMap.colorSpace)===jt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Xe,flipSided:m.side===$e,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Dt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&m.extensions.multiDraw===!0||be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function _(m){let T=[];if(m.shaderID?T.push(m.shaderID):(T.push(m.customVertexShaderID),T.push(m.customFragmentShaderID)),m.defines!==void 0)for(let I in m.defines)T.push(I),T.push(m.defines[I]);return m.isRawShaderMaterial===!1&&(g(T,m),p(T,m)),T.push(m.customProgramCacheKey),T.join()}function g(m,T){m.push(T.precision),m.push(T.outputColorSpace),m.push(T.envMapMode),m.push(T.envMapPMREM),m.push(T.envMapMaxLod),m.push(T.envMapSize),m.push(T.mapUv),m.push(T.alphaMapUv),m.push(T.lightMapUv),m.push(T.aoMapUv),m.push(T.bumpMapUv),m.push(T.normalMapUv),m.push(T.displacementMapUv),m.push(T.emissiveMapUv),m.push(T.metalnessMapUv),m.push(T.roughnessMapUv),m.push(T.anisotropyMapUv),m.push(T.clearcoatMapUv),m.push(T.clearcoatNormalMapUv),m.push(T.clearcoatRoughnessMapUv),m.push(T.diffuseRoughnessMapUv),m.push(T.iridescenceMapUv),m.push(T.iridescenceThicknessMapUv),m.push(T.sheenColorMapUv),m.push(T.sheenRoughnessMapUv),m.push(T.specularMapUv),m.push(T.specularColorMapUv),m.push(T.specularIntensityMapUv),m.push(T.transmissionMapUv),m.push(T.thicknessMapUv),m.push(T.combine),m.push(T.fogExp2),m.push(T.sizeAttenuation),m.push(T.morphTargetsCount),m.push(T.numSunLights),m.push(T.numDirLights),m.push(T.numPointLights),m.push(T.numSpotLights),m.push(T.numSpotLightMaps),m.push(T.numHemiLights),m.push(T.numRectAreaLights),m.push(T.numSunLightShadows),m.push(T.numDirLightShadows),m.push(T.numPointLightShadows),m.push(T.numSpotLightShadows),m.push(T.numSpotLightShadowsWithMaps),m.push(T.numLightProbeGrids),m.push(T.shadowMapType),m.push(T.toneMapping),m.push(T.numClippingPlanes),m.push(T.numClipIntersection),m.push(T.depthPacking)}function p(m,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function S(m){let T=u[m.type],I;if(T){let R=Hi[T];I=lu.clone(R.uniforms)}else I=m.uniforms;return I}function w(m,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new cg(r,T,m,n),c.push(I),h.set(T,I)),I}function b(m){if(--m.usedTimes===0){let T=c.indexOf(m);c[T]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function A(m){o.remove(m)}function M(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:S,acquireProgram:w,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:M}}function fg(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function pg(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Ru(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Cu(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,x,_,g,p){let S=r[t];return S===void 0?(S={id:u.id,object:u,geometry:f,material:x,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:p},r[t]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=x,S.materialVariant=a(u),S.groupOrder=_,S.renderOrder=u.renderOrder,S.z=g,S.group=p),t++,S}function l(u,f,x,_,g,p,S){S.reversedDepth===!0&&(g=-g);let w=o(u,f,x,_,g,p);x.transmission>0?i.push(w):x.transparent===!0?n.push(w):e.push(w)}function c(u,f,x,_,g,p){let S=o(u,f,x,_,g,p);x.transmission>0?i.unshift(S):x.transparent===!0?n.unshift(S):e.unshift(S)}function h(u,f){e.length>1&&e.sort(u||pg),i.length>1&&i.sort(f||Ru),n.length>1&&n.sort(f||Ru)}function d(){for(let u=t,f=r.length;u<f;u++){let x=r[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:d,sort:h}}function mg(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new Cu,r.set(i,[a])):n>=s.length?(a=new Cu,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function gg(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new It};break;case"SpotLight":e={position:new U,direction:new U,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new U,halfWidth:new U,halfHeight:new U};break}return r[t.id]=e,e}}}function xg(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var _g=0;function vg(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function yg(r){let t=new gg,e=xg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new U,s=new Ht,a=new Ht;function o(c){let h=0,d=0,u=0,f=0,x=0,_=0,g=0,p=0,S=0,w=0,b=0,A=0,M=0,m=0,T=0,I=0;c.sort(vg);for(let N=0,H=c.length;N<H;N++){let D=c[N],V=D.color,W=D.intensity,K=D.distance,B=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ei?B=D.shadow.map.texture:B=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=V.r*W,d+=V.g*W,u+=V.b*W;else if(D.isSunLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[x]=tt,i.sunShadowMap[x]=B;let _t=X.getViewportCount();for(let vt=0;vt<_t;vt++)i.sunShadowMatrix[_+vt]=X.getMatrix(vt),i.sunShadowCascade[_+vt]=X._cascadeData[vt];_+=_t,x++}i.sun[f]=j,f++}else if(D.isDirectionalLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,i.directionalShadow[g]=tt,i.directionalShadowMap[g]=B,i.directionalShadowMatrix[g]=D.shadow.matrix,A++}i.directional[g]=j,g++}else if(D.isSpotLight){let j=t.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(V).multiplyScalar(W),j.distance=K,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,i.spot[S]=j;let X=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,X.updateMatrices(D),D.castShadow&&I++),i.spotLightMatrix[S]=X.matrix,D.castShadow){let tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,i.spotShadow[S]=tt,i.spotShadowMap[S]=B,m++}S++}else if(D.isRectAreaLight){let j=t.get(D);j.color.copy(V).multiplyScalar(W),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),i.rectArea[w]=j,w++}else if(D.isPointLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,tt.shadowCameraNear=X.camera.near,tt.shadowCameraFar=X.camera.far,i.pointShadow[p]=tt,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=D.shadow.matrix,M++}i.point[p]=j,p++}else if(D.isHemisphereLight){let j=t.get(D);j.skyColor.copy(D.color).multiplyScalar(W),j.groundColor.copy(D.groundColor).multiplyScalar(W),i.hemi[b]=j,b++}}w>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let R=i.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==p||R.spotLength!==S||R.rectAreaLength!==w||R.hemiLength!==b||R.numSunShadows!==x||R.numDirectionalShadows!==A||R.numPointShadows!==M||R.numSpotShadows!==m||R.numSpotMaps!==T)&&(i.sun.length=f,i.directional.length=g,i.spot.length=S,i.rectArea.length=w,i.point.length=p,i.hemi.length=b,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+T-I,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=g,R.pointLength=p,R.spotLength=S,R.rectAreaLength=w,R.hemiLength=b,R.numSunShadows=x,R.numDirectionalShadows=A,R.numPointShadows=M,R.numSpotShadows=m,R.numSpotMaps=T,i.version=_g++)}function l(c,h){let d=0,u=0,f=0,x=0,_=0,g=0,p=h.matrixWorldInverse;for(let S=0,w=c.length;S<w;S++){let b=c[S];if(b.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),d++}else if(b.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(p),u++}else if(b.isSpotLight){let A=i.spot[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(p),x++}else if(b.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),a.identity(),s.copy(b.matrixWorld),s.premultiply(p),a.extractRotation(s),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function Iu(r){let t=new yg(r),e=[],i=[],n=[];function s(d){h.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Mg(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),o;return a===void 0?(o=new Iu(r),t.set(n,[o])):s>=a.length?(o=new Iu(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bg=`uniform sampler2D shadow_pass;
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
}`,wg=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Tg=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Pu=new Ht,vr=new U,fc=new U;function Eg(r,t,e){let i=new fn,n=new Bt,s=new Bt,a=new Vt,o=new ba,l=new wa,c={},h=e.maxTextureSize,d={[Oi]:$e,[$e]:Oi,[Xe]:Xe},u=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Sg,fragmentShader:bg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let x=new Ee;x.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ce(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Un;let p=this.type;this.render=function(M,m,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Rh&&(Ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Un);let I=r.getRenderTarget(),R=r.getActiveCubeFace(),N=r.getActiveMipmapLevel(),H=r.state;H.setBlending(Fn),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let D=p!==this.type;D&&m.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(W=>W.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,W=M.length;V<W;V++){let K=M[V],B=K.shadow;if(B===void 0){Ct("WebGLShadowMap:",K,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);let j=B.getFrameExtents();n.multiply(j),s.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/j.x),n.x=s.x*j.x,B.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/j.y),n.y=s.y*j.y,B.mapSize.y=s.y));let X=r.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===xs){if(K.isPointLight){Ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new ri(n.x,n.y,{format:Ei,type:Ti,minFilter:ne,magFilter:ne,generateMipmaps:!1}),B.map.texture.name=K.name+".shadowMap",B.map.depthTexture=new Qi(n.x,n.y,qe),B.map.depthTexture.name=K.name+".shadowMapDepth",B.map.depthTexture.format=Ni,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=pe,B.map.depthTexture.magFilter=pe}else K.isPointLight?(B.map=new Mr(n.x),B.map.depthTexture=new tr(n.x,wi)):(B.map=new ri(n.x,n.y),B.map.depthTexture=new Qi(n.x,n.y,wi)),B.map.depthTexture.name=K.name+".shadowMap",B.map.depthTexture.format=Ni,this.type===Un?(B.map.depthTexture.compareFunction=X?Ql:$l,B.map.depthTexture.minFilter=ne,B.map.depthTexture.magFilter=ne):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=pe,B.map.depthTexture.magFilter=pe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);let tt=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();K.isPointLight!==!0&&B.updateMatrices(K,T);let _t=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:T.layers;for(let vt=0;vt<tt;vt++){let qt=B.getCamera(vt);if(K.isPointLight){let J=B.camera,mt=B.matrix,St=K.distance||J.far;St!==J.far&&(J.far=St,J.updateProjectionMatrix()),vr.setFromMatrixPosition(K.matrixWorld),J.position.copy(vr),fc.copy(J.position),fc.add(wg[vt]),J.up.copy(Tg[vt]),J.lookAt(fc),J.updateMatrixWorld(),mt.makeTranslation(-vr.x,-vr.y,-vr.z),Pu.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Pu,J.coordinateSystem,J.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)r.setRenderTarget(B.map,vt),r.clear();else{vt===0&&(r.setRenderTarget(B.map),r.clear());let J=B.getViewport(vt);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),H.viewport(a)}i=B.getFrustum(vt),b(m,T,qt,K,_t,this.type)}B.isPointLightShadow!==!0&&this.type===xs&&S(B,T),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(I,R,N)};function S(M,m){let T=t.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new ri(n.x,n.y,{format:Ei,type:Ti}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,r.setRenderTarget(M.mapPass),r.clear(),r.renderBufferDirect(m,null,T,u,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,r.setRenderTarget(M.map),r.clear(),r.renderBufferDirect(m,null,T,f,_,null)}function w(M,m,T,I){let R=null,N=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)R=N;else if(R=T.isPointLight===!0?l:o,r.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let H=R.uuid,D=m.uuid,V=c[H];V===void 0&&(V={},c[H]=V);let W=V[D];W===void 0&&(W=R.clone(),V[D]=W,m.addEventListener("dispose",A)),R=W}if(R.visible=m.visible,R.wireframe=m.wireframe,I===xs?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:d[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let H=r.properties.get(R);H.light=T}return R}function b(M,m,T,I,R,N){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===xs)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let V=t.update(M),W=M.material;if(Array.isArray(W)){let K=V.groups;for(let B=0,j=K.length;B<j;B++){let X=K[B],tt=W[X.materialIndex];if(tt&&tt.visible){let _t=w(M,tt,I,N);M.onBeforeShadow(r,M,m,T,V,_t,X),r.renderBufferDirect(T,null,V,_t,M,X),M.onAfterShadow(r,M,m,T,V,_t,X)}}}else if(W.visible){let K=w(M,W,I,N);M.onBeforeShadow(r,M,m,T,V,K,null),r.renderBufferDirect(T,null,V,K,M,null),M.onAfterShadow(r,M,m,T,V,K,null)}}let D=M.children;for(let V=0,W=D.length;V<W;V++)b(D[V],m,T,I,R,N)}function A(M){M.target.removeEventListener("dispose",A);for(let T in c){let I=c[T],R=M.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Ag(r,t){function e(){let C=!1,q=new Vt,it=null,st=new Vt(0,0,0,0);return{setMask:function(ut){it!==ut&&!C&&(r.colorMask(ut,ut,ut,ut),it=ut)},setLocked:function(ut){C=ut},setClear:function(ut,dt,Dt,nt,kt){kt===!0&&(ut*=nt,dt*=nt,Dt*=nt),q.set(ut,dt,Dt,nt),st.equals(q)===!1&&(r.clearColor(ut,dt,Dt,nt),st.copy(q))},reset:function(){C=!1,it=null,st.set(-1,0,0,0)}}}function i(){let C=!1,q=!1,it=null,st=null,ut=null;return{setReversed:function(dt){if(q!==dt){let Dt=t.get("EXT_clip_control");dt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),q=dt;let nt=ut;ut=null,this.setClear(nt)}},getReversed:function(){return q},setTest:function(dt){dt?gt(r.DEPTH_TEST):zt(r.DEPTH_TEST)},setMask:function(dt){it!==dt&&!C&&(r.depthMask(dt),it=dt)},setFunc:function(dt){if(q&&(dt=au[dt]),st!==dt){switch(dt){case la:r.depthFunc(r.NEVER);break;case rs:r.depthFunc(r.ALWAYS);break;case ca:r.depthFunc(r.LESS);break;case as:r.depthFunc(r.LEQUAL);break;case ha:r.depthFunc(r.EQUAL);break;case ua:r.depthFunc(r.GEQUAL);break;case da:r.depthFunc(r.GREATER);break;case fa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}st=dt}},setLocked:function(dt){C=dt},setClear:function(dt){ut!==dt&&(ut=dt,q&&(dt=1-dt),r.clearDepth(dt))},reset:function(){C=!1,it=null,st=null,ut=null,q=!1}}}function n(){let C=!1,q=null,it=null,st=null,ut=null,dt=null,Dt=null,nt=null,kt=null;return{setTest:function(Et){C||(Et?gt(r.STENCIL_TEST):zt(r.STENCIL_TEST))},setMask:function(Et){q!==Et&&!C&&(r.stencilMask(Et),q=Et)},setFunc:function(Et,ft,Gt){(it!==Et||st!==ft||ut!==Gt)&&(r.stencilFunc(Et,ft,Gt),it=Et,st=ft,ut=Gt)},setOp:function(Et,ft,Gt){(dt!==Et||Dt!==ft||nt!==Gt)&&(r.stencilOp(Et,ft,Gt),dt=Et,Dt=ft,nt=Gt)},setLocked:function(Et){C=Et},setClear:function(Et){kt!==Et&&(r.clearStencil(Et),kt=Et)},reset:function(){C=!1,q=null,it=null,st=null,ut=null,dt=null,Dt=null,nt=null,kt=null}}}let s=new e,a=new i,o=new n,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,x=[],_=null,g=!1,p=null,S=null,w=null,b=null,A=null,M=null,m=null,T=new It(0,0,0),I=0,R=!1,N=null,H=null,D=null,V=null,W=null,K=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,j=0,X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=j>=2);let tt=null,_t={},vt=r.getParameter(r.SCISSOR_BOX),qt=r.getParameter(r.VIEWPORT),J=new Vt().fromArray(vt),mt=new Vt().fromArray(qt);function St(C,q,it,st){let ut=new Uint8Array(4),dt=r.createTexture();r.bindTexture(C,dt),r.texParameteri(C,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(C,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Dt=0;Dt<it;Dt++)C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY?r.texImage3D(q,0,r.RGBA,1,1,st,0,r.RGBA,r.UNSIGNED_BYTE,ut):r.texImage2D(q+Dt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ut);return dt}let Rt={};Rt[r.TEXTURE_2D]=St(r.TEXTURE_2D,r.TEXTURE_2D,1),Rt[r.TEXTURE_CUBE_MAP]=St(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[r.TEXTURE_2D_ARRAY]=St(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Rt[r.TEXTURE_3D]=St(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(r.DEPTH_TEST),a.setFunc(as),ue(!1),mi(Pl),gt(r.CULL_FACE),ge(Fn);function gt(C){h[C]!==!0&&(r.enable(C),h[C]=!0)}function zt(C){h[C]!==!1&&(r.disable(C),h[C]=!1)}function be(C,q){return C===r.FRAMEBUFFER?u[r.DRAW_FRAMEBUFFER]===q&&u[r.READ_FRAMEBUFFER]===q?!1:(r.bindFramebuffer(r.FRAMEBUFFER,q),u[r.DRAW_FRAMEBUFFER]=q,u[r.READ_FRAMEBUFFER]=q,!0):u[C]===q?!1:(r.bindFramebuffer(C,q),u[C]=q,!0)}function Pt(C){return C===r.FRAMEBUFFER&&(C=r.DRAW_FRAMEBUFFER),u[C]||null}function te(C,q){let it=x,st=!1;if(C){it=f.get(q),it===void 0&&(it=[],f.set(q,it));let ut=C.textures;if(it.length!==ut.length||it[0]!==r.COLOR_ATTACHMENT0){for(let dt=0,Dt=ut.length;dt<Dt;dt++)it[dt]=r.COLOR_ATTACHMENT0+dt;it.length=ut.length,st=!0}}else it[0]!==r.BACK&&(it[0]=r.BACK,st=!0);st&&r.drawBuffers(it)}function he(C){return _!==C?(r.useProgram(C),_=C,!0):!1}let Yt={[On]:r.FUNC_ADD,[Ch]:r.FUNC_SUBTRACT,[Ih]:r.FUNC_REVERSE_SUBTRACT};Yt[Ph]=r.MIN,Yt[Lh]=r.MAX;let Be={[Ba]:r.ZERO,[hr]:r.ONE,[Dh]:r.SRC_COLOR,[Ul]:r.SRC_ALPHA,[zh]:r.SRC_ALPHA_SATURATE,[Oh]:r.DST_COLOR,[Uh]:r.DST_ALPHA,[Nh]:r.ONE_MINUS_SRC_COLOR,[ur]:r.ONE_MINUS_SRC_ALPHA,[Bh]:r.ONE_MINUS_DST_COLOR,[Fh]:r.ONE_MINUS_DST_ALPHA,[kh]:r.CONSTANT_COLOR,[Hh]:r.ONE_MINUS_CONSTANT_COLOR,[Vh]:r.CONSTANT_ALPHA,[Gh]:r.ONE_MINUS_CONSTANT_ALPHA};function ge(C,q,it,st,ut,dt,Dt,nt,kt,Et){if(C===Fn){g===!0&&(zt(r.BLEND),g=!1);return}if(g===!1&&(gt(r.BLEND),g=!0),C!==Oa){if(C!==p||Et!==R){if((S!==On||A!==On)&&(r.blendEquation(r.FUNC_ADD),S=On,A=On),Et)switch(C){case _s:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ll:r.blendFunc(r.ONE,r.ONE);break;case Dl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Nl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Nt("WebGLState: Invalid blending: ",C);break}else switch(C){case _s:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ll:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Dl:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nl:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",C);break}w=null,b=null,M=null,m=null,T.set(0,0,0),I=0,p=C,R=Et}return}ut=ut||q,dt=dt||it,Dt=Dt||st,(q!==S||ut!==A)&&(r.blendEquationSeparate(Yt[q],Yt[ut]),S=q,A=ut),(it!==w||st!==b||dt!==M||Dt!==m)&&(r.blendFuncSeparate(Be[it],Be[st],Be[dt],Be[Dt]),w=it,b=st,M=dt,m=Dt),(nt.equals(T)===!1||kt!==I)&&(r.blendColor(nt.r,nt.g,nt.b,kt),T.copy(nt),I=kt),p=C,R=!1}function ci(C,q){C.side===Xe?zt(r.CULL_FACE):gt(r.CULL_FACE);let it=C.side===$e;q&&(it=!it),ue(it),C.blending===_s&&C.transparent===!1?ge(Fn):ge(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),s.setMask(C.colorWrite);let st=C.stencilWrite;o.setTest(st),st&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ii(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?gt(r.SAMPLE_ALPHA_TO_COVERAGE):zt(r.SAMPLE_ALPHA_TO_COVERAGE)}function ue(C){N!==C&&(C?r.frontFace(r.CW):r.frontFace(r.CCW),N=C)}function mi(C){C!==Eh?(gt(r.CULL_FACE),C!==H&&(C===Pl?r.cullFace(r.BACK):C===Ah?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):zt(r.CULL_FACE),H=C}function ze(C){C!==D&&(B&&r.lineWidth(C),D=C)}function ii(C,q,it){C?(gt(r.POLYGON_OFFSET_FILL),(V!==q||W!==it)&&(V=q,W=it,a.getReversed()&&(q=-q,it=-it),r.polygonOffset(q,it))):zt(r.POLYGON_OFFSET_FILL)}function hi(C){C?gt(r.SCISSOR_TEST):zt(r.SCISSOR_TEST)}function ui(C){C===void 0&&(C=r.TEXTURE0+K-1),tt!==C&&(r.activeTexture(C),tt=C)}function L(C,q,it){it===void 0&&(tt===null?it=r.TEXTURE0+K-1:it=tt);let st=_t[it];st===void 0&&(st={type:void 0,texture:void 0},_t[it]=st),(st.type!==C||st.texture!==q)&&(tt!==it&&(r.activeTexture(it),tt=it),r.bindTexture(C,q||Rt[C]),st.type=C,st.texture=q)}function di(){let C=_t[tt];C!==void 0&&C.type!==void 0&&(r.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function de(){try{r.compressedTexImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function fe(){try{r.compressedTexImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function ot(){try{r.texSubImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function Re(){try{r.texSubImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function Lt(){try{r.compressedTexSubImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function Ot(){try{r.compressedTexSubImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function E(){try{r.texStorage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function v(){try{r.texStorage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function F(){try{r.texImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function et(){try{r.texImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function $(C){return d[C]!==void 0?d[C]:r.getParameter(C)}function rt(C,q){d[C]!==q&&(r.pixelStorei(C,q),d[C]=q)}function lt(C){J.equals(C)===!1&&(r.scissor(C.x,C.y,C.z,C.w),J.copy(C))}function Y(C){mt.equals(C)===!1&&(r.viewport(C.x,C.y,C.z,C.w),mt.copy(C))}function Z(C,q){let it=c.get(q);it===void 0&&(it=new WeakMap,c.set(q,it));let st=it.get(C);st===void 0&&(st=r.getUniformBlockIndex(q,C.name),r.uniformBlockBinding(q,st,st),it.set(C,st))}function at(C,q,it){let ut=c.get(q).get(C);l[ut]!==it&&(r.bindBufferBase(r.UNIFORM_BUFFER,ut,it),l[ut]=it)}function yt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,_t={},u={},l={},f=new WeakMap,x=[],_=null,g=!1,p=null,S=null,w=null,b=null,A=null,M=null,m=null,T=new It(0,0,0),I=0,R=!1,N=null,H=null,D=null,V=null,W=null,J.set(0,0,r.canvas.width,r.canvas.height),mt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:gt,disable:zt,bindFramebuffer:be,getBoundFramebuffer:Pt,drawBuffers:te,useProgram:he,setBlending:ge,setMaterial:ci,setFlipSided:ue,setCullFace:mi,setLineWidth:ze,setPolygonOffset:ii,setScissorTest:hi,activeTexture:ui,bindTexture:L,unbindTexture:di,compressedTexImage2D:de,compressedTexImage3D:fe,texImage2D:F,texImage3D:et,pixelStorei:rt,getParameter:$,updateUBOMapping:Z,uniformBlockBinding:at,texStorage2D:E,texStorage3D:v,texSubImage2D:ot,texSubImage3D:Re,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Ot,scissor:lt,viewport:Y,reset:yt}}function Rg(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,d=new Set,u,f=new WeakMap,x=new Set,_=new FinalizationRegistry(E=>x.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,v){return g?new OffscreenCanvas(E,v):Gs("canvas")}function S(E,v,F){let et=1,$=Ot(E);if(($.width>F||$.height>F)&&(et=F/Math.max($.width,$.height)),et<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let rt=Math.floor(et*$.width),lt=Math.floor(et*$.height);u===void 0&&(u=p(rt,lt));let Y=v?p(rt,lt):u;return Y.width=rt,Y.height=lt,Y.getContext("2d").drawImage(E,0,0,rt,lt),Ct("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+rt+"x"+lt+")."),Y}else return"data"in E&&Ct("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),E;return E}function w(E){return E.type===qe&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function b(E){r.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?r.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function M(E,v,F,et,$,rt=!1){if(E!==null){if(r[E]!==void 0)return r[E];Ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let lt;et&&(lt=t.get("EXT_texture_norm16"),lt||Ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=v;if(v===r.RED&&(F===r.FLOAT&&(Y=r.R32F),F===r.HALF_FLOAT&&(Y=r.R16F),F===r.UNSIGNED_BYTE&&(Y=r.R8),F===r.UNSIGNED_SHORT&&lt&&(Y=lt.R16_EXT),F===r.SHORT&&lt&&(Y=lt.R16_SNORM_EXT)),v===r.RED_INTEGER&&(F===r.UNSIGNED_BYTE&&(Y=r.R8UI),F===r.UNSIGNED_SHORT&&(Y=r.R16UI),F===r.UNSIGNED_INT&&(Y=r.R32UI),F===r.BYTE&&(Y=r.R8I),F===r.SHORT&&(Y=r.R16I),F===r.INT&&(Y=r.R32I)),v===r.RG&&(F===r.FLOAT&&(Y=r.RG32F),F===r.HALF_FLOAT&&(Y=r.RG16F),F===r.UNSIGNED_BYTE&&(Y=r.RG8),F===r.UNSIGNED_SHORT&&lt&&(Y=lt.RG16_EXT),F===r.SHORT&&lt&&(Y=lt.RG16_SNORM_EXT)),v===r.RG_INTEGER&&(F===r.UNSIGNED_BYTE&&(Y=r.RG8UI),F===r.UNSIGNED_SHORT&&(Y=r.RG16UI),F===r.UNSIGNED_INT&&(Y=r.RG32UI),F===r.BYTE&&(Y=r.RG8I),F===r.SHORT&&(Y=r.RG16I),F===r.INT&&(Y=r.RG32I)),v===r.RGB_INTEGER&&(F===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),F===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),F===r.UNSIGNED_INT&&(Y=r.RGB32UI),F===r.BYTE&&(Y=r.RGB8I),F===r.SHORT&&(Y=r.RGB16I),F===r.INT&&(Y=r.RGB32I)),v===r.RGBA_INTEGER&&(F===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),F===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),F===r.UNSIGNED_INT&&(Y=r.RGBA32UI),F===r.BYTE&&(Y=r.RGBA8I),F===r.SHORT&&(Y=r.RGBA16I),F===r.INT&&(Y=r.RGBA32I)),v===r.RGB&&(F===r.UNSIGNED_SHORT&&lt&&(Y=lt.RGB16_EXT),F===r.SHORT&&lt&&(Y=lt.RGB16_SNORM_EXT),F===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),F===r.UNSIGNED_INT_10F_11F_11F_REV&&(Y=r.R11F_G11F_B10F)),v===r.RGBA){let Z=rt?Vs:Jt.getTransfer($);F===r.FLOAT&&(Y=r.RGBA32F),F===r.HALF_FLOAT&&(Y=r.RGBA16F),F===r.UNSIGNED_BYTE&&(Y=Z===jt?r.SRGB8_ALPHA8:r.RGBA8),F===r.UNSIGNED_SHORT&&lt&&(Y=lt.RGBA16_EXT),F===r.SHORT&&lt&&(Y=lt.RGBA16_SNORM_EXT),F===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),F===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function m(E,v){let F;return E?v===null||v===wi||v===kn?F=r.DEPTH24_STENCIL8:v===qe?F=r.DEPTH32F_STENCIL8:v===vs&&(F=r.DEPTH24_STENCIL8,Ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===wi||v===kn?F=r.DEPTH_COMPONENT24:v===qe?F=r.DEPTH_COMPONENT32F:v===vs&&(F=r.DEPTH_COMPONENT16),F}function T(E,v){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==pe&&E.minFilter!==ne?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function I(E){let v=new WeakRef(E);i.get(E).__ref=v,x.add(v),_.register(E,v,v)}function R(E){let v=i.get(E).__ref;v!==void 0&&(x.delete(v),_.unregister(v))}function N(E){D(E.target)}function H(E){V(E.target)}function D(E){E.removeEventListener("dispose",N),R(E),K(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function V(E){E.removeEventListener("dispose",H),R(E),j(E)}function W(){for(let E of x){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?V(v):D(v))}x.clear(),d.clear()}function K(E){let v=i.get(E);if(v.__webglInit===void 0)return;let F=E.source,et=f.get(F);if(et){let $=et[v.__cacheKey];$.usedTimes--,$.usedTimes===0&&B(E),Object.keys(et).length===0&&f.delete(F)}i.remove(E)}function B(E){let v=i.get(E);r.deleteTexture(v.__webglTexture);let F=E.source,et=f.get(F);delete et[v.__cacheKey],a.memory.textures--}function j(E){let v=i.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let F=E.depthTexture;if(F&&F.renderTarget===E&&D(F),E.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(v.__webglFramebuffer[$]))for(let rt=0;rt<v.__webglFramebuffer[$].length;rt++)r.deleteFramebuffer(v.__webglFramebuffer[$][rt]);else r.deleteFramebuffer(v.__webglFramebuffer[$]);v.__webglDepthbuffer&&r.deleteRenderbuffer(v.__webglDepthbuffer[$])}else{if(Array.isArray(v.__webglFramebuffer))for(let $=0;$<v.__webglFramebuffer.length;$++)r.deleteFramebuffer(v.__webglFramebuffer[$]);else r.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&r.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&r.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let $=0;$<v.__webglColorRenderbuffer.length;$++)v.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);v.__webglDepthRenderbuffer&&r.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let et=E.textures;for(let $=0,rt=et.length;$<rt;$++){let lt=i.get(et[$]);lt.__webglTexture&&(r.deleteTexture(lt.__webglTexture),a.memory.textures--),i.remove(et[$])}i.remove(E)}let X=0;function tt(){X=0}function _t(){return X}function vt(E){X=E}function qt(){let E=X;return E>=n.maxTextures&&Ct("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,E}function J(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function mt(E,v){let F=i.get(E);if(E.isVideoTexture&&Re(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){let et=E.image;if(et===null)Ct("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ct("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(F,E,v);return}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,F.__webglTexture,r.TEXTURE0+v)}function St(E,v){let F=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){ge(F,E,v);return}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,F.__webglTexture,r.TEXTURE0+v)}function Rt(E,v){let F=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){ge(F,E,v);return}e.bindTexture(r.TEXTURE_3D,F.__webglTexture,r.TEXTURE0+v)}function gt(E,v){let F=i.get(E);if(E.version>0&&F.__version!==E.version){ci(F,E,v);return}e.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture,r.TEXTURE0+v)}let zt={[os]:r.REPEAT,[Li]:r.CLAMP_TO_EDGE,[pa]:r.MIRRORED_REPEAT},be={[pe]:r.NEAREST,[za]:r.NEAREST_MIPMAP_NEAREST,[Wl]:r.NEAREST_MIPMAP_LINEAR,[ne]:r.LINEAR,[Yh]:r.LINEAR_MIPMAP_NEAREST,[oi]:r.LINEAR_MIPMAP_LINEAR},Pt={[$h]:r.NEVER,[jl]:r.ALWAYS,[Qh]:r.LESS,[$l]:r.LEQUAL,[jh]:r.EQUAL,[Ql]:r.GEQUAL,[tu]:r.GREATER,[eu]:r.NOTEQUAL};function te(E,v){let F=v.magFilter,et=v.minFilter;if(v.type===qe&&v.format!==Ni&&v.format!==zi&&t.has("OES_texture_float_linear")===!1&&((F!==pe||et!==pe&&et!==za)&&Di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=pe,et=et!==pe&&et!==ne&&v.mipmaps.length>0?za:pe),r.texParameteri(E,r.TEXTURE_WRAP_S,zt[v.wrapS]),r.texParameteri(E,r.TEXTURE_WRAP_T,zt[v.wrapT]),(E===r.TEXTURE_3D||E===r.TEXTURE_2D_ARRAY)&&r.texParameteri(E,r.TEXTURE_WRAP_R,zt[v.wrapR]),r.texParameteri(E,r.TEXTURE_MAG_FILTER,be[F]),r.texParameteri(E,r.TEXTURE_MIN_FILTER,be[et]),v.compareFunction&&(r.texParameteri(E,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(E,r.TEXTURE_COMPARE_FUNC,Pt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===pe||v.minFilter!==Wl&&v.minFilter!==oi||v.type===qe&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");r.texParameterf(E,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,n.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function he(E,v){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",N),I(v));let et=v.source,$=f.get(et);$===void 0&&($={},f.set(et,$));let rt=J(v);if(rt!==E.__cacheKey){$[rt]===void 0&&($[rt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,F=!0),$[rt].usedTimes++;let lt=$[E.__cacheKey];lt!==void 0&&($[E.__cacheKey].usedTimes--,lt.usedTimes===0&&B(v)),E.__cacheKey=rt,E.__webglTexture=$[rt].texture}return F}function Yt(E,v,F){return Math.floor(Math.floor(E/F)/v)}function Be(E,v,F,et){let rt=E.updateRanges;if(rt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,v.width,v.height,F,et,v.data);else{rt.sort((yt,C)=>yt.start-C.start);let lt=0;for(let yt=1;yt<rt.length;yt++){let C=rt[lt],q=rt[yt],it=C.start+C.count,st=Yt(q.start,v.width,4),ut=Yt(C.start,v.width,4);q.start<=it+1&&st===ut&&Yt(q.start+q.count-1,v.width,4)===st?C.count=Math.max(C.count,q.start+q.count-C.start):(++lt,rt[lt]=q)}rt.length=lt+1;let Y=e.getParameter(r.UNPACK_ROW_LENGTH),Z=e.getParameter(r.UNPACK_SKIP_PIXELS),at=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,v.width);for(let yt=0,C=rt.length;yt<C;yt++){let q=rt[yt],it=Math.floor(q.start/4),st=Math.ceil(q.count/4),ut=it%v.width,dt=Math.floor(it/v.width),Dt=st,nt=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(r.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(r.TEXTURE_2D,0,ut,dt,Dt,nt,F,et,v.data)}E.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,Y),e.pixelStorei(r.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(r.UNPACK_SKIP_ROWS,at)}}function ge(E,v,F){let et=r.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(et=r.TEXTURE_2D_ARRAY),v.isData3DTexture&&(et=r.TEXTURE_3D);let $=he(E,v),rt=v.source;e.bindTexture(et,E.__webglTexture,r.TEXTURE0+F);let lt=i.get(rt);if(rt.version!==lt.__version||$===!0){if(e.activeTexture(r.TEXTURE0+F),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let nt=Jt.getPrimaries(Jt.workingColorSpace),kt=v.colorSpace===li?null:Jt.getPrimaries(v.colorSpace),Et=v.colorSpace===li||nt===kt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=S(v.image,!1,n.maxTextureSize);Z=Lt(v,Z);let at=s.convert(v.format,v.colorSpace),yt=s.convert(v.type),C=M(v.internalFormat,at,yt,v.normalized,v.colorSpace,v.isVideoTexture);te(et,v);let q,it=v.mipmaps,st=v.isVideoTexture!==!0,ut=lt.__version===void 0||$===!0,dt=rt.dataReady,Dt=T(v,Z);if(v.isDepthTexture)C=m(v.format===zi,v.type),ut&&(st?e.texStorage2D(r.TEXTURE_2D,1,C,Z.width,Z.height):e.texImage2D(r.TEXTURE_2D,0,C,Z.width,Z.height,0,at,yt,null));else if(v.isDataTexture)if(it.length>0){st&&ut&&e.texStorage2D(r.TEXTURE_2D,Dt,C,it[0].width,it[0].height);for(let nt=0,kt=it.length;nt<kt;nt++)q=it[nt],st?dt&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,q.width,q.height,at,yt,q.data):e.texImage2D(r.TEXTURE_2D,nt,C,q.width,q.height,0,at,yt,q.data);v.generateMipmaps=!1}else st?(ut&&e.texStorage2D(r.TEXTURE_2D,Dt,C,Z.width,Z.height),dt&&Be(v,Z,at,yt)):e.texImage2D(r.TEXTURE_2D,0,C,Z.width,Z.height,0,at,yt,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){st&&ut&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Dt,C,it[0].width,it[0].height,Z.depth);for(let nt=0,kt=it.length;nt<kt;nt++)if(q=it[nt],v.format!==Me)if(at!==null)if(st){if(dt)if(v.layerUpdates.size>0){let Et=ac(q.width,q.height,v.format,v.type);for(let ft of v.layerUpdates){let Gt=q.data.subarray(ft*Et/q.data.BYTES_PER_ELEMENT,(ft+1)*Et/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,ft,q.width,q.height,1,at,Gt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,Z.depth,at,q.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,nt,C,q.width,q.height,Z.depth,0,q.data,0,0);else Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?dt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,Z.depth,at,yt,q.data):e.texImage3D(r.TEXTURE_2D_ARRAY,nt,C,q.width,q.height,Z.depth,0,at,yt,q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{st&&ut&&e.texStorage2D(r.TEXTURE_2D,Dt,C,it[0].width,it[0].height);for(let nt=0,kt=it.length;nt<kt;nt++)q=it[nt],v.format!==Me?at!==null?st?dt&&e.compressedTexSubImage2D(r.TEXTURE_2D,nt,0,0,q.width,q.height,at,q.data):e.compressedTexImage2D(r.TEXTURE_2D,nt,C,q.width,q.height,0,q.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?dt&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,q.width,q.height,at,yt,q.data):e.texImage2D(r.TEXTURE_2D,nt,C,q.width,q.height,0,at,yt,q.data)}else if(v.isDataArrayTexture)if(st){if(ut&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Dt,C,Z.width,Z.height,Z.depth),dt)if(v.layerUpdates.size>0){let nt=ac(Z.width,Z.height,v.format,v.type);for(let kt of v.layerUpdates){let Et=Z.data.subarray(kt*nt/Z.data.BYTES_PER_ELEMENT,(kt+1)*nt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,kt,Z.width,Z.height,1,at,yt,Et)}v.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,at,yt,Z.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,C,Z.width,Z.height,Z.depth,0,at,yt,Z.data);else if(v.isData3DTexture)st?(ut&&e.texStorage3D(r.TEXTURE_3D,Dt,C,Z.width,Z.height,Z.depth),dt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,at,yt,Z.data)):e.texImage3D(r.TEXTURE_3D,0,C,Z.width,Z.height,Z.depth,0,at,yt,Z.data);else if(v.isFramebufferTexture){if(ut)if(st)e.texStorage2D(r.TEXTURE_2D,Dt,C,Z.width,Z.height);else{let nt=Z.width,kt=Z.height;for(let Et=0;Et<Dt;Et++)e.texImage2D(r.TEXTURE_2D,Et,C,nt,kt,0,at,yt,null),nt>>=1,kt>>=1}}else if(v.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let nt=r.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==nt){nt.appendChild(Z),d.add(v),nt.onpaint=Gt=>{let we=Gt.changedElements;for(let gi of d)we.includes(gi.image)&&(gi.needsUpdate=!0)},nt.requestPaint();return}let kt;try{kt=nt.getElementImageDefaultSize(Z)}catch(Gt){if(Gt.name!=="InvalidStateError")throw Gt;nt.requestPaint();return}let Et=Math.ceil(kt.width),ft=Math.ceil(kt.height);if(Et===0||ft===0)return;(ut||E.__width!==Et||E.__height!==ft)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Et,ft,0,r.RGBA,r.UNSIGNED_BYTE,null),E.__width=Et,E.__height=ft),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,Z,{width:Et,height:ft}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(it.length>0){if(st&&ut){let nt=Ot(it[0]);e.texStorage2D(r.TEXTURE_2D,Dt,C,nt.width,nt.height)}for(let nt=0,kt=it.length;nt<kt;nt++)q=it[nt],st?dt&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,at,yt,q):e.texImage2D(r.TEXTURE_2D,nt,C,at,yt,q);v.generateMipmaps=!1}else if(st){if(ut){let nt=Ot(Z);e.texStorage2D(r.TEXTURE_2D,Dt,C,nt.width,nt.height)}dt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,at,yt,Z)}else e.texImage2D(r.TEXTURE_2D,0,C,at,yt,Z);w(v)&&v.mipmapsAutoUpdate===!0&&b(et),lt.__version=rt.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function ci(E,v,F){if(v.image.length!==6)return;let et=he(E,v),$=v.source;e.bindTexture(r.TEXTURE_CUBE_MAP,E.__webglTexture,r.TEXTURE0+F);let rt=i.get($);if($.version!==rt.__version||et===!0){e.activeTexture(r.TEXTURE0+F);let lt=Jt.getPrimaries(Jt.workingColorSpace),Y=v.colorSpace===li?null:Jt.getPrimaries(v.colorSpace),Z=v.colorSpace===li||lt===Y?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let at=v.isCompressedTexture||v.image[0].isCompressedTexture,yt=v.image[0]&&v.image[0].isDataTexture,C=[];for(let ft=0;ft<6;ft++)!at&&!yt?C[ft]=S(v.image[ft],!0,n.maxCubemapSize):C[ft]=yt?v.image[ft].image:v.image[ft],C[ft]=Lt(v,C[ft]);let q=C[0],it=s.convert(v.format,v.colorSpace),st=s.convert(v.type),ut=M(v.internalFormat,it,st,v.normalized,v.colorSpace),dt=v.isVideoTexture!==!0,Dt=rt.__version===void 0||et===!0,nt=$.dataReady,kt=T(v,q);te(r.TEXTURE_CUBE_MAP,v);let Et;if(v.isDepthTexture){if(ut=m(v.format===zi,v.type),Dt)if(dt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,ut,q.width,q.height);else for(let ft=0;ft<6;ft++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ut,q.width,q.height,0,it,st,null)}else if(at){dt&&Dt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,kt,ut,q.width,q.height);for(let ft=0;ft<6;ft++){Et=C[ft].mipmaps;for(let Gt=0;Gt<Et.length;Gt++){let we=Et[Gt];v.format!==Me?it!==null?dt?nt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt,0,0,we.width,we.height,it,we.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt,ut,we.width,we.height,0,we.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt,0,0,we.width,we.height,it,st,we.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt,ut,we.width,we.height,0,it,st,we.data)}}}else{if(Et=v.mipmaps,dt&&Dt){Et.length>0&&kt++;let ft=Ot(C[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,kt,ut,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(yt){dt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,C[ft].width,C[ft].height,it,st,C[ft].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ut,C[ft].width,C[ft].height,0,it,st,C[ft].data);for(let Gt=0;Gt<Et.length;Gt++){let gi=Et[Gt].image[ft].image;dt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt+1,0,0,gi.width,gi.height,it,st,gi.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt+1,ut,gi.width,gi.height,0,it,st,gi.data)}}else{dt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,it,st,C[ft]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ut,it,st,C[ft]);for(let Gt=0;Gt<Et.length;Gt++){let we=Et[Gt];dt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt+1,0,0,it,st,we.image[ft]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Gt+1,ut,it,st,we.image[ft])}}}w(v)&&v.mipmapsAutoUpdate===!0&&b(r.TEXTURE_CUBE_MAP),rt.__version=$.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function ue(E,v,F,et,$,rt){let lt=s.convert(F.format,F.colorSpace),Y=s.convert(F.type),Z=M(F.internalFormat,lt,Y,F.normalized,F.colorSpace),at=i.get(v),yt=i.get(F);if(yt.__renderTarget=v,!at.__hasExternalTextures){let C=Math.max(1,v.width>>rt),q=Math.max(1,v.height>>rt);$===r.TEXTURE_3D||$===r.TEXTURE_2D_ARRAY?e.texImage3D($,rt,Z,C,q,v.depth,0,lt,Y,null):e.texImage2D($,rt,Z,C,q,0,lt,Y,null)}e.bindFramebuffer(r.FRAMEBUFFER,E),ot(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,et,$,yt.__webglTexture,0,fe(v)):($===r.TEXTURE_2D||$>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,et,$,yt.__webglTexture,rt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function mi(E,v,F){if(r.bindRenderbuffer(r.RENDERBUFFER,E),v.depthBuffer){let et=v.depthTexture,$=et&&et.isDepthTexture?et.type:null,rt=m(v.stencilBuffer,$),lt=v.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ot(v)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,fe(v),rt,v.width,v.height):F?r.renderbufferStorageMultisample(r.RENDERBUFFER,fe(v),rt,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,rt,v.width,v.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,lt,r.RENDERBUFFER,E)}else{let et=v.textures;for(let $=0;$<et.length;$++){let rt=et[$],lt=s.convert(rt.format,rt.colorSpace),Y=s.convert(rt.type),Z=M(rt.internalFormat,lt,Y,rt.normalized,rt.colorSpace);ot(v)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,fe(v),Z,v.width,v.height):F?r.renderbufferStorageMultisample(r.RENDERBUFFER,fe(v),Z,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,Z,v.width,v.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ze(E,v,F){let et=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=i.get(v.depthTexture);$.__renderTarget=v;let rt=et?v.depthTexture.image[0]:v.depthTexture.image;(!$.__webglTexture||rt.width!==v.width||rt.height!==v.height)&&(rt.width=v.width,rt.height=v.height,v.depthTexture.needsUpdate=!0),et?gt(v.depthTexture,0):mt(v.depthTexture,0);let lt=$.__webglTexture,Y=fe(v),Z=et?r.TEXTURE_CUBE_MAP_POSITIVE_X+F:r.TEXTURE_2D,at=v.depthTexture.format===zi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ni)ot(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,at,Z,lt,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,at,Z,lt,0);else if(v.depthTexture.format===zi)ot(v)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,at,Z,lt,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,at,Z,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ii(E){let v=i.get(E),F=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let et=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),et){let $=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,et.removeEventListener("dispose",$)};et.addEventListener("dispose",$),v.__depthDisposeCallback=$}v.__boundDepthTexture=et}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(F)for(let et=0;et<6;et++)ze(v.__webglFramebuffer[et],E,et);else E.texture.mipmaps.length>0?ze(v.__webglFramebuffer[0],E,0):ze(v.__webglFramebuffer,E,0);else if(F){v.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer[et]),v.__webglDepthbuffer[et]===void 0)v.__webglDepthbuffer[et]=r.createRenderbuffer(),mi(v.__webglDepthbuffer[et],E,!1);else{let $=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer[et];r.bindRenderbuffer(r.RENDERBUFFER,rt),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,rt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=r.createRenderbuffer(),mi(v.__webglDepthbuffer,E,!1);else{let $=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,rt),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,rt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function hi(E,v,F){let et=i.get(E);v!==void 0&&ue(et.__webglFramebuffer,E,E.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),F!==void 0&&ii(E)}function ui(E){let v=E.texture,F=i.get(E),et=i.get(v);E.addEventListener("dispose",H),I(E);let $=E.textures,rt=E.isWebGLCubeRenderTarget===!0,lt=$.length>1;if(lt||(et.__webglTexture===void 0&&(et.__webglTexture=r.createTexture()),et.__version=v.version,a.memory.textures++),rt){F.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0){F.__webglFramebuffer[Y]=[];for(let Z=0;Z<v.mipmaps.length;Z++)F.__webglFramebuffer[Y][Z]=r.createFramebuffer()}else F.__webglFramebuffer[Y]=r.createFramebuffer()}else{if(v.mipmaps.length>0){F.__webglFramebuffer=[];for(let Y=0;Y<v.mipmaps.length;Y++)F.__webglFramebuffer[Y]=r.createFramebuffer()}else F.__webglFramebuffer=r.createFramebuffer();if(lt)for(let Y=0,Z=$.length;Y<Z;Y++){let at=i.get($[Y]);at.__webglTexture===void 0&&(at.__webglTexture=r.createTexture(),a.memory.textures++)}if(E.samples>0&&ot(E)===!1){F.__webglMultisampledFramebuffer=r.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Y=0;Y<$.length;Y++){let Z=$[Y];F.__webglColorRenderbuffer[Y]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,F.__webglColorRenderbuffer[Y]);let at=s.convert(Z.format,Z.colorSpace),yt=s.convert(Z.type),C=M(Z.internalFormat,at,yt,Z.normalized,Z.colorSpace,E.isXRRenderTarget===!0),q=fe(E);r.renderbufferStorageMultisample(r.RENDERBUFFER,q,C,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Y,r.RENDERBUFFER,F.__webglColorRenderbuffer[Y])}r.bindRenderbuffer(r.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=r.createRenderbuffer(),mi(F.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(rt){e.bindTexture(r.TEXTURE_CUBE_MAP,et.__webglTexture),te(r.TEXTURE_CUBE_MAP,v);for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)ue(F.__webglFramebuffer[Y][Z],E,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else ue(F.__webglFramebuffer[Y],E,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);w(v)?b(r.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let Y=0,Z=$.length;Y<Z;Y++){let at=$[Y],yt=i.get(at),C=r.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(C,yt.__webglTexture),te(C,at),ue(F.__webglFramebuffer,E,at,r.COLOR_ATTACHMENT0+Y,C,0),w(at)&&b(C)}e.unbindTexture()}else{let Y=r.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Y=E.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Y,et.__webglTexture),te(Y,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)ue(F.__webglFramebuffer[Z],E,v,r.COLOR_ATTACHMENT0,Y,Z);else ue(F.__webglFramebuffer,E,v,r.COLOR_ATTACHMENT0,Y,0);w(v)?b(Y):v.mipmaps.length>0&&r.texParameteri(Y,r.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&ii(E)}function L(E){let v=E.textures;for(let F=0,et=v.length;F<et;F++){let $=v[F];if(w($)&&$.mipmapsAutoUpdate===!0){let rt=A(E),lt=i.get($).__webglTexture;e.bindTexture(rt,lt),b(rt),e.unbindTexture()}}}let di=[];function de(E){if(E.samples>0){if(ot(E)===!1){let v=E.textures,F=E.width,et=E.height,$=r.COLOR_BUFFER_BIT,rt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=i.get(E),Y=v.length>1;if(Y)for(let at=0;at<v.length;at++)e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let at=0;at<v.length;at++){if(E.resolveDepthBuffer&&(E.depthBuffer&&($|=r.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&($|=r.STENCIL_BUFFER_BIT)),Y){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let yt=i.get(v[at]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,yt,0)}r.blitFramebuffer(0,0,F,et,0,0,F,et,$,r.NEAREST),l===!0&&(di.length=0,di.push(r.COLOR_ATTACHMENT0+at),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&di.push(rt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,di))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Y)for(let at=0;at<v.length;at++){e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let yt=i.get(v[at]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.TEXTURE_2D,yt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[v])}}}function fe(E){return Math.min(n.maxSamples,E.samples)}function ot(E){let v=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Re(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Lt(E,v){let F=E.colorSpace,et=E.format,$=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==Hs&&F!==li&&(Jt.getTransfer(F)===jt?(et!==Me||$!==je)&&Ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",F)),v}function Ot(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=qt,this.resetTextureUnits=tt,this.getTextureUnits=_t,this.setTextureUnits=vt,this.setTexture2D=mt,this.setTexture2DArray=St,this.setTexture3D=Rt,this.setTextureCube=gt,this.rebindTextures=hi,this.setupRenderTarget=ui,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=ii,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ot,this.dispose=W}function Cg(r,t){function e(i,n=li){let s,a=Jt.getTransfer(n);if(i===je)return r.UNSIGNED_BYTE;if(i===Ha)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Va)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Yl)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Zl)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xl)return r.BYTE;if(i===ql)return r.SHORT;if(i===vs)return r.UNSIGNED_SHORT;if(i===ka)return r.INT;if(i===wi)return r.UNSIGNED_INT;if(i===qe)return r.FLOAT;if(i===Ti)return r.HALF_FLOAT;if(i===Jl)return r.ALPHA;if(i===Kl)return r.RGB;if(i===Me)return r.RGBA;if(i===Ni)return r.DEPTH_COMPONENT;if(i===zi)return r.DEPTH_STENCIL;if(i===Ga)return r.RED;if(i===Wa)return r.RED_INTEGER;if(i===Ei)return r.RG;if(i===Xa)return r.RG_INTEGER;if(i===qa)return r.RGBA_INTEGER;if(i===fr||i===pr||i===mr||i===gr)if(a===jt)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===fr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===fr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ya||i===Za||i===Ja||i===Ka)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ya)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Za)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ja)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ka)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$a||i===Qa||i===ja||i===to||i===eo||i===xr||i===io)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===$a||i===Qa)return a===jt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ja)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===to)return s.COMPRESSED_R11_EAC;if(i===eo)return s.COMPRESSED_SIGNED_R11_EAC;if(i===xr)return s.COMPRESSED_RG11_EAC;if(i===io)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===no||i===so||i===ro||i===ao||i===oo||i===lo||i===co||i===ho||i===uo||i===fo||i===po||i===mo||i===go||i===xo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===no)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===so)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ro)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ao)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oo)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lo)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===co)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ho)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uo)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fo)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===po)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mo)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===go)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xo)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_o||i===vo||i===yo)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===_o)return a===jt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mo||i===So||i===_r||i===bo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Mo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===So)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_r)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===kn?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var Ig=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pg=`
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

}`,Mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new er(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Oe({vertexShader:Ig,fragmentShader:Pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new ji(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sc=class extends Ui{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,x=null,_=typeof XRWebGLBinding<"u",g=new Mc,p={},S=e.getContextAttributes(),w=null,b=null,A=[],M=[],m=new Bt,T=null,I=null,R=new Ue;R.viewport=new Vt;let N=new Ue;N.viewport=new Vt;let H=[R,N],D=new Ua,V=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let mt=A[J];return mt===void 0&&(mt=new us,A[J]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(J){let mt=A[J];return mt===void 0&&(mt=new us,A[J]=mt),mt.getGripSpace()},this.getHand=function(J){let mt=A[J];return mt===void 0&&(mt=new us,A[J]=mt),mt.getHandSpace()};function K(J){let mt=M.indexOf(J.inputSource);if(mt===-1)return;let St=A[mt];St!==void 0&&(St.update(J.inputSource,J.frame,c||a),St.dispatchEvent({type:J.type,data:J.inputSource}))}function B(){n.removeEventListener("select",K),n.removeEventListener("selectstart",K),n.removeEventListener("selectend",K),n.removeEventListener("squeeze",K),n.removeEventListener("squeezestart",K),n.removeEventListener("squeezeend",K),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",j);for(let J=0;J<A.length;J++){let mt=M[J];mt!==null&&(M[J]=null,A[J].disconnect(mt))}V=null,W=null,g.reset();for(let J in p)delete p[J];if(t.setRenderTarget(w),f=null,u=null,d=null,n=null,b=null,qt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(m.width,m.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&Ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return x},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(w=t.getRenderTarget(),n.addEventListener("select",K),n.addEventListener("selectstart",K),n.addEventListener("selectend",K),n.addEventListener("squeeze",K),n.addEventListener("squeezestart",K),n.addEventListener("squeezeend",K),n.addEventListener("end",B),n.addEventListener("inputsourceschange",j),S.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Rt=null,gt=null;S.depth&&(gt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=S.stencil?zi:Ni,Rt=S.stencil?kn:wi);let zt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(zt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new ri(u.textureWidth,u.textureHeight,{format:Me,type:je,depthTexture:new Qi(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let St={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,St),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ri(f.framebufferWidth,f.framebufferHeight,{format:Me,type:je,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),qt.setContext(n),qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(J){for(let mt=0;mt<J.removed.length;mt++){let St=J.removed[mt],Rt=M.indexOf(St);Rt>=0&&(M[Rt]=null,A[Rt].disconnect(St))}for(let mt=0;mt<J.added.length;mt++){let St=J.added[mt],Rt=M.indexOf(St);if(Rt===-1){for(let zt=0;zt<A.length;zt++)if(zt>=M.length){M.push(St),Rt=zt;break}else if(M[zt]===null){M[zt]=St,Rt=zt;break}if(Rt===-1)break}let gt=A[Rt];gt&&gt.connect(St)}}function X(J,mt){mt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(mt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let mt=J.near,St=J.far;g.texture!==null&&(g.depthNear>0&&(mt=g.depthNear),g.depthFar>0&&(St=g.depthFar)),D.near=N.near=R.near=mt,D.far=N.far=R.far=St,(V!==D.near||W!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),V=D.near,W=D.far),D.layers.mask=J.layers.mask|6,R.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let Rt=J.parent,gt=D.cameras;X(D,Rt);for(let zt=0;zt<gt.length;zt++)X(gt[zt],Rt);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),tt(J,D,Rt)};function tt(J,mt,St){St===null?J.matrix.copy(mt.matrixWorld):(J.matrix.copy(St.matrixWorld),J.matrix.invert(),J.matrix.multiply(mt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(mt.projectionMatrix),J.projectionMatrixInverse.copy(mt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ga*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(J){return p[J]};let _t=null;function vt(J,mt){if(h=mt.getViewerPose(c||a),x=mt,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Rt=!1;St.length!==D.cameras.length&&(D.cameras.length=0,Rt=!0);for(let Pt=0;Pt<St.length;Pt++){let te=St[Pt],he=null;if(f!==null)he=f.getViewport(te);else{let Be=d.getViewSubImage(u,te);he=Be.viewport,Pt===0&&(t.setRenderTargetTextures(b,Be.colorTexture,Be.depthStencilTexture),t.setRenderTarget(b))}let Yt=H[Pt];Yt===void 0&&(Yt=new Ue,Yt.layers.enable(Pt),Yt.viewport=new Vt,H[Pt]=Yt),Yt.matrix.fromArray(te.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(te.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(he.x,he.y,he.width,he.height),Pt===0&&(D.matrix.copy(Yt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Rt===!0&&D.cameras.push(Yt)}let gt=n.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let Pt=d.getDepthInformation(St[0]);Pt&&Pt.isValid&&Pt.texture&&g.init(Pt,n.renderState)}if(gt&&gt.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let Pt=0;Pt<St.length;Pt++){let te=St[Pt].camera;if(te){let he=p[te];he||(he=new er,p[te]=he);let Yt=d.getCameraImage(te);he.sourceTexture=Yt}}}}for(let St=0;St<A.length;St++){let Rt=M[St],gt=A[St];Rt!==null&&gt!==void 0&&gt.update(Rt,mt,c||a)}_t&&_t(J,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),x=null}let qt=new Lu;qt.setAnimationLoop(vt),this.setAnimationLoop=function(J){_t=J},this.dispose=function(){}}},Lg=new Ht,Vu=new Ft;Vu.set(-1,0,0,0,1,0,0,0,1);function Dg(r,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,nc(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,S,w,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(g,p):p.isMeshLambertMaterial?(s(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(g,p),d(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,b)):p.isMeshMatcapMaterial?(s(g,p),x(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),_(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,S,w):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===$e&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===$e&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=t.get(p),w=S.envMap,b=S.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Vu),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=w*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,S){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$e&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Ng(r,t,e,i){let n={},s={};function a(S,w){let b=w.program;i.uniformBlockBinding(S,b,n[S.id])}function o(S,w){let b=n[S.id];b===void 0&&(x(S),b=l(S),n[S.id]=b,S.addEventListener("dispose",g));let A=w.program;i.updateUBOMapping(S,A);let M=t.render.frame;s[S.id]!==M&&(c(S),s[S.id]=M)}function l(S){let w=r.createBuffer(),b=S.__size,A=S.usage;return r.bindBuffer(r.UNIFORM_BUFFER,w),r.bufferData(r.UNIFORM_BUFFER,b,A),r.bindBuffer(r.UNIFORM_BUFFER,null),w}function c(S){let w=n[S.id],b=S.uniforms,A=S.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let M=0,m=b.length;M<m;M++){let T=b[M];if(Array.isArray(T))for(let I=0,R=T.length;I<R;I++)h(T[I],M,I,A);else h(T,M,0,A)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(S,w,b,A){if(u(S,w,b,A)===!0){let M=S.__offset,m=S.value;if(Array.isArray(m)){let T=0;for(let I=0;I<m.length;I++){let R=m[I],N=_(R,!0);d(R,S.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,S.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,M,S.__data)}}function d(S,w,b){typeof S=="number"||typeof S=="boolean"?w[b]=S:S.isMatrix3?(w[b]=S.elements[0],w[b+1]=S.elements[1],w[b+2]=S.elements[2],w[b+3]=0,w[b+4]=S.elements[3],w[b+5]=S.elements[4],w[b+6]=S.elements[5],w[b+7]=0,w[b+8]=S.elements[6],w[b+9]=S.elements[7],w[b+10]=S.elements[8],w[b+11]=0):ArrayBuffer.isView(S)?w.set(S.subarray(0,w.length-b),b):S.toArray(w,b)}function u(S,w,b,A){let M=S.value,m=w+"_"+b;if(Array.isArray(M)){A[m]===void 0&&(A[m]=[]);let T=A[m],I=!1;for(let R=0;R<M.length;R++)f(M[R],T,R)===!0&&(I=!0);return I}return f(M,A,m)}function f(S,w,b){if(w[b]===void 0)return typeof S=="number"||typeof S=="boolean"?w[b]=S:ArrayBuffer.isView(S)?w[b]=S.slice():w[b]=S.clone(),!0;{let A=w[b];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return w[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function x(S){let w=S.uniforms,b=0,A=16;for(let m=0,T=w.length;m<T;m++){let I=Array.isArray(w[m])?w[m]:[w[m]];for(let R=0,N=I.length;R<N;R++){let H=I[R],D=Array.isArray(H.value)?H.value:[H.value],V=Array.isArray(w[m])||Array.isArray(H.value),W=b;for(let B=0,j=D.length;B<j;B++){let X=D[B],tt=_(X,V),_t=b%A,vt=_t%tt.boundary,qt=_t+vt;b+=vt,qt!==0&&A-qt<tt.storage&&(b+=A-qt),B===0&&(W=b),b+=tt.storage}let K=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new K((b-W)/Float32Array.BYTES_PER_ELEMENT),H.__offset=W}}let M=b%A;return M>0&&(b+=A-M),S.__size=b,S.__cache={},this}function _(S,w){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Ct("WebGLRenderer: Unsupported uniform value type.",S),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(S){let w=S.target;w.removeEventListener("dispose",g),r.deleteBuffer(n[w.id]),delete n[w.id],delete s[w.id]}function p(){for(let S in n)r.deleteBuffer(n[S]);n={},s={}}return{bind:a,update:o,dispose:p}}var Ug=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function Fg(){return ki===null&&(ki=new Fe(Ug,16,16,Ei,Ti),ki.name="DFG_LUT",ki.minFilter=ne,ki.magFilter=ne,ki.wrapS=Li,ki.wrapT=Li,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var Po=class{constructor(t={}){let{canvas:e=nu(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=je}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let _=f,g=new Set([qa,Xa,Wa]),p=new Set([je,wi,vs,kn,Ha,Va]),S=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,m=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,H=null,D=null,V=null,W=null;this._outputColorSpace=Ne;let K=0,B=0,j=null,X=-1,tt=null,_t=new Vt,vt=new Vt,qt=null,J=new It(0),mt=0,St=e.width,Rt=e.height,gt=1,zt=null,be=null,Pt=new Vt(0,0,St,Rt),te=new Vt(0,0,St,Rt),he=!1,Yt=new fn,Be=new ya,ge=!1,ci=!1,ue=new Ht,mi=new U,ze=new Vt,ii={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},hi=!1;function ui(){return j===null?gt:1}let L=i;function di(y,P){return e.getContext(y,P)}let de,fe,ot,Re,Lt,Ot,E,v,F,et,$,rt,lt,Y,Z,at,yt,C,q,it,st,ut,dt;try{let y={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",kt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",ft,!1),L===null){let P="webgl2";if(L=di(P,y),L===null)throw di(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(y){throw e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Nt("WebGLRenderer: "+y.message),y}function Dt(){de=new Ym(L),de.init(),st=new Cg(L,de),fe=new Fm(L,de,t,st),ot=new Ag(L,de),fe.reversedDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),D=L.createFramebuffer(),V=L.createFramebuffer(),W=L.createFramebuffer(),Re=new Km(L),Lt=new fg,Ot=new Rg(L,de,ot,Lt,fe,st,Re),E=new qm(R),v=new Zd(L),ut=new Nm(L,v),F=new Zm(L,v,Re,ut),et=new Qm(L,F,v,ut,Re),C=new $m(L,fe,Ot),Z=new Om(Lt),$=new dg(R,E,de,fe,ut,Z),rt=new Dg(R,Lt),lt=new mg,Y=new Mg(de),yt=new Dm(R,E,ot,et,x,l),at=new Eg(R,et,fe),dt=new Ng(L,Re,fe,ot),q=new Um(L,de,Re),it=new Jm(L,de,Re),Re.programs=$.programs,R.capabilities=fe,R.extensions=de,R.properties=Lt,R.renderLists=lt,R.shadowMap=at,R.state=ot,R.info=Re}_!==je&&(I=new t0(_,e.width,e.height,o,n,s));let nt=new Sc(R,L);this.xr=nt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let y=de.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=de.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(y){y===void 0||y===gt||(gt=y,this.setSize(St,Rt,!1))},this.getSize=function(y){return y.set(St,Rt)},this.setSize=function(y,P,G=!0){if(nt.isPresenting){Ct("WebGLRenderer: Can't change size while VR device is presenting.");return}St=y,Rt=P,e.width=Math.floor(y*gt),e.height=Math.floor(P*gt),G===!0&&(e.style.width=y+"px",e.style.height=P+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,y,P)},this.getDrawingBufferSize=function(y){return y.set(St*gt,Rt*gt).floor()},this.setDrawingBufferSize=function(y,P,G){St=y,Rt=P,gt=G,e.width=Math.floor(y*G),e.height=Math.floor(P*G),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,y,P)},this.setEffects=function(y){if(_===je){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let P=0;P<y.length;P++)if(y[P].isOutputPass===!0){Ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(_t)},this.getViewport=function(y){return y.copy(Pt)},this.setViewport=function(y,P,G,O){y.isVector4?Pt.set(y.x,y.y,y.z,y.w):Pt.set(y,P,G,O),ot.viewport(_t.copy(Pt).multiplyScalar(ui()).round())},this.getScissor=function(y){return y.copy(te)},this.setScissor=function(y,P,G,O){y.isVector4?te.set(y.x,y.y,y.z,y.w):te.set(y,P,G,O),ot.scissor(vt.copy(te).multiplyScalar(ui()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(y){ot.setScissorTest(he=y)},this.setOpaqueSort=function(y){zt=y},this.setTransparentSort=function(y){be=y},this.getClearColor=function(y){return y.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(y=!0,P=!0,G=!0){let O=0;if(y){let z=!1;if(j!==null){let ct=j.texture.format;z=g.has(ct)}if(z){let ct=j.texture.type,bt=p.has(ct),ht=yt.getClearColor(),xt=yt.getClearAlpha(),At=ht.r,Ut=ht.g,Zt=ht.b;bt?(S[0]=At,S[1]=Ut,S[2]=Zt,S[3]=xt,L.clearBufferuiv(L.COLOR,0,S)):(w[0]=At,w[1]=Ut,w[2]=Zt,w[3]=xt,L.clearBufferiv(L.COLOR,0,w))}else O|=L.COLOR_BUFFER_BIT}P&&(O|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(O|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&L.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),H=y},this.dispose=function(){e.removeEventListener("webglcontextlost",kt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),I!==null&&I.dispose(),yt.dispose(),lt.dispose(),Y.dispose(),Ot.dispose(),Lt.dispose(),E.dispose(),et.dispose(),F.dispose(),ut.dispose(),dt.dispose(),$.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Uc),nt.removeEventListener("sessionend",Fc),bn.stop()};function kt(y){y.preventDefault(),ec("WebGLRenderer: Context Lost."),N=!0}function Et(){ec("WebGLRenderer: Context Restored."),N=!1;let y=Re.autoReset,P=at.enabled,G=at.autoUpdate,O=at.needsUpdate,z=at.type;Dt(),Re.autoReset=y,at.enabled=P,at.autoUpdate=G,at.needsUpdate=O,at.type=z}function ft(y){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Gt(y){let P=y.target;P.removeEventListener("dispose",Gt),we(P)}function we(y){gi(y),Lt.remove(y)}function gi(y){let P=Lt.get(y).programs;P!==void 0&&(P.forEach(function(G){$.releaseProgram(G)}),(y.isShaderMaterial||y.isNodeMaterial)&&$.releaseShaderCache(y))}this.renderBufferDirect=function(y,P,G,O,z,ct){P===null&&(P=ii);let bt=z.isMesh&&z.matrixWorld.determinantAffine()<0,ht=nd(y,P,G,O,z);ot.setMaterial(O,bt);let xt=G.index,At=1;if(O.wireframe===!0){if(xt=F.getWireframeAttribute(G),xt===void 0)return;At=2}let Ut=G.drawRange,Zt=G.attributes.position,Tt=Ut.start*At,Xt=(Ut.start+Ut.count)*At;ct!==null&&(Tt=Math.max(Tt,ct.start*At),Xt=Math.min(Xt,(ct.start+ct.count)*At)),xt!==null?(Tt=Math.max(Tt,0),Xt=Math.min(Xt,xt.count)):Zt!=null&&(Tt=Math.max(Tt,0),Xt=Math.min(Xt,Zt.count));let xe=Xt-Tt;if(xe<0||xe===1/0)return;ut.setup(z,O,ht,G,xt);let re,ie=q;if(xt!==null&&(re=v.get(xt),ie=it,ie.setIndex(re)),z.isMesh)O.wireframe===!0?(ot.setLineWidth(O.wireframeLinewidth*ui()),ie.setMode(L.LINES)):ie.setMode(L.TRIANGLES);else if(z.isLine){let He=O.linewidth;He===void 0&&(He=1),ot.setLineWidth(He*ui()),z.isLineSegments?ie.setMode(L.LINES):z.isLineLoop?ie.setMode(L.LINE_LOOP):ie.setMode(L.LINE_STRIP)}else z.isPoints?ie.setMode(L.POINTS):z.isSprite&&ie.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(de.get("WEBGL_multi_draw"))ie.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let He=z._multiDrawStarts,wt=z._multiDrawCounts,Ze=z._multiDrawCount,Qt=xt?v.get(xt).bytesPerElement:1,wn=Lt.get(O).currentProgram.getUniforms();for(let Ve=0;Ve<Ze;Ve++)wn.setValue(L,"_gl_DrawID",Ve),ie.render(He[Ve]/Qt,wt[Ve])}else if(z.isInstancedMesh)ie.renderInstances(Tt,xe,z.count);else if(G.isInstancedBufferGeometry){let He=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,wt=Math.min(G.instanceCount,He);ie.renderInstances(Tt,xe,wt)}else ie.render(Tt,xe)};function Nc(y,P,G,O){H!==null&&y.isNodeMaterial&&H.setObject(O,y),ge===!0&&Z.setState(y,G,!1),y.transparent===!0&&y.side===Xe&&y.forceSinglePass===!1?(y.side=$e,y.needsUpdate=!0,Ps(y,P,O),y.side=Oi,y.needsUpdate=!0,Ps(y,P,O),y.side=Xe):Ps(y,P,O)}this.compile=function(y,P,G=null){G===null&&(G=y),H!==null&&H.renderStart(y,P,G),M=Y.get(G),M.init(P),T.push(M),G.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(M.pushLight(z),z.castShadow&&M.pushShadow(z))}),y!==G&&y.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(M.pushLight(z),z.castShadow&&M.pushShadow(z))}),M.setupLights(),H!==null&&H.updateLights(M.state.lightsArray),ci=this.localClippingEnabled,ge=Z.init(this.clippingPlanes,ci),ge===!0&&Z.setGlobalState(this.clippingPlanes,P),H!==null&&at.render(M.state.shadowsArray,G,P);let O=new Set;return y.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ct=z.material;if(ct)if(Array.isArray(ct))for(let bt=0;bt<ct.length;bt++){let ht=ct[bt];Nc(ht,G,P,z),O.add(ht)}else Nc(ct,G,P,z),O.add(ct)}),M=T.pop(),H!==null&&H.renderEnd(),O},this.compileAsync=function(y,P,G=null){let O=this.compile(y,P,G);return new Promise(z=>{function ct(){if(O.forEach(function(bt){let xt=Lt.get(bt).currentProgram;(xt===void 0||xt.isReady())&&O.delete(bt)}),O.size===0){z(y);return}setTimeout(ct,10)}de.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let qo=null;function ed(y){qo&&qo(y)}function Uc(){bn.stop()}function Fc(){bn.start()}let bn=new Lu;bn.setAnimationLoop(ed),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(y){qo=y,nt.setAnimationLoop(y),y===null?bn.stop():bn.start()},nt.addEventListener("sessionstart",Uc),nt.addEventListener("sessionend",Fc),this.render=function(y,P){if(P!==void 0&&P.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;H!==null&&H.renderStart(y,P);let G=nt.enabled===!0&&nt.isPresenting===!0,O=I!==null&&(j===null||G)&&I.begin(R,j);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(P),P=nt.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,P,j),M=Y.get(y,T.length),M.init(P),M.state.textureUnits=Ot.getTextureUnits(),T.push(M),ue.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Be.setFromArrayCamera(P):Yt.setFromProjectionMatrix(ue,pi,P.reversedDepth),ci=this.localClippingEnabled,ge=Z.init(this.clippingPlanes,ci),A=lt.get(y,m.length),A.init(),m.push(A),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let bt=R.xr.getDepthSensingMesh();bt!==null&&Yo(bt,P,-1/0,R.sortObjects)}Yo(y,P,0,R.sortObjects),A.finish(),H!==null&&H.updateLights(M.state.lightsArray),R.sortObjects===!0&&A.sort(zt,be),hi=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,hi&&yt.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),ge===!0&&Z.beginShadows();let z=M.state.shadowsArray;if(at.render(z,y,P),ge===!0&&Z.endShadows(),(O&&I.hasRenderPass())===!1){let bt=A.opaque,ht=A.transmissive;if(M.setupLights(),P.isArrayCamera){let xt=P.cameras;if(ht.length>0)for(let At=0,Ut=xt.length;At<Ut;At++){let Zt=xt[At];Bc(bt,ht,y,Zt)}hi&&yt.render(y);for(let At=0,Ut=xt.length;At<Ut;At++){let Zt=xt[At];Oc(A,y,Zt,Zt.viewport)}}else ht.length>0&&Bc(bt,ht,y,P),hi&&yt.render(y),Oc(A,y,P)}j!==null&&B===0&&(Ot.updateMultisampleRenderTarget(j),Ot.updateRenderTargetMipmap(j)),O&&I.end(R),y.isScene===!0&&y.onAfterRender(R,y,P),ut.resetDefaultState(),X=-1,tt=null,T.pop(),T.length>0?(M=T[T.length-1],Ot.setTextureUnits(M.state.textureUnits),ge===!0&&Z.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,H!==null&&H.renderEnd()};function Yo(y,P,G,O){if(y.visible===!1)return;if(y.layers.test(P.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(P);else if(y.isLight)M.pushLight(y),y.castShadow&&M.pushShadow(y);else if(y.isSprite){let bt=P.isArrayCamera?Be:Yt;if(!y.frustumCulled||y.intersectsFrustum(bt)){O&&ze.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ue);let ht=et.update(y),xt=y.material;xt.visible&&A.push(y,ht,xt,G,ze.z,null,P)}}else if(y.isMesh||y.isLine||y.isPoints){let bt=P.isArrayCamera?Be:Yt;if(!y.frustumCulled||y.intersectsFrustum(bt)){let ht=et.update(y),xt=y.material;if(O&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ze.copy(y.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),ze.copy(ht.boundingSphere.center)),ze.applyMatrix4(y.matrixWorld).applyMatrix4(ue)),Array.isArray(xt)){let At=ht.groups;for(let Ut=0,Zt=At.length;Ut<Zt;Ut++){let Tt=At[Ut],Xt=xt[Tt.materialIndex];Xt&&Xt.visible&&A.push(y,ht,Xt,G,ze.z,Tt,P)}}else xt.visible&&A.push(y,ht,xt,G,ze.z,null,P)}}}let ct=y.children;for(let bt=0,ht=ct.length;bt<ht;bt++)Yo(ct[bt],P,G,O)}function Oc(y,P,G,O){let{opaque:z,transmissive:ct,transparent:bt}=y;M.setupLightsView(G),ge===!0&&Z.setGlobalState(R.clippingPlanes,G),O&&ot.viewport(_t.copy(O)),z.length>0&&Rr(z,P,G),ct.length>0&&Rr(ct,P,G),bt.length>0&&Rr(bt,P,G),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Bc(y,P,G,O){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[O.id]===void 0){let Tt=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[O.id]=new ri(1,1,{generateMipmaps:!0,type:Tt?Ti:je,minFilter:oi,samples:Math.max(4,fe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let ct=M.state.transmissionRenderTarget[O.id],bt=O.viewport||_t;ct.setSize(bt.z*R.transmissionResolutionScale,bt.w*R.transmissionResolutionScale);let ht=R.getRenderTarget(),xt=R.getActiveCubeFace(),At=R.getActiveMipmapLevel();R.setRenderTarget(ct),R.getClearColor(J),mt=R.getClearAlpha(),mt<1&&R.setClearColor(16777215,.5),R.clear(),hi&&yt.render(G);let Ut=R.toneMapping;R.toneMapping=Bi;let Zt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),M.setupLightsView(O),ge===!0&&Z.setGlobalState(R.clippingPlanes,O),Rr(y,G,O),Ot.updateMultisampleRenderTarget(ct),Ot.updateRenderTargetMipmap(ct),de.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Xt=0,xe=P.length;Xt<xe;Xt++){let re=P[Xt],{object:ie,geometry:He,material:wt,group:Ze}=re;if(wt.side===Xe&&ie.layers.test(O.layers)){let Qt=wt.side;wt.side=$e,wt.needsUpdate=!0,zc(ie,G,O,He,wt,Ze),wt.side=Qt,wt.needsUpdate=!0,Tt=!0}}Tt===!0&&(Ot.updateMultisampleRenderTarget(ct),Ot.updateRenderTargetMipmap(ct))}R.setRenderTarget(ht,xt,At),R.setClearColor(J,mt),Zt!==void 0&&(O.viewport=Zt),R.toneMapping=Ut}function Rr(y,P,G){let O=P.isScene===!0?P.overrideMaterial:null;for(let z=0,ct=y.length;z<ct;z++){let bt=y[z],{object:ht,geometry:xt,group:At}=bt,Ut=bt.material;Ut.allowOverride===!0&&O!==null&&(Ut=O),ht.layers.test(G.layers)&&zc(ht,P,G,xt,Ut,At)}}function zc(y,P,G,O,z,ct){H!==null&&z.isNodeMaterial&&H.setObject(y,z),y.onBeforeRender(R,P,G,O,z,ct),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),z.onBeforeRender(R,P,G,O,y,ct),z.transparent===!0&&z.side===Xe&&z.forceSinglePass===!1?(z.side=$e,z.needsUpdate=!0,R.renderBufferDirect(G,P,O,z,y,ct),z.side=Oi,z.needsUpdate=!0,R.renderBufferDirect(G,P,O,z,y,ct),z.side=Xe):R.renderBufferDirect(G,P,O,z,y,ct),y.onAfterRender(R,P,G,O,z,ct)}function kc(y){let P=0;for(let G of y)G.texture!==null&&P++;return P}function Ps(y,P,G){P.isScene!==!0&&(P=ii);let O=Lt.get(y),z=M.state.lights,ct=M.state.shadowsArray,bt=z.state.version,ht=$.getParameters(y,z.state,ct,P,G,M.state.lightProbeGridArray),xt=$.getProgramCacheKey(ht),At=O.programs;O.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,O.fog=P.fog;let Ut=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;O.envMap=E.get(y.envMap||O.environment,Ut),O.envMapRotation=O.environment!==null&&y.envMap===null?P.environmentRotation:y.envMapRotation,At===void 0&&(y.addEventListener("dispose",Gt),At=new Map,O.programs=At,O.programVariants=new Map);let Zt=At.get(xt);if(Zt!==void 0){if(O.currentProgram===Zt&&O.lightsStateVersion===bt)return Vc(y,ht),Zt}else ht.uniforms=$.getUniforms(y),H!==null&&y.isNodeMaterial&&H.build(y,G,ht),y.onBeforeCompile(ht,R),Zt=$.acquireProgram(ht,xt),At.set(xt,Zt),O.uniforms=ht.uniforms;let Tt=O.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Tt.clippingPlanes=Z.uniform),Vc(y,ht),O.needsLights=rd(y),O.lightsStateVersion=bt,O.needsLights&&(Tt.ambientLightColor.value=z.state.ambient,Tt.sunLights.value=z.state.sun,Tt.sunLightShadows.value=z.state.sunShadow,Tt.directionalLights.value=z.state.directional,Tt.directionalLightShadows.value=z.state.directionalShadow,Tt.spotLights.value=z.state.spot,Tt.spotLightShadows.value=z.state.spotShadow,Tt.rectAreaLights.value=z.state.rectArea,Tt.ltc_1.value=z.state.rectAreaLTC1,Tt.ltc_2.value=z.state.rectAreaLTC2,Tt.pointLights.value=z.state.point,Tt.pointLightShadows.value=z.state.pointShadow,Tt.hemisphereLights.value=z.state.hemi,Tt.sunShadowMatrix.value=z.state.sunShadowMatrix,Tt.sunShadowCascade.value=z.state.sunShadowCascade,Tt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Tt.spotLightMatrix.value=z.state.spotLightMatrix,Tt.spotLightMap.value=z.state.spotLightMap,Tt.pointShadowMatrix.value=z.state.pointShadowMatrix),O.numLightProbeGrids=kc(M.state.lightProbeGridArray),O.currentProgram=Zt,O.uniformsList=null,Zt}function id(y,P,G,O,z){let ct=Lt.get(y),bt=ct.currentProgram.id+","+O+","+z,ht=ct.programVariants.get(bt);return ht===void 0?(ht=Ps(y,P,G),ct.programVariants.set(bt,ht)):(ct.currentProgram=ht,ct.uniformsList=null,ct.outputColorSpace=O,ct.toneMapping=z),ht}function Hc(y){if(y.uniformsList===null){let P=y.currentProgram.getUniforms();y.uniformsList=Ms.seqWithValue(P.seq,y.uniforms)}return y.uniformsList}function Vc(y,P){let G=Lt.get(y);G.outputColorSpace=P.outputColorSpace,G.batching=P.batching,G.batchingColor=P.batchingColor,G.instancing=P.instancing,G.instancingColor=P.instancingColor,G.instancingMorph=P.instancingMorph,G.skinning=P.skinning,G.morphTargets=P.morphTargets,G.morphNormals=P.morphNormals,G.morphColors=P.morphColors,G.morphTargetsCount=P.morphTargetsCount,G.numClippingPlanes=P.numClippingPlanes,G.numIntersection=P.numClipIntersection,G.vertexAlphas=P.vertexAlphas,G.vertexTangents=P.vertexTangents,G.toneMapping=P.toneMapping}function nd(y,P,G,O,z){P.isScene!==!0&&(P=ii),Ot.resetTextureUnits();let ct=P.fog,bt=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?P.environment:null,ht=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Jt.workingColorSpace,xt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,At=E.get(O.envMap||bt,xt),Ut=O.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Zt=!!G.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Tt=!!G.morphAttributes.position,Xt=!!G.morphAttributes.normal,xe=!!G.morphAttributes.color,re=Bi;O.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(re=R.toneMapping);let ie=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,He=ie!==void 0?ie.length:0,wt=Lt.get(O),Ze=M.state.lights;if(ge===!0&&(ci===!0||y!==tt)){let ae=y===tt&&O.id===X;Z.setState(O,y,ae)}let Qt=!1,wn=!1;O.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Ze.state.version||z.isBatchedMesh&&wt.batching===!1||!z.isBatchedMesh&&wt.batching===!0||z.isBatchedMesh&&wt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&wt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&wt.instancing===!1||!z.isInstancedMesh&&wt.instancing===!0||z.isSkinnedMesh&&wt.skinning===!1||!z.isSkinnedMesh&&wt.skinning===!0||z.isInstancedMesh&&wt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&wt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&wt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&wt.instancingMorph===!1&&z.morphTexture!==null||wt.envMap!==At||O.fog===!0&&wt.fog!==ct||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Z.numPlanes||wt.numIntersection!==Z.numIntersection)||wt.vertexAlphas!==Ut||wt.vertexTangents!==Zt||wt.morphTargets!==Tt||wt.morphNormals!==Xt||wt.morphColors!==xe||wt.morphTargetsCount!==He||wt.numLightProbeGrids!==kc(M.state.lightProbeGridArray)?Qt=!0:(wt.outputColorSpace!==ht||wt.toneMapping!==re)&&(wn=!0):(Qt=!0,wt.__version=O.version);let Ve=wt.currentProgram;(Qt===!0||wn===!0)&&(Ve=wn===!0?id(O,P,z,ht,re):Ps(O,P,z),H&&O.isNodeMaterial&&H.onUpdateProgram(O,Ve,wt));let Cr=!1,rn=!1,Tn=!1,$t=Ve.getUniforms(),De=wt.uniforms;if(ot.useProgram(Ve.program)&&(Cr=!0,rn=!0,Tn=!0),O.id!==X&&(X=O.id,rn=!0),Cr||tt!==y){ot.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),$t.setValue(L,"projectionMatrix",y.projectionMatrix),$t.setValue(L,"viewMatrix",y.matrixWorldInverse);let Ce=$t.map.cameraPosition;Ce!==void 0&&Ce.setValue(L,mi.setFromMatrixPosition(y.matrixWorld)),fe.logarithmicDepthBuffer&&$t.setValue(L,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&$t.setValue(L,"isOrthographic",y.isOrthographicCamera===!0),tt!==y&&(tt=y,rn=!0,Tn=!0)}if(wt.needsLights&&(Ze.state.sunShadowMap.length>0&&$t.setValue(L,"sunShadowMap",Ze.state.sunShadowMap,Ot),Ze.state.directionalShadowMap.length>0&&$t.setValue(L,"directionalShadowMap",Ze.state.directionalShadowMap,Ot),Ze.state.spotShadowMap.length>0&&$t.setValue(L,"spotShadowMap",Ze.state.spotShadowMap,Ot),Ze.state.pointShadowMap.length>0&&$t.setValue(L,"pointShadowMap",Ze.state.pointShadowMap,Ot)),z.isSkinnedMesh){$t.setOptional(L,z,"bindMatrix"),$t.setOptional(L,z,"bindMatrixInverse");let ae=z.skeleton;ae&&(ae.boneTexture===null&&ae.computeBoneTexture(),$t.setValue(L,"boneTexture",ae.boneTexture,Ot))}z.isBatchedMesh&&($t.setOptional(L,z,"batchingTexture"),$t.setValue(L,"batchingTexture",z._matricesTexture,Ot),$t.setOptional(L,z,"batchingIdTexture"),$t.setValue(L,"batchingIdTexture",z._indirectTexture,Ot),$t.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&$t.setValue(L,"batchingColorTexture",z._colorsTexture,Ot));let xi=G.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&C.update(z,G,Ve),(rn||wt.receiveShadow!==z.receiveShadow)&&(wt.receiveShadow=z.receiveShadow,$t.setValue(L,"receiveShadow",z.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&P.environment!==null&&(De.envMapIntensity.value=P.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=Fg()),rn){if($t.setValue(L,"toneMappingExposure",R.toneMappingExposure),wt.needsLights&&sd(De,Tn),ct&&O.fog===!0&&rt.refreshFogUniforms(De,ct),rt.refreshMaterialUniforms(De,O,gt,Rt,M.state.transmissionRenderTarget[y.id]),wt.needsLights&&wt.numLightProbeGrids>0){let ae=b,Ce=0;for(let Ri of M.state.lightProbeGridArray)Ri.texture!==null&&(ae.textures[Ce]=Ri.texture,ae.min[Ce]=Ri.boundingBox.min,ae.max[Ce]=Ri.boundingBox.max,ae.resolution[Ce]=Ri.resolution,ae.intensity[Ce]=Ri.intensity,Ce++);for(let Ri in ae)ae[Ri].length=Ce;De.probesSH.value=ae.textures,De.probesMin.value=ae.min,De.probesMax.value=ae.max,De.probesResolution.value=ae.resolution,De.probesIntensity.value=ae.intensity}Ms.upload(L,Hc(wt),De,Ot)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Ms.upload(L,Hc(wt),De,Ot),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&$t.setValue(L,"center",z.center),$t.setValue(L,"modelViewMatrix",z.modelViewMatrix),$t.setValue(L,"normalMatrix",z.normalMatrix),$t.setValue(L,"modelMatrix",z.matrixWorld),O.uniformsGroups!==void 0){let ae=O.uniformsGroups;for(let Ce=0,Ri=ae.length;Ce<Ri;Ce++){let Wc=ae[Ce];dt.update(Wc,Ve),dt.bind(Wc,Ve)}}return Ve}function sd(y,P){y.ambientLightColor.needsUpdate=P,y.sunLights.needsUpdate=P,y.sunLightShadows.needsUpdate=P,y.directionalLights.needsUpdate=P,y.directionalLightShadows.needsUpdate=P,y.pointLights.needsUpdate=P,y.pointLightShadows.needsUpdate=P,y.spotLights.needsUpdate=P,y.spotLightShadows.needsUpdate=P,y.rectAreaLights.needsUpdate=P,y.hemisphereLights.needsUpdate=P}function rd(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(y,P,G){let O=Lt.get(y);O.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Lt.get(y.texture).__webglTexture=P,Lt.get(y.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:G,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,P){let G=Lt.get(y);G.__webglFramebuffer=P,G.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(y,P=0,G=0){j=y,K=P,B=G;let O=null,z=!1,ct=!1;if(y){let ht=Lt.get(y);if(ht.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(L.FRAMEBUFFER,ht.__webglFramebuffer),_t.copy(y.viewport),vt.copy(y.scissor),qt=y.scissorTest,ot.viewport(_t),ot.scissor(vt),ot.setScissorTest(qt),X=-1;return}else if(ht.__webglFramebuffer===void 0)Ot.setupRenderTarget(y);else if(ht.__hasExternalTextures)Ot.rebindTextures(y,Lt.get(y.texture).__webglTexture,Lt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ut=y.depthTexture;if(ht.__boundDepthTexture!==Ut){if(Ut!==null&&Lt.has(Ut)&&(y.width!==Ut.image.width||y.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(y)}}let xt=y.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ct=!0);let At=Lt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(At[P])?O=At[P][G]:O=At[P],z=!0):y.samples>0&&Ot.useMultisampledRTT(y)===!1?O=Lt.get(y).__webglMultisampledFramebuffer:Array.isArray(At)?O=At[G]:O=At,_t.copy(y.viewport),vt.copy(y.scissor),qt=y.scissorTest}else _t.copy(Pt).multiplyScalar(gt).round(),vt.copy(te).multiplyScalar(gt).round(),qt=he;if(G!==0&&(O=D),ot.bindFramebuffer(L.FRAMEBUFFER,O)&&ot.drawBuffers(y,O),ot.viewport(_t),ot.scissor(vt),ot.setScissorTest(qt),z){let ht=Lt.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,ht.__webglTexture,G)}else if(ct){let ht=P;for(let xt=0;xt<y.textures.length;xt++){let At=Lt.get(y.textures[xt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+xt,At.__webglTexture,G,ht)}}else if(y!==null&&G!==0){let ht=Lt.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ht.__webglTexture,G)}X=-1};function Gc(y){let P=Lt.get(y);return(P.__readFormat!==y.format||P.__readType!==y.type)&&(P.__readFormat=y.format,P.__readType=y.type,P.__formatReadable=fe.textureFormatReadable(y.format),P.__typeReadable=fe.textureTypeReadable(y.type)),P}this.readRenderTargetPixels=function(y,P,G,O,z,ct,bt,ht=0){if(!(y&&y.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Lt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&bt!==void 0&&(xt=xt[bt]),Array.isArray(xt)&&(xt=xt[0]),xt){let At=ot.getBoundFramebuffer(L.READ_FRAMEBUFFER);ot.bindFramebuffer(L.READ_FRAMEBUFFER,xt);try{let Ut=y.textures[ht],Zt=Ut.format,Tt=Ut.type;y.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ht);let Xt=Gc(Ut);if(Xt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=y.width-O&&G>=0&&G<=y.height-z&&L.readPixels(P,G,O,z,st.convert(Zt),st.convert(Tt),ct)}finally{ot.bindFramebuffer(L.READ_FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(y,P,G,O,z,ct,bt,ht=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Lt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&bt!==void 0&&(xt=xt[bt]),Array.isArray(xt)&&(xt=xt[0]),xt)if(P>=0&&P<=y.width-O&&G>=0&&G<=y.height-z){let At=ot.getBoundFramebuffer(L.READ_FRAMEBUFFER);ot.bindFramebuffer(L.READ_FRAMEBUFFER,xt);let Ut=y.textures[ht],Zt=Ut.format,Tt=Ut.type;y.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ht);let Xt=Gc(Ut);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,xe),L.bufferData(L.PIXEL_PACK_BUFFER,ct.byteLength,L.STREAM_READ),L.readPixels(P,G,O,z,st.convert(Zt),st.convert(Tt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(L.READ_FRAMEBUFFER,At);let re=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ru(L,re,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,xe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ct),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(xe),L.deleteSync(re),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,P=null,G=0){let O=Math.pow(2,-G),z=Math.floor(y.image.width*O),ct=Math.floor(y.image.height*O),bt=P!==null?P.x:0,ht=P!==null?P.y:0;Ot.setTexture2D(y,0),ot.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,bt,ht,z,ct),ot.unbindTexture()},this.copyTextureToTexture=function(y,P,G=null,O=null,z=0,ct=0){let bt,ht,xt,At,Ut,Zt,Tt,Xt,xe,re=y.isCompressedTexture?y.mipmaps[ct]:y.image;if(G!==null)bt=G.max.x-G.min.x,ht=G.max.y-G.min.y,xt=G.isBox3?G.max.z-G.min.z:1,At=G.min.x,Ut=G.min.y,Zt=G.isBox3?G.min.z:0;else{let $t=Math.pow(2,-z);bt=Math.floor(y.width*$t),ht=Math.floor(y.height*$t),y.isDataArrayTexture?xt=re.depth:y.isData3DTexture?xt=Math.floor(re.depth*$t):xt=1,At=0,Ut=0,Zt=0}O!==null?(Tt=O.x,Xt=O.y,xe=O.z):(Tt=0,Xt=0,xe=0);let ie=st.convert(P.format),He=st.convert(P.type),wt;P.isData3DTexture?(Ot.setTexture3D(P,0),wt=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ot.setTexture2DArray(P,0),wt=L.TEXTURE_2D_ARRAY):(Ot.setTexture2D(P,0),wt=L.TEXTURE_2D),ot.activeTexture(L.TEXTURE0),ot.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),ot.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ot.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);let Ze=ot.getParameter(L.UNPACK_ROW_LENGTH),Qt=ot.getParameter(L.UNPACK_IMAGE_HEIGHT),wn=ot.getParameter(L.UNPACK_SKIP_PIXELS),Ve=ot.getParameter(L.UNPACK_SKIP_ROWS),Cr=ot.getParameter(L.UNPACK_SKIP_IMAGES);ot.pixelStorei(L.UNPACK_ROW_LENGTH,re.width),ot.pixelStorei(L.UNPACK_IMAGE_HEIGHT,re.height),ot.pixelStorei(L.UNPACK_SKIP_PIXELS,At),ot.pixelStorei(L.UNPACK_SKIP_ROWS,Ut),ot.pixelStorei(L.UNPACK_SKIP_IMAGES,Zt);let rn=y.isDataArrayTexture||y.isData3DTexture,Tn=P.isDataArrayTexture||P.isData3DTexture;if(y.isDepthTexture){let $t=Lt.get(y),De=Lt.get(P),xi=Lt.get($t.__renderTarget),ae=Lt.get(De.__renderTarget);ot.bindFramebuffer(L.READ_FRAMEBUFFER,xi.__webglFramebuffer),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let Ce=0;Ce<xt;Ce++)rn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Lt.get(y).__webglTexture,z,Zt+Ce),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Lt.get(P).__webglTexture,ct,xe+Ce)),L.blitFramebuffer(At,Ut,At+bt,Ut+ht,Tt,Xt,Tt+bt,Xt+ht,L.DEPTH_BUFFER_BIT,L.NEAREST);ot.bindFramebuffer(L.READ_FRAMEBUFFER,null),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||y.isRenderTargetTexture||Lt.has(y)){let $t=Lt.get(y),De=Lt.get(P);ot.bindFramebuffer(L.READ_FRAMEBUFFER,V),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,W);for(let xi=0;xi<xt;xi++)rn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$t.__webglTexture,z,Zt+xi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,$t.__webglTexture,z),Tn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,De.__webglTexture,ct,xe+xi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,De.__webglTexture,ct),z!==0?L.blitFramebuffer(At,Ut,At+bt,Ut+ht,Tt,Xt,Tt+bt,Xt+ht,L.COLOR_BUFFER_BIT,L.NEAREST):Tn?L.copyTexSubImage3D(wt,ct,Tt,Xt,xe+xi,At,Ut,bt,ht):L.copyTexSubImage2D(wt,ct,Tt,Xt,At,Ut,bt,ht);ot.bindFramebuffer(L.READ_FRAMEBUFFER,null),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Tn?y.isDataTexture||y.isData3DTexture?L.texSubImage3D(wt,ct,Tt,Xt,xe,bt,ht,xt,ie,He,re.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(wt,ct,Tt,Xt,xe,re.width,re.height,xt,ie,re.data):L.texSubImage3D(wt,ct,Tt,Xt,xe,bt,ht,xt,ie,He,re):y.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ct,Tt,Xt,bt,ht,ie,He,re.data):y.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ct,Tt,Xt,re.width,re.height,ie,re.data):L.texSubImage2D(L.TEXTURE_2D,ct,Tt,Xt,bt,ht,ie,He,re);ot.pixelStorei(L.UNPACK_ROW_LENGTH,Ze),ot.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Qt),ot.pixelStorei(L.UNPACK_SKIP_PIXELS,wn),ot.pixelStorei(L.UNPACK_SKIP_ROWS,Ve),ot.pixelStorei(L.UNPACK_SKIP_IMAGES,Cr),ct===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&L.generateMipmap(wt),ot.unbindTexture()},this.initRenderTarget=function(y){Lt.get(y).__webglFramebuffer===void 0&&Ot.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ot.setTextureCube(y,0):y.isData3DTexture?Ot.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ot.setTexture2DArray(y,0):Ot.setTexture2D(y,0),ot.unbindTexture()},this.resetState=function(){K=0,B=0,j=null,ot.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};function Gu(r){let t=new DataView(r),e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(r,8,e))),n=8+e,{n:s,f:a,lo:o,size:l}=i,c=new Uint16Array(r.slice(n,n+s*6));n+=s*6;let h=new Uint16Array(r.slice(n,n+s*4));n+=s*4;let d=new Int8Array(r.slice(n,n+s*3));n+=s*3;let u=new Uint8Array(r.slice(n,n+s*4));n+=s*4;let f=new Uint8Array(r.slice(n,n+s*4));n+=s*4,n+=n%2;let x=new Uint16Array(r.slice(n,n+a*6)),_=new Float32Array(s*3),g=new Int8Array(s*4);for(let S=0;S<s;S++)for(let w=0;w<3;w++)_[S*3+w]=o[w]+c[S*3+w]/65535*l[w],g[S*4+w]=d[S*3+w];let p=new Ee;return p.setAttribute("position",new le(_,3)),p.setAttribute("normal",new le(g,4,!0)),p.setAttribute("uv",new le(h,2,!0)),p.setAttribute("skinIndex",new le(u,4)),p.setAttribute("skinWeight",new le(f,4,!0)),p.setIndex(new le(x,1)),p.computeBoundingSphere(),p.boundingSphere.radius*=1.8,{geo:p,bones:i.bones,meta:i.meta||{},lo:o,size:l}}function Wu(r,t,e=4){let i=r.width,n=i>>1,s=new Uint8Array(i*i*4),a=new Uint8Array(i*i*4),o=r.data,l=t.data,c=t.width;for(let d=0;d<i;d++)for(let u=0;u<i;u++){let f=(d*i+u)*4,x=((i+(d>>1))*c+(u>>1))*4;s[f]=o[f],s[f+1]=o[f+1],s[f+2]=o[f+2],s[f+3]=l[x+n*8],a[f]=l[(d*c+u)*4],a[f+1]=l[(d*c+u+i)*4],a[f+2]=l[x],a[f+3]=l[x+n*4]}let h=(d,u)=>{let f=new Fe(d,i,i,Me);return f.colorSpace=u?Ne:li,f.generateMipmaps=!0,f.minFilter=oi,f.magFilter=ne,f.anisotropy=e,f.needsUpdate=!0,f};return{a:h(s,!0),b:h(a,!1)}}var ti={uTime:{value:0},uRim:{value:new It(.3,.34,.42)},uRimDir:{value:new U(-.3,.75,-.6)},uWet:{value:0},uDeep:{value:new U(1.15,.42,.5)},uScat:{value:new U(.02,.085,.07)}};function Sr(r,t={}){let e=new tn({map:r.a,normalMap:r.b,roughness:1,metalness:1,envMapIntensity:1,side:t.double?Xe:Oi}),i=e.userData.u={uTeam:{value:new It("#3f86ff")},uFlash:{value:0},uFlashCol:{value:new It(1,1,1)},uDis:{value:0},uDisCol:{value:new It(1,.6,.2)},uTint:{value:new Vt(1,1,1,0)},uSun:{value:1},uGhost:{value:0},uGlow:{value:1}};return e.onBeforeCompile=n=>{Object.assign(n.uniforms,i,ti),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uTeam, uFlashCol, uDisCol, uRim, uRimDir, uDeep, uScat; uniform float uWet; uniform vec4 uTint; uniform float uFlash, uDis, uSun, uGhost, uGlow, uTime; float gTeam; vec4 gB; float gGlow;
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}`).replace("#include <map_fragment>",`vec4 tA=texture2D(map,vMapUv); gTeam=tA.a; gB=texture2D(normalMap,vNormalMapUv);
diffuseColor.rgb=mix(tA.rgb, uTeam*(tA.r*1.55), gTeam);
float disN=0.;
if(uDis>0.){ disN=h13(floor(vec3(vMapUv*46.,1.)))*.55+h13(floor(vec3(vMapUv*13.,2.)))*.45; if(disN<uDis) discard; }
diffuseColor.rgb=mix(diffuseColor.rgb,uTint.rgb,uTint.a);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(gB.b,.08,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=gB.a<.49?clamp(gB.a/.47,0.,1.):0.; gGlow=gB.a>.49?clamp((gB.a-.5)*2.,0.,1.):0.;").replace("#include <normal_fragment_maps>","vec3 mapN=vec3(gB.rg*2.-1.,0.); mapN.z=sqrt(max(1.-dot(mapN.xy,mapN.xy),.02)); normal=normalize(tbn*mapN);").replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=diffuseColor.rgb*gGlow*2.6*uGlow;
{ vec3 vd=normalize(vViewPosition); float fr=pow(1.-clamp(dot(normal,vd),0.,1.),3.4); vec3 rd=normalize((viewMatrix*vec4(uRimDir,0.)).xyz);
  float rk=fr*smoothstep(-.25,.7,dot(normal,rd)); totalEmissiveRadiance+=uRim*rk*.85*(.35+.65*uSun)+uTeam*fr*.05;
  float fk=clamp(dot(normal,normalize(vd+vec3(.12,-.42,0.)))*1.25-.25,0.,1.); totalEmissiveRadiance+=diffuseColor.rgb*(uRim*.5+.07)*fk*(1.-metalnessFactor); } // light thrown back up by the ground, so faces under a brim stay readable
totalEmissiveRadiance=mix(totalEmissiveRadiance,uFlashCol*1.1,uFlash); diffuseColor.rgb*=1.-uFlash*.8;
if(uDis>0.) totalEmissiveRadiance+=uDisCol*3.*smoothstep(uDis+.09,uDis,disN);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=uSun; reflectedLight.directSpecular*=uSun;`).replace("#include <opaque_fragment>",`if(uGhost>0.){ vec3 vd=normalize(vViewPosition); float fr=pow(1.-clamp(dot(normal,vd),0.,1.),1.5); outgoingLight=mix(outgoingLight,uTeam*(.75+1.7*fr),.26+.4*fr); diffuseColor.a=uGhost*(.84+.16*fr);}
if(uWet>0.){ vec3 vq=-vViewPosition-viewMatrix[3].xyz; float wy=dot(viewMatrix[1].xyz,vq), wz=dot(viewMatrix[2].xyz,vq), wx=dot(viewMatrix[0].xyz,vq), dd=${Ie.toFixed(3)}-wy+sin(wx*5.+uTime*2.6)*.018+sin(wz*7.-uTime*2.1+wx*3.)*.016;
  if(abs(wz)<1.62&&dd>0.){ outgoingLight=outgoingLight*exp(-uDeep*dd*3.4)*(1.-.25*smoothstep(0.,.3,dd))+uScat*(1.-exp(-dd*3.2)); outgoingLight=mix(outgoingLight,vec3(.72,.84,.82),smoothstep(1.9,.5,dd/max(fwidth(dd),1e-4))*.7*step(dd,.09)); } else if(abs(wz)<1.62&&dd>-.10) outgoingLight*=.62+.38*smoothstep(0.,-.10,dd); }
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"unit7",e}function Og(r){let t=[],e={};return r.bones.forEach(([i,n,s],a)=>{let o=new fs;if(o.name=i,t.push(o),e[i]=o,o.userData.at=s,n>=0){let l=r.bones[n][2];o.position.set(s[0]-l[0],s[1]-l[1],s[2]-l[2]),t[n].add(o)}else o.position.set(...s);o.userData.rest=o.position.clone()}),{bones:t,by:e,root:t[0]}}function No(r,t){let e=new Ks(r.geo,t),i=Og(r);for(let n of i.bones)n.parent||e.add(n);return e.updateMatrixWorld(!0),e.bind(new $s(i.bones)),e.frustumCulled=!1,e.castShadow=!0,e.receiveShadow=!0,{mesh:e,...i,model:r}}function Bg(r,[t,e,i],n=[-.62,.72,.3]){let o=new Float32Array(8192),l=Math.hypot(...n),c=n.map(f=>f/l);for(let f=0;f<32;f++)for(let x=0;x<64;x++){let _=(f+.5)/32*Math.PI,g=((x+.5)/64-.5)*2*Math.PI,p=Math.cos(_),S=Math.sin(_)*Math.cos(g),w=Math.sin(_)*Math.sin(g),b=(f*64+x)*4,A=Math.max(0,S*c[0]+p*c[1]+w*c[2]);for(let M=0;M<3;M++){let m=p>0?e[M]+(t[M]-e[M])*Math.min(1,p*1.7):e[M]*.5+(i[M]-e[M]*.5)*Math.min(1,-p*3);m+=[5,4.2,3][M]*e[M]*Math.pow(A,14),o[b+M]=m}o[b+3]=1}let h=new Fe(o,64,32,Me,qe);h.mapping=zn,h.minFilter=h.magFilter=ne,h.needsUpdate=!0;let d=new Ss(r),u=d.fromEquirectangular(h).texture;return d.dispose(),h.dispose(),u}var bc=class{constructor(t){this.io=t,this.units={},this.wait={},this.arenas={},this.env=Bg}unit(t){return this.wait["u"+t]||(this.wait["u"+t]=Promise.all([this.io.buf(`u/${t}.bin`),this.io.pixels(`u/${t}.webp`),this.io.pixels(`u/${t}_d.webp`)]).then(([e,i,n])=>this.units[t]={model:Gu(e),tex:Wu(i,n)}))}common(){let t=e=>{let i=e.width>>1,n=e.height,s=e.data,a=new Uint8Array(i*n*4);for(let o=0;o<n;o++)for(let l=0;l<i;l++){let c=(o*i*2+l)*4,h=(o*i+l)*4;a[h]=s[c],a[h+1]=s[c+1],a[h+2]=s[c+2],a[h+3]=s[c+i*4]}return{data:a,width:i,height:n}};return this.wait.common||(this.wait.common=Promise.all([this.io.pixels("fx/fx.webp"),this.io.pixels("fx/water.webp")]).then(([e,i])=>{let n=t(e),s=new Fe(n.data,n.width,n.height,Me);s.flipY=!1,s.generateMipmaps=!0,s.minFilter=oi,s.magFilter=ne,s.needsUpdate=!0,this.fx=s,this.water=t(i)}))}arena(t){return this.arenas[t]||(this.arenas[t]=Promise.all([this.io.pixels(`a/${t}_c0.webp`),this.io.pixels(`a/${t}_h0.webp`),this.io.pixels(`a/${t}_m0.webp`),this.io.json(`a/${t}.json`)]).then(([e,i,n,s])=>({c0:e,h0:i,m0:n,meta:s})))}async broken(t,e){for(let i of[1,2])try{let[n,s,a]=await Promise.all([this.io.pixels(`a/${t}_c${i}.webp`),this.io.pixels(`a/${t}_h${i}.webp`),this.io.pixels(`a/${t}_m${i}.webp`)]);e.tC&&e.addState(i,{c:n,h:s,m:a})}catch(n){this.io.warn&&this.io.warn(n)}}};var Vy=new U(0,an,-Ci),Uo=new U(0,Gn*Ci,Gn*an),zg="varying vec2 vS; uniform vec4 uView; void main(){ vS=uView.xy+position.xy*uView.zw; gl_Position=vec4(position.xy,1.,1.); }",kg=`
precision highp float; precision highp sampler2DShadow;
varying vec2 vS; uniform sampler2D tC, tM, tW; uniform sampler2DShadow tS; uniform mat4 uShM; uniform float uT, uShOn, uWind, uZone, uQ, uFlash, uDark; uniform vec2 uLim; uniform vec3 uDeep, uScat, uSky, uSunC; uniform vec4 uL[4]; uniform vec3 uLC[4]; uniform vec4 uRing; uniform vec3 uZC;
const float ST=${Ci}, CT=${an}, D=${Gn.toFixed(1)}; const vec3 E=vec3(0.,${Uo.y},${Uo.z});
vec3 at(vec2 s,float h,out float t){ vec3 P=vec3(s.x,s.y*CT,-s.y*ST); t=(h-E.y)/(P.y-E.y); return E+t*(P-E); }
float sh(vec3 w){ if(uShOn<.5) return 1.; vec4 c=uShM*vec4(w,1.); vec3 q=c.xyz/c.w; if(any(greaterThan(abs(q.xy-.5),vec2(.495)))) return 1.; q.z-=.0012; vec2 px=vec2(1.1)/vec2(textureSize(tS,0));
  return (texture(tS,q+vec3(-px.x,-px.y*.4,0.))+texture(tS,q+vec3(px.x*.4,-px.y,0.))+texture(tS,q+vec3(px.x,px.y*.4,0.))+texture(tS,q+vec3(-px.x*.4,px.y,0.)))*.25; }
void main(){
  vec2 uv=vec2(vS.x/${Ir},vS.y/${En})*.5+.5, m=texture2D(tM,uv).rg; float fall=smoothstep(.505,.53,m.g), wd=min(m.g,.45)*(1.-fall);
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
  if(uZone>0.&&h<.5){ float lim=w.x<0.?uLim.x:uLim.y, k=smoothstep(lim+.04,lim-.04,w.z)*step(abs(w.x),9.05)*step(-16.2,w.z); float st=.5+.5*smoothstep(.30,.5,abs(fract((w.x+w.z)*.55)-.5)); vec3 r=mix(col*vec3(1.15,.55,.45),vec3(.62,.09,.06),.30*st); col=mix(col,r,k*uZone*.80); float ln=exp(-abs(w.z-lim)*13.)*step(abs(w.x),9.05); col+=vec3(1.,.28,.16)*ln*uZone*.75; }
  if(uRing.w>0.&&h<.6){ float q=length(w.xz-uRing.xy), r=uRing.z; float ins=smoothstep(r,r-.06,q); col=mix(col,col*(.75+uZC*.9)+uZC*.05,ins*uRing.w*.55*(.35+.65*smoothstep(r*.2,r,q))); col+=uZC*uRing.w*(exp(-abs(q-r)*18.)*.9+exp(-abs(q-r)*4.)*.18); }
  col=mix(col,vec3(.75,.85,1.)*(.10+col*1.6),uFlash); col*=uDark; vec2 v=vS/vec2(11.,23.5); col*=1.-.30*smoothstep(.72,1.25,length(v));
  gl_FragColor=vec4(mix(col*12.92,1.055*pow(max(col,vec3(1e-5)),vec3(.41666))-.055,step(.0031308,col)),1.);
  float zc=t*D; gl_FragDepth=clamp(.5+.5*(${((on+Gi)/(on-Gi)).toFixed(7)}-${(2*on*Gi/(on-Gi)).toFixed(5)}/zc),0.,1.);
}`,Fo=class{constructor(t,e,i,n=1){let{width:s,height:a}=t.c0;this.W=s,this.H=a,this.look=i,this.meta=t.meta;let o=this.pack(t.c0,t.h0);this.tC=new Fe(o,s,a,Me),this.tC.colorSpace=Ne,this.tC.minFilter=this.tC.magFilter=ne,this.tC.generateMipmaps=!1,this.tC.needsUpdate=!0,this.mw=t.m0.width>>1,this.mh=t.m0.height,this.mask=this.packMask(t.m0),this.tM=new Fe(this.mask,this.mw,this.mh,Ei),this.tM.minFilter=this.tM.magFilter=ne,this.tM.needsUpdate=!0,this.tW=new Fe(new Uint8Array(e.data.buffer.slice(e.data.byteOffset,e.data.byteOffset+e.data.byteLength)),e.width,e.height,Me),this.tW.wrapS=this.tW.wrapT=os,this.tW.generateMipmaps=!0,this.tW.minFilter=oi,this.tW.magFilter=ne,this.tW.needsUpdate=!0;let l=h=>new U(...h),c=this.u={tC:{value:this.tC},tM:{value:this.tM},tW:{value:this.tW},tS:{value:null},uShM:{value:new Ht},uShOn:{value:0},uT:{value:0},uWind:{value:1},uZone:{value:0},uQ:{value:1},uFlash:{value:0},uDark:{value:1},uLim:{value:new Bt(1.5,1.5)},uDeep:{value:l(i.deep)},uScat:{value:l(i.scat)},uSky:{value:l(i.sky)},uSunC:{value:l(i.sun)},uView:{value:new Vt(0,0,Ir,En)},uL:{value:[0,0,0,0].map(()=>new Vt)},uLC:{value:[0,0,0,0].map(()=>new U)},uRing:{value:new Vt},uZC:{value:new U(1,1,1)}};this.mesh=new ce(new Ee().setAttribute("position",new le(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),new Oe({vertexShader:zg,fragmentShader:kg,uniforms:c,depthFunc:rs,depthWrite:!0,toneMapped:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-100,this.states=[0,0,0,0,0,0],this.patch={}}pack(t,e,i=0,n=0,s=t.width,a=t.height){let o=new Uint8Array(s*a*4),l=t.data,c=e.data,h=t.width,d=t.height;for(let u=0;u<a;u++){let x=((d-1-(n+u))*h+i)*4,_=u*s*4;for(let g=0;g<s;g++,x+=4,_+=4)o[_]=l[x],o[_+1]=l[x+1],o[_+2]=l[x+2],o[_+3]=c[x]}return o}packMask(t,e=0,i=0,n=t.width>>1,s=t.height){let a=new Uint8Array(n*s*2),o=t.width,l=o>>1,c=t.data;for(let h=0;h<s;h++){let d=(t.height-1-i-h)*o;for(let u=0;u<n;u++){let f=(h*n+u)*2;a[f]=c[(d+e+u)*4],a[f+1]=c[(d+l+e+u)*4]}}return a}addState(t,e){this.meta.boxes.forEach((i,n)=>{let s=Math.round(i[0]*this.W),a=Math.round(i[2]*this.H),o=Math.min(this.W-s,Math.round((i[1]-i[0])*this.W)),l=Math.min(this.H-a,Math.round((i[3]-i[2])*this.H)),c=s>>1,h=a>>1,d=o>>1,u=l>>1,f=(this.meta.from||[])[n],x=f?Math.round(f[0]*this.W):s,_=f?Math.round(f[1]*this.H):a;this.patch[t+"_"+n]={x:s,y:a,w:o,h:l,c:this.soft(this.pack(e.c,e.h,x,_,o,l),this.tC.image.data,o,l,4,s,a,this.W,30),mx:c,my:h,mw:d,mh:u,m:this.soft(this.packMask(e.m,x>>1,_>>1,d,u),this.mask,d,u,2,c,h,this.mw,15)}})}soft(t,e,i,n,s,a,o,l,c){for(let h=0;h<n;h++)for(let d=0;d<i;d++){let u=Math.min(d,h,i-1-d,n-1-h);if(u>=c){d=Math.max(d,i-1-c);continue}let f=u/c;f=f*f*(3-2*f);let x=(h*i+d)*s,_=((o+h)*l+a+d)*s;for(let g=0;g<s;g++)t[x+g]=e[_+g]+(t[x+g]-e[_+g])*f+.5}return t}blend(t,e,i,n,s,a,o,l,c){let h=new Uint8Array(o*l*n),d=[];this.states.forEach((u,f)=>{let x=u&&this.patch[u+"_"+f];x&&d.push(c==="c"?[x.c,x.x,x.y,x.w,x.h]:[x.m,x.mx,x.my,x.mw,x.mh])});for(let u=0;u<l;u++)for(let f=0;f<o;f++){let x=((a+u)*i+s+f)*n,_=(u*o+f)*n,g=-1,p=e,S=x;for(let w of d){let b=s+f-w[1],A=a+u-w[2];if(b<0||A<0||b>=w[3]||A>=w[4])continue;let M=(A*w[3]+b)*n,m=w[0],T=0;for(let I=0;I<n;I++)T+=Math.abs(m[M+I]-e[x+I]);T>g&&(g=T,p=m,S=M)}for(let w=0;w<n;w++)h[_+w]=p[S+w]}return h}setTower(t,e,i){let n=this.patch[i+"_"+e];if(!n||this.states[e]===i)return!1;this.states[e]=i;let s=(a,o,l,c,h,d,u,f)=>{let x=new Fe(a,o,l,c);f&&(x.colorSpace=Ne),x.needsUpdate=!0,t.copyTextureToTexture(x,h,null,new Bt(d,u)),x.dispose()};return s(this.blend(e,this.tC.image.data,this.W,4,n.x,n.y,n.w,n.h,"c"),n.w,n.h,Me,this.tC,n.x,n.y,!0),s(this.blend(e,this.mask,this.mw,2,n.mx,n.my,n.mw,n.mh,"m"),n.mw,n.mh,Ei,this.tM,n.mx,n.my),!0}sunAt(t,e){let[i,n]=Pr(t,0,e),s=Math.min(this.mw-1,Math.max(0,(i/Ir+1)/2*this.mw|0)),a=Math.min(this.mh-1,Math.max(0,(n/En+1)/2*this.mh|0)),o=this.mask[(a*this.mw+s)*2]/255;return Math.min(1,Math.max(.12,1.5-o*1.45))}dispose(){this.tC.dispose(),this.tM.dispose(),this.tW.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};var Ai=Math.PI/180,{sin:Q,cos:Se,max:ee,min:me,abs:nn,exp:Xu,PI:ve}=Math,Wy=ve*2,vn=(r,t,e)=>{let i=me(1,ee(0,(e-r)/(t-r)));return i*i*(3-2*i)},ei=(r,t,e)=>r+(t-r)*e,br={moss:1.55,monkeys:1.45,swifts:1.7,fox:1.5,hounds:1.4,parrot:1.75,croc:1.45,goat:1.6,snapper:1.18,tortoise:1.55,trapper:1.5,masked:1.42,fans:1.45,shields:1.45,kennel:1.55,sergeant:1.55,watch:1.12,cog:1.35,furnace:1.12,xbow:1.32,lancer:1.32,henry:1.62,trap:1.25,boulder:1.1,shark:1.5};for(let r in br)["watch","cog","furnace","xbow","lancer","henry","trap","boulder","shark"].includes(r)||(br[r]*=r==="snapper"?1.1:1.25);var wr={swifts:1.45,parrot:1.75},Hg={moss:"moss",tortoise:"turtle",snapper:"turtle",fox:"quad",hounds:"quad",goat:"quad",croc:"croc",monkeys:"monkey",parrot:"bird",swifts:"bird",watch:"watch",cog:"cog",furnace:"furnace",trap:"trap",boulder:"still",shark:"shark"};var Vg={masked:{S:{spine:[10,0,0],chest:[4,-8,0],head:[-16,6,0],armR:[-28,0,-26],foreR:[-58,0,0],wR:[70,0,24],armL:[-22,0,24],foreL:[-62,0,0],wL:[70,0,-24],legL:[-20,0,6],shinL:[26,0,0],legR:[14,0,-8],shinR:[18,0,0]},A:{chest:[-6,-42,0],spine:[-4,-16,0],armR:[-150,0,-40],foreR:[-50,0,0],wR:[121,57,60],armL:[-46,0,26],root:[0,.03,-.1]},B:{chest:[18,44,0],spine:[16,18,0],armR:[-46,0,34],foreR:[-8,0,0],wR:[96,0,0],armL:[30,0,40],legL:[-34,0,0],legR:[30,0,0],root:[0,-.04,.24]},A2:{chest:[-4,40,0],spine:[-2,14,0],armL:[-64,0,76],foreL:[-70,0,0],wL:[40,0,40],root:[0,0,-.08]},B2:{chest:[12,-46,0],spine:[12,-16,0],armL:[-74,0,-40],foreL:[-12,0,0],wL:[92,0,-20],armR:[24,0,-36],legR:[-34,0,0],legL:[28,0,0],root:[0,-.04,.22]}},fans:{S:{spine:[2,0,0],chest:[-2,10,0],head:[-10,-4,4],armR:[-34,0,-40],foreR:[-86,0,0],wR:[112,0,-20],armL:[-16,0,34],foreL:[-64,0,0],wL:[34,0,26],hips:[0,0,3],legL:[-8,0,4],shinL:[12,0,0],legR:[8,0,-5]},A:{chest:[-4,-58,0],spine:[-2,-30,0],head:[0,46,0],armR:[-60,0,-84],foreR:[-58,0,0],armL:[-60,0,10],root:[0,.04,-.06],legR:[-26,0,0],shinR:[50,0,0],wR:[60,0,0]},B:{chest:[6,62,0],spine:[8,34,0],head:[0,-50,0],armR:[-92,0,36],foreR:[-4,0,0],wR:[130,0,0],armL:[20,0,60],foreL:[-20,0,0],legL:[-24,0,0],legR:[28,0,0],root:[0,-.02,.12]}},trapper:{S:{spine:[9,0,0],chest:[2,0,0],head:[-16,0,0],armR:[-22,0,-22],foreR:[-50,0,0],wR:[40,0,0],armL:[-10,0,24],foreL:[-36,0,0],legL:[-10,0,7],shinL:[16,0,0],legR:[8,0,-7],shinR:[8,0,0]},A:{chest:[-14,-30,0],spine:[-10,-14,0],head:[6,24,0],armR:[-184,0,-18],foreR:[-66,0,0],wR:[200,37,21],armL:[-78,0,6],foreL:[-10,0,0],legL:[-26,0,0],shinL:[10,0,0],root:[0,.02,-.1]},B:{chest:[24,34,0],spine:[18,14,0],head:[-14,-20,0],armR:[-48,0,14],foreR:[-4,0,0],wR:[90,0,0],armL:[30,0,30],legL:[-28,0,0],legR:[30,0,0],root:[0,-.04,.14]}},shields:{S:{spine:[8,0,0],chest:[0,-14,0],head:[-14,14,0],armL:[-52,0,8],foreL:[-46,0,0],shield:[84,-10,0],armR:[-22,0,-28],foreR:[-80,0,0],wR:[103,0,20],legL:[-20,0,6],shinL:[26,0,0],legR:[16,0,-7],shinR:[12,0,0]},A:{chest:[-2,-34,0],spine:[-4,-12,0],armR:[34,0,-34],foreR:[-112,0,0],wR:[137,0,-34],root:[0,0,-.1]},B:{chest:[10,34,0],spine:[12,12,0],armR:[-88,0,6],foreR:[-4,0,0],wR:[160,0,34],armL:[-44,0,22],legL:[-30,0,0],legR:[32,0,0],root:[0,-.03,.22]}},sergeant:{S:{spine:[-2,0,0],chest:[-6,0,0],head:[-8,0,0],armR:[-10,0,-30],foreR:[-96,0,0],wR:[65,0,10],armL:[6,0,42],foreL:[-84,0,-40],legL:[-6,0,6],legR:[6,0,-6]},A:{chest:[-10,-36,0],spine:[-6,-14,0],armR:[-158,0,-34],foreR:[-48,0,0],wR:[200,61,-13],armL:[-30,0,40],root:[0,.03,-.09]},B:{chest:[20,42,0],spine:[16,16,0],armR:[-44,0,30],foreR:[-6,0,0],wR:[112,0,0],armL:[26,0,40],foreL:[-60,0,0],legL:[-32,0,0],legR:[30,0,0],root:[0,-.03,.2]}},kennel:{S:{spine:[6,0,0],chest:[2,0,0],head:[-14,0,0],armR:[-26,0,-26],foreR:[-62,0,0],wR:[82,0,0],armL:[-8,0,30],foreL:[-40,0,0],legL:[-8,0,7],legR:[8,0,-7]},A:{chest:[-6,-40,0],spine:[-6,-14,0],armR:[10,0,-60],foreR:[-104,0,0],wR:[165,0,-30],armL:[-60,0,10],root:[0,0,-.1]},B:{chest:[14,40,0],spine:[14,16,0],armR:[-84,0,14],foreR:[-4,0,0],wR:[126,0,52],armL:[20,0,40],legL:[-30,0,0],legR:[30,0,0],root:[0,-.03,.2]}},xbow:{S:{spine:[2,0,0],chest:[0,-20,0],head:[-10,20,0],armR:[-58,0,-14],foreR:[-66,0,0],armL:[-74,0,-10],foreL:[-26,0,0],wR:[35,-7,-141],legL:[-14,0,6],shinL:[12,0,0],legR:[12,0,-6]},A:{chest:[2,-8,0],head:[6,8,6],armR:[-66,0,-10],foreR:[-60,0,0],armL:[-84,0,-14],foreL:[-14,0,0],root:[0,0,.02],wR:[32,-7,-143]},B:{chest:[-12,4,0],spine:[-8,0,0],armR:[-70,0,-14],foreR:[-78,0,0],armL:[-92,0,-10],foreL:[-30,0,0],head:[-6,0,0],root:[0,0,-.09],wR:[62,-3,-151]}},lancer:{S:{spine:[2,0,0],chest:[0,-10,0],head:[-10,10,0],armR:[-40,0,-30],foreR:[-100,0,0],wR:[154,0,13],armL:[-14,0,26],foreL:[-40,0,0],legL:[-14,0,6],legR:[12,0,-6]},A:{chest:[-14,-50,0],spine:[-10,-14,0],head:[6,50,0],armR:[-140,0,-50],foreR:[-34,0,0],wR:[14,0,-36],armL:[-84,0,0],foreL:[-6,0,0],legL:[-24,0,0],root:[0,.02,-.12]},B:{chest:[22,46,0],spine:[18,16,0],head:[-14,-36,0],armR:[-60,0,10],foreR:[-4,0,0],wR:[113,0,53],armL:[30,0,30],legL:[-20,0,0],legR:[26,0,0],root:[0,-.03,.1]}},henry:{S:{spine:[-2,0,0],chest:[-3,0,0],head:[-8,0,0],armR:[-28,0,-20],foreR:[-58,0,0],armL:[6,0,34],foreL:[-74,0,-30],wR:[-38,-25,-175],legL:[-6,0,8],legR:[6,0,-8]},A:{chest:[-4,-30,0],spine:[-2,-8,0],head:[2,34,0],armR:[-60,0,-12],foreR:[-34,0,0],armL:[-54,0,0],foreL:[20,0,40],root:[0,0,-.04],wR:[10,-1,-132]},B:{chest:[-14,-20,0],spine:[-10,-8,0],head:[-6,26,0],armR:[-78,0,-12],foreR:[-44,0,0],armL:[-40,0,0],foreL:[10,0,30],root:[0,.02,-.12],wR:[41,1,-140]}},monkeys:{S:{spine:[26,0,0],chest:[10,0,0],neck:[-14,0,0],head:[-24,0,0],armR:[-34,0,-10],foreR:[-16,0,0],armL:[-28,0,10],foreL:[-20,0,0],legL:[-36,0,14],shinL:[44,0,0],legR:[-30,0,-14],shinR:[40,0,0]},A:{chest:[-10,-36,0],spine:[-24,-10,0],armR:[-140,0,-40],foreR:[-40,0,0],armL:[-120,0,40],foreL:[-40,0,0],jaw:[22,0,0],root:[0,.1,-.06]},B:{chest:[22,32,0],spine:[10,8,0],armR:[-52,0,24],foreR:[-4,0,0],armL:[-60,0,-20],jaw:[30,0,0],root:[0,.03,.24]}}};var yn=class{constructor(t=90,e=9){this.k=t,this.c=e,this.x=0,this.v=0}step(t,e=0){return this.v+=((e-this.x)*this.k-this.v*this.c)*t,this.x+=this.v*t,this.x}},Ts=class{constructor(t,e){this.card=t,this.u=e,this.by=e.by,this.kind=Hg[t]||"human",this.h=Vg[t],this.scale=br[t]||1,this.fly=wr[t]||0,this.reset(),this.rest={};for(let i of e.bones)this.rest[i.name]=i.userData.rest;this.leg=this.kind==="human"||this.kind==="monkey"?[e.by.legL&&qu(e.by.legL,e.by.shinL),e.by.shinL&&qu(e.by.shinL,e.by.footL)]:this.kind==="quad"?[.2,.15]:null}reset(t=Math.random()){this.t=t*40,this.sd=t,this.ph=t*6,this.w=0,this.run=0,this.hitT=9,this.wind=.4,this.atk=9,this.alt=0,this.drop=-1,this.deadT=-1,this.look=0,this.lookT=0,this.lookTo=0,this.act={},this.shellK=0,this.flatK=0,this.aim=0,this.heat=0,this.spin=0,this.air=1,this.sx=new yn(150,11),this.sz=new yn(150,11),this.sq=new yn(260,14),this.lag=new yn(46,6),this.turn=new yn(52,6),this.vert=new yn(70,7),this.gone={},this.fallX=1,this.fallZ=0,this.R={},this.T={},this.y0=0}swing(t){this.wind=ee(.08,t),this.atk=-this.wind,this.alt^=1}hit(t=0,e=0,i=1){this.sx.v+=e*190*i,this.sz.v+=-t*190*i,this.sq.v-=1.4*i,this.hitT=0}land(){this.sq.v-=5.5,this.vert.v-=5}do(t,e=.6){this.act[t]={t:0,d:e}}die(t=0,e=1){this.deadT=0;let i=Math.hypot(t,e)||1;this.fallX=e/i,this.fallZ=-t/i,this.sq.v+=2}add(t,e=0,i=0,n=0){let s=this.R[t]||(this.R[t]=[0,0,0]);s[0]+=e,s[1]+=i,s[2]+=n}mix(t,e){if(e)for(let i in t)i==="root"?(this.ox+=t.root[0]*e,this.oy+=t.root[1]*e,this.oz+=t.root[2]*e):this.add(i,t[i][0]*e,t[i][1]*e,t[i][2]*e)}blend(t,e){let i=this.h.S;for(let n in t)if(n==="root")this.ox+=t.root[0]*e,this.oy+=t.root[1]*e,this.oz+=t.root[2]*e;else{let s=i[n]||[0,0,0];if(n[0]==="a"||n[0]==="f"||n[0]==="w")this.add(n,(t[n][0]-s[0])*e,(t[n][1]-s[1])*e,(t[n][2]-s[2])*e);else{let o=(n==="spine"||n==="chest")&&t[n][0]>0?.6:1;this.add(n,t[n][0]*e*o,t[n][1]*e,t[n][2]*e)}}}update(t,e=0,i=0){t=me(t,.05),this.t+=t,this.atk+=t,this.hitT+=t;let n=e/this.scale;this.w+=((e>.06?1:0)-this.w)*me(1,t*12),this.lag.step(t,me(1.6,n*.75)),this.turn.step(t,ee(-1,me(1,i*.12))),this.vert.step(t,0);let s=this.sq.step(t,0);this.sx.step(t),this.sz.step(t);for(let x in this.act){let _=this.act[x];_.t+=t,_.t>_.d&&delete this.act[x]}for(let x in this.R){let _=this.R[x];_[0]=_[1]=_[2]=0}this.ox=this.oy=this.oz=0,this.rx=this.ry=this.rz=0,this.sy=1,(this.lookT-=t)<0&&(this.lookT=.8+Math.random()*2.4,this.lookTo=(Math.random()-.5)*50),this.look+=(this.lookTo*(1-this.w)-this.look)*me(1,t*4);let a=1+this.atk/this.wind,o=0,l=0;if(this.atk<0)o=a<.62?vn(0,.62,a):1-vn(.66,.98,a),l=a<.68?0:((a-.68)/.32)**2.2;else if(this.atk<.62){let x=this.atk;l=x<.09?1+.1*Q(x/.09*ve):1-vn(.12,.6,x)}this.A=o,this.B=l,this[this.kind](t,n,o,l),this.common(t,s);for(let x of this.u.bones){let _=this.R[x.name];_&&x.rotation.set(_[0]*Ai,_[1]*Ai,_[2]*Ai);let g=this.gone[x.name];g!==void 0&&x.scale.setScalar(ee(.001,g))}let c=this.u.mesh,h=this.u.root,d=this.scale;h.position.copy(this.rest[h.name]),h.position.x+=this.ox,h.position.y+=this.oy,h.position.z+=this.oz;let u=ee(.3,this.sy*(1+s*.22)),f=1/Math.sqrt(ee(.4,u));c.scale.set(d*f,d*u,d*f),c.userData.tilt=[this.rx*Ai,this.ry*Ai,this.rz*Ai]}common(t,e){let i=this.u.root.name,n=this.kind;if(n!=="still"&&(this.add(i,this.sx.x,0,this.sz.x),this.by.head&&this.add("head",-this.sx.x*.9,0,-this.sz.x*.8),this.deadT>=0)){let s=this.deadT+=t,a=me(1,(s/.42)**2),o=s>.42?nn(Q((s-.42)*13))*Xu(-(s-.42)*9)*10:0,l=a*88-o;if(n==="watch"||n==="cog"||n==="furnace")this.sy=1-.45*vn(0,.5,s),this.rx=7*vn(0,.5,s)*this.fallX,this.rz=9*vn(0,.5,s)*this.fallZ;else if(this.fly)this.rx=l*.9*this.fallX,this.rz=l*.7+s*300*(1-a),this.air=1-a;else if(n==="moss"||n==="turtle")if(this.card==="snapper"){let c=this.sd>.5?1:-1;this.rz=c*(30*a-o*.5),this.rx=9*a,this.oy+=.34*Q(a*ve)+.1*a;for(let h of["fL","fR","bL","bR"])this.gone[h]=1-.35*a;this.add("neck",40*a,26*c*a,30*c*a)}else this.add("body",0,0,l*1.75),this.oy+=.17*a+.3*Q(a*ve);else if(n==="croc")this.add("hips",0,0,(this.sd>.5?1:-1)*l*1.85),this.oy+=.28*Q(a*ve)-.06*a,this.add("jaw",30*a,0,0);else if(n==="quad"){this.rz=(this.sd>.5?1:-1)*l,this.oy+=a*.12;for(let c of["fUpL","fUpR","bUpL","bUpR"])this.add(c,-24*a+14*o*.1,0,0)}else this.rx=l*this.fallX,this.rz=l*this.fallZ,this.oy+=.06*a,this.add("armL",-50*a,0,60*a),this.add("armR",-40*a,0,-64*a),this.add("legL",-20*a,0,10*a),this.add("legR",14*a,0,-8*a),this.add("head",14*o*.1,0,0)}}chain(t,e,i,n=1,s=0){let a=this.lag.x,o=this.turn.x,l=this.vert.x;for(let c=0;c<t.length;c++){let h=c/t.length,d=Q(this.t*i[1]-c*.9+this.sd*9);this.add(t[c],(e[c]||0)+(a*14+l*10)*n*(.6+h),o*34*(.5+h)*n+(s?0:d*i[0]*(.5+h)),s?d*i[0]*(.5+h):0)}}human(t,e,i,n){let s=this.card,a=this.h.S,o=this.t,l=this.w,c=1-l;this.ph+=e*t*4.9;let h=this.ph,d=Q(h),u=Q(o*2.3)*c;for(let b in a){let M=b[0]==="l"||b.startsWith("shin")?c:1;this.add(b,a[b][0]*M,a[b][1]*M,a[b][2]*M)}let f=me(1,ee(0,(e-.55)/.6)),x=ei(30,42,f)*l,_=(b,A)=>{let M=-Q(A)*x,m=(ee(0,Q(A+2.1))*ei(46,74,f)+6)*l;this.add("leg"+b,M-4*l,0,0),this.add("shin"+b,m,0,0),this.add("foot"+b,(-M-m)*.62+ee(0,-Q(A))*10*l,0,0)};_("L",h),_("R",h+ve);let g=s==="shields"?.35:s==="xbow"||s==="henry"?.2:.75;this.add("armL",d*30*l*g,0,0),this.add("armR",-d*26*l*g*.8,0,0),this.add("hips",0,d*7*l,Se(h)*5*l),this.add("spine",(7+9*f)*l,-d*5*l,-Se(h)*3*l),this.add("chest",0,-d*9*l,0),this.add("head",-8*l*f,d*7*l,0),this.oy+=nn(Se(h))*.035*l*(1+f),this.add("chest",-u*1.8,0,0),this.add("armL",u*1.6,0,u*1.5),this.add("armR",u*1.6,0,-u*1.5),this.add("head",u*1.5+Q(o*.9+2)*2*c,this.look*(i+n>0?0:.55),Q(o*.7)*2*c),this.oy+=u*.004;let p=this.h.A2&&this.alt;this.blend(p?this.h.A2:this.h.A,i),this.blend(p?this.h.B2:this.h.B,n);{let b=this.R,A=(b.spine?.[0]||0)+(b.chest?.[0]||0)+(b.hips?.[0]||0);A>6&&this.add("head",-(A-6),0,0)}let S=b=>{let A=this.act[b];return A?Q(me(1,A.t/A.d)*ve)**.6:0},w;(w=S("whistle"))&&(this.add("armL",-100*w,0,-10*w),this.add("foreL",-84*w,0,0),this.add("head",-14*w,0,0),this.add("chest",-8*w,0,0)),(w=S("lay"))&&(this.add("spine",34*w,0,0),this.add("legL",-46*w,0,0),this.add("shinL",74*w,0,0),this.add("legR",-34*w,0,0),this.add("shinR",66*w,0,0),this.oy-=.1*w,this.add("armL",-40*w,0,0)),(w=S("cheer"))&&(this.add("armR",-130*w+Q(o*14)*12*w,0,0),this.add("armL",-140*w-Q(o*14)*12*w,0,0),this.oy+=nn(Q(o*9))*.09*w,this.add("head",-8*w,0,0)),(w=S("order"))&&(this.add("armR",-86*w,0,24*w),this.add("foreR",80*w,0,0),this.add("wR",60*w,0,0),this.add("chest",0,20*w,0)),(w=S("block"))&&(this.add("armL",-24*w,0,-14*w),this.add("shield",14*w,-6*w,0),this.add("spine",8*w,0,0),this.oz-=.06*w),(w=S("roar"))&&(this.add("armR",-90*w,0,-30*w),this.add("armL",-90*w,0,40*w),this.add("foreL",60*w,0,0),this.add("head",-14*w,Q(o*30)*3*w,0),this.add("chest",-14*w,0,0),this.oy+=.04*w),this.gone.wR=(s==="fans"||s==="trapper"||s==="lancer")&&this.atk>.02&&this.atk<(this.back??(s==="fans"?1.6:.55))?0:1,this.by.cape1&&this.chain(this.by.cape3?["cape1","cape2","cape3"]:["cape1","cape2"],[2,3,3],[2.4,1.7],1,1),this.by.pony1&&this.chain(["pony1","pony2","pony3"],[0,2,4],[6,2.1],1.2),this.by.tail1&&this.chain(["tail1","tail2"],[0,8],[9,3],1.4),this.by.sash1&&this.chain(["sash1","sash2"],[0,0],[3,2.2],-.8,1),this.ground2(["L","R"])}ground2(t){let e=this.R,[i,n]=this.leg,s=e.hips||[0,0,0],a=9;for(let o of t){let l=((e["leg"+o]?.[0]||0)+s[0])*Ai,c=(e["shin"+o]?.[0]||0)*Ai,h=(e["leg"+o]?.[2]||0)*Ai;a=me(a,-(i*Se(l)+n*Se(l+c))*Se(h))}this.oy+=-(i+n)-a}monkey(t,e,i,n){let s=this.h.S,a=this.w,o=this.t,l=1-a;this.ph+=e*t*5.4;let c=this.ph;for(let x in s)this.add(x,...s[x]);let h=Q(c),d=Q(c+.5);this.add("armL",h*52*a-14*a,0,0),this.add("armR",d*52*a-14*a,0,0),this.add("legL",-Q(c+2.6)*44*a,0,0),this.add("legR",-Q(c+3)*44*a,0,0),this.add("spine",(12+12*Se(c))*a,0,0),this.add("head",(-14-8*Se(c))*a,0,0),this.oy+=ee(0,Q(c+1.2))*.15*a;let u=ee(0,Q(o*.9+this.sd*9)-.86)*7*l;this.add("armR",-90*u,0,20*u),this.add("foreR",-100*u+Q(o*26)*16*u,0,0),this.add("head",Q(o*2)*3*l,this.look*.9,u*16),this.add("chest",-Q(o*3)*2*l,0,0),this.add("jaw",4+4*Q(o*2.2),0,0),this.add("earL",0,Q(o*7)*5,0),this.add("earR",0,-Q(o*7)*5,0),this.blend(this.h.A,i),this.blend(this.h.B,n);let f=this.act.steal;if(f){let x=Q(me(1,f.t/f.d)*ve);this.oy+=x*.32,this.ry+=me(1,f.t/f.d)*360,this.add("armR",-120*x,0,0),this.add("armL",-120*x,0,0)}this.chain(["tail1","tail2","tail3","tail4"],[-6,-10,-8,14],[13,2.6],-.9),this.ground2(["L","R"])}quad(t,e,i,n){let s=this.card,a=this.w,o=this.t,l=1-a,c=this.run=ei(this.run,this.charge?1:s==="goat"?0:me(1,ee(0,(e-.62)*2.4)),me(1,t*6));this.ph+=e*t*ei(5.6,3.9,c);let h=this.ph,d=(p,S,w,b)=>{let A=-Q(w)*b,M=ee(0,Q(w+2))*b*1.35,m=p==="f";this.add(p+"Up"+S,A*a,0,0),this.add(p+"Lo"+S,(m?-1:1)*0+(m?M*.9:M*.75)*a,0,0),this.add(p+"Ft"+S,(-A*.35-M*.25)*a,0,0)},u=ei(30,52,c),f=c;d("f","L",ei(h,h,f),u),d("f","R",ei(h+ve,h+.55,f),u),d("b","R",ei(h+.15,h+ve+.2,f),u),d("b","L",ei(h+ve+.15,h+ve+.75,f),u),this.oy+=(nn(Se(h))*.035*(1-c)+ee(0,Q(h+.9))*.17*c)*a;let x=Q(h+.4)*c*a;this.add("hips",x*11,0,0),this.add("spine",-x*13,0,0),this.add("chest",-x*6+3*a,Q(h)*3*a*(1-c),0),this.add("neck",(10*c+Q(h*2)*3)*a,0,0),this.add("head",x*9-4*c*a-6,0,0);let _=Q(o*2.6)*l;this.add("chest",_*1.2,0,0),this.add("neck",_*1.6,this.look*.5,0),this.add("head",0,this.look*.5,Q(o*.8)*5*l);let g=ee(0,Q(o*1.7+this.sd*5)-.9)*10;if(this.add("earL",0,g*26,-c*22),this.add("earR",0,0,c*22+g*20),this.add("jaw",s==="hounds"?8+6*Q(o*11):0,0,0),s==="goat"){if(this.add("neck",-16*i+40*n+(this.charge?26:0),0,0),this.add("head",-8*i+34*n+(this.charge?24:0),0,0),this.add("hips",-26*i+6*n,0,0),this.add("fUpL",-46*i,0,0),this.add("fUpR",-58*i,0,0),this.add("fLoL",60*i,0,0),this.add("fLoR",70*i,0,0),this.oz+=-.16*i+.3*n,this.oy+=.18*i,this.chain(["beard"],[0],[7,2.4],-1.2),this.chain(["tail1"],[0],[16,9],.3),l>.5&&i+n<.05){let p=ee(0,Q(o*.8+this.sd*7)-.8)*5;this.add("fUpR",-30*p*nn(Q(o*6)),0,0),this.add("neck",14*p,0,0)}}else this.add("hips",9*i-6*n,0,0),this.add("chest",10*i-10*n,0,0),this.add("neck",14*i-12*n,0,0),this.add("head",-16*i+6*n,0,n*(this.alt?16:-16)),this.add("jaw",34*i+26*n*(this.atk<0?1:ee(0,1-this.atk*12)),0,0),this.add("fUpL",20*i-44*n,0,0),this.add("fUpR",16*i-34*n,0,0),this.add("bUpL",-12*i+34*n,0,0),this.add("bUpR",-12*i+30*n,0,0),this.oy+=-.07*i+.1*n,this.oz+=-.13*i+.32*n,this.chain(["tail1","tail2","tail3"],s==="fox"?[-4,-4,-6]:[10,4,0],s==="fox"?[9,1.9]:[17,8-3*a],s==="fox"?-.9:-.3);if(this.act.howl){let p=Q(me(1,this.act.howl.t/this.act.howl.d)*ve);this.add("neck",-30*p,0,0),this.add("head",-34*p,0,0),this.add("jaw",24*p,0,0)}}four(t,e,i){this.add("fL",-Q(t)*e*i,0,ee(0,Se(t))*14*i),this.add("bR",-Q(t+.3)*e*i,0,-ee(0,Se(t))*14*i),this.add("fR",Q(t)*e*i,0,-ee(0,-Se(t))*14*i),this.add("bL",Q(t+.3)*e*i,0,ee(0,-Se(t))*14*i)}moss(t,e,i,n){let s=this.w,a=this.t,o=1-s;this.ph+=e*t*7;let l=this.ph;this.four(l,34,s),this.add("body",0,Q(l)*6*s,Q(l)*9*s),this.oy+=nn(Se(l))*.05*s,this.add("head",Q(a*1.9)*4*o-6,this.look*.8,-Q(l)*5*s),this.add("jaw",ee(0,Q(a*1.1+this.sd*8)-.8)*50,0,0),this.add("cap",this.lag.x*-5+this.vert.x*8+Q(a*2.2)*2,0,this.turn.x*12),this.add("body",-16*i+30*n,0,0),this.add("head",-20*i+12*n,0,0),this.add("jaw",26*i,0,0),this.oz+=-.1*i+.26*n,this.oy+=.06*i+.05*n;let c=this.flatK=ei(this.flatK,this.flat?1:0,me(1,t*(this.flat?14:9)));if(c>.01){this.add("body",0,0,178*c),this.oy+=.17*c+(c<.98?.5*Q(c*ve):0);for(let[h,d]of[["fL",0],["fR",1.6],["bL",3],["bR",4.4]])this.add(h,Q(a*13+d)*34*c,0,0);this.add("head",-14*c+Q(a*9)*8*c,0,0)}this.hh=.62}turtle(t,e,i,n){let s=this.card,a=s==="snapper",o=this.w,l=this.t,c=1-o;this.ph+=e*t*(a?3.4:6.5);let h=this.ph;if(this.four(h,a?24:26,o),this.add("body",Q(h*2)*1.6*o,Q(h)*3*o,Q(h)*4*o),this.oy+=nn(Se(h))*.022*o+Q(l*1.5)*.006,this.add("neck",Q(l*1.2)*4+Q(h*2)*3*o,this.look*.5*c+Q(h)*5*o,0),this.add("head",-Q(l*1.2)*4-6,this.look*.4,0),this.add("jaw",ee(0,Q(l*.7+this.sd*4)-.75)*30,0,0),this.chain(["tail1","tail2"],[0,0],[10,1.6],-.3),a)this.add("neck",-26*i+22*n,0,0),this.add("head",8*i-14*n,0,0),this.add("jaw",42*i+10*n*(this.atk<0?1:0),0,0),this.add("body",-11*i+9*n,0,0),this.add("fL",-34*i+10*n,0,0),this.add("fR",-34*i+10*n,0,0),this.oy+=.16*i-.05*n,this.oz+=-.1*i+.22*n;else{this.add("neck",-16*i+18*n,0,0),this.add("head",-14*i+12*n,0,0),this.add("jaw",24*i,0,0),this.oz+=-.05*i+.14*n;let f=this.act.ink;if(f){let x=Q(me(1,f.t/f.d)*ve);this.oy+=x*.08,this.add("shell",0,0,Q(f.t*26)*5*x),this.add("neck",-20*x,0,0)}}let d=this.shellK=ei(this.shellK,this.hill||this.shell?1:0,me(1,t*(this.hill?30:this.shell?16:5)));if(d>.004){let f=1-d*.97;for(let x of["neck","tail1","fL","fR","bL","bR"])this.gone[x]=f;this.oy-=(a?.34:.17)*d,this.shell&&this.add("shell",Q(l*40)*1.2*d,0,0)}else for(let f of["neck","tail1","fL","fR","bL","bR"])this.gone[f]=1;let u=this.act.wake;if(u){let f=u.t/u.d;this.add("body",Q(f*30)*5*(1-f),0,Se(f*34)*6*(1-f)),this.add("neck",-24*Q(f*ve),0,0),this.add("jaw",40*Q(f*ve),0,0),this.oy+=.25*Q(me(1,f*1.6)*ve)}}croc(t,e,i,n){let s=this.w,a=this.t,o=1-s,l=this.swim?1:0;this.ph+=e*t*5.4;let c=this.ph;for(let[d,u,f]of[["fUpL",0,1],["bUpR",.2,-1],["fUpR",ve,-1],["bUpL",ve+.2,1]])this.add(d,0,Se(c+u)*30*s*f,ee(0,-Q(c+u))*22*s*f+(l?-40*f:0)),this.add(d.replace("Up","Lo"),0,0,-ee(0,-Q(c+u))*14*s*f);let h=d=>Q(c-d)*ei(8,11,l)*s+Q(a*1.4-d)*3*o;this.add("hips",0,h(.8),0),this.add("spine",0,-h(.3)*.9,0),this.add("chest",0,h(0)*.7,Q(c)*3*s),this.add("head",-4+Q(a*1.3)*3*o,h(-.8)*.7+this.look*.5,0);for(let d=1;d<5;d++)this.add("tail"+d,d===1?-3:-2,h(.8+d*.75)*(1+d*.3)+this.turn.x*14,0);this.oy+=nn(Se(c))*.02*s-l*.16,this.add("jaw",ee(0,Q(a*.6+this.sd*6)-.5)*34*o,0,0),this.add("chest",-14*i+6*n,0,0),this.add("head",-26*i+12*n,0,n*(this.alt?30:-30)*(this.atk>0?Se(this.atk*26):1)),this.add("jaw",46*i+34*n*(this.atk<0?1-this.B:0),0,0),this.oz+=-.14*i+.34*n,this.oy+=.05*i,this.add("tail1",0,26*i-30*n,0),this.add("tail3",0,30*i-36*n,0)}bird(t,e,i,n){let s=this.card==="parrot",a=this.t,o=this.w,l=this.down=ei(this.down||0,this.ground?1:0,me(1,t*9)),c=(s?11:19)*(1+.25*o),h=s?0:vn(.55,.9,Q(a*1.1+this.sd*12))*o;this.ph+=t*c*(1-h*.85);let d=this.ph,u=Q(d),f=(s?48:52)*(1-h*.8)*(1-l*.6),x=(_,g)=>{this.add("w1"+g,0,_*Se(d)*12,_*(u*f+8)-_*l*34),this.add("w2"+g,0,-_*ee(0,-Se(d))*14,_*(Q(d-.8)*f*.62)),this.by["w3"+g]&&this.add("w3"+g,0,0,_*Q(d-1.5)*f*.5)};if(x(1,"L"),x(-1,"R"),this.oy+=(-u*(s?.055:.03)+Q(a*2.1+this.sd*9)*.05)*(1-l),this.add("body",(s?-20:-4)+24*o*(s?1:.7)+l*10,0,this.turn.x*-26+(l?Q(a*22)*8*l:0)),this.add("head",(s?12:0)-18*o*(s?1:.4)+Q(a*1.7)*4,this.look*.6,0),this.add("tail1",Q(a*3)*6+u*5-10*this.lag.x,this.turn.x*16,0),s&&(this.add("tail2",Q(a*3-1)*8,this.turn.x*20,0),this.add("legL",40*o-10,0,0),this.add("legR",40*o-14,0,0),this.add("jaw",this.act.echo?nn(Q(a*16))*30:ee(0,Q(a*1.3)-.8)*60,0,0),this.act.echo)){let _=Q(me(1,this.act.echo.t/this.act.echo.d)*ve);this.add("w1L",0,0,40*_),this.add("w1R",0,0,-40*_),this.oy+=.15*_,this.add("head",-16*_,Q(a*12)*14*_,0)}s?(this.add("neck",-30*i+30*n,0,0),this.add("head",-16*i+18*n,0,0),this.add("jaw",20*n,0,0),this.oz+=-.06*i-.05*n):(this.add("body",-24*i+44*n,0,0),this.oz+=-.2*i+.5*n,this.oy+=.22*i-.42*n,this.add("w1L",0,40*n,20*i),this.add("w1R",0,-40*n,-20*i))}watch(t,e,i,n){let s=this.t;this.add("turn",0,this.aim/Ai,0),this.add("head",Q(s*1.4)*4-6*i,i+n>.02?0:this.look*.6,0),this.add("bow",-3+4*i-9*n,0,0),this.T.bow=-.1*n;let a=Q(s*3.1),o=Q(s*3.1-1),l=Q(s*3.1-2);this.add("flag",0,a*14,0),this.add("flag2",0,o*24,0),this.add("flag3",0,l*30,0),this.add("top",Q(s*.9)*.5,0,Q(s*.7)*.6+this.sz.x*.3),this.rise(),this.slide("bow",this.T.bow)}cog(t,e,i,n){this.spin+=t*(60+900*i+400*n),this.add("turn",0,this.aim/Ai,0),this.add("drum",0,this.spin,0),this.add("key",-this.spin*.5,0,0),this.add("gb",0,0,this.spin*.45),this.add("gs",0,0,-this.spin*.79),this.add("arm",-8*i+16*n,0,0),this.slide("arm",.03*i-.13*n),this.add("turn",4*i-7*n,0,Q(this.t*31)*(.3+i)),this.oz+=-.05*n,this.rise()}furnace(t){let e=this.heat,i=this.t;this.add("body",0,0,Q(i*(18+30*e))*1.6*e),this.sy=1+Q(i*(4+10*e))*(.012+.035*e),this.rise()}slide(t,e){let i=this.by[t];i&&(i.position.z=this.rest[t].z+e)}rise(){if(this.build!==void 0&&this.build<1){let t=this.build,e=1+2.2*(t-1)**3+1.2*(t-1)**2;this.sy*=ee(.04,e),this.oy-=(1-vn(0,.8,t))*.3}}trap(t){let e=this.jaw=ei(this.jaw??0,this.shut?1:0,me(1,t*40)),i=this.shut?Q(this.t*50)*4*Xu(-(this.shutT=(this.shutT||0)+t)*8):0;this.add("jawL",0,0,82*e+i),this.add("jawR",0,0,-82*e-i)}still(){}shark(t){this.ph+=t*7;let e=this.ph,i=this.act.bite,n=i?Q(me(1,i.t/i.d)*ve):0;this.add("chest",-30*n,Q(e)*6,0),this.add("body",8*n,-Q(e-.6)*9,0),this.add("tail1",0,-Q(e-1.3)*16,0),this.add("tail2",0,-Q(e-2)*20,0),this.add("tail3",0,-Q(e-2.6)*24,0),this.add("jaw",46*n*(i&&i.t/i.d<.55?1:.1),0,0),this.add("head",-16*n,0,0),this.add("finL",0,0,Q(e)*10),this.add("finR",0,0,-Q(e)*10),this.oy+=n*.55}},qu=(r,t)=>Math.hypot(r.userData.at[0]-t.userData.at[0],r.userData.at[1]-t.userData.at[1],r.userData.at[2]-t.userData.at[2]);var Tr=(r,t,e)=>r+(t-r)*e,Mn=Math.random;var Gg=`attribute vec4 aP,aS,aC,aX; varying vec2 vU; varying vec4 vC; varying vec2 vX; void main(){ float c=cos(aP.w), s=sin(aP.w); vec2 q=(position.xy+vec2(0.,aX.z))*aS.xy; q=vec2(q.x*c-q.y*s,q.x*s+q.y*c); vec3 w=aS.w>.5?aP.xyz+vec3(q.x,0.,-q.y):aP.xyz+vec3(q.x,q.y*${an.toFixed(6)},-q.y*${Ci.toFixed(6)});
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); gl_Position.z-=aX.w*gl_Position.w; float n=floor(aS.z+.5), tall=n>=48.&&n<56.&&mod(n,8.)<4.?2.:1.; vec2 o=vec2(mod(n,8.),floor(n/8.)); vec2 uv=vec2(position.x+.5,(.5-position.y)*tall); vU=(o+clamp(uv,vec2(.012),vec2(.988,tall-.012)))/8.; vC=aC; vX=aX.xy; }`,Wg="uniform sampler2D tA; varying vec2 vU; varying vec4 vC; varying vec2 vX; void main(){ vec4 t=texture2D(tA,vU); float a=t.a*vC.a; if(a<.004) discard; vec3 c=t.r*vC.rgb+vX.y*t.r*t.r*t.r*vec3(1.,.92,.72); gl_FragColor=vec4(c*a,a*(1.-vX.x)); }",Es=new It,Yu=new Map,Oo=r=>{if(Array.isArray(r))return r;let t=Yu.get(r);if(!t){Es.set(r);let e=Es.convertLinearToSRGB();t=[e.r,e.g,e.b],Yu.set(r,t)}return t},Er=class{constructor(t,e,i,n=!0){this.cap=e;let s=this.g=new ms;s.setAttribute("position",new le(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),s.setIndex([0,1,2,0,2,3]);for(let a of["aP","aS","aC","aX"]){let o=this[a]=new $i(new Float32Array(e*4),4);o.setUsage(To),s.setAttribute(a,o)}this.m=new ce(s,new Oe({vertexShader:Gg,fragmentShader:Wg,uniforms:{tA:{value:t}},transparent:!0,depthWrite:!1,depthTest:n,blending:Oa,blendSrc:hr,blendDst:ur,blendSrcAlpha:Ba,blendDstAlpha:hr,toneMapped:!1})),this.m.frustumCulled=!1,this.m.renderOrder=i,this.n=0}put(t,e,i,n,s,a,o,l,c,h,d,u,f,x,_,g){if(this.n>=this.cap)return;let p=this.n++*4,S=this.aP.array,w=this.aS.array,b=this.aC.array,A=this.aX.array;S[p]=t,S[p+1]=e,S[p+2]=i,S[p+3]=n,w[p]=s,w[p+1]=a,w[p+2]=o,w[p+3]=l,b[p]=c,b[p+1]=h,b[p+2]=d,b[p+3]=u,A[p]=f,A[p+1]=x,A[p+2]=_,A[p+3]=g}done(){this.g.instanceCount=this.n;for(let t of["aP","aS","aC","aX"]){let e=this[t];e.clearUpdateRanges(),this.n&&(e.addUpdateRange(0,this.n*4),e.needsUpdate=!0)}this.m.visible=this.n>0}},Xg={x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,drag:0,s0:.5,s1:.5,asp:1,rot:0,vr:0,life:.5,wait:0,c:0,fr:1,loop:0,c0:null,c1:null,a:1,in:.08,out:.5,add:0,hot:0,flat:0,piv:0,bias:.0016,stick:0,bounce:0,wob:0,along:0,top:0,follow:null,grow:.5},Bo=class{constructor(t,e=620){this.flat=new Er(t,220,2),this.air=new Er(t,e,20),this.over=new Er(t,160,30,!1),this.L=[],this.cap=e,this.k=1,this.groups=[this.flat.m,this.air.m,this.over.m],this.shapes=[]}add(t){if(this.L.length>=this.cap){if(t.flat)return null;this.L.shift()}let e={...Xg,...t,t:0};return e.c0=Oo(e.c0||"#ffffff"),e.c1=e.c1?Oo(e.c1):e.c0,this.L.push(e),e}many(t,e){t=Math.max(1,Math.round(t*this.k));for(let i=0;i<t;i++){let n=e(i,t);n&&this.add(n)}}update(t,e){let i=this.L,n=0;for(let s=0;s<i.length;s++){let a=i[s];if(a.wait>0){a.wait-=t,i[n++]=a;continue}if(a.t+=t,a.t>=a.life){a.end&&a.end(a);continue}if(i[n++]=a,a.follow){let o=a.follow;a.x=o.X+wc(a.ox),a.y=o.Y+wc(a.oy),a.z=o.Z+wc(a.oz)}else{let o=Math.max(0,1-a.drag*t);a.vx*=o,a.vy=a.vy*o-a.g*t,a.vz*=o,a.x+=a.vx*t+(a.wob?Math.sin(a.t*3+a.rot)*a.wob*t:0),a.y+=a.vy*t,a.z+=a.vz*t,a.y<.03&&a.vy<0&&(a.bounce||a.stick)&&(a.y=.03,a.bounce?(a.vy*=-a.bounce,a.vx*=.6,a.vz*=.6,a.vr*=.5):a.vy=a.vx=a.vz=a.g=a.vr=0)}a.rot+=a.vr*t}i.length=n}draw(){let t=this.flat,e=this.air,i=this.over;t.n=e.n=i.n=0;for(let n of this.L){if(n.wait>0)continue;let s=n.t/n.life,a=1-(1-s)**(1/Math.max(.05,1-n.grow)),o=Tr(n.s0,n.s1,n.grow?a:s),l=n.a*(s<n.in?s/n.in:1)*(s>n.out?1-(s-n.out)/(1-n.out):1),c=n.fr>1?n.c+(n.loop?(n.t*n.loop+n.rot*9|0)%n.fr:Math.min(n.fr-1,s*n.fr|0)):n.c,h=n.rot;if(n.along){let d=n.vx,u=n.vy*an-n.vz*Ci;h=Math.atan2(u,d)}(n.flat?t:n.top?i:e).put(n.x,n.y,n.z,h,o*n.asp,o,c,n.flat?1:0,Tr(n.c0[0],n.c1[0],s),Tr(n.c0[1],n.c1[1],s),Tr(n.c0[2],n.c1[2],s),l,n.add,n.hot*(1-s),n.piv,n.bias)}for(let n of this.shapes)n(t,e,i)}flush(){this.flat.done(),this.air.done(),this.over.done()}},wc=r=>r||0,qg=`attribute vec4 aA,aB; attribute vec3 aT; varying vec2 vQ; varying vec4 vB; varying vec3 vT; varying float vW; void main(){ vec2 q=position.xy*vec2(aA.w,aB.w); vec3 w=aA.xyz+vec3(q.x,q.y*${an.toFixed(6)},-q.y*${Ci.toFixed(6)}); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); vQ=position.xy+.5; vB=aB; vT=aT; vW=aA.w/aB.w; }`,Yg=`varying vec2 vQ; varying vec4 vB; varying vec3 vT; varying float vW; void main(){ vec2 p=(vQ-.5)*vec2(vW,1.); vec2 d=abs(p)-vec2(vW*.5-.5,0.); float r=length(max(d,0.))-.5; float aa=fwidth(r)*1.2, o=smoothstep(aa*.5,-aa*.5,r); if(o<.01) discard; float inn=smoothstep(aa,-aa*.2,r+.20); float x=clamp((vQ.x*vW-.22)/(vW-.44),0.,1.);
 vec3 bg=vec3(.055,.05,.05), c=vT*(1.18-.55*smoothstep(.35,.85,1.-vQ.y))+.22*smoothstep(.60,.72,vQ.y)*smoothstep(.86,.74,vQ.y); vec3 col=mix(bg,x<vB.x?c:(x<vB.y?vec3(1.,.95,.82):vec3(.16,.14,.13)),inn); float n=vB.z; if(n>1.){ float q=fract(x*n); col*=1.-.35*inn*step(q,.05*n/vW*1.6); } gl_FragColor=vec4(col,o); }`,zo=class{constructor(t=90){this.cap=t;let e=this.g=new ms;e.setAttribute("position",new le(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),e.setIndex([0,1,2,0,2,3]);for(let[i,n]of[["aA",4],["aB",4],["aT",3]]){let s=this[i]=new $i(new Float32Array(t*n),n);s.setUsage(To),e.setAttribute(i,s)}this.m=new ce(e,new Oe({vertexShader:qg,fragmentShader:Yg,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.m.frustumCulled=!1,this.m.renderOrder=40,this.n=0}put(t,e,i,n,s,a,o,l,c){if(this.n>=this.cap)return;let h=this.n++;this.aA.array.set([t,e,i,n],h*4),this.aB.array.set([a,o,l,s],h*4),this.aT.array.set(c,h*3)}flush(){this.g.instanceCount=this.n;for(let t of["aA","aB","aT"])this[t].needsUpdate=!0;this.m.visible=this.n>0,this.n=0}},Zg={block:[[1,0,0,.46],[-1,.1,0,.4],[0,1,0,.27],[0,-1,0,.27],[0,0,1,.33],[.05,0,-1,.31],[.8,.55,.3,.37],[-.5,.2,.85,.36]],shard:[[1,.3,0,.42],[-.9,.2,.2,.3],[.1,1,.2,.2],[-.1,-1,.1,.2],[.2,.3,1,.36],[.1,-.2,-1,.27],[.7,.6,-.5,.31],[-.6,-.3,.8,.3]],lump:[[1,.2,.1,.36],[-1,.15,0,.33],[.1,1,-.1,.31],[0,-1,.2,.29],[.2,.1,1,.35],[-.2,0,-1,.32],[.6,.7,.5,.34],[-.7,.5,-.4,.33],[.5,-.6,.6,.35],[-.3,-.6,-.7,.34]],plank:[[1,.35,.25,1.05],[-1,.3,-.4,1],[0,1,0,.075],[0,-1,0,.075],[0,.05,1,.17],[0,0,-1,.16]],tile:[[1,0,.06,.36],[-1,0,0,.33],[0,1,0,.06],[0,-1,0,.06],[0,0,1,.42],[.1,0,-1,.36],[.7,0,.72,.37]]},Sn=(r,t,e)=>{let i=Math.sin(r*127.1+t*311.7+e*74.7)*43758.5453;return i-Math.floor(i)},Zu=(r,t,e)=>{let i=Math.floor(r),n=Math.floor(t),s=Math.floor(e),a=r-i,o=t-n,l=e-s,c=x=>x*x*(3-2*x),h=c(a),d=c(o),u=c(l),f=Tr;return f(f(f(Sn(i,n,s),Sn(i+1,n,s),h),f(Sn(i,n+1,s),Sn(i+1,n+1,s),h),d),f(f(Sn(i,n,s+1),Sn(i+1,n,s+1),h),f(Sn(i,n+1,s+1),Sn(i+1,n+1,s+1),h),d),u)};function Jg(r,t,e){let i=Zg[r].map(([_,g,p,S])=>{let w=Math.hypot(_,g,p);return[_/w,g/w,p/w,S]}),n=r==="plank"||r==="tile",s=r==="plank"?[1.1,.16,.2]:r==="tile"?[.4,.12,.4]:[1,1,1],a=n?26:13,o=r==="plank"?.008:r==="tile"?.006:.026,l=(_,g,p)=>{_*=s[0],g*=s[1],p*=s[2];let S=Math.hypot(_,g,p);_/=S,g/=S,p/=S;let w=0,b=0,A=0;for(let[D,V,W,K]of i){let B=(_*D+g*V+p*W)/K;B<=0||(w+=B**a,B>b?(A=b,b=B):B>A&&(A=B))}let M=w**(-1/a),m=Math.max(0,1-(b-A)/b/.14),T=_*M,I=g*M,R=p*M,N=Zu(T*5+t,I*5,R*5)-.5+(Zu(T*13,I*13+t,R*13)-.5)*.5,H=1-o*(m*2.2*(1-N)-N*1.6)/Math.max(.1,M);return T*=H,I*=H,R*=H,r==="tile"&&(I-=R*0+T*T*.75-.04),[T,I,R,m]},c=new ir(1,e),h=c.attributes.position,d=c.attributes.normal,u=new Float32Array(h.count),f=[],x=[];for(let _=0;_<h.count;_++){let g=h.getX(_),p=h.getY(_),S=h.getZ(_),w=Math.hypot(g,p,S),b=[g/w,p/w,S/w],A=Math.abs(b[1])<.9?[b[2],0,-b[0]]:[0,-b[2],b[1]],M=Math.hypot(...A),m=A.map(B=>B/M),T=[b[1]*m[2]-b[2]*m[1],b[2]*m[0]-b[0]*m[2],b[0]*m[1]-b[1]*m[0]],I=.035,R=l(...b),N=l(b[0]+m[0]*I,b[1]+m[1]*I,b[2]+m[2]*I),H=l(b[0]-m[0]*I,b[1]-m[1]*I,b[2]-m[2]*I),D=l(b[0]+T[0]*I,b[1]+T[1]*I,b[2]+T[2]*I),V=l(b[0]-T[0]*I,b[1]-T[1]*I,b[2]-T[2]*I);for(let B=0;B<3;B++)f[B]=N[B]-H[B],x[B]=D[B]-V[B];let W=[f[1]*x[2]-f[2]*x[1],f[2]*x[0]-f[0]*x[2],f[0]*x[1]-f[1]*x[0]],K=Math.hypot(...W)*(W[0]*R[0]+W[1]*R[1]+W[2]*R[2]<0?-1:1);h.setXYZ(_,R[0],R[1],R[2]),d.setXYZ(_,W[0]/K,W[1]/K,W[2]/K),u[_]=R[3]}return c.setAttribute("aE",new le(u,1)),c.deleteAttribute("uv"),c}var Kg=`varying vec3 vO; varying float vE; float rh(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); } float rn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(rh(i),rh(i+vec3(1,0,0)),f.x),mix(rh(i+vec3(0,1,0)),rh(i+vec3(1,1,0)),f.x),f.y),mix(mix(rh(i+vec3(0,0,1)),rh(i+vec3(1,0,1)),f.x),mix(rh(i+vec3(0,1,1)),rh(i+1.),f.x),f.y),f.z); }
`,$g={stone:`float n1=rn(vO*3.2+vS), n2=rn(vO*8.+4.), n3=rn(vO*20.); float ck=1.-smoothstep(.0,.05,abs(rn(vO*2.4+vS+9.)-.5)); float hgt=n2*.022+n3*.006-ck*.02; float ew=smoothstep(.35,.95,vE+(n2-.5)*.5);
 vec3 dc=diffuseColor.rgb*(.74+.36*n1+.16*(n3-.5)); dc=mix(dc,dc*vec3(1.06,.98,.86),n2); dc=mix(dc,dc*1.32+.015,ew*.8); dc*=1.-.38*ck*(1.-ew);`,wood:`float w=rn(vec3(vO.x*1.6,vO.y*9.,vO.z*9.)+3.); float gr=rn(vec3(vO.x*2.2,vO.y*40.,vO.z*46.+w*7.)); float n2=rn(vec3(vO.x*7.,vO.yz*70.)); float ew=smoothstep(.45,1.,vE+(n2-.5)*.6), en=smoothstep(.80,.95,abs(vO.x)); float hgt=gr*.020+n2*.008;
 vec3 dc=diffuseColor.rgb*(.55+.75*gr+.25*(n2-.5)); dc=mix(dc,dc*1.6+vec3(.05,.035,.015),max(ew*.5,en*.8)); dc*=1.-.35*smoothstep(.62,.8,w);`,tile:"float n1=rn(vO*4.+vS), n2=rn(vO*17.), n3=rn(vO*46.); float ew=smoothstep(.35,.95,vE+(n2-.5)*.8); float hgt=n2*.014+n3*.008; vec3 dc=diffuseColor.rgb*(.62+.55*n1+.2*(n3-.5)); dc=mix(dc,vec3(.36,.20,.13)*(.7+.6*n2),ew*.85); dc*=1.-.3*smoothstep(.55,.8,rn(vO*7.+5.));"};function Qg(r){let t=new tn({roughness:r==="tile"?.55:.93,metalness:0});return t.onBeforeCompile=e=>{e.vertexShader=`attribute float aE; varying vec3 vO; varying float vE,vS;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vO=position; vE=aE; vS=fract(instanceColor.r*431.)*40.;`),e.fragmentShader=`varying float vS;
`+Kg+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+$g[r]+" diffuseColor.rgb=dc;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 { vec3 px=dFdx(-vViewPosition), py=dFdy(-vViewPosition), r1=cross(py,normal), r2=cross(normal,px); float dt=dot(px,r1); vec2 dh=clamp(vec2(dFdx(hgt),dFdy(hgt)),-.02,.02)*1.4; normal=normalize(abs(dt)*normal-sign(dt)*(dh.x*r1+dh.y*r2)); }`)},t.customProgramCacheKey=()=>"rub"+r,t}var jg=new Ht,tx=new ye,ex=new Ke,ix=new U,nx=new U,ko=class{constructor(t=90,e=1){let i=[["block","stone"],["shard","stone"],["lump","stone"],["plank","wood"],["tile","tile"]],n={};this.sets=i.map(([s,a],o)=>{let l=new dn(Jg(s,o*3.7+1,e?4:2),n[a]||(n[a]=Qg(a)),Math.ceil(t/4));return l.instanceColor=new $i(new Float32Array(l.count*3),3),l.castShadow=!0,l.frustumCulled=!1,l.visible=!1,{m:l,L:[],cap:l.count,k:[.42,.34,.6,.22,.2][o]}}),this.groups=this.sets.map(s=>s.m),this.live=0}add(t,e){let i=this.sets[t==="plank"?3:t==="tile"?4:t%3];i.L.length>=i.cap&&i.L.shift();let n=.8+Mn()*.4;Es.set(e.c||"#8a8272"),i.L.push({t:0,life:2.6+Mn()*1.4,rx:Mn()*6,ry:Mn()*6,rz:Mn()*6,wx:(Mn()-.5)*16,wy:(Mn()-.5)*16,wz:(Mn()-.5)*16,s:.2,...e,C:[Es.r*n,Es.g*n,Es.b*n]})}update(t){for(let e of this.sets){let i=0,n=e.L;for(let s=0;s<n.length;s++){let a=n[s];if(a.t+=t,a.t>a.life)continue;a.vy-=15*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t;let o=a.s*e.k;a.y<o&&a.vy<0&&(a.y=o,a.vy*=-.34,a.vx*=.55,a.vz*=.55,a.wx*=.45,a.wy*=.45,a.wz*=.45,Math.abs(a.vy)<.5&&(a.vy=0)),a.rx+=a.wx*t,a.ry+=a.wy*t,a.rz+=a.wz*t;let l=a.t>a.life-.5?(a.life-a.t)/.5:1;e.m.setMatrixAt(i,jg.compose(ix.set(a.x,a.y-(1-l)*.1,a.z),tx.setFromEuler(ex.set(a.rx,a.ry,a.rz)),nx.setScalar(a.s*l))),e.m.instanceColor.array.set(a.C,i*3),n[i++]=a}n.length=i,e.m.count=i,e.m.visible=i>0,i&&(e.m.instanceMatrix.needsUpdate=e.m.instanceColor.needsUpdate=!0)}}},Ho=class{constructor(){let e=[],i=[];for(let s=0;s<=14;s++)for(let a=0;a<=28;a++){let o=s/14,l=a/28*6.2832;e.push(Math.cos(l)*o,0,Math.sin(l)*o)}for(let s=0;s<14;s++)for(let a=0;a<28;a++){let o=s*29+a;i.push(o,o+29,o+1,o+1,o+29,o+30)}let n=new Ee;n.setAttribute("position",new le(new Float32Array(e),3)),n.setIndex(i),this.u={uK:{value:0},uA:{value:1},uT:{value:0},uC:{value:new It("#d9c08a")}},this.m=new ce(n,new Oe({uniforms:this.u,side:Xe,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:"uniform float uK,uT; varying vec2 vP; varying float vH; void main(){ vP=position.xz; float r=length(position.xz); vec3 p=position; float open=smoothstep(0.,.55,uK); p.xz*=.25+.75*open; float drop=smoothstep(.45,1.,uK); float belly=(1.-r*r)*.34*(1.-drop)+sin(position.x*9.+uT*14.)*.05*(1.-drop); float lie=.10+.13*max(0.,sin(position.x*7.3+1.)*sin(position.z*8.1))*(1.-r*.4); p.y=mix(belly+.02*r,lie,drop); vH=p.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"uniform float uA; uniform vec3 uC; varying vec2 vP; varying float vH; void main(){ vec2 q=mat2(.7071,.7071,-.7071,.7071)*vP*6.5; vec2 f=abs(fract(q)-.5); float d=min(f.x,f.y), kn=length(f); float w=.075; float r=length(vP); float mesh=max(smoothstep(w,w*.55,d),smoothstep(.17,.12,kn))*step(r,.95); float an=atan(vP.y,vP.x), rd=abs(r-.945), hem=smoothstep(.042,.030,rd); float k=2.5465, wd=length(vec2((fract(an*k)-.5)/k,r-.945)), lead=smoothstep(.062,.050,wd); float rope=max(max(mesh,hem),lead); if(r>1.||rope<.05) discard; float tw=.78+.22*sin((q.x+q.y)*42.); float sh=.70+.5*(1.-min(d/w,1.)*.8); vec3 c=pow(uC,vec3(.4545)); vec3 col=c*tw*sh; col=mix(col,c*vec3(.86,.78,.66)*(.72+.2*sin(an*110.+(r-.945)*70.)+.3*(1.-rd/.042)),hem); vec2 l=vec2((fract(an*k)-.5)/k,r-.945)/.056; col=mix(col,vec3(.36,.35,.36)*(.65+.75*smoothstep(1.1,0.,length(l-vec2(-.3,-.35)))),lead); gl_FragColor=vec4(col,rope*uA); }"})),this.m.frustumCulled=!1,this.m.renderOrder=18}};var Ju={rootwater:{name:"Rootwater",stone:"#a09c94",pall:["#a79c88","#d0c6b2"],sun:[-.62,.72,.3],sunC:"#ffdcaa",sunK:3.7,env:[[.42,.56,.62],[.74,.8,.66],[.2,.24,.12]],envK:1.05,rim:[.34,.36,.3],water:{deep:[1.15,.42,.5],scat:[.02,.085,.07],sky:[.42,.62,.62],sun:[1,.92,.7]},dust:"#a89a6c",bits:["#5f7a35","#7d9440","#8a7a4a"],air:"leaf",airC:["#7f9a45","#a8a24e","#5d7d3a"],mist:"#b9c7b0"},larchfall:{name:"Larchfall",stone:"#9d9890",pall:["#a5988c","#d2c4b6"],sun:[-.55,.62,.36],sunC:"#ffc27a",sunK:3.3,env:[[.52,.56,.72],[.98,.78,.56],[.26,.18,.11]],envK:.7,rim:[.44,.32,.2],water:{deep:[.95,.42,.34],scat:[.022,.07,.085],sky:[.66,.58,.52],sun:[1,.78,.5]},dust:"#b8935f",bits:["#c4762c","#d39a34","#8b5a2c"],air:"leaf",airC:["#d9882f","#e2ad3c","#b5541f"],mist:"#dcc3a0"},lanternrow:{name:"Lantern Row",stone:"#948c86",pall:["#8c909a","#c6cad2"],sun:[-.42,.8,-.3],sunC:"#dfe8fb",sunK:4,env:[[.34,.42,.6],[.92,.76,.62],[.34,.26,.2]],envK:1.6,rim:[.46,.58,.82],water:{deep:[.9,.55,.42],scat:[.01,.03,.06],sky:[.34,.42,.66],sun:[.75,.85,1]},dust:"#8f8a86",bits:["#7d7872","#5e5a58","#94826a"],air:"snow",airC:["#dfe8f5","#c8d6ea","#ffffff"],mist:"#7484a6"}};var As="#2b78f0",Vo="#e2412e";var Ae=(r,t,e)=>r+(t-r)*e,ke=(r,t,e)=>r<t?t:r>e?e:r,Mt=Math.random,k=(r,t)=>r+(t-r)*Mt(),se=Math.PI,Go=new ye().setFromAxisAngle(new U(1,0,0),-14*se/180),Vi=new Ke(0,0,0,"YXZ"),Ar=new ye,$u=new ye,sx={king:"henry",left:"xbow",right:"lancer"},Qu={king:3.02,left:2.62,right:2.62},Tc={king:[0,.35],left:[0,0],right:[0,0]},rx=["bolt","spear","nut","hatchet","cog","fan","log","leash"],ax={bolt:1.7,spear:1.35,nut:2,hatchet:1.6,cog:1.5,fan:1.5,log:1.5},ox={moss:2.05,monkeys:2.4,swifts:1.8,fox:2.6,hounds:2.4,parrot:2.7,croc:2,goat:3.5,snapper:2.75,tortoise:2.3,trapper:3.4,masked:3,fans:3.1,shields:3.3,kennel:3.3,sergeant:3.65,watch:4.2,cog:2.8,furnace:2.9},lx={moss:1.2,monkeys:1.3,swifts:.7,fox:1.4,hounds:1.35,parrot:1.2,croc:.8,goat:1.9,snapper:2.1,tortoise:1.3,watch:3.6,cog:1.9,furnace:2.2,henry:2.3,xbow:1.7,lancer:1.7},Wo=new It,Ac=class{constructor(t,e,{arena:i="rootwater",me:n=0,quality:s=2,sfx:a=()=>{},on:o=()=>{}}={}){this.r=t,this.kit=e,this.me=n,this.sfx=a,this.on=o,this.look=Ju[i],this.q=s;let l=this.scene=new Dn,c=this.look;this.ground=new Fo(e.ground,e.water,c.water),l.add(this.ground.mesh),this.cam=new Ue(30,1,Gi,on),this.cam.position.copy(Uo),this.cam.lookAt(0,0,0),this.cam.updateMatrixWorld(!0),this.cam.updateProjectionMatrix=()=>{};let h=this.sun=new Nn(c.sunC,c.sunK),d=new U(...c.sun).normalize().multiplyScalar(30);h.position.copy(d),l.add(h,h.target);let u=h.shadow.camera;Object.assign(u,{left:-14,right:14,top:15.5,bottom:-15.5,near:8,far:52}),u.updateProjectionMatrix(),h.shadow.bias=-.0012,h.shadow.normalBias=.035,h.shadow.radius=1.6,l.environment=e.env(t,c.env),l.environmentIntensity=c.envK,ti.uRim.value.setRGB(...c.rim),ti.uRimDir.value.set(-c.sun[0]*.5,.75,-.62),ti.uWet.value=1,ti.uDeep.value.set(...c.water.deep),ti.uScat.value.set(...c.water.scat),this.fx=new Bo(e.fx,s>1?620:s?380:220),this.fx.k=[.45,.75,1][s],this.bars=new zo,this.rub=new ko(s?100:48,s),l.add(...this.fx.groups,this.bars.m,...this.rub.groups),this.fx.shapes.push((f,x,_)=>this.marks(f,x,_)),this.pool={},this.ents=new Map,this.dead=[],this.shots=new Map,this.zones=new Map,this.nets=[],this.props=[],this.lights=[],this.bitGeo=this.splitBits(),this.bitPool={},this.t=0,this.shakeK=0,this.kick=[0,0],this.view={cx:0,cy:-.3,hw:9.95,hh:22},this.zoom=1,this.zoomTo=1,this.focus=null,this.dark=1,this.darkTo=1,this.flash=0,this.zoneK=0,this.ghosts=[],this.ghostKey="",this.slow=1,this.S=null,this.air=0,this.ringK=0,this.setQuality(s)}setQuality(t){this.q=t;let e=[0,768,1024][t],i=this.sun;i.castShadow=e>0,e&&i.shadow.mapSize.x!==e&&(i.shadow.mapSize.set(e,e),i.shadow.map?.dispose(),i.shadow.map=null),this.fx.k=[.45,.75,1][t]}X(t){return this.me?9-t:t-9}Z(t){return this.me?t-16:16-t}toField(t,e){let i=this.now,n=i.cx+(t/this.w*2-1)*i.hw,s=i.cy+(1-e/this.h*2)*i.hh,[a,o]=Zo(n,s,0);return this.me?{x:9-a,y:o+16}:{x:a+9,y:16-o}}toScreen(t,e,i){let n=this.now,[s,a]=Pr(t,e,i);return[((s-n.cx)/n.hw+1)/2*this.w,(1-(a-n.cy)/n.hh)/2*this.h]}layout(t,e,i=.06,n=.21){this.w=t,this.h=e;let s=t/e,a=Math.max(9.9/s,29.2/(2*(1-i-n))),o=Math.min(11.7,a*s),l=o/s;this.view={cx:0,cy:ke(l-2*l*n-13.6,-24.6+l,24.6-l),hw:o,hh:l},this.aim()}aim(){let t=this.view,e=this.zoom,i=t.cx+this.kick[0],n=t.cy+this.kick[1];if(this.focus){let l=ke((e-1)/.5,0,1);i=Ae(i,this.focus[0],l),n=Ae(n,this.focus[1],l)}let s=t.hw/e,a=t.hh/e;i=ke(i,-11.8+s,11.8-s),n=ke(n,-En+a,En-a),this.now={cx:i,cy:n,hw:s,hh:a};let o=Gi/Gn;this.cam.projectionMatrix.makePerspective((i-s)*o,(i+s)*o,(n+a)*o,(n-a)*o,Gi,on),this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert(),this.ground.u.uView.value.set(i,n,s,a)}splitBits(){let t=this.kit.units.bits;if(!t)return{};let e=t.model.geo,i=e.attributes.position,n=e.attributes.normal,s=e.attributes.uv,a=e.index.array,o={};return rx.forEach((l,c)=>{let h=new Map,d=[],u=[],f=[],x=[];for(let g=0;g<a.length;g+=3){let p=(i.getX(a[g])+i.getX(a[g+1])+i.getX(a[g+2]))/3;if(Math.round(p/2)===c)for(let S=0;S<3;S++){let w=a[g+S],b=h.get(w);b===void 0&&(b=d.length/3,h.set(w,b),d.push(i.getX(w)-c*2,i.getY(w),i.getZ(w)),u.push(n.getX(w),n.getY(w),n.getZ(w)),f.push(s.getX(w),s.getY(w))),x.push(b)}}let _=new Ee;_.setAttribute("position",new _e(d,3)),_.setAttribute("normal",new _e(u,3)),_.setAttribute("uv",new _e(f,2)),_.setIndex(x),o[l]=_}),o}bit(t,e){let n=(this.bitPool[t]||(this.bitPool[t]=[])).pop();return n||(n=new ce(this.bitGeo[t],Sr(this.kit.units.bits.tex)),n.castShadow=!0,n.userData.k=t),n.material.userData.u.uTeam.value.set(e?As:Vo),n.scale.setScalar(ax[t]||1.4),n.visible=!0,this.scene.add(n),n}unbit(t){this.scene.remove(t),this.bitPool[t.userData.k].push(t)}take(t,e){let n=(this.pool[t]||(this.pool[t]=[])).pop();if(!n){let a=this.kit.units[t];if(!a)return null;let o=Sr(a.tex),l=No(a.model,o);n={u:l,mat:o,act:new Ts(t,l),un:o.userData.u}}n.act.reset();for(let a of n.u.bones)a.scale.setScalar(1),a.position.copy(a.userData.rest);let s=n.un;s.uTeam.value.set(e?As:Vo),s.uFlash.value=0,s.uDis.value=0,s.uGhost.value=0,s.uTint.value.set(1,1,1,0),s.uSun.value=1,s.uGlow.value=1,n.mat.transparent=!1,n.mat.depthWrite=!0,n.u.mesh.castShadow=!0,n.u.mesh.visible=!0,n.u.mesh.renderOrder=0;for(let a of["charge","flat","shell","hill","swim","ground","heat","aim","build","shut","shutT","back"])n.act[a]=a==="heat"||a==="aim"?0:void 0;return this.scene.add(n.u.mesh),n}give(t,e){this.scene.remove(e.u.mesh),(this.pool[t]||(this.pool[t]=[])).push(e)}warm(t){for(let e of t)if(this.kit.units[e]){let i=this.take(e,!0);this.give(e,i)}}sync(t){this.S=t;let e=new Set;for(let s of t.es){let a=this.ents.get(s.id);a||(a=this.enter(s,t)),e.add(s.id),a.px=a.cx,a.py=a.cy,a.cx=this.X(s.x),a.cy=this.Z(s.y),a.e={hp:s.hp,max:s.max,dep:s.dep,hold:s.hold,hidden:s.hidden&&!s.rev,under:s.under,flat:s.flat,shell:s.shell,hill:s.hill,shield:s.shield,smax:s.smax,ground:s.ground,run:s.run,slow:s.slow,life:s.life,lmax:s.lmax,haste:s.haste,awake:s.awake,target:s.target,y:s.y,x:s.x,r:s.r,t:s.t,swing:s.swing},a.fx=this.me?-s.fx:s.fx,a.fz=this.me?s.fy:-s.fy}for(let[s,a]of this.ents)!e.has(s)&&!a.gone&&(a.gone=1);let i=new Set;for(let s of t.ps){i.add(s.id);let a=this.shots.get(s.id),o=this.X(s.x),l=this.Z(s.y);if(!a){let h=this.ents.get(s.src),d=h?h.tower?Qu[h.tower]+.9:h.card==="watch"?2.55:h.card==="cog"?1.15:(h.alt||0)+.85:1;a={m:this.bit(s.k,s.team===this.me),k:s.k,x:o,z:l,px:o,pz:l,h0:d,d0:0,u:0,pu:0,t:0,sp:0,n:0},h?.muz&&(a.px=a.x=h.muz[0],a.pz=a.z=h.muz[1]),this.shots.set(s.id,a),a.px=h?h.x:o,a.pz=h?h.z:l}a.px=a.x,a.pz=a.z,a.x=o,a.z=l;let c=this.ents.get(s.target);if(s.k==="fan")a.pu=a.u,a.u=s.t/s.T;else{let h=this.X(s.tx),d=this.Z(s.ty),u=Math.hypot(h-o,d-l);(!a.d0||s.n!==a.n)&&(a.d0=u+.4,a.n=s.n,s.n&&(a.h0=.5),a.u=0),a.pu=a.u,a.u=ke(1-u/a.d0,0,1),a.h1=c?c.tower?c.tower==="king"?2.2:1.7:(c.alt||0)+(c.tall||1)*.45:.3}}for(let[s,a]of this.shots)i.has(s)||(this.unbit(a.m),this.shots.delete(s));let n=new Set;for(let s of t.zs){if(!["boulder","trap","net","storm","shark"].includes(s.k))continue;n.add(s.id);let a=this.zones.get(s.id);a||this.zones.set(s.id,a=this.zoneIn(s)),a.px=a.x,a.pz=a.z,a.x=this.X(s.x),a.z=this.Z(s.y),a.t=s.t,a.vx=this.me?-s.vx:s.vx,a.cd=s.cd}for(let[s,a]of this.zones)n.has(s)||(this.zones.delete(s),this.zoneOut(a));for(let s of t.ev){let a=this["e_"+s.t];a&&a.call(this,s,t)}}enter(t,e){let i=this.X(t.x),n=this.Z(t.y),s=t.team===this.me,a=t.kind==="tower"?t.card:null,o=a?sx[a]:t.card,l=this.take(o,s),c={id:t.id,card:o,team:t.team,mine:s,tower:a,building:t.kind==="building",o:l,act:l.act,un:l.un,mesh:l.u.mesh,x:i,z:n,px:i,py:n,cx:i,cy:n,yaw:s?se:0,w:0,alt:0,base:0,born:this.t,fl:0,dis:0,seenHp:t.hp/t.max,ghostHp:t.hp/t.max,tall:lx[o]||1.95,bar:ox[o]||2.4,fly:wr[o]||0,air:wr[o]?1:0,idx:a?(s?0:3)+["king","left","right"].indexOf(a):-1,alpha:1,r:t.r};return a?(c.base=Qu[a],c.x+=Tc[a][0]):t.dep>0&&!c.building&&o!=="snapper"&&(c.drop=o==="swifts"?-1:0),c.building&&(l.act.build=0),o==="snapper"&&(c.rise=0,l.act.hill=1,l.act.shellK=1),c.sun=this.ground.sunAt(i,n),this.ents.set(t.id,c),c}zoneIn(t){let e=this.X(t.x),i=this.Z(t.y),n=t.team===this.me,s={id:t.id,k:t.k,team:t.team,mine:n,x:e,z:i,px:e,pz:i,t:0,r:t.r,echo:t.echo,roll:0};if((t.k==="boulder"||t.k==="shark")&&(s.o=this.take(t.k,n)),t.k==="trap"&&n&&(s.o=this.take("trap",n),s.o.act.update(.01)),t.k==="net"){let a=this.nets.find(o=>!o.on)||(this.nets.push({n:new Ho}),this.nets[this.nets.length-1]);a.on=s,a.t=0,a.hold=0,a.n.m.position.set(e,0,i),a.n.m.scale.setScalar(t.r),a.n.u.uK.value=0,a.n.u.uA.value=1,a.n.u.uC.value.set(n?"#d8c08e":"#d8a58e"),this.scene.add(a.n.m),s.net=a}if(t.k==="storm"){this.darkTo=.62;for(let a=0;a<9;a++){let o=Mt()*6.28,l=Math.sqrt(Mt())*t.r*.9;this.fx.add({x:e+Math.cos(o)*l,z:i+Math.sin(o)*l*.7,y:5.4+Mt()*1,s0:2.2,s1:3.6,life:1.9,c:16+(a&3),a:.62,in:.18,out:.6,c0:"#3d4558",c1:"#59627a",vr:k(-.3,.3),rot:Mt()*6,vx:k(-.2,.2)})}}return s}zoneOut(t){t.o&&t.k!=="trap"&&this.give(t.k,t.o),t.o&&t.k==="trap"&&!t.kept&&this.give("trap",t.o),t.k==="storm"&&(this.darkTo=1)}frame(t,e){this.t+=t,ti.uTime.value=this.t;let i=this.ground,n=i.u;n.uT.value=this.t,this.kit.wind!==0&&(n.uWind.value=1+.6*Math.sin(this.t*.31)*Math.sin(this.t*.17+1)),this.dark+=(this.darkTo-this.dark)*Math.min(1,t*5),n.uDark.value=this.dark,this.flash=Math.max(0,this.flash-t*6),n.uFlash.value=Math.min(.6,this.flash),this.sun.intensity=this.look.sunK*(.35+.65*this.dark)*(1+this.flash),this.scene.environmentIntensity=this.look.envK*(.6+.4*this.dark)*(1+this.flash);for(let l of this.ents.values())this.unit(l,t,e);for(let l of this.shots.values())this.shot(l,t,e);for(let l of this.zones.values())this.zone(l,t,e);for(let l of this.nets)l.on&&this.net(l,t);this.loose(t),this.shakeK=Math.max(0,this.shakeK-t*(1.2+this.shakeK*3.2));let s=this.shakeK*this.shakeK*.55;this.kick[0]=Math.sin(this.t*71)*s,this.kick[1]=Math.sin(this.t*83+1)*s,this.zoom+=(this.zoomTo-this.zoom)*Math.min(1,t*3.2),this.aim(),this.zoneK+=((this.placing?1:0)-this.zoneK)*Math.min(1,t*12),n.uZone.value=this.zoneK<.01||this.anywhere?0:this.zoneK*(.86+.14*Math.sin(this.t*4)),this.ringK+=((this.rng?1:0)-this.ringK)*Math.min(1,t*14),this.rng&&(n.uRing.value.set(this.rng.x,this.rng.z,this.rng.r,0),Wo.set(this.rng.c),n.uZC.value.set(Wo.r,Wo.g,Wo.b)),n.uRing.value.w=this.ringK<.02?0:this.ringK;let a=0;this.lights=this.lights.filter(l=>(l.t+=t)<l.life);for(let l of this.lights.sort((c,h)=>h.k*(1-h.t/h.life)-c.k*(1-c.t/c.life))){if(a>3)break;let c=(1-l.t/l.life)*l.k*(l.fl?.8+.2*Math.sin(this.t*37+l.x):1);n.uL.value[a].set(l.x,l.y,l.z,l.r),n.uLC.value[a++].set(l.c[0]*c,l.c[1]*c,l.c[2]*c)}for(;a<4;a++)n.uL.value[a].w=0;this.weather(t),this.fx.update(t),this.rub.update(t),this.fx.draw(),this.fx.flush(),this.bars.flush();let o=this.sun.shadow;this.sun.castShadow&&o.map?(n.tS.value=o.map.depthTexture,n.uShM.value.copy(o.matrix),n.uShOn.value=1):n.uShOn.value=0,this.r.render(this.scene,this.cam)}light(t,e,i,n,s,a,o,l){this.lights.push({x:t,y:e,z:i,r:n,c:Oo(s),k:a,life:o,t:0,fl:l})}shake(t){this.shakeK=Math.min(1.15,Math.max(this.shakeK,t))}weather(t){let e=this.look,i=this.fx;if((this.air-=t)<0){this.air=[.9,.5,.34][this.q];let s=k(-17,15);if(e.air==="leaf")i.add({x:k(-14,4),z:s,y:k(4,6.5),vx:k(1.1,2.2),vy:-k(.45,.9),vz:k(-.2,.5),wob:1.3,vr:k(-3,3),rot:Mt()*6,s0:.26,s1:.26,life:7,c:26+(Mt()*2|0),c0:e.airC[Mt()*3|0],a:.95,stick:1,out:.85,grow:0});else for(let a=0;a<3;a++)i.add({x:k(-12,12),z:k(-17,17),y:7,vx:k(-.5,.3),vy:-k(1.1,1.7),wob:.7,s0:.09,s1:.09,life:5.5,c:55,c0:e.airC[Mt()*3|0],a:.75,grow:0,out:.9})}(this.mst=(this.mst||0)-t)<0&&(this.mst=1.5,i.add({x:k(-12,10),z:k(-21,-17.5),y:.6,vx:k(.15,.4),s0:4,s1:6,life:8,c:16+(Mt()*4|0),a:.1,c0:e.mist,in:.35,out:.55,vr:.03,rot:Mt()*6}));let n=this.ground.meta.fall;if(n&&(this.fl=(this.fl||0)-t)<0){this.fl=[.26,.16,.11][this.q];let s=n[0]+k(-1,1)*n[3],a=n[2]+k(0,.5);i.add({x:s,z:a,y:n[1]+.1,vx:k(-.25,.35),vy:k(.35,.8),s0:.55,s1:k(1.3,2.1),life:k(1.2,1.9),c:16+(Mt()*4|0),a:.5,c0:"#eef6f4",in:.2,out:.5,vr:k(-.4,.4),rot:Mt()*6,bias:.006}),i.add({x:s,z:a,y:n[1],vx:k(-.7,.7),vy:k(1.2,2.4),g:7,s0:.12,s1:.06,life:.5,c:30,c0:"#eef8f6",a:.8,grow:0,bias:.006})}}dustC(){return this.look.dust}height(t,e){if(Math.abs(e)>1.75||Math.abs(Math.abs(t)-5.5)>1.5)return 0;let i=1-Math.abs(e)/1.75;return t<0?.16*Math.min(1,i*3):.12+.12*Math.sin(Math.min(1,i*1.4)*se/2)}unit(t,e,i){let n=t.e,s=t.act,a=t.mesh,o=t.un;if(!n)return;let l=t.x,c=t.z,h=Ae(t.px,t.cx,i),d=Ae(t.py,t.cy,i);t.gone&&(h=t.cx,d=t.cy),t.tower&&(h+=Tc[t.tower][0],d+=Tc[t.tower][1]*(t.mine?-1:1)),t.x=h,t.z=d;let u=e>0?Math.hypot(h-l,d-c)/e:0;(this.t-t.born<.1||t.gone||t.tower||t.building||u>14)&&(u=0),t.sp=Ae(t.sp||0,u,Math.min(1,e*14)),(n.dep||n.hold||n.flat||n.shell||n.under)&&(t.sp=0);let f=t.building?t.mine?se:0:t.fx||t.fz?Math.atan2(t.fx,t.fz):t.mine?se:0;if(t.tower){let M=this.ents.get(n.target);M&&!M.gone&&n.awake&&s.atk<1.6&&this.t-t.born>.5?f=Math.atan2(M.x-h,M.z-d):f=t.mine?se:0}let x=((f-t.yaw+se)%(2*se)+2*se)%(2*se)-se,_=t.gone?0:ke(x*13,-13,13);if(t.w+=(_-t.w)*Math.min(1,e*16),Math.abs(x)<.01&&Math.abs(t.w)<.05&&(t.w=0),t.yaw+=t.w*e,t.building&&n.target){let M=this.ents.get(n.target);if(M&&!M.gone){let T=Math.atan2(M.x-h,M.z-d)-t.yaw;T=((T+se)%(2*se)+2*se)%(2*se)-se,t.aimTo=T}let m=(((t.aimTo||0)-s.aim+se)%(2*se)+2*se)%(2*se)-se;s.aim+=m*Math.min(1,e*9)}s.charge=n.run?1:0,s.flat=n.flat>6?1:0,s.shell=n.shell?1:0,s.hill=n.hill?1:0;let g=!t.fly&&!t.tower&&qc(n.y)&&!Lr(n.x);if(s.swim=g&&t.card==="croc",s.ground=n.ground?1:0,t.card==="furnace"){let M=ke((n.lmax-n.life)/260,0,1);s.heat=M,o.uGlow.value=.5+1.8*M+Math.sin(this.t*13)*.2*M}t.building&&s.build!==void 0&&s.build<1&&(s.build=Math.min(1,s.build+e/.85)),s.update(e,t.sp,t.w);let p=t.base||this.height(h,d);if(t.fly){let M=n.ground?.12:t.fly;t.alt=Ae(t.alt||(t.drop===-1?0:t.fly),M,Math.min(1,e*(n.ground?11:5))),p=t.alt*(t.gone?s.air:1)}if(t.drop!==void 0)if(t.dt=(t.dt||0)+e,t.drop===-1){let M=ke(t.dt/.5,0,1);p=-.4+(t.alt+.4)*M*(2-M),M>=1&&(t.drop=void 0)}else{let M=ke(t.dt/.24,0,1);p+=(1-M*M)*5.2,M>=1&&(t.drop=void 0,t.fly||(s.land(),this.thump(h,d,t.r)))}if(t.rise!==void 0&&t.rise<1&&(t.rise=Math.min(1,t.rise+e/.7),p-=(1-t.rise)**2*1.5,Mt()<e*30*this.fx.k&&this.dust(h+k(-1,1),d+k(-.7,.9),1,.8)),(t.card==="croc"||g)&&(t.wade=Ae(t.wade||0,g&&t.card!=="goat"?1:0,Math.min(1,e*8))),t.wade&&(p-=(t.card==="croc"?.8:.5)*t.wade),t.card==="goat"&&!t.gone){let M=n.y;M>14.4&&M<17.6&&!Lr(n.x)&&(p+=Math.max(0,1-((M-16)/1.6)**2)*1.25)}if(n.under?(t.sink=Math.min(1,(t.sink||0)+e*3),p=Ae(p,-1.7,t.sink),Mt()<e*26&&this.fx.add({x:h+k(-.5,.5),z:d+k(-.4,.4),y:Ie+.02,s0:.1,s1:.26,vy:.25,life:.6,c:47,a:.8}),Mt()<e*7&&this.ripple(h,d,1.5)):t.sink&&(t.sink=Math.max(0,t.sink-e*5),p=Ae(p,-1.7,t.sink)),t.knock){t.knock.t+=e;let M=t.knock.t/.32;M>=1?t.knock=null:p+=Math.sin(M*se)*t.knock.h}g&&!t.fly&&t.sp>.3&&t.card!=="goat"&&Mt()<e*11&&this.ripple(h-t.fx*.4,d-t.fz*.4,1.2);let S=a.userData.tilt;Vi.set(S[0],t.yaw+S[1],S[2]),Ar.setFromEuler(Vi),t.gone?(t.lean=Math.max(0,(t.lean??1)-e*4),$u.identity().slerp(Go,t.lean),a.quaternion.copy($u).multiply(Ar)):a.quaternion.copy(Go).multiply(Ar),a.position.set(h,p,d),t.y=p,t.sun=Ae(t.sun,t.tower?1:this.ground.sunAt(h,d),Math.min(1,e*8)),o.uSun.value=t.sun,t.fl=Math.max(0,t.fl-e*7.5),o.uFlash.value=t.fl*.27,n.hold&&!t.gone?o.uTint.value.set(.8,.78,.72,.09):t.card==="furnace"&&!t.gone?this.stoke(t,o,h,d,e):o.uTint.value.w=0;let w=0,b=!0;n.hidden&&!t.gone&&(t.mine?w=.62:b=!1),n.under&&t.sink>.95&&(b=!1);let A=w>0?w:0;if(A>0!=o.uGhost.value>0&&(t.o.mat.transparent=A>0,t.o.mat.needsUpdate=!0),o.uGhost.value=A,a.visible=b,a.castShadow=b&&!w&&!t.dis,t.gone){t.goneT=(t.goneT||0)+e;let M=t.building?.18:t.tower?.6:.62,m=(t.goneT-M)/.55;if(m>0&&(o.uDis.value=Math.min(1,m),t.dis=1,t.building&&(a.position.y-=m*.4),Mt()<e*26*this.fx.k&&this.fx.add({x:h+k(-.4,.4),z:d+k(-.3,.3),y:p+Mt()*.6,vy:k(.6,1.5),s0:.12,s1:.03,life:.6,c:55,c0:t.mine?"#7fb4ff":"#ff9a80",add:1})),t.goneT>M+.58){this.give(t.card,t.o),this.ents.delete(t.id);return}}this.life(t,n,h,p,d,b,e)}stoke(t,e,i,n,s){let a=ke((t.e.t||0)/260,0,1),o=ke(((t.e.t||0)-480)/80,0,1),l=.5+.5*Math.sin(this.t*(5+16*o)),c=this.fx;t.act.heat=a,e.uTint.value.set(1,.36,.08,.07*a*(.7+.3*l)+.22*o*l),Mt()<s*(3+5*a)*c.k&&c.add({x:i+k(-.08,.08),z:n-.1,y:2.15,vx:.35,vy:k(.7,1.2),drag:.5,s0:.32,s1:k(1,1.5),life:k(1,1.6),c:0,fr:8,c0:a>.6?"#5b4a40":"#8d857a",c1:"#b9b0a2",a:.5,vr:k(-.8,.8),rot:Mt()*6}),Mt()<s*(2+20*a+26*o)&&c.add({x:i+k(-.1,.1),z:n-.1,y:2.1,vx:k(-.9,1.1),vz:k(-.5,.5),vy:k(1.6,3.4),g:2.4,drag:.6,s0:.13,s1:.03,life:k(.5,1),c:55,c0:"#ffb24a",c1:"#ff5a1c",add:1,wob:1}),(t.gl=(t.gl||0)-s)<0&&(t.gl=.16,c.add({flat:1,x:i,z:n+.15,y:.05,s0:4.6,s1:5.4,life:.5,c:20,c0:"#ff7a2c",a:(.07+.2*a)*(.8+.4*l),add:.95,in:.35,out:.4}),c.add({x:i,z:n,y:2.1,s0:.7,s1:1+.5*a,life:.4,c:20,c0:"#ff9a3c",a:.3+.5*a,add:1,in:.3,out:.4,bias:.01}))}life(t,e,i,n,s,a,o){let l=Math.max(0,e.hp/e.max);if(t.seenHp+=(l-t.seenHp)*Math.min(1,o*18),l<t.ghostHp?t.ghostHp=Math.max(l,t.ghostHp-o*(t.lagT>0?0:.7)):t.ghostHp=l,t.lagT=Math.max(0,(t.lagT||0)-o),t.gone||!a)return;let c=t.mine?[.22,.56,1]:[.98,.25,.17];if(t.tower){let u=t.tower==="king";(!u||e.awake||l<1)&&this.bars.put(i,u?6.3:5.25,s+0,u?3.1:2.3,.34,t.seenHp,t.ghostHp,0,c);return}if(e.hill)return;let h=ke(.95+t.r*.75,1.05,2),d=n+t.bar;(l<.999||t.building)&&this.bars.put(i,d,s,h,.25,t.seenHp,t.ghostHp,0,c),e.smax&&e.shield>0&&this.bars.put(i,d+.34,s,h,.22,e.shield/e.smax,e.shield/e.smax,0,[.93,.68,.28])}marks(t,e,i){for(let n of this.ents.values()){if(n.tower||!n.e||!n.mesh.visible)continue;let s=n.e,a=n.gone?Math.max(0,1-(n.goneT||0)*1.4):1,o=n.building?n.r*1.25:Math.max(.42,n.r*1.25),l=ke(1-(n.y-.2)/4,.25,1);if(!n.wade&&n.y>-.3&&t.put(n.x,.03+this.height(n.x,n.z),n.z+.04,0,o*2.5*(n.fly?.7:1),o*1.9*(n.fly?.7:1),60,1,0,0,0,.42*a*l,0,0,0,9e-4),n.gone||s.hill)continue;let c=n.mine?[.25,.6,1]:[1,.28,.2];if(n.building||t.put(n.x,.04+this.height(n.x,n.z),n.z,0,o*2.35,o*2,22,1,c[0],c[1],c[2],(s.hidden?.35:.62)*(n.wade?0:1),.35,0,0,.0011),s.dep>0&&!n.fly){let h=s.dep/(n.building?20:Vn[n.card]?.dep||20);t.put(n.x,.05,n.z,0,o*(2.4+2.2*h),o*(2+1.9*h),22,1,1,.95,.75,.75,.6,0,0,.0012)}if(s.hold>3)for(let h=0;h<3;h++){let d=this.t*5+h*2.09;e.put(n.x+Math.cos(d)*.42,n.y+n.bar*.92,n.z+Math.sin(d)*.3,d,.2,.2,53,0,1,.86,.35,1,.1,.3,0,.003)}}if(this.S){for(let n of this.ents.values())if(n.card==="sergeant"&&!n.gone&&!n.e.dep){let s=(this.t*.55+n.id*.3)%1,a=n.mine?[.55,.78,1]:[1,.6,.45];t.put(n.x,.05,n.z,0,7.6*s,7.6*s,22,1,a[0],a[1],a[2],.34*(1-s),.7,0,0,9e-4)}}for(let n of this.ents.values())if(n.e?.haste>1.2&&n.card!=="hounds"&&!n.gone&&!n.tower&&!n.building&&n.card!=="sergeant"){let s=(this.t*1.5+n.id*.37)%1;e.put(n.x+(n.id%2?.3:-.3),n.y+.5+s*.9,n.z,0,.26,.26,62,0,1,.85,.35,Math.sin(s*se)*.9,.3,.2,0,.002)}if(this.drops)for(let n of this.drops)t.put(n.x,.05,n.z,this.t*.6,n.r*2.1,n.r*2.1,61,1,n.c[0],n.c[1],n.c[2],n.a,.3,0,0,.0012)}shot(t,e,i){t.t+=e;let n=t.m,s=Ae(t.px,t.x,i),a=Ae(t.pz,t.z,i),o=Ae(t.pu,t.u,i),l={bolt:.05,spear:.16,nut:.14,hatchet:.17,cog:.1,fan:0}[t.k]*(t.d0||0),c=t.k==="fan"?.85:Ae(t.h0,t.h1??.6,o)+l*4*o*(1-o),h=t.x-t.px,d=t.z-t.pz,u=Math.hypot(h,d)||.001,f=t.oy??c;t.oy=c;let x=-Math.atan2((c-f)/Math.max(e,.001),u*20);n.position.set(s,c,a),Vi.set(t.k==="bolt"||t.k==="spear"?ke(x,-1.2,1.2):0,Math.atan2(h,d),0),n.quaternion.setFromEuler(Vi),t.sp+=e;let _=this.fx;t.k==="hatchet"&&n.rotateX(t.sp*17),t.k==="nut"&&n.rotateX(t.sp*9),t.k==="cog"&&(n.rotateX(se/2-.5),n.rotateZ(t.sp*20)),t.k==="fan"&&(n.rotateX(.25),n.rotateY(t.sp*22)),n.visible=t.t>.02||t.k==="fan",(t.tr=(t.tr||0)-e)<0&&(t.tr=.022,t.k==="bolt"?_.add({x:s,y:c,z:a,s0:.16,s1:.04,life:.16,c:55,c0:"#ffe9b8",a:.55,add:.8,grow:0}):t.k==="cog"?(_.add({x:s,y:c,z:a,vx:k(-1,1),vy:k(0,1.5),vz:k(-1,1),g:6,s0:.12,s1:.03,life:.28,c:55,c0:"#ffb650",add:1,grow:0}),_.add({x:s,y:c,z:a,s0:.5,s1:.3,life:.13,c:24,rot:t.sp*20,c0:"#ffd98a",a:.4,add:.7,grow:0})):t.k==="fan"?_.add({x:s,y:c,z:a,s0:.95,s1:.8,life:.14,c:24,rot:-t.sp*22,c0:t.m.material.userData.u.uTeam.value.getStyle?"#ffe2a6":"#fff",a:.36,add:.6,grow:0}):t.k==="hatchet"?_.add({x:s,y:c,z:a,s0:.62,s1:.5,life:.1,c:25,rot:-t.sp*17,c0:"#e8eef5",a:.35,add:.6,grow:0}):t.k==="spear"&&_.add({x:s,y:c,z:a,s0:.14,s1:.05,life:.18,c:55,c0:"#dfe8f2",a:.35,add:.6,grow:0}))}zone(t,e,i){let n=Ae(t.px,t.x,i),s=Ae(t.pz,t.z,i),a=this.fx;if(t.k==="boulder"&&t.o){let o=t.o.u.mesh,l=(t.t+i)/12,c=t.echo?.8:1.12;t.o.act.update(e),o.scale.setScalar(c);let h=l<1?7.5*(1-l*l):Math.abs(Math.sin((t.t+i-12)*.5))*.22*Math.max(0,1-(t.t-12)/14);l>=1&&(t.roll+=e*7.2/c*(t.mine?-1:1)),Ar.setFromEuler(Vi.set(t.roll,0,0)),o.quaternion.copy(Ar),o.rotateY(t.id);let[,d]=[0,1*c];o.position.set(n,h+d,s);let u=t.o.u.root;u.position.y=-1,t.o.un.uSun.value=this.ground.sunAt(n,s),l>=1&&(t.dt=(t.dt||0)-e)<0&&(t.dt=.035,this.dust(n+k(-.9,.9),s-(t.mine?-.7:.7),1,1),this.rub.add(Mt()*3|0,{x:n+k(-.9,.9),y:.1,z:s,vx:k(-1.6,1.6),vy:k(1.5,3.4),vz:k(-1,1),s:k(.1,.22),life:1,c:"#7d7568"}),a.add({flat:1,x:n+k(-.35,.35),z:s,y:.02,s0:1.3,s1:1.3,asp:.7,life:3.2,c:46,a:.35,c0:"#5a4a30",out:.6,rot:Mt()*6}),this.shake(.13))}else if(t.k==="shark"&&t.o){let o=t.o,l=o.u.mesh,c=o.act;c.update(e,2);let h=t.vx>0?se/2:-se/2;t.yaw=t.yaw??h;let d=h-t.yaw;t.yaw+=ke(d*4,-5,5)*e,t.up=Ae(t.up||0,t.t>14?1:0,Math.min(1,e*3));let u=c.act.bite?1:0;t.jump=Ae(t.jump||0,u,Math.min(1,e*14)),l.quaternion.setFromEuler(Vi.set(0,t.yaw,0)),!t.jump||t.jump<.3?l.quaternion.copy(l.quaternion):l.quaternion.premultiply(Go),l.position.set(n,Ie-1.42+.44*t.up+t.jump*1.15,s),t.t>12&&Mt()<e*16&&(this.ripple(n-t.vx*.1,s,1.3),a.add({x:n-t.vx*k(.2,.6),z:s+k(-.1,.1),y:Ie+.05,vx:-t.vx*.6,vy:k(.4,1),g:4,s0:.12,s1:.2,life:.35,c:30,c0:"#e8f6f6",a:.8}))}else if(t.k==="trap"&&t.o){let o=t.o.u.mesh;t.o.act.update(e),o.position.set(n,.02-Math.max(0,1-(t.t+i)/12)*.5,s),o.quaternion.setFromEuler(Vi.set(0,t.id*1.7,0)),o.scale.setScalar(t.echo?.85:1.25),t.o.un.uSun.value=this.ground.sunAt(n,s),t.o.un.uGhost.value!==.8&&(t.o.un.uGhost.value=.8,t.o.mat.transparent=!0,t.o.mat.needsUpdate=!0,o.castShadow=!1)}else t.k==="storm"&&(t.ring=(t.ring||0)+e,Mt()<e*9&&a.add({x:n+k(-1,1)*t.r*.8,z:s+k(-1,1)*t.r*.5,y:5.5,s0:2.4,s1:2.2,life:.12,c:20,c0:"#9ec0ff",a:.55,add:1}))}net(t,e){t.t+=e;let i=t.on,n=t.n.u;n.uT.value=this.t,t.hold?(n.uK.value=1,t.n.m.position.y=0,t.hold-=e,t.hold<.35&&(n.uA.value=Math.max(0,t.hold/.35)),t.hold<=0&&(t.on=null,this.scene.remove(t.n.m))):(n.uK.value=ke((i.t+1)/14,0,.99),t.n.m.position.y=Math.max(0,1-i.t/14)**.8*4.2)}loose(t){this.props=this.props.filter(e=>{e.t+=t;let i=e.f(e,t);return i||e.end(),i})}dust(t,e,i=4,n=1,s=.1){let a=this.dustC();this.fx.many(i,()=>{let o=Mt()*6.28,l=k(.4,1.5)*n;return{x:t+Math.cos(o)*.2*n,z:e+Math.sin(o)*.15*n,y:s,vx:Math.cos(o)*l,vz:Math.sin(o)*l*.7,vy:k(.25,.9),drag:2.8,s0:.35*n,s1:k(.8,1.3)*n,life:k(.45,.8),c:16+(Mt()*4|0),c0:a,a:.5,vr:k(-1,1),rot:Mt()*6}})}bits(t,e,i,n=1,s=.1){let a=this.look.bits;this.fx.many(i,()=>{let o=Mt()*6.28,l=k(.8,2.4)*n;return{x:t,z:e,y:s,vx:Math.cos(o)*l,vz:Math.sin(o)*l*.7,vy:k(2,4.2)*n,g:11,s0:k(.1,.2),s1:.1,life:k(.5,.8),c:Mt()<.5?46:32+(Mt()*3|0),c0:a[Mt()*3|0],vr:k(-12,12),stick:1,grow:0}})}thump(t,e,i){this.dust(t,e,5+i*4,.8+i*.6),this.bits(t,e,4+i*5,.7+i*.4),this.fx.add({flat:1,x:t,z:e,y:.05,s0:i,s1:i*4.4,life:.3,c:23,c0:this.dustC(),a:.5,out:.2}),i>.8&&this.shake(.3)}sparks(t,e,i,n,s="#ffd27a",a=1){this.fx.many(n,()=>{let o=Mt()*6.28,l=k(1.5,5)*a;return{x:t,y:e,z:i,vx:Math.cos(o)*l,vz:Math.sin(o)*l*.6,vy:k(.5,4.5)*a,g:13,s0:.32*a,s1:.1,asp:1.5,life:k(.14,.34),c:21,c0:s,add:1,hot:.8,along:1,grow:0}})}ring(t,e,i,n,s=.4,a=.8,o=.7,l=.06){this.fx.add({flat:1,x:t,z:e,y:l,s0:i*.3,s1:i*2.2,life:s,c:22,c0:n,a,add:o,out:.35})}ripple(t,e,i){this.fx.add({flat:1,x:t,z:e,y:Ie+.03,s0:.3*i,s1:1.5*i,life:.9,c:42,a:.55,c0:"#dff2ee",out:.25,rot:Mt()*6})}splash(t,e,i=1){let n=this.fx;for(let s=0;s<2;s++)n.add({x:t+k(-.15,.15)*i,z:e,y:Ie,s0:.5*i,s1:(1.5+s*.5)*i,life:.42+s*.1,c:31,piv:.36,a:.85,c0:"#e6f6f5",out:.4});n.many(9*i,()=>{let s=Mt()*6.28,a=k(.7,2.6)*i;return{x:t,z:e,y:Ie,vx:Math.cos(s)*a,vz:Math.sin(s)*a*.6,vy:k(2.4,5.2)*i**.5,g:13,s0:.2,s1:.1,life:.62,c:30,c0:"#e2f4f4",a:.9,grow:0}}),this.ripple(t,e,1.7*i),this.fx.add({flat:1,x:t,z:e,y:Ie+.02,s0:.6*i,s1:2.6*i,life:1.3,wait:.12,c:42,a:.5,c0:"#dff2ee",out:.2})}smoke(t,e,i,n,s,a,o,l=.8,c=.8){this.fx.many(n,()=>{let h=Mt()*6.28,d=k(.2,1.1)*s;return{x:t+Math.cos(h)*.25*s,y:e+Mt()*.3*s,z:i+Math.sin(h)*.2*s,vx:Math.cos(h)*d,vz:Math.sin(h)*d*.7,vy:k(.4,1.2)*l,drag:2.2,s0:.5*s,s1:k(1,1.7)*s,life:c*k(.7,1.2),c:0,fr:8,c0:a,c1:o,a:.9,vr:k(-1.2,1.2),rot:Mt()*6}})}fire(t,e,i,n,s,a=1.6){this.fx.many(n,()=>({x:t+k(-.3,.3)*s,y:e+k(0,.2)*s,z:i+k(-.2,.2)*s,vx:k(-.4,.4)*s,vy:k(.6,1.4)*a,vz:k(-.3,.3)*s,s0:.5*s,s1:k(.8,1.3)*s,life:k(.28,.5),c:8,fr:8,loop:16,c0:"#ffb03a",c1:"#e8481a",add:.8,hot:.7,a:.9,piv:.3,grow:.3}))}ink(t,e,i,n=1){this.fx.add({flat:1,x:t,z:e,y:.035,s0:.4*n,s1:1.5*n,life:2.4,c:37,c0:i?"#16305e":"#5e1a16",a:.62,out:.45,rot:Mt()*6,grow:.85}),this.fx.many(6,()=>{let s=Mt()*6.28,a=k(.8,2.2);return{x:t,z:e,y:.5,vx:Math.cos(s)*a,vz:Math.sin(s)*a*.7,vy:k(1.6,3.4),g:11,s0:.2*n,s1:.1,life:.55,c:36,c0:i?"#2a62c8":"#c8392a",stick:1,grow:0}})}mid(t,e=.5){return[t.x,t.y+t.tall*e,t.z]}boom(t,e,i,n="#ffb14d"){this.light(t,1,e,i*2.6,n,2.4,.5),this.fx.add({x:t,z:e,y:.6,s0:i*1.1,s1:i*2.2,life:.24,c:20,c0:n,a:.85,add:1,hot:.9,bias:.03}),this.fire(t,.2,e,12*i/2,i*.55,2.2),this.smoke(t,.4,e,9,i*.5,"#5a4f46","#8b8074",1.4,1.1),this.ring(t,e,i,n,.45),this.sparks(t,.5,e,18,"#ffc15a",1.5),this.fx.add({flat:1,x:t,z:e,y:.03,s0:i*1.6,s1:i*1.8,life:4,c:41,a:.75,out:.5,rot:Mt()*6}),this.shake(.6)}e_play(t){let e=this.X(t.x),i=this.Z(t.y),n=t.team===this.me,s=Vn[t.card];this.on("play",{...t,mine:n}),s.type!=="spell"&&(this.fx.add({flat:1,x:e,z:i,y:.05,s0:.4,s1:s.type==="building"?4:3,life:.45,c:23,c0:n?"#4d9aff":"#ff6a50",a:.8,add:.6,out:.2}),this.fx.many(8,(a,o)=>({x:e+Math.cos(a/o*6.28)*.9,z:i+Math.sin(a/o*6.28)*.7,y:.1,vy:k(1.6,3),s0:.1,s1:.03,life:.5,c:55,c0:n?"#8fc0ff":"#ff9c86",add:1,grow:0}))),this.sfx("play_"+t.card,{x:e/9,mine:n})}e_spawn(t){let e=this.ents.get(t.id);e&&(e.building&&(e.act.build=0,this.dust(e.x,e.z,9,1.4),this.shake(.2)),e.card==="swifts"&&(this.dust(e.x,e.z,2,.8),this.bits(e.x,e.z,4)))}e_land(t){let e=this.ents.get(t.id);e&&!e.fly&&e.drop!==void 0&&(e.drop=void 0)}e_swing(t){let e=this.ents.get(t.id);if(!e)return;let i=e.tower?Xc[e.tower].wind:Vn[e.card].wind;e.act.swing(i/20/(e.e?.haste||1)),e.card==="fans"&&(e.act.back=1.55),e.act.fly||(e.slashAt=1)}e_shoot(t){let e=this.ents.get(t.src);if(!e)return;let i=e.tower?e.base+.9:e.card==="watch"?2.55:(e.alt||0)+.9,n=e.yaw+(e.building?e.act.aim:0),s=e.x+Math.sin(n)*.5,a=e.z+Math.cos(n)*.5;t.k==="cog"&&(this.sparks(s,1.2,a,6,"#ffb64a"),this.smoke(s,1.1,a,1,.5,"#b8a890","#d8ccb8",.5,.4)),this.sfx("shoot_"+t.k,{x:s/9,far:e.tower?1:0})}e_land_shot(t){let e=this.X(t.x),i=this.Z(t.y),n=this.ents.get(t.hit),s=n?n.tower?1.6:n.y+n.tall*.5:.1;if(!n){this.dust(e,i,1,.5);return}this.sparks(e,s,i,t.k==="cog"?7:4,t.k==="cog"?"#ffb64a":"#fff0c8",.8),this.fx.add({x:e,y:s,z:i,s0:.3,s1:.8,life:.12,c:39,c0:"#fff3d0",add:1,rot:Mt()*6}),this.sfx("hit_"+t.k,{x:e/9})}e_bounce(){}e_hit(t){let e=this.ents.get(t.id);if(!e)return;let i=this.ents.get(t.src),n=0,s=0;if(i){n=e.x-i.x,s=e.z-i.z;let a=Math.hypot(n,s)||1;n/=a,s/=a}if(e.lagT=.28,t.how==="burn"){if(e.fl=Math.max(e.fl,.22),e.un.uFlashCol.value.set("#ff7a2a"),Mt()<.6){let[a,o,l]=this.mid(e,.5);this.fire(a,o,l,1,.5)}return}if(e.un.uFlashCol.value.set("#ffffff"),e.fl=e.tower?0:1,e.tower||e.act.hit(n,s,ke(t.amt/Math.max(60,e.e?.max*.18||60),.35,1.5)),t.how==="melee"&&i){let a=e.tower||e.building?1.1:e.tall*.55,o=e.x-n*(e.r*.7),l=e.z-s*(e.r*.7),c=(e.tower?0:e.y)+a,h=Math.atan2(-s*Ci,n),d=i.act.kind,u=["masked","sergeant"].includes(i.card),f=d==="quad"||d==="croc"||d==="monkey"||d==="bird"||i.card==="moss"||d==="turtle";u?this.fx.add({x:o,y:c,z:l,s0:1.2,s1:1.7,life:.17,c:24,rot:h+(i.act.alt?-.9:.5),c0:"#f4f8ff",a:.95,add:.6,hot:.6,vr:i.act.alt?7:-7,bias:.006}):i.card==="goat"||i.card==="shields"||i.card==="kennel"?this.fx.add({x:o,y:c,z:l,s0:.4,s1:1.3,life:.16,c:39,rot:Mt()*6,c0:"#fff0c4",add:1,bias:.006}):f&&this.fx.add({x:o,y:c,z:l,s0:.7,s1:.95,life:.2,c:d==="monkey"||d==="bird"?43:44,rot:h+k(-.4,.4),c0:"#fff6e4",a:.95,add:.4,bias:.006}),this.sparks(o,c,l,e.tower||e.building?5:3,e.tower?"#ffe0a8":"#fff",.7),e.tower&&Mt()<.5&&this.rub.add(Mt()*3|0,{x:o+n*.4,y:1.2,z:l+s*.4,vx:-n*2+k(-1,1),vy:2.4,vz:-s*2+k(-1,1),s:k(.08,.18),life:.9,c:"#8f8878"}),this.sfx("melee_"+i.card,{x:o/9,big:t.amt>150})}if(e.tower){e.act.hit(n*.2,s*.2,.4),e.mine&&this.on("towerhit",e);let a=(t.hp??e.e?.hp??0)/(e.e?.max||1);this.crack(e,this.S.es.find(o=>o.id===e.id))}t.how==="spell"&&(e.knock=e.knock||{t:0,h:e.tower||e.building||e.r>.8?0:.45})}crack(t,e){if(!(!e||t.cr)&&e.hp<e.max*.5){t.cr=1,this.ground.setTower(this.r,t.idx,1);let i=t.cx,n=t.cy,s=t.tower==="king"?3:2.2;this.dust(i,n,10,1.7,s*.6);for(let a=0;a<12;a++)this.rub.add(a,{x:i+k(-1.2,1.2),y:s*k(.4,1),z:n+k(-.4,1.4),vx:k(-2.4,2.4),vy:k(.5,3.4),vz:k(-.6,3),s:k(.16,.46),c:this.look.stone});this.shake(.55),this.sfx("crack",{x:i/9})}}e_die(t){let e=this.ents.get(t.id);if(!e)return;let i=e.cx,n=e.cy;if(t.kind==="tower"){this.fall(e);return}e.gone=1;let s=this.lastHit?.[t.id];if(e.act.die(e.fx*-1,e.fz*-1),e.wade||t.y>15.1&&t.y<16.9&&!Lr(t.x)&&!e.fly)this.splash(i,n,1.2);else if(!e.building){let a=this;Ec(this,.42,()=>a.dust(i,n,3,.7+e.r)),this.ink(i,n,e.mine,.6+e.r)}if(e.building&&e.card!=="furnace"){this.dust(i,n,10,1.6,.5);for(let a=0;a<16;a++)this.rub.add(e.card==="watch"||a%3?"plank":a,{x:i+k(-.6,.6),y:k(.4,2),z:n+k(-.4,.4),vx:k(-3,3),vy:k(1,4.5),vz:k(-2,3),s:k(.14,.34),c:e.card==="watch"?"#7a5433":a%3?"#6a4a30":"#a8793a"});this.shake(.35)}this.sfx("die_"+t.card,{x:i/9,mine:e.mine})}fall(t){let e=t.tower==="king",i=t.cx,n=t.cy,s=e?4.2:3;t.gone=1,t.act.die(0,t.mine?1:-1),t.goneT=0,t.base=t.base;let a=this;this.ground.setTower(this.r,t.idx,1),this.shake(1),this.slowmo=e?1.5:.35,this.light(i,1.5,n,7,"#ffcf8a",2.2,.6),this.sfx(e?"fall_king":"fall",{x:i/9}),this.on("towerfall",t),Ec(this,.16,()=>{a.ground.setTower(a.r,t.idx,2)});for(let o=0;o<5;o++)Ec(this,o*.09,()=>{a.smoke(i+k(-1,1),s*(.7-o*.13),n+k(-.5,1),5,e?2.2:1.7,a.look.pall[0],a.look.pall[1],1,1.5);for(let l=0;l<(e?11:8);l++){let c=Mt()<.2,h=!c&&Mt()<.14;a.rub.add(c?"tile":h?"plank":l,{x:i+k(-1.4,1.4),y:s*k(.3,1),z:n+k(-1,1.4),vx:k(-4,4),vy:k(0,5.5),vz:k(-3,4.5),s:c?k(.45,.8):h?k(.3,.55):k(.2,e?.95:.74)*(.5+Mt()*.5),life:3.4,c:c?t.mine?"#2f62b4":"#b4372a":h?"#6a4c36":a.look.stone})}a.shake(.7)});this.dust(i,n,22,2.6,.2),this.ring(i,n,e?6:4.4,"#ffe6b8",.6,.6),this.sparks(i,1.5,n,14,"#ffd890",1.6)}e_crown(t){this.on("crown",t)}e_wake(t){let e=this.ents.get(t.id);e&&(e.act.do("roar",1.2),this.sfx("henry_wake",{x:e.x/9}),this.ring(e.x,e.z,3,"#ffd27a",.6))}e_awake(){}e_steal(t){let e=this.X(t.x),i=this.Z(t.y);this.ents.get(t.id)?.act.do("steal",.55);let s=t.team===this.me;this.fx.many(7,a=>({x:e,z:i,y:1,vx:k(-1.5,1.5),vy:k(2.4,4.4),vz:k(-1,1),g:8,s0:.3,s1:.18,life:.7,c:36,c0:s?"#3f7df0":"#e04a38",wait:a*.02,grow:0})),this.on("steal",{mine:s,at:this.toScreen(e,1,i)}),this.sfx("steal",{x:e/9})}e_reveal(t){let e=this.ents.get(t.id);e&&(this.fx.many(9,()=>{let i=Mt()*6.28;return{x:e.x,z:e.z,y:.5,vx:Math.cos(i)*2,vz:Math.sin(i)*1.4,vy:k(1,3),g:5,drag:1,s0:.24,s1:.2,life:.7,c:26+(Mt()*2|0),c0:this.look.bits[Mt()*2|0],vr:6,grow:0}}),this.fx.add({x:e.x,z:e.z,y:.7,s0:.6,s1:2.2,life:.25,c:20,c0:"#ffb070",a:.8,add:1}),this.sfx("reveal",{x:e.x/9}))}e_charge(t){let e=this.ents.get(t.id);e&&(this.dust(e.x,e.z,5,1),this.sfx("charge",{x:e.x/9}))}e_ram(t){let e=this.X(t.x),i=this.Z(t.y),n=this.ents.get(t.id);this.shake(.55),this.dust(e,i,7,1.4),this.sparks(e,1,i+.6,12,"#ffe0a0",1.3),n&&this.ring(n.x,n.z,2.4,"#fff0c8");for(let s=0;s<6;s++)this.rub.add(s,{x:n?n.x:e,y:.8,z:n?n.z:i,vx:k(-3,3),vy:k(2,4),vz:k(-1,3),s:k(.1,.24),c:"#8f8878",life:1.4});this.sfx("ram",{x:e/9})}e_drag(t){let e=this.X(t.x),i=this.Z(t.y);this.splash(e,i,1.7),this.sfx("drag",{x:e/9}),this.shake(.25)}e_surface(t){this.splash(this.X(t.x),this.Z(t.y),1.5),this.sfx("splash",{x:this.X(t.x)/9})}e_dodge(t){let e=this.X(t.x),i=this.Z(t.y),n=this.ents.get(t.id);this.smoke(e,.5,i,7,.95,"#cfd3da","#9aa0ab",.7,.75),n&&this.smoke(this.X(t.x2),.5,this.Z(t.y2),3,.6,"#cfd3da","#9aa0ab",.6,.45);let s=this.bit("log",!0),a={m:s,t:0,y:1,vy:2.2,r:Mt()*6,end:()=>this.unbit(s),f:(o,l)=>(o.vy-=12*l,o.y+=o.vy*l,o.y<.22&&o.vy<0&&(o.y=.22,o.vy*=-.35),s.position.set(e,o.y,i),s.quaternion.setFromEuler(Vi.set(.25,o.r,o.y>.3?o.t*7:.1)),s.scale.setScalar(1.5*Math.min(1,(1.25-o.t)*4)),o.t<1.2)};this.props.push(a),this.sfx("dodge",{x:e/9})}e_block(t){let e=this.ents.get(t.id),i=this.X(t.x),n=this.Z(t.y);e?.act.do("block",.25),this.sparks(i,.8,n,6,"#ffc860"),this.fx.add({x:i,z:n,y:.8,s0:.3,s1:.95,life:.14,c:39,c0:"#ffd98a",add:1}),this.sfx("block",{x:i/9})}e_shieldbreak(t){let e=this.ents.get(t.id);if(e){e.act.by.shield&&(e.act.gone.shield=0);for(let i=0;i<7;i++)this.rub.add("tile",{x:e.x,y:.8,z:e.z,vx:k(-3,3),vy:k(1.5,4),vz:k(-2,2),s:k(.24,.46),c:e.mine?"#2f62b4":"#b4372a",life:1.4});this.sparks(e.x,.8,e.z,10,"#ffc860",1.2),this.sfx("shieldbreak",{x:e.x/9})}}e_shell(t){let e=this.ents.get(t.id);e&&(this.ring(e.x,e.z,1.8,"#d8f0b0"),this.dust(e.x,e.z,8,1.2),this.sfx("shell",{x:e.x/9}))}e_unshell(){}e_hillwake(t){let e=this.X(t.x),i=this.Z(t.y);this.ents.get(t.id)?.act.do("wake",.9),this.shake(.85),this.dust(e,i,16,2),this.bits(e,i,18,1.4,.8),this.ring(e,i,3,"#e8dca8",.5),this.fx.add({flat:1,x:e,z:i,y:.03,s0:4.6,s1:5,life:3.4,c:40,a:.85,rot:Mt()*6,out:.5}),this.sfx("hillwake",{x:e/9})}e_stomp(t){let e=this.X(t.x),i=this.Z(t.y);this.shake(.32),this.dust(e,i,8,1.3),this.ring(e,i,1.5,"#e8dca8",.35,.6),this.fx.add({flat:1,x:e,z:i,y:.03,s0:2.2,s1:2.4,life:2.2,c:40,a:.7,rot:Mt()*6}),this.sfx("stomp",{x:e/9})}e_burst(t){let e=this.X(t.x),i=this.Z(t.y);this.dust(e,i,12,1.5),this.bits(e,i,20,1.5);for(let n=0;n<8;n++)this.rub.add(n,{x:e,y:.1,z:i,vx:k(-2.6,2.6),vy:k(3,6),vz:k(-2,2),s:k(.1,.24),c:"#6b5a3a",life:1.3});this.ring(e,i,1.8,"#f0dca0",.4),this.fx.add({flat:1,x:e,z:i,y:.03,s0:2.6,s1:2.9,life:3,c:40,a:.8,rot:Mt()*6}),this.shake(.35),this.sfx("burst",{x:e/9})}e_burn(t){let e=this.ents.get(t.id);if(!e)return;let i=.6+t.heat;this.fx.add({flat:1,x:e.x,z:e.z,y:.06,s0:1.4,s1:6.4,life:.5,c:23,c0:"#ff9a3c",c1:"#e0401a",a:.35+.35*t.heat,add:.9,out:.15});let n=7+Math.round(t.heat*9),s=Mt()*6.28;for(let a=0;a<n;a++){let o=s+(a+k(-.3,.3))/n*6.28,l=k(1.25,2.6);this.fx.many(1+(Mt()<t.heat),()=>({wait:l*.07+Mt()*.05,x:e.x+Math.cos(o)*l,y:0,z:e.z+Math.sin(o)*l*.9,vx:Math.cos(o)*.9,vy:k(.5,1.2),vz:Math.sin(o)*.8,s0:.45*i,s1:k(1,1.5)*i,life:k(.34,.6),c:8,fr:8,loop:16,c0:"#ffb03a",c1:"#e8481a",add:.8,hot:.7,a:.95,piv:.3,grow:.3}))}this.light(e.x,.8,e.z,4.5,"#ff8a30",.7*i,.55,1),this.sfx("burn",{x:e.x/9,k:t.heat})}e_boom(t){this.boom(this.X(t.x),this.Z(t.y),t.r);for(let e=0;e<18;e++)this.rub.add(e,{x:this.X(t.x),y:.8,z:this.Z(t.y),vx:k(-5,5),vy:k(2,7),vz:k(-4,4),s:k(.16,.4),c:e%3?"#8a3f28":"#3a3634"});this.sfx("boom",{x:this.X(t.x)/9})}e_laytrap(t){this.ents.get(t.id)?.act.do("lay",.7),this.dust(this.X(t.x),this.Z(t.y),2,.6),t.team===this.me&&this.sfx("laytrap",{x:this.X(t.x)/9})}e_snap(t){let e=this.X(t.x),i=this.Z(t.y),n=null;for(let c of this.zones.values())c.id===t.id&&(n=c);let s=n?.o;n&&(n.kept=1),s?(s.un.uGhost.value=0,s.mat.transparent=!1,s.mat.needsUpdate=!0):(s=this.take("trap",t.team===this.me),s.act.update(.01)),s.act.shut=1,s.act.shutT=0;let a=t.echo?.85:1.25,o=s.u.mesh,l=t.id*1.7;this.props.push({t:0,f:(c,h)=>(s.act.update(h),o.position.set(e,.05,i),o.quaternion.setFromEuler(Vi.set(0,l,0)),o.scale.setScalar(a),c.t>1.5&&(s.un.uDis.value=Math.min(1,(c.t-1.5)/.4)),c.t<1.9),end:()=>this.give("trap",s)}),this.sparks(e,.5,i,10,"#ffe4b0",1.1),this.dust(e,i,5,.9),this.ring(e,i,1.2,"#fff2d0",.3),this.fx.add({x:e,z:i,y:.5,s0:1.2,s1:1.6,life:.2,c:44,c0:"#ffffff",a:.9,add:.6}),this.shake(t.echo?.2:.35),this.sfx("snap",{x:e/9})}e_trapgone(){}e_whistle(t){let e=this.ents.get(t.id);if(e){e.act.do("whistle",.7);for(let i=0;i<3;i++)this.fx.add({x:e.x+.25,z:e.z,y:1.35,s0:.2,s1:1.1,life:.4,wait:.12+i*.12,c:22,c0:"#fff2c0",a:.7,add:.4});this.sfx("whistle",{x:e.x/9})}}e_ink(t){let e=this.ents.get(t.id);if(!e)return;e.act.do("ink",.7);let i=t.team===this.me;this.fx.many(9,n=>({x:e.x+k(-.4,.4),z:e.z,y:1.1,vx:k(-.8,.8),vy:k(1.6,3.4),s0:.22,s1:.12,life:.75,wait:n*.03,c:n%3?36:39,c0:n%3?i?"#3f7df0":"#e04a38":"#ffe08a",add:n%3?0:1,grow:0})),this.fx.add({x:e.x,z:e.z,y:1,s0:.8,s1:2.4,life:.5,c:20,c0:"#ffd35c",a:.6,add:1}),this.on("inkgift",{mine:i,at:this.toScreen(e.x,1.2,e.z)}),this.sfx("inkgift",{x:e.x/9,mine:i})}e_echo(t){let e=this.ents.get(t.id);if(e){e.act.do("echo",.9);for(let i=0;i<4;i++)this.fx.add({x:e.x,z:e.z,y:e.y+1,s0:.3,s1:1.7,life:.5,wait:i*.13,c:22,c0:["#ff6a4a","#ffd34a","#5ac8ff","#7be06a"][i],a:.8,add:.4});this.sfx("echo",{x:e.x/9})}}e_cast(t){let e=this.X(t.x),i=this.Z(t.y),n=t.team===this.me;if(!(t.card==="trap"&&!n)){if(t.card==="shark"){this.splash(e,i,1.3);return}this.fx.add({flat:1,x:e,z:i,y:.05,s0:t.r*2.3,s1:t.r*2,life:.75,c:61,c0:n?"#6fb0ff":"#ff7a62",a:.85,add:.5,vr:.8,in:.05})}}e_thud(t){let e=this.X(t.x),i=this.Z(t.y);this.shake(.6),this.dust(e,i,12,1.6),this.bits(e,i,10,1.2),this.fx.add({flat:1,x:e,z:i,y:.03,s0:3,s1:3.2,life:3,c:40,a:.85,rot:Mt()*6}),this.ring(e,i,1.9,"#e8dca8",.4),this.sfx("thud",{x:e/9})}e_crumble(t){let e=this.X(t.x),i=this.Z(t.y);this.dust(e,i,12,1.7);for(let n=0;n<22;n++)this.rub.add(n%3,{x:e+k(-.6,.6),y:k(.3,1.6),z:i+k(-.5,.5),vx:k(-3,3),vy:k(1,4),vz:k(-3,3),s:k(.2,.55),c:"#857d6f"});this.shake(.3),this.sfx("crumble",{x:e/9})}e_netland(t){let e=this.X(t.x),i=this.Z(t.y);for(let n of this.nets)n.on&&n.on.id===t.id&&(n.hold=2.5);this.dust(e,i,8,1.3),this.ring(e,i,t.r,"#f4e4b8",.35,.6),this.sfx("net",{x:e/9})}e_pulled(t){let e=this.ents.get(t.id);e&&this.fx.many(5,()=>({x:e.x,z:e.z,y:e.y+.4,vx:k(-1,1),vy:k(0,1.2),g:1.4,drag:1,wob:1,s0:.26,s1:.24,life:1.2,c:28,c0:e.card==="parrot"?"#e8452e":"#46617a",vr:3,rot:Mt()*6,grow:0}))}e_fly(){}e_hold(){}e_free(){}e_bolt(t){let e=this.X(t.x),i=this.Z(t.y),n=this.fx,s=Mt()*4|0;for(let[a,o,l,c]of[[0,.09,s,1],[.11,.24,s+1&3,.95]])n.add({x:e,z:i,y:0,s0:7.2,s1:7.2,asp:.5,life:o,wait:a,c:48+l,c0:"#8fb4ff",a:c,add:.7,hot:.55,piv:.5,in:.01,out:.45,grow:0,bias:.01});n.add({x:e,z:i,y:.35,s0:1.1,s1:2.6,life:.2,c:20,c0:"#8fb2ff",a:.8,add:1,hot:.4}),this.light(e,1,i,5.2,"#7fa4ff",1.5,.3),this.flash=Math.max(this.flash||0,.14),this.sparks(e,.4,i,14,"#cfe0ff",1.4),n.add({flat:1,x:e,z:i,y:.03,s0:2,s1:2.2,life:3.2,c:41,a:.85,rot:Mt()*6}),this.smoke(e,.3,i,3,.6,"#5c6272","#8b91a0",1.2,.9),this.shake(.7),this.sfx("bolt",{x:e/9})}e_bite(t){let e=this.X(t.x),i=this.Z(t.y);this.zones.get(t.id)?.o?.act.do("bite",.7),this.splash(e,i,1.9),this.shake(.45),this.sfx("bite",{x:e/9})}e_sharkgone(){}e_flat(t){let e=this.ents.get(t.id);e&&(this.thump(e.x,e.z,.6),this.sfx("flat",{x:e.x/9}))}e_rise(t){let e=this.ents.get(t.id);e&&(this.dust(e.x,e.z,3,.7),this.sfx("rise",{x:e.x/9}))}e_double(t){this.on("double",t)}e_triple(t){this.on("triple",t)}e_overtime(t){this.on("overtime",t)}e_over(t){this.on("over",t)}setGhost(t){let e=t?t.card:"";if(e!==this.ghostKey){for(let c of this.ghosts)this.give(c.card,c.o);if(this.ghosts=[],this.ghostKey=e,this.drops=null,t){let c=Vn[t.card],h=c.type==="troop"?c.form:t.card==="trap"||t.card==="shark"||t.card==="boulder"||c.type==="building"?[[0,0]]:[];for(let[d,u]of h){let f=this.take(t.card,!0);f&&(f.mat.transparent=!0,f.mat.needsUpdate=!0,f.un.uGhost.value=.85,f.u.mesh.castShadow=!1,f.act.look=0,t.card==="snapper"&&(f.act.hill=1,f.act.shellK=1),this.ghosts.push({card:t.card,o:f,fx:d,fy:u}))}}}if(!t){this.placing=!1,this.rng=null;return}let i=Vn[t.card],n=this.X(t.x),s=this.Z(t.y);this.placing=!0,this.anywhere=i.where==="any"||i.where==="river";let a=i.type==="spell"?i.radius:i.range+i.r;this.rng={x:n,z:s,r:t.card==="boulder"||t.card==="shark"?1.4:Math.max(1.1,a),c:t.ok?"#8fd0ff":"#ff6a50"};let o=this.S,l=1-this.me;if(o){let c=Jo(o,l,"right"),h=Jo(o,l,"left");this.ground.u.uLim.value.set(c?1.5:-4.5,h?1.5:-4.5)}this.gat={x:n,z:s,ok:t.ok,card:t.card}}ghostFrame(t){let e=this.gat;if(!this.ghosts.length||!e)return;let i=Math.min(1,t*26);for(let n of this.ghosts){let s=n.o.u.mesh,a=e.x+n.fx,o=e.z-n.fy;n.x=n.x===void 0?a:Ae(n.x,a,i),n.z=n.z===void 0?o:Ae(n.z,o,i),n.o.act.update(t,0,0);let l=s.userData.tilt;s.quaternion.setFromEuler(Vi.set(l[0],se+l[1],l[2])).premultiply(Go),s.position.set(n.x,(wr[n.card]||0)+(e.card==="boulder"?1:e.card==="shark"?Ie-.75:.02),n.z),e.card==="boulder"&&(n.o.u.root.position.y=-1),n.o.un.uTeam.value.set(e.ok?As:Vo)}}dispose(){this.ground.dispose(),this.scene.environment?.dispose()}};function Ec(r,t,e){r.props.push({t:0,f:i=>i.t<t,end:e})}var Pc=Math.PI*2,sn=(r,t,e)=>new U(r,t,e),Rs=null;function ju(){if(Rs)return Rs;let r=[[0,.115],[.8,.115],[.845,.155],[.945,.155],[1,.105],[1,-.105],[.945,-.155],[.845,-.155],[.8,-.115],[0,-.115]],t=20,e=[],i=[],n=(o,l)=>{e.push(...o),i.push(...l)};for(let o=0;o<r.length-1;o++){let[l,c]=r[o],[h,d]=r[o+1],u=Math.hypot(h-l,d-c),f=-(d-c)/u,x=(h-l)/u;for(let _=0;_<t;_++){let g=_/t*Pc,p=(_+1)/t*Pc,S=(b,A,M)=>[Math.sin(M)*b,A,Math.cos(M)*b],w=b=>[Math.sin(b)*f,x,Math.cos(b)*f];n(S(l,c,g),w(g)),n(S(h,d,g),w(g)),n(S(h,d,p),w(p)),l&&(n(S(l,c,g),w(g)),n(S(h,d,p),w(p)),n(S(l,c,p),w(p)))}}let s=[[-.44,.36],[.44,.36],[.54,-.26],[.25,.04],[0,-.44],[-.25,.04],[-.54,-.26]],a=[[0,1,3],[1,2,3],[0,3,5],[3,4,5],[0,5,6]];for(let o of[1,-1]){let l=.112*o,c=.165*o;for(let h of a){let d=o>0?h:[h[0],h[2],h[1]];for(let u of d)n([s[u][0],c,s[u][1]],[0,o,0])}for(let h=0;h<7;h++){let d=s[h],u=s[(h+1)%7],f=u[0]-d[0],x=u[1]-d[1],_=Math.hypot(f,x),g=[-x/_,0,f/_].map(S=>S),p=[[d[0],l,d[1]],[u[0],l,u[1]],[u[0],c,u[1]],[d[0],c,d[1]]];for(let S of[0,1,2,0,2,3])n(p[S],g)}}return Rs=new Ee,Rs.setAttribute("position",new _e(e,3)),Rs.setAttribute("normal",new _e(i,3)),Rs}var Rc=new Ht,Cs=new ye,Cc=sn(0,1,0),Is=sn(1,1,1),Ic=sn(0,0,0),Xo=class{constructor(t=0){let e=7919+t*104729,i=()=>(e=e*16807%2147483647)/2147483647,n=()=>i()+i()+i()-1.5,s=78,a=[9,13,18,26][t];this.r=i,this.mat=new tn({color:"#fff",metalness:1,roughness:.3,side:Xe});let o=(h,d)=>h.setColorAt(d,new It().setHSL(.098+i()*.014,.9,.47+i()*.11)),l=this.heap=new dn(ju(),this.mat,s),c=this.fly=new dn(ju(),this.mat,a);l.castShadow=l.receiveShadow=c.castShadow=c.receiveShadow=!0,l.frustumCulled=c.frustumCulled=!1,c.visible=!1;for(let h=0;h<s;h++){let d=(h*.618%1*2-1)*.6+n()*.03,u=((h+.5)/s*2-1)*.34+n()*.03,f=.475+.085*(1-(d/.7)**2)*(1-(u/.42)**2)+.03*Math.sin(d*9+t)*Math.cos(u*11)+i()*.035;Cs.setFromUnitVectors(Cc,sn(n()*.75,1,n()*.75+.16).normalize()),Cs.multiply(new ye().setFromAxisAngle(Cc,i()*Pc)),Is.setScalar(.074+i()*.018),l.setMatrixAt(h,Rc.compose(Ic.set(d,f,u),Cs,Is)),o(l,h)}this.c=[];for(let h=0;h<a;h++)o(c,h),this.c.push(null)}burst(t){this.fly.visible=!0;let e=this.r,i=Math.cos(t),n=Math.sin(t);for(let s=0;s<this.c.length;s++){let a=(e()-.5)*.9,o=(e()-.4)*.3,l=(e()-.5)*2.5,c=.7+e()*1.2;this.c[s]={p:sn(a*i+o*n,.62+e()*.08,-a*n+o*i),v:sn(Math.sin(l)*c,2.7+e()*2.1,Math.cos(l)*c*.9+.25),q:new ye().setFromAxisAngle(sn(e(),e(),e()).normalize(),e()*6),w:sn(e()-.5,e()-.5,e()-.5).multiplyScalar(26),s:.078+e()*.014,on:0,wait:e()*.16}}}step(t,e){if(this.fly.visible){t=Math.min(t,.034);for(let i=0;i<this.c.length;i++){let n=this.c[i];if(n){if(n.wait>0){n.wait-=t,Is.setScalar(1e-4),this.fly.setMatrixAt(i,Rc.compose(n.p,n.q,Is));continue}if(n.on<2){n.v.y-=11*t,n.p.addScaledVector(n.v,t);let s=n.w.length();s>.01&&n.q.premultiply(Cs.setFromAxisAngle(Ic.copy(n.w).divideScalar(s),s*t));let a=Ic.copy(Cc).applyQuaternion(n.q),o=n.s*(.155*Math.abs(a.y)+Math.sqrt(Math.max(0,1-a.y*a.y)));if(n.p.y<o&&n.v.y<0&&(n.p.y=o,n.v.y<-.8?(e?.(Math.min(1,-n.v.y/4)),n.v.y*=-.34,n.v.x*=.62,n.v.z*=.62,n.w.multiplyScalar(.55),n.w.x+=(this.r()-.5)*7,n.w.z+=(this.r()-.5)*7):(n.v.y=0,n.on=1)),n.on===1){n.v.x*=Math.exp(-7*t),n.v.z*=Math.exp(-7*t),n.w.multiplyScalar(Math.exp(-9*t));let l=Math.sign(a.y)||1;Cs.setFromUnitVectors(a.clone(),sn(0,l,0)),n.q.premultiply(new ye().slerp(Cs,Math.min(1,t*11))),Math.abs(a.y)>.9995&&n.v.lengthSq()<1e-4&&(n.on=2)}}Is.setScalar(n.s),this.fly.setMatrixAt(i,Rc.compose(n.p,n.q,Is))}}this.fly.instanceMatrix.needsUpdate=!0}}dispose(){this.heap.dispose(),this.fly.dispose(),this.mat.dispose()}};var Lc=Math.PI;var cx=new Ke(0,0,0,"YXZ"),td={rootwater:{sun:[-.62,.72,.42],c:"#ffdcaa",k:3.5,env:[[.42,.56,.62],[.74,.8,.66],[.2,.24,.12]],e:1.05,rim:[.4,.42,.34],air:[-.1,.12,.55,0]},larchfall:{sun:[-.55,.52,.52],c:"#ffc27a",k:3.3,env:[[.52,.56,.72],[.98,.78,.56],[.26,.18,.11]],e:.75,rim:[.5,.36,.22],air:[.42,.3,.95,1]},lanternrow:{sun:[-.42,.7,.55],c:"#ffcf98",k:2.3,env:[[.1,.15,.3],[.4,.34,.36],[.2,.14,.1]],e:1.1,rim:[.34,.46,.76],air:[.75,.16,.9,0]},gold:{sun:[-.45,.8,.6],c:"#ffe2b0",k:3.4,env:[[.62,.6,.62],[.86,.72,.52],[.22,.15,.09]],e:.95,rim:[.5,.42,.28]}},Dc=class{constructor(t,e){this.r=t,this.kit=e,this.scene=new Dn,this.cam=new Ue(24,1,.5,60),this.envs={},this.t=0,this.yaw=0,this.yawTo=0,this.spin=0,this.w=this.h=1,this.parts=[];let i=this.lamp=new lr("#ffb14a",0,4.5,1.5);i.position.set(0,.86,.1),this.scene.add(i);let n=this.sun=new Nn("#fff",3);n.castShadow=!0,n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:1,far:26}),n.shadow.bias=-.0015,n.shadow.normalBias=.02,n.shadow.radius=3,this.scene.add(n,n.target);let s=new ji(14,14);s.rotateX(-Lc/2),this.floor=new ce(s,new nr({opacity:.5,color:"#0a0805"})),this.floor.receiveShadow=!0,this.floor.renderOrder=1,this.scene.add(this.floor);let a=64,o=new Uint8Array(a*a*4);for(let h=0;h<a;h++)for(let d=0;d<a;d++){let u=Math.max(0,1-Math.hypot(d-31.5,h-31.5)/31.5);o[(h*a+d)*4+3]=255*u*u*(3-2*u)*.72}let l=new Fe(o,a,a);l.needsUpdate=!0,l.magFilter=ne;let c=new ji(1,1);c.rotateX(-Lc/2),this.blob=new ce(c,new ds({map:l,color:"#0a0805",transparent:!0,depthWrite:!1,toneMapped:!1})),this.blob.position.y=.004,this.blob.renderOrder=2,this.scene.add(this.blob),this.back=new ce(new ji(2,2),new Oe({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},k:{value:new Vt(1,1,0,0)},dim:{value:1},vig:{value:.3},time:ti.uTime,air:{value:new Vt},asp:{value:.5}},vertexShader:"varying vec2 u; void main(){u=uv; gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`uniform sampler2D t; uniform vec4 k; uniform float dim,vig,time,asp; uniform vec4 air; varying vec2 u;
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
vec4 bits(float n,float sp,float seed){ vec2 p=vec2(u.x*asp,u.y)*n; p.y+=air.x*time*sp; p.x+=seed*7.3+air.y*time*sp+sin(time*.35+p.y*.6+seed)*.35; vec2 g=floor(p),f=fract(p)-.5; float r=h(g+seed),r2=h(g.yx+seed*3.1); if(r>.42) return vec4(0.); f-=vec2(r2-.5,fract(r*17.)-.5)*.62; float a=time*(1.+r2*2.)*air.w+r2*6.3; f=mat2(cos(a),-sin(a),sin(a),cos(a))*f; f.y/=mix(1.,.30+.55*abs(sin(a*1.3+r)),step(.01,air.w)); float s=.045+.05*r2, d; if(air.w>.0){ s*=1.5; float q=max(length(f-vec2(0.,s*.62)),length(f+vec2(0.,s*.62))); d=smoothstep(s,s*.9,q); r2=clamp(r2+(f.y>0.?.18:-.12),0.,1.); } else d=smoothstep(s,s*.2,length(f)); return vec4(vec3(r2),d); }
void main(){ vec3 c=texture2D(t,(u-.5)*k.xy+.5+k.zw).rgb; if(air.z>.0){ for(int i=0;i<3;i++){ float z=float(i); vec4 b=bits(15.-z*4.5,.8+z*.5,z+1.); vec3 q=air.w>0.?mix(vec3(.62,.27,.09),vec3(.90,.60,.18),b.r):(air.x>.5?vec3(.90,.94,1.):vec3(1.,.95,.72)); float tw=air.x>.5||air.w>0.?1.:.35+.65*abs(sin(time*.9+b.r*20.)); c=mix(c,q,b.a*air.z*tw*(air.w>0.?1.:.75)); } } vec2 q=u-.5; c*=dim*(1.-vig*dot(q,q)*2.6); gl_FragColor=vec4(c,1.); }`})),this.back.frustumCulled=!1,this.back.renderOrder=-10,this.back.visible=!1,this.scene.add(this.back),this.scene.background=new It("#0c0a08"),this.mood("rootwater")}mood(t){let e=td[t]||td.rootwater;this.scene.environment=this.envs[t]||(this.envs[t]=this.kit.env(this.r,e.env,e.sun)),this.scene.environmentIntensity=e.e,this.back.material.uniforms.air.value.set(...e.air||[0,0,0,0]),this.sun.color.set(e.c),this.sun.intensity=e.k,this.sun.position.set(...e.sun).normalize().multiplyScalar(12),this.rim=e.rim,this.rimDir=[-e.sun[0],.7,-.7]}backdrop(t,{soft:e=0,dim:i=1,vig:n=.3,zoom:s=1,at:a=0}={}){this.zoom=s,this.at=a;let o=this.back.material.uniforms;if(!t||!(t.naturalWidth||t.width)){this.back.visible=!1;return}let l=t.naturalWidth||t.width,c=t.naturalHeight||t.height,h=document.createElement("canvas"),d=e?e/l:Math.min(1,1400/c);h.width=Math.round(l*d),h.height=Math.round(c*d);let u=h.getContext("2d");if(u.imageSmoothingQuality="high",e){let x=document.createElement("canvas");x.width=h.width*4,x.height=h.height*4;let _=x.getContext("2d");_.imageSmoothingQuality="high",_.drawImage(t,0,0,x.width,x.height),u.drawImage(x,0,0,h.width,h.height)}else u.drawImage(t,0,0,h.width,h.height);o.t.value?.dispose();let f=new js(h);f.generateMipmaps=!1,f.minFilter=f.magFilter=ne,f.colorSpace=li,o.t.value=f,o.dim.value=i,o.vig.value=n,this.ba=l/c,this.back.visible=!0,this.fit()}fit(){let t=this.w/this.h,e=this.back.material.uniforms,i=e.k.value,n=(this.zoom||1)*1.05;if(!this.ba)return;e.asp.value=t;let s=t>this.ba?1:t/this.ba,a=t>this.ba?this.ba/t:1;i.set(s/n,a/n,0,0),this.sway=Math.min(.03,(1-i.x)/2),i.w=Math.max(-(1-i.y)/2,Math.min((1-i.y)/2,this.at||0))}size(t,e,i){this.w=t,this.h=e,this.r.setPixelRatio(i),this.r.setSize(t,e,!1),this.fit(),this.place()}drop(){this.lamp.intensity=0,this.o&&(this.scene.remove(this.o.u.mesh),this.o.coins&&(this.scene.remove(this.o.coins.fly),this.o.coins.dispose()),this.o.mat.dispose(),this.o=null)}async show(t,{tall:e=.5,feet:i=.24,turn:n=-.42,wide:s=.86,chest:a=!1}={}){let o=this.want={},l=await this.kit.unit(t);if(this.want!==o)return null;this.drop();let c=Sr(l.tex),h=No(l.model,c);c.userData.u.uTeam.value.set(As);let d=a?null:new Ts(t,h);this.o={card:t,u:h,mat:c,act:d,chest:a,open:0,openV:0,openTo:0,y:0},d&&(d.build=1,d.hill=0,d.update(.016),(t==="net"||t==="storm")&&(d.kind="still"));let u=l.model.size,f=l.model.lo,x=a?1:br[t]||1;if(this.boxY=a?1.75:(u[1]+Math.max(0,f[1]))*x,(t==="swifts"||t==="parrot")&&(this.boxY*=1.25),this.boxX=Math.max(u[0],u[2]*(u[2]>u[1]*1.4?.66:.9))*x,this.o.fly=t==="swifts"?.75:t==="parrot"?.6:0,this.o.y0=t==="shark"?.35:0,this.look={tall:e,feet:i,wide:s},this.home=n,this.yaw=n-.9,this.yawTo=n,this.scene.add(h.mesh),a){let _=this.o.coins=new Xo({chest_oak:0,chest_bronze:1,chest_gold:2,chest_crown:3}[t]||0);h.mesh.add(_.heap),this.scene.add(_.fly)}return this.place(),this.o}place(){if(!this.o)return;let{tall:t,feet:e,wide:i}=this.look,n=this.w/this.h,s=Math.tan(this.cam.fov*Lc/360),a=Math.max((this.boxY+this.o.fly*1.2)/t,this.boxX/(i*n)),o=a/2/s,l=.16,c=a*(.5-e);this.cam.aspect=n,this.cam.position.set(0,c+Math.sin(l)*o,Math.cos(l)*o),this.cam.lookAt(0,c,0),this.cam.far=o+30,this.cam.near=Math.max(.1,o-12),this.cam.updateProjectionMatrix();let h=this.boxX*1.15+.35;this.blob.scale.set(h,1,h*.9);let d=Math.max(2.2,this.boxY*.9,this.boxX*1.1),u=this.sun.shadow.camera;Object.assign(u,{left:-d,right:d,top:d*1.3,bottom:-d}),u.updateProjectionMatrix(),this.sun.target.position.set(0,this.boxY*.4,0)}poke(){let t=this.o,e=t?.act;e&&(e.atk>.7&&e.swing(.34),this.pokes=(this.pokes||0)+1,this.pokes%3===0&&e.do({kennel:"whistle",parrot:"echo",trapper:"lay",tortoise:"ink",sergeant:"order"}[t.card]||"none",.8))}drag(t){this.yawTo+=t*.012,this.held=.8}openLid(){let t=this.o;t&&(t.openTo=1.75,t.openV=6,t.coins?.burst(this.yaw))}shakeLid(t=1){this.o&&(this.o.sh=t)}frame(t){this.t+=t,ti.uTime.value=this.t,ti.uRim.value.setRGB(...this.rim),ti.uRimDir.value.set(...this.rimDir),ti.uWet.value=0;let e=this.o;if(this.held>0?this.held-=t:e?.chest||(this.yawTo+=(this.home+Math.sin(this.t*.45)*.22-this.yawTo)*Math.min(1,t*1.6)),this.yaw+=(this.yawTo-this.yaw)*Math.min(1,t*5),this.back.visible&&this.ba&&(this.back.material.uniforms.k.value.z=this.sway*Math.sin((this.yaw-(this.home||0))*.9)),e){let i=e.u.mesh;if(e.act){e.act.update(t,0,0);let n=i.userData.tilt||[0,0,0];i.quaternion.setFromEuler(cx.set(n[0],this.yaw+n[1],n[2])),i.position.y=e.y0+(e.fly?e.fly+Math.sin(this.t*1.7)*.07:0);let s=e.mat.userData.u;s.uSun.value=1,s.uGlow.value=e.card==="furnace"?1.5+.3*Math.sin(this.t*11):1}else{e.openV+=((e.openTo-e.open)*90-e.openV*7)*t,e.open=Math.max(0,e.open+e.openV*t),e.u.by.lid&&(e.u.by.lid.rotation.x=-e.open),e.sh=Math.max(0,(e.sh||0)-t*1.9);let n=e.sh*e.sh,s=Math.max(0,Math.sin(this.t*17))*n*.1;i.rotation.set(0,this.yaw,Math.sin(this.t*34)*.035*n),i.position.y=s+(e.fall!==void 0?e.fall:0),e.fall!==void 0&&(e.fv=(e.fv||0)-26*t,e.fall+=e.fv*t,e.fall<=0&&(e.fv<-2.4?(e.fv*=-.22,e.fall=.001,e.sh=.55,this.onland?.()):e.fall=void 0)),e.mat.userData.u.uGlow.value=.35+Math.min(1.6,e.open*1.4),this.lamp.intensity=Math.min(1,e.open)*(1.7+.18*Math.sin(this.t*7)+.1*Math.sin(this.t*17)),e.coins?.step(t,this.onping)}this.blob.material.opacity=Math.max(.25,1-i.position.y*.35)}this.r.toneMapping=Bn,this.r.render(this.scene,this.cam)}};function m1(r,t){let e={canvas:r,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"},i=r.getContext("webgl2",{antialias:!0,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"});if(!i)return null;let n=new Po({...e,context:i});return n.shadowMap.enabled=!0,n.shadowMap.type=Un,n.toneMapping=Bn,n.debug.checkShaderErrors=!0,n.debug.onShaderError=(s,a,o,l)=>t?.([s.getProgramInfoLog(a),s.getShaderInfoLog(o),s.getShaderInfoLog(l)].filter(Boolean).join(" | ").slice(0,600)),n}export{Ac as BattleView,bc as Kit,Dc as Stage,m1 as makeRenderer};
