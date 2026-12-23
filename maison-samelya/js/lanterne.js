(()=>{var cc=0,yo=1,hc=2;var ws=1,uc=2,Wi=3,wn=0,yt=1,Vt=2,pi=0,Xi=1,Mo=2,wo=3,So=4,fc=5;var mi=100,dc=101,pc=102,mc=103,gc=104,Ac=200,vc=201,xc=202,yc=203,Eo=204,_o=205,Mc=206,wc=207,Sc=208,Ec=209,_c=210,bc=211,Tc=212,Cc=213,Pc=214,fr=0,dr=1,pr=2,Ni=3,mr=4,gr=5,Ar=6,vr=7,bo=0,Dc=1,Rc=2,$t=0,To=1,Co=2,Po=3,Do=4,Ro=5,Bo=6,Io=7;var Lo=300,Nn=301,$n=302,Ss=303,Es=304,Fi=1e3,mn=1001,xr=1002,lt=1003,Wr=1004;var No=1005;var St=1006,Bc=1007;var gi=1008;var Ft=1009,Fo=1010,Uo=1011,Yi=1012,Xr=1013,hn=1014,en=1015,Qt=1016,Yr=1017,Jr=1018,Ai=1020,Oo=35902,zo=35899,Ho=1021,Go=1022,un=1023,xn=1026,Sn=1027,ko=1028,qr=1029,ei=1030,Zr=1031;var jr=1033,_s=33776,bs=33777,Ts=33778,Cs=33779,Kr=35840,$r=35841,ea=35842,ta=35843,na=36196,ia=37492,sa=37496,ra=37488,aa=37489,Ps=37490,oa=37491,la=37808,ca=37809,ha=37810,ua=37811,fa=37812,da=37813,pa=37814,ma=37815,ga=37816,Aa=37817,va=37818,xa=37819,ya=37820,Ma=37821,wa=36492,Sa=36494,Ea=36495,_a=36283,ba=36284,Ds=36285,Ta=36286;var as=2300,yr=2301,hr=2302,fo=2303,po=2400,mo=2401,go=2402;var Ic=3200;var Ca=0,Lc=1,Fn="",Ht="srgb",hi="srgb-linear",os="linear",Je="srgb";var ur=7680;var Nc=519,Fc=512,Uc=513,Oc=514,Vo=515,zc=516,Hc=517,Qo=518,Wo=519,Gc=35044;var Xo="300 es",jt=2e3,Ui=2001;function Gh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var kh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(kh.Float16Array=Float16Array);function Vh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ls(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kc(){let i=ls("canvas");return i.style.display="block",i}var Ul={},Oi=null;function Yo(...i){let e="THREE."+i.shift();Oi?Oi("log",e,...i):console.log(e,...i)}function Vc(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Re(...i){i=Vc(i);let e="THREE."+i.shift();if(Oi)Oi("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Pe(...i){i=Vc(i);let e="THREE."+i.shift();if(Oi)Oi("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function gn(...i){let e=i.join(" ");e in Ul||(Ul[e]=!0,Re(...i))}function Qc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Wc={[fr]:fr,[pr]:Ar,[mr]:mr,[Ni]:gr,[dr]:dr,[Ar]:pr,[vr]:vr,[gr]:Ni},yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ka=Math.PI/180,Mr=180/Math.PI;function Rs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bt[i&255]+bt[i>>8&255]+bt[i>>16&255]+bt[i>>24&255]+"-"+bt[e&255]+bt[e>>8&255]+"-"+bt[e>>16&15|64]+bt[e>>24&255]+"-"+bt[t&63|128]+bt[t>>8&255]+"-"+bt[t>>16&255]+bt[t>>24&255]+bt[n&255]+bt[n>>8&255]+bt[n>>16&255]+bt[n>>24&255]).toLowerCase()}function ke(i,e,t){return Math.max(e,Math.min(t,i))}function Qh(i,e){return(i%e+e)%e}function Va(i,e,t){return(1-t)*i+t*e}function Pa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Jo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wh(i,e){if(e.constructor===Float32Array||typeof Float16Array!="undefined"&&e.constructor===Float16Array)return i;let t=Jo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Xh(i,e){if(e.constructor===Float32Array||typeof Float16Array!="undefined"&&e.constructor===Float16Array)return i;let t=Jo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var $o=class $o{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$o.prototype.isVector2=!0;var Be=$o,Mn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],u=r[a+0],g=r[a+1],A=r[a+2],M=r[a+3];if(m!==M||l!==u||c!==g||h!==A){let p=l*u+c*g+h*A+m*M;p<0&&(u=-u,g=-g,A=-A,M=-M,p=-p);let d=1-o;if(p<.9995){let S=Math.acos(p),T=Math.sin(S);d=Math.sin(d*S)/T,o=Math.sin(o*S)/T,l=l*d+u*o,c=c*d+g*o,h=h*d+A*o,m=m*d+M*o}else{l=l*d+u*o,c=c*d+g*o,h=h*d+A*o,m=m*d+M*o;let S=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=S,c*=S,h*=S,m*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],m=r[a],u=r[a+1],g=r[a+2],A=r[a+3];return e[t]=o*A+h*m+l*g-c*u,e[t+1]=l*A+h*u+c*m-o*g,e[t+2]=c*A+h*g+o*u-l*m,e[t+3]=h*A-o*m-l*u-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),m=o(r/2),u=l(n/2),g=l(s/2),A=l(r/2);switch(a){case"XYZ":this._x=u*h*m+c*g*A,this._y=c*g*m-u*h*A,this._z=c*h*A+u*g*m,this._w=c*h*m-u*g*A;break;case"YXZ":this._x=u*h*m+c*g*A,this._y=c*g*m-u*h*A,this._z=c*h*A-u*g*m,this._w=c*h*m+u*g*A;break;case"ZXY":this._x=u*h*m-c*g*A,this._y=c*g*m+u*h*A,this._z=c*h*A+u*g*m,this._w=c*h*m-u*g*A;break;case"ZYX":this._x=u*h*m-c*g*A,this._y=c*g*m+u*h*A,this._z=c*h*A-u*g*m,this._w=c*h*m+u*g*A;break;case"YZX":this._x=u*h*m+c*g*A,this._y=c*g*m+u*h*A,this._z=c*h*A-u*g*m,this._w=c*h*m-u*g*A;break;case"XZY":this._x=u*h*m-c*g*A,this._y=c*g*m-u*h*A,this._z=c*h*A+u*g*m,this._w=c*h*m+u*g*A;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],m=t[10],u=n+o+m;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>m){let g=2*Math.sqrt(1+n-o-m);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>m){let g=2*Math.sqrt(1+o-n-m);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+m-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},el=class el{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ol.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ol.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*c+a*m-o*h,this.y=n+l*h+o*c-r*m,this.z=s+l*m+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qa.copy(this).projectOnVector(e),this.sub(Qa)}reflect(e){return this.sub(Qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};el.prototype.isVector3=!0;var U=el,Qa=new U,Ol=new Mn,tl=class tl{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],m=n[7],u=n[2],g=n[5],A=n[8],M=s[0],p=s[3],d=s[6],S=s[1],T=s[4],E=s[7],b=s[2],y=s[5],f=s[8];return r[0]=a*M+o*S+l*b,r[3]=a*p+o*T+l*y,r[6]=a*d+o*E+l*f,r[1]=c*M+h*S+m*b,r[4]=c*p+h*T+m*y,r[7]=c*d+h*E+m*f,r[2]=u*M+g*S+A*b,r[5]=u*p+g*T+A*y,r[8]=u*d+g*E+A*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],m=h*a-o*c,u=o*l-h*r,g=c*r-a*l,A=t*m+n*u+s*g;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/A;return e[0]=m*M,e[1]=(s*c-h*n)*M,e[2]=(o*n-s*a)*M,e[3]=u*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=g*M,e[7]=(n*l-c*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wa.makeScale(e,t)),this}rotate(e){return gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wa.makeRotation(-e)),this}translate(e,t){return gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};tl.prototype.isMatrix3=!0;var Ie=tl,Wa=new Ie,zl=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hl=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yh(){let i={enabled:!0,workingColorSpace:hi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Je&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Je&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fn?os:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hi]:{primaries:e,whitePoint:n,transfer:os,toXYZ:zl,fromXYZ:Hl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:Je,toXYZ:zl,fromXYZ:Hl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}var We=Yh();function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Li(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mi,wr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Mi===void 0&&(Mi=ls("canvas")),Mi.width=e.width,Mi.height=e.height;let s=Mi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Mi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=ls("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bn(t[n]/255)*255):t[n]=Bn(t[n]);return{data:t,width:e.width,height:e.height}}else return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jh=0,zi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=Rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xa(s[a].image)):r.push(Xa(s[a]))}else r=Xa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xa(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?wr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}var qh=0,Ya=new U,Ct=class i extends yn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mn,s=mn,r=St,a=gi,o=un,l=Ft,c=i.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=Rs(),this.name="",this.source=new zi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ya).x}get height(){return this.source.getSize(Ya).y}get depth(){return this.source.getSize(Ya).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Re(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Re(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fi:e.x=e.x-Math.floor(e.x);break;case mn:e.x=e.x<0?0:1;break;case xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fi:e.y=e.y-Math.floor(e.y);break;case mn:e.y=e.y<0?0:1;break;case xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=Lo;Ct.DEFAULT_ANISOTROPY=1;var nl=class nl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ke(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],m=l[8],u=l[1],g=l[5],A=l[9],M=l[2],p=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(m-M)<.01&&Math.abs(A-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(m+M)<.1&&Math.abs(A+p)<.1&&Math.abs(c+g+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,E=(g+1)/2,b=(d+1)/2,y=(h+u)/4,f=(m+M)/4,w=(A+p)/4;return T>E&&T>b?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=y/n,r=f/n):E>b?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=y/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=f/r,s=w/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-A)*(p-A)+(m-M)*(m-M)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(p-A)/S,this.y=(m-M)/S,this.z=(u-h)/S,this.w=Math.acos((c+g+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this.w=ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this.w=ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nl.prototype.isVector4=!0;var $e=nl,Sr=class extends yn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ct({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zi(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lt=class extends Sr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cs=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=lt,this.minFilter=lt,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Er=class extends Ct{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=lt,this.minFilter=lt,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Qr=class Qr{constructor(e,t,n,s,r,a,o,l,c,h,m,u,g,A,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,m,u,g,A,M,p)}set(e,t,n,s,r,a,o,l,c,h,m,u,g,A,M,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=m,d[14]=u,d[3]=g,d[7]=A,d[11]=M,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qr().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/wi.setFromMatrixColumn(e,0).length(),r=1/wi.setFromMatrixColumn(e,1).length(),a=1/wi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let u=a*h,g=a*m,A=o*h,M=o*m;t[0]=l*h,t[4]=-l*m,t[8]=c,t[1]=g+A*c,t[5]=u-M*c,t[9]=-o*l,t[2]=M-u*c,t[6]=A+g*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,g=l*m,A=c*h,M=c*m;t[0]=u+M*o,t[4]=A*o-g,t[8]=a*c,t[1]=a*m,t[5]=a*h,t[9]=-o,t[2]=g*o-A,t[6]=M+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,g=l*m,A=c*h,M=c*m;t[0]=u-M*o,t[4]=-a*m,t[8]=A+g*o,t[1]=g+A*o,t[5]=a*h,t[9]=M-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,g=a*m,A=o*h,M=o*m;t[0]=l*h,t[4]=A*c-g,t[8]=u*c+M,t[1]=l*m,t[5]=M*c+u,t[9]=g*c-A,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,g=a*c,A=o*l,M=o*c;t[0]=l*h,t[4]=M-u*m,t[8]=A*m+g,t[1]=m,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=g*m+A,t[10]=u-M*m}else if(e.order==="XZY"){let u=a*l,g=a*c,A=o*l,M=o*c;t[0]=l*h,t[4]=-m,t[8]=c*h,t[1]=u*m+M,t[5]=a*h,t[9]=g*m-A,t[2]=A*m-g,t[6]=o*h,t[10]=M*m+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zh,e,jh)}lookAt(e,t,n){let s=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),Hn.crossVectors(n,Ot),Hn.lengthSq()===0&&(Math.abs(n.z)===1?Ot.x+=1e-4:Ot.z+=1e-4,Ot.normalize(),Hn.crossVectors(n,Ot)),Hn.normalize(),zs.crossVectors(Ot,Hn),s[0]=Hn.x,s[4]=zs.x,s[8]=Ot.x,s[1]=Hn.y,s[5]=zs.y,s[9]=Ot.y,s[2]=Hn.z,s[6]=zs.z,s[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],m=n[5],u=n[9],g=n[13],A=n[2],M=n[6],p=n[10],d=n[14],S=n[3],T=n[7],E=n[11],b=n[15],y=s[0],f=s[4],w=s[8],I=s[12],P=s[1],L=s[5],O=s[9],R=s[13],z=s[2],V=s[6],q=s[10],k=s[14],j=s[3],Q=s[7],K=s[11],ge=s[15];return r[0]=a*y+o*P+l*z+c*j,r[4]=a*f+o*L+l*V+c*Q,r[8]=a*w+o*O+l*q+c*K,r[12]=a*I+o*R+l*k+c*ge,r[1]=h*y+m*P+u*z+g*j,r[5]=h*f+m*L+u*V+g*Q,r[9]=h*w+m*O+u*q+g*K,r[13]=h*I+m*R+u*k+g*ge,r[2]=A*y+M*P+p*z+d*j,r[6]=A*f+M*L+p*V+d*Q,r[10]=A*w+M*O+p*q+d*K,r[14]=A*I+M*R+p*k+d*ge,r[3]=S*y+T*P+E*z+b*j,r[7]=S*f+T*L+E*V+b*Q,r[11]=S*w+T*O+E*q+b*K,r[15]=S*I+T*R+E*k+b*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],m=e[6],u=e[10],g=e[14],A=e[3],M=e[7],p=e[11],d=e[15],S=l*g-c*u,T=o*g-c*m,E=o*u-l*m,b=a*g-c*h,y=a*u-l*h,f=a*m-o*h;return t*(M*S-p*T+d*E)-n*(A*S-p*b+d*y)+s*(A*T-M*b+d*f)-r*(A*E-M*y+p*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],m=e[9],u=e[10],g=e[11],A=e[12],M=e[13],p=e[14],d=e[15],S=t*o-n*a,T=t*l-s*a,E=t*c-r*a,b=n*l-s*o,y=n*c-r*o,f=s*c-r*l,w=h*M-m*A,I=h*p-u*A,P=h*d-g*A,L=m*p-u*M,O=m*d-g*M,R=u*d-g*p,z=S*R-T*O+E*L+b*P-y*I+f*w;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/z;return e[0]=(o*R-l*O+c*L)*V,e[1]=(s*O-n*R-r*L)*V,e[2]=(M*f-p*y+d*b)*V,e[3]=(u*y-m*f-g*b)*V,e[4]=(l*P-a*R-c*I)*V,e[5]=(t*R-s*P+r*I)*V,e[6]=(p*E-A*f-d*T)*V,e[7]=(h*f-u*E+g*T)*V,e[8]=(a*O-o*P+c*w)*V,e[9]=(n*P-t*O-r*w)*V,e[10]=(A*y-M*E+d*S)*V,e[11]=(m*E-h*y-g*S)*V,e[12]=(o*I-a*L-l*w)*V,e[13]=(t*L-n*I+s*w)*V,e[14]=(M*T-A*b-p*S)*V,e[15]=(h*b-m*T+u*S)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,m=o+o,u=r*c,g=r*h,A=r*m,M=a*h,p=a*m,d=o*m,S=l*c,T=l*h,E=l*m,b=n.x,y=n.y,f=n.z;return s[0]=(1-(M+d))*b,s[1]=(g+E)*b,s[2]=(A-T)*b,s[3]=0,s[4]=(g-E)*y,s[5]=(1-(u+d))*y,s[6]=(p+S)*y,s[7]=0,s[8]=(A+T)*f,s[9]=(p-S)*f,s[10]=(1-(u+M))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=wi.set(s[0],s[1],s[2]).length(),o=wi.set(s[4],s[5],s[6]).length(),l=wi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),rn.copy(this);let c=1/a,h=1/o,m=1/l;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=m,rn.elements[9]*=m,rn.elements[10]*=m,t.setFromRotationMatrix(rn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=jt,l=!1){let c=this.elements,h=2*r/(t-e),m=2*r/(n-s),u=(t+e)/(t-e),g=(n+s)/(n-s),A,M;if(l)A=r/(a-r),M=a*r/(a-r);else if(o===jt)A=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Ui)A=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=A,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=jt,l=!1){let c=this.elements,h=2/(t-e),m=2/(n-s),u=-(t+e)/(t-e),g=-(n+s)/(n-s),A,M;if(l)A=1/(a-r),M=a/(a-r);else if(o===jt)A=-2/(a-r),M=-(a+r)/(a-r);else if(o===Ui)A=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=A,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Qr.prototype.isMatrix4=!0;var at=Qr,wi=new U,rn=new at,Zh=new U(0,0,0),jh=new U(1,1,1),Hn=new U,zs=new U,Ot=new U,Gl=new at,kl=new Mn,In=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],m=s[2],u=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ke(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kl.setFromEuler(this),this.setFromQuaternion(kl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var hs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Kh=0,Vl=new U,Si=new Mn,Tn=new at,Hs=new U,ns=new U,$h=new U,eu=new Mn,Ql=new U(1,0,0),Wl=new U(0,1,0),Xl=new U(0,0,1),Yl={type:"added"},tu={type:"removed"},Ei={type:"childadded",child:null},Ja={type:"childremoved",child:null},qa=!0,Za=!0,Gt=class i extends yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new In,n=new Mn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new Ie}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=qa,this.matrixWorldAutoUpdate=Za,this.matrixWorldNeedsUpdate=!1,this.layers=new hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Si.setFromAxisAngle(e,t),this.quaternion.multiply(Si),this}rotateOnWorldAxis(e,t){return Si.setFromAxisAngle(e,t),this.quaternion.premultiply(Si),this}rotateX(e){return this.rotateOnAxis(Ql,e)}rotateY(e){return this.rotateOnAxis(Wl,e)}rotateZ(e){return this.rotateOnAxis(Xl,e)}translateOnAxis(e,t){return Vl.copy(e).applyQuaternion(this.quaternion),this.position.add(Vl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ql,e)}translateY(e){return this.translateOnAxis(Wl,e)}translateZ(e){return this.translateOnAxis(Xl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hs.copy(e):Hs.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(ns,Hs,this.up):Tn.lookAt(Hs,ns,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),Si.setFromRotationMatrix(Tn),this.quaternion.premultiply(Si.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yl),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tu),Ja.child=e,this.dispatchEvent(Ja),Ja.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yl),Ei.child=e,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,e,$h),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ns,eu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),m=a(e.shapes),u=a(e.skeletons),g=a(e.animations),A=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),A.length>0&&(n.nodes=A)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Za}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Za=e}};Gt.DEFAULT_UP=new U(0,1,0);var An=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},nu={type:"move"},Hi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let p=t.getJointPose(M,n),d=this._getHandJoint(c,M);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=h.position.distanceTo(m.position),g=.02,A=.005;c.inputState.pinching&&u>g+A?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=g-A&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},an={h:0,s:0,l:0},ri={h:0,s:0,l:0};function ja(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=We.workingColorSpace){return this.r=e,this.g=t,this.b=n,We.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=We.workingColorSpace){if(e=Qh(e,1),t=ke(t,0,1),n=ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ja(a,r,e+1/3),this.g=ja(a,r,e),this.b=ja(a,r,e-1/3)}return We.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&Re("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Re("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Re("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let n=Xc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Re("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return We.workingToColorSpace(Tt.copy(this),e),Math.round(ke(Tt.r*255,0,255))*65536+Math.round(ke(Tt.g*255,0,255))*256+Math.round(ke(Tt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.workingToColorSpace(Tt.copy(this),t);let n=Tt.r,s=Tt.g,r=Tt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=We.workingColorSpace){return We.workingToColorSpace(Tt.copy(this),t),e.r=Tt.r,e.g=Tt.g,e.b=Tt.b,e}getStyle(e=Ht){We.workingToColorSpace(Tt.copy(this),e);let t=Tt.r,n=Tt.g,s=Tt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(an),this.setHSL(an.h+e,an.s+t,an.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(an),e.getHSL(ri),an.s===0&&(an.h=ri.h),ri.s===0&&(ri.h=an.h);let n=Va(an.h,ri.h,t),s=Va(an.s,ri.s,t),r=Va(an.l,ri.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tt=new Fe;Fe.NAMES=Xc;var ui=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},on=new U,Cn=new U,Ka=new U,Pn=new U,_i=new U,bi=new U,Jl=new U,$a=new U,eo=new U,to=new U,no=new $e,io=new $e,so=new $e,us=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),on.subVectors(e,t),s.cross(on);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){on.subVectors(s,t),Cn.subVectors(n,t),Ka.subVectors(e,t);let a=on.dot(on),o=on.dot(Cn),l=on.dot(Ka),c=Cn.dot(Cn),h=Cn.dot(Ka),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let u=1/m,g=(c*l-o*h)*u,A=(a*h-o*l)*u;return r.set(1-g-A,A,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pn.x),l.addScaledVector(a,Pn.y),l.addScaledVector(o,Pn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return no.setScalar(0),io.setScalar(0),so.setScalar(0),no.fromBufferAttribute(e,t),io.fromBufferAttribute(e,n),so.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(no,r.x),a.addScaledVector(io,r.y),a.addScaledVector(so,r.z),a}static isFrontFacing(e,t,n,s){return on.subVectors(n,t),Cn.subVectors(e,t),on.cross(Cn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return on.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),on.cross(Cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;_i.subVectors(s,n),bi.subVectors(r,n),$a.subVectors(e,n);let l=_i.dot($a),c=bi.dot($a);if(l<=0&&c<=0)return t.copy(n);eo.subVectors(e,s);let h=_i.dot(eo),m=bi.dot(eo);if(h>=0&&m<=h)return t.copy(s);let u=l*m-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(_i,a);to.subVectors(e,r);let g=_i.dot(to),A=bi.dot(to);if(A>=0&&g<=A)return t.copy(r);let M=g*c-l*A;if(M<=0&&c>=0&&A<=0)return o=c/(c-A),t.copy(n).addScaledVector(bi,o);let p=h*A-g*m;if(p<=0&&m-h>=0&&g-A>=0)return Jl.subVectors(r,s),o=(m-h)/(m-h+(g-A)),t.copy(s).addScaledVector(Jl,o);let d=1/(p+M+u);return a=M*d,o=u*d,t.copy(n).addScaledVector(_i,a).addScaledVector(bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(e.matrixWorld),this.union(Gs)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(is),ks.subVectors(this.max,is),Ti.subVectors(e.a,is),Ci.subVectors(e.b,is),Pi.subVectors(e.c,is),!ro(iu,Ti,Ci,Pi,ks)))return!1;Gn.subVectors(Ci,Ti),kn.subVectors(Pi,Ci),ai.subVectors(Ti,Pi);let t=[0,-Gn.z,Gn.y,0,-kn.z,kn.y,0,-ai.z,ai.y,Gn.z,0,-Gn.x,kn.z,0,-kn.x,ai.z,0,-ai.x,-Gn.y,Gn.x,0,-kn.y,kn.x,0,-ai.y,ai.x,0];return ro(t,Ti,Ci,Pi,ks)?(Vs.crossVectors(Gn,kn),t=[Vs.x,Vs.y,Vs.z],ro(t,Ti,Ci,Pi,ks)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Dn=[new U,new U,new U,new U,new U,new U,new U,new U],ln=new U,Gs=new Qn,Ti=new U,Ci=new U,Pi=new U,Gn=new U,kn=new U,ai=new U,is=new U,ks=new U,Vs=new U,oi=new U,iu=[1,0,0,0,1,0,0,0,1];function ro(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){oi.fromArray(i,r);let o=s.x*Math.abs(oi.x)+s.y*Math.abs(oi.y)+s.z*Math.abs(oi.z),l=e.dot(oi),c=t.dot(oi),h=n.dot(oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var pt=new U,Qs=new Be,su=0,vn=class extends yn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:su++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gc,this.updateRanges=[],this.gpuType=en,this.version=0,this._normalizationScale=e!==void 0?Jo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qs.fromBufferAttribute(this,t),Qs.applyMatrix3(e),this.setXY(t,Qs.x,Qs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xh(e,this.array)}};var fs=class extends vn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ds=class extends vn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends vn{constructor(e,t,n){super(new Float32Array(e),t,n)}},ru=new Qn,ss=new U,ao=new U,Gi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ru.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ss.subVectors(e,this.center);let t=ss.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ss,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ss.copy(e.center).add(ao)),this.expandByPoint(ss.copy(e.center).sub(ao))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},au=0,Zt=new at,oo=new Gt,Di=new U,zt=new Qn,rs=new Qn,dn=new U,Ws=new U,Xs=new U,Kt=class i extends yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gh(e)?ds:fs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ie().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,n){return Zt.makeTranslation(e,t,n),this.applyMatrix4(Zt),this}scale(e,t,n){return Zt.makeScale(e,t,n),this.applyMatrix4(Zt),this}lookAt(e){return oo.lookAt(e),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];zt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ws.addVectors(this.boundingBox.min,zt.min),Xs.addVectors(this.boundingBox.max,zt.max),this.boundingBox.expandByPoint(Ws),this.boundingBox.expandByPoint(Xs)):(this.boundingBox.expandByPoint(zt.min),this.boundingBox.expandByPoint(zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(zt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];rs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ws.addVectors(zt.min,rs.min),Xs.addVectors(zt.max,rs.max),zt.expandByPoint(Ws),zt.expandByPoint(Xs)):(zt.expandByPoint(rs.min),zt.expandByPoint(rs.max))}zt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)dn.fromBufferAttribute(o,c),l&&(Di.fromBufferAttribute(e,c),dn.add(Di)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new U,l[I]=new U;let h=new U,m=new U,u=new U,g=new Be,A=new Be,M=new Be,p=new U,d=new U;function S(I,P,L){c[I]=c[P]=c[L]=1,h.fromBufferAttribute(n,I),m.fromBufferAttribute(n,P),u.fromBufferAttribute(n,L),g.fromBufferAttribute(r,I),A.fromBufferAttribute(r,P),M.fromBufferAttribute(r,L),m.sub(h),u.sub(h),A.sub(g),M.sub(g);let O=1/(A.x*M.y-M.x*A.y);isFinite(O)&&(p.copy(m).multiplyScalar(M.y).addScaledVector(u,-A.y).multiplyScalar(O),d.copy(u).multiplyScalar(A.x).addScaledVector(m,-M.x).multiplyScalar(O),o[I].add(p),o[P].add(p),o[L].add(p),l[I].add(d),l[P].add(d),l[L].add(d))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let I=0,P=T.length;I<P;++I){let L=T[I],O=L.start,R=L.count;for(let z=O,V=Math.min(e.count,O+R);z<V;z+=3)S(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let E=new U,b=new U,y=new U,f=new U;function w(I){y.fromBufferAttribute(s,I),f.copy(y);let P=o[I];E.copy(P),E.sub(y.multiplyScalar(y.dot(P))).normalize(),E.lengthSq()===0&&(Math.abs(f.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(f,E).normalize()),b.crossVectors(f,P);let O=b.dot(l[I])<0?-1:1;a.setXYZW(I,E.x,E.y,E.z,O)}for(let I=0,P=n.count;I<P;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,m=new U;if(e)for(let u=0,g=e.count;u<g;u+=3){let A=e.getX(u+0),M=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,A),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,p),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,A),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(A,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,g=t.count;u<g;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,m=o.normalized,u=new c.constructor(l.length*h),g=0,A=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?g=l[M]*o.data.stride+o.offset:g=l[M]*h;for(let d=0;d<h;d++)u[A++]=c[g++]}return new vn(u,h,m)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){let u=c[h],g=e(u,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,u=c.length;m<u;m++){let g=c[m];h.push(g.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],m=r[c];for(let u=0,g=m.length;u<g;u++)h.push(m[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var lo=new U,ou=new U,lu=new Ie,cn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=lo.subVectors(n,t).cross(ou.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(lo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lu.getNormalMatrix(e),s=this.coplanarPoint(lo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},cu=0,Wn=class extends yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=Xi,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eo,this.blendDst=_o,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Ni,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Re(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Re(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new cn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Rn=new U,co=new U,Ys=new U,Js=new U,_r=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Rn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rn.copy(this.origin).addScaledVector(this.direction,t),Rn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){co.copy(e).add(t).multiplyScalar(.5),Ys.copy(t).sub(e).normalize(),Js.copy(this.origin).sub(co);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ys),o=Js.dot(this.direction),l=-Js.dot(Ys),c=Js.lengthSq(),h=Math.abs(1-a*a),m,u,g,A;if(h>0)if(m=a*l-o,u=a*o-l,A=r*h,m>=0)if(u>=-A)if(u<=A){let M=1/h;m*=M,u*=M,g=m*(m+a*u+2*o)+u*(a*m+u+2*l)+c}else u=r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*l)+c;else u=-r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*l)+c;else u<=-A?(m=Math.max(0,-(-a*r+o)),u=m>0?-r:Math.min(Math.max(-r,-l),r),g=-m*m+u*(u+2*l)+c):u<=A?(m=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(m=Math.max(0,-(a*r+o)),u=m>0?r:Math.min(Math.max(-r,-l),r),g=-m*m+u*(u+2*l)+c);else u=a>0?-r:r,m=Math.max(0,-(a*u+o)),g=-m*m+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(co).addScaledVector(Ys,u),g}intersectSphere(e,t){if(e.radius<0)return null;Rn.subVectors(e.center,this.origin);let n=Rn.dot(this.direction),s=Rn.dot(Rn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-u.z)*m,l=(e.max.z-u.z)*m):(o=(e.max.z-u.z)*m,l=(e.min.z-u.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Rn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=e.x-a.x,u=e.y-a.y,g=e.z-a.z,A=t.x-a.x,M=t.y-a.y,p=t.z-a.z,d=n.x-a.x,S=n.y-a.y,T=n.z-a.z,E=Math.abs(l),b=Math.abs(c),y=Math.abs(h),f,w,I,P,L,O,R,z,V,q,k,j;if(E>=b&&E>=y?(I=l,O=m,V=A,j=d,l>=0?(f=c,w=h,P=u,L=g,R=M,z=p,q=S,k=T):(f=h,w=c,P=g,L=u,R=p,z=M,q=T,k=S)):b>=y?(I=c,O=u,V=M,j=S,c>=0?(f=h,w=l,P=g,L=m,R=p,z=A,q=T,k=d):(f=l,w=h,P=m,L=g,R=A,z=p,q=d,k=T)):(I=h,O=g,V=p,j=T,h>=0?(f=l,w=c,P=m,L=u,R=A,z=M,q=d,k=S):(f=c,w=l,P=u,L=m,R=M,z=A,q=S,k=d)),I===0)return null;let Q=f/I,K=w/I,ge=1/I,Ae=P-Q*O,Ge=L-K*O,J=R-Q*V,de=z-K*V,xe=q-Q*j,_e=k-K*j,pe=xe*de-_e*J,Ne=Ae*_e-Ge*xe,ft=J*Ge-de*Ae;if(s){if(pe<0||Ne<0||ft<0)return null}else if((pe<0||Ne<0||ft<0)&&(pe>0||Ne>0||ft>0))return null;let be=pe+Ne+ft;if(be===0)return null;let qe=ge*(pe*O+Ne*V+ft*j);return(be>0?qe<0:qe>0)?null:this.at(qe/be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ki=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ql=new at,li=new _r,qs=new Gi,Zl=new U,Zs=new U,js=new U,Ks=new U,jl=new U,Kl=new U,$l=new U,$s=new Be,er=new Be,tr=new Be,ho=new $e,nr=new $e,ec=new U,ir=new U,ct=class extends Gt{constructor(e=new Kt,t=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){nr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let m=l[c];m!==0&&(ho.fromBufferAttribute(a[c],t),o?nr.addScaledVector(ho,m):nr.addScaledVector(ho.sub(n),m))}n.add(nr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qs.copy(n.boundingSphere),qs.applyMatrix4(r),li.copy(e.ray).recast(e.near),!(qs.containsPoint(li.origin)===!1&&(li.intersectSphere(qs,Zl)===null||li.origin.distanceToSquared(Zl)>(e.far-e.near)**2))&&(ql.copy(r).invert(),li.copy(e.ray).applyMatrix4(ql),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let A=0,M=u.length;A<M;A++){let p=u[A],d=a[p.materialIndex],S=Math.max(p.start,g.start),T=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let E=S,b=T;E<b;E+=3){let y=o.getX(E),f=o.getX(E+1),w=o.getX(E+2);s=sr(this,d,e,n,c,h,m,y,f,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let A=Math.max(0,g.start),M=Math.min(o.count,g.start+g.count);for(let p=A,d=M;p<d;p+=3){let S=o.getX(p),T=o.getX(p+1),E=o.getX(p+2);s=sr(this,a,e,n,c,h,m,S,T,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let A=0,M=u.length;A<M;A++){let p=u[A],d=a[p.materialIndex],S=Math.max(p.start,g.start),T=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let E=S,b=T;E<b;E+=3){let y=E,f=E+1,w=E+2;s=sr(this,d,e,n,c,h,m,y,f,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let A=Math.max(0,g.start),M=Math.min(l.count,g.start+g.count);for(let p=A,d=M;p<d;p+=3){let S=p,T=p+1,E=p+2;s=sr(this,a,e,n,c,h,m,S,T,E),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function hu(i,e,t,n,s,r,a,o){let l;if(e.side===yt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===wn,o),l===null)return null;ir.copy(o),ir.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ir);return c<t.near||c>t.far?null:{distance:c,point:ir.clone(),object:i}}function sr(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Zs),i.getVertexAttribute("position",l,js),i.getVertexAttribute("position",c,Ks);let h=hu(i,e,t,n,Zs,js,Ks,ec);if(h){let m=new U;us.getBarycoord(ec,Zs,js,Ks,m),s&&(i.getVertexAttribute("uv",o,$s),i.getVertexAttribute("uv",l,er),i.getVertexAttribute("uv",c,tr),h.uv=new Be().addScaledVector($s,m.x).addScaledVector(er,m.y).addScaledVector(tr,m.z)),r&&(i.getVertexAttribute("uv1",o,$s),i.getVertexAttribute("uv1",l,er),i.getVertexAttribute("uv1",c,tr),h.uv1=new Be().addScaledVector($s,m.x).addScaledVector(er,m.y).addScaledVector(tr,m.z)),a&&(i.getVertexAttribute("normal",o,jl),i.getVertexAttribute("normal",l,Kl),i.getVertexAttribute("normal",c,$l),h.normal=new U().addScaledVector(jl,m.x).addScaledVector(Kl,m.y).addScaledVector($l,m.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};us.getNormal(Zs,js,Ks,u.normal),h.face=u,h.barycoord=m}return h}var br=class extends Ct{constructor(e=null,t=1,n=1,s,r,a,o,l,c=lt,h=lt,m,u){super(null,a,o,l,c,h,s,r,m,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ci=new Gi,uu=new Be(.5,.5),rr=new U,Xn=class{constructor(e=new cn,t=new cn,n=new cn,s=new cn,r=new cn,a=new cn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jt,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],m=r[5],u=r[6],g=r[7],A=r[8],M=r[9],p=r[10],d=r[11],S=r[12],T=r[13],E=r[14],b=r[15];if(s[0].setComponents(c-a,g-h,d-A,b-S).normalize(),s[1].setComponents(c+a,g+h,d+A,b+S).normalize(),s[2].setComponents(c+o,g+m,d+M,b+T).normalize(),s[3].setComponents(c-o,g-m,d-M,b-T).normalize(),n)s[4].setComponents(l,u,p,E).normalize(),s[5].setComponents(c-l,g-u,d-p,b-E).normalize();else if(s[4].setComponents(c-l,g-u,d-p,b-E).normalize(),t===jt)s[5].setComponents(c+l,g+u,d+p,b+E).normalize();else if(t===Ui)s[5].setComponents(l,u,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){ci.center.set(0,0,0);let t=uu.distanceTo(e.center);return ci.radius=.7071067811865476+t,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(rr.x=s.normal.x>0?e.max.x:e.min.x,rr.y=s.normal.y>0?e.max.y:e.min.y,rr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tc=new at,Tr=class i{constructor(){this.coordinateSystem=jt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];tc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xn),n[s].setFromProjectionMatrix(tc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Xn),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ps=class extends Ct{constructor(e=[],t=Nn,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ln=class extends Ct{constructor(e,t,n=hn,s,r,a,o=lt,l=lt,c,h=xn,m=1){if(h!==xn&&h!==Sn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:m};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ms=class extends Ln{constructor(e,t=hn,n=Nn,s,r,a=lt,o=lt,l,c=xn){let h={width:e,height:e,depth:1},m=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},gs=class extends Ct{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yn=class i extends Kt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],m=[],u=0,g=0;A("z","y","x",-1,-1,n,t,e,a,r,0),A("z","y","x",1,-1,n,t,-e,a,r,1),A("x","z","y",1,1,e,n,t,s,a,2),A("x","z","y",1,-1,e,n,-t,s,a,3),A("x","y","z",1,-1,e,t,n,s,r,4),A("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(m,2));function A(M,p,d,S,T,E,b,y,f,w,I){let P=E/f,L=b/w,O=E/2,R=b/2,z=y/2,V=f+1,q=w+1,k=0,j=0,Q=new U;for(let K=0;K<q;K++){let ge=K*L-R;for(let Ae=0;Ae<V;Ae++){let Ge=Ae*P-O;Q[M]=Ge*S,Q[p]=ge*T,Q[d]=z,c.push(Q.x,Q.y,Q.z),Q[M]=0,Q[p]=0,Q[d]=y>0?1:-1,h.push(Q.x,Q.y,Q.z),m.push(Ae/f),m.push(1-K/w),k+=1}}for(let K=0;K<w;K++)for(let ge=0;ge<f;ge++){let Ae=u+ge+V*K,Ge=u+ge+V*(K+1),J=u+(ge+1)+V*(K+1),de=u+(ge+1)+V*K;l.push(Ae,Ge,de),l.push(Ge,J,de),j+=6}o.addGroup(g,j,I),g+=j,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Jn=class i extends Kt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],u=[],g=[],A=0,M=[],p=n/2,d=0;S(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ot(m,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(g,2));function S(){let E=new U,b=new U,y=0,f=(t-e)/n;for(let w=0;w<=r;w++){let I=[],P=w/r,L=P*(t-e)+e;for(let O=0;O<=s;O++){let R=O/s,z=R*l+o,V=Math.sin(z),q=Math.cos(z);b.x=L*V,b.y=-P*n+p,b.z=L*q,m.push(b.x,b.y,b.z),E.set(V,f,q).normalize(),u.push(E.x,E.y,E.z),g.push(R,1-P),I.push(A++)}M.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let P=M[I][w],L=M[I+1][w],O=M[I+1][w+1],R=M[I][w+1];(e>0||I!==0)&&(h.push(P,L,R),y+=3),(t>0||I!==r-1)&&(h.push(L,O,R),y+=3)}c.addGroup(d,y,0),d+=y}function T(E){let b=A,y=new Be,f=new U,w=0,I=E===!0?e:t,P=E===!0?1:-1;for(let O=1;O<=s;O++)m.push(0,p*P,0),u.push(0,P,0),g.push(.5,.5),A++;let L=A;for(let O=0;O<=s;O++){let z=O/s*l+o,V=Math.cos(z),q=Math.sin(z);f.x=I*q,f.y=p*P,f.z=I*V,m.push(f.x,f.y,f.z),u.push(0,P,0),y.x=V*.5+.5,y.y=q*.5*P+.5,g.push(y.x,y.y),A++}for(let O=0;O<s;O++){let R=b+O,z=L+O;E===!0?h.push(z,z+1,R):h.push(z+1,z,R),w+=3}c.addGroup(d,w,E===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var As=class i extends Kt{constructor(e=[new Be(0,-.5),new Be(.5,0),new Be(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ke(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,m=new U,u=new Be,g=new U,A=new U,M=new U,p=0,d=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:p=e[S+1].x-e[S].x,d=e[S+1].y-e[S].y,g.x=d*1,g.y=-p,g.z=d*0,M.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:p=e[S+1].x-e[S].x,d=e[S+1].y-e[S].y,g.x=d*1,g.y=-p,g.z=d*0,A.copy(g),g.x+=M.x,g.y+=M.y,g.z+=M.z,g.normalize(),l.push(g.x,g.y,g.z),M.copy(A)}for(let S=0;S<=t;S++){let T=n+S*h*s,E=Math.sin(T),b=Math.cos(T);for(let y=0;y<=e.length-1;y++){m.x=e[y].x*E,m.y=e[y].y,m.z=e[y].x*b,a.push(m.x,m.y,m.z),u.x=S/t,u.y=y/(e.length-1),o.push(u.x,u.y);let f=l[3*y+0]*E,w=l[3*y+1],I=l[3*y+0]*b;c.push(f,w,I)}}for(let S=0;S<t;S++)for(let T=0;T<e.length-1;T++){let E=T+S*e.length,b=E,y=E+e.length,f=E+e.length+1,w=E+1;r.push(b,y,w),r.push(f,w,y)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var qn=class i extends Kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,m=e/o,u=t/l,g=[],A=[],M=[],p=[];for(let d=0;d<h;d++){let S=d*u-a;for(let T=0;T<c;T++){let E=T*m-r;A.push(E,-S,0),M.push(0,0,1),p.push(T/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<o;S++){let T=S+c*d,E=S+c*(d+1),b=S+1+c*(d+1),y=S+1+c*d;g.push(T,E,y),g.push(E,b,y)}this.setIndex(g),this.setAttribute("position",new ot(A,3)),this.setAttribute("normal",new ot(M,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var vs=class i extends Kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],m=new U,u=new U,g=[],A=[],M=[],p=[];for(let d=0;d<=n;d++){let S=[],T=d/n,E=a+T*o,b=e*Math.cos(E),y=Math.sqrt(e*e-b*b),f=0;d===0&&a===0?f=.5/t:d===n&&l===Math.PI&&(f=-.5/t);for(let w=0;w<=t;w++){let I=w/t,P=s+I*r;m.x=-y*Math.cos(P),m.y=b,m.z=y*Math.sin(P),A.push(m.x,m.y,m.z),u.copy(m).normalize(),M.push(u.x,u.y,u.z),p.push(I+f,1-T),S.push(c++)}h.push(S)}for(let d=0;d<n;d++)for(let S=0;S<t;S++){let T=h[d][S+1],E=h[d][S],b=h[d+1][S],y=h[d+1][S+1];(d!==0||a>0)&&g.push(T,E,y),(d!==n-1||l<Math.PI)&&g.push(E,b,y)}this.setIndex(g),this.setAttribute("position",new ot(A,3)),this.setAttribute("normal",new ot(M,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fi=class i extends Kt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],m=[],u=new U,g=new U,A=new U;for(let M=0;M<=n;M++){let p=a+M/n*o;for(let d=0;d<=s;d++){let S=d/s*r;g.x=(e+t*Math.cos(p))*Math.cos(S),g.y=(e+t*Math.cos(p))*Math.sin(S),g.z=t*Math.sin(p),c.push(g.x,g.y,g.z),u.x=e*Math.cos(S),u.y=e*Math.sin(S),A.subVectors(g,u).normalize(),h.push(A.x,A.y,A.z),m.push(d/s),m.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=s;p++){let d=(s+1)*M+p-1,S=(s+1)*(M-1)+p-1,T=(s+1)*(M-1)+p,E=(s+1)*M+p;l.push(d,S,E),l.push(S,T,E)}this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function vi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(nc(s))s.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(nc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Pt(i){let e={};for(let t=0;t<i.length;t++){let n=vi(i[t]);for(let s in n)e[s]=n[s]}return e}function nc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function fu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qo(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}var Yc={clone:vi,merge:Pt},du=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=du,this.fragmentShader=pu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vi(e.uniforms),this.uniformsGroups=fu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new at().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Cr=class extends Nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xs=class extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Pr=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ic,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dr=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ri(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ar(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rr=class extends Zn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:po,endingEnd:po}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mo:r=e,o=2*t-n;break;case go:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mo:a=e,l=2*n-t;break;case go:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,g=this._weightNext,A=(n-t)/(s-t),M=A*A,p=M*A,d=-u*p+2*u*M-u*A,S=(1+u)*p+(-1.5-2*u)*M+(-.5+u)*A+1,T=(-1-g)*p+(1.5+g)*M+.5*A,E=g*p-g*M;for(let b=0;b!==o;++b)r[b]=d*a[h+b]+S*a[c+b]+T*a[l+b]+E*a[m+b];return r}},Br=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),m=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*m+a[l+u]*h;return r}},Ir=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Lr=class extends Zn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,m=this.outTangents;if(!h||!m){let A=(n-t)/(s-t),M=1-A;for(let p=0;p!==o;++p)r[p]=a[c+p]*M+a[l+p]*A;return r}let u=o*2,g=e-1;for(let A=0;A!==o;++A){let M=a[c+A],p=a[l+A],d=g*u+A*2,S=m[d],T=m[d+1],E=e*u+A*2,b=h[E],y=h[E+1],f=gu(n,t,S,b,s);r[A]=Jc(f,M,T,y,p)}return r}};function Jc(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function mu(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function gu(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Jc(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=mu(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var kt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ri(t,this.TimeBufferType),this.values=Ri(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ri(e.times,Array),values:Ri(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ar(e.settings)&&(n.settings={inTangents:Ri(e.settings.inTangents,Array),outTangents:Ri(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ir(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Br(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Lr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case as:t=this.InterpolantFactoryMethodDiscrete;break;case yr:t=this.InterpolantFactoryMethodLinear;break;case hr:t=this.InterpolantFactoryMethodSmooth;break;case fo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Re("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return as;case this.InterpolantFactoryMethodLinear:return yr;case this.InterpolantFactoryMethodSmooth:return hr;case this.InterpolantFactoryMethodBezier:return fo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ar(this.settings)&&(ic(this.settings.inTangents,e),ic(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ar(this.settings)&&(sc(this.settings.inTangents,e),sc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Pe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Pe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Pe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Pe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Vh(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Pe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===hr,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let m=o*n,u=m-n,g=m+n;for(let A=0;A!==n;++A){let M=t[m+A];if(M!==t[u+A]||M!==t[g+A]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*n,u=a*n;for(let g=0;g!==n;++g)t[u+g]=t[m+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ar(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ic(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function sc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}kt.prototype.ValueTypeName="";kt.prototype.TimeBufferType=Float32Array;kt.prototype.ValueBufferType=Float32Array;kt.prototype.DefaultInterpolation=yr;var jn=class extends kt{constructor(e,t,n){super(e,t,n)}};jn.prototype.ValueTypeName="bool";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=as;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends kt{constructor(e,t,n,s){super(e,t,n,s)}};Nr.prototype.ValueTypeName="color";var Fr=class extends kt{constructor(e,t,n,s){super(e,t,n,s)}};Fr.prototype.ValueTypeName="number";var Ur=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ys=class extends kt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ur(this.times,this.values,this.getValueSize(),e)}};ys.prototype.ValueTypeName="quaternion";ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Kn=class extends kt{constructor(e,t,n){super(e,t,n)}};Kn.prototype.ValueTypeName="string";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=as;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends kt{constructor(e,t,n,s){super(e,t,n,s)}};Or.prototype.ValueTypeName="vector";var zr=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,u=c.length;m<u;m+=2){let g=c[m],A=c[m+1];if(g.global&&(g.lastIndex=0),g.test(h))return A}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qc=new zr,Hr=class{constructor(e){this.manager=e!==void 0?e:qc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var uo=new at,rc=new U,ac=new U,kr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=Ft,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xn,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rc.setFromMatrixPosition(e.matrixWorld),t.position.copy(rc),ac.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ac),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){uo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(uo,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ui||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(uo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},or=new U,lr=new Mn,pn=new U,Ms=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=jt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(or,lr,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(or,lr,pn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(or,lr,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(or,lr,pn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Vn=new U,oc=new Be,lc=new Be,It=class extends Ms{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ka*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,oc,lc),t.subVectors(lc,oc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ka*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var di=class extends Ms{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ao=class extends kr{constructor(){super(new di(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vi=class extends Gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Ao}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Bi=-90,Ii=1,Qi=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new It(Bi,Ii,e,t);s.layers=this.layers,this.add(s);let r=new It(Bi,Ii,e,t);r.layers=this.layers,this.add(r);let a=new It(Bi,Ii,e,t);a.layers=this.layers,this.add(a);let o=new It(Bi,Ii,e,t);o.layers=this.layers,this.add(o);let l=new It(Bi,Ii,e,t);l.layers=this.layers,this.add(l);let c=new It(Bi,Ii,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===jt)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ui)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,m=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),A=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(m,u,g),e.xr.enabled=A,n.texture.needsPMREMUpdate=!0}},Vr=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Zo="\\[\\]\\.:\\/",Au=new RegExp("["+Zo+"]","g"),jo="[^"+Zo+"]",vu="[^"+Zo.replace("\\.","")+"]",xu=/((?:WC+[\/:])*)/.source.replace("WC",jo),yu=/(WCOD+)?/.source.replace("WCOD",vu),Mu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jo),wu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jo),Su=new RegExp("^"+xu+yu+Mu+wu+"$"),Eu=["material","materials","bones","map"],cr=["__proto__","constructor","prototype"],vo=class{constructor(e,t,n){let s=n||tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Au,"")}static parseTrackName(e){let t=Su.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Eu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(cr.includes(n)||cr.includes(t.objectIndex)||cr.includes(s)||cr.includes(r)){Pe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Pe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Pe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tt.Composite=vo;tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tt.prototype.GetterByBindingType=[tt.prototype._getValue_direct,tt.prototype._getValue_array,tt.prototype._getValue_arrayElement,tt.prototype._getValue_toArray];tt.prototype.SetterByBindingTypeAndVersioning=[[tt.prototype._setValue_direct,tt.prototype._setValue_direct_setNeedsUpdate,tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_array,tt.prototype._setValue_array_setNeedsUpdate,tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_arrayElement,tt.prototype._setValue_arrayElement_setNeedsUpdate,tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tt.prototype._setValue_fromArray,tt.prototype._setValue_fromArray_setNeedsUpdate,tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vg=new Float32Array(1);var il=class il{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};il.prototype.isMatrix2=!0;var xo=il;function Ko(i,e,t,n){let s=_u(n);switch(t){case Ho:return i*e;case ko:return i*e/s.components*s.byteLength;case qr:return i*e/s.components*s.byteLength;case ei:return i*e*2/s.components*s.byteLength;case Zr:return i*e*2/s.components*s.byteLength;case Go:return i*e*3/s.components*s.byteLength;case un:return i*e*4/s.components*s.byteLength;case jr:return i*e*4/s.components*s.byteLength;case _s:case bs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ts:case Cs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $r:case ta:return Math.max(i,16)*Math.max(e,8)/4;case Kr:case ea:return Math.max(i,8)*Math.max(e,8)/2;case na:case ia:case ra:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:case Ps:case oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ca:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ha:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ua:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case da:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ma:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ga:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case va:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ma:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wa:case Sa:case Ea:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _a:case ba:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ds:case Ta:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _u(i){switch(i){case Ft:case Fo:return{byteLength:1,components:1};case Yi:case Uo:case Qt:return{byteLength:2,components:1};case Yr:case Jr:return{byteLength:2,components:4};case hn:case Xr:case en:return{byteLength:4,components:1};case Oo:case zo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ah(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Tu(i){let e=new WeakMap;function t(l,c){let h=l.array,m=l.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,m),l.onUploadCallback();let A;if(h instanceof Float32Array)A=i.FLOAT;else if(typeof Float16Array!="undefined"&&h instanceof Float16Array)A=i.HALF_FLOAT;else if(h instanceof Uint16Array)A=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)A=i.SHORT;else if(h instanceof Uint32Array)A=i.UNSIGNED_INT;else if(h instanceof Int32Array)A=i.INT;else if(h instanceof Int8Array)A=i.BYTE;else if(h instanceof Uint8Array)A=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)A=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:A,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let m=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,m);else{u.sort(s);let g=0;for(let A=1;A<u.length;A++){let M=u[g],p=u[A];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++g,u[g]=p)}u.length=g+1;for(let A=0,M=u.length;A<M;A++){let p=u[A];i.bufferSubData(h,p.start*m.BYTES_PER_ELEMENT,m,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=e.get(l);(!m||m.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Cu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pu=`#ifdef USE_ALPHAHASH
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
#endif`,Du=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ru=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Iu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lu=`#ifdef USE_AOMAP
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
#endif`,Nu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fu=`#ifdef USE_BATCHING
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
#endif`,Uu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ou=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gu=`#ifdef USE_IRIDESCENCE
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
#endif`,ku=`#ifdef USE_BUMPMAP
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
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ju=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ju=`#define PI 3.141592653589793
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
} // validated`,Ku=`vec3 transformedNormal = objectNormal;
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
#endif`,$u=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",rf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mf=`#ifdef USE_GRADIENTMAP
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
}`,gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yf=`#ifdef USE_ANISOTROPY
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
#endif`,Mf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_f=`PhysicalMaterial material;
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
#endif`,bf=`uniform sampler2D dfgLUT;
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
}`,Tf=`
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
#endif`,Cf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Df=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ff=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Of=`#if defined( USE_POINTS_UV )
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
#endif`,zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`#ifdef USE_MORPHTARGETS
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
#endif`,Wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jf=`#ifdef USE_NORMALMAP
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
#endif`,Kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$f=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ed=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,td=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,id=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ad=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,od=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ld=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ud=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dd=`float getShadowMask() {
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
}`,pd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,md=`#ifdef USE_SKINNING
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
#endif`,gd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ad=`#ifdef USE_SKINNING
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
#endif`,vd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Md=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wd=`#ifdef USE_TRANSMISSION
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
#endif`,Sd=`#ifdef USE_TRANSMISSION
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
#endif`,Ed=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_d=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Td=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pd=`uniform sampler2D t2D;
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
}`,Dd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rd=`uniform float backgroundBlurriness;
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
}`,Bd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Id=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ld=`#include <common>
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
}`,Nd=`#if DEPTH_PACKING == 3200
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
}`,Fd=`#define DISTANCE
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
}`,Ud=`#define DISTANCE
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
}`,Od=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hd=`uniform float scale;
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
}`,Gd=`uniform vec3 diffuse;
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
}`,kd=`#include <common>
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
}`,Vd=`uniform vec3 diffuse;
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
}`,Qd=`#define LAMBERT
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
}`,Wd=`#define LAMBERT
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
}`,Xd=`#define MATCAP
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
}`,Yd=`#define MATCAP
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
}`,Jd=`#define NORMAL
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
}`,qd=`#define NORMAL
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
}`,Zd=`#define PHONG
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
}`,jd=`#define PHONG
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
}`,Kd=`#define STANDARD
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
}`,$d=`#define STANDARD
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
}`,ep=`#define TOON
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
}`,tp=`#define TOON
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
}`,np=`uniform float size;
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
}`,ip=`uniform vec3 diffuse;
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
}`,sp=`#include <common>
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
}`,rp=`uniform vec3 color;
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
}`,ap=`uniform float rotation;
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
}`,op=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:Cu,alphahash_pars_fragment:Pu,alphamap_fragment:Du,alphamap_pars_fragment:Ru,alphatest_fragment:Bu,alphatest_pars_fragment:Iu,aomap_fragment:Lu,aomap_pars_fragment:Nu,batching_pars_vertex:Fu,batching_vertex:Uu,begin_vertex:Ou,beginnormal_vertex:zu,bsdfs:Hu,iridescence_fragment:Gu,bumpmap_pars_fragment:ku,clipping_planes_fragment:Vu,clipping_planes_pars_fragment:Qu,clipping_planes_pars_vertex:Wu,clipping_planes_vertex:Xu,color_fragment:Yu,color_pars_fragment:Ju,color_pars_vertex:qu,color_vertex:Zu,common:ju,defaultnormal_vertex:Ku,displacementmap_pars_vertex:$u,displacementmap_vertex:ef,emissivemap_fragment:tf,emissivemap_pars_fragment:nf,colorspace_fragment:sf,colorspace_pars_fragment:rf,envmap_fragment:af,envmap_common_pars_fragment:of,envmap_pars_fragment:lf,envmap_pars_vertex:cf,envmap_physical_pars_fragment:yf,envmap_vertex:hf,fog_vertex:uf,fog_pars_vertex:ff,fog_fragment:df,fog_pars_fragment:pf,gradientmap_pars_fragment:mf,lightmap_pars_fragment:gf,lights_lambert_fragment:Af,lights_lambert_pars_fragment:vf,lights_pars_begin:xf,lights_toon_fragment:Mf,lights_toon_pars_fragment:wf,lights_phong_fragment:Sf,lights_phong_pars_fragment:Ef,lights_physical_fragment:_f,lights_physical_pars_fragment:bf,lights_fragment_begin:Tf,lights_fragment_maps:Cf,lights_fragment_end:Pf,lightprobes_pars_fragment:Df,logdepthbuf_fragment:Rf,logdepthbuf_pars_fragment:Bf,logdepthbuf_pars_vertex:If,logdepthbuf_vertex:Lf,map_fragment:Nf,map_pars_fragment:Ff,map_particle_fragment:Uf,map_particle_pars_fragment:Of,metalnessmap_fragment:zf,metalnessmap_pars_fragment:Hf,morphinstance_vertex:Gf,morphcolor_vertex:kf,morphnormal_vertex:Vf,morphtarget_pars_vertex:Qf,morphtarget_vertex:Wf,normal_fragment_begin:Xf,normal_fragment_maps:Yf,normal_pars_fragment:Jf,normal_pars_vertex:qf,normal_vertex:Zf,normalmap_pars_fragment:jf,clearcoat_normal_fragment_begin:Kf,clearcoat_normal_fragment_maps:$f,clearcoat_pars_fragment:ed,iridescence_pars_fragment:td,opaque_fragment:nd,packing:id,premultiplied_alpha_fragment:sd,project_vertex:rd,dithering_fragment:ad,dithering_pars_fragment:od,roughnessmap_fragment:ld,roughnessmap_pars_fragment:cd,shadowmap_pars_fragment:hd,shadowmap_pars_vertex:ud,shadowmap_vertex:fd,shadowmask_pars_fragment:dd,skinbase_vertex:pd,skinning_pars_vertex:md,skinning_vertex:gd,skinnormal_vertex:Ad,specularmap_fragment:vd,specularmap_pars_fragment:xd,tonemapping_fragment:yd,tonemapping_pars_fragment:Md,transmission_fragment:wd,transmission_pars_fragment:Sd,uv_pars_fragment:Ed,uv_pars_vertex:_d,uv_vertex:bd,worldpos_vertex:Td,background_vert:Cd,background_frag:Pd,backgroundCube_vert:Dd,backgroundCube_frag:Rd,cube_vert:Bd,cube_frag:Id,depth_vert:Ld,depth_frag:Nd,distance_vert:Fd,distance_frag:Ud,equirect_vert:Od,equirect_frag:zd,linedashed_vert:Hd,linedashed_frag:Gd,meshbasic_vert:kd,meshbasic_frag:Vd,meshlambert_vert:Qd,meshlambert_frag:Wd,meshmatcap_vert:Xd,meshmatcap_frag:Yd,meshnormal_vert:Jd,meshnormal_frag:qd,meshphong_vert:Zd,meshphong_frag:jd,meshphysical_vert:Kd,meshphysical_frag:$d,meshtoon_vert:ep,meshtoon_frag:tp,points_vert:np,points_frag:ip,shadow_vert:sp,shadow_frag:rp,sprite_vert:ap,sprite_frag:op},Ls=class extends Lt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ps(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new Nt({name:"CubemapFromEquirect",uniforms:vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yt,blending:pi});r.uniforms.tEquirect.value=t;let a=new ct(s,r),o=t.minFilter;return t.minFilter===gi&&(t.minFilter=St),new Qi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ba=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qi(1,10,null),this._boxMesh=new ct(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Nn||e.mapping===$n?(this._cubemapMaterial===null&&(this._cubemapMaterial=jc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ia(i,e,t){return new Ls(i,{minFilter:gi,generateMipmaps:e,type:Qt,colorSpace:hi,depthBuffer:t})}function Zi(i,e,t){return new Nt({name:i,uniforms:e,vertexShader:ze.cube_vert,fragmentShader:t,side:yt,blending:pi,depthTest:!1,depthWrite:!1})}function Zc(i){return Zi(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jc(i){return Zi(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lp=256,Kc=256,cp=512,al=class{constructor(e){this._cubeMapGenerator=new Ba(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Pa(6/r),16),lp),o=Math.min(2*a,Kc),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ia(a,!1,!1),n.texture.minFilter=St);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hp());let u=this._blurMaterial.uniforms;return u.envMap.value=m.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(m.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Nn||e.mapping===$n?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Pa(s),Kc),cp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ia(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function hp(){return Zi("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var fe={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},_n={basic:{uniforms:Pt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Pt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Pt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Pt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Pt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Pt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Pt([fe.points,fe.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Pt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Pt([fe.common,fe.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Pt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Pt([fe.sprite,fe.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:Pt([fe.common,fe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:Pt([fe.lights,fe.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};_n.physical={uniforms:Pt([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var Da={r:0,b:0,g:0},up=new at,vh=new Ie;vh.set(-1,0,0,0,1,0,0,0,1);function fp(i,e,t,n,s,r){let a=new Fe(0),o=s===!0?0:1,l,c,h=null,m=0,u=null,g=new WeakMap,A=null;function M(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let f=y.mapping;(f===Nn||f===$n||f===Ss||f===Es)&&b.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(b):y=e.get(y)}return y}function p(b){let y=b.background,f=g.get(b);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},g.set(b,f));let w=b.backgroundBlurriness;if(f.texture!==y||f.version!==y.pmremVersion||f.blurriness!==w){let I=y.image;if(!(I&&(y.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;A===null&&(A=new al(i)),f.renderTarget=A.fromTexture(y,w,f.renderTarget),f.texture!==y&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),y.addEventListener("dispose",f.onTextureDispose),f.texture=y),f.version=y.pmremVersion,f.blurriness=w}return f.renderTarget.texture}function d(b){let y=!1,f=M(b);f===null?T(a,o):f&&f.isColor&&(T(f,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(b,y){let f=M(y);f&&f.isCubeTexture?(c===void 0&&(c=new ct(new Yn(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:vi(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(up.makeRotationFromEuler(y.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vh),c.material.toneMapped=We.getTransfer(f.colorSpace)!==Je,(h!==f||m!==f.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=f,m=f.version,u=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new ct(new qn(2,2),new Nt({name:"BackgroundMaterial",uniforms:vi(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=We.getTransfer(f.colorSpace)!==Je,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||m!==f.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=f,m=f.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function T(b,y){b.getRGB(Da,qo(i)),t.buffers.color.setClear(Da.r,Da.g,Da.b,y,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,A!==null&&(A.dispose(),A=null)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,T(a,o)},render:d,addToRenderList:S,dispose:E}}function dp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,O,R,z,V){let q=!1,k=m(L,z,R,O);r!==k&&(r=k,c(r.object)),q=g(L,z,R,V),q&&A(L,z,R,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,E(L,O,R,z),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function m(L,O,R,z){let V=z.wireframe===!0,q=n[O.id];q===void 0&&(q={},n[O.id]=q);let k=L.isInstancedMesh===!0?L.id:0,j=q[k];j===void 0&&(j={},q[k]=j);let Q=j[R.id];Q===void 0&&(Q={},j[R.id]=Q);let K=Q[V];return K===void 0&&(K=u(l()),Q[V]=K),K}function u(L){let O=[],R=[],z=[];for(let V=0;V<t;V++)O[V]=0,R[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:R,attributeDivisors:z,object:L,attributes:{},index:null}}function g(L,O,R,z){let V=r.attributes,q=O.attributes,k=0,j=R.getAttributes();for(let Q in j)if(j[Q].location>=0){let ge=V[Q],Ae=q[Q];if(Ae===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(Ae=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(Ae=L.instanceColor)),ge===void 0||ge.attribute!==Ae||Ae&&ge.data!==Ae.data)return!0;k++}return r.attributesNum!==k||r.index!==z}function A(L,O,R,z){let V={},q=O.attributes,k=0,j=R.getAttributes();for(let Q in j)if(j[Q].location>=0){let ge=q[Q];ge===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(ge=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(ge=L.instanceColor));let Ae={};Ae.attribute=ge,ge&&ge.data&&(Ae.data=ge.data),V[Q]=Ae,k++}r.attributes=V,r.attributesNum=k,r.index=z}function M(){let L=r.newAttributes;for(let O=0,R=L.length;O<R;O++)L[O]=0}function p(L){d(L,0)}function d(L,O){let R=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;R[L]=1,z[L]===0&&(i.enableVertexAttribArray(L),z[L]=1),V[L]!==O&&(i.vertexAttribDivisor(L,O),V[L]=O)}function S(){let L=r.newAttributes,O=r.enabledAttributes;for(let R=0,z=O.length;R<z;R++)O[R]!==L[R]&&(i.disableVertexAttribArray(R),O[R]=0)}function T(L,O,R,z,V,q,k){k===!0?i.vertexAttribIPointer(L,O,R,V,q):i.vertexAttribPointer(L,O,R,z,V,q)}function E(L,O,R,z){M();let V=z.attributes,q=R.getAttributes(),k=O.defaultAttributeValues;for(let j in q){let Q=q[j];if(Q.location>=0){let K=V[j];if(K===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let ge=K.normalized,Ae=K.itemSize,Ge=e.get(K);if(Ge===void 0)continue;let J=Ge.buffer,de=Ge.type,xe=Ge.bytesPerElement,_e=de===i.INT||de===i.UNSIGNED_INT||K.gpuType===Xr;if(K.isInterleavedBufferAttribute){let pe=K.data,Ne=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,ft=K.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let be=0;be<Q.locationSize;be++)d(Q.location+be,pe.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let be=0;be<Q.locationSize;be++)p(Q.location+be);i.bindBuffer(i.ARRAY_BUFFER,J);for(let be=0;be<Q.locationSize;be++)T(Q.location+be,Ae/Q.locationSize,de,ge,Ne*xe,(ft+Ae/Q.locationSize*be)*xe,_e)}else{if(K.isInstancedBufferAttribute){for(let pe=0;pe<Q.locationSize;pe++)d(Q.location+pe,K.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let pe=0;pe<Q.locationSize;pe++)p(Q.location+pe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let pe=0;pe<Q.locationSize;pe++)T(Q.location+pe,Ae/Q.locationSize,de,ge,Ae*xe,Ae/Q.locationSize*pe*xe,_e)}}else if(k!==void 0){let ge=k[j];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(Q.location,ge);break;case 3:i.vertexAttrib3fv(Q.location,ge);break;case 4:i.vertexAttrib4fv(Q.location,ge);break;default:i.vertexAttrib1fv(Q.location,ge)}}}}S()}function b(){I();for(let L in n){let O=n[L];for(let R in O){let z=O[R];for(let V in z){let q=z[V];for(let k in q)h(q[k].object),delete q[k];delete z[V]}}delete n[L]}}function y(L){if(n[L.id]===void 0)return;let O=n[L.id];for(let R in O){let z=O[R];for(let V in z){let q=z[V];for(let k in q)h(q[k].object),delete q[k];delete z[V]}}delete n[L.id]}function f(L){for(let O in n){let R=n[O];for(let z in R){let V=R[z];if(V[L.id]===void 0)continue;let q=V[L.id];for(let k in q)h(q[k].object),delete q[k];delete V[L.id]}}}function w(L){for(let O in n){let R=n[O],z=L.isInstancedMesh===!0?L.id:0,V=R[z];if(V!==void 0){for(let q in V){let k=V[q];for(let j in k)h(k[j].object),delete k[j];delete V[q]}delete R[z],Object.keys(R).length===0&&delete n[O]}}}function I(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:P,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:w,releaseStatesOfProgram:f,initAttributes:M,enableAttribute:p,disableUnusedAttributes:S}}function pp(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function mp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==un&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let w=f===Qt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Ft&&f!==en&&!w&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Re("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&Re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:g,maxVertexTextures:A,maxTextureSize:M,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:E,maxSamples:b,samples:y}}function gp(i){let e=this,t=null,n=0,s=!1,r=!1,a=new cn,o=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let g=m.length!==0||u||n!==0||s;return s=u,n=m.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){t=h(m,u,0)},this.setState=function(m,u,g){let A=m.clippingPlanes,M=m.clipIntersection,p=m.clipShadows,d=i.get(m);if(!s||A===null||A.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,T=S*4,E=d.clippingState||null;l.value=E,E=h(A,u,T,g);for(let b=0;b!==T;++b)E[b]=t[b];d.clippingState=E,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(m,u,g,A){let M=m!==null?m.length:0,p=null;if(M!==0){if(p=l.value,A!==!0||p===null){let d=g+M*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<d)&&(p=new Float32Array(d));for(let T=0,E=g;T!==M;++T,E+=4)a.copy(m[T]).applyMatrix4(S,o),a.normal.toArray(p,E),p[E+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}var $c=256,Ap=3,vp=20,xh=256,yh=16,xp=3,yp=new U,Mp=new Fe,qi=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ba(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=yp}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,A=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(Mp));let p=new Qi(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=m,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=A,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($c,Pa(e))}_fromTexture(e,t){e.mapping===Nn||e.mapping===$n?this._setSize(e.image.length===0?$c:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ia(e,!1,!1),n=Math.log2(e)-Ap;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ia(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=wp(),this._integrationMaterial=Sp());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/yh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-xp)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(xh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ep());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function wp(){return Zi("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xh}u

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
	`)}function Sp(){return Zi("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yh}},`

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
	`)}function Ep(){return Zi("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vp}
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
	`)}function _p(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Ss||g===Es)if(e.has(u)){let A=e.get(u).texture;return o(A,u.mapping)}else{let A=u.image;if(A&&A.height>0){let M=new Ls(A.height);return M.fromEquirectangularTexture(i,u),e.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,A=g===Ss||g===Es,M=g===Nn||g===$n;if(A||M){let p=t.get(u),d=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new qi(i)),p=A?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let S=u.image;return A&&S&&S.height>0||M&&S&&l(S)?(n===null&&(n=new qi(i)),p=A?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,g){return g===Ss?u.mapping=Nn:g===Es&&(u.mapping=$n),u}function l(u){let g=0,A=6;for(let M=0;M<A;M++)u[M]!==void 0&&g++;return g===A}function c(u){let g=u.target;g.removeEventListener("dispose",c);let A=e.get(g);A!==void 0&&(e.delete(g),A.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let A=t.get(g);A!==void 0&&(t.delete(g),A.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function bp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&gn("WebGLRenderer: "+n+" extension not supported."),s}}}function Tp(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(A=>delete s[A]);function o(A){l(A.target)}function l(A){A.index!==null&&e.remove(A.index);for(let p in A.attributes)e.remove(A.attributes[p]);A.removeEventListener("dispose",o),delete s[A.id],a.unregister(A);let M=r.get(A);M&&(e.remove(M),r.delete(A)),n.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,t.memory.geometries--}function c(A,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function h(A){let M=A.attributes;for(let p in M)e.update(M[p],i.ARRAY_BUFFER)}function m(A){let M=A.index,p=A.attributes.position,d=0;if(p===void 0)return;let S=M!==null?M.count:p.count-1,T=p.count>=65535?ds:fs,E=new T(Math.ceil(S/3)*6,1),b=E.array;if(M!==null){let f=M.array;d=M.version;for(let w=0,I=0;w<S;w+=3){let P=f[w+0],L=f[w+1],O=f[w+2];b[I++]=P,b[I++]=L,b[I++]=L,b[I++]=O,b[I++]=O,b[I++]=P}}else{d=p.version;for(let f=0,w=0;f<S;f+=3){let I=f+0,P=f+1,L=f+2;b[w++]=I,b[w++]=P,b[w++]=P,b[w++]=L,b[w++]=L,b[w++]=I}}E.version=d;let y=r.get(A);y&&e.remove(y),r.set(A,E)}function u(A){let M=r.get(A);if(M){let p=A.index;p!==null&&M.version<p.version&&m(A)}else m(A);return r.get(A)}function g(){for(let A in s){let M=s[A].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function Cp(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,u){i.drawElements(n,u,r,m*a),t.update(u,n,1)}function c(m,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,m*a,g),t.update(u,n,g))}function h(m,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,g);let M=0;for(let p=0;p<g;p++)M+=u[p];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Pp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Pe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Dp(i,e,t){let n=new WeakMap,s=new $e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==m){let I=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,A=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;g===!0&&(T=1),A===!0&&(T=2),M===!0&&(T=3);let E=o.attributes.position.count*T,b=1;E>e.maxTextureSize&&(b=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let y=new Float32Array(E*b*4*m),f=new cs(y,E,b,m);f.type=en,f.needsUpdate=!0;let w=T*4;for(let P=0;P<m;P++){let L=p[P],O=d[P],R=S[P],z=E*b*4*P;for(let V=0;V<L.count;V++){let q=V*w;g===!0&&(s.fromBufferAttribute(L,V),y[z+q+0]=s.x,y[z+q+1]=s.y,y[z+q+2]=s.z,y[z+q+3]=0),A===!0&&(s.fromBufferAttribute(O,V),y[z+q+4]=s.x,y[z+q+5]=s.y,y[z+q+6]=s.z,y[z+q+7]=0),M===!0&&(s.fromBufferAttribute(R,V),y[z+q+8]=s.x,y[z+q+9]=s.y,y[z+q+10]=s.z,y[z+q+11]=R.itemSize===4?s.w:1)}}u={count:m,texture:f,size:new Be(E,b)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let M=0;M<c.length;M++)g+=c[M];let A=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",A),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Rp(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,m=c.geometry,u=e.get(c,m);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Bp={[To]:"LINEAR_TONE_MAPPING",[Co]:"REINHARD_TONE_MAPPING",[Po]:"CINEON_TONE_MAPPING",[Do]:"ACES_FILMIC_TONE_MAPPING",[Bo]:"AGX_TONE_MAPPING",[Io]:"NEUTRAL_TONE_MAPPING",[Ro]:"CUSTOM_TONE_MAPPING"};function Ip(i,e,t,n,s,r){let a=new Lt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Kt;h.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ot([0,2,0,0,2,0],2));let m=new Cr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ct(h,m),g=new di(-1,1,1,-1,0,1),A=null,M=null,p=!1,d,S=null,T=[],E=!1,b=performance.now();this.setSize=function(y,f){a.setSize(y,f),o!==null&&o.setSize(y,f),l!==null&&l.setSize(y,f);for(let w=0;w<T.length;w++){let I=T[w];I.setSize&&I.setSize(y,f)}},this.setEffects=function(y){T=y,E=T.length>0&&T[0].isRenderPass===!0;let f=a.width,w=a.height;T.length>0&&o===null&&(o=new Lt(f,w,{type:Qt,depthBuffer:!1,stencilBuffer:!1}),l=new Lt(f,w,{type:Qt,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&T.some(P=>P.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ln(f,w),r===!0&&(c.format=Sn,c.type=Ai)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let P=0;P<T.length;P++){let L=T[P];L.setSize&&L.setSize(f,w),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(y,f){if(p||y.toneMapping===$t&&T.length===0)return!1;if(S=f,f!==null){let w=f.width,I=f.height;(a.width!==w||a.height!==I)&&this.setSize(w,I)}return E===!1&&y.setRenderTarget(a),d=y.toneMapping,y.toneMapping=$t,!0},this.hasRenderPass=function(){return E},this.end=function(y){y.toneMapping=d,p=!0;let f=performance.now(),w=(f-b)/1e3;b=f;let I=a,P=o;for(let L=0;L<T.length;L++){let O=T[L];O.enabled!==!1&&(O.render(y,P,I,w),O.needsSwap!==!1&&(I=P,P=P===o?l:o))}if(A!==y.outputColorSpace||M!==y.toneMapping){A=y.outputColorSpace,M=y.toneMapping,m.defines={},We.getTransfer(A)===Je&&(m.defines.SRGB_TRANSFER="");let L=Bp[M];L&&(m.defines[L]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=I.texture,y.setRenderTarget(S),y.render(u,g),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var Mh=new Ct,wh=new Ln(1,1),Sh=new ms(1),Eh=new cs,_h=new Er,bh=new ps,eh=[],th=[],nh=new Float32Array(16),ih=new Float32Array(9),sh=new Float32Array(4);function ji(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=eh[s];if(r===void 0&&(r=new Float32Array(s),eh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function At(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Na(i,e){let t=th[e];t===void 0&&(t=new Int32Array(e),th[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Lp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Np(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2fv(this.addr,e),vt(t,e)}}function Fp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;i.uniform3fv(this.addr,e),vt(t,e)}}function Up(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4fv(this.addr,e),vt(t,e)}}function Op(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(At(t,n))return;sh.set(n),i.uniformMatrix2fv(this.addr,!1,sh),vt(t,n)}}function zp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(At(t,n))return;ih.set(n),i.uniformMatrix3fv(this.addr,!1,ih),vt(t,n)}}function Hp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(At(t,n))return;nh.set(n),i.uniformMatrix4fv(this.addr,!1,nh),vt(t,n)}}function Gp(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function kp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2iv(this.addr,e),vt(t,e)}}function Vp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3iv(this.addr,e),vt(t,e)}}function Qp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4iv(this.addr,e),vt(t,e)}}function Wp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Xp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2uiv(this.addr,e),vt(t,e)}}function Yp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3uiv(this.addr,e),vt(t,e)}}function Jp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4uiv(this.addr,e),vt(t,e)}}function Fa(i){return i.version===0&&(i.compareFunction=Wo,i.needsUpdate=!0),i}function qp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fa(wh):r=Mh,t.setTexture2D(e||r,s)}function Zp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_h,s)}function jp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fa(Sh):r=bh,t.setTextureCube(e||r,s)}function Kp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Eh,s)}function $p(i){switch(i){case 5126:return Lp;case 35664:return Np;case 35665:return Fp;case 35666:return Up;case 35674:return Op;case 35675:return zp;case 35676:return Hp;case 5124:case 35670:return Gp;case 35667:case 35671:return kp;case 35668:case 35672:return Vp;case 35669:case 35673:return Qp;case 5125:return Wp;case 36294:return Xp;case 36295:return Yp;case 36296:return Jp;case 35678:case 36198:case 36298:case 36306:case 35682:return qp;case 35679:case 36299:case 36307:return Zp;case 35680:case 36300:case 36308:case 36293:return jp;case 36289:case 36303:case 36311:case 36292:return Kp}}function em(i,e){i.uniform1fv(this.addr,e)}function tm(i,e){let t=ji(e,this.size,2);i.uniform2fv(this.addr,t)}function nm(i,e){let t=ji(e,this.size,3);i.uniform3fv(this.addr,t)}function im(i,e){let t=ji(e,this.size,4);i.uniform4fv(this.addr,t)}function sm(i,e){let t=ji(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function rm(i,e){let t=ji(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function am(i,e){let t=ji(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function om(i,e){i.uniform1iv(this.addr,e)}function lm(i,e){i.uniform2iv(this.addr,e)}function cm(i,e){i.uniform3iv(this.addr,e)}function hm(i,e){i.uniform4iv(this.addr,e)}function um(i,e){i.uniform1uiv(this.addr,e)}function fm(i,e){i.uniform2uiv(this.addr,e)}function dm(i,e){i.uniform3uiv(this.addr,e)}function pm(i,e){i.uniform4uiv(this.addr,e)}function mm(i,e,t){let n=this.cache,s=e.length,r=Na(t,s);At(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Fa(wh):a=Mh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function gm(i,e,t){let n=this.cache,s=e.length,r=Na(t,s);At(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_h,r[a])}function Am(i,e,t){let n=this.cache,s=e.length,r=Na(t,s);At(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Fa(Sh):a=bh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function vm(i,e,t){let n=this.cache,s=e.length,r=Na(t,s);At(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Eh,r[a])}function xm(i){switch(i){case 5126:return em;case 35664:return tm;case 35665:return nm;case 35666:return im;case 35674:return sm;case 35675:return rm;case 35676:return am;case 5124:case 35670:return om;case 35667:case 35671:return lm;case 35668:case 35672:return cm;case 35669:case 35673:return hm;case 5125:return um;case 36294:return fm;case 36295:return dm;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return vm}}var ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$p(t.type)}},ll=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xm(t.type)}},cl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},sl=/(\w+)(\])?(\[|\.)?/g;function rh(i,e){i.seq.push(e),i.map[e.id]=e}function ym(i,e,t){let n=i.name,s=n.length;for(sl.lastIndex=0;;){let r=sl.exec(n),a=sl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){rh(t,c===void 0?new ol(o,i,e):new ll(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new cl(o),rh(t,m)),t=m}}}var Ji=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ym(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ah(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Mm=37297,wm=0;function Sm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var oh=new Ie;function Em(i){We._getMatrix(oh,We.workingColorSpace,i);let e=`mat3( ${oh.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(i)){case os:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function lh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Sm(i.getShaderSource(e),o)}else return r}function _m(i,e){let t=Em(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bm={[To]:"Linear",[Co]:"Reinhard",[Po]:"Cineon",[Do]:"ACESFilmic",[Bo]:"AgX",[Io]:"Neutral",[Ro]:"Custom"};function Tm(i,e){let t=bm[e];return t===void 0?(Re("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ra=new U;function Cm(){We.getLuminanceCoefficients(Ra);let i=Ra.x.toFixed(4),e=Ra.y.toFixed(4),t=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Is).join(`
`)}function Dm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Is(i){return i!==""}function ch(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function hh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bm=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(i){return i.replace(Bm,Im)}function Im(i,e){let t=ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hl(t)}var Lm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uh(i){return i.replace(Lm,Nm)}function Nm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Fm={[ws]:"SHADOWMAP_TYPE_PCF",[Wi]:"SHADOWMAP_TYPE_VSM"};function Um(i){return Fm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Om={[$n]:"ENVMAP_MODE_REFRACTION"};function zm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Om[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hm={[bo]:"ENVMAP_BLENDING_MULTIPLY",[Dc]:"ENVMAP_BLENDING_MIX",[Rc]:"ENVMAP_BLENDING_ADD"};function Gm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hm[i.combine]||"ENVMAP_BLENDING_NONE"}function km(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Um(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=zm(t),m=Gm(t),u=Pm(t),g=Dm(r),A=s.createProgram(),M,p,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Is).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Is).join(`
`),p.length>0&&(p+=`
`)):(M=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Is).join(`
`),p=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$t?"#define TONE_MAPPING":"",t.toneMapping!==$t?ze.tonemapping_pars_fragment:"",t.toneMapping!==$t?Tm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,_m("linearToOutputTexel",t.outputColorSpace),Cm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Is).join(`
`)),a=hl(a),a=ch(a,t),a=hh(a,t),o=hl(o),o=ch(o,t),o=hh(o,t),a=uh(a),o=uh(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",t.glslVersion===Xo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=d+M+a,T=d+p+o,E=ah(s,s.VERTEX_SHADER,S),b=ah(s,s.FRAGMENT_SHADER,T);s.attachShader(A,E),s.attachShader(A,b),t.index0AttributeName!==void 0?s.bindAttribLocation(A,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function y(P){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(A)||"",O=s.getShaderInfoLog(E)||"",R=s.getShaderInfoLog(b)||"",z=L.trim(),V=O.trim(),q=R.trim(),k=!0,j=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,A,E,b);else{let Q=lh(s,E,"vertex"),K=lh(s,b,"fragment");Pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+Q+`
`+K)}else z!==""?Re("WebGLProgram: Program Info Log:",z):(V===""||q==="")&&(j=!1);j&&(P.diagnostics={runnable:k,programLog:z,vertexShader:{log:V,prefix:M},fragmentShader:{log:q,prefix:p}})}s.deleteShader(E),s.deleteShader(b),f=new Ji(s,A),w=Rm(s,A)}let f;this.getUniforms=function(){return f===void 0&&y(this),f};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(A,Mm)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wm++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=E,this.fragmentShader=b,this}var Vm=0,ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fl(e),t.set(e,n)),n}},fl=class{constructor(e){this.id=Vm++,this.code=e,this.usedTimes=0}};function Qm(i){return i===ei||i===Ps||i===Ds}function Wm(i,e,t,n,s,r){let a=new hs,o=new ul,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return l.add(f),f===0?"uv":`uv${f}`}function A(f,w,I,P,L,O){let R=P.fog,z=L.geometry,V=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?P.environment:null,q=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,k=e.get(f.envMap||V,q),j=u[f.type],Q=n.precision;f.precision!==null&&(Q=n.getMaxPrecision(f.precision),Q!==f.precision&&Re("WebGLProgram.getParameters:",f.precision,"not supported, using",Q,"instead."));let K=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ge=K!==void 0?K.length:0,Ae=0;z.morphAttributes.position!==void 0&&(Ae=1),z.morphAttributes.normal!==void 0&&(Ae=2),z.morphAttributes.color!==void 0&&(Ae=3);let Ge,J,de,xe;if(j){let ue=_n[j];Ge=ue.vertexShader,J=ue.fragmentShader}else{Ge=f.vertexShader,J=f.fragmentShader;let ue=o.getVertexShaderStage(f),Oe=o.getFragmentShaderStage(f);o.update(f,ue,Oe),de=ue.id,xe=Oe.id}let _e=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Ne=L.isInstancedMesh===!0,ft=L.isBatchedMesh===!0,be=!!f.map,qe=!!f.matcap,nt=!!k,Ve=nt&&k.isPMREMTexture===!0,Mt=!!f.aoMap,ht=!!f.lightMap,Xt=!!f.bumpMap&&f.wireframe===!1,it=!!f.normalMap,tn=!!f.displacementMap,wt=!!f.emissiveMap,Ut=!!f.metalnessMap,Yt=!!f.roughnessMap,Jt=f.anisotropy>0,B=f.clearcoat>0,qt=f.diffuseRoughness>0,st=f.dispersion>0,rt=f.retroreflectivity>0,re=f.iridescence>0,mt=f.sheen>0,Te=f.transmission>0,Le=Jt&&!!f.anisotropyMap,_=B&&!!f.clearcoatMap,v=B&&!!f.clearcoatNormalMap,N=B&&!!f.clearcoatRoughnessMap,$=qt&&!!f.diffuseRoughnessMap,Z=re&&!!f.iridescenceMap,ie=re&&!!f.iridescenceThicknessMap,ae=mt&&!!f.sheenColorMap,X=mt&&!!f.sheenRoughnessMap,Y=!!f.specularMap,se=!!f.specularColorMap,ve=!!f.specularIntensityMap,C=Te&&!!f.transmissionMap,W=Te&&!!f.thicknessMap,ee=!!f.gradientMap,ne=!!f.alphaMap,ce=f.alphaTest>0,he=!!f.alphaHash,Ce=!!f.extensions,te=$t;f.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(te=i.toneMapping);let Ue=Ve?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Se={shaderID:j,shaderType:f.type,shaderName:f.name,vertexShader:Ge,fragmentShader:J,defines:f.defines,customVertexShaderID:de,customFragmentShaderID:xe,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:Q,batching:ft,batchingColor:ft&&L._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&L.instanceColor!==null,instancingMorph:Ne&&L.morphTexture!==null,outputColorSpace:_e===null?i.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:We.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:be,matcap:qe,envMap:nt,envMapMode:nt&&k.mapping,envMapPMREM:Ve,envMapMaxLod:Ve?Ue.length-1:null,envMapSize:Ve?Ue[0].width:null,aoMap:Mt,lightMap:ht,bumpMap:Xt,normalMap:it,displacementMap:tn,emissiveMap:wt,normalMapObjectSpace:it&&f.normalMapType===Lc,normalMapTangentSpace:it&&f.normalMapType===Ca,packedNormalMap:it&&f.normalMapType===Ca&&Qm(f.normalMap.format),metalnessMap:Ut,roughnessMap:Yt,anisotropy:Jt,anisotropyMap:Le,clearcoat:B,clearcoatMap:_,clearcoatNormalMap:v,clearcoatRoughnessMap:N,diffuseRoughness:qt,diffuseRoughnessMap:$,dispersion:st,retroreflection:rt,iridescence:re,iridescenceMap:Z,iridescenceThicknessMap:ie,sheen:mt,sheenColorMap:ae,sheenRoughnessMap:X,specularMap:Y,specularColorMap:se,specularIntensityMap:ve,transmission:Te,transmissionMap:C,thicknessMap:W,gradientMap:ee,opaque:f.transparent===!1&&f.blending===Xi&&f.alphaToCoverage===!1,alphaMap:ne,alphaTest:ce,alphaHash:he,combine:f.combine,mapUv:be&&g(f.map.channel),aoMapUv:Mt&&g(f.aoMap.channel),lightMapUv:ht&&g(f.lightMap.channel),bumpMapUv:Xt&&g(f.bumpMap.channel),normalMapUv:it&&g(f.normalMap.channel),displacementMapUv:tn&&g(f.displacementMap.channel),emissiveMapUv:wt&&g(f.emissiveMap.channel),metalnessMapUv:Ut&&g(f.metalnessMap.channel),roughnessMapUv:Yt&&g(f.roughnessMap.channel),anisotropyMapUv:Le&&g(f.anisotropyMap.channel),clearcoatMapUv:_&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:v&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&g(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&g(f.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:X&&g(f.sheenRoughnessMap.channel),specularMapUv:Y&&g(f.specularMap.channel),specularColorMapUv:se&&g(f.specularColorMap.channel),specularIntensityMapUv:ve&&g(f.specularIntensityMap.channel),transmissionMapUv:C&&g(f.transmissionMap.channel),thicknessMapUv:W&&g(f.thicknessMap.channel),alphaMapUv:ne&&g(f.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(it||Jt),vertexNormals:!!z.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(be||ne),fog:!!R,useFog:f.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||z.attributes.normal===void 0&&it===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:pe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Ae,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ue=>ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:be&&f.map.isVideoTexture===!0&&We.getTransfer(f.map.colorSpace)===Je,decodeVideoTextureEmissive:wt&&f.emissiveMap.isVideoTexture===!0&&We.getTransfer(f.emissiveMap.colorSpace)===Je,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Vt,flipSided:f.side===yt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Ce&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&f.extensions.multiDraw===!0||ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function M(f){let w=[];if(f.shaderID?w.push(f.shaderID):(w.push(f.customVertexShaderID),w.push(f.customFragmentShaderID)),f.defines!==void 0)for(let I in f.defines)w.push(I),w.push(f.defines[I]);return f.isRawShaderMaterial===!1&&(p(w,f),d(w,f)),w.push(f.customProgramCacheKey),w.join()}function p(f,w){f.push(w.precision),f.push(w.outputColorSpace),f.push(w.envMapMode),f.push(w.envMapPMREM),f.push(w.envMapMaxLod),f.push(w.envMapSize),f.push(w.mapUv),f.push(w.alphaMapUv),f.push(w.lightMapUv),f.push(w.aoMapUv),f.push(w.bumpMapUv),f.push(w.normalMapUv),f.push(w.displacementMapUv),f.push(w.emissiveMapUv),f.push(w.metalnessMapUv),f.push(w.roughnessMapUv),f.push(w.anisotropyMapUv),f.push(w.clearcoatMapUv),f.push(w.clearcoatNormalMapUv),f.push(w.clearcoatRoughnessMapUv),f.push(w.diffuseRoughnessMapUv),f.push(w.iridescenceMapUv),f.push(w.iridescenceThicknessMapUv),f.push(w.sheenColorMapUv),f.push(w.sheenRoughnessMapUv),f.push(w.specularMapUv),f.push(w.specularColorMapUv),f.push(w.specularIntensityMapUv),f.push(w.transmissionMapUv),f.push(w.thicknessMapUv),f.push(w.combine),f.push(w.fogExp2),f.push(w.sizeAttenuation),f.push(w.morphTargetsCount),f.push(w.numSunLights),f.push(w.numDirLights),f.push(w.numPointLights),f.push(w.numSpotLights),f.push(w.numSpotLightMaps),f.push(w.numHemiLights),f.push(w.numRectAreaLights),f.push(w.numSunLightShadows),f.push(w.numDirLightShadows),f.push(w.numPointLightShadows),f.push(w.numSpotLightShadows),f.push(w.numSpotLightShadowsWithMaps),f.push(w.numLightProbeGrids),f.push(w.shadowMapType),f.push(w.toneMapping),f.push(w.numClippingPlanes),f.push(w.numClipIntersection),f.push(w.depthPacking)}function d(f,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function S(f){let w=u[f.type],I;if(w){let P=_n[w];I=Yc.clone(P.uniforms)}else I=f.uniforms;return I}function T(f,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new km(i,w,f,s),c.push(I),h.set(w,I)),I}function E(f){if(--f.usedTimes===0){let w=c.indexOf(f);c[w]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function b(f){o.remove(f)}function y(){o.dispose()}return{getParameters:A,getProgramCacheKey:M,getUniforms:S,acquireProgram:T,releaseProgram:E,releaseShaderCache:b,programs:c,dispose:y}}function Xm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ym(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function dh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ph(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,A,M,p,d){let S=i[e];return S===void 0?(S={id:u.id,object:u,geometry:g,material:A,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:p,group:d},i[e]=S):(S.id=u.id,S.object=u,S.geometry=g,S.material=A,S.materialVariant=a(u),S.groupOrder=M,S.renderOrder=u.renderOrder,S.z=p,S.group=d),e++,S}function l(u,g,A,M,p,d,S){S.reversedDepth===!0&&(p=-p);let T=o(u,g,A,M,p,d);A.transmission>0?n.push(T):A.transparent===!0?s.push(T):t.push(T)}function c(u,g,A,M,p,d){let S=o(u,g,A,M,p,d);A.transmission>0?n.unshift(S):A.transparent===!0?s.unshift(S):t.unshift(S)}function h(u,g){t.length>1&&t.sort(u||Ym),n.length>1&&n.sort(g||dh),s.length>1&&s.sort(g||dh)}function m(){for(let u=e,g=i.length;u<g;u++){let A=i[u];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function Jm(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ph,i.set(n,[a])):s>=r.length?(a=new ph,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function qm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Fe};break;case"SpotLight":t={position:new U,direction:new U,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Zm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var jm=0;function Km(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $m(i){let e=new qm,t=Zm(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new at,a=new at;function o(c){let h=0,m=0,u=0,g=0,A=0,M=0,p=0,d=0,S=0,T=0,E=0,b=0,y=0,f=0,w=0,I=0;c.sort(Km);for(let L=0,O=c.length;L<O;L++){let R=c[L],z=R.color,V=R.intensity,q=R.distance,k=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ei?k=R.shadow.map.texture:k=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=z.r*V,m+=z.g*V,u+=z.b*V;else if(R.isSunLight){let j=e.get(R);if(j.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,K=t.get(R);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[A]=K,n.sunShadowMap[A]=k;let ge=Q.getViewportCount();for(let Ae=0;Ae<ge;Ae++)n.sunShadowMatrix[M+Ae]=Q.getMatrix(Ae),n.sunShadowCascade[M+Ae]=Q._cascadeData[Ae];M+=ge,A++}n.sun[g]=j,g++}else if(R.isDirectionalLight){let j=e.get(R);if(j.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,K=t.get(R);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=R.shadow.matrix,b++}n.directional[p]=j,p++}else if(R.isSpotLight){let j=e.get(R);j.position.setFromMatrixPosition(R.matrixWorld),j.color.copy(z).multiplyScalar(V),j.distance=q,j.coneCos=Math.cos(R.angle),j.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),j.decay=R.decay,n.spot[S]=j;let Q=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,Q.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[S]=Q.matrix,R.castShadow){let K=t.get(R);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,n.spotShadow[S]=K,n.spotShadowMap[S]=k,f++}S++}else if(R.isRectAreaLight){let j=e.get(R);j.color.copy(z).multiplyScalar(V),j.halfWidth.set(R.width*.5,0,0),j.halfHeight.set(0,R.height*.5,0),n.rectArea[T]=j,T++}else if(R.isPointLight){let j=e.get(R);if(j.color.copy(R.color).multiplyScalar(R.intensity),j.distance=R.distance,j.decay=R.decay,R.castShadow){let Q=R.shadow,K=t.get(R);K.shadowIntensity=Q.intensity,K.shadowBias=Q.bias,K.shadowNormalBias=Q.normalBias,K.shadowRadius=Q.radius,K.shadowMapSize=Q.mapSize,K.shadowCameraNear=Q.camera.near,K.shadowCameraFar=Q.camera.far,n.pointShadow[d]=K,n.pointShadowMap[d]=k,n.pointShadowMatrix[d]=R.shadow.matrix,y++}n.point[d]=j,d++}else if(R.isHemisphereLight){let j=e.get(R);j.skyColor.copy(R.color).multiplyScalar(V),j.groundColor.copy(R.groundColor).multiplyScalar(V),n.hemi[E]=j,E++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=u;let P=n.hash;(P.sunLength!==g||P.directionalLength!==p||P.pointLength!==d||P.spotLength!==S||P.rectAreaLength!==T||P.hemiLength!==E||P.numSunShadows!==A||P.numDirectionalShadows!==b||P.numPointShadows!==y||P.numSpotShadows!==f||P.numSpotMaps!==w)&&(n.sun.length=g,n.directional.length=p,n.spot.length=S,n.rectArea.length=T,n.point.length=d,n.hemi.length=E,n.sunShadow.length=A,n.sunShadowMap.length=A,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,P.sunLength=g,P.directionalLength=p,P.pointLength=d,P.spotLength=S,P.rectAreaLength=T,P.hemiLength=E,P.numSunShadows=A,P.numDirectionalShadows=b,P.numPointShadows=y,P.numSpotShadows=f,P.numSpotMaps=w,n.version=jm++)}function l(c,h){let m=0,u=0,g=0,A=0,M=0,p=0,d=h.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){let E=c[S];if(E.isSunLight){let b=n.sun[m];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(d),m++}else if(E.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),u++}else if(E.isSpotLight){let b=n.spot[A];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),A++}else if(E.isRectAreaLight){let b=n.rectArea[M];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(d),a.identity(),r.copy(E.matrixWorld),r.premultiply(d),a.extractRotation(r),b.halfWidth.set(E.width*.5,0,0),b.halfHeight.set(0,E.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),M++}else if(E.isPointLight){let b=n.point[g];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(d),g++}else if(E.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(d),p++}}}return{setup:o,setupView:l,state:n}}function mh(i){let e=new $m(i),t=[],n=[],s=[];function r(m){h.camera=m,t.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){n.push(m)}function l(){e.setup(t),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){e.setupView(t,m)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function eg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new mh(i),e.set(s,[o])):r>=a.length?(o=new mh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var tg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ng=`uniform sampler2D shadow_pass;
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
}`,ig=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],sg=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],gh=new at,Bs=new U,rl=new U;function rg(i,e,t){let n=new Xn,s=new Be,r=new Be,a=new $e,o=new Pr,l=new Dr,c={},h=t.maxTextureSize,m={[wn]:yt,[yt]:wn,[Vt]:Vt},u=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:tg,fragmentShader:ng}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let A=new Kt;A.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new ct(A,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let d=this.type;this.render=function(y,f,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===uc&&(Re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let I=i.getRenderTarget(),P=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(pi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let R=d!==this.type;R&&f.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(V=>V.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,V=y.length;z<V;z++){let q=y[z],k=q.shadow;if(k===void 0){Re("WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let j=k.getFrameExtents();s.multiply(j),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,k.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=Q,k.map===null||R===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Wi){if(q.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Lt(s.x,s.y,{format:ei,type:Qt,minFilter:St,magFilter:St,generateMipmaps:!1}),k.map.texture.name=q.name+".shadowMap",k.map.depthTexture=new Ln(s.x,s.y,en),k.map.depthTexture.name=q.name+".shadowMapDepth",k.map.depthTexture.format=xn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=lt,k.map.depthTexture.magFilter=lt}else q.isPointLight?(k.map=new Ls(s.x),k.map.depthTexture=new ms(s.x,hn)):(k.map=new Lt(s.x,s.y),k.map.depthTexture=new Ln(s.x,s.y,hn)),k.map.depthTexture.name=q.name+".shadowMap",k.map.depthTexture.format=xn,this.type===ws?(k.map.depthTexture.compareFunction=Q?Qo:Vo,k.map.depthTexture.minFilter=St,k.map.depthTexture.magFilter=St):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=lt,k.map.depthTexture.magFilter=lt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let K=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();q.isPointLight!==!0&&k.updateMatrices(q,w);let ge=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let Ae=0;Ae<K;Ae++){let Ge=k.getCamera(Ae);if(q.isPointLight){let J=k.camera,de=k.matrix,xe=q.distance||J.far;xe!==J.far&&(J.far=xe,J.updateProjectionMatrix()),Bs.setFromMatrixPosition(q.matrixWorld),J.position.copy(Bs),rl.copy(J.position),rl.add(ig[Ae]),J.up.copy(sg[Ae]),J.lookAt(rl),J.updateMatrixWorld(),de.makeTranslation(-Bs.x,-Bs.y,-Bs.z),gh.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(gh,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,Ae),i.clear();else{Ae===0&&(i.setRenderTarget(k.map),i.clear());let J=k.getViewport(Ae);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),O.viewport(a)}n=k.getFrustum(Ae),E(f,w,Ge,q,ge,this.type)}k.isPointLightShadow!==!0&&this.type===Wi&&S(k,w),k.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(I,P,L)};function S(y,f){let w=e.update(M);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,g.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),y.mapPass===null?y.mapPass=new Lt(s.x,s.y,{format:ei,type:Qt}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(f,null,w,u,M,null),g.uniforms.shadow_pass.value=y.mapPass.texture,g.uniforms.resolution.value.set(y.map.width,y.map.height),g.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(f,null,w,g,M,null)}function T(y,f,w,I){let P=null,L=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)P=L;else if(P=w.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let O=P.uuid,R=f.uuid,z=c[O];z===void 0&&(z={},c[O]=z);let V=z[R];V===void 0&&(V=P.clone(),z[R]=V,f.addEventListener("dispose",b)),P=V}if(P.visible=f.visible,P.wireframe=f.wireframe,I===Wi?P.side=f.shadowSide!==null?f.shadowSide:f.side:P.side=f.shadowSide!==null?f.shadowSide:m[f.side],P.alphaMap=f.alphaMap,P.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,P.map=f.map,P.clipShadows=f.clipShadows,P.clippingPlanes=f.clippingPlanes,P.clipIntersection=f.clipIntersection,P.displacementMap=f.displacementMap,P.displacementScale=f.displacementScale,P.displacementBias=f.displacementBias,P.wireframeLinewidth=f.wireframeLinewidth,P.linewidth=f.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=i.properties.get(P);O.light=w}return P}function E(y,f,w,I,P,L){if(y.visible===!1)return;if(y.layers.test(P)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&L===Wi)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);let z=e.update(y),V=y.material;if(Array.isArray(V)){let q=z.groups;for(let k=0,j=q.length;k<j;k++){let Q=q[k],K=V[Q.materialIndex];if(K&&K.visible){let ge=T(y,K,I,L);y.onBeforeShadow(i,y,f,w,z,ge,Q),i.renderBufferDirect(w,null,z,ge,y,Q),y.onAfterShadow(i,y,f,w,z,ge,Q)}}}else if(V.visible){let q=T(y,V,I,L);y.onBeforeShadow(i,y,f,w,z,q,null),i.renderBufferDirect(w,null,z,q,y,null),y.onAfterShadow(i,y,f,w,z,q,null)}}let R=y.children;for(let z=0,V=R.length;z<V;z++)E(R[z],f,w,I,P,L)}function b(y){y.target.removeEventListener("dispose",b);for(let w in c){let I=c[w],P=y.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function ag(i,e){function t(){let C=!1,W=new $e,ee=null,ne=new $e(0,0,0,0);return{setMask:function(ce){ee!==ce&&!C&&(i.colorMask(ce,ce,ce,ce),ee=ce)},setLocked:function(ce){C=ce},setClear:function(ce,he,Ce,te,Ue){Ue===!0&&(ce*=te,he*=te,Ce*=te),W.set(ce,he,Ce,te),ne.equals(W)===!1&&(i.clearColor(ce,he,Ce,te),ne.copy(W))},reset:function(){C=!1,ee=null,ne.set(-1,0,0,0)}}}function n(){let C=!1,W=!1,ee=null,ne=null,ce=null;return{setReversed:function(he){if(W!==he){let Ce=e.get("EXT_clip_control");he?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),W=he;let te=ce;ce=null,this.setClear(te)}},getReversed:function(){return W},setTest:function(he){he?pe(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(he){ee!==he&&!C&&(i.depthMask(he),ee=he)},setFunc:function(he){if(W&&(he=Wc[he]),ne!==he){switch(he){case fr:i.depthFunc(i.NEVER);break;case dr:i.depthFunc(i.ALWAYS);break;case pr:i.depthFunc(i.LESS);break;case Ni:i.depthFunc(i.LEQUAL);break;case mr:i.depthFunc(i.EQUAL);break;case gr:i.depthFunc(i.GEQUAL);break;case Ar:i.depthFunc(i.GREATER);break;case vr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=he}},setLocked:function(he){C=he},setClear:function(he){ce!==he&&(ce=he,W&&(he=1-he),i.clearDepth(he))},reset:function(){C=!1,ee=null,ne=null,ce=null,W=!1}}}function s(){let C=!1,W=null,ee=null,ne=null,ce=null,he=null,Ce=null,te=null,Ue=null;return{setTest:function(Se){C||(Se?pe(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(Se){W!==Se&&!C&&(i.stencilMask(Se),W=Se)},setFunc:function(Se,ue,Oe){(ee!==Se||ne!==ue||ce!==Oe)&&(i.stencilFunc(Se,ue,Oe),ee=Se,ne=ue,ce=Oe)},setOp:function(Se,ue,Oe){(he!==Se||Ce!==ue||te!==Oe)&&(i.stencilOp(Se,ue,Oe),he=Se,Ce=ue,te=Oe)},setLocked:function(Se){C=Se},setClear:function(Se){Ue!==Se&&(i.clearStencil(Se),Ue=Se)},reset:function(){C=!1,W=null,ee=null,ne=null,ce=null,he=null,Ce=null,te=null,Ue=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},m={},u={},g=new WeakMap,A=[],M=null,p=!1,d=null,S=null,T=null,E=null,b=null,y=null,f=null,w=new Fe(0,0,0),I=0,P=!1,L=null,O=null,R=null,z=null,V=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,j=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Q)[1]),k=j>=1):Q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),k=j>=2);let K=null,ge={},Ae=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),J=new $e().fromArray(Ae),de=new $e().fromArray(Ge);function xe(C,W,ee,ne){let ce=new Uint8Array(4),he=i.createTexture();i.bindTexture(C,he),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<ee;Ce++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(W,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(W+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return he}let _e={};_e[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),_e[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_e[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(Ni),it(!1),tn(yo),pe(i.CULL_FACE),ht(pi);function pe(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Ne(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function ft(C,W){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===W&&u[i.READ_FRAMEBUFFER]===W?!1:(i.bindFramebuffer(i.FRAMEBUFFER,W),u[i.DRAW_FRAMEBUFFER]=W,u[i.READ_FRAMEBUFFER]=W,!0):u[C]===W?!1:(i.bindFramebuffer(C,W),u[C]=W,!0)}function be(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function qe(C,W){let ee=A,ne=!1;if(C){ee=g.get(W),ee===void 0&&(ee=[],g.set(W,ee));let ce=C.textures;if(ee.length!==ce.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Ce=ce.length;he<Ce;he++)ee[he]=i.COLOR_ATTACHMENT0+he;ee.length=ce.length,ne=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,ne=!0);ne&&i.drawBuffers(ee)}function nt(C){return M!==C?(i.useProgram(C),M=C,!0):!1}let Ve={[mi]:i.FUNC_ADD,[dc]:i.FUNC_SUBTRACT,[pc]:i.FUNC_REVERSE_SUBTRACT};Ve[mc]=i.MIN,Ve[gc]=i.MAX;let Mt={[Ac]:i.ZERO,[vc]:i.ONE,[xc]:i.SRC_COLOR,[Eo]:i.SRC_ALPHA,[_c]:i.SRC_ALPHA_SATURATE,[Sc]:i.DST_COLOR,[Mc]:i.DST_ALPHA,[yc]:i.ONE_MINUS_SRC_COLOR,[_o]:i.ONE_MINUS_SRC_ALPHA,[Ec]:i.ONE_MINUS_DST_COLOR,[wc]:i.ONE_MINUS_DST_ALPHA,[bc]:i.CONSTANT_COLOR,[Tc]:i.ONE_MINUS_CONSTANT_COLOR,[Cc]:i.CONSTANT_ALPHA,[Pc]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(C,W,ee,ne,ce,he,Ce,te,Ue,Se){if(C===pi){p===!0&&(Ne(i.BLEND),p=!1);return}if(p===!1&&(pe(i.BLEND),p=!0),C!==fc){if(C!==d||Se!==P){if((S!==mi||b!==mi)&&(i.blendEquation(i.FUNC_ADD),S=mi,b=mi),Se)switch(C){case Xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mo:i.blendFunc(i.ONE,i.ONE);break;case wo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case So:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pe("WebGLState: Invalid blending: ",C);break}else switch(C){case Xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wo:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case So:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",C);break}T=null,E=null,y=null,f=null,w.set(0,0,0),I=0,d=C,P=Se}return}ce=ce||W,he=he||ee,Ce=Ce||ne,(W!==S||ce!==b)&&(i.blendEquationSeparate(Ve[W],Ve[ce]),S=W,b=ce),(ee!==T||ne!==E||he!==y||Ce!==f)&&(i.blendFuncSeparate(Mt[ee],Mt[ne],Mt[he],Mt[Ce]),T=ee,E=ne,y=he,f=Ce),(te.equals(w)===!1||Ue!==I)&&(i.blendColor(te.r,te.g,te.b,Ue),w.copy(te),I=Ue),d=C,P=!1}function Xt(C,W){C.side===Vt?Ne(i.CULL_FACE):pe(i.CULL_FACE);let ee=C.side===yt;W&&(ee=!ee),it(ee),C.blending===Xi&&C.transparent===!1?ht(pi):ht(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ne=C.stencilWrite;o.setTest(ne),ne&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ut(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(C){L!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),L=C)}function tn(C){C!==cc?(pe(i.CULL_FACE),C!==O&&(C===yo?i.cullFace(i.BACK):C===hc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),O=C}function wt(C){C!==R&&(k&&i.lineWidth(C),R=C)}function Ut(C,W,ee){C?(pe(i.POLYGON_OFFSET_FILL),(z!==W||V!==ee)&&(z=W,V=ee,a.getReversed()&&(W=-W,ee=-ee),i.polygonOffset(W,ee))):Ne(i.POLYGON_OFFSET_FILL)}function Yt(C){C?pe(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function Jt(C){C===void 0&&(C=i.TEXTURE0+q-1),K!==C&&(i.activeTexture(C),K=C)}function B(C,W,ee){ee===void 0&&(K===null?ee=i.TEXTURE0+q-1:ee=K);let ne=ge[ee];ne===void 0&&(ne={type:void 0,texture:void 0},ge[ee]=ne),(ne.type!==C||ne.texture!==W)&&(K!==ee&&(i.activeTexture(ee),K=ee),i.bindTexture(C,W||_e[C]),ne.type=C,ne.texture=W)}function qt(){let C=ge[K];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(C){Pe("WebGLState:",C)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(C){Pe("WebGLState:",C)}}function re(){try{i.texSubImage2D(...arguments)}catch(C){Pe("WebGLState:",C)}}function mt(){try{i.texSubImage3D(...arguments)}catch(C){Pe("WebGLState:",C)}}function Te(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Pe("WebGLState:",C)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Pe("WebGLState:",C)}}function _(){try{i.texStorage2D(...arguments)}catch(C){Pe("WebGLState:",C)}}function v(){try{i.texStorage3D(...arguments)}catch(C){Pe("WebGLState:",C)}}function N(){try{i.texImage2D(...arguments)}catch(C){Pe("WebGLState:",C)}}function $(){try{i.texImage3D(...arguments)}catch(C){Pe("WebGLState:",C)}}function Z(C){return m[C]!==void 0?m[C]:i.getParameter(C)}function ie(C,W){m[C]!==W&&(i.pixelStorei(C,W),m[C]=W)}function ae(C){J.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),J.copy(C))}function X(C){de.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),de.copy(C))}function Y(C,W){let ee=c.get(W);ee===void 0&&(ee=new WeakMap,c.set(W,ee));let ne=ee.get(C);ne===void 0&&(ne=i.getUniformBlockIndex(W,C.name),i.uniformBlockBinding(W,ne,ne),ee.set(C,ne))}function se(C,W,ee){let ce=c.get(W).get(C);l[ce]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,ce,ee),l[ce]=ee)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},K=null,ge={},u={},l={},g=new WeakMap,A=[],M=null,p=!1,d=null,S=null,T=null,E=null,b=null,y=null,f=null,w=new Fe(0,0,0),I=0,P=!1,L=null,O=null,R=null,z=null,V=null,J.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Ne,bindFramebuffer:ft,getBoundFramebuffer:be,drawBuffers:qe,useProgram:nt,setBlending:ht,setMaterial:Xt,setFlipSided:it,setCullFace:tn,setLineWidth:wt,setPolygonOffset:Ut,setScissorTest:Yt,activeTexture:Jt,bindTexture:B,unbindTexture:qt,compressedTexImage2D:st,compressedTexImage3D:rt,texImage2D:N,texImage3D:$,pixelStorei:ie,getParameter:Z,updateUBOMapping:Y,uniformBlockBinding:se,texStorage2D:_,texStorage3D:v,texSubImage2D:re,texSubImage3D:mt,compressedTexSubImage2D:Te,compressedTexSubImage3D:Le,scissor:ae,viewport:X,reset:ve}}function og(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,h=new WeakMap,m=new Set,u,g=new WeakMap,A=new Set,M=new FinalizationRegistry(_=>A.delete(_)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(_,v){return p?new OffscreenCanvas(_,v):ls("canvas")}function S(_,v,N){let $=1,Z=Le(_);if((Z.width>N||Z.height>N)&&($=N/Math.max(Z.width,Z.height)),$<1)if(typeof HTMLImageElement!="undefined"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&_ instanceof ImageBitmap||typeof VideoFrame!="undefined"&&_ instanceof VideoFrame){let ie=Math.floor($*Z.width),ae=Math.floor($*Z.height);u===void 0&&(u=d(ie,ae));let X=v?d(ie,ae):u;return X.width=ie,X.height=ae,X.getContext("2d").drawImage(_,0,0,ie,ae),Re("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ie+"x"+ae+")."),X}else return"data"in _&&Re("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),_;return _}function T(_){return _.type===en&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:_.generateMipmaps}function E(_){i.generateMipmap(_)}function b(_){return _.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?i.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(_,v,N,$,Z,ie=!1){if(_!==null){if(i[_]!==void 0)return i[_];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let ae;$&&(ae=e.get("EXT_texture_norm16"),ae||Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=v;if(v===i.RED&&(N===i.FLOAT&&(X=i.R32F),N===i.HALF_FLOAT&&(X=i.R16F),N===i.UNSIGNED_BYTE&&(X=i.R8),N===i.UNSIGNED_SHORT&&ae&&(X=ae.R16_EXT),N===i.SHORT&&ae&&(X=ae.R16_SNORM_EXT)),v===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.R8UI),N===i.UNSIGNED_SHORT&&(X=i.R16UI),N===i.UNSIGNED_INT&&(X=i.R32UI),N===i.BYTE&&(X=i.R8I),N===i.SHORT&&(X=i.R16I),N===i.INT&&(X=i.R32I)),v===i.RG&&(N===i.FLOAT&&(X=i.RG32F),N===i.HALF_FLOAT&&(X=i.RG16F),N===i.UNSIGNED_BYTE&&(X=i.RG8),N===i.UNSIGNED_SHORT&&ae&&(X=ae.RG16_EXT),N===i.SHORT&&ae&&(X=ae.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.RG8UI),N===i.UNSIGNED_SHORT&&(X=i.RG16UI),N===i.UNSIGNED_INT&&(X=i.RG32UI),N===i.BYTE&&(X=i.RG8I),N===i.SHORT&&(X=i.RG16I),N===i.INT&&(X=i.RG32I)),v===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.RGB8UI),N===i.UNSIGNED_SHORT&&(X=i.RGB16UI),N===i.UNSIGNED_INT&&(X=i.RGB32UI),N===i.BYTE&&(X=i.RGB8I),N===i.SHORT&&(X=i.RGB16I),N===i.INT&&(X=i.RGB32I)),v===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),N===i.UNSIGNED_INT&&(X=i.RGBA32UI),N===i.BYTE&&(X=i.RGBA8I),N===i.SHORT&&(X=i.RGBA16I),N===i.INT&&(X=i.RGBA32I)),v===i.RGB&&(N===i.UNSIGNED_SHORT&&ae&&(X=ae.RGB16_EXT),N===i.SHORT&&ae&&(X=ae.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),v===i.RGBA){let Y=ie?os:We.getTransfer(Z);N===i.FLOAT&&(X=i.RGBA32F),N===i.HALF_FLOAT&&(X=i.RGBA16F),N===i.UNSIGNED_BYTE&&(X=Y===Je?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&ae&&(X=ae.RGBA16_EXT),N===i.SHORT&&ae&&(X=ae.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function f(_,v){let N;return _?v===null||v===hn||v===Ai?N=i.DEPTH24_STENCIL8:v===en?N=i.DEPTH32F_STENCIL8:v===Yi&&(N=i.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===hn||v===Ai?N=i.DEPTH_COMPONENT24:v===en?N=i.DEPTH_COMPONENT32F:v===Yi&&(N=i.DEPTH_COMPONENT16),N}function w(_,v){return T(_)===!0||_.isFramebufferTexture&&_.minFilter!==lt&&_.minFilter!==St?Math.log2(Math.max(v.width,v.height))+1:_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?v.mipmaps.length:1}function I(_){let v=new WeakRef(_);n.get(_).__ref=v,A.add(v),M.register(_,v,v)}function P(_){let v=n.get(_).__ref;v!==void 0&&(A.delete(v),M.unregister(v))}function L(_){R(_.target)}function O(_){z(_.target)}function R(_){_.removeEventListener("dispose",L),P(_),q(_),_.isVideoTexture&&h.delete(_),_.isHTMLTexture&&m.delete(_)}function z(_){_.removeEventListener("dispose",O),P(_),j(_)}function V(){for(let _ of A){let v=_.deref();v!==void 0&&(v.isRenderTarget===!0?z(v):R(v))}A.clear(),m.clear()}function q(_){let v=n.get(_);if(v.__webglInit===void 0)return;let N=_.source,$=g.get(N);if($){let Z=$[v.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&k(_),Object.keys($).length===0&&g.delete(N)}n.remove(_)}function k(_){let v=n.get(_);i.deleteTexture(v.__webglTexture);let N=_.source,$=g.get(N);delete $[v.__cacheKey],a.memory.textures--}function j(_){let v=n.get(_);v.__depthDisposeCallback&&v.__depthDisposeCallback();let N=_.depthTexture;if(N&&N.renderTarget===_&&R(N),_.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(v.__webglFramebuffer[Z]))for(let ie=0;ie<v.__webglFramebuffer[Z].length;ie++)i.deleteFramebuffer(v.__webglFramebuffer[Z][ie]);else i.deleteFramebuffer(v.__webglFramebuffer[Z]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Z])}else{if(Array.isArray(v.__webglFramebuffer))for(let Z=0;Z<v.__webglFramebuffer.length;Z++)i.deleteFramebuffer(v.__webglFramebuffer[Z]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Z=0;Z<v.__webglColorRenderbuffer.length;Z++)v.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Z]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let $=_.textures;for(let Z=0,ie=$.length;Z<ie;Z++){let ae=n.get($[Z]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),a.memory.textures--),n.remove($[Z])}n.remove(_)}let Q=0;function K(){Q=0}function ge(){return Q}function Ae(_){Q=_}function Ge(){let _=Q;return _>=s.maxTextures&&Re("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,_}function J(_){let v=[];return v.push(_.wrapS),v.push(_.wrapT),v.push(_.wrapR||0),v.push(_.magFilter),v.push(_.minFilter),v.push(_.anisotropy),v.push(_.internalFormat),v.push(_.format),v.push(_.type),v.push(_.generateMipmaps),v.push(_.mipmapsAutoUpdate),v.push(_.premultiplyAlpha),v.push(_.flipY),v.push(_.unpackAlignment),v.push(_.colorSpace),v.join()}function de(_,v){let N=n.get(_);if(_.isVideoTexture&&mt(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&N.__version!==_.version){let $=_.image;if($===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(N,_,v);return}}else _.isExternalTexture&&(N.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+v)}function xe(_,v){let N=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&N.__version!==_.version){ht(N,_,v);return}else _.isExternalTexture&&(N.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+v)}function _e(_,v){let N=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&N.__version!==_.version){ht(N,_,v);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+v)}function pe(_,v){let N=n.get(_);if(_.version>0&&N.__version!==_.version){Xt(N,_,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+v)}let Ne={[Fi]:i.REPEAT,[mn]:i.CLAMP_TO_EDGE,[xr]:i.MIRRORED_REPEAT},ft={[lt]:i.NEAREST,[Wr]:i.NEAREST_MIPMAP_NEAREST,[No]:i.NEAREST_MIPMAP_LINEAR,[St]:i.LINEAR,[Bc]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},be={[Fc]:i.NEVER,[Wo]:i.ALWAYS,[Uc]:i.LESS,[Vo]:i.LEQUAL,[Oc]:i.EQUAL,[Qo]:i.GEQUAL,[zc]:i.GREATER,[Hc]:i.NOTEQUAL};function qe(_,v){let N=v.magFilter,$=v.minFilter;if(v.type===en&&v.format!==xn&&v.format!==Sn&&e.has("OES_texture_float_linear")===!1&&((N!==lt||$!==lt&&$!==Wr)&&gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=lt,$=$!==lt&&$!==St&&v.mipmaps.length>0?Wr:lt),i.texParameteri(_,i.TEXTURE_WRAP_S,Ne[v.wrapS]),i.texParameteri(_,i.TEXTURE_WRAP_T,Ne[v.wrapT]),(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)&&i.texParameteri(_,i.TEXTURE_WRAP_R,Ne[v.wrapR]),i.texParameteri(_,i.TEXTURE_MAG_FILTER,ft[N]),i.texParameteri(_,i.TEXTURE_MIN_FILTER,ft[$]),v.compareFunction&&(i.texParameteri(_,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(_,i.TEXTURE_COMPARE_FUNC,be[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===lt||v.minFilter!==No&&v.minFilter!==gi||v.type===en&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(_,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function nt(_,v){let N=!1;_.__webglInit===void 0&&(_.__webglInit=!0,v.addEventListener("dispose",L),I(v));let $=v.source,Z=g.get($);Z===void 0&&(Z={},g.set($,Z));let ie=J(v);if(ie!==_.__cacheKey){Z[ie]===void 0&&(Z[ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),Z[ie].usedTimes++;let ae=Z[_.__cacheKey];ae!==void 0&&(Z[_.__cacheKey].usedTimes--,ae.usedTimes===0&&k(v)),_.__cacheKey=ie,_.__webglTexture=Z[ie].texture}return N}function Ve(_,v,N){return Math.floor(Math.floor(_/N)/v)}function Mt(_,v,N,$){let ie=_.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,N,$,v.data);else{ie.sort((ve,C)=>ve.start-C.start);let ae=0;for(let ve=1;ve<ie.length;ve++){let C=ie[ae],W=ie[ve],ee=C.start+C.count,ne=Ve(W.start,v.width,4),ce=Ve(C.start,v.width,4);W.start<=ee+1&&ne===ce&&Ve(W.start+W.count-1,v.width,4)===ne?C.count=Math.max(C.count,W.start+W.count-C.start):(++ae,ie[ae]=W)}ie.length=ae+1;let X=t.getParameter(i.UNPACK_ROW_LENGTH),Y=t.getParameter(i.UNPACK_SKIP_PIXELS),se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let ve=0,C=ie.length;ve<C;ve++){let W=ie[ve],ee=Math.floor(W.start/4),ne=Math.ceil(W.count/4),ce=ee%v.width,he=Math.floor(ee/v.width),Ce=ne,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,he),t.texSubImage2D(i.TEXTURE_2D,0,ce,he,Ce,te,N,$,v.data)}_.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,X),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,se)}}function ht(_,v,N){let $=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&($=i.TEXTURE_3D);let Z=nt(_,v),ie=v.source;t.bindTexture($,_.__webglTexture,i.TEXTURE0+N);let ae=n.get(ie);if(ie.version!==ae.__version||Z===!0){if(t.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap!="undefined"&&v.image instanceof ImageBitmap)===!1){let te=We.getPrimaries(We.workingColorSpace),Ue=v.colorSpace===Fn?null:We.getPrimaries(v.colorSpace),Se=v.colorSpace===Fn||te===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let Y=S(v.image,!1,s.maxTextureSize);Y=Te(v,Y);let se=r.convert(v.format,v.colorSpace),ve=r.convert(v.type),C=y(v.internalFormat,se,ve,v.normalized,v.colorSpace,v.isVideoTexture);qe($,v);let W,ee=v.mipmaps,ne=v.isVideoTexture!==!0,ce=ae.__version===void 0||Z===!0,he=ie.dataReady,Ce=w(v,Y);if(v.isDepthTexture)C=f(v.format===Sn,v.type),ce&&(ne?t.texStorage2D(i.TEXTURE_2D,1,C,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,C,Y.width,Y.height,0,se,ve,null));else if(v.isDataTexture)if(ee.length>0){ne&&ce&&t.texStorage2D(i.TEXTURE_2D,Ce,C,ee[0].width,ee[0].height);for(let te=0,Ue=ee.length;te<Ue;te++)W=ee[te],ne?he&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,W.width,W.height,se,ve,W.data):t.texImage2D(i.TEXTURE_2D,te,C,W.width,W.height,0,se,ve,W.data);v.generateMipmaps=!1}else ne?(ce&&t.texStorage2D(i.TEXTURE_2D,Ce,C,Y.width,Y.height),he&&Mt(v,Y,se,ve)):t.texImage2D(i.TEXTURE_2D,0,C,Y.width,Y.height,0,se,ve,Y.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ne&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,C,ee[0].width,ee[0].height,Y.depth);for(let te=0,Ue=ee.length;te<Ue;te++)if(W=ee[te],v.format!==un)if(se!==null)if(ne){if(he)if(v.layerUpdates.size>0){let Se=Ko(W.width,W.height,v.format,v.type);for(let ue of v.layerUpdates){let Oe=W.data.subarray(ue*Se/W.data.BYTES_PER_ELEMENT,(ue+1)*Se/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,ue,W.width,W.height,1,se,Oe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,W.width,W.height,Y.depth,se,W.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,C,W.width,W.height,Y.depth,0,W.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,W.width,W.height,Y.depth,se,ve,W.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,C,W.width,W.height,Y.depth,0,se,ve,W.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ne&&ce&&t.texStorage2D(i.TEXTURE_2D,Ce,C,ee[0].width,ee[0].height);for(let te=0,Ue=ee.length;te<Ue;te++)W=ee[te],v.format!==un?se!==null?ne?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,W.width,W.height,se,W.data):t.compressedTexImage2D(i.TEXTURE_2D,te,C,W.width,W.height,0,W.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?he&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,W.width,W.height,se,ve,W.data):t.texImage2D(i.TEXTURE_2D,te,C,W.width,W.height,0,se,ve,W.data)}else if(v.isDataArrayTexture)if(ne){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,C,Y.width,Y.height,Y.depth),he)if(v.layerUpdates.size>0){let te=Ko(Y.width,Y.height,v.format,v.type);for(let Ue of v.layerUpdates){let Se=Y.data.subarray(Ue*te/Y.data.BYTES_PER_ELEMENT,(Ue+1)*te/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,Y.width,Y.height,1,se,ve,Se)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,se,ve,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,Y.width,Y.height,Y.depth,0,se,ve,Y.data);else if(v.isData3DTexture)ne?(ce&&t.texStorage3D(i.TEXTURE_3D,Ce,C,Y.width,Y.height,Y.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,se,ve,Y.data)):t.texImage3D(i.TEXTURE_3D,0,C,Y.width,Y.height,Y.depth,0,se,ve,Y.data);else if(v.isFramebufferTexture){if(ce)if(ne)t.texStorage2D(i.TEXTURE_2D,Ce,C,Y.width,Y.height);else{let te=Y.width,Ue=Y.height;for(let Se=0;Se<Ce;Se++)t.texImage2D(i.TEXTURE_2D,Se,C,te,Ue,0,se,ve,null),te>>=1,Ue>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==te){te.appendChild(Y),m.add(v),te.onpaint=Oe=>{let dt=Oe.changedElements;for(let nn of m)dt.includes(nn.image)&&(nn.needsUpdate=!0)},te.requestPaint();return}let Ue;try{Ue=te.getElementImageDefaultSize(Y)}catch(Oe){if(Oe.name!=="InvalidStateError")throw Oe;te.requestPaint();return}let Se=Math.ceil(Ue.width),ue=Math.ceil(Ue.height);if(Se===0||ue===0)return;(ce||_.__width!==Se||_.__height!==ue)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Se,ue,0,i.RGBA,i.UNSIGNED_BYTE,null),_.__width=Se,_.__height=ue),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:Se,height:ue}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ne&&ce){let te=Le(ee[0]);t.texStorage2D(i.TEXTURE_2D,Ce,C,te.width,te.height)}for(let te=0,Ue=ee.length;te<Ue;te++)W=ee[te],ne?he&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,se,ve,W):t.texImage2D(i.TEXTURE_2D,te,C,se,ve,W);v.generateMipmaps=!1}else if(ne){if(ce){let te=Le(Y);t.texStorage2D(i.TEXTURE_2D,Ce,C,te.width,te.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se,ve,Y)}else t.texImage2D(i.TEXTURE_2D,0,C,se,ve,Y);T(v)&&v.mipmapsAutoUpdate===!0&&E($),ae.__version=ie.version,v.onUpdate&&v.onUpdate(v)}_.__version=v.version}function Xt(_,v,N){if(v.image.length!==6)return;let $=nt(_,v),Z=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+N);let ie=n.get(Z);if(Z.version!==ie.__version||$===!0){t.activeTexture(i.TEXTURE0+N);let ae=We.getPrimaries(We.workingColorSpace),X=v.colorSpace===Fn?null:We.getPrimaries(v.colorSpace),Y=v.colorSpace===Fn||ae===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let se=v.isCompressedTexture||v.image[0].isCompressedTexture,ve=v.image[0]&&v.image[0].isDataTexture,C=[];for(let ue=0;ue<6;ue++)!se&&!ve?C[ue]=S(v.image[ue],!0,s.maxCubemapSize):C[ue]=ve?v.image[ue].image:v.image[ue],C[ue]=Te(v,C[ue]);let W=C[0],ee=r.convert(v.format,v.colorSpace),ne=r.convert(v.type),ce=y(v.internalFormat,ee,ne,v.normalized,v.colorSpace),he=v.isVideoTexture!==!0,Ce=ie.__version===void 0||$===!0,te=Z.dataReady,Ue=w(v,W);qe(i.TEXTURE_CUBE_MAP,v);let Se;if(v.isDepthTexture){if(ce=f(v.format===Sn,v.type),Ce)if(he)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ce,W.width,W.height);else for(let ue=0;ue<6;ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ce,W.width,W.height,0,ee,ne,null)}else if(se){he&&Ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,ce,W.width,W.height);for(let ue=0;ue<6;ue++){Se=C[ue].mipmaps;for(let Oe=0;Oe<Se.length;Oe++){let dt=Se[Oe];v.format!==un?ee!==null?he?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe,0,0,dt.width,dt.height,ee,dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe,ce,dt.width,dt.height,0,dt.data):Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe,0,0,dt.width,dt.height,ee,ne,dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe,ce,dt.width,dt.height,0,ee,ne,dt.data)}}}else{if(Se=v.mipmaps,he&&Ce){Se.length>0&&Ue++;let ue=Le(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,ce,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(ve){he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,C[ue].width,C[ue].height,ee,ne,C[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ce,C[ue].width,C[ue].height,0,ee,ne,C[ue].data);for(let Oe=0;Oe<Se.length;Oe++){let nn=Se[Oe].image[ue].image;he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe+1,0,0,nn.width,nn.height,ee,ne,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe+1,ce,nn.width,nn.height,0,ee,ne,nn.data)}}else{he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ee,ne,C[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ce,ee,ne,C[ue]);for(let Oe=0;Oe<Se.length;Oe++){let dt=Se[Oe];he?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe+1,0,0,ee,ne,dt.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe+1,ce,ee,ne,dt.image[ue])}}}T(v)&&v.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),ie.__version=Z.version,v.onUpdate&&v.onUpdate(v)}_.__version=v.version}function it(_,v,N,$,Z,ie){let ae=r.convert(N.format,N.colorSpace),X=r.convert(N.type),Y=y(N.internalFormat,ae,X,N.normalized,N.colorSpace),se=n.get(v),ve=n.get(N);if(ve.__renderTarget=v,!se.__hasExternalTextures){let C=Math.max(1,v.width>>ie),W=Math.max(1,v.height>>ie);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,ie,Y,C,W,v.depth,0,ae,X,null):t.texImage2D(Z,ie,Y,C,W,0,ae,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,_),re(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Z,ve.__webglTexture,0,rt(v)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,Z,ve.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function tn(_,v,N){if(i.bindRenderbuffer(i.RENDERBUFFER,_),v.depthBuffer){let $=v.depthTexture,Z=$&&$.isDepthTexture?$.type:null,ie=f(v.stencilBuffer,Z),ae=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;re(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(v),ie,v.width,v.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(v),ie,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ie,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,_)}else{let $=v.textures;for(let Z=0;Z<$.length;Z++){let ie=$[Z],ae=r.convert(ie.format,ie.colorSpace),X=r.convert(ie.type),Y=y(ie.internalFormat,ae,X,ie.normalized,ie.colorSpace);re(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(v),Y,v.width,v.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(v),Y,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Y,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(_,v,N){let $=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,_),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(v.depthTexture);Z.__renderTarget=v;let ie=$?v.depthTexture.image[0]:v.depthTexture.image;(!Z.__webglTexture||ie.width!==v.width||ie.height!==v.height)&&(ie.width=v.width,ie.height=v.height,v.depthTexture.needsUpdate=!0),$?pe(v.depthTexture,0):de(v.depthTexture,0);let ae=Z.__webglTexture,X=rt(v),Y=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,se=v.depthTexture.format===Sn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===xn)re(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,Y,ae,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,se,Y,ae,0);else if(v.depthTexture.format===Sn)re(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,Y,ae,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,se,Y,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ut(_){let v=n.get(_),N=_.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==_.depthTexture){let $=_.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),$){let Z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,$.removeEventListener("dispose",Z)};$.addEventListener("dispose",Z),v.__depthDisposeCallback=Z}v.__boundDepthTexture=$}if(_.depthTexture&&!v.__autoAllocateDepthBuffer)if(N)for(let $=0;$<6;$++)wt(v.__webglFramebuffer[$],_,$);else _.texture.mipmaps.length>0?wt(v.__webglFramebuffer[0],_,0):wt(v.__webglFramebuffer,_,0);else if(N){v.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[$]),v.__webglDepthbuffer[$]===void 0)v.__webglDepthbuffer[$]=i.createRenderbuffer(),tn(v.__webglDepthbuffer[$],_,!1);else{let Z=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=v.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,ie)}}else if(_.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),tn(v.__webglDepthbuffer,_,!1);else{let Z=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(_,v,N){let $=n.get(_);v!==void 0&&it($.__webglFramebuffer,_,_.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Ut(_)}function Jt(_){let v=_.texture,N=n.get(_),$=n.get(v);_.addEventListener("dispose",O),I(_);let Z=_.textures,ie=_.isWebGLCubeRenderTarget===!0,ae=Z.length>1;if(ae||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=v.version,a.memory.textures++),ie){N.__webglFramebuffer=[];for(let X=0;X<6;X++)if(v.mipmaps.length>0){N.__webglFramebuffer[X]=[];for(let Y=0;Y<v.mipmaps.length;Y++)N.__webglFramebuffer[X][Y]=i.createFramebuffer()}else N.__webglFramebuffer[X]=i.createFramebuffer()}else{if(v.mipmaps.length>0){N.__webglFramebuffer=[];for(let X=0;X<v.mipmaps.length;X++)N.__webglFramebuffer[X]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(ae)for(let X=0,Y=Z.length;X<Y;X++){let se=n.get(Z[X]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),a.memory.textures++)}if(_.samples>0&&re(_)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let X=0;X<Z.length;X++){let Y=Z[X];N.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[X]);let se=r.convert(Y.format,Y.colorSpace),ve=r.convert(Y.type),C=y(Y.internalFormat,se,ve,Y.normalized,Y.colorSpace,_.isXRRenderTarget===!0),W=rt(_);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,C,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,N.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),_.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),tn(N.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),qe(i.TEXTURE_CUBE_MAP,v);for(let X=0;X<6;X++)if(v.mipmaps.length>0)for(let Y=0;Y<v.mipmaps.length;Y++)it(N.__webglFramebuffer[X][Y],_,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,Y);else it(N.__webglFramebuffer[X],_,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);T(v)?E(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let X=0,Y=Z.length;X<Y;X++){let se=Z[X],ve=n.get(se),C=i.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(C=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,ve.__webglTexture),qe(C,se),it(N.__webglFramebuffer,_,se,i.COLOR_ATTACHMENT0+X,C,0),T(se)&&E(C)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(X=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,$.__webglTexture),qe(X,v),v.mipmaps.length>0)for(let Y=0;Y<v.mipmaps.length;Y++)it(N.__webglFramebuffer[Y],_,v,i.COLOR_ATTACHMENT0,X,Y);else it(N.__webglFramebuffer,_,v,i.COLOR_ATTACHMENT0,X,0);T(v)?E(X):v.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}_.depthBuffer&&Ut(_)}function B(_){let v=_.textures;for(let N=0,$=v.length;N<$;N++){let Z=v[N];if(T(Z)&&Z.mipmapsAutoUpdate===!0){let ie=b(_),ae=n.get(Z).__webglTexture;t.bindTexture(ie,ae),E(ie),t.unbindTexture()}}}let qt=[];function st(_){if(_.samples>0){if(re(_)===!1){let v=_.textures,N=_.width,$=_.height,Z=i.COLOR_BUFFER_BIT,ie=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=n.get(_),X=v.length>1;if(X)for(let se=0;se<v.length;se++)t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let se=0;se<v.length;se++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ae.__webglColorRenderbuffer[se]);let ve=n.get(v[se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,N,$,0,0,N,$,Z,i.NEAREST),l===!0&&(qt.length=0,qt.push(i.COLOR_ATTACHMENT0+se),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&qt.push(ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let se=0;se<v.length;se++){t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,ae.__webglColorRenderbuffer[se]);let ve=n.get(v[se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&l){let v=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function rt(_){return Math.min(s.maxSamples,_.samples)}function re(_){let v=n.get(_);return _.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function mt(_){let v=a.render.frame;h.get(_)!==v&&(h.set(_,v),_.update())}function Te(_,v){let N=_.colorSpace,$=_.format,Z=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||N!==hi&&N!==Fn&&(We.getTransfer(N)===Je?($!==un||Z!==Ft)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",N)),v}function Le(_){return typeof HTMLImageElement!="undefined"&&_ instanceof HTMLImageElement?(c.width=_.naturalWidth||_.width,c.height=_.naturalHeight||_.height):typeof VideoFrame!="undefined"&&_ instanceof VideoFrame?(c.width=_.displayWidth,c.height=_.displayHeight):(c.width=_.width,c.height=_.height),c}this.allocateTextureUnit=Ge,this.resetTextureUnits=K,this.getTextureUnits=ge,this.setTextureUnits=Ae,this.setTexture2D=de,this.setTexture2DArray=xe,this.setTexture3D=_e,this.setTextureCube=pe,this.rebindTextures=Yt,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=it,this.useMultisampledRTT=re,this.dispose=V}function lg(i,e){function t(n,s=Fn){let r,a=We.getTransfer(s);if(n===Ft)return i.UNSIGNED_BYTE;if(n===Yr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fo)return i.BYTE;if(n===Uo)return i.SHORT;if(n===Yi)return i.UNSIGNED_SHORT;if(n===Xr)return i.INT;if(n===hn)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===Qt)return i.HALF_FLOAT;if(n===Ho)return i.ALPHA;if(n===Go)return i.RGB;if(n===un)return i.RGBA;if(n===xn)return i.DEPTH_COMPONENT;if(n===Sn)return i.DEPTH_STENCIL;if(n===ko)return i.RED;if(n===qr)return i.RED_INTEGER;if(n===ei)return i.RG;if(n===Zr)return i.RG_INTEGER;if(n===jr)return i.RGBA_INTEGER;if(n===_s||n===bs||n===Ts||n===Cs)if(a===Je)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_s)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ts)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_s)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ts)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kr||n===$r||n===ea||n===ta)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$r)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===na||n===ia||n===sa||n===ra||n===aa||n===Ps||n===oa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===na||n===ia)return a===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ra)return r.COMPRESSED_R11_EAC;if(n===aa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ps)return r.COMPRESSED_RG11_EAC;if(n===oa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===la||n===ca||n===ha||n===ua||n===fa||n===da||n===pa||n===ma||n===ga||n===Aa||n===va||n===xa||n===ya||n===Ma)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===la)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ca)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ha)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ua)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===da)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ma)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ga)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Aa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===va)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xa)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ya)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ma)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wa||n===Sa||n===Ea)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wa)return a===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ea)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_a||n===ba||n===Ds||n===Ta)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ds)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ta)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ai?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hg=`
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

}`,dl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new gs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nt({vertexShader:cg,fragmentShader:hg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pl=class extends yn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,u=null,g=null,A=null,M=typeof XRWebGLBinding!="undefined",p=new dl,d={},S=t.getContextAttributes(),T=null,E=null,b=[],y=[],f=new Be,w=null,I=null,P=new It;P.viewport=new $e;let L=new It;L.viewport=new $e;let O=[P,L],R=new Vr,z=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let de=b[J];return de===void 0&&(de=new Hi,b[J]=de),de.getTargetRaySpace()},this.getControllerGrip=function(J){let de=b[J];return de===void 0&&(de=new Hi,b[J]=de),de.getGripSpace()},this.getHand=function(J){let de=b[J];return de===void 0&&(de=new Hi,b[J]=de),de.getHandSpace()};function q(J){let de=y.indexOf(J.inputSource);if(de===-1)return;let xe=b[de];xe!==void 0&&(xe.update(J.inputSource,J.frame,c||a),xe.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",j);for(let J=0;J<b.length;J++){let de=y[J];de!==null&&(y[J]=null,b[J].disconnect(de))}z=null,V=null,p.reset();for(let J in d)delete d[J];if(e.setRenderTarget(T),g=null,u=null,m=null,s=null,E=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(f.width,f.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return m===null&&M&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",k),s.addEventListener("inputsourceschange",j),S.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(f),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,_e=null,pe=null;S.depth&&(pe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=S.stencil?Sn:xn,_e=S.stencil?Ai:hn);let Ne={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(Ne),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new Lt(u.textureWidth,u.textureHeight,{format:un,type:Ft,depthTexture:new Ln(u.textureWidth,u.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new Lt(g.framebufferWidth,g.framebufferHeight,{format:un,type:Ft,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ge.setContext(s),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(J){for(let de=0;de<J.removed.length;de++){let xe=J.removed[de],_e=y.indexOf(xe);_e>=0&&(y[_e]=null,b[_e].disconnect(xe))}for(let de=0;de<J.added.length;de++){let xe=J.added[de],_e=y.indexOf(xe);if(_e===-1){for(let Ne=0;Ne<b.length;Ne++)if(Ne>=y.length){y.push(xe),_e=Ne;break}else if(y[Ne]===null){y[Ne]=xe,_e=Ne;break}if(_e===-1)break}let pe=b[_e];pe&&pe.connect(xe)}}function Q(J,de){de===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(de.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let de=J.near,xe=J.far;p.texture!==null&&(p.depthNear>0&&(de=p.depthNear),p.depthFar>0&&(xe=p.depthFar)),R.near=L.near=P.near=de,R.far=L.far=P.far=xe,(z!==R.near||V!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),z=R.near,V=R.far),R.layers.mask=J.layers.mask|6,P.layers.mask=R.layers.mask&-5,L.layers.mask=R.layers.mask&-3;let _e=J.parent,pe=R.cameras;Q(R,_e);for(let Ne=0;Ne<pe.length;Ne++)Q(pe[Ne],_e);R.projectionMatrix.copy(P.projectionMatrix),R.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),K(J,R,_e)};function K(J,de,xe){xe===null?J.matrix.copy(de.matrixWorld):(J.matrix.copy(xe.matrixWorld),J.matrix.invert(),J.matrix.multiply(de.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(de.projectionMatrix),J.projectionMatrixInverse.copy(de.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Mr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(J){return d[J]};let ge=null;function Ae(J,de){if(h=de.getViewerPose(c||a),A=de,h!==null){let xe=h.views;g!==null&&(e.setRenderTargetFramebuffer(E,g.framebuffer),e.setRenderTarget(E));let _e=!1;xe.length!==R.cameras.length&&(R.cameras.length=0,_e=!0);for(let be=0;be<xe.length;be++){let qe=xe[be],nt=null;if(g!==null)nt=g.getViewport(qe);else{let Mt=m.getViewSubImage(u,qe);nt=Mt.viewport,be===0&&(e.setRenderTargetTextures(E,Mt.colorTexture,Mt.depthStencilTexture),e.setRenderTarget(E))}let Ve=O[be];Ve===void 0&&(Ve=new It,Ve.layers.enable(be),Ve.viewport=new $e,O[be]=Ve),Ve.matrix.fromArray(qe.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(qe.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(nt.x,nt.y,nt.width,nt.height),be===0&&(R.matrix.copy(Ve.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),_e===!0&&R.cameras.push(Ve)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){m=n.getBinding();let be=m.getDepthInformation(xe[0]);be&&be.isValid&&be.texture&&p.init(be,s.renderState)}if(pe&&pe.includes("camera-access")&&M){e.state.unbindTexture(),m=n.getBinding();for(let be=0;be<xe.length;be++){let qe=xe[be].camera;if(qe){let nt=d[qe];nt||(nt=new gs,d[qe]=nt);let Ve=m.getCameraImage(qe);nt.sourceTexture=Ve}}}}for(let xe=0;xe<b.length;xe++){let _e=y[xe],pe=b[xe];_e!==null&&pe!==void 0&&pe.update(_e,de,c||a)}ge&&ge(J,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),A=null}let Ge=new Ah;Ge.setAnimationLoop(Ae),this.setAnimationLoop=function(J){ge=J},this.dispose=function(){}}},ug=new at,Th=new Ie;Th.set(-1,0,0,0,1,0,0,0,1);function fg(i,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,qo(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,S,T,E){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),m(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&g(p,d,E)):d.isMeshMatcapMaterial?(r(p,d),A(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),M(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,S,T):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===yt&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===yt&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let S=e.get(d),T=S.envMap,E=S.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(ug.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Th),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,S,T){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*S,p.scale.value=T*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function m(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function g(p,d,S){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===yt&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function A(p,d){d.matcap&&(p.matcap.value=d.matcap)}function M(p,d){let S=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dg(i,e,t,n){let s={},r={};function a(S,T){let E=T.program;n.uniformBlockBinding(S,E,s[S.id])}function o(S,T){let E=s[S.id];E===void 0&&(A(S),E=l(S),s[S.id]=E,S.addEventListener("dispose",p));let b=T.program;n.updateUBOMapping(S,b);let y=e.render.frame;r[S.id]!==y&&(c(S),r[S.id]=y)}function l(S){let T=i.createBuffer(),E=S.__size,b=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,E,b),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(S){let T=s[S.id],E=S.uniforms,b=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let y=0,f=E.length;y<f;y++){let w=E[y];if(Array.isArray(w))for(let I=0,P=w.length;I<P;I++)h(w[I],y,I,b);else h(w,y,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,T,E,b){if(u(S,T,E,b)===!0){let y=S.__offset,f=S.value;if(Array.isArray(f)){let w=0;for(let I=0;I<f.length;I++){let P=f[I],L=M(P,!0);m(P,S.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else m(f,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,S.__data)}}function m(S,T,E){typeof S=="number"||typeof S=="boolean"?T[E]=S:S.isMatrix3?(T[E]=S.elements[0],T[E+1]=S.elements[1],T[E+2]=S.elements[2],T[E+3]=0,T[E+4]=S.elements[3],T[E+5]=S.elements[4],T[E+6]=S.elements[5],T[E+7]=0,T[E+8]=S.elements[6],T[E+9]=S.elements[7],T[E+10]=S.elements[8],T[E+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-E),E):S.toArray(T,E)}function u(S,T,E,b){let y=S.value,f=T+"_"+E;if(Array.isArray(y)){b[f]===void 0&&(b[f]=[]);let w=b[f],I=!1;for(let P=0;P<y.length;P++)g(y[P],w,P)===!0&&(I=!0);return I}return g(y,b,f)}function g(S,T,E){if(T[E]===void 0)return typeof S=="number"||typeof S=="boolean"?T[E]=S:ArrayBuffer.isView(S)?T[E]=S.slice():T[E]=S.clone(),!0;{let b=T[E];if(typeof S=="number"||typeof S=="boolean"){if(b!==S)return T[E]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(b.equals(S)===!1)return b.copy(S),!0}}return!1}function A(S){let T=S.uniforms,E=0,b=16;for(let f=0,w=T.length;f<w;f++){let I=Array.isArray(T[f])?T[f]:[T[f]];for(let P=0,L=I.length;P<L;P++){let O=I[P],R=Array.isArray(O.value)?O.value:[O.value],z=Array.isArray(T[f])||Array.isArray(O.value),V=E;for(let k=0,j=R.length;k<j;k++){let Q=R[k],K=M(Q,z),ge=E%b,Ae=ge%K.boundary,Ge=ge+Ae;E+=Ae,Ge!==0&&b-Ge<K.storage&&(E+=b-Ge),k===0&&(V=E),E+=K.storage}let q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new q((E-V)/Float32Array.BYTES_PER_ELEMENT),O.__offset=V}}let y=E%b;return y>0&&(E+=b-y),S.__size=E,S.__cache={},this}function M(S,T){let E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=16,E.storage=48):S.isMatrix4?(E.boundary=16,E.storage=64):S.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):Re("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(S){let T=S.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:d}}var pg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),En=null;function mg(){return En===null&&(En=new br(pg,16,16,ei,Qt),En.name="DFG_LUT",En.minFilter=St,En.magFilter=St,En.wrapS=mn,En.wrapT=mn,En.generateMipmaps=!1,En.needsUpdate=!0),En}var La=class{constructor(e={}){let{canvas:t=kc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Ft}=e;this.isWebGLRenderer=!0;let A;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=n.getContextAttributes().alpha}else A=a;let M=g,p=new Set([jr,Zr,qr]),d=new Set([Ft,hn,Yi,Ai,Yr,Jr]),S=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,y=null,f=[],w=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$t,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,L=!1,O=null,R=null,z=null,V=null;this._outputColorSpace=Ht;let q=0,k=0,j=null,Q=-1,K=null,ge=new $e,Ae=new $e,Ge=null,J=new Fe(0),de=0,xe=t.width,_e=t.height,pe=1,Ne=null,ft=null,be=new $e(0,0,xe,_e),qe=new $e(0,0,xe,_e),nt=!1,Ve=new Xn,Mt=new Tr,ht=!1,Xt=!1,it=new at,tn=new U,wt=new $e,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function Jt(){return j===null?pe:1}let B=n;function qt(x,D){return t.getContext(x,D)}let st,rt,re,mt,Te,Le,_,v,N,$,Z,ie,ae,X,Y,se,ve,C,W,ee,ne,ce,he;try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",ue,!1),B===null){let D="webgl2";if(B=qt(D,x),B===null)throw qt(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ce()}catch(x){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Pe("WebGLRenderer: "+x.message),x}function Ce(){st=new bp(B),st.init(),ne=new lg(B,st),rt=new mp(B,st,e,ne),re=new ag(B,st),rt.reversedDepthBuffer&&u&&re.buffers.depth.setReversed(!0),R=B.createFramebuffer(),z=B.createFramebuffer(),V=B.createFramebuffer(),mt=new Pp(B),Te=new Xm,Le=new og(B,st,re,Te,rt,ne,mt),_=new _p(P),v=new Tu(B),ce=new dp(B,v),N=new Tp(B,v,mt,ce),$=new Rp(B,N,v,ce,mt),C=new Dp(B,rt,Le),Y=new gp(Te),Z=new Wm(P,_,st,rt,ce,Y),ie=new fg(P,Te),ae=new Jm,X=new eg(st),ve=new fp(P,_,re,$,A,l),se=new rg(P,$,rt),he=new dg(B,mt,rt,re),W=new pp(B,st,mt),ee=new Cp(B,st,mt),mt.programs=Z.programs,P.capabilities=rt,P.extensions=st,P.properties=Te,P.renderLists=ae,P.shadowMap=se,P.state=re,P.info=mt}M!==Ft&&(I=new Ip(M,t.width,t.height,o,s,r));let te=new pl(P,B);this.xr=te,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let x=st.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=st.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(x){x===void 0||x===pe||(pe=x,this.setSize(xe,_e,!1))},this.getSize=function(x){return x.set(xe,_e)},this.setSize=function(x,D,G=!0){if(te.isPresenting){Re("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=x,_e=D,t.width=Math.floor(x*pe),t.height=Math.floor(D*pe),G===!0&&(t.style.width=x+"px",t.style.height=D+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,x,D)},this.getDrawingBufferSize=function(x){return x.set(xe*pe,_e*pe).floor()},this.setDrawingBufferSize=function(x,D,G){xe=x,_e=D,pe=G,t.width=Math.floor(x*G),t.height=Math.floor(D*G),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,x,D)},this.setEffects=function(x){if(M===Ft){Pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let D=0;D<x.length;D++)if(x[D].isOutputPass===!0){Re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(ge)},this.getViewport=function(x){return x.copy(be)},this.setViewport=function(x,D,G,F){x.isVector4?be.set(x.x,x.y,x.z,x.w):be.set(x,D,G,F),re.viewport(ge.copy(be).multiplyScalar(Jt()).round())},this.getScissor=function(x){return x.copy(qe)},this.setScissor=function(x,D,G,F){x.isVector4?qe.set(x.x,x.y,x.z,x.w):qe.set(x,D,G,F),re.scissor(Ae.copy(qe).multiplyScalar(Jt()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(x){re.setScissorTest(nt=x)},this.setOpaqueSort=function(x){Ne=x},this.setTransparentSort=function(x){ft=x},this.getClearColor=function(x){return x.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(x=!0,D=!0,G=!0){let F=0;if(x){let H=!1;if(j!==null){let oe=j.texture.format;H=p.has(oe)}if(H){let oe=j.texture.type,ye=d.has(oe),le=ve.getClearColor(),me=ve.getClearAlpha(),Ee=le.r,De=le.g,Qe=le.b;ye?(S[0]=Ee,S[1]=De,S[2]=Qe,S[3]=me,B.clearBufferuiv(B.COLOR,0,S)):(T[0]=Ee,T[1]=De,T[2]=Qe,T[3]=me,B.clearBufferiv(B.COLOR,0,T))}else F|=B.COLOR_BUFFER_BIT}D&&(F|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(F|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&B.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),O=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),I!==null&&I.dispose(),ve.dispose(),ae.dispose(),X.dispose(),Le.dispose(),Te.dispose(),_.dispose(),$.dispose(),N.dispose(),ce.dispose(),he.dispose(),Z.dispose(),te.dispose(),te.removeEventListener("sessionstart",Tl),te.removeEventListener("sessionend",Cl),ni.stop()};function Ue(x){x.preventDefault(),Yo("WebGLRenderer: Context Lost."),L=!0}function Se(){Yo("WebGLRenderer: Context Restored."),L=!1;let x=mt.autoReset,D=se.enabled,G=se.autoUpdate,F=se.needsUpdate,H=se.type;Ce(),mt.autoReset=x,se.enabled=D,se.autoUpdate=G,se.needsUpdate=F,se.type=H}function ue(x){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Oe(x){let D=x.target;D.removeEventListener("dispose",Oe),dt(D)}function dt(x){nn(x),Te.remove(x)}function nn(x){let D=Te.get(x).programs;D!==void 0&&(D.forEach(function(G){Z.releaseProgram(G)}),(x.isShaderMaterial||x.isNodeMaterial)&&Z.releaseShaderCache(x))}this.renderBufferDirect=function(x,D,G,F,H,oe){D===null&&(D=Ut);let ye=H.isMesh&&H.matrixWorld.determinantAffine()<0,le=Oh(x,D,G,F,H);re.setMaterial(F,ye);let me=G.index,Ee=1;if(F.wireframe===!0){if(me=N.getWireframeAttribute(G),me===void 0)return;Ee=2}let De=G.drawRange,Qe=G.attributes.position,we=De.start*Ee,He=(De.start+De.count)*Ee;oe!==null&&(we=Math.max(we,oe.start*Ee),He=Math.min(He,(oe.start+oe.count)*Ee)),me!==null?(we=Math.max(we,0),He=Math.min(He,me.count)):Qe!=null&&(we=Math.max(we,0),He=Math.min(He,Qe.count));let ut=He-we;if(ut<0||ut===1/0)return;ce.setup(H,F,le,G,me);let Ke,je=W;if(me!==null&&(Ke=v.get(me),je=ee,je.setIndex(Ke)),H.isMesh)F.wireframe===!0?(re.setLineWidth(F.wireframeLinewidth*Jt()),je.setMode(B.LINES)):je.setMode(B.TRIANGLES);else if(H.isLine){let Et=F.linewidth;Et===void 0&&(Et=1),re.setLineWidth(Et*Jt()),H.isLineSegments?je.setMode(B.LINES):H.isLineLoop?je.setMode(B.LINE_LOOP):je.setMode(B.LINE_STRIP)}else H.isPoints?je.setMode(B.POINTS):H.isSprite&&je.setMode(B.TRIANGLES);if(H.isBatchedMesh)if(st.get("WEBGL_multi_draw"))je.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Et=H._multiDrawStarts,Me=H._multiDrawCounts,Bt=H._multiDrawCount,Ye=me?v.get(me).bytesPerElement:1,ii=Te.get(F).currentProgram.getUniforms();for(let _t=0;_t<Bt;_t++)ii.setValue(B,"_gl_DrawID",_t),je.render(Et[_t]/Ye,Me[_t])}else if(H.isInstancedMesh)je.renderInstances(we,ut,H.count);else if(G.isInstancedBufferGeometry){let Et=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Me=Math.min(G.instanceCount,Et);je.renderInstances(we,ut,Me)}else je.render(we,ut)};function bl(x,D,G,F){O!==null&&x.isNodeMaterial&&O.setObject(F,x),ht===!0&&Y.setState(x,G,!1),x.transparent===!0&&x.side===Vt&&x.forceSinglePass===!1?(x.side=yt,x.needsUpdate=!0,ts(x,D,F),x.side=wn,x.needsUpdate=!0,ts(x,D,F),x.side=Vt):ts(x,D,F)}this.compile=function(x,D,G=null){G===null&&(G=x),O!==null&&O.renderStart(x,D,G),y=X.get(G),y.init(D),w.push(y),G.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(y.pushLight(H),H.castShadow&&y.pushShadow(H))}),x!==G&&x.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(y.pushLight(H),H.castShadow&&y.pushShadow(H))}),y.setupLights(),O!==null&&O.updateLights(y.state.lightsArray),Xt=this.localClippingEnabled,ht=Y.init(this.clippingPlanes,Xt),ht===!0&&Y.setGlobalState(this.clippingPlanes,D),O!==null&&se.render(y.state.shadowsArray,G,D);let F=new Set;return x.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let oe=H.material;if(oe)if(Array.isArray(oe))for(let ye=0;ye<oe.length;ye++){let le=oe[ye];bl(le,G,D,H),F.add(le)}else bl(oe,G,D,H),F.add(oe)}),y=w.pop(),O!==null&&O.renderEnd(),F},this.compileAsync=function(x,D,G=null){let F=this.compile(x,D,G);return new Promise(H=>{function oe(){if(F.forEach(function(ye){let me=Te.get(ye).currentProgram;(me===void 0||me.isReady())&&F.delete(ye)}),F.size===0){H(x);return}setTimeout(oe,10)}st.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Ha=null;function Fh(x){Ha&&Ha(x)}function Tl(){ni.stop()}function Cl(){ni.start()}let ni=new Ah;ni.setAnimationLoop(Fh),typeof self!="undefined"&&ni.setContext(self),this.setAnimationLoop=function(x){Ha=x,te.setAnimationLoop(x),x===null?ni.stop():ni.start()},te.addEventListener("sessionstart",Tl),te.addEventListener("sessionend",Cl),this.render=function(x,D){if(D!==void 0&&D.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(x,D);let G=te.enabled===!0&&te.isPresenting===!0,F=I!==null&&(j===null||G)&&I.begin(P,j);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(D),D=te.getCamera()),x.isScene===!0&&x.onBeforeRender(P,x,D,j),y=X.get(x,w.length),y.init(D),y.state.textureUnits=Le.getTextureUnits(),w.push(y),it.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Mt.setFromArrayCamera(D):Ve.setFromProjectionMatrix(it,jt,D.reversedDepth),Xt=this.localClippingEnabled,ht=Y.init(this.clippingPlanes,Xt),b=ae.get(x,f.length),b.init(),f.push(b),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let ye=P.xr.getDepthSensingMesh();ye!==null&&Ga(ye,D,-1/0,P.sortObjects)}Ga(x,D,0,P.sortObjects),b.finish(),O!==null&&O.updateLights(y.state.lightsArray),P.sortObjects===!0&&b.sort(Ne,ft),Yt=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Yt&&ve.addToRenderList(b,x),this.info.autoReset===!0&&this.info.reset(),ht===!0&&Y.beginShadows();let H=y.state.shadowsArray;if(se.render(H,x,D),ht===!0&&Y.endShadows(),(F&&I.hasRenderPass())===!1){let ye=b.opaque,le=b.transmissive;if(y.setupLights(),D.isArrayCamera){let me=D.cameras;if(le.length>0)for(let Ee=0,De=me.length;Ee<De;Ee++){let Qe=me[Ee];Dl(ye,le,x,Qe)}Yt&&ve.render(x);for(let Ee=0,De=me.length;Ee<De;Ee++){let Qe=me[Ee];Pl(b,x,Qe,Qe.viewport)}}else le.length>0&&Dl(ye,le,x,D),Yt&&ve.render(x),Pl(b,x,D)}j!==null&&k===0&&(Le.updateMultisampleRenderTarget(j),Le.updateRenderTargetMipmap(j)),F&&I.end(P),x.isScene===!0&&x.onAfterRender(P,x,D),ce.resetDefaultState(),Q=-1,K=null,w.pop(),w.length>0?(y=w[w.length-1],Le.setTextureUnits(y.state.textureUnits),ht===!0&&Y.setGlobalState(P.clippingPlanes,y.state.camera)):y=null,f.pop(),f.length>0?b=f[f.length-1]:b=null,O!==null&&O.renderEnd()};function Ga(x,D,G,F){if(x.visible===!1)return;if(x.layers.test(D.layers)){if(x.isGroup)G=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(D);else if(x.isLight)y.pushLight(x),x.castShadow&&y.pushShadow(x);else if(x.isSprite){let ye=D.isArrayCamera?Mt:Ve;if(!x.frustumCulled||x.intersectsFrustum(ye)){F&&wt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(it);let le=$.update(x),me=x.material;me.visible&&b.push(x,le,me,G,wt.z,null,D)}}else if(x.isMesh||x.isLine||x.isPoints){let ye=D.isArrayCamera?Mt:Ve;if(!x.frustumCulled||x.intersectsFrustum(ye)){let le=$.update(x),me=x.material;if(F&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),wt.copy(x.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),wt.copy(le.boundingSphere.center)),wt.applyMatrix4(x.matrixWorld).applyMatrix4(it)),Array.isArray(me)){let Ee=le.groups;for(let De=0,Qe=Ee.length;De<Qe;De++){let we=Ee[De],He=me[we.materialIndex];He&&He.visible&&b.push(x,le,He,G,wt.z,we,D)}}else me.visible&&b.push(x,le,me,G,wt.z,null,D)}}}let oe=x.children;for(let ye=0,le=oe.length;ye<le;ye++)Ga(oe[ye],D,G,F)}function Pl(x,D,G,F){let{opaque:H,transmissive:oe,transparent:ye}=x;y.setupLightsView(G),ht===!0&&Y.setGlobalState(P.clippingPlanes,G),F&&re.viewport(ge.copy(F)),H.length>0&&Us(H,D,G),oe.length>0&&Us(oe,D,G),ye.length>0&&Us(ye,D,G),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Dl(x,D,G,F){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[F.id]===void 0){let we=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[F.id]=new Lt(1,1,{generateMipmaps:!0,type:we?Qt:Ft,minFilter:gi,samples:Math.max(4,rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:We.workingColorSpace})}let oe=y.state.transmissionRenderTarget[F.id],ye=F.viewport||ge;oe.setSize(ye.z*P.transmissionResolutionScale,ye.w*P.transmissionResolutionScale);let le=P.getRenderTarget(),me=P.getActiveCubeFace(),Ee=P.getActiveMipmapLevel();P.setRenderTarget(oe),P.getClearColor(J),de=P.getClearAlpha(),de<1&&P.setClearColor(16777215,.5),P.clear(),Yt&&ve.render(G);let De=P.toneMapping;P.toneMapping=$t;let Qe=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),y.setupLightsView(F),ht===!0&&Y.setGlobalState(P.clippingPlanes,F),Us(x,G,F),Le.updateMultisampleRenderTarget(oe),Le.updateRenderTargetMipmap(oe),st.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let He=0,ut=D.length;He<ut;He++){let Ke=D[He],{object:je,geometry:Et,material:Me,group:Bt}=Ke;if(Me.side===Vt&&je.layers.test(F.layers)){let Ye=Me.side;Me.side=yt,Me.needsUpdate=!0,Rl(je,G,F,Et,Me,Bt),Me.side=Ye,Me.needsUpdate=!0,we=!0}}we===!0&&(Le.updateMultisampleRenderTarget(oe),Le.updateRenderTargetMipmap(oe))}P.setRenderTarget(le,me,Ee),P.setClearColor(J,de),Qe!==void 0&&(F.viewport=Qe),P.toneMapping=De}function Us(x,D,G){let F=D.isScene===!0?D.overrideMaterial:null;for(let H=0,oe=x.length;H<oe;H++){let ye=x[H],{object:le,geometry:me,group:Ee}=ye,De=ye.material;De.allowOverride===!0&&F!==null&&(De=F),le.layers.test(G.layers)&&Rl(le,D,G,me,De,Ee)}}function Rl(x,D,G,F,H,oe){O!==null&&H.isNodeMaterial&&O.setObject(x,H),x.onBeforeRender(P,D,G,F,H,oe),x.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),H.onBeforeRender(P,D,G,F,x,oe),H.transparent===!0&&H.side===Vt&&H.forceSinglePass===!1?(H.side=yt,H.needsUpdate=!0,P.renderBufferDirect(G,D,F,H,x,oe),H.side=wn,H.needsUpdate=!0,P.renderBufferDirect(G,D,F,H,x,oe),H.side=Vt):P.renderBufferDirect(G,D,F,H,x,oe),x.onAfterRender(P,D,G,F,H,oe)}function Bl(x){let D=0;for(let G of x)G.texture!==null&&D++;return D}function ts(x,D,G){D.isScene!==!0&&(D=Ut);let F=Te.get(x),H=y.state.lights,oe=y.state.shadowsArray,ye=H.state.version,le=Z.getParameters(x,H.state,oe,D,G,y.state.lightProbeGridArray),me=Z.getProgramCacheKey(le),Ee=F.programs;F.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,F.fog=D.fog;let De=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;F.envMap=_.get(x.envMap||F.environment,De),F.envMapRotation=F.environment!==null&&x.envMap===null?D.environmentRotation:x.envMapRotation,Ee===void 0&&(x.addEventListener("dispose",Oe),Ee=new Map,F.programs=Ee,F.programVariants=new Map);let Qe=Ee.get(me);if(Qe!==void 0){if(F.currentProgram===Qe&&F.lightsStateVersion===ye)return Ll(x,le),Qe}else le.uniforms=Z.getUniforms(x),O!==null&&x.isNodeMaterial&&O.build(x,G,le),x.onBeforeCompile(le,P),Qe=Z.acquireProgram(le,me),Ee.set(me,Qe),F.uniforms=le.uniforms;let we=F.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(we.clippingPlanes=Y.uniform),Ll(x,le),F.needsLights=Hh(x),F.lightsStateVersion=ye,F.needsLights&&(we.ambientLightColor.value=H.state.ambient,we.sunLights.value=H.state.sun,we.sunLightShadows.value=H.state.sunShadow,we.directionalLights.value=H.state.directional,we.directionalLightShadows.value=H.state.directionalShadow,we.spotLights.value=H.state.spot,we.spotLightShadows.value=H.state.spotShadow,we.rectAreaLights.value=H.state.rectArea,we.ltc_1.value=H.state.rectAreaLTC1,we.ltc_2.value=H.state.rectAreaLTC2,we.pointLights.value=H.state.point,we.pointLightShadows.value=H.state.pointShadow,we.hemisphereLights.value=H.state.hemi,we.sunShadowMatrix.value=H.state.sunShadowMatrix,we.sunShadowCascade.value=H.state.sunShadowCascade,we.directionalShadowMatrix.value=H.state.directionalShadowMatrix,we.spotLightMatrix.value=H.state.spotLightMatrix,we.spotLightMap.value=H.state.spotLightMap,we.pointShadowMatrix.value=H.state.pointShadowMatrix),F.numLightProbeGrids=Bl(y.state.lightProbeGridArray),F.currentProgram=Qe,F.uniformsList=null,Qe}function Uh(x,D,G,F,H){let oe=Te.get(x),ye=oe.currentProgram.id+","+F+","+H,le=oe.programVariants.get(ye);return le===void 0?(le=ts(x,D,G),oe.programVariants.set(ye,le)):(oe.currentProgram=le,oe.uniformsList=null,oe.outputColorSpace=F,oe.toneMapping=H),le}function Il(x){if(x.uniformsList===null){let D=x.currentProgram.getUniforms();x.uniformsList=Ji.seqWithValue(D.seq,x.uniforms)}return x.uniformsList}function Ll(x,D){let G=Te.get(x);G.outputColorSpace=D.outputColorSpace,G.batching=D.batching,G.batchingColor=D.batchingColor,G.instancing=D.instancing,G.instancingColor=D.instancingColor,G.instancingMorph=D.instancingMorph,G.skinning=D.skinning,G.morphTargets=D.morphTargets,G.morphNormals=D.morphNormals,G.morphColors=D.morphColors,G.morphTargetsCount=D.morphTargetsCount,G.numClippingPlanes=D.numClippingPlanes,G.numIntersection=D.numClipIntersection,G.vertexAlphas=D.vertexAlphas,G.vertexTangents=D.vertexTangents,G.toneMapping=D.toneMapping}function Oh(x,D,G,F,H){D.isScene!==!0&&(D=Ut),Le.resetTextureUnits();let oe=D.fog,ye=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?D.environment:null,le=j===null?P.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:We.workingColorSpace,me=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Ee=_.get(F.envMap||ye,me),De=F.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Qe=!!G.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),we=!!G.morphAttributes.position,He=!!G.morphAttributes.normal,ut=!!G.morphAttributes.color,Ke=$t;F.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ke=P.toneMapping);let je=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Et=je!==void 0?je.length:0,Me=Te.get(F),Bt=y.state.lights;if(ht===!0&&(Xt===!0||x!==K)){let et=x===K&&F.id===Q;Y.setState(F,x,et)}let Ye=!1,ii=!1;F.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==Bt.state.version||H.isBatchedMesh&&Me.batching===!1||!H.isBatchedMesh&&Me.batching===!0||H.isBatchedMesh&&Me.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Me.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Me.instancing===!1||!H.isInstancedMesh&&Me.instancing===!0||H.isSkinnedMesh&&Me.skinning===!1||!H.isSkinnedMesh&&Me.skinning===!0||H.isInstancedMesh&&Me.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Me.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Me.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Me.instancingMorph===!1&&H.morphTexture!==null||Me.envMap!==Ee||F.fog===!0&&Me.fog!==oe||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==Y.numPlanes||Me.numIntersection!==Y.numIntersection)||Me.vertexAlphas!==De||Me.vertexTangents!==Qe||Me.morphTargets!==we||Me.morphNormals!==He||Me.morphColors!==ut||Me.morphTargetsCount!==Et||Me.numLightProbeGrids!==Bl(y.state.lightProbeGridArray)?Ye=!0:(Me.outputColorSpace!==le||Me.toneMapping!==Ke)&&(ii=!0):(Ye=!0,Me.__version=F.version);let _t=Me.currentProgram;(Ye===!0||ii===!0)&&(_t=ii===!0?Uh(F,D,H,le,Ke):ts(F,D,H),O&&F.isNodeMaterial&&O.onUpdateProgram(F,_t,Me));let Os=!1,zn=!1,si=!1,Xe=_t.getUniforms(),xt=Me.uniforms;if(re.useProgram(_t.program)&&(Os=!0,zn=!0,si=!0),F.id!==Q&&(Q=F.id,zn=!0),Os||K!==x){re.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Xe.setValue(B,"projectionMatrix",x.projectionMatrix),Xe.setValue(B,"viewMatrix",x.matrixWorldInverse);let gt=Xe.map.cameraPosition;gt!==void 0&&gt.setValue(B,tn.setFromMatrixPosition(x.matrixWorld)),rt.logarithmicDepthBuffer&&Xe.setValue(B,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Xe.setValue(B,"isOrthographic",x.isOrthographicCamera===!0),K!==x&&(K=x,zn=!0,si=!0)}if(Me.needsLights&&(Bt.state.sunShadowMap.length>0&&Xe.setValue(B,"sunShadowMap",Bt.state.sunShadowMap,Le),Bt.state.directionalShadowMap.length>0&&Xe.setValue(B,"directionalShadowMap",Bt.state.directionalShadowMap,Le),Bt.state.spotShadowMap.length>0&&Xe.setValue(B,"spotShadowMap",Bt.state.spotShadowMap,Le),Bt.state.pointShadowMap.length>0&&Xe.setValue(B,"pointShadowMap",Bt.state.pointShadowMap,Le)),H.isSkinnedMesh){Xe.setOptional(B,H,"bindMatrix"),Xe.setOptional(B,H,"bindMatrixInverse");let et=H.skeleton;et&&(et.boneTexture===null&&et.computeBoneTexture(),Xe.setValue(B,"boneTexture",et.boneTexture,Le))}H.isBatchedMesh&&(Xe.setOptional(B,H,"batchingTexture"),Xe.setValue(B,"batchingTexture",H._matricesTexture,Le),Xe.setOptional(B,H,"batchingIdTexture"),Xe.setValue(B,"batchingIdTexture",H._indirectTexture,Le),Xe.setOptional(B,H,"batchingColorTexture"),H._colorsTexture!==null&&Xe.setValue(B,"batchingColorTexture",H._colorsTexture,Le));let sn=G.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&C.update(H,G,_t),(zn||Me.receiveShadow!==H.receiveShadow)&&(Me.receiveShadow=H.receiveShadow,Xe.setValue(B,"receiveShadow",H.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&D.environment!==null&&(xt.envMapIntensity.value=D.environmentIntensity),xt.dfgLUT!==void 0&&(xt.dfgLUT.value=mg()),zn){if(Xe.setValue(B,"toneMappingExposure",P.toneMappingExposure),Me.needsLights&&zh(xt,si),oe&&F.fog===!0&&ie.refreshFogUniforms(xt,oe),ie.refreshMaterialUniforms(xt,F,pe,_e,y.state.transmissionRenderTarget[x.id]),Me.needsLights&&Me.numLightProbeGrids>0){let et=E,gt=0;for(let fn of y.state.lightProbeGridArray)fn.texture!==null&&(et.textures[gt]=fn.texture,et.min[gt]=fn.boundingBox.min,et.max[gt]=fn.boundingBox.max,et.resolution[gt]=fn.resolution,et.intensity[gt]=fn.intensity,gt++);for(let fn in et)et[fn].length=gt;xt.probesSH.value=et.textures,xt.probesMin.value=et.min,xt.probesMax.value=et.max,xt.probesResolution.value=et.resolution,xt.probesIntensity.value=et.intensity}Ji.upload(B,Il(Me),xt,Le)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Ji.upload(B,Il(Me),xt,Le),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Xe.setValue(B,"center",H.center),Xe.setValue(B,"modelViewMatrix",H.modelViewMatrix),Xe.setValue(B,"normalMatrix",H.normalMatrix),Xe.setValue(B,"modelMatrix",H.matrixWorld),F.uniformsGroups!==void 0){let et=F.uniformsGroups;for(let gt=0,fn=et.length;gt<fn;gt++){let Fl=et[gt];he.update(Fl,_t),he.bind(Fl,_t)}}return _t}function zh(x,D){x.ambientLightColor.needsUpdate=D,x.sunLights.needsUpdate=D,x.sunLightShadows.needsUpdate=D,x.directionalLights.needsUpdate=D,x.directionalLightShadows.needsUpdate=D,x.pointLights.needsUpdate=D,x.pointLightShadows.needsUpdate=D,x.spotLights.needsUpdate=D,x.spotLightShadows.needsUpdate=D,x.rectAreaLights.needsUpdate=D,x.hemisphereLights.needsUpdate=D}function Hh(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(x,D,G){let F=Te.get(x);F.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Te.get(x.texture).__webglTexture=D,Te.get(x.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:G,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,D){let G=Te.get(x);G.__webglFramebuffer=D,G.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(x,D=0,G=0){j=x,q=D,k=G;let F=null,H=!1,oe=!1;if(x){let le=Te.get(x);if(le.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(B.FRAMEBUFFER,le.__webglFramebuffer),ge.copy(x.viewport),Ae.copy(x.scissor),Ge=x.scissorTest,re.viewport(ge),re.scissor(Ae),re.setScissorTest(Ge),Q=-1;return}else if(le.__webglFramebuffer===void 0)Le.setupRenderTarget(x);else if(le.__hasExternalTextures)Le.rebindTextures(x,Te.get(x.texture).__webglTexture,Te.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let De=x.depthTexture;if(le.__boundDepthTexture!==De){if(De!==null&&Te.has(De)&&(x.width!==De.image.width||x.height!==De.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(x)}}let me=x.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(oe=!0);let Ee=Te.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ee[D])?F=Ee[D][G]:F=Ee[D],H=!0):x.samples>0&&Le.useMultisampledRTT(x)===!1?F=Te.get(x).__webglMultisampledFramebuffer:Array.isArray(Ee)?F=Ee[G]:F=Ee,ge.copy(x.viewport),Ae.copy(x.scissor),Ge=x.scissorTest}else ge.copy(be).multiplyScalar(pe).round(),Ae.copy(qe).multiplyScalar(pe).round(),Ge=nt;if(G!==0&&(F=R),re.bindFramebuffer(B.FRAMEBUFFER,F)&&re.drawBuffers(x,F),re.viewport(ge),re.scissor(Ae),re.setScissorTest(Ge),H){let le=Te.get(x.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+D,le.__webglTexture,G)}else if(oe){let le=D;for(let me=0;me<x.textures.length;me++){let Ee=Te.get(x.textures[me]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+me,Ee.__webglTexture,G,le)}}else if(x!==null&&G!==0){let le=Te.get(x.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,le.__webglTexture,G)}Q=-1};function Nl(x){let D=Te.get(x);return(D.__readFormat!==x.format||D.__readType!==x.type)&&(D.__readFormat=x.format,D.__readType=x.type,D.__formatReadable=rt.textureFormatReadable(x.format),D.__typeReadable=rt.textureTypeReadable(x.type)),D}this.readRenderTargetPixels=function(x,D,G,F,H,oe,ye,le=0){if(!(x&&x.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Te.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ye!==void 0&&(me=me[ye]),Array.isArray(me)&&(me=me[0]),me){let Ee=re.getBoundFramebuffer(B.READ_FRAMEBUFFER);re.bindFramebuffer(B.READ_FRAMEBUFFER,me);try{let De=x.textures[le],Qe=De.format,we=De.type;x.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+le);let He=Nl(De);if(He.__formatReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=x.width-F&&G>=0&&G<=x.height-H&&B.readPixels(D,G,F,H,ne.convert(Qe),ne.convert(we),oe)}finally{re.bindFramebuffer(B.READ_FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(x,D,G,F,H,oe,ye,le=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Te.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ye!==void 0&&(me=me[ye]),Array.isArray(me)&&(me=me[0]),me)if(D>=0&&D<=x.width-F&&G>=0&&G<=x.height-H){let Ee=re.getBoundFramebuffer(B.READ_FRAMEBUFFER);re.bindFramebuffer(B.READ_FRAMEBUFFER,me);let De=x.textures[le],Qe=De.format,we=De.type;x.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+le);let He=Nl(De);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.bufferData(B.PIXEL_PACK_BUFFER,oe.byteLength,B.STREAM_READ),B.readPixels(D,G,F,H,ne.convert(Qe),ne.convert(we),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(B.READ_FRAMEBUFFER,Ee);let Ke=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Qc(B,Ke,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,oe),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ut),B.deleteSync(Ke),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,D=null,G=0){let F=Math.pow(2,-G),H=Math.floor(x.image.width*F),oe=Math.floor(x.image.height*F),ye=D!==null?D.x:0,le=D!==null?D.y:0;Le.setTexture2D(x,0),re.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,G,0,0,ye,le,H,oe),re.unbindTexture()},this.copyTextureToTexture=function(x,D,G=null,F=null,H=0,oe=0){let ye,le,me,Ee,De,Qe,we,He,ut,Ke=x.isCompressedTexture?x.mipmaps[oe]:x.image;if(G!==null)ye=G.max.x-G.min.x,le=G.max.y-G.min.y,me=G.isBox3?G.max.z-G.min.z:1,Ee=G.min.x,De=G.min.y,Qe=G.isBox3?G.min.z:0;else{let Xe=Math.pow(2,-H);ye=Math.floor(x.width*Xe),le=Math.floor(x.height*Xe),x.isDataArrayTexture?me=Ke.depth:x.isData3DTexture?me=Math.floor(Ke.depth*Xe):me=1,Ee=0,De=0,Qe=0}F!==null?(we=F.x,He=F.y,ut=F.z):(we=0,He=0,ut=0);let je=ne.convert(D.format),Et=ne.convert(D.type),Me;D.isData3DTexture?(Le.setTexture3D(D,0),Me=B.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Le.setTexture2DArray(D,0),Me=B.TEXTURE_2D_ARRAY):(Le.setTexture2D(D,0),Me=B.TEXTURE_2D),re.activeTexture(B.TEXTURE0),re.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,D.flipY),re.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),re.pixelStorei(B.UNPACK_ALIGNMENT,D.unpackAlignment);let Bt=re.getParameter(B.UNPACK_ROW_LENGTH),Ye=re.getParameter(B.UNPACK_IMAGE_HEIGHT),ii=re.getParameter(B.UNPACK_SKIP_PIXELS),_t=re.getParameter(B.UNPACK_SKIP_ROWS),Os=re.getParameter(B.UNPACK_SKIP_IMAGES);re.pixelStorei(B.UNPACK_ROW_LENGTH,Ke.width),re.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ke.height),re.pixelStorei(B.UNPACK_SKIP_PIXELS,Ee),re.pixelStorei(B.UNPACK_SKIP_ROWS,De),re.pixelStorei(B.UNPACK_SKIP_IMAGES,Qe);let zn=x.isDataArrayTexture||x.isData3DTexture,si=D.isDataArrayTexture||D.isData3DTexture;if(x.isDepthTexture){let Xe=Te.get(x),xt=Te.get(D),sn=Te.get(Xe.__renderTarget),et=Te.get(xt.__renderTarget);re.bindFramebuffer(B.READ_FRAMEBUFFER,sn.__webglFramebuffer),re.bindFramebuffer(B.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let gt=0;gt<me;gt++)zn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Te.get(x).__webglTexture,H,Qe+gt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Te.get(D).__webglTexture,oe,ut+gt)),B.blitFramebuffer(Ee,De,Ee+ye,De+le,we,He,we+ye,He+le,B.DEPTH_BUFFER_BIT,B.NEAREST);re.bindFramebuffer(B.READ_FRAMEBUFFER,null),re.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(H!==0||x.isRenderTargetTexture||Te.has(x)){let Xe=Te.get(x),xt=Te.get(D);re.bindFramebuffer(B.READ_FRAMEBUFFER,z),re.bindFramebuffer(B.DRAW_FRAMEBUFFER,V);for(let sn=0;sn<me;sn++)zn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xe.__webglTexture,H,Qe+sn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Xe.__webglTexture,H),si?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,xt.__webglTexture,oe,ut+sn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xt.__webglTexture,oe),H!==0?B.blitFramebuffer(Ee,De,Ee+ye,De+le,we,He,we+ye,He+le,B.COLOR_BUFFER_BIT,B.NEAREST):si?B.copyTexSubImage3D(Me,oe,we,He,ut+sn,Ee,De,ye,le):B.copyTexSubImage2D(Me,oe,we,He,Ee,De,ye,le);re.bindFramebuffer(B.READ_FRAMEBUFFER,null),re.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else si?x.isDataTexture||x.isData3DTexture?B.texSubImage3D(Me,oe,we,He,ut,ye,le,me,je,Et,Ke.data):D.isCompressedArrayTexture?B.compressedTexSubImage3D(Me,oe,we,He,ut,Ke.width,Ke.height,me,je,Ke.data):B.texSubImage3D(Me,oe,we,He,ut,ye,le,me,je,Et,Ke):x.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,oe,we,He,ye,le,je,Et,Ke.data):x.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,oe,we,He,Ke.width,Ke.height,je,Ke.data):B.texSubImage2D(B.TEXTURE_2D,oe,we,He,ye,le,je,Et,Ke);re.pixelStorei(B.UNPACK_ROW_LENGTH,Bt),re.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ye),re.pixelStorei(B.UNPACK_SKIP_PIXELS,ii),re.pixelStorei(B.UNPACK_SKIP_ROWS,_t),re.pixelStorei(B.UNPACK_SKIP_IMAGES,Os),oe===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&B.generateMipmap(Me),re.unbindTexture()},this.initRenderTarget=function(x){Te.get(x).__webglFramebuffer===void 0&&Le.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Le.setTextureCube(x,0):x.isData3DTexture?Le.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Le.setTexture2DArray(x,0):Le.setTexture2D(x,0),re.unbindTexture()},this.resetState=function(){q=0,k=0,j=null,re.reset(),ce.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}};var Ch="data:image/png;base64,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";var yl=9,Dt=.62,Ml=2*Math.PI*Dt/yl,Ua=4,Ki=Ml*Ua,Ze={lit:0,a:1,b:0,c:0,rot:.2,x:0,y:0,z:6.2,sway:0,warm:1},wl=1,Ph=0,ml=0,Dh=0,El=!1,Rt,Fs,bn,ti,Sl,Bh,$i,On,Wt,Un,Ih=!1,yi=1,Ns=1,es=!0,Lh=`
uniform sampler2D uM; uniform vec3 uMix; uniform float uLit; uniform vec3 uCol;
float motif(vec2 uv){ vec3 s=texture2D(uM,uv).rgb; return (dot(s,uMix)-0.5)*0.24-.021*uMix.x; } // distance au bord, en tuiles
`;function xi(i){return new xs(Object.assign({color:1381916,metalness:.92,roughness:.42,envMapIntensity:1.15},i))}function Rh(i,e,t,n){return i.onBeforeCompile=s=>{Object.assign(s.uniforms,On),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vT;varying float vH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=vec2(uv.x*${e.toFixed(1)},uv.y*${t.toFixed(1)});vH=uv.y;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vT;varying float vH;`+Lh).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
 float dM=motif(vT); float fw=fwidth(dM)+1e-4; float hole=smoothstep(-fw,fw,dM-.006); if(hole>.96) discard; float lip=smoothstep(.05,.0,-dM);`).replace("#include <alphatest_fragment>","diffuseColor.a=1.-hole;").replace("#include <emissivemap_fragment>",n?`#include <emissivemap_fragment>
 totalEmissiveRadiance += uCol*uLit*(.30+.62*exp(-pow((vH-.42)*2.1,2.)));`:`#include <emissivemap_fragment>
 totalEmissiveRadiance += uCol*uLit*lip*.10;`)},i.customProgramCacheKey=()=>"aj"+e+t+n,i.alphaToCoverage=!0,i.side=n?yt:wn,i}function Ag(i){Rt=new La({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"}),Rt.debug.onShaderError=(T,E,b,y)=>{Oa("shader "+T.getShaderInfoLog(y)+T.getShaderInfoLog(b))},Rt.toneMapping=$t,Rt.outputColorSpace=hi,bn=new ui,ti=new It(34,1,.1,60),Un=new Ct,Un.wrapS=Un.wrapT=Fi,Un.generateMipmaps=!1,Un.minFilter=St,Un.flipY=!0;let e=new Image;e.onload=()=>{Un.image=e,Un.needsUpdate=!0,El=!0,es=!0,_l.ready=!0,document.documentElement.classList.add("lan-ok")},e.onerror=()=>Oa("motifs"),e.src=Ch,On={uM:{value:Un},uMix:{value:new U(1,0,0)},uLit:{value:0},uCol:{value:new Fe}};let t=Object.assign({uL:{value:new U},uRot:{value:0}},On),n=new Nt({uniforms:t,side:yt,vertexShader:"varying vec3 vP;varying vec3 vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=-normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;varying vec3 vP;varying vec3 vN;uniform vec3 uL;uniform float uRot;${Lh}
    float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
    float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}
    void main(){
      vec3 d=vP-uL; float dist=length(d); vec3 n=normalize(vN);
      float r=length(d.xz)+1e-4, t=${Dt.toFixed(4)}/r, y=d.y*t;
      float u=(atan(d.z,d.x)+uRot)/6.2831853*${yl.toFixed(1)}, v=y/${Ml.toFixed(5)}+${(Ua*.42).toFixed(3)};
      float inside=smoothstep(-.03,.05,v)*smoothstep(-.03,.05,${Ua.toFixed(1)}-v);
      float b=.012+.05*(1.-t);
      float m=smoothstep(-b,b,motif(vec2(u,v))-.012)*inside;
      vec2 q=abs(n.z)>.5?vP.xy:(abs(n.y)>.5?vP.xz:vP.zy);
      float pl=fb(q*1.3), gr=fb(q*7.);                       // tadelakt : chaux liss\xE9e
      float lam=max(dot(n,-d/dist),0.); lam=mix(lam,1.,.12);
      float att=1.25/(1.+.19*dist*dist);
      vec3 alb=mix(vec3(.80,.78,.86),vec3(1.,.97,.95),pl)*(0.86+.24*gr);
      vec3 base=vec3(.007,.012,.062)*(.5+.9*pl);            // la nuit bleue
      float halo=exp(-dist*.42)*.55;
      vec3 col=base+alb*uCol*uLit*(m*lam*att*1.75+halo*.13*(.7+.6*pl));
      gl_FragColor=vec4(col,1.);
    }`}),s=new ct(new Yn(15,8.6,9),n);s.position.set(0,.7,1.7),bn.add(s),bn.userData.wall=t;let r=new ui;r.background=new Fe(329231),[[2768127,5,[-5,2,2],[1,7]],[16757854,6,[5,1,1],[.7,6]],[16777215,3,[0,6,2],[5,.8]],[8425727,2,[1,0,6],[.5,6]]].forEach(([T,E,b,y])=>{let f=new ct(new qn(y[0],y[1]),new ki({color:new Fe(T).multiplyScalar(E),side:Vt}));f.position.set(...b),f.lookAt(0,0,0),r.add(f)});let a=new qi(Rt);bn.environment=a.fromScene(r,.03).texture,Wt=new An,bn.add(Wt);let o=new An;Wt.add(o),Wt.userData.spin=o;let l=-Ki*.42,c=l+Ki,h=160,m=(T,E,b,y,f)=>{let w=new ct(new Jn(T,T,E,h,1,!0),Rh(xi({}),y,b,!1));w.position.y=f,o.add(w);let I=new ct(new Jn(T-.014,T-.014,E,h,1,!0),Rh(xi({metalness:.2,roughness:.9,envMapIntensity:.1}),y,b,!0));I.position.y=f,o.add(I)};m(Dt,Ki,Ua,yl,(l+c)/2);let u=T=>{let E=new As(T.map(y=>new Be(y[0],y[1])),128),b=new ct(E,xi({side:Vt}));return o.add(b),b};u([[Dt-.02,c-.02],[Dt+.02,c-.02],[Dt+.028,c+.01],[Dt+.028,c+.075],[Dt+.01,c+.085],[.54,c+.09],[.53,c+.125],[.45,c+.14],[.44,c+.17],[.34,c+.2],[.32,c+.225],[.27,c+.235]]),m(.25,.235,2,13,c+.35),u([[.265,c+.46],[.275,c+.475],[.265,c+.495],[.235,c+.52],[.17,c+.575],[.1,c+.61],[.05,c+.625],[.04,c+.67],[0,c+.685]]),u([[Dt-.02,l+.02],[Dt+.02,l+.02],[Dt+.034,l-.01],[Dt+.034,l-.07],[Dt+0,l-.085],[.5,l-.1],[.4,l-.15],[.22,l-.2],[.09,l-.225],[.07,l-.26],[.085,l-.29],[.05,l-.33],[0,l-.35]]);for(let T of[l+Ml*2]){let E=new ct(new fi(Dt+.003,.011,10,160),xi({}));E.rotation.x=Math.PI/2,E.position.y=T,o.add(E)}for(let T=0;T<6;T++){let E=new ct(new Jn(.012,.012,Ki,8),xi({})),b=T/6*6.283;E.position.set(Math.cos(b)*(Dt+.002),(l+c)/2,Math.sin(b)*(Dt+.002)),o.add(E)}let g=new ct(new fi(.085,.014,14,48),xi({}));g.position.y=c+.765,Wt.add(g);for(let T=0;T<22;T++){let E=new ct(new fi(.045,.0105,10,28),xi({}));E.scale.y=1.45,E.position.y=c+.895+T*.098,E.rotation.y=T%2?Math.PI/2:0,Wt.add(E)}let A=new Nt({uniforms:On,vertexShader:"varying float h;varying vec3 n;void main(){h=uv.y;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;varying float h;varying vec3 n;uniform vec3 uCol;uniform float uLit;void main(){gl_FragColor=vec4(mix(vec3(1.),uCol,.45)*(uLit*(.75+2.0*pow(h,1.6))*(.6+.4*abs(n.z))+.01),1.);}"}),M=new ct(new Jn(.27,.27,Ki*.5,64),A);M.position.y=l+Ki*.25,Wt.add(M);let p=new ct(new vs(.075,24,24),new Nt({uniforms:On,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;uniform vec3 uCol;uniform float uLit;void main(){gl_FragColor=vec4(mix(uCol,vec3(1.),.6)*uLit*7.,1.);}"}));p.scale.set(.8,1.9,.8),p.position.y=0,Wt.add(p);let d=new Vi(5925887,1.6);d.position.set(-4,2,4),bn.add(d);let S=new Vi(16761466,.7);S.position.set(4,1,3),bn.add(S),Sl=new ui,Bh=new di(-1,1,1,-1,0,1),$i=new Nt({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},c:{value:new Be(.5,.5)},asp:{value:1},k:{value:1},col:On.uCol},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 c;uniform float asp,k;uniform vec3 col;
    float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
    void main(){vec3 o=texture2D(t,v).rgb;vec2 d=(c-v);float L=length(d*vec2(asp,1.));vec3 s=vec3(0.);float j=h(gl_FragCoord.xy);
      const int N=44;for(int i=0;i<N;i++){float f=(float(i)+j)/float(N);vec3 q=texture2D(t,v+d*f*.92).rgb;q=max(q-1.25,0.);s+=min(q,vec3(5.))*(1.-f*.55);}
      s/=float(N);o+=s*k*.95*exp(-L*1.7);
      o+=col*k*.05*exp(-L*3.);
      o=aces(o*1.12);float vg=length((v-.5)*vec2(1.,.8));o*=1.-.38*smoothstep(.32,.85,vg);o=mix(o*12.92,1.055*pow(max(o,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,o));
      o+=(j-.5)/200.;gl_FragColor=vec4(o,1.);}`}),Sl.add(new ct(new qn(2,2),$i)),za()}function za(){if(!Rt)return;let i=Rt.domElement;yi=i.clientWidth||innerWidth,Ns=i.clientHeight||innerHeight;let e=yi<760,t=Math.min(devicePixelRatio||1,e?1.6:1.5,1900/yi)*wl;Rt.setPixelRatio(t),Rt.setSize(yi,Ns,!1),ti.aspect=yi/Ns,ti.updateProjectionMatrix(),Fs&&Fs.dispose(),Fs=new Lt(Math.round(yi*t),Math.round(Ns*t),{type:Qt,samples:4}),es=!0}var gl=new Fe(1.25,.43,.05),Al=new Fe(1.22,.47,.17),vl=new Fe(.55,.76,1.18),xl=new U;function Nh(){if(!El||!Rt)return;let i=Ze.a+Ze.b+Ze.c||1;On.uMix.value.set(Ze.a/i,Ze.b/i,Ze.c/i),On.uLit.value=Ze.lit,On.uCol.value.setRGB((gl.r*Ze.a+Al.r*Ze.b+vl.r*Ze.c)/i,(gl.g*Ze.a+Al.g*Ze.b+vl.g*Ze.c)/i,(gl.b*Ze.a+Al.b*Ze.b+vl.b*Ze.c)/i),Wt.userData.spin.rotation.y=Ze.rot,Wt.rotation.z=Ze.sway,Wt.position.set(Math.sin(Ze.sway)*2.4,(1-Math.cos(Ze.sway))*2.4,0),bn.userData.wall.uL.value.copy(Wt.position),bn.userData.wall.uRot.value=Ze.rot,ti.position.set(Ze.x,Ze.y+.12,Ze.z),ti.lookAt(Ze.x,Ze.y,-1),ti.updateMatrixWorld(),xl.copy(Wt.position).project(ti),$i.uniforms.c.value.set(xl.x*.5+.5,xl.y*.5+.5),$i.uniforms.asp.value=yi/Ns,$i.uniforms.k.value=Ze.lit,$i.uniforms.t.value=Fs.texture,Rt.setRenderTarget(Fs),Rt.render(bn,ti),Rt.setRenderTarget(null),Rt.render(Sl,Bh)}function Oa(i){El=!1,_l.err=i,document.documentElement.classList.add("lan-no"),console.warn("lanterne",i)}var _l=window.LAN={S:Ze,size:za,frame:Nh,ready:!1,err:null,show(i){Ih=i,es=!0},touch(){es=!0}};try{Ag(document.getElementById("lan")),addEventListener("resize",za)}catch(i){Oa(String(i&&i.message||i))}Rt&&Rt.domElement.addEventListener("webglcontextlost",i=>{i.preventDefault(),Oa("contexte perdu")});(function i(){if(requestAnimationFrame(i),Ih&&es&&!_l.manual){es=!1,Nh();let e=performance.now(),t=e-Ph;Ph=e,t<400&&(ml+=t,++Dh===30&&(ml/30>36&&wl>.5&&(wl*=.75,za()),Dh=ml=0))}})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
