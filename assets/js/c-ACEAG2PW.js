import{a as Wn,b as Lr,c as An,d as Ii,e as ln,f as Wi,g as cn,h as Ie,i as Dr,j as Ko}from"./c-LVWUAVQX.js";import{a as Vn,m as Yc,p as Zc,q as Nr,r as $o}from"./c-Z5HYY5E7.js";var Rh=0,Dl=1,Ch=2;var Fn=1,Ih=2,_s=3,Bi=0,Ke=1,Xe=2,On=0,vs=1,Nl=2,Ul=3,Fl=4,za=5;var Bn=100,Ph=101,Lh=102,Dh=103,Nh=104,ka=200,dr=201,Uh=202,Fh=203,Ol=204,fr=205,Oh=206,Bh=207,zh=208,kh=209,Hh=210,Gh=211,Vh=212,Wh=213,Xh=214,ha=0,as=1,ua=2,os=3,da=4,fa=5,pa=6,ma=7,Bl=0,qh=1,Yh=2,zi=0,zl=1,kl=2,Hl=3,Gl=4,Vl=5,Wl=6,zn=7,wl="attached",Zh="detached",Xl=300,sn=301,vn=302,kn=303,pr=304,ls=1e3,Di=1001,ga=1002,me=1003,Ha=1004;var ql=1005;var se=1006,Jh=1007;var oi=1008;var Qe=1009,Yl=1010,Zl=1011,ys=1012,Ga=1013,Ei=1014,je=1015,li=1016,Va=1017,Wa=1018,Hn=1020,Jl=35902,Kl=35899,$l=1021,Ql=1022,Me=1023,Ui=1026,ki=1027,Xa=1028,qa=1029,Ai=1030,Ya=1031;var Za=1033,mr=33776,gr=33777,xr=33778,_r=33779,Ja=35840,Ka=35841,$a=35842,Qa=35843,ja=36196,to=37492,eo=37496,io=37488,no=37489,vr=37490,so=37491,ro=37808,ao=37809,oo=37810,lo=37811,co=37812,ho=37813,uo=37814,fo=37815,po=37816,mo=37817,go=37818,xo=37819,_o=37820,vo=37821,yo=36492,Mo=36494,So=36495,bo=36283,wo=36284,yr=36285,To=36286;var Hs=2300,xa=2301,la=2302,Tl=2303,El=2400,Al=2401,Rl=2402;var Kh=3200;var Eo=0,$h=1,ci="",Ne="srgb",Gs="srgb-linear",Vs="linear",te="srgb";var ca=7680;var Qh=519,jh=512,tu=513,eu=514,jl=515,iu=516,nu=517,tc=518,ec=519,su=35044,Ao=35048;var ic="300 es",gi=2e3,cs=2001;function ld(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var cd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(cd.Float16Array=Float16Array);function hd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ws(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ru(){let s=Ws("canvas");return s.style.display="block",s}var Jc={},hs=null;function nc(...s){let t="THREE."+s.shift();hs?hs("log",t,...s):console.log(t,...s)}function au(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Rt(...s){s=au(s);let t="THREE."+s.shift();if(hs)hs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Nt(...s){s=au(s);let t="THREE."+s.shift();if(hs)hs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Ni(...s){let t=s.join(" ");t in Jc||(Jc[t]=!0,Rt(...s))}function ou(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var lu={[ha]:ha,[ua]:pa,[da]:da,[os]:fa,[as]:as,[pa]:ua,[ma]:ma,[fa]:os},Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qo=Math.PI/180,_a=180/Math.PI;function Ms(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ve[s&255]+Ve[s>>8&255]+Ve[s>>16&255]+Ve[s>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]).toLowerCase()}function Yt(s,t,e){return Math.max(t,Math.min(e,s))}function ud(s,t){return(s%t+t)%t}function jo(s,t,e){return(1-e)*s+e*t}function Ro(s){return Math.pow(2,Math.floor(Math.log2(s)))}function sc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function fd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var cc=class cc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Yt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cc.prototype.isVector2=!0;var Bt=cc,ye=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==g){let x=l*d+c*f+h*g+u*_;x<0&&(d=-d,f=-f,g=-g,_=-_,x=-x);let m=1-o;if(x<.9995){let y=Math.acos(x),w=Math.sin(y);m=Math.sin(m*y)/w,o=Math.sin(o*y)/w,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hc=class hc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return tl.copy(this).projectOnVector(t),this.sub(tl)}reflect(t){return this.sub(tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Yt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hc.prototype.isVector3=!0;var U=hc,tl=new U,Kc=new ye,uc=class uc{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=n[0],x=n[3],m=n[6],y=n[1],w=n[4],b=n[7],A=n[2],S=n[5],p=n[8];return r[0]=a*_+o*y+l*A,r[3]=a*x+o*w+l*S,r[6]=a*m+o*b+l*p,r[1]=c*_+h*y+u*A,r[4]=c*x+h*w+u*S,r[7]=c*m+h*b+u*p,r[2]=d*_+f*y+g*A,r[5]=d*x+f*w+g*S,r[8]=d*m+f*b+g*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(n*c-h*i)*_,t[2]=(o*i-n*a)*_,t[3]=d*_,t[4]=(h*e-n*l)*_,t[5]=(n*r-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(el.makeScale(t,e)),this}rotate(t){return Ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(el.makeRotation(-t)),this}translate(t,e){return Ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(el.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};uc.prototype.isMatrix3=!0;var Ft=uc,el=new Ft,$c=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pd(){let s={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===te&&(n.r=$i(n.r),n.g=$i(n.g),n.b=$i(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===te&&(n.r=rs(n.r),n.g=rs(n.g),n.b=rs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ci?Vs:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Gs]:{primaries:t,whitePoint:i,transfer:Vs,toXYZ:$c,fromXYZ:Qc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:i,transfer:te,toXYZ:$c,fromXYZ:Qc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),s}var Kt=pd();function $i(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function rs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Xn,va=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Xn===void 0&&(Xn=Ws("canvas")),Xn.width=t.width,Xn.height=t.height;let n=Xn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Xn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ws("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=$i(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($i(e[i]/255)*255):e[i]=$i(e[i]);return{data:e,width:t.width,height:t.height}}else return Rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},md=0,us=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(il(n[a].image)):r.push(il(n[a]))}else r=il(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function il(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?va.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Rt("Texture: Unable to serialize Texture."),{})}var gd=0,nl=new U,Ze=class s extends Fi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Di,n=Di,r=se,a=oi,o=Me,l=Qe,c=s.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Ms(),this.name="",this.source=new us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nl).x}get height(){return this.source.getSize(nl).y}get depth(){return this.source.getSize(nl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Rt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Rt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ls:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ls:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Xl;Ze.DEFAULT_ANISOTROPY=1;var dc=class dc{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Yt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],x=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+x)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(f+1)/2,A=(m+1)/2,S=(h+d)/4,p=(u+_)/4,T=(g+x)/4;return w>b&&w>A?w<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(w),n=S/i,r=p/i):b>A?b<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(b),i=S/n,r=T/n):A<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(A),i=p/r,n=T/r),this.set(i,n,r,e),this}let y=Math.sqrt((x-g)*(x-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(x-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dc.prototype.isVector4=!0;var kt=dc,ya=class extends Fi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:se,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new kt(0,0,t,e),this.scissorTest=!1,this.viewport=new kt(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Ze({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:se,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new us(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends ya{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Xs=class extends Ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=me,this.minFilter=me,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ma=class extends Ze{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=me,this.minFilter=me,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ba=class Ba{constructor(t,e,i,n,r,a,o,l,c,h,u,d,f,g,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,f,g,_,x)}set(t,e,i,n,r,a,o,l,c,h,u,d,f,g,_,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ba().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/qn.setFromMatrixColumn(t,0).length(),r=1/qn.setFromMatrixColumn(t,1).length(),a=1/qn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xd,t,_d)}lookAt(t,e,i){let n=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),hn.crossVectors(i,ni),hn.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),hn.crossVectors(i,ni)),hn.normalize(),Ur.crossVectors(ni,hn),n[0]=hn.x,n[4]=Ur.x,n[8]=ni.x,n[1]=hn.y,n[5]=Ur.y,n[9]=ni.y,n[2]=hn.z,n[6]=Ur.z,n[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],x=i[10],m=i[14],y=i[3],w=i[7],b=i[11],A=i[15],S=n[0],p=n[4],T=n[8],I=n[12],R=n[1],N=n[5],H=n[9],D=n[13],G=n[2],W=n[6],$=n[10],B=n[14],j=n[3],X=n[7],tt=n[11],_t=n[15];return r[0]=a*S+o*R+l*G+c*j,r[4]=a*p+o*N+l*W+c*X,r[8]=a*T+o*H+l*$+c*tt,r[12]=a*I+o*D+l*B+c*_t,r[1]=h*S+u*R+d*G+f*j,r[5]=h*p+u*N+d*W+f*X,r[9]=h*T+u*H+d*$+f*tt,r[13]=h*I+u*D+d*B+f*_t,r[2]=g*S+_*R+x*G+m*j,r[6]=g*p+_*N+x*W+m*X,r[10]=g*T+_*H+x*$+m*tt,r[14]=g*I+_*D+x*B+m*_t,r[3]=y*S+w*R+b*G+A*j,r[7]=y*p+w*N+b*W+A*X,r[11]=y*T+w*H+b*$+A*tt,r[15]=y*I+w*D+b*B+A*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],x=t[11],m=t[15],y=l*f-c*d,w=o*f-c*u,b=o*d-l*u,A=a*f-c*h,S=a*d-l*h,p=a*u-o*h;return e*(_*y-x*w+m*b)-i*(g*y-x*A+m*S)+n*(g*w-_*A+m*p)-r*(g*b-_*S+x*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],x=t[14],m=t[15],y=e*o-i*a,w=e*l-n*a,b=e*c-r*a,A=i*l-n*o,S=i*c-r*o,p=n*c-r*l,T=h*_-u*g,I=h*x-d*g,R=h*m-f*g,N=u*x-d*_,H=u*m-f*_,D=d*m-f*x,G=y*D-w*H+b*N+A*R-S*I+p*T;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/G;return t[0]=(o*D-l*H+c*N)*W,t[1]=(n*H-i*D-r*N)*W,t[2]=(_*p-x*S+m*A)*W,t[3]=(d*S-u*p-f*A)*W,t[4]=(l*R-a*D-c*I)*W,t[5]=(e*D-n*R+r*I)*W,t[6]=(x*b-g*p-m*w)*W,t[7]=(h*p-d*b+f*w)*W,t[8]=(a*H-o*R+c*T)*W,t[9]=(i*R-e*H-r*T)*W,t[10]=(g*S-_*b+m*y)*W,t[11]=(u*b-h*S-f*y)*W,t[12]=(o*I-a*N-l*T)*W,t[13]=(e*N-i*I+n*T)*W,t[14]=(_*w-g*A-x*y)*W,t[15]=(h*A-u*w+d*y)*W,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,_=a*h,x=a*u,m=o*u,y=l*c,w=l*h,b=l*u,A=i.x,S=i.y,p=i.z;return n[0]=(1-(_+m))*A,n[1]=(f+b)*A,n[2]=(g-w)*A,n[3]=0,n[4]=(f-b)*S,n[5]=(1-(d+m))*S,n[6]=(x+y)*S,n[7]=0,n[8]=(g+w)*p,n[9]=(x-y)*p,n[10]=(1-(d+_))*p,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=qn.set(n[0],n[1],n[2]).length(),o=qn.set(n[4],n[5],n[6]).length(),l=qn.set(n[8],n[9],n[10]).length();r<0&&(a=-a),yi.copy(this);let c=1/a,h=1/o,u=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,e.setFromRotationMatrix(yi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=gi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===gi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===cs)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=gi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===gi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===cs)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ba.prototype.isMatrix4=!0;var Gt=Ba,qn=new U,yi=new Gt,xd=new U(0,0,0),_d=new U(1,1,1),hn=new U,Ur=new U,ni=new U,jc=new Gt,th=new ye,Je=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return th.setFromEuler(this),this.setFromQuaternion(th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Je.DEFAULT_ORDER="XYZ";var qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vd=0,eh=new U,Yn=new ye,Xi=new Gt,Fr=new U,Ds=new U,yd=new U,Md=new ye,ih=new U(1,0,0),nh=new U(0,1,0),sh=new U(0,0,1),rh={type:"added"},Sd={type:"removed"},Zn={type:"childadded",child:null},sl={type:"childremoved",child:null},rl=!0,al=!0,$e=class s extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new Je,i=new ye,n=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Ft}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=rl,this.matrixWorldAutoUpdate=al,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yn.setFromAxisAngle(t,e),this.quaternion.multiply(Yn),this}rotateOnWorldAxis(t,e){return Yn.setFromAxisAngle(t,e),this.quaternion.premultiply(Yn),this}rotateX(t){return this.rotateOnAxis(ih,t)}rotateY(t){return this.rotateOnAxis(nh,t)}rotateZ(t){return this.rotateOnAxis(sh,t)}translateOnAxis(t,e){return eh.copy(t).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ih,t)}translateY(t){return this.translateOnAxis(nh,t)}translateZ(t){return this.translateOnAxis(sh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Fr.copy(t):Fr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Ds,Fr,this.up):Xi.lookAt(Fr,Ds,this.up),this.quaternion.setFromRotationMatrix(Xi),n&&(Xi.extractRotation(n.matrixWorld),Yn.setFromRotationMatrix(Xi),this.quaternion.premultiply(Yn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rh),Zn.child=t,this.dispatchEvent(Zn),Zn.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sd),sl.child=t,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rh),Zn.child=t,this.dispatchEvent(Zn),Zn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,yd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,Md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),al}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),al=t}};$e.DEFAULT_UP=new U(0,1,0);var Dn=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},bd={type:"move"},ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,i),m=this._getHandJoint(c,_);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bd)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Dn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Rn={h:0,s:0,l:0};function ol(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var It=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Kt.workingColorSpace){if(t=ud(t,1),e=Yt(e,0,1),i=Yt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ol(a,r,t+1/3),this.g=ol(a,r,t),this.b=ol(a,r,t-1/3)}return Kt.colorSpaceToWorking(this,n),this}setStyle(t,e=Ne){function i(r){r!==void 0&&parseFloat(r)<1&&Rt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Rt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Rt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let i=cu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Rt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return Kt.workingToColorSpace(We.copy(this),t),Math.round(Yt(We.r*255,0,255))*65536+Math.round(Yt(We.g*255,0,255))*256+Math.round(Yt(We.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(We.copy(this),e);let i=We.r,n=We.g,r=We.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Ne){Kt.workingToColorSpace(We.copy(this),t);let e=We.r,i=We.g,n=We.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(Rn),Mi.s===0&&(Mi.h=Rn.h),Rn.s===0&&(Rn.h=Mi.h);let i=jo(Mi.h,Rn.h,e),n=jo(Mi.s,Rn.s,e),r=jo(Mi.l,Rn.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new It;It.NAMES=cu;var Nn=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Si=new U,qi=new U,ll=new U,Yi=new U,Jn=new U,Kn=new U,ah=new U,cl=new U,hl=new U,ul=new U,dl=new kt,fl=new kt,pl=new kt,Ys=class s{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Si.subVectors(t,e),n.cross(Si);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Si.subVectors(n,e),qi.subVectors(i,e),ll.subVectors(t,e);let a=Si.dot(Si),o=Si.dot(qi),l=Si.dot(ll),c=qi.dot(qi),h=qi.dot(ll),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(a,Yi.y),l.addScaledVector(o,Yi.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return dl.setScalar(0),fl.setScalar(0),pl.setScalar(0),dl.fromBufferAttribute(t,e),fl.fromBufferAttribute(t,i),pl.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(dl,r.x),a.addScaledVector(fl,r.y),a.addScaledVector(pl,r.z),a}static isFrontFacing(t,e,i,n){return Si.subVectors(i,e),qi.subVectors(t,e),Si.cross(qi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),Si.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Jn.subVectors(n,i),Kn.subVectors(r,i),cl.subVectors(t,i);let l=Jn.dot(cl),c=Kn.dot(cl);if(l<=0&&c<=0)return e.copy(i);hl.subVectors(t,n);let h=Jn.dot(hl),u=Kn.dot(hl);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Jn,a);ul.subVectors(t,r);let f=Jn.dot(ul),g=Kn.dot(ul);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Kn,o);let x=h*g-f*u;if(x<=0&&u-h>=0&&f-g>=0)return ah.subVectors(r,n),o=(u-h)/(u-h+(f-g)),e.copy(n).addScaledVector(ah,o);let m=1/(x+_+d);return a=_*m,o=d*m,e.copy(i).addScaledVector(Jn,a).addScaledVector(Kn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,bi):bi.fromBufferAttribute(r,a),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Or.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Or.copy(i.boundingBox)),Or.applyMatrix4(t.matrixWorld),this.union(Or)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ns),Br.subVectors(this.max,Ns),$n.subVectors(t.a,Ns),Qn.subVectors(t.b,Ns),jn.subVectors(t.c,Ns),!ml(wd,$n,Qn,jn,Br)))return!1;un.subVectors(Qn,$n),dn.subVectors(jn,Qn),Cn.subVectors($n,jn);let e=[0,-un.z,un.y,0,-dn.z,dn.y,0,-Cn.z,Cn.y,un.z,0,-un.x,dn.z,0,-dn.x,Cn.z,0,-Cn.x,-un.y,un.x,0,-dn.y,dn.x,0,-Cn.y,Cn.x,0];return ml(e,$n,Qn,jn,Br)?(zr.crossVectors(un,dn),e=[zr.x,zr.y,zr.z],ml(e,$n,Qn,jn,Br)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zi=[new U,new U,new U,new U,new U,new U,new U,new U],bi=new U,Or=new Ti,$n=new U,Qn=new U,jn=new U,un=new U,dn=new U,Cn=new U,Ns=new U,Br=new U,zr=new U,In=new U,wd=[1,0,0,0,1,0,0,0,1];function ml(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){In.fromArray(s,r);let o=n.x*Math.abs(In.x)+n.y*Math.abs(In.y)+n.z*Math.abs(In.z),l=t.dot(In),c=e.dot(In),h=i.dot(In);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ee=new U,kr=new Bt,Td=0,le=class extends Fi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Td++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=su,this.updateRanges=[],this.gpuType=je,this.version=0,this._normalizationScale=t!==void 0?sc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):dd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):fd(t,this.array)}};var Zs=class extends le{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Js=class extends le{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ve=class extends le{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ed=new Ti,Us=new U,gl=new U,Oi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ed.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Us.subVectors(t,this.center);let e=Us.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Us,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Us.copy(t.center).add(gl)),this.expandByPoint(Us.copy(t.center).sub(gl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ad=0,mi=new Gt,xl=new $e,ts=new U,si=new Ti,Fs=new Ti,Pi=new U,Hr=new U,Gr=new U,Ae=class s extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ld(t)?Js:Zs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ft().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,i){return mi.makeTranslation(t,e,i),this.applyMatrix4(mi),this}scale(t,e,i){return mi.makeScale(t,e,i),this.applyMatrix4(mi),this}lookAt(t){return xl.lookAt(t),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];si.setFromBufferAttribute(r),this.morphTargetsRelative?(Hr.addVectors(this.boundingBox.min,si.min),Gr.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Hr),this.boundingBox.expandByPoint(Gr)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fs.setFromBufferAttribute(o),this.morphTargetsRelative?(Hr.addVectors(si.min,Fs.min),Gr.addVectors(si.max,Fs.max),si.expandByPoint(Hr),si.expandByPoint(Gr)):(si.expandByPoint(Fs.min),si.expandByPoint(Fs.max))}si.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Pi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Pi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pi.fromBufferAttribute(o,c),l&&(ts.fromBufferAttribute(t,c),Pi.add(ts)),n=Math.max(n,i.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new le(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new U,l[I]=new U;let h=new U,u=new U,d=new U,f=new Bt,g=new Bt,_=new Bt,x=new U,m=new U;function y(I,R,N){c[I]=c[R]=c[N]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,N),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,N),u.sub(h),d.sub(h),g.sub(f),_.sub(f);let H=1/(g.x*_.y-_.x*g.y);isFinite(H)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(H),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(H),o[I].add(x),o[R].add(x),o[N].add(x),l[I].add(m),l[R].add(m),l[N].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,R=w.length;I<R;++I){let N=w[I],H=N.start,D=N.count;for(let G=H,W=Math.min(t.count,H+D);G<W;G+=3)y(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let b=new U,A=new U,S=new U,p=new U;function T(I){S.fromBufferAttribute(n,I),p.copy(S);let R=o[I];b.copy(R),b.sub(S.multiplyScalar(S.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(p.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(p,b).normalize()),A.crossVectors(p,R);let H=A.dot(l[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,H)}for(let I=0,R=i.count;I<R;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),x=t.getX(d+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,x),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,x),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pi.fromBufferAttribute(t,e),Pi.normalize(),t.setXYZ(e,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,x=l.length;_<x;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new le(d,h,u)}if(this.index===null)return Rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var _l=new U,Rd=new U,Cd=new Ft,wi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=_l.subVectors(i,e).cross(Rd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(_l),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Cd.getNormalMatrix(t),n=this.coplanarPoint(_l).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Id=0,Qi=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=vs,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=fr,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ca,this.stencilZFail=ca,this.stencilZPass=ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Rt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Rt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new wi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Bt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ji=new U,vl=new U,Vr=new U,Wr=new U,Ks=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){vl.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),Wr.copy(this.origin).sub(vl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vr),o=Wr.dot(this.direction),l=-Wr.dot(Vr),c=Wr.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(vl).addScaledVector(Vr,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ji.subVectors(t.center,this.origin);let i=Ji.dot(this.direction),n=Ji.dot(Ji)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,x=e.z-a.z,m=i.x-a.x,y=i.y-a.y,w=i.z-a.z,b=Math.abs(l),A=Math.abs(c),S=Math.abs(h),p,T,I,R,N,H,D,G,W,$,B,j;if(b>=A&&b>=S?(I=l,H=u,W=g,j=m,l>=0?(p=c,T=h,R=d,N=f,D=_,G=x,$=y,B=w):(p=h,T=c,R=f,N=d,D=x,G=_,$=w,B=y)):A>=S?(I=c,H=d,W=_,j=y,c>=0?(p=h,T=l,R=f,N=u,D=x,G=g,$=w,B=m):(p=l,T=h,R=u,N=f,D=g,G=x,$=m,B=w)):(I=h,H=f,W=x,j=w,h>=0?(p=l,T=c,R=u,N=d,D=g,G=_,$=m,B=y):(p=c,T=l,R=d,N=u,D=_,G=g,$=y,B=m)),I===0)return null;let X=p/I,tt=T/I,_t=1/I,vt=R-X*H,qt=N-tt*H,K=D-X*W,mt=G-tt*W,Mt=$-X*j,Ct=B-tt*j,gt=Mt*mt-Ct*K,zt=vt*Ct-qt*Mt,we=K*qt-mt*vt;if(n){if(gt<0||zt<0||we<0)return null}else if((gt<0||zt<0||we<0)&&(gt>0||zt>0||we>0))return null;let Pt=gt+zt+we;if(Pt===0)return null;let ee=_t*(gt*H+zt*W+we*j);return(Pt>0?ee<0:ee>0)?null:this.at(ee/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fs=class extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},oh=new Gt,Pn=new Ks,Xr=new Oi,lh=new U,qr=new U,Yr=new U,Zr=new U,ch=new U,hh=new U,uh=new U,Jr=new Bt,Kr=new Bt,$r=new Bt,yl=new kt,Qr=new kt,dh=new U,jr=new U,ce=class extends $e{constructor(t=new Ae,e=new fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Qr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(yl.fromBufferAttribute(a[c],e),o?Qr.addScaledVector(yl,u):Qr.addScaledVector(yl.sub(i),u))}i.add(Qr)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xr.copy(i.boundingSphere),Xr.applyMatrix4(r),Pn.copy(t.ray).recast(t.near),!(Xr.containsPoint(Pn.origin)===!1&&(Pn.intersectSphere(Xr,lh)===null||Pn.origin.distanceToSquared(lh)>(t.far-t.near)**2))&&(oh.copy(r).invert(),Pn.copy(t.ray).applyMatrix4(oh),!(i.boundingBox!==null&&Pn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Pn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let x=d[g],m=a[x.materialIndex],y=Math.max(x.start,f.start),w=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let b=y,A=w;b<A;b+=3){let S=o.getX(b),p=o.getX(b+1),T=o.getX(b+2);n=ta(this,m,t,i,c,h,u,S,p,T),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=x.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let x=g,m=_;x<m;x+=3){let y=o.getX(x),w=o.getX(x+1),b=o.getX(x+2);n=ta(this,a,t,i,c,h,u,y,w,b),n&&(n.faceIndex=Math.floor(x/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let x=d[g],m=a[x.materialIndex],y=Math.max(x.start,f.start),w=Math.min(l.count,Math.min(x.start+x.count,f.start+f.count));for(let b=y,A=w;b<A;b+=3){let S=b,p=b+1,T=b+2;n=ta(this,m,t,i,c,h,u,S,p,T),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=x.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let x=g,m=_;x<m;x+=3){let y=x,w=x+1,b=x+2;n=ta(this,a,t,i,c,h,u,y,w,b),n&&(n.faceIndex=Math.floor(x/3),e.push(n))}}}};function Pd(s,t,e,i,n,r,a,o){let l;if(t.side===Ke?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Bi,o),l===null)return null;jr.copy(o),jr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(jr);return c<e.near||c>e.far?null:{distance:c,point:jr.clone(),object:s}}function ta(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,qr),s.getVertexAttribute("position",l,Yr),s.getVertexAttribute("position",c,Zr);let h=Pd(s,t,e,i,qr,Yr,Zr,dh);if(h){let u=new U;Ys.getBarycoord(dh,qr,Yr,Zr,u),n&&(s.getVertexAttribute("uv",o,Jr),s.getVertexAttribute("uv",l,Kr),s.getVertexAttribute("uv",c,$r),h.uv=new Bt().addScaledVector(Jr,u.x).addScaledVector(Kr,u.y).addScaledVector($r,u.z)),r&&(s.getVertexAttribute("uv1",o,Jr),s.getVertexAttribute("uv1",l,Kr),s.getVertexAttribute("uv1",c,$r),h.uv1=new Bt().addScaledVector(Jr,u.x).addScaledVector(Kr,u.y).addScaledVector($r,u.z)),a&&(s.getVertexAttribute("normal",o,ch),s.getVertexAttribute("normal",l,hh),s.getVertexAttribute("normal",c,uh),h.normal=new U().addScaledVector(ch,u.x).addScaledVector(hh,u.y).addScaledVector(uh,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};Ys.getNormal(qr,Yr,Zr,d.normal),h.face=d,h.barycoord=u}return h}var Os=new kt,fh=new kt,ph=new kt,mh=new kt,Bs=new kt,ea=new U,Ml=new Oi,gh=new Gt,Sl=new Ks,$s=class extends ce{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wl,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ti),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ea),this.boundingBox.expandByPoint(ea)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Oi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ea),this.boundingSphere.expandByPoint(ea)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ml.copy(this.boundingSphere),Ml.applyMatrix4(n),t.ray.intersectsSphere(Ml)!==!1&&(gh.copy(n).invert(),Sl.copy(t.ray).applyMatrix4(gh),!(this.boundingBox!==null&&Sl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Sl)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(Bs.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,Bs),i.x=Bs.x,i.y=Bs.y,i.z=Bs.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new kt,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===wl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zh?this.bindMatrixInverse.copy(this.bindMatrix).invert():Rt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;fh.fromBufferAttribute(n.attributes.skinIndex,t),ph.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(Os.copy(e),e.set(0,0,0,0)):(Os.set(e.x,e.y,e.z,1),e.set(0,0,0)),Os.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=ph.getComponent(r);if(a!==0){let o=fh.getComponent(r);mh.copy(Os).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(mh,a)}}return e.isVector4&&(e.w=Os.w),e.applyMatrix4(this.bindMatrixInverse)}},ps=class extends $e{constructor(){super(),this.isBone=!0,this.type="Bone"}},Fe=class extends Ze{constructor(t=null,e=1,i=1,n,r,a,o,l,c=me,h=me,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xh=new Gt,Ld=new Gt,Qs=class s{constructor(t=[],e=[]){this.uuid=Ms(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Rt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Gt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Ld;xh.multiplyMatrices(o,e[r]),xh.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Fe(e,t,t,Me,je);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let r=t.bones[i],a=e[r];a===void 0&&(Rt("Skeleton: No bone found with UUID:",r),a=new ps),this.bones.push(a),this.boneInverses.push(new Gt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,r=e.length;n<r;n++){let a=e[n];t.bones.push(a.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},ji=class extends le{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},es=new Gt,_h=new Gt,ia=[],vh=new Ti,Dd=new Gt,zs=new ce,ks=new Oi,pn=class extends ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ji(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Dd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,es),vh.copy(t.boundingBox).applyMatrix4(es),this.boundingBox.union(vh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,es),ks.copy(t.boundingSphere).applyMatrix4(es),this.boundingSphere.union(ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(i),t.ray.intersectsSphere(ks)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,es),_h.multiplyMatrices(i,es),zs.matrixWorld=_h,zs.raycast(t,ia);for(let a=0,o=ia.length;a<o;a++){let l=ia[a];l.instanceId=r,l.object=this,e.push(l)}ia.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fe(new Float32Array(n*this.count),n,this.count,Xa,je));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ln=new Oi,Nd=new Bt(.5,.5),na=new U,mn=class{constructor(t=new wi,e=new wi,i=new wi,n=new wi,r=new wi,a=new wi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],x=r[10],m=r[11],y=r[12],w=r[13],b=r[14],A=r[15];if(n[0].setComponents(c-a,f-h,m-g,A-y).normalize(),n[1].setComponents(c+a,f+h,m+g,A+y).normalize(),n[2].setComponents(c+o,f+u,m+_,A+w).normalize(),n[3].setComponents(c-o,f-u,m-_,A-w).normalize(),i)n[4].setComponents(l,d,x,b).normalize(),n[5].setComponents(c-l,f-d,m-x,A-b).normalize();else if(n[4].setComponents(c-l,f-d,m-x,A-b).normalize(),e===gi)n[5].setComponents(c+l,f+d,m+x,A+b).normalize();else if(e===cs)n[5].setComponents(l,d,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ln.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ln.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ln)}intersectsSprite(t){Ln.center.set(0,0,0);let e=Nd.distanceTo(t.center);return Ln.radius=.7071067811865476+e,Ln.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ln)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(na.x=n.normal.x>0?t.max.x:t.min.x,na.y=n.normal.y>0?t.max.y:t.min.y,na.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yh=new Gt,Sa=class s{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];yh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new mn),i[n].setFromProjectionMatrix(yh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new mn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var js=class extends Ze{constructor(t=[],e=sn,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},tr=class extends Ze{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var tn=class extends Ze{constructor(t,e,i=Ei,n,r,a,o=me,l=me,c,h=Ui,u=1){if(h!==Ui&&h!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new us(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},er=class extends tn{constructor(t,e=Ei,i=sn,n,r,a=me,o=me,l,c=Ui){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ir=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ms=class s extends Ae{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function g(_,x,m,y,w,b,A,S,p,T,I){let R=b/p,N=A/T,H=b/2,D=A/2,G=S/2,W=p+1,$=T+1,B=0,j=0,X=new U;for(let tt=0;tt<$;tt++){let _t=tt*N-D;for(let vt=0;vt<W;vt++){let qt=vt*R-H;X[_]=qt*y,X[x]=_t*w,X[m]=G,c.push(X.x,X.y,X.z),X[_]=0,X[x]=0,X[m]=S>0?1:-1,h.push(X.x,X.y,X.z),u.push(vt/p),u.push(1-tt/T),B+=1}}for(let tt=0;tt<T;tt++)for(let _t=0;_t<p;_t++){let vt=d+_t+W*tt,qt=d+_t+W*(tt+1),K=d+(_t+1)+W*(tt+1),mt=d+(_t+1)+W*tt;l.push(vt,qt,mt),l.push(qt,K,mt),j+=6}o.addGroup(f,j,I),f+=j,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ba=class s extends Ae{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new ve(r,3)),this.setAttribute("normal",new ve(r.slice(),3)),this.setAttribute("uv",new ve(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let w=new U,b=new U,A=new U;for(let S=0;S<e.length;S+=3)f(e[S+0],w),f(e[S+1],b),f(e[S+2],A),l(w,b,A,y)}function l(y,w,b,A){let S=A+1,p=[];for(let T=0;T<=S;T++){p[T]=[];let I=y.clone().lerp(b,T/S),R=w.clone().lerp(b,T/S),N=S-T;for(let H=0;H<=N;H++)H===0&&T===S?p[T][H]=I:p[T][H]=I.clone().lerp(R,H/N)}for(let T=0;T<S;T++)for(let I=0;I<2*(S-T)-1;I++){let R=Math.floor(I/2);I%2===0?(d(p[T][R+1]),d(p[T+1][R]),d(p[T][R])):(d(p[T][R+1]),d(p[T+1][R+1]),d(p[T+1][R]))}}function c(y){let w=new U;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(y),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function h(){let y=new U;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let b=x(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;a.push(b,1-A)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let w=a[y+0],b=a[y+2],A=a[y+4],S=Math.max(w,b,A),p=Math.min(w,b,A);S>.9&&p<.1&&(w<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,w){let b=y*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function g(){let y=new U,w=new U,b=new U,A=new U,S=new Bt,p=new Bt,T=new Bt;for(let I=0,R=0;I<r.length;I+=9,R+=6){y.set(r[I+0],r[I+1],r[I+2]),w.set(r[I+3],r[I+4],r[I+5]),b.set(r[I+6],r[I+7],r[I+8]),S.set(a[R+0],a[R+1]),p.set(a[R+2],a[R+3]),T.set(a[R+4],a[R+5]),A.copy(y).add(w).add(b).divideScalar(3);let N=x(A);_(S,R+0,y,N),_(p,R+2,w,N),_(T,R+4,b,N)}}function _(y,w,b,A){A<0&&y.x===1&&(a[w]=y.x-1),b.x===0&&b.z===0&&(a[w]=A/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var nr=class s extends ba{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var en=class s extends Ae{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],_=[],x=[];for(let m=0;m<h;m++){let y=m*d-a;for(let w=0;w<c;w++){let b=w*u-r;g.push(b,-y,0),_.push(0,0,1),x.push(w/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let w=y+c*m,b=y+c*(m+1),A=y+1+c*(m+1),S=y+1+c*m;f.push(w,b,S),f.push(b,A,S)}this.setIndex(f),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var sr=class extends Qi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new It(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Gn(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Mh(n))n.isRenderTargetTexture?(Rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Mh(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function qe(s){let t={};for(let e=0;e<s.length;e++){let i=Gn(s[e]);for(let n in i)t[n]=i[n]}return t}function Mh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ud(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function rc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var hu={clone:Gn,merge:qe},Fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fd,this.fragmentShader=Od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gn(t.uniforms),this.uniformsGroups=Ud(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new It().setHex(n.value);break;case"v2":this.uniforms[i].value=new Bt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new U().fromArray(n.value);break;case"v4":this.uniforms[i].value=new kt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ft().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Gt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wa=class extends Oe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nn=class extends Qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ta=class extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ea=class extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function is(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function sa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var gn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Aa=class extends gn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:El,endingEnd:El}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Al:r=t,o=2*e-i;break;case Rl:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Al:a=t,l=2*i-e;break;case Rl:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(n-e),_=g*g,x=_*g,m=-d*x+2*d*_-d*g,y=(1+d)*x+(-1.5-2*d)*_+(-.5+d)*g+1,w=(-1-f)*x+(1.5+f)*_+.5*g,b=f*x-f*_;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+y*a[c+A]+w*a[l+A]+b*a[u+A];return r}},Ra=class extends gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ca=class extends gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ia=class extends gn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(n-e),_=1-g;for(let x=0;x!==o;++x)r[x]=a[c+x]*_+a[l+x]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let _=a[c+g],x=a[l+g],m=f*d+g*2,y=u[m],w=u[m+1],b=t*d+g*2,A=h[b],S=h[b+1],p=zd(i,e,y,A,n);r[g]=uu(p,_,w,S,x)}return r}};function uu(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Bd(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function zd(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=uu(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Bd(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ai=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=is(e,this.TimeBufferType),this.values=is(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:is(t.times,Array),values:is(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),sa(t.settings)&&(i.settings={inTangents:is(t.settings.inTangents,Array),outTangents:is(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ia(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Hs:e=this.InterpolantFactoryMethodDiscrete;break;case xa:e=this.InterpolantFactoryMethodLinear;break;case la:e=this.InterpolantFactoryMethodSmooth;break;case Tl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Rt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return xa;case this.InterpolantFactoryMethodSmooth:return la;case this.InterpolantFactoryMethodBezier:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;sa(this.settings)&&(Sh(this.settings.inTangents,t),Sh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;sa(this.settings)&&(bh(this.settings.inTangents,t),bh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&hd(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Nt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===la,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,sa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Sh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function bh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=xa;var xn=class extends ai{constructor(t,e,i){super(t,e,i)}};xn.prototype.ValueTypeName="bool";xn.prototype.ValueBufferType=Array;xn.prototype.DefaultInterpolation=Hs;xn.prototype.InterpolantFactoryMethodLinear=void 0;xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}};Pa.prototype.ValueTypeName="color";var La=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}};La.prototype.ValueTypeName="number";var Da=class extends gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)ye.slerpFlat(r,0,a,c-o,a,c,l);return r}},rr=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var _n=class extends ai{constructor(t,e,i){super(t,e,i)}};_n.prototype.ValueTypeName="string";_n.prototype.ValueBufferType=Array;_n.prototype.DefaultInterpolation=Hs;_n.prototype.InterpolantFactoryMethodLinear=void 0;_n.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}};Na.prototype.ValueTypeName="vector";var Ua=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},du=new Ua,Fa=class{constructor(t){this.manager=t!==void 0?t:du,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=class extends $e{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var bl=new Gt,wh=new U,Th=new U,or=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=Qe,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mn,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wh.setFromMatrixPosition(t.matrixWorld),e.position.copy(wh),Th.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Th),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){bl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(bl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===cs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ra=new U,aa=new ye,Li=new U,lr=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ra,aa,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,aa,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ra,aa,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,aa,Li.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},fn=new U,Eh=new Bt,Ah=new Bt,Ue=class extends lr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_a*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(Qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fn.x,fn.y).multiplyScalar(-t/fn.z),fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fn.x,fn.y).multiplyScalar(-t/fn.z)}getViewSize(t,e){return this.getViewBounds(t,Eh,Ah),e.subVectors(Ah,Eh)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qo*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Cl=class extends or{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0}},cr=class extends ar{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Cl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},hr=class extends lr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Il=class extends or{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Un=class extends ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Il}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var gs=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ns=-90,ss=1,xs=class extends $e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ue(ns,ss,t,e);n.layers=this.layers,this.add(n);let r=new Ue(ns,ss,t,e);r.layers=this.layers,this.add(r);let a=new Ue(ns,ss,t,e);a.layers=this.layers,this.add(a);let o=new Ue(ns,ss,t,e);o.layers=this.layers,this.add(o);let l=new Ue(ns,ss,t,e);l.layers=this.layers,this.add(l);let c=new Ue(ns,ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===gi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,n),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Oa=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ac="\\[\\]\\.:\\/",kd=new RegExp("["+ac+"]","g"),oc="[^"+ac+"]",Hd="[^"+ac.replace("\\.","")+"]",Gd=/((?:WC+[\/:])*)/.source.replace("WC",oc),Vd=/(WCOD+)?/.source.replace("WCOD",Hd),Wd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oc),Xd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oc),qd=new RegExp("^"+Gd+Vd+Wd+Xd+"$"),Yd=["material","materials","bones","map"],oa=["__proto__","constructor","prototype"],Pl=class{constructor(t,e,i){let n=i||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},oe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(kd,"")}static parseTrackName(t){let e=qd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Yd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(oa.includes(i)||oa.includes(e.objectIndex)||oa.includes(n)||oa.includes(r)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=Pl;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gx=new Float32Array(1);var fc=class fc{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};fc.prototype.isMatrix2=!0;var Ll=fc;var Ki=Zd();function Zd(){let s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}function Jd(s){Math.abs(s)>65504&&Rt("DataUtils.toHalfFloat(): Value out of range."),s=Yt(s,-65504,65504),Ki.floatView[0]=s;let t=Ki.uint32View[0],e=t>>23&511;return Ki.baseTable[e]+((t&8388607)>>Ki.shiftTable[e])}function Kd(s){let t=s>>10;return Ki.uint32View[0]=Ki.mantissaTable[Ki.offsetTable[t]+(s&1023)]+Ki.exponentTable[t],Ki.floatView[0]}var ur=class{static toHalfFloat(t){return Jd(t)}static fromHalfFloat(t){return Kd(t)}};function lc(s,t,e,i){let n=$d(i);switch(e){case $l:return s*t;case Xa:return s*t/n.components*n.byteLength;case qa:return s*t/n.components*n.byteLength;case Ai:return s*t*2/n.components*n.byteLength;case Ya:return s*t*2/n.components*n.byteLength;case Ql:return s*t*3/n.components*n.byteLength;case Me:return s*t*4/n.components*n.byteLength;case Za:return s*t*4/n.components*n.byteLength;case mr:case gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case xr:case _r:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ka:case Qa:return Math.max(s,16)*Math.max(t,8)/4;case Ja:case $a:return Math.max(s,8)*Math.max(t,8)/2;case ja:case to:case io:case no:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case eo:case vr:case so:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ao:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case oo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case lo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case co:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ho:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case uo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case fo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case po:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case mo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case go:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case xo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case _o:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case vo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case yo:case Mo:case So:return Math.ceil(s/4)*Math.ceil(t/4)*16;case bo:case wo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case yr:case To:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $d(s){switch(s){case Qe:case Yl:return{byteLength:1,components:1};case ys:case Zl:case li:return{byteLength:2,components:1};case Va:case Wa:return{byteLength:2,components:4};case Ei:case Ga:case je:return{byteLength:4,components:1};case Jl:case Kl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Nu(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function jd(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(n);let f=0;for(let g=1;g<d.length;g++){let _=d[f],x=d[g];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,d[f]=x)}d.length=f+1;for(let g=0,_=d.length;g<_;g++){let x=d[g];s.bufferSubData(h,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ef=`#ifdef USE_ALPHAHASH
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
#endif`,nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,of=`#ifdef USE_AOMAP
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
#endif`,lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cf=`#ifdef USE_BATCHING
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
#endif`,hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ff=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pf=`#ifdef USE_IRIDESCENCE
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
#endif`,mf=`#ifdef USE_BUMPMAP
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
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wf=`#define PI 3.141592653589793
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
} // validated`,Tf=`vec3 transformedNormal = objectNormal;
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
#endif`,Ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,If="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lf=`#ifdef USE_ENVMAP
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
#endif`,Df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hf=`#ifdef USE_GRADIENTMAP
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
}`,Gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qf=`#ifdef USE_ANISOTROPY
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
#endif`,Yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$f=`PhysicalMaterial material;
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
#endif`,Qf=`uniform sampler2D dfgLUT;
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
}`,jf=`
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
#endif`,tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ip=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hp=`#if defined( USE_POINTS_UV )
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
#endif`,up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pp=`#if defined( USE_MORPHCOLORS )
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
#endif`,mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`#ifdef USE_MORPHTARGETS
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
#endif`,xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bp=`#ifdef USE_NORMALMAP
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
#endif`,wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Up=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zp=`float getShadowMask() {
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
}`,kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,Gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vp=`#ifdef USE_SKINNING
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
#endif`,Wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,em=`uniform sampler2D t2D;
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`uniform float backgroundBlurriness;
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`#include <common>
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
}`,om=`#if DEPTH_PACKING == 3200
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
}`,lm=`#define DISTANCE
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
}`,cm=`#define DISTANCE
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`uniform float scale;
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#define LAMBERT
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
}`,xm=`#define LAMBERT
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
}`,_m=`#define MATCAP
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
}`,vm=`#define MATCAP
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
}`,ym=`#define NORMAL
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
}`,Mm=`#define NORMAL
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
}`,Sm=`#define PHONG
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
}`,bm=`#define PHONG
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
}`,wm=`#define STANDARD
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
}`,Tm=`#define STANDARD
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
}`,Em=`#define TOON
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
}`,Am=`#define TOON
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
}`,Rm=`uniform float size;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Pm=`uniform vec3 color;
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
}`,Lm=`uniform float rotation;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:tf,alphahash_pars_fragment:ef,alphamap_fragment:nf,alphamap_pars_fragment:sf,alphatest_fragment:rf,alphatest_pars_fragment:af,aomap_fragment:of,aomap_pars_fragment:lf,batching_pars_vertex:cf,batching_vertex:hf,begin_vertex:uf,beginnormal_vertex:df,bsdfs:ff,iridescence_fragment:pf,bumpmap_pars_fragment:mf,clipping_planes_fragment:gf,clipping_planes_pars_fragment:xf,clipping_planes_pars_vertex:_f,clipping_planes_vertex:vf,color_fragment:yf,color_pars_fragment:Mf,color_pars_vertex:Sf,color_vertex:bf,common:wf,defaultnormal_vertex:Tf,displacementmap_pars_vertex:Ef,displacementmap_vertex:Af,emissivemap_fragment:Rf,emissivemap_pars_fragment:Cf,colorspace_fragment:If,colorspace_pars_fragment:Pf,envmap_fragment:Lf,envmap_common_pars_fragment:Df,envmap_pars_fragment:Nf,envmap_pars_vertex:Uf,envmap_physical_pars_fragment:qf,envmap_vertex:Ff,fog_vertex:Of,fog_pars_vertex:Bf,fog_fragment:zf,fog_pars_fragment:kf,gradientmap_pars_fragment:Hf,lightmap_pars_fragment:Gf,lights_lambert_fragment:Vf,lights_lambert_pars_fragment:Wf,lights_pars_begin:Xf,lights_toon_fragment:Yf,lights_toon_pars_fragment:Zf,lights_phong_fragment:Jf,lights_phong_pars_fragment:Kf,lights_physical_fragment:$f,lights_physical_pars_fragment:Qf,lights_fragment_begin:jf,lights_fragment_maps:tp,lights_fragment_end:ep,lightprobes_pars_fragment:ip,logdepthbuf_fragment:np,logdepthbuf_pars_fragment:sp,logdepthbuf_pars_vertex:rp,logdepthbuf_vertex:ap,map_fragment:op,map_pars_fragment:lp,map_particle_fragment:cp,map_particle_pars_fragment:hp,metalnessmap_fragment:up,metalnessmap_pars_fragment:dp,morphinstance_vertex:fp,morphcolor_vertex:pp,morphnormal_vertex:mp,morphtarget_pars_vertex:gp,morphtarget_vertex:xp,normal_fragment_begin:_p,normal_fragment_maps:vp,normal_pars_fragment:yp,normal_pars_vertex:Mp,normal_vertex:Sp,normalmap_pars_fragment:bp,clearcoat_normal_fragment_begin:wp,clearcoat_normal_fragment_maps:Tp,clearcoat_pars_fragment:Ep,iridescence_pars_fragment:Ap,opaque_fragment:Rp,packing:Cp,premultiplied_alpha_fragment:Ip,project_vertex:Pp,dithering_fragment:Lp,dithering_pars_fragment:Dp,roughnessmap_fragment:Np,roughnessmap_pars_fragment:Up,shadowmap_pars_fragment:Fp,shadowmap_pars_vertex:Op,shadowmap_vertex:Bp,shadowmask_pars_fragment:zp,skinbase_vertex:kp,skinning_pars_vertex:Hp,skinning_vertex:Gp,skinnormal_vertex:Vp,specularmap_fragment:Wp,specularmap_pars_fragment:Xp,tonemapping_fragment:qp,tonemapping_pars_fragment:Yp,transmission_fragment:Zp,transmission_pars_fragment:Jp,uv_pars_fragment:Kp,uv_pars_vertex:$p,uv_vertex:Qp,worldpos_vertex:jp,background_vert:tm,background_frag:em,backgroundCube_vert:im,backgroundCube_frag:nm,cube_vert:sm,cube_frag:rm,depth_vert:am,depth_frag:om,distance_vert:lm,distance_frag:cm,equirect_vert:hm,equirect_frag:um,linedashed_vert:dm,linedashed_frag:fm,meshbasic_vert:pm,meshbasic_frag:mm,meshlambert_vert:gm,meshlambert_frag:xm,meshmatcap_vert:_m,meshmatcap_frag:vm,meshnormal_vert:ym,meshnormal_frag:Mm,meshphong_vert:Sm,meshphong_frag:bm,meshphysical_vert:wm,meshphysical_frag:Tm,meshtoon_vert:Em,meshtoon_frag:Am,points_vert:Rm,points_frag:Cm,shadow_vert:Im,shadow_frag:Pm,sprite_vert:Lm,sprite_frag:Dm},br=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new js(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ms(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:Gn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ke,blending:On});r.uniforms.tEquirect.value=e;let a=new ce(n,r),o=e.minFilter;return e.minFilter===oi&&(e.minFilter=se),new xs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Po=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xs(1,10,null),this._boxMesh=new ce(new ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===sn||t.mapping===vn?(this._cubemapMaterial===null&&(this._cubemapMaterial=pu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Lo(s,t,e){return new br(s,{minFilter:oi,generateMipmaps:t,type:li,colorSpace:Gs,depthBuffer:e})}function ws(s,t,e){return new Oe({name:s,uniforms:t,vertexShader:Wt.cube_vert,fragmentShader:e,side:Ke,blending:On,depthTest:!1,depthWrite:!1})}function fu(s){return ws(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pu(s){return ws(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Nm=256,mu=256,Um=512,gc=class{constructor(t){this._cubeMapGenerator=new Po(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Ro(6/r),16),Nm),o=Math.min(2*a,mu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Lo(a,!1,!1),i.texture.minFilter=se);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Fm());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===sn||t.mapping===vn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ro(n),mu),Um);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Fm(){return ws("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var pt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Gi={basic:{uniforms:qe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:qe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:qe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:qe([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:qe([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new It(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:qe([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:qe([pt.points,pt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:qe([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:qe([pt.common,pt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:qe([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:qe([pt.sprite,pt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:qe([pt.common,pt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:qe([pt.lights,pt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Gi.physical={uniforms:qe([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Co={r:0,b:0,g:0},Om=new Gt,Uu=new Ft;Uu.set(-1,0,0,0,1,0,0,0,1);function Bm(s,t,e,i,n,r){let a=new It(0),o=n===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function _(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let p=S.mapping;(p===sn||p===vn||p===kn||p===pr)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=x(A):S=t.get(S)}return S}function x(A){let S=A.background,p=f.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(A,p));let T=A.backgroundBlurriness;if(p.texture!==S||p.version!==S.pmremVersion||p.blurriness!==T){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new gc(s)),p.renderTarget=g.fromTexture(S,T,p.renderTarget),p.texture!==S&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),S.addEventListener("dispose",p.onTextureDispose),p.texture=S),p.version=S.pmremVersion,p.blurriness=T}return p.renderTarget.texture}function m(A){let S=!1,p=_(A);p===null?w(a,o):p&&p.isColor&&(w(p,1),S=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(A,S){let p=_(S);p&&p.isCubeTexture?(c===void 0&&(c=new ce(new ms(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:Gn(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Om.makeRotationFromEuler(S.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Uu),c.material.toneMapped=Kt.getTransfer(p.colorSpace)!==te,(h!==p||u!==p.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new ce(new en(2,2),new Oe({name:"BackgroundMaterial",uniforms:Gn(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(p.colorSpace)!==te,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,S){A.getRGB(Co,rc(s)),e.buffers.color.setClear(Co.r,Co.g,Co.b,S,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,w(a,o)},render:m,addToRenderList:y,dispose:b}}function zm(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(N,H,D,G,W){let $=!1,B=u(N,G,D,H);r!==B&&(r=B,c(r.object)),$=f(N,G,D,W),$&&g(N,G,D,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,b(N,H,D,G),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function u(N,H,D,G){let W=G.wireframe===!0,$=i[H.id];$===void 0&&($={},i[H.id]=$);let B=N.isInstancedMesh===!0?N.id:0,j=$[B];j===void 0&&(j={},$[B]=j);let X=j[D.id];X===void 0&&(X={},j[D.id]=X);let tt=X[W];return tt===void 0&&(tt=d(l()),X[W]=tt),tt}function d(N){let H=[],D=[],G=[];for(let W=0;W<e;W++)H[W]=0,D[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:D,attributeDivisors:G,object:N,attributes:{},index:null}}function f(N,H,D,G){let W=r.attributes,$=H.attributes,B=0,j=D.getAttributes();for(let X in j)if(j[X].location>=0){let _t=W[X],vt=$[X];if(vt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(vt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(vt=N.instanceColor)),_t===void 0||_t.attribute!==vt||vt&&_t.data!==vt.data)return!0;B++}return r.attributesNum!==B||r.index!==G}function g(N,H,D,G){let W={},$=H.attributes,B=0,j=D.getAttributes();for(let X in j)if(j[X].location>=0){let _t=$[X];_t===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(_t=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(_t=N.instanceColor));let vt={};vt.attribute=_t,_t&&_t.data&&(vt.data=_t.data),W[X]=vt,B++}r.attributes=W,r.attributesNum=B,r.index=G}function _(){let N=r.newAttributes;for(let H=0,D=N.length;H<D;H++)N[H]=0}function x(N){m(N,0)}function m(N,H){let D=r.newAttributes,G=r.enabledAttributes,W=r.attributeDivisors;D[N]=1,G[N]===0&&(s.enableVertexAttribArray(N),G[N]=1),W[N]!==H&&(s.vertexAttribDivisor(N,H),W[N]=H)}function y(){let N=r.newAttributes,H=r.enabledAttributes;for(let D=0,G=H.length;D<G;D++)H[D]!==N[D]&&(s.disableVertexAttribArray(D),H[D]=0)}function w(N,H,D,G,W,$,B){B===!0?s.vertexAttribIPointer(N,H,D,W,$):s.vertexAttribPointer(N,H,D,G,W,$)}function b(N,H,D,G){_();let W=G.attributes,$=D.getAttributes(),B=H.defaultAttributeValues;for(let j in $){let X=$[j];if(X.location>=0){let tt=W[j];if(tt===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(tt=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(tt=N.instanceColor)),tt!==void 0){let _t=tt.normalized,vt=tt.itemSize,qt=t.get(tt);if(qt===void 0)continue;let K=qt.buffer,mt=qt.type,Mt=qt.bytesPerElement,Ct=mt===s.INT||mt===s.UNSIGNED_INT||tt.gpuType===Ga;if(tt.isInterleavedBufferAttribute){let gt=tt.data,zt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,we=tt.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Pt=0;Pt<X.locationSize;Pt++)m(X.location+Pt,gt.meshPerAttribute);N.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Pt=0;Pt<X.locationSize;Pt++)x(X.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Pt=0;Pt<X.locationSize;Pt++)w(X.location+Pt,vt/X.locationSize,mt,_t,zt*Mt,(we+vt/X.locationSize*Pt)*Mt,Ct)}else{if(tt.isInstancedBufferAttribute){for(let gt=0;gt<X.locationSize;gt++)m(X.location+gt,tt.meshPerAttribute);N.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let gt=0;gt<X.locationSize;gt++)x(X.location+gt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let gt=0;gt<X.locationSize;gt++)w(X.location+gt,vt/X.locationSize,mt,_t,vt*Mt,vt/X.locationSize*gt*Mt,Ct)}}else if(B!==void 0){let _t=B[j];if(_t!==void 0)switch(_t.length){case 2:s.vertexAttrib2fv(X.location,_t);break;case 3:s.vertexAttrib3fv(X.location,_t);break;case 4:s.vertexAttrib4fv(X.location,_t);break;default:s.vertexAttrib1fv(X.location,_t)}}}}y()}function A(){I();for(let N in i){let H=i[N];for(let D in H){let G=H[D];for(let W in G){let $=G[W];for(let B in $)h($[B].object),delete $[B];delete G[W]}}delete i[N]}}function S(N){if(i[N.id]===void 0)return;let H=i[N.id];for(let D in H){let G=H[D];for(let W in G){let $=G[W];for(let B in $)h($[B].object),delete $[B];delete G[W]}}delete i[N.id]}function p(N){for(let H in i){let D=i[H];for(let G in D){let W=D[G];if(W[N.id]===void 0)continue;let $=W[N.id];for(let B in $)h($[B].object),delete $[B];delete W[N.id]}}}function T(N){for(let H in i){let D=i[H],G=N.isInstancedMesh===!0?N.id:0,W=D[G];if(W!==void 0){for(let $ in W){let B=W[$];for(let j in B)h(B[j].object),delete B[j];delete W[$]}delete D[G],Object.keys(D).length===0&&delete i[H]}}}function I(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:x,disableUnusedAttributes:y}}function km(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Hm(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(p){return!(p!==Me&&i.convert(p)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let T=p===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Qe&&p!==je&&!T&&i.convert(p)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Rt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:b,maxSamples:A,samples:S}}function Gm(s){let t=this,e=null,i=0,n=!1,r=!1,a=new wi,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,x=u.clipShadows,m=s.get(u);if(!n||g===null||g.length===0||r&&!x)r?h(null):c();else{let y=r?0:i,w=y*4,b=m.clippingState||null;l.value=b,b=h(g,d,w,f);for(let A=0;A!==w;++A)b[A]=e[A];m.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,x=null;if(_!==0){if(x=l.value,g!==!0||x===null){let m=f+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<m)&&(x=new Float32Array(m));for(let w=0,b=f;w!==_;++w,b+=4)a.copy(u[w]).applyMatrix4(y,o),a.normal.toArray(x,b),x[b+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}var gu=256,Vm=3,Wm=20,Fu=256,Ou=16,Xm=3,qm=new U,Ym=new It,bs=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Po(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=qm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Ym));let x=new xs(i,n,h);return x.position.copy(o),x.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gu,Ro(t))}_fromTexture(t,e){t.mapping===sn||t.mapping===vn?this._setSize(t.image.length===0?gu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Lo(t,!1,!1),i=Math.log2(t)-Vm;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Lo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zm(),this._integrationMaterial=Jm());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ou);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Xm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Fu*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Km());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Zm(){return ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fu}u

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
	`)}function Jm(){return ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ou}},`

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
	`)}function Km(){return ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wm}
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
	`)}function $m(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===kn||f===pr)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new br(g.height);return _.fromEquirectangularTexture(s,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===kn||f===pr,_=f===sn||f===vn;if(g||_){let x=e.get(d),m=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new bs(s)),x=g?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),x.texture;if(x!==void 0)return x.texture;{let y=d.image;return g&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new bs(s)),x=g?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,e.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function o(d,f){return f===kn?d.mapping=sn:f===pr&&(d.mapping=vn),d}function l(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Qm(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Ni("WebGLRenderer: "+i+" extension not supported."),n}}}function jm(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let x in g.attributes)t.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return n[_.id]!==void 0||(_.addEventListener("dispose",o),n[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let x in _)t.update(_[x],s.ARRAY_BUFFER)}function u(g){let _=g.index,x=g.attributes.position,m=0;if(x===void 0)return;let y=_!==null?_.count:x.count-1,w=x.count>=65535?Js:Zs,b=new w(Math.ceil(y/3)*6,1),A=b.array;if(_!==null){let p=_.array;m=_.version;for(let T=0,I=0;T<y;T+=3){let R=p[T+0],N=p[T+1],H=p[T+2];A[I++]=R,A[I++]=N,A[I++]=N,A[I++]=H,A[I++]=H,A[I++]=R}}else{m=x.version;for(let p=0,T=0;p<y;p+=3){let I=p+0,R=p+1,N=p+2;A[T++]=I,A[T++]=R,A[T++]=R,A[T++]=N,A[T++]=N,A[T++]=I}}b.version=m;let S=r.get(g);S&&t.remove(S),r.set(g,b)}function d(g){let _=r.get(g);if(_){let x=g.index;x!==null&&_.version<x.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in n){let _=n[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function t0(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let x=0;x<f;x++)_+=d[x];e.update(_,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function e0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function i0(s,t,e){let i=new WeakMap,n=new kt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let I=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let b=o.attributes.position.count*w,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*A*4*u),p=new Xs(S,b,A,u);p.type=je,p.needsUpdate=!0;let T=w*4;for(let R=0;R<u;R++){let N=x[R],H=m[R],D=y[R],G=b*A*4*R;for(let W=0;W<N.count;W++){let $=W*T;f===!0&&(n.fromBufferAttribute(N,W),S[G+$+0]=n.x,S[G+$+1]=n.y,S[G+$+2]=n.z,S[G+$+3]=0),g===!0&&(n.fromBufferAttribute(H,W),S[G+$+4]=n.x,S[G+$+5]=n.y,S[G+$+6]=n.z,S[G+$+7]=0),_===!0&&(n.fromBufferAttribute(D,W),S[G+$+8]=n.x,S[G+$+9]=n.y,S[G+$+10]=n.z,S[G+$+11]=D.itemSize===4?n.w:1)}}d={count:u,texture:p,size:new Bt(b,A)},i.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function n0(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var s0={[zl]:"LINEAR_TONE_MAPPING",[kl]:"REINHARD_TONE_MAPPING",[Hl]:"CINEON_TONE_MAPPING",[Gl]:"ACES_FILMIC_TONE_MAPPING",[Wl]:"AGX_TONE_MAPPING",[zn]:"NEUTRAL_TONE_MAPPING",[Vl]:"CUSTOM_TONE_MAPPING"};function r0(s,t,e,i,n,r){let a=new ri(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ae;h.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ve([0,2,0,0,2,0],2));let u=new wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ce(h,u),f=new hr(-1,1,1,-1,0,1),g=null,_=null,x=!1,m,y=null,w=[],b=!1,A=performance.now();this.setSize=function(S,p){a.setSize(S,p),o!==null&&o.setSize(S,p),l!==null&&l.setSize(S,p);for(let T=0;T<w.length;T++){let I=w[T];I.setSize&&I.setSize(S,p)}},this.setEffects=function(S){w=S,b=w.length>0&&w[0].isRenderPass===!0;let p=a.width,T=a.height;w.length>0&&o===null&&(o=new ri(p,T,{type:li,depthBuffer:!1,stencilBuffer:!1}),l=new ri(p,T,{type:li,depthBuffer:!1,stencilBuffer:!1}));let I=n===!0&&w.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new tn(p,T),r===!0&&(c.format=ki,c.type=Hn)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<w.length;R++){let N=w[R];N.setSize&&N.setSize(p,T),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,p){if(x||S.toneMapping===zi&&w.length===0)return!1;if(y=p,p!==null){let T=p.width,I=p.height;(a.width!==T||a.height!==I)&&this.setSize(T,I)}return b===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=zi,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=m,x=!0;let p=performance.now(),T=(p-A)/1e3;A=p;let I=a,R=o;for(let N=0;N<w.length;N++){let H=w[N];H.enabled!==!1&&(H.render(S,R,I,T),H.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(g!==S.outputColorSpace||_!==S.toneMapping){g=S.outputColorSpace,_=S.toneMapping,u.defines={},Kt.getTransfer(g)===te&&(u.defines.SRGB_TRANSFER="");let N=s0[_];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(y),S.render(d,f),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Bu=new Ze,zu=new tn(1,1),ku=new er(1),Hu=new Xs,Gu=new Ma,Vu=new js,xu=[],_u=[],vu=new Float32Array(16),yu=new Float32Array(9),Mu=new Float32Array(4);function Ts(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=xu[n];if(r===void 0&&(r=new Float32Array(n),xu[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Pe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function No(s,t){let e=_u[t];e===void 0&&(e=new Int32Array(t),_u[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function a0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function o0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function l0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function c0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function h0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Mu.set(i),s.uniformMatrix2fv(this.addr,!1,Mu),Le(e,i)}}function u0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;yu.set(i),s.uniformMatrix3fv(this.addr,!1,yu),Le(e,i)}}function d0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;vu.set(i),s.uniformMatrix4fv(this.addr,!1,vu),Le(e,i)}}function f0(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function p0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function m0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function g0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function x0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function _0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function v0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function y0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function Uo(s){return s.version===0&&(s.compareFunction=ec,s.needsUpdate=!0),s}function M0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Uo(zu):r=Bu,e.setTexture2D(t||r,n)}function S0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Gu,n)}function b0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Uo(ku):r=Vu,e.setTextureCube(t||r,n)}function w0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Hu,n)}function T0(s){switch(s){case 5126:return a0;case 35664:return o0;case 35665:return l0;case 35666:return c0;case 35674:return h0;case 35675:return u0;case 35676:return d0;case 5124:case 35670:return f0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return g0;case 5125:return x0;case 36294:return _0;case 36295:return v0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return M0;case 35679:case 36299:case 36307:return S0;case 35680:case 36300:case 36308:case 36293:return b0;case 36289:case 36303:case 36311:case 36292:return w0}}function E0(s,t){s.uniform1fv(this.addr,t)}function A0(s,t){let e=Ts(t,this.size,2);s.uniform2fv(this.addr,e)}function R0(s,t){let e=Ts(t,this.size,3);s.uniform3fv(this.addr,e)}function C0(s,t){let e=Ts(t,this.size,4);s.uniform4fv(this.addr,e)}function I0(s,t){let e=Ts(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function P0(s,t){let e=Ts(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function L0(s,t){let e=Ts(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function D0(s,t){s.uniform1iv(this.addr,t)}function N0(s,t){s.uniform2iv(this.addr,t)}function U0(s,t){s.uniform3iv(this.addr,t)}function F0(s,t){s.uniform4iv(this.addr,t)}function O0(s,t){s.uniform1uiv(this.addr,t)}function B0(s,t){s.uniform2uiv(this.addr,t)}function z0(s,t){s.uniform3uiv(this.addr,t)}function k0(s,t){s.uniform4uiv(this.addr,t)}function H0(s,t,e){let i=this.cache,n=t.length,r=No(e,n);Pe(i,r)||(s.uniform1iv(this.addr,r),Le(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Uo(zu):a=Bu;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function G0(s,t,e){let i=this.cache,n=t.length,r=No(e,n);Pe(i,r)||(s.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Gu,r[a])}function V0(s,t,e){let i=this.cache,n=t.length,r=No(e,n);Pe(i,r)||(s.uniform1iv(this.addr,r),Le(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Uo(ku):a=Vu;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function W0(s,t,e){let i=this.cache,n=t.length,r=No(e,n);Pe(i,r)||(s.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Hu,r[a])}function X0(s){switch(s){case 5126:return E0;case 35664:return A0;case 35665:return R0;case 35666:return C0;case 35674:return I0;case 35675:return P0;case 35676:return L0;case 5124:case 35670:return D0;case 35667:case 35671:return N0;case 35668:case 35672:return U0;case 35669:case 35673:return F0;case 5125:return O0;case 36294:return B0;case 36295:return z0;case 36296:return k0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return V0;case 36289:case 36303:case 36311:case 36292:return W0}}var xc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=T0(e.type)}},_c=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=X0(e.type)}},vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},pc=/(\w+)(\])?(\[|\.)?/g;function Su(s,t){s.seq.push(t),s.map[t.id]=t}function q0(s,t,e){let i=s.name,n=i.length;for(pc.lastIndex=0;;){let r=pc.exec(i),a=pc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Su(e,c===void 0?new xc(o,s,t):new _c(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new vc(o),Su(e,u)),e=u}}}var Ss=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);q0(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function bu(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Y0=37297,Z0=0;function J0(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var wu=new Ft;function K0(s){Kt._getMatrix(wu,Kt.workingColorSpace,s);let t=`mat3( ${wu.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(s)){case Vs:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return Rt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Tu(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+J0(s.getShaderSource(t),o)}else return r}function $0(s,t){let e=K0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Q0={[zl]:"Linear",[kl]:"Reinhard",[Hl]:"Cineon",[Gl]:"ACESFilmic",[Wl]:"AgX",[zn]:"Neutral",[Vl]:"Custom"};function j0(s,t){let e=Q0[t];return e===void 0?(Rt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Io=new U;function tg(){Kt.getLuminanceCoefficients(Io);let s=Io.x.toFixed(4),t=Io.y.toFixed(4),e=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function ig(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ng(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Sr(s){return s!==""}function Eu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Au(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(s){return s.replace(sg,rg)}function rg(s,t){let e=Wt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yc(e)}var ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ru(s){return s.replace(ag,og)}function og(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Cu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var lg={[Fn]:"SHADOWMAP_TYPE_PCF",[_s]:"SHADOWMAP_TYPE_VSM"};function cg(s){return lg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hg={[vn]:"ENVMAP_MODE_REFRACTION"};function ug(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":hg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dg={[Bl]:"ENVMAP_BLENDING_MULTIPLY",[qh]:"ENVMAP_BLENDING_MIX",[Yh]:"ENVMAP_BLENDING_ADD"};function fg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":dg[s.combine]||"ENVMAP_BLENDING_NONE"}function pg(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=cg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ug(e),u=fg(e),d=eg(e),f=ig(r),g=n.createProgram(),_,x,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Sr).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Sr).join(`
`),x.length>0&&(x+=`
`)):(_=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),x=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?Wt.tonemapping_pars_fragment:"",e.toneMapping!==zi?j0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,$0("linearToOutputTexel",e.outputColorSpace),tg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sr).join(`
`)),a=yc(a),a=Eu(a,e),a=Au(a,e),o=yc(o),o=Eu(o,e),o=Au(o,e),a=Ru(a),o=Ru(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",e.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=m+_+a,w=m+x+o,b=bu(n,n.VERTEX_SHADER,y),A=bu(n,n.FRAGMENT_SHADER,w);n.attachShader(g,b),n.attachShader(g,A),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function S(R){if(s.debug.checkShaderErrors){let N=n.getProgramInfoLog(g)||"",H=n.getShaderInfoLog(b)||"",D=n.getShaderInfoLog(A)||"",G=N.trim(),W=H.trim(),$=D.trim(),B=!0,j=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,b,A);else{let X=Tu(n,b,"vertex"),tt=Tu(n,A,"fragment");Nt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+X+`
`+tt)}else G!==""?Rt("WebGLProgram: Program Info Log:",G):(W===""||$==="")&&(j=!1);j&&(R.diagnostics={runnable:B,programLog:G,vertexShader:{log:W,prefix:_},fragmentShader:{log:$,prefix:x}})}n.deleteShader(b),n.deleteShader(A),p=new Ss(n,g),T=ng(n,g)}let p;this.getUniforms=function(){return p===void 0&&S(this),p};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=n.getProgramParameter(g,Y0)),I},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Z0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=A,this}var mg=0,Mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Sc(t),e.set(t,i)),i}},Sc=class{constructor(t){this.id=mg++,this.code=t,this.usedTimes=0}};function gg(s){return s===Ai||s===vr||s===yr}function xg(s,t,e,i,n,r){let a=new qs,o=new Mc,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,T,I,R,N,H){let D=R.fog,G=N.geometry,W=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,$=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,B=t.get(p.envMap||W,$),j=d[p.type],X=i.precision;p.precision!==null&&(X=i.getMaxPrecision(p.precision),X!==p.precision&&Rt("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));let tt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_t=tt!==void 0?tt.length:0,vt=0;G.morphAttributes.position!==void 0&&(vt=1),G.morphAttributes.normal!==void 0&&(vt=2),G.morphAttributes.color!==void 0&&(vt=3);let qt,K,mt,Mt;if(j){let ft=Gi[j];qt=ft.vertexShader,K=ft.fragmentShader}else{qt=p.vertexShader,K=p.fragmentShader;let ft=o.getVertexShaderStage(p),Vt=o.getFragmentShaderStage(p);o.update(p,ft,Vt),mt=ft.id,Mt=Vt.id}let Ct=s.getRenderTarget(),gt=s.state.buffers.depth.getReversed(),zt=N.isInstancedMesh===!0,we=N.isBatchedMesh===!0,Pt=!!p.map,ee=!!p.matcap,ue=!!B,Zt=ue&&B.isPMREMTexture===!0,Be=!!p.aoMap,xe=!!p.lightMap,ui=!!p.bumpMap&&p.wireframe===!1,de=!!p.normalMap,xi=!!p.displacementMap,ze=!!p.emissiveMap,ii=!!p.metalnessMap,di=!!p.roughnessMap,fi=p.anisotropy>0,L=p.clearcoat>0,pi=p.diffuseRoughness>0,fe=p.dispersion>0,pe=p.retroreflectivity>0,ot=p.iridescence>0,Re=p.sheen>0,Lt=p.transmission>0,Ot=fi&&!!p.anisotropyMap,E=L&&!!p.clearcoatMap,v=L&&!!p.clearcoatNormalMap,F=L&&!!p.clearcoatRoughnessMap,et=pi&&!!p.diffuseRoughnessMap,Q=ot&&!!p.iridescenceMap,rt=ot&&!!p.iridescenceThicknessMap,lt=Re&&!!p.sheenColorMap,Y=Re&&!!p.sheenRoughnessMap,Z=!!p.specularMap,at=!!p.specularColorMap,yt=!!p.specularIntensityMap,C=Lt&&!!p.transmissionMap,q=Lt&&!!p.thicknessMap,it=!!p.gradientMap,st=!!p.alphaMap,ut=p.alphaTest>0,dt=!!p.alphaHash,Dt=!!p.extensions,nt=zi;p.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(nt=s.toneMapping);let Ht=Zt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Tt={shaderID:j,shaderType:p.type,shaderName:p.name,vertexShader:qt,fragmentShader:K,defines:p.defines,customVertexShaderID:mt,customFragmentShaderID:Mt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:we,batchingColor:we&&N._colorsTexture!==null,instancing:zt,instancingColor:zt&&N.instanceColor!==null,instancingMorph:zt&&N.morphTexture!==null,outputColorSpace:Ct===null?s.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Pt,matcap:ee,envMap:ue,envMapMode:ue&&B.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?Ht.length-1:null,envMapSize:Zt?Ht[0].width:null,aoMap:Be,lightMap:xe,bumpMap:ui,normalMap:de,displacementMap:xi,emissiveMap:ze,normalMapObjectSpace:de&&p.normalMapType===$h,normalMapTangentSpace:de&&p.normalMapType===Eo,packedNormalMap:de&&p.normalMapType===Eo&&gg(p.normalMap.format),metalnessMap:ii,roughnessMap:di,anisotropy:fi,anisotropyMap:Ot,clearcoat:L,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:F,diffuseRoughness:pi,diffuseRoughnessMap:et,dispersion:fe,retroreflection:pe,iridescence:ot,iridescenceMap:Q,iridescenceThicknessMap:rt,sheen:Re,sheenColorMap:lt,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:at,specularIntensityMap:yt,transmission:Lt,transmissionMap:C,thicknessMap:q,gradientMap:it,opaque:p.transparent===!1&&p.blending===vs&&p.alphaToCoverage===!1,alphaMap:st,alphaTest:ut,alphaHash:dt,combine:p.combine,mapUv:Pt&&f(p.map.channel),aoMapUv:Be&&f(p.aoMap.channel),lightMapUv:xe&&f(p.lightMap.channel),bumpMapUv:ui&&f(p.bumpMap.channel),normalMapUv:de&&f(p.normalMap.channel),displacementMapUv:xi&&f(p.displacementMap.channel),emissiveMapUv:ze&&f(p.emissiveMap.channel),metalnessMapUv:ii&&f(p.metalnessMap.channel),roughnessMapUv:di&&f(p.roughnessMap.channel),anisotropyMapUv:Ot&&f(p.anisotropyMap.channel),clearcoatMapUv:E&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(p.sheenRoughnessMap.channel),specularMapUv:Z&&f(p.specularMap.channel),specularColorMapUv:at&&f(p.specularColorMap.channel),specularIntensityMapUv:yt&&f(p.specularIntensityMap.channel),transmissionMapUv:C&&f(p.transmissionMap.channel),thicknessMapUv:q&&f(p.thicknessMap.channel),alphaMapUv:st&&f(p.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(de||fi),vertexNormals:!!G.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(Pt||st),fog:!!D,useFog:p.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||G.attributes.normal===void 0&&de===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:vt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(ft=>ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:nt,decodeVideoTexture:Pt&&p.map.isVideoTexture===!0&&Kt.getTransfer(p.map.colorSpace)===te,decodeVideoTextureEmissive:ze&&p.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(p.emissiveMap.colorSpace)===te,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Xe,flipSided:p.side===Ke,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Dt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&p.extensions.multiDraw===!0||we)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function _(p){let T=[];if(p.shaderID?T.push(p.shaderID):(T.push(p.customVertexShaderID),T.push(p.customFragmentShaderID)),p.defines!==void 0)for(let I in p.defines)T.push(I),T.push(p.defines[I]);return p.isRawShaderMaterial===!1&&(x(T,p),m(T,p)),T.push(p.customProgramCacheKey),T.join()}function x(p,T){p.push(T.precision),p.push(T.outputColorSpace),p.push(T.envMapMode),p.push(T.envMapPMREM),p.push(T.envMapMaxLod),p.push(T.envMapSize),p.push(T.mapUv),p.push(T.alphaMapUv),p.push(T.lightMapUv),p.push(T.aoMapUv),p.push(T.bumpMapUv),p.push(T.normalMapUv),p.push(T.displacementMapUv),p.push(T.emissiveMapUv),p.push(T.metalnessMapUv),p.push(T.roughnessMapUv),p.push(T.anisotropyMapUv),p.push(T.clearcoatMapUv),p.push(T.clearcoatNormalMapUv),p.push(T.clearcoatRoughnessMapUv),p.push(T.diffuseRoughnessMapUv),p.push(T.iridescenceMapUv),p.push(T.iridescenceThicknessMapUv),p.push(T.sheenColorMapUv),p.push(T.sheenRoughnessMapUv),p.push(T.specularMapUv),p.push(T.specularColorMapUv),p.push(T.specularIntensityMapUv),p.push(T.transmissionMapUv),p.push(T.thicknessMapUv),p.push(T.combine),p.push(T.fogExp2),p.push(T.sizeAttenuation),p.push(T.morphTargetsCount),p.push(T.numSunLights),p.push(T.numDirLights),p.push(T.numPointLights),p.push(T.numSpotLights),p.push(T.numSpotLightMaps),p.push(T.numHemiLights),p.push(T.numRectAreaLights),p.push(T.numSunLightShadows),p.push(T.numDirLightShadows),p.push(T.numPointLightShadows),p.push(T.numSpotLightShadows),p.push(T.numSpotLightShadowsWithMaps),p.push(T.numLightProbeGrids),p.push(T.shadowMapType),p.push(T.toneMapping),p.push(T.numClippingPlanes),p.push(T.numClipIntersection),p.push(T.depthPacking)}function m(p,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){let T=d[p.type],I;if(T){let R=Gi[T];I=hu.clone(R.uniforms)}else I=p.uniforms;return I}function w(p,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new pg(s,T,p,n),c.push(I),h.set(T,I)),I}function b(p){if(--p.usedTimes===0){let T=c.indexOf(p);c[T]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function A(p){o.remove(p)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:w,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:S}}function _g(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function vg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Iu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Pu(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,_,x,m){let y=s[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:x,group:m},s[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=a(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=x,y.group=m),t++,y}function l(d,f,g,_,x,m,y){y.reversedDepth===!0&&(x=-x);let w=o(d,f,g,_,x,m);g.transmission>0?i.push(w):g.transparent===!0?n.push(w):e.push(w)}function c(d,f,g,_,x,m){let y=o(d,f,g,_,x,m);g.transmission>0?i.unshift(y):g.transparent===!0?n.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||vg),i.length>1&&i.sort(f||Iu),n.length>1&&n.sort(f||Iu)}function u(){for(let d=t,f=s.length;d<f;d++){let g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function yg(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Pu,s.set(i,[a])):n>=r.length?(a=new Pu,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Mg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new It};break;case"SpotLight":e={position:new U,direction:new U,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function Sg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var bg=0;function wg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Tg(s){let t=new Mg,e=Sg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new U,r=new Gt,a=new Gt;function o(c){let h=0,u=0,d=0,f=0,g=0,_=0,x=0,m=0,y=0,w=0,b=0,A=0,S=0,p=0,T=0,I=0;c.sort(wg);for(let N=0,H=c.length;N<H;N++){let D=c[N],G=D.color,W=D.intensity,$=D.distance,B=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ai?B=D.shadow.map.texture:B=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*W,u+=G.g*W,d+=G.b*W;else if(D.isSunLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[g]=tt,i.sunShadowMap[g]=B;let _t=X.getViewportCount();for(let vt=0;vt<_t;vt++)i.sunShadowMatrix[_+vt]=X.getMatrix(vt),i.sunShadowCascade[_+vt]=X._cascadeData[vt];_+=_t,g++}i.sun[f]=j,f++}else if(D.isDirectionalLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,i.directionalShadow[x]=tt,i.directionalShadowMap[x]=B,i.directionalShadowMatrix[x]=D.shadow.matrix,A++}i.directional[x]=j,x++}else if(D.isSpotLight){let j=t.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(G).multiplyScalar(W),j.distance=$,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,i.spot[y]=j;let X=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,X.updateMatrices(D),D.castShadow&&I++),i.spotLightMatrix[y]=X.matrix,D.castShadow){let tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,i.spotShadow[y]=tt,i.spotShadowMap[y]=B,p++}y++}else if(D.isRectAreaLight){let j=t.get(D);j.color.copy(G).multiplyScalar(W),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),i.rectArea[w]=j,w++}else if(D.isPointLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let X=D.shadow,tt=e.get(D);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,tt.shadowCameraNear=X.camera.near,tt.shadowCameraFar=X.camera.far,i.pointShadow[m]=tt,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=D.shadow.matrix,S++}i.point[m]=j,m++}else if(D.isHemisphereLight){let j=t.get(D);j.skyColor.copy(D.color).multiplyScalar(W),j.groundColor.copy(D.groundColor).multiplyScalar(W),i.hemi[b]=j,b++}}w>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==f||R.directionalLength!==x||R.pointLength!==m||R.spotLength!==y||R.rectAreaLength!==w||R.hemiLength!==b||R.numSunShadows!==g||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==p||R.numSpotMaps!==T)&&(i.sun.length=f,i.directional.length=x,i.spot.length=y,i.rectArea.length=w,i.point.length=m,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+T-I,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=x,R.pointLength=m,R.spotLength=y,R.rectAreaLength=w,R.hemiLength=b,R.numSunShadows=g,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=p,R.numSpotMaps=T,i.version=bg++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,x=0,m=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let b=c[y];if(b.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),u++}else if(b.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(m),d++}else if(b.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(m),g++}else if(b.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let A=i.hemi[x];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function Lu(s){let t=new Tg(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Eg(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Lu(s),t.set(n,[o])):r>=a.length?(o=new Lu(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rg=`uniform sampler2D shadow_pass;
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
}`,Cg=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Ig=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Du=new Gt,Mr=new U,mc=new U;function Pg(s,t,e){let i=new mn,n=new Bt,r=new Bt,a=new kt,o=new Ta,l=new Ea,c={},h=e.maxTextureSize,u={[Bi]:Ke,[Ke]:Bi,[Xe]:Xe},d=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Ag,fragmentShader:Rg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ae;g.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ce(g,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fn;let m=this.type;this.render=function(S,p,T){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;this.type===Ih&&(Rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fn);let I=s.getRenderTarget(),R=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),H=s.state;H.setBlending(On),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let D=m!==this.type;D&&p.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(W=>W.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,W=S.length;G<W;G++){let $=S[G],B=$.shadow;if(B===void 0){Rt("WebGLShadowMap:",$,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);let j=B.getFrameExtents();n.multiply(j),r.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/j.x),n.x=r.x*j.x,B.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/j.y),n.y=r.y*j.y,B.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===_s){if($.isPointLight){Rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new ri(n.x,n.y,{format:Ai,type:li,minFilter:se,magFilter:se,generateMipmaps:!1}),B.map.texture.name=$.name+".shadowMap",B.map.depthTexture=new tn(n.x,n.y,je),B.map.depthTexture.name=$.name+".shadowMapDepth",B.map.depthTexture.format=Ui,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=me,B.map.depthTexture.magFilter=me}else $.isPointLight?(B.map=new br(n.x),B.map.depthTexture=new er(n.x,Ei)):(B.map=new ri(n.x,n.y),B.map.depthTexture=new tn(n.x,n.y,Ei)),B.map.depthTexture.name=$.name+".shadowMap",B.map.depthTexture.format=Ui,this.type===Fn?(B.map.depthTexture.compareFunction=X?tc:jl,B.map.depthTexture.minFilter=se,B.map.depthTexture.magFilter=se):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=me,B.map.depthTexture.magFilter=me);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);let tt=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();$.isPointLight!==!0&&B.updateMatrices($,T);let _t=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:T.layers;for(let vt=0;vt<tt;vt++){let qt=B.getCamera(vt);if($.isPointLight){let K=B.camera,mt=B.matrix,Mt=$.distance||K.far;Mt!==K.far&&(K.far=Mt,K.updateProjectionMatrix()),Mr.setFromMatrixPosition($.matrixWorld),K.position.copy(Mr),mc.copy(K.position),mc.add(Cg[vt]),K.up.copy(Ig[vt]),K.lookAt(mc),K.updateMatrixWorld(),mt.makeTranslation(-Mr.x,-Mr.y,-Mr.z),Du.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Du,K.coordinateSystem,K.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,vt),s.clear();else{vt===0&&(s.setRenderTarget(B.map),s.clear());let K=B.getViewport(vt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),H.viewport(a)}i=B.getFrustum(vt),b(p,T,qt,$,_t,this.type)}B.isPointLightShadow!==!0&&this.type===_s&&y(B,T),B.needsUpdate=!1}m=this.type,x.needsUpdate=!1,s.setRenderTarget(I,R,N)};function y(S,p){let T=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new ri(n.x,n.y,{format:Ai,type:li}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(p,null,T,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(p,null,T,f,_,null)}function w(S,p,T,I){let R=null,N=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=T.isPointLight===!0?l:o,s.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let H=R.uuid,D=p.uuid,G=c[H];G===void 0&&(G={},c[H]=G);let W=G[D];W===void 0&&(W=R.clone(),G[D]=W,p.addEventListener("dispose",A)),R=W}if(R.visible=p.visible,R.wireframe=p.wireframe,I===_s?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:u[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let H=s.properties.get(R);H.light=T}return R}function b(S,p,T,I,R,N){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===_s)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let G=t.update(S),W=S.material;if(Array.isArray(W)){let $=G.groups;for(let B=0,j=$.length;B<j;B++){let X=$[B],tt=W[X.materialIndex];if(tt&&tt.visible){let _t=w(S,tt,I,N);S.onBeforeShadow(s,S,p,T,G,_t,X),s.renderBufferDirect(T,null,G,_t,S,X),S.onAfterShadow(s,S,p,T,G,_t,X)}}}else if(W.visible){let $=w(S,W,I,N);S.onBeforeShadow(s,S,p,T,G,$,null),s.renderBufferDirect(T,null,G,$,S,null),S.onAfterShadow(s,S,p,T,G,$,null)}}let D=S.children;for(let G=0,W=D.length;G<W;G++)b(D[G],p,T,I,R,N)}function A(S){S.target.removeEventListener("dispose",A);for(let T in c){let I=c[T],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Lg(s,t){function e(){let C=!1,q=new kt,it=null,st=new kt(0,0,0,0);return{setMask:function(ut){it!==ut&&!C&&(s.colorMask(ut,ut,ut,ut),it=ut)},setLocked:function(ut){C=ut},setClear:function(ut,dt,Dt,nt,Ht){Ht===!0&&(ut*=nt,dt*=nt,Dt*=nt),q.set(ut,dt,Dt,nt),st.equals(q)===!1&&(s.clearColor(ut,dt,Dt,nt),st.copy(q))},reset:function(){C=!1,it=null,st.set(-1,0,0,0)}}}function i(){let C=!1,q=!1,it=null,st=null,ut=null;return{setReversed:function(dt){if(q!==dt){let Dt=t.get("EXT_clip_control");dt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),q=dt;let nt=ut;ut=null,this.setClear(nt)}},getReversed:function(){return q},setTest:function(dt){dt?gt(s.DEPTH_TEST):zt(s.DEPTH_TEST)},setMask:function(dt){it!==dt&&!C&&(s.depthMask(dt),it=dt)},setFunc:function(dt){if(q&&(dt=lu[dt]),st!==dt){switch(dt){case ha:s.depthFunc(s.NEVER);break;case as:s.depthFunc(s.ALWAYS);break;case ua:s.depthFunc(s.LESS);break;case os:s.depthFunc(s.LEQUAL);break;case da:s.depthFunc(s.EQUAL);break;case fa:s.depthFunc(s.GEQUAL);break;case pa:s.depthFunc(s.GREATER);break;case ma:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}st=dt}},setLocked:function(dt){C=dt},setClear:function(dt){ut!==dt&&(ut=dt,q&&(dt=1-dt),s.clearDepth(dt))},reset:function(){C=!1,it=null,st=null,ut=null,q=!1}}}function n(){let C=!1,q=null,it=null,st=null,ut=null,dt=null,Dt=null,nt=null,Ht=null;return{setTest:function(Tt){C||(Tt?gt(s.STENCIL_TEST):zt(s.STENCIL_TEST))},setMask:function(Tt){q!==Tt&&!C&&(s.stencilMask(Tt),q=Tt)},setFunc:function(Tt,ft,Vt){(it!==Tt||st!==ft||ut!==Vt)&&(s.stencilFunc(Tt,ft,Vt),it=Tt,st=ft,ut=Vt)},setOp:function(Tt,ft,Vt){(dt!==Tt||Dt!==ft||nt!==Vt)&&(s.stencilOp(Tt,ft,Vt),dt=Tt,Dt=ft,nt=Vt)},setLocked:function(Tt){C=Tt},setClear:function(Tt){Ht!==Tt&&(s.clearStencil(Tt),Ht=Tt)},reset:function(){C=!1,q=null,it=null,st=null,ut=null,dt=null,Dt=null,nt=null,Ht=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],_=null,x=!1,m=null,y=null,w=null,b=null,A=null,S=null,p=null,T=new It(0,0,0),I=0,R=!1,N=null,H=null,D=null,G=null,W=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,j=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=j>=2);let tt=null,_t={},vt=s.getParameter(s.SCISSOR_BOX),qt=s.getParameter(s.VIEWPORT),K=new kt().fromArray(vt),mt=new kt().fromArray(qt);function Mt(C,q,it,st){let ut=new Uint8Array(4),dt=s.createTexture();s.bindTexture(C,dt),s.texParameteri(C,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(C,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<it;Dt++)C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY?s.texImage3D(q,0,s.RGBA,1,1,st,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(q+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return dt}let Ct={};Ct[s.TEXTURE_2D]=Mt(s.TEXTURE_2D,s.TEXTURE_2D,1),Ct[s.TEXTURE_CUBE_MAP]=Mt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[s.TEXTURE_2D_ARRAY]=Mt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ct[s.TEXTURE_3D]=Mt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(s.DEPTH_TEST),a.setFunc(os),de(!1),xi(Dl),gt(s.CULL_FACE),xe(On);function gt(C){h[C]!==!0&&(s.enable(C),h[C]=!0)}function zt(C){h[C]!==!1&&(s.disable(C),h[C]=!1)}function we(C,q){return C===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===q&&d[s.READ_FRAMEBUFFER]===q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,q),d[s.DRAW_FRAMEBUFFER]=q,d[s.READ_FRAMEBUFFER]=q,!0):d[C]===q?!1:(s.bindFramebuffer(C,q),d[C]=q,!0)}function Pt(C){return C===s.FRAMEBUFFER&&(C=s.DRAW_FRAMEBUFFER),d[C]||null}function ee(C,q){let it=g,st=!1;if(C){it=f.get(q),it===void 0&&(it=[],f.set(q,it));let ut=C.textures;if(it.length!==ut.length||it[0]!==s.COLOR_ATTACHMENT0){for(let dt=0,Dt=ut.length;dt<Dt;dt++)it[dt]=s.COLOR_ATTACHMENT0+dt;it.length=ut.length,st=!0}}else it[0]!==s.BACK&&(it[0]=s.BACK,st=!0);st&&s.drawBuffers(it)}function ue(C){return _!==C?(s.useProgram(C),_=C,!0):!1}let Zt={[Bn]:s.FUNC_ADD,[Ph]:s.FUNC_SUBTRACT,[Lh]:s.FUNC_REVERSE_SUBTRACT};Zt[Dh]=s.MIN,Zt[Nh]=s.MAX;let Be={[ka]:s.ZERO,[dr]:s.ONE,[Uh]:s.SRC_COLOR,[Ol]:s.SRC_ALPHA,[Hh]:s.SRC_ALPHA_SATURATE,[zh]:s.DST_COLOR,[Oh]:s.DST_ALPHA,[Fh]:s.ONE_MINUS_SRC_COLOR,[fr]:s.ONE_MINUS_SRC_ALPHA,[kh]:s.ONE_MINUS_DST_COLOR,[Bh]:s.ONE_MINUS_DST_ALPHA,[Gh]:s.CONSTANT_COLOR,[Vh]:s.ONE_MINUS_CONSTANT_COLOR,[Wh]:s.CONSTANT_ALPHA,[Xh]:s.ONE_MINUS_CONSTANT_ALPHA};function xe(C,q,it,st,ut,dt,Dt,nt,Ht,Tt){if(C===On){x===!0&&(zt(s.BLEND),x=!1);return}if(x===!1&&(gt(s.BLEND),x=!0),C!==za){if(C!==m||Tt!==R){if((y!==Bn||A!==Bn)&&(s.blendEquation(s.FUNC_ADD),y=Bn,A=Bn),Tt)switch(C){case vs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nl:s.blendFunc(s.ONE,s.ONE);break;case Ul:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Fl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Nt("WebGLState: Invalid blending: ",C);break}else switch(C){case vs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ul:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fl:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",C);break}w=null,b=null,S=null,p=null,T.set(0,0,0),I=0,m=C,R=Tt}return}ut=ut||q,dt=dt||it,Dt=Dt||st,(q!==y||ut!==A)&&(s.blendEquationSeparate(Zt[q],Zt[ut]),y=q,A=ut),(it!==w||st!==b||dt!==S||Dt!==p)&&(s.blendFuncSeparate(Be[it],Be[st],Be[dt],Be[Dt]),w=it,b=st,S=dt,p=Dt),(nt.equals(T)===!1||Ht!==I)&&(s.blendColor(nt.r,nt.g,nt.b,Ht),T.copy(nt),I=Ht),m=C,R=!1}function ui(C,q){C.side===Xe?zt(s.CULL_FACE):gt(s.CULL_FACE);let it=C.side===Ke;q&&(it=!it),de(it),C.blending===vs&&C.transparent===!1?xe(On):xe(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let st=C.stencilWrite;o.setTest(st),st&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ii(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?gt(s.SAMPLE_ALPHA_TO_COVERAGE):zt(s.SAMPLE_ALPHA_TO_COVERAGE)}function de(C){N!==C&&(C?s.frontFace(s.CW):s.frontFace(s.CCW),N=C)}function xi(C){C!==Rh?(gt(s.CULL_FACE),C!==H&&(C===Dl?s.cullFace(s.BACK):C===Ch?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):zt(s.CULL_FACE),H=C}function ze(C){C!==D&&(B&&s.lineWidth(C),D=C)}function ii(C,q,it){C?(gt(s.POLYGON_OFFSET_FILL),(G!==q||W!==it)&&(G=q,W=it,a.getReversed()&&(q=-q,it=-it),s.polygonOffset(q,it))):zt(s.POLYGON_OFFSET_FILL)}function di(C){C?gt(s.SCISSOR_TEST):zt(s.SCISSOR_TEST)}function fi(C){C===void 0&&(C=s.TEXTURE0+$-1),tt!==C&&(s.activeTexture(C),tt=C)}function L(C,q,it){it===void 0&&(tt===null?it=s.TEXTURE0+$-1:it=tt);let st=_t[it];st===void 0&&(st={type:void 0,texture:void 0},_t[it]=st),(st.type!==C||st.texture!==q)&&(tt!==it&&(s.activeTexture(it),tt=it),s.bindTexture(C,q||Ct[C]),st.type=C,st.texture=q)}function pi(){let C=_t[tt];C!==void 0&&C.type!==void 0&&(s.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function fe(){try{s.compressedTexImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function pe(){try{s.compressedTexImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function ot(){try{s.texSubImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function Re(){try{s.texSubImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function Lt(){try{s.compressedTexSubImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function Ot(){try{s.compressedTexSubImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function E(){try{s.texStorage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function v(){try{s.texStorage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function F(){try{s.texImage2D(...arguments)}catch(C){Nt("WebGLState:",C)}}function et(){try{s.texImage3D(...arguments)}catch(C){Nt("WebGLState:",C)}}function Q(C){return u[C]!==void 0?u[C]:s.getParameter(C)}function rt(C,q){u[C]!==q&&(s.pixelStorei(C,q),u[C]=q)}function lt(C){K.equals(C)===!1&&(s.scissor(C.x,C.y,C.z,C.w),K.copy(C))}function Y(C){mt.equals(C)===!1&&(s.viewport(C.x,C.y,C.z,C.w),mt.copy(C))}function Z(C,q){let it=c.get(q);it===void 0&&(it=new WeakMap,c.set(q,it));let st=it.get(C);st===void 0&&(st=s.getUniformBlockIndex(q,C.name),s.uniformBlockBinding(q,st,st),it.set(C,st))}function at(C,q,it){let ut=c.get(q).get(C);l[ut]!==it&&(s.bindBufferBase(s.UNIFORM_BUFFER,ut,it),l[ut]=it)}function yt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,_t={},d={},l={},f=new WeakMap,g=[],_=null,x=!1,m=null,y=null,w=null,b=null,A=null,S=null,p=null,T=new It(0,0,0),I=0,R=!1,N=null,H=null,D=null,G=null,W=null,K.set(0,0,s.canvas.width,s.canvas.height),mt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:zt,bindFramebuffer:we,getBoundFramebuffer:Pt,drawBuffers:ee,useProgram:ue,setBlending:xe,setMaterial:ui,setFlipSided:de,setCullFace:xi,setLineWidth:ze,setPolygonOffset:ii,setScissorTest:di,activeTexture:fi,bindTexture:L,unbindTexture:pi,compressedTexImage2D:fe,compressedTexImage3D:pe,texImage2D:F,texImage3D:et,pixelStorei:rt,getParameter:Q,updateUBOMapping:Z,uniformBlockBinding:at,texStorage2D:E,texStorage3D:v,texSubImage2D:ot,texSubImage3D:Re,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Ot,scissor:lt,viewport:Y,reset:yt}}function Dg(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(E=>g.delete(E)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,v){return x?new OffscreenCanvas(E,v):Ws("canvas")}function y(E,v,F){let et=1,Q=Ot(E);if((Q.width>F||Q.height>F)&&(et=F/Math.max(Q.width,Q.height)),et<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let rt=Math.floor(et*Q.width),lt=Math.floor(et*Q.height);d===void 0&&(d=m(rt,lt));let Y=v?m(rt,lt):d;return Y.width=rt,Y.height=lt,Y.getContext("2d").drawImage(E,0,0,rt,lt),Rt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+rt+"x"+lt+")."),Y}else return"data"in E&&Rt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function w(E){return E.type===je&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function b(E){s.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(E,v,F,et,Q,rt=!1){if(E!==null){if(s[E]!==void 0)return s[E];Rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let lt;et&&(lt=t.get("EXT_texture_norm16"),lt||Rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=v;if(v===s.RED&&(F===s.FLOAT&&(Y=s.R32F),F===s.HALF_FLOAT&&(Y=s.R16F),F===s.UNSIGNED_BYTE&&(Y=s.R8),F===s.UNSIGNED_SHORT&&lt&&(Y=lt.R16_EXT),F===s.SHORT&&lt&&(Y=lt.R16_SNORM_EXT)),v===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.R8UI),F===s.UNSIGNED_SHORT&&(Y=s.R16UI),F===s.UNSIGNED_INT&&(Y=s.R32UI),F===s.BYTE&&(Y=s.R8I),F===s.SHORT&&(Y=s.R16I),F===s.INT&&(Y=s.R32I)),v===s.RG&&(F===s.FLOAT&&(Y=s.RG32F),F===s.HALF_FLOAT&&(Y=s.RG16F),F===s.UNSIGNED_BYTE&&(Y=s.RG8),F===s.UNSIGNED_SHORT&&lt&&(Y=lt.RG16_EXT),F===s.SHORT&&lt&&(Y=lt.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RG8UI),F===s.UNSIGNED_SHORT&&(Y=s.RG16UI),F===s.UNSIGNED_INT&&(Y=s.RG32UI),F===s.BYTE&&(Y=s.RG8I),F===s.SHORT&&(Y=s.RG16I),F===s.INT&&(Y=s.RG32I)),v===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),F===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),F===s.UNSIGNED_INT&&(Y=s.RGB32UI),F===s.BYTE&&(Y=s.RGB8I),F===s.SHORT&&(Y=s.RGB16I),F===s.INT&&(Y=s.RGB32I)),v===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),F===s.UNSIGNED_INT&&(Y=s.RGBA32UI),F===s.BYTE&&(Y=s.RGBA8I),F===s.SHORT&&(Y=s.RGBA16I),F===s.INT&&(Y=s.RGBA32I)),v===s.RGB&&(F===s.UNSIGNED_SHORT&&lt&&(Y=lt.RGB16_EXT),F===s.SHORT&&lt&&(Y=lt.RGB16_SNORM_EXT),F===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),F===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),v===s.RGBA){let Z=rt?Vs:Kt.getTransfer(Q);F===s.FLOAT&&(Y=s.RGBA32F),F===s.HALF_FLOAT&&(Y=s.RGBA16F),F===s.UNSIGNED_BYTE&&(Y=Z===te?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT&&lt&&(Y=lt.RGBA16_EXT),F===s.SHORT&&lt&&(Y=lt.RGBA16_SNORM_EXT),F===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function p(E,v){let F;return E?v===null||v===Ei||v===Hn?F=s.DEPTH24_STENCIL8:v===je?F=s.DEPTH32F_STENCIL8:v===ys&&(F=s.DEPTH24_STENCIL8,Rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ei||v===Hn?F=s.DEPTH_COMPONENT24:v===je?F=s.DEPTH_COMPONENT32F:v===ys&&(F=s.DEPTH_COMPONENT16),F}function T(E,v){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==me&&E.minFilter!==se?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function I(E){let v=new WeakRef(E);i.get(E).__ref=v,g.add(v),_.register(E,v,v)}function R(E){let v=i.get(E).__ref;v!==void 0&&(g.delete(v),_.unregister(v))}function N(E){D(E.target)}function H(E){G(E.target)}function D(E){E.removeEventListener("dispose",N),R(E),$(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function G(E){E.removeEventListener("dispose",H),R(E),j(E)}function W(){for(let E of g){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?G(v):D(v))}g.clear(),u.clear()}function $(E){let v=i.get(E);if(v.__webglInit===void 0)return;let F=E.source,et=f.get(F);if(et){let Q=et[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(E),Object.keys(et).length===0&&f.delete(F)}i.remove(E)}function B(E){let v=i.get(E);s.deleteTexture(v.__webglTexture);let F=E.source,et=f.get(F);delete et[v.__cacheKey],a.memory.textures--}function j(E){let v=i.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let F=E.depthTexture;if(F&&F.renderTarget===E&&D(F),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let rt=0;rt<v.__webglFramebuffer[Q].length;rt++)s.deleteFramebuffer(v.__webglFramebuffer[Q][rt]);else s.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)s.deleteFramebuffer(v.__webglFramebuffer[Q]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let et=E.textures;for(let Q=0,rt=et.length;Q<rt;Q++){let lt=i.get(et[Q]);lt.__webglTexture&&(s.deleteTexture(lt.__webglTexture),a.memory.textures--),i.remove(et[Q])}i.remove(E)}let X=0;function tt(){X=0}function _t(){return X}function vt(E){X=E}function qt(){let E=X;return E>=n.maxTextures&&Rt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,E}function K(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function mt(E,v){let F=i.get(E);if(E.isVideoTexture&&Re(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){let et=E.image;if(et===null)Rt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Rt("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(F,E,v);return}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+v)}function Mt(E,v){let F=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){xe(F,E,v);return}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+v)}function Ct(E,v){let F=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){xe(F,E,v);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+v)}function gt(E,v){let F=i.get(E);if(E.version>0&&F.__version!==E.version){ui(F,E,v);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+v)}let zt={[ls]:s.REPEAT,[Di]:s.CLAMP_TO_EDGE,[ga]:s.MIRRORED_REPEAT},we={[me]:s.NEAREST,[Ha]:s.NEAREST_MIPMAP_NEAREST,[ql]:s.NEAREST_MIPMAP_LINEAR,[se]:s.LINEAR,[Jh]:s.LINEAR_MIPMAP_NEAREST,[oi]:s.LINEAR_MIPMAP_LINEAR},Pt={[jh]:s.NEVER,[ec]:s.ALWAYS,[tu]:s.LESS,[jl]:s.LEQUAL,[eu]:s.EQUAL,[tc]:s.GEQUAL,[iu]:s.GREATER,[nu]:s.NOTEQUAL};function ee(E,v){let F=v.magFilter,et=v.minFilter;if(v.type===je&&v.format!==Ui&&v.format!==ki&&t.has("OES_texture_float_linear")===!1&&((F!==me||et!==me&&et!==Ha)&&Ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=me,et=et!==me&&et!==se&&v.mipmaps.length>0?Ha:me),s.texParameteri(E,s.TEXTURE_WRAP_S,zt[v.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,zt[v.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,zt[v.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,we[F]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,we[et]),v.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,Pt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===me||v.minFilter!==ql&&v.minFilter!==oi||v.type===je&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,n.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ue(E,v){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",N),I(v));let et=v.source,Q=f.get(et);Q===void 0&&(Q={},f.set(et,Q));let rt=K(v);if(rt!==E.__cacheKey){Q[rt]===void 0&&(Q[rt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Q[rt].usedTimes++;let lt=Q[E.__cacheKey];lt!==void 0&&(Q[E.__cacheKey].usedTimes--,lt.usedTimes===0&&B(v)),E.__cacheKey=rt,E.__webglTexture=Q[rt].texture}return F}function Zt(E,v,F){return Math.floor(Math.floor(E/F)/v)}function Be(E,v,F,et){let rt=E.updateRanges;if(rt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,F,et,v.data);else{rt.sort((yt,C)=>yt.start-C.start);let lt=0;for(let yt=1;yt<rt.length;yt++){let C=rt[lt],q=rt[yt],it=C.start+C.count,st=Zt(q.start,v.width,4),ut=Zt(C.start,v.width,4);q.start<=it+1&&st===ut&&Zt(q.start+q.count-1,v.width,4)===st?C.count=Math.max(C.count,q.start+q.count-C.start):(++lt,rt[lt]=q)}rt.length=lt+1;let Y=e.getParameter(s.UNPACK_ROW_LENGTH),Z=e.getParameter(s.UNPACK_SKIP_PIXELS),at=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let yt=0,C=rt.length;yt<C;yt++){let q=rt[yt],it=Math.floor(q.start/4),st=Math.ceil(q.count/4),ut=it%v.width,dt=Math.floor(it/v.width),Dt=st,nt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(s.TEXTURE_2D,0,ut,dt,Dt,nt,F,et,v.data)}E.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Y),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(s.UNPACK_SKIP_ROWS,at)}}function xe(E,v,F){let et=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(et=s.TEXTURE_3D);let Q=ue(E,v),rt=v.source;e.bindTexture(et,E.__webglTexture,s.TEXTURE0+F);let lt=i.get(rt);if(rt.version!==lt.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+F),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let nt=Kt.getPrimaries(Kt.workingColorSpace),Ht=v.colorSpace===ci?null:Kt.getPrimaries(v.colorSpace),Tt=v.colorSpace===ci||nt===Ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=y(v.image,!1,n.maxTextureSize);Z=Lt(v,Z);let at=r.convert(v.format,v.colorSpace),yt=r.convert(v.type),C=S(v.internalFormat,at,yt,v.normalized,v.colorSpace,v.isVideoTexture);ee(et,v);let q,it=v.mipmaps,st=v.isVideoTexture!==!0,ut=lt.__version===void 0||Q===!0,dt=rt.dataReady,Dt=T(v,Z);if(v.isDepthTexture)C=p(v.format===ki,v.type),ut&&(st?e.texStorage2D(s.TEXTURE_2D,1,C,Z.width,Z.height):e.texImage2D(s.TEXTURE_2D,0,C,Z.width,Z.height,0,at,yt,null));else if(v.isDataTexture)if(it.length>0){st&&ut&&e.texStorage2D(s.TEXTURE_2D,Dt,C,it[0].width,it[0].height);for(let nt=0,Ht=it.length;nt<Ht;nt++)q=it[nt],st?dt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,q.width,q.height,at,yt,q.data):e.texImage2D(s.TEXTURE_2D,nt,C,q.width,q.height,0,at,yt,q.data);v.generateMipmaps=!1}else st?(ut&&e.texStorage2D(s.TEXTURE_2D,Dt,C,Z.width,Z.height),dt&&Be(v,Z,at,yt)):e.texImage2D(s.TEXTURE_2D,0,C,Z.width,Z.height,0,at,yt,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){st&&ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,C,it[0].width,it[0].height,Z.depth);for(let nt=0,Ht=it.length;nt<Ht;nt++)if(q=it[nt],v.format!==Me)if(at!==null)if(st){if(dt)if(v.layerUpdates.size>0){let Tt=lc(q.width,q.height,v.format,v.type);for(let ft of v.layerUpdates){let Vt=q.data.subarray(ft*Tt/q.data.BYTES_PER_ELEMENT,(ft+1)*Tt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,ft,q.width,q.height,1,at,Vt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,Z.depth,at,q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,nt,C,q.width,q.height,Z.depth,0,q.data,0,0);else Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,Z.depth,at,yt,q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,nt,C,q.width,q.height,Z.depth,0,at,yt,q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{st&&ut&&e.texStorage2D(s.TEXTURE_2D,Dt,C,it[0].width,it[0].height);for(let nt=0,Ht=it.length;nt<Ht;nt++)q=it[nt],v.format!==Me?at!==null?st?dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,nt,0,0,q.width,q.height,at,q.data):e.compressedTexImage2D(s.TEXTURE_2D,nt,C,q.width,q.height,0,q.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?dt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,q.width,q.height,at,yt,q.data):e.texImage2D(s.TEXTURE_2D,nt,C,q.width,q.height,0,at,yt,q.data)}else if(v.isDataArrayTexture)if(st){if(ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Dt,C,Z.width,Z.height,Z.depth),dt)if(v.layerUpdates.size>0){let nt=lc(Z.width,Z.height,v.format,v.type);for(let Ht of v.layerUpdates){let Tt=Z.data.subarray(Ht*nt/Z.data.BYTES_PER_ELEMENT,(Ht+1)*nt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ht,Z.width,Z.height,1,at,yt,Tt)}v.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,at,yt,Z.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,C,Z.width,Z.height,Z.depth,0,at,yt,Z.data);else if(v.isData3DTexture)st?(ut&&e.texStorage3D(s.TEXTURE_3D,Dt,C,Z.width,Z.height,Z.depth),dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,at,yt,Z.data)):e.texImage3D(s.TEXTURE_3D,0,C,Z.width,Z.height,Z.depth,0,at,yt,Z.data);else if(v.isFramebufferTexture){if(ut)if(st)e.texStorage2D(s.TEXTURE_2D,Dt,C,Z.width,Z.height);else{let nt=Z.width,Ht=Z.height;for(let Tt=0;Tt<Dt;Tt++)e.texImage2D(s.TEXTURE_2D,Tt,C,nt,Ht,0,at,yt,null),nt>>=1,Ht>>=1}}else if(v.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let nt=s.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==nt){nt.appendChild(Z),u.add(v),nt.onpaint=Vt=>{let Te=Vt.changedElements;for(let _i of u)Te.includes(_i.image)&&(_i.needsUpdate=!0)},nt.requestPaint();return}let Ht;try{Ht=nt.getElementImageDefaultSize(Z)}catch(Vt){if(Vt.name!=="InvalidStateError")throw Vt;nt.requestPaint();return}let Tt=Math.ceil(Ht.width),ft=Math.ceil(Ht.height);if(Tt===0||ft===0)return;(ut||E.__width!==Tt||E.__height!==ft)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Tt,ft,0,s.RGBA,s.UNSIGNED_BYTE,null),E.__width=Tt,E.__height=ft),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Z,{width:Tt,height:ft}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(it.length>0){if(st&&ut){let nt=Ot(it[0]);e.texStorage2D(s.TEXTURE_2D,Dt,C,nt.width,nt.height)}for(let nt=0,Ht=it.length;nt<Ht;nt++)q=it[nt],st?dt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,at,yt,q):e.texImage2D(s.TEXTURE_2D,nt,C,at,yt,q);v.generateMipmaps=!1}else if(st){if(ut){let nt=Ot(Z);e.texStorage2D(s.TEXTURE_2D,Dt,C,nt.width,nt.height)}dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at,yt,Z)}else e.texImage2D(s.TEXTURE_2D,0,C,at,yt,Z);w(v)&&v.mipmapsAutoUpdate===!0&&b(et),lt.__version=rt.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function ui(E,v,F){if(v.image.length!==6)return;let et=ue(E,v),Q=v.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+F);let rt=i.get(Q);if(Q.version!==rt.__version||et===!0){e.activeTexture(s.TEXTURE0+F);let lt=Kt.getPrimaries(Kt.workingColorSpace),Y=v.colorSpace===ci?null:Kt.getPrimaries(v.colorSpace),Z=v.colorSpace===ci||lt===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let at=v.isCompressedTexture||v.image[0].isCompressedTexture,yt=v.image[0]&&v.image[0].isDataTexture,C=[];for(let ft=0;ft<6;ft++)!at&&!yt?C[ft]=y(v.image[ft],!0,n.maxCubemapSize):C[ft]=yt?v.image[ft].image:v.image[ft],C[ft]=Lt(v,C[ft]);let q=C[0],it=r.convert(v.format,v.colorSpace),st=r.convert(v.type),ut=S(v.internalFormat,it,st,v.normalized,v.colorSpace),dt=v.isVideoTexture!==!0,Dt=rt.__version===void 0||et===!0,nt=Q.dataReady,Ht=T(v,q);ee(s.TEXTURE_CUBE_MAP,v);let Tt;if(v.isDepthTexture){if(ut=p(v.format===ki,v.type),Dt)if(dt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ut,q.width,q.height);else for(let ft=0;ft<6;ft++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ut,q.width,q.height,0,it,st,null)}else if(at){dt&&Dt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ht,ut,q.width,q.height);for(let ft=0;ft<6;ft++){Tt=C[ft].mipmaps;for(let Vt=0;Vt<Tt.length;Vt++){let Te=Tt[Vt];v.format!==Me?it!==null?dt?nt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt,0,0,Te.width,Te.height,it,Te.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt,ut,Te.width,Te.height,0,Te.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt,0,0,Te.width,Te.height,it,st,Te.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt,ut,Te.width,Te.height,0,it,st,Te.data)}}}else{if(Tt=v.mipmaps,dt&&Dt){Tt.length>0&&Ht++;let ft=Ot(C[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ht,ut,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(yt){dt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,C[ft].width,C[ft].height,it,st,C[ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ut,C[ft].width,C[ft].height,0,it,st,C[ft].data);for(let Vt=0;Vt<Tt.length;Vt++){let _i=Tt[Vt].image[ft].image;dt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt+1,0,0,_i.width,_i.height,it,st,_i.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt+1,ut,_i.width,_i.height,0,it,st,_i.data)}}else{dt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,it,st,C[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ut,it,st,C[ft]);for(let Vt=0;Vt<Tt.length;Vt++){let Te=Tt[Vt];dt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt+1,0,0,it,st,Te.image[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Vt+1,ut,it,st,Te.image[ft])}}}w(v)&&v.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),rt.__version=Q.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function de(E,v,F,et,Q,rt){let lt=r.convert(F.format,F.colorSpace),Y=r.convert(F.type),Z=S(F.internalFormat,lt,Y,F.normalized,F.colorSpace),at=i.get(v),yt=i.get(F);if(yt.__renderTarget=v,!at.__hasExternalTextures){let C=Math.max(1,v.width>>rt),q=Math.max(1,v.height>>rt);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,rt,Z,C,q,v.depth,0,lt,Y,null):e.texImage2D(Q,rt,Z,C,q,0,lt,Y,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),ot(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,Q,yt.__webglTexture,0,pe(v)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,Q,yt.__webglTexture,rt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function xi(E,v,F){if(s.bindRenderbuffer(s.RENDERBUFFER,E),v.depthBuffer){let et=v.depthTexture,Q=et&&et.isDepthTexture?et.type:null,rt=p(v.stencilBuffer,Q),lt=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ot(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pe(v),rt,v.width,v.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,pe(v),rt,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,rt,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,E)}else{let et=v.textures;for(let Q=0;Q<et.length;Q++){let rt=et[Q],lt=r.convert(rt.format,rt.colorSpace),Y=r.convert(rt.type),Z=S(rt.internalFormat,lt,Y,rt.normalized,rt.colorSpace);ot(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pe(v),Z,v.width,v.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,pe(v),Z,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,Z,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ze(E,v,F){let et=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(v.depthTexture);Q.__renderTarget=v;let rt=et?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||rt.width!==v.width||rt.height!==v.height)&&(rt.width=v.width,rt.height=v.height,v.depthTexture.needsUpdate=!0),et?gt(v.depthTexture,0):mt(v.depthTexture,0);let lt=Q.__webglTexture,Y=pe(v),Z=et?s.TEXTURE_CUBE_MAP_POSITIVE_X+F:s.TEXTURE_2D,at=v.depthTexture.format===ki?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ui)ot(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,Z,lt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,at,Z,lt,0);else if(v.depthTexture.format===ki)ot(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,Z,lt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,at,Z,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ii(E){let v=i.get(E),F=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let et=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),et){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,et.removeEventListener("dispose",Q)};et.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=et}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(F)for(let et=0;et<6;et++)ze(v.__webglFramebuffer[et],E,et);else E.texture.mipmaps.length>0?ze(v.__webglFramebuffer[0],E,0):ze(v.__webglFramebuffer,E,0);else if(F){v.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[et]),v.__webglDepthbuffer[et]===void 0)v.__webglDepthbuffer[et]=s.createRenderbuffer(),xi(v.__webglDepthbuffer[et],E,!1);else{let Q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,rt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),xi(v.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,rt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function di(E,v,F){let et=i.get(E);v!==void 0&&de(et.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&ii(E)}function fi(E){let v=E.texture,F=i.get(E),et=i.get(v);E.addEventListener("dispose",H),I(E);let Q=E.textures,rt=E.isWebGLCubeRenderTarget===!0,lt=Q.length>1;if(lt||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=v.version,a.memory.textures++),rt){F.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0){F.__webglFramebuffer[Y]=[];for(let Z=0;Z<v.mipmaps.length;Z++)F.__webglFramebuffer[Y][Z]=s.createFramebuffer()}else F.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(v.mipmaps.length>0){F.__webglFramebuffer=[];for(let Y=0;Y<v.mipmaps.length;Y++)F.__webglFramebuffer[Y]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(lt)for(let Y=0,Z=Q.length;Y<Z;Y++){let at=i.get(Q[Y]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&ot(E)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Y=0;Y<Q.length;Y++){let Z=Q[Y];F.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[Y]);let at=r.convert(Z.format,Z.colorSpace),yt=r.convert(Z.type),C=S(Z.internalFormat,at,yt,Z.normalized,Z.colorSpace,E.isXRRenderTarget===!0),q=pe(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,C,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,F.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),xi(F.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(rt){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),ee(s.TEXTURE_CUBE_MAP,v);for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)de(F.__webglFramebuffer[Y][Z],E,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else de(F.__webglFramebuffer[Y],E,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);w(v)?b(s.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let Y=0,Z=Q.length;Y<Z;Y++){let at=Q[Y],yt=i.get(at),C=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(C,yt.__webglTexture),ee(C,at),de(F.__webglFramebuffer,E,at,s.COLOR_ATTACHMENT0+Y,C,0),w(at)&&b(C)}e.unbindTexture()}else{let Y=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Y=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Y,et.__webglTexture),ee(Y,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)de(F.__webglFramebuffer[Z],E,v,s.COLOR_ATTACHMENT0,Y,Z);else de(F.__webglFramebuffer,E,v,s.COLOR_ATTACHMENT0,Y,0);w(v)?b(Y):v.mipmaps.length>0&&s.texParameteri(Y,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&ii(E)}function L(E){let v=E.textures;for(let F=0,et=v.length;F<et;F++){let Q=v[F];if(w(Q)&&Q.mipmapsAutoUpdate===!0){let rt=A(E),lt=i.get(Q).__webglTexture;e.bindTexture(rt,lt),b(rt),e.unbindTexture()}}}let pi=[];function fe(E){if(E.samples>0){if(ot(E)===!1){let v=E.textures,F=E.width,et=E.height,Q=s.COLOR_BUFFER_BIT,rt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=i.get(E),Y=v.length>1;if(Y)for(let at=0;at<v.length;at++)e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let at=0;at<v.length;at++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let yt=i.get(v[at]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,yt,0)}s.blitFramebuffer(0,0,F,et,0,0,F,et,Q,s.NEAREST),l===!0&&(pi.length=0,pi.push(s.COLOR_ATTACHMENT0+at),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&pi.push(rt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,pi))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let at=0;at<v.length;at++){e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let yt=i.get(v[at]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,yt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function pe(E){return Math.min(n.maxSamples,E.samples)}function ot(E){let v=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Re(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Lt(E,v){let F=E.colorSpace,et=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==Gs&&F!==ci&&(Kt.getTransfer(F)===te?(et!==Me||Q!==Qe)&&Rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",F)),v}function Ot(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=qt,this.resetTextureUnits=tt,this.getTextureUnits=_t,this.setTextureUnits=vt,this.setTexture2D=mt,this.setTexture2DArray=Mt,this.setTexture3D=Ct,this.setTextureCube=gt,this.rebindTextures=di,this.setupRenderTarget=fi,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=ii,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ot,this.dispose=W}function Ng(s,t){function e(i,n=ci){let r,a=Kt.getTransfer(n);if(i===Qe)return s.UNSIGNED_BYTE;if(i===Va)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Wa)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Jl)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Kl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yl)return s.BYTE;if(i===Zl)return s.SHORT;if(i===ys)return s.UNSIGNED_SHORT;if(i===Ga)return s.INT;if(i===Ei)return s.UNSIGNED_INT;if(i===je)return s.FLOAT;if(i===li)return s.HALF_FLOAT;if(i===$l)return s.ALPHA;if(i===Ql)return s.RGB;if(i===Me)return s.RGBA;if(i===Ui)return s.DEPTH_COMPONENT;if(i===ki)return s.DEPTH_STENCIL;if(i===Xa)return s.RED;if(i===qa)return s.RED_INTEGER;if(i===Ai)return s.RG;if(i===Ya)return s.RG_INTEGER;if(i===Za)return s.RGBA_INTEGER;if(i===mr||i===gr||i===xr||i===_r)if(a===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ja||i===Ka||i===$a||i===Qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ja||i===to||i===eo||i===io||i===no||i===vr||i===so)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ja||i===to)return a===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===eo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===io)return r.COMPRESSED_R11_EAC;if(i===no)return r.COMPRESSED_SIGNED_R11_EAC;if(i===vr)return r.COMPRESSED_RG11_EAC;if(i===so)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ro||i===ao||i===oo||i===lo||i===co||i===ho||i===uo||i===fo||i===po||i===mo||i===go||i===xo||i===_o||i===vo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ro)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ao)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===co)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ho)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===po)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===go)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_o)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yo||i===Mo||i===So)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===yo)return a===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===So)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bo||i===wo||i===yr||i===To)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===bo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===To)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Ug=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fg=`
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

}`,bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ir(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Oe({vertexShader:Ug,fragmentShader:Fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new en(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends Fi{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",x=new bc,m={},y=e.getContextAttributes(),w=null,b=null,A=[],S=[],p=new Bt,T=null,I=null,R=new Ue;R.viewport=new kt;let N=new Ue;N.viewport=new kt;let H=[R,N],D=new Oa,G=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let mt=A[K];return mt===void 0&&(mt=new ds,A[K]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(K){let mt=A[K];return mt===void 0&&(mt=new ds,A[K]=mt),mt.getGripSpace()},this.getHand=function(K){let mt=A[K];return mt===void 0&&(mt=new ds,A[K]=mt),mt.getHandSpace()};function $(K){let mt=S.indexOf(K.inputSource);if(mt===-1)return;let Mt=A[mt];Mt!==void 0&&(Mt.update(K.inputSource,K.frame,c||a),Mt.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){n.removeEventListener("select",$),n.removeEventListener("selectstart",$),n.removeEventListener("selectend",$),n.removeEventListener("squeeze",$),n.removeEventListener("squeezestart",$),n.removeEventListener("squeezeend",$),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",j);for(let K=0;K<A.length;K++){let mt=S[K];mt!==null&&(S[K]=null,A[K].disconnect(mt))}G=null,W=null,x.reset();for(let K in m)delete m[K];if(t.setRenderTarget(w),f=null,d=null,u=null,n=null,b=null,qt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(p.width,p.height,!1),I!==null){let K=I.camera;K.fov=I.fov,K.zoom=I.zoom,K.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(w=t.getRenderTarget(),n.addEventListener("select",$),n.addEventListener("selectstart",$),n.addEventListener("selectend",$),n.addEventListener("squeeze",$),n.addEventListener("squeezestart",$),n.addEventListener("squeezeend",$),n.addEventListener("end",B),n.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(p),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Ct=null,gt=null;y.depth&&(gt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=y.stencil?ki:Ui,Ct=y.stencil?Hn:Ei);let zt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(zt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new ri(d.textureWidth,d.textureHeight,{format:Me,type:Qe,depthTexture:new tn(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,Mt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ri(f.framebufferWidth,f.framebufferHeight,{format:Me,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),qt.setContext(n),qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(K){for(let mt=0;mt<K.removed.length;mt++){let Mt=K.removed[mt],Ct=S.indexOf(Mt);Ct>=0&&(S[Ct]=null,A[Ct].disconnect(Mt))}for(let mt=0;mt<K.added.length;mt++){let Mt=K.added[mt],Ct=S.indexOf(Mt);if(Ct===-1){for(let zt=0;zt<A.length;zt++)if(zt>=S.length){S.push(Mt),Ct=zt;break}else if(S[zt]===null){S[zt]=Mt,Ct=zt;break}if(Ct===-1)break}let gt=A[Ct];gt&&gt.connect(Mt)}}function X(K,mt){mt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(mt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let mt=K.near,Mt=K.far;x.texture!==null&&(x.depthNear>0&&(mt=x.depthNear),x.depthFar>0&&(Mt=x.depthFar)),D.near=N.near=R.near=mt,D.far=N.far=R.far=Mt,(G!==D.near||W!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,W=D.far),D.layers.mask=K.layers.mask|6,R.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let Ct=K.parent,gt=D.cameras;X(D,Ct);for(let zt=0;zt<gt.length;zt++)X(gt[zt],Ct);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&K.isPerspectiveCamera&&(I={camera:K,fov:K.fov,zoom:K.zoom}),tt(K,D,Ct)};function tt(K,mt,Mt){Mt===null?K.matrix.copy(mt.matrixWorld):(K.matrix.copy(Mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(mt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(mt.projectionMatrix),K.projectionMatrixInverse.copy(mt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=_a*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(D)},this.getCameraTexture=function(K){return m[K]};let _t=null;function vt(K,mt){if(h=mt.getViewerPose(c||a),g=mt,h!==null){let Mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Ct=!1;Mt.length!==D.cameras.length&&(D.cameras.length=0,Ct=!0);for(let Pt=0;Pt<Mt.length;Pt++){let ee=Mt[Pt],ue=null;if(f!==null)ue=f.getViewport(ee);else{let Be=u.getViewSubImage(d,ee);ue=Be.viewport,Pt===0&&(t.setRenderTargetTextures(b,Be.colorTexture,Be.depthStencilTexture),t.setRenderTarget(b))}let Zt=H[Pt];Zt===void 0&&(Zt=new Ue,Zt.layers.enable(Pt),Zt.viewport=new kt,H[Pt]=Zt),Zt.matrix.fromArray(ee.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(ee.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(ue.x,ue.y,ue.width,ue.height),Pt===0&&(D.matrix.copy(Zt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ct===!0&&D.cameras.push(Zt)}let gt=n.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Pt=u.getDepthInformation(Mt[0]);Pt&&Pt.isValid&&Pt.texture&&x.init(Pt,n.renderState)}if(gt&&gt.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let Pt=0;Pt<Mt.length;Pt++){let ee=Mt[Pt].camera;if(ee){let ue=m[ee];ue||(ue=new ir,m[ee]=ue);let Zt=u.getCameraImage(ee);ue.sourceTexture=Zt}}}}for(let Mt=0;Mt<A.length;Mt++){let Ct=S[Mt],gt=A[Mt];Ct!==null&&gt!==void 0&&gt.update(Ct,mt,c||a)}_t&&_t(K,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),g=null}let qt=new Nu;qt.setAnimationLoop(vt),this.setAnimationLoop=function(K){_t=K},this.dispose=function(){}}},Og=new Gt,Wu=new Ft;Wu.set(-1,0,0,0,1,0,0,0,1);function Bg(s,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,rc(s)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function n(x,m,y,w,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),d(x,m),m.isMeshPhysicalMaterial&&f(x,m,b)):m.isMeshMatcapMaterial?(r(x,m),g(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),_(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,y,w):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Ke&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Ke&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let y=t.get(m),w=y.envMap,b=y.envMapRotation;w&&(x.envMap.value=w,x.envMapRotation.value.setFromMatrix4(Og.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Wu),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,y,w){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*y,x.scale.value=w*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function d(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function f(x,m,y){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ke&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,m){m.matcap&&(x.matcap.value=m.matcap)}function _(x,m){let y=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function zg(s,t,e,i){let n={},r={};function a(y,w){let b=w.program;i.uniformBlockBinding(y,b,n[y.id])}function o(y,w){let b=n[y.id];b===void 0&&(g(y),b=l(y),n[y.id]=b,y.addEventListener("dispose",x));let A=w.program;i.updateUBOMapping(y,A);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let w=s.createBuffer(),b=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,b,A),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(y){let w=n[y.id],b=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let S=0,p=b.length;S<p;S++){let T=b[S];if(Array.isArray(T))for(let I=0,R=T.length;I<R;I++)h(T[I],S,I,A);else h(T,S,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,w,b,A){if(d(y,w,b,A)===!0){let S=y.__offset,p=y.value;if(Array.isArray(p)){let T=0;for(let I=0;I<p.length;I++){let R=p[I],N=_(R,!0);u(R,y.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,y.__data)}}function u(y,w,b){typeof y=="number"||typeof y=="boolean"?w[b]=y:y.isMatrix3?(w[b]=y.elements[0],w[b+1]=y.elements[1],w[b+2]=y.elements[2],w[b+3]=0,w[b+4]=y.elements[3],w[b+5]=y.elements[4],w[b+6]=y.elements[5],w[b+7]=0,w[b+8]=y.elements[6],w[b+9]=y.elements[7],w[b+10]=y.elements[8],w[b+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-b),b):y.toArray(w,b)}function d(y,w,b,A){let S=y.value,p=w+"_"+b;if(Array.isArray(S)){A[p]===void 0&&(A[p]=[]);let T=A[p],I=!1;for(let R=0;R<S.length;R++)f(S[R],T,R)===!0&&(I=!0);return I}return f(S,A,p)}function f(y,w,b){if(w[b]===void 0)return typeof y=="number"||typeof y=="boolean"?w[b]=y:ArrayBuffer.isView(y)?w[b]=y.slice():w[b]=y.clone(),!0;{let A=w[b];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return w[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function g(y){let w=y.uniforms,b=0,A=16;for(let p=0,T=w.length;p<T;p++){let I=Array.isArray(w[p])?w[p]:[w[p]];for(let R=0,N=I.length;R<N;R++){let H=I[R],D=Array.isArray(H.value)?H.value:[H.value],G=Array.isArray(w[p])||Array.isArray(H.value),W=b;for(let B=0,j=D.length;B<j;B++){let X=D[B],tt=_(X,G),_t=b%A,vt=_t%tt.boundary,qt=_t+vt;b+=vt,qt!==0&&A-qt<tt.storage&&(b+=A-qt),B===0&&(W=b),b+=tt.storage}let $=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new $((b-W)/Float32Array.BYTES_PER_ELEMENT),H.__offset=W}}let S=b%A;return S>0&&(b+=A-S),y.__size=b,y.__cache={},this}function _(y,w){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Rt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function x(y){let w=y.target;w.removeEventListener("dispose",x),s.deleteBuffer(n[w.id]),delete n[w.id],delete r[w.id]}function m(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:a,update:o,dispose:m}}var kg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function Hg(){return Hi===null&&(Hi=new Fe(kg,16,16,Ai,li),Hi.name="DFG_LUT",Hi.minFilter=se,Hi.magFilter=se,Hi.wrapS=Di,Hi.wrapT=Di,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var Do=class{constructor(t={}){let{canvas:e=ru(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Qe}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,x=new Set([Za,Ya,qa]),m=new Set([Qe,Ei,ys,Hn,Va,Wa]),y=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,p=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,H=null,D=null,G=null,W=null;this._outputColorSpace=Ne;let $=0,B=0,j=null,X=-1,tt=null,_t=new kt,vt=new kt,qt=null,K=new It(0),mt=0,Mt=e.width,Ct=e.height,gt=1,zt=null,we=null,Pt=new kt(0,0,Mt,Ct),ee=new kt(0,0,Mt,Ct),ue=!1,Zt=new mn,Be=new Sa,xe=!1,ui=!1,de=new Gt,xi=new U,ze=new kt,ii={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},di=!1;function fi(){return j===null?gt:1}let L=i;function pi(M,P){return e.getContext(M,P)}let fe,pe,ot,Re,Lt,Ot,E,v,F,et,Q,rt,lt,Y,Z,at,yt,C,q,it,st,ut,dt;try{let M={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),L===null){let P="webgl2";if(L=pi(P,M),L===null)throw pi(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(M){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Nt("WebGLRenderer: "+M.message),M}function Dt(){fe=new Qm(L),fe.init(),st=new Ng(L,fe),pe=new Hm(L,fe,t,st),ot=new Lg(L,fe),pe.reversedDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),D=L.createFramebuffer(),G=L.createFramebuffer(),W=L.createFramebuffer(),Re=new e0(L),Lt=new _g,Ot=new Dg(L,fe,ot,Lt,pe,st,Re),E=new $m(R),v=new jd(L),ut=new zm(L,v),F=new jm(L,v,Re,ut),et=new n0(L,F,v,ut,Re),C=new i0(L,pe,Ot),Z=new Gm(Lt),Q=new xg(R,E,fe,pe,ut,Z),rt=new Bg(R,Lt),lt=new yg,Y=new Eg(fe),yt=new Bm(R,E,ot,et,g,l),at=new Pg(R,et,pe),dt=new zg(L,Re,pe,ot),q=new km(L,fe,Re),it=new t0(L,fe,Re),Re.programs=Q.programs,R.capabilities=pe,R.extensions=fe,R.properties=Lt,R.renderLists=lt,R.shadowMap=at,R.state=ot,R.info=Re}_!==Qe&&(I=new r0(_,e.width,e.height,o,n,r));let nt=new wc(R,L);this.xr=nt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let M=fe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=fe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(M){M===void 0||M===gt||(gt=M,this.setSize(Mt,Ct,!1))},this.getSize=function(M){return M.set(Mt,Ct)},this.setSize=function(M,P,V=!0){if(nt.isPresenting){Rt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=M,Ct=P,e.width=Math.floor(M*gt),e.height=Math.floor(P*gt),V===!0&&(e.style.width=M+"px",e.style.height=P+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(Mt*gt,Ct*gt).floor()},this.setDrawingBufferSize=function(M,P,V){Mt=M,Ct=P,gt=V,e.width=Math.floor(M*V),e.height=Math.floor(P*V),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,M,P)},this.setEffects=function(M){if(_===Qe){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let P=0;P<M.length;P++)if(M[P].isOutputPass===!0){Rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(_t)},this.getViewport=function(M){return M.copy(Pt)},this.setViewport=function(M,P,V,O){M.isVector4?Pt.set(M.x,M.y,M.z,M.w):Pt.set(M,P,V,O),ot.viewport(_t.copy(Pt).multiplyScalar(fi()).round())},this.getScissor=function(M){return M.copy(ee)},this.setScissor=function(M,P,V,O){M.isVector4?ee.set(M.x,M.y,M.z,M.w):ee.set(M,P,V,O),ot.scissor(vt.copy(ee).multiplyScalar(fi()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(M){ot.setScissorTest(ue=M)},this.setOpaqueSort=function(M){zt=M},this.setTransparentSort=function(M){we=M},this.getClearColor=function(M){return M.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(M=!0,P=!0,V=!0){let O=0;if(M){let k=!1;if(j!==null){let ct=j.texture.format;k=x.has(ct)}if(k){let ct=j.texture.type,St=m.has(ct),ht=yt.getClearColor(),xt=yt.getClearAlpha(),At=ht.r,Ut=ht.g,Jt=ht.b;St?(y[0]=At,y[1]=Ut,y[2]=Jt,y[3]=xt,L.clearBufferuiv(L.COLOR,0,y)):(w[0]=At,w[1]=Ut,w[2]=Jt,w[3]=xt,L.clearBufferiv(L.COLOR,0,w))}else O|=L.COLOR_BUFFER_BIT}P&&(O|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(O|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&L.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),H=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),I!==null&&I.dispose(),yt.dispose(),lt.dispose(),Y.dispose(),Ot.dispose(),Lt.dispose(),E.dispose(),et.dispose(),F.dispose(),ut.dispose(),dt.dispose(),Q.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Oc),nt.removeEventListener("sessionend",Bc),wn.stop()};function Ht(M){M.preventDefault(),nc("WebGLRenderer: Context Lost."),N=!0}function Tt(){nc("WebGLRenderer: Context Restored."),N=!1;let M=Re.autoReset,P=at.enabled,V=at.autoUpdate,O=at.needsUpdate,k=at.type;Dt(),Re.autoReset=M,at.enabled=P,at.autoUpdate=V,at.needsUpdate=O,at.type=k}function ft(M){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Vt(M){let P=M.target;P.removeEventListener("dispose",Vt),Te(P)}function Te(M){_i(M),Lt.remove(M)}function _i(M){let P=Lt.get(M).programs;P!==void 0&&(P.forEach(function(V){Q.releaseProgram(V)}),(M.isShaderMaterial||M.isNodeMaterial)&&Q.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,V,O,k,ct){P===null&&(P=ii);let St=k.isMesh&&k.matrixWorld.determinantAffine()<0,ht=rd(M,P,V,O,k);ot.setMaterial(O,St);let xt=V.index,At=1;if(O.wireframe===!0){if(xt=F.getWireframeAttribute(V),xt===void 0)return;At=2}let Ut=V.drawRange,Jt=V.attributes.position,wt=Ut.start*At,Xt=(Ut.start+Ut.count)*At;ct!==null&&(wt=Math.max(wt,ct.start*At),Xt=Math.min(Xt,(ct.start+ct.count)*At)),xt!==null?(wt=Math.max(wt,0),Xt=Math.min(Xt,xt.count)):Jt!=null&&(wt=Math.max(wt,0),Xt=Math.min(Xt,Jt.count));let _e=Xt-wt;if(_e<0||_e===1/0)return;ut.setup(k,O,ht,V,xt);let re,ne=q;if(xt!==null&&(re=v.get(xt),ne=it,ne.setIndex(re)),k.isMesh)O.wireframe===!0?(ot.setLineWidth(O.wireframeLinewidth*fi()),ne.setMode(L.LINES)):ne.setMode(L.TRIANGLES);else if(k.isLine){let He=O.linewidth;He===void 0&&(He=1),ot.setLineWidth(He*fi()),k.isLineSegments?ne.setMode(L.LINES):k.isLineLoop?ne.setMode(L.LINE_LOOP):ne.setMode(L.LINE_STRIP)}else k.isPoints?ne.setMode(L.POINTS):k.isSprite&&ne.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))ne.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let He=k._multiDrawStarts,bt=k._multiDrawCounts,Ye=k._multiDrawCount,Qt=xt?v.get(xt).bytesPerElement:1,Tn=Lt.get(O).currentProgram.getUniforms();for(let Ge=0;Ge<Ye;Ge++)Tn.setValue(L,"_gl_DrawID",Ge),ne.render(He[Ge]/Qt,bt[Ge])}else if(k.isInstancedMesh)ne.renderInstances(wt,_e,k.count);else if(V.isInstancedBufferGeometry){let He=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,bt=Math.min(V.instanceCount,He);ne.renderInstances(wt,_e,bt)}else ne.render(wt,_e)};function Fc(M,P,V,O){H!==null&&M.isNodeMaterial&&H.setObject(O,M),xe===!0&&Z.setState(M,V,!1),M.transparent===!0&&M.side===Xe&&M.forceSinglePass===!1?(M.side=Ke,M.needsUpdate=!0,Ls(M,P,O),M.side=Bi,M.needsUpdate=!0,Ls(M,P,O),M.side=Xe):Ls(M,P,O)}this.compile=function(M,P,V=null){V===null&&(V=M),H!==null&&H.renderStart(M,P,V),S=Y.get(V),S.init(P),T.push(S),V.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),M!==V&&M.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),S.setupLights(),H!==null&&H.updateLights(S.state.lightsArray),ui=this.localClippingEnabled,xe=Z.init(this.clippingPlanes,ui),xe===!0&&Z.setGlobalState(this.clippingPlanes,P),H!==null&&at.render(S.state.shadowsArray,V,P);let O=new Set;return M.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ct=k.material;if(ct)if(Array.isArray(ct))for(let St=0;St<ct.length;St++){let ht=ct[St];Fc(ht,V,P,k),O.add(ht)}else Fc(ct,V,P,k),O.add(ct)}),S=T.pop(),H!==null&&H.renderEnd(),O},this.compileAsync=function(M,P,V=null){let O=this.compile(M,P,V);return new Promise(k=>{function ct(){if(O.forEach(function(St){let xt=Lt.get(St).currentProgram;(xt===void 0||xt.isReady())&&O.delete(St)}),O.size===0){k(M);return}setTimeout(ct,10)}fe.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Zo=null;function nd(M){Zo&&Zo(M)}function Oc(){wn.stop()}function Bc(){wn.start()}let wn=new Nu;wn.setAnimationLoop(nd),typeof self<"u"&&wn.setContext(self),this.setAnimationLoop=function(M){Zo=M,nt.setAnimationLoop(M),M===null?wn.stop():wn.start()},nt.addEventListener("sessionstart",Oc),nt.addEventListener("sessionend",Bc),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;H!==null&&H.renderStart(M,P);let V=nt.enabled===!0&&nt.isPresenting===!0,O=I!==null&&(j===null||V)&&I.begin(R,j);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(P),P=nt.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,P,j),S=Y.get(M,T.length),S.init(P),S.state.textureUnits=Ot.getTextureUnits(),T.push(S),de.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Be.setFromArrayCamera(P):Zt.setFromProjectionMatrix(de,gi,P.reversedDepth),ui=this.localClippingEnabled,xe=Z.init(this.clippingPlanes,ui),A=lt.get(M,p.length),A.init(),p.push(A),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let St=R.xr.getDepthSensingMesh();St!==null&&Jo(St,P,-1/0,R.sortObjects)}Jo(M,P,0,R.sortObjects),A.finish(),H!==null&&H.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(zt,we),di=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,di&&yt.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),xe===!0&&Z.beginShadows();let k=S.state.shadowsArray;if(at.render(k,M,P),xe===!0&&Z.endShadows(),(O&&I.hasRenderPass())===!1){let St=A.opaque,ht=A.transmissive;if(S.setupLights(),P.isArrayCamera){let xt=P.cameras;if(ht.length>0)for(let At=0,Ut=xt.length;At<Ut;At++){let Jt=xt[At];kc(St,ht,M,Jt)}di&&yt.render(M);for(let At=0,Ut=xt.length;At<Ut;At++){let Jt=xt[At];zc(A,M,Jt,Jt.viewport)}}else ht.length>0&&kc(St,ht,M,P),di&&yt.render(M),zc(A,M,P)}j!==null&&B===0&&(Ot.updateMultisampleRenderTarget(j),Ot.updateRenderTargetMipmap(j)),O&&I.end(R),M.isScene===!0&&M.onAfterRender(R,M,P),ut.resetDefaultState(),X=-1,tt=null,T.pop(),T.length>0?(S=T[T.length-1],Ot.setTextureUnits(S.state.textureUnits),xe===!0&&Z.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,H!==null&&H.renderEnd()};function Jo(M,P,V,O){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let St=P.isArrayCamera?Be:Zt;if(!M.frustumCulled||M.intersectsFrustum(St)){O&&ze.setFromMatrixPosition(M.matrixWorld).applyMatrix4(de);let ht=et.update(M),xt=M.material;xt.visible&&A.push(M,ht,xt,V,ze.z,null,P)}}else if(M.isMesh||M.isLine||M.isPoints){let St=P.isArrayCamera?Be:Zt;if(!M.frustumCulled||M.intersectsFrustum(St)){let ht=et.update(M),xt=M.material;if(O&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ze.copy(M.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),ze.copy(ht.boundingSphere.center)),ze.applyMatrix4(M.matrixWorld).applyMatrix4(de)),Array.isArray(xt)){let At=ht.groups;for(let Ut=0,Jt=At.length;Ut<Jt;Ut++){let wt=At[Ut],Xt=xt[wt.materialIndex];Xt&&Xt.visible&&A.push(M,ht,Xt,V,ze.z,wt,P)}}else xt.visible&&A.push(M,ht,xt,V,ze.z,null,P)}}}let ct=M.children;for(let St=0,ht=ct.length;St<ht;St++)Jo(ct[St],P,V,O)}function zc(M,P,V,O){let{opaque:k,transmissive:ct,transparent:St}=M;S.setupLightsView(V),xe===!0&&Z.setGlobalState(R.clippingPlanes,V),O&&ot.viewport(_t.copy(O)),k.length>0&&Ir(k,P,V),ct.length>0&&Ir(ct,P,V),St.length>0&&Ir(St,P,V),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function kc(M,P,V,O){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[O.id]===void 0){let wt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[O.id]=new ri(1,1,{generateMipmaps:!0,type:wt?li:Qe,minFilter:oi,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let ct=S.state.transmissionRenderTarget[O.id],St=O.viewport||_t;ct.setSize(St.z*R.transmissionResolutionScale,St.w*R.transmissionResolutionScale);let ht=R.getRenderTarget(),xt=R.getActiveCubeFace(),At=R.getActiveMipmapLevel();R.setRenderTarget(ct),R.getClearColor(K),mt=R.getClearAlpha(),mt<1&&R.setClearColor(16777215,.5),R.clear(),di&&yt.render(V);let Ut=R.toneMapping;R.toneMapping=zi;let Jt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),S.setupLightsView(O),xe===!0&&Z.setGlobalState(R.clippingPlanes,O),Ir(M,V,O),Ot.updateMultisampleRenderTarget(ct),Ot.updateRenderTargetMipmap(ct),fe.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Xt=0,_e=P.length;Xt<_e;Xt++){let re=P[Xt],{object:ne,geometry:He,material:bt,group:Ye}=re;if(bt.side===Xe&&ne.layers.test(O.layers)){let Qt=bt.side;bt.side=Ke,bt.needsUpdate=!0,Hc(ne,V,O,He,bt,Ye),bt.side=Qt,bt.needsUpdate=!0,wt=!0}}wt===!0&&(Ot.updateMultisampleRenderTarget(ct),Ot.updateRenderTargetMipmap(ct))}R.setRenderTarget(ht,xt,At),R.setClearColor(K,mt),Jt!==void 0&&(O.viewport=Jt),R.toneMapping=Ut}function Ir(M,P,V){let O=P.isScene===!0?P.overrideMaterial:null;for(let k=0,ct=M.length;k<ct;k++){let St=M[k],{object:ht,geometry:xt,group:At}=St,Ut=St.material;Ut.allowOverride===!0&&O!==null&&(Ut=O),ht.layers.test(V.layers)&&Hc(ht,P,V,xt,Ut,At)}}function Hc(M,P,V,O,k,ct){H!==null&&k.isNodeMaterial&&H.setObject(M,k),M.onBeforeRender(R,P,V,O,k,ct),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),k.onBeforeRender(R,P,V,O,M,ct),k.transparent===!0&&k.side===Xe&&k.forceSinglePass===!1?(k.side=Ke,k.needsUpdate=!0,R.renderBufferDirect(V,P,O,k,M,ct),k.side=Bi,k.needsUpdate=!0,R.renderBufferDirect(V,P,O,k,M,ct),k.side=Xe):R.renderBufferDirect(V,P,O,k,M,ct),M.onAfterRender(R,P,V,O,k,ct)}function Gc(M){let P=0;for(let V of M)V.texture!==null&&P++;return P}function Ls(M,P,V){P.isScene!==!0&&(P=ii);let O=Lt.get(M),k=S.state.lights,ct=S.state.shadowsArray,St=k.state.version,ht=Q.getParameters(M,k.state,ct,P,V,S.state.lightProbeGridArray),xt=Q.getProgramCacheKey(ht),At=O.programs;O.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,O.fog=P.fog;let Ut=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;O.envMap=E.get(M.envMap||O.environment,Ut),O.envMapRotation=O.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,At===void 0&&(M.addEventListener("dispose",Vt),At=new Map,O.programs=At,O.programVariants=new Map);let Jt=At.get(xt);if(Jt!==void 0){if(O.currentProgram===Jt&&O.lightsStateVersion===St)return Wc(M,ht),Jt}else ht.uniforms=Q.getUniforms(M),H!==null&&M.isNodeMaterial&&H.build(M,V,ht),M.onBeforeCompile(ht,R),Jt=Q.acquireProgram(ht,xt),At.set(xt,Jt),O.uniforms=ht.uniforms;let wt=O.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(wt.clippingPlanes=Z.uniform),Wc(M,ht),O.needsLights=od(M),O.lightsStateVersion=St,O.needsLights&&(wt.ambientLightColor.value=k.state.ambient,wt.sunLights.value=k.state.sun,wt.sunLightShadows.value=k.state.sunShadow,wt.directionalLights.value=k.state.directional,wt.directionalLightShadows.value=k.state.directionalShadow,wt.spotLights.value=k.state.spot,wt.spotLightShadows.value=k.state.spotShadow,wt.rectAreaLights.value=k.state.rectArea,wt.ltc_1.value=k.state.rectAreaLTC1,wt.ltc_2.value=k.state.rectAreaLTC2,wt.pointLights.value=k.state.point,wt.pointLightShadows.value=k.state.pointShadow,wt.hemisphereLights.value=k.state.hemi,wt.sunShadowMatrix.value=k.state.sunShadowMatrix,wt.sunShadowCascade.value=k.state.sunShadowCascade,wt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,wt.spotLightMatrix.value=k.state.spotLightMatrix,wt.spotLightMap.value=k.state.spotLightMap,wt.pointShadowMatrix.value=k.state.pointShadowMatrix),O.numLightProbeGrids=Gc(S.state.lightProbeGridArray),O.currentProgram=Jt,O.uniformsList=null,Jt}function sd(M,P,V,O,k){let ct=Lt.get(M),St=ct.currentProgram.id+","+O+","+k,ht=ct.programVariants.get(St);return ht===void 0?(ht=Ls(M,P,V),ct.programVariants.set(St,ht)):(ct.currentProgram=ht,ct.uniformsList=null,ct.outputColorSpace=O,ct.toneMapping=k),ht}function Vc(M){if(M.uniformsList===null){let P=M.currentProgram.getUniforms();M.uniformsList=Ss.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function Wc(M,P){let V=Lt.get(M);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function rd(M,P,V,O,k){P.isScene!==!0&&(P=ii),Ot.resetTextureUnits();let ct=P.fog,St=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?P.environment:null,ht=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Kt.workingColorSpace,xt=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,At=E.get(O.envMap||St,xt),Ut=O.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Jt=!!V.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),wt=!!V.morphAttributes.position,Xt=!!V.morphAttributes.normal,_e=!!V.morphAttributes.color,re=zi;O.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(re=R.toneMapping);let ne=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,He=ne!==void 0?ne.length:0,bt=Lt.get(O),Ye=S.state.lights;if(xe===!0&&(ui===!0||M!==tt)){let ae=M===tt&&O.id===X;Z.setState(O,M,ae)}let Qt=!1,Tn=!1;O.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==Ye.state.version||k.isBatchedMesh&&bt.batching===!1||!k.isBatchedMesh&&bt.batching===!0||k.isBatchedMesh&&bt.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&bt.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&bt.instancing===!1||!k.isInstancedMesh&&bt.instancing===!0||k.isSkinnedMesh&&bt.skinning===!1||!k.isSkinnedMesh&&bt.skinning===!0||k.isInstancedMesh&&bt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&bt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&bt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&bt.instancingMorph===!1&&k.morphTexture!==null||bt.envMap!==At||O.fog===!0&&bt.fog!==ct||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==Z.numPlanes||bt.numIntersection!==Z.numIntersection)||bt.vertexAlphas!==Ut||bt.vertexTangents!==Jt||bt.morphTargets!==wt||bt.morphNormals!==Xt||bt.morphColors!==_e||bt.morphTargetsCount!==He||bt.numLightProbeGrids!==Gc(S.state.lightProbeGridArray)?Qt=!0:(bt.outputColorSpace!==ht||bt.toneMapping!==re)&&(Tn=!0):(Qt=!0,bt.__version=O.version);let Ge=bt.currentProgram;(Qt===!0||Tn===!0)&&(Ge=Tn===!0?sd(O,P,k,ht,re):Ls(O,P,k),H&&O.isNodeMaterial&&H.onUpdateProgram(O,Ge,bt));let Pr=!1,on=!1,En=!1,$t=Ge.getUniforms(),De=bt.uniforms;if(ot.useProgram(Ge.program)&&(Pr=!0,on=!0,En=!0),O.id!==X&&(X=O.id,on=!0),Pr||tt!==M){ot.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),$t.setValue(L,"projectionMatrix",M.projectionMatrix),$t.setValue(L,"viewMatrix",M.matrixWorldInverse);let Ce=$t.map.cameraPosition;Ce!==void 0&&Ce.setValue(L,xi.setFromMatrixPosition(M.matrixWorld)),pe.logarithmicDepthBuffer&&$t.setValue(L,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&$t.setValue(L,"isOrthographic",M.isOrthographicCamera===!0),tt!==M&&(tt=M,on=!0,En=!0)}if(bt.needsLights&&(Ye.state.sunShadowMap.length>0&&$t.setValue(L,"sunShadowMap",Ye.state.sunShadowMap,Ot),Ye.state.directionalShadowMap.length>0&&$t.setValue(L,"directionalShadowMap",Ye.state.directionalShadowMap,Ot),Ye.state.spotShadowMap.length>0&&$t.setValue(L,"spotShadowMap",Ye.state.spotShadowMap,Ot),Ye.state.pointShadowMap.length>0&&$t.setValue(L,"pointShadowMap",Ye.state.pointShadowMap,Ot)),k.isSkinnedMesh){$t.setOptional(L,k,"bindMatrix"),$t.setOptional(L,k,"bindMatrixInverse");let ae=k.skeleton;ae&&(ae.boneTexture===null&&ae.computeBoneTexture(),$t.setValue(L,"boneTexture",ae.boneTexture,Ot))}k.isBatchedMesh&&($t.setOptional(L,k,"batchingTexture"),$t.setValue(L,"batchingTexture",k._matricesTexture,Ot),$t.setOptional(L,k,"batchingIdTexture"),$t.setValue(L,"batchingIdTexture",k._indirectTexture,Ot),$t.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&$t.setValue(L,"batchingColorTexture",k._colorsTexture,Ot));let vi=V.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&C.update(k,V,Ge),(on||bt.receiveShadow!==k.receiveShadow)&&(bt.receiveShadow=k.receiveShadow,$t.setValue(L,"receiveShadow",k.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&P.environment!==null&&(De.envMapIntensity.value=P.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=Hg()),on){if($t.setValue(L,"toneMappingExposure",R.toneMappingExposure),bt.needsLights&&ad(De,En),ct&&O.fog===!0&&rt.refreshFogUniforms(De,ct),rt.refreshMaterialUniforms(De,O,gt,Ct,S.state.transmissionRenderTarget[M.id]),bt.needsLights&&bt.numLightProbeGrids>0){let ae=b,Ce=0;for(let Ci of S.state.lightProbeGridArray)Ci.texture!==null&&(ae.textures[Ce]=Ci.texture,ae.min[Ce]=Ci.boundingBox.min,ae.max[Ce]=Ci.boundingBox.max,ae.resolution[Ce]=Ci.resolution,ae.intensity[Ce]=Ci.intensity,Ce++);for(let Ci in ae)ae[Ci].length=Ce;De.probesSH.value=ae.textures,De.probesMin.value=ae.min,De.probesMax.value=ae.max,De.probesResolution.value=ae.resolution,De.probesIntensity.value=ae.intensity}Ss.upload(L,Vc(bt),De,Ot)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Ss.upload(L,Vc(bt),De,Ot),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&$t.setValue(L,"center",k.center),$t.setValue(L,"modelViewMatrix",k.modelViewMatrix),$t.setValue(L,"normalMatrix",k.normalMatrix),$t.setValue(L,"modelMatrix",k.matrixWorld),O.uniformsGroups!==void 0){let ae=O.uniformsGroups;for(let Ce=0,Ci=ae.length;Ce<Ci;Ce++){let qc=ae[Ce];dt.update(qc,Ge),dt.bind(qc,Ge)}}return Ge}function ad(M,P){M.ambientLightColor.needsUpdate=P,M.sunLights.needsUpdate=P,M.sunLightShadows.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function od(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(M,P,V){let O=Lt.get(M);O.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Lt.get(M.texture).__webglTexture=P,Lt.get(M.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:V,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,P){let V=Lt.get(M);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(M,P=0,V=0){j=M,$=P,B=V;let O=null,k=!1,ct=!1;if(M){let ht=Lt.get(M);if(ht.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(L.FRAMEBUFFER,ht.__webglFramebuffer),_t.copy(M.viewport),vt.copy(M.scissor),qt=M.scissorTest,ot.viewport(_t),ot.scissor(vt),ot.setScissorTest(qt),X=-1;return}else if(ht.__webglFramebuffer===void 0)Ot.setupRenderTarget(M);else if(ht.__hasExternalTextures)Ot.rebindTextures(M,Lt.get(M.texture).__webglTexture,Lt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ut=M.depthTexture;if(ht.__boundDepthTexture!==Ut){if(Ut!==null&&Lt.has(Ut)&&(M.width!==Ut.image.width||M.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(M)}}let xt=M.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ct=!0);let At=Lt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(At[P])?O=At[P][V]:O=At[P],k=!0):M.samples>0&&Ot.useMultisampledRTT(M)===!1?O=Lt.get(M).__webglMultisampledFramebuffer:Array.isArray(At)?O=At[V]:O=At,_t.copy(M.viewport),vt.copy(M.scissor),qt=M.scissorTest}else _t.copy(Pt).multiplyScalar(gt).round(),vt.copy(ee).multiplyScalar(gt).round(),qt=ue;if(V!==0&&(O=D),ot.bindFramebuffer(L.FRAMEBUFFER,O)&&ot.drawBuffers(M,O),ot.viewport(_t),ot.scissor(vt),ot.setScissorTest(qt),k){let ht=Lt.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,ht.__webglTexture,V)}else if(ct){let ht=P;for(let xt=0;xt<M.textures.length;xt++){let At=Lt.get(M.textures[xt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+xt,At.__webglTexture,V,ht)}}else if(M!==null&&V!==0){let ht=Lt.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ht.__webglTexture,V)}X=-1};function Xc(M){let P=Lt.get(M);return(P.__readFormat!==M.format||P.__readType!==M.type)&&(P.__readFormat=M.format,P.__readType=M.type,P.__formatReadable=pe.textureFormatReadable(M.format),P.__typeReadable=pe.textureTypeReadable(M.type)),P}this.readRenderTargetPixels=function(M,P,V,O,k,ct,St,ht=0){if(!(M&&M.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Lt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&St!==void 0&&(xt=xt[St]),Array.isArray(xt)&&(xt=xt[0]),xt){let At=ot.getBoundFramebuffer(L.READ_FRAMEBUFFER);ot.bindFramebuffer(L.READ_FRAMEBUFFER,xt);try{let Ut=M.textures[ht],Jt=Ut.format,wt=Ut.type;M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ht);let Xt=Xc(Ut);if(Xt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-O&&V>=0&&V<=M.height-k&&L.readPixels(P,V,O,k,st.convert(Jt),st.convert(wt),ct)}finally{ot.bindFramebuffer(L.READ_FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(M,P,V,O,k,ct,St,ht=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Lt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&St!==void 0&&(xt=xt[St]),Array.isArray(xt)&&(xt=xt[0]),xt)if(P>=0&&P<=M.width-O&&V>=0&&V<=M.height-k){let At=ot.getBoundFramebuffer(L.READ_FRAMEBUFFER);ot.bindFramebuffer(L.READ_FRAMEBUFFER,xt);let Ut=M.textures[ht],Jt=Ut.format,wt=Ut.type;M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ht);let Xt=Xc(Ut);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,_e),L.bufferData(L.PIXEL_PACK_BUFFER,ct.byteLength,L.STREAM_READ),L.readPixels(P,V,O,k,st.convert(Jt),st.convert(wt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(L.READ_FRAMEBUFFER,At);let re=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ou(L,re,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,_e),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ct),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(_e),L.deleteSync(re),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,P=null,V=0){let O=Math.pow(2,-V),k=Math.floor(M.image.width*O),ct=Math.floor(M.image.height*O),St=P!==null?P.x:0,ht=P!==null?P.y:0;Ot.setTexture2D(M,0),ot.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,St,ht,k,ct),ot.unbindTexture()},this.copyTextureToTexture=function(M,P,V=null,O=null,k=0,ct=0){let St,ht,xt,At,Ut,Jt,wt,Xt,_e,re=M.isCompressedTexture?M.mipmaps[ct]:M.image;if(V!==null)St=V.max.x-V.min.x,ht=V.max.y-V.min.y,xt=V.isBox3?V.max.z-V.min.z:1,At=V.min.x,Ut=V.min.y,Jt=V.isBox3?V.min.z:0;else{let $t=Math.pow(2,-k);St=Math.floor(M.width*$t),ht=Math.floor(M.height*$t),M.isDataArrayTexture?xt=re.depth:M.isData3DTexture?xt=Math.floor(re.depth*$t):xt=1,At=0,Ut=0,Jt=0}O!==null?(wt=O.x,Xt=O.y,_e=O.z):(wt=0,Xt=0,_e=0);let ne=st.convert(P.format),He=st.convert(P.type),bt;P.isData3DTexture?(Ot.setTexture3D(P,0),bt=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ot.setTexture2DArray(P,0),bt=L.TEXTURE_2D_ARRAY):(Ot.setTexture2D(P,0),bt=L.TEXTURE_2D),ot.activeTexture(L.TEXTURE0),ot.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),ot.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ot.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);let Ye=ot.getParameter(L.UNPACK_ROW_LENGTH),Qt=ot.getParameter(L.UNPACK_IMAGE_HEIGHT),Tn=ot.getParameter(L.UNPACK_SKIP_PIXELS),Ge=ot.getParameter(L.UNPACK_SKIP_ROWS),Pr=ot.getParameter(L.UNPACK_SKIP_IMAGES);ot.pixelStorei(L.UNPACK_ROW_LENGTH,re.width),ot.pixelStorei(L.UNPACK_IMAGE_HEIGHT,re.height),ot.pixelStorei(L.UNPACK_SKIP_PIXELS,At),ot.pixelStorei(L.UNPACK_SKIP_ROWS,Ut),ot.pixelStorei(L.UNPACK_SKIP_IMAGES,Jt);let on=M.isDataArrayTexture||M.isData3DTexture,En=P.isDataArrayTexture||P.isData3DTexture;if(M.isDepthTexture){let $t=Lt.get(M),De=Lt.get(P),vi=Lt.get($t.__renderTarget),ae=Lt.get(De.__renderTarget);ot.bindFramebuffer(L.READ_FRAMEBUFFER,vi.__webglFramebuffer),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let Ce=0;Ce<xt;Ce++)on&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Lt.get(M).__webglTexture,k,Jt+Ce),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Lt.get(P).__webglTexture,ct,_e+Ce)),L.blitFramebuffer(At,Ut,At+St,Ut+ht,wt,Xt,wt+St,Xt+ht,L.DEPTH_BUFFER_BIT,L.NEAREST);ot.bindFramebuffer(L.READ_FRAMEBUFFER,null),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||M.isRenderTargetTexture||Lt.has(M)){let $t=Lt.get(M),De=Lt.get(P);ot.bindFramebuffer(L.READ_FRAMEBUFFER,G),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,W);for(let vi=0;vi<xt;vi++)on?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$t.__webglTexture,k,Jt+vi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,$t.__webglTexture,k),En?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,De.__webglTexture,ct,_e+vi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,De.__webglTexture,ct),k!==0?L.blitFramebuffer(At,Ut,At+St,Ut+ht,wt,Xt,wt+St,Xt+ht,L.COLOR_BUFFER_BIT,L.NEAREST):En?L.copyTexSubImage3D(bt,ct,wt,Xt,_e+vi,At,Ut,St,ht):L.copyTexSubImage2D(bt,ct,wt,Xt,At,Ut,St,ht);ot.bindFramebuffer(L.READ_FRAMEBUFFER,null),ot.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else En?M.isDataTexture||M.isData3DTexture?L.texSubImage3D(bt,ct,wt,Xt,_e,St,ht,xt,ne,He,re.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(bt,ct,wt,Xt,_e,re.width,re.height,xt,ne,re.data):L.texSubImage3D(bt,ct,wt,Xt,_e,St,ht,xt,ne,He,re):M.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ct,wt,Xt,St,ht,ne,He,re.data):M.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ct,wt,Xt,re.width,re.height,ne,re.data):L.texSubImage2D(L.TEXTURE_2D,ct,wt,Xt,St,ht,ne,He,re);ot.pixelStorei(L.UNPACK_ROW_LENGTH,Ye),ot.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Qt),ot.pixelStorei(L.UNPACK_SKIP_PIXELS,Tn),ot.pixelStorei(L.UNPACK_SKIP_ROWS,Ge),ot.pixelStorei(L.UNPACK_SKIP_IMAGES,Pr),ct===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&L.generateMipmap(bt),ot.unbindTexture()},this.initRenderTarget=function(M){Lt.get(M).__webglFramebuffer===void 0&&Ot.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ot.setTextureCube(M,0):M.isData3DTexture?Ot.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ot.setTexture2DArray(M,0):Ot.setTexture2D(M,0),ot.unbindTexture()},this.resetState=function(){$=0,B=0,j=null,ot.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};function Xu(s){let t=new DataView(s),e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(s,8,e))),n=8+e,{n:r,f:a,lo:o,size:l}=i,c=new Uint16Array(s.slice(n,n+r*6));n+=r*6;let h=new Uint16Array(s.slice(n,n+r*4));n+=r*4;let u=new Int8Array(s.slice(n,n+r*3));n+=r*3;let d=new Uint8Array(s.slice(n,n+r*4));n+=r*4;let f=new Uint8Array(s.slice(n,n+r*4));n+=r*4,n+=n%2;let g=new Uint16Array(s.slice(n,n+a*6)),_=new Float32Array(r*3),x=new Int8Array(r*4);for(let y=0;y<r;y++)for(let w=0;w<3;w++)_[y*3+w]=o[w]+c[y*3+w]/65535*l[w],x[y*4+w]=u[y*3+w];let m=new Ae;return m.setAttribute("position",new le(_,3)),m.setAttribute("normal",new le(x,4,!0)),m.setAttribute("uv",new le(h,2,!0)),m.setAttribute("skinIndex",new le(d,4)),m.setAttribute("skinWeight",new le(f,4,!0)),m.setIndex(new le(g,1)),m.computeBoundingSphere(),m.boundingSphere.radius*=1.8,{geo:m,bones:i.bones,meta:i.meta||{},lo:o,size:l}}function qu(s,t,e=4){let i=s.width,n=i>>1,r=new Uint8Array(i*i*4),a=new Uint8Array(i*i*4),o=s.data,l=t.data,c=t.width;for(let u=0;u<i;u++)for(let d=0;d<i;d++){let f=(u*i+d)*4,g=((i+(u>>1))*c+(d>>1))*4;r[f]=o[f],r[f+1]=o[f+1],r[f+2]=o[f+2],r[f+3]=l[g+n*8],a[f]=l[(u*c+d)*4],a[f+1]=l[(u*c+d+i)*4],a[f+2]=l[g],a[f+3]=l[g+n*4]}let h=(u,d)=>{let f=new Fe(u,i,i,Me);return f.colorSpace=d?Ne:ci,f.generateMipmaps=!0,f.minFilter=oi,f.magFilter=se,f.anisotropy=e,f.needsUpdate=!0,f};return{a:h(r,!0),b:h(a,!1)}}var ti={uTime:{value:0},uRim:{value:new It(.3,.34,.42)},uRimDir:{value:new U(-.3,.75,-.6)},uWet:{value:0},uDeep:{value:new U(1.15,.42,.5)},uScat:{value:new U(.02,.085,.07)}};function wr(s,t={}){let e=new nn({map:s.a,normalMap:s.b,roughness:1,metalness:1,envMapIntensity:1,side:t.double?Xe:Bi}),i=e.userData.u={uTeam:{value:new It("#3f86ff")},uFlash:{value:0},uFlashCol:{value:new It(1,1,1)},uDis:{value:0},uDisCol:{value:new It(1,.6,.2)},uTint:{value:new kt(1,1,1,0)},uSun:{value:1},uGhost:{value:0},uGlow:{value:1},uGain:{value:new kt(1,1,1,.05)}};return e.onBeforeCompile=n=>{Object.assign(n.uniforms,i,ti),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uTeam, uFlashCol, uDisCol, uRim, uRimDir, uDeep, uScat; uniform float uWet; uniform vec4 uTint, uGain; uniform float uFlash, uDis, uSun, uGhost, uGlow, uTime; float gTeam; vec4 gB; float gGlow;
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
reflectedLight.directDiffuse*=uSun; reflectedLight.directSpecular*=uSun;`).replace("#include <opaque_fragment>",`if(uGhost>0.){ vec3 vd=normalize(vViewPosition); float fr=pow(1.-clamp(dot(normal,vd),0.,1.),1.5); outgoingLight=mix(outgoingLight,uTeam*(.75+1.7*fr),.26+.4*fr); diffuseColor.a=uGhost*(.84+.16*fr);}
if(uWet>0.){ vec3 vq=-vViewPosition-viewMatrix[3].xyz; float wy=dot(viewMatrix[1].xyz,vq), wz=dot(viewMatrix[2].xyz,vq), wx=dot(viewMatrix[0].xyz,vq), dd=${Ie.toFixed(3)}-wy+sin(wx*5.+uTime*2.6)*.018+sin(wz*7.-uTime*2.1+wx*3.)*.016;
  if(abs(wz)<1.62&&dd>0.){ outgoingLight=outgoingLight*exp(-uDeep*dd*3.4)*(1.-.25*smoothstep(0.,.3,dd))+uScat*(1.-exp(-dd*3.2)); outgoingLight=mix(outgoingLight,vec3(.72,.84,.82),smoothstep(1.9,.5,dd/max(fwidth(dd),1e-4))*.7*step(dd,.09)); } else if(abs(wz)<1.62&&dd>-.10) outgoingLight*=.62+.38*smoothstep(0.,-.10,dd); }
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"unit7",e}function Gg(s){let t=[],e={};return s.bones.forEach(([i,n,r],a)=>{let o=new ps;if(o.name=i,t.push(o),e[i]=o,o.userData.at=r,n>=0){let l=s.bones[n][2];o.position.set(r[0]-l[0],r[1]-l[1],r[2]-l[2]),t[n].add(o)}else o.position.set(...r);o.userData.rest=o.position.clone()}),{bones:t,by:e,root:t[0]}}function Fo(s,t){let e=new $s(s.geo,t),i=Gg(s);for(let n of i.bones)n.parent||e.add(n);return e.updateMatrixWorld(!0),e.bind(new Qs(i.bones)),e.frustumCulled=!1,e.castShadow=!0,e.receiveShadow=!0,{mesh:e,...i,model:s}}function Vg(s,[t,e,i],n=[-.62,.72,.3]){let o=new Uint16Array(8192),l=ur.toHalfFloat,c=Math.hypot(...n),h=n.map(g=>g/c);for(let g=0;g<32;g++)for(let _=0;_<64;_++){let x=(g+.5)/32*Math.PI,m=((_+.5)/64-.5)*2*Math.PI,y=Math.cos(x),w=Math.sin(x)*Math.cos(m),b=Math.sin(x)*Math.sin(m),A=(g*64+_)*4,S=Math.max(0,w*h[0]+y*h[1]+b*h[2]);for(let p=0;p<3;p++){let T=y>0?e[p]+(t[p]-e[p])*Math.min(1,y*1.7):e[p]*.5+(i[p]-e[p]*.5)*Math.min(1,-y*3);T+=[5,4.2,3][p]*e[p]*Math.pow(S,14),o[A+p]=l(T)}o[A+3]=l(1)}let u=new Fe(o,64,32,Me,li);u.mapping=kn,u.minFilter=u.magFilter=se,u.needsUpdate=!0;let d=new bs(s),f=d.fromEquirectangular(u).texture;return d.dispose(),u.dispose(),f}var Tc=class{constructor(t){this.io=t,this.units={},this.wait={},this.arenas={},this.env=Vg}unit(t){return this.wait["u"+t]||(this.wait["u"+t]=Promise.all([this.io.buf(`u/${t}.bin`),this.io.pixels(`u/${t}.webp`),this.io.pixels(`u/${t}_d.webp`)]).then(([e,i,n])=>this.units[t]={model:Xu(e),tex:qu(i,n)}))}common(){let t=e=>{let i=e.width>>1,n=e.height,r=e.data,a=new Uint8Array(i*n*4);for(let o=0;o<n;o++)for(let l=0;l<i;l++){let c=(o*i*2+l)*4,h=(o*i+l)*4;a[h]=r[c],a[h+1]=r[c+1],a[h+2]=r[c+2],a[h+3]=r[c+i*4]}return{data:a,width:i,height:n}};return this.wait.common||(this.wait.common=Promise.all([this.io.pixels("fx/fx.webp"),this.io.pixels("fx/water.webp")]).then(([e,i])=>{let n=t(e),r=new Fe(n.data,n.width,n.height,Me);r.flipY=!1,r.generateMipmaps=!0,r.minFilter=oi,r.magFilter=se,r.needsUpdate=!0,this.fx=r,this.water=t(i)}))}arena(t){return this.arenas[t]||(this.arenas[t]=Promise.all([this.io.pixels(`a/${t}_c0.webp`),this.io.pixels(`a/${t}_h0.webp`),this.io.pixels(`a/${t}_m0.webp`),this.io.json(`a/${t}.json`)]).then(([e,i,n,r])=>({c0:e,h0:i,m0:n,meta:r})))}async broken(t,e){for(let i of[1,2])try{let[n,r,a]=await Promise.all([this.io.pixels(`a/${t}_c${i}.webp`),this.io.pixels(`a/${t}_h${i}.webp`),this.io.pixels(`a/${t}_m${i}.webp`)]);e.tC&&e.addState(i,{c:n,h:r,m:a})}catch(n){this.io.warn&&this.io.warn(n)}}};var Yy=new U(0,ln,-Ii),Oo=new U(0,Wn*Ii,Wn*ln),Wg="varying vec2 vS; uniform vec4 uView; void main(){ vS=uView.xy+position.xy*uView.zw; gl_Position=vec4(position.xy,1.,1.); }",Xg=`
precision highp float; precision highp sampler2DShadow;
varying vec2 vS; uniform sampler2D tC, tM, tW; uniform sampler2DShadow tS; uniform mat4 uShM; uniform float uT, uShOn, uWind, uZone, uQ, uFlash, uDark; uniform vec2 uLim; uniform vec3 uDeep, uScat, uSky, uSunC; uniform vec4 uL[4]; uniform vec3 uLC[4]; uniform vec4 uRing; uniform vec3 uZC;
const float ST=${Ii}, CT=${ln}, D=${Wn.toFixed(1)}; const vec3 E=vec3(0.,${Oo.y},${Oo.z});
vec3 at(vec2 s,float h,out float t){ vec3 P=vec3(s.x,s.y*CT,-s.y*ST); t=(h-E.y)/(P.y-E.y); return E+t*(P-E); }
float sh(vec3 w){ if(uShOn<.5) return 1.; vec4 c=uShM*vec4(w,1.); vec3 q=c.xyz/c.w; if(any(greaterThan(abs(q.xy-.5),vec2(.495)))) return 1.; q.z-=.0012; vec2 px=vec2(1.1)/vec2(textureSize(tS,0));
  return (texture(tS,q+vec3(-px.x,-px.y*.4,0.))+texture(tS,q+vec3(px.x*.4,-px.y,0.))+texture(tS,q+vec3(px.x,px.y*.4,0.))+texture(tS,q+vec3(-px.x*.4,px.y,0.)))*.25; }
void main(){
  vec2 uv=vec2(vS.x/${Lr},vS.y/${An})*.5+.5, m=texture2D(tM,uv).rg; float fall=smoothstep(.505,.53,m.g), wd=min(m.g,.45)*(1.-fall);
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
  float zc=t*D; gl_FragDepth=clamp(.5+.5*(${((cn+Wi)/(cn-Wi)).toFixed(7)}-${(2*cn*Wi/(cn-Wi)).toFixed(5)}/zc),0.,1.);
}`,Bo=class{constructor(t,e,i,n=1){let{width:r,height:a}=t.c0;this.W=r,this.H=a,this.look=i,this.meta=t.meta;let o=this.pack(t.c0,t.h0);this.tC=new Fe(o,r,a,Me),this.tC.colorSpace=Ne,this.tC.minFilter=this.tC.magFilter=se,this.tC.generateMipmaps=!1,this.tC.needsUpdate=!0,this.mw=t.m0.width>>1,this.mh=t.m0.height,this.mask=this.packMask(t.m0),this.tM=new Fe(this.mask,this.mw,this.mh,Ai),this.tM.minFilter=this.tM.magFilter=se,this.tM.needsUpdate=!0,this.tW=new Fe(new Uint8Array(e.data.buffer.slice(e.data.byteOffset,e.data.byteOffset+e.data.byteLength)),e.width,e.height,Me),this.tW.wrapS=this.tW.wrapT=ls,this.tW.generateMipmaps=!0,this.tW.minFilter=oi,this.tW.magFilter=se,this.tW.needsUpdate=!0;let l=h=>new U(...h),c=this.u={tC:{value:this.tC},tM:{value:this.tM},tW:{value:this.tW},tS:{value:null},uShM:{value:new Gt},uShOn:{value:0},uT:{value:0},uWind:{value:1},uZone:{value:0},uQ:{value:1},uFlash:{value:0},uDark:{value:1},uLim:{value:new Bt(1.5,1.5)},uDeep:{value:l(i.deep)},uScat:{value:l(i.scat)},uSky:{value:l(i.sky)},uSunC:{value:l(i.sun)},uView:{value:new kt(0,0,Lr,An)},uL:{value:[0,0,0,0].map(()=>new kt)},uLC:{value:[0,0,0,0].map(()=>new U)},uRing:{value:new kt},uZC:{value:new U(1,1,1)}};this.mesh=new ce(new Ae().setAttribute("position",new le(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),new Oe({vertexShader:Wg,fragmentShader:Xg,uniforms:c,depthFunc:as,depthWrite:!0,toneMapped:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-100,this.states=[0,0,0,0,0,0],this.patch={}}pack(t,e,i=0,n=0,r=t.width,a=t.height){let o=new Uint8Array(r*a*4),l=t.data,c=e.data,h=t.width,u=t.height;for(let d=0;d<a;d++){let g=((u-1-(n+d))*h+i)*4,_=d*r*4;for(let x=0;x<r;x++,g+=4,_+=4)o[_]=l[g],o[_+1]=l[g+1],o[_+2]=l[g+2],o[_+3]=c[g]}return o}packMask(t,e=0,i=0,n=t.width>>1,r=t.height){let a=new Uint8Array(n*r*2),o=t.width,l=o>>1,c=t.data;for(let h=0;h<r;h++){let u=(t.height-1-i-h)*o;for(let d=0;d<n;d++){let f=(h*n+d)*2;a[f]=c[(u+e+d)*4],a[f+1]=c[(u+l+e+d)*4]}}return a}addState(t,e){this.meta.boxes.forEach((i,n)=>{let r=Math.round(i[0]*this.W),a=Math.round(i[2]*this.H),o=Math.min(this.W-r,Math.round((i[1]-i[0])*this.W)),l=Math.min(this.H-a,Math.round((i[3]-i[2])*this.H)),c=r>>1,h=a>>1,u=o>>1,d=l>>1,f=(this.meta.from||[])[n],g=f?Math.round(f[0]*this.W):r,_=f?Math.round(f[1]*this.H):a;this.patch[t+"_"+n]={x:r,y:a,w:o,h:l,c:this.soft(this.pack(e.c,e.h,g,_,o,l),this.tC.image.data,o,l,4,r,a,this.W,30),mx:c,my:h,mw:u,mh:d,m:this.soft(this.packMask(e.m,g>>1,_>>1,u,d),this.mask,u,d,2,c,h,this.mw,15)}})}soft(t,e,i,n,r,a,o,l,c){for(let h=0;h<n;h++)for(let u=0;u<i;u++){let d=Math.min(u,h,i-1-u,n-1-h);if(d>=c){u=Math.max(u,i-1-c);continue}let f=d/c;f=f*f*(3-2*f);let g=(h*i+u)*r,_=((o+h)*l+a+u)*r;for(let x=0;x<r;x++)t[g+x]=e[_+x]+(t[g+x]-e[_+x])*f+.5}return t}blend(t,e,i,n,r,a,o,l,c){let h=new Uint8Array(o*l*n),u=[];this.states.forEach((d,f)=>{let g=d&&this.patch[d+"_"+f];g&&u.push(c==="c"?[g.c,g.x,g.y,g.w,g.h]:[g.m,g.mx,g.my,g.mw,g.mh])});for(let d=0;d<l;d++)for(let f=0;f<o;f++){let g=((a+d)*i+r+f)*n,_=(d*o+f)*n,x=-1,m=e,y=g;for(let w of u){let b=r+f-w[1],A=a+d-w[2];if(b<0||A<0||b>=w[3]||A>=w[4])continue;let S=(A*w[3]+b)*n,p=w[0],T=0;for(let I=0;I<n;I++)T+=Math.abs(p[S+I]-e[g+I]);T>x&&(x=T,m=p,y=S)}for(let w=0;w<n;w++)h[_+w]=m[y+w]}return h}setTower(t,e,i){let n=this.patch[i+"_"+e];if(!n||this.states[e]===i)return!1;this.states[e]=i;let r=(a,o,l,c,h,u,d,f)=>{let g=new Fe(a,o,l,c);f&&(g.colorSpace=Ne),g.needsUpdate=!0,t.copyTextureToTexture(g,h,null,new Bt(u,d)),g.dispose()};return r(this.blend(e,this.tC.image.data,this.W,4,n.x,n.y,n.w,n.h,"c"),n.w,n.h,Me,this.tC,n.x,n.y,!0),r(this.blend(e,this.mask,this.mw,2,n.mx,n.my,n.mw,n.mh,"m"),n.mw,n.mh,Ai,this.tM,n.mx,n.my),!0}sunAt(t,e){let[i,n]=Dr(t,0,e),r=Math.min(this.mw-1,Math.max(0,(i/Lr+1)/2*this.mw|0)),a=Math.min(this.mh-1,Math.max(0,(n/An+1)/2*this.mh|0)),o=this.mask[(a*this.mw+r)*2]/255;return Math.min(1,Math.max(.12,1.5-o*1.45))}dispose(){this.tC.dispose(),this.tM.dispose(),this.tW.dispose(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};var Ri=Math.PI/180,{sin:J,cos:Se,max:jt,min:ge,abs:rn,exp:Yu,PI:he}=Math,Jy=he*2,hi=(s,t,e)=>{let i=ge(1,jt(0,(e-s)/(t-s)));return i*i*(3-2*i)},ei=(s,t,e)=>s+(t-s)*e,Tr={moss:1.55,monkeys:1.45,swifts:1.7,fox:1.5,hounds:1.4,parrot:1.75,croc:1.45,goat:1.6,snapper:1.18,tortoise:1.55,trapper:1.5,masked:1.42,fans:1.45,shields:1.45,kennel:1.55,sergeant:1.55,watch:1.12,cog:1.35,furnace:1.12,xbow:1.32,lancer:1.32,henry:1.62,trap:1.25,boulder:1.1,shark:1.5};for(let s in Tr)["watch","cog","furnace","xbow","lancer","henry","trap","boulder","shark"].includes(s)||(Tr[s]*=s==="snapper"?1.1:1.25);var Er={swifts:1.45,parrot:1.75},qg={moss:"moss",tortoise:"turtle",snapper:"turtle",fox:"quad",hounds:"quad",goat:"quad",croc:"croc",monkeys:"monkey",parrot:"bird",swifts:"bird",watch:"watch",cog:"cog",furnace:"furnace",trap:"trap",boulder:"still",shark:"shark"};var Yg={masked:{S:{spine:[10,0,0],chest:[4,-8,0],head:[-16,6,0],armR:[-28,0,-26],foreR:[-58,0,0],wR:[70,0,24],armL:[-22,0,24],foreL:[-62,0,0],wL:[70,0,-24],legL:[-20,0,6],shinL:[26,0,0],legR:[14,0,-8],shinR:[18,0,0]},A:{chest:[-6,-42,0],spine:[-4,-16,0],armR:[-150,0,-40],foreR:[-50,0,0],wR:[121,57,60],armL:[-46,0,26],root:[0,.03,-.1]},B:{chest:[18,44,0],spine:[16,18,0],armR:[-46,0,34],foreR:[-8,0,0],wR:[96,0,0],armL:[30,0,40],legL:[-34,0,0],legR:[30,0,0],root:[0,-.04,.24]},A2:{chest:[-4,40,0],spine:[-2,14,0],armL:[-64,0,76],foreL:[-70,0,0],wL:[40,0,40],root:[0,0,-.08]},B2:{chest:[12,-46,0],spine:[12,-16,0],armL:[-74,0,-40],foreL:[-12,0,0],wL:[92,0,-20],armR:[24,0,-36],legR:[-34,0,0],legL:[28,0,0],root:[0,-.04,.22]}},fans:{S:{spine:[2,0,0],chest:[-2,10,0],head:[-10,-4,4],armR:[-34,0,-40],foreR:[-86,0,0],wR:[100,0,54],armL:[-16,0,34],foreL:[-64,0,0],wL:[34,0,26],hips:[0,0,3],legL:[-8,0,4],shinL:[12,0,0],legR:[8,0,-5]},A:{chest:[-4,-58,0],spine:[-2,-30,0],head:[0,46,0],armR:[-60,0,-84],foreR:[-58,0,0],armL:[-60,0,10],root:[0,.04,-.06],legR:[-26,0,0],shinR:[50,0,0],wR:[60,0,0]},B:{chest:[6,62,0],spine:[8,34,0],head:[0,-50,0],armR:[-92,0,36],foreR:[-4,0,0],wR:[130,0,0],armL:[20,0,60],foreL:[-20,0,0],legL:[-24,0,0],legR:[28,0,0],root:[0,-.02,.12]}},trapper:{S:{spine:[9,0,0],chest:[2,0,0],head:[-16,0,0],armR:[-22,0,-22],foreR:[-50,0,0],wR:[40,0,0],armL:[-10,0,24],foreL:[-36,0,0],legL:[-10,0,7],shinL:[16,0,0],legR:[8,0,-7],shinR:[8,0,0]},A:{chest:[-14,-30,0],spine:[-10,-14,0],head:[6,24,0],armR:[-184,0,-18],foreR:[-66,0,0],wR:[200,37,21],armL:[-78,0,6],foreL:[-10,0,0],legL:[-26,0,0],shinL:[10,0,0],root:[0,.02,-.1]},B:{chest:[24,34,0],spine:[18,14,0],head:[-14,-20,0],armR:[-48,0,14],foreR:[-4,0,0],wR:[90,0,0],armL:[30,0,30],legL:[-28,0,0],legR:[30,0,0],root:[0,-.04,.14]}},shields:{S:{spine:[8,0,0],chest:[0,-14,0],head:[-14,14,0],armL:[-52,0,8],foreL:[-46,0,0],shield:[84,-10,0],armR:[-22,0,-28],foreR:[-80,0,0],wR:[103,0,20],legL:[-20,0,6],shinL:[26,0,0],legR:[16,0,-7],shinR:[12,0,0]},A:{chest:[-2,-34,0],spine:[-4,-12,0],armR:[34,0,-34],foreR:[-112,0,0],wR:[137,0,-34],root:[0,0,-.1]},B:{chest:[10,34,0],spine:[12,12,0],armR:[-88,0,6],foreR:[-4,0,0],wR:[160,0,34],armL:[-44,0,22],legL:[-30,0,0],legR:[32,0,0],root:[0,-.03,.22]}},sergeant:{S:{spine:[-2,0,0],chest:[-6,0,0],head:[-8,0,0],armR:[-10,0,-30],foreR:[-96,0,0],wR:[65,0,10],armL:[6,0,42],foreL:[-84,0,-40],legL:[-6,0,6],legR:[6,0,-6]},A:{chest:[-10,-36,0],spine:[-6,-14,0],armR:[-158,0,-34],foreR:[-48,0,0],wR:[200,61,-13],armL:[-30,0,40],root:[0,.03,-.09]},B:{chest:[20,42,0],spine:[16,16,0],armR:[-44,0,30],foreR:[-6,0,0],wR:[112,0,0],armL:[26,0,40],foreL:[-60,0,0],legL:[-32,0,0],legR:[30,0,0],root:[0,-.03,.2]}},kennel:{S:{spine:[6,0,0],chest:[2,0,0],head:[-14,0,0],armR:[-26,0,-26],foreR:[-62,0,0],wR:[82,0,0],armL:[-8,0,30],foreL:[-40,0,0],legL:[-8,0,7],legR:[8,0,-7]},A:{chest:[-6,-40,0],spine:[-6,-14,0],armR:[10,0,-60],foreR:[-104,0,0],wR:[165,0,-30],armL:[-60,0,10],root:[0,0,-.1]},B:{chest:[14,40,0],spine:[14,16,0],armR:[-84,0,14],foreR:[-4,0,0],wR:[126,0,52],armL:[20,0,40],legL:[-30,0,0],legR:[30,0,0],root:[0,-.03,.2]}},xbow:{S:{spine:[2,0,0],chest:[0,-20,0],head:[-10,20,0],armR:[-58,0,-14],foreR:[-66,0,0],armL:[-74,0,-10],foreL:[-26,0,0],wR:[35,-7,-141],legL:[-14,0,6],shinL:[12,0,0],legR:[12,0,-6]},A:{chest:[2,-8,0],head:[6,8,6],armR:[-66,0,-10],foreR:[-60,0,0],armL:[-84,0,-14],foreL:[-14,0,0],root:[0,0,.02],wR:[32,-7,-143]},B:{chest:[-12,4,0],spine:[-8,0,0],armR:[-70,0,-14],foreR:[-78,0,0],armL:[-92,0,-10],foreL:[-30,0,0],head:[-6,0,0],root:[0,0,-.09],wR:[62,-3,-151]}},lancer:{S:{spine:[2,0,0],chest:[0,-10,0],head:[-10,10,0],armR:[-40,0,-30],foreR:[-100,0,0],wR:[154,0,13],armL:[-14,0,26],foreL:[-40,0,0],legL:[-14,0,6],legR:[12,0,-6]},A:{chest:[-14,-50,0],spine:[-10,-14,0],head:[6,50,0],armR:[-140,0,-50],foreR:[-34,0,0],wR:[14,0,-36],armL:[-84,0,0],foreL:[-6,0,0],legL:[-24,0,0],root:[0,.02,-.12]},B:{chest:[22,46,0],spine:[18,16,0],head:[-14,-36,0],armR:[-60,0,10],foreR:[-4,0,0],wR:[113,0,53],armL:[30,0,30],legL:[-20,0,0],legR:[26,0,0],root:[0,-.03,.1]}},henry:{S:{spine:[-2,0,0],chest:[-3,0,0],head:[-8,0,0],armR:[-28,0,-20],foreR:[-58,0,0],armL:[6,0,34],foreL:[-74,0,-30],wR:[-38,-25,-175],legL:[-6,0,8],legR:[6,0,-8]},A:{chest:[-4,-30,0],spine:[-2,-8,0],head:[2,34,0],armR:[-60,0,-12],foreR:[-34,0,0],armL:[-54,0,0],foreL:[20,0,40],root:[0,0,-.04],wR:[10,-1,-132]},B:{chest:[-14,-20,0],spine:[-10,-8,0],head:[-6,26,0],armR:[-78,0,-12],foreR:[-44,0,0],armL:[-40,0,0],foreL:[10,0,30],root:[0,.02,-.12],wR:[41,1,-140]}},monkeys:{S:{spine:[26,0,0],chest:[10,0,0],neck:[-14,0,0],head:[-24,0,0],armR:[-34,0,-10],foreR:[-16,0,0],armL:[-28,0,10],foreL:[-20,0,0],legL:[-36,0,14],shinL:[44,0,0],legR:[-30,0,-14],shinR:[40,0,0]},A:{chest:[-10,-36,0],spine:[-24,-10,0],armR:[-140,0,-40],foreR:[-40,0,0],armL:[-120,0,40],foreL:[-40,0,0],jaw:[22,0,0],root:[0,.1,-.06]},B:{chest:[22,32,0],spine:[10,8,0],armR:[-52,0,24],foreR:[-4,0,0],armL:[-60,0,-20],jaw:[30,0,0],root:[0,.03,.24]}}};var Mn=class{constructor(t=90,e=9){this.k=t,this.c=e,this.x=0,this.v=0}step(t,e=0){return this.v+=((e-this.x)*this.k-this.v*this.c)*t,this.x+=this.v*t,this.x}},Es=class{constructor(t,e){this.card=t,this.u=e,this.by=e.by,this.kind=qg[t]||"human",this.h=Yg[t],this.scale=Tr[t]||1,this.fly=Er[t]||0,this.reset(),this.rest={};for(let i of e.bones)this.rest[i.name]=i.userData.rest;if(e.by.shield){let i=e.by.shield.position.copy(this.rest.shield);i.y-=.078,i.z+=.016}this.leg=this.kind==="human"||this.kind==="monkey"?[e.by.legL&&Zu(e.by.legL,e.by.shinL),e.by.shinL&&Zu(e.by.shinL,e.by.footL)]:this.kind==="quad"?[.2,.15]:null}reset(t=Math.random()){this.t=t*40,this.sd=t,this.ph=t*6,this.w=0,this.run=0,this.hitT=9,this.wind=.4,this.atk=9,this.alt=0,this.drop=-1,this.deadT=-1,this.look=0,this.lookT=0,this.lookTo=0,this.act={},this.shellK=0,this.flatK=0,this.aim=0,this.heat=0,this.spin=0,this.air=1,this.sx=new Mn(150,11),this.sz=new Mn(150,11),this.sq=new Mn(260,14),this.lag=new Mn(46,6),this.turn=new Mn(52,6),this.vert=new Mn(70,7),this.gone={},this.fallX=1,this.fallZ=0,this.R={},this.T={},this.y0=0}swing(t){this.wind=jt(.08,t),this.atk=-this.wind,this.alt^=1}hit(t=0,e=0,i=1){this.sx.v+=e*190*i,this.sz.v+=-t*190*i,this.sq.v-=1.4*i,this.hitT=0}land(){this.sq.v-=5.5,this.vert.v-=5}do(t,e=.6){this.act[t]={t:0,d:e}}die(t=0,e=1){this.deadT=0;let i=Math.hypot(t,e)||1;this.fallX=e/i,this.fallZ=-t/i,this.sq.v+=2}add(t,e=0,i=0,n=0){let r=this.R[t]||(this.R[t]=[0,0,0]);r[0]+=e,r[1]+=i,r[2]+=n}mix(t,e){if(e)for(let i in t)i==="root"?(this.ox+=t.root[0]*e,this.oy+=t.root[1]*e,this.oz+=t.root[2]*e):this.add(i,t[i][0]*e,t[i][1]*e,t[i][2]*e)}blend(t,e){let i=this.h.S;for(let n in t)if(n==="root")this.ox+=t.root[0]*e,this.oy+=t.root[1]*e,this.oz+=t.root[2]*e;else{let r=i[n]||[0,0,0];if(n[0]==="a"||n[0]==="f"||n[0]==="w")this.add(n,(t[n][0]-r[0])*e,(t[n][1]-r[1])*e,(t[n][2]-r[2])*e);else{let o=(n==="spine"||n==="chest")&&t[n][0]>0?.6:1;this.add(n,t[n][0]*e*o,t[n][1]*e,t[n][2]*e)}}}update(t,e=0,i=0){t=ge(t,.05),this.t+=t,this.atk+=t,this.hitT+=t;let n=e/this.scale;this.w+=((e>.06?1:0)-this.w)*ge(1,t*12),this.lag.step(t,ge(1.6,n*.75)),this.turn.step(t,jt(-1,ge(1,i*.12))),this.vert.step(t,0);let r=this.sq.step(t,0);this.sx.step(t),this.sz.step(t);for(let g in this.act){let _=this.act[g];_.t+=t,_.t>_.d&&delete this.act[g]}for(let g in this.R){let _=this.R[g];_[0]=_[1]=_[2]=0}this.ox=this.oy=this.oz=0,this.rx=this.ry=this.rz=0,this.sy=1,(this.lookT-=t)<0&&(this.lookT=.8+Math.random()*2.4,this.lookTo=(Math.random()-.5)*50),this.look+=(this.lookTo*(1-this.w)-this.look)*ge(1,t*4);let a=1+this.atk/this.wind,o=0,l=0;if(this.atk<0)o=a<.62?hi(0,.62,a):1-hi(.66,.98,a),l=a<.68?0:((a-.68)/.32)**2.2;else if(this.atk<.62){let g=this.atk;l=g<.09?1+.1*J(g/.09*he):1-hi(.12,.6,g)}this.A=o,this.B=l,this[this.kind](t,n,o,l),this.common(t,r);for(let g of this.u.bones){let _=this.R[g.name];_&&g.rotation.set(_[0]*Ri,_[1]*Ri,_[2]*Ri);let x=this.gone[g.name];x!==void 0&&g.scale.setScalar(jt(.001,x))}let c=this.u.mesh,h=this.u.root,u=this.scale;h.position.copy(this.rest[h.name]),h.position.x+=this.ox,h.position.y+=this.oy,h.position.z+=this.oz;let d=jt(.3,this.sy*(1+r*.22)),f=1/Math.sqrt(jt(.4,d));c.scale.set(u*f,u*d,u*f),c.userData.tilt=[this.rx*Ri,this.ry*Ri,this.rz*Ri]}common(t,e){let i=this.u.root.name,n=this.kind;if(n!=="still"&&(this.add(i,this.sx.x,0,this.sz.x),this.by.head&&this.add("head",-this.sx.x*.9,0,-this.sz.x*.8),this.deadT>=0)){let r=this.deadT+=t,a=ge(1,(r/.42)**2),o=r>.42?rn(J((r-.42)*13))*Yu(-(r-.42)*9)*10:0,l=a*88-o;if(n==="watch"||n==="cog"||n==="furnace")this.sy=1-.45*hi(0,.5,r),this.rx=7*hi(0,.5,r)*this.fallX,this.rz=9*hi(0,.5,r)*this.fallZ;else if(this.fly)this.rx=l*.9*this.fallX,this.rz=l*.7+r*300*(1-a),this.air=1-a;else if(n==="moss"||n==="turtle")if(this.card==="snapper"){let c=this.sd>.5?1:-1;this.rz=c*(30*a-o*.5),this.rx=9*a,this.oy+=.34*J(a*he)+.1*a;for(let h of["fL","fR","bL","bR"])this.gone[h]=1-.35*a;this.add("neck",40*a,26*c*a,30*c*a)}else this.add("body",0,0,l*1.75),this.oy+=.17*a+.3*J(a*he);else if(n==="croc")this.add("hips",0,0,(this.sd>.5?1:-1)*l*1.85),this.oy+=.28*J(a*he)-.06*a,this.add("jaw",30*a,0,0);else if(n==="quad"){this.rz=(this.sd>.5?1:-1)*l,this.oy+=a*.12;for(let c of["fUpL","fUpR","bUpL","bUpR"])this.add(c,-24*a+14*o*.1,0,0)}else this.rx=l*this.fallX,this.rz=l*this.fallZ,this.oy+=.06*a,this.add("armL",-50*a,0,60*a),this.add("armR",-40*a,0,-64*a),this.add("legL",-20*a,0,10*a),this.add("legR",14*a,0,-8*a),this.add("head",14*o*.1,0,0)}}chain(t,e,i,n=1,r=0){let a=this.lag.x,o=this.turn.x,l=this.vert.x;for(let c=0;c<t.length;c++){let h=c/t.length,u=J(this.t*i[1]-c*.9+this.sd*9);this.add(t[c],(e[c]||0)+(a*14+l*10)*n*(.6+h),o*34*(.5+h)*n+(r?0:u*i[0]*(.5+h)),r?u*i[0]*(.5+h):0)}}human(t,e,i,n){let r=this.card,a=this.h.S,o=this.t,l=this.w,c=1-l;this.ph+=e*t*4.9;let h=this.ph,u=J(h),d=J(o*2.3)*c;for(let b in a){let S=b[0]==="l"||b.startsWith("shin")?c:1;this.add(b,a[b][0]*S,a[b][1]*S,a[b][2]*S)}let f=ge(1,jt(0,(e-.55)/.6)),g=ei(30,42,f)*l,_=(b,A)=>{let S=-J(A)*g,p=(jt(0,J(A+2.1))*ei(46,74,f)+6)*l;this.add("leg"+b,S-4*l,0,0),this.add("shin"+b,p,0,0),this.add("foot"+b,(-S-p)*.62+jt(0,-J(A))*10*l,0,0)};_("L",h),_("R",h+he);let x=r==="shields"?.35:r==="xbow"||r==="henry"?.2:.75;this.add("armL",u*30*l*x,0,0),this.add("armR",-u*26*l*x*.8,0,0),this.add("hips",0,u*7*l,Se(h)*5*l),this.add("spine",(7+9*f)*l,-u*5*l,-Se(h)*3*l),this.add("chest",0,-u*9*l,0),this.add("head",-8*l*f,u*7*l,0),this.oy+=rn(Se(h))*.035*l*(1+f),this.add("chest",-d*1.8,0,0),this.add("armL",d*1.6,0,d*1.5),this.add("armR",d*1.6,0,-d*1.5),this.add("head",d*1.5+J(o*.9+2)*2*c,this.look*(i+n>0?0:.55),J(o*.7)*2*c),this.oy+=d*.004;let m=this.h.A2&&this.alt;this.blend(m?this.h.A2:this.h.A,i),this.blend(m?this.h.B2:this.h.B,n);{let b=this.R,A=(b.spine?.[0]||0)+(b.chest?.[0]||0)+(b.hips?.[0]||0);A>6&&this.add("head",-(A-6),0,0)}let y=b=>{let A=this.act[b];return A?J(ge(1,A.t/A.d)*he)**.6:0},w;(w=y("whistle"))&&(this.add("armL",-100*w,0,-10*w),this.add("foreL",-84*w,0,0),this.add("head",-14*w,0,0),this.add("chest",-8*w,0,0)),(w=y("lay"))&&(this.add("spine",34*w,0,0),this.add("legL",-46*w,0,0),this.add("shinL",74*w,0,0),this.add("legR",-34*w,0,0),this.add("shinR",66*w,0,0),this.oy-=.1*w,this.add("armL",-40*w,0,0)),(w=y("cheer"))&&(this.add("armR",-130*w+J(o*14)*12*w,0,0),this.add("armL",-140*w-J(o*14)*12*w,0,0),this.oy+=rn(J(o*9))*.09*w,this.add("head",-8*w,0,0)),(w=y("order"))&&(this.add("armR",-86*w,0,24*w),this.add("foreR",80*w,0,0),this.add("wR",60*w,0,0),this.add("chest",0,20*w,0)),(w=y("block"))&&(this.add("armL",-24*w,0,-14*w),this.add("shield",14*w,-6*w,0),this.add("spine",8*w,0,0),this.oz-=.06*w),(w=y("roar"))&&(this.add("armR",-90*w,0,-30*w),this.add("armL",-90*w,0,40*w),this.add("foreL",60*w,0,0),this.add("head",-14*w,J(o*30)*3*w,0),this.add("chest",-14*w,0,0),this.oy+=.04*w),this.gone.wR=(r==="fans"||r==="trapper"||r==="lancer")&&this.atk>.02&&this.atk<(this.back??(r==="fans"?1.6:.55))?0:1,this.by.cape1&&this.chain(this.by.cape3?["cape1","cape2","cape3"]:["cape1","cape2"],[2,3,3],[2.4,1.7],1,1),this.by.pony1&&this.chain(["pony1","pony2","pony3"],[0,2,4],[6,2.1],1.2),this.by.tail1&&this.chain(["tail1","tail2"],[0,8],[9,3],1.4),this.by.sash1&&this.chain(["sash1","sash2"],[0,0],[3,2.2],-.8,1),this.ground2(["L","R"])}ground2(t){let e=this.R,[i,n]=this.leg,r=e.hips||[0,0,0],a=9;for(let o of t){let l=((e["leg"+o]?.[0]||0)+r[0])*Ri,c=(e["shin"+o]?.[0]||0)*Ri,h=(e["leg"+o]?.[2]||0)*Ri;a=ge(a,-(i*Se(l)+n*Se(l+c))*Se(h))}this.oy+=-(i+n)-a}monkey(t,e,i,n){let r=this.h.S,a=this.w,o=this.t,l=1-a;this.ph+=e*t*5.4;let c=this.ph;for(let g in r)this.add(g,...r[g]);let h=J(c),u=J(c+.5);this.add("armL",h*52*a-14*a,0,0),this.add("armR",u*52*a-14*a,0,0),this.add("legL",-J(c+2.6)*44*a,0,0),this.add("legR",-J(c+3)*44*a,0,0),this.add("spine",(12+12*Se(c))*a,0,0),this.add("head",(-14-8*Se(c))*a,0,0),this.oy+=jt(0,J(c+1.2))*.15*a;let d=jt(0,J(o*.9+this.sd*9)-.86)*7*l;this.add("armR",-90*d,0,20*d),this.add("foreR",-100*d+J(o*26)*16*d,0,0),this.add("head",J(o*2)*3*l,this.look*.9,d*16),this.add("chest",-J(o*3)*2*l,0,0),this.add("jaw",4+4*J(o*2.2),0,0),this.add("earL",0,J(o*7)*5,0),this.add("earR",0,-J(o*7)*5,0),this.blend(this.h.A,i),this.blend(this.h.B,n);let f=this.act.steal;if(f){let g=J(ge(1,f.t/f.d)*he);this.oy+=g*.32,this.ry+=ge(1,f.t/f.d)*360,this.add("armR",-120*g,0,0),this.add("armL",-120*g,0,0)}this.chain(["tail1","tail2","tail3","tail4"],[-6,-10,-8,14],[13,2.6],-.9),this.ground2(["L","R"])}quad(t,e,i,n){let r=this.card,a=this.w,o=this.t,l=1-a,c=this.run=ei(this.run,this.charge?1:r==="goat"?0:ge(1,jt(0,(e-.62)*2.4)),ge(1,t*6));this.ph+=e*t*ei(5.6,3.9,c);let h=this.ph,u=(m,y,w,b)=>{let A=-J(w)*b,S=jt(0,J(w+2))*b*1.35,p=m==="f";this.add(m+"Up"+y,A*a,0,0),this.add(m+"Lo"+y,(p?-1:1)*0+(p?S*.9:S*.75)*a,0,0),this.add(m+"Ft"+y,(-A*.35-S*.25)*a,0,0)},d=ei(30,52,c),f=c;u("f","L",ei(h,h,f),d),u("f","R",ei(h+he,h+.55,f),d),u("b","R",ei(h+.15,h+he+.2,f),d),u("b","L",ei(h+he+.15,h+he+.75,f),d),this.oy+=(rn(Se(h))*.035*(1-c)+jt(0,J(h+.9))*.17*c)*a;let g=J(h+.4)*c*a;this.add("hips",g*11,0,0),this.add("spine",-g*13,0,0),this.add("chest",-g*6+3*a,J(h)*3*a*(1-c),0),this.add("neck",(10*c+J(h*2)*3)*a,0,0),this.add("head",g*9-4*c*a-6,0,0);let _=J(o*2.6)*l;this.add("chest",_*1.2,0,0),this.add("neck",_*1.6,this.look*.5,0),this.add("head",0,this.look*.5,J(o*.8)*5*l);let x=jt(0,J(o*1.7+this.sd*5)-.9)*10;if(this.add("earL",0,x*26,-c*22),this.add("earR",0,0,c*22+x*20),this.add("jaw",r==="hounds"?8+6*J(o*11):0,0,0),r==="goat"){if(this.add("neck",-16*i+40*n+(this.charge?26:0),0,0),this.add("head",-8*i+34*n+(this.charge?24:0),0,0),this.add("hips",-26*i+6*n,0,0),this.add("fUpL",-46*i,0,0),this.add("fUpR",-58*i,0,0),this.add("fLoL",60*i,0,0),this.add("fLoR",70*i,0,0),this.oz+=-.16*i+.3*n,this.oy+=.18*i,this.chain(["beard"],[0],[7,2.4],-1.2),this.chain(["tail1"],[0],[16,9],.3),l>.5&&i+n<.05){let m=jt(0,J(o*.8+this.sd*7)-.8)*5;this.add("fUpR",-30*m*rn(J(o*6)),0,0),this.add("neck",14*m,0,0)}}else if(this.add("hips",9*i-6*n,0,0),this.add("chest",10*i-10*n,0,0),this.add("neck",14*i-12*n,0,0),this.add("head",-16*i+6*n,0,n*(this.alt?16:-16)),this.add("jaw",34*i+26*n*(this.atk<0?1:jt(0,1-this.atk*12)),0,0),this.add("fUpL",20*i-44*n,0,0),this.add("fUpR",16*i-34*n,0,0),this.add("bUpL",-12*i+34*n,0,0),this.add("bUpR",-12*i+30*n,0,0),this.oy+=-.07*i+.1*n,this.oz+=-.13*i+.32*n,this.chain(["tail1","tail2","tail3"],r==="fox"?[-4,-4,-6]:[10,4,0],r==="fox"?[9,1.9]:[17,8-3*a],r==="fox"?-.9:-.3),r==="fox"){for(let p=1;p<4;p++)this.add("tail"+p,J(h-.7-p*.8)*(7+5*p)*a*(.5+.5*c),J(h*.5-p*.9)*(9+5*p)*a,0);this.add("hips",0,J(h*.5)*6*a,J(h*.5)*7*a),this.oy+=jt(0,J(h+.9))*.07*c*a;let m=1+this.atk/this.wind,y=this.atk<0?jt(0,(m-.46)/.54):1,w=this.atk<0?J(y*he*.94):0,b=this.atk<0?hi(0,.2,m)*(1-hi(.4,.52,m)):0,A=this.atk>.13&&this.atk<.46?J((this.atk-.13)/.33*he):0,S=this.atk<0?hi(.45,1,y):1-hi(.06,.34,this.atk);this.oy+=w*.46-b*.05+A*.15,this.add("hips",b*-4-34*w*(1-S)+40*S-10*A,0,J(o*44)*7*b),this.add("neck",-18*S,0,0);for(let p of["L","R"])this.add("fUp"+p,-44*w,0,0),this.add("fLo"+p,40*w*(1-S),0,0),this.add("bUp"+p,40*w*(1-S)-20*S,0,0);this.add("tail1",26*w-30*S,0,0),this.add("tail2",16*w-14*S,J(o*30)*12*b,0)}if(this.act.howl){let m=J(ge(1,this.act.howl.t/this.act.howl.d)*he);this.add("neck",-30*m,0,0),this.add("head",-34*m,0,0),this.add("jaw",24*m,0,0)}}four(t,e,i){this.add("fL",-J(t)*e*i,0,jt(0,Se(t))*14*i),this.add("bR",-J(t+.3)*e*i,0,-jt(0,Se(t))*14*i),this.add("fR",J(t)*e*i,0,-jt(0,-Se(t))*14*i),this.add("bL",J(t+.3)*e*i,0,jt(0,-Se(t))*14*i)}moss(t,e,i,n){let r=this.w,a=this.t,o=1-r;this.ph+=e*t*7;let l=this.ph;this.four(l,34,r),this.add("body",0,J(l)*6*r,J(l)*9*r),this.oy+=rn(Se(l))*.05*r,this.add("head",J(a*1.9)*4*o-6,this.look*.8,-J(l)*5*r),this.add("jaw",jt(0,J(a*1.1+this.sd*8)-.8)*50,0,0),this.add("cap",this.lag.x*-5+this.vert.x*8+J(a*2.2)*2,0,this.turn.x*12),this.add("body",-16*i+30*n,0,0),this.add("head",-20*i+12*n,0,0),this.add("jaw",26*i,0,0),this.oz+=-.1*i+.26*n,this.oy+=.06*i+.05*n;let c=this.flatK=ei(this.flatK,this.flat?1:0,ge(1,t*(this.flat?14:9)));if(c>.01){this.add("body",0,0,178*c),this.oy+=.17*c+(c<.98?.5*J(c*he):0);for(let[h,u]of[["fL",0],["fR",1.6],["bL",3],["bR",4.4]])this.add(h,J(a*13+u)*34*c,0,0);this.add("head",-14*c+J(a*9)*8*c,0,0)}this.hh=.62}turtle(t,e,i,n){let r=this.card,a=r==="snapper",o=this.w,l=this.t,c=1-o;this.ph+=e*t*(a?3.4:6.5);let h=this.ph;if(this.four(h,a?24:26,o),this.add("body",J(h*2)*1.6*o,J(h)*3*o,J(h)*4*o),this.oy+=rn(Se(h))*.022*o+J(l*1.5)*.006,this.add("neck",J(l*1.2)*4+J(h*2)*3*o,this.look*.5*c+J(h)*5*o,0),this.add("head",-J(l*1.2)*4-6,this.look*.4,0),this.add("jaw",jt(0,J(l*.7+this.sd*4)-.75)*30,0,0),this.chain(["tail1","tail2"],[0,0],[10,1.6],-.3),a)this.add("neck",-26*i+22*n,0,0),this.add("head",8*i-14*n,0,0),this.add("jaw",42*i+10*n*(this.atk<0?1:0),0,0),this.add("body",-11*i+9*n,0,0),this.add("fL",-34*i+10*n,0,0),this.add("fR",-34*i+10*n,0,0),this.oy+=.16*i-.05*n,this.oz+=-.1*i+.22*n;else{this.add("neck",-16*i+18*n,0,0),this.add("head",-14*i+12*n,0,0),this.add("jaw",24*i,0,0),this.oz+=-.05*i+.14*n;let f=this.act.ink;if(f){let g=J(ge(1,f.t/f.d)*he);this.oy+=g*.08,this.add("shell",0,0,J(f.t*26)*5*g),this.add("neck",-20*g,0,0)}}let u=this.shellK=ei(this.shellK,this.hill||this.shell?1:0,ge(1,t*(this.hill?30:this.shell?16:5)));if(u>.004){let f=1-u*.97;for(let g of["neck","tail1","fL","fR","bL","bR"])this.gone[g]=f;this.oy-=(a?.34:.17)*u,this.shell&&this.add("shell",J(l*40)*1.2*u,0,0)}else for(let f of["neck","tail1","fL","fR","bL","bR"])this.gone[f]=1;let d=this.act.wake;if(d){let f=d.t/d.d;this.add("body",J(f*30)*5*(1-f),0,Se(f*34)*6*(1-f)),this.add("neck",-24*J(f*he),0,0),this.add("jaw",40*J(f*he),0,0),this.oy+=.25*J(ge(1,f*1.6)*he)}}croc(t,e,i,n){let r=this.w,a=this.t,o=1-r,l=this.swim?1:0;this.ph+=e*t*5.4;let c=this.ph;for(let[u,d,f]of[["fUpL",0,1],["bUpR",.2,-1],["fUpR",he,-1],["bUpL",he+.2,1]])this.add(u,0,Se(c+d)*30*r*f,jt(0,-J(c+d))*22*r*f+(l?-40*f:0)),this.add(u.replace("Up","Lo"),0,0,-jt(0,-J(c+d))*14*r*f);let h=u=>J(c-u)*ei(13,14,l)*r+J(a*1.4-u)*3*o;this.add("hips",0,h(.8),0),this.add("spine",0,-h(.3)*.9,0),this.add("hips",0,0,-J(c)*7*r*(1-l)),this.add("chest",0,h(0)*.7,J(c)*10*r*(1-l)),this.add("head",-4+J(a*1.3)*3*o,h(-.8)*.75+this.look*.5,0);for(let u=1;u<5;u++)this.add("tail"+u,u===1?-3:-2,h(.8+u*.75)*(1+u*.3)+this.turn.x*14,0);if(this.oy+=rn(Se(c))*.02*r-l*.16,this.add("jaw",jt(0,J(a*.6+this.sd*6)-.5)*34*(.5+.5*o),0,0),this.add("chest",-14*i+6*n,0,0),this.add("head",-26*i+12*n,0,n*(this.alt?30:-30)*(this.atk>0?Se(this.atk*26):1)),this.add("jaw",46*i+34*n*(this.atk<0?1-this.B:0),0,0),this.oz+=-.14*i+.34*n,this.oy+=.05*i,this.add("tail1",0,26*i-30*n,0),this.add("tail3",0,30*i-36*n,0),this.alt&&this.atk>0&&this.atk<.62&&!l){let u=hi(.02,.56,this.atk),d=J(u*he),f=this.sd>.5?1:-1;this.add("hips",0,0,360*u*f),this.oy+=.27*d,this.oz+=.1*d,this.add("jaw",-14*d,0,0);for(let g of["fUpL","bUpL","fUpR","bUpR"])this.add(g,0,0,(g.endsWith("L")?-34:34)*d);for(let g=1;g<5;g++)this.add("tail"+g,0,J(this.atk*22-g)*14*d,0)}}bird(t,e,i,n){let r=this.card==="parrot",a=this.t,o=this.w,l=this.down=ei(this.down||0,this.ground?1:0,ge(1,t*9)),c=(r?11:19)*(1+.25*o),h=r?0:hi(.55,.9,J(a*1.1+this.sd*12))*o;this.ph+=t*c*(1-h*.85);let u=this.ph,d=J(u),f=(r?48:52)*(1-h*.8)*(1-l*.6),g=(_,x)=>{this.add("w1"+x,0,_*Se(u)*12,_*(d*f+8)-_*l*34),this.add("w2"+x,0,-_*jt(0,-Se(u))*14,_*(J(u-.8)*f*.62)),this.by["w3"+x]&&this.add("w3"+x,0,0,_*J(u-1.5)*f*.5)};if(g(1,"L"),g(-1,"R"),this.oy+=(-d*(r?.055:.03)+J(a*2.1+this.sd*9)*.05)*(1-l),this.add("body",(r?-20:-4)+24*o*(r?1:.7)+l*10,0,this.turn.x*-26+(l?J(a*22)*8*l:0)),this.add("head",(r?12:0)-18*o*(r?1:.4)+J(a*1.7)*4,this.look*.6,0),this.add("tail1",J(a*3)*6+d*5-10*this.lag.x,this.turn.x*16,0),r&&(this.add("tail2",J(a*3-1)*8,this.turn.x*20,0),this.add("legL",40*o-10,0,0),this.add("legR",40*o-14,0,0),this.add("jaw",this.act.echo?rn(J(a*16))*30:jt(0,J(a*1.3)-.8)*60,0,0),this.act.echo)){let _=J(ge(1,this.act.echo.t/this.act.echo.d)*he);this.add("w1L",0,0,40*_),this.add("w1R",0,0,-40*_),this.oy+=.15*_,this.add("head",-16*_,J(a*12)*14*_,0)}r?(this.add("neck",-30*i+30*n,0,0),this.add("head",-16*i+18*n,0,0),this.add("jaw",20*n,0,0),this.oz+=-.06*i-.05*n):(this.add("body",-24*i+44*n,0,0),this.oz+=-.2*i+.5*n,this.oy+=.22*i-.42*n,this.add("w1L",0,40*n,20*i),this.add("w1R",0,-40*n,-20*i))}watch(t,e,i,n){let r=this.t;this.add("turn",0,this.aim/Ri,0),this.add("head",J(r*1.4)*4-6*i,i+n>.02?0:this.look*.6,0),this.add("bow",-3+4*i-9*n,0,0),this.T.bow=-.1*n;let a=J(r*3.1),o=J(r*3.1-1),l=J(r*3.1-2);this.add("flag",0,a*14,0),this.add("flag2",0,o*24,0),this.add("flag3",0,l*30,0),this.add("top",J(r*.9)*.5,0,J(r*.7)*.6+this.sz.x*.3),this.rise(),this.slide("bow",this.T.bow)}cog(t,e,i,n){this.spin+=t*(60+900*i+400*n),this.add("turn",0,this.aim/Ri,0),this.add("drum",0,this.spin,0),this.add("key",-this.spin*.5,0,0),this.add("gb",0,0,this.spin*.45),this.add("gs",0,0,-this.spin*.79),this.add("arm",-8*i+16*n,0,0),this.slide("arm",.03*i-.13*n),this.add("turn",4*i-7*n,0,J(this.t*31)*(.3+i)),this.oz+=-.05*n,this.rise()}furnace(t){let e=this.heat,i=this.t;this.add("body",0,0,J(i*(18+30*e))*1.6*e),this.sy=1+J(i*(4+10*e))*(.012+.035*e),this.rise()}slide(t,e){let i=this.by[t];i&&(i.position.z=this.rest[t].z+e)}rise(){if(this.build!==void 0&&this.build<1){let t=this.build,e=1+2.2*(t-1)**3+1.2*(t-1)**2;this.sy*=jt(.04,e),this.oy-=(1-hi(0,.8,t))*.3}}trap(t){let e=this.jaw=ei(this.jaw??0,this.shut?1:0,ge(1,t*40)),i=this.shut?J(this.t*50)*4*Yu(-(this.shutT=(this.shutT||0)+t)*8):0;this.add("jawL",0,0,82*e+i),this.add("jawR",0,0,-82*e-i)}still(){}shark(t){this.ph+=t*7;let e=this.ph,i=this.act.bite,n=i?J(ge(1,i.t/i.d)*he):0;this.add("chest",-30*n,J(e)*6,0),this.add("body",8*n,-J(e-.6)*9,0),this.add("tail1",0,-J(e-1.3)*16,0),this.add("tail2",0,-J(e-2)*20,0),this.add("tail3",0,-J(e-2.6)*24,0),this.add("jaw",46*n*(i&&i.t/i.d<.55?1:.1),0,0),this.add("head",-16*n,0,0),this.add("finL",0,0,J(e)*10),this.add("finR",0,0,-J(e)*10),this.oy+=n*.55}},Zu=(s,t)=>Math.hypot(s.userData.at[0]-t.userData.at[0],s.userData.at[1]-t.userData.at[1],s.userData.at[2]-t.userData.at[2]);var Ar=(s,t,e)=>s+(t-s)*e,Sn=Math.random;var Zg=`attribute vec4 aP,aS,aC,aX; varying vec2 vU; varying vec4 vC; varying vec2 vX; void main(){ float c=cos(aP.w), s=sin(aP.w); vec2 q=(position.xy+vec2(0.,aX.z))*aS.xy; q=vec2(q.x*c-q.y*s,q.x*s+q.y*c); vec3 w=aS.w>.5?aP.xyz+vec3(q.x,0.,-q.y):aP.xyz+vec3(q.x,q.y*${ln.toFixed(6)},-q.y*${Ii.toFixed(6)});
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); gl_Position.z-=aX.w*gl_Position.w; float n=floor(aS.z+.5), tall=n>=48.&&n<56.&&mod(n,8.)<4.?2.:1.; vec2 o=vec2(mod(n,8.),floor(n/8.)); vec2 uv=vec2(position.x+.5,(.5-position.y)*tall); vU=(o+clamp(uv,vec2(.012),vec2(.988,tall-.012)))/8.; vC=aC; vX=aX.xy; }`,Jg="uniform sampler2D tA; varying vec2 vU; varying vec4 vC; varying vec2 vX; void main(){ vec4 t=texture2D(tA,vU); float a=t.a*vC.a; if(a<.004) discard; vec3 c=t.r*vC.rgb+vX.y*t.r*t.r*t.r*vec3(1.,.92,.72); gl_FragColor=vec4(c*a,a*(1.-vX.x)); }",As=new It,Ju=new Map,zo=s=>{if(Array.isArray(s))return s;let t=Ju.get(s);if(!t){As.set(s);let e=As.convertLinearToSRGB();t=[e.r,e.g,e.b],Ju.set(s,t)}return t},Rr=class{constructor(t,e,i,n=!0){this.cap=e;let r=this.g=new gs;r.setAttribute("position",new le(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),r.setIndex([0,1,2,0,2,3]);for(let a of["aP","aS","aC","aX"]){let o=this[a]=new ji(new Float32Array(e*4),4);o.setUsage(Ao),r.setAttribute(a,o)}this.m=new ce(r,new Oe({vertexShader:Zg,fragmentShader:Jg,uniforms:{tA:{value:t}},transparent:!0,depthWrite:!1,depthTest:n,blending:za,blendSrc:dr,blendDst:fr,blendSrcAlpha:ka,blendDstAlpha:dr,toneMapped:!1})),this.m.frustumCulled=!1,this.m.renderOrder=i,this.n=0}put(t,e,i,n,r,a,o,l,c,h,u,d,f,g,_,x){if(this.n>=this.cap)return;let m=this.n++*4,y=this.aP.array,w=this.aS.array,b=this.aC.array,A=this.aX.array;y[m]=t,y[m+1]=e,y[m+2]=i,y[m+3]=n,w[m]=r,w[m+1]=a,w[m+2]=o,w[m+3]=l,b[m]=c,b[m+1]=h,b[m+2]=u,b[m+3]=d,A[m]=f,A[m+1]=g,A[m+2]=_,A[m+3]=x}done(){this.g.instanceCount=this.n;for(let t of["aP","aS","aC","aX"]){let e=this[t];e.clearUpdateRanges(),this.n&&(e.addUpdateRange(0,this.n*4),e.needsUpdate=!0)}this.m.visible=this.n>0}},Kg={x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,drag:0,s0:.5,s1:.5,asp:1,rot:0,vr:0,life:.5,wait:0,c:0,fr:1,loop:0,c0:null,c1:null,a:1,in:.08,out:.5,add:0,hot:0,flat:0,piv:0,bias:.0016,stick:0,bounce:0,wob:0,along:0,top:0,follow:null,grow:.5},ko=class{constructor(t,e=620){this.flat=new Rr(t,220,2),this.air=new Rr(t,e,20),this.over=new Rr(t,160,30,!1),this.L=[],this.cap=e,this.k=1,this.groups=[this.flat.m,this.air.m,this.over.m],this.shapes=[]}add(t){if(this.L.length>=this.cap){if(t.flat)return null;this.L.shift()}let e={...Kg,...t,t:0};return e.c0=zo(e.c0||"#ffffff"),e.c1=e.c1?zo(e.c1):e.c0,this.L.push(e),e}many(t,e){t=Math.max(1,Math.round(t*this.k));for(let i=0;i<t;i++){let n=e(i,t);n&&this.add(n)}}update(t,e){let i=this.L,n=0;for(let r=0;r<i.length;r++){let a=i[r];if(a.wait>0){a.wait-=t,i[n++]=a;continue}if(a.t+=t,a.t>=a.life){a.end&&a.end(a);continue}if(i[n++]=a,a.follow){let o=a.follow;a.x=o.X+Ec(a.ox),a.y=o.Y+Ec(a.oy),a.z=o.Z+Ec(a.oz)}else{let o=Math.max(0,1-a.drag*t);a.vx*=o,a.vy=a.vy*o-a.g*t,a.vz*=o,a.x+=a.vx*t+(a.wob?Math.sin(a.t*3+a.rot)*a.wob*t:0),a.y+=a.vy*t,a.z+=a.vz*t,a.y<.03&&a.vy<0&&(a.bounce||a.stick)&&(a.y=.03,a.bounce?(a.vy*=-a.bounce,a.vx*=.6,a.vz*=.6,a.vr*=.5):a.vy=a.vx=a.vz=a.g=a.vr=0)}a.rot+=a.vr*t}i.length=n}draw(){let t=this.flat,e=this.air,i=this.over;t.n=e.n=i.n=0;for(let n of this.L){if(n.wait>0)continue;let r=n.t/n.life,a=1-(1-r)**(1/Math.max(.05,1-n.grow)),o=Ar(n.s0,n.s1,n.grow?a:r),l=n.a*(r<n.in?r/n.in:1)*(r>n.out?1-(r-n.out)/(1-n.out):1),c=n.fr>1?n.c+(n.loop?(n.t*n.loop+n.rot*9|0)%n.fr:Math.min(n.fr-1,r*n.fr|0)):n.c,h=n.rot;if(n.along){let u=n.vx,d=n.vy*ln-n.vz*Ii;h=Math.atan2(d,u)}(n.flat?t:n.top?i:e).put(n.x,n.y,n.z,h,o*n.asp,o,c,n.flat?1:0,Ar(n.c0[0],n.c1[0],r),Ar(n.c0[1],n.c1[1],r),Ar(n.c0[2],n.c1[2],r),l,n.add,n.hot*(1-r),n.piv,n.bias)}for(let n of this.shapes)n(t,e,i)}flush(){this.flat.done(),this.air.done(),this.over.done()}},Ec=s=>s||0,$g=`attribute vec4 aA,aB; attribute vec3 aT; varying vec2 vQ; varying vec4 vB; varying vec3 vT; varying float vW; void main(){ vec2 q=position.xy*vec2(aA.w,aB.w); vec3 w=aA.xyz+vec3(q.x,q.y*${ln.toFixed(6)},-q.y*${Ii.toFixed(6)}); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); vQ=position.xy+.5; vB=aB; vT=aT; vW=aA.w/aB.w; }`,Qg=`varying vec2 vQ; varying vec4 vB; varying vec3 vT; varying float vW; void main(){ vec2 p=(vQ-.5)*vec2(vW,1.); vec2 d=abs(p)-vec2(vW*.5-.5,0.); float r=length(max(d,0.))-.5; float aa=fwidth(r)*1.2, o=smoothstep(aa*.5,-aa*.5,r); if(o<.01) discard; float inn=smoothstep(aa,-aa*.2,r+.20); float x=clamp((vQ.x*vW-.22)/(vW-.44),0.,1.);
 vec3 bg=vec3(.055,.05,.05), c=vT*(1.18-.55*smoothstep(.35,.85,1.-vQ.y))+.22*smoothstep(.60,.72,vQ.y)*smoothstep(.86,.74,vQ.y); vec3 col=mix(bg,x<vB.x?c:(x<vB.y?vec3(1.,.95,.82):vec3(.16,.14,.13)),inn); float n=vB.z; if(n>1.){ float q=fract(x*n); col*=1.-.35*inn*step(q,.05*n/vW*1.6); } gl_FragColor=vec4(col,o); }`,Ho=class{constructor(t=90){this.cap=t;let e=this.g=new gs;e.setAttribute("position",new le(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),e.setIndex([0,1,2,0,2,3]);for(let[i,n]of[["aA",4],["aB",4],["aT",3]]){let r=this[i]=new ji(new Float32Array(t*n),n);r.setUsage(Ao),e.setAttribute(i,r)}this.m=new ce(e,new Oe({vertexShader:$g,fragmentShader:Qg,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),this.m.frustumCulled=!1,this.m.renderOrder=40,this.n=0}put(t,e,i,n,r,a,o,l,c){if(this.n>=this.cap)return;let h=this.n++;this.aA.array.set([t,e,i,n],h*4),this.aB.array.set([a,o,l,r],h*4),this.aT.array.set(c,h*3)}flush(){this.g.instanceCount=this.n;for(let t of["aA","aB","aT"])this[t].needsUpdate=!0;this.m.visible=this.n>0,this.n=0}},jg={block:[[1,0,0,.46],[-1,.1,0,.4],[0,1,0,.27],[0,-1,0,.27],[0,0,1,.33],[.05,0,-1,.31],[.8,.55,.3,.37],[-.5,.2,.85,.36]],shard:[[1,.3,0,.42],[-.9,.2,.2,.3],[.1,1,.2,.2],[-.1,-1,.1,.2],[.2,.3,1,.36],[.1,-.2,-1,.27],[.7,.6,-.5,.31],[-.6,-.3,.8,.3]],lump:[[1,.2,.1,.36],[-1,.15,0,.33],[.1,1,-.1,.31],[0,-1,.2,.29],[.2,.1,1,.35],[-.2,0,-1,.32],[.6,.7,.5,.34],[-.7,.5,-.4,.33],[.5,-.6,.6,.35],[-.3,-.6,-.7,.34]],plank:[[1,.35,.25,1.05],[-1,.3,-.4,1],[0,1,0,.075],[0,-1,0,.075],[0,.05,1,.17],[0,0,-1,.16]],tile:[[1,0,.06,.36],[-1,0,0,.33],[0,1,0,.06],[0,-1,0,.06],[0,0,1,.42],[.1,0,-1,.36],[.7,0,.72,.37]]},bn=(s,t,e)=>{let i=Math.sin(s*127.1+t*311.7+e*74.7)*43758.5453;return i-Math.floor(i)},Ku=(s,t,e)=>{let i=Math.floor(s),n=Math.floor(t),r=Math.floor(e),a=s-i,o=t-n,l=e-r,c=g=>g*g*(3-2*g),h=c(a),u=c(o),d=c(l),f=Ar;return f(f(f(bn(i,n,r),bn(i+1,n,r),h),f(bn(i,n+1,r),bn(i+1,n+1,r),h),u),f(f(bn(i,n,r+1),bn(i+1,n,r+1),h),f(bn(i,n+1,r+1),bn(i+1,n+1,r+1),h),u),d)};function tx(s,t,e){let i=jg[s].map(([_,x,m,y])=>{let w=Math.hypot(_,x,m);return[_/w,x/w,m/w,y]}),n=s==="plank"||s==="tile",r=s==="plank"?[1.1,.16,.2]:s==="tile"?[.4,.12,.4]:[1,1,1],a=n?26:13,o=s==="plank"?.008:s==="tile"?.006:.026,l=(_,x,m)=>{_*=r[0],x*=r[1],m*=r[2];let y=Math.hypot(_,x,m);_/=y,x/=y,m/=y;let w=0,b=0,A=0;for(let[D,G,W,$]of i){let B=(_*D+x*G+m*W)/$;B<=0||(w+=B**a,B>b?(A=b,b=B):B>A&&(A=B))}let S=w**(-1/a),p=Math.max(0,1-(b-A)/b/.14),T=_*S,I=x*S,R=m*S,N=Ku(T*5+t,I*5,R*5)-.5+(Ku(T*13,I*13+t,R*13)-.5)*.5,H=1-o*(p*2.2*(1-N)-N*1.6)/Math.max(.1,S);return T*=H,I*=H,R*=H,s==="tile"&&(I-=R*0+T*T*.75-.04),[T,I,R,p]},c=new nr(1,e),h=c.attributes.position,u=c.attributes.normal,d=new Float32Array(h.count),f=[],g=[];for(let _=0;_<h.count;_++){let x=h.getX(_),m=h.getY(_),y=h.getZ(_),w=Math.hypot(x,m,y),b=[x/w,m/w,y/w],A=Math.abs(b[1])<.9?[b[2],0,-b[0]]:[0,-b[2],b[1]],S=Math.hypot(...A),p=A.map(B=>B/S),T=[b[1]*p[2]-b[2]*p[1],b[2]*p[0]-b[0]*p[2],b[0]*p[1]-b[1]*p[0]],I=.035,R=l(...b),N=l(b[0]+p[0]*I,b[1]+p[1]*I,b[2]+p[2]*I),H=l(b[0]-p[0]*I,b[1]-p[1]*I,b[2]-p[2]*I),D=l(b[0]+T[0]*I,b[1]+T[1]*I,b[2]+T[2]*I),G=l(b[0]-T[0]*I,b[1]-T[1]*I,b[2]-T[2]*I);for(let B=0;B<3;B++)f[B]=N[B]-H[B],g[B]=D[B]-G[B];let W=[f[1]*g[2]-f[2]*g[1],f[2]*g[0]-f[0]*g[2],f[0]*g[1]-f[1]*g[0]],$=Math.hypot(...W)*(W[0]*R[0]+W[1]*R[1]+W[2]*R[2]<0?-1:1);h.setXYZ(_,R[0],R[1],R[2]),u.setXYZ(_,W[0]/$,W[1]/$,W[2]/$),d[_]=R[3]}return c.setAttribute("aE",new le(d,1)),c.deleteAttribute("uv"),c}var ex=`varying vec3 vO; varying float vE; float rh(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); } float rn(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(rh(i),rh(i+vec3(1,0,0)),f.x),mix(rh(i+vec3(0,1,0)),rh(i+vec3(1,1,0)),f.x),f.y),mix(mix(rh(i+vec3(0,0,1)),rh(i+vec3(1,0,1)),f.x),mix(rh(i+vec3(0,1,1)),rh(i+1.),f.x),f.y),f.z); }
`,ix={stone:`float n1=rn(vO*3.2+vS), n2=rn(vO*8.+4.), n3=rn(vO*20.); float ck=1.-smoothstep(.0,.05,abs(rn(vO*2.4+vS+9.)-.5)); float hgt=n2*.022+n3*.006-ck*.02; float ew=smoothstep(.35,.95,vE+(n2-.5)*.5);
 vec3 dc=diffuseColor.rgb*(.74+.36*n1+.16*(n3-.5)); dc=mix(dc,dc*vec3(1.06,.98,.86),n2); dc=mix(dc,dc*1.32+.015,ew*.8); dc*=1.-.38*ck*(1.-ew);`,wood:`float w=rn(vec3(vO.x*1.6,vO.y*9.,vO.z*9.)+3.); float gr=rn(vec3(vO.x*2.2,vO.y*40.,vO.z*46.+w*7.)); float n2=rn(vec3(vO.x*7.,vO.yz*70.)); float ew=smoothstep(.45,1.,vE+(n2-.5)*.6), en=smoothstep(.80,.95,abs(vO.x)); float hgt=gr*.020+n2*.008;
 vec3 dc=diffuseColor.rgb*(.55+.75*gr+.25*(n2-.5)); dc=mix(dc,dc*1.6+vec3(.05,.035,.015),max(ew*.5,en*.8)); dc*=1.-.35*smoothstep(.62,.8,w);`,tile:"float n1=rn(vO*4.+vS), n2=rn(vO*17.), n3=rn(vO*46.); float ew=smoothstep(.35,.95,vE+(n2-.5)*.8); float hgt=n2*.014+n3*.008; vec3 dc=diffuseColor.rgb*(.62+.55*n1+.2*(n3-.5)); dc=mix(dc,vec3(.36,.20,.13)*(.7+.6*n2),ew*.85); dc*=1.-.3*smoothstep(.55,.8,rn(vO*7.+5.));"};function nx(s){let t=new nn({roughness:s==="tile"?.55:.93,metalness:0});return t.onBeforeCompile=e=>{e.vertexShader=`attribute float aE; varying vec3 vO; varying float vE,vS;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vO=position; vE=aE; vS=fract(instanceColor.r*431.)*40.;`),e.fragmentShader=`varying float vS;
`+ex+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+ix[s]+" diffuseColor.rgb=dc;").replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 { vec3 px=dFdx(-vViewPosition), py=dFdy(-vViewPosition), r1=cross(py,normal), r2=cross(normal,px); float dt=dot(px,r1); vec2 dh=clamp(vec2(dFdx(hgt),dFdy(hgt)),-.02,.02)*1.4; normal=normalize(abs(dt)*normal-sign(dt)*(dh.x*r1+dh.y*r2)); }`)},t.customProgramCacheKey=()=>"rub"+s,t}var sx=new Gt,rx=new ye,ax=new Je,ox=new U,lx=new U,Go=class{constructor(t=90,e=1){let i=[["block","stone"],["shard","stone"],["lump","stone"],["plank","wood"],["tile","tile"]],n={};this.sets=i.map(([r,a],o)=>{let l=new pn(tx(r,o*3.7+1,e?4:2),n[a]||(n[a]=nx(a)),Math.ceil(t/4));return l.instanceColor=new ji(new Float32Array(l.count*3),3),l.castShadow=!0,l.frustumCulled=!1,l.visible=!1,{m:l,L:[],cap:l.count,k:[.42,.34,.6,.22,.2][o]}}),this.groups=this.sets.map(r=>r.m),this.live=0}add(t,e){let i=this.sets[t==="plank"?3:t==="tile"?4:t%3];i.L.length>=i.cap&&i.L.shift();let n=.8+Sn()*.4;As.set(e.c||"#8a8272"),i.L.push({t:0,life:2.6+Sn()*1.4,rx:Sn()*6,ry:Sn()*6,rz:Sn()*6,wx:(Sn()-.5)*16,wy:(Sn()-.5)*16,wz:(Sn()-.5)*16,s:.2,...e,C:[As.r*n,As.g*n,As.b*n]})}update(t){for(let e of this.sets){let i=0,n=e.L;for(let r=0;r<n.length;r++){let a=n[r];if(a.t+=t,a.t>a.life)continue;a.vy-=15*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t;let o=a.s*e.k;a.y<o&&a.vy<0&&(a.y=o,a.vy*=-.34,a.vx*=.55,a.vz*=.55,a.wx*=.45,a.wy*=.45,a.wz*=.45,Math.abs(a.vy)<.5&&(a.vy=0)),a.rx+=a.wx*t,a.ry+=a.wy*t,a.rz+=a.wz*t;let l=a.t>a.life-.5?(a.life-a.t)/.5:1;e.m.setMatrixAt(i,sx.compose(ox.set(a.x,a.y-(1-l)*.1,a.z),rx.setFromEuler(ax.set(a.rx,a.ry,a.rz)),lx.setScalar(a.s*l))),e.m.instanceColor.array.set(a.C,i*3),n[i++]=a}n.length=i,e.m.count=i,e.m.visible=i>0,i&&(e.m.instanceMatrix.needsUpdate=e.m.instanceColor.needsUpdate=!0)}}},Vo=class{constructor(){let e=[],i=[];for(let r=0;r<=14;r++)for(let a=0;a<=28;a++){let o=r/14,l=a/28*6.2832;e.push(Math.cos(l)*o,0,Math.sin(l)*o)}for(let r=0;r<14;r++)for(let a=0;a<28;a++){let o=r*29+a;i.push(o,o+29,o+1,o+1,o+29,o+30)}let n=new Ae;n.setAttribute("position",new le(new Float32Array(e),3)),n.setIndex(i),this.u={uK:{value:0},uA:{value:1},uT:{value:0},uC:{value:new It("#d9c08a")}},this.m=new ce(n,new Oe({uniforms:this.u,side:Xe,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:"uniform float uK,uT; varying vec2 vP; varying float vH; void main(){ vP=position.xz; float r=length(position.xz); vec3 p=position; float open=smoothstep(0.,.55,uK); p.xz*=.25+.75*open; float drop=smoothstep(.45,1.,uK); float belly=(1.-r*r)*.34*(1.-drop)+sin(position.x*9.+uT*14.)*.05*(1.-drop); float lie=.10+.13*max(0.,sin(position.x*7.3+1.)*sin(position.z*8.1))*(1.-r*.4); p.y=mix(belly+.02*r,lie,drop); vH=p.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"uniform float uA; uniform vec3 uC; varying vec2 vP; varying float vH; void main(){ vec2 q=mat2(.7071,.7071,-.7071,.7071)*vP*6.5; vec2 f=abs(fract(q)-.5); float d=min(f.x,f.y), kn=length(f); float w=.075; float r=length(vP); float mesh=max(smoothstep(w,w*.55,d),smoothstep(.17,.12,kn))*step(r,.95); float an=atan(vP.y,vP.x), rd=abs(r-.945), hem=smoothstep(.042,.030,rd); float k=2.5465, wd=length(vec2((fract(an*k)-.5)/k,r-.945)), lead=smoothstep(.062,.050,wd); float rope=max(max(mesh,hem),lead); if(r>1.||rope<.05) discard; float tw=.78+.22*sin((q.x+q.y)*42.); float sh=.70+.5*(1.-min(d/w,1.)*.8); vec3 c=pow(uC,vec3(.4545)); vec3 col=c*tw*sh; col=mix(col,c*vec3(.86,.78,.66)*(.72+.2*sin(an*110.+(r-.945)*70.)+.3*(1.-rd/.042)),hem); vec2 l=vec2((fract(an*k)-.5)/k,r-.945)/.056; col=mix(col,vec3(.36,.35,.36)*(.65+.75*smoothstep(1.1,0.,length(l-vec2(-.3,-.35)))),lead); gl_FragColor=vec4(col,rope*uA); }"})),this.m.frustumCulled=!1,this.m.renderOrder=18}};var $u={rootwater:{name:"Rootwater",stone:"#a09c94",pall:["#a79c88","#d0c6b2"],sun:[-.62,.72,.3],sunC:"#ffdcaa",sunK:3.7,env:[[.42,.56,.62],[.74,.8,.66],[.2,.24,.12]],envK:1.05,rim:[.34,.36,.3],water:{deep:[1.15,.42,.5],scat:[.02,.085,.07],sky:[.42,.62,.62],sun:[1,.92,.7]},dust:"#d6c496",bits:["#5f7a35","#7d9440","#8a7a4a"],air:"leaf",airC:["#7f9a45","#a8a24e","#5d7d3a"],mist:"#b9c7b0"},larchfall:{name:"Larchfall",stone:"#9d9890",pall:["#a5988c","#d2c4b6"],sun:[-.55,.62,.36],sunC:"#ffd09a",sunK:4.1,env:[[.52,.56,.72],[.98,.78,.56],[.26,.18,.11]],envK:1.08,rim:[.6,.46,.3],water:{deep:[.95,.42,.34],scat:[.022,.07,.085],sky:[.66,.58,.52],sun:[1,.78,.5]},dust:"#e2be8c",bits:["#c4762c","#d39a34","#8b5a2c"],air:"leaf",airC:["#d9882f","#e2ad3c","#b5541f"],mist:"#dcc3a0"},lanternrow:{name:"Lantern Row",stone:"#948c86",pall:["#8c909a","#c6cad2"],sun:[-.42,.8,-.3],sunC:"#dfe8fb",sunK:4,env:[[.34,.42,.6],[.92,.76,.62],[.34,.26,.2]],envK:1.6,rim:[.46,.58,.82],water:{deep:[.9,.55,.42],scat:[.01,.03,.06],sky:[.34,.42,.66],sun:[.75,.85,1]},dust:"#c2bdb8",bits:["#7d7872","#5e5a58","#94826a"],air:"snow",airC:["#dfe8f5","#c8d6ea","#ffffff"],mist:"#7484a6"}};var Rs="#2b78f0",Wo="#e2412e";var be=(s,t,e)=>s+(t-s)*e,ke=(s,t,e)=>s<t?t:s>e?e:s,Et=Math.random,z=(s,t)=>s+(t-s)*Et(),ie=Math.PI,Xo=new ye().setFromAxisAngle(new U(1,0,0),-14*ie/180),Vi=new Je(0,0,0,"YXZ"),Cr=new ye,ju=new ye,cx={king:"henry",left:"xbow",right:"lancer"},td={king:3.02,left:2.62,right:2.62},Ac={king:[0,.35],left:[0,0],right:[0,0]},hx=["bolt","spear","nut","hatchet","cog","fan","log","leash"],ux={bolt:1.7,spear:1.35,nut:2,hatchet:1.6,cog:1.5,fan:1.5,log:1.5},dx={moss:2.05,monkeys:2.4,swifts:1.8,fox:2.6,hounds:2.4,parrot:2.7,croc:2,goat:3.5,snapper:2.75,tortoise:2.3,trapper:3.4,masked:3,fans:3.1,shields:3.3,kennel:3.3,sergeant:3.65,watch:4.2,cog:2.8,furnace:2.9},fx={moss:1.2,monkeys:1.3,swifts:.7,fox:1.4,hounds:1.35,parrot:1.2,croc:.8,goat:1.9,snapper:2.1,tortoise:1.3,watch:3.6,cog:1.9,furnace:2.2,henry:2.3,xbow:1.7,lancer:1.7},qo=new It,px={croc:[1.35,1.85,1.95],snapper:[1.2,1.15,1.05],moss:[1.18,1.16,1.1],trapper:[1.2,1.15,1.1],kennel:[1.2,1.17,1.05],sergeant:[1.15,1.13,1.05]},Cc=class{constructor(t,e,{arena:i="rootwater",me:n=0,quality:r=2,sfx:a=()=>{},on:o=()=>{}}={}){this.r=t,this.kit=e,this.me=n,this.sfx=a,this.on=o,this.look=$u[i],this.q=r;let l=this.scene=new Nn,c=this.look;this.ground=new Bo(e.ground,e.water,c.water),l.add(this.ground.mesh),this.cam=new Ue(30,1,Wi,cn),this.cam.position.copy(Oo),this.cam.lookAt(0,0,0),this.cam.updateMatrixWorld(!0),this.cam.updateProjectionMatrix=()=>{};let h=this.sun=new Un(c.sunC,c.sunK),u=new U(...c.sun).normalize().multiplyScalar(30);h.position.copy(u),l.add(h,h.target);let d=h.shadow.camera;Object.assign(d,{left:-14,right:14,top:15.5,bottom:-15.5,near:8,far:52}),d.updateProjectionMatrix(),h.shadow.bias=-.0012,h.shadow.normalBias=.035,h.shadow.radius=1.6,l.environment=e.env(t,c.env),l.environmentIntensity=c.envK,ti.uRim.value.setRGB(...c.rim),ti.uRimDir.value.set(-c.sun[0]*.5,.75,-.62),ti.uWet.value=1,ti.uDeep.value.set(...c.water.deep),ti.uScat.value.set(...c.water.scat),this.fx=new ko(e.fx,r>1?620:r?380:220),this.fx.k=[.45,.75,1][r],this.bars=new Ho,this.rub=new Go(r?100:48,r),l.add(...this.fx.groups,this.bars.m,...this.rub.groups),this.fx.shapes.push((f,g,_)=>this.marks(f,g,_)),this.pool={},this.ents=new Map,this.dead=[],this.shots=new Map,this.zones=new Map,this.nets=[],this.props=[],this.lights=[],this.bitGeo=this.splitBits(),this.bitPool={},this.t=0,this.shakeK=0,this.kick=[0,0],this.view={cx:0,cy:-.3,hw:9.95,hh:22},this.zoom=1,this.zoomTo=1,this.focus=null,this.dark=1,this.darkTo=1,this.flash=0,this.zoneK=0,this.ghosts=[],this.ghostKey="",this.slow=1,this.S=null,this.air=0,this.ringK=0,this.setQuality(r)}setQuality(t){this.q=t;let e=[0,768,1024][t],i=this.sun;i.castShadow=e>0,e&&i.shadow.mapSize.x!==e&&(i.shadow.mapSize.set(e,e),i.shadow.map?.dispose(),i.shadow.map=null),this.fx.k=[.45,.75,1][t]}X(t){return this.me?9-t:t-9}Z(t){return this.me?t-16:16-t}toField(t,e){let i=this.now,n=i.cx+(t/this.w*2-1)*i.hw,r=i.cy+(1-e/this.h*2)*i.hh,[a,o]=Ko(n,r,0);return this.me?{x:9-a,y:o+16}:{x:a+9,y:16-o}}toScreen(t,e,i){let n=this.now,[r,a]=Dr(t,e,i);return[((r-n.cx)/n.hw+1)/2*this.w,(1-(a-n.cy)/n.hh)/2*this.h]}layout(t,e,i=.06,n=.21){this.w=t,this.h=e;let r=t/e,a=Math.max(9.9/r,29.2/(2*(1-i-n))),o=Math.min(11.7,a*r),l=o/r;this.view={cx:0,cy:ke(l-2*l*n-13.6,-24.6+l,24.6-l),hw:o,hh:l},this.aim()}aim(){let t=this.view,e=this.zoom,i=t.cx+this.kick[0],n=t.cy+this.kick[1];if(this.focus){let l=ke((e-1)/.5,0,1);i=be(i,this.focus[0],l),n=be(n,this.focus[1],l)}let r=t.hw/e,a=t.hh/e;i=ke(i,-11.8+r,11.8-r),n=ke(n,-An+a,An-a),this.now={cx:i,cy:n,hw:r,hh:a};let o=Wi/Wn;this.cam.projectionMatrix.makePerspective((i-r)*o,(i+r)*o,(n+a)*o,(n-a)*o,Wi,cn),this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert(),this.ground.u.uView.value.set(i,n,r,a)}splitBits(){let t=this.kit.units.bits;if(!t)return{};let e=t.model.geo,i=e.attributes.position,n=e.attributes.normal,r=e.attributes.uv,a=e.index.array,o={};return hx.forEach((l,c)=>{let h=new Map,u=[],d=[],f=[],g=[];for(let x=0;x<a.length;x+=3){let m=(i.getX(a[x])+i.getX(a[x+1])+i.getX(a[x+2]))/3;if(Math.round(m/2)===c)for(let y=0;y<3;y++){let w=a[x+y],b=h.get(w);b===void 0&&(b=u.length/3,h.set(w,b),u.push(i.getX(w)-c*2,i.getY(w),i.getZ(w)),d.push(n.getX(w),n.getY(w),n.getZ(w)),f.push(r.getX(w),r.getY(w))),g.push(b)}}let _=new Ae;_.setAttribute("position",new ve(u,3)),_.setAttribute("normal",new ve(d,3)),_.setAttribute("uv",new ve(f,2)),_.setIndex(g),o[l]=_}),o}bit(t,e){let n=(this.bitPool[t]||(this.bitPool[t]=[])).pop();return n||(n=new ce(this.bitGeo[t],wr(this.kit.units.bits.tex)),n.castShadow=!0,n.userData.k=t),n.material.userData.u.uTeam.value.set(e?Rs:Wo),n.scale.setScalar(ux[t]||1.4),n.visible=!0,this.scene.add(n),n}unbit(t){this.scene.remove(t),this.bitPool[t.userData.k].push(t)}take(t,e){let n=(this.pool[t]||(this.pool[t]=[])).pop();if(!n){let a=this.kit.units[t];if(!a)return null;let o=wr(a.tex),l=Fo(a.model,o);n={u:l,mat:o,act:new Es(t,l),un:o.userData.u}}n.act.reset();for(let a of n.u.bones)a.scale.setScalar(1),a.position.copy(a.userData.rest);let r=n.un;r.uTeam.value.set(e?Rs:Wo),r.uGain.value.set(...px[t]||[1,1,1],.17),r.uFlash.value=0,r.uDis.value=0,r.uGhost.value=0,r.uTint.value.set(1,1,1,0),r.uSun.value=1,r.uGlow.value=1,n.mat.transparent=!1,n.mat.depthWrite=!0,n.u.mesh.castShadow=!0,n.u.mesh.visible=!0,n.u.mesh.renderOrder=0;for(let a of["charge","flat","shell","hill","swim","ground","heat","aim","build","shut","shutT","back"])n.act[a]=a==="heat"||a==="aim"?0:void 0;return this.scene.add(n.u.mesh),n}give(t,e){this.scene.remove(e.u.mesh),(this.pool[t]||(this.pool[t]=[])).push(e)}warm(t){for(let e of t)if(this.kit.units[e]){let i=this.take(e,!0);this.give(e,i)}}sync(t){this.S=t;let e=new Set;for(let r of t.es){let a=this.ents.get(r.id);a||(a=this.enter(r,t)),e.add(r.id),a.px=a.cx,a.py=a.cy,a.cx=this.X(r.x),a.cy=this.Z(r.y),a.e={hp:r.hp,max:r.max,dep:r.dep,hold:r.hold,hidden:r.hidden&&!r.rev,under:r.under,flat:r.flat,shell:r.shell,hill:r.hill,shield:r.shield,smax:r.smax,ground:r.ground,run:r.run,slow:r.slow,life:r.life,lmax:r.lmax,haste:r.haste,awake:r.awake,target:r.target,y:r.y,x:r.x,r:r.r,t:r.t,swing:r.swing},a.fx=this.me?-r.fx:r.fx,a.fz=this.me?r.fy:-r.fy}for(let[r,a]of this.ents)!e.has(r)&&!a.gone&&(a.gone=1);let i=new Set;for(let r of t.ps){i.add(r.id);let a=this.shots.get(r.id),o=this.X(r.x),l=this.Z(r.y);if(!a){let h=this.ents.get(r.src),u=h?h.tower?td[h.tower]+.9:h.card==="watch"?2.55:h.card==="cog"?1.15:(h.alt||0)+.85:1;a={m:this.bit(r.k,r.team===this.me),k:r.k,x:o,z:l,px:o,pz:l,h0:u,d0:0,u:0,pu:0,t:0,sp:0,n:0},h?.muz&&(a.px=a.x=h.muz[0],a.pz=a.z=h.muz[1]),this.shots.set(r.id,a),a.px=h?h.x:o,a.pz=h?h.z:l}a.px=a.x,a.pz=a.z,a.x=o,a.z=l;let c=this.ents.get(r.target);if(r.k==="fan")a.pu=a.u,a.u=r.t/r.T;else{let h=this.X(r.tx),u=this.Z(r.ty),d=Math.hypot(h-o,u-l);(!a.d0||r.n!==a.n)&&(a.d0=d+.4,a.n=r.n,r.n&&(a.h0=.5),a.u=0),a.pu=a.u,a.u=ke(1-d/a.d0,0,1),a.h1=c?c.tower?c.tower==="king"?2.2:1.7:(c.alt||0)+(c.tall||1)*.45:.3}}for(let[r,a]of this.shots)i.has(r)||(this.unbit(a.m),this.shots.delete(r));let n=new Set;for(let r of t.zs){if(!["boulder","trap","net","storm","shark"].includes(r.k))continue;n.add(r.id);let a=this.zones.get(r.id);a||this.zones.set(r.id,a=this.zoneIn(r)),a.px=a.x,a.pz=a.z,a.x=this.X(r.x),a.z=this.Z(r.y),a.t=r.t,a.vx=this.me?-r.vx:r.vx,a.cd=r.cd}for(let[r,a]of this.zones)n.has(r)||(this.zones.delete(r),this.zoneOut(a));for(let r of t.ev){let a=this["e_"+r.t];a&&a.call(this,r,t)}this.ruins(t)}ruins(t){let e=this.late,i=!e;i&&(this.late=[0,0,0,0,0,0]);let n=this.ground,r=this.late;for(let a=0;a<6;a++){if(n.states[a]===2)continue;let o=a<3?this.me:1-this.me,l=["king","left","right"][a%3],c=null;for(let u of t.es)if(u.kind==="tower"&&u.team===o&&u.card===l){c=u;break}let h=!c||c.dead?2:c.hp<c.max*.5?1:0;if(h<=n.states[a]){r[a]=0;continue}if(i||++r[a]>12){n.setTower(this.r,a,h),r[a]=0;let u=c&&this.ents.get(c.id);u&&(u.cr=1)}}}enter(t,e){let i=this.X(t.x),n=this.Z(t.y),r=t.team===this.me,a=t.kind==="tower"?t.card:null,o=a?cx[a]:t.card,l=this.take(o,r),c={id:t.id,card:o,team:t.team,mine:r,tower:a,building:t.kind==="building",o:l,act:l.act,un:l.un,mesh:l.u.mesh,x:i,z:n,px:i,py:n,cx:i,cy:n,yaw:r?ie:0,w:0,alt:0,base:0,born:this.t,fl:0,dis:0,seenHp:t.hp/t.max,ghostHp:t.hp/t.max,tall:fx[o]||1.95,bar:dx[o]||2.4,fly:Er[o]||0,air:Er[o]?1:0,idx:a?(r?0:3)+["king","left","right"].indexOf(a):-1,alpha:1,r:t.r};return a?(c.base=td[a],c.x+=Ac[a][0]):t.dep>0&&!c.building&&o!=="snapper"&&(c.drop=o==="swifts"?-1:0),c.building&&(l.act.build=0),o==="snapper"&&(c.rise=0,l.act.hill=1,l.act.shellK=1),c.sun=this.ground.sunAt(i,n),this.ents.set(t.id,c),c}zoneIn(t){let e=this.X(t.x),i=this.Z(t.y),n=t.team===this.me,r={id:t.id,k:t.k,team:t.team,mine:n,x:e,z:i,px:e,pz:i,t:0,r:t.r,echo:t.echo,roll:0};if((t.k==="boulder"||t.k==="shark")&&(r.o=this.take(t.k,n)),t.k==="trap"&&n&&(r.o=this.take("trap",n),r.o.act.update(.01)),t.k==="net"){let a=this.nets.find(o=>!o.on)||(this.nets.push({n:new Vo}),this.nets[this.nets.length-1]);a.on=r,a.t=0,a.hold=0,a.n.m.position.set(e,0,i),a.n.m.scale.setScalar(t.r),a.n.u.uK.value=0,a.n.u.uA.value=1,a.n.u.uC.value.set(n?"#d8c08e":"#d8a58e"),this.scene.add(a.n.m),r.net=a}if(t.k==="storm"){this.darkTo=.62;for(let a=0;a<9;a++){let o=Et()*6.28,l=Math.sqrt(Et())*t.r*.9;this.fx.add({x:e+Math.cos(o)*l,z:i+Math.sin(o)*l*.7,y:5.4+Et()*1,s0:2.2,s1:3.6,life:1.9,c:16+(a&3),a:.8,in:.18,out:.6,c0:"#4a5258",c1:"#7b858c",vr:z(-.25,.25),rot:z(-.4,.4),vx:z(-.2,.2)})}}return r}zoneOut(t){t.o&&t.k!=="trap"&&this.give(t.k,t.o),t.o&&t.k==="trap"&&!t.kept&&this.give("trap",t.o),t.k==="storm"&&(this.darkTo=1)}frame(t,e){this.t+=t,ti.uTime.value=this.t;let i=this.ground,n=i.u;n.uT.value=this.t,this.kit.wind!==0&&(n.uWind.value=1+.6*Math.sin(this.t*.31)*Math.sin(this.t*.17+1)),this.dark+=(this.darkTo-this.dark)*Math.min(1,t*5),n.uDark.value=this.dark,this.flash=Math.max(0,this.flash-t*6),n.uFlash.value=Math.min(.6,this.flash),this.sun.intensity=this.look.sunK*(.35+.65*this.dark)*(1+this.flash),this.scene.environmentIntensity=this.look.envK*(.6+.4*this.dark)*(1+this.flash);for(let l of this.ents.values())this.unit(l,t,e);for(let l of this.shots.values())this.shot(l,t,e);for(let l of this.zones.values())this.zone(l,t,e);for(let l of this.nets)l.on&&this.net(l,t);this.loose(t),this.shakeK=Math.max(0,this.shakeK-t*(1.2+this.shakeK*3.2));let r=this.shakeK*this.shakeK*.55;this.kick[0]=Math.sin(this.t*71)*r,this.kick[1]=Math.sin(this.t*83+1)*r,this.zoom+=(this.zoomTo-this.zoom)*Math.min(1,t*3.2),this.aim(),this.zoneK+=((this.placing?1:0)-this.zoneK)*Math.min(1,t*12),n.uZone.value=this.zoneK<.01||this.anywhere?0:this.zoneK*(.86+.14*Math.sin(this.t*4)),this.ringK+=((this.rng?1:0)-this.ringK)*Math.min(1,t*14),this.rng&&(n.uRing.value.set(this.rng.x,this.rng.z,this.rng.r,0),qo.set(this.rng.c),n.uZC.value.set(qo.r,qo.g,qo.b)),n.uRing.value.w=this.ringK<.02?0:this.ringK;let a=0;this.lights=this.lights.filter(l=>(l.t+=t)<l.life);for(let l of this.lights.sort((c,h)=>h.k*(1-h.t/h.life)-c.k*(1-c.t/c.life))){if(a>3)break;let c=(1-l.t/l.life)*l.k*(l.fl?.8+.2*Math.sin(this.t*37+l.x):1);n.uL.value[a].set(l.x,l.y,l.z,l.r),n.uLC.value[a++].set(l.c[0]*c,l.c[1]*c,l.c[2]*c)}for(;a<4;a++)n.uL.value[a].w=0;this.weather(t),this.fx.update(t),this.rub.update(t),this.fx.draw(),this.fx.flush(),this.bars.flush();let o=this.sun.shadow;this.sun.castShadow&&o.map?(n.tS.value=o.map.depthTexture,n.uShM.value.copy(o.matrix),n.uShOn.value=1):n.uShOn.value=0,this.r.render(this.scene,this.cam)}light(t,e,i,n,r,a,o,l){this.lights.push({x:t,y:e,z:i,r:n,c:zo(r),k:a,life:o,t:0,fl:l})}shake(t){this.shakeK=Math.min(1.15,Math.max(this.shakeK,t))}weather(t){let e=this.look,i=this.fx;if((this.air-=t)<0){this.air=[.9,.5,.34][this.q];let r=z(-17,15);if(e.air==="leaf")i.add({x:z(-14,4),z:r,y:z(4,6.5),vx:z(1.1,2.2),vy:-z(.45,.9),vz:z(-.2,.5),wob:1.3,vr:z(-3,3),rot:Et()*6,s0:.26,s1:.26,life:7,c:26+(Et()*2|0),c0:e.airC[Et()*3|0],a:.95,stick:1,out:.85,grow:0});else for(let a=0;a<3;a++)i.add({x:z(-12,12),z:z(-17,17),y:7,vx:z(-.5,.3),vy:-z(1.1,1.7),wob:.7,s0:.09,s1:.09,life:5.5,c:55,c0:e.airC[Et()*3|0],a:.75,grow:0,out:.9})}(this.mst=(this.mst||0)-t)<0&&(this.mst=1.5,i.add({x:z(-12,10),z:z(-21,-17.5),y:.6,vx:z(.15,.4),s0:4,s1:6,life:8,c:16+(Et()*4|0),a:.1,c0:e.mist,in:.35,out:.55,vr:.03,rot:Et()*6}));let n=this.ground.meta.fall;if(n&&(this.fl=(this.fl||0)-t)<0){this.fl=[.26,.16,.11][this.q];let r=n[0]+z(-1,1)*n[3],a=n[2]+z(0,.5);i.add({x:r,z:a,y:n[1]+.1,vx:z(-.25,.35),vy:z(.35,.8),s0:.55,s1:z(1.3,2.1),life:z(1.2,1.9),c:16+(Et()*4|0),a:.5,c0:"#eef6f4",in:.2,out:.5,vr:z(-.25,.25),rot:z(-.4,.4),bias:.006}),i.add({x:r,z:a,y:n[1],vx:z(-.7,.7),vy:z(1.2,2.4),g:7,s0:.12,s1:.06,life:.5,c:30,c0:"#eef8f6",a:.8,grow:0,bias:.006})}}dustC(){return this.look.dust}height(t,e){if(Math.abs(e)>1.75||Math.abs(Math.abs(t)-5.5)>1.5)return 0;let i=1-Math.abs(e)/1.75;return t<0?.16*Math.min(1,i*3):.12+.12*Math.sin(Math.min(1,i*1.4)*ie/2)}unit(t,e,i){let n=t.e,r=t.act,a=t.mesh,o=t.un;if(!n)return;let l=t.x,c=t.z,h=be(t.px,t.cx,i),u=be(t.py,t.cy,i);t.gone&&(h=t.cx,u=t.cy),t.tower&&(h+=Ac[t.tower][0],u+=Ac[t.tower][1]*(t.mine?-1:1)),t.x=h,t.z=u;let d=e>0?Math.hypot(h-l,u-c)/e:0;(this.t-t.born<.1||t.gone||t.tower||t.building||d>14)&&(d=0),t.sp=be(t.sp||0,d,Math.min(1,e*14)),(n.dep||n.hold||n.flat||n.shell||n.under)&&(t.sp=0);let f=t.building?t.mine?ie:0:t.fx||t.fz?Math.atan2(t.fx,t.fz):t.mine?ie:0;if(t.tower){let S=this.ents.get(n.target);S&&!S.gone&&n.awake&&r.atk<1.6&&this.t-t.born>.5?f=Math.atan2(S.x-h,S.z-u):f=t.mine?ie:0}let g=((f-t.yaw+ie)%(2*ie)+2*ie)%(2*ie)-ie,_=t.gone?0:ke(g*13,-13,13);if(t.w+=(_-t.w)*Math.min(1,e*16),Math.abs(g)<.01&&Math.abs(t.w)<.05&&(t.w=0),t.yaw+=t.w*e,t.building&&n.target){let S=this.ents.get(n.target);if(S&&!S.gone){let T=Math.atan2(S.x-h,S.z-u)-t.yaw;T=((T+ie)%(2*ie)+2*ie)%(2*ie)-ie,t.aimTo=T}let p=(((t.aimTo||0)-r.aim+ie)%(2*ie)+2*ie)%(2*ie)-ie;r.aim+=p*Math.min(1,e*9)}r.charge=n.run?1:0,r.flat=n.flat>6?1:0,r.shell=n.shell?1:0,r.hill=n.hill?1:0;let x=!t.fly&&!t.tower&&Zc(n.y)&&!Nr(n.x);if(r.swim=x&&t.card==="croc",r.ground=n.ground?1:0,t.card==="furnace"){let S=ke((n.lmax-n.life)/260,0,1);r.heat=S,o.uGlow.value=.5+1.8*S+Math.sin(this.t*13)*.2*S}t.building&&r.build!==void 0&&r.build<1&&(r.build=Math.min(1,r.build+e/.85)),r.update(e,t.sp,t.w);let m=t.base||this.height(h,u);if(t.fly){let S=n.ground?.12:t.fly;t.alt=be(t.alt||(t.drop===-1?0:t.fly),S,Math.min(1,e*(n.ground?11:5))),m=t.alt*(t.gone?r.air:1)}if(t.drop!==void 0)if(t.dt=(t.dt||0)+e,t.drop===-1){let S=ke(t.dt/.5,0,1);m=-.4+(t.alt+.4)*S*(2-S),S>=1&&(t.drop=void 0)}else{let S=ke(t.dt/.24,0,1);m+=(1-S*S)*5.2,S>=1&&(t.drop=void 0,t.fly||(r.land(),this.thump(h,u,t.r)))}if(t.rise!==void 0&&t.rise<1&&(t.rise=Math.min(1,t.rise+e/.7),m-=(1-t.rise)**2*1.5,Et()<e*30*this.fx.k&&this.dust(h+z(-1,1),u+z(-.7,.9),1,.8)),(t.card==="croc"||x)&&(t.wade=be(t.wade||0,x&&t.card!=="goat"?1:0,Math.min(1,e*8))),t.wade&&(m-=(t.card==="croc"?.8:.5)*t.wade),t.card==="goat"&&!t.gone){let S=n.y;S>14.4&&S<17.6&&!Nr(n.x)&&(m+=Math.max(0,1-((S-16)/1.6)**2)*1.25)}if(n.under?(t.sink=Math.min(1,(t.sink||0)+e*3),m=be(m,-1.7,t.sink),Et()<e*26&&this.fx.add({x:h+z(-.5,.5),z:u+z(-.4,.4),y:Ie+.02,s0:.1,s1:.26,vy:.25,life:.6,c:47,a:.8}),Et()<e*7&&this.ripple(h,u,1.5)):t.sink&&(t.sink=Math.max(0,t.sink-e*5),m=be(m,-1.7,t.sink)),t.knock){t.knock.t+=e;let S=t.knock.t/.32;S>=1?t.knock=null:m+=Math.sin(S*ie)*t.knock.h}x&&!t.fly&&t.sp>.3&&t.card!=="goat"&&Et()<e*11&&this.ripple(h-t.fx*.4,u-t.fz*.4,1.2);let y=a.userData.tilt;Vi.set(y[0],t.yaw+y[1],y[2]),Cr.setFromEuler(Vi),t.gone?(t.lean=Math.max(0,(t.lean??1)-e*4),ju.identity().slerp(Xo,t.lean),a.quaternion.copy(ju).multiply(Cr)):a.quaternion.copy(Xo).multiply(Cr),a.position.set(h,m,u),t.y=m,t.sun=be(t.sun,t.tower?1:this.ground.sunAt(h,u),Math.min(1,e*8)),o.uSun.value=t.sun,t.fl=Math.max(0,t.fl-e*7.5),o.uFlash.value=t.fl*.27,n.hold&&!t.gone?o.uTint.value.set(.8,.78,.72,.09):t.card==="furnace"&&!t.gone?this.stoke(t,o,h,u,e):o.uTint.value.w=0;let w=0,b=!0;n.hidden&&!t.gone&&(t.mine?w=.62:b=!1),n.under&&t.sink>.95&&(b=!1);let A=w>0?w:0;if(A>0!=o.uGhost.value>0&&(t.o.mat.transparent=A>0,t.o.mat.needsUpdate=!0),o.uGhost.value=A,a.visible=b,a.castShadow=b&&!w&&!t.dis,t.gone){t.goneT=(t.goneT||0)+e;let S=t.building?.18:t.tower?.6:.62,p=(t.goneT-S)/.55;if(p>0&&(o.uDis.value=Math.min(1,p),t.dis=1,t.building&&(a.position.y-=p*.4),Et()<e*26*this.fx.k&&this.fx.add({x:h+z(-.4,.4),z:u+z(-.3,.3),y:m+Et()*.6,vy:z(.6,1.5),s0:.12,s1:.03,life:.6,c:55,c0:t.mine?"#7fb4ff":"#ff9a80",add:1})),t.goneT>S+.58){this.give(t.card,t.o),this.ents.delete(t.id);return}}this.life(t,n,h,m,u,b,e)}stoke(t,e,i,n,r){let a=ke((t.e.t||0)/260,0,1),o=ke(((t.e.t||0)-480)/80,0,1),l=.5+.5*Math.sin(this.t*(5+16*o)),c=this.fx;t.act.heat=a,e.uTint.value.set(1,.36,.08,.07*a*(.7+.3*l)+.22*o*l),Et()<r*(3+5*a)*c.k&&c.add({x:i+z(-.08,.08),z:n-.1,y:2.15,vx:.35,vy:z(.7,1.2),drag:.5,s0:.32,s1:z(1,1.5),life:z(1,1.6),c:0,fr:8,c0:a>.6?"#5b4a40":"#8d857a",c1:"#b9b0a2",a:.72,vr:z(-.25,.25),rot:z(-.4,.4)}),Et()<r*(2+20*a+26*o)&&c.add({x:i+z(-.1,.1),z:n-.1,y:2.1,vx:z(-.9,1.1),vz:z(-.5,.5),vy:z(1.6,3.4),g:2.4,drag:.6,s0:.13,s1:.03,life:z(.5,1),c:55,c0:"#ffb24a",c1:"#ff5a1c",add:1,wob:1}),(t.gl=(t.gl||0)-r)<0&&(t.gl=.16,c.add({flat:1,x:i,z:n+.15,y:.05,s0:4.6,s1:5.4,life:.5,c:20,c0:"#ff7a2c",a:(.07+.2*a)*(.8+.4*l),add:.95,in:.35,out:.4}),c.add({x:i,z:n,y:2.1,s0:.7,s1:1+.5*a,life:.4,c:20,c0:"#ff9a3c",a:.3+.5*a,add:1,in:.3,out:.4,bias:.01}))}life(t,e,i,n,r,a,o){let l=Math.max(0,e.hp/e.max);if(t.seenHp+=(l-t.seenHp)*Math.min(1,o*18),l<t.ghostHp?t.ghostHp=Math.max(l,t.ghostHp-o*(t.lagT>0?0:.7)):t.ghostHp=l,t.lagT=Math.max(0,(t.lagT||0)-o),t.gone||!a)return;let c=t.mine?[.22,.56,1]:[.98,.25,.17];if(t.tower){let d=t.tower==="king";(!d||e.awake||l<1)&&this.bars.put(i,d?6.3:5.25,r+0,d?3.1:2.3,.34,t.seenHp,t.ghostHp,0,c);return}if(e.hill)return;let h=ke(.95+t.r*.75,1.05,2),u=n+t.bar;(l<.999||t.building)&&this.bars.put(i,u,r,h,.25,t.seenHp,t.ghostHp,0,c),e.smax&&e.shield>0&&this.bars.put(i,u+.34,r,h,.22,e.shield/e.smax,e.shield/e.smax,0,[.93,.68,.28])}marks(t,e,i){for(let n of this.ents.values()){if(n.tower||!n.e||!n.mesh.visible)continue;let r=n.e,a=n.gone?Math.max(0,1-(n.goneT||0)*1.4):1,o=n.building?n.r*1.25:Math.max(.42,n.r*1.25),l=ke(1-(n.y-.2)/4,.25,1);if(!n.wade&&n.y>-.3&&t.put(n.x,.03+this.height(n.x,n.z),n.z+.04,0,o*2.5*(n.fly?.7:1),o*1.9*(n.fly?.7:1),60,1,0,0,0,.42*a*l,0,0,0,9e-4),n.gone||r.hill)continue;let c=n.mine?[.25,.6,1]:[1,.28,.2];if(n.building||t.put(n.x,.04+this.height(n.x,n.z),n.z,0,o*2.35,o*2,22,1,c[0],c[1],c[2],(r.hidden?.35:.62)*(n.wade?0:1),.35,0,0,.0011),r.dep>0&&!n.fly){let h=r.dep/(n.building?20:Vn[n.card]?.dep||20);t.put(n.x,.05,n.z,0,o*(2.4+2.2*h),o*(2+1.9*h),22,1,1,.95,.75,.75,.6,0,0,.0012)}if(r.hold>3)for(let h=0;h<3;h++){let u=this.t*5+h*2.09;e.put(n.x+Math.cos(u)*.42,n.y+n.bar*.92,n.z+Math.sin(u)*.3,u,.2,.2,53,0,1,.86,.35,1,.1,.3,0,.003)}}if(this.S){for(let n of this.ents.values())if(n.card==="sergeant"&&!n.gone&&!n.e.dep){let r=(this.t*.55+n.id*.3)%1,a=n.mine?[.55,.78,1]:[1,.6,.45];t.put(n.x,.05,n.z,0,7.6*r,7.6*r,22,1,a[0],a[1],a[2],.34*(1-r),.7,0,0,9e-4)}}for(let n of this.ents.values())if(n.e?.haste>1.2&&n.card!=="hounds"&&!n.gone&&!n.tower&&!n.building&&n.card!=="sergeant"){let r=(this.t*1.5+n.id*.37)%1;e.put(n.x+(n.id%2?.3:-.3),n.y+.5+r*.9,n.z,0,.26,.26,62,0,1,.85,.35,Math.sin(r*ie)*.9,.3,.2,0,.002)}if(this.drops)for(let n of this.drops)t.put(n.x,.05,n.z,this.t*.6,n.r*2.1,n.r*2.1,61,1,n.c[0],n.c[1],n.c[2],n.a,.3,0,0,.0012)}shot(t,e,i){t.t+=e;let n=t.m,r=be(t.px,t.x,i),a=be(t.pz,t.z,i),o=be(t.pu,t.u,i),l={bolt:.05,spear:.16,nut:.14,hatchet:.17,cog:.1,fan:0}[t.k]*(t.d0||0),c=t.k==="fan"?.85:be(t.h0,t.h1??.6,o)+l*4*o*(1-o),h=t.x-t.px,u=t.z-t.pz,d=Math.hypot(h,u)||.001,f=t.oy??c;t.oy=c;let g=-Math.atan2((c-f)/Math.max(e,.001),d*20);n.position.set(r,c,a),Vi.set(t.k==="bolt"||t.k==="spear"?ke(g,-1.2,1.2):0,Math.atan2(h,u),0),n.quaternion.setFromEuler(Vi),t.sp+=e;let _=this.fx;t.k==="hatchet"&&n.rotateX(t.sp*17),t.k==="nut"&&n.rotateX(t.sp*9),t.k==="cog"&&(n.rotateX(ie/2-.5),n.rotateZ(t.sp*20)),t.k==="fan"&&(n.rotateX(.25),n.rotateY(t.sp*22)),n.visible=t.t>.02||t.k==="fan",(t.tr=(t.tr||0)-e)<0&&(t.tr=.022,t.k==="bolt"?_.add({x:r,y:c,z:a,s0:.16,s1:.04,life:.16,c:55,c0:"#ffe9b8",a:.55,add:.8,grow:0}):t.k==="cog"?(_.add({x:r,y:c,z:a,vx:z(-1,1),vy:z(0,1.5),vz:z(-1,1),g:6,s0:.12,s1:.03,life:.28,c:55,c0:"#ffb650",add:1,grow:0}),_.add({x:r,y:c,z:a,s0:.5,s1:.3,life:.13,c:24,rot:t.sp*20,c0:"#ffd98a",a:.4,add:.7,grow:0})):t.k==="fan"?_.add({x:r,y:c,z:a,s0:.95,s1:.8,life:.14,c:24,rot:-t.sp*22,c0:t.m.material.userData.u.uTeam.value.getStyle?"#ffe2a6":"#fff",a:.36,add:.6,grow:0}):t.k==="hatchet"?_.add({x:r,y:c,z:a,s0:.62,s1:.5,life:.1,c:25,rot:-t.sp*17,c0:"#e8eef5",a:.35,add:.6,grow:0}):t.k==="spear"&&_.add({x:r,y:c,z:a,s0:.14,s1:.05,life:.18,c:55,c0:"#dfe8f2",a:.35,add:.6,grow:0}))}zone(t,e,i){let n=be(t.px,t.x,i),r=be(t.pz,t.z,i),a=this.fx;if(t.k==="boulder"&&t.o){let o=t.o.u.mesh,l=(t.t+i)/12,c=t.echo?.8:1.12;t.o.act.update(e),o.scale.setScalar(c);let h=l<1?7.5*(1-l*l):Math.abs(Math.sin((t.t+i-12)*.5))*.22*Math.max(0,1-(t.t-12)/14);l>=1&&(t.roll+=e*7.2/c*(t.mine?-1:1)),Cr.setFromEuler(Vi.set(t.roll,0,0)),o.quaternion.copy(Cr),o.rotateY(t.id);let[,u]=[0,1*c];o.position.set(n,h+u,r);let d=t.o.u.root;d.position.y=-1,t.o.un.uSun.value=this.ground.sunAt(n,r),l>=1&&(t.dt=(t.dt||0)-e)<0&&(t.dt=.035,this.dust(n+z(-.9,.9),r-(t.mine?-.7:.7),1,1),this.rub.add(Et()*3|0,{x:n+z(-.9,.9),y:.1,z:r,vx:z(-1.6,1.6),vy:z(1.5,3.4),vz:z(-1,1),s:z(.1,.22),life:1,c:"#7d7568"}),a.add({flat:1,x:n+z(-.05,.05),z:r,y:.02,s0:1.7,s1:1.7,life:3.2,c:46,a:.3,c0:"#6a5636",out:.6,rot:(Et()<.5?ie:0)+z(-.08,.08)}),this.shake(.13))}else if(t.k==="shark"&&t.o){let o=t.o,l=o.u.mesh,c=o.act;c.update(e,2);let h=t.vx>0?ie/2:-ie/2;t.yaw=t.yaw??h;let u=h-t.yaw;t.yaw+=ke(u*4,-5,5)*e,t.up=be(t.up||0,t.t>14?1:0,Math.min(1,e*3));let d=c.act.bite?1:0;t.jump=be(t.jump||0,d,Math.min(1,e*14)),t.dip=be(t.dip||0,!d&&Math.abs(Math.abs(n+t.vx*.12)-5.5)<1.75?1:0,Math.min(1,e*9)),l.quaternion.setFromEuler(Vi.set(0,t.yaw,0)),!t.jump||t.jump<.3?l.quaternion.copy(l.quaternion):l.quaternion.premultiply(Xo),l.position.set(n,Ie-1.42+.44*t.up+t.jump*1.15-.7*t.dip,r),t.t>12&&t.dip<.4&&Et()<e*16&&(this.ripple(n-t.vx*.1,r,1.3),a.add({x:n-t.vx*z(.2,.6),z:r+z(-.1,.1),y:Ie+.05,vx:-t.vx*.6,vy:z(.4,1),g:4,s0:.12,s1:.2,life:.35,c:30,c0:"#e8f6f6",a:.8}))}else if(t.k==="trap"&&t.o){let o=t.o.u.mesh;t.o.act.update(e),o.position.set(n,.02-Math.max(0,1-(t.t+i)/12)*.5,r),o.quaternion.setFromEuler(Vi.set(0,t.id*1.7,0)),o.scale.setScalar(t.echo?.85:1.25),t.o.un.uSun.value=this.ground.sunAt(n,r),t.o.un.uGhost.value!==.8&&(t.o.un.uGhost.value=.8,t.o.mat.transparent=!0,t.o.mat.needsUpdate=!0,o.castShadow=!1)}else t.k==="storm"&&(t.ring=(t.ring||0)+e,Et()<e*9&&a.add({x:n+z(-1,1)*t.r*.8,z:r+z(-1,1)*t.r*.5,y:5.5,s0:2.4,s1:2.2,life:.12,c:20,c0:"#9ec0ff",a:.55,add:1}))}net(t,e){t.t+=e;let i=t.on,n=t.n.u;n.uT.value=this.t,t.hold?(n.uK.value=1,t.n.m.position.y=0,t.hold-=e,t.hold<.35&&(n.uA.value=Math.max(0,t.hold/.35)),t.hold<=0&&(t.on=null,this.scene.remove(t.n.m))):(n.uK.value=ke((i.t+1)/14,0,.99),t.n.m.position.y=Math.max(0,1-i.t/14)**.8*4.2)}loose(t){this.props=this.props.filter(e=>{e.t+=t;let i=e.f(e,t);return i||e.end(),i})}dust(t,e,i=4,n=1,r=.1){let a=this.dustC();this.fx.many(i,()=>{let o=Et()*6.28,l=z(.7,2.3)*n;return{x:t+Math.cos(o)*.32*n,z:e+Math.sin(o)*.24*n,y:r,vx:Math.cos(o)*l,vz:Math.sin(o)*l*.7,vy:z(.2,.85),drag:2.8,s0:.42*n,s1:z(.95,1.55)*n,life:z(.5,.95),c:16+(Et()*4|0),c0:a,a:.74,out:.3,vr:z(-.35,.35),rot:z(-.3,.3)}})}bits(t,e,i,n=1,r=.1){let a=this.look.bits;this.fx.many(i,()=>{let o=Et()*6.28,l=z(.8,2.4)*n;return{x:t,z:e,y:r,vx:Math.cos(o)*l,vz:Math.sin(o)*l*.7,vy:z(2,4.2)*n,g:11,s0:z(.1,.2),s1:.1,life:z(.5,.8),c:Et()<.5?46:32+(Et()*3|0),c0:a[Et()*3|0],vr:z(-12,12),stick:1,grow:0}})}thump(t,e,i){this.dust(t,e,5+i*4,.8+i*.6),this.bits(t,e,4+i*5,.7+i*.4),this.fx.add({flat:1,x:t,z:e,y:.05,s0:i,s1:i*4.4,life:.3,c:23,c0:this.dustC(),a:.5,out:.2}),i>.8&&this.shake(.3)}sparks(t,e,i,n,r="#ffd27a",a=1){this.fx.many(n,()=>{let o=Et()*6.28,l=z(1.5,5)*a;return{x:t,y:e,z:i,vx:Math.cos(o)*l,vz:Math.sin(o)*l*.6,vy:z(.5,4.5)*a,g:13,s0:.32*a,s1:.1,asp:1.5,life:z(.14,.34),c:21,c0:r,add:1,hot:.8,along:1,grow:0}})}ring(t,e,i,n,r=.4,a=.8,o=.7,l=.06){this.fx.add({flat:1,x:t,z:e,y:l,s0:i*.3,s1:i*2.2,life:r,c:22,c0:n,a,add:o,out:.35})}ripple(t,e,i){this.fx.add({flat:1,x:t,z:e,y:Ie+.03,s0:.3*i,s1:1.5*i,life:.9,c:42,a:.55,c0:"#dff2ee",out:.25,rot:Et()*6})}splash(t,e,i=1){let n=this.fx;for(let r=0;r<2;r++)n.add({x:t+z(-.15,.15)*i,z:e,y:Ie,s0:.5*i,s1:(1.5+r*.5)*i,life:.42+r*.1,c:31,piv:.36,a:.85,c0:"#e6f6f5",out:.4});n.many(9*i,()=>{let r=Et()*6.28,a=z(.7,2.6)*i;return{x:t,z:e,y:Ie,vx:Math.cos(r)*a,vz:Math.sin(r)*a*.6,vy:z(2.4,5.2)*i**.5,g:13,s0:.2,s1:.1,life:.62,c:30,c0:"#e2f4f4",a:.9,grow:0}}),this.ripple(t,e,1.7*i),this.fx.add({flat:1,x:t,z:e,y:Ie+.02,s0:.6*i,s1:2.6*i,life:1.3,wait:.12,c:42,a:.5,c0:"#dff2ee",out:.2})}smoke(t,e,i,n,r,a,o,l=.8,c=.8){this.fx.many(n,()=>{let h=Et()*6.28,u=z(.2,1.1)*r;return{x:t+Math.cos(h)*.25*r,y:e+Et()*.3*r,z:i+Math.sin(h)*.2*r,vx:Math.cos(h)*u,vz:Math.sin(h)*u*.7,vy:z(.4,1.2)*l,drag:2.2,s0:.5*r,s1:z(1,1.7)*r,life:c*z(.7,1.2),c:0,fr:8,c0:a,c1:o,a:.9,vr:z(-.3,.3),rot:z(-.4,.4)}})}fire(t,e,i,n,r,a=1.6){this.fx.many(n,()=>({x:t+z(-.3,.3)*r,y:e+z(0,.2)*r,z:i+z(-.2,.2)*r,vx:z(-.4,.4)*r,vy:z(.6,1.4)*a,vz:z(-.3,.3)*r,s0:.5*r,s1:z(.8,1.3)*r,life:z(.28,.5),c:8,fr:8,loop:16,c0:"#ffb03a",c1:"#e8481a",add:.8,hot:.7,a:.9,piv:.3,grow:.3}))}ink(t,e,i,n=1){this.fx.add({flat:1,x:t,z:e,y:.035,s0:.4*n,s1:1.5*n,life:2.4,c:37,c0:i?"#16305e":"#5e1a16",a:.62,out:.45,rot:Et()*6,grow:.85}),this.fx.many(6,()=>{let r=Et()*6.28,a=z(.8,2.2);return{x:t,z:e,y:.5,vx:Math.cos(r)*a,vz:Math.sin(r)*a*.7,vy:z(1.6,3.4),g:11,s0:.2*n,s1:.1,life:.55,c:36,c0:i?"#2a62c8":"#c8392a",stick:1,grow:0}})}mid(t,e=.5){return[t.x,t.y+t.tall*e,t.z]}boom(t,e,i,n="#ffb14d"){this.light(t,1,e,i*2.6,n,2.4,.5),this.fx.add({x:t,z:e,y:.6,s0:i*1.1,s1:i*2.2,life:.24,c:20,c0:n,a:.85,add:1,hot:.9,bias:.03}),this.fire(t,.2,e,12*i/2,i*.55,2.2),this.smoke(t,.4,e,9,i*.5,"#5a4f46","#8b8074",1.4,1.1),this.ring(t,e,i,n,.45),this.sparks(t,.5,e,18,"#ffc15a",1.5),this.fx.add({flat:1,x:t,z:e,y:.03,s0:i*1.6,s1:i*1.8,life:4,c:41,a:.75,out:.5,rot:Et()*6}),this.shake(.6)}e_play(t){let e=this.X(t.x),i=this.Z(t.y),n=t.team===this.me,r=Vn[t.card];this.on("play",{...t,mine:n}),r.type!=="spell"&&(this.fx.add({flat:1,x:e,z:i,y:.05,s0:.4,s1:r.type==="building"?4:3,life:.45,c:23,c0:n?"#4d9aff":"#ff6a50",a:.8,add:.6,out:.2}),this.fx.many(8,(a,o)=>({x:e+Math.cos(a/o*6.28)*.9,z:i+Math.sin(a/o*6.28)*.7,y:.1,vy:z(1.6,3),s0:.1,s1:.03,life:.5,c:55,c0:n?"#8fc0ff":"#ff9c86",add:1,grow:0}))),this.sfx("play_"+t.card,{x:e/9,mine:n})}e_spawn(t){let e=this.ents.get(t.id);e&&(e.building&&(e.act.build=0,this.dust(e.x,e.z,9,1.4),this.shake(.2)),e.card==="swifts"&&(this.dust(e.x,e.z,2,.8),this.bits(e.x,e.z,4)))}e_land(t){let e=this.ents.get(t.id);e&&!e.fly&&e.drop!==void 0&&(e.drop=void 0)}e_swing(t){let e=this.ents.get(t.id);if(!e)return;let i=e.tower?Yc[e.tower].wind:Vn[e.card].wind;e.act.swing(i/20/(e.e?.haste||1)),e.card==="fans"&&(e.act.back=1.55),e.act.fly||(e.slashAt=1)}e_shoot(t){let e=this.ents.get(t.src);if(!e)return;let i=e.tower?e.base+.9:e.card==="watch"?2.55:(e.alt||0)+.9,n=e.yaw+(e.building?e.act.aim:0),r=e.x+Math.sin(n)*.5,a=e.z+Math.cos(n)*.5;t.k==="cog"&&(this.sparks(r,1.2,a,6,"#ffb64a"),this.smoke(r,1.1,a,1,.5,"#b8a890","#d8ccb8",.5,.4)),this.sfx("shoot_"+t.k,{x:r/9,far:e.tower?1:0})}e_land_shot(t){let e=this.X(t.x),i=this.Z(t.y),n=this.ents.get(t.hit),r=n?n.tower?1.6:n.y+n.tall*.5:.1;if(!n){this.dust(e,i,1,.5);return}this.sparks(e,r,i,t.k==="cog"?7:4,t.k==="cog"?"#ffb64a":"#fff0c8",.8),this.fx.add({x:e,y:r,z:i,s0:.3,s1:.8,life:.12,c:39,c0:"#fff3d0",add:1,rot:Et()*6}),this.sfx("hit_"+t.k,{x:e/9})}e_bounce(){}e_hit(t){let e=this.ents.get(t.id);if(!e)return;let i=this.ents.get(t.src),n=0,r=0;if(i){n=e.x-i.x,r=e.z-i.z;let a=Math.hypot(n,r)||1;n/=a,r/=a}if(e.lagT=.28,t.how==="burn"){if(e.fl=Math.max(e.fl,.22),e.un.uFlashCol.value.set("#ff7a2a"),Et()<.6){let[a,o,l]=this.mid(e,.5);this.fire(a,o,l,1,.5)}return}if(e.un.uFlashCol.value.set("#ffffff"),e.fl=e.tower?0:1,e.tower||e.act.hit(n,r,ke(t.amt/Math.max(60,e.e?.max*.18||60),.35,1.5)),t.how==="melee"&&i){let a=e.tower||e.building?1.1:e.tall*.55,o=e.x-n*(e.r*.7),l=e.z-r*(e.r*.7),c=(e.tower?0:e.y)+a,h=Math.atan2(-r*Ii,n),u=i.act.kind,d=["masked","sergeant"].includes(i.card),f=u==="quad"||u==="croc"||u==="monkey"||u==="bird"||i.card==="moss"||u==="turtle";d?this.fx.add({x:o,y:c,z:l,s0:1.2,s1:1.7,life:.17,c:24,rot:h+(i.act.alt?-.9:.5),c0:"#f4f8ff",a:.95,add:.6,hot:.6,vr:i.act.alt?7:-7,bias:.006}):i.card==="goat"||i.card==="shields"||i.card==="kennel"?this.fx.add({x:o,y:c,z:l,s0:.4,s1:1.3,life:.16,c:39,rot:Et()*6,c0:"#fff0c4",add:1,bias:.006}):f&&this.fx.add({x:o,y:c,z:l,s0:.7,s1:.95,life:.2,c:u==="monkey"||u==="bird"?43:44,rot:h+z(-.4,.4),c0:"#fff6e4",a:.95,add:.4,bias:.006}),this.sparks(o,c,l,e.tower||e.building?5:3,e.tower?"#ffe0a8":"#fff",.7),e.tower&&Et()<.5&&this.rub.add(Et()*3|0,{x:o+n*.4,y:1.2,z:l+r*.4,vx:-n*2+z(-1,1),vy:2.4,vz:-r*2+z(-1,1),s:z(.08,.18),life:.9,c:"#8f8878"}),this.sfx("melee_"+i.card,{x:o/9,big:t.amt>150})}if(e.tower){e.act.hit(n*.2,r*.2,.4),e.mine&&this.on("towerhit",e);let a=(t.hp??e.e?.hp??0)/(e.e?.max||1);this.crack(e,this.S.es.find(o=>o.id===e.id))}t.how==="spell"&&(e.knock=e.knock||{t:0,h:e.tower||e.building||e.r>.8?0:.45})}crack(t,e){if(!(!e||t.cr)&&e.hp<e.max*.5){t.cr=1,this.ground.setTower(this.r,t.idx,1);let i=t.cx,n=t.cy,r=t.tower==="king"?3:2.2;this.dust(i,n,10,1.7,r*.6);for(let a=0;a<12;a++)this.rub.add(a,{x:i+z(-1.2,1.2),y:r*z(.4,1),z:n+z(-.4,1.4),vx:z(-2.4,2.4),vy:z(.5,3.4),vz:z(-.6,3),s:z(.16,.46),c:this.look.stone});this.shake(.55),this.sfx("crack",{x:i/9})}}e_die(t){let e=this.ents.get(t.id);if(!e)return;let i=e.cx,n=e.cy;if(t.kind==="tower"){this.fall(e);return}e.gone=1;let r=this.lastHit?.[t.id];if(e.act.die(e.fx*-1,e.fz*-1),e.wade||t.y>15.1&&t.y<16.9&&!Nr(t.x)&&!e.fly)this.splash(i,n,1.2);else if(!e.building){let a=this;Rc(this,.42,()=>a.dust(i,n,3,.7+e.r)),this.ink(i,n,e.mine,.6+e.r)}if(e.building&&e.card!=="furnace"){this.dust(i,n,10,1.6,.5);for(let a=0;a<16;a++)this.rub.add(e.card==="watch"||a%3?"plank":a,{x:i+z(-.6,.6),y:z(.4,2),z:n+z(-.4,.4),vx:z(-3,3),vy:z(1,4.5),vz:z(-2,3),s:z(.14,.34),c:e.card==="watch"?"#7a5433":a%3?"#6a4a30":"#a8793a"});this.shake(.35)}this.sfx("die_"+t.card,{x:i/9,mine:e.mine})}fall(t){let e=t.tower==="king",i=t.cx,n=t.cy,r=e?4.2:3;t.gone=1,t.act.die(0,t.mine?1:-1),t.goneT=0,t.base=t.base;let a=this;this.ground.setTower(this.r,t.idx,1),this.shake(1),this.slowmo=e?1.5:.35,this.light(i,1.5,n,7,"#ffcf8a",2.2,.6),this.sfx(e?"fall_king":"fall",{x:i/9}),this.on("towerfall",t),Rc(this,.16,()=>{a.ground.setTower(a.r,t.idx,2)});for(let o=0;o<5;o++)Rc(this,o*.09,()=>{a.smoke(i+z(-1,1),r*(.7-o*.13),n+z(-.5,1),5,e?2.2:1.7,a.look.pall[0],a.look.pall[1],1,1.5);for(let l=0;l<(e?11:8);l++){let c=Et()<.2,h=!c&&Et()<.14;a.rub.add(c?"tile":h?"plank":l,{x:i+z(-1.4,1.4),y:r*z(.3,1),z:n+z(-1,1.4),vx:z(-4,4),vy:z(0,5.5),vz:z(-3,4.5),s:c?z(.45,.8):h?z(.3,.55):z(.2,e?.95:.74)*(.5+Et()*.5),life:3.4,c:c?t.mine?"#2f62b4":"#b4372a":h?"#6a4c36":a.look.stone})}a.shake(.7)});this.dust(i,n,22,2.6,.2),this.ring(i,n,e?6:4.4,"#ffe6b8",.6,.6),this.sparks(i,1.5,n,14,"#ffd890",1.6)}e_crown(t){this.on("crown",t)}e_wake(t){let e=this.ents.get(t.id);e&&(e.act.do("roar",1.2),this.sfx("henry_wake",{x:e.x/9}),this.ring(e.x,e.z,3,"#ffd27a",.6))}e_awake(){}e_steal(t){let e=this.X(t.x),i=this.Z(t.y);this.ents.get(t.id)?.act.do("steal",.55);let r=t.team===this.me;this.fx.many(7,a=>({x:e,z:i,y:1,vx:z(-1.5,1.5),vy:z(2.4,4.4),vz:z(-1,1),g:8,s0:.3,s1:.18,life:.7,c:36,c0:r?"#3f7df0":"#e04a38",wait:a*.02,grow:0})),this.on("steal",{mine:r,at:this.toScreen(e,1,i)}),this.sfx("steal",{x:e/9})}e_reveal(t){let e=this.ents.get(t.id);e&&(this.fx.many(9,()=>{let i=Et()*6.28;return{x:e.x,z:e.z,y:.5,vx:Math.cos(i)*2,vz:Math.sin(i)*1.4,vy:z(1,3),g:5,drag:1,s0:.24,s1:.2,life:.7,c:26+(Et()*2|0),c0:this.look.bits[Et()*2|0],vr:6,grow:0}}),this.fx.add({x:e.x,z:e.z,y:.7,s0:.6,s1:2.2,life:.25,c:20,c0:"#ffb070",a:.8,add:1}),this.sfx("reveal",{x:e.x/9}))}e_charge(t){let e=this.ents.get(t.id);e&&(this.dust(e.x,e.z,5,1),this.sfx("charge",{x:e.x/9}))}e_ram(t){let e=this.X(t.x),i=this.Z(t.y),n=this.ents.get(t.id);this.shake(.55),this.dust(e,i,7,1.4),this.sparks(e,1,i+.6,12,"#ffe0a0",1.3),n&&this.ring(n.x,n.z,2.4,"#fff0c8");for(let r=0;r<6;r++)this.rub.add(r,{x:n?n.x:e,y:.8,z:n?n.z:i,vx:z(-3,3),vy:z(2,4),vz:z(-1,3),s:z(.1,.24),c:"#8f8878",life:1.4});this.sfx("ram",{x:e/9})}e_drag(t){let e=this.X(t.x),i=this.Z(t.y);this.splash(e,i,1.7),this.sfx("drag",{x:e/9}),this.shake(.25)}e_surface(t){this.splash(this.X(t.x),this.Z(t.y),1.5),this.sfx("splash",{x:this.X(t.x)/9})}e_dodge(t){let e=this.X(t.x),i=this.Z(t.y),n=this.ents.get(t.id);this.smoke(e,.5,i,7,.95,"#cfd3da","#9aa0ab",.7,.75),n&&this.smoke(this.X(t.x2),.5,this.Z(t.y2),3,.6,"#cfd3da","#9aa0ab",.6,.45);let r=this.bit("log",!0),a={m:r,t:0,y:1,vy:2.2,r:Et()*6,end:()=>this.unbit(r),f:(o,l)=>(o.vy-=12*l,o.y+=o.vy*l,o.y<.22&&o.vy<0&&(o.y=.22,o.vy*=-.35),r.position.set(e,o.y,i),r.quaternion.setFromEuler(Vi.set(.25,o.r,o.y>.3?o.t*7:.1)),r.scale.setScalar(1.5*Math.min(1,(1.25-o.t)*4)),o.t<1.2)};this.props.push(a),this.sfx("dodge",{x:e/9})}e_block(t){let e=this.ents.get(t.id),i=this.X(t.x),n=this.Z(t.y);e?.act.do("block",.25),this.sparks(i,.8,n,6,"#ffc860"),this.fx.add({x:i,z:n,y:.8,s0:.3,s1:.95,life:.14,c:39,c0:"#ffd98a",add:1}),this.sfx("block",{x:i/9})}e_shieldbreak(t){let e=this.ents.get(t.id);if(e){e.act.by.shield&&(e.act.gone.shield=0);for(let i=0;i<7;i++)this.rub.add("tile",{x:e.x,y:.8,z:e.z,vx:z(-3,3),vy:z(1.5,4),vz:z(-2,2),s:z(.24,.46),c:e.mine?"#2f62b4":"#b4372a",life:1.4});this.sparks(e.x,.8,e.z,10,"#ffc860",1.2),this.sfx("shieldbreak",{x:e.x/9})}}e_shell(t){let e=this.ents.get(t.id);e&&(this.ring(e.x,e.z,1.8,"#d8f0b0"),this.dust(e.x,e.z,8,1.2),this.sfx("shell",{x:e.x/9}))}e_unshell(){}e_hillwake(t){let e=this.X(t.x),i=this.Z(t.y);this.ents.get(t.id)?.act.do("wake",.9),this.shake(.85),this.dust(e,i,16,2),this.bits(e,i,18,1.4,.8),this.ring(e,i,3,"#e8dca8",.5),this.fx.add({flat:1,x:e,z:i,y:.03,s0:4.6,s1:5,life:3.4,c:40,a:.85,rot:Et()*6,out:.5}),this.sfx("hillwake",{x:e/9})}e_stomp(t){let e=this.X(t.x),i=this.Z(t.y);this.shake(.32),this.dust(e,i,8,1.3),this.ring(e,i,1.5,"#e8dca8",.35,.6),this.fx.add({flat:1,x:e,z:i,y:.03,s0:2.2,s1:2.4,life:2.2,c:40,a:.7,rot:Et()*6}),this.sfx("stomp",{x:e/9})}e_burst(t){let e=this.X(t.x),i=this.Z(t.y);this.dust(e,i,12,1.5),this.bits(e,i,20,1.5);for(let n=0;n<8;n++)this.rub.add(n,{x:e,y:.1,z:i,vx:z(-2.6,2.6),vy:z(3,6),vz:z(-2,2),s:z(.1,.24),c:"#6b5a3a",life:1.3});this.ring(e,i,1.8,"#f0dca0",.4),this.fx.add({flat:1,x:e,z:i,y:.03,s0:2.6,s1:2.9,life:3,c:40,a:.8,rot:Et()*6}),this.shake(.35),this.sfx("burst",{x:e/9})}e_burn(t){let e=this.ents.get(t.id);if(!e)return;let i=.6+t.heat;this.fx.add({flat:1,x:e.x,z:e.z,y:.06,s0:1.4,s1:6.4,life:.5,c:23,c0:"#ff9a3c",c1:"#e0401a",a:.35+.35*t.heat,add:.9,out:.15});let n=7+Math.round(t.heat*9),r=Et()*6.28;for(let a=0;a<n;a++){let o=r+(a+z(-.3,.3))/n*6.28,l=z(1.25,2.6);this.fx.many(1+(Et()<t.heat),()=>({wait:l*.07+Et()*.05,x:e.x+Math.cos(o)*l,y:0,z:e.z+Math.sin(o)*l*.9,vx:Math.cos(o)*.9,vy:z(.5,1.2),vz:Math.sin(o)*.8,s0:.45*i,s1:z(1,1.5)*i,life:z(.34,.6),c:8,fr:8,loop:16,c0:"#ffb03a",c1:"#e8481a",add:.8,hot:.7,a:.95,piv:.3,grow:.3}))}this.light(e.x,.8,e.z,4.5,"#ff8a30",.7*i,.55,1),this.sfx("burn",{x:e.x/9,k:t.heat})}e_boom(t){this.boom(this.X(t.x),this.Z(t.y),t.r);for(let e=0;e<18;e++)this.rub.add(e,{x:this.X(t.x),y:.8,z:this.Z(t.y),vx:z(-5,5),vy:z(2,7),vz:z(-4,4),s:z(.16,.4),c:e%3?"#8a3f28":"#3a3634"});this.sfx("boom",{x:this.X(t.x)/9})}e_laytrap(t){this.ents.get(t.id)?.act.do("lay",.7),this.dust(this.X(t.x),this.Z(t.y),2,.6),t.team===this.me&&this.sfx("laytrap",{x:this.X(t.x)/9})}e_snap(t){let e=this.X(t.x),i=this.Z(t.y),n=null;for(let c of this.zones.values())c.id===t.id&&(n=c);let r=n?.o;n&&(n.kept=1),r?(r.un.uGhost.value=0,r.mat.transparent=!1,r.mat.needsUpdate=!0):(r=this.take("trap",t.team===this.me),r.act.update(.01)),r.act.shut=1,r.act.shutT=0;let a=t.echo?.85:1.25,o=r.u.mesh,l=t.id*1.7;this.props.push({t:0,f:(c,h)=>(r.act.update(h),o.position.set(e,.05,i),o.quaternion.setFromEuler(Vi.set(0,l,0)),o.scale.setScalar(a),c.t>1.5&&(r.un.uDis.value=Math.min(1,(c.t-1.5)/.4)),c.t<1.9),end:()=>this.give("trap",r)}),this.sparks(e,.5,i,10,"#ffe4b0",1.1),this.dust(e,i,5,.9),this.ring(e,i,1.2,"#fff2d0",.3),this.fx.add({x:e,z:i,y:.5,s0:1.2,s1:1.6,life:.2,c:44,c0:"#ffffff",a:.9,add:.6}),this.shake(t.echo?.2:.35),this.sfx("snap",{x:e/9})}e_trapgone(){}e_whistle(t){let e=this.ents.get(t.id);if(e){e.act.do("whistle",.7);for(let i=0;i<3;i++)this.fx.add({x:e.x+.25,z:e.z,y:1.35,s0:.2,s1:1.1,life:.4,wait:.12+i*.12,c:22,c0:"#fff2c0",a:.7,add:.4});this.sfx("whistle",{x:e.x/9})}}e_ink(t){let e=this.ents.get(t.id);if(!e)return;e.act.do("ink",.7);let i=t.team===this.me;this.fx.many(9,n=>({x:e.x+z(-.4,.4),z:e.z,y:1.1,vx:z(-.8,.8),vy:z(1.6,3.4),s0:.22,s1:.12,life:.75,wait:n*.03,c:n%3?36:39,c0:n%3?i?"#3f7df0":"#e04a38":"#ffe08a",add:n%3?0:1,grow:0})),this.fx.add({x:e.x,z:e.z,y:1,s0:.8,s1:2.4,life:.5,c:20,c0:"#ffd35c",a:.6,add:1}),this.on("inkgift",{mine:i,at:this.toScreen(e.x,1.2,e.z)}),this.sfx("inkgift",{x:e.x/9,mine:i})}e_echo(t){let e=this.ents.get(t.id);if(e){e.act.do("echo",.9);for(let i=0;i<4;i++)this.fx.add({x:e.x,z:e.z,y:e.y+1,s0:.3,s1:1.7,life:.5,wait:i*.13,c:22,c0:["#ff6a4a","#ffd34a","#5ac8ff","#7be06a"][i],a:.8,add:.4});this.sfx("echo",{x:e.x/9})}}e_cast(t){let e=this.X(t.x),i=this.Z(t.y),n=t.team===this.me;if(!(t.card==="trap"&&!n)){if(t.card==="shark"){this.splash(e,i,1.3);return}this.fx.add({flat:1,x:e,z:i,y:.05,s0:t.r*2.3,s1:t.r*2,life:.75,c:61,c0:n?"#6fb0ff":"#ff7a62",a:.85,add:.5,vr:.8,in:.05})}}e_thud(t){let e=this.X(t.x),i=this.Z(t.y);this.shake(.6),this.dust(e,i,12,1.6),this.bits(e,i,10,1.2),this.fx.add({flat:1,x:e,z:i,y:.03,s0:3,s1:3.2,life:3,c:40,a:.85,rot:Et()*6}),this.ring(e,i,1.9,"#e8dca8",.4),this.sfx("thud",{x:e/9})}e_crumble(t){let e=this.X(t.x),i=this.Z(t.y);this.dust(e,i,12,1.7);for(let n=0;n<22;n++)this.rub.add(n%3,{x:e+z(-.6,.6),y:z(.3,1.6),z:i+z(-.5,.5),vx:z(-3,3),vy:z(1,4),vz:z(-3,3),s:z(.2,.55),c:"#857d6f"});this.shake(.3),this.sfx("crumble",{x:e/9})}e_netland(t){let e=this.X(t.x),i=this.Z(t.y);for(let n of this.nets)n.on&&n.on.id===t.id&&(n.hold=2.5);this.dust(e,i,8,1.3),this.ring(e,i,t.r,"#f4e4b8",.35,.6),this.sfx("net",{x:e/9})}e_pulled(t){let e=this.ents.get(t.id);e&&this.fx.many(5,()=>({x:e.x,z:e.z,y:e.y+.4,vx:z(-1,1),vy:z(0,1.2),g:1.4,drag:1,wob:1,s0:.26,s1:.24,life:1.2,c:28,c0:e.card==="parrot"?"#e8452e":"#46617a",vr:3,rot:Et()*6,grow:0}))}e_fly(){}e_hold(){}e_free(){}e_bolt(t){let e=this.X(t.x),i=this.Z(t.y),n=this.fx,r=Et()*4|0;for(let[a,o,l,c]of[[0,.09,r,1],[.11,.24,r+1&3,.95]])n.add({x:e,z:i,y:0,s0:7.2,s1:7.2,asp:.5,life:o,wait:a,c:48+l,c0:"#8fb4ff",a:c,add:.7,hot:.55,piv:.5,in:.01,out:.45,grow:0,bias:.01});n.add({x:e,z:i,y:.35,s0:1.1,s1:2.6,life:.2,c:20,c0:"#8fb2ff",a:.8,add:1,hot:.4}),this.light(e,1,i,5.2,"#7fa4ff",1.5,.3),this.flash=Math.max(this.flash||0,.14),this.sparks(e,.4,i,14,"#cfe0ff",1.4),n.add({flat:1,x:e,z:i,y:.03,s0:2,s1:2.2,life:3.2,c:41,a:.85,rot:Et()*6}),this.smoke(e,.3,i,3,.6,"#5c6272","#8b91a0",1.2,.9),this.shake(.7),this.sfx("bolt",{x:e/9})}e_bite(t){let e=this.X(t.x),i=this.Z(t.y);this.zones.get(t.id)?.o?.act.do("bite",.7),this.splash(e,i,1.9),this.shake(.45),this.sfx("bite",{x:e/9})}e_sharkgone(){}e_flat(t){let e=this.ents.get(t.id);e&&(this.thump(e.x,e.z,.6),this.sfx("flat",{x:e.x/9}))}e_rise(t){let e=this.ents.get(t.id);e&&(this.dust(e.x,e.z,3,.7),this.sfx("rise",{x:e.x/9}))}e_double(t){this.on("double",t)}e_triple(t){this.on("triple",t)}e_overtime(t){this.on("overtime",t)}e_over(t){this.on("over",t)}setGhost(t){let e=t?t.card:"";if(e!==this.ghostKey){for(let c of this.ghosts)this.give(c.card,c.o);if(this.ghosts=[],this.ghostKey=e,this.drops=null,t){let c=Vn[t.card],h=c.type==="troop"?c.form:t.card==="trap"||t.card==="shark"||t.card==="boulder"||c.type==="building"?[[0,0]]:[];for(let[u,d]of h){let f=this.take(t.card,!0);f&&(f.mat.transparent=!0,f.mat.needsUpdate=!0,f.un.uGhost.value=.85,f.u.mesh.castShadow=!1,f.act.look=0,t.card==="snapper"&&(f.act.hill=1,f.act.shellK=1),this.ghosts.push({card:t.card,o:f,fx:u,fy:d}))}}}if(!t){this.placing=!1,this.rng=null;return}let i=Vn[t.card],n=this.X(t.x),r=this.Z(t.y);this.placing=!0,this.anywhere=i.where==="any"||i.where==="river";let a=i.type==="spell"?i.radius:i.range+i.r;this.rng={x:n,z:r,r:t.card==="boulder"||t.card==="shark"?1.4:Math.max(1.1,a),c:t.ok?"#8fd0ff":"#ff6a50"};let o=this.S,l=1-this.me;if(o){let c=$o(o,l,"right"),h=$o(o,l,"left");this.ground.u.uLim.value.set(c?1.5:-4.5,h?1.5:-4.5)}this.gat={x:n,z:r,ok:t.ok,card:t.card}}ghostFrame(t){let e=this.gat;if(!this.ghosts.length||!e)return;let i=Math.min(1,t*26);for(let n of this.ghosts){let r=n.o.u.mesh,a=e.x+n.fx,o=e.z-n.fy;n.x=n.x===void 0?a:be(n.x,a,i),n.z=n.z===void 0?o:be(n.z,o,i),n.o.act.update(t,0,0);let l=r.userData.tilt;r.quaternion.setFromEuler(Vi.set(l[0],ie+l[1],l[2])).premultiply(Xo),r.position.set(n.x,(Er[n.card]||0)+(e.card==="boulder"?1:e.card==="shark"?Ie-.75:.02),n.z),e.card==="boulder"&&(n.o.u.root.position.y=-1),n.o.un.uTeam.value.set(e.ok?Rs:Wo)}}dispose(){this.ground.dispose(),this.scene.environment?.dispose()}};function Rc(s,t,e){s.props.push({t:0,f:i=>i.t<t,end:e})}var Dc=Math.PI*2,an=(s,t,e)=>new U(s,t,e),Cs=null;function ed(){if(Cs)return Cs;let s=[[0,.115],[.8,.115],[.845,.155],[.945,.155],[1,.105],[1,-.105],[.945,-.155],[.845,-.155],[.8,-.115],[0,-.115]],t=20,e=[],i=[],n=(o,l)=>{e.push(...o),i.push(...l)};for(let o=0;o<s.length-1;o++){let[l,c]=s[o],[h,u]=s[o+1],d=Math.hypot(h-l,u-c),f=-(u-c)/d,g=(h-l)/d;for(let _=0;_<t;_++){let x=_/t*Dc,m=(_+1)/t*Dc,y=(b,A,S)=>[Math.sin(S)*b,A,Math.cos(S)*b],w=b=>[Math.sin(b)*f,g,Math.cos(b)*f];n(y(l,c,x),w(x)),n(y(h,u,x),w(x)),n(y(h,u,m),w(m)),l&&(n(y(l,c,x),w(x)),n(y(h,u,m),w(m)),n(y(l,c,m),w(m)))}}let r=[[-.44,.36],[.44,.36],[.54,-.26],[.25,.04],[0,-.44],[-.25,.04],[-.54,-.26]],a=[[0,1,3],[1,2,3],[0,3,5],[3,4,5],[0,5,6]];for(let o of[1,-1]){let l=.112*o,c=.165*o;for(let h of a){let u=o>0?h:[h[0],h[2],h[1]];for(let d of u)n([r[d][0],c,r[d][1]],[0,o,0])}for(let h=0;h<7;h++){let u=r[h],d=r[(h+1)%7],f=d[0]-u[0],g=d[1]-u[1],_=Math.hypot(f,g),x=[-g/_,0,f/_].map(y=>y),m=[[u[0],l,u[1]],[d[0],l,d[1]],[d[0],c,d[1]],[u[0],c,u[1]]];for(let y of[0,1,2,0,2,3])n(m[y],x)}}return Cs=new Ae,Cs.setAttribute("position",new ve(e,3)),Cs.setAttribute("normal",new ve(i,3)),Cs}var Ic=new Gt,Is=new ye,Pc=an(0,1,0),Ps=an(1,1,1),Lc=an(0,0,0),Yo=class{constructor(t=0){let e=7919+t*104729,i=()=>(e=e*16807%2147483647)/2147483647,n=()=>i()+i()+i()-1.5,r=78,a=[9,13,18,26][t];this.r=i,this.mat=new nn({color:"#fff",metalness:1,roughness:.3,side:Xe});let o=(h,u)=>h.setColorAt(u,new It().setHSL(.098+i()*.014,.9,.47+i()*.11)),l=this.heap=new pn(ed(),this.mat,r),c=this.fly=new pn(ed(),this.mat,a);l.castShadow=l.receiveShadow=c.castShadow=c.receiveShadow=!0,l.frustumCulled=c.frustumCulled=!1,c.visible=!1;for(let h=0;h<r;h++){let u=(h*.618%1*2-1)*.6+n()*.03,d=((h+.5)/r*2-1)*.34+n()*.03,f=.475+.085*(1-(u/.7)**2)*(1-(d/.42)**2)+.03*Math.sin(u*9+t)*Math.cos(d*11)+i()*.035;Is.setFromUnitVectors(Pc,an(n()*.75,1,n()*.75+.16).normalize()),Is.multiply(new ye().setFromAxisAngle(Pc,i()*Dc)),Ps.setScalar(.074+i()*.018),l.setMatrixAt(h,Ic.compose(Lc.set(u,f,d),Is,Ps)),o(l,h)}this.c=[];for(let h=0;h<a;h++)o(c,h),this.c.push(null)}burst(t){this.fly.visible=!0;let e=this.r,i=Math.cos(t),n=Math.sin(t);for(let r=0;r<this.c.length;r++){let a=(e()-.5)*.9,o=(e()-.4)*.3,l=(e()-.5)*2.5,c=.7+e()*1.2;this.c[r]={p:an(a*i+o*n,.62+e()*.08,-a*n+o*i),v:an(Math.sin(l)*c,2.7+e()*2.1,Math.cos(l)*c*.9+.25),q:new ye().setFromAxisAngle(an(e(),e(),e()).normalize(),e()*6),w:an(e()-.5,e()-.5,e()-.5).multiplyScalar(26),s:.078+e()*.014,on:0,wait:e()*.16}}}step(t,e){if(this.fly.visible){t=Math.min(t,.034);for(let i=0;i<this.c.length;i++){let n=this.c[i];if(n){if(n.wait>0){n.wait-=t,Ps.setScalar(1e-4),this.fly.setMatrixAt(i,Ic.compose(n.p,n.q,Ps));continue}if(n.on<2){n.v.y-=11*t,n.p.addScaledVector(n.v,t);let r=n.w.length();r>.01&&n.q.premultiply(Is.setFromAxisAngle(Lc.copy(n.w).divideScalar(r),r*t));let a=Lc.copy(Pc).applyQuaternion(n.q),o=n.s*(.155*Math.abs(a.y)+Math.sqrt(Math.max(0,1-a.y*a.y)));if(n.p.y<o&&n.v.y<0&&(n.p.y=o,n.v.y<-.8?(e?.(Math.min(1,-n.v.y/4)),n.v.y*=-.34,n.v.x*=.62,n.v.z*=.62,n.w.multiplyScalar(.55),n.w.x+=(this.r()-.5)*7,n.w.z+=(this.r()-.5)*7):(n.v.y=0,n.on=1)),n.on===1){n.v.x*=Math.exp(-7*t),n.v.z*=Math.exp(-7*t),n.w.multiplyScalar(Math.exp(-9*t));let l=Math.sign(a.y)||1;Is.setFromUnitVectors(a.clone(),an(0,l,0)),n.q.premultiply(new ye().slerp(Is,Math.min(1,t*11))),Math.abs(a.y)>.9995&&n.v.lengthSq()<1e-4&&(n.on=2)}}Ps.setScalar(n.s),this.fly.setMatrixAt(i,Ic.compose(n.p,n.q,Ps))}}this.fly.instanceMatrix.needsUpdate=!0}}dispose(){this.heap.dispose(),this.fly.dispose(),this.mat.dispose()}};var Nc=Math.PI;var mx=new Je(0,0,0,"YXZ"),id={rootwater:{sun:[-.62,.72,.42],c:"#ffdcaa",k:3.5,env:[[.42,.56,.62],[.74,.8,.66],[.2,.24,.12]],e:1.05,rim:[.4,.42,.34],air:[-.1,.12,.55,0]},larchfall:{sun:[-.55,.52,.52],c:"#ffc27a",k:3.3,env:[[.52,.56,.72],[.98,.78,.56],[.26,.18,.11]],e:.75,rim:[.5,.36,.22],air:[.42,.3,.95,1]},lanternrow:{sun:[-.42,.7,.55],c:"#ffcf98",k:2.3,env:[[.1,.15,.3],[.4,.34,.36],[.2,.14,.1]],e:1.1,rim:[.34,.46,.76],air:[.75,.16,.9,0]},gold:{sun:[-.45,.8,.6],c:"#ffe2b0",k:3.4,env:[[.62,.6,.62],[.86,.72,.52],[.22,.15,.09]],e:.95,rim:[.5,.42,.28]}},Uc=class{constructor(t,e){this.r=t,this.kit=e,this.scene=new Nn,this.cam=new Ue(24,1,.5,60),this.envs={},this.t=0,this.yaw=0,this.yawTo=0,this.spin=0,this.w=this.h=1,this.parts=[];let i=this.lamp=new cr("#ffb14a",0,4.5,1.5);i.position.set(0,.86,.1),this.scene.add(i);let n=this.sun=new Un("#fff",3);n.castShadow=!0,n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-2.6,right:2.6,top:2.6,bottom:-2.6,near:1,far:26}),n.shadow.bias=-.0015,n.shadow.normalBias=.02,n.shadow.radius=3,this.scene.add(n,n.target);let r=new en(14,14);r.rotateX(-Nc/2),this.floor=new ce(r,new sr({opacity:.5,color:"#0a0805"})),this.floor.receiveShadow=!0,this.floor.renderOrder=1,this.scene.add(this.floor);let a=64,o=new Uint8Array(a*a*4);for(let h=0;h<a;h++)for(let u=0;u<a;u++){let d=Math.max(0,1-Math.hypot(u-31.5,h-31.5)/31.5);o[(h*a+u)*4+3]=255*d*d*(3-2*d)*.72}let l=new Fe(o,a,a);l.needsUpdate=!0,l.magFilter=se;let c=new en(1,1);c.rotateX(-Nc/2),this.blob=new ce(c,new fs({map:l,color:"#0a0805",transparent:!0,depthWrite:!1,toneMapped:!1})),this.blob.position.y=.004,this.blob.renderOrder=2,this.scene.add(this.blob),this.back=new ce(new en(2,2),new Oe({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},k:{value:new kt(1,1,0,0)},dim:{value:1},vig:{value:.3},time:ti.uTime,air:{value:new kt},asp:{value:.5}},vertexShader:"varying vec2 u; void main(){u=uv; gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`uniform sampler2D t; uniform vec4 k; uniform float dim,vig,time,asp; uniform vec4 air; varying vec2 u;
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
vec4 bits(float n,float sp,float seed){ vec2 p=vec2(u.x*asp,u.y)*n; p.y+=air.x*time*sp; p.x+=seed*7.3+air.y*time*sp+sin(time*.35+p.y*.6+seed)*.35; vec2 g=floor(p),f=fract(p)-.5; float r=h(g+seed),r2=h(g.yx+seed*3.1); if(r>.42) return vec4(0.); f-=vec2(r2-.5,fract(r*17.)-.5)*.62; float a=time*(1.+r2*2.)*air.w+r2*6.3; f=mat2(cos(a),-sin(a),sin(a),cos(a))*f; f.y/=mix(1.,.30+.55*abs(sin(a*1.3+r)),step(.01,air.w)); float s=.045+.05*r2, d; if(air.w>.0){ s*=1.5; float q=max(length(f-vec2(0.,s*.62)),length(f+vec2(0.,s*.62))); d=smoothstep(s,s*.9,q); r2=clamp(r2+(f.y>0.?.18:-.12),0.,1.); } else d=smoothstep(s,s*.2,length(f)); return vec4(vec3(r2),d); }
void main(){ vec3 c=texture2D(t,(u-.5)*k.xy+.5+k.zw).rgb; if(air.z>.0){ for(int i=0;i<3;i++){ float z=float(i); vec4 b=bits(15.-z*4.5,.8+z*.5,z+1.); vec3 q=air.w>0.?mix(vec3(.62,.27,.09),vec3(.90,.60,.18),b.r):(air.x>.5?vec3(.90,.94,1.):vec3(1.,.95,.72)); float tw=air.x>.5||air.w>0.?1.:.35+.65*abs(sin(time*.9+b.r*20.)); c=mix(c,q,b.a*air.z*tw*(air.w>0.?1.:.75)); } } vec2 q=u-.5; c*=dim*(1.-vig*dot(q,q)*2.6); gl_FragColor=vec4(c,1.); }`})),this.back.frustumCulled=!1,this.back.renderOrder=-10,this.back.visible=!1,this.scene.add(this.back),this.scene.background=new It("#0c0a08"),this.mood("rootwater")}mood(t){let e=id[t]||id.rootwater;this.scene.environment=this.envs[t]||(this.envs[t]=this.kit.env(this.r,e.env,e.sun)),this.scene.environmentIntensity=e.e,this.back.material.uniforms.air.value.set(...e.air||[0,0,0,0]),this.sun.color.set(e.c),this.sun.intensity=e.k,this.sun.position.set(...e.sun).normalize().multiplyScalar(12),this.rim=e.rim,this.rimDir=[-e.sun[0],.7,-.7]}backdrop(t,{soft:e=0,dim:i=1,vig:n=.3,zoom:r=1,at:a=0}={}){this.zoom=r,this.at=a;let o=this.back.material.uniforms;if(!t||!(t.naturalWidth||t.width)){this.back.visible=!1;return}let l=t.naturalWidth||t.width,c=t.naturalHeight||t.height,h=document.createElement("canvas"),u=e?e/l:Math.min(1,1400/c);h.width=Math.round(l*u),h.height=Math.round(c*u);let d=h.getContext("2d");if(d.imageSmoothingQuality="high",e){let g=document.createElement("canvas");g.width=h.width*4,g.height=h.height*4;let _=g.getContext("2d");_.imageSmoothingQuality="high",_.drawImage(t,0,0,g.width,g.height),d.drawImage(g,0,0,h.width,h.height)}else d.drawImage(t,0,0,h.width,h.height);o.t.value?.dispose();let f=new tr(h);f.generateMipmaps=!1,f.minFilter=f.magFilter=se,f.colorSpace=ci,o.t.value=f,o.dim.value=i,o.vig.value=n,this.ba=l/c,this.back.visible=!0,this.fit()}fit(){let t=this.w/this.h,e=this.back.material.uniforms,i=e.k.value,n=(this.zoom||1)*1.05;if(!this.ba)return;e.asp.value=t;let r=t>this.ba?1:t/this.ba,a=t>this.ba?this.ba/t:1;i.set(r/n,a/n,0,0),this.sway=Math.min(.03,(1-i.x)/2),i.w=Math.max(-(1-i.y)/2,Math.min((1-i.y)/2,this.at||0))}size(t,e,i){this.w=t,this.h=e,this.r.setPixelRatio(i),this.r.setSize(t,e,!1),this.fit(),this.place()}drop(){this.lamp.intensity=0,this.o&&(this.scene.remove(this.o.u.mesh),this.o.coins&&(this.scene.remove(this.o.coins.fly),this.o.coins.dispose()),this.o.mat.dispose(),this.o=null)}async show(t,{tall:e=.5,feet:i=.24,turn:n=-.42,wide:r=.86,chest:a=!1}={}){let o=this.want={},l=await this.kit.unit(t);if(this.want!==o)return null;this.drop();let c=wr(l.tex),h=Fo(l.model,c);c.userData.u.uTeam.value.set(Rs);let u=a?null:new Es(t,h);this.o={card:t,u:h,mat:c,act:u,chest:a,open:0,openV:0,openTo:0,y:0},u&&(u.build=1,u.hill=0,u.update(.016),(t==="net"||t==="storm")&&(u.kind="still"));let d=l.model.size,f=l.model.lo,g=a?1:Tr[t]||1;if(this.boxY=a?1.75:(d[1]+Math.max(0,f[1]))*g,(t==="swifts"||t==="parrot")&&(this.boxY*=1.25),this.boxX=Math.max(d[0],d[2]*(d[2]>d[1]*1.4?.66:.9))*g,this.o.fly=t==="swifts"?.75:t==="parrot"?.6:0,this.o.y0=t==="shark"?.35:0,this.look={tall:e,feet:i,wide:r},this.home=n,this.yaw=n-.9,this.yawTo=n,this.scene.add(h.mesh),a){let _=this.o.coins=new Yo({chest_oak:0,chest_bronze:1,chest_gold:2,chest_crown:3}[t]||0);h.mesh.add(_.heap),this.scene.add(_.fly)}return this.place(),this.o}place(){if(!this.o)return;let{tall:t,feet:e,wide:i}=this.look,n=this.w/this.h,r=Math.tan(this.cam.fov*Nc/360),a=Math.max((this.boxY+this.o.fly*1.2)/t,this.boxX/(i*n)),o=a/2/r,l=.16,c=a*(.5-e);this.cam.aspect=n,this.cam.position.set(0,c+Math.sin(l)*o,Math.cos(l)*o),this.cam.lookAt(0,c,0),this.cam.far=o+30,this.cam.near=Math.max(.1,o-12),this.cam.updateProjectionMatrix();let h=this.boxX*1.15+.35;this.blob.scale.set(h,1,h*.9);let u=Math.max(2.2,this.boxY*.9,this.boxX*1.1),d=this.sun.shadow.camera;Object.assign(d,{left:-u,right:u,top:u*1.3,bottom:-u}),d.updateProjectionMatrix(),this.sun.target.position.set(0,this.boxY*.4,0)}poke(){let t=this.o,e=t?.act;e&&(e.atk>.7&&e.swing(.34),this.pokes=(this.pokes||0)+1,this.pokes%3===0&&e.do({kennel:"whistle",parrot:"echo",trapper:"lay",tortoise:"ink",sergeant:"order"}[t.card]||"none",.8))}drag(t){this.yawTo+=t*.012,this.held=.8}openLid(){let t=this.o;t&&(t.openTo=1.75,t.openV=6,t.coins?.burst(this.yaw))}shakeLid(t=1){this.o&&(this.o.sh=t)}frame(t){this.t+=t,ti.uTime.value=this.t,ti.uRim.value.setRGB(...this.rim),ti.uRimDir.value.set(...this.rimDir),ti.uWet.value=0;let e=this.o;if(this.held>0?this.held-=t:e?.chest||(this.yawTo+=(this.home+Math.sin(this.t*.45)*.22-this.yawTo)*Math.min(1,t*1.6)),this.yaw+=(this.yawTo-this.yaw)*Math.min(1,t*5),this.back.visible&&this.ba&&(this.back.material.uniforms.k.value.z=this.sway*Math.sin((this.yaw-(this.home||0))*.9)),e){let i=e.u.mesh;if(e.act){e.act.update(t,0,0);let n=i.userData.tilt||[0,0,0];i.quaternion.setFromEuler(mx.set(n[0],this.yaw+n[1],n[2])),i.position.y=e.y0+(e.fly?e.fly+Math.sin(this.t*1.7)*.07:0);let r=e.mat.userData.u;r.uSun.value=1,r.uGlow.value=e.card==="furnace"?1.5+.3*Math.sin(this.t*11):1}else{e.openV+=((e.openTo-e.open)*90-e.openV*7)*t,e.open=Math.max(0,e.open+e.openV*t),e.u.by.lid&&(e.u.by.lid.rotation.x=-e.open),e.sh=Math.max(0,(e.sh||0)-t*1.9);let n=e.sh*e.sh,r=Math.max(0,Math.sin(this.t*17))*n*.1;i.rotation.set(0,this.yaw,Math.sin(this.t*34)*.035*n),i.position.y=r+(e.fall!==void 0?e.fall:0),e.fall!==void 0&&(e.fv=(e.fv||0)-26*t,e.fall+=e.fv*t,e.fall<=0&&(e.fv<-2.4?(e.fv*=-.22,e.fall=.001,e.sh=.55,this.onland?.()):e.fall=void 0)),e.mat.userData.u.uGlow.value=.35+Math.min(1.6,e.open*1.4),this.lamp.intensity=Math.min(1,e.open)*(1.7+.18*Math.sin(this.t*7)+.1*Math.sin(this.t*17)),e.coins?.step(t,this.onping)}this.blob.material.opacity=Math.max(.25,1-i.position.y*.35)}this.r.toneMapping=zn,this.r.render(this.scene,this.cam)}};function y1(s,t){let e={canvas:s,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance"},i=s.getContext("webgl2",{antialias:!0,alpha:!1,stencil:!1,depth:!0,powerPreference:"high-performance"});if(!i)return null;let n=new Do({...e,context:i});return n.shadowMap.enabled=!0,n.shadowMap.type=Fn,n.toneMapping=zn,n.debug.checkShaderErrors=!0,n.debug.onShaderError=(r,a,o,l)=>t?.([r.getProgramInfoLog(a),r.getShaderInfoLog(o),r.getShaderInfoLog(l)].filter(Boolean).join(" | ").slice(0,600)),n}export{Cc as BattleView,Tc as Kit,Uc as Stage,y1 as makeRenderer};
