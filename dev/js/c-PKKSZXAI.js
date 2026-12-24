import{a as Kn,b as Br,c as Dn,d as Pi,e as fn,f as qi,g as pn,h as Le,i as zr,j as il}from"./c-LVWUAVQX.js";import{A as Os,B as Zi,C as sh,E as rh,a as Xi,m as ih,p as nh,q as kr,z as Yi}from"./c-ZQDC3CLM.js";var zh=0,Bl=1,kh=2;var Gn=1,Hh=2,Ss=3,Bi=0,je=1,qe=2,Vn=0,bs=1,zl=2,kl=3,Hl=4,Wa=5;var Wn=100,Gh=101,Vh=102,Wh=103,Xh=104,Xa=200,xr=201,qh=202,Yh=203,Gl=204,_r=205,Zh=206,Kh=207,Jh=208,$h=209,jh=210,Qh=211,tu=212,eu=213,iu=214,ga=0,us=1,xa=2,ds=3,_a=4,va=5,ya=6,Ma=7,Vl=0,nu=1,su=2,zi=0,Wl=1,Xl=2,ql=3,Yl=4,Zl=5,Kl=6,Xn=7,Cl="attached",ru="detached",Jl=300,ln=301,Tn=302,qn=303,vr=304,fs=1e3,Ni=1001,Sa=1002,ae=1003,qa=1004;var $l=1005;var oe=1006,au=1007;var oi=1008;var Qe=1009,jl=1010,Ql=1011,ws=1012,Ya=1013,Ai=1014,Ye=1015,li=1016,Za=1017,Ka=1018,Yn=1020,tc=35902,ec=35899,ic=1021,nc=1022,pe=1023,Fi=1026,ki=1027,Ja=1028,$a=1029,Ri=1030,ja=1031;var Qa=1033,yr=33776,Mr=33777,Sr=33778,br=33779,to=35840,eo=35841,io=35842,no=35843,so=36196,ro=37492,ao=37496,oo=37488,lo=37489,wr=37490,co=37491,ho=37808,uo=37809,fo=37810,po=37811,mo=37812,go=37813,xo=37814,_o=37815,vo=37816,yo=37817,Mo=37818,So=37819,bo=37820,wo=37821,Eo=36492,To=36494,Ao=36495,Ro=36283,Co=36284,Er=36285,Io=36286;var qs=2300,ba=2301,pa=2302,Il=2303,Pl=2400,Ll=2401,Dl=2402;var ou=3200,sc=3201;var Po=0,lu=1,ci="",Fe="srgb",Ys="srgb-linear",Zs="linear",ie="srgb";var ma=7680;var cu=519,hu=512,uu=513,du=514,rc=515,fu=516,pu=517,ac=518,oc=519,mu=35044,Lo=35048;var lc="300 es",gi=2e3,ps=2001;function wd(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var Ed={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ed.Float16Array=Float16Array);function Td(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Ks(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function gu(){let r=Ks("canvas");return r.style.display="block",r}var ah={},ms=null;function cc(...r){let t="THREE."+r.shift();ms?ms("log",t,...r):console.log(t,...r)}function xu(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Pt(...r){r=xu(r);let t="THREE."+r.shift();if(ms)ms("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Ut(...r){r=xu(r);let t="THREE."+r.shift();if(ms)ms("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Ui(...r){let t=r.join(" ");t in ah||(ah[t]=!0,Pt(...r))}function _u(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var vu={[ga]:ga,[xa]:ya,[_a]:_a,[ds]:va,[us]:us,[ya]:xa,[Ma]:Ma,[va]:ds},Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nl=Math.PI/180,wa=180/Math.PI;function Es(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ve[r&255]+Ve[r>>8&255]+Ve[r>>16&255]+Ve[r>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]).toLowerCase()}function Zt(r,t,e){return Math.max(t,Math.min(e,r))}function Ad(r,t){return(r%t+t)%t}function sl(r,t,e){return(1-e)*r+e*t}function Do(r){return Math.pow(2,Math.floor(Math.log2(r)))}function hc(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rd(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Cd(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var mc=class mc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mc.prototype.isVector2=!0;var kt=mc,Ee=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=s[a+0],f=s[a+1],g=s[a+2],_=s[a+3];if(u!==_||l!==d||c!==f||h!==g){let x=l*d+c*f+h*g+u*_;x<0&&(d=-d,f=-f,g=-g,_=-_,x=-x);let p=1-o;if(x<.9995){let y=Math.acos(x),w=Math.sin(y);p=Math.sin(p*y)/w,o=Math.sin(o*y)/w,l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+_*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(s/2),d=l(i/2),f=l(n/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gc=class gc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-s*n),u=2*(s*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=n+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return rl.copy(this).projectOnVector(t),this.sub(rl)}reflect(t){return this.sub(rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gc.prototype.isVector3=!0;var U=gc,rl=new U,oh=new Ee,xc=class xc{constructor(t,e,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c)}set(t,e,i,n,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=n[0],x=n[3],p=n[6],y=n[1],w=n[4],S=n[7],T=n[2],v=n[5],m=n[8];return s[0]=a*_+o*y+l*T,s[3]=a*x+o*w+l*v,s[6]=a*p+o*S+l*m,s[1]=c*_+h*y+u*T,s[4]=c*x+h*w+u*v,s[7]=c*p+h*S+u*m,s[2]=d*_+f*y+g*T,s[5]=d*x+f*w+g*v,s[8]=d*p+f*S+g*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,g=e*u+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(n*c-h*i)*_,t[2]=(o*i-n*a)*_,t[3]=d*_,t[4]=(h*e-n*l)*_,t[5]=(n*s-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(al.makeScale(t,e)),this}rotate(t){return Ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(al.makeRotation(-t)),this}translate(t,e){return Ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};xc.prototype.isMatrix3=!0;var Ot=xc,al=new Ot,lh=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Id(){let r={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ie&&(n.r=en(n.r),n.g=en(n.g),n.b=en(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ie&&(n.r=hs(n.r),n.g=hs(n.g),n.b=hs(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ci?Zs:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Ys]:{primaries:t,whitePoint:i,transfer:Zs,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:i,transfer:ie,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),r}var Jt=Id();function en(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function hs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Jn,Ea=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Jn===void 0&&(Jn=Ks("canvas")),Jn.width=t.width,Jn.height=t.height;let n=Jn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Jn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ks("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=en(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(en(e[i]/255)*255):e[i]=en(e[i]);return{data:e,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pd=0,gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(ol(n[a].image)):s.push(ol(n[a]))}else s=ol(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function ol(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ea.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}var Ld=0,ll=new U,Je=class r extends Oi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=Ni,n=Ni,s=oe,a=oi,o=pe,l=Qe,c=r.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Es(),this.name="",this.source=new gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ll).x}get height(){return this.source.getSize(ll).y}get depth(){return this.source.getSize(ll).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Pt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Pt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fs:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fs:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Jl;Je.DEFAULT_ANISOTROPY=1;var _c=class _c{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Zt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],x=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+x)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,S=(f+1)/2,T=(p+1)/2,v=(h+d)/4,m=(u+_)/4,E=(g+x)/4;return w>S&&w>T?w<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(w),n=v/i,s=m/i):S>T?S<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(S),i=v/n,s=E/n):T<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(T),i=m/s,n=E/s),this.set(i,n,s,e),this}let y=Math.sqrt((x-g)*(x-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(x-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_c.prototype.isVector4=!0;var zt=_c,Ta=class extends Oi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new zt(0,0,t,e),this.scissorTest=!1,this.viewport=new zt(0,0,t,e),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new Je({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new gs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends Ta{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Js=class extends Je{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ae,this.minFilter=ae,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends Je{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ae,this.minFilter=ae,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Va=class Va{constructor(t,e,i,n,s,a,o,l,c,h,u,d,f,g,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c,h,u,d,f,g,_,x)}set(t,e,i,n,s,a,o,l,c,h,u,d,f,g,_,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Va().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/$n.setFromMatrixColumn(t,0).length(),s=1/$n.setFromMatrixColumn(t,1).length(),a=1/$n.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dd,t,Nd)}lookAt(t,e,i){let n=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),mn.crossVectors(i,ni),mn.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),mn.crossVectors(i,ni)),mn.normalize(),Hr.crossVectors(ni,mn),n[0]=mn.x,n[4]=Hr.x,n[8]=ni.x,n[1]=mn.y,n[5]=Hr.y,n[9]=ni.y,n[2]=mn.z,n[6]=Hr.z,n[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],x=i[10],p=i[14],y=i[3],w=i[7],S=i[11],T=i[15],v=n[0],m=n[4],E=n[8],I=n[12],R=n[1],N=n[5],F=n[9],D=n[13],G=n[2],V=n[6],J=n[10],O=n[14],Q=n[3],X=n[7],tt=n[11],pt=n[15];return s[0]=a*v+o*R+l*G+c*Q,s[4]=a*m+o*N+l*V+c*X,s[8]=a*E+o*F+l*J+c*tt,s[12]=a*I+o*D+l*O+c*pt,s[1]=h*v+u*R+d*G+f*Q,s[5]=h*m+u*N+d*V+f*X,s[9]=h*E+u*F+d*J+f*tt,s[13]=h*I+u*D+d*O+f*pt,s[2]=g*v+_*R+x*G+p*Q,s[6]=g*m+_*N+x*V+p*X,s[10]=g*E+_*F+x*J+p*tt,s[14]=g*I+_*D+x*O+p*pt,s[3]=y*v+w*R+S*G+T*Q,s[7]=y*m+w*N+S*V+T*X,s[11]=y*E+w*F+S*J+T*tt,s[15]=y*I+w*D+S*O+T*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],x=t[11],p=t[15],y=l*f-c*d,w=o*f-c*u,S=o*d-l*u,T=a*f-c*h,v=a*d-l*h,m=a*u-o*h;return e*(_*y-x*w+p*S)-i*(g*y-x*T+p*v)+n*(g*w-_*T+p*m)-s*(g*S-_*v+x*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(s*h-o*l)+n*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],x=t[14],p=t[15],y=e*o-i*a,w=e*l-n*a,S=e*c-s*a,T=i*l-n*o,v=i*c-s*o,m=n*c-s*l,E=h*_-u*g,I=h*x-d*g,R=h*p-f*g,N=u*x-d*_,F=u*p-f*_,D=d*p-f*x,G=y*D-w*F+S*N+T*R-v*I+m*E;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/G;return t[0]=(o*D-l*F+c*N)*V,t[1]=(n*F-i*D-s*N)*V,t[2]=(_*m-x*v+p*T)*V,t[3]=(d*v-u*m-f*T)*V,t[4]=(l*R-a*D-c*I)*V,t[5]=(e*D-n*R+s*I)*V,t[6]=(x*S-g*m-p*w)*V,t[7]=(h*m-d*S+f*w)*V,t[8]=(a*F-o*R+c*E)*V,t[9]=(i*R-e*F-s*E)*V,t[10]=(g*v-_*S+p*y)*V,t[11]=(u*S-h*v-f*y)*V,t[12]=(o*I-a*N-l*E)*V,t[13]=(e*N-i*I+n*E)*V,t[14]=(_*w-g*T-x*y)*V,t[15]=(h*T-u*w+d*y)*V,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,g=s*u,_=a*h,x=a*u,p=o*u,y=l*c,w=l*h,S=l*u,T=i.x,v=i.y,m=i.z;return n[0]=(1-(_+p))*T,n[1]=(f+S)*T,n[2]=(g-w)*T,n[3]=0,n[4]=(f-S)*v,n[5]=(1-(d+p))*v,n[6]=(x+y)*v,n[7]=0,n[8]=(g+w)*m,n[9]=(x-y)*m,n[10]=(1-(d+_))*m,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=$n.set(n[0],n[1],n[2]).length(),o=$n.set(n[4],n[5],n[6]).length(),l=$n.set(n[8],n[9],n[10]).length();s<0&&(a=-a),Mi.copy(this);let c=1/a,h=1/o,u=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=u,Mi.elements[9]*=u,Mi.elements[10]*=u,e.setFromRotationMatrix(Mi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,a,o=gi,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),g,_;if(l)g=s/(a-s),_=a*s/(a-s);else if(o===gi)g=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===ps)g=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=gi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),g,_;if(l)g=1/(a-s),_=a/(a-s);else if(o===gi)g=-2/(a-s),_=-(a+s)/(a-s);else if(o===ps)g=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Va.prototype.isMatrix4=!0;var Wt=Va,$n=new U,Mi=new Wt,Dd=new U(0,0,0),Nd=new U(1,1,1),mn=new U,Hr=new U,ni=new U,hh=new Wt,uh=new Ee,$e=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uh.setFromEuler(this),this.setFromQuaternion(uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$e.DEFAULT_ORDER="XYZ";var $s=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ud=0,dh=new U,jn=new Ee,Ki=new Wt,Gr=new U,Bs=new U,Fd=new U,Od=new Ee,fh=new U(1,0,0),ph=new U(0,1,0),mh=new U(0,0,1),gh={type:"added"},Bd={type:"removed"},Qn={type:"childadded",child:null},cl={type:"childremoved",child:null},hl=!0,ul=!0,Xe=class r extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new U,e=new $e,i=new Ee,n=new U(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Ot}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=hl,this.matrixWorldAutoUpdate=ul,this.matrixWorldNeedsUpdate=!1,this.layers=new $s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return jn.setFromAxisAngle(t,e),this.quaternion.multiply(jn),this}rotateOnWorldAxis(t,e){return jn.setFromAxisAngle(t,e),this.quaternion.premultiply(jn),this}rotateX(t){return this.rotateOnAxis(fh,t)}rotateY(t){return this.rotateOnAxis(ph,t)}rotateZ(t){return this.rotateOnAxis(mh,t)}translateOnAxis(t,e){return dh.copy(t).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fh,t)}translateY(t){return this.translateOnAxis(ph,t)}translateZ(t){return this.translateOnAxis(mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Gr.copy(t):Gr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Bs,Gr,this.up):Ki.lookAt(Gr,Bs,this.up),this.quaternion.setFromRotationMatrix(Ki),n&&(Ki.extractRotation(n.matrixWorld),jn.setFromRotationMatrix(Ki),this.quaternion.premultiply(jn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gh),Qn.child=t,this.dispatchEvent(Qn),Qn.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bd),cl.child=t,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gh),Qn.child=t,this.dispatchEvent(Qn),Qn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,Fd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Od,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ul}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ul=t}};Xe.DEFAULT_UP=new U(0,1,0);var zn=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},zd={type:"move"},xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,i),p=this._getHandJoint(c,_);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zd)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new zn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Nn={h:0,s:0,l:0};function dl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var It=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Jt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Jt.workingColorSpace){if(t=Ad(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=dl(a,s,t+1/3),this.g=dl(a,s,t),this.b=dl(a,s,t-1/3)}return Jt.colorSpaceToWorking(this,n),this}setStyle(t,e=Fe){function i(s){s!==void 0&&parseFloat(s)<1&&Pt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Pt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let i=yu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=en(t.r),this.g=en(t.g),this.b=en(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return Jt.workingToColorSpace(We.copy(this),t),Math.round(Zt(We.r*255,0,255))*65536+Math.round(Zt(We.g*255,0,255))*256+Math.round(Zt(We.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(We.copy(this),e);let i=We.r,n=We.g,s=We.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Fe){Jt.workingToColorSpace(We.copy(this),t);let e=We.r,i=We.g,n=We.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(Nn),Si.s===0&&(Si.h=Nn.h),Nn.s===0&&(Nn.h=Si.h);let i=sl(Si.h,Nn.h,e),n=sl(Si.s,Nn.s,e),s=sl(Si.l,Nn.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new It;It.NAMES=yu;var kn=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $e,this.environmentIntensity=1,this.environmentRotation=new $e,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bi=new U,Ji=new U,fl=new U,$i=new U,ts=new U,es=new U,xh=new U,pl=new U,ml=new U,gl=new U,xl=new zt,_l=new zt,vl=new zt,js=class r{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),bi.subVectors(t,e),n.cross(bi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){bi.subVectors(n,e),Ji.subVectors(i,e),fl.subVectors(t,e);let a=bi.dot(bi),o=bi.dot(Ji),l=bi.dot(fl),c=Ji.dot(Ji),h=Ji.dot(fl),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$i.x),l.addScaledVector(a,$i.y),l.addScaledVector(o,$i.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return xl.setScalar(0),_l.setScalar(0),vl.setScalar(0),xl.fromBufferAttribute(t,e),_l.fromBufferAttribute(t,i),vl.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(xl,s.x),a.addScaledVector(_l,s.y),a.addScaledVector(vl,s.z),a}static isFrontFacing(t,e,i,n){return bi.subVectors(i,e),Ji.subVectors(t,e),bi.cross(Ji).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),bi.cross(Ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;ts.subVectors(n,i),es.subVectors(s,i),pl.subVectors(t,i);let l=ts.dot(pl),c=es.dot(pl);if(l<=0&&c<=0)return e.copy(i);ml.subVectors(t,n);let h=ts.dot(ml),u=es.dot(ml);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ts,a);gl.subVectors(t,s);let f=ts.dot(gl),g=es.dot(gl);if(g>=0&&f<=g)return e.copy(s);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(es,o);let x=h*g-f*u;if(x<=0&&u-h>=0&&f-g>=0)return xh.subVectors(s,n),o=(u-h)/(u-h+(f-g)),e.copy(n).addScaledVector(xh,o);let p=1/(x+_+d);return a=_*p,o=d*p,e.copy(i).addScaledVector(ts,a).addScaledVector(es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wi):wi.fromBufferAttribute(s,a),wi.applyMatrix4(t.matrixWorld),this.expandByPoint(wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vr.copy(i.boundingBox)),Vr.applyMatrix4(t.matrixWorld),this.union(Vr)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,wi),wi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(zs),Wr.subVectors(this.max,zs),is.subVectors(t.a,zs),ns.subVectors(t.b,zs),ss.subVectors(t.c,zs),!yl(kd,is,ns,ss,Wr)))return!1;gn.subVectors(ns,is),xn.subVectors(ss,ns),Un.subVectors(is,ss);let e=[0,-gn.z,gn.y,0,-xn.z,xn.y,0,-Un.z,Un.y,gn.z,0,-gn.x,xn.z,0,-xn.x,Un.z,0,-Un.x,-gn.y,gn.x,0,-xn.y,xn.x,0,-Un.y,Un.x,0];return yl(e,is,ns,ss,Wr)?(Xr.crossVectors(gn,xn),e=[Xr.x,Xr.y,Xr.z],yl(e,is,ns,ss,Wr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ji=[new U,new U,new U,new U,new U,new U,new U,new U],wi=new U,Vr=new Ti,is=new U,ns=new U,ss=new U,gn=new U,xn=new U,Un=new U,zs=new U,Wr=new U,Xr=new U,Fn=new U,kd=[1,0,0,0,1,0,0,0,1];function yl(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){Fn.fromArray(r,s);let o=n.x*Math.abs(Fn.x)+n.y*Math.abs(Fn.y)+n.z*Math.abs(Fn.z),l=t.dot(Fn),c=e.dot(Fn),h=i.dot(Fn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Re=new U,qr=new kt,Hd=0,ne=class extends Oi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=mu,this.updateRanges=[],this.gpuType=Ye,this.version=0,this._normalizationScale=t!==void 0?hc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)qr.fromBufferAttribute(this,e),qr.applyMatrix3(t),this.setXY(e,qr.x,qr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Cd(t,this.array)}};var Qs=class extends ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var tr=class extends ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var be=class extends ne{constructor(t,e,i){super(new Float32Array(t),e,i)}},Gd=new Ti,ks=new U,Ml=new U,xi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Gd.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ks.subVectors(t,this.center);let e=ks.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ks,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ml.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ks.copy(t.center).add(Ml)),this.expandByPoint(ks.copy(t.center).sub(Ml))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vd=0,mi=new Wt,Sl=new Xe,rs=new U,si=new Ti,Hs=new Ti,Li=new U,Yr=new U,Zr=new U,Ce=class r extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wd(t)?tr:Qs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ot().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,i){return mi.makeTranslation(t,e,i),this.applyMatrix4(mi),this}scale(t,e,i){return mi.makeScale(t,e,i),this.applyMatrix4(mi),this}lookAt(t){return Sl.lookAt(t),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];si.setFromBufferAttribute(s),this.morphTargetsRelative?(Yr.addVectors(this.boundingBox.min,si.min),Zr.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Yr),this.boundingBox.expandByPoint(Zr)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(Yr.addVectors(si.min,Hs.min),Zr.addVectors(si.max,Hs.max),si.expandByPoint(Yr),si.expandByPoint(Zr)):(si.expandByPoint(Hs.min),si.expandByPoint(Hs.max))}si.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)Li.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Li));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Li.fromBufferAttribute(o,c),l&&(rs.fromBufferAttribute(t,c),Li.add(rs)),n=Math.max(n,i.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ne(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new U,l[I]=new U;let h=new U,u=new U,d=new U,f=new kt,g=new kt,_=new kt,x=new U,p=new U;function y(I,R,N){c[I]=c[R]=c[N]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,N),f.fromBufferAttribute(s,I),g.fromBufferAttribute(s,R),_.fromBufferAttribute(s,N),u.sub(h),d.sub(h),g.sub(f),_.sub(f);let F=1/(g.x*_.y-_.x*g.y);isFinite(F)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(F),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(F),o[I].add(x),o[R].add(x),o[N].add(x),l[I].add(p),l[R].add(p),l[N].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,R=w.length;I<R;++I){let N=w[I],F=N.start,D=N.count;for(let G=F,V=Math.min(t.count,F+D);G<V;G+=3)y(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let S=new U,T=new U,v=new U,m=new U;function E(I){v.fromBufferAttribute(n,I),m.copy(v);let R=o[I];S.copy(R),S.sub(v.multiplyScalar(v.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),T.crossVectors(m,R);let F=T.dot(l[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,F)}for(let I=0,R=i.count;I<R;++I)c[I]&&E(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new U,s=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),x=t.getX(d+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,x),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,x),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Li.fromBufferAttribute(t,e),Li.normalize(),t.setXYZ(e,Li.x,Li.y,Li.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,x=l.length;_<x;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ne(d,h,u)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var bl=new U,Wd=new U,Xd=new Ot,Ei=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=bl.subVectors(i,e).cross(Wd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(bl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Xd.getNormalMatrix(t),n=this.coplanarPoint(bl).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qd=0,nn=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=bs,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=_r,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ma,this.stencilZFail=ma,this.stencilZPass=ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Pt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Pt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ei().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new kt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Qi=new U,wl=new U,Kr=new U,Jr=new U,er=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qi.copy(this.origin).addScaledVector(this.direction,e),Qi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){wl.copy(t).add(e).multiplyScalar(.5),Kr.copy(e).sub(t).normalize(),Jr.copy(this.origin).sub(wl);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Kr),o=Jr.dot(this.direction),l=-Jr.dot(Kr),c=Jr.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(wl).addScaledVector(Kr,d),f}intersectSphere(t,e){if(t.radius<0)return null;Qi.subVectors(t.center,this.origin);let i=Qi.dot(this.direction),n=Qi.dot(Qi)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Qi)!==null}intersectTriangle(t,e,i,n,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,x=e.z-a.z,p=i.x-a.x,y=i.y-a.y,w=i.z-a.z,S=Math.abs(l),T=Math.abs(c),v=Math.abs(h),m,E,I,R,N,F,D,G,V,J,O,Q;if(S>=T&&S>=v?(I=l,F=u,V=g,Q=p,l>=0?(m=c,E=h,R=d,N=f,D=_,G=x,J=y,O=w):(m=h,E=c,R=f,N=d,D=x,G=_,J=w,O=y)):T>=v?(I=c,F=d,V=_,Q=y,c>=0?(m=h,E=l,R=f,N=u,D=x,G=g,J=w,O=p):(m=l,E=h,R=u,N=f,D=g,G=x,J=p,O=w)):(I=h,F=f,V=x,Q=w,h>=0?(m=l,E=c,R=u,N=d,D=g,G=_,J=p,O=y):(m=c,E=l,R=d,N=u,D=_,G=g,J=y,O=p)),I===0)return null;let X=m/I,tt=E/I,pt=1/I,yt=R-X*F,Gt=N-tt*F,Z=D-X*V,ut=G-tt*V,vt=J-X*Q,At=O-tt*Q,ft=vt*ut-At*Z,Lt=yt*At-Gt*vt,le=Z*Gt-ut*yt;if(n){if(ft<0||Lt<0||le<0)return null}else if((ft<0||Lt<0||le<0)&&(ft>0||Lt>0||le>0))return null;let Rt=ft+Lt+le;if(Rt===0)return null;let jt=pt*(ft*F+Lt*V+le*Q);return(Rt>0?jt<0:jt>0)?null:this.at(jt/Rt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vn=class extends nn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_h=new Wt,On=new er,$r=new xi,vh=new U,jr=new U,Qr=new U,ta=new U,yh=new U,Mh=new U,Sh=new U,ea=new kt,ia=new kt,na=new kt,El=new zt,sa=new zt,bh=new U,ra=new U,fe=class extends Xe{constructor(t=new Ce,e=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(a&&l){sa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(El.fromBufferAttribute(a[c],e),o?sa.addScaledVector(El,u):sa.addScaledVector(El.sub(i),u))}i.add(sa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$r.copy(i.boundingSphere),$r.applyMatrix4(s),On.copy(t.ray).recast(t.near),!($r.containsPoint(On.origin)===!1&&(On.intersectSphere($r,vh)===null||On.origin.distanceToSquared(vh)>(t.far-t.near)**2))&&(_h.copy(s).invert(),On.copy(t.ray).applyMatrix4(_h),!(i.boundingBox!==null&&On.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,On)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let x=d[g],p=a[x.materialIndex],y=Math.max(x.start,f.start),w=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let S=y,T=w;S<T;S+=3){let v=o.getX(S),m=o.getX(S+1),E=o.getX(S+2);n=aa(this,p,t,i,c,h,u,v,m,E),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=x.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let x=g,p=_;x<p;x+=3){let y=o.getX(x),w=o.getX(x+1),S=o.getX(x+2);n=aa(this,a,t,i,c,h,u,y,w,S),n&&(n.faceIndex=Math.floor(x/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let x=d[g],p=a[x.materialIndex],y=Math.max(x.start,f.start),w=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let S=y,T=w;S<T;S+=3){let v=S,m=S+1,E=S+2;n=aa(this,p,t,i,c,h,u,v,m,E),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=x.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let x=g,p=_;x<p;x+=3){let y=x,w=x+1,S=x+2;n=aa(this,a,t,i,c,h,u,y,w,S),n&&(n.faceIndex=Math.floor(x/3),e.push(n))}}}};function Yd(r,t,e,i,n,s,a,o){let l;if(t.side===je?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===Bi,o),l===null)return null;ra.copy(o),ra.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(ra);return c<e.near||c>e.far?null:{distance:c,point:ra.clone(),object:r}}function aa(r,t,e,i,n,s,a,o,l,c){r.getVertexAttribute("position",o,jr),r.getVertexAttribute("position",l,Qr),r.getVertexAttribute("position",c,ta);let h=Yd(r,t,e,i,jr,Qr,ta,bh);if(h){let u=new U;js.getBarycoord(bh,jr,Qr,ta,u),n&&(r.getVertexAttribute("uv",o,ea),r.getVertexAttribute("uv",l,ia),r.getVertexAttribute("uv",c,na),h.uv=new kt().addScaledVector(ea,u.x).addScaledVector(ia,u.y).addScaledVector(na,u.z)),s&&(r.getVertexAttribute("uv1",o,ea),r.getVertexAttribute("uv1",l,ia),r.getVertexAttribute("uv1",c,na),h.uv1=new kt().addScaledVector(ea,u.x).addScaledVector(ia,u.y).addScaledVector(na,u.z)),a&&(r.getVertexAttribute("normal",o,yh),r.getVertexAttribute("normal",l,Mh),r.getVertexAttribute("normal",c,Sh),h.normal=new U().addScaledVector(yh,u.x).addScaledVector(Mh,u.y).addScaledVector(Sh,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};js.getNormal(jr,Qr,ta,d.normal),h.face=d,h.barycoord=u}return h}var Gs=new zt,wh=new zt,Eh=new zt,Th=new zt,Vs=new zt,oa=new U,Tl=new xi,Ah=new Wt,Al=new er,ir=class extends fe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cl,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ti),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,oa),this.boundingBox.expandByPoint(oa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,oa),this.boundingSphere.expandByPoint(oa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tl.copy(this.boundingSphere),Tl.applyMatrix4(n),t.ray.intersectsSphere(Tl)!==!1&&(Ah.copy(n).invert(),Al.copy(t.ray).applyMatrix4(Ah),!(this.boundingBox!==null&&Al.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Al)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(Vs.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,Vs),i.x=Vs.x,i.y=Vs.y,i.z=Vs.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new zt,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Cl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ru?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;wh.fromBufferAttribute(n.attributes.skinIndex,t),Eh.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(Gs.copy(e),e.set(0,0,0,0)):(Gs.set(e.x,e.y,e.z,1),e.set(0,0,0)),Gs.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=Eh.getComponent(s);if(a!==0){let o=wh.getComponent(s);Th.copy(Gs).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(Th,a)}}return e.isVector4&&(e.w=Gs.w),e.applyMatrix4(this.bindMatrixInverse)}},_s=class extends Xe{constructor(){super(),this.isBone=!0,this.type="Bone"}},we=class extends Je{constructor(t=null,e=1,i=1,n,s,a,o,l,c=ae,h=ae,u,d){super(null,a,o,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rh=new Wt,Zd=new Wt,nr=class r{constructor(t=[],e=[]){this.uuid=Es(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Pt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Wt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,a=t.length;s<a;s++){let o=t[s]?t[s].matrixWorld:Zd;Rh.multiplyMatrices(o,e[s]),Rh.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new we(e,t,t,pe,Ye);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let s=t.bones[i],a=e[s];a===void 0&&(Pt("Skeleton: No bone found with UUID:",s),a=new _s),this.bones.push(a),this.boneInverses.push(new Wt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,s=e.length;n<s;n++){let a=e[n];t.bones.push(a.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},sn=class extends ne{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},as=new Wt,Ch=new Wt,la=[],Ih=new Ti,Kd=new Wt,Ws=new fe,Xs=new xi,yn=class extends fe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Kd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,as),Ih.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(Ih)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,as),Xs.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(i),t.ray.intersectsSphere(Xs)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,as),Ch.multiplyMatrices(i,as),Ws.matrixWorld=Ch,Ws.raycast(t,la);for(let a=0,o=la.length;a<o;a++){let l=la[a];l.instanceId=s,l.object=this,e.push(l)}la.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new sn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new we(new Float32Array(n*this.count),n,this.count,Ja,Ye));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Bn=new xi,Jd=new kt(.5,.5),ca=new U,Mn=class{constructor(t=new Ei,e=new Ei,i=new Ei,n=new Ei,s=new Ei,a=new Ei){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gi,i=!1){let n=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],_=s[9],x=s[10],p=s[11],y=s[12],w=s[13],S=s[14],T=s[15];if(n[0].setComponents(c-a,f-h,p-g,T-y).normalize(),n[1].setComponents(c+a,f+h,p+g,T+y).normalize(),n[2].setComponents(c+o,f+u,p+_,T+w).normalize(),n[3].setComponents(c-o,f-u,p-_,T-w).normalize(),i)n[4].setComponents(l,d,x,S).normalize(),n[5].setComponents(c-l,f-d,p-x,T-S).normalize();else if(n[4].setComponents(c-l,f-d,p-x,T-S).normalize(),e===gi)n[5].setComponents(c+l,f+d,p+x,T+S).normalize();else if(e===ps)n[5].setComponents(l,d,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bn)}intersectsSprite(t){Bn.center.set(0,0,0);let e=Jd.distanceTo(t.center);return Bn.radius=.7071067811865476+e,Bn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ca.x=n.normal.x>0?t.max.x:t.min.x,ca.y=n.normal.y>0?t.max.y:t.min.y,ca.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ca)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ph=new Wt,Ra=class r{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];Ph.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new Mn),i[n].setFromProjectionMatrix(Ph,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Mn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new r().copy(this)}};var sr=class extends Je{constructor(t=[],e=ln,i,n,s,a,o,l,c,h){super(t,e,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rr=class extends Je{constructor(t,e,i,n,s,a,o,l,c){super(t,e,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rn=class extends Je{constructor(t,e,i=Ai,n,s,a,o=ae,l=ae,c,h=Fi,u=1){if(h!==Fi&&h!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ar=class extends rn{constructor(t,e=Ai,i=ln,n,s,a=ae,o=ae,l,c=Fi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},or=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vs=class r extends Ce{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,s,0),g("z","y","x",1,-1,i,e,-t,a,s,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(u,2));function g(_,x,p,y,w,S,T,v,m,E,I){let R=S/m,N=T/E,F=S/2,D=T/2,G=v/2,V=m+1,J=E+1,O=0,Q=0,X=new U;for(let tt=0;tt<J;tt++){let pt=tt*N-D;for(let yt=0;yt<V;yt++){let Gt=yt*R-F;X[_]=Gt*y,X[x]=pt*w,X[p]=G,c.push(X.x,X.y,X.z),X[_]=0,X[x]=0,X[p]=v>0?1:-1,h.push(X.x,X.y,X.z),u.push(yt/m),u.push(1-tt/E),O+=1}}for(let tt=0;tt<E;tt++)for(let pt=0;pt<m;pt++){let yt=d+pt+V*tt,Gt=d+pt+V*(tt+1),Z=d+(pt+1)+V*(tt+1),ut=d+(pt+1)+V*tt;l.push(yt,Gt,ut),l.push(Gt,Z,ut),Q+=6}o.addGroup(f,Q,I),f+=Q,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ca=class r extends Ce{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],a=[];o(n),c(i),h(),this.setAttribute("position",new be(s,3)),this.setAttribute("normal",new be(s.slice(),3)),this.setAttribute("uv",new be(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let w=new U,S=new U,T=new U;for(let v=0;v<e.length;v+=3)f(e[v+0],w),f(e[v+1],S),f(e[v+2],T),l(w,S,T,y)}function l(y,w,S,T){let v=T+1,m=[];for(let E=0;E<=v;E++){m[E]=[];let I=y.clone().lerp(S,E/v),R=w.clone().lerp(S,E/v),N=v-E;for(let F=0;F<=N;F++)F===0&&E===v?m[E][F]=I:m[E][F]=I.clone().lerp(R,F/N)}for(let E=0;E<v;E++)for(let I=0;I<2*(v-E)-1;I++){let R=Math.floor(I/2);I%2===0?(d(m[E][R+1]),d(m[E+1][R]),d(m[E][R])):(d(m[E][R+1]),d(m[E+1][R+1]),d(m[E+1][R]))}}function c(y){let w=new U;for(let S=0;S<s.length;S+=3)w.x=s[S+0],w.y=s[S+1],w.z=s[S+2],w.normalize().multiplyScalar(y),s[S+0]=w.x,s[S+1]=w.y,s[S+2]=w.z}function h(){let y=new U;for(let w=0;w<s.length;w+=3){y.x=s[w+0],y.y=s[w+1],y.z=s[w+2];let S=x(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;a.push(S,1-T)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let w=a[y+0],S=a[y+2],T=a[y+4],v=Math.max(w,S,T),m=Math.min(w,S,T);v>.9&&m<.1&&(w<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,w){let S=y*3;w.x=t[S+0],w.y=t[S+1],w.z=t[S+2]}function g(){let y=new U,w=new U,S=new U,T=new U,v=new kt,m=new kt,E=new kt;for(let I=0,R=0;I<s.length;I+=9,R+=6){y.set(s[I+0],s[I+1],s[I+2]),w.set(s[I+3],s[I+4],s[I+5]),S.set(s[I+6],s[I+7],s[I+8]),v.set(a[R+0],a[R+1]),m.set(a[R+2],a[R+3]),E.set(a[R+4],a[R+5]),T.copy(y).add(w).add(S).divideScalar(3);let N=x(T);_(v,R+0,y,N),_(m,R+2,w,N),_(E,R+4,S,N)}}function _(y,w,S,T){T<0&&y.x===1&&(a[w]=y.x-1),S.x===0&&S.z===0&&(a[w]=T/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var lr=class r extends Ca{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var an=class r extends Ce{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],_=[],x=[];for(let p=0;p<h;p++){let y=p*d-a;for(let w=0;w<c;w++){let S=w*u-s;g.push(S,-y,0),_.push(0,0,1),x.push(w/o),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let w=y+c*p,S=y+c*(p+1),T=y+1+c*(p+1),v=y+1+c*p;f.push(w,S,v),f.push(S,T,v)}this.setIndex(f),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(_,3)),this.setAttribute("uv",new be(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var cr=class extends nn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new It(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Zn(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(Lh(n))n.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Lh(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Ze(r){let t={};for(let e=0;e<r.length;e++){let i=Zn(r[e]);for(let n in i)t[n]=i[n]}return t}function Lh(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function $d(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function uc(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var Mu={clone:Zn,merge:Ze},jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends nn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jd,this.fragmentShader=Qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zn(t.uniforms),this.uniformsGroups=$d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new It().setHex(n.value);break;case"v2":this.uniforms[i].value=new kt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new U().fromArray(n.value);break;case"v4":this.uniforms[i].value=new zt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ot().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Wt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ia=class extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},on=class extends nn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $e,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ys=class extends nn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pa=class extends nn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function os(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function ha(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Sn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},La=class extends Sn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ll:s=t,o=2*e-i;break;case Dl:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ll:a=t,l=2*i-e;break;case Dl:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(n-e),_=g*g,x=_*g,p=-d*x+2*d*_-d*g,y=(1+d)*x+(-1.5-2*d)*_+(-.5+d)*g+1,w=(-1-f)*x+(1.5+f)*_+.5*g,S=f*x-f*_;for(let T=0;T!==o;++T)s[T]=p*a[h+T]+y*a[c+T]+w*a[l+T]+S*a[u+T];return s}},Da=class extends Sn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},Na=class extends Sn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ua=class extends Sn{interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(n-e),_=1-g;for(let x=0;x!==o;++x)s[x]=a[c+x]*_+a[l+x]*g;return s}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let _=a[c+g],x=a[l+g],p=f*d+g*2,y=u[p],w=u[p+1],S=t*d+g*2,T=h[S],v=h[S+1],m=ef(i,e,y,T,n);s[g]=Su(m,_,w,v,x)}return s}};function Su(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function tf(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function ef(r,t,e,i,n){let s=(r-t)/(n-t);for(let a=0;a<8;a++){let o=Su(s,t,e,i,n)-r;if(Math.abs(o)<1e-10)break;let l=tf(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var ai=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=os(e,this.TimeBufferType),this.values=os(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:os(t.times,Array),values:os(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),ha(t.settings)&&(i.settings={inTangents:os(t.settings.inTangents,Array),outTangents:os(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ua(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qs:e=this.InterpolantFactoryMethodDiscrete;break;case ba:e=this.InterpolantFactoryMethodLinear;break;case pa:e=this.InterpolantFactoryMethodSmooth;break;case Il:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return pa;case this.InterpolantFactoryMethodBezier:return Il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;ha(this.settings)&&(Dh(this.settings.inTangents,t),Dh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;ha(this.settings)&&(Nh(this.settings.inTangents,t),Nh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ut("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ut("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Td(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Ut("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===pa,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,ha(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Dh(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function Nh(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=ba;var bn=class extends ai{constructor(t,e,i){super(t,e,i)}};bn.prototype.ValueTypeName="bool";bn.prototype.ValueBufferType=Array;bn.prototype.DefaultInterpolation=qs;bn.prototype.InterpolantFactoryMethodLinear=void 0;bn.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}};Fa.prototype.ValueTypeName="color";var Oa=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}};Oa.prototype.ValueTypeName="number";var Ba=class extends Sn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ee.slerpFlat(s,0,a,c-o,a,c,l);return s}},hr=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}};hr.prototype.ValueTypeName="quaternion";hr.prototype.InterpolantFactoryMethodSmooth=void 0;var wn=class extends ai{constructor(t,e,i){super(t,e,i)}};wn.prototype.ValueTypeName="string";wn.prototype.ValueBufferType=Array;wn.prototype.DefaultInterpolation=qs;wn.prototype.InterpolantFactoryMethodLinear=void 0;wn.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}};za.prototype.ValueTypeName="vector";var ka=class{constructor(t,e,i){let n=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bu=new ka,Ha=class{constructor(t){this.manager=t!==void 0?t:bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur=class extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Rl=new Wt,Uh=new U,Fh=new U,dr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=Qe,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mn,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Uh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uh),Fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Rl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Rl,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;t.coordinateSystem===ps||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ua=new U,da=new Ee,Di=new U,fr=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ua,da,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,Di.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ua,da,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,Di.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},_n=new U,Oh=new kt,Bh=new kt,Oe=class extends fr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(nl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){_n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_n.x,_n.y).multiplyScalar(-t/_n.z),_n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_n.x,_n.y).multiplyScalar(-t/_n.z)}getViewSize(t,e){return this.getViewBounds(t,Oh,Bh),e.subVectors(Bh,Oh)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(nl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Nl=class extends dr{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0}},pr=class extends ur{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Nl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},mr=class extends fr{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ul=class extends dr{constructor(){super(new mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hn=class extends ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Ul}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var En=class extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ls=-90,cs=1,Ms=class extends Xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Oe(ls,cs,t,e);n.layers=this.layers,this.add(n);let s=new Oe(ls,cs,t,e);s.layers=this.layers,this.add(s);let a=new Oe(ls,cs,t,e);a.layers=this.layers,this.add(a);let o=new Oe(ls,cs,t,e);o.layers=this.layers,this.add(o);let l=new Oe(ls,cs,t,e);l.layers=this.layers,this.add(l);let c=new Oe(ls,cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===gi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ps)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,n),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ga=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var dc="\\[\\]\\.:\\/",nf=new RegExp("["+dc+"]","g"),fc="[^"+dc+"]",sf="[^"+dc.replace("\\.","")+"]",rf=/((?:WC+[\/:])*)/.source.replace("WC",fc),af=/(WCOD+)?/.source.replace("WCOD",sf),of=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fc),lf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fc),cf=new RegExp("^"+rf+af+of+lf+"$"),hf=["material","materials","bones","map"],fa=["__proto__","constructor","prototype"],Fl=class{constructor(t,e,i){let n=i||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},de=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nf,"")}static parseTrackName(t){let e=cf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);hf.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(fa.includes(i)||fa.includes(e.objectIndex)||fa.includes(n)||fa.includes(s)){Ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){Ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=Fl;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Px=new Float32Array(1);var vc=class vc{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};vc.prototype.isMatrix2=!0;var Ol=vc;var tn=uf();function uf(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}function df(r){Math.abs(r)>65504&&Pt("DataUtils.toHalfFloat(): Value out of range."),r=Zt(r,-65504,65504),tn.floatView[0]=r;let t=tn.uint32View[0],e=t>>23&511;return tn.baseTable[e]+((t&8388607)>>tn.shiftTable[e])}function ff(r){let t=r>>10;return tn.uint32View[0]=tn.mantissaTable[tn.offsetTable[t]+(r&1023)]+tn.exponentTable[t],tn.floatView[0]}var gr=class{static toHalfFloat(t){return df(t)}static fromHalfFloat(t){return ff(t)}};function pc(r,t,e,i){let n=pf(i);switch(e){case ic:return r*t;case Ja:return r*t/n.components*n.byteLength;case $a:return r*t/n.components*n.byteLength;case Ri:return r*t*2/n.components*n.byteLength;case ja:return r*t*2/n.components*n.byteLength;case nc:return r*t*3/n.components*n.byteLength;case pe:return r*t*4/n.components*n.byteLength;case Qa:return r*t*4/n.components*n.byteLength;case yr:case Mr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Sr:case br:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case eo:case no:return Math.max(r,16)*Math.max(t,8)/4;case to:case io:return Math.max(r,8)*Math.max(t,8)/2;case so:case ro:case oo:case lo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ao:case wr:case co:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ho:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case uo:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case fo:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case po:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case mo:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case go:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case xo:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case _o:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case vo:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case yo:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case So:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case bo:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case wo:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Eo:case To:case Ao:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Ro:case Co:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Er:case Io:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pf(r){switch(r){case Qe:case jl:return{byteLength:1,components:1};case ws:case Ql:case li:return{byteLength:2,components:1};case Za:case Ka:return{byteLength:2,components:4};case Ai:case Ya:case Ye:return{byteLength:4,components:1};case tc:case ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Xu(){let r=null,t=!1,e=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function gf(r){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=r.HALF_FLOAT;else if(h instanceof Uint16Array)g=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=r.SHORT;else if(h instanceof Uint32Array)g=r.UNSIGNED_INT;else if(h instanceof Int32Array)g=r.INT;else if(h instanceof Int8Array)g=r.BYTE;else if(h instanceof Uint8Array)g=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(r.bindBuffer(h,l),d.length===0)r.bufferSubData(h,0,u);else{d.sort(n);let f=0;for(let g=1;g<d.length;g++){let _=d[f],x=d[g];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,d[f]=x)}d.length=f+1;for(let g=0,_=d.length;g<_;g++){let x=d[g];r.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_f=`#ifdef USE_ALPHAHASH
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
#endif`,vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bf=`#ifdef USE_AOMAP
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
#endif`,wf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ef=`#ifdef USE_BATCHING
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
#endif`,Tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,If=`#ifdef USE_IRIDESCENCE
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
#endif`,Pf=`#ifdef USE_BUMPMAP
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
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kf=`#define PI 3.141592653589793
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
} // validated`,Hf=`vec3 transformedNormal = objectNormal;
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
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,np=`#ifdef USE_GRADIENTMAP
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
}`,sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,op=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lp=`#ifdef USE_ANISOTROPY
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
#endif`,cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fp=`PhysicalMaterial material;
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
#endif`,pp=`uniform sampler2D dfgLUT;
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
}`,mp=`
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
#endif`,gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_p=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tp=`#if defined( USE_POINTS_UV )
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
#endif`,Ap=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ip=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lp=`#ifdef USE_MORPHTARGETS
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
#endif`,Dp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Np=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zp=`#ifdef USE_NORMALMAP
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
#endif`,kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,em=`float getShadowMask() {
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
}`,im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,um=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xm=`uniform sampler2D t2D;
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform float backgroundBlurriness;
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`#include <common>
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
}`,bm=`#if DEPTH_PACKING == 3200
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
}`,wm=`#define DISTANCE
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
}`,Em=`#define DISTANCE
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`uniform float scale;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Lm=`#define LAMBERT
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
}`,Dm=`#define LAMBERT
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
}`,Nm=`#define MATCAP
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
}`,Um=`#define MATCAP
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
}`,Fm=`#define NORMAL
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
}`,Om=`#define NORMAL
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
}`,Bm=`#define PHONG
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
}`,zm=`#define PHONG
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
}`,km=`#define STANDARD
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
}`,Hm=`#define STANDARD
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
}`,Gm=`#define TOON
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
}`,Vm=`#define TOON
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
}`,Wm=`uniform float size;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,Ym=`uniform vec3 color;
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
}`,Zm=`uniform float rotation;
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
}`,Km=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:xf,alphahash_pars_fragment:_f,alphamap_fragment:vf,alphamap_pars_fragment:yf,alphatest_fragment:Mf,alphatest_pars_fragment:Sf,aomap_fragment:bf,aomap_pars_fragment:wf,batching_pars_vertex:Ef,batching_vertex:Tf,begin_vertex:Af,beginnormal_vertex:Rf,bsdfs:Cf,iridescence_fragment:If,bumpmap_pars_fragment:Pf,clipping_planes_fragment:Lf,clipping_planes_pars_fragment:Df,clipping_planes_pars_vertex:Nf,clipping_planes_vertex:Uf,color_fragment:Ff,color_pars_fragment:Of,color_pars_vertex:Bf,color_vertex:zf,common:kf,defaultnormal_vertex:Hf,displacementmap_pars_vertex:Gf,displacementmap_vertex:Vf,emissivemap_fragment:Wf,emissivemap_pars_fragment:Xf,colorspace_fragment:qf,colorspace_pars_fragment:Yf,envmap_fragment:Zf,envmap_common_pars_fragment:Kf,envmap_pars_fragment:Jf,envmap_pars_vertex:$f,envmap_physical_pars_fragment:lp,envmap_vertex:jf,fog_vertex:Qf,fog_pars_vertex:tp,fog_fragment:ep,fog_pars_fragment:ip,gradientmap_pars_fragment:np,lightmap_pars_fragment:sp,lights_lambert_fragment:rp,lights_lambert_pars_fragment:ap,lights_pars_begin:op,lights_toon_fragment:cp,lights_toon_pars_fragment:hp,lights_phong_fragment:up,lights_phong_pars_fragment:dp,lights_physical_fragment:fp,lights_physical_pars_fragment:pp,lights_fragment_begin:mp,lights_fragment_maps:gp,lights_fragment_end:xp,lightprobes_pars_fragment:_p,logdepthbuf_fragment:vp,logdepthbuf_pars_fragment:yp,logdepthbuf_pars_vertex:Mp,logdepthbuf_vertex:Sp,map_fragment:bp,map_pars_fragment:wp,map_particle_fragment:Ep,map_particle_pars_fragment:Tp,metalnessmap_fragment:Ap,metalnessmap_pars_fragment:Rp,morphinstance_vertex:Cp,morphcolor_vertex:Ip,morphnormal_vertex:Pp,morphtarget_pars_vertex:Lp,morphtarget_vertex:Dp,normal_fragment_begin:Np,normal_fragment_maps:Up,normal_pars_fragment:Fp,normal_pars_vertex:Op,normal_vertex:Bp,normalmap_pars_fragment:zp,clearcoat_normal_fragment_begin:kp,clearcoat_normal_fragment_maps:Hp,clearcoat_pars_fragment:Gp,iridescence_pars_fragment:Vp,opaque_fragment:Wp,packing:Xp,premultiplied_alpha_fragment:qp,project_vertex:Yp,dithering_fragment:Zp,dithering_pars_fragment:Kp,roughnessmap_fragment:Jp,roughnessmap_pars_fragment:$p,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:Qp,shadowmap_vertex:tm,shadowmask_pars_fragment:em,skinbase_vertex:im,skinning_pars_vertex:nm,skinning_vertex:sm,skinnormal_vertex:rm,specularmap_fragment:am,specularmap_pars_fragment:om,tonemapping_fragment:lm,tonemapping_pars_fragment:cm,transmission_fragment:hm,transmission_pars_fragment:um,uv_pars_fragment:dm,uv_pars_vertex:fm,uv_vertex:pm,worldpos_vertex:mm,background_vert:gm,background_frag:xm,backgroundCube_vert:_m,backgroundCube_frag:vm,cube_vert:ym,cube_frag:Mm,depth_vert:Sm,depth_frag:bm,distance_vert:wm,distance_frag:Em,equirect_vert:Tm,equirect_frag:Am,linedashed_vert:Rm,linedashed_frag:Cm,meshbasic_vert:Im,meshbasic_frag:Pm,meshlambert_vert:Lm,meshlambert_frag:Dm,meshmatcap_vert:Nm,meshmatcap_frag:Um,meshnormal_vert:Fm,meshnormal_frag:Om,meshphong_vert:Bm,meshphong_frag:zm,meshphysical_vert:km,meshphysical_frag:Hm,meshtoon_vert:Gm,meshtoon_frag:Vm,points_vert:Wm,points_frag:Xm,shadow_vert:qm,shadow_frag:Ym,sprite_vert:Zm,sprite_frag:Km},Rr=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new sr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new vs(5,5,5),s=new Be({name:"CubemapFromEquirect",uniforms:Zn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:Vn});s.uniforms.tEquirect.value=e;let a=new fe(n,s),o=e.minFilter;return e.minFilter===oi&&(e.minFilter=oe),new Ms(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},Fo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ms(1,10,null),this._boxMesh=new fe(new vs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ln||t.mapping===Tn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oo(r,t,e){return new Rr(r,{minFilter:oi,generateMipmaps:t,type:li,colorSpace:Ys,depthBuffer:e})}function Rs(r,t,e){return new Be({name:r,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:je,blending:Vn,depthTest:!1,depthWrite:!1})}function wu(r){return Rs(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Eu(r){return Rs(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jm=256,Tu=256,$m=512,Sc=class{constructor(t){this._cubeMapGenerator=new Fo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Do(6/s),16),Jm),o=Math.min(2*a,Tu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Oo(a,!1,!1),i.texture.minFilter=oe);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=jm());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===ln||t.mapping===Tn?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Do(n),Tu),$m);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oo(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function jm(){return Rs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Gi={basic:{uniforms:Ze([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ze([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ze([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ze([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ze([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new It(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ze([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ze([xt.points,xt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ze([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ze([xt.common,xt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ze([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ze([xt.sprite,xt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:Ze([xt.common,xt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:Ze([xt.lights,xt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Gi.physical={uniforms:Ze([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var No={r:0,b:0,g:0},Qm=new Wt,qu=new Ot;qu.set(-1,0,0,0,1,0,0,0,1);function t0(r,t,e,i,n,s){let a=new It(0),o=n===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function _(T){let v=T.isScene===!0?T.background:null;if(v&&v.isTexture){let m=v.mapping;(m===ln||m===Tn||m===qn||m===vr)&&T.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=x(T):v=t.get(v)}return v}function x(T){let v=T.background,m=f.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(T,m));let E=T.backgroundBlurriness;if(m.texture!==v||m.version!==v.pmremVersion||m.blurriness!==E){let I=v.image;if(!(I&&(v.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Sc(r)),m.renderTarget=g.fromTexture(v,E,m.renderTarget),m.texture!==v&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),v.addEventListener("dispose",m.onTextureDispose),m.texture=v),m.version=v.pmremVersion,m.blurriness=E}return m.renderTarget.texture}function p(T){let v=!1,m=_(T);m===null?w(a,o):m&&m.isColor&&(w(m,1),v=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function y(T,v){let m=_(v);m&&m.isCubeTexture?(c===void 0&&(c=new fe(new vs(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:Zn(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qm.makeRotationFromEuler(v.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qu),c.material.toneMapped=Jt.getTransfer(m.colorSpace)!==ie,(h!==m||u!==m.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,h=m,u=m.version,d=r.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new fe(new an(2,2),new Be({name:"BackgroundMaterial",uniforms:Zn(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(m.colorSpace)!==ie,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=m,u=m.version,d=r.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,v){T.getRGB(No,uc(r)),e.buffers.color.setClear(No.r,No.g,No.b,v,s)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(T,v=1){a.set(T),o=v,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(a,o)},render:p,addToRenderList:y,dispose:S}}function e0(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,a=!1;function o(N,F,D,G,V){let J=!1,O=u(N,G,D,F);s!==O&&(s=O,c(s.object)),J=f(N,G,D,V),J&&g(N,G,D,V),V!==null&&t.update(V,r.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,S(N,F,D,G),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return r.createVertexArray()}function c(N){return r.bindVertexArray(N)}function h(N){return r.deleteVertexArray(N)}function u(N,F,D,G){let V=G.wireframe===!0,J=i[F.id];J===void 0&&(J={},i[F.id]=J);let O=N.isInstancedMesh===!0?N.id:0,Q=J[O];Q===void 0&&(Q={},J[O]=Q);let X=Q[D.id];X===void 0&&(X={},Q[D.id]=X);let tt=X[V];return tt===void 0&&(tt=d(l()),X[V]=tt),tt}function d(N){let F=[],D=[],G=[];for(let V=0;V<e;V++)F[V]=0,D[V]=0,G[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:G,object:N,attributes:{},index:null}}function f(N,F,D,G){let V=s.attributes,J=F.attributes,O=0,Q=D.getAttributes();for(let X in Q)if(Q[X].location>=0){let pt=V[X],yt=J[X];if(yt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(yt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(yt=N.instanceColor)),pt===void 0||pt.attribute!==yt||yt&&pt.data!==yt.data)return!0;O++}return s.attributesNum!==O||s.index!==G}function g(N,F,D,G){let V={},J=F.attributes,O=0,Q=D.getAttributes();for(let X in Q)if(Q[X].location>=0){let pt=J[X];pt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(pt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(pt=N.instanceColor));let yt={};yt.attribute=pt,pt&&pt.data&&(yt.data=pt.data),V[X]=yt,O++}s.attributes=V,s.attributesNum=O,s.index=G}function _(){let N=s.newAttributes;for(let F=0,D=N.length;F<D;F++)N[F]=0}function x(N){p(N,0)}function p(N,F){let D=s.newAttributes,G=s.enabledAttributes,V=s.attributeDivisors;D[N]=1,G[N]===0&&(r.enableVertexAttribArray(N),G[N]=1),V[N]!==F&&(r.vertexAttribDivisor(N,F),V[N]=F)}function y(){let N=s.newAttributes,F=s.enabledAttributes;for(let D=0,G=F.length;D<G;D++)F[D]!==N[D]&&(r.disableVertexAttribArray(D),F[D]=0)}function w(N,F,D,G,V,J,O){O===!0?r.vertexAttribIPointer(N,F,D,V,J):r.vertexAttribPointer(N,F,D,G,V,J)}function S(N,F,D,G){_();let V=G.attributes,J=D.getAttributes(),O=F.defaultAttributeValues;for(let Q in J){let X=J[Q];if(X.location>=0){let tt=V[Q];if(tt===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(tt=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(tt=N.instanceColor)),tt!==void 0){let pt=tt.normalized,yt=tt.itemSize,Gt=t.get(tt);if(Gt===void 0)continue;let Z=Gt.buffer,ut=Gt.type,vt=Gt.bytesPerElement,At=ut===r.INT||ut===r.UNSIGNED_INT||tt.gpuType===Ya;if(tt.isInterleavedBufferAttribute){let ft=tt.data,Lt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,le=tt.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Rt=0;Rt<X.locationSize;Rt++)p(X.location+Rt,ft.meshPerAttribute);N.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Rt=0;Rt<X.locationSize;Rt++)x(X.location+Rt);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let Rt=0;Rt<X.locationSize;Rt++)w(X.location+Rt,yt/X.locationSize,ut,pt,Lt*vt,(le+yt/X.locationSize*Rt)*vt,At)}else{if(tt.isInstancedBufferAttribute){for(let ft=0;ft<X.locationSize;ft++)p(X.location+ft,tt.meshPerAttribute);N.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ft=0;ft<X.locationSize;ft++)x(X.location+ft);r.bindBuffer(r.ARRAY_BUFFER,Z);for(let ft=0;ft<X.locationSize;ft++)w(X.location+ft,yt/X.locationSize,ut,pt,yt*vt,yt/X.locationSize*ft*vt,At)}}else if(O!==void 0){let pt=O[Q];if(pt!==void 0)switch(pt.length){case 2:r.vertexAttrib2fv(X.location,pt);break;case 3:r.vertexAttrib3fv(X.location,pt);break;case 4:r.vertexAttrib4fv(X.location,pt);break;default:r.vertexAttrib1fv(X.location,pt)}}}}y()}function T(){I();for(let N in i){let F=i[N];for(let D in F){let G=F[D];for(let V in G){let J=G[V];for(let O in J)h(J[O].object),delete J[O];delete G[V]}}delete i[N]}}function v(N){if(i[N.id]===void 0)return;let F=i[N.id];for(let D in F){let G=F[D];for(let V in G){let J=G[V];for(let O in J)h(J[O].object),delete J[O];delete G[V]}}delete i[N.id]}function m(N){for(let F in i){let D=i[F];for(let G in D){let V=D[G];if(V[N.id]===void 0)continue;let J=V[N.id];for(let O in J)h(J[O].object),delete J[O];delete V[N.id]}}}function E(N){for(let F in i){let D=i[F],G=N.isInstancedMesh===!0?N.id:0,V=D[G];if(V!==void 0){for(let J in V){let O=V[J];for(let Q in O)h(O[Q].object),delete O[Q];delete V[J]}delete D[G],Object.keys(D).length===0&&delete i[F]}}}function I(){R(),a=!0,s!==n&&(s=n,c(s.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfObject:E,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:x,disableUnusedAttributes:y}}function i0(r,t,e){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function n0(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(m){return!(m!==pe&&i.convert(m)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let E=m===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Qe&&m!==Ye&&!E&&i.convert(m)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Pt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),x=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),S=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=r.getParameter(r.MAX_SAMPLES),v=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:S,maxSamples:T,samples:v}}function s0(r){let t=this,e=null,i=0,n=!1,s=!1,a=new Ei,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,x=u.clipShadows,p=r.get(u);if(!n||g===null||g.length===0||s&&!x)s?h(null):c();else{let y=s?0:i,w=y*4,S=p.clippingState||null;l.value=S,S=h(g,d,w,f);for(let T=0;T!==w;++T)S[T]=e[T];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,x=null;if(_!==0){if(x=l.value,g!==!0||x===null){let p=f+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<p)&&(x=new Float32Array(p));for(let w=0,S=f;w!==_;++w,S+=4)a.copy(u[w]).applyMatrix4(y,o),a.normal.toArray(x,S),x[S+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}var Au=256,r0=3,a0=20,Yu=256,Zu=16,o0=3,l0=new U,c0=new It,As=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:a=256,position:o=l0}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(c0));let x=new Ms(i,n,h);return x.position.copy(o),x.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Au,Do(t))}_fromTexture(t,e){t.mapping===ln||t.mapping===Tn?this._setSize(t.image.length===0?Au:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Oo(t,!1,!1),i=Math.log2(t)-r0;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Oo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=h0(),this._integrationMaterial=u0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Zu);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-o0)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Yu*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=d0());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function h0(){return Rs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yu}u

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
	`)}function u0(){return Rs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zu}},`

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
	`)}function d0(){return Rs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${a0}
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
	`)}function f0(r){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===qn||f===vr)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new Rr(g.height);return _.fromEquirectangularTexture(r,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===qn||f===vr,_=f===ln||f===Tn;if(g||_){let x=e.get(d),p=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new As(r)),x=g?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let y=d.image;return g&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new As(r)),x=g?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function o(d,f){return f===qn?d.mapping=ln:f===vr&&(d.mapping=Tn),d}function l(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function p0(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Ui("WebGLRenderer: "+i+" extension not supported."),n}}}function m0(r,t,e,i){let n={},s=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);let _=s.get(g);_&&(t.remove(_),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return n[_.id]!==void 0||(_.addEventListener("dispose",o),n[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let x in _)t.update(_[x],r.ARRAY_BUFFER)}function u(g){let _=g.index,x=g.attributes.position,p=0;if(x===void 0)return;let y=_!==null?_.count:x.count-1,w=x.count>=65535?tr:Qs,S=new w(Math.ceil(y/3)*6,1),T=S.array;if(_!==null){let m=_.array;p=_.version;for(let E=0,I=0;E<y;E+=3){let R=m[E+0],N=m[E+1],F=m[E+2];T[I++]=R,T[I++]=N,T[I++]=N,T[I++]=F,T[I++]=F,T[I++]=R}}else{p=x.version;for(let m=0,E=0;m<y;m+=3){let I=m+0,R=m+1,N=m+2;T[E++]=I,T[E++]=R,T[E++]=R,T[E++]=N,T[E++]=N,T[E++]=I}}S.version=p;let v=s.get(g);v&&t.remove(v),s.set(g,S)}function d(g){let _=s.get(g);if(_){let x=g.index;x!==null&&_.version<x.version&&u(g)}else u(g);return s.get(g)}function f(){for(let g in n){let _=n[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function g0(r,t,e){let i;function n(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){r.drawElements(i,d,s,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(r.drawElementsInstanced(i,d,s,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,f);let _=0;for(let x=0;x<f;x++)_+=d[x];e.update(_,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function x0(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:Ut("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function _0(r,t,e){let i=new WeakMap,n=new zt;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let I=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let S=o.attributes.position.count*w,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let v=new Float32Array(S*T*4*u),m=new Js(v,S,T,u);m.type=Ye,m.needsUpdate=!0;let E=w*4;for(let R=0;R<u;R++){let N=x[R],F=p[R],D=y[R],G=S*T*4*R;for(let V=0;V<N.count;V++){let J=V*E;f===!0&&(n.fromBufferAttribute(N,V),v[G+J+0]=n.x,v[G+J+1]=n.y,v[G+J+2]=n.z,v[G+J+3]=0),g===!0&&(n.fromBufferAttribute(F,V),v[G+J+4]=n.x,v[G+J+5]=n.y,v[G+J+6]=n.z,v[G+J+7]=0),_===!0&&(n.fromBufferAttribute(D,V),v[G+J+8]=n.x,v[G+J+9]=n.y,v[G+J+10]=n.z,v[G+J+11]=D.itemSize===4?n.w:1)}}d={count:u,texture:m,size:new kt(S,T)},i.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function v0(r,t,e,i,n){let s=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var y0={[Wl]:"LINEAR_TONE_MAPPING",[Xl]:"REINHARD_TONE_MAPPING",[ql]:"CINEON_TONE_MAPPING",[Yl]:"ACES_FILMIC_TONE_MAPPING",[Kl]:"AGX_TONE_MAPPING",[Xn]:"NEUTRAL_TONE_MAPPING",[Zl]:"CUSTOM_TONE_MAPPING"};function M0(r,t,e,i,n,s){let a=new ri(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ce;h.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new be([0,2,0,0,2,0],2));let u=new Ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new fe(h,u),f=new mr(-1,1,1,-1,0,1),g=null,_=null,x=!1,p,y=null,w=[],S=!1,T=performance.now();this.setSize=function(v,m){a.setSize(v,m),o!==null&&o.setSize(v,m),l!==null&&l.setSize(v,m);for(let E=0;E<w.length;E++){let I=w[E];I.setSize&&I.setSize(v,m)}},this.setEffects=function(v){w=v,S=w.length>0&&w[0].isRenderPass===!0;let m=a.width,E=a.height;w.length>0&&o===null&&(o=new ri(m,E,{type:li,depthBuffer:!1,stencilBuffer:!1}),l=new ri(m,E,{type:li,depthBuffer:!1,stencilBuffer:!1}));let I=n===!0&&w.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new rn(m,E),s===!0&&(c.format=ki,c.type=Yn)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<w.length;R++){let N=w[R];N.setSize&&N.setSize(m,E),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(v,m){if(x||v.toneMapping===zi&&w.length===0)return!1;if(y=m,m!==null){let E=m.width,I=m.height;(a.width!==E||a.height!==I)&&this.setSize(E,I)}return S===!1&&v.setRenderTarget(a),p=v.toneMapping,v.toneMapping=zi,!0},this.hasRenderPass=function(){return S},this.end=function(v){v.toneMapping=p,x=!0;let m=performance.now(),E=(m-T)/1e3;T=m;let I=a,R=o;for(let N=0;N<w.length;N++){let F=w[N];F.enabled!==!1&&(F.render(v,R,I,E),F.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(g!==v.outputColorSpace||_!==v.toneMapping){g=v.outputColorSpace,_=v.toneMapping,u.defines={},Jt.getTransfer(g)===ie&&(u.defines.SRGB_TRANSFER="");let N=y0[_];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,v.setRenderTarget(y),v.render(d,f),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Ku=new Je,Ju=new rn(1,1),$u=new ar(1),ju=new Js,Qu=new Aa,td=new sr,Ru=[],Cu=[],Iu=new Float32Array(16),Pu=new Float32Array(9),Lu=new Float32Array(4);function Cs(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=Ru[n];if(s===void 0&&(s=new Float32Array(n),Ru[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function De(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Ne(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function zo(r,t){let e=Cu[t];e===void 0&&(e=new Int32Array(t),Cu[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function S0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function b0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;r.uniform2fv(this.addr,t),Ne(e,t)}}function w0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;r.uniform3fv(this.addr,t),Ne(e,t)}}function E0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;r.uniform4fv(this.addr,t),Ne(e,t)}}function T0(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,i))return;Lu.set(i),r.uniformMatrix2fv(this.addr,!1,Lu),Ne(e,i)}}function A0(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,i))return;Pu.set(i),r.uniformMatrix3fv(this.addr,!1,Pu),Ne(e,i)}}function R0(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,i))return;Iu.set(i),r.uniformMatrix4fv(this.addr,!1,Iu),Ne(e,i)}}function C0(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function I0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;r.uniform2iv(this.addr,t),Ne(e,t)}}function P0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;r.uniform3iv(this.addr,t),Ne(e,t)}}function L0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;r.uniform4iv(this.addr,t),Ne(e,t)}}function D0(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function N0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;r.uniform2uiv(this.addr,t),Ne(e,t)}}function U0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;r.uniform3uiv(this.addr,t),Ne(e,t)}}function F0(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;r.uniform4uiv(this.addr,t),Ne(e,t)}}function ko(r){return r.version===0&&(r.compareFunction=oc,r.needsUpdate=!0),r}function O0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=ko(Ju):s=Ku,e.setTexture2D(t||s,n)}function B0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Qu,n)}function z0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=ko($u):s=td,e.setTextureCube(t||s,n)}function k0(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||ju,n)}function H0(r){switch(r){case 5126:return S0;case 35664:return b0;case 35665:return w0;case 35666:return E0;case 35674:return T0;case 35675:return A0;case 35676:return R0;case 5124:case 35670:return C0;case 35667:case 35671:return I0;case 35668:case 35672:return P0;case 35669:case 35673:return L0;case 5125:return D0;case 36294:return N0;case 36295:return U0;case 36296:return F0;case 35678:case 36198:case 36298:case 36306:case 35682:return O0;case 35679:case 36299:case 36307:return B0;case 35680:case 36300:case 36308:case 36293:return z0;case 36289:case 36303:case 36311:case 36292:return k0}}function G0(r,t){r.uniform1fv(this.addr,t)}function V0(r,t){let e=Cs(t,this.size,2);r.uniform2fv(this.addr,e)}function W0(r,t){let e=Cs(t,this.size,3);r.uniform3fv(this.addr,e)}function X0(r,t){let e=Cs(t,this.size,4);r.uniform4fv(this.addr,e)}function q0(r,t){let e=Cs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Y0(r,t){let e=Cs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Z0(r,t){let e=Cs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function K0(r,t){r.uniform1iv(this.addr,t)}function J0(r,t){r.uniform2iv(this.addr,t)}function $0(r,t){r.uniform3iv(this.addr,t)}function j0(r,t){r.uniform4iv(this.addr,t)}function Q0(r,t){r.uniform1uiv(this.addr,t)}function tg(r,t){r.uniform2uiv(this.addr,t)}function eg(r,t){r.uniform3uiv(this.addr,t)}function ig(r,t){r.uniform4uiv(this.addr,t)}function ng(r,t,e){let i=this.cache,n=t.length,s=zo(e,n);De(i,s)||(r.uniform1iv(this.addr,s),Ne(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=ko(Ju):a=Ku;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,s[o])}function sg(r,t,e){let i=this.cache,n=t.length,s=zo(e,n);De(i,s)||(r.uniform1iv(this.addr,s),Ne(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Qu,s[a])}function rg(r,t,e){let i=this.cache,n=t.length,s=zo(e,n);De(i,s)||(r.uniform1iv(this.addr,s),Ne(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=ko($u):a=td;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,s[o])}function ag(r,t,e){let i=this.cache,n=t.length,s=zo(e,n);De(i,s)||(r.uniform1iv(this.addr,s),Ne(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||ju,s[a])}function og(r){switch(r){case 5126:return G0;case 35664:return V0;case 35665:return W0;case 35666:return X0;case 35674:return q0;case 35675:return Y0;case 35676:return Z0;case 5124:case 35670:return K0;case 35667:case 35671:return J0;case 35668:case 35672:return $0;case 35669:case 35673:return j0;case 5125:return Q0;case 36294:return tg;case 36295:return eg;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ag}}var bc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=H0(e.type)}},wc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=og(e.type)}},Ec=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},yc=/(\w+)(\])?(\[|\.)?/g;function Du(r,t){r.seq.push(t),r.map[t.id]=t}function lg(r,t,e){let i=r.name,n=i.length;for(yc.lastIndex=0;;){let s=yc.exec(i),a=yc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Du(e,c===void 0?new bc(o,r,t):new wc(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new Ec(o),Du(e,u)),e=u}}}var Ts=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);lg(o,l,this)}let n=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Nu(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var cg=37297,hg=0;function ug(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Uu=new Ot;function dg(r){Jt._getMatrix(Uu,Jt.workingColorSpace,r);let t=`mat3( ${Uu.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(r)){case Zs:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Fu(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+ug(r.getShaderSource(t),o)}else return s}function fg(r,t){let e=dg(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pg={[Wl]:"Linear",[Xl]:"Reinhard",[ql]:"Cineon",[Yl]:"ACESFilmic",[Kl]:"AgX",[Xn]:"Neutral",[Zl]:"Custom"};function mg(r,t){let e=pg[t];return e===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uo=new U;function gg(){Jt.getLuminanceCoefficients(Uo);let r=Uo.x.toFixed(4),t=Uo.y.toFixed(4),e=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function _g(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function vg(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function Ar(r){return r!==""}function Ou(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bu(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(r){return r.replace(yg,Mg)}function Mg(r,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tc(e)}var Sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zu(r){return r.replace(Sg,bg)}function bg(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function ku(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var wg={[Gn]:"SHADOWMAP_TYPE_PCF",[Ss]:"SHADOWMAP_TYPE_VSM"};function Eg(r){return wg[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tg={[Tn]:"ENVMAP_MODE_REFRACTION"};function Ag(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Tg[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rg={[Vl]:"ENVMAP_BLENDING_MULTIPLY",[nu]:"ENVMAP_BLENDING_MIX",[su]:"ENVMAP_BLENDING_ADD"};function Cg(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Rg[r.combine]||"ENVMAP_BLENDING_NONE"}function Ig(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Eg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ag(e),u=Cg(e),d=xg(e),f=_g(s),g=n.createProgram(),_,x,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ar).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ar).join(`
`),x.length>0&&(x+=`
`)):(_=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),x=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?qt.tonemapping_pars_fragment:"",e.toneMapping!==zi?mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,fg("linearToOutputTexel",e.outputColorSpace),gg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ar).join(`
`)),a=Tc(a),a=Ou(a,e),a=Bu(a,e),o=Tc(o),o=Ou(o,e),o=Bu(o,e),a=zu(a),o=zu(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",e.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=p+_+a,w=p+x+o,S=Nu(n,n.VERTEX_SHADER,y),T=Nu(n,n.FRAGMENT_SHADER,w);n.attachShader(g,S),n.attachShader(g,T),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function v(R){if(r.debug.checkShaderErrors){let N=n.getProgramInfoLog(g)||"",F=n.getShaderInfoLog(S)||"",D=n.getShaderInfoLog(T)||"",G=N.trim(),V=F.trim(),J=D.trim(),O=!0,Q=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,g,S,T);else{let X=Fu(n,S,"vertex"),tt=Fu(n,T,"fragment");Ut("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+X+`
`+tt)}else G!==""?Pt("WebGLProgram: Program Info Log:",G):(V===""||J==="")&&(Q=!1);Q&&(R.diagnostics={runnable:O,programLog:G,vertexShader:{log:V,prefix:_},fragmentShader:{log:J,prefix:x}})}n.deleteShader(S),n.deleteShader(T),m=new Ts(n,g),E=vg(n,g)}let m;this.getUniforms=function(){return m===void 0&&v(this),m};let E;this.getAttributes=function(){return E===void 0&&v(this),E};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=n.getProgramParameter(g,cg)),I},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=T,this}var Pg=0,Ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Rc(t),e.set(t,i)),i}},Rc=class{constructor(t){this.id=Pg++,this.code=t,this.usedTimes=0}};function Lg(r){return r===Ri||r===wr||r===Er}function Dg(r,t,e,i,n,s){let a=new $s,o=new Ac,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,E,I,R,N,F){let D=R.fog,G=N.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,J=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,O=t.get(m.envMap||V,J),Q=d[m.type],X=i.precision;m.precision!==null&&(X=i.getMaxPrecision(m.precision),X!==m.precision&&Pt("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let tt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,pt=tt!==void 0?tt.length:0,yt=0;G.morphAttributes.position!==void 0&&(yt=1),G.morphAttributes.normal!==void 0&&(yt=2),G.morphAttributes.color!==void 0&&(yt=3);let Gt,Z,ut,vt;if(Q){let gt=Gi[Q];Gt=gt.vertexShader,Z=gt.fragmentShader}else{Gt=m.vertexShader,Z=m.fragmentShader;let gt=o.getVertexShaderStage(m),Xt=o.getFragmentShaderStage(m);o.update(m,gt,Xt),ut=gt.id,vt=Xt.id}let At=r.getRenderTarget(),ft=r.state.buffers.depth.getReversed(),Lt=N.isInstancedMesh===!0,le=N.isBatchedMesh===!0,Rt=!!m.map,jt=!!m.matcap,ee=!!O,Ht=ee&&O.isPMREMTexture===!0,ye=!!m.aoMap,he=!!m.lightMap,ui=!!m.bumpMap&&m.wireframe===!1,ge=!!m.normalMap,_i=!!m.displacementMap,ze=!!m.emissiveMap,ii=!!m.metalnessMap,di=!!m.roughnessMap,fi=m.anisotropy>0,L=m.clearcoat>0,pi=m.diffuseRoughness>0,xe=m.dispersion>0,_e=m.retroreflectivity>0,ot=m.iridescence>0,Ie=m.sheen>0,Dt=m.transmission>0,Bt=fi&&!!m.anisotropyMap,A=L&&!!m.clearcoatMap,M=L&&!!m.clearcoatNormalMap,B=L&&!!m.clearcoatRoughnessMap,et=pi&&!!m.diffuseRoughnessMap,j=ot&&!!m.iridescenceMap,rt=ot&&!!m.iridescenceThicknessMap,lt=Ie&&!!m.sheenColorMap,Y=Ie&&!!m.sheenRoughnessMap,K=!!m.specularMap,at=!!m.specularColorMap,Mt=!!m.specularIntensityMap,C=Dt&&!!m.transmissionMap,q=Dt&&!!m.thicknessMap,it=!!m.gradientMap,st=!!m.alphaMap,dt=m.alphaTest>0,mt=!!m.alphaHash,Nt=!!m.extensions,nt=zi;m.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(nt=r.toneMapping);let Vt=Ht?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Tt={shaderID:Q,shaderType:m.type,shaderName:m.name,vertexShader:Gt,fragmentShader:Z,defines:m.defines,customVertexShaderID:ut,customFragmentShaderID:vt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:le,batchingColor:le&&N._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&N.instanceColor!==null,instancingMorph:Lt&&N.morphTexture!==null,outputColorSpace:At===null?r.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Rt,matcap:jt,envMap:ee,envMapMode:ee&&O.mapping,envMapPMREM:Ht,envMapMaxLod:Ht?Vt.length-1:null,envMapSize:Ht?Vt[0].width:null,aoMap:ye,lightMap:he,bumpMap:ui,normalMap:ge,displacementMap:_i,emissiveMap:ze,normalMapObjectSpace:ge&&m.normalMapType===lu,normalMapTangentSpace:ge&&m.normalMapType===Po,packedNormalMap:ge&&m.normalMapType===Po&&Lg(m.normalMap.format),metalnessMap:ii,roughnessMap:di,anisotropy:fi,anisotropyMap:Bt,clearcoat:L,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:B,diffuseRoughness:pi,diffuseRoughnessMap:et,dispersion:xe,retroreflection:_e,iridescence:ot,iridescenceMap:j,iridescenceThicknessMap:rt,sheen:Ie,sheenColorMap:lt,sheenRoughnessMap:Y,specularMap:K,specularColorMap:at,specularIntensityMap:Mt,transmission:Dt,transmissionMap:C,thicknessMap:q,gradientMap:it,opaque:m.transparent===!1&&m.blending===bs&&m.alphaToCoverage===!1,alphaMap:st,alphaTest:dt,alphaHash:mt,combine:m.combine,mapUv:Rt&&f(m.map.channel),aoMapUv:ye&&f(m.aoMap.channel),lightMapUv:he&&f(m.lightMap.channel),bumpMapUv:ui&&f(m.bumpMap.channel),normalMapUv:ge&&f(m.normalMap.channel),displacementMapUv:_i&&f(m.displacementMap.channel),emissiveMapUv:ze&&f(m.emissiveMap.channel),metalnessMapUv:ii&&f(m.metalnessMap.channel),roughnessMapUv:di&&f(m.roughnessMap.channel),anisotropyMapUv:Bt&&f(m.anisotropyMap.channel),clearcoatMapUv:A&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(m.sheenRoughnessMap.channel),specularMapUv:K&&f(m.specularMap.channel),specularColorMapUv:at&&f(m.specularColorMap.channel),specularIntensityMapUv:Mt&&f(m.specularIntensityMap.channel),transmissionMapUv:C&&f(m.transmissionMap.channel),thicknessMapUv:q&&f(m.thicknessMap.channel),alphaMapUv:st&&f(m.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ge||fi),vertexNormals:!!G.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(Rt||st),fog:!!D,useFog:m.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||G.attributes.normal===void 0&&ge===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:yt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(gt=>gt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:nt,decodeVideoTexture:Rt&&m.map.isVideoTexture===!0&&Jt.getTransfer(m.map.colorSpace)===ie,decodeVideoTextureEmissive:ze&&m.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(m.emissiveMap.colorSpace)===ie,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===qe,flipSided:m.side===je,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Nt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&m.extensions.multiDraw===!0||le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function _(m){let E=[];if(m.shaderID?E.push(m.shaderID):(E.push(m.customVertexShaderID),E.push(m.customFragmentShaderID)),m.defines!==void 0)for(let I in m.defines)E.push(I),E.push(m.defines[I]);return m.isRawShaderMaterial===!1&&(x(E,m),p(E,m)),E.push(m.customProgramCacheKey),E.join()}function x(m,E){m.push(E.precision),m.push(E.outputColorSpace),m.push(E.envMapMode),m.push(E.envMapPMREM),m.push(E.envMapMaxLod),m.push(E.envMapSize),m.push(E.mapUv),m.push(E.alphaMapUv),m.push(E.lightMapUv),m.push(E.aoMapUv),m.push(E.bumpMapUv),m.push(E.normalMapUv),m.push(E.displacementMapUv),m.push(E.emissiveMapUv),m.push(E.metalnessMapUv),m.push(E.roughnessMapUv),m.push(E.anisotropyMapUv),m.push(E.clearcoatMapUv),m.push(E.clearcoatNormalMapUv),m.push(E.clearcoatRoughnessMapUv),m.push(E.diffuseRoughnessMapUv),m.push(E.iridescenceMapUv),m.push(E.iridescenceThicknessMapUv),m.push(E.sheenColorMapUv),m.push(E.sheenRoughnessMapUv),m.push(E.specularMapUv),m.push(E.specularColorMapUv),m.push(E.specularIntensityMapUv),m.push(E.transmissionMapUv),m.push(E.thicknessMapUv),m.push(E.combine),m.push(E.fogExp2),m.push(E.sizeAttenuation),m.push(E.morphTargetsCount),m.push(E.numSunLights),m.push(E.numDirLights),m.push(E.numPointLights),m.push(E.numSpotLights),m.push(E.numSpotLightMaps),m.push(E.numHemiLights),m.push(E.numRectAreaLights),m.push(E.numSunLightShadows),m.push(E.numDirLightShadows),m.push(E.numPointLightShadows),m.push(E.numSpotLightShadows),m.push(E.numSpotLightShadowsWithMaps),m.push(E.numLightProbeGrids),m.push(E.shadowMapType),m.push(E.toneMapping),m.push(E.numClippingPlanes),m.push(E.numClipIntersection),m.push(E.depthPacking)}function p(m,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function y(m){let E=d[m.type],I;if(E){let R=Gi[E];I=Mu.clone(R.uniforms)}else I=m.uniforms;return I}function w(m,E){let I=h.get(E);return I!==void 0?++I.usedTimes:(I=new Ig(r,E,m,n),c.push(I),h.set(E,I)),I}function S(m){if(--m.usedTimes===0){let E=c.indexOf(m);c[E]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function T(m){o.remove(m)}function v(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:v}}function Ng(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function Ug(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function Hu(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Gu(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,_,x,p){let y=r[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:x,group:p},r[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=a(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=x,y.group=p),t++,y}function l(d,f,g,_,x,p,y){y.reversedDepth===!0&&(x=-x);let w=o(d,f,g,_,x,p);g.transmission>0?i.push(w):g.transparent===!0?n.push(w):e.push(w)}function c(d,f,g,_,x,p){let y=o(d,f,g,_,x,p);g.transmission>0?i.unshift(y):g.transparent===!0?n.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||Ug),i.length>1&&i.sort(f||Hu),n.length>1&&n.sort(f||Hu)}function u(){for(let d=t,f=r.length;d<f;d++){let g=r[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:u,sort:h}}function Fg(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new Gu,r.set(i,[a])):n>=s.length?(a=new Gu,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Og(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new It};break;case"SpotLight":e={position:new U,direction:new U,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new U,halfWidth:new U,halfHeight:new U};break}return r[t.id]=e,e}}}function Bg(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var zg=0;function kg(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Hg(r){let t=new Og,e=Bg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new U,s=new Wt,a=new Wt;function o(c){let h=0,u=0,d=0,f=0,g=0,_=0,x=0,p=0,y=0,w=0,S=0,T=0,v=0,m=0,E=0,I=0;c.sort(kg);for(let N=0,F=c.length;N<F;N++){let D=c[N],G=D.color,V=D.intensity,J=D.distance,O=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ri?O=D.shadow.map.texture:O=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*V,u+=G.g*V,d+=G.b*V;else if(D.isSunLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[g]=tt,i.sunShadowMap[g]=O;let pt=X.getViewportCount();for(let yt=0;yt<pt;yt++)i.sunShadowMatrix[_+yt]=X.getMatrix(yt),i.sunShadowCascade[_+yt]=X._cascadeData[yt];_+=pt,g++}i.sun[f]=Q,f++}else if(D.isDirectionalLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,i.directionalShadow[x]=tt,i.directionalShadowMap[x]=O,i.directionalShadowMatrix[x]=D.shadow.matrix,T++}i.directional[x]=Q,x++}else if(D.isSpotLight){let Q=t.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(G).multiplyScalar(V),Q.distance=J,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,i.spot[y]=Q;let X=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,X.updateMatrices(D),D.castShadow&&I++),i.spotLightMatrix[y]=X.matrix,D.castShadow){let tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,i.spotShadow[y]=tt,i.spotShadowMap[y]=O,m++}y++}else if(D.isRectAreaLight){let Q=t.get(D);Q.color.copy(G).multiplyScalar(V),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),i.rectArea[w]=Q,w++}else if(D.isPointLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,tt.shadowCameraNear=X.camera.near,tt.shadowCameraFar=X.camera.far,i.pointShadow[p]=tt,i.pointShadowMap[p]=O,i.pointShadowMatrix[p]=D.shadow.matrix,v++}i.point[p]=Q,p++}else if(D.isHemisphereLight){let Q=t.get(D);Q.skyColor.copy(D.color).multiplyScalar(V),Q.groundColor.copy(D.groundColor).multiplyScalar(V),i.hemi[S]=Q,S++}}w>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==f||R.directionalLength!==x||R.pointLength!==p||R.spotLength!==y||R.rectAreaLength!==w||R.hemiLength!==S||R.numSunShadows!==g||R.numDirectionalShadows!==T||R.numPointShadows!==v||R.numSpotShadows!==m||R.numSpotMaps!==E)&&(i.sun.length=f,i.directional.length=x,i.spot.length=y,i.rectArea.length=w,i.point.length=p,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+E-I,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=x,R.pointLength=p,R.spotLength=y,R.rectAreaLength=w,R.hemiLength=S,R.numSunShadows=g,R.numDirectionalShadows=T,R.numPointShadows=v,R.numSpotShadows=m,R.numSpotMaps=E,i.version=zg++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,x=0,p=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let S=c[y];if(S.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),u++}else if(S.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(p),d++}else if(S.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),a.identity(),s.copy(S.matrixWorld),s.premultiply(p),a.extractRotation(s),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let T=i.hemi[x];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:i}}function Vu(r){let t=new Hg(r),e=[],i=[],n=[];function s(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Gg(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),o;return a===void 0?(o=new Vu(r),t.set(n,[o])):s>=a.length?(o=new Vu(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wg=`uniform sampler2D shadow_pass;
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
}`,Xg=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],qg=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Wu=new Wt,Tr=new U,Mc=new U;function Yg(r,t,e){let i=new Mn,n=new kt,s=new kt,a=new zt,o=new ys,l=new Pa,c={},h=e.maxTextureSize,u={[Bi]:je,[je]:Bi,[qe]:qe},d=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:Vg,fragmentShader:Wg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ce;g.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new fe(g,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gn;let p=this.type;this.render=function(v,m,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||v.length===0)return;this.type===Hh&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gn);let I=r.getRenderTarget(),R=r.getActiveCubeFace(),N=r.getActiveMipmapLevel(),F=r.state;F.setBlending(Vn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=p!==this.type;D&&m.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(V=>V.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,V=v.length;G<V;G++){let J=v[G],O=J.shadow;if(O===void 0){Pt("WebGLShadowMap:",J,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);let Q=O.getFrameExtents();n.multiply(Q),s.copy(O.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/Q.x),n.x=s.x*Q.x,O.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/Q.y),n.y=s.y*Q.y,O.mapSize.y=s.y));let X=r.state.buffers.depth.getReversed();if(O.camera._reversedDepth=X,O.map===null||D===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Ss){if(J.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ri(n.x,n.y,{format:Ri,type:li,minFilter:oe,magFilter:oe,generateMipmaps:!1}),O.map.texture.name=J.name+".shadowMap",O.map.depthTexture=new rn(n.x,n.y,Ye),O.map.depthTexture.name=J.name+".shadowMapDepth",O.map.depthTexture.format=Fi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ae,O.map.depthTexture.magFilter=ae}else J.isPointLight?(O.map=new Rr(n.x),O.map.depthTexture=new ar(n.x,Ai)):(O.map=new ri(n.x,n.y),O.map.depthTexture=new rn(n.x,n.y,Ai)),O.map.depthTexture.name=J.name+".shadowMap",O.map.depthTexture.format=Fi,this.type===Gn?(O.map.depthTexture.compareFunction=X?ac:rc,O.map.depthTexture.minFilter=oe,O.map.depthTexture.magFilter=oe):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ae,O.map.depthTexture.magFilter=ae);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==n.x||O.map.height!==n.y)&&O.map.setSize(n.x,n.y);let tt=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();J.isPointLight!==!0&&O.updateMatrices(J,E);let pt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:E.layers;for(let yt=0;yt<tt;yt++){let Gt=O.getCamera(yt);if(J.isPointLight){let Z=O.camera,ut=O.matrix,vt=J.distance||Z.far;vt!==Z.far&&(Z.far=vt,Z.updateProjectionMatrix()),Tr.setFromMatrixPosition(J.matrixWorld),Z.position.copy(Tr),Mc.copy(Z.position),Mc.add(Xg[yt]),Z.up.copy(qg[yt]),Z.lookAt(Mc),Z.updateMatrixWorld(),ut.makeTranslation(-Tr.x,-Tr.y,-Tr.z),Wu.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Wu,Z.coordinateSystem,Z.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)r.setRenderTarget(O.map,yt),r.clear();else{yt===0&&(r.setRenderTarget(O.map),r.clear());let Z=O.getViewport(yt);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),F.viewport(a)}i=O.getFrustum(yt),S(m,E,Gt,J,pt,this.type)}O.isPointLightShadow!==!0&&this.type===Ss&&y(O,E),O.needsUpdate=!1}p=this.type,x.needsUpdate=!1,r.setRenderTarget(I,R,N)};function y(v,m){let E=t.update(_);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new ri(n.x,n.y,{format:Ri,type:li}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,r.setRenderTarget(v.mapPass),r.clear(),r.renderBufferDirect(m,null,E,d,_,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,r.setRenderTarget(v.map),r.clear(),r.renderBufferDirect(m,null,E,f,_,null)}function w(v,m,E,I){let R=null,N=E.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(N!==void 0)R=N;else if(R=E.isPointLight===!0?l:o,r.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let F=R.uuid,D=m.uuid,G=c[F];G===void 0&&(G={},c[F]=G);let V=G[D];V===void 0&&(V=R.clone(),G[D]=V,m.addEventListener("dispose",T)),R=V}if(R.visible=m.visible,R.wireframe=m.wireframe,I===Ss?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:u[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=r.properties.get(R);F.light=E}return R}function S(v,m,E,I,R,N){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&N===Ss)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,v.matrixWorld);let G=t.update(v),V=v.material;if(Array.isArray(V)){let J=G.groups;for(let O=0,Q=J.length;O<Q;O++){let X=J[O],tt=V[X.materialIndex];if(tt&&tt.visible){let pt=w(v,tt,I,N);v.onBeforeShadow(r,v,m,E,G,pt,X),r.renderBufferDirect(E,null,G,pt,v,X),v.onAfterShadow(r,v,m,E,G,pt,X)}}}else if(V.visible){let J=w(v,V,I,N);v.onBeforeShadow(r,v,m,E,G,J,null),r.renderBufferDirect(E,null,G,J,v,null),v.onAfterShadow(r,v,m,E,G,J,null)}}let D=v.children;for(let G=0,V=D.length;G<V;G++)S(D[G],m,E,I,R,N)}function T(v){v.target.removeEventListener("dispose",T);for(let E in c){let I=c[E],R=v.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Zg(r,t){function e(){let C=!1,q=new zt,it=null,st=new zt(0,0,0,0);return{setMask:function(dt){it!==dt&&!C&&(r.colorMask(dt,dt,dt,dt),it=dt)},setLocked:function(dt){C=dt},setClear:function(dt,mt,Nt,nt,Vt){Vt===!0&&(dt*=nt,mt*=nt,Nt*=nt),q.set(dt,mt,Nt,nt),st.equals(q)===!1&&(r.clearColor(dt,mt,Nt,nt),st.copy(q))},reset:function(){C=!1,it=null,st.set(-1,0,0,0)}}}function i(){let C=!1,q=!1,it=null,st=null,dt=null;return{setReversed:function(mt){if(q!==mt){let Nt=t.get("EXT_clip_control");mt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),q=mt;let nt=dt;dt=null,this.setClear(nt)}},getReversed:function(){return q},setTest:function(mt){mt?ft(r.DEPTH_TEST):Lt(r.DEPTH_TEST)},setMask:function(mt){it!==mt&&!C&&(r.depthMask(mt),it=mt)},setFunc:function(mt){if(q&&(mt=vu[mt]),st!==mt){switch(mt){case ga:r.depthFunc(r.NEVER);break;case us:r.depthFunc(r.ALWAYS);break;case xa:r.depthFunc(r.LESS);break;case ds:r.depthFunc(r.LEQUAL);break;case _a:r.depthFunc(r.EQUAL);break;case va:r.depthFunc(r.GEQUAL);break;case ya:r.depthFunc(r.GREATER);break;case Ma:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}st=mt}},setLocked:function(mt){C=mt},setClear:function(mt){dt!==mt&&(dt=mt,q&&(mt=1-mt),r.clearDepth(mt))},reset:function(){C=!1,it=null,st=null,dt=null,q=!1}}}function n(){let C=!1,q=null,it=null,st=null,dt=null,mt=null,Nt=null,nt=null,Vt=null;return{setTest:function(Tt){C||(Tt?ft(r.STENCIL_TEST):Lt(r.STENCIL_TEST))},setMask:function(Tt){q!==Tt&&!C&&(r.stencilMask(Tt),q=Tt)},setFunc:function(Tt,gt,Xt){(it!==Tt||st!==gt||dt!==Xt)&&(r.stencilFunc(Tt,gt,Xt),it=Tt,st=gt,dt=Xt)},setOp:function(Tt,gt,Xt){(mt!==Tt||Nt!==gt||nt!==Xt)&&(r.stencilOp(Tt,gt,Xt),mt=Tt,Nt=gt,nt=Xt)},setLocked:function(Tt){C=Tt},setClear:function(Tt){Vt!==Tt&&(r.clearStencil(Tt),Vt=Tt)},reset:function(){C=!1,q=null,it=null,st=null,dt=null,mt=null,Nt=null,nt=null,Vt=null}}}let s=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],_=null,x=!1,p=null,y=null,w=null,S=null,T=null,v=null,m=null,E=new It(0,0,0),I=0,R=!1,N=null,F=null,D=null,G=null,V=null,J=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Q=0,X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=Q>=2);let tt=null,pt={},yt=r.getParameter(r.SCISSOR_BOX),Gt=r.getParameter(r.VIEWPORT),Z=new zt().fromArray(yt),ut=new zt().fromArray(Gt);function vt(C,q,it,st){let dt=new Uint8Array(4),mt=r.createTexture();r.bindTexture(C,mt),r.texParameteri(C,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(C,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Nt=0;Nt<it;Nt++)C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY?r.texImage3D(q,0,r.RGBA,1,1,st,0,r.RGBA,r.UNSIGNED_BYTE,dt):r.texImage2D(q+Nt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,dt);return mt}let At={};At[r.TEXTURE_2D]=vt(r.TEXTURE_2D,r.TEXTURE_2D,1),At[r.TEXTURE_CUBE_MAP]=vt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[r.TEXTURE_2D_ARRAY]=vt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),At[r.TEXTURE_3D]=vt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(r.DEPTH_TEST),a.setFunc(ds),ge(!1),_i(Bl),ft(r.CULL_FACE),he(Vn);function ft(C){h[C]!==!0&&(r.enable(C),h[C]=!0)}function Lt(C){h[C]!==!1&&(r.disable(C),h[C]=!1)}function le(C,q){return C===r.FRAMEBUFFER?d[r.DRAW_FRAMEBUFFER]===q&&d[r.READ_FRAMEBUFFER]===q?!1:(r.bindFramebuffer(r.FRAMEBUFFER,q),d[r.DRAW_FRAMEBUFFER]=q,d[r.READ_FRAMEBUFFER]=q,!0):d[C]===q?!1:(r.bindFramebuffer(C,q),d[C]=q,!0)}function Rt(C){return C===r.FRAMEBUFFER&&(C=r.DRAW_FRAMEBUFFER),d[C]||null}function jt(C,q){let it=g,st=!1;if(C){it=f.get(q),it===void 0&&(it=[],f.set(q,it));let dt=C.textures;if(it.length!==dt.length||it[0]!==r.COLOR_ATTACHMENT0){for(let mt=0,Nt=dt.length;mt<Nt;mt++)it[mt]=r.COLOR_ATTACHMENT0+mt;it.length=dt.length,st=!0}}else it[0]!==r.BACK&&(it[0]=r.BACK,st=!0);st&&r.drawBuffers(it)}function ee(C){return _!==C?(r.useProgram(C),_=C,!0):!1}let Ht={[Wn]:r.FUNC_ADD,[Gh]:r.FUNC_SUBTRACT,[Vh]:r.FUNC_REVERSE_SUBTRACT};Ht[Wh]=r.MIN,Ht[Xh]=r.MAX;let ye={[Xa]:r.ZERO,[xr]:r.ONE,[qh]:r.SRC_COLOR,[Gl]:r.SRC_ALPHA,[jh]:r.SRC_ALPHA_SATURATE,[Jh]:r.DST_COLOR,[Zh]:r.DST_ALPHA,[Yh]:r.ONE_MINUS_SRC_COLOR,[_r]:r.ONE_MINUS_SRC_ALPHA,[$h]:r.ONE_MINUS_DST_COLOR,[Kh]:r.ONE_MINUS_DST_ALPHA,[Qh]:r.CONSTANT_COLOR,[tu]:r.ONE_MINUS_CONSTANT_COLOR,[eu]:r.CONSTANT_ALPHA,[iu]:r.ONE_MINUS_CONSTANT_ALPHA};function he(C,q,it,st,dt,mt,Nt,nt,Vt,Tt){if(C===Vn){x===!0&&(Lt(r.BLEND),x=!1);return}if(x===!1&&(ft(r.BLEND),x=!0),C!==Wa){if(C!==p||Tt!==R){if((y!==Wn||T!==Wn)&&(r.blendEquation(r.FUNC_ADD),y=Wn,T=Wn),Tt)switch(C){case bs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case zl:r.blendFunc(r.ONE,r.ONE);break;case kl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Hl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Ut("WebGLState: Invalid blending: ",C);break}else switch(C){case bs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case zl:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case kl:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",C);break}w=null,S=null,v=null,m=null,E.set(0,0,0),I=0,p=C,R=Tt}return}dt=dt||q,mt=mt||it,Nt=Nt||st,(q!==y||dt!==T)&&(r.blendEquationSeparate(Ht[q],Ht[dt]),y=q,T=dt),(it!==w||st!==S||mt!==v||Nt!==m)&&(r.blendFuncSeparate(ye[it],ye[st],ye[mt],ye[Nt]),w=it,S=st,v=mt,m=Nt),(nt.equals(E)===!1||Vt!==I)&&(r.blendColor(nt.r,nt.g,nt.b,Vt),E.copy(nt),I=Vt),p=C,R=!1}function ui(C,q){C.side===qe?Lt(r.CULL_FACE):ft(r.CULL_FACE);let it=C.side===je;q&&(it=!it),ge(it),C.blending===bs&&C.transparent===!1?he(Vn):he(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),s.setMask(C.colorWrite);let st=C.stencilWrite;o.setTest(st),st&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ii(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ft(r.SAMPLE_ALPHA_TO_COVERAGE):Lt(r.SAMPLE_ALPHA_TO_COVERAGE)}function ge(C){N!==C&&(C?r.frontFace(r.CW):r.frontFace(r.CCW),N=C)}function _i(C){C!==zh?(ft(r.CULL_FACE),C!==F&&(C===Bl?r.cullFace(r.BACK):C===kh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Lt(r.CULL_FACE),F=C}function ze(C){C!==D&&(O&&r.lineWidth(C),D=C)}function ii(C,q,it){C?(ft(r.POLYGON_OFFSET_FILL),(G!==q||V!==it)&&(G=q,V=it,a.getReversed()&&(q=-q,it=-it),r.polygonOffset(q,it))):Lt(r.POLYGON_OFFSET_FILL)}function di(C){C?ft(r.SCISSOR_TEST):Lt(r.SCISSOR_TEST)}function fi(C){C===void 0&&(C=r.TEXTURE0+J-1),tt!==C&&(r.activeTexture(C),tt=C)}function L(C,q,it){it===void 0&&(tt===null?it=r.TEXTURE0+J-1:it=tt);let st=pt[it];st===void 0&&(st={type:void 0,texture:void 0},pt[it]=st),(st.type!==C||st.texture!==q)&&(tt!==it&&(r.activeTexture(it),tt=it),r.bindTexture(C,q||At[C]),st.type=C,st.texture=q)}function pi(){let C=pt[tt];C!==void 0&&C.type!==void 0&&(r.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function xe(){try{r.compressedTexImage2D(...arguments)}catch(C){Ut("WebGLState:",C)}}function _e(){try{r.compressedTexImage3D(...arguments)}catch(C){Ut("WebGLState:",C)}}function ot(){try{r.texSubImage2D(...arguments)}catch(C){Ut("WebGLState:",C)}}function Ie(){try{r.texSubImage3D(...arguments)}catch(C){Ut("WebGLState:",C)}}function Dt(){try{r.compressedTexSubImage2D(...arguments)}catch(C){Ut("WebGLState:",C)}}function Bt(){try{r.compressedTexSubImage3D(...arguments)}catch(C){Ut("WebGLState:",C)}}function A(){try{r.texStorage2D(...arguments)}catch(C){Ut("WebGLState:",C)}}function M(){try{r.texStorage3D(...arguments)}catch(C){Ut("WebGLState:",C)}}function B(){try{r.texImage2D(...arguments)}catch(C){Ut("WebGLState:",C)}}function et(){try{r.texImage3D(...arguments)}catch(C){Ut("WebGLState:",C)}}function j(C){return u[C]!==void 0?u[C]:r.getParameter(C)}function rt(C,q){u[C]!==q&&(r.pixelStorei(C,q),u[C]=q)}function lt(C){Z.equals(C)===!1&&(r.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function Y(C){ut.equals(C)===!1&&(r.viewport(C.x,C.y,C.z,C.w),ut.copy(C))}function K(C,q){let it=c.get(q);it===void 0&&(it=new WeakMap,c.set(q,it));let st=it.get(C);st===void 0&&(st=r.getUniformBlockIndex(q,C.name),r.uniformBlockBinding(q,st,st),it.set(C,st))}function at(C,q,it){let dt=c.get(q).get(C);l[dt]!==it&&(r.bindBufferBase(r.UNIFORM_BUFFER,dt,it),l[dt]=it)}function Mt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,pt={},d={},l={},f=new WeakMap,g=[],_=null,x=!1,p=null,y=null,w=null,S=null,T=null,v=null,m=null,E=new It(0,0,0),I=0,R=!1,N=null,F=null,D=null,G=null,V=null,Z.set(0,0,r.canvas.width,r.canvas.height),ut.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ft,disable:Lt,bindFramebuffer:le,getBoundFramebuffer:Rt,drawBuffers:jt,useProgram:ee,setBlending:he,setMaterial:ui,setFlipSided:ge,setCullFace:_i,setLineWidth:ze,setPolygonOffset:ii,setScissorTest:di,activeTexture:fi,bindTexture:L,unbindTexture:pi,compressedTexImage2D:xe,compressedTexImage3D:_e,texImage2D:B,texImage3D:et,pixelStorei:rt,getParameter:j,updateUBOMapping:K,uniformBlockBinding:at,texStorage2D:A,texStorage3D:M,texSubImage2D:ot,texSubImage3D:Ie,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Bt,scissor:lt,viewport:Y,reset:Mt}}function Kg(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(A=>g.delete(A)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,M){return x?new OffscreenCanvas(A,M):Ks("canvas")}function y(A,M,B){let et=1,j=Bt(A);if((j.width>B||j.height>B)&&(et=B/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let rt=Math.floor(et*j.width),lt=Math.floor(et*j.height);d===void 0&&(d=p(rt,lt));let Y=M?p(rt,lt):d;return Y.width=rt,Y.height=lt,Y.getContext("2d").drawImage(A,0,0,rt,lt),Pt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+rt+"x"+lt+")."),Y}else return"data"in A&&Pt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function w(A){return A.type===Ye&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function S(A){r.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(A,M,B,et,j,rt=!1){if(A!==null){if(r[A]!==void 0)return r[A];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let lt;et&&(lt=t.get("EXT_texture_norm16"),lt||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=M;if(M===r.RED&&(B===r.FLOAT&&(Y=r.R32F),B===r.HALF_FLOAT&&(Y=r.R16F),B===r.UNSIGNED_BYTE&&(Y=r.R8),B===r.UNSIGNED_SHORT&&lt&&(Y=lt.R16_EXT),B===r.SHORT&&lt&&(Y=lt.R16_SNORM_EXT)),M===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(Y=r.R8UI),B===r.UNSIGNED_SHORT&&(Y=r.R16UI),B===r.UNSIGNED_INT&&(Y=r.R32UI),B===r.BYTE&&(Y=r.R8I),B===r.SHORT&&(Y=r.R16I),B===r.INT&&(Y=r.R32I)),M===r.RG&&(B===r.FLOAT&&(Y=r.RG32F),B===r.HALF_FLOAT&&(Y=r.RG16F),B===r.UNSIGNED_BYTE&&(Y=r.RG8),B===r.UNSIGNED_SHORT&&lt&&(Y=lt.RG16_EXT),B===r.SHORT&&lt&&(Y=lt.RG16_SNORM_EXT)),M===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(Y=r.RG8UI),B===r.UNSIGNED_SHORT&&(Y=r.RG16UI),B===r.UNSIGNED_INT&&(Y=r.RG32UI),B===r.BYTE&&(Y=r.RG8I),B===r.SHORT&&(Y=r.RG16I),B===r.INT&&(Y=r.RG32I)),M===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),B===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),B===r.UNSIGNED_INT&&(Y=r.RGB32UI),B===r.BYTE&&(Y=r.RGB8I),B===r.SHORT&&(Y=r.RGB16I),B===r.INT&&(Y=r.RGB32I)),M===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),B===r.UNSIGNED_INT&&(Y=r.RGBA32UI),B===r.BYTE&&(Y=r.RGBA8I),B===r.SHORT&&(Y=r.RGBA16I),B===r.INT&&(Y=r.RGBA32I)),M===r.RGB&&(B===r.UNSIGNED_SHORT&&lt&&(Y=lt.RGB16_EXT),B===r.SHORT&&lt&&(Y=lt.RGB16_SNORM_EXT),B===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),B===r.UNSIGNED_INT_10F_11F_11F_REV&&(Y=r.R11F_G11F_B10F)),M===r.RGBA){let K=rt?Zs:Jt.getTransfer(j);B===r.FLOAT&&(Y=r.RGBA32F),B===r.HALF_FLOAT&&(Y=r.RGBA16F),B===r.UNSIGNED_BYTE&&(Y=K===ie?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT&&lt&&(Y=lt.RGBA16_EXT),B===r.SHORT&&lt&&(Y=lt.RGBA16_SNORM_EXT),B===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function m(A,M){let B;return A?M===null||M===Ai||M===Yn?B=r.DEPTH24_STENCIL8:M===Ye?B=r.DEPTH32F_STENCIL8:M===ws&&(B=r.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ai||M===Yn?B=r.DEPTH_COMPONENT24:M===Ye?B=r.DEPTH_COMPONENT32F:M===ws&&(B=r.DEPTH_COMPONENT16),B}function E(A,M){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==ae&&A.minFilter!==oe?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function I(A){let M=new WeakRef(A);i.get(A).__ref=M,g.add(M),_.register(A,M,M)}function R(A){let M=i.get(A).__ref;M!==void 0&&(g.delete(M),_.unregister(M))}function N(A){D(A.target)}function F(A){G(A.target)}function D(A){A.removeEventListener("dispose",N),R(A),J(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function G(A){A.removeEventListener("dispose",F),R(A),Q(A)}function V(){for(let A of g){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?G(M):D(M))}g.clear(),u.clear()}function J(A){let M=i.get(A);if(M.__webglInit===void 0)return;let B=A.source,et=f.get(B);if(et){let j=et[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&O(A),Object.keys(et).length===0&&f.delete(B)}i.remove(A)}function O(A){let M=i.get(A);r.deleteTexture(M.__webglTexture);let B=A.source,et=f.get(B);delete et[M.__cacheKey],a.memory.textures--}function Q(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&D(B),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let rt=0;rt<M.__webglFramebuffer[j].length;rt++)r.deleteFramebuffer(M.__webglFramebuffer[j][rt]);else r.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)r.deleteFramebuffer(M.__webglFramebuffer[j]);else r.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&r.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&r.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let et=A.textures;for(let j=0,rt=et.length;j<rt;j++){let lt=i.get(et[j]);lt.__webglTexture&&(r.deleteTexture(lt.__webglTexture),a.memory.textures--),i.remove(et[j])}i.remove(A)}let X=0;function tt(){X=0}function pt(){return X}function yt(A){X=A}function Gt(){let A=X;return A>=n.maxTextures&&Pt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,A}function Z(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function ut(A,M){let B=i.get(A);if(A.isVideoTexture&&Ie(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let et=A.image;if(et===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{he(B,A,M);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+M)}function vt(A,M){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){he(B,A,M);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+M)}function At(A,M){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){he(B,A,M);return}e.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+M)}function ft(A,M){let B=i.get(A);if(A.version>0&&B.__version!==A.version){ui(B,A,M);return}e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+M)}let Lt={[fs]:r.REPEAT,[Ni]:r.CLAMP_TO_EDGE,[Sa]:r.MIRRORED_REPEAT},le={[ae]:r.NEAREST,[qa]:r.NEAREST_MIPMAP_NEAREST,[$l]:r.NEAREST_MIPMAP_LINEAR,[oe]:r.LINEAR,[au]:r.LINEAR_MIPMAP_NEAREST,[oi]:r.LINEAR_MIPMAP_LINEAR},Rt={[hu]:r.NEVER,[oc]:r.ALWAYS,[uu]:r.LESS,[rc]:r.LEQUAL,[du]:r.EQUAL,[ac]:r.GEQUAL,[fu]:r.GREATER,[pu]:r.NOTEQUAL};function jt(A,M){let B=M.magFilter,et=M.minFilter;if(M.type===Ye&&M.format!==Fi&&M.format!==ki&&t.has("OES_texture_float_linear")===!1&&((B!==ae||et!==ae&&et!==qa)&&Ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=ae,et=et!==ae&&et!==oe&&M.mipmaps.length>0?qa:ae),r.texParameteri(A,r.TEXTURE_WRAP_S,Lt[M.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,Lt[M.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,Lt[M.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,le[B]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,le[et]),M.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,Rt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ae||M.minFilter!==$l&&M.minFilter!==oi||M.type===Ye&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");r.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ee(A,M){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",N),I(M));let et=M.source,j=f.get(et);j===void 0&&(j={},f.set(et,j));let rt=Z(M);if(rt!==A.__cacheKey){j[rt]===void 0&&(j[rt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,B=!0),j[rt].usedTimes++;let lt=j[A.__cacheKey];lt!==void 0&&(j[A.__cacheKey].usedTimes--,lt.usedTimes===0&&O(M)),A.__cacheKey=rt,A.__webglTexture=j[rt].texture}return B}function Ht(A,M,B){return Math.floor(Math.floor(A/B)/M)}function ye(A,M,B,et){let rt=A.updateRanges;if(rt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,M.width,M.height,B,et,M.data);else{rt.sort((Mt,C)=>Mt.start-C.start);let lt=0;for(let Mt=1;Mt<rt.length;Mt++){let C=rt[lt],q=rt[Mt],it=C.start+C.count,st=Ht(q.start,M.width,4),dt=Ht(C.start,M.width,4);q.start<=it+1&&st===dt&&Ht(q.start+q.count-1,M.width,4)===st?C.count=Math.max(C.count,q.start+q.count-C.start):(++lt,rt[lt]=q)}rt.length=lt+1;let Y=e.getParameter(r.UNPACK_ROW_LENGTH),K=e.getParameter(r.UNPACK_SKIP_PIXELS),at=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,M.width);for(let Mt=0,C=rt.length;Mt<C;Mt++){let q=rt[Mt],it=Math.floor(q.start/4),st=Math.ceil(q.count/4),dt=it%M.width,mt=Math.floor(it/M.width),Nt=st,nt=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(r.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(r.TEXTURE_2D,0,dt,mt,Nt,nt,B,et,M.data)}A.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,Y),e.pixelStorei(r.UNPACK_SKIP_PIXELS,K),e.pixelStorei(r.UNPACK_SKIP_ROWS,at)}}function he(A,M,B){let et=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(et=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(et=r.TEXTURE_3D);let j=ee(A,M),rt=M.source;e.bindTexture(et,A.__webglTexture,r.TEXTURE0+B);let lt=i.get(rt);if(rt.version!==lt.__version||j===!0){if(e.activeTexture(r.TEXTURE0+B),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let nt=Jt.getPrimaries(Jt.workingColorSpace),Vt=M.colorSpace===ci?null:Jt.getPrimaries(M.colorSpace),Tt=M.colorSpace===ci||nt===Vt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment);let K=y(M.image,!1,n.maxTextureSize);K=Dt(M,K);let at=s.convert(M.format,M.colorSpace),Mt=s.convert(M.type),C=v(M.internalFormat,at,Mt,M.normalized,M.colorSpace,M.isVideoTexture);jt(et,M);let q,it=M.mipmaps,st=M.isVideoTexture!==!0,dt=lt.__version===void 0||j===!0,mt=rt.dataReady,Nt=E(M,K);if(M.isDepthTexture)C=m(M.format===ki,M.type),dt&&(st?e.texStorage2D(r.TEXTURE_2D,1,C,K.width,K.height):e.texImage2D(r.TEXTURE_2D,0,C,K.width,K.height,0,at,Mt,null));else if(M.isDataTexture)if(it.length>0){st&&dt&&e.texStorage2D(r.TEXTURE_2D,Nt,C,it[0].width,it[0].height);for(let nt=0,Vt=it.length;nt<Vt;nt++)q=it[nt],st?mt&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,q.width,q.height,at,Mt,q.data):e.texImage2D(r.TEXTURE_2D,nt,C,q.width,q.height,0,at,Mt,q.data);M.generateMipmaps=!1}else st?(dt&&e.texStorage2D(r.TEXTURE_2D,Nt,C,K.width,K.height),mt&&ye(M,K,at,Mt)):e.texImage2D(r.TEXTURE_2D,0,C,K.width,K.height,0,at,Mt,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){st&&dt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Nt,C,it[0].width,it[0].height,K.depth);for(let nt=0,Vt=it.length;nt<Vt;nt++)if(q=it[nt],M.format!==pe)if(at!==null)if(st){if(mt)if(M.layerUpdates.size>0){let Tt=pc(q.width,q.height,M.format,M.type);for(let gt of M.layerUpdates){let Xt=q.data.subarray(gt*Tt/q.data.BYTES_PER_ELEMENT,(gt+1)*Tt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,gt,q.width,q.height,1,at,Xt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,K.depth,at,q.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,nt,C,q.width,q.height,K.depth,0,q.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?mt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,K.depth,at,Mt,q.data):e.texImage3D(r.TEXTURE_2D_ARRAY,nt,C,q.width,q.height,K.depth,0,at,Mt,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{st&&dt&&e.texStorage2D(r.TEXTURE_2D,Nt,C,it[0].width,it[0].height);for(let nt=0,Vt=it.length;nt<Vt;nt++)q=it[nt],M.format!==pe?at!==null?st?mt&&e.compressedTexSubImage2D(r.TEXTURE_2D,nt,0,0,q.width,q.height,at,q.data):e.compressedTexImage2D(r.TEXTURE_2D,nt,C,q.width,q.height,0,q.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?mt&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,q.width,q.height,at,Mt,q.data):e.texImage2D(r.TEXTURE_2D,nt,C,q.width,q.height,0,at,Mt,q.data)}else if(M.isDataArrayTexture)if(st){if(dt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Nt,C,K.width,K.height,K.depth),mt)if(M.layerUpdates.size>0){let nt=pc(K.width,K.height,M.format,M.type);for(let Vt of M.layerUpdates){let Tt=K.data.subarray(Vt*nt/K.data.BYTES_PER_ELEMENT,(Vt+1)*nt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Vt,K.width,K.height,1,at,Mt,Tt)}M.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,at,Mt,K.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,C,K.width,K.height,K.depth,0,at,Mt,K.data);else if(M.isData3DTexture)st?(dt&&e.texStorage3D(r.TEXTURE_3D,Nt,C,K.width,K.height,K.depth),mt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,at,Mt,K.data)):e.texImage3D(r.TEXTURE_3D,0,C,K.width,K.height,K.depth,0,at,Mt,K.data);else if(M.isFramebufferTexture){if(dt)if(st)e.texStorage2D(r.TEXTURE_2D,Nt,C,K.width,K.height);else{let nt=K.width,Vt=K.height;for(let Tt=0;Tt<Nt;Tt++)e.texImage2D(r.TEXTURE_2D,Tt,C,nt,Vt,0,at,Mt,null),nt>>=1,Vt>>=1}}else if(M.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let nt=r.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==nt){nt.appendChild(K),u.add(M),nt.onpaint=Xt=>{let Ae=Xt.changedElements;for(let vi of u)Ae.includes(vi.image)&&(vi.needsUpdate=!0)},nt.requestPaint();return}let Vt;try{Vt=nt.getElementImageDefaultSize(K)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;nt.requestPaint();return}let Tt=Math.ceil(Vt.width),gt=Math.ceil(Vt.height);if(Tt===0||gt===0)return;(dt||A.__width!==Tt||A.__height!==gt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Tt,gt,0,r.RGBA,r.UNSIGNED_BYTE,null),A.__width=Tt,A.__height=gt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,K,{width:Tt,height:gt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(it.length>0){if(st&&dt){let nt=Bt(it[0]);e.texStorage2D(r.TEXTURE_2D,Nt,C,nt.width,nt.height)}for(let nt=0,Vt=it.length;nt<Vt;nt++)q=it[nt],st?mt&&e.texSubImage2D(r.TEXTURE_2D,nt,0,0,at,Mt,q):e.texImage2D(r.TEXTURE_2D,nt,C,at,Mt,q);M.generateMipmaps=!1}else if(st){if(dt){let nt=Bt(K);e.texStorage2D(r.TEXTURE_2D,Nt,C,nt.width,nt.height)}mt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,at,Mt,K)}else e.texImage2D(r.TEXTURE_2D,0,C,at,Mt,K);w(M)&&M.mipmapsAutoUpdate===!0&&S(et),lt.__version=rt.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ui(A,M,B){if(M.image.length!==6)return;let et=ee(A,M),j=M.source;e.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+B);let rt=i.get(j);if(j.version!==rt.__version||et===!0){e.activeTexture(r.TEXTURE0+B);let lt=Jt.getPrimaries(Jt.workingColorSpace),Y=M.colorSpace===ci?null:Jt.getPrimaries(M.colorSpace),K=M.colorSpace===ci||lt===Y?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let at=M.isCompressedTexture||M.image[0].isCompressedTexture,Mt=M.image[0]&&M.image[0].isDataTexture,C=[];for(let gt=0;gt<6;gt++)!at&&!Mt?C[gt]=y(M.image[gt],!0,n.maxCubemapSize):C[gt]=Mt?M.image[gt].image:M.image[gt],C[gt]=Dt(M,C[gt]);let q=C[0],it=s.convert(M.format,M.colorSpace),st=s.convert(M.type),dt=v(M.internalFormat,it,st,M.normalized,M.colorSpace),mt=M.isVideoTexture!==!0,Nt=rt.__version===void 0||et===!0,nt=j.dataReady,Vt=E(M,q);jt(r.TEXTURE_CUBE_MAP,M);let Tt;if(M.isDepthTexture){if(dt=m(M.format===ki,M.type),Nt)if(mt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,dt,q.width,q.height);else for(let gt=0;gt<6;gt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,q.width,q.height,0,it,st,null)}else if(at){mt&&Nt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,Vt,dt,q.width,q.height);for(let gt=0;gt<6;gt++){Tt=C[gt].mipmaps;for(let Xt=0;Xt<Tt.length;Xt++){let Ae=Tt[Xt];M.format!==pe?it!==null?mt?nt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,0,0,Ae.width,Ae.height,it,Ae.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,dt,Ae.width,Ae.height,0,Ae.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,0,0,Ae.width,Ae.height,it,st,Ae.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,dt,Ae.width,Ae.height,0,it,st,Ae.data)}}}else{if(Tt=M.mipmaps,mt&&Nt){Tt.length>0&&Vt++;let gt=Bt(C[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,Vt,dt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(Mt){mt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,C[gt].width,C[gt].height,it,st,C[gt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,C[gt].width,C[gt].height,0,it,st,C[gt].data);for(let Xt=0;Xt<Tt.length;Xt++){let vi=Tt[Xt].image[gt].image;mt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,0,0,vi.width,vi.height,it,st,vi.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,dt,vi.width,vi.height,0,it,st,vi.data)}}else{mt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,it,st,C[gt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,dt,it,st,C[gt]);for(let Xt=0;Xt<Tt.length;Xt++){let Ae=Tt[Xt];mt?nt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,0,0,it,st,Ae.image[gt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,dt,it,st,Ae.image[gt])}}}w(M)&&M.mipmapsAutoUpdate===!0&&S(r.TEXTURE_CUBE_MAP),rt.__version=j.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ge(A,M,B,et,j,rt){let lt=s.convert(B.format,B.colorSpace),Y=s.convert(B.type),K=v(B.internalFormat,lt,Y,B.normalized,B.colorSpace),at=i.get(M),Mt=i.get(B);if(Mt.__renderTarget=M,!at.__hasExternalTextures){let C=Math.max(1,M.width>>rt),q=Math.max(1,M.height>>rt);j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?e.texImage3D(j,rt,K,C,q,M.depth,0,lt,Y,null):e.texImage2D(j,rt,K,C,q,0,lt,Y,null)}e.bindFramebuffer(r.FRAMEBUFFER,A),ot(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,et,j,Mt.__webglTexture,0,_e(M)):(j===r.TEXTURE_2D||j>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,et,j,Mt.__webglTexture,rt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function _i(A,M,B){if(r.bindRenderbuffer(r.RENDERBUFFER,A),M.depthBuffer){let et=M.depthTexture,j=et&&et.isDepthTexture?et.type:null,rt=m(M.stencilBuffer,j),lt=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ot(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,_e(M),rt,M.width,M.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,_e(M),rt,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,rt,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,lt,r.RENDERBUFFER,A)}else{let et=M.textures;for(let j=0;j<et.length;j++){let rt=et[j],lt=s.convert(rt.format,rt.colorSpace),Y=s.convert(rt.type),K=v(rt.internalFormat,lt,Y,rt.normalized,rt.colorSpace);ot(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,_e(M),K,M.width,M.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,_e(M),K,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,K,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ze(A,M,B){let et=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(M.depthTexture);j.__renderTarget=M;let rt=et?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||rt.width!==M.width||rt.height!==M.height)&&(rt.width=M.width,rt.height=M.height,M.depthTexture.needsUpdate=!0),et?ft(M.depthTexture,0):ut(M.depthTexture,0);let lt=j.__webglTexture,Y=_e(M),K=et?r.TEXTURE_CUBE_MAP_POSITIVE_X+B:r.TEXTURE_2D,at=M.depthTexture.format===ki?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(M.depthTexture.format===Fi)ot(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,at,K,lt,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,at,K,lt,0);else if(M.depthTexture.format===ki)ot(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,at,K,lt,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,at,K,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ii(A){let M=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let et=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),et){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=et}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(B)for(let et=0;et<6;et++)ze(M.__webglFramebuffer[et],A,et);else A.texture.mipmaps.length>0?ze(M.__webglFramebuffer[0],A,0):ze(M.__webglFramebuffer,A,0);else if(B){M.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[et]),M.__webglDepthbuffer[et]===void 0)M.__webglDepthbuffer[et]=r.createRenderbuffer(),_i(M.__webglDepthbuffer[et],A,!1);else{let j=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=M.__webglDepthbuffer[et];r.bindRenderbuffer(r.RENDERBUFFER,rt),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,rt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),_i(M.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,rt=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,rt),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,rt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function di(A,M,B){let et=i.get(A);M!==void 0&&ge(et.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&ii(A)}function fi(A){let M=A.texture,B=i.get(A),et=i.get(M);A.addEventListener("dispose",F),I(A);let j=A.textures,rt=A.isWebGLCubeRenderTarget===!0,lt=j.length>1;if(lt||(et.__webglTexture===void 0&&(et.__webglTexture=r.createTexture()),et.__version=M.version,a.memory.textures++),rt){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let K=0;K<M.mipmaps.length;K++)B.__webglFramebuffer[Y][K]=r.createFramebuffer()}else B.__webglFramebuffer[Y]=r.createFramebuffer()}else{if(M.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<M.mipmaps.length;Y++)B.__webglFramebuffer[Y]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(lt)for(let Y=0,K=j.length;Y<K;Y++){let at=i.get(j[Y]);at.__webglTexture===void 0&&(at.__webglTexture=r.createTexture(),a.memory.textures++)}if(A.samples>0&&ot(A)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<j.length;Y++){let K=j[Y];B.__webglColorRenderbuffer[Y]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let at=s.convert(K.format,K.colorSpace),Mt=s.convert(K.type),C=v(K.internalFormat,at,Mt,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),q=_e(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,q,C,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Y,r.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),_i(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(rt){e.bindTexture(r.TEXTURE_CUBE_MAP,et.__webglTexture),jt(r.TEXTURE_CUBE_MAP,M);for(let Y=0;Y<6;Y++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)ge(B.__webglFramebuffer[Y][K],A,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else ge(B.__webglFramebuffer[Y],A,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);w(M)?S(r.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let Y=0,K=j.length;Y<K;Y++){let at=j[Y],Mt=i.get(at),C=r.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(C,Mt.__webglTexture),jt(C,at),ge(B.__webglFramebuffer,A,at,r.COLOR_ATTACHMENT0+Y,C,0),w(at)&&S(C)}e.unbindTexture()}else{let Y=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Y=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Y,et.__webglTexture),jt(Y,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)ge(B.__webglFramebuffer[K],A,M,r.COLOR_ATTACHMENT0,Y,K);else ge(B.__webglFramebuffer,A,M,r.COLOR_ATTACHMENT0,Y,0);w(M)?S(Y):M.mipmaps.length>0&&r.texParameteri(Y,r.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&ii(A)}function L(A){let M=A.textures;for(let B=0,et=M.length;B<et;B++){let j=M[B];if(w(j)&&j.mipmapsAutoUpdate===!0){let rt=T(A),lt=i.get(j).__webglTexture;e.bindTexture(rt,lt),S(rt),e.unbindTexture()}}}let pi=[];function xe(A){if(A.samples>0){if(ot(A)===!1){let M=A.textures,B=A.width,et=A.height,j=r.COLOR_BUFFER_BIT,rt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=i.get(A),Y=M.length>1;if(Y)for(let at=0;at<M.length;at++)e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let at=0;at<M.length;at++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=r.STENCIL_BUFFER_BIT)),Y){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let Mt=i.get(M[at]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Mt,0)}r.blitFramebuffer(0,0,B,et,0,0,B,et,j,r.NEAREST),l===!0&&(pi.length=0,pi.push(r.COLOR_ATTACHMENT0+at),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&pi.push(rt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,pi))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Y)for(let at=0;at<M.length;at++){e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let Mt=i.get(M[at]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+at,r.TEXTURE_2D,Mt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}}function _e(A){return Math.min(n.maxSamples,A.samples)}function ot(A){let M=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ie(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Dt(A,M){let B=A.colorSpace,et=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Ys&&B!==ci&&(Jt.getTransfer(B)===ie?(et!==pe||j!==Qe)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",B)),M}function Bt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=tt,this.getTextureUnits=pt,this.setTextureUnits=yt,this.setTexture2D=ut,this.setTexture2DArray=vt,this.setTexture3D=At,this.setTextureCube=ft,this.rebindTextures=di,this.setupRenderTarget=fi,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=ii,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ot,this.dispose=V}function Jg(r,t){function e(i,n=ci){let s,a=Jt.getTransfer(n);if(i===Qe)return r.UNSIGNED_BYTE;if(i===Za)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Ka)return r.UNSIGNED_SHORT_5_5_5_1;if(i===tc)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===ec)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===jl)return r.BYTE;if(i===Ql)return r.SHORT;if(i===ws)return r.UNSIGNED_SHORT;if(i===Ya)return r.INT;if(i===Ai)return r.UNSIGNED_INT;if(i===Ye)return r.FLOAT;if(i===li)return r.HALF_FLOAT;if(i===ic)return r.ALPHA;if(i===nc)return r.RGB;if(i===pe)return r.RGBA;if(i===Fi)return r.DEPTH_COMPONENT;if(i===ki)return r.DEPTH_STENCIL;if(i===Ja)return r.RED;if(i===$a)return r.RED_INTEGER;if(i===Ri)return r.RG;if(i===ja)return r.RG_INTEGER;if(i===Qa)return r.RGBA_INTEGER;if(i===yr||i===Mr||i===Sr||i===br)if(a===ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===yr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===br)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===yr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===br)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===to||i===eo||i===io||i===no)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===to)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===eo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===io)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===no)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===so||i===ro||i===ao||i===oo||i===lo||i===wr||i===co)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===so||i===ro)return a===ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ao)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===oo)return s.COMPRESSED_R11_EAC;if(i===lo)return s.COMPRESSED_SIGNED_R11_EAC;if(i===wr)return s.COMPRESSED_RG11_EAC;if(i===co)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ho||i===uo||i===fo||i===po||i===mo||i===go||i===xo||i===_o||i===vo||i===yo||i===Mo||i===So||i===bo||i===wo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ho)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uo)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fo)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===po)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mo)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===go)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xo)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_o)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vo)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yo)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mo)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===So)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bo)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wo)return a===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Eo||i===To||i===Ao)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Eo)return a===ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===To)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ao)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ro||i===Co||i===Er||i===Io)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ro)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Co)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Er)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Io)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yn?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var $g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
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

}`,Cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new or(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Be({vertexShader:$g,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new an(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ic=class extends Oi{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",x=new Cc,p={},y=e.getContextAttributes(),w=null,S=null,T=[],v=[],m=new kt,E=null,I=null,R=new Oe;R.viewport=new zt;let N=new Oe;N.viewport=new zt;let F=[R,N],D=new Ga,G=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ut=T[Z];return ut===void 0&&(ut=new xs,T[Z]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(Z){let ut=T[Z];return ut===void 0&&(ut=new xs,T[Z]=ut),ut.getGripSpace()},this.getHand=function(Z){let ut=T[Z];return ut===void 0&&(ut=new xs,T[Z]=ut),ut.getHandSpace()};function J(Z){let ut=v.indexOf(Z.inputSource);if(ut===-1)return;let vt=T[ut];vt!==void 0&&(vt.update(Z.inputSource,Z.frame,c||a),vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){n.removeEventListener("select",J),n.removeEventListener("selectstart",J),n.removeEventListener("selectend",J),n.removeEventListener("squeeze",J),n.removeEventListener("squeezestart",J),n.removeEventListener("squeezeend",J),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<T.length;Z++){let ut=v[Z];ut!==null&&(v[Z]=null,T[Z].disconnect(ut))}G=null,V=null,x.reset();for(let Z in p)delete p[Z];if(t.setRenderTarget(w),f=null,d=null,u=null,n=null,S=null,Gt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(m.width,m.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(w=t.getRenderTarget(),n.addEventListener("select",J),n.addEventListener("selectstart",J),n.addEventListener("selectend",J),n.addEventListener("squeeze",J),n.addEventListener("squeezestart",J),n.addEventListener("squeezeend",J),n.addEventListener("end",O),n.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,At=null,ft=null;y.depth&&(ft=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=y.stencil?ki:Fi,At=y.stencil?Yn:Ai);let Lt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Lt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new ri(d.textureWidth,d.textureHeight,{format:pe,type:Qe,depthTexture:new rn(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let vt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,vt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new ri(f.framebufferWidth,f.framebufferHeight,{format:pe,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Gt.setContext(n),Gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(Z){for(let ut=0;ut<Z.removed.length;ut++){let vt=Z.removed[ut],At=v.indexOf(vt);At>=0&&(v[At]=null,T[At].disconnect(vt))}for(let ut=0;ut<Z.added.length;ut++){let vt=Z.added[ut],At=v.indexOf(vt);if(At===-1){for(let Lt=0;Lt<T.length;Lt++)if(Lt>=v.length){v.push(vt),At=Lt;break}else if(v[Lt]===null){v[Lt]=vt,At=Lt;break}if(At===-1)break}let ft=T[At];ft&&ft.connect(vt)}}function X(Z,ut){ut===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ut.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let ut=Z.near,vt=Z.far;x.texture!==null&&(x.depthNear>0&&(ut=x.depthNear),x.depthFar>0&&(vt=x.depthFar)),D.near=N.near=R.near=ut,D.far=N.far=R.far=vt,(G!==D.near||V!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,V=D.far),D.layers.mask=Z.layers.mask|6,R.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let At=Z.parent,ft=D.cameras;X(D,At);for(let Lt=0;Lt<ft.length;Lt++)X(ft[Lt],At);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),tt(Z,D,At)};function tt(Z,ut,vt){vt===null?Z.matrix.copy(ut.matrixWorld):(Z.matrix.copy(vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ut.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ut.projectionMatrix),Z.projectionMatrixInverse.copy(ut.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=wa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(D)},this.getCameraTexture=function(Z){return p[Z]};let pt=null;function yt(Z,ut){if(h=ut.getViewerPose(c||a),g=ut,h!==null){let vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let At=!1;vt.length!==D.cameras.length&&(D.cameras.length=0,At=!0);for(let Rt=0;Rt<vt.length;Rt++){let jt=vt[Rt],ee=null;if(f!==null)ee=f.getViewport(jt);else{let ye=u.getViewSubImage(d,jt);ee=ye.viewport,Rt===0&&(t.setRenderTargetTextures(S,ye.colorTexture,ye.depthStencilTexture),t.setRenderTarget(S))}let Ht=F[Rt];Ht===void 0&&(Ht=new Oe,Ht.layers.enable(Rt),Ht.viewport=new zt,F[Rt]=Ht),Ht.matrix.fromArray(jt.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(jt.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(ee.x,ee.y,ee.width,ee.height),Rt===0&&(D.matrix.copy(Ht.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),At===!0&&D.cameras.push(Ht)}let ft=n.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Rt=u.getDepthInformation(vt[0]);Rt&&Rt.isValid&&Rt.texture&&x.init(Rt,n.renderState)}if(ft&&ft.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let Rt=0;Rt<vt.length;Rt++){let jt=vt[Rt].camera;if(jt){let ee=p[jt];ee||(ee=new or,p[jt]=ee);let Ht=u.getCameraImage(jt);ee.sourceTexture=Ht}}}}for(let vt=0;vt<T.length;vt++){let At=v[vt],ft=T[vt];At!==null&&ft!==void 0&&ft.update(At,ut,c||a)}pt&&pt(Z,ut),ut.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ut}),g=null}let Gt=new Xu;Gt.setAnimationLoop(yt),this.setAnimationLoop=function(Z){pt=Z},this.dispose=function(){}}},Qg=new Wt,ed=new Ot;ed.set(-1,0,0,0,1,0,0,0,1);function tx(r,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,uc(r)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function n(x,p,y,w,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(x,p):p.isMeshLambertMaterial?(s(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(x,p),u(x,p)):p.isMeshPhongMaterial?(s(x,p),h(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(x,p),d(x,p),p.isMeshPhysicalMaterial&&f(x,p,S)):p.isMeshMatcapMaterial?(s(x,p),g(x,p)):p.isMeshDepthMaterial?s(x,p):p.isMeshDistanceMaterial?(s(x,p),_(x,p)):p.isMeshNormalMaterial?s(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?l(x,p,y,w):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===je&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===je&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let y=t.get(p),w=y.envMap,S=y.envMapRotation;w&&(x.envMap.value=w,x.envMapRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(ed),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,y,w){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*y,x.scale.value=w*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,y){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,p){p.matcap&&(x.matcap.value=p.matcap)}function _(x,p){let y=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function ex(r,t,e,i){let n={},s={};function a(y,w){let S=w.program;i.uniformBlockBinding(y,S,n[y.id])}function o(y,w){let S=n[y.id];S===void 0&&(g(y),S=l(y),n[y.id]=S,y.addEventListener("dispose",x));let T=w.program;i.updateUBOMapping(y,T);let v=t.render.frame;s[y.id]!==v&&(c(y),s[y.id]=v)}function l(y){let w=r.createBuffer(),S=y.__size,T=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,w),r.bufferData(r.UNIFORM_BUFFER,S,T),r.bindBuffer(r.UNIFORM_BUFFER,null),w}function c(y){let w=n[y.id],S=y.uniforms,T=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let v=0,m=S.length;v<m;v++){let E=S[v];if(Array.isArray(E))for(let I=0,R=E.length;I<R;I++)h(E[I],v,I,T);else h(E,v,0,T)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(y,w,S,T){if(d(y,w,S,T)===!0){let v=y.__offset,m=y.value;if(Array.isArray(m)){let E=0;for(let I=0;I<m.length;I++){let R=m[I],N=_(R,!0);u(R,y.__data,E),E+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,v,y.__data)}}function u(y,w,S){typeof y=="number"||typeof y=="boolean"?w[S]=y:y.isMatrix3?(w[S]=y.elements[0],w[S+1]=y.elements[1],w[S+2]=y.elements[2],w[S+3]=0,w[S+4]=y.elements[3],w[S+5]=y.elements[4],w[S+6]=y.elements[5],w[S+7]=0,w[S+8]=y.elements[6],w[S+9]=y.elements[7],w[S+10]=y.elements[8],w[S+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-S),S):y.toArray(w,S)}function d(y,w,S,T){let v=y.value,m=w+"_"+S;if(Array.isArray(v)){T[m]===void 0&&(T[m]=[]);let E=T[m],I=!1;for(let R=0;R<v.length;R++)f(v[R],E,R)===!0&&(I=!0);return I}return f(v,T,m)}function f(y,w,S){if(w[S]===void 0)return typeof y=="number"||typeof y=="boolean"?w[S]=y:ArrayBuffer.isView(y)?w[S]=y.slice():w[S]=y.clone(),!0;{let T=w[S];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return w[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function g(y){let w=y.uniforms,S=0,T=16;for(let m=0,E=w.length;m<E;m++){let I=Array.isArray(w[m])?w[m]:[w[m]];for(let R=0,N=I.length;R<N;R++){let F=I[R],D=Array.isArray(F.value)?F.value:[F.value],G=Array.isArray(w[m])||Array.isArray(F.value),V=S;for(let O=0,Q=D.length;O<Q;O++){let X=D[O],tt=_(X,G),pt=S%T,yt=pt%tt.boundary,Gt=pt+yt;S+=yt,Gt!==0&&T-Gt<tt.storage&&(S+=T-Gt),O===0&&(V=S),S+=tt.storage}let J=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new J((S-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let v=S%T;return v>0&&(S+=T-v),y.__size=S,y.__cache={},this}function _(y,w){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(y){let w=y.target;w.removeEventListener("dispose",x),r.deleteBuffer(n[w.id]),delete n[w.id],delete s[w.id]}function p(){for(let y in n)r.deleteBuffer(n[y]);n={},s={}}return{bind:a,update:o,dispose:p}}var ix=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function nx(){return Hi===null&&(Hi=new we(ix,16,16,Ri,li),Hi.name="DFG_LUT",Hi.minFilter=oe,Hi.magFilter=oe,Hi.wrapS=Ni,Hi.wrapT=Ni,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var Bo=class{constructor(t={}){let{canvas:e=gu(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Qe}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,x=new Set([Qa,ja,$a]),p=new Set([Qe,Ai,ws,Yn,Za,Ka]),y=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,v=null,m=[],E=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,F=null,D=null,G=null,V=null;this._outputColorSpace=Fe;let J=0,O=0,Q=null,X=-1,tt=null,pt=new zt,yt=new zt,Gt=null,Z=new It(0),ut=0,vt=e.width,At=e.height,ft=1,Lt=null,le=null,Rt=new zt(0,0,vt,At),jt=new zt(0,0,vt,At),ee=!1,Ht=new Mn,ye=new Ra,he=!1,ui=!1,ge=new Wt,_i=new U,ze=new zt,ii={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},di=!1;function fi(){return Q===null?ft:1}let L=i;function pi(b,P){return e.getContext(b,P)}let xe,_e,ot,Ie,Dt,Bt,A,M,B,et,j,rt,lt,Y,K,at,Mt,C,q,it,st,dt,mt;try{let b={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),L===null){let P="webgl2";if(L=pi(P,b),L===null)throw pi(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(b){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ut("WebGLRenderer: "+b.message),b}function Nt(){xe=new p0(L),xe.init(),st=new Jg(L,xe),_e=new n0(L,xe,t,st),ot=new Zg(L,xe),_e.reversedDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),D=L.createFramebuffer(),G=L.createFramebuffer(),V=L.createFramebuffer(),Ie=new x0(L),Dt=new Ng,Bt=new Kg(L,xe,ot,Dt,_e,st,Ie),A=new f0(R),M=new gf(L),dt=new e0(L,M),B=new m0(L,M,Ie,dt),et=new v0(L,B,M,dt,Ie),C=new _0(L,_e,Bt),K=new s0(Dt),j=new Dg(R,A,xe,_e,dt,K),rt=new tx(R,Dt),lt=new Fg,Y=new Gg(xe),Mt=new t0(R,A,ot,et,g,l),at=new Yg(R,et,_e),mt=new ex(L,Ie,_e,ot),q=new i0(L,xe,Ie),it=new g0(L,xe,Ie),Ie.programs=j.programs,R.capabilities=_e,R.extensions=xe,R.properties=Dt,R.renderLists=lt,R.shadowMap=at,R.state=ot,R.info=Ie}_!==Qe&&(I=new M0(_,e.width,e.height,o,n,s));let nt=new Ic(R,L);this.xr=nt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let b=xe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=xe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(b){b===void 0||b===ft||(ft=b,this.setSize(vt,At,!1))},this.getSize=function(b){return b.set(vt,At)},this.setSize=function(b,P,W=!0){if(nt.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=b,At=P,e.width=Math.floor(b*ft),e.height=Math.floor(P*ft),W===!0&&(e.style.width=b+"px",e.style.height=P+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,b,P)},this.getDrawingBufferSize=function(b){return b.set(vt*ft,At*ft).floor()},this.setDrawingBufferSize=function(b,P,W){vt=b,At=P,ft=W,e.width=Math.floor(b*W),e.height=Math.floor(P*W),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,b,P)},this.setEffects=function(b){if(_===Qe){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let P=0;P<b.length;P++)if(b[P].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(pt)},this.getViewport=function(b){return b.copy(Rt)},this.setViewport=function(b,P,W,z){b.isVector4?Rt.set(b.x,b.y,b.z,b.w):Rt.set(b,P,W,z),ot.viewport(pt.copy(Rt).multiplyScalar(fi()).round())},this.getScissor=function(b){return b.copy(jt)},this.setScissor=function(b,P,W,z){b.isVector4?jt.set(b.x,b.y,b.z,b.w):jt.set(b,P,W,z),ot.scissor(yt.copy(jt).multiplyScalar(fi()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(b){ot.setScissorTest(ee=b)},this.setOpaqueSort=function(b){Lt=b},this.setTransparentSort=function(b){le=b},this.getClearColor=function(b){return b.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(b=!0,P=!0,W=!0){let z=0;if(b){let H=!1;if(Q!==null){let ct=Q.texture.format;H=x.has(ct)}if(H){let ct=Q.texture.type,St=p.has(ct),ht=Mt.getClearColor(),_t=Mt.getClearAlpha(),Ct=ht.r,Ft=ht.g,Kt=ht.b;St?(y[0]=Ct,y[1]=Ft,y[2]=Kt,y[3]=_t,L.clearBufferuiv(L.COLOR,0,y)):(w[0]=Ct,w[1]=Ft,w[2]=Kt,w[3]=_t,L.clearBufferiv(L.COLOR,0,w))}else z|=L.COLOR_BUFFER_BIT}P&&(z|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&L.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),F=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),I!==null&&I.dispose(),Mt.dispose(),lt.dispose(),Y.dispose(),Bt.dispose(),Dt.dispose(),A.dispose(),et.dispose(),B.dispose(),dt.dispose(),mt.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",qc),nt.removeEventListener("sessionend",Yc),In.stop()};function Vt(b){b.preventDefault(),cc("WebGLRenderer: Context Lost."),N=!0}function Tt(){cc("WebGLRenderer: Context Restored."),N=!1;let b=Ie.autoReset,P=at.enabled,W=at.autoUpdate,z=at.needsUpdate,H=at.type;Nt(),Ie.autoReset=b,at.enabled=P,at.autoUpdate=W,at.needsUpdate=z,at.type=H}function gt(b){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Xt(b){let P=b.target;P.removeEventListener("dispose",Xt),Ae(P)}function Ae(b){vi(b),Dt.remove(b)}function vi(b){let P=Dt.get(b).programs;P!==void 0&&(P.forEach(function(W){j.releaseProgram(W)}),(b.isShaderMaterial||b.isNodeMaterial)&&j.releaseShaderCache(b))}this.renderBufferDirect=function(b,P,W,z,H,ct){P===null&&(P=ii);let St=H.isMesh&&H.matrixWorld.determinantAffine()<0,ht=Md(b,P,W,z,H);ot.setMaterial(z,St);let _t=W.index,Ct=1;if(z.wireframe===!0){if(_t=B.getWireframeAttribute(W),_t===void 0)return;Ct=2}let Ft=W.drawRange,Kt=W.attributes.position,wt=Ft.start*Ct,Yt=(Ft.start+Ft.count)*Ct;ct!==null&&(wt=Math.max(wt,ct.start*Ct),Yt=Math.min(Yt,(ct.start+ct.count)*Ct)),_t!==null?(wt=Math.max(wt,0),Yt=Math.min(Yt,_t.count)):Kt!=null&&(wt=Math.max(wt,0),Yt=Math.min(Yt,Kt.count));let Se=Yt-wt;if(Se<0||Se===1/0)return;dt.setup(H,z,ht,W,_t);let ce,re=q;if(_t!==null&&(ce=M.get(_t),re=it,re.setIndex(ce)),H.isMesh)z.wireframe===!0?(ot.setLineWidth(z.wireframeLinewidth*fi()),re.setMode(L.LINES)):re.setMode(L.TRIANGLES);else if(H.isLine){let He=z.linewidth;He===void 0&&(He=1),ot.setLineWidth(He*fi()),H.isLineSegments?re.setMode(L.LINES):H.isLineLoop?re.setMode(L.LINE_LOOP):re.setMode(L.LINE_STRIP)}else H.isPoints?re.setMode(L.POINTS):H.isSprite&&re.setMode(L.TRIANGLES);if(H.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))re.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let He=H._multiDrawStarts,bt=H._multiDrawCounts,Ke=H._multiDrawCount,Qt=_t?M.get(_t).bytesPerElement:1,Pn=Dt.get(z).currentProgram.getUniforms();for(let Ge=0;Ge<Ke;Ge++)Pn.setValue(L,"_gl_DrawID",Ge),re.render(He[Ge]/Qt,bt[Ge])}else if(H.isInstancedMesh)re.renderInstances(wt,Se,H.count);else if(W.isInstancedBufferGeometry){let He=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,bt=Math.min(W.instanceCount,He);re.renderInstances(wt,Se,bt)}else re.render(wt,Se)};function Xc(b,P,W,z){F!==null&&b.isNodeMaterial&&F.setObject(z,b),he===!0&&K.setState(b,W,!1),b.transparent===!0&&b.side===qe&&b.forceSinglePass===!1?(b.side=je,b.needsUpdate=!0,Fs(b,P,z),b.side=Bi,b.needsUpdate=!0,Fs(b,P,z),b.side=qe):Fs(b,P,z)}this.compile=function(b,P,W=null){W===null&&(W=b),F!==null&&F.renderStart(b,P,W),v=Y.get(W),v.init(P),E.push(v),W.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),b!==W&&b.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(v.pushLight(H),H.castShadow&&v.pushShadow(H))}),v.setupLights(),F!==null&&F.updateLights(v.state.lightsArray),ui=this.localClippingEnabled,he=K.init(this.clippingPlanes,ui),he===!0&&K.setGlobalState(this.clippingPlanes,P),F!==null&&at.render(v.state.shadowsArray,W,P);let z=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ct=H.material;if(ct)if(Array.isArray(ct))for(let St=0;St<ct.length;St++){let ht=ct[St];Xc(ht,W,P,H),z.add(ht)}else Xc(ct,W,P,H),z.add(ct)}),v=E.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(b,P,W=null){let z=this.compile(b,P,W);return new Promise(H=>{function ct(){if(z.forEach(function(St){let _t=Dt.get(St).currentProgram;(_t===void 0||_t.isReady())&&z.delete(St)}),z.size===0){H(b);return}setTimeout(ct,10)}xe.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let tl=null;function vd(b){tl&&tl(b)}function qc(){In.stop()}function Yc(){In.start()}let In=new Xu;In.setAnimationLoop(vd),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(b){tl=b,nt.setAnimationLoop(b),b===null?In.stop():In.start()},nt.addEventListener("sessionstart",qc),nt.addEventListener("sessionend",Yc),this.render=function(b,P){if(P!==void 0&&P.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(b,P);let W=nt.enabled===!0&&nt.isPresenting===!0,z=I!==null&&(Q===null||W)&&I.begin(R,Q);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(P),P=nt.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,P,Q),v=Y.get(b,E.length),v.init(P),v.state.textureUnits=Bt.getTextureUnits(),E.push(v),ge.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?ye.setFromArrayCamera(P):Ht.setFromProjectionMatrix(ge,gi,P.reversedDepth),ui=this.localClippingEnabled,he=K.init(this.clippingPlanes,ui),T=lt.get(b,m.length),T.init(),m.push(T),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let St=R.xr.getDepthSensingMesh();St!==null&&el(St,P,-1/0,R.sortObjects)}el(b,P,0,R.sortObjects),T.finish(),F!==null&&F.updateLights(v.state.lightsArray),R.sortObjects===!0&&T.sort(Lt,le),di=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,di&&Mt.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),he===!0&&K.beginShadows();let H=v.state.shadowsArray;if(at.render(H,b,P),he===!0&&K.endShadows(),(z&&I.hasRenderPass())===!1){let St=T.opaque,ht=T.transmissive;if(v.setupLights(),P.isArrayCamera){let _t=P.cameras;if(ht.length>0)for(let Ct=0,Ft=_t.length;Ct<Ft;Ct++){let Kt=_t[Ct];Kc(St,ht,b,Kt)}di&&Mt.render(b);for(let Ct=0,Ft=_t.length;Ct<Ft;Ct++){let Kt=_t[Ct];Zc(T,b,Kt,Kt.viewport)}}else ht.length>0&&Kc(St,ht,b,P),di&&Mt.render(b),Zc(T,b,P)}Q!==null&&O===0&&(Bt.updateMultisampleRenderTarget(Q),Bt.updateRenderTargetMipmap(Q)),z&&I.end(R),b.isScene===!0&&b.onAfterRender(R,b,P),dt.resetDefaultState(),X=-1,tt=null,E.pop(),E.length>0?(v=E[E.length-1],Bt.setTextureUnits(v.state.textureUnits),he===!0&&K.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,F!==null&&F.renderEnd()};function el(b,P,W,z){if(b.visible===!1)return;if(b.layers.test(P.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(P);else if(b.isLight)v.pushLight(b),b.castShadow&&v.pushShadow(b);else if(b.isSprite){let St=P.isArrayCamera?ye:Ht;if(!b.frustumCulled||b.intersectsFrustum(St)){z&&ze.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ge);let ht=et.update(b),_t=b.material;_t.visible&&T.push(b,ht,_t,W,ze.z,null,P)}}else if(b.isMesh||b.isLine||b.isPoints){let St=P.isArrayCamera?ye:Ht;if(!b.frustumCulled||b.intersectsFrustum(St)){let ht=et.update(b),_t=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ze.copy(b.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),ze.copy(ht.boundingSphere.center)),ze.applyMatrix4(b.matrixWorld).applyMatrix4(ge)),Array.isArray(_t)){let Ct=ht.groups;for(let Ft=0,Kt=Ct.length;Ft<Kt;Ft++){let wt=Ct[Ft],Yt=_t[wt.materialIndex];Yt&&Yt.visible&&T.push(b,ht,Yt,W,ze.z,wt,P)}}else _t.visible&&T.push(b,ht,_t,W,ze.z,null,P)}}}let ct=b.children;for(let St=0,ht=ct.length;St<ht;St++)el(ct[St],P,W,z)}function Zc(b,P,W,z){let{opaque:H,transmissive:ct,transparent:St}=b;v.setupLightsView(W),he===!0&&K.setGlobalState(R.clippingPlanes,W),z&&ot.viewport(pt.copy(z)),H.length>0&&Fr(H,P,W),ct.length>0&&Fr(ct,P,W),St.length>0&&Fr(St,P,W),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Kc(b,P,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[z.id]===void 0){let wt=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[z.id]=new ri(1,1,{generateMipmaps:!0,type:wt?li:Qe,minFilter:oi,samples:Math.max(4,_e.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let ct=v.state.transmissionRenderTarget[z.id],St=z.viewport||pt;ct.setSize(St.z*R.transmissionResolutionScale,St.w*R.transmissionResolutionScale);let ht=R.getRenderTarget(),_t=R.getActiveCubeFace(),Ct=R.getActiveMipmapLevel();R.setRenderTarget(ct),R.getClearColor(Z),ut=R.getClearAlpha(),ut<1&&R.setClearColor(16777215,.5),R.clear(),di&&Mt.render(W);let Ft=R.toneMapping;R.toneMapping=zi;let Kt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),v.setupLightsView(z),he===!0&&K.setGlobalState(R.clippingPlanes,z),Fr(b,W,z),Bt.updateMultisampleRenderTarget(ct),Bt.updateRenderTargetMipmap(ct),xe.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Yt=0,Se=P.length;Yt<Se;Yt++){let ce=P[Yt],{object:re,geometry:He,material:bt,group:Ke}=ce;if(bt.side===qe&&re.layers.test(z.layers)){let Qt=bt.side;bt.side=je,bt.needsUpdate=!0,Jc(re,W,z,He,bt,Ke),bt.side=Qt,bt.needsUpdate=!0,wt=!0}}wt===!0&&(Bt.updateMultisampleRenderTarget(ct),Bt.updateRenderTargetMipmap(ct))}R.setRenderTarget(ht,_t,Ct),R.setClearColor(Z,ut),Kt!==void 0&&(z.viewport=Kt),R.toneMapping=Ft}function Fr(b,P,W){let z=P.isScene===!0?P.overrideMaterial:null;for(let H=0,ct=b.length;H<ct;H++){let St=b[H],{object:ht,geometry:_t,group:Ct}=St,Ft=St.material;Ft.allowOverride===!0&&z!==null&&(Ft=z),ht.layers.test(W.layers)&&Jc(ht,P,W,_t,Ft,Ct)}}function Jc(b,P,W,z,H,ct){F!==null&&H.isNodeMaterial&&F.setObject(b,H),b.onBeforeRender(R,P,W,z,H,ct),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(R,P,W,z,b,ct),H.transparent===!0&&H.side===qe&&H.forceSinglePass===!1?(H.side=je,H.needsUpdate=!0,R.renderBufferDirect(W,P,z,H,b,ct),H.side=Bi,H.needsUpdate=!0,R.renderBufferDirect(W,P,z,H,b,ct),H.side=qe):R.renderBufferDirect(W,P,z,H,b,ct),b.onAfterRender(R,P,W,z,H,ct)}function $c(b){let P=0;for(let W of b)W.texture!==null&&P++;return P}function Fs(b,P,W){P.isScene!==!0&&(P=ii);let z=Dt.get(b),H=v.state.lights,ct=v.state.shadowsArray,St=H.state.version,ht=j.getParameters(b,H.state,ct,P,W,v.state.lightProbeGridArray),_t=j.getProgramCacheKey(ht),Ct=z.programs;z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?P.environment:null,z.fog=P.fog;let Ft=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;z.envMap=A.get(b.envMap||z.environment,Ft),z.envMapRotation=z.environment!==null&&b.envMap===null?P.environmentRotation:b.envMapRotation,Ct===void 0&&(b.addEventListener("dispose",Xt),Ct=new Map,z.programs=Ct,z.programVariants=new Map);let Kt=Ct.get(_t);if(Kt!==void 0){if(z.currentProgram===Kt&&z.lightsStateVersion===St)return Qc(b,ht),Kt}else ht.uniforms=j.getUniforms(b),F!==null&&b.isNodeMaterial&&F.build(b,W,ht),b.onBeforeCompile(ht,R),Kt=j.acquireProgram(ht,_t),Ct.set(_t,Kt),z.uniforms=ht.uniforms;let wt=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(wt.clippingPlanes=K.uniform),Qc(b,ht),z.needsLights=bd(b),z.lightsStateVersion=St,z.needsLights&&(wt.ambientLightColor.value=H.state.ambient,wt.sunLights.value=H.state.sun,wt.sunLightShadows.value=H.state.sunShadow,wt.directionalLights.value=H.state.directional,wt.directionalLightShadows.value=H.state.directionalShadow,wt.spotLights.value=H.state.spot,wt.spotLightShadows.value=H.state.spotShadow,wt.rectAreaLights.value=H.state.rectArea,wt.ltc_1.value=H.state.rectAreaLTC1,wt.ltc_2.value=H.state.rectAreaLTC2,wt.pointLights.value=H.state.point,wt.pointLightShadows.value=H.state.pointShadow,wt.hemisphereLights.value=H.state.hemi,wt.sunShadowMatrix.value=H.state.sunShadowMatrix,wt.sunShadowCascade.value=H.state.sunShadowCascade,wt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,wt.spotLightMatrix.value=H.state.spotLightMatrix,wt.spotLightMap.value=H.state.spotLightMap,wt.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=$c(v.state.lightProbeGridArray),z.currentProgram=Kt,z.uniformsList=null,Kt}function yd(b,P,W,z,H){let ct=Dt.get(b),St=ct.currentProgram.id+","+z+","+H,ht=ct.programVariants.get(St);return ht===void 0?(ht=Fs(b,P,W),ct.programVariants.set(St,ht)):(ct.currentProgram=ht,ct.uniformsList=null,ct.outputColorSpace=z,ct.toneMapping=H),ht}function jc(b){if(b.uniformsList===null){let P=b.currentProgram.getUniforms();b.uniformsList=Ts.seqWithValue(P.seq,b.uniforms)}return b.uniformsList}function Qc(b,P){let W=Dt.get(b);W.outputColorSpace=P.outputColorSpace,W.batching=P.batching,W.batchingColor=P.batchingColor,W.instancing=P.instancing,W.instancingColor=P.instancingColor,W.instancingMorph=P.instancingMorph,W.skinning=P.skinning,W.morphTargets=P.morphTargets,W.morphNormals=P.morphNormals,W.morphColors=P.morphColors,W.morphTargetsCount=P.morphTargetsCount,W.numClippingPlanes=P.numClippingPlanes,W.numIntersection=P.numClipIntersection,W.vertexAlphas=P.vertexAlphas,W.vertexTangents=P.vertexTangents,W.toneMapping=P.toneMapping}function Md(b,P,W,z,H){P.isScene!==!0&&(P=ii),Bt.resetTextureUnits();let ct=P.fog,St=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?P.environment:null,ht=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Jt.workingColorSpace,_t=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ct=A.get(z.envMap||St,_t),Ft=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Kt=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),wt=!!W.morphAttributes.position,Yt=!!W.morphAttributes.normal,Se=!!W.morphAttributes.color,ce=zi;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ce=R.toneMapping);let re=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,He=re!==void 0?re.length:0,bt=Dt.get(z),Ke=v.state.lights;if(he===!0&&(ui===!0||b!==tt)){let ue=b===tt&&z.id===X;K.setState(z,b,ue)}let Qt=!1,Pn=!1;z.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==Ke.state.version||H.isBatchedMesh&&bt.batching===!1||!H.isBatchedMesh&&bt.batching===!0||H.isBatchedMesh&&bt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&bt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&bt.instancing===!1||!H.isInstancedMesh&&bt.instancing===!0||H.isSkinnedMesh&&bt.skinning===!1||!H.isSkinnedMesh&&bt.skinning===!0||H.isInstancedMesh&&bt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&bt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&bt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&bt.instancingMorph===!1&&H.morphTexture!==null||bt.envMap!==Ct||z.fog===!0&&bt.fog!==ct||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==K.numPlanes||bt.numIntersection!==K.numIntersection)||bt.vertexAlphas!==Ft||bt.vertexTangents!==Kt||bt.morphTargets!==wt||bt.morphNormals!==Yt||bt.morphColors!==Se||bt.morphTargetsCount!==He||bt.numLightProbeGrids!==$c(v.state.lightProbeGridArray)?Qt=!0:(bt.outputColorSpace!==ht||bt.toneMapping!==ce)&&(Pn=!0):(Qt=!0,bt.__version=z.version);let Ge=bt.currentProgram;(Qt===!0||Pn===!0)&&(Ge=Pn===!0?yd(z,P,H,ht,ce):Fs(z,P,H),F&&z.isNodeMaterial&&F.onUpdateProgram(z,Ge,bt));let Or=!1,dn=!1,Ln=!1,$t=Ge.getUniforms(),Ue=bt.uniforms;if(ot.useProgram(Ge.program)&&(Or=!0,dn=!0,Ln=!0),z.id!==X&&(X=z.id,dn=!0),Or||tt!==b){ot.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),$t.setValue(L,"projectionMatrix",b.projectionMatrix),$t.setValue(L,"viewMatrix",b.matrixWorldInverse);let Pe=$t.map.cameraPosition;Pe!==void 0&&Pe.setValue(L,_i.setFromMatrixPosition(b.matrixWorld)),_e.logarithmicDepthBuffer&&$t.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&$t.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),tt!==b&&(tt=b,dn=!0,Ln=!0)}if(bt.needsLights&&(Ke.state.sunShadowMap.length>0&&$t.setValue(L,"sunShadowMap",Ke.state.sunShadowMap,Bt),Ke.state.directionalShadowMap.length>0&&$t.setValue(L,"directionalShadowMap",Ke.state.directionalShadowMap,Bt),Ke.state.spotShadowMap.length>0&&$t.setValue(L,"spotShadowMap",Ke.state.spotShadowMap,Bt),Ke.state.pointShadowMap.length>0&&$t.setValue(L,"pointShadowMap",Ke.state.pointShadowMap,Bt)),H.isSkinnedMesh){$t.setOptional(L,H,"bindMatrix"),$t.setOptional(L,H,"bindMatrixInverse");let ue=H.skeleton;ue&&(ue.boneTexture===null&&ue.computeBoneTexture(),$t.setValue(L,"boneTexture",ue.boneTexture,Bt))}H.isBatchedMesh&&($t.setOptional(L,H,"batchingTexture"),$t.setValue(L,"batchingTexture",H._matricesTexture,Bt),$t.setOptional(L,H,"batchingIdTexture"),$t.setValue(L,"batchingIdTexture",H._indirectTexture,Bt),$t.setOptional(L,H,"batchingColorTexture"),H._colorsTexture!==null&&$t.setValue(L,"batchingColorTexture",H._colorsTexture,Bt));let yi=W.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&C.update(H,W,Ge),(dn||bt.receiveShadow!==H.receiveShadow)&&(bt.receiveShadow=H.receiveShadow,$t.setValue(L,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&P.environment!==null&&(Ue.envMapIntensity.value=P.environmentIntensity),Ue.dfgLUT!==void 0&&(Ue.dfgLUT.value=nx()),dn){if($t.setValue(L,"toneMappingExposure",R.toneMappingExposure),bt.needsLights&&Sd(Ue,Ln),ct&&z.fog===!0&&rt.refreshFogUniforms(Ue,ct),rt.refreshMaterialUniforms(Ue,z,ft,At,v.state.transmissionRenderTarget[b.id]),bt.needsLights&&bt.numLightProbeGrids>0){let ue=S,Pe=0;for(let Ii of v.state.lightProbeGridArray)Ii.texture!==null&&(ue.textures[Pe]=Ii.texture,ue.min[Pe]=Ii.boundingBox.min,ue.max[Pe]=Ii.boundingBox.max,ue.resolution[Pe]=Ii.resolution,ue.intensity[Pe]=Ii.intensity,Pe++);for(let Ii in ue)ue[Ii].length=Pe;Ue.probesSH.value=ue.textures,Ue.probesMin.value=ue.min,Ue.probesMax.value=ue.max,Ue.probesResolution.value=ue.resolution,Ue.probesIntensity.value=ue.intensity}Ts.upload(L,jc(bt),Ue,Bt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ts.upload(L,jc(bt),Ue,Bt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&$t.setValue(L,"center",H.center),$t.setValue(L,"modelViewMatrix",H.modelViewMatrix),$t.setValue(L,"normalMatrix",H.normalMatrix),$t.setValue(L,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let ue=z.uniformsGroups;for(let Pe=0,Ii=ue.length;Pe<Ii;Pe++){let eh=ue[Pe];mt.update(eh,Ge),mt.bind(eh,Ge)}}return Ge}function Sd(b,P){b.ambientLightColor.needsUpdate=P,b.sunLights.needsUpdate=P,b.sunLightShadows.needsUpdate=P,b.directionalLights.needsUpdate=P,b.directionalLightShadows.needsUpdate=P,b.pointLights.needsUpdate=P,b.pointLightShadows.needsUpdate=P,b.spotLights.needsUpdate=P,b.spotLightShadows.needsUpdate=P,b.rectAreaLights.needsUpdate=P,b.hemisphereLights.needsUpdate=P}function bd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(b,P,W){let z=Dt.get(b);z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Dt.get(b.texture).__webglTexture=P,Dt.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,P){let W=Dt.get(b);W.__webglFramebuffer=P,W.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(b,P=0,W=0){Q=b,J=P,O=W;let z=null,H=!1,ct=!1;if(b){let ht=Dt.get(b);if(ht.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(L.FRAMEBUFFER,ht.__webglFramebuffer),pt.copy(b.viewport),yt.copy(b.scissor),Gt=b.scissorTest,ot.viewport(pt),ot.scissor(yt),ot.setScissorTest(Gt),X=-1;return}else if(ht.__webglFramebuffer===void 0)Bt.setupRenderTarget(b);else if(ht.__hasExternalTextures)Bt.rebindTextures(b,Dt.get(b.texture).__webglTexture,Dt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ft=b.depthTexture;if(ht.__boundDepthTexture!==Ft){if(Ft!==null&&Dt.has(Ft)&&(b.width!==Ft.image.width||b.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(b)}}let _t=b.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ct=!0);let Ct=Dt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ct[P])?z=Ct[P][W]:z=Ct[P],H=!0):b.samples>0&&Bt.useMultisampledRTT(b)===!1?z=Dt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ct)?z=Ct[W]:z=Ct,pt.copy(b.viewport),yt.copy(b.scissor),Gt=b.scissorTest}else pt.copy(Rt).multiplyScalar(ft).round(),yt.copy(jt).multiplyScalar(ft).round(),Gt=ee;if(W!==0&&(z=D),ot.bindFramebuffer(L.FRAMEBUFFER,z)&&ot.drawBuffers(b,z),ot.viewport(pt),ot.scissor(yt),ot.setScissorTest(Gt),H){let ht=Dt.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,ht.__webglTexture,W)}else if(ct){let ht=P;for(let _t=0;_t<b.textures.length;_t++){let Ct=Dt.get(b.textures[_t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+_t,Ct.__webglTexture,W,ht)}}else if(b!==null&&W!==0){let ht=Dt.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ht.__webglTexture,W)}X=-1};function th(b){let P=Dt.get(b);return(P.__readFormat!==b.format||P.__readType!==b.type)&&(P.__readFormat=b.format,P.__readType=b.type,P.__formatReadable=_e.textureFormatReadable(b.format),P.__typeReadable=_e.textureTypeReadable(b.type)),P}this.readRenderTargetPixels=function(b,P,W,z,H,ct,St,ht=0){if(!(b&&b.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Dt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St]),Array.isArray(_t)&&(_t=_t[0]),_t){let Ct=ot.getBoundFramebuffer(L.READ_FRAMEBUFFER);ot.bindFramebuffer(L.READ_FRAMEBUFFER,_t);try{let Ft=b.textures[ht],Kt=Ft.format,wt=Ft.type;b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ht);let Yt=th(Ft);if(Yt.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=b.width-z&&W>=0&&W<=b.height-H&&L.readPixels(P,W,z,H,st.convert(Kt),st.convert(wt),ct)}finally{ot.bindFramebuffer(L.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(b,P,W,z,H,ct,St,ht=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Dt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St]),Array.isArray(_t)&&(_t=_t[0]),_t)if(P>=0&&P<=b.width-z&&W>=0&&W<=b.height-H){let Ct=ot.getBoundFramebuffer(L.READ_FRAMEBUFFER);ot.bindFramebuffer(L.READ_FRAMEBUFFER,_t);let Ft=b.textures[ht],Kt=Ft.format,wt=Ft.type;b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ht);let Yt=th(Ft);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Se),L.bufferData(L.PIXEL_PACK_BUFFER,ct.byteLength,L.STREAM_READ),L.readPixels(P,W,z,H,st.convert(Kt),st.convert(wt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(L.READ_FRAMEBUFFER,Ct);let ce=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await _u(L,ce,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Se),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ct),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Se),L.deleteSync(ce),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,P=null,W=0){let z=Math.pow(2,-W),H=Math.floor(b.image.width*z),ct=Math.floor(b.image.height*z),St=P!==null?P.x:0,ht=P!==null?P.y:0;Bt.setTexture2D(b,0),ot.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,St,ht,H,ct),ot.unbindTexture()},this.copyTextureToTexture=function(b,P,W=null,z=null,H=0,ct=0){let St,ht,_t,Ct,Ft,Kt,wt,Yt,Se,ce=b.isCompressedTexture?b.mipmaps[ct]:b.image;if(W!==null)St=W.max.x-W.min.x,ht=W.max.y-W.min.y,_t=W.isBox3?W.max.z-W.min.z:1,Ct=W.min.x,Ft=W.min.y,Kt=W.isBox3?W.min.z:0;else{let $t=Math.pow(2,-H);St=Math.floor(b.width*$t),ht=Math.floor(b.height*$t),b.isDataArrayTexture?_t=ce.depth:b.isData3DTexture?_t=Math.floor(ce.depth*$t):_t=1,Ct=0,Ft=0,Kt=0}z!==null?(wt=z.x,Yt=z.y,Se=z.z):(wt=0,Yt=0,Se=0);let re=st.convert(P.format),He=st.convert(P.type),bt;P.isData3DTexture?(Bt.setTexture3D(P,0),bt=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Bt.setTexture2DArray(P,0),bt=L.TEXTURE_2D_ARRAY):(Bt.setTexture2D(P,0),bt=L.TEXTURE_2D),ot.activeTexture(L.TEXTURE0),ot.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),ot.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ot.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);let Ke=ot.getParameter(L.UNPACK_ROW_LENGTH),Qt=ot.getParameter(L.UNPACK_IMAGE_HEIGHT),Pn=ot.getParameter(L.UNPACK_SKIP_PIXELS),Ge=ot.getParameter(L.UNPACK_SKIP_ROWS),Or=ot.getParameter(L.UNPACK_SKIP_IMAGES);ot.pixelStorei(L.UNPACK_ROW_LENGTH,ce.width),ot.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ce.height),ot.pixelStorei(L.UNPACK_SKIP_PIXELS,Ct),ot.pixelStorei(L.UNPACK_SKIP_ROWS,Ft),ot.pixelStorei(L.UNPACK_SKIP_IMAGES,Kt);let dn=b.isDataArrayTexture||b.isData3DTexture,Ln=P.isDataArrayTexture||P.isData3DTexture;if(b.isDepthTexture){let $t=Dt.get(b),Ue=Dt.get(P),yi=Dt.get($t.__renderTarget),ue=Dt.get(Ue.__renderTarget);ot.bindFramebuffer(L.READ_FRAMEBUFFER,yi.__webglFramebuffer),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Pe=0;Pe<_t;Pe++)dn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dt.get(b).__webglTexture,H,Kt+Pe),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dt.get(P).__webglTexture,ct,Se+Pe)),L.blitFramebuffer(Ct,Ft,Ct+St,Ft+ht,wt,Yt,wt+St,Yt+ht,L.DEPTH_BUFFER_BIT,L.NEAREST);ot.bindFramebuffer(L.READ_FRAMEBUFFER,null),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||Dt.has(b)){let $t=Dt.get(b),Ue=Dt.get(P);ot.bindFramebuffer(L.READ_FRAMEBUFFER,G),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,V);for(let yi=0;yi<_t;yi++)dn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$t.__webglTexture,H,Kt+yi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,$t.__webglTexture,H),Ln?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ue.__webglTexture,ct,Se+yi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ue.__webglTexture,ct),H!==0?L.blitFramebuffer(Ct,Ft,Ct+St,Ft+ht,wt,Yt,wt+St,Yt+ht,L.COLOR_BUFFER_BIT,L.NEAREST):Ln?L.copyTexSubImage3D(bt,ct,wt,Yt,Se+yi,Ct,Ft,St,ht):L.copyTexSubImage2D(bt,ct,wt,Yt,Ct,Ft,St,ht);ot.bindFramebuffer(L.READ_FRAMEBUFFER,null),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ln?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(bt,ct,wt,Yt,Se,St,ht,_t,re,He,ce.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(bt,ct,wt,Yt,Se,ce.width,ce.height,_t,re,ce.data):L.texSubImage3D(bt,ct,wt,Yt,Se,St,ht,_t,re,He,ce):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ct,wt,Yt,St,ht,re,He,ce.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ct,wt,Yt,ce.width,ce.height,re,ce.data):L.texSubImage2D(L.TEXTURE_2D,ct,wt,Yt,St,ht,re,He,ce);ot.pixelStorei(L.UNPACK_ROW_LENGTH,Ke),ot.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Qt),ot.pixelStorei(L.UNPACK_SKIP_PIXELS,Pn),ot.pixelStorei(L.UNPACK_SKIP_ROWS,Ge),ot.pixelStorei(L.UNPACK_SKIP_IMAGES,Or),ct===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&L.generateMipmap(bt),ot.unbindTexture()},this.initRenderTarget=function(b){Dt.get(b).__webglFramebuffer===void 0&&Bt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Bt.setTextureCube(b,0):b.isData3DTexture?Bt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Bt.setTexture2DArray(b,0):Bt.setTexture2D(b,0),ot.unbindTexture()},this.resetState=function(){J=0,O=0,Q=null,ot.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};function id(r){let t=new DataView(r),e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(r,8,e))),n=8+e,{n:s,f:a,lo:o,size:l}=i,c=new Uint16Array(r.slice(n,n+s*6));n+=s*6;let h=new Uint16Array(r.slice(n,n+s*4));n+=s*4;let u=new Int8Array(r.slice(n,n+s*3));n+=s*3;let d=new Uint8Array(r.slice(n,n+s*4));n+=s*4;let f=new Uint8Array(r.slice(n,n+s*4));n+=s*4,n+=n%2;let g=new Uint16Array(r.slice(n,n+a*6)),_=new Float32Array(s*3),x=new Int8Array(s*4);for(let y=0;y<s;y++)for(let w=0;w<3;w++)_[y*3+w]=o[w]+c[y*3+w]/65535*l[w],x[y*4+w]=u[y*3+w];let p=new Ce;return p.setAttribute("position",new ne(_,3)),p.setAttribute("normal",new ne(x,4,!0)),p.setAttribute("uv",new ne(h,2,!0)),p.setAttribute("skinIndex",new ne(d,4)),p.setAttribute("skinWeight",new ne(f,4,!0)),p.setIndex(new ne(g,1)),p.computeBoundingSphere(),p.boundingSphere.radius*=1.8,{geo:p,bones:i.bones,meta:i.meta||{},lo:o,size:l}}function nd(r,t,e=4){let i=r.width,n=i>>1,s=new Uint8Array(i*i*4),a=new Uint8Array(i*i*4),o=r.data,l=t.data,c=t.width;for(let u=0;u<i;u++)for(let d=0;d<i;d++){let f=(u*i+d)*4,g=((i+(u>>1))*c+(d>>1))*4;s[f]=o[f],s[f+1]=o[f+1],s[f+2]=o[f+2],s[f+3]=l[g+n*8],a[f]=l[(u*c+d)*4],a[f+1]=l[(u*c+d+i)*4],a[f+2]=l[g],a[f+3]=l[g+n*4]}let h=(u,d)=>{let f=new we(u,i,i,pe);return f.colorSpace=d?Fe:ci,f.generateMipmaps=!0,f.minFilter=oi,f.magFilter=oe,f.anisotropy=e,f.needsUpdate=!0,f};return{a:h(s,!0),b:h(a,!1)}}var ti={uTime:{value:0},uRim:{value:new It(.3,.34,.42)},uRimDir:{value:new U(-.3,.75,-.6)},uWet:{value:0},uDeep:{value:new U(1.15,.42,.5)},uScat:{value:new U(.02,.085,.07)}},sx=`flat varying vec4 cA, cB, cC, cD, cE;
#define uTeam cA.rgb
#define uFlash cA.a
#define uTint cB
#define uGain cC
#define uDis cD.x
#define uSun cD.y
#define uGhost cD.z
#define uGlow cD.w
#define uFlashCol cE.rgb
`;function Cr(r,t={}){let e=new on({map:r.a,normalMap:r.b,roughness:1,metalness:1,envMapIntensity:1,side:t.double?qe:Bi}),i=e.userData.u={uTeam:{value:new It("#3f86ff")},uFlash:{value:0},uFlashCol:{value:new It(1,1,1)},uDis:{value:0},uDisCol:{value:new It(1,.6,.2)},uTint:{value:new zt(1,1,1,0)},uSun:{value:1},uGhost:{value:0},uGlow:{value:1},uGain:{value:new zt(1,1,1,.05)}};return e.onBeforeCompile=n=>{Object.assign(n.uniforms,i,ti),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
${t.crowd?sx:"uniform vec3 uTeam, uFlashCol; uniform vec4 uTint, uGain; uniform float uFlash, uDis, uSun, uGhost, uGlow;"} uniform vec3 uDisCol, uRim, uRimDir, uDeep, uScat; uniform float uWet, uTime; float gTeam; vec4 gB; float gGlow;
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}`).replace("#include <map_fragment>",`vec4 tA=texture2D(map,vMapUv); gTeam=tA.a; gB=texture2D(normalMap,vNormalMapUv);
diffuseColor.rgb=mix(tA.rgb*uGain.rgb, uTeam*(tA.r*1.55), gTeam);
float disN=0.;
if(uDis>0.){ disN=h13(floor(vec3(vMapUv*46.,1.)))*.55+h13(floor(vec3(vMapUv*13.,2.)))*.45; if(disN<uDis) discard; }
diffuseColor.rgb=mix(diffuseColor.rgb,uTint.rgb,uTint.a);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(gB.b,.08,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=gB.a<.49?clamp(gB.a/.47,0.,1.):0.; gGlow=gB.a>.49?clamp((gB.a-.5)*2.,0.,1.):0.;").replace("#include <normal_fragment_maps>","vec3 mapN=vec3(gB.rg*2.-1.,0.); mapN.z=sqrt(max(1.-dot(mapN.xy,mapN.xy),.02)); normal=normalize(tbn*mapN);").replace("#include <emissivemap_fragment>",`totalEmissiveRadiance+=diffuseColor.rgb*gGlow*2.6*uGlow;
{ vec3 vd=normalize(vViewPosition); float fr=pow(1.-clamp(dot(normal,vd),0.,1.),3.4); vec3 rd=normalize((viewMatrix*vec4(uRimDir,0.)).xyz);
  float rk=fr*smoothstep(-.25,.7,dot(normal,rd)); totalEmissiveRadiance+=uRim*rk*.85*(.35+.65*uSun)+uTeam*fr*uGain.w;
  float fk=clamp(dot(normal,normalize(vd+vec3(.12,-.42,0.)))*1.25-.25,0.,1.); totalEmissiveRadiance+=diffuseColor.rgb*(uRim*.5+.07)*fk*(1.-metalnessFactor); } // light thrown back up by the ground, so faces under a brim stay readable
totalEmissiveRadiance=mix(totalEmissiveRadiance,uFlashCol*1.1,uFlash); diffuseColor.rgb*=1.-uFlash*.8;
if(uDis>0.) totalEmissiveRadiance+=uDisCol*3.*smoothstep(uDis+.09,uDis,disN);`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse*=uSun; reflectedLight.directSpecular*=uSun;`).replace("#include <opaque_fragment>",`if(uGhost>0.){ vec3 vd=normalize(vViewPosition); float fr=pow(1.-clamp(dot(normal,vd),0.,1.),2.2); outgoingLight=mix(outgoingLight*1.15,uTeam*(1.1+1.7*fr),.06+.8*fr); diffuseColor.a=uGhost*(.86+.14*fr);}
if(uWet>0.){ vec3 vq=-vViewPosition-viewMatrix[3].xyz; float wy=dot(viewMatrix[1].xyz,vq), wz=dot(viewMatrix[2].xyz,vq), wx=dot(viewMatrix[0].xyz,vq), dd=${Le.toFixed(3)}-wy+sin(wx*5.+uTime*2.6)*.018+sin(wz*7.-uTime*2.1+wx*3.)*.016;
  if(abs(wz)<1.62&&dd>0.){ outgoingLight=outgoingLight*exp(-uDeep*dd*3.4)*(1.-.25*smoothstep(0.,.3,dd))+uScat*(1.-exp(-dd*3.2)); outgoingLight=mix(outgoingLight,vec3(.72,.84,.82),smoothstep(1.9,.5,dd/max(fwidth(dd),1e-4))*.7*step(dd,.09)); } else if(abs(wz)<1.62&&dd>-.10) outgoingLight*=.62+.38*smoothstep(0.,-.10,dd); }
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"unit7",e}function Pc(r){let t=[],e={};return r.bones.forEach(([i,n,s],a)=>{let o=new _s;if(o.name=i,t.push(o),e[i]=o,o.userData.at=s,n>=0){let l=r.bones[n][2];o.position.set(s[0]-l[0],s[1]-l[1],s[2]-l[2]),t[n].add(o)}else o.position.set(...s);o.userData.rest=o.position.clone()}),{bones:t,by:e,root:t[0]}}function sd(r,t){let e=new ir(r.geo,t),i=Pc(r);for(let n of i.bones)n.parent||e.add(n);return e.updateMatrixWorld(!0),e.bind(new nr(i.bones)),e.frustumCulled=!1,e.castShadow=!0,e.receiveShadow=!0,{mesh:e,...i,model:r}}function rx(r,[t,e,i],n=[-.62,.72,.3]){let o=new Uint16Array(8192),l=gr.toHalfFloat,c=Math.hypot(...n),h=n.map(g=>g/c);for(let g=0;g<32;g++)for(let _=0;_<64;_++){let x=(g+.5)/32*Math.PI,p=((_+.5)/64-.5)*2*Math.PI,y=Math.cos(x),w=Math.sin(x)*Math.cos(p),S=Math.sin(x)*Math.sin(p),T=(g*64+_)*4,v=Math.max(0,w*h[0]+y*h[1]+S*h[2]);for(let m=0;m<3;m++){let E=y>0?e[m]+(t[m]-e[m])*Math.min(1,y*1.7):e[m]*.5+(i[m]-e[m]*.5)*Math.min(1,-y*3);E+=[5,4.2,3][m]*e[m]*Math.pow(v,14),o[T+m]=l(E)}o[T+3]=l(1)}let u=new we(o,64,32,pe,li);u.mapping=qn,u.minFilter=u.magFilter=oe,u.needsUpdate=!0;let d=new As(r),f=d.fromEquirectangular(u).texture;return d.dispose(),u.dispose(),f}var Lc=class{constructor(t){this.io=t,this.units={},this.wait={},this.arenas={},this.env=rx}unit(t){return this.wait["u"+t]||(this.wait["u"+t]=Promise.all([this.io.buf(`u/${t}.bin`),this.io.pixels(`u/${t}.webp`),this.io.pixels(`u/${t}_d.webp`)]).then(([e,i,n])=>this.units[t]={model:id(e),tex:nd(i,n)}))}common(){let t=e=>{let i=e.width>>1,n=e.height,s=e.data,a=new Uint8Array(i*n*4);for(let o=0;o<n;o++)for(let l=0;l<i;l++){let c=(o*i*2+l)*4,h=(o*i+l)*4;a[h]=s[c],a[h+1]=s[c+1],a[h+2]=s[c+2],a[h+3]=s[c+i*4]}return{data:a,width:i,height:n}};return this.wait.common||(this.wait.common=Promise.all([this.io.pixels("fx/fx.webp"),this.io.pixels("fx/water.webp")]).then(([e,i])=>{let n=t(e),s=new we(n.data,n.width,n.height,pe);s.flipY=!1,s.generateMipmaps=!0,s.minFilter=oi,s.magFilter=oe,s.needsUpdate=!0,this.fx=s,this.water=t(i)}))}arena(t){return this.arenas[t]||(this.arenas[t]=Promise.all([this.io.pixels(`a/${t}_c0.webp`),this.io.pixels(`a/${t}_h0.webp`),this.io.pixels(`a/${t}_m0.webp`),this.io.json(`a/${t}.json`)]).then(([e,i,n,s])=>({c0:e,h0:i,m0:n,meta:s})))}async broken(t,e){let i=(this.pieces||(this.pieces={}))[t];if(i){e.patch=i;return}for(let n of[1,2])try{let[s,a,o]=await Promise.all([this.io.pixels(`a/${t}_c${n}.webp`),this.io.pixels(`a/${t}_h${n}.webp`),this.io.pixels(`a/${t}_m${n}.webp`)]);e.tC&&e.addState(n,{c:s,h:a,m:o})}catch(s){this.io.warn&&this.io.warn(s)}Object.keys(e.patch).length===12&&(this.pieces={[t]:e.patch})}};var o1=new U(0,fn,-Pi),Ho=new U(0,Kn*Pi,Kn*fn),ax="varying vec2 vS; uniform vec4 uView; void main(){ vS=uView.xy+position.xy*uView.zw; gl_Position=vec4(position.xy,1.,1.); }",ox=`
precision highp float; precision highp sampler2DShadow;
varying vec2 vS; uniform sampler2D tC, tM, tW; uniform sampler2DShadow tS; uniform mat4 uShM; uniform float uT, uShOn, uWind, uZone, uGrid, uPx, uQ, uFlash, uDark; uniform sampler2D tG; uniform vec3 uDeep, uScat, uSky, uSunC; uniform vec4 uL[4]; uniform vec3 uLC[4]; uniform vec4 uRing; uniform vec3 uZC;
const float ST=${Pi}, CT=${fn}, D=${Kn.toFixed(1)}; const vec3 E=vec3(0.,${Ho.y},${Ho.z});
vec3 at(vec2 s,float h,out float t){ vec3 P=vec3(s.x,s.y*CT,-s.y*ST); t=(h-E.y)/(P.y-E.y); return E+t*(P-E); }
float sh(vec3 w){ if(uShOn<.5) return 1.; vec4 c=uShM*vec4(w,1.); vec3 q=c.xyz/c.w; if(any(greaterThan(abs(q.xy-.5),vec2(.495)))) return 1.; q.z-=.0012; vec2 px=vec2(1.1)/vec2(textureSize(tS,0));
  return (texture(tS,q+vec3(-px.x,-px.y*.4,0.))+texture(tS,q+vec3(px.x*.4,-px.y,0.))+texture(tS,q+vec3(px.x,px.y*.4,0.))+texture(tS,q+vec3(-px.x*.4,px.y,0.)))*.25; }
void main(){
  vec2 uv=vec2(vS.x/${Br},vS.y/${Dn})*.5+.5, m=texture2D(tM,uv).rg; float fall=smoothstep(.505,.53,m.g), wd=min(m.g,.45)*(1.-fall);
  if(wd>.02){ float a=vS.x*.8+vS.y*.33; uv+=vec2(sin(uT*1.5+a)*.62+sin(uT*2.9+a*2.7+vS.y)*.3, sin(uT*1.9+a*1.3)*.22)*wd*uWind*vec2(.0062,.0030); }
  vec4 c=texture2D(tC,uv); float h=c.a*7.*1.0039-1., t; if(abs(h)<.03) h=0.; vec3 w=at(vS,h,t); float ratio=m.r, d=0., gl=0.; vec3 col=c.rgb;
  if(h<${Le}&&fall<.5){
    float ts; vec3 s=at(vS,${Le},ts); d=${Le}-h; bool river=abs(s.z)<1.7; vec2 fl=river?vec2(1.,.06):vec2(.15,1.); vec2 p=s.xz*.21;
    vec4 a=texture2D(tW,p*vec2(1.,1.25)-fl*uT*.050), b=texture2D(tW,p.yx*1.9+.37-fl.yx*uT*.085); vec2 n=(a.rg+b.gr)-1., nb=(texture2D(tW,p*vec2(.8,1.)-fl*uT*.045,3.).rg+texture2D(tW,p.yx*1.3+.37-fl.yx*uT*.07,3.).gr)-1.; // the bed bends in long slow swells, not in splinters
    vec2 u2=uv+nb*vec2(.0085,.0042)*min(d*1.6,1.); vec4 c2=texture2D(tC,u2); if(c2.a*7.-1.<${Le}) { col=c2.rgb; d=mix(d,${Le}-(c2.a*7.-1.),.5); }
    float net=texture2D(tW,s.xz*.33+n*.09+uT*vec2(.012,.02)).a*texture2D(tW,s.zx*.27-n*.07-uT*vec2(.016,.01)).a; float lit=1.-ratio; col*=1.+net*3.2*lit*exp(-d*1.4);
    vec3 ab=exp(-uDeep*d*2.3); col=col*ab+uScat*(1.-exp(-d*1.7))*(.45+.55*(1.-ratio*.5));
    float spec=smoothstep(.30,.52,n.x*.7-n.y*.75)*lit; col+=uSky*(.045+.10*clamp(n.y*1.6+.3,0.,1.)); col+=uSunC*spec*.55;
    if(d<.3){ vec2 q=vec2(2./1200.,2./2502.); float lo=min(min(texture2D(tC,uv+vec2(q.x,0.)).a,texture2D(tC,uv-vec2(q.x,0.)).a),min(texture2D(tC,uv+vec2(0.,q.y)).a,texture2D(tC,uv-vec2(0.,q.y)).a)); d=max(d,${Le}-(lo*7.-1.)-.10); } // foam lies on shallows, not on the outline of whatever stands in front
    float edge=smoothstep(.24,.03,d+(a.b-.5)*.20+sin(uT*1.3+s.x*2.+s.z*3.)*.03); float fm=edge*smoothstep(.18,.75,b.b*.7+a.a*.5)*.85+smoothstep(.45,.9,a.b*b.b*1.5)*.28; col=mix(col,vec3(.78,.87,.85)*(1.-ratio*.45),clamp(fm,0.,.62)); w=s; h=${Le};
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
  float zc=t*D; gl_FragDepth=clamp(.5+.5*(${((pn+qi)/(pn-qi)).toFixed(7)}-${(2*pn*qi/(pn-qi)).toFixed(5)}/zc),0.,1.);
}`,Go=class{constructor(t,e,i,n=1){let{width:s,height:a}=t.c0;this.W=s,this.H=a,this.look=i,this.meta=t.meta;let o=this.pack(t.c0,t.h0);this.tC=new we(o,s,a,pe),this.tC.colorSpace=Fe,this.tC.minFilter=this.tC.magFilter=oe,this.tC.generateMipmaps=!1,this.tC.needsUpdate=!0,this.mw=t.m0.width>>1,this.mh=t.m0.height,this.mask=this.packMask(t.m0),this.tM=new we(this.mask,this.mw,this.mh,Ri),this.tM.minFilter=this.tM.magFilter=oe,this.tM.needsUpdate=!0,this.tW=new we(new Uint8Array(e.data.buffer.slice(e.data.byteOffset,e.data.byteOffset+e.data.byteLength)),e.width,e.height,pe),this.tW.wrapS=this.tW.wrapT=fs,this.tW.generateMipmaps=!0,this.tW.minFilter=oi,this.tW.magFilter=oe,this.tW.needsUpdate=!0;let l=h=>new U(...h),c=this.u={tC:{value:this.tC},tM:{value:this.tM},tW:{value:this.tW},tS:{value:null},uShM:{value:new Wt},uShOn:{value:0},uT:{value:0},uWind:{value:1},uZone:{value:0},uQ:{value:1},uFlash:{value:0},uDark:{value:1},tG:{value:null},uGrid:{value:0},uPx:{value:.03},uDeep:{value:l(i.deep)},uScat:{value:l(i.scat)},uSky:{value:l(i.sky)},uSunC:{value:l(i.sun)},uView:{value:new zt(0,0,Br,Dn)},uL:{value:[0,0,0,0].map(()=>new zt)},uLC:{value:[0,0,0,0].map(()=>new U)},uRing:{value:new zt},uZC:{value:new U(1,1,1)}};this.mesh=new fe(new Ce().setAttribute("position",new ne(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),new Be({vertexShader:ax,fragmentShader:ox,uniforms:c,depthFunc:us,depthWrite:!0,toneMapped:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-100,this.states=[0,0,0,0,0,0],this.patch={},this.ready={}}pack(t,e,i=0,n=0,s=t.width,a=t.height){let o=new Uint8Array(s*a*4),l=t.data,c=e.data,h=t.width,u=t.height;for(let d=0;d<a;d++){let g=((u-1-(n+d))*h+i)*4,_=d*s*4;for(let x=0;x<s;x++,g+=4,_+=4)o[_]=l[g],o[_+1]=l[g+1],o[_+2]=l[g+2],o[_+3]=c[g]}return o}packMask(t,e=0,i=0,n=t.width>>1,s=t.height){let a=new Uint8Array(n*s*2),o=t.width,l=o>>1,c=t.data;for(let h=0;h<s;h++){let u=(t.height-1-i-h)*o;for(let d=0;d<n;d++){let f=(h*n+d)*2;a[f]=c[(u+e+d)*4],a[f+1]=c[(u+l+e+d)*4]}}return a}addState(t,e){this.meta.boxes.forEach((i,n)=>{let s=Math.round(i[0]*this.W),a=Math.round(i[2]*this.H),o=Math.min(this.W-s,Math.round((i[1]-i[0])*this.W)),l=Math.min(this.H-a,Math.round((i[3]-i[2])*this.H)),c=s>>1,h=a>>1,u=o>>1,d=l>>1,f=(this.meta.from||[])[n],g=f?Math.round(f[0]*this.W):s,_=f?Math.round(f[1]*this.H):a;this.patch[t+"_"+n]={x:s,y:a,w:o,h:l,c:this.soft(this.pack(e.c,e.h,g,_,o,l),this.tC.image.data,o,l,4,s,a,this.W,30),mx:c,my:h,mw:u,mh:d,m:this.soft(this.packMask(e.m,g>>1,_>>1,u,d),this.mask,u,d,2,c,h,this.mw,15)}})}soft(t,e,i,n,s,a,o,l,c){for(let h=0;h<n;h++)for(let u=0;u<i;u++){let d=Math.min(u,h,i-1-u,n-1-h);if(d>=c){u=Math.max(u,i-1-c);continue}let f=d/c;f=f*f*(3-2*f);let g=(h*i+u)*s,_=((o+h)*l+a+u)*s;for(let x=0;x<s;x++)t[g+x]=e[_+x]+(t[g+x]-e[_+x])*f+.5}return t}*blend(t,e,i,n,s,a,o,l,c){let h=new Uint8Array(o*l*n),u=[];t.forEach((d,f)=>{let g=d&&this.patch[d+"_"+f];g&&u.push(c==="c"?[g.c,g.x,g.y,g.w,g.h]:[g.m,g.mx,g.my,g.mw,g.mh])});for(let d=0;d<l;d++){(d&3)===3&&(yield);for(let f=0;f<o;f++){let g=((a+d)*i+s+f)*n,_=(d*o+f)*n,x=-1,p=e,y=g;for(let w of u){let S=s+f-w[1],T=a+d-w[2];if(S<0||T<0||S>=w[3]||T>=w[4])continue;let v=(T*w[3]+S)*n,m=w[0],E=0;for(let I=0;I<n;I++)E+=Math.abs(m[v+I]-e[g+I]);E>x&&(x=E,p=m,y=v)}for(let w=0;w<n;w++)h[_+w]=p[y+w]}}return h}*piece(t,e){let i=this.patch[e+"_"+t],n=this.states.slice();n[t]=e;let s=t+":"+n.join("");if(!i||this.ready[s])return this.ready[s];let a=yield*this.blend(n,this.tC.image.data,this.W,4,i.x,i.y,i.w,i.h,"c"),o=yield*this.blend(n,this.mask,this.mw,2,i.mx,i.my,i.mw,i.mh,"m");return this.ready[s]={c:a,m:o}}prep(t){let e=performance.now()+t;do{if(!this.job){let i=this.states.join("");if(this.done===i)return!1;if(this.for!==i){this.for=i,this.ready={},this.todo=[];for(let s of[1,2])for(let a=0;a<6;a++)this.states[a]+s<=2&&this.patch[this.states[a]+s+"_"+a]&&this.todo.push([a,this.states[a]+s])}let n=this.todo.shift();if(!n)return this.done=i,!1;this.job=this.piece(...n)}this.job.next().done&&(this.job=null)}while(performance.now()<e);return!0}setTower(t,e,i){let n=this.patch[i+"_"+e];if(!n||this.states[e]===i)return!1;let s=this.piece(e,i),a=s.next();for(;!a.done;)a=s.next();let o=a.value;this.states[e]=i,this.job=null;let l=(c,h,u,d,f,g,_,x)=>{let p=new we(c,h,u,d);x&&(p.colorSpace=Fe),p.needsUpdate=!0,t.copyTextureToTexture(p,f,null,new kt(g,_)),p.dispose()};return l(o.c,n.w,n.h,pe,this.tC,n.x,n.y,!0),l(o.m,n.mw,n.mh,Ri,this.tM,n.mx,n.my),!0}sunAt(t,e){let[i,n]=zr(t,0,e),s=Math.min(this.mw-1,Math.max(0,(i/Br+1)/2*this.mw|0)),a=Math.min(this.mh-1,Math.max(0,(n/Dn+1)/2*this.mh|0)),o=this.mask[(a*this.mw+s)*2]/255;return Math.min(1,Math.max(.12,1.5-o*1.45))}dispose(){this.tC.dispose(),this.tM.dispose(),this.tW.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};var Ci=Math.PI/180,{sin:$,cos:Te,max:te,min:Me,abs:cn,exp:rd,PI:me}=Math,c1=me*2,hi=(r,t,e)=>{let i=Me(1,te(0,(e-r)/(t-r)));return i*i*(3-2*i)},ei=(r,t,e)=>r+(t-r)*e,Ir={moss:1.55,monkeys:1.45,swifts:1.7,fox:1.5,hounds:1.4,parrot:1.75,croc:1.45,goat:1.6,snapper:1.18,tortoise:1.55,trapper:1.5,masked:1.42,fans:1.45,shields:1.45,kennel:1.55,sergeant:1.55,watch:1.12,cog:1.35,furnace:1.12,xbow:1.32,lancer:1.32,henry:1.62,trap:1.25,boulder:1.1,shark:1.5};for(let r in Ir)["watch","cog","furnace","xbow","lancer","henry","trap","boulder","shark"].includes(r)||(Ir[r]*=r==="snapper"?1.2:1.44);var Pr={swifts:1.45,parrot:1.75},lx={moss:"moss",tortoise:"turtle",snapper:"turtle",fox:"quad",hounds:"quad",goat:"quad",croc:"croc",monkeys:"monkey",parrot:"bird",swifts:"bird",watch:"watch",cog:"cog",furnace:"furnace",trap:"trap",boulder:"still",shark:"shark"};var cx={masked:{S:{spine:[10,0,0],chest:[4,-8,0],head:[-16,6,0],armR:[-28,0,-26],foreR:[-58,0,0],wR:[70,0,24],armL:[-22,0,24],foreL:[-62,0,0],wL:[70,0,-24],legL:[-20,0,6],shinL:[26,0,0],legR:[14,0,-8],shinR:[18,0,0]},A:{chest:[-6,-42,0],spine:[-4,-16,0],armR:[-150,0,-40],foreR:[-50,0,0],wR:[121,57,60],armL:[-46,0,26],root:[0,.03,-.1]},B:{chest:[18,44,0],spine:[16,18,0],armR:[-46,0,34],foreR:[-8,0,0],wR:[96,0,0],armL:[30,0,40],legL:[-34,0,0],legR:[30,0,0],root:[0,-.04,.24]},A2:{chest:[-4,40,0],spine:[-2,14,0],armL:[-64,0,76],foreL:[-70,0,0],wL:[40,0,40],root:[0,0,-.08]},B2:{chest:[12,-46,0],spine:[12,-16,0],armL:[-74,0,-40],foreL:[-12,0,0],wL:[92,0,-20],armR:[24,0,-36],legR:[-34,0,0],legL:[28,0,0],root:[0,-.04,.22]}},fans:{S:{spine:[2,0,0],chest:[-2,10,0],head:[-10,-4,4],armR:[-34,0,-40],foreR:[-86,0,0],wR:[100,0,54],armL:[-16,0,34],foreL:[-64,0,0],wL:[34,0,26],hips:[0,0,3],legL:[-8,0,4],shinL:[12,0,0],legR:[8,0,-5]},A:{chest:[-4,-58,0],spine:[-2,-30,0],head:[0,46,0],armR:[-60,0,-84],foreR:[-58,0,0],armL:[-60,0,10],root:[0,.04,-.06],legR:[-26,0,0],shinR:[50,0,0],wR:[60,0,0]},B:{chest:[6,62,0],spine:[8,34,0],head:[0,-50,0],armR:[-92,0,36],foreR:[-4,0,0],wR:[130,0,0],armL:[20,0,60],foreL:[-20,0,0],legL:[-24,0,0],legR:[28,0,0],root:[0,-.02,.12]}},trapper:{S:{spine:[9,0,0],chest:[2,0,0],head:[-16,0,0],armR:[-22,0,-22],foreR:[-50,0,0],wR:[40,0,0],armL:[-10,0,24],foreL:[-36,0,0],legL:[-10,0,7],shinL:[16,0,0],legR:[8,0,-7],shinR:[8,0,0]},A:{chest:[-14,-30,0],spine:[-10,-14,0],head:[6,24,0],armR:[-184,0,-18],foreR:[-66,0,0],wR:[200,37,21],armL:[-78,0,6],foreL:[-10,0,0],legL:[-26,0,0],shinL:[10,0,0],root:[0,.02,-.1]},B:{chest:[24,34,0],spine:[18,14,0],head:[-14,-20,0],armR:[-48,0,14],foreR:[-4,0,0],wR:[90,0,0],armL:[30,0,30],legL:[-28,0,0],legR:[30,0,0],root:[0,-.04,.14]}},shields:{S:{spine:[8,0,0],chest:[0,-14,0],head:[-14,14,0],armL:[-52,0,8],foreL:[-46,0,0],shield:[84,-10,0],armR:[-22,0,-28],foreR:[-80,0,0],wR:[103,0,20],legL:[-20,0,6],shinL:[26,0,0],legR:[16,0,-7],shinR:[12,0,0]},A:{chest:[-2,-34,0],spine:[-4,-12,0],armR:[34,0,-34],foreR:[-112,0,0],wR:[137,0,-34],root:[0,0,-.1]},B:{chest:[10,34,0],spine:[12,12,0],armR:[-88,0,6],foreR:[-4,0,0],wR:[160,0,34],armL:[-44,0,22],legL:[-30,0,0],legR:[32,0,0],root:[0,-.03,.22]}},sergeant:{S:{spine:[-2,0,0],chest:[-6,0,0],head:[-8,0,0],armR:[-10,0,-30],foreR:[-96,0,0],wR:[65,0,10],armL:[6,0,42],foreL:[-84,0,-40],legL:[-6,0,6],legR:[6,0,-6]},A:{chest:[-10,-36,0],spine:[-6,-14,0],armR:[-158,0,-34],foreR:[-48,0,0],wR:[200,61,-13],armL:[-30,0,40],root:[0,.03,-.09]},B:{chest:[20,42,0],spine:[16,16,0],armR:[-44,0,30],foreR:[-6,0,0],wR:[112,0,0],armL:[26,0,40],foreL:[-60,0,0],legL:[-32,0,0],legR:[30,0,0],root:[0,-.03,.2]}},kennel:{S:{spine:[6,0,0],chest:[2,0,0],head:[-14,0,0],armR:[-26,0,-26],foreR:[-62,0,0],wR:[82,0,0],armL:[-8,0,30],foreL:[-40,0,0],legL:[-8,0,7],legR:[8,0,-7]},A:{chest:[-6,-40,0],spine:[-6,-14,0],armR:[10,0,-60],foreR:[-104,0,0],wR:[165,0,-30],armL:[-60,0,10],root:[0,0,-.1]},B:{chest:[14,40,0],spine:[14,16,0],armR:[-84,0,14],foreR:[-4,0,0],wR:[126,0,52],armL:[20,0,40],legL:[-30,0,0],legR:[30,0,0],root:[0,-.03,.2]}},xbow:{S:{spine:[2,0,0],chest:[0,-20,0],head:[-10,20,0],armR:[-58,0,-14],foreR:[-66,0,0],armL:[-74,0,-10],foreL:[-26,0,0],wR:[35,-7,-141],legL:[-14,0,6],shinL:[12,0,0],legR:[12,0,-6]},A:{chest:[2,-8,0],head:[6,8,6],armR:[-66,0,-10],foreR:[-60,0,0],armL:[-84,0,-14],foreL:[-14,0,0],root:[0,0,.02],wR:[32,-7,-143]},B:{chest:[-12,4,0],spine:[-8,0,0],armR:[-70,0,-14],foreR:[-78,0,0],armL:[-92,0,-10],foreL:[-30,0,0],head:[-6,0,0],root:[0,0,-.09],wR:[62,-3,-151]}},lancer:{S:{spine:[2,0,0],chest:[0,-10,0],head:[-10,10,0],armR:[-40,0,-30],foreR:[-100,0,0],wR:[154,0,13],armL:[-14,0,26],foreL:[-40,0,0],legL:[-14,0,6],legR:[12,0,-6]},A:{chest:[-14,-50,0],spine:[-10,-14,0],head:[6,50,0],armR:[-140,0,-50],foreR:[-34,0,0],wR:[14,0,-36],armL:[-84,0,0],foreL:[-6,0,0],legL:[-24,0,0],root:[0,.02,-.12]},B:{chest:[22,46,0],spine:[18,16,0],head:[-14,-36,0],armR:[-60,0,10],foreR:[-4,0,0],wR:[113,0,53],armL:[30,0,30],legL:[-20,0,0],legR:[26,0,0],root:[0,-.03,.1]}},henry:{S:{spine:[-2,0,0],chest:[-3,0,0],head:[-8,0,0],armR:[-28,0,-20],foreR:[-58,0,0],armL:[6,0,34],foreL:[-74,0,-30],wR:[-38,-25,-175],legL:[-6,0,8],legR:[6,0,-8]},A:{chest:[-4,-30,0],spine:[-2,-8,0],head:[2,34,0],armR:[-60,0,-12],foreR:[-34,0,0],armL:[-54,0,0],foreL:[20,0,40],root:[0,0,-.04],wR:[10,-1,-132]},B:{chest:[-14,-20,0],spine:[-10,-8,0],head:[-6,26,0],armR:[-78,0,-12],foreR:[-44,0,0],armL:[-40,0,0],foreL:[10,0,30],root:[0,.02,-.12],wR:[41,1,-140]}},monkeys:{S:{spine:[26,0,0],chest:[10,0,0],neck:[-14,0,0],head:[-24,0,0],armR:[-34,0,-10],foreR:[-16,0,0],armL:[-28,0,10],foreL:[-20,0,0],legL:[-36,0,14],shinL:[44,0,0],legR:[-30,0,-14],shinR:[40,0,0]},A:{chest:[-10,-36,0],spine:[-24,-10,0],armR:[-140,0,-40],foreR:[-40,0,0],armL:[-120,0,40],foreL:[-40,0,0],jaw:[22,0,0],root:[0,.1,-.06]},B:{chest:[22,32,0],spine:[10,8,0],armR:[-52,0,24],foreR:[-4,0,0],armL:[-60,0,-20],jaw:[30,0,0],root:[0,.03,.24]}}};var An=class{constructor(t=90,e=9){this.k=t,this.c=e,this.x=0,this.v=0}step(t,e=0){return this.v+=((e-this.x)*this.k-this.v*this.c)*t,this.x+=this.v*t,this.x}},Is=class{constructor(t,e){this.card=t,this.u=e,this.by=e.by,this.kind=lx[t]||"human",this.h=cx[t],this.scale=Ir[t]||1,this.fly=Pr[t]||0,this.reset(),this.rest={};for(let i of e.bones)this.rest[i.name]=i.userData.rest;if(e.by.shield){let i=e.by.shield.position.copy(this.rest.shield);i.y-=.078,i.z+=.016}this.leg=this.kind==="human"||this.kind==="monkey"?[e.by.legL&&ad(e.by.legL,e.by.shinL),e.by.shinL&&ad(e.by.shinL,e.by.footL)]:this.kind==="quad"?[.2,.15]:null}reset(t=Math.random()){this.t=t*40,this.sd=t,this.ph=t*6,this.w=0,this.run=0,this.hitT=9,this.wind=.4,this.atk=9,this.alt=0,this.drop=-1,this.deadT=-1,this.look=0,this.lookT=0,this.lookTo=0,this.act={},this.shellK=0,this.flatK=0,this.aim=0,this.heat=0,this.spin=0,this.air=1,this.sx=new An(150,11),this.sz=new An(150,11),this.sq=new An(260,14),this.lag=new An(46,6),this.turn=new An(52,6),this.vert=new An(70,7),this.gone={},this.fallX=1,this.fallZ=0,this.R={},this.T={},this.y0=0}swing(t){this.wind=te(.08,t),this.atk=-this.wind,this.alt^=1}hit(t=0,e=0,i=1){this.sx.v+=e*190*i,this.sz.v+=-t*190*i,this.sq.v-=1.4*i,this.hitT=0}land(){this.sq.v-=5.5,this.vert.v-=5}do(t,e=.6){this.act[t]={t:0,d:e}}die(t=0,e=1){this.deadT=0;let i=Math.hypot(t,e)||1;this.fallX=e/i,this.fallZ=-t/i,this.sq.v+=2}add(t,e=0,i=0,n=0){let s=this.R[t]||(this.R[t]=[0,0,0]);s[0]+=e,s[1]+=i,s[2]+=n}mix(t,e){if(e)for(let i in t)i==="root"?(this.ox+=t.root[0]*e,this.oy+=t.root[1]*e,this.oz+=t.root[2]*e):this.add(i,t[i][0]*e,t[i][1]*e,t[i][2]*e)}blend(t,e){let i=this.h.S;for(let n in t)if(n==="root")this.ox+=t.root[0]*e,this.oy+=t.root[1]*e,this.oz+=t.root[2]*e;else{let s=i[n]||[0,0,0];if(n[0]==="a"||n[0]==="f"||n[0]==="w")this.add(n,(t[n][0]-s[0])*e,(t[n][1]-s[1])*e,(t[n][2]-s[2])*e);else{let o=(n==="spine"||n==="chest")&&t[n][0]>0?.6:1;this.add(n,t[n][0]*e*o,t[n][1]*e,t[n][2]*e)}}}update(t,e=0,i=0){t=Me(t,.05),this.t+=t,this.atk+=t,this.hitT+=t;let n=e/this.scale;this.w+=((e>.06?1:0)-this.w)*Me(1,t*12),this.lag.step(t,Me(1.6,n*.75)),this.turn.step(t,te(-1,Me(1,i*.12))),this.vert.step(t,0);let s=this.sq.step(t,0);this.sx.step(t),this.sz.step(t);for(let g in this.act){let _=this.act[g];_.t+=t,_.t>_.d&&delete this.act[g]}for(let g in this.R){let _=this.R[g];_[0]=_[1]=_[2]=0}this.ox=this.oy=this.oz=0,this.rx=this.ry=this.rz=0,this.sy=1,(this.lookT-=t)<0&&(this.lookT=.8+Math.random()*2.4,this.lookTo=(Math.random()-.5)*50),this.look+=(this.lookTo*(1-this.w)-this.look)*Me(1,t*4);let a=1+this.atk/this.wind,o=0,l=0;if(this.atk<0)o=a<.62?hi(0,.62,a):1-hi(.66,.98,a),l=a<.68?0:((a-.68)/.32)**2.2;else if(this.atk<.62){let g=this.atk;l=g<.09?1+.1*$(g/.09*me):1-hi(.12,.6,g)}this.A=o,this.B=l,this[this.kind](t,n,o,l),this.common(t,s);for(let g of this.u.bones){let _=this.R[g.name];_&&g.rotation.set(_[0]*Ci,_[1]*Ci,_[2]*Ci);let x=this.gone[g.name];x!==void 0&&g.scale.setScalar(te(.001,x))}let c=this.u.mesh,h=this.u.root,u=this.scale;h.position.copy(this.rest[h.name]),h.position.x+=this.ox,h.position.y+=this.oy,h.position.z+=this.oz;let d=te(.3,this.sy*(1+s*.22)),f=1/Math.sqrt(te(.4,d));c.scale.set(u*f,u*d,u*f),c.userData.tilt=[this.rx*Ci,this.ry*Ci,this.rz*Ci]}common(t,e){let i=this.u.root.name,n=this.kind;if(n!=="still"&&(this.add(i,this.sx.x,0,this.sz.x),this.by.head&&this.add("head",-this.sx.x*.9,0,-this.sz.x*.8),this.deadT>=0)){let s=this.deadT+=t,a=Me(1,(s/.42)**2),o=s>.42?cn($((s-.42)*13))*rd(-(s-.42)*9)*10:0,l=a*88-o;if(n==="watch"||n==="cog"||n==="furnace")this.sy=1-.45*hi(0,.5,s),this.rx=7*hi(0,.5,s)*this.fallX,this.rz=9*hi(0,.5,s)*this.fallZ;else if(this.fly)this.rx=l*.9*this.fallX,this.rz=l*.7+s*300*(1-a),this.air=1-a;else if(n==="moss"||n==="turtle")if(this.card==="snapper"){let c=this.sd>.5?1:-1;this.rz=c*(30*a-o*.5),this.rx=9*a,this.oy+=.34*$(a*me)+.1*a;for(let h of["fL","fR","bL","bR"])this.gone[h]=1-.35*a;this.add("neck",40*a,26*c*a,30*c*a)}else this.add("body",0,0,l*1.75),this.oy+=.17*a+.3*$(a*me);else if(n==="croc")this.add("hips",0,0,(this.sd>.5?1:-1)*l*1.85),this.oy+=.28*$(a*me)-.06*a,this.add("jaw",30*a,0,0);else if(n==="quad"){this.rz=(this.sd>.5?1:-1)*l,this.oy+=a*.12;for(let c of["fUpL","fUpR","bUpL","bUpR"])this.add(c,-24*a+14*o*.1,0,0)}else this.rx=l*this.fallX,this.rz=l*this.fallZ,this.oy+=.06*a,this.add("armL",-50*a,0,60*a),this.add("armR",-40*a,0,-64*a),this.add("legL",-20*a,0,10*a),this.add("legR",14*a,0,-8*a),this.add("head",14*o*.1,0,0)}}chain(t,e,i,n=1,s=0){let a=this.lag.x,o=this.turn.x,l=this.vert.x;for(let c=0;c<t.length;c++){let h=c/t.length,u=$(this.t*i[1]-c*.9+this.sd*9);this.add(t[c],(e[c]||0)+(a*14+l*10)*n*(.6+h),o*34*(.5+h)*n+(s?0:u*i[0]*(.5+h)),s?u*i[0]*(.5+h):0)}}human(t,e,i,n){let s=this.card,a=this.h.S,o=this.t,l=this.w,c=1-l;this.ph+=e*t*4.9;let h=this.ph,u=$(h),d=$(o*2.3)*c;for(let S in a){let v=S[0]==="l"||S.startsWith("shin")?c:1;this.add(S,a[S][0]*v,a[S][1]*v,a[S][2]*v)}let f=Me(1,te(0,(e-.55)/.6)),g=ei(30,42,f)*l,_=(S,T)=>{let v=-$(T)*g,m=(te(0,$(T+2.1))*ei(46,74,f)+6)*l;this.add("leg"+S,v-4*l,0,0),this.add("shin"+S,m,0,0),this.add("foot"+S,(-v-m)*.62+te(0,-$(T))*10*l,0,0)};_("L",h),_("R",h+me);let x=s==="shields"?.35:s==="xbow"||s==="henry"?.2:.75;this.add("armL",u*30*l*x,0,0),this.add("armR",-u*26*l*x*.8,0,0),this.add("hips",0,u*7*l,Te(h)*5*l),this.add("spine",(7+9*f)*l,-u*5*l,-Te(h)*3*l),this.add("chest",0,-u*9*l,0),this.add("head",-8*l*f,u*7*l,0),this.oy+=cn(Te(h))*.035*l*(1+f),this.add("chest",-d*1.8,0,0),this.add("armL",d*1.6,0,d*1.5),this.add("armR",d*1.6,0,-d*1.5),this.add("head",d*1.5+$(o*.9+2)*2*c,this.look*(i+n>0?0:.55),$(o*.7)*2*c),this.oy+=d*.004;let p=this.h.A2&&this.alt;this.blend(p?this.h.A2:this.h.A,i),this.blend(p?this.h.B2:this.h.B,n);{let S=this.R,T=(S.spine?.[0]||0)+(S.chest?.[0]||0)+(S.hips?.[0]||0);T>6&&this.add("head",-(T-6),0,0)}let y=S=>{let T=this.act[S];return T?$(Me(1,T.t/T.d)*me)**.6:0},w;(w=y("whistle"))&&(this.add("armL",-100*w,0,-10*w),this.add("foreL",-84*w,0,0),this.add("head",-14*w,0,0),this.add("chest",-8*w,0,0)),(w=y("lay"))&&(this.add("spine",34*w,0,0),this.add("legL",-46*w,0,0),this.add("shinL",74*w,0,0),this.add("legR",-34*w,0,0),this.add("shinR",66*w,0,0),this.oy-=.1*w,this.add("armL",-40*w,0,0)),(w=y("cheer"))&&(this.add("armR",-130*w+$(o*14)*12*w,0,0),this.add("armL",-140*w-$(o*14)*12*w,0,0),this.oy+=cn($(o*9))*.09*w,this.add("head",-8*w,0,0)),(w=y("order"))&&(this.add("armR",-86*w,0,24*w),this.add("foreR",80*w,0,0),this.add("wR",60*w,0,0),this.add("chest",0,20*w,0)),(w=y("block"))&&(this.add("armL",-24*w,0,-14*w),this.add("shield",14*w,-6*w,0),this.add("spine",8*w,0,0),this.oz-=.06*w),(w=y("roar"))&&(this.add("armR",-90*w,0,-30*w),this.add("armL",-90*w,0,40*w),this.add("foreL",60*w,0,0),this.add("head",-14*w,$(o*30)*3*w,0),this.add("chest",-14*w,0,0),this.oy+=.04*w),this.gone.wR=(s==="fans"||s==="trapper"||s==="lancer")&&this.atk>.02&&this.atk<(this.back??(s==="fans"?1.6:.55))?0:1,this.by.cape1&&this.chain(this.by.cape3?["cape1","cape2","cape3"]:["cape1","cape2"],[2,3,3],[2.4,1.7],1,1),this.by.pony1&&this.chain(["pony1","pony2","pony3"],[0,2,4],[6,2.1],1.2),this.by.tail1&&this.chain(["tail1","tail2"],[0,8],[9,3],1.4),this.by.sash1&&this.chain(["sash1","sash2"],[0,0],[3,2.2],-.8,1),this.ground2(["L","R"])}ground2(t){let e=this.R,[i,n]=this.leg,s=e.hips||[0,0,0],a=9;for(let o of t){let l=((e["leg"+o]?.[0]||0)+s[0])*Ci,c=(e["shin"+o]?.[0]||0)*Ci,h=(e["leg"+o]?.[2]||0)*Ci;a=Me(a,-(i*Te(l)+n*Te(l+c))*Te(h))}this.oy+=-(i+n)-a}monkey(t,e,i,n){let s=this.h.S,a=this.w,o=this.t,l=1-a;this.ph+=e*t*5.4;let c=this.ph;for(let g in s)this.add(g,...s[g]);let h=$(c),u=$(c+.5);this.add("armL",h*52*a-14*a,0,0),this.add("armR",u*52*a-14*a,0,0),this.add("legL",-$(c+2.6)*44*a,0,0),this.add("legR",-$(c+3)*44*a,0,0),this.add("spine",(12+12*Te(c))*a,0,0),this.add("head",(-14-8*Te(c))*a,0,0),this.oy+=te(0,$(c+1.2))*.15*a;let d=te(0,$(o*.9+this.sd*9)-.86)*7*l;this.add("armR",-90*d,0,20*d),this.add("foreR",-100*d+$(o*26)*16*d,0,0),this.add("head",$(o*2)*3*l,this.look*.9,d*16),this.add("chest",-$(o*3)*2*l,0,0),this.add("jaw",4+4*$(o*2.2),0,0),this.add("earL",0,$(o*7)*5,0),this.add("earR",0,-$(o*7)*5,0),this.blend(this.h.A,i),this.blend(this.h.B,n);let f=this.act.steal;if(f){let g=$(Me(1,f.t/f.d)*me);this.oy+=g*.32,this.ry+=Me(1,f.t/f.d)*360,this.add("armR",-120*g,0,0),this.add("armL",-120*g,0,0)}this.chain(["tail1","tail2","tail3","tail4"],[-6,-10,-8,14],[13,2.6],-.9),this.ground2(["L","R"])}quad(t,e,i,n){let s=this.card,a=this.w,o=this.t,l=1-a,c=this.run=ei(this.run,this.charge?1:s==="goat"?0:Me(1,te(0,(e-.62)*2.4)),Me(1,t*6));this.ph+=e*t*ei(5.6,3.9,c);let h=this.ph,u=(p,y,w,S)=>{let T=-$(w)*S,v=te(0,$(w+2))*S*1.35,m=p==="f";this.add(p+"Up"+y,T*a,0,0),this.add(p+"Lo"+y,(m?-1:1)*0+(m?v*.9:v*.75)*a,0,0),this.add(p+"Ft"+y,(-T*.35-v*.25)*a,0,0)},d=ei(30,52,c),f=c;u("f","L",ei(h,h,f),d),u("f","R",ei(h+me,h+.55,f),d),u("b","R",ei(h+.15,h+me+.2,f),d),u("b","L",ei(h+me+.15,h+me+.75,f),d),this.oy+=(cn(Te(h))*.035*(1-c)+te(0,$(h+.9))*.17*c)*a;let g=$(h+.4)*c*a;this.add("hips",g*11,0,0),this.add("spine",-g*13,0,0),this.add("chest",-g*6+3*a,$(h)*3*a*(1-c),0),this.add("neck",(10*c+$(h*2)*3)*a,0,0),this.add("head",g*9-4*c*a-6,0,0);let _=$(o*2.6)*l;this.add("chest",_*1.2,0,0),this.add("neck",_*1.6,this.look*.5,0),this.add("head",0,this.look*.5,$(o*.8)*5*l);let x=te(0,$(o*1.7+this.sd*5)-.9)*10;if(this.add("earL",0,x*26,-c*22),this.add("earR",0,0,c*22+x*20),this.add("jaw",s==="hounds"?8+6*$(o*11):0,0,0),s==="goat"){if(this.add("neck",-16*i+40*n+(this.charge?26:0),0,0),this.add("head",-8*i+34*n+(this.charge?24:0),0,0),this.add("hips",-26*i+6*n,0,0),this.add("fUpL",-46*i,0,0),this.add("fUpR",-58*i,0,0),this.add("fLoL",60*i,0,0),this.add("fLoR",70*i,0,0),this.oz+=-.16*i+.3*n,this.oy+=.18*i,this.chain(["beard"],[0],[7,2.4],-1.2),this.chain(["tail1"],[0],[16,9],.3),l>.5&&i+n<.05){let p=te(0,$(o*.8+this.sd*7)-.8)*5;this.add("fUpR",-30*p*cn($(o*6)),0,0),this.add("neck",14*p,0,0)}}else if(this.add("hips",9*i-6*n,0,0),this.add("chest",10*i-10*n,0,0),this.add("neck",14*i-12*n,0,0),this.add("head",-16*i+6*n,0,n*(this.alt?16:-16)),this.add("jaw",34*i+26*n*(this.atk<0?1:te(0,1-this.atk*12)),0,0),this.add("fUpL",20*i-44*n,0,0),this.add("fUpR",16*i-34*n,0,0),this.add("bUpL",-12*i+34*n,0,0),this.add("bUpR",-12*i+30*n,0,0),this.oy+=-.07*i+.1*n,this.oz+=-.13*i+.32*n,this.chain(["tail1","tail2","tail3"],s==="fox"?[-4,-4,-6]:[10,4,0],s==="fox"?[9,1.9]:[17,8-3*a],s==="fox"?-.9:-.3),s==="fox"){for(let m=1;m<4;m++)this.add("tail"+m,$(h-.7-m*.8)*(7+5*m)*a*(.5+.5*c),$(h*.5-m*.9)*(9+5*m)*a,0);this.add("hips",0,$(h*.5)*6*a,$(h*.5)*7*a),this.oy+=te(0,$(h+.9))*.07*c*a;let p=1+this.atk/this.wind,y=this.atk<0?te(0,(p-.46)/.54):1,w=this.atk<0?$(y*me*.94):0,S=this.atk<0?hi(0,.2,p)*(1-hi(.4,.52,p)):0,T=this.atk>.13&&this.atk<.46?$((this.atk-.13)/.33*me):0,v=this.atk<0?hi(.45,1,y):1-hi(.06,.34,this.atk);this.oy+=w*.46-S*.05+T*.15,this.add("hips",S*-4-34*w*(1-v)+40*v-10*T,0,$(o*44)*7*S),this.add("neck",-18*v,0,0);for(let m of["L","R"])this.add("fUp"+m,-44*w,0,0),this.add("fLo"+m,40*w*(1-v),0,0),this.add("bUp"+m,40*w*(1-v)-20*v,0,0);this.add("tail1",26*w-30*v,0,0),this.add("tail2",16*w-14*v,$(o*30)*12*S,0)}if(this.act.howl){let p=$(Me(1,this.act.howl.t/this.act.howl.d)*me);this.add("neck",-30*p,0,0),this.add("head",-34*p,0,0),this.add("jaw",24*p,0,0)}}four(t,e,i){this.add("fL",-$(t)*e*i,0,te(0,Te(t))*14*i),this.add("bR",-$(t+.3)*e*i,0,-te(0,Te(t))*14*i),this.add("fR",$(t)*e*i,0,-te(0,-Te(t))*14*i),this.add("bL",$(t+.3)*e*i,0,te(0,-Te(t))*14*i)}moss(t,e,i,n){let s=this.w,a=this.t,o=1-s;this.ph+=e*t*7;let l=this.ph;this.four(l,34,s),this.add("body",0,$(l)*6*s,$(l)*9*s),this.oy+=cn(Te(l))*.05*s,this.add("head",$(a*1.9)*4*o-6,this.look*.8,-$(l)*5*s),this.add("jaw",te(0,$(a*1.1+this.sd*8)-.8)*50,0,0),this.add("cap",this.lag.x*-5+this.vert.x*8+$(a*2.2)*2,0,this.turn.x*12),this.add("body",-16*i+30*n,0,0),this.add("head",-20*i+12*n,0,0),this.add("jaw",26*i,0,0),this.oz+=-.1*i+.26*n,this.oy+=.06*i+.05*n;let c=this.flatK=ei(this.flatK,this.flat?1:0,Me(1,t*(this.flat?14:9)));if(c>.01){this.add("body",0,0,178*c),this.oy+=.17*c+(c<.98?.5*$(c*me):0);for(let[h,u]of[["fL",0],["fR",1.6],["bL",3],["bR",4.4]])this.add(h,$(a*13+u)*34*c,0,0);this.add("head",-14*c+$(a*9)*8*c,0,0)}this.hh=.62}turtle(t,e,i,n){let s=this.card,a=s==="snapper",o=this.w,l=this.t,c=1-o;this.ph+=e*t*(a?3.4:6.5);let h=this.ph;if(this.four(h,a?24:26,o),this.add("body",$(h*2)*1.6*o,$(h)*3*o,$(h)*4*o),this.oy+=cn(Te(h))*.022*o+$(l*1.5)*.006,this.add("neck",$(l*1.2)*4+$(h*2)*3*o,this.look*.5*c+$(h)*5*o,0),this.add("head",-$(l*1.2)*4-6,this.look*.4,0),this.add("jaw",te(0,$(l*.7+this.sd*4)-.75)*30,0,0),this.chain(["tail1","tail2"],[0,0],[10,1.6],-.3),a)this.add("neck",-26*i+22*n,0,0),this.add("head",8*i-14*n,0,0),this.add("jaw",42*i+10*n*(this.atk<0?1:0),0,0),this.add("body",-11*i+9*n,0,0),this.add("fL",-34*i+10*n,0,0),this.add("fR",-34*i+10*n,0,0),this.oy+=.16*i-.05*n,this.oz+=-.1*i+.22*n;else{this.add("neck",-16*i+18*n,0,0),this.add("head",-14*i+12*n,0,0),this.add("jaw",24*i,0,0),this.oz+=-.05*i+.14*n;let f=this.act.ink;if(f){let g=$(Me(1,f.t/f.d)*me);this.oy+=g*.08,this.add("shell",0,0,$(f.t*26)*5*g),this.add("neck",-20*g,0,0)}}let u=this.shellK=ei(this.shellK,this.hill||this.shell?1:0,Me(1,t*(this.hill?30:this.shell?16:5)));if(u>.004){let f=1-u*.97;for(let g of["neck","tail1","fL","fR","bL","bR"])this.gone[g]=f;this.oy-=(a?.34:.17)*u,this.shell&&this.add("shell",$(l*40)*1.2*u,0,0)}else for(let f of["neck","tail1","fL","fR","bL","bR"])this.gone[f]=1;let d=this.act.wake;if(d){let f=d.t/d.d;this.add("body",$(f*30)*5*(1-f),0,Te(f*34)*6*(1-f)),this.add("neck",-24*$(f*me),0,0),this.add("jaw",40*$(f*me),0,0),this.oy+=.25*$(Me(1,f*1.6)*me)}}croc(t,e,i,n){let s=this.w,a=this.t,o=1-s,l=this.swim?1:0;this.ph+=e*t*5.4;let c=this.ph;for(let[u,d,f]of[["fUpL",0,1],["bUpR",.2,-1],["fUpR",me,-1],["bUpL",me+.2,1]])this.add(u,0,Te(c+d)*30*s*f,te(0,-$(c+d))*22*s*f+(l?-40*f:0)),this.add(u.replace("Up","Lo"),0,0,-te(0,-$(c+d))*14*s*f);let h=u=>$(c-u)*ei(13,14,l)*s+$(a*1.4-u)*3*o;this.add("hips",0,h(.8),0),this.add("spine",0,-h(.3)*.9,0),this.add("hips",0,0,-$(c)*7*s*(1-l)),this.add("chest",0,h(0)*.7,$(c)*10*s*(1-l)),this.add("head",-4+$(a*1.3)*3*o,h(-.8)*.75+this.look*.5,0);for(let u=1;u<5;u++)this.add("tail"+u,u===1?-3:-2,h(.8+u*.75)*(1+u*.3)+this.turn.x*14,0);if(this.oy+=cn(Te(c))*.02*s-l*.16,this.add("jaw",te(0,$(a*.6+this.sd*6)-.5)*34*(.5+.5*o),0,0),this.add("chest",-14*i+6*n,0,0),this.add("head",-26*i+12*n,0,n*(this.alt?30:-30)*(this.atk>0?Te(this.atk*26):1)),this.add("jaw",46*i+34*n*(this.atk<0?1-this.B:0),0,0),this.oz+=-.14*i+.34*n,this.oy+=.05*i,this.add("tail1",0,26*i-30*n,0),this.add("tail3",0,30*i-36*n,0),this.alt&&this.atk>0&&this.atk<.62&&!l){let u=hi(.02,.56,this.atk),d=$(u*me),f=this.sd>.5?1:-1;this.add("hips",0,0,360*u*f),this.oy+=.27*d,this.oz+=.1*d,this.add("jaw",-14*d,0,0);for(let g of["fUpL","bUpL","fUpR","bUpR"])this.add(g,0,0,(g.endsWith("L")?-34:34)*d);for(let g=1;g<5;g++)this.add("tail"+g,0,$(this.atk*22-g)*14*d,0)}}bird(t,e,i,n){let s=this.card==="parrot",a=this.t,o=this.w,l=this.down=ei(this.down||0,this.ground?1:0,Me(1,t*9)),c=(s?11:19)*(1+.25*o),h=s?0:hi(.55,.9,$(a*1.1+this.sd*12))*o;this.ph+=t*c*(1-h*.85);let u=this.ph,d=$(u),f=(s?48:52)*(1-h*.8)*(1-l*.6),g=(_,x)=>{this.add("w1"+x,0,_*Te(u)*12,_*(d*f+8)-_*l*34),this.add("w2"+x,0,-_*te(0,-Te(u))*14,_*($(u-.8)*f*.62)),this.by["w3"+x]&&this.add("w3"+x,0,0,_*$(u-1.5)*f*.5)};if(g(1,"L"),g(-1,"R"),this.oy+=(-d*(s?.055:.03)+$(a*2.1+this.sd*9)*.05)*(1-l),this.add("body",(s?-20:-4)+24*o*(s?1:.7)+l*10,0,this.turn.x*-26+(l?$(a*22)*8*l:0)),this.add("head",(s?12:0)-18*o*(s?1:.4)+$(a*1.7)*4,this.look*.6,0),this.add("tail1",$(a*3)*6+d*5-10*this.lag.x,this.turn.x*16,0),s&&(this.add("tail2",$(a*3-1)*8,this.turn.x*20,0),this.add("legL",40*o-10,0,0),this.add("legR",40*o-14,0,0),this.add("jaw",this.act.echo?cn($(a*16))*30:te(0,$(a*1.3)-.8)*60,0,0),this.act.echo)){let _=$(Me(1,this.act.echo.t/this.act.echo.d)*me);this.add("w1L",0,0,40*_),this.add("w1R",0,0,-40*_),this.oy+=.15*_,this.add("head",-16*_,$(a*12)*14*_,0)}s?(this.add("neck",-30*i+30*n,0,0),this.add("head",-16*i+18*n,0,0),this.add("jaw",20*n,0,0),this.oz+=-.06*i-.05*n):(this.add("body",-24*i+44*n,0,0),this.oz+=-.2*i+.5*n,this.oy+=.22*i-.42*n,this.add("w1L",0,40*n,20*i),this.add("w1R",0,-40*n,-20*i))}watch(t,e,i,n){let s=this.t;this.add("turn",0,this.aim/Ci,0),this.add("head",$(s*1.4)*4-6*i,i+n>.02?0:this.look*.6,0),this.add("bow",-3+4*i-9*n,0,0),this.T.bow=-.1*n;let a=$(s*3.1),o=$(s*3.1-1),l=$(s*3.1-2);this.add("flag",0,a*14,0),this.add("flag2",0,o*24,0),this.add("flag3",0,l*30,0),this.add("top",$(s*.9)*.5,0,$(s*.7)*.6+this.sz.x*.3),this.rise(),this.slide("bow",this.T.bow)}cog(t,e,i,n){this.spin+=t*(60+900*i+400*n),this.add("turn",0,this.aim/Ci,0),this.add("drum",0,this.spin,0),this.add("key",-this.spin*.5,0,0),this.add("gb",0,0,this.spin*.45),this.add("gs",0,0,-this.spin*.79),this.add("arm",-8*i+16*n,0,0),this.slide("arm",.03*i-.13*n),this.add("turn",4*i-7*n,0,$(this.t*31)*(.3+i)),this.oz+=-.05*n,this.rise()}furnace(t){let e=this.heat,i=this.t;this.add("body",0,0,$(i*(18+30*e))*1.6*e),this.sy=1+$(i*(4+10*e))*(.012+.035*e),this.rise()}slide(t,e){let i=this.by[t];i&&(i.position.z=this.rest[t].z+e)}rise(){if(this.build!==void 0&&this.build<1){let t=this.build,e=1+2.2*(t-1)**3+1.2*(t-1)**2;this.sy*=te(.04,e),this.oy-=(1-hi(0,.8,t))*.3}}trap(t){let e=this.jaw=ei(this.jaw??0,this.shut?1:0,Me(1,t*40)),i=this.shut?$(this.t*50)*4*rd(-(this.shutT=(this.shutT||0)+t)*8):0;this.add("jawL",0,0,82*e+i),this.add("jawR",0,0,-82*e-i)}still(){}shark(t){this.ph+=t*7;let e=this.ph,i=this.act.bite,n=i?$(Me(1,i.t/i.d)*me):0;this.add("chest",-30*n,$(e)*6,0),this.add("body",8*n,-$(e-.6)*9,0),this.add("tail1",0,-$(e-1.3)*16,0),this.add("tail2",0,-$(e-2)*20,0),this.add("tail3",0,-$(e-2.6)*24,0),this.add("jaw",46*n*(i&&i.t/i.d<.55?1:.1),0,0),this.add("head",-16*n,0,0),this.add("finL",0,0,$(e)*10),this.add("finR",0,0,-$(e)*10),this.oy+=n*.55}},ad=(r,t)=>Math.hypot(r.userData.at[0]-t.userData.at[0],r.userData.at[1]-t.userData.at[1],r.userData.at[2]-t.userData.at[2]);var Lr=(r,t,e)=>r+(t-r)*e,Rn=Math.random;var hx=`attribute vec4 aP,aS,aC,aX; varying vec2 vU; varying vec4 vC; varying vec2 vX; void main(){ float c=cos(aP.w), s=sin(aP.w); vec2 q=(position.xy+vec2(0.,aX.z))*aS.xy; q=vec2(q.x*c-q.y*s,q.x*s+q.y*c); vec3 w=aS.w>.5?aP.xyz+vec3(q.x,0.,-q.y):aP.xyz+vec3(q.x,q.y*${fn.toFixed(6)},-q.y*${Pi.toFixed(6)});
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); gl_Position.z-=aX.w*gl_Position.w; float n=floor(aS.z+.5), tall=n>=48.&&n<56.&&mod(n,8.)<4.?2.:1.; vec2 o=vec2(mod(n,8.),floor(n/8.)); vec2 uv=vec2(position.x+.5,(.5-position.y)*tall); vU=(o+clamp(uv,vec2(.012),vec2(.988,tall-.012)))/8.; vC=aC; vX=aX.xy; }`,ux="uniform sampler2D tA; varying vec2 vU; varying vec4 vC; varying vec2 vX; void main(){ vec4 t=texture2D(tA,vU); float a=t.a*vC.a; if(a<.004) discard; vec3 c=t.r*vC.rgb+vX.y*t.r*t.r*t.r*vec3(1.,.92,.72); gl_FragColor=vec4(c*a,a*(1.-vX.x)); }",Ps=new It,od=new Map,Vo=r=>{if(Array.isArray(r))return r;let t=od.get(r);if(!t){Ps.set(r);let e=Ps.convertLinearToSRGB();t=[e.r,e.g,e.b],od.set(r,t)}return t},Dr=class{constructor(t,e,i,n=!0){this.cap=e;let s=this.g=new En;s.setAttribute("position",new ne(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),s.setIndex([0,1,2,0,2,3]);for(let a of["aP","aS","aC","aX"]){let o=this[a]=new sn(new Float32Array(e*4),4);o.setUsage(Lo),s.setAttribute(a,o)}this.m=new fe(s,new Be({vertexShader:hx,fragmentShader:ux,uniforms:{tA:{value:t}},transparent:!0,depthWrite:!1,depthTest:n,blending:Wa,blendSrc:xr,blendDst:_r,blendSrcAlpha:Xa,blendDstAlpha:xr,toneMapped:!1})),this.m.frustumCulled=!1,this.m.renderOrder=i,this.n=0}put(t,e,i,n,s,a,o,l,c,h,u,d,f,g,_,x){if(this.n>=this.cap)return;let p=this.n++*4,y=this.aP.array,w=this.aS.array,S=this.aC.array,T=this.aX.array;y[p]=t,y[p+1]=e,y[p+2]=i,y[p+3]=n,w[p]=s,w[p+1]=a,w[p+2]=o,w[p+3]=l,S[p]=c,S[p+1]=h,S[p+2]=u,S[p+3]=d,T[p]=f,T[p+1]=g,T[p+2]=_,T[p+3]=x}done(){this.g.instanceCount=this.n;for(let t of["aP","aS","aC","aX"]){let e=this[t];e.clearUpdateRanges(),this.n&&(e.addUpdateRange(0,this.n*4),e.needsUpdate=!0)}this.m.visible=this.n>0}},dx={x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,drag:0,s0:.5,s1:.5,asp:1,rot:0,vr:0,life:.5,wait:0,c:0,fr:1,loop:0,c0:null,c1:null,a:1,in:.08,out:.5,add:0,hot:0,flat:0,piv:0,bias:.0016,stick:0,bounce:0,wob:0,along:0,top:0,follow:null,grow:.5},Wo=class{constructor(t,e=620){this.flat=new Dr(t,220,2),this.air=new Dr(t,e,20),this.over=new Dr(t,160,30,!1),this.L=[],this.cap=e,this.k=1,this.groups=[this.flat.m,this.air.m,this.over.m],this.shapes=[]}add(t){if(this.L.length>=this.cap){if(t.flat)return null;this.L.shift()}let e={...dx,...t,t:0};return e.c0=Vo(e.c0||"#ffffff"),e.c1=e.c1?Vo(e.c1):e.c0,this.L.push(e),e}many(t,e){t=Math.max(1,Math.round(t*this.k));for(let i=0;i<t;i++){let n=e(i,t);n&&this.add(n)}}update(t,e){let i=this.L,n=0;for(let s=0;s<i.length;s++){let a=i[s];if(a.wait>0){a.wait-=t,i[n++]=a;continue}if(a.t+=t,a.t>=a.life){a.end&&a.end(a);continue}if(i[n++]=a,a.follow){let o=a.follow;a.x=o.X+Dc(a.ox),a.y=o.Y+Dc(a.oy),a.z=o.Z+Dc(a.oz)}else{let o=Math.max(0,1-a.drag*t);a.vx*=o,a.vy=a.vy*o-a.g*t,a.vz*=o,a.x+=a.vx*t+(a.wob?Math.sin(a.t*3+a.rot)*a.wob*t:0),a.y+=a.vy*t,a.z+=a.vz*t,a.y<.03&&a.vy<0&&(a.bounce||a.stick)&&(a.y=.03,a.bounce?(a.vy*=-a.bounce,a.vx*=.6,a.vz*=.6,a.vr*=.5):a.vy=a.vx=a.vz=a.g=a.vr=0)}a.rot+=a.vr*t}i.length=n}draw(){let t=this.flat,e=this.air,i=this.over;t.n=e.n=i.n=0;for(let n of this.L){if(n.wait>0)continue;let s=n.t/n.life,a=1-(1-s)**(1/Math.max(.05,1-n.grow)),o=Lr(n.s0,n.s1,n.grow?a:s),l=n.a*(s<n.in?s/n.in:1)*(s>n.out?1-(s-n.out)/(1-n.out):1),c=n.fr>1?n.c+(n.loop?(n.t*n.loop+n.rot*9|0)%n.fr:Math.min(n.fr-1,s*n.fr|0)):n.c,h=n.rot;if(n.along){let u=n.vx,d=n.vy*fn-n.vz*Pi;h=Math.atan2(d,u)}(n.flat?t:n.top?i:e).put(n.x,n.y,n.z,h,o*n.asp,o,c,n.flat?1:0,Lr(n.c0[0],n.c1[0],s),Lr(n.c0[1],n.c1[1],s),Lr(n.c0[2],n.c1[2],s),l,n.add,n.hot*(1-s),n.piv,n.bias)}for(let n of this.shapes)n(t,e,i)}clear(){this.L.length=0}flush(){this.flat.done(),this.air.done(),this.over.done()}},Dc=r=>r||0,fx=`attribute vec4 aA,aB; attribute vec3 aT; varying vec2 vQ; varying vec4 vB; varying vec3 vT; varying float vW; void main(){ vec2 q=position.xy*vec2(aA.w,aB.w); vec3 w=aA.xyz+vec3(q.x,q.y*${fn.toFixed(6)},-q.y*${Pi.toFixed(6)}); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); vQ=position.xy+.5; vB=aB; vT=aT; vW=aA.w/aB.w; }`,px=`varying vec2 vQ; varying vec4 vB; varying vec3 vT; varying float vW; void main(){ vec2 p=(vQ-.5)*vec2(vW,1.); vec2 d=abs(p)-vec2(vW*.5-.5,0.); float r=length(max(d,0.))-.5; float aa=fwidth(r)*1.2, o=smoothstep(aa*.5,-aa*.5,r); if(o<.01) discard; float inn=smoothstep(aa,-aa*.2,r+.20); float x=clamp((vQ.x*vW-.22)/(vW-.44),0.,1.);
 vec3 bg=vec3(.055,.05,.05), c=vT*(1.18-.55*smoothstep(.35,.85,1.-vQ.y))+.22*smoothstep(.60,.72,vQ.y)*smoothstep(.86,.74,vQ.y); vec3 col=mix(bg,x<vB.x?c:(x<vB.y?vec3(1.,.95,.82):vec3(.16,.14,.13)),inn); float n=vB.z; if(n>1.){ float q=fract(x*n); col*=1.-.35*inn*step(q,.05*n/vW*1.6); } gl_FragColor=vec4(col,o); }`,Xo=class{constructor(t=90){this.cap=t;let e=this.g=new En;e.setAttribute("position",new ne(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),e.setIndex([0,1,2,0,2,3]);for(let[i,n]of[["aA",4],["aB",4],["aT",3]]){let s=this[i]=new sn(new Float32Array(t*n),n);s.setUsage(Lo),e.setAttribute(i,s)}this.m=new fe(e,new Be({vertexShader:fx,fragmentShader:px,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.m.frustumCulled=!1,this.m.renderOrder=40,this.n=0}put(t,e,i,n,s,a,o,l,c){if(this.n>=this.cap)return;let h=this.n++;this.aA.array.set([t,e,i,n],h*4),this.aB.array.set([a,o,l,s],h*4),this.aT.array.set(c,h*3)}flush(){this.g.instanceCount=this.n;for(let t of["aA","aB","aT"])this[t].needsUpdate=!0;this.m.visible=this.n>0,this.n=0}},mx={block:[[1,0,0,.46],[-1,.1,0,.4],[0,1,0,.27],[0,-1,0,.27],[0,0,1,.33],[.05,0,-1,.31],[.8,.55,.3,.37],[-.5,.2,.85,.36]],shard:[[1,.3,0,.42],[-.9,.2,.2,.3],[.1,1,.2,.2],[-.1,-1,.1,.2],[.2,.3,1,.36],[.1,-.2,-1,.27],[.7,.6,-.5,.31],[-.6,-.3,.8,.3]],lump:[[1,.2,.1,.36],[-1,.15,0,.33],[.1,1,-.1,.31],[0,-1,.2,.29],[.2,.1,1,.35],[-.2,0,-1,.32],[.6,.7,.5,.34],[-.7,.5,-.4,.33],[.5,-.6,.6,.35],[-.3,-.6,-.7,.34]],plank:[[1,.35,.25,1.05],[-1,.3,-.4,1],[0,1,0,.075],[0,-1,0,.075],[0,.05,1,.17],[0,0,-1,.16]],tile:[[1,0,.06,.36],[-1,0,0,.33],[0,1,0,.06],[0,-1,0,.06],[0,0,1,.42],[.1,0,-1,.36],[.7,0,.72,.37]]},Cn=(r,t,e)=>{let i=Math.sin(r*127.1+t*311.7+e*74.7)*43758.5453;return i-Math.floor(i)},ld=(r,t,e)=>{let i=Math.floor(r),n=Math.floor(t),s=Math.floor(e),a=r-i,o=t-n,l=e-s,c=g=>g*g*(3-2*g),h=c(a),u=c(o),d=c(l),f=Lr;return f(f(f(Cn(i,n,s),Cn(i+1,n,s),h),f(Cn(i,n+1,s),Cn(i+1,n+1,s),h),u),f(f(Cn(i,n,s+1),Cn(i+1,n,s+1),h),f(Cn(i,n+1,s+1),Cn(i+1,n+1,s+1),h),u),d)};function gx(r,t,e){let i=mx[r].map(([_,x,p,y])=>{let w=Math.hypot(_,x,p);return[_/w,x/w,p/w,y]}),n=r==="plank"||r==="tile",s=r==="plank"?[1.1,.16,.2]:r==="tile"?[.4,.12,.4]:[1,1,1],a=n?26:13,o=r==="plank"?.008:r==="tile"?.006:.026,l=(_,x,p)=>{_*=s[0],x*=s[1],p*=s[2];let y=Math.hypot(_,x,p);_/=y,x/=y,p/=y;let w=0,S=0,T=0;for(let[D,G,V,J]of i){let O=(_*D+x*G+p*V)/J;O<=0||(w+=O**a,O>S?(T=S,S=O):O>T&&(T=O))}let v=w**(-1/a),m=Math.max(0,1-(S-T)/S/.14),E=_*v,I=x*v,R=p*v,N=ld(E*5+t,I*5,R*5)-.5+(ld(E*13,I*13+t,R*13)-.5)*.5,F=1-o*(m*2.2*(1-N)-N*1.6)/Math.max(.1,v);return E*=F,I*=F,R*=F,r==="tile"&&(I-=R*0+E*E*.75-.04),[E,I,R,m]},c=new lr(1,e),h=c.attributes.position,u=c.attributes.normal,d=new Float32Array(h.count),f=[],g=[];for(let _=0;_<h.count;_++){let x=h.getX(_),p=h.getY(_),y=h.getZ(_),w=Math.hypot(x,p,y),S=[x/w,p/w,y/w],T=Math.abs(S[1])<.9?[S[2],0,-S[0]]:[0,-S[2],S[1]],v=Math.hypot(...T),m=T.map(O=>O/v),E=[S[1]*m[2]-S[2]*m[1],S[2]*m[0]-S[0]*m[2],S[0]*m[1]-S[1]*m[0]],I=.035,R=l(...S),N=l(S[0]+m[0]*I,S[1]+m[1]*I,S[2]+m[2]*I),F=l(S[0]-m[0]*I,S[1]-m[1]*I,S[2]-m[2]*I),D=l(S[0]+E[0]*I,S[1]+E[1]*I,S[2]+E[2]*I),G=l(S[0]-E[0]*I,S[1]-E[1]*I,S[2]-E[2]*I);for(let O=0;O<3;O++)f[O]=N[O]-F[O],g[O]=D[O]-G[O];let V=[f[1]*g[2]-f[2]*g[1],f[2]*g[0]-f[0]*g[2],f[0]*g[1]-f[1]*g[0]],J=Math.hypot(...V)*(V[0]*R[0]+V[1]*R[1]+V[2]*R[2]<0?-1:1);h.setXYZ(_,R[0],R[1],R[2]),u.setXYZ(_,V[0]/J,V[1]/J,V[2]/J),d[_]=R[3]}return c.setAttribute("aE",new ne(d,1)),c.deleteAttribute("uv"),c}var xx=`varying vec3 vO; varying float vE; float rh(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); } float rn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(rh(i),rh(i+vec3(1,0,0)),f.x),mix(rh(i+vec3(0,1,0)),rh(i+vec3(1,1,0)),f.x),f.y),mix(mix(rh(i+vec3(0,0,1)),rh(i+vec3(1,0,1)),f.x),mix(rh(i+vec3(0,1,1)),rh(i+1.),f.x),f.y),f.z); }
`,_x={stone:`float n1=rn(vO*3.2+vS), n2=rn(vO*8.+4.), n3=rn(vO*20.); float ck=1.-smoothstep(.0,.05,abs(rn(vO*2.4+vS+9.)-.5)); float hgt=n2*.022+n3*.006-ck*.02; float ew=smoothstep(.35,.95,vE+(n2-.5)*.5);
 vec3 dc=diffuseColor.rgb*(.74+.36*n1+.16*(n3-.5)); dc=mix(dc,dc*vec3(1.06,.98,.86),n2); dc=mix(dc,dc*1.32+.015,ew*.8); dc*=1.-.38*ck*(1.-ew);`,wood:`float w=rn(vec3(vO.x*1.6,vO.y*9.,vO.z*9.)+3.); float gr=rn(vec3(vO.x*2.2,vO.y*40.,vO.z*46.+w*7.)); float n2=rn(vec3(vO.x*7.,vO.yz*70.)); float ew=smoothstep(.45,1.,vE+(n2-.5)*.6), en=smoothstep(.80,.95,abs(vO.x)); float hgt=gr*.020+n2*.008;
 vec3 dc=diffuseColor.rgb*(.55+.75*gr+.25*(n2-.5)); dc=mix(dc,dc*1.6+vec3(.05,.035,.015),max(ew*.5,en*.8)); dc*=1.-.35*smoothstep(.62,.8,w);`,tile:"float n1=rn(vO*4.+vS), n2=rn(vO*17.), n3=rn(vO*46.); float ew=smoothstep(.35,.95,vE+(n2-.5)*.8); float hgt=n2*.014+n3*.008; vec3 dc=diffuseColor.rgb*(.62+.55*n1+.2*(n3-.5)); dc=mix(dc,vec3(.36,.20,.13)*(.7+.6*n2),ew*.85); dc*=1.-.3*smoothstep(.55,.8,rn(vO*7.+5.));"};function vx(r){let t=new on({roughness:r==="tile"?.55:.93,metalness:0});return t.onBeforeCompile=e=>{e.vertexShader=`attribute float aE; varying vec3 vO; varying float vE,vS;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vO=position; vE=aE; vS=fract(instanceColor.r*431.)*40.;`),e.fragmentShader=`varying float vS;
`+xx+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+_x[r]+" diffuseColor.rgb=dc;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 { vec3 px=dFdx(-vViewPosition), py=dFdy(-vViewPosition), r1=cross(py,normal), r2=cross(normal,px); float dt=dot(px,r1); vec2 dh=clamp(vec2(dFdx(hgt),dFdy(hgt)),-.02,.02)*1.4; normal=normalize(abs(dt)*normal-sign(dt)*(dh.x*r1+dh.y*r2)); }`)},t.customProgramCacheKey=()=>"rub"+r,t}var yx=new Wt,Mx=new Ee,Sx=new $e,bx=new U,wx=new U,qo=class{constructor(t=90,e=1){let i=[["block","stone"],["shard","stone"],["lump","stone"],["plank","wood"],["tile","tile"]],n={};this.sets=i.map(([s,a],o)=>{let l=new yn(gx(s,o*3.7+1,e?4:2),n[a]||(n[a]=vx(a)),Math.ceil(t/4));return l.instanceColor=new sn(new Float32Array(l.count*3),3),l.castShadow=!0,l.frustumCulled=!1,l.visible=!1,{m:l,L:[],cap:l.count,k:[.42,.34,.6,.22,.2][o]}}),this.groups=this.sets.map(s=>s.m),this.live=0}add(t,e){let i=this.sets[t==="plank"?3:t==="tile"?4:t%3];i.L.length>=i.cap&&i.L.shift();let n=.8+Rn()*.4;Ps.set(e.c||"#8a8272"),i.L.push({t:0,life:2.6+Rn()*1.4,rx:Rn()*6,ry:Rn()*6,rz:Rn()*6,wx:(Rn()-.5)*16,wy:(Rn()-.5)*16,wz:(Rn()-.5)*16,s:.2,...e,C:[Ps.r*n,Ps.g*n,Ps.b*n]})}demo(){for(let t=0;t<5;t++)this.add(t===3?"plank":t===4?"tile":t,{x:t*2-4,y:1,z:0,vx:0,vy:0,vz:0,s:.3})}clear(){for(let t of this.sets)t.L.length=0;this.update(0)}update(t){for(let e of this.sets){let i=0,n=e.L;for(let s=0;s<n.length;s++){let a=n[s];if(a.t+=t,a.t>a.life)continue;a.vy-=15*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t;let o=a.s*e.k;a.y<o&&a.vy<0&&(a.y=o,a.vy*=-.34,a.vx*=.55,a.vz*=.55,a.wx*=.45,a.wy*=.45,a.wz*=.45,Math.abs(a.vy)<.5&&(a.vy=0)),a.rx+=a.wx*t,a.ry+=a.wy*t,a.rz+=a.wz*t;let l=a.t>a.life-.5?(a.life-a.t)/.5:1;e.m.setMatrixAt(i,yx.compose(bx.set(a.x,a.y-(1-l)*.1,a.z),Mx.setFromEuler(Sx.set(a.rx,a.ry,a.rz)),wx.setScalar(a.s*l))),e.m.instanceColor.array.set(a.C,i*3),n[i++]=a}n.length=i,e.m.count=i,e.m.visible=i>0,i&&(e.m.instanceMatrix.needsUpdate=e.m.instanceColor.needsUpdate=!0)}}},Nr=class{constructor(){let e=[],i=[];for(let s=0;s<=14;s++)for(let a=0;a<=28;a++){let o=s/14,l=a/28*6.2832;e.push(Math.cos(l)*o,0,Math.sin(l)*o)}for(let s=0;s<14;s++)for(let a=0;a<28;a++){let o=s*29+a;i.push(o,o+29,o+1,o+1,o+29,o+30)}let n=new Ce;n.setAttribute("position",new ne(new Float32Array(e),3)),n.setIndex(i),this.u={uK:{value:0},uA:{value:1},uT:{value:0},uC:{value:new It("#d9c08a")}},this.m=new fe(n,new Be({uniforms:this.u,side:qe,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:"uniform float uK,uT; varying vec2 vP; varying float vH; void main(){ vP=position.xz; float r=length(position.xz); vec3 p=position; float open=smoothstep(0.,.55,uK); p.xz*=.25+.75*open; float drop=smoothstep(.45,1.,uK); float belly=(1.-r*r)*.34*(1.-drop)+sin(position.x*9.+uT*14.)*.05*(1.-drop); float lie=.10+.13*max(0.,sin(position.x*7.3+1.)*sin(position.z*8.1))*(1.-r*.4); p.y=mix(belly+.02*r,lie,drop); vH=p.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"uniform float uA; uniform vec3 uC; varying vec2 vP; varying float vH; void main(){ vec2 q=mat2(.7071,.7071,-.7071,.7071)*vP*6.5; vec2 f=abs(fract(q)-.5); float d=min(f.x,f.y), kn=length(f); float w=.075; float r=length(vP); float mesh=max(smoothstep(w,w*.55,d),smoothstep(.17,.12,kn))*step(r,.95); float an=atan(vP.y,vP.x), rd=abs(r-.945), hem=smoothstep(.042,.030,rd); float k=2.5465, wd=length(vec2((fract(an*k)-.5)/k,r-.945)), lead=smoothstep(.062,.050,wd); float rope=max(max(mesh,hem),lead); if(r>1.||rope<.05) discard; float tw=.78+.22*sin((q.x+q.y)*42.); float sh=.70+.5*(1.-min(d/w,1.)*.8); vec3 c=pow(uC,vec3(.4545)); vec3 col=c*tw*sh; col=mix(col,c*vec3(.86,.78,.66)*(.72+.2*sin(an*110.+(r-.945)*70.)+.3*(1.-rd/.042)),hem); vec2 l=vec2((fract(an*k)-.5)/k,r-.945)/.056; col=mix(col,vec3(.36,.35,.36)*(.65+.75*smoothstep(1.1,0.,length(l-vec2(-.3,-.35)))),lead); gl_FragColor=vec4(col,rope*uA); }"})),this.m.frustumCulled=!1,this.m.renderOrder=18}};var cd={rootwater:{name:"Rootwater",stone:"#a09c94",pall:["#a79c88","#d0c6b2"],sun:[-.62,.72,.3],sunC:"#ffdcaa",sunK:3.7,env:[[.42,.56,.62],[.74,.8,.66],[.2,.24,.12]],envK:1.05,rim:[.34,.36,.3],water:{deep:[1.15,.42,.5],scat:[.02,.085,.07],sky:[.42,.62,.62],sun:[1,.92,.7]},dust:"#d6c496",bits:["#5f7a35","#7d9440","#8a7a4a"],air:"leaf",airC:["#7f9a45","#a8a24e","#5d7d3a"],mist:"#b9c7b0"},larchfall:{name:"Larchfall",stone:"#9d9890",pall:["#a5988c","#d2c4b6"],sun:[-.55,.62,.36],sunC:"#ffd09a",sunK:4.1,env:[[.52,.56,.72],[.98,.78,.56],[.26,.18,.11]],envK:1.08,rim:[.6,.46,.3],water:{deep:[.95,.42,.34],scat:[.022,.07,.085],sky:[.66,.58,.52],sun:[1,.78,.5]},dust:"#e2be8c",bits:["#c4762c","#d39a34","#8b5a2c"],air:"leaf",airC:["#d9882f","#e2ad3c","#b5541f"],mist:"#dcc3a0"},lanternrow:{name:"Lantern Row",stone:"#948c86",pall:["#8c909a","#c6cad2"],sun:[-.42,.8,-.3],sunC:"#dfe8fb",sunK:4,env:[[.34,.42,.6],[.92,.76,.62],[.34,.26,.2]],envK:1.6,rim:[.46,.58,.82],water:{deep:[.9,.55,.42],scat:[.01,.03,.06],sky:[.34,.42,.66],sun:[.75,.85,1]},dust:"#c2bdb8",bits:["#7d7872","#5e5a58","#94826a"],air:"snow",airC:["#dfe8f5","#c8d6ea","#ffffff"],mist:"#7484a6"}};var Ls="#2b78f0",Yo="#e2412e";var hd=(r,t,e)=>r<t?t:r>e?e:r,Zo=class{constructor(){this.d=new Uint8Array(Zi*4),this.tex=new we(this.d,Yi,Os,pe),this.tex.minFilter=this.tex.magFilter=ae,this.tex.needsUpdate=!0,this.want=new Uint8Array(Zi),this.L=new Float32Array(Zi),this.G=new Float32Array(Zi),this.B=new Float32Array(Zi),this.A=new Float32Array(Zi),this.cov=new Float32Array(Zi),this.on=!1,this.k=0,this.t=0,this.drops=[],this.busy=!1,this.key=""}show(t,e,i){let n=i.card+t.es.length;(!this.on||i.card!==this.card)&&(this.t=0,this.on=!0,this.card=i.card,this.key=""),(n!==this.key||t.tick-this.at>5)&&(this.key=n,this.at=t.tick,sh(t,e,i.card,this.want));let s=Math.floor(e?Yi-i.x:i.x),a=Math.floor((e?i.y:Os-i.y)-(Xi[i.card].where==="river"?0:1e-6));this.i=s,this.j=a,this.cov.fill(0);for(let[o,l,c]of rh(i.card)){let h=s+o,u=a+l;h>=0&&u>=0&&h<Yi&&u<Os&&(this.cov[u*Yi+h]=c)}}hide(){this.on=!1}drop(t,e,i,n=2,s=1){this.drops.length>7&&this.drops.shift(),this.drops.push({i:Math.floor(t+9)+.5,j:Math.floor(e+16)+.5,x:t+9,y:e+16,mine:i,r:n,k:s,t:0})}update(t){this.t+=t;let{L:e,G:i,B:n,A:s,d:a}=this;if(this.k+=((this.on?1:0)-this.k)*Math.min(1,t*(this.on?16:11)),!(this.k>.004||this.drops.length))return this.busy&&(this.busy=!1,e.fill(0),i.fill(0),a.fill(0),this.tex.needsUpdate=!0),!1;this.busy=!0,n.fill(0),s.fill(0);let c=0;for(let h of this.drops){h.t+=t;let u=h.t/(.3+h.r*.085);if(u>=1)continue;this.drops[c++]=h;let d=h.r*(1-(1-u)*(1-u))+.3,f=h.mine?n:s,g=Math.ceil(h.r+1);for(let _=-g;_<=g;_++)for(let x=-g;x<=g;x++){let p=Math.floor(h.i)+_,y=Math.floor(h.j)+x;if(p<0||y<0||p>=Yi||y>=Os)continue;let w=Math.hypot(p+.5-h.x,y+.5-h.y),S=hd(1-Math.abs(w-d)/.95,0,1)*(1-u*u)*h.k,T=y*Yi+p;S>f[T]&&(f[T]=S)}}this.drops.length=c;for(let h=0;h<Zi;h++){let u=h%Yi,d=h/Yi|0,f=this.on&&this.want[h]?1:0;if(f&&this.t<1){let x=Math.hypot(u-this.i,(d-this.j)*.8);f=hd((this.t-x*.011)/.1,0,1)}e[h]+=(f-e[h])*Math.min(1,t*(f>e[h]?40:14));let g=this.on?this.cov[h]:0;i[h]+=(g-i[h])*Math.min(1,t*(g>i[h]?34:11));let _=h*4;a[_]=e[h]*255,a[_+1]=i[h]*255,a[_+2]=n[h]*255,a[_+3]=s[h]*255}return this.tex.needsUpdate=!0,!0}};var Nc=83,Ko=120,Ex="attribute vec4 skinIndex, skinWeight; uniform highp sampler2D tBones; uniform int uStart; vec4 cM0, cM1, cM2;",ud=`{ int r=uStart+gl_InstanceID; ivec4 k=ivec4(skinIndex+.5)*3+5; vec4 w=skinWeight/max(dot(skinWeight,vec4(1.)),1e-4);
cM0=texelFetch(tBones,ivec2(k.x,r),0)*w.x+texelFetch(tBones,ivec2(k.y,r),0)*w.y+texelFetch(tBones,ivec2(k.z,r),0)*w.z+texelFetch(tBones,ivec2(k.w,r),0)*w.w;
cM1=texelFetch(tBones,ivec2(k.x+1,r),0)*w.x+texelFetch(tBones,ivec2(k.y+1,r),0)*w.y+texelFetch(tBones,ivec2(k.z+1,r),0)*w.z+texelFetch(tBones,ivec2(k.w+1,r),0)*w.w;
cM2=texelFetch(tBones,ivec2(k.x+2,r),0)*w.x+texelFetch(tBones,ivec2(k.y+2,r),0)*w.y+texelFetch(tBones,ivec2(k.z+2,r),0)*w.z+texelFetch(tBones,ivec2(k.w+2,r),0)*w.w; }`,Tx="{ vec4 p=vec4(transformed,1.); transformed=vec3(dot(cM0,p),dot(cM1,p),dot(cM2,p)); }",hn=r=>`#include <${r}>`,Jo=class{constructor(t){this.scene=t,this.data=new Float32Array(Nc*Ko*4),this.tex=new we(this.data,Nc,Ko,pe,Ye),this.tex.minFilter=this.tex.magFilter=ae,this.tex.needsUpdate=!0,this.kinds=new Map,this.live=0,this.box=new xi(new U,100)}kind(t,e,i){let n=this.kinds.get(t);if(n)return n;let s=e.geo,a=h=>{let u=new En;for(let d of["position","normal","uv","skinIndex","skinWeight"])u.setAttribute(d,s.attributes[d]);return u.setIndex(s.index),u.instanceCount=0,u.boundingSphere=this.box,u},o=this.mesh(a(),Cr(i,{crowd:1}),!0),l=this.mesh(a(),Cr(i,{crowd:1}),!1),c=this.mesh(a(),new vn({colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2}),!1);return l.material.transparent=!0,l.renderOrder=3,c.renderOrder=2,c.material.transparent=!0,this.scene.add(o,l,c),this.kinds.set(t,n={name:t,model:e,solid:o,ghost:l,pre:c,live:[]}),n}mesh(t,e,i){let n=new fe(t,e),s={value:0},a={value:this.tex},o=(l,c)=>(l.uniforms.uStart=s,l.uniforms.tBones=a,l.vertexShader.replace(hn("common"),`${hn("common")}
${Ex}${c?`
flat varying vec4 cA, cB, cC, cD, cE;`:""}`).replace(hn("skinbase_vertex"),ud+(c?`
{ int r=uStart+gl_InstanceID; cA=texelFetch(tBones,ivec2(0,r),0); cB=texelFetch(tBones,ivec2(1,r),0); cC=texelFetch(tBones,ivec2(2,r),0); cD=texelFetch(tBones,ivec2(3,r),0); cE=texelFetch(tBones,ivec2(4,r),0); }`:"")).replace(hn("skinnormal_vertex"),"objectNormal=vec3(dot(cM0.xyz,objectNormal),dot(cM1.xyz,objectNormal),dot(cM2.xyz,objectNormal));").replace(hn("skinning_vertex"),Tx));if(e.isMeshStandardMaterial){let l=e.onBeforeCompile;e.onBeforeCompile=(c,h)=>{l(c,h),c.vertexShader=o(c,!0)},e.customProgramCacheKey=()=>"crowd1"}else e.onBeforeCompile=l=>{l.vertexShader=o(l,!1).replace("#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )","#if 0").replace(hn("begin_vertex"),ud+`
`+hn("begin_vertex"))},e.customProgramCacheKey=()=>"crowdP1";if(i){let l=new ys({depthPacking:sc});l.onBeforeCompile=c=>{c.vertexShader=o(c,!1).replace(hn("project_vertex"),`if(texelFetch(tBones,ivec2(4,uStart+gl_InstanceID),0).w<.5) transformed=vec3(0.,-90.,0.);
${hn("project_vertex")}`)},l.customProgramCacheKey=()=>"crowdD1",n.customDepthMaterial=l,n.castShadow=!0}return n.receiveShadow=i,n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.visible=!1,n.userData.start=s,n}make(t){let e=this.kinds.get(t),i=Pc(e.model),n=new Xe;n.castShadow=!0;for(let c of i.bones)c.matrixAutoUpdate=!1;let s=i.bones.length,a={mesh:n,...i,model:e.model,par:e.model.bones.map(c=>c[1]),W:new Float32Array(s*12)},o=c=>({value:c}),l={uTeam:o(new It),uFlash:o(0),uFlashCol:o(new It(1,1,1)),uDis:o(0),uTint:o(new zt(1,1,1,0)),uSun:o(1),uGhost:o(0),uGlow:o(1),uGain:o(new zt(1,1,1,.05))};return n.material={userData:{u:l}},{u:a,un:l,K:e,mat:{}}}add(t){t.K.live.push(t),this.live++}remove(t){let e=t.K.live,i=e.indexOf(t);i>=0&&(e[i]=e[e.length-1],e.pop(),this.live--)}solve(t){let e=t.W,i=t.bones,n=t.par,s=t.mesh,a=s.quaternion,o=s.scale,l=s.position,c=a.x,h=a.y,u=a.z,d=a.w,f=(1-2*(h*h+u*u))*o.x,g=2*(c*h-u*d)*o.y,_=2*(c*u+h*d)*o.z,x=l.x,p=2*(c*h+u*d)*o.x,y=(1-2*(c*c+u*u))*o.y,w=2*(h*u-c*d)*o.z,S=l.y,T=2*(c*u-h*d)*o.x,v=2*(h*u+c*d)*o.y,m=(1-2*(c*c+h*h))*o.z,E=l.z;for(let I=0,R=0;I<i.length;I++,R+=12){let N=i[I],F=n[I]*12;a=N.quaternion,o=N.scale,l=N.position,c=a.x,h=a.y,u=a.z,d=a.w;let D=l.x,G=l.y,V=l.z,J=(1-2*(h*h+u*u))*o.x,O=2*(c*h-u*d)*o.y,Q=2*(c*u+h*d)*o.z,X=2*(c*h+u*d)*o.x,tt=(1-2*(c*c+u*u))*o.y,pt=2*(h*u-c*d)*o.z,yt=2*(c*u-h*d)*o.x,Gt=2*(h*u+c*d)*o.y,Z=(1-2*(c*c+h*h))*o.z,ut=f,vt=g,At=_,ft=x,Lt=p,le=y,Rt=w,jt=S,ee=T,Ht=v,ye=m,he=E;F>=0&&(ut=e[F],vt=e[F+1],At=e[F+2],ft=e[F+3],Lt=e[F+4],le=e[F+5],Rt=e[F+6],jt=e[F+7],ee=e[F+8],Ht=e[F+9],ye=e[F+10],he=e[F+11]),e[R]=ut*J+vt*X+At*yt,e[R+1]=ut*O+vt*tt+At*Gt,e[R+2]=ut*Q+vt*pt+At*Z,e[R+3]=ut*D+vt*G+At*V+ft,e[R+4]=Lt*J+le*X+Rt*yt,e[R+5]=Lt*O+le*tt+Rt*Gt,e[R+6]=Lt*Q+le*pt+Rt*Z,e[R+7]=Lt*D+le*G+Rt*V+jt,e[R+8]=ee*J+Ht*X+ye*yt,e[R+9]=ee*O+Ht*tt+ye*Gt,e[R+10]=ee*Q+Ht*pt+ye*Z,e[R+11]=ee*D+Ht*G+ye*V+he}}row(t,e){let i=t.u,n=t.un,s=i.W,a=this.data,o=i.bones,l=e*Nc*4;this.solve(i);let c=n.uTeam.value,h=n.uTint.value,u=n.uGain.value,d=n.uFlashCol.value;a[l]=c.r,a[l+1]=c.g,a[l+2]=c.b,a[l+3]=n.uFlash.value,a[l+4]=h.x,a[l+5]=h.y,a[l+6]=h.z,a[l+7]=h.w,a[l+8]=u.x,a[l+9]=u.y,a[l+10]=u.z,a[l+11]=u.w,a[l+12]=n.uDis.value,a[l+13]=n.uSun.value,a[l+14]=n.uGhost.value,a[l+15]=n.uGlow.value,a[l+16]=d.r,a[l+17]=d.g,a[l+18]=d.b,a[l+19]=i.mesh.castShadow&&!n.uGhost.value&&!n.uDis.value?1:0,l+=20;for(let f=0,g=0;f<o.length;f++,g+=12,l+=12){let _=o[f].userData.at,x=_[0],p=_[1],y=_[2];for(let w=0;w<12;w+=4){let S=s[g+w],T=s[g+w+1],v=s[g+w+2];a[l+w]=S,a[l+w+1]=T,a[l+w+2]=v,a[l+w+3]=s[g+w+3]-S*x-T*p-v*y}}}update(){let t=0;for(let e of this.kinds.values()){let i=e.live,n=t;for(let a=0;a<i.length&&t<Ko;a++)i[a].u.mesh.visible&&!(i[a].un.uGhost.value>0)&&this.row(i[a],t++);let s=t;for(let a=0;a<i.length&&t<Ko;a++)i[a].u.mesh.visible&&i[a].un.uGhost.value>0&&this.row(i[a],t++);this.set(e.solid,n,s-n),this.set(e.ghost,s,t-s),this.set(e.pre,s,t-s)}this.rows=t,t&&(this.tex.needsUpdate=!0)}set(t,e,i){t.userData.start.value=e,t.geometry.instanceCount=i,t.visible=i>0}at(t,e,i=0,n=0,s=0,a=[0,0,0]){let o=t.u.bones.indexOf(t.u.by[e])*12,l=t.u.W;if(o<0)return null;for(let c=0;c<3;c++)a[c]=l[o+c*4]*i+l[o+c*4+1]*n+l[o+c*4+2]*s+l[o+c*4+3];return a}dispose(){this.tex.dispose();for(let t of this.kinds.values())for(let e of[t.solid,t.ghost,t.pre])e.geometry.dispose(),e.material.dispose(),e.customDepthMaterial?.dispose()}};var ve=(r,t,e)=>r+(t-r)*e,ke=(r,t,e)=>r<t?t:r>e?e:r,Et=Math.random,k=(r,t)=>r+(t-r)*Et(),se=Math.PI,$o=new Ee().setFromAxisAngle(new U(1,0,0),-14*se/180),Wi=new $e(0,0,0,"YXZ"),Ur=new Ee,fd=new Ee,Ax={king:"henry",left:"xbow",right:"lancer"},pd={king:3.02,left:2.62,right:2.62},Uc={king:[0,.35],left:[0,0],right:[0,0]},md=["bolt","spear","nut","hatchet","cog","fan","log","leash"],Rx={bolt:1.7,spear:1.35,nut:2,hatchet:1.6,cog:1.5,fan:1.5,log:1.5},Oc={moss:2.05,monkeys:2.4,swifts:1.8,fox:2.6,hounds:2.4,parrot:2.7,croc:2,goat:3.5,snapper:2.75,tortoise:2.3,trapper:3.4,masked:3,fans:3.1,shields:3.3,kennel:3.3,sergeant:3.65,watch:4.2,cog:2.8,furnace:2.9},gd={moss:1.2,monkeys:1.3,swifts:.7,fox:1.4,hounds:1.35,parrot:1.2,croc:.8,goat:1.9,snapper:2.1,tortoise:1.3,watch:3.6,cog:1.9,furnace:2.2,henry:2.3,xbow:1.7,lancer:1.7};for(let r in Oc)["watch","cog","furnace"].includes(r)||(Oc[r]*=1.13,gd[r]*=1.13);var jo=new It,Cx={croc:[1.35,1.85,1.95],snapper:[1.2,1.15,1.05],moss:[1.18,1.16,1.1],trapper:[1.2,1.15,1.1],kennel:[1.2,1.17,1.05],sergeant:[1.15,1.13,1.05]},Bc=class{constructor(t,e,{arena:i="rootwater",me:n=0,quality:s=2,sfx:a=()=>{},on:o=()=>{}}={}){this.r=t,this.kit=e,this.me=n,this.sfx=a,this.on=o,this.look=cd[i],this.q=s;let l=this.scene=new kn,c=this.look;this.ground=new Go(e.ground,e.water,c.water),l.add(this.ground.mesh),this.tiles=new Zo,this.ground.u.tG.value=this.tiles.tex,this.cam=new Oe(30,1,qi,pn),this.cam.position.copy(Ho),this.cam.lookAt(0,0,0),this.cam.updateMatrixWorld(!0),this.cam.updateProjectionMatrix=()=>{};let h=this.sun=new Hn(c.sunC,c.sunK),u=new U(...c.sun).normalize().multiplyScalar(30);h.position.copy(u),l.add(h,h.target);let d=h.shadow.camera;Object.assign(d,{left:-14,right:14,top:15.5,bottom:-15.5,near:8,far:52}),d.updateProjectionMatrix(),h.shadow.bias=-.0012,h.shadow.normalBias=.035,h.shadow.radius=1.6,l.environment=e.env(t,c.env),l.environmentIntensity=c.envK,ti.uRim.value.setRGB(...c.rim),ti.uRimDir.value.set(-c.sun[0]*.5,.75,-.62),ti.uWet.value=1,ti.uDeep.value.set(...c.water.deep),ti.uScat.value.set(...c.water.scat),this.fx=new Wo(e.fx,s>1?620:s?380:220),this.fx.k=[.45,.75,1][s],this.bars=new Xo,this.rub=new qo(s?100:48,s),l.add(...this.fx.groups,this.bars.m,...this.rub.groups),this.fx.shapes.push((f,g,_)=>this.marks(f,g,_)),this.crowd=new Jo(l),this.pool={},this.ents=new Map,this.dead=[],this.shots=new Map,this.zones=new Map,this.nets=[],this.props=[],this.lights=[],this.bitGeo=this.splitBits(),this.bitPool={},this.t=0,this.shakeK=0,this.kick=[0,0],this.view={cx:0,cy:-.3,hw:9.95,hh:22},this.zoom=1,this.zoomTo=1,this.focus=null,this.dark=1,this.darkTo=1,this.flash=0,this.zoneK=0,this.ghosts=[],this.ghostKey="",this.slow=1,this.S=null,this.air=0,this.ringK=0,this.setQuality(s)}setQuality(t){this.q=t;let e=[512,768,1024][t],i=this.sun;i.castShadow=!0,i.shadow.mapSize.x!==e&&(i.shadow.mapSize.set(e,e),i.shadow.map?.dispose(),i.shadow.map=null),this.fx.k=[.45,.75,1][t]}X(t){return this.me?9-t:t-9}Z(t){return this.me?t-16:16-t}toField(t,e){let i=this.now,n=i.cx+(t/this.w*2-1)*i.hw,s=i.cy+(1-e/this.h*2)*i.hh,[a,o]=il(n,s,0);return this.me?{x:9-a,y:o+16}:{x:a+9,y:16-o}}toScreen(t,e,i){let n=this.now,[s,a]=zr(t,e,i);return[((s-n.cx)/n.hw+1)/2*this.w,(1-(a-n.cy)/n.hh)/2*this.h]}layout(t,e,i=.06,n=.21){this.w=t,this.h=e;let s=t/e,a=Math.max(9.9/s,29.2/(2*(1-i-n))),o=Math.min(11.7,a*s),l=o/s;this.view={cx:0,cy:ke(l-2*l*n-13.6,-24.6+l,24.6-l),hw:o,hh:l},this.aim()}aim(){let t=this.view,e=this.zoom,i=t.cx+this.kick[0],n=t.cy+this.kick[1];if(this.focus){let l=ke((e-1)/.5,0,1);i=ve(i,this.focus[0],l),n=ve(n,this.focus[1],l)}let s=t.hw/e,a=t.hh/e;i=ke(i,-11.8+s,11.8-s),n=ke(n,-Dn+a,Dn-a),this.now={cx:i,cy:n,hw:s,hh:a};let o=qi/Kn;this.cam.projectionMatrix.makePerspective((i-s)*o,(i+s)*o,(n+a)*o,(n-a)*o,qi,pn),this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert(),this.ground.u.uView.value.set(i,n,s,a),this.ground.u.uPx.value=2*s/Math.max(1,this.w*this.r.getPixelRatio())}splitBits(){let t=this.kit.units.bits;if(!t)return{};let e=t.model.geo,i=e.attributes.position,n=e.attributes.normal,s=e.attributes.uv,a=e.index.array,o={};return md.forEach((l,c)=>{let h=new Map,u=[],d=[],f=[],g=[];for(let y=0;y<a.length;y+=3){let w=(i.getX(a[y])+i.getX(a[y+1])+i.getX(a[y+2]))/3;if(Math.round(w/2)===c)for(let S=0;S<3;S++){let T=a[y+S],v=h.get(T);v===void 0&&(v=u.length/3,h.set(T,v),u.push(i.getX(T)-c*2,i.getY(T),i.getZ(T)),d.push(n.getX(T),n.getY(T),n.getZ(T)),f.push(s.getX(T),s.getY(T))),g.push(v)}}let _=new Ce;_.setAttribute("position",new be(u,3)),_.setAttribute("normal",new be(d,3)),_.setAttribute("uv",new be(f,2));let x=u.length/3,p=new Uint8Array(x*4);for(let y=0;y<x;y++)p[y*4]=255;_.setAttribute("skinIndex",new ne(new Uint8Array(x*4),4)),_.setAttribute("skinWeight",new ne(p,4,!0)),_.setIndex(g),o[l]=_}),o}bit(t,e){let n=(this.bitPool[t]||(this.bitPool[t]=[])).pop();n||(this.crowd.kind("bit:"+t,{geo:this.bitGeo[t],bones:[["b",-1,[0,0,0]]]},this.kit.units.bits.tex),n=this.crowd.make("bit:"+t),n.un.uGain.value.w=.05,n.u.mesh.userData.k=t,n.u.mesh.userData.o=n),n.un.uTeam.value.set(e?Ls:Yo);let s=n.u.mesh;return s.scale.setScalar(Rx[t]||1.4),s.visible=!0,this.crowd.add(n),s}unbit(t){this.crowd.remove(t.userData.o),this.bitPool[t.userData.k].push(t.userData.o)}take(t,e){let n=(this.pool[t]||(this.pool[t]=[])).pop();if(!n){let a=this.kit.units[t];if(!a)return null;this.crowd.kind(t,a.model,a.tex),n=this.crowd.make(t),n.act=new Is(t,n.u)}n.act.reset();for(let a of n.u.bones)a.scale.setScalar(1),a.position.copy(a.userData.rest);let s=n.un;s.uTeam.value.set(e?Ls:Yo),s.uGain.value.set(...Cx[t]||[1,1,1],.17),s.uFlash.value=0,s.uDis.value=0,s.uGhost.value=0,s.uTint.value.set(1,1,1,0),s.uSun.value=1,s.uGlow.value=1,n.u.mesh.castShadow=!0,n.u.mesh.visible=!0;for(let a of["charge","flat","shell","hill","swim","ground","heat","aim","build","shut","shutT","back"])n.act[a]=a==="heat"||a==="aim"?0:void 0;return this.crowd.add(n),n}give(t,e){this.crowd.remove(e),(this.pool[t]||(this.pool[t]=[])).push(e)}warm(t){this.cards=t;for(let e of t)if(this.kit.units[e]){let i=Math.min(6,(Xi[e]?.n||1)*2),n=[];for(let s=0;s<i;s++)n.push(this.take(e,!0));for(let s of n)this.give(e,s)}for(let e of md){let i=[this.bit(e,!0),this.bit(e,!0),this.bit(e,!1)];for(let n of i)this.unbit(n)}}async prewarm(t=()=>new Promise(e=>setTimeout(e,0))){let e=this.r,i=this.crowd,n=this.ground;for(let d of i.kinds.values()){let f=d.solid.material;e.initTexture(f.map),e.initTexture(f.normalMap),await t()}e.initTexture(n.tC),await t(),e.initTexture(n.tM),e.initTexture(n.tW),await t();let s=[],a=0;for(let[d,f]of i.kinds)for(let g=0;g<3;g++){let _=i.make(d);_.un.uGhost.value=g===2?.8:0,_.un.uDis.value=g===1?.01:0,_.u.mesh.position.set(a%9*2-8,.2,(a/9|0)*2.4-12),i.add(_),s.push(_),a++}let o=new Nr;this.scene.add(o.m),this.rub.demo?.();for(let d=0;d<60;d++)this.fx.add({x:k(-8,8),z:k(-14,14),y:Et(),s0:.6,s1:1.2,life:3,c:d&63,a:.5,add:d&1});this.weather(5);let l=new Uint8Array(4),c=e.getContext(),h=()=>{this.frame(.016,0),c.readPixels(0,0,1,1,c.RGBA,c.UNSIGNED_BYTE,l)};h(),await t(),h(),await t();let u=[];for(let d=0;d<7;d++){let f=performance.now();if(h(),u.push(performance.now()-f),u.reduce((g,_)=>g+_)>500)break;await t()}for(let d of s)i.remove(d);for(this.scene.remove(o.m),this.fx.clear?.(),this.rub.clear?.();n.prep(6);)await t();return u.sort((d,f)=>d-f),u[u.length>>1]}sync(t){this.S=t;let e=this.seen||(this.seen=new Set);e.clear();for(let s of t.es){let a=this.ents.get(s.id);a||(a=this.enter(s,t)),e.add(s.id),a.px=a.cx,a.py=a.cy,a.cx=this.X(s.x),a.cy=this.Z(s.y);let o=a.e||(a.e={});o.hp=s.hp,o.max=s.max,o.dep=s.dep,o.hold=s.hold,o.hidden=s.hidden&&!s.rev,o.under=s.under,o.flat=s.flat,o.shell=s.shell,o.hill=s.hill,o.shield=s.shield,o.smax=s.smax,o.ground=s.ground,o.run=s.run,o.slow=s.slow,o.life=s.life,o.lmax=s.lmax,o.haste=s.haste,o.awake=s.awake,o.target=s.target,o.y=s.y,o.x=s.x,o.r=s.r,o.t=s.t,o.swing=s.swing,a.fx=this.me?-s.fx:s.fx,a.fz=this.me?s.fy:-s.fy}for(let[s,a]of this.ents)!e.has(s)&&!a.gone&&(a.gone=1);let i=this.seenP||(this.seenP=new Set);i.clear();for(let s of t.ps){i.add(s.id);let a=this.shots.get(s.id),o=this.X(s.x),l=this.Z(s.y);if(!a){let h=this.ents.get(s.src),u=h?h.tower?pd[h.tower]+.9:h.card==="watch"?2.55:h.card==="cog"?1.15:(h.alt||0)+.85:1;a={m:this.bit(s.k,s.team===this.me),k:s.k,x:o,z:l,px:o,pz:l,h0:u,d0:0,u:0,pu:0,t:0,sp:0,n:0},h?.muz&&(a.px=a.x=h.muz[0],a.pz=a.z=h.muz[1]),this.shots.set(s.id,a),a.px=h?h.x:o,a.pz=h?h.z:l}a.px=a.x,a.pz=a.z,a.x=o,a.z=l;let c=this.ents.get(s.target);if(s.k==="fan")a.pu=a.u,a.u=s.t/s.T;else{let h=this.X(s.tx),u=this.Z(s.ty),d=Math.hypot(h-o,u-l);(!a.d0||s.n!==a.n)&&(a.d0=d+.4,a.n=s.n,s.n&&(a.h0=.5),a.u=0),a.pu=a.u,a.u=ke(1-d/a.d0,0,1),a.h1=c?c.tower?c.tower==="king"?2.2:1.7:(c.alt||0)+(c.tall||1)*.45:.3}}for(let[s,a]of this.shots)i.has(s)||(this.unbit(a.m),this.shots.delete(s));let n=this.seenZ||(this.seenZ=new Set);n.clear();for(let s of t.zs){if(!["boulder","trap","net","storm","shark"].includes(s.k))continue;n.add(s.id);let a=this.zones.get(s.id);a||this.zones.set(s.id,a=this.zoneIn(s)),a.px=a.x,a.pz=a.z,a.x=this.X(s.x),a.z=this.Z(s.y),a.t=s.t,a.vx=this.me?-s.vx:s.vx,a.cd=s.cd}for(let[s,a]of this.zones)n.has(s)||(this.zones.delete(s),this.zoneOut(a));for(let s of t.ev){let a=this["e_"+s.t];a&&a.call(this,s,t)}this.ruins(t)}ruins(t){let e=this.late,i=!e;i&&(this.late=[0,0,0,0,0,0]);let n=this.ground,s=this.late;for(let a=0;a<6;a++){if(n.states[a]===2)continue;let o=a<3?this.me:1-this.me,l=["king","left","right"][a%3],c=null;for(let u of t.es)if(u.kind==="tower"&&u.team===o&&u.card===l){c=u;break}let h=!c||c.dead?2:c.hp<c.max*.5?1:0;if(h<=n.states[a]){s[a]=0;continue}if(i||++s[a]>12){n.setTower(this.r,a,h),s[a]=0;let u=c&&this.ents.get(c.id);u&&(u.cr=1)}}}enter(t,e){let i=this.X(t.x),n=this.Z(t.y),s=t.team===this.me,a=t.kind==="tower"?t.card:null,o=a?Ax[a]:t.card,l=this.take(o,s),c={id:t.id,card:o,team:t.team,mine:s,tower:a,building:t.kind==="building",o:l,act:l.act,un:l.un,mesh:l.u.mesh,x:i,z:n,px:i,py:n,cx:i,cy:n,yaw:s?se:0,w:0,alt:0,base:0,born:this.t,fl:0,dis:0,seenHp:t.hp/t.max,ghostHp:t.hp/t.max,tall:gd[o]||1.95,bar:Oc[o]||2.4,fly:Pr[o]||0,air:Pr[o]?1:0,idx:a?(s?0:3)+["king","left","right"].indexOf(a):-1,alpha:1,r:t.r};return a?(c.base=pd[a],c.x+=Uc[a][0]):t.dep>0&&!c.building&&o!=="snapper"&&(c.drop=o==="swifts"?-1:0),c.building&&(l.act.build=0),o==="snapper"&&(c.rise=0,l.act.hill=1,l.act.shellK=1),c.sun=this.ground.sunAt(i,n),this.ents.set(t.id,c),c}zoneIn(t){let e=this.X(t.x),i=this.Z(t.y),n=t.team===this.me,s={id:t.id,k:t.k,team:t.team,mine:n,x:e,z:i,px:e,pz:i,t:0,r:t.r,echo:t.echo,roll:0};if((t.k==="boulder"||t.k==="shark")&&(s.o=this.take(t.k,n)),t.k==="trap"&&n&&(s.o=this.take("trap",n),s.o.act.update(.01)),t.k==="net"){let a=this.nets.find(o=>!o.on)||(this.nets.push({n:new Nr}),this.nets[this.nets.length-1]);a.on=s,a.t=0,a.hold=0,a.n.m.position.set(e,0,i),a.n.m.scale.setScalar(t.r),a.n.u.uK.value=0,a.n.u.uA.value=1,a.n.u.uC.value.set(n?"#d8c08e":"#d8a58e"),this.scene.add(a.n.m),s.net=a}if(t.k==="storm"){this.darkTo=.62;for(let a=0;a<9;a++){let o=Et()*6.28,l=Math.sqrt(Et())*t.r*.9;this.fx.add({x:e+Math.cos(o)*l,z:i+Math.sin(o)*l*.7,y:5.4+Et()*1,s0:2.2,s1:3.6,life:1.9,c:16+(a&3),a:.8,in:.18,out:.6,c0:"#4a5258",c1:"#7b858c",vr:k(-.25,.25),rot:k(-.4,.4),vx:k(-.2,.2)})}}return s}zoneOut(t){t.o&&t.k!=="trap"&&this.give(t.k,t.o),t.o&&t.k==="trap"&&!t.kept&&this.give("trap",t.o),t.k==="storm"&&(this.darkTo=1)}frame(t,e){this.t+=t,ti.uTime.value=this.t;let i=this.ground,n=i.u;n.uT.value=this.t,this.kit.wind!==0&&(n.uWind.value=1+.6*Math.sin(this.t*.31)*Math.sin(this.t*.17+1)),this.dark+=(this.darkTo-this.dark)*Math.min(1,t*5),n.uDark.value=this.dark,this.flash=Math.max(0,this.flash-t*6),n.uFlash.value=Math.min(.6,this.flash),this.sun.intensity=this.look.sunK*(.35+.65*this.dark)*(1+this.flash),this.scene.environmentIntensity=this.look.envK*(.6+.4*this.dark)*(1+this.flash);for(let c of this.ents.values())this.unit(c,t,e);for(let c of this.shots.values())this.shot(c,t,e);for(let c of this.zones.values())this.zone(c,t,e);for(let c of this.nets)c.on&&this.net(c,t);this.loose(t),this.shakeK=Math.max(0,this.shakeK-t*(1.2+this.shakeK*3.2));let s=this.shakeK*this.shakeK*.55;if(this.kick[0]=Math.sin(this.t*71)*s,this.kick[1]=Math.sin(this.t*83+1)*s,this.zoom+=(this.zoomTo-this.zoom)*Math.min(1,t*3.2),this.aim(),n.uGrid.value=this.tiles.update(t)?1:0,n.uZone.value=this.tiles.k<.01?0:this.tiles.k,this.ringK+=((this.rng?1:0)-this.ringK)*Math.min(1,t*14),this.rng){let c=n.uRing.value,h=this.ringK<.05?1:Math.min(1,t*26);c.x=ve(c.x,this.rng.x,h),c.y=ve(c.y,this.rng.z,h),c.z=ve(c.z,this.rng.r,h)}n.uRing.value.w=this.ringK<.02?0:this.ringK;let a=0;this.lights.length&&(this.lights=this.lights.filter(c=>(c.t+=t)<c.life));for(let c of this.lights.sort((h,u)=>u.k*(1-u.t/u.life)-h.k*(1-h.t/h.life))){if(a>3)break;let h=(1-c.t/c.life)*c.k*(c.fl?.8+.2*Math.sin(this.t*37+c.x):1);n.uL.value[a].set(c.x,c.y,c.z,c.r),n.uLC.value[a++].set(c.c[0]*h,c.c[1]*h,c.c[2]*h)}for(;a<4;a++)n.uL.value[a].w=0;this.ground.prep(.8);let o=this.q>0;this.sun.shadow.autoUpdate!==o&&(this.sun.shadow.autoUpdate=o),o||(this.sun.shadow.needsUpdate=this.odd=!this.odd),this.weather(t),this.fx.update(t),this.rub.update(t),this.crowd.update(),this.fx.draw(),this.fx.flush(),this.bars.flush();let l=this.sun.shadow;this.sun.castShadow&&l.map?(n.tS.value=l.map.depthTexture,n.uShM.value.copy(l.matrix),n.uShOn.value=1):n.uShOn.value=0,this.r.render(this.scene,this.cam)}light(t,e,i,n,s,a,o,l){this.lights.push({x:t,y:e,z:i,r:n,c:Vo(s),k:a,life:o,t:0,fl:l})}shake(t){this.shakeK=Math.min(1.15,Math.max(this.shakeK,t))}weather(t){let e=this.look,i=this.fx;if((this.air-=t)<0){this.air=[.9,.5,.34][this.q];let s=k(-17,15);if(e.air==="leaf")i.add({x:k(-14,4),z:s,y:k(4,6.5),vx:k(1.1,2.2),vy:-k(.45,.9),vz:k(-.2,.5),wob:1.3,vr:k(-3,3),rot:Et()*6,s0:.26,s1:.26,life:7,c:26+(Et()*2|0),c0:e.airC[Et()*3|0],a:.95,stick:1,out:.85,grow:0});else for(let a=0;a<3;a++)i.add({x:k(-12,12),z:k(-17,17),y:7,vx:k(-.5,.3),vy:-k(1.1,1.7),wob:.7,s0:.09,s1:.09,life:5.5,c:55,c0:e.airC[Et()*3|0],a:.75,grow:0,out:.9})}(this.mst=(this.mst||0)-t)<0&&(this.mst=1.5,i.add({x:k(-12,10),z:k(-21,-17.5),y:.6,vx:k(.15,.4),s0:4,s1:6,life:8,c:16+(Et()*4|0),a:.1,c0:e.mist,in:.35,out:.55,vr:.03,rot:Et()*6}));let n=this.ground.meta.fall;if(n&&(this.fl=(this.fl||0)-t)<0){this.fl=[.26,.16,.11][this.q];let s=n[0]+k(-1,1)*n[3],a=n[2]+k(0,.5);i.add({x:s,z:a,y:n[1]+.1,vx:k(-.25,.35),vy:k(.35,.8),s0:.55,s1:k(1.3,2.1),life:k(1.2,1.9),c:16+(Et()*4|0),a:.5,c0:"#eef6f4",in:.2,out:.5,vr:k(-.25,.25),rot:k(-.4,.4),bias:.006}),i.add({x:s,z:a,y:n[1],vx:k(-.7,.7),vy:k(1.2,2.4),g:7,s0:.12,s1:.06,life:.5,c:30,c0:"#eef8f6",a:.8,grow:0,bias:.006})}}dustC(){return this.look.dust}height(t,e){if(Math.abs(e)>1.75||Math.abs(Math.abs(t)-5.5)>1.5)return 0;let i=1-Math.abs(e)/1.75;return t<0?.16*Math.min(1,i*3):.12+.12*Math.sin(Math.min(1,i*1.4)*se/2)}unit(t,e,i){let n=t.e,s=t.act,a=t.mesh,o=t.un;if(!n)return;let l=t.x,c=t.z,h=ve(t.px,t.cx,i),u=ve(t.py,t.cy,i);if(!t.tower&&!t.building&&!t.gone){let v=t.sm||(t.sm=[h,u,0,0]),m=26,E=Math.exp(-m*e);if(Math.abs(h-v[0])+Math.abs(u-v[1])>1.6)v[0]=h,v[1]=u,v[2]=v[3]=0;else for(let I=0;I<2;I++){let R=I?u:h,N=v[I]-R,F=(v[I+2]+m*N)*e;v[I]=R+(N+F)*E,v[I+2]=(v[I+2]-m*F)*E}h=v[0],u=v[1]}t.gone&&(h=t.cx,u=t.cy),t.tower&&(h+=Uc[t.tower][0],u+=Uc[t.tower][1]*(t.mine?-1:1)),t.x=h,t.z=u;let d=e>0?Math.hypot(h-l,u-c)/e:0;(this.t-t.born<.1||t.gone||t.tower||t.building||d>14)&&(d=0),t.sp=ve(t.sp||0,d,Math.min(1,e*14)),(n.dep||n.hold||n.flat||n.shell||n.under)&&(t.sp=0);let f=t.building?t.mine?se:0:t.fx||t.fz?Math.atan2(t.fx,t.fz):t.mine?se:0;if(t.tower){let v=this.ents.get(n.target);v&&!v.gone&&n.awake&&s.atk<1.6&&this.t-t.born>.5?f=Math.atan2(v.x-h,v.z-u):f=t.mine?se:0}let g=((f-t.yaw+se)%(2*se)+2*se)%(2*se)-se,_=t.gone?0:ke(g*13,-13,13);if(t.w+=(_-t.w)*Math.min(1,e*16),Math.abs(g)<.01&&Math.abs(t.w)<.05&&(t.w=0),t.yaw+=t.w*e,t.building&&n.target){let v=this.ents.get(n.target);if(v&&!v.gone){let E=Math.atan2(v.x-h,v.z-u)-t.yaw;E=((E+se)%(2*se)+2*se)%(2*se)-se,t.aimTo=E}let m=(((t.aimTo||0)-s.aim+se)%(2*se)+2*se)%(2*se)-se;s.aim+=m*Math.min(1,e*9)}s.charge=n.run?1:0,s.flat=n.flat>6?1:0,s.shell=n.shell?1:0,s.hill=n.hill?1:0;let x=!t.fly&&!t.tower&&nh(n.y)&&!kr(n.x);if(s.swim=x&&t.card==="croc",s.ground=n.ground?1:0,t.card==="furnace"){let v=ke((n.lmax-n.life)/260,0,1);s.heat=v,o.uGlow.value=.5+1.8*v+Math.sin(this.t*13)*.2*v}t.building&&s.build!==void 0&&s.build<1&&(s.build=Math.min(1,s.build+e/.85)),s.update(e,t.sp,t.w);let p=t.base||this.height(h,u);if(t.fly){let v=n.ground?.12:t.fly;t.alt=ve(t.alt||(t.drop===-1?0:t.fly),v,Math.min(1,e*(n.ground?11:5))),p=t.alt*(t.gone?s.air:1)}if(t.drop!==void 0)if(t.dt=(t.dt||0)+e,t.drop===-1){let v=ke(t.dt/.5,0,1);p=-.4+(t.alt+.4)*v*(2-v),v>=1&&(t.drop=void 0)}else{let v=ke(t.dt/.24,0,1);p+=(1-v*v)*5.2,v>=1&&(t.drop=void 0,this.tiles.drop(h,u,t.mine,t.r>.8?3.4:t.fly?1.5:1.5+t.r),t.fly||(s.land(),this.thump(h,u,t.r)))}if(t.rise!==void 0&&t.rise<1&&(t.rise=Math.min(1,t.rise+e/.7),p-=(1-t.rise)**2*1.5,Et()<e*30*this.fx.k&&this.dust(h+k(-1,1),u+k(-.7,.9),1,.8)),(t.card==="croc"||x)&&(t.wade=ve(t.wade||0,x&&t.card!=="goat"?1:0,Math.min(1,e*8))),t.wade&&(p-=(t.card==="croc"?.8:.5)*t.wade),t.card==="goat"&&!t.gone){let v=n.y;v>14.4&&v<17.6&&!kr(n.x)&&(p+=Math.max(0,1-((v-16)/1.6)**2)*1.25)}if(n.under?(t.sink=Math.min(1,(t.sink||0)+e*3),p=ve(p,-1.7,t.sink),Et()<e*26&&this.fx.add({x:h+k(-.5,.5),z:u+k(-.4,.4),y:Le+.02,s0:.1,s1:.26,vy:.25,life:.6,c:47,a:.8}),Et()<e*7&&this.ripple(h,u,1.5)):t.sink&&(t.sink=Math.max(0,t.sink-e*5),p=ve(p,-1.7,t.sink)),t.knock){t.knock.t+=e;let v=t.knock.t/.32;v>=1?t.knock=null:p+=Math.sin(v*se)*t.knock.h}x&&!t.fly&&t.sp>.3&&t.card!=="goat"&&Et()<e*11&&this.ripple(h-t.fx*.4,u-t.fz*.4,1.2);let y=a.userData.tilt;Wi.set(y[0],t.yaw+y[1],y[2]),Ur.setFromEuler(Wi),t.gone?(t.lean=Math.max(0,(t.lean??1)-e*4),fd.identity().slerp($o,t.lean),a.quaternion.copy(fd).multiply(Ur)):a.quaternion.copy($o).multiply(Ur),a.position.set(h,p,u),t.y=p,t.sun=ve(t.sun,t.tower?1:this.ground.sunAt(h,u),Math.min(1,e*8)),o.uSun.value=t.sun,t.fl=Math.max(0,t.fl-e*7.5),o.uFlash.value=t.fl*.27,n.hold&&!t.gone?o.uTint.value.set(.8,.78,.72,.09):t.card==="furnace"&&!t.gone?this.stoke(t,o,h,u,e):o.uTint.value.w=0;let w=0,S=!0;n.hidden&&!t.gone&&(t.mine?w=.62:S=!1),n.under&&t.sink>.95&&(S=!1);let T=w>0?w:0;if(o.uGhost.value=T,a.visible=S,a.castShadow=S&&!w&&!t.dis,t.gone){t.goneT=(t.goneT||0)+e;let v=t.building?.18:t.tower?.6:.62,m=(t.goneT-v)/.55;if(m>0&&(o.uDis.value=Math.min(1,m),t.dis=1,t.building&&(a.position.y-=m*.4),Et()<e*26*this.fx.k&&this.fx.add({x:h+k(-.4,.4),z:u+k(-.3,.3),y:p+Et()*.6,vy:k(.6,1.5),s0:.12,s1:.03,life:.6,c:55,c0:t.mine?"#7fb4ff":"#ff9a80",add:1})),t.goneT>v+.58){this.give(t.card,t.o),this.ents.delete(t.id);return}}this.life(t,n,h,p,u,S,e)}stoke(t,e,i,n,s){let a=ke((t.e.t||0)/260,0,1),o=ke(((t.e.t||0)-480)/80,0,1),l=.5+.5*Math.sin(this.t*(5+16*o)),c=this.fx;t.act.heat=a,e.uTint.value.set(1,.36,.08,.07*a*(.7+.3*l)+.22*o*l),Et()<s*(3+5*a)*c.k&&c.add({x:i+k(-.08,.08),z:n-.1,y:2.15,vx:.35,vy:k(.7,1.2),drag:.5,s0:.32,s1:k(1,1.5),life:k(1,1.6),c:0,fr:8,c0:a>.6?"#5b4a40":"#8d857a",c1:"#b9b0a2",a:.72,vr:k(-.25,.25),rot:k(-.4,.4)}),Et()<s*(2+20*a+26*o)&&c.add({x:i+k(-.1,.1),z:n-.1,y:2.1,vx:k(-.9,1.1),vz:k(-.5,.5),vy:k(1.6,3.4),g:2.4,drag:.6,s0:.13,s1:.03,life:k(.5,1),c:55,c0:"#ffb24a",c1:"#ff5a1c",add:1,wob:1}),(t.gl=(t.gl||0)-s)<0&&(t.gl=.16,c.add({flat:1,x:i,z:n+.15,y:.05,s0:4.6,s1:5.4,life:.5,c:20,c0:"#ff7a2c",a:(.07+.2*a)*(.8+.4*l),add:.95,in:.35,out:.4}),c.add({x:i,z:n,y:2.1,s0:.7,s1:1+.5*a,life:.4,c:20,c0:"#ff9a3c",a:.3+.5*a,add:1,in:.3,out:.4,bias:.01}))}life(t,e,i,n,s,a,o){let l=Math.max(0,e.hp/e.max);if(t.seenHp+=(l-t.seenHp)*Math.min(1,o*18),l<t.ghostHp?t.ghostHp=Math.max(l,t.ghostHp-o*(t.lagT>0?0:.7)):t.ghostHp=l,t.lagT=Math.max(0,(t.lagT||0)-o),t.gone||!a)return;let c=t.mine?[.22,.56,1]:[.98,.25,.17];if(t.tower){let d=t.tower==="king";(!d||e.awake||l<1)&&this.bars.put(i,d?6.3:5.25,s+0,d?3.1:2.3,.34,t.seenHp,t.ghostHp,0,c);return}if(e.hill)return;let h=ke(.95+t.r*.75,1.05,2),u=n+t.bar;(!e.dep||t.building)&&this.bars.put(i,u,s,h,l<.999||t.building?.27:.2,t.seenHp,t.ghostHp,0,c),e.smax&&e.shield>0&&this.bars.put(i,u+.34,s,h,.22,e.shield/e.smax,e.shield/e.smax,0,[.93,.68,.28])}marks(t,e,i){for(let n of this.ents.values()){if(n.tower||!n.e||!n.mesh.visible)continue;let s=n.e,a=n.gone?Math.max(0,1-(n.goneT||0)*1.4):1,o=n.building?n.r*1.25:Math.max(.42,n.r*1.25),l=ke(1-(n.y-.2)/4,.25,1);if(!n.wade&&n.y>-.3&&t.put(n.x,.03+this.height(n.x,n.z),n.z+.04,0,o*2.5*(n.fly?.7:1),o*1.9*(n.fly?.7:1),60,1,0,0,0,.42*a*l,0,0,0,9e-4),n.gone||s.hill)continue;let c=n.mine?[.25,.6,1]:[1,.28,.2];if(!n.building){let h=.04+this.height(n.x,n.z),u=(s.hidden?.5:1)*(n.wade?0:1);t.put(n.x,h,n.z,0,o*2.9,o*2.5,60,1,c[0]*.8,c[1]*.8,c[2]*.8,.5*u,.1,0,0,.001),t.put(n.x,h,n.z,0,o*2.6,o*2.2,22,1,c[0]*1.15,c[1]*1.15,c[2]*1.15,.95*u,.35,0,0,.0011)}if(s.dep>0&&!n.fly){let h=s.dep/(n.building?20:Xi[n.card]?.dep||20);t.put(n.x,.05,n.z,0,o*(2.4+2.2*h),o*(2+1.9*h),22,1,1,.95,.75,.75,.6,0,0,.0012)}if(s.hold>3)for(let h=0;h<3;h++){let u=this.t*5+h*2.09;e.put(n.x+Math.cos(u)*.42,n.y+n.bar*.92,n.z+Math.sin(u)*.3,u,.2,.2,53,0,1,.86,.35,1,.1,.3,0,.003)}}if(this.S){for(let n of this.ents.values())if(n.card==="sergeant"&&!n.gone&&!n.e.dep){let s=(this.t*.55+n.id*.3)%1,a=n.mine?[.55,.78,1]:[1,.6,.45];t.put(n.x,.05,n.z,0,7.6*s,7.6*s,22,1,a[0],a[1],a[2],.34*(1-s),.7,0,0,9e-4)}}for(let n of this.ents.values())if(n.e?.haste>1.2&&n.card!=="hounds"&&!n.gone&&!n.tower&&!n.building&&n.card!=="sergeant"){let s=(this.t*1.5+n.id*.37)%1;e.put(n.x+(n.id%2?.3:-.3),n.y+.5+s*.9,n.z,0,.26,.26,62,0,1,.85,.35,Math.sin(s*se)*.9,.3,.2,0,.002)}if(this.drops)for(let n of this.drops)t.put(n.x,.05,n.z,this.t*.6,n.r*2.1,n.r*2.1,61,1,n.c[0],n.c[1],n.c[2],n.a,.3,0,0,.0012)}shot(t,e,i){t.t+=e;let n=t.m,s=ve(t.px,t.x,i),a=ve(t.pz,t.z,i),o=ve(t.pu,t.u,i),l={bolt:.05,spear:.16,nut:.14,hatchet:.17,cog:.1,fan:0}[t.k]*(t.d0||0),c=t.k==="fan"?.85:ve(t.h0,t.h1??.6,o)+l*4*o*(1-o),h=t.x-t.px,u=t.z-t.pz,d=Math.hypot(h,u)||.001,f=t.oy??c;t.oy=c;let g=-Math.atan2((c-f)/Math.max(e,.001),d*20);n.position.set(s,c,a),Wi.set(t.k==="bolt"||t.k==="spear"?ke(g,-1.2,1.2):0,Math.atan2(h,u),0),n.quaternion.setFromEuler(Wi),t.sp+=e;let _=this.fx;t.k==="hatchet"&&n.rotateX(t.sp*17),t.k==="nut"&&n.rotateX(t.sp*9),t.k==="cog"&&(n.rotateX(se/2-.5),n.rotateZ(t.sp*20)),t.k==="fan"&&(n.rotateX(.25),n.rotateY(t.sp*22)),n.visible=t.t>.02||t.k==="fan",(t.tr=(t.tr||0)-e)<0&&(t.tr=.022,t.k==="bolt"?_.add({x:s,y:c,z:a,s0:.16,s1:.04,life:.16,c:55,c0:"#ffe9b8",a:.55,add:.8,grow:0}):t.k==="cog"?(_.add({x:s,y:c,z:a,vx:k(-1,1),vy:k(0,1.5),vz:k(-1,1),g:6,s0:.12,s1:.03,life:.28,c:55,c0:"#ffb650",add:1,grow:0}),_.add({x:s,y:c,z:a,s0:.5,s1:.3,life:.13,c:24,rot:t.sp*20,c0:"#ffd98a",a:.4,add:.7,grow:0})):t.k==="fan"?_.add({x:s,y:c,z:a,s0:.95,s1:.8,life:.14,c:24,rot:-t.sp*22,c0:t.m.material.userData.u.uTeam.value.getStyle?"#ffe2a6":"#fff",a:.36,add:.6,grow:0}):t.k==="hatchet"?_.add({x:s,y:c,z:a,s0:.62,s1:.5,life:.1,c:25,rot:-t.sp*17,c0:"#e8eef5",a:.35,add:.6,grow:0}):t.k==="spear"&&_.add({x:s,y:c,z:a,s0:.14,s1:.05,life:.18,c:55,c0:"#dfe8f2",a:.35,add:.6,grow:0}))}zone(t,e,i){let n=ve(t.px,t.x,i),s=ve(t.pz,t.z,i),a=this.fx;if(t.k==="boulder"&&t.o){let o=t.o.u.mesh,l=(t.t+i)/12,c=t.echo?.8:1.12;t.o.act.update(e),o.scale.setScalar(c);let h=l<1?7.5*(1-l*l):Math.abs(Math.sin((t.t+i-12)*.5))*.22*Math.max(0,1-(t.t-12)/14);l>=1&&(t.roll+=e*7.2/c*(t.mine?-1:1)),Ur.setFromEuler(Wi.set(t.roll,0,0)),o.quaternion.copy(Ur),o.rotateY(t.id);let[,u]=[0,1*c];o.position.set(n,h+u,s);let d=t.o.u.root;d.position.y=-1,t.o.un.uSun.value=this.ground.sunAt(n,s),l>=1&&(t.dt=(t.dt||0)-e)<0&&(t.dt=.035,this.dust(n+k(-.9,.9),s-(t.mine?-.7:.7),1,1),this.rub.add(Et()*3|0,{x:n+k(-.9,.9),y:.1,z:s,vx:k(-1.6,1.6),vy:k(1.5,3.4),vz:k(-1,1),s:k(.1,.22),life:1,c:"#7d7568"}),a.add({flat:1,x:n+k(-.05,.05),z:s,y:.02,s0:1.7,s1:1.7,life:3.2,c:46,a:.3,c0:"#6a5636",out:.6,rot:(Et()<.5?se:0)+k(-.08,.08)}),this.shake(.13))}else if(t.k==="shark"&&t.o){let o=t.o,l=o.u.mesh,c=o.act;c.update(e,2);let h=t.vx>0?se/2:-se/2;t.yaw=t.yaw??h;let u=h-t.yaw;t.yaw+=ke(u*4,-5,5)*e,t.up=ve(t.up||0,t.t>14?1:0,Math.min(1,e*3));let d=c.act.bite?1:0;t.jump=ve(t.jump||0,d,Math.min(1,e*14)),t.dip=ve(t.dip||0,!d&&Math.abs(Math.abs(n+t.vx*.12)-5.5)<1.75?1:0,Math.min(1,e*9)),l.quaternion.setFromEuler(Wi.set(0,t.yaw,0)),!t.jump||t.jump<.3?l.quaternion.copy(l.quaternion):l.quaternion.premultiply($o),l.position.set(n,Le-1.42+.44*t.up+t.jump*1.15-.7*t.dip,s),t.t>12&&t.dip<.4&&Et()<e*16&&(this.ripple(n-t.vx*.1,s,1.3),a.add({x:n-t.vx*k(.2,.6),z:s+k(-.1,.1),y:Le+.05,vx:-t.vx*.6,vy:k(.4,1),g:4,s0:.12,s1:.2,life:.35,c:30,c0:"#e8f6f6",a:.8}))}else if(t.k==="trap"&&t.o){let o=t.o.u.mesh;t.o.act.update(e),o.position.set(n,.02-Math.max(0,1-(t.t+i)/12)*.5,s),o.quaternion.setFromEuler(Wi.set(0,t.id*1.7,0)),o.scale.setScalar(t.echo?.85:1.25),t.o.un.uSun.value=this.ground.sunAt(n,s),t.o.un.uGhost.value!==.8&&(t.o.un.uGhost.value=.8,o.castShadow=!1)}else t.k==="storm"&&(t.ring=(t.ring||0)+e,Et()<e*9&&a.add({x:n+k(-1,1)*t.r*.8,z:s+k(-1,1)*t.r*.5,y:5.5,s0:2.4,s1:2.2,life:.12,c:20,c0:"#9ec0ff",a:.55,add:1}))}net(t,e){t.t+=e;let i=t.on,n=t.n.u;n.uT.value=this.t,t.hold?(n.uK.value=1,t.n.m.position.y=0,t.hold-=e,t.hold<.35&&(n.uA.value=Math.max(0,t.hold/.35)),t.hold<=0&&(t.on=null,this.scene.remove(t.n.m))):(n.uK.value=ke((i.t+1)/14,0,.99),t.n.m.position.y=Math.max(0,1-i.t/14)**.8*4.2)}loose(t){this.props=this.props.filter(e=>{e.t+=t;let i=e.f(e,t);return i||e.end(),i})}dust(t,e,i=4,n=1,s=.1){let a=this.dustC();this.fx.many(i,()=>{let o=Et()*6.28,l=k(.7,2.3)*n;return{x:t+Math.cos(o)*.32*n,z:e+Math.sin(o)*.24*n,y:s,vx:Math.cos(o)*l,vz:Math.sin(o)*l*.7,vy:k(.2,.85),drag:2.8,s0:.42*n,s1:k(.95,1.55)*n,life:k(.5,.95),c:16+(Et()*4|0),c0:a,a:.74,out:.3,vr:k(-.35,.35),rot:k(-.3,.3)}})}bits(t,e,i,n=1,s=.1){let a=this.look.bits;this.fx.many(i,()=>{let o=Et()*6.28,l=k(.8,2.4)*n;return{x:t,z:e,y:s,vx:Math.cos(o)*l,vz:Math.sin(o)*l*.7,vy:k(2,4.2)*n,g:11,s0:k(.1,.2),s1:.1,life:k(.5,.8),c:Et()<.5?46:32+(Et()*3|0),c0:a[Et()*3|0],vr:k(-12,12),stick:1,grow:0}})}thump(t,e,i){this.dust(t,e,5+i*4,.8+i*.6),this.bits(t,e,4+i*5,.7+i*.4),this.fx.add({flat:1,x:t,z:e,y:.05,s0:i,s1:i*4.4,life:.3,c:23,c0:this.dustC(),a:.5,out:.2}),i>.8&&this.shake(.3)}sparks(t,e,i,n,s="#ffd27a",a=1){this.fx.many(n,()=>{let o=Et()*6.28,l=k(1.5,5)*a;return{x:t,y:e,z:i,vx:Math.cos(o)*l,vz:Math.sin(o)*l*.6,vy:k(.5,4.5)*a,g:13,s0:.32*a,s1:.1,asp:1.5,life:k(.14,.34),c:21,c0:s,add:1,hot:.8,along:1,grow:0}})}ring(t,e,i,n,s=.4,a=.8,o=.7,l=.06){this.fx.add({flat:1,x:t,z:e,y:l,s0:i*.3,s1:i*2.2,life:s,c:22,c0:n,a,add:o,out:.35})}ripple(t,e,i){this.fx.add({flat:1,x:t,z:e,y:Le+.03,s0:.3*i,s1:1.5*i,life:.9,c:42,a:.55,c0:"#dff2ee",out:.25,rot:Et()*6})}splash(t,e,i=1){let n=this.fx;for(let s=0;s<2;s++)n.add({x:t+k(-.15,.15)*i,z:e,y:Le,s0:.5*i,s1:(1.5+s*.5)*i,life:.42+s*.1,c:31,piv:.36,a:.85,c0:"#e6f6f5",out:.4});n.many(9*i,()=>{let s=Et()*6.28,a=k(.7,2.6)*i;return{x:t,z:e,y:Le,vx:Math.cos(s)*a,vz:Math.sin(s)*a*.6,vy:k(2.4,5.2)*i**.5,g:13,s0:.2,s1:.1,life:.62,c:30,c0:"#e2f4f4",a:.9,grow:0}}),this.ripple(t,e,1.7*i),this.fx.add({flat:1,x:t,z:e,y:Le+.02,s0:.6*i,s1:2.6*i,life:1.3,wait:.12,c:42,a:.5,c0:"#dff2ee",out:.2})}smoke(t,e,i,n,s,a,o,l=.8,c=.8){this.fx.many(n,()=>{let h=Et()*6.28,u=k(.2,1.1)*s;return{x:t+Math.cos(h)*.25*s,y:e+Et()*.3*s,z:i+Math.sin(h)*.2*s,vx:Math.cos(h)*u,vz:Math.sin(h)*u*.7,vy:k(.4,1.2)*l,drag:2.2,s0:.5*s,s1:k(1,1.7)*s,life:c*k(.7,1.2),c:0,fr:8,c0:a,c1:o,a:.9,vr:k(-.3,.3),rot:k(-.4,.4)}})}fire(t,e,i,n,s,a=1.6){this.fx.many(n,()=>({x:t+k(-.3,.3)*s,y:e+k(0,.2)*s,z:i+k(-.2,.2)*s,vx:k(-.4,.4)*s,vy:k(.6,1.4)*a,vz:k(-.3,.3)*s,s0:.5*s,s1:k(.8,1.3)*s,life:k(.28,.5),c:8,fr:8,loop:16,c0:"#ffb03a",c1:"#e8481a",add:.8,hot:.7,a:.9,piv:.3,grow:.3}))}ink(t,e,i,n=1){this.fx.add({flat:1,x:t,z:e,y:.035,s0:.4*n,s1:1.5*n,life:2.4,c:37,c0:i?"#16305e":"#5e1a16",a:.62,out:.45,rot:Et()*6,grow:.85}),this.fx.many(6,()=>{let s=Et()*6.28,a=k(.8,2.2);return{x:t,z:e,y:.5,vx:Math.cos(s)*a,vz:Math.sin(s)*a*.7,vy:k(1.6,3.4),g:11,s0:.2*n,s1:.1,life:.55,c:36,c0:i?"#2a62c8":"#c8392a",stick:1,grow:0}})}mid(t,e=.5){return[t.x,t.y+t.tall*e,t.z]}boom(t,e,i,n="#ffb14d"){this.light(t,1,e,i*2.6,n,2.4,.5),this.fx.add({x:t,z:e,y:.6,s0:i*1.1,s1:i*2.2,life:.24,c:20,c0:n,a:.85,add:1,hot:.9,bias:.03}),this.fire(t,.2,e,12*i/2,i*.55,2.2),this.smoke(t,.4,e,9,i*.5,"#5a4f46","#8b8074",1.4,1.1),this.ring(t,e,i,n,.45),this.sparks(t,.5,e,18,"#ffc15a",1.5),this.fx.add({flat:1,x:t,z:e,y:.03,s0:i*1.6,s1:i*1.8,life:4,c:41,a:.75,out:.5,rot:Et()*6}),this.shake(.6)}e_play(t){let e=this.X(t.x),i=this.Z(t.y),n=t.team===this.me,s=Xi[t.card];this.on("play",{...t,mine:n}),s.type==="spell"&&(n||t.card!=="trap")&&this.tiles.drop(e,i,n,s.radius+1),s.type!=="spell"&&(this.fx.add({flat:1,x:e,z:i,y:.05,s0:.4,s1:s.type==="building"?4:3,life:.45,c:23,c0:n?"#4d9aff":"#ff6a50",a:.8,add:.6,out:.2}),this.fx.many(8,(a,o)=>({x:e+Math.cos(a/o*6.28)*.9,z:i+Math.sin(a/o*6.28)*.7,y:.1,vy:k(1.6,3),s0:.1,s1:.03,life:.5,c:55,c0:n?"#8fc0ff":"#ff9c86",add:1,grow:0}))),this.sfx("play_"+t.card,{x:e/9,mine:n})}e_spawn(t){let e=this.ents.get(t.id);e&&(e.building&&(this.tiles.drop(e.x,e.z,e.mine,3.2),e.act.build=0,this.dust(e.x,e.z,9,1.4),this.shake(.2)),e.card==="swifts"&&(this.dust(e.x,e.z,2,.8),this.bits(e.x,e.z,4)))}e_land(t){let e=this.ents.get(t.id);e&&!e.fly&&e.drop!==void 0&&(e.drop=void 0)}e_swing(t){let e=this.ents.get(t.id);if(!e)return;let i=e.tower?ih[e.tower].wind:Xi[e.card].wind;e.act.swing(i/20/(e.e?.haste||1)),e.card==="fans"&&(e.act.back=1.55),e.act.fly||(e.slashAt=1)}e_shoot(t){let e=this.ents.get(t.src);if(!e)return;let i=e.tower?e.base+.9:e.card==="watch"?2.55:(e.alt||0)+.9,n=e.yaw+(e.building?e.act.aim:0),s=e.x+Math.sin(n)*.5,a=e.z+Math.cos(n)*.5;t.k==="cog"&&(this.sparks(s,1.2,a,6,"#ffb64a"),this.smoke(s,1.1,a,1,.5,"#b8a890","#d8ccb8",.5,.4)),this.sfx("shoot_"+t.k,{x:s/9,far:e.tower?1:0})}e_land_shot(t){let e=this.X(t.x),i=this.Z(t.y),n=this.ents.get(t.hit),s=n?n.tower?1.6:n.y+n.tall*.5:.1;if(!n){this.dust(e,i,1,.5);return}this.sparks(e,s,i,t.k==="cog"?7:4,t.k==="cog"?"#ffb64a":"#fff0c8",.8),this.fx.add({x:e,y:s,z:i,s0:.3,s1:.8,life:.12,c:39,c0:"#fff3d0",add:1,rot:Et()*6}),this.sfx("hit_"+t.k,{x:e/9})}e_bounce(){}e_hit(t){let e=this.ents.get(t.id);if(!e)return;let i=this.ents.get(t.src),n=0,s=0;if(i){n=e.x-i.x,s=e.z-i.z;let a=Math.hypot(n,s)||1;n/=a,s/=a}if(e.lagT=.28,t.how==="burn"){if(e.fl=Math.max(e.fl,.22),e.un.uFlashCol.value.set("#ff7a2a"),Et()<.6){let[a,o,l]=this.mid(e,.5);this.fire(a,o,l,1,.5)}return}if(e.un.uFlashCol.value.set("#ffffff"),e.fl=e.tower?0:1,e.tower||e.act.hit(n,s,ke(t.amt/Math.max(60,e.e?.max*.18||60),.35,1.5)),t.how==="melee"&&i){let a=e.tower||e.building?1.1:e.tall*.55,o=e.x-n*(e.r*.7),l=e.z-s*(e.r*.7),c=(e.tower?0:e.y)+a,h=Math.atan2(-s*Pi,n),u=i.act.kind,d=["masked","sergeant"].includes(i.card),f=u==="quad"||u==="croc"||u==="monkey"||u==="bird"||i.card==="moss"||u==="turtle";d?this.fx.add({x:o,y:c,z:l,s0:1.2,s1:1.7,life:.17,c:24,rot:h+(i.act.alt?-.9:.5),c0:"#f4f8ff",a:.95,add:.6,hot:.6,vr:i.act.alt?7:-7,bias:.006}):i.card==="goat"||i.card==="shields"||i.card==="kennel"?this.fx.add({x:o,y:c,z:l,s0:.4,s1:1.3,life:.16,c:39,rot:Et()*6,c0:"#fff0c4",add:1,bias:.006}):f&&this.fx.add({x:o,y:c,z:l,s0:.7,s1:.95,life:.2,c:u==="monkey"||u==="bird"?43:44,rot:h+k(-.4,.4),c0:"#fff6e4",a:.95,add:.4,bias:.006}),this.sparks(o,c,l,e.tower||e.building?5:3,e.tower?"#ffe0a8":"#fff",.7),e.tower&&Et()<.5&&this.rub.add(Et()*3|0,{x:o+n*.4,y:1.2,z:l+s*.4,vx:-n*2+k(-1,1),vy:2.4,vz:-s*2+k(-1,1),s:k(.08,.18),life:.9,c:"#8f8878"}),this.sfx("melee_"+i.card,{x:o/9,big:t.amt>150})}if(e.tower){e.act.hit(n*.2,s*.2,.4),e.mine&&this.on("towerhit",e);let a=(t.hp??e.e?.hp??0)/(e.e?.max||1);this.crack(e,this.S.es.find(o=>o.id===e.id))}t.how==="spell"&&(e.knock=e.knock||{t:0,h:e.tower||e.building||e.r>.8?0:.45})}crack(t,e){if(!(!e||t.cr)&&e.hp<e.max*.5){t.cr=1,this.ground.setTower(this.r,t.idx,1);let i=t.cx,n=t.cy,s=t.tower==="king"?3:2.2;this.dust(i,n,10,1.7,s*.6);for(let a=0;a<12;a++)this.rub.add(a,{x:i+k(-1.2,1.2),y:s*k(.4,1),z:n+k(-.4,1.4),vx:k(-2.4,2.4),vy:k(.5,3.4),vz:k(-.6,3),s:k(.16,.46),c:this.look.stone});this.shake(.55),this.sfx("crack",{x:i/9})}}e_die(t){let e=this.ents.get(t.id);if(!e)return;let i=e.cx,n=e.cy;if(t.kind==="tower"){this.fall(e);return}e.gone=1;let s=this.lastHit?.[t.id];if(e.act.die(e.fx*-1,e.fz*-1),e.wade||t.y>15.1&&t.y<16.9&&!kr(t.x)&&!e.fly)this.splash(i,n,1.2);else if(!e.building){let a=this;Fc(this,.42,()=>a.dust(i,n,3,.7+e.r)),this.ink(i,n,e.mine,.6+e.r)}if(e.building&&e.card!=="furnace"){this.dust(i,n,10,1.6,.5);for(let a=0;a<16;a++)this.rub.add(e.card==="watch"||a%3?"plank":a,{x:i+k(-.6,.6),y:k(.4,2),z:n+k(-.4,.4),vx:k(-3,3),vy:k(1,4.5),vz:k(-2,3),s:k(.14,.34),c:e.card==="watch"?"#7a5433":a%3?"#6a4a30":"#a8793a"});this.shake(.35)}this.sfx("die_"+t.card,{x:i/9,mine:e.mine})}fall(t){let e=t.tower==="king",i=t.cx,n=t.cy,s=e?4.2:3;t.gone=1,t.act.die(0,t.mine?1:-1),t.goneT=0,t.base=t.base;let a=this;this.ground.setTower(this.r,t.idx,1),this.shake(1),this.slowmo=e?1.5:.35,this.light(i,1.5,n,7,"#ffcf8a",2.2,.6),this.sfx(e?"fall_king":"fall",{x:i/9}),this.on("towerfall",t),Fc(this,.16,()=>{a.ground.setTower(a.r,t.idx,2)});for(let o=0;o<5;o++)Fc(this,o*.09,()=>{a.smoke(i+k(-1,1),s*(.7-o*.13),n+k(-.5,1),5,e?2.2:1.7,a.look.pall[0],a.look.pall[1],1,1.5);for(let l=0;l<(e?11:8);l++){let c=Et()<.2,h=!c&&Et()<.14;a.rub.add(c?"tile":h?"plank":l,{x:i+k(-1.4,1.4),y:s*k(.3,1),z:n+k(-1,1.4),vx:k(-4,4),vy:k(0,5.5),vz:k(-3,4.5),s:c?k(.45,.8):h?k(.3,.55):k(.2,e?.95:.74)*(.5+Et()*.5),life:3.4,c:c?t.mine?"#2f62b4":"#b4372a":h?"#6a4c36":a.look.stone})}a.shake(.7)});this.dust(i,n,22,2.6,.2),this.ring(i,n,e?6:4.4,"#ffe6b8",.6,.6),this.sparks(i,1.5,n,14,"#ffd890",1.6)}e_crown(t){this.on("crown",t)}e_wake(t){let e=this.ents.get(t.id);e&&(e.act.do("roar",1.2),this.sfx("henry_wake",{x:e.x/9}),this.ring(e.x,e.z,3,"#ffd27a",.6))}e_awake(){}e_steal(t){let e=this.X(t.x),i=this.Z(t.y);this.ents.get(t.id)?.act.do("steal",.55);let s=t.team===this.me;this.fx.many(7,a=>({x:e,z:i,y:1,vx:k(-1.5,1.5),vy:k(2.4,4.4),vz:k(-1,1),g:8,s0:.3,s1:.18,life:.7,c:36,c0:s?"#3f7df0":"#e04a38",wait:a*.02,grow:0})),this.on("steal",{mine:s,at:this.toScreen(e,1,i)}),this.sfx("steal",{x:e/9})}e_reveal(t){let e=this.ents.get(t.id);e&&(this.fx.many(9,()=>{let i=Et()*6.28;return{x:e.x,z:e.z,y:.5,vx:Math.cos(i)*2,vz:Math.sin(i)*1.4,vy:k(1,3),g:5,drag:1,s0:.24,s1:.2,life:.7,c:26+(Et()*2|0),c0:this.look.bits[Et()*2|0],vr:6,grow:0}}),this.fx.add({x:e.x,z:e.z,y:.7,s0:.6,s1:2.2,life:.25,c:20,c0:"#ffb070",a:.8,add:1}),this.sfx("reveal",{x:e.x/9}))}e_charge(t){let e=this.ents.get(t.id);e&&(this.dust(e.x,e.z,5,1),this.sfx("charge",{x:e.x/9}))}e_ram(t){let e=this.X(t.x),i=this.Z(t.y),n=this.ents.get(t.id);this.shake(.55),this.dust(e,i,7,1.4),this.sparks(e,1,i+.6,12,"#ffe0a0",1.3),n&&this.ring(n.x,n.z,2.4,"#fff0c8");for(let s=0;s<6;s++)this.rub.add(s,{x:n?n.x:e,y:.8,z:n?n.z:i,vx:k(-3,3),vy:k(2,4),vz:k(-1,3),s:k(.1,.24),c:"#8f8878",life:1.4});this.sfx("ram",{x:e/9})}e_drag(t){let e=this.X(t.x),i=this.Z(t.y);this.splash(e,i,1.7),this.sfx("drag",{x:e/9}),this.shake(.25)}e_surface(t){this.splash(this.X(t.x),this.Z(t.y),1.5),this.sfx("splash",{x:this.X(t.x)/9})}e_dodge(t){let e=this.X(t.x),i=this.Z(t.y),n=this.ents.get(t.id);this.smoke(e,.5,i,7,.95,"#cfd3da","#9aa0ab",.7,.75),n&&this.smoke(this.X(t.x2),.5,this.Z(t.y2),3,.6,"#cfd3da","#9aa0ab",.6,.45);let s=this.bit("log",!0),a={m:s,t:0,y:1,vy:2.2,r:Et()*6,end:()=>this.unbit(s),f:(o,l)=>(o.vy-=12*l,o.y+=o.vy*l,o.y<.22&&o.vy<0&&(o.y=.22,o.vy*=-.35),s.position.set(e,o.y,i),s.quaternion.setFromEuler(Wi.set(.25,o.r,o.y>.3?o.t*7:.1)),s.scale.setScalar(1.5*Math.min(1,(1.25-o.t)*4)),o.t<1.2)};this.props.push(a),this.sfx("dodge",{x:e/9})}e_block(t){let e=this.ents.get(t.id),i=this.X(t.x),n=this.Z(t.y);e?.act.do("block",.25),this.sparks(i,.8,n,6,"#ffc860"),this.fx.add({x:i,z:n,y:.8,s0:.3,s1:.95,life:.14,c:39,c0:"#ffd98a",add:1}),this.sfx("block",{x:i/9})}e_shieldbreak(t){let e=this.ents.get(t.id);if(e){e.act.by.shield&&(e.act.gone.shield=0);for(let i=0;i<7;i++)this.rub.add("tile",{x:e.x,y:.8,z:e.z,vx:k(-3,3),vy:k(1.5,4),vz:k(-2,2),s:k(.24,.46),c:e.mine?"#2f62b4":"#b4372a",life:1.4});this.sparks(e.x,.8,e.z,10,"#ffc860",1.2),this.sfx("shieldbreak",{x:e.x/9})}}e_shell(t){let e=this.ents.get(t.id);e&&(this.ring(e.x,e.z,1.8,"#d8f0b0"),this.dust(e.x,e.z,8,1.2),this.sfx("shell",{x:e.x/9}))}e_unshell(){}e_hillwake(t){let e=this.X(t.x),i=this.Z(t.y);this.ents.get(t.id)?.act.do("wake",.9),this.shake(.85),this.dust(e,i,16,2),this.bits(e,i,18,1.4,.8),this.ring(e,i,3,"#e8dca8",.5),this.fx.add({flat:1,x:e,z:i,y:.03,s0:4.6,s1:5,life:3.4,c:40,a:.85,rot:Et()*6,out:.5}),this.sfx("hillwake",{x:e/9})}e_stomp(t){let e=this.X(t.x),i=this.Z(t.y);this.shake(.32),this.dust(e,i,8,1.3),this.ring(e,i,1.5,"#e8dca8",.35,.6),this.fx.add({flat:1,x:e,z:i,y:.03,s0:2.2,s1:2.4,life:2.2,c:40,a:.7,rot:Et()*6}),this.sfx("stomp",{x:e/9})}e_burst(t){let e=this.X(t.x),i=this.Z(t.y);this.dust(e,i,12,1.5),this.bits(e,i,20,1.5);for(let n=0;n<8;n++)this.rub.add(n,{x:e,y:.1,z:i,vx:k(-2.6,2.6),vy:k(3,6),vz:k(-2,2),s:k(.1,.24),c:"#6b5a3a",life:1.3});this.ring(e,i,1.8,"#f0dca0",.4),this.fx.add({flat:1,x:e,z:i,y:.03,s0:2.6,s1:2.9,life:3,c:40,a:.8,rot:Et()*6}),this.shake(.35),this.sfx("burst",{x:e/9})}e_burn(t){let e=this.ents.get(t.id);if(!e)return;let i=.6+t.heat;this.fx.add({flat:1,x:e.x,z:e.z,y:.06,s0:1.4,s1:6.4,life:.5,c:23,c0:"#ff9a3c",c1:"#e0401a",a:.35+.35*t.heat,add:.9,out:.15});let n=7+Math.round(t.heat*9),s=Et()*6.28;for(let a=0;a<n;a++){let o=s+(a+k(-.3,.3))/n*6.28,l=k(1.25,2.6);this.fx.many(1+(Et()<t.heat),()=>({wait:l*.07+Et()*.05,x:e.x+Math.cos(o)*l,y:0,z:e.z+Math.sin(o)*l*.9,vx:Math.cos(o)*.9,vy:k(.5,1.2),vz:Math.sin(o)*.8,s0:.45*i,s1:k(1,1.5)*i,life:k(.34,.6),c:8,fr:8,loop:16,c0:"#ffb03a",c1:"#e8481a",add:.8,hot:.7,a:.95,piv:.3,grow:.3}))}this.light(e.x,.8,e.z,4.5,"#ff8a30",.7*i,.55,1),this.sfx("burn",{x:e.x/9,k:t.heat})}e_boom(t){this.boom(this.X(t.x),this.Z(t.y),t.r);for(let e=0;e<18;e++)this.rub.add(e,{x:this.X(t.x),y:.8,z:this.Z(t.y),vx:k(-5,5),vy:k(2,7),vz:k(-4,4),s:k(.16,.4),c:e%3?"#8a3f28":"#3a3634"});this.sfx("boom",{x:this.X(t.x)/9})}e_laytrap(t){this.ents.get(t.id)?.act.do("lay",.7),this.dust(this.X(t.x),this.Z(t.y),2,.6),t.team===this.me&&this.sfx("laytrap",{x:this.X(t.x)/9})}e_snap(t){let e=this.X(t.x),i=this.Z(t.y),n=null;for(let c of this.zones.values())c.id===t.id&&(n=c);let s=n?.o;n&&(n.kept=1),s?s.un.uGhost.value=0:(s=this.take("trap",t.team===this.me),s.act.update(.01)),s.act.shut=1,s.act.shutT=0;let a=t.echo?.85:1.25,o=s.u.mesh,l=t.id*1.7;this.props.push({t:0,f:(c,h)=>(s.act.update(h),o.position.set(e,.05,i),o.quaternion.setFromEuler(Wi.set(0,l,0)),o.scale.setScalar(a),c.t>1.5&&(s.un.uDis.value=Math.min(1,(c.t-1.5)/.4)),c.t<1.9),end:()=>this.give("trap",s)}),this.sparks(e,.5,i,10,"#ffe4b0",1.1),this.dust(e,i,5,.9),this.ring(e,i,1.2,"#fff2d0",.3),this.fx.add({x:e,z:i,y:.5,s0:1.2,s1:1.6,life:.2,c:44,c0:"#ffffff",a:.9,add:.6}),this.shake(t.echo?.2:.35),this.sfx("snap",{x:e/9})}e_trapgone(){}e_whistle(t){let e=this.ents.get(t.id);if(e){e.act.do("whistle",.7);for(let i=0;i<3;i++)this.fx.add({x:e.x+.25,z:e.z,y:1.35,s0:.2,s1:1.1,life:.4,wait:.12+i*.12,c:22,c0:"#fff2c0",a:.7,add:.4});this.sfx("whistle",{x:e.x/9})}}e_ink(t){let e=this.ents.get(t.id);if(!e)return;e.act.do("ink",.7);let i=t.team===this.me;this.fx.many(9,n=>({x:e.x+k(-.4,.4),z:e.z,y:1.1,vx:k(-.8,.8),vy:k(1.6,3.4),s0:.22,s1:.12,life:.75,wait:n*.03,c:n%3?36:39,c0:n%3?i?"#3f7df0":"#e04a38":"#ffe08a",add:n%3?0:1,grow:0})),this.fx.add({x:e.x,z:e.z,y:1,s0:.8,s1:2.4,life:.5,c:20,c0:"#ffd35c",a:.6,add:1}),this.on("inkgift",{mine:i,at:this.toScreen(e.x,1.2,e.z)}),this.sfx("inkgift",{x:e.x/9,mine:i})}e_echo(t){let e=this.ents.get(t.id);if(e){e.act.do("echo",.9);for(let i=0;i<4;i++)this.fx.add({x:e.x,z:e.z,y:e.y+1,s0:.3,s1:1.7,life:.5,wait:i*.13,c:22,c0:["#ff6a4a","#ffd34a","#5ac8ff","#7be06a"][i],a:.8,add:.4});this.sfx("echo",{x:e.x/9})}}e_cast(t){let e=this.X(t.x),i=this.Z(t.y),n=t.team===this.me;if(!(t.card==="trap"&&!n)){if(t.card==="shark"){this.splash(e,i,1.3);return}this.fx.add({flat:1,x:e,z:i,y:.05,s0:t.r*2.3,s1:t.r*2,life:.75,c:61,c0:n?"#6fb0ff":"#ff7a62",a:.85,add:.5,vr:.8,in:.05})}}e_thud(t){let e=this.X(t.x),i=this.Z(t.y);this.shake(.6),this.dust(e,i,12,1.6),this.bits(e,i,10,1.2),this.fx.add({flat:1,x:e,z:i,y:.03,s0:3,s1:3.2,life:3,c:40,a:.85,rot:Et()*6}),this.ring(e,i,1.9,"#e8dca8",.4),this.sfx("thud",{x:e/9})}e_crumble(t){let e=this.X(t.x),i=this.Z(t.y);this.dust(e,i,12,1.7);for(let n=0;n<22;n++)this.rub.add(n%3,{x:e+k(-.6,.6),y:k(.3,1.6),z:i+k(-.5,.5),vx:k(-3,3),vy:k(1,4),vz:k(-3,3),s:k(.2,.55),c:"#857d6f"});this.shake(.3),this.sfx("crumble",{x:e/9})}e_netland(t){let e=this.X(t.x),i=this.Z(t.y);for(let n of this.nets)n.on&&n.on.id===t.id&&(n.hold=2.5);this.dust(e,i,8,1.3),this.ring(e,i,t.r,"#f4e4b8",.35,.6),this.sfx("net",{x:e/9})}e_pulled(t){let e=this.ents.get(t.id);e&&this.fx.many(5,()=>({x:e.x,z:e.z,y:e.y+.4,vx:k(-1,1),vy:k(0,1.2),g:1.4,drag:1,wob:1,s0:.26,s1:.24,life:1.2,c:28,c0:e.card==="parrot"?"#e8452e":"#46617a",vr:3,rot:Et()*6,grow:0}))}e_fly(){}e_hold(){}e_free(){}e_bolt(t){let e=this.X(t.x),i=this.Z(t.y),n=this.fx,s=Et()*4|0;for(let[a,o,l,c]of[[0,.09,s,1],[.11,.24,s+1&3,.95]])n.add({x:e,z:i,y:0,s0:7.2,s1:7.2,asp:.5,life:o,wait:a,c:48+l,c0:"#8fb4ff",a:c,add:.7,hot:.55,piv:.5,in:.01,out:.45,grow:0,bias:.01});n.add({x:e,z:i,y:.35,s0:1.1,s1:2.6,life:.2,c:20,c0:"#8fb2ff",a:.8,add:1,hot:.4}),this.light(e,1,i,5.2,"#7fa4ff",1.5,.3),this.flash=Math.max(this.flash||0,.14),this.sparks(e,.4,i,14,"#cfe0ff",1.4),n.add({flat:1,x:e,z:i,y:.03,s0:2,s1:2.2,life:3.2,c:41,a:.85,rot:Et()*6}),this.smoke(e,.3,i,3,.6,"#5c6272","#8b91a0",1.2,.9),this.shake(.7),this.sfx("bolt",{x:e/9})}e_bite(t){let e=this.X(t.x),i=this.Z(t.y);this.zones.get(t.id)?.o?.act.do("bite",.7),this.splash(e,i,1.9),this.shake(.45),this.sfx("bite",{x:e/9})}e_sharkgone(){}e_flat(t){let e=this.ents.get(t.id);e&&(this.thump(e.x,e.z,.6),this.sfx("flat",{x:e.x/9}))}e_rise(t){let e=this.ents.get(t.id);e&&(this.dust(e.x,e.z,3,.7),this.sfx("rise",{x:e.x/9}))}e_double(t){this.on("double",t)}e_triple(t){this.on("triple",t)}e_overtime(t){this.on("overtime",t)}e_over(t){this.on("over",t)}setGhost(t){let e=t?t.card:"";if(e!==this.ghostKey){for(let o of this.ghosts)this.give(o.card,o.o);if(this.ghosts=[],this.ghostKey=e,this.drops=null,t){let o=Xi[t.card],l=o.type==="troop"?o.form:t.card==="trap"||t.card==="shark"||t.card==="boulder"||o.type==="building"?[[0,0]]:[];for(let[c,h]of l){let u=this.take(t.card,!0);u&&(u.un.uGhost.value=.85,u.u.mesh.castShadow=!1,u.act.look=0,t.card==="snapper"&&(u.act.hill=1,u.act.shellK=1),this.ghosts.push({card:t.card,o:u,fx:c,fy:h}))}}}if(!t){this.tiles.hide(),this.rng=null;return}let i=Xi[t.card],n=this.X(t.x),s=this.Z(t.y),a=i.type==="spell"?i.radius:i.range+i.r;this.S&&this.tiles.show(this.S,this.me,t),this.rng=t.card==="boulder"||t.card==="shark"||i.type!=="spell"&&a<2?null:{x:n,z:s,r:a,c:t.ok?"#8fd0ff":"#ff6a50"},jo.set(t.ok?"#8fd0ff":"#ff6a50"),this.ground.u.uZC.value.set(jo.r,jo.g,jo.b),this.gat={x:n,z:s,ok:t.ok,card:t.card}}ghostFrame(t){let e=this.gat;if(!this.ghosts.length||!e)return;let i=Math.min(1,t*26);for(let n of this.ghosts){let s=n.o.u.mesh,a=e.x+n.fx,o=e.z-n.fy;n.x=n.x===void 0?a:ve(n.x,a,i),n.z=n.z===void 0?o:ve(n.z,o,i),n.o.act.update(t,0,0);let l=s.userData.tilt;s.quaternion.setFromEuler(Wi.set(l[0],se+l[1],l[2])).premultiply($o),s.position.set(n.x,(Pr[n.card]||0)+(e.card==="boulder"?1:e.card==="shark"?Le-.75:.02),n.z),e.card==="boulder"&&(n.o.u.root.position.y=-1),n.o.un.uTeam.value.set(e.ok?Ls:Yo)}}dispose(){this.crowd.dispose(),this.ground.dispose(),this.scene.environment?.dispose()}};function Fc(r,t,e){r.props.push({t:0,f:i=>i.t<t,end:e})}var Gc=Math.PI*2,un=(r,t,e)=>new U(r,t,e),Ds=null;function xd(){if(Ds)return Ds;let r=[[0,.115],[.8,.115],[.845,.155],[.945,.155],[1,.105],[1,-.105],[.945,-.155],[.845,-.155],[.8,-.115],[0,-.115]],t=20,e=[],i=[],n=(o,l)=>{e.push(...o),i.push(...l)};for(let o=0;o<r.length-1;o++){let[l,c]=r[o],[h,u]=r[o+1],d=Math.hypot(h-l,u-c),f=-(u-c)/d,g=(h-l)/d;for(let _=0;_<t;_++){let x=_/t*Gc,p=(_+1)/t*Gc,y=(S,T,v)=>[Math.sin(v)*S,T,Math.cos(v)*S],w=S=>[Math.sin(S)*f,g,Math.cos(S)*f];n(y(l,c,x),w(x)),n(y(h,u,x),w(x)),n(y(h,u,p),w(p)),l&&(n(y(l,c,x),w(x)),n(y(h,u,p),w(p)),n(y(l,c,p),w(p)))}}let s=[[-.44,.36],[.44,.36],[.54,-.26],[.25,.04],[0,-.44],[-.25,.04],[-.54,-.26]],a=[[0,1,3],[1,2,3],[0,3,5],[3,4,5],[0,5,6]];for(let o of[1,-1]){let l=.112*o,c=.165*o;for(let h of a){let u=o>0?h:[h[0],h[2],h[1]];for(let d of u)n([s[d][0],c,s[d][1]],[0,o,0])}for(let h=0;h<7;h++){let u=s[h],d=s[(h+1)%7],f=d[0]-u[0],g=d[1]-u[1],_=Math.hypot(f,g),x=[-g/_,0,f/_].map(y=>y),p=[[u[0],l,u[1]],[d[0],l,d[1]],[d[0],c,d[1]],[u[0],c,u[1]]];for(let y of[0,1,2,0,2,3])n(p[y],x)}}return Ds=new Ce,Ds.setAttribute("position",new be(e,3)),Ds.setAttribute("normal",new be(i,3)),Ds}var zc=new Wt,Ns=new Ee,kc=un(0,1,0),Us=un(1,1,1),Hc=un(0,0,0),Qo=class{constructor(t=0){let e=7919+t*104729,i=()=>(e=e*16807%2147483647)/2147483647,n=()=>i()+i()+i()-1.5,s=78,a=[9,13,18,26][t];this.r=i,this.mat=new on({color:"#fff",metalness:1,roughness:.3,side:qe});let o=(h,u)=>h.setColorAt(u,new It().setHSL(.098+i()*.014,.9,.47+i()*.11)),l=this.heap=new yn(xd(),this.mat,s),c=this.fly=new yn(xd(),this.mat,a);l.castShadow=l.receiveShadow=c.castShadow=c.receiveShadow=!0,l.frustumCulled=c.frustumCulled=!1,c.visible=!1;for(let h=0;h<s;h++){let u=(h*.618%1*2-1)*.6+n()*.03,d=((h+.5)/s*2-1)*.34+n()*.03,f=.475+.085*(1-(u/.7)**2)*(1-(d/.42)**2)+.03*Math.sin(u*9+t)*Math.cos(d*11)+i()*.035;Ns.setFromUnitVectors(kc,un(n()*.75,1,n()*.75+.16).normalize()),Ns.multiply(new Ee().setFromAxisAngle(kc,i()*Gc)),Us.setScalar(.074+i()*.018),l.setMatrixAt(h,zc.compose(Hc.set(u,f,d),Ns,Us)),o(l,h)}this.c=[];for(let h=0;h<a;h++)o(c,h),this.c.push(null)}burst(t){this.fly.visible=!0;let e=this.r,i=Math.cos(t),n=Math.sin(t);for(let s=0;s<this.c.length;s++){let a=(e()-.5)*.9,o=(e()-.4)*.3,l=(e()-.5)*2.5,c=.7+e()*1.2;this.c[s]={p:un(a*i+o*n,.62+e()*.08,-a*n+o*i),v:un(Math.sin(l)*c,2.7+e()*2.1,Math.cos(l)*c*.9+.25),q:new Ee().setFromAxisAngle(un(e(),e(),e()).normalize(),e()*6),w:un(e()-.5,e()-.5,e()-.5).multiplyScalar(26),s:.078+e()*.014,on:0,wait:e()*.16}}}step(t,e){if(this.fly.visible){t=Math.min(t,.034);for(let i=0;i<this.c.length;i++){let n=this.c[i];if(n){if(n.wait>0){n.wait-=t,Us.setScalar(1e-4),this.fly.setMatrixAt(i,zc.compose(n.p,n.q,Us));continue}if(n.on<2){n.v.y-=11*t,n.p.addScaledVector(n.v,t);let s=n.w.length();s>.01&&n.q.premultiply(Ns.setFromAxisAngle(Hc.copy(n.w).divideScalar(s),s*t));let a=Hc.copy(kc).applyQuaternion(n.q),o=n.s*(.155*Math.abs(a.y)+Math.sqrt(Math.max(0,1-a.y*a.y)));if(n.p.y<o&&n.v.y<0&&(n.p.y=o,n.v.y<-.8?(e?.(Math.min(1,-n.v.y/4)),n.v.y*=-.34,n.v.x*=.62,n.v.z*=.62,n.w.multiplyScalar(.55),n.w.x+=(this.r()-.5)*7,n.w.z+=(this.r()-.5)*7):(n.v.y=0,n.on=1)),n.on===1){n.v.x*=Math.exp(-7*t),n.v.z*=Math.exp(-7*t),n.w.multiplyScalar(Math.exp(-9*t));let l=Math.sign(a.y)||1;Ns.setFromUnitVectors(a.clone(),un(0,l,0)),n.q.premultiply(new Ee().slerp(Ns,Math.min(1,t*11))),Math.abs(a.y)>.9995&&n.v.lengthSq()<1e-4&&(n.on=2)}}Us.setScalar(n.s),this.fly.setMatrixAt(i,zc.compose(n.p,n.q,Us))}}this.fly.instanceMatrix.needsUpdate=!0}}dispose(){this.heap.dispose(),this.fly.dispose(),this.mat.dispose()}};var Vc=Math.PI;var Ix=new $e(0,0,0,"YXZ"),_d={rootwater:{sun:[-.62,.72,.42],c:"#ffdcaa",k:3.5,env:[[.42,.56,.62],[.74,.8,.66],[.2,.24,.12]],e:1.05,rim:[.4,.42,.34],air:[-.1,.12,.55,0]},larchfall:{sun:[-.55,.52,.52],c:"#ffc27a",k:3.3,env:[[.52,.56,.72],[.98,.78,.56],[.26,.18,.11]],e:.75,rim:[.5,.36,.22],air:[.42,.3,.95,1]},lanternrow:{sun:[-.42,.7,.55],c:"#ffcf98",k:2.3,env:[[.1,.15,.3],[.4,.34,.36],[.2,.14,.1]],e:1.1,rim:[.34,.46,.76],air:[.75,.16,.9,0]},gold:{sun:[-.45,.8,.6],c:"#ffe2b0",k:3.4,env:[[.62,.6,.62],[.86,.72,.52],[.22,.15,.09]],e:.95,rim:[.5,.42,.28]}},Wc=class{constructor(t,e){this.r=t,this.kit=e,this.scene=new kn,this.cam=new Oe(24,1,.5,60),this.envs={},this.t=0,this.yaw=0,this.yawTo=0,this.spin=0,this.w=this.h=1,this.parts=[];let i=this.lamp=new pr("#ffb14a",0,4.5,1.5);i.position.set(0,.86,.1),this.scene.add(i);let n=this.sun=new Hn("#fff",3);n.castShadow=!0,n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:1,far:26}),n.shadow.bias=-.0015,n.shadow.normalBias=.02,n.shadow.radius=3,this.scene.add(n,n.target);let s=new an(14,14);s.rotateX(-Vc/2),this.floor=new fe(s,new cr({opacity:.5,color:"#0a0805"})),this.floor.receiveShadow=!0,this.floor.renderOrder=1,this.scene.add(this.floor);let a=64,o=new Uint8Array(a*a*4);for(let h=0;h<a;h++)for(let u=0;u<a;u++){let d=Math.max(0,1-Math.hypot(u-31.5,h-31.5)/31.5);o[(h*a+u)*4+3]=255*d*d*(3-2*d)*.72}let l=new we(o,a,a);l.needsUpdate=!0,l.magFilter=oe;let c=new an(1,1);c.rotateX(-Vc/2),this.blob=new fe(c,new vn({map:l,color:"#0a0805",transparent:!0,depthWrite:!1,toneMapped:!1})),this.blob.position.y=.004,this.blob.renderOrder=2,this.scene.add(this.blob),this.back=new fe(new an(2,2),new Be({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},k:{value:new zt(1,1,0,0)},dim:{value:1},vig:{value:.3},time:ti.uTime,air:{value:new zt},asp:{value:.5}},vertexShader:"varying vec2 u; void main(){u=uv; gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`uniform sampler2D t; uniform vec4 k; uniform float dim,vig,time,asp; uniform vec4 air; varying vec2 u;
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
vec4 bits(float n,float sp,float seed){ vec2 p=vec2(u.x*asp,u.y)*n; p.y+=air.x*time*sp; p.x+=seed*7.3+air.y*time*sp+sin(time*.35+p.y*.6+seed)*.35; vec2 g=floor(p),f=fract(p)-.5; float r=h(g+seed),r2=h(g.yx+seed*3.1); if(r>.42) return vec4(0.); f-=vec2(r2-.5,fract(r*17.)-.5)*.62; float a=time*(1.+r2*2.)*air.w+r2*6.3; f=mat2(cos(a),-sin(a),sin(a),cos(a))*f; f.y/=mix(1.,.30+.55*abs(sin(a*1.3+r)),step(.01,air.w)); float s=.045+.05*r2, d; if(air.w>.0){ s*=1.5; float q=max(length(f-vec2(0.,s*.62)),length(f+vec2(0.,s*.62))); d=smoothstep(s,s*.9,q); r2=clamp(r2+(f.y>0.?.18:-.12),0.,1.); } else d=smoothstep(s,s*.2,length(f)); return vec4(vec3(r2),d); }
void main(){ vec3 c=texture2D(t,(u-.5)*k.xy+.5+k.zw).rgb; if(air.z>.0){ for(int i=0;i<3;i++){ float z=float(i); vec4 b=bits(15.-z*4.5,.8+z*.5,z+1.); vec3 q=air.w>0.?mix(vec3(.62,.27,.09),vec3(.90,.60,.18),b.r):(air.x>.5?vec3(.90,.94,1.):vec3(1.,.95,.72)); float tw=air.x>.5||air.w>0.?1.:.35+.65*abs(sin(time*.9+b.r*20.)); c=mix(c,q,b.a*air.z*tw*(air.w>0.?1.:.75)); } } vec2 q=u-.5; c*=dim*(1.-vig*dot(q,q)*2.6); gl_FragColor=vec4(c,1.); }`})),this.back.frustumCulled=!1,this.back.renderOrder=-10,this.back.visible=!1,this.scene.add(this.back),this.scene.background=new It("#0c0a08"),this.mood("rootwater")}mood(t){let e=_d[t]||_d.rootwater;this.scene.environment=this.envs[t]||(this.envs[t]=this.kit.env(this.r,e.env,e.sun)),this.scene.environmentIntensity=e.e,this.back.material.uniforms.air.value.set(...e.air||[0,0,0,0]),this.sun.color.set(e.c),this.sun.intensity=e.k,this.sun.position.set(...e.sun).normalize().multiplyScalar(12),this.rim=e.rim,this.rimDir=[-e.sun[0],.7,-.7]}backdrop(t,{soft:e=0,dim:i=1,vig:n=.3,zoom:s=1,at:a=0}={}){this.zoom=s,this.at=a;let o=this.back.material.uniforms;if(!t||!(t.naturalWidth||t.width)){this.back.visible=!1;return}let l=t.naturalWidth||t.width,c=t.naturalHeight||t.height,h=document.createElement("canvas"),u=e?e/l:Math.min(1,1400/c);h.width=Math.round(l*u),h.height=Math.round(c*u);let d=h.getContext("2d");if(d.imageSmoothingQuality="high",e){let g=document.createElement("canvas");g.width=h.width*4,g.height=h.height*4;let _=g.getContext("2d");_.imageSmoothingQuality="high",_.drawImage(t,0,0,g.width,g.height),d.drawImage(g,0,0,h.width,h.height)}else d.drawImage(t,0,0,h.width,h.height);o.t.value?.dispose();let f=new rr(h);f.generateMipmaps=!1,f.minFilter=f.magFilter=oe,f.colorSpace=ci,o.t.value=f,o.dim.value=i,o.vig.value=n,this.ba=l/c,this.back.visible=!0,this.fit()}fit(){let t=this.w/this.h,e=this.back.material.uniforms,i=e.k.value,n=(this.zoom||1)*1.05;if(!this.ba)return;e.asp.value=t;let s=t>this.ba?1:t/this.ba,a=t>this.ba?this.ba/t:1;i.set(s/n,a/n,0,0),this.sway=Math.min(.03,(1-i.x)/2),i.w=Math.max(-(1-i.y)/2,Math.min((1-i.y)/2,this.at||0))}size(t,e,i){this.w=t,this.h=e,this.r.setPixelRatio(i),this.r.setSize(t,e,!1),this.fit(),this.place()}drop(){this.lamp.intensity=0,this.o&&(this.scene.remove(this.o.u.mesh),this.o.coins&&(this.scene.remove(this.o.coins.fly),this.o.coins.dispose()),this.o.mat.dispose(),this.o=null)}async show(t,{tall:e=.5,feet:i=.24,turn:n=-.42,wide:s=.86,chest:a=!1}={}){let o=this.want={},l=await this.kit.unit(t);if(this.want!==o)return null;this.drop();let c=Cr(l.tex),h=sd(l.model,c);c.userData.u.uTeam.value.set(Ls);let u=a?null:new Is(t,h);this.o={card:t,u:h,mat:c,act:u,chest:a,open:0,openV:0,openTo:0,y:0},u&&(u.build=1,u.hill=0,u.update(.016),(t==="net"||t==="storm")&&(u.kind="still"));let d=l.model.size,f=l.model.lo,g=a?1:Ir[t]||1;if(this.boxY=a?1.75:(d[1]+Math.max(0,f[1]))*g,(t==="swifts"||t==="parrot")&&(this.boxY*=1.25),this.boxX=Math.max(d[0],d[2]*(d[2]>d[1]*1.4?.66:.9))*g,this.o.fly=t==="swifts"?.75:t==="parrot"?.6:0,this.o.y0=t==="shark"?.35:0,this.look={tall:e,feet:i,wide:s},this.home=n,this.yaw=n-.9,this.yawTo=n,this.scene.add(h.mesh),a){let _=this.o.coins=new Qo({chest_oak:0,chest_bronze:1,chest_gold:2,chest_crown:3}[t]||0);h.mesh.add(_.heap),this.scene.add(_.fly)}return this.place(),this.o}place(){if(!this.o)return;let{tall:t,feet:e,wide:i}=this.look,n=this.w/this.h,s=Math.tan(this.cam.fov*Vc/360),a=Math.max((this.boxY+this.o.fly*1.2)/t,this.boxX/(i*n)),o=a/2/s,l=.16,c=a*(.5-e);this.cam.aspect=n,this.cam.position.set(0,c+Math.sin(l)*o,Math.cos(l)*o),this.cam.lookAt(0,c,0),this.cam.far=o+30,this.cam.near=Math.max(.1,o-12),this.cam.updateProjectionMatrix();let h=this.boxX*1.15+.35;this.blob.scale.set(h,1,h*.9);let u=Math.max(2.2,this.boxY*.9,this.boxX*1.1),d=this.sun.shadow.camera;Object.assign(d,{left:-u,right:u,top:u*1.3,bottom:-u}),d.updateProjectionMatrix(),this.sun.target.position.set(0,this.boxY*.4,0)}poke(){let t=this.o,e=t?.act;e&&(e.atk>.7&&e.swing(.34),this.pokes=(this.pokes||0)+1,this.pokes%3===0&&e.do({kennel:"whistle",parrot:"echo",trapper:"lay",tortoise:"ink",sergeant:"order"}[t.card]||"none",.8))}drag(t){this.yawTo+=t*.012,this.held=.8}openLid(){let t=this.o;t&&(t.openTo=1.75,t.openV=6,t.coins?.burst(this.yaw))}shakeLid(t=1){this.o&&(this.o.sh=t)}frame(t){this.t+=t,ti.uTime.value=this.t,ti.uRim.value.setRGB(...this.rim),ti.uRimDir.value.set(...this.rimDir),ti.uWet.value=0;let e=this.o;if(this.held>0?this.held-=t:e?.chest||(this.yawTo+=(this.home+Math.sin(this.t*.45)*.22-this.yawTo)*Math.min(1,t*1.6)),this.yaw+=(this.yawTo-this.yaw)*Math.min(1,t*5),this.back.visible&&this.ba&&(this.back.material.uniforms.k.value.z=this.sway*Math.sin((this.yaw-(this.home||0))*.9)),e){let i=e.u.mesh;if(e.act){e.act.update(t,0,0);let n=i.userData.tilt||[0,0,0];i.quaternion.setFromEuler(Ix.set(n[0],this.yaw+n[1],n[2])),i.position.y=e.y0+(e.fly?e.fly+Math.sin(this.t*1.7)*.07:0);let s=e.mat.userData.u;s.uSun.value=1,s.uGlow.value=e.card==="furnace"?1.5+.3*Math.sin(this.t*11):1}else{e.openV+=((e.openTo-e.open)*90-e.openV*7)*t,e.open=Math.max(0,e.open+e.openV*t),e.u.by.lid&&(e.u.by.lid.rotation.x=-e.open),e.sh=Math.max(0,(e.sh||0)-t*1.9);let n=e.sh*e.sh,s=Math.max(0,Math.sin(this.t*17))*n*.1;i.rotation.set(0,this.yaw,Math.sin(this.t*34)*.035*n),i.position.y=s+(e.fall!==void 0?e.fall:0),e.fall!==void 0&&(e.fv=(e.fv||0)-26*t,e.fall+=e.fv*t,e.fall<=0&&(e.fv<-2.4?(e.fv*=-.22,e.fall=.001,e.sh=.55,this.onland?.()):e.fall=void 0)),e.mat.userData.u.uGlow.value=.35+Math.min(1.6,e.open*1.4),this.lamp.intensity=Math.min(1,e.open)*(1.7+.18*Math.sin(this.t*7)+.1*Math.sin(this.t*17)),e.coins?.step(t,this.onping)}this.blob.material.opacity=Math.max(.25,1-i.position.y*.35)}this.r.toneMapping=Xn,this.r.render(this.scene,this.cam)}};function G1(r,t){let e={canvas:r,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"},i=r.getContext("webgl2",{antialias:!0,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"});if(!i)return null;let n=new Bo({...e,context:i});return n.shadowMap.enabled=!0,n.shadowMap.type=Gn,n.toneMapping=Xn,n.debug.checkShaderErrors=!0,n.debug.onShaderError=(s,a,o,l)=>t?.([s.getProgramInfoLog(a),s.getShaderInfoLog(o),s.getShaderInfoLog(l)].filter(Boolean).join(" | ").slice(0,600)),n}export{Bc as BattleView,Lc as Kit,Wc as Stage,G1 as makeRenderer};
