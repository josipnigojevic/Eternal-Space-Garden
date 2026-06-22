(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $a="177",$c=0,So=1,qc=2,Kl=1,Yc=2,bn=3,Bn=0,Se=1,Ue=2,Tn=0,Qn=1,Xe=2,wo=3,bo=4,Kc=5,Kn=100,jc=101,Jc=102,Zc=103,Qc=104,th=200,eh=201,nh=202,ih=203,ta=204,ea=205,sh=206,rh=207,ah=208,oh=209,lh=210,ch=211,hh=212,uh=213,dh=214,na=0,ia=1,sa=2,Ai=3,ra=4,aa=5,oa=6,la=7,jl=0,fh=1,ph=2,On=0,Jl=1,Zl=2,Ql=3,qa=4,tc=5,ec=6,nc=7,ic=300,Ci=301,Ri=302,ca=303,ha=304,rr=306,ua=1e3,Jn=1001,da=1002,Je=1003,mh=1004,ps=1005,pn=1006,vr=1007,Zn=1008,vn=1009,sc=1010,rc=1011,rs=1012,Ya=1013,ti=1014,mn=1015,An=1016,Ka=1017,ja=1018,as=1020,ac=35902,oc=1021,lc=1022,cn=1023,os=1026,ls=1027,Ja=1028,Za=1029,cc=1030,Qa=1031,to=1033,$s=33776,qs=33777,Ys=33778,Ks=33779,fa=35840,pa=35841,ma=35842,ga=35843,va=36196,_a=37492,xa=37496,ya=37808,Ma=37809,Sa=37810,wa=37811,ba=37812,Ea=37813,Ta=37814,Aa=37815,Ca=37816,Ra=37817,Pa=37818,Da=37819,Ia=37820,La=37821,js=36492,Ua=36494,Na=36495,hc=36283,Fa=36284,Oa=36285,Ba=36286,gh=3200,vh=3201,uc=0,_h=1,Fn="",je="srgb",Pi="srgb-linear",Qs="linear",re="srgb",oi=7680,Eo=519,xh=512,yh=513,Mh=514,dc=515,Sh=516,wh=517,bh=518,Eh=519,za=35044,To="300 es",En=2e3,tr=2001;class Fi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ao=1234567;const es=Math.PI/180,Di=180/Math.PI;function Oi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Vt(i,t,e){return Math.max(t,Math.min(e,i))}function eo(i,t){return(i%t+t)%t}function Th(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ah(i,t,e){return i!==t?(e-i)/(t-i):0}function ns(i,t,e){return(1-e)*i+e*t}function Ch(i,t,e,n){return ns(i,t,1-Math.exp(-e*n))}function Rh(i,t=1){return t-Math.abs(eo(i,t*2)-t)}function Ph(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Dh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ih(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Lh(i,t){return i+Math.random()*(t-i)}function Uh(i){return i*(.5-Math.random())}function Nh(i){i!==void 0&&(Ao=i);let t=Ao+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fh(i){return i*es}function Oh(i){return i*Di}function Bh(i){return(i&i-1)===0&&i!==0}function zh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hh(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),p=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const qt={DEG2RAD:es,RAD2DEG:Di,generateUUID:Oi,clamp:Vt,euclideanModulo:eo,mapLinear:Th,inverseLerp:Ah,lerp:ns,damp:Ch,pingpong:Rh,smoothstep:Ph,smootherstep:Dh,randInt:Ih,randFloat:Lh,randFloatSpread:Uh,seededRandom:Nh,degToRad:Fh,radToDeg:Oh,isPowerOfTwo:Bh,ceilPowerOfTwo:zh,floorPowerOfTwo:kh,setQuaternionFromProperEuler:Hh,normalize:Be,denormalize:wi};class ft{constructor(t=0,e=0){ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class un{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==p||h!==g){let m=1-o;const f=l*d+c*p+h*g+u*v,M=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const C=Math.sqrt(S),A=Math.atan2(C,f*M);m=Math.sin(m*A)/C,o=Math.sin(o*A)/C}const _=o*M;if(l=l*m+d*_,c=c*m+p*_,h=h*m+g*_,u=u*m+v*_,m===1-o){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-o*p,t[e+2]=c*g+h*p+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,n=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Co.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Co.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _r.copy(this).projectOnVector(t),this.sub(_r)}reflect(t){return this.sub(_r.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _r=new E,Co=new un;class zt{constructor(t,e,n,s,r,a,o,l,c){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=s[0],m=s[3],f=s[6],M=s[1],S=s[4],_=s[7],C=s[2],A=s[5],R=s[8];return r[0]=a*v+o*M+l*C,r[3]=a*m+o*S+l*A,r[6]=a*f+o*_+l*R,r[1]=c*v+h*M+u*C,r[4]=c*m+h*S+u*A,r[7]=c*f+h*_+u*R,r[2]=d*v+p*M+g*C,r[5]=d*m+p*S+g*A,r[8]=d*f+p*_+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(xr.makeScale(t,e)),this}rotate(t){return this.premultiply(xr.makeRotation(-t)),this}translate(t,e){return this.premultiply(xr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const xr=new zt;function fc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gh(){const i=er("canvas");return i.style.display="block",i}const Ro={};function Ei(i){i in Ro||(Ro[i]=!0,console.warn(i))}function Vh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Wh(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Xh(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Po=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Do=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $h(){const i={enabled:!0,workingColorSpace:Pi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===re&&(s.r=Cn(s.r),s.g=Cn(s.g),s.b=Cn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fn?Qs:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ei("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ei("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pi]:{primaries:t,whitePoint:n,transfer:Qs,toXYZ:Po,fromXYZ:Do,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:re,toXYZ:Po,fromXYZ:Do,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}const Kt=$h();function Cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ti(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let li;class qh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{li===void 0&&(li=er("canvas")),li.width=t.width,li.height=t.height;const s=li.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=li}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=er("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cn(e[n]/255)*255):e[n]=Cn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Yh=0;class no{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yr(s[a].image)):r.push(yr(s[a]))}else r=yr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function yr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kh=0;const Mr=new E;class ke extends Fi{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=Jn,s=Jn,r=pn,a=Zn,o=cn,l=vn,c=ke.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=Oi(),this.name="",this.source=new no(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mr).x}get height(){return this.source.getSize(Mr).y}get depth(){return this.source.getSize(Mr).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ic)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ua:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ua:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=ic;ke.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,n=0,s=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,_=(p+1)/2,C=(f+1)/2,A=(h+d)/4,R=(u+v)/4,D=(g+m)/4;return S>_&&S>C?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=A/n,r=R/n):_>C?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=D/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=R/r,s=D/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(d-h)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jh extends Fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new ke(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new no(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hn extends jh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class pc extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jh extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ni{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,rn):rn.fromBufferAttribute(r,a),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ms.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ms.copy(n.boundingBox)),ms.applyMatrix4(t.matrixWorld),this.union(ms)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($i),gs.subVectors(this.max,$i),ci.subVectors(t.a,$i),hi.subVectors(t.b,$i),ui.subVectors(t.c,$i),Pn.subVectors(hi,ci),Dn.subVectors(ui,hi),Hn.subVectors(ci,ui);let e=[0,-Pn.z,Pn.y,0,-Dn.z,Dn.y,0,-Hn.z,Hn.y,Pn.z,0,-Pn.x,Dn.z,0,-Dn.x,Hn.z,0,-Hn.x,-Pn.y,Pn.x,0,-Dn.y,Dn.x,0,-Hn.y,Hn.x,0];return!Sr(e,ci,hi,ui,gs)||(e=[1,0,0,0,1,0,0,0,1],!Sr(e,ci,hi,ui,gs))?!1:(vs.crossVectors(Pn,Dn),e=[vs.x,vs.y,vs.z],Sr(e,ci,hi,ui,gs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const xn=[new E,new E,new E,new E,new E,new E,new E,new E],rn=new E,ms=new ni,ci=new E,hi=new E,ui=new E,Pn=new E,Dn=new E,Hn=new E,$i=new E,gs=new E,vs=new E,Gn=new E;function Sr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gn.fromArray(i,r);const o=s.x*Math.abs(Gn.x)+s.y*Math.abs(Gn.y)+s.z*Math.abs(Gn.z),l=t.dot(Gn),c=e.dot(Gn),h=n.dot(Gn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Zh=new ni,qi=new E,wr=new E;class Bi{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Zh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qi.subVectors(t,this.center);const e=qi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qi.copy(t.center).add(wr)),this.expandByPoint(qi.copy(t.center).sub(wr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const yn=new E,br=new E,_s=new E,In=new E,Er=new E,xs=new E,Tr=new E;class mc{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yn.copy(this.origin).addScaledVector(this.direction,e),yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){br.copy(t).add(e).multiplyScalar(.5),_s.copy(e).sub(t).normalize(),In.copy(this.origin).sub(br);const r=t.distanceTo(e)*.5,a=-this.direction.dot(_s),o=In.dot(this.direction),l=-In.dot(_s),c=In.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(br).addScaledVector(_s,d),p}intersectSphere(t,e){yn.subVectors(t.center,this.origin);const n=yn.dot(this.direction),s=yn.dot(yn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,yn)!==null}intersectTriangle(t,e,n,s,r){Er.subVectors(e,t),xs.subVectors(n,t),Tr.crossVectors(Er,xs);let a=this.direction.dot(Tr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;In.subVectors(this.origin,t);const l=o*this.direction.dot(xs.crossVectors(In,xs));if(l<0)return null;const c=o*this.direction.dot(Er.cross(In));if(c<0||l+c>a)return null;const h=-o*In.dot(Tr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt{constructor(t,e,n,s,r,a,o,l,c,h,u,d,p,g,v,m){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,p,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,p,g,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/di.setFromMatrixColumn(t,0).length(),r=1/di.setFromMatrixColumn(t,1).length(),a=1/di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qh,t,tu)}lookAt(t,e,n){const s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),Ln.crossVectors(n,qe),Ln.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),Ln.crossVectors(n,qe)),Ln.normalize(),ys.crossVectors(qe,Ln),s[0]=Ln.x,s[4]=ys.x,s[8]=qe.x,s[1]=Ln.y,s[5]=ys.y,s[9]=qe.y,s[2]=Ln.z,s[6]=ys.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],M=n[3],S=n[7],_=n[11],C=n[15],A=s[0],R=s[4],D=s[8],w=s[12],y=s[1],I=s[5],k=s[9],O=s[13],V=s[2],q=s[6],W=s[10],j=s[14],z=s[3],rt=s[7],ut=s[11],St=s[15];return r[0]=a*A+o*y+l*V+c*z,r[4]=a*R+o*I+l*q+c*rt,r[8]=a*D+o*k+l*W+c*ut,r[12]=a*w+o*O+l*j+c*St,r[1]=h*A+u*y+d*V+p*z,r[5]=h*R+u*I+d*q+p*rt,r[9]=h*D+u*k+d*W+p*ut,r[13]=h*w+u*O+d*j+p*St,r[2]=g*A+v*y+m*V+f*z,r[6]=g*R+v*I+m*q+f*rt,r[10]=g*D+v*k+m*W+f*ut,r[14]=g*w+v*O+m*j+f*St,r[3]=M*A+S*y+_*V+C*z,r[7]=M*R+S*I+_*q+C*rt,r[11]=M*D+S*k+_*W+C*ut,r[15]=M*w+S*O+_*j+C*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+v*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],M=u*m*c-v*d*c+v*l*p-o*m*p-u*l*f+o*d*f,S=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,_=h*v*c-g*u*c+g*o*p-a*v*p-h*o*f+a*u*f,C=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,A=e*M+n*S+s*_+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=M*R,t[1]=(v*d*r-u*m*r-v*s*p+n*m*p+u*s*f-n*d*f)*R,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*f+n*l*f)*R,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*R,t[4]=S*R,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*R,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*f-e*l*f)*R,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*R,t[8]=_*R,t[9]=(g*u*r-h*v*r-g*n*p+e*v*p+h*n*f-e*u*f)*R,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*f+e*o*f)*R,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*p-e*o*p)*R,t[12]=C*R,t[13]=(h*v*s-g*u*s+g*n*d-e*v*d-h*n*m+e*u*m)*R,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,v=a*h,m=a*u,f=o*u,M=l*c,S=l*h,_=l*u,C=n.x,A=n.y,R=n.z;return s[0]=(1-(v+f))*C,s[1]=(p+_)*C,s[2]=(g-S)*C,s[3]=0,s[4]=(p-_)*A,s[5]=(1-(d+f))*A,s[6]=(m+M)*A,s[7]=0,s[8]=(g+S)*R,s[9]=(m-M)*R,s[10]=(1-(d+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=di.set(s[0],s[1],s[2]).length();const a=di.set(s[4],s[5],s[6]).length(),o=di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],an.copy(this);const c=1/r,h=1/a,u=1/o;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,e.setFromRotationMatrix(an),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=En){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,g;if(o===En)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===tr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=En){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,p=(n+s)*h;let g,v;if(o===En)g=(a+r)*u,v=-2*u;else if(o===tr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const di=new E,an=new jt,Qh=new E(0,0,0),tu=new E(1,1,1),Ln=new E,ys=new E,qe=new E,Io=new jt,Lo=new un;class en{constructor(t=0,e=0,n=0,s=en.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Io.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Io,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lo.setFromEuler(this),this.setFromQuaternion(Lo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}en.DEFAULT_ORDER="XYZ";class gc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let eu=0;const Uo=new E,fi=new un,Mn=new jt,Ms=new E,Yi=new E,nu=new E,iu=new un,No=new E(1,0,0),Fo=new E(0,1,0),Oo=new E(0,0,1),Bo={type:"added"},su={type:"removed"},pi={type:"childadded",child:null},Ar={type:"childremoved",child:null};class xe extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new E,e=new en,n=new un,s=new E(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new zt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fi.setFromAxisAngle(t,e),this.quaternion.multiply(fi),this}rotateOnWorldAxis(t,e){return fi.setFromAxisAngle(t,e),this.quaternion.premultiply(fi),this}rotateX(t){return this.rotateOnAxis(No,t)}rotateY(t){return this.rotateOnAxis(Fo,t)}rotateZ(t){return this.rotateOnAxis(Oo,t)}translateOnAxis(t,e){return Uo.copy(t).applyQuaternion(this.quaternion),this.position.add(Uo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(No,t)}translateY(t){return this.translateOnAxis(Fo,t)}translateZ(t){return this.translateOnAxis(Oo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ms.copy(t):Ms.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(Yi,Ms,this.up):Mn.lookAt(Ms,Yi,this.up),this.quaternion.setFromRotationMatrix(Mn),s&&(Mn.extractRotation(s.matrixWorld),fi.setFromRotationMatrix(Mn),this.quaternion.premultiply(fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bo),pi.child=t,this.dispatchEvent(pi),pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(su),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bo),pi.child=t,this.dispatchEvent(pi),pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,t,nu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,iu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}xe.DEFAULT_UP=new E(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const on=new E,Sn=new E,Cr=new E,wn=new E,mi=new E,gi=new E,zo=new E,Rr=new E,Pr=new E,Dr=new E,Ir=new ae,Lr=new ae,Ur=new ae;class ln{constructor(t=new E,e=new E,n=new E){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),on.subVectors(t,e),s.cross(on);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){on.subVectors(s,e),Sn.subVectors(n,e),Cr.subVectors(t,e);const a=on.dot(on),o=on.dot(Sn),l=on.dot(Cr),c=Sn.dot(Sn),h=Sn.dot(Cr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wn.x),l.addScaledVector(a,wn.y),l.addScaledVector(o,wn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ir.setScalar(0),Lr.setScalar(0),Ur.setScalar(0),Ir.fromBufferAttribute(t,e),Lr.fromBufferAttribute(t,n),Ur.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ir,r.x),a.addScaledVector(Lr,r.y),a.addScaledVector(Ur,r.z),a}static isFrontFacing(t,e,n,s){return on.subVectors(n,e),Sn.subVectors(t,e),on.cross(Sn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return on.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),on.cross(Sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ln.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;mi.subVectors(s,n),gi.subVectors(r,n),Rr.subVectors(t,n);const l=mi.dot(Rr),c=gi.dot(Rr);if(l<=0&&c<=0)return e.copy(n);Pr.subVectors(t,s);const h=mi.dot(Pr),u=gi.dot(Pr);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(mi,a);Dr.subVectors(t,r);const p=mi.dot(Dr),g=gi.dot(Dr);if(g>=0&&p<=g)return e.copy(r);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(gi,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return zo.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(zo,o);const f=1/(m+v+d);return a=v*f,o=d*f,e.copy(n).addScaledVector(mi,a).addScaledVector(gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const vc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function Nr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Z{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=eo(t,1),e=Vt(e,0,1),n=Vt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Nr(a,r,t+1/3),this.g=Nr(a,r,t),this.b=Nr(a,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){const n=vc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return Kt.workingToColorSpace(Le.copy(this),t),Math.round(Vt(Le.r*255,0,255))*65536+Math.round(Vt(Le.g*255,0,255))*256+Math.round(Vt(Le.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Le.copy(this),e);const n=Le.r,s=Le.g,r=Le.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=je){Kt.workingToColorSpace(Le.copy(this),t);const e=Le.r,n=Le.g,s=Le.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(Ss);const n=ns(Un.h,Ss.h,e),s=ns(Un.s,Ss.s,e),r=ns(Un.l,Ss.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Le=new Z;Z.NAMES=vc;let ru=0;class zi extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=Qn,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=ea,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Z(0,0,0),this.blendAlpha=0,this.depthFunc=Ai,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oi,this.stencilZFail=oi,this.stencilZPass=oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qn&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ta&&(n.blendSrc=this.blendSrc),this.blendDst!==ea&&(n.blendDst=this.blendDst),this.blendEquation!==Kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ai&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ne extends zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Z(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Me=new E,ws=new ft;let au=0;class ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:au++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=za,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ws.fromBufferAttribute(this,e),ws.applyMatrix3(t),this.setXY(e,ws.x,ws.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==za&&(t.usage=this.usage),t}}class _c extends ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class xc extends ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Gt extends ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ou=0;const tn=new jt,Fr=new xe,vi=new E,Ye=new ni,Ki=new ni,Ae=new E;class de extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fc(t)?xc:_c)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return Fr.lookAt(t),Fr.updateMatrix(),this.applyMatrix4(Fr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vi).negate(),this.translate(vi.x,vi.y,vi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ki.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(Ye.min,Ki.min),Ye.expandByPoint(Ae),Ae.addVectors(Ye.max,Ki.max),Ye.expandByPoint(Ae)):(Ye.expandByPoint(Ki.min),Ye.expandByPoint(Ki.max))}Ye.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ae.fromBufferAttribute(o,c),l&&(vi.fromBufferAttribute(t,c),Ae.add(vi)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ge(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new E,l[D]=new E;const c=new E,h=new E,u=new E,d=new ft,p=new ft,g=new ft,v=new E,m=new E;function f(D,w,y){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),o[D].add(v),o[w].add(v),o[y].add(v),l[D].add(m),l[w].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,w=M.length;D<w;++D){const y=M[D],I=y.start,k=y.count;for(let O=I,V=I+k;O<V;O+=3)f(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const S=new E,_=new E,C=new E,A=new E;function R(D){C.fromBufferAttribute(s,D),A.copy(C);const w=o[D];S.copy(w),S.sub(C.multiplyScalar(C.dot(w))).normalize(),_.crossVectors(A,w);const I=_.dot(l[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,I)}for(let D=0,w=M.length;D<w;++D){const y=M[D],I=y.start,k=y.count;for(let O=I,V=I+k;O<V;O+=3)R(t.getX(O+0)),R(t.getX(O+1)),R(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new E,r=new E,a=new E,o=new E,l=new E,c=new E,h=new E,u=new E;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new ge(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new de,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ko=new jt,Vn=new mc,bs=new Bi,Ho=new E,Es=new E,Ts=new E,As=new E,Or=new E,Cs=new E,Go=new E,Rs=new E;class st extends xe{constructor(t=new de,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Cs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Or.fromBufferAttribute(u,t),a?Cs.addScaledVector(Or,h):Cs.addScaledVector(Or.sub(e),h))}e.add(Cs)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bs.copy(n.boundingSphere),bs.applyMatrix4(r),Vn.copy(t.ray).recast(t.near),!(bs.containsPoint(Vn.origin)===!1&&(Vn.intersectSphere(bs,Ho)===null||Vn.origin.distanceToSquared(Ho)>(t.far-t.near)**2))&&(ko.copy(r).invert(),Vn.copy(t.ray).applyMatrix4(ko),!(n.boundingBox!==null&&Vn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,C=S;_<C;_+=3){const A=o.getX(_),R=o.getX(_+1),D=o.getX(_+2);s=Ps(this,f,t,n,c,h,u,A,R,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const M=o.getX(m),S=o.getX(m+1),_=o.getX(m+2);s=Ps(this,a,t,n,c,h,u,M,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=a[m.materialIndex],M=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=M,C=S;_<C;_+=3){const A=_,R=_+1,D=_+2;s=Ps(this,f,t,n,c,h,u,A,R,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const M=m,S=m+1,_=m+2;s=Ps(this,a,t,n,c,h,u,M,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function lu(i,t,e,n,s,r,a,o){let l;if(t.side===Se?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Bn,o),l===null)return null;Rs.copy(o),Rs.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Rs);return c<e.near||c>e.far?null:{distance:c,point:Rs.clone(),object:i}}function Ps(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Es),i.getVertexPosition(l,Ts),i.getVertexPosition(c,As);const h=lu(i,t,e,n,Es,Ts,As,Go);if(h){const u=new E;ln.getBarycoord(Go,Es,Ts,As,u),s&&(h.uv=ln.getInterpolatedAttribute(s,o,l,c,u,new ft)),r&&(h.uv1=ln.getInterpolatedAttribute(r,o,l,c,u,new ft)),a&&(h.normal=ln.getInterpolatedAttribute(a,o,l,c,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new E,materialIndex:0};ln.getNormal(Es,Ts,As,d.normal),h.face=d,h.barycoord=u}return h}class ii extends de{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2));function g(v,m,f,M,S,_,C,A,R,D,w){const y=_/R,I=C/D,k=_/2,O=C/2,V=A/2,q=R+1,W=D+1;let j=0,z=0;const rt=new E;for(let ut=0;ut<W;ut++){const St=ut*I-O;for(let Bt=0;Bt<q;Bt++){const Yt=Bt*y-k;rt[v]=Yt*M,rt[m]=St*S,rt[f]=V,c.push(rt.x,rt.y,rt.z),rt[v]=0,rt[m]=0,rt[f]=A>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Bt/R),u.push(1-ut/D),j+=1}}for(let ut=0;ut<D;ut++)for(let St=0;St<R;St++){const Bt=d+St+q*ut,Yt=d+St+q*(ut+1),$=d+(St+1)+q*(ut+1),it=d+(St+1)+q*ut;l.push(Bt,Yt,it),l.push(Yt,$,it),z+=6}o.addGroup(p,z,w),p+=z,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ii(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ii(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ze(i){const t={};for(let e=0;e<i.length;e++){const n=Ii(i[e]);for(const s in n)t[s]=n[s]}return t}function cu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const cs={clone:Ii,merge:ze};var hu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ve extends zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hu,this.fragmentShader=uu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ii(t.uniforms),this.uniformsGroups=cu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Mc extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=En}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Nn=new E,Vo=new ft,Wo=new ft;class We extends Mc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Di*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(es*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Di*2*Math.atan(Math.tan(es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z)}getViewSize(t,e){return this.getViewBounds(t,Vo,Wo),e.subVectors(Wo,Vo)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(es*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _i=-90,xi=1;class du extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new We(_i,xi,t,e);s.layers=this.layers,this.add(s);const r=new We(_i,xi,t,e);r.layers=this.layers,this.add(r);const a=new We(_i,xi,t,e);a.layers=this.layers,this.add(a);const o=new We(_i,xi,t,e);o.layers=this.layers,this.add(o);const l=new We(_i,xi,t,e);l.layers=this.layers,this.add(l);const c=new We(_i,xi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Sc extends ke{constructor(t=[],e=Ci,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class fu extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Sc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ii(5,5,5),r=new ve({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Se,blending:Tn});r.uniforms.tEquirect.value=e;const a=new st(s,r),o=e.minFilter;return e.minFilter===Zn&&(e.minFilter=pn),new du(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class oe extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pu={type:"move"};class Br{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ar{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Z(t),this.density=e}clone(){return new ar(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class wc extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class mu extends ke{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Je,h=Je,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xo extends ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const yi=new jt,$o=new jt,Ds=[],qo=new ni,gu=new jt,ji=new st,Ji=new Bi;class Li extends st{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yi),qo.copy(t.boundingBox).applyMatrix4(yi),this.boundingBox.union(qo)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,yi),Ji.copy(t.boundingSphere).applyMatrix4(yi),this.boundingSphere.union(Ji)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ji.geometry=this.geometry,ji.material=this.material,ji.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ji.copy(this.boundingSphere),Ji.applyMatrix4(n),t.ray.intersectsSphere(Ji)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yi),$o.multiplyMatrices(n,yi),ji.matrixWorld=$o,ji.raycast(t,Ds);for(let a=0,o=Ds.length;a<o;a++){const l=Ds[a];l.instanceId=r,l.object=this,e.push(l)}Ds.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mu(new Float32Array(s*this.count),s,this.count,Ja,mn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const zr=new E,vu=new E,_u=new zt;class qn{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=zr.subVectors(n,e).cross(vu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(zr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||_u.getNormalMatrix(t),s=this.coplanarPoint(zr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wn=new Bi,Is=new E;class io{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,a=new qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],v=s[10],m=s[11],f=s[12],M=s[13],S=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,m-p,_-f).normalize(),n[1].setComponents(l+r,d+c,m+p,_+f).normalize(),n[2].setComponents(l+a,d+h,m+g,_+M).normalize(),n[3].setComponents(l-a,d-h,m-g,_-M).normalize(),n[4].setComponents(l-o,d-u,m-v,_-S).normalize(),e===En)n[5].setComponents(l+o,d+u,m+v,_+S).normalize();else if(e===tr)n[5].setComponents(o,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wn)}intersectsSprite(t){return Wn.center.set(0,0,0),Wn.radius=.7071067811865476,Wn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Is.x=s.normal.x>0?t.max.x:t.min.x,Is.y=s.normal.y>0?t.max.y:t.min.y,Is.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Is)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class so extends zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Z(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Yo=new jt,ka=new mc,Ls=new Bi,Us=new E;class nr extends xe{constructor(t=new de,e=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ls.copy(n.boundingSphere),Ls.applyMatrix4(s),Ls.radius+=r,t.ray.intersectsSphere(Ls)===!1)return;Yo.copy(s).invert(),ka.copy(t.ray).applyMatrix4(Yo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,v=p;g<v;g++){const m=c.getX(g);Us.fromBufferAttribute(u,m),Ko(Us,m,l,s,t,e,this)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,v=p;g<v;g++)Us.fromBufferAttribute(u,g),Ko(Us,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ko(i,t,e,n,s,r,a){const o=ka.distanceSqToPoint(i);if(o<e){const l=new E;ka.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class bc extends ke{constructor(t,e,n=ti,s,r,a,o=Je,l=Je,c,h=os,u=1){if(h!==os&&h!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new no(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class or extends de{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,p=2*u+d,g=n*2+r,v=s+1,m=new E,f=new E;for(let M=0;M<=g;M++){let S=0,_=0,C=0,A=0;if(M<=n){const w=M/n,y=w*Math.PI/2;_=-h-t*Math.cos(y),C=t*Math.sin(y),A=-t*Math.cos(y),S=w*u}else if(M<=n+r){const w=(M-n)/r;_=-h+w*e,C=t,A=0,S=u+w*d}else{const w=(M-n-r)/n,y=w*Math.PI/2;_=h+t*Math.sin(y),C=t*Math.cos(y),A=t*Math.sin(y),S=u+d+w*u}const R=Math.max(0,Math.min(1,S/p));let D=0;M===0?D=.5/s:M===g&&(D=-.5/s);for(let w=0;w<=s;w++){const y=w/s,I=y*Math.PI*2,k=Math.sin(I),O=Math.cos(I);f.x=-C*O,f.y=_,f.z=C*k,o.push(f.x,f.y,f.z),m.set(-C*O,A,C*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(y+D,R)}if(M>0){const w=(M-1)*v;for(let y=0;y<s;y++){const I=w+y,k=w+y+1,O=M*v+y,V=M*v+y+1;a.push(I,k,O),a.push(k,V,O)}}}this.setIndex(a),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(l,3)),this.setAttribute("uv",new Gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new or(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class lr extends de{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new E,h=new ft;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Gt(a,3)),this.setAttribute("normal",new Gt(o,3)),this.setAttribute("uv",new Gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class be extends de{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const v=[],m=n/2;let f=0;M(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(p,2));function M(){const _=new E,C=new E;let A=0;const R=(e-t)/n;for(let D=0;D<=r;D++){const w=[],y=D/r,I=y*(e-t)+t;for(let k=0;k<=s;k++){const O=k/s,V=O*l+o,q=Math.sin(V),W=Math.cos(V);C.x=I*q,C.y=-y*n+m,C.z=I*W,u.push(C.x,C.y,C.z),_.set(q,R,W).normalize(),d.push(_.x,_.y,_.z),p.push(O,1-y),w.push(g++)}v.push(w)}for(let D=0;D<s;D++)for(let w=0;w<r;w++){const y=v[w][D],I=v[w+1][D],k=v[w+1][D+1],O=v[w][D+1];(t>0||w!==0)&&(h.push(y,I,O),A+=3),(e>0||w!==r-1)&&(h.push(I,k,O),A+=3)}c.addGroup(f,A,0),f+=A}function S(_){const C=g,A=new ft,R=new E;let D=0;const w=_===!0?t:e,y=_===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*y,0),d.push(0,y,0),p.push(.5,.5),g++;const I=g;for(let k=0;k<=s;k++){const V=k/s*l+o,q=Math.cos(V),W=Math.sin(V);R.x=w*W,R.y=m*y,R.z=w*q,u.push(R.x,R.y,R.z),d.push(0,y,0),A.x=q*.5+.5,A.y=W*.5*y+.5,p.push(A.x,A.y),g++}for(let k=0;k<s;k++){const O=C+k,V=I+k;_===!0?h.push(V,V+1,O):h.push(V+1,V,O),D+=3}c.addGroup(f,D,_===!0?1:2),f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new be(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ye extends be{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ye(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ki extends de{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const S=new E,_=new E,C=new E;for(let A=0;A<e.length;A+=3)p(e[A+0],S),p(e[A+1],_),p(e[A+2],C),l(S,_,C,M)}function l(M,S,_,C){const A=C+1,R=[];for(let D=0;D<=A;D++){R[D]=[];const w=M.clone().lerp(_,D/A),y=S.clone().lerp(_,D/A),I=A-D;for(let k=0;k<=I;k++)k===0&&D===A?R[D][k]=w:R[D][k]=w.clone().lerp(y,k/I)}for(let D=0;D<A;D++)for(let w=0;w<2*(A-D)-1;w++){const y=Math.floor(w/2);w%2===0?(d(R[D][y+1]),d(R[D+1][y]),d(R[D][y])):(d(R[D][y+1]),d(R[D+1][y+1]),d(R[D+1][y]))}}function c(M){const S=new E;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(M),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){const M=new E;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];const _=m(M)/2/Math.PI+.5,C=f(M)/Math.PI+.5;a.push(_,1-C)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const S=a[M+0],_=a[M+2],C=a[M+4],A=Math.max(S,_,C),R=Math.min(S,_,C);A>.9&&R<.1&&(S<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),C<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function p(M,S){const _=M*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function g(){const M=new E,S=new E,_=new E,C=new E,A=new ft,R=new ft,D=new ft;for(let w=0,y=0;w<r.length;w+=9,y+=6){M.set(r[w+0],r[w+1],r[w+2]),S.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),A.set(a[y+0],a[y+1]),R.set(a[y+2],a[y+3]),D.set(a[y+4],a[y+5]),C.copy(M).add(S).add(_).divideScalar(3);const I=m(C);v(A,y+0,M,I),v(R,y+2,S,I),v(D,y+4,_,I)}}function v(M,S,_,C){C<0&&M.x===1&&(a[S]=M.x-1),_.x===0&&_.z===0&&(a[S]=C/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ki(t.vertices,t.indices,t.radius,t.details)}}class hs extends ki{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new hs(t.radius,t.detail)}}class Rn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ft:new E);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new E,s=[],r=[],a=[],o=new E,l=new jt;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new E)}r[0]=new E,a[0]=new E;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Vt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Vt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ec extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ft){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class xu extends Ec{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ro(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Ns=new E,kr=new ro,Hr=new ro,Gr=new ro;class Hi extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new E){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ns.subVectors(s[0],s[1]).add(s[0]),c=Ns);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ns.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ns),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),kr.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),Hr.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),Gr.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(kr.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Hr.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Gr.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(kr.calc(l),Hr.calc(l),Gr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new E().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function jo(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function yu(i,t){const e=1-i;return e*e*t}function Mu(i,t){return 2*(1-i)*i*t}function Su(i,t){return i*i*t}function is(i,t,e,n){return yu(i,t)+Mu(i,e)+Su(i,n)}function wu(i,t){const e=1-i;return e*e*e*t}function bu(i,t){const e=1-i;return 3*e*e*i*t}function Eu(i,t){return 3*(1-i)*i*i*t}function Tu(i,t){return i*i*i*t}function ss(i,t,e,n,s){return wu(i,t)+bu(i,e)+Eu(i,n)+Tu(i,s)}class Au extends Rn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ss(t,s.x,r.x,a.x,o.x),ss(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Cu extends Rn{constructor(t=new E,e=new E,n=new E,s=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new E){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ss(t,s.x,r.x,a.x,o.x),ss(t,s.y,r.y,a.y,o.y),ss(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ru extends Rn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pu extends Rn{constructor(t=new E,e=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new E){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new E){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Du extends Rn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(is(t,s.x,r.x,a.x),is(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tc extends Rn{constructor(t=new E,e=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new E){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(is(t,s.x,r.x,a.x),is(t,s.y,r.y,a.y),is(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Iu extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(jo(o,l.x,c.x,h.x,u.x),jo(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ft().fromArray(s))}return this}}var Lu=Object.freeze({__proto__:null,ArcCurve:xu,CatmullRomCurve3:Hi,CubicBezierCurve:Au,CubicBezierCurve3:Cu,EllipseCurve:Ec,LineCurve:Ru,LineCurve3:Pu,QuadraticBezierCurve:Du,QuadraticBezierCurve3:Tc,SplineCurve:Iu});class si extends ki{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new si(t.radius,t.detail)}}class cr extends ki{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new cr(t.radius,t.detail)}}class Gi extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){const M=f*d-a;for(let S=0;S<c;S++){const _=S*u-r;g.push(_,-M,0),v.push(0,0,1),m.push(S/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){const S=M+c*f,_=M+c*(f+1),C=M+1+c*(f+1),A=M+1+c*f;p.push(S,_,A),p.push(_,C,A)}this.setIndex(p),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(v,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gi(t.width,t.height,t.widthSegments,t.heightSegments)}}class hr extends de{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,p=new E,g=new ft;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const f=r+m/n*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){const m=v*(n+1);for(let f=0;f<n;f++){const M=f+m,S=M,_=M+n+1,C=M+n+2,A=M+1;o.push(S,_,A),o.push(_,C,A)}}this.setIndex(o),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Xt extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new E,d=new E,p=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){const M=[],S=f/n;let _=0;f===0&&a===0?_=.5/e:f===n&&l===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){const A=C/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+S*o),u.y=t*Math.cos(a+S*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(A+_,1-S),M.push(c++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<e;M++){const S=h[f][M+1],_=h[f][M],C=h[f+1][M],A=h[f+1][M+1];(f!==0||a>0)&&p.push(S,_,A),(f!==n-1||l<Math.PI)&&p.push(_,C,A)}this.setIndex(p),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(v,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ao extends ki{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ao(t.radius,t.detail)}}class gn extends de{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new E,u=new E,d=new E;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const v=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,M=(s+1)*p+g;a.push(v,m,M),a.push(m,f,M)}this.setIndex(a),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(l,3)),this.setAttribute("uv",new Gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class oo extends de{constructor(t=1,e=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);const o=[],l=[],c=[],h=[],u=new E,d=new E,p=new E,g=new E,v=new E,m=new E,f=new E;for(let S=0;S<=n;++S){const _=S/n*r*Math.PI*2;M(_,r,a,t,p),M(_+.01,r,a,t,g),m.subVectors(g,p),f.addVectors(g,p),v.crossVectors(m,f),f.crossVectors(v,m),v.normalize(),f.normalize();for(let C=0;C<=s;++C){const A=C/s*Math.PI*2,R=-e*Math.cos(A),D=e*Math.sin(A);u.x=p.x+(R*f.x+D*v.x),u.y=p.y+(R*f.y+D*v.y),u.z=p.z+(R*f.z+D*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(S/n),h.push(C/s)}}for(let S=1;S<=n;S++)for(let _=1;_<=s;_++){const C=(s+1)*(S-1)+(_-1),A=(s+1)*S+(_-1),R=(s+1)*S+_,D=(s+1)*(S-1)+_;o.push(C,A,D),o.push(A,R,D)}this.setIndex(o),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(h,2));function M(S,_,C,A,R){const D=Math.cos(S),w=Math.sin(S),y=C/_*S,I=Math.cos(y);R.x=A*(2+I)*.5*D,R.y=A*(2+I)*w*.5,R.z=A*Math.sin(y)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oo(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class ri extends de{constructor(t=new Tc(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new E,l=new E,c=new ft;let h=new E;const u=[],d=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(d,3)),this.setAttribute("uv",new Gt(p,2));function v(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),M(),f()}function m(S){h=t.getPointAt(S/e,h);const _=a.normals[S],C=a.binormals[S];for(let A=0;A<=s;A++){const R=A/s*Math.PI*2,D=Math.sin(R),w=-Math.cos(R);l.x=w*_.x+D*C.x,l.y=w*_.y+D*C.y,l.z=w*_.z+D*C.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let S=1;S<=e;S++)for(let _=1;_<=s;_++){const C=(s+1)*(S-1)+(_-1),A=(s+1)*S+(_-1),R=(s+1)*S+_,D=(s+1)*(S-1)+_;g.push(C,A,D),g.push(A,R,D)}}function M(){for(let S=0;S<=e;S++)for(let _=0;_<=s;_++)c.x=S/e,c.y=_/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ri(new Lu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Uu extends ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ce extends zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Z(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uc,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Nu extends Ce{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Z(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Z(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Z(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Fu extends zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ou extends zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ur extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Z(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ac extends ur{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Z(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Vr=new jt,Jo=new E,Zo=new E;class lo{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new io,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Jo.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jo),Zo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zo),e.updateMatrixWorld(),Vr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Bu extends lo{constructor(){super(new We(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Di*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class zu extends ur{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Bu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Qo=new jt,Zi=new E,Wr=new E;class ku extends lo{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Zi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Zi),Wr.copy(n.position),Wr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Wr),n.updateMatrixWorld(),s.makeTranslation(-Zi.x,-Zi.y,-Zi.z),Qo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qo)}}class ei extends ur{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ku}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class co extends Mc{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Hu extends lo{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ha extends ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new Hu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Gu extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Cc{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=tl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=tl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function tl(){return performance.now()}function el(i,t,e,n){const s=Vu(n);switch(e){case oc:return i*t;case Ja:return i*t/s.components*s.byteLength;case Za:return i*t/s.components*s.byteLength;case cc:return i*t*2/s.components*s.byteLength;case Qa:return i*t*2/s.components*s.byteLength;case lc:return i*t*3/s.components*s.byteLength;case cn:return i*t*4/s.components*s.byteLength;case to:return i*t*4/s.components*s.byteLength;case $s:case qs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ys:case Ks:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:case ga:return Math.max(i,16)*Math.max(t,8)/4;case fa:case ma:return Math.max(i,8)*Math.max(t,8)/2;case va:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ia:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case La:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case js:case Ua:case Na:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hc:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oa:case Ba:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vu(i){switch(i){case vn:case sc:return{byteLength:1,components:1};case rs:case rc:case An:return{byteLength:2,components:1};case Ka:case ja:return{byteLength:2,components:4};case ti:case Ya:case mn:return{byteLength:4,components:1};case ac:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$a}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$a);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wu(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Xu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$u=`#ifdef USE_ALPHAHASH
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
#endif`,qu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ku=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ju=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ju=`#ifdef USE_AOMAP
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
#endif`,Zu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qu=`#ifdef USE_BATCHING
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
#endif`,td=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ed=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,id=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sd=`#ifdef USE_IRIDESCENCE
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
#endif`,rd=`#ifdef USE_BUMPMAP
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
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pd=`#define PI 3.141592653589793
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
} // validated`,md=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gd=`vec3 transformedNormal = objectNormal;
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
#endif`,vd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_d=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Md="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wd=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ed=`#ifdef USE_ENVMAP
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
#endif`,Td=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ad=`#ifdef USE_ENVMAP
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
#endif`,Cd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Id=`#ifdef USE_GRADIENTMAP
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
}`,Ld=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ud=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fd=`uniform bool receiveShadow;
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
#endif`,Od=`#ifdef USE_ENVMAP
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
#endif`,Bd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gd=`PhysicalMaterial material;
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
#endif`,Vd=`struct PhysicalMaterial {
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
}`,Wd=`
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
#endif`,Xd=`#if defined( RE_IndirectDiffuse )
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
#endif`,$d=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tf=`#if defined( USE_POINTS_UV )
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
#endif`,ef=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,af=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,of=`#ifdef USE_MORPHTARGETS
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
#endif`,lf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ff=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pf=`#ifdef USE_NORMALMAP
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
#endif`,mf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ef=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Af=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Cf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pf=`float getShadowMask() {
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
}`,Df=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,If=`#ifdef USE_SKINNING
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
#endif`,Lf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uf=`#ifdef USE_SKINNING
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
#endif`,Nf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ff=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Of=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zf=`#ifdef USE_TRANSMISSION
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
#endif`,kf=`#ifdef USE_TRANSMISSION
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
#endif`,Hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$f=`uniform sampler2D t2D;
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
}`,qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jf=`#include <common>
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
}`,Zf=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qf=`#define DISTANCE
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
}`,tp=`#define DISTANCE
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,np=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`uniform float scale;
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
}`,sp=`uniform vec3 diffuse;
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
}`,rp=`#include <common>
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
}`,ap=`uniform vec3 diffuse;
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
}`,op=`#define LAMBERT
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
}`,lp=`#define LAMBERT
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
}`,cp=`#define MATCAP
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
}`,hp=`#define MATCAP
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
}`,up=`#define NORMAL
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
}`,dp=`#define NORMAL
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
}`,fp=`#define PHONG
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
}`,pp=`#define PHONG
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
}`,mp=`#define STANDARD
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
}`,gp=`#define STANDARD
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
}`,vp=`#define TOON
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
}`,_p=`#define TOON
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
}`,xp=`uniform float size;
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
}`,yp=`uniform vec3 diffuse;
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
}`,Mp=`#include <common>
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
}`,Sp=`uniform vec3 color;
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
}`,wp=`uniform float rotation;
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
}`,bp=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Xu,alphahash_pars_fragment:$u,alphamap_fragment:qu,alphamap_pars_fragment:Yu,alphatest_fragment:Ku,alphatest_pars_fragment:ju,aomap_fragment:Ju,aomap_pars_fragment:Zu,batching_pars_vertex:Qu,batching_vertex:td,begin_vertex:ed,beginnormal_vertex:nd,bsdfs:id,iridescence_fragment:sd,bumpmap_pars_fragment:rd,clipping_planes_fragment:ad,clipping_planes_pars_fragment:od,clipping_planes_pars_vertex:ld,clipping_planes_vertex:cd,color_fragment:hd,color_pars_fragment:ud,color_pars_vertex:dd,color_vertex:fd,common:pd,cube_uv_reflection_fragment:md,defaultnormal_vertex:gd,displacementmap_pars_vertex:vd,displacementmap_vertex:_d,emissivemap_fragment:xd,emissivemap_pars_fragment:yd,colorspace_fragment:Md,colorspace_pars_fragment:Sd,envmap_fragment:wd,envmap_common_pars_fragment:bd,envmap_pars_fragment:Ed,envmap_pars_vertex:Td,envmap_physical_pars_fragment:Od,envmap_vertex:Ad,fog_vertex:Cd,fog_pars_vertex:Rd,fog_fragment:Pd,fog_pars_fragment:Dd,gradientmap_pars_fragment:Id,lightmap_pars_fragment:Ld,lights_lambert_fragment:Ud,lights_lambert_pars_fragment:Nd,lights_pars_begin:Fd,lights_toon_fragment:Bd,lights_toon_pars_fragment:zd,lights_phong_fragment:kd,lights_phong_pars_fragment:Hd,lights_physical_fragment:Gd,lights_physical_pars_fragment:Vd,lights_fragment_begin:Wd,lights_fragment_maps:Xd,lights_fragment_end:$d,logdepthbuf_fragment:qd,logdepthbuf_pars_fragment:Yd,logdepthbuf_pars_vertex:Kd,logdepthbuf_vertex:jd,map_fragment:Jd,map_pars_fragment:Zd,map_particle_fragment:Qd,map_particle_pars_fragment:tf,metalnessmap_fragment:ef,metalnessmap_pars_fragment:nf,morphinstance_vertex:sf,morphcolor_vertex:rf,morphnormal_vertex:af,morphtarget_pars_vertex:of,morphtarget_vertex:lf,normal_fragment_begin:cf,normal_fragment_maps:hf,normal_pars_fragment:uf,normal_pars_vertex:df,normal_vertex:ff,normalmap_pars_fragment:pf,clearcoat_normal_fragment_begin:mf,clearcoat_normal_fragment_maps:gf,clearcoat_pars_fragment:vf,iridescence_pars_fragment:_f,opaque_fragment:xf,packing:yf,premultiplied_alpha_fragment:Mf,project_vertex:Sf,dithering_fragment:wf,dithering_pars_fragment:bf,roughnessmap_fragment:Ef,roughnessmap_pars_fragment:Tf,shadowmap_pars_fragment:Af,shadowmap_pars_vertex:Cf,shadowmap_vertex:Rf,shadowmask_pars_fragment:Pf,skinbase_vertex:Df,skinning_pars_vertex:If,skinning_vertex:Lf,skinnormal_vertex:Uf,specularmap_fragment:Nf,specularmap_pars_fragment:Ff,tonemapping_fragment:Of,tonemapping_pars_fragment:Bf,transmission_fragment:zf,transmission_pars_fragment:kf,uv_pars_fragment:Hf,uv_pars_vertex:Gf,uv_vertex:Vf,worldpos_vertex:Wf,background_vert:Xf,background_frag:$f,backgroundCube_vert:qf,backgroundCube_frag:Yf,cube_vert:Kf,cube_frag:jf,depth_vert:Jf,depth_frag:Zf,distanceRGBA_vert:Qf,distanceRGBA_frag:tp,equirect_vert:ep,equirect_frag:np,linedashed_vert:ip,linedashed_frag:sp,meshbasic_vert:rp,meshbasic_frag:ap,meshlambert_vert:op,meshlambert_frag:lp,meshmatcap_vert:cp,meshmatcap_frag:hp,meshnormal_vert:up,meshnormal_frag:dp,meshphong_vert:fp,meshphong_frag:pp,meshphysical_vert:mp,meshphysical_frag:gp,meshtoon_vert:vp,meshtoon_frag:_p,points_vert:xp,points_frag:yp,shadow_vert:Mp,shadow_frag:Sp,sprite_vert:wp,sprite_frag:bp},ot={common:{diffuse:{value:new Z(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Z(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Z(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Z(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},fn={basic:{uniforms:ze([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:ze([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Z(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:ze([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Z(0)},specular:{value:new Z(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:ze([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:ze([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Z(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:ze([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:ze([ot.points,ot.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:ze([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:ze([ot.common,ot.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:ze([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:ze([ot.sprite,ot.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:ze([ot.common,ot.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:ze([ot.lights,ot.fog,{color:{value:new Z(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};fn.physical={uniforms:ze([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Z(0)},specularColor:{value:new Z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const Fs={r:0,b:0,g:0},Xn=new en,Ep=new jt;function Tp(i,t,e,n,s,r,a){const o=new Z(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?e:t).get(_)),_}function v(S){let _=!1;const C=g(S);C===null?f(o,l):C&&C.isColor&&(f(C,1),_=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,_){const C=g(_);C&&(C.isCubeTexture||C.mapping===rr)?(h===void 0&&(h=new st(new ii(1,1,1),new ve({name:"BackgroundCubeMaterial",uniforms:Ii(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Se,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Xn.copy(_.backgroundRotation),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ep.makeRotationFromEuler(Xn)),h.material.toneMapped=Kt.getTransfer(C.colorSpace)!==re,(u!==C||d!==C.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new st(new Gi(2,2),new ve({name:"BackgroundMaterial",uniforms:Ii(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(C.colorSpace)!==re,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=C,d=C.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,_){S.getRGB(Fs,yc(i)),n.buffers.color.setClear(Fs.r,Fs.g,Fs.b,_,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,_=1){o.set(S),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(o,l)},render:v,addToRenderList:m,dispose:M}}function Ap(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(y,I,k,O,V){let q=!1;const W=u(O,k,I);r!==W&&(r=W,c(r.object)),q=p(y,O,k,V),q&&g(y,O,k,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,_(y,I,k,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,I,k){const O=k.wireframe===!0;let V=n[y.id];V===void 0&&(V={},n[y.id]=V);let q=V[I.id];q===void 0&&(q={},V[I.id]=q);let W=q[O];return W===void 0&&(W=d(l()),q[O]=W),W}function d(y){const I=[],k=[],O=[];for(let V=0;V<e;V++)I[V]=0,k[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:O,object:y,attributes:{},index:null}}function p(y,I,k,O){const V=r.attributes,q=I.attributes;let W=0;const j=k.getAttributes();for(const z in j)if(j[z].location>=0){const ut=V[z];let St=q[z];if(St===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(St=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(St=y.instanceColor)),ut===void 0||ut.attribute!==St||St&&ut.data!==St.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function g(y,I,k,O){const V={},q=I.attributes;let W=0;const j=k.getAttributes();for(const z in j)if(j[z].location>=0){let ut=q[z];ut===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor));const St={};St.attribute=ut,ut&&ut.data&&(St.data=ut.data),V[z]=St,W++}r.attributes=V,r.attributesNum=W,r.index=O}function v(){const y=r.newAttributes;for(let I=0,k=y.length;I<k;I++)y[I]=0}function m(y){f(y,0)}function f(y,I){const k=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;k[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),V[y]!==I&&(i.vertexAttribDivisor(y,I),V[y]=I)}function M(){const y=r.newAttributes,I=r.enabledAttributes;for(let k=0,O=I.length;k<O;k++)I[k]!==y[k]&&(i.disableVertexAttribArray(k),I[k]=0)}function S(y,I,k,O,V,q,W){W===!0?i.vertexAttribIPointer(y,I,k,V,q):i.vertexAttribPointer(y,I,k,O,V,q)}function _(y,I,k,O){v();const V=O.attributes,q=k.getAttributes(),W=I.defaultAttributeValues;for(const j in q){const z=q[j];if(z.location>=0){let rt=V[j];if(rt===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor)),rt!==void 0){const ut=rt.normalized,St=rt.itemSize,Bt=t.get(rt);if(Bt===void 0)continue;const Yt=Bt.buffer,$=Bt.type,it=Bt.bytesPerElement,Et=$===i.INT||$===i.UNSIGNED_INT||rt.gpuType===Ya;if(rt.isInterleavedBufferAttribute){const dt=rt.data,Tt=dt.stride,Qt=rt.offset;if(dt.isInstancedInterleavedBuffer){for(let Lt=0;Lt<z.locationSize;Lt++)f(z.location+Lt,dt.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Lt=0;Lt<z.locationSize;Lt++)m(z.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let Lt=0;Lt<z.locationSize;Lt++)S(z.location+Lt,St/z.locationSize,$,ut,Tt*it,(Qt+St/z.locationSize*Lt)*it,Et)}else{if(rt.isInstancedBufferAttribute){for(let dt=0;dt<z.locationSize;dt++)f(z.location+dt,rt.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let dt=0;dt<z.locationSize;dt++)m(z.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let dt=0;dt<z.locationSize;dt++)S(z.location+dt,St/z.locationSize,$,ut,St*it,St/z.locationSize*dt*it,Et)}}else if(W!==void 0){const ut=W[j];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(z.location,ut);break;case 3:i.vertexAttrib3fv(z.location,ut);break;case 4:i.vertexAttrib4fv(z.location,ut);break;default:i.vertexAttrib1fv(z.location,ut)}}}}M()}function C(){D();for(const y in n){const I=n[y];for(const k in I){const O=I[k];for(const V in O)h(O[V].object),delete O[V];delete I[k]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const I=n[y.id];for(const k in I){const O=I[k];for(const V in O)h(O[V].object),delete O[V];delete I[k]}delete n[y.id]}function R(y){for(const I in n){const k=n[I];if(k[y.id]===void 0)continue;const O=k[y.id];for(const V in O)h(O[V].object),delete O[V];delete k[y.id]}}function D(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Cp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Rp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==cn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const D=R===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==vn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==mn&&!D)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:C,maxSamples:A}}function Pp(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new qn,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,S=M*4;let _=f.clippingState||null;l.value=_,_=h(g,d,S,p);for(let C=0;C!==S;++C)_[C]=e[C];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=p+v*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,_=p;S!==v;++S,_+=4)a.copy(u[S]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Dp(i){let t=new WeakMap;function e(a,o){return o===ca?a.mapping=Ci:o===ha&&(a.mapping=Ri),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ca||o===ha)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new fu(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const bi=4,nl=[.125,.215,.35,.446,.526,.582],jn=20,Xr=new co,il=new Z;let $r=null,qr=0,Yr=0,Kr=!1;const Yn=(1+Math.sqrt(5))/2,Mi=1/Yn,sl=[new E(-Yn,Mi,0),new E(Yn,Mi,0),new E(-Mi,0,Yn),new E(Mi,0,Yn),new E(0,Yn,-Mi),new E(0,Yn,Mi),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],Ip=new E;class rl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=Ip}=r;$r=this._renderer.getRenderTarget(),qr=this._renderer.getActiveCubeFace(),Yr=this._renderer.getActiveMipmapLevel(),Kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ll(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ol(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($r,qr,Yr),this._renderer.xr.enabled=Kr,t.scissorTest=!1,Os(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ci||t.mapping===Ri?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$r=this._renderer.getRenderTarget(),qr=this._renderer.getActiveCubeFace(),Yr=this._renderer.getActiveMipmapLevel(),Kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:An,format:cn,colorSpace:Pi,depthBuffer:!1},s=al(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=al(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lp(r)),this._blurMaterial=Up(r,t,e)}return s}_compileMaterial(t){const e=new st(this._lodPlanes[0],t);this._renderer.compile(e,Xr)}_sceneToCubeUV(t,e,n,s,r){const l=new We(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(il),u.toneMapping=On,u.autoClear=!1;const g=new Ne({name:"PMREM.Background",side:Se,depthWrite:!1,depthTest:!1}),v=new st(new ii,g);let m=!1;const f=t.background;f?f.isColor&&(g.color.copy(f),t.background=null,m=!0):(g.color.copy(il),m=!0);for(let M=0;M<6;M++){const S=M%3;S===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):S===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));const _=this._cubeSize;Os(s,S*_,M>2?_:0,_,_),u.setRenderTarget(s),m&&u.render(v,l),u.render(t,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ci||t.mapping===Ri;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ll()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ol());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new st(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Os(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Xr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=sl[(s-r-1)%sl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new st(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*jn-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):jn;m>jn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${jn}`);const f=[];let M=0;for(let R=0;R<jn;++R){const D=R/v,w=Math.exp(-D*D/2);f.push(w),R===0?M+=w:R<m&&(M+=2*w)}for(let R=0;R<f.length;R++)f[R]=f[R]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;const _=this._sizeLods[s],C=3*_*(s>S-bi?s-S+bi:0),A=4*(this._cubeSize-_);Os(e,C,A,3*_,2*_),l.setRenderTarget(e),l.render(u,Xr)}}function Lp(i){const t=[],e=[],n=[];let s=i;const r=i-bi+1+nl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-bi?l=nl[a-i+bi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,f=1,M=new Float32Array(v*g*p),S=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let A=0;A<p;A++){const R=A%3*2/3-1,D=A>2?0:-1,w=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];M.set(w,v*g*A),S.set(d,m*g*A);const y=[A,A,A,A,A,A];_.set(y,f*g*A)}const C=new de;C.setAttribute("position",new ge(M,v)),C.setAttribute("uv",new ge(S,m)),C.setAttribute("faceIndex",new ge(_,f)),t.push(C),s>bi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function al(i,t,e){const n=new hn(i,t,e);return n.texture.mapping=rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Os(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Up(i,t,e){const n=new Float32Array(jn),s=new E(0,1,0);return new ve({name:"SphericalGaussianBlur",defines:{n:jn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ho(),fragmentShader:`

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
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function ol(){return new ve({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ho(),fragmentShader:`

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
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function ll(){return new ve({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function ho(){return`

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
	`}function Np(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ca||l===ha,h=l===Ci||l===Ri;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new rl(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new rl(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Fp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ei("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Op(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)t.update(d[p],i.ARRAY_BUFFER)}function c(u){const d=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const M=p.array;v=p.version;for(let S=0,_=M.length;S<_;S+=3){const C=M[S+0],A=M[S+1],R=M[S+2];d.push(C,A,A,R,R,C)}}else if(g!==void 0){const M=g.array;v=g.version;for(let S=0,_=M.length/3-1;S<_;S+=3){const C=S+0,A=S+1,R=S+2;d.push(C,A,A,R,R,C)}}else return;const m=new(fc(d)?xc:_c)(d,1);m.version=v;const f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Bp(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,v,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M]*v[M];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function zp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function kp(i,t,e){const n=new WeakMap,s=new ae;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let y=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var p=y;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let C=o.attributes.position.count*_,A=1;C>t.maxTextureSize&&(A=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const R=new Float32Array(C*A*4*u),D=new pc(R,C,A,u);D.type=mn,D.needsUpdate=!0;const w=_*4;for(let I=0;I<u;I++){const k=f[I],O=M[I],V=S[I],q=C*A*4*I;for(let W=0;W<k.count;W++){const j=W*w;g===!0&&(s.fromBufferAttribute(k,W),R[q+j+0]=s.x,R[q+j+1]=s.y,R[q+j+2]=s.z,R[q+j+3]=0),v===!0&&(s.fromBufferAttribute(O,W),R[q+j+4]=s.x,R[q+j+5]=s.y,R[q+j+6]=s.z,R[q+j+7]=0),m===!0&&(s.fromBufferAttribute(V,W),R[q+j+8]=s.x,R[q+j+9]=s.y,R[q+j+10]=s.z,R[q+j+11]=V.itemSize===4?s.w:1)}}d={count:u,texture:D,size:new ft(C,A)},n.set(o,d),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Hp(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Pc=new ke,cl=new bc(1,1),Dc=new pc,Ic=new Jh,Lc=new Sc,hl=[],ul=[],dl=new Float32Array(16),fl=new Float32Array(9),pl=new Float32Array(4);function Vi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=hl[s];if(r===void 0&&(r=new Float32Array(s),hl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function dr(i,t){let e=ul[t];e===void 0&&(e=new Int32Array(t),ul[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Gp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Vp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function Wp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function Xp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function $p(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;pl.set(n),i.uniformMatrix2fv(this.addr,!1,pl),Te(e,n)}}function qp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;fl.set(n),i.uniformMatrix3fv(this.addr,!1,fl),Te(e,n)}}function Yp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;dl.set(n),i.uniformMatrix4fv(this.addr,!1,dl),Te(e,n)}}function Kp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function Jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function Zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function Qp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function im(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(cl.compareFunction=dc,r=cl):r=Pc,e.setTexture2D(t||r,s)}function sm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ic,s)}function rm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Lc,s)}function am(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Dc,s)}function om(i){switch(i){case 5126:return Gp;case 35664:return Vp;case 35665:return Wp;case 35666:return Xp;case 35674:return $p;case 35675:return qp;case 35676:return Yp;case 5124:case 35670:return Kp;case 35667:case 35671:return jp;case 35668:case 35672:return Jp;case 35669:case 35673:return Zp;case 5125:return Qp;case 36294:return tm;case 36295:return em;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return am}}function lm(i,t){i.uniform1fv(this.addr,t)}function cm(i,t){const e=Vi(t,this.size,2);i.uniform2fv(this.addr,e)}function hm(i,t){const e=Vi(t,this.size,3);i.uniform3fv(this.addr,e)}function um(i,t){const e=Vi(t,this.size,4);i.uniform4fv(this.addr,e)}function dm(i,t){const e=Vi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function fm(i,t){const e=Vi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function pm(i,t){const e=Vi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function mm(i,t){i.uniform1iv(this.addr,t)}function gm(i,t){i.uniform2iv(this.addr,t)}function vm(i,t){i.uniform3iv(this.addr,t)}function _m(i,t){i.uniform4iv(this.addr,t)}function xm(i,t){i.uniform1uiv(this.addr,t)}function ym(i,t){i.uniform2uiv(this.addr,t)}function Mm(i,t){i.uniform3uiv(this.addr,t)}function Sm(i,t){i.uniform4uiv(this.addr,t)}function wm(i,t,e){const n=this.cache,s=t.length,r=dr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Pc,r[a])}function bm(i,t,e){const n=this.cache,s=t.length,r=dr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ic,r[a])}function Em(i,t,e){const n=this.cache,s=t.length,r=dr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Lc,r[a])}function Tm(i,t,e){const n=this.cache,s=t.length,r=dr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Dc,r[a])}function Am(i){switch(i){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return um;case 35674:return dm;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return vm;case 35669:case 35673:return _m;case 5125:return xm;case 36294:return ym;case 36295:return Mm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Tm}}class Cm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=om(e.type)}}class Rm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Am(e.type)}}class Pm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const jr=/(\w+)(\])?(\[|\.)?/g;function ml(i,t){i.seq.push(t),i.map[t.id]=t}function Dm(i,t,e){const n=i.name,s=n.length;for(jr.lastIndex=0;;){const r=jr.exec(n),a=jr.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ml(e,c===void 0?new Cm(o,i,t):new Rm(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Pm(o),ml(e,u)),e=u}}}class Js{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Dm(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function gl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Im=37297;let Lm=0;function Um(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const vl=new zt;function Nm(i){Kt._getMatrix(vl,Kt.workingColorSpace,i);const t=`mat3( ${vl.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case Qs:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _l(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Um(i.getShaderSource(t),a)}else return s}function Fm(i,t){const e=Nm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Om(i,t){let e;switch(t){case Jl:e="Linear";break;case Zl:e="Reinhard";break;case Ql:e="Cineon";break;case qa:e="ACESFilmic";break;case ec:e="AgX";break;case nc:e="Neutral";break;case tc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Bs=new E;function Bm(){Kt.getLuminanceCoefficients(Bs);const i=Bs.x.toFixed(4),t=Bs.y.toFixed(4),e=Bs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ts).join(`
`)}function km(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ts(i){return i!==""}function xl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Gm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ga(i){return i.replace(Gm,Wm)}const Vm=new Map;function Wm(i,t){let e=Ht[t];if(e===void 0){const n=Vm.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ga(e)}const Xm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ml(i){return i.replace(Xm,$m)}function $m(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sl(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function qm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Kl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ym(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ci:case Ri:t="ENVMAP_TYPE_CUBE";break;case rr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Km(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ri:t="ENVMAP_MODE_REFRACTION";break}return t}function jm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jl:t="ENVMAP_BLENDING_MULTIPLY";break;case fh:t="ENVMAP_BLENDING_MIX";break;case ph:t="ENVMAP_BLENDING_ADD";break}return t}function Jm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Zm(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=qm(e),c=Ym(e),h=Km(e),u=jm(e),d=Jm(e),p=zm(e),g=km(r),v=s.createProgram();let m,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ts).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ts).join(`
`),f.length>0&&(f+=`
`)):(m=[Sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ts).join(`
`),f=[Sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?Ht.tonemapping_pars_fragment:"",e.toneMapping!==On?Om("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Fm("linearToOutputTexel",e.outputColorSpace),Bm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ts).join(`
`)),a=Ga(a),a=xl(a,e),a=yl(a,e),o=Ga(o),o=xl(o,e),o=yl(o,e),a=Ml(a),o=Ml(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===To?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===To?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=M+m+a,_=M+f+o,C=gl(s,s.VERTEX_SHADER,S),A=gl(s,s.FRAGMENT_SHADER,_);s.attachShader(v,C),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(I){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(C).trim(),V=s.getShaderInfoLog(A).trim();let q=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,A);else{const j=_l(s,C,"vertex"),z=_l(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+j+`
`+z)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||V==="")&&(W=!1);W&&(I.diagnostics={runnable:q,programLog:k,vertexShader:{log:O,prefix:m},fragmentShader:{log:V,prefix:f}})}s.deleteShader(C),s.deleteShader(A),D=new Js(s,v),w=Hm(s,v)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Im)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=A,this}let Qm=0;class t0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new e0(t),e.set(t,n)),n}}class e0{constructor(t){this.id=Qm++,this.code=t,this.usedTimes=0}}function n0(i,t,e,n,s,r,a){const o=new gc,l=new t0,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,y,I,k,O){const V=k.fog,q=O.geometry,W=w.isMeshStandardMaterial?k.environment:null,j=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),z=j&&j.mapping===rr?j.image.height:null,rt=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const ut=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,St=ut!==void 0?ut.length:0;let Bt=0;q.morphAttributes.position!==void 0&&(Bt=1),q.morphAttributes.normal!==void 0&&(Bt=2),q.morphAttributes.color!==void 0&&(Bt=3);let Yt,$,it,Et;if(rt){const ie=fn[rt];Yt=ie.vertexShader,$=ie.fragmentShader}else Yt=w.vertexShader,$=w.fragmentShader,l.update(w),it=l.getVertexShaderID(w),Et=l.getFragmentShaderID(w);const dt=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),Qt=O.isInstancedMesh===!0,Lt=O.isBatchedMesh===!0,fe=!!w.map,pe=!!w.matcap,te=!!j,L=!!w.aoMap,Fe=!!w.lightMap,ee=!!w.bumpMap,le=!!w.normalMap,Mt=!!w.displacementMap,Jt=!!w.emissiveMap,Ct=!!w.metalnessMap,kt=!!w.roughnessMap,we=w.anisotropy>0,P=w.clearcoat>0,x=w.dispersion>0,B=w.iridescence>0,Y=w.sheen>0,J=w.transmission>0,X=we&&!!w.anisotropyMap,wt=P&&!!w.clearcoatMap,lt=P&&!!w.clearcoatNormalMap,xt=P&&!!w.clearcoatRoughnessMap,bt=B&&!!w.iridescenceMap,Q=B&&!!w.iridescenceThicknessMap,pt=Y&&!!w.sheenColorMap,It=Y&&!!w.sheenRoughnessMap,Dt=!!w.specularMap,at=!!w.specularColorMap,Ft=!!w.specularIntensityMap,U=J&&!!w.transmissionMap,ct=J&&!!w.thicknessMap,tt=!!w.gradientMap,gt=!!w.alphaMap,et=w.alphaTest>0,K=!!w.alphaHash,vt=!!w.extensions;let Ot=On;w.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Ot=i.toneMapping);const ce={shaderID:rt,shaderType:w.type,shaderName:w.name,vertexShader:Yt,fragmentShader:$,defines:w.defines,customVertexShaderID:it,customFragmentShaderID:Et,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Lt,batchingColor:Lt&&O._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&O.instanceColor!==null,instancingMorph:Qt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Pi,alphaToCoverage:!!w.alphaToCoverage,map:fe,matcap:pe,envMap:te,envMapMode:te&&j.mapping,envMapCubeUVHeight:z,aoMap:L,lightMap:Fe,bumpMap:ee,normalMap:le,displacementMap:d&&Mt,emissiveMap:Jt,normalMapObjectSpace:le&&w.normalMapType===_h,normalMapTangentSpace:le&&w.normalMapType===uc,metalnessMap:Ct,roughnessMap:kt,anisotropy:we,anisotropyMap:X,clearcoat:P,clearcoatMap:wt,clearcoatNormalMap:lt,clearcoatRoughnessMap:xt,dispersion:x,iridescence:B,iridescenceMap:bt,iridescenceThicknessMap:Q,sheen:Y,sheenColorMap:pt,sheenRoughnessMap:It,specularMap:Dt,specularColorMap:at,specularIntensityMap:Ft,transmission:J,transmissionMap:U,thicknessMap:ct,gradientMap:tt,opaque:w.transparent===!1&&w.blending===Qn&&w.alphaToCoverage===!1,alphaMap:gt,alphaTest:et,alphaHash:K,combine:w.combine,mapUv:fe&&v(w.map.channel),aoMapUv:L&&v(w.aoMap.channel),lightMapUv:Fe&&v(w.lightMap.channel),bumpMapUv:ee&&v(w.bumpMap.channel),normalMapUv:le&&v(w.normalMap.channel),displacementMapUv:Mt&&v(w.displacementMap.channel),emissiveMapUv:Jt&&v(w.emissiveMap.channel),metalnessMapUv:Ct&&v(w.metalnessMap.channel),roughnessMapUv:kt&&v(w.roughnessMap.channel),anisotropyMapUv:X&&v(w.anisotropyMap.channel),clearcoatMapUv:wt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:lt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:It&&v(w.sheenRoughnessMap.channel),specularMapUv:Dt&&v(w.specularMap.channel),specularColorMapUv:at&&v(w.specularColorMap.channel),specularIntensityMapUv:Ft&&v(w.specularIntensityMap.channel),transmissionMapUv:U&&v(w.transmissionMap.channel),thicknessMapUv:ct&&v(w.thicknessMap.channel),alphaMapUv:gt&&v(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(le||we),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!q.attributes.uv&&(fe||gt),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Tt,skinning:O.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Bt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:fe&&w.map.isVideoTexture===!0&&Kt.getTransfer(w.map.colorSpace)===re,decodeVideoTextureEmissive:Jt&&w.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(w.emissiveMap.colorSpace)===re,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ue,flipSided:w.side===Se,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:vt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&w.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ce.vertexUv1s=c.has(1),ce.vertexUv2s=c.has(2),ce.vertexUv3s=c.has(3),c.clear(),ce}function f(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const I in w.defines)y.push(I),y.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(M(y,w),S(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function M(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function S(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){const y=g[w.type];let I;if(y){const k=fn[y];I=cs.clone(k.uniforms)}else I=w.uniforms;return I}function C(w,y){let I;for(let k=0,O=h.length;k<O;k++){const V=h[k];if(V.cacheKey===y){I=V,++I.usedTimes;break}}return I===void 0&&(I=new Zm(i,y,w,r),h.push(I)),I}function A(w){if(--w.usedTimes===0){const y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function R(w){l.remove(w)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:C,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:D}}function i0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function s0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function wl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,g,v,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),t++,f}function o(u,d,p,g,v,m){const f=a(u,d,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,g,v,m){const f=a(u,d,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||s0),n.length>1&&n.sort(d||wl),s.length>1&&s.sort(d||wl)}function h(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function r0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new bl,i.set(n,[a])):s>=r.length?(a=new bl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function a0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new Z};break;case"SpotLight":e={position:new E,direction:new E,color:new Z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new Z,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new Z,groundColor:new Z};break;case"RectAreaLight":e={color:new Z,position:new E,halfWidth:new E,halfHeight:new E};break}return i[t.id]=e,e}}}function o0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let l0=0;function c0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function h0(i){const t=new a0,e=o0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new E);const s=new E,r=new jt,a=new jt;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,M=0,S=0,_=0,C=0,A=0,R=0;c.sort(c0);for(let w=0,y=c.length;w<y;w++){const I=c[w],k=I.color,O=I.intensity,V=I.distance,q=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=k.r*O,u+=k.g*O,d+=k.b*O;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],O);R++}else if(I.isDirectionalLight){const W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const j=I.shadow,z=e.get(I);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=I.shadow.matrix,M++}n.directional[p]=W,p++}else if(I.isSpotLight){const W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(k).multiplyScalar(O),W.distance=V,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[v]=W;const j=I.shadow;if(I.map&&(n.spotLightMap[C]=I.map,C++,j.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[v]=j.matrix,I.castShadow){const z=e.get(I);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=q,_++}v++}else if(I.isRectAreaLight){const W=t.get(I);W.color.copy(k).multiplyScalar(O),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=W,m++}else if(I.isPointLight){const W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){const j=I.shadow,z=e.get(I);z.shadowIntensity=j.intensity,z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,z.shadowCameraNear=j.camera.near,z.shadowCameraFar=j.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=W,g++}else if(I.isHemisphereLight){const W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(O),W.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[f]=W,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==f||D.numDirectionalShadows!==M||D.numPointShadows!==S||D.numSpotShadows!==_||D.numSpotMaps!==C||D.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,D.directionalLength=p,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=f,D.numDirectionalShadows=M,D.numPointShadows=S,D.numSpotShadows=_,D.numSpotMaps=C,D.numLightProbes=R,n.version=l0++)}function l(c,h){let u=0,d=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){const S=c[f];if(S.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(S.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function El(i){const t=new h0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function u0(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new El(i),t.set(s,[o])):r>=a.length?(o=new El(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const d0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f0=`uniform sampler2D shadow_pass;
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
}`;function p0(i,t,e){let n=new io;const s=new ft,r=new ft,a=new ae,o=new Fu({depthPacking:vh}),l=new Ou,c={},h=e.maxTextureSize,u={[Bn]:Se,[Se]:Bn,[Ue]:Ue},d=new ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:d0,fragmentShader:f0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new de;g.setAttribute("position",new ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new st(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kl;let f=this.type;this.render=function(A,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const w=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Tn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const O=f!==bn&&this.type===bn,V=f===bn&&this.type!==bn;for(let q=0,W=A.length;q<W;q++){const j=A[q],z=j.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const rt=z.getFrameExtents();if(s.multiply(rt),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,z.mapSize.y=r.y)),z.map===null||O===!0||V===!0){const St=this.type!==bn?{minFilter:Je,magFilter:Je}:{};z.map!==null&&z.map.dispose(),z.map=new hn(s.x,s.y,St),z.map.texture.name=j.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const ut=z.getViewportCount();for(let St=0;St<ut;St++){const Bt=z.getViewport(St);a.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),k.viewport(a),z.updateMatrices(j,St),n=z.getFrustum(),_(R,D,z.camera,j,this.type)}z.isPointLightShadow!==!0&&this.type===bn&&M(z,D),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(w,y,I)};function M(A,R){const D=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new hn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,D,d,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,D,p,v,null)}function S(A,R,D,w){let y=null;const I=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)y=I;else if(y=D.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const k=y.uuid,O=R.uuid;let V=c[k];V===void 0&&(V={},c[k]=V);let q=V[O];q===void 0&&(q=y.clone(),V[O]=q,R.addEventListener("dispose",C)),y=q}if(y.visible=R.visible,y.wireframe=R.wireframe,w===bn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const k=i.properties.get(y);k.light=D}return y}function _(A,R,D,w,y){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===bn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);const O=t.update(A),V=A.material;if(Array.isArray(V)){const q=O.groups;for(let W=0,j=q.length;W<j;W++){const z=q[W],rt=V[z.materialIndex];if(rt&&rt.visible){const ut=S(A,rt,w,y);A.onBeforeShadow(i,A,R,D,O,ut,z),i.renderBufferDirect(D,null,O,ut,A,z),A.onAfterShadow(i,A,R,D,O,ut,z)}}}else if(V.visible){const q=S(A,V,w,y);A.onBeforeShadow(i,A,R,D,O,q,null),i.renderBufferDirect(D,null,O,q,A,null),A.onAfterShadow(i,A,R,D,O,q,null)}}const k=A.children;for(let O=0,V=k.length;O<V;O++)_(k[O],R,D,w,y)}function C(A){A.target.removeEventListener("dispose",C);for(const D in c){const w=c[D],y=A.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const m0={[na]:ia,[sa]:oa,[ra]:la,[Ai]:aa,[ia]:na,[oa]:sa,[la]:ra,[aa]:Ai};function g0(i,t){function e(){let U=!1;const ct=new ae;let tt=null;const gt=new ae(0,0,0,0);return{setMask:function(et){tt!==et&&!U&&(i.colorMask(et,et,et,et),tt=et)},setLocked:function(et){U=et},setClear:function(et,K,vt,Ot,ce){ce===!0&&(et*=Ot,K*=Ot,vt*=Ot),ct.set(et,K,vt,Ot),gt.equals(ct)===!1&&(i.clearColor(et,K,vt,Ot),gt.copy(ct))},reset:function(){U=!1,tt=null,gt.set(-1,0,0,0)}}}function n(){let U=!1,ct=!1,tt=null,gt=null,et=null;return{setReversed:function(K){if(ct!==K){const vt=t.get("EXT_clip_control");K?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),ct=K;const Ot=et;et=null,this.setClear(Ot)}},getReversed:function(){return ct},setTest:function(K){K?dt(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(K){tt!==K&&!U&&(i.depthMask(K),tt=K)},setFunc:function(K){if(ct&&(K=m0[K]),gt!==K){switch(K){case na:i.depthFunc(i.NEVER);break;case ia:i.depthFunc(i.ALWAYS);break;case sa:i.depthFunc(i.LESS);break;case Ai:i.depthFunc(i.LEQUAL);break;case ra:i.depthFunc(i.EQUAL);break;case aa:i.depthFunc(i.GEQUAL);break;case oa:i.depthFunc(i.GREATER);break;case la:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}gt=K}},setLocked:function(K){U=K},setClear:function(K){et!==K&&(ct&&(K=1-K),i.clearDepth(K),et=K)},reset:function(){U=!1,tt=null,gt=null,et=null,ct=!1}}}function s(){let U=!1,ct=null,tt=null,gt=null,et=null,K=null,vt=null,Ot=null,ce=null;return{setTest:function(ie){U||(ie?dt(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(ie){ct!==ie&&!U&&(i.stencilMask(ie),ct=ie)},setFunc:function(ie,nn,_n){(tt!==ie||gt!==nn||et!==_n)&&(i.stencilFunc(ie,nn,_n),tt=ie,gt=nn,et=_n)},setOp:function(ie,nn,_n){(K!==ie||vt!==nn||Ot!==_n)&&(i.stencilOp(ie,nn,_n),K=ie,vt=nn,Ot=_n)},setLocked:function(ie){U=ie},setClear:function(ie){ce!==ie&&(i.clearStencil(ie),ce=ie)},reset:function(){U=!1,ct=null,tt=null,gt=null,et=null,K=null,vt=null,Ot=null,ce=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,M=null,S=null,_=null,C=null,A=null,R=new Z(0,0,0),D=0,w=!1,y=null,I=null,k=null,O=null,V=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,j=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(z)[1]),W=j>=1):z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),W=j>=2);let rt=null,ut={};const St=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),Yt=new ae().fromArray(St),$=new ae().fromArray(Bt);function it(U,ct,tt,gt){const et=new Uint8Array(4),K=i.createTexture();i.bindTexture(U,K),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let vt=0;vt<tt;vt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,gt,0,i.RGBA,i.UNSIGNED_BYTE,et):i.texImage2D(ct+vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,et);return K}const Et={};Et[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(i.DEPTH_TEST),a.setFunc(Ai),ee(!1),le(So),dt(i.CULL_FACE),L(Tn);function dt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Tt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Qt(U,ct){return u[U]!==ct?(i.bindFramebuffer(U,ct),u[U]=ct,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ct),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Lt(U,ct){let tt=p,gt=!1;if(U){tt=d.get(ct),tt===void 0&&(tt=[],d.set(ct,tt));const et=U.textures;if(tt.length!==et.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let K=0,vt=et.length;K<vt;K++)tt[K]=i.COLOR_ATTACHMENT0+K;tt.length=et.length,gt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,gt=!0);gt&&i.drawBuffers(tt)}function fe(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const pe={[Kn]:i.FUNC_ADD,[jc]:i.FUNC_SUBTRACT,[Jc]:i.FUNC_REVERSE_SUBTRACT};pe[Zc]=i.MIN,pe[Qc]=i.MAX;const te={[th]:i.ZERO,[eh]:i.ONE,[nh]:i.SRC_COLOR,[ta]:i.SRC_ALPHA,[lh]:i.SRC_ALPHA_SATURATE,[ah]:i.DST_COLOR,[sh]:i.DST_ALPHA,[ih]:i.ONE_MINUS_SRC_COLOR,[ea]:i.ONE_MINUS_SRC_ALPHA,[oh]:i.ONE_MINUS_DST_COLOR,[rh]:i.ONE_MINUS_DST_ALPHA,[ch]:i.CONSTANT_COLOR,[hh]:i.ONE_MINUS_CONSTANT_COLOR,[uh]:i.CONSTANT_ALPHA,[dh]:i.ONE_MINUS_CONSTANT_ALPHA};function L(U,ct,tt,gt,et,K,vt,Ot,ce,ie){if(U===Tn){v===!0&&(Tt(i.BLEND),v=!1);return}if(v===!1&&(dt(i.BLEND),v=!0),U!==Kc){if(U!==m||ie!==w){if((f!==Kn||_!==Kn)&&(i.blendEquation(i.FUNC_ADD),f=Kn,_=Kn),ie)switch(U){case Qn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xe:i.blendFunc(i.ONE,i.ONE);break;case wo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xe:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,S=null,C=null,A=null,R.set(0,0,0),D=0,m=U,w=ie}return}et=et||ct,K=K||tt,vt=vt||gt,(ct!==f||et!==_)&&(i.blendEquationSeparate(pe[ct],pe[et]),f=ct,_=et),(tt!==M||gt!==S||K!==C||vt!==A)&&(i.blendFuncSeparate(te[tt],te[gt],te[K],te[vt]),M=tt,S=gt,C=K,A=vt),(Ot.equals(R)===!1||ce!==D)&&(i.blendColor(Ot.r,Ot.g,Ot.b,ce),R.copy(Ot),D=ce),m=U,w=!1}function Fe(U,ct){U.side===Ue?Tt(i.CULL_FACE):dt(i.CULL_FACE);let tt=U.side===Se;ct&&(tt=!tt),ee(tt),U.blending===Qn&&U.transparent===!1?L(Tn):L(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const gt=U.stencilWrite;o.setTest(gt),gt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Jt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function le(U){U!==$c?(dt(i.CULL_FACE),U!==I&&(U===So?i.cullFace(i.BACK):U===qc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),I=U}function Mt(U){U!==k&&(W&&i.lineWidth(U),k=U)}function Jt(U,ct,tt){U?(dt(i.POLYGON_OFFSET_FILL),(O!==ct||V!==tt)&&(i.polygonOffset(ct,tt),O=ct,V=tt)):Tt(i.POLYGON_OFFSET_FILL)}function Ct(U){U?dt(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function kt(U){U===void 0&&(U=i.TEXTURE0+q-1),rt!==U&&(i.activeTexture(U),rt=U)}function we(U,ct,tt){tt===void 0&&(rt===null?tt=i.TEXTURE0+q-1:tt=rt);let gt=ut[tt];gt===void 0&&(gt={type:void 0,texture:void 0},ut[tt]=gt),(gt.type!==U||gt.texture!==ct)&&(rt!==tt&&(i.activeTexture(tt),rt=tt),i.bindTexture(U,ct||Et[U]),gt.type=U,gt.texture=ct)}function P(){const U=ut[rt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(U){Yt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Yt.copy(U))}function It(U){$.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),$.copy(U))}function Dt(U,ct){let tt=c.get(ct);tt===void 0&&(tt=new WeakMap,c.set(ct,tt));let gt=tt.get(U);gt===void 0&&(gt=i.getUniformBlockIndex(ct,U.name),tt.set(U,gt))}function at(U,ct){const gt=c.get(ct).get(U);l.get(ct)!==gt&&(i.uniformBlockBinding(ct,gt,U.__bindingPointIndex),l.set(ct,gt))}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,ut={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,M=null,S=null,_=null,C=null,A=null,R=new Z(0,0,0),D=0,w=!1,y=null,I=null,k=null,O=null,V=null,Yt.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:Tt,bindFramebuffer:Qt,drawBuffers:Lt,useProgram:fe,setBlending:L,setMaterial:Fe,setFlipSided:ee,setCullFace:le,setLineWidth:Mt,setPolygonOffset:Jt,setScissorTest:Ct,activeTexture:kt,bindTexture:we,unbindTexture:P,compressedTexImage2D:x,compressedTexImage3D:B,texImage2D:bt,texImage3D:Q,updateUBOMapping:Dt,uniformBlockBinding:at,texStorage2D:lt,texStorage3D:xt,texSubImage2D:Y,texSubImage3D:J,compressedTexSubImage2D:X,compressedTexSubImage3D:wt,scissor:pt,viewport:It,reset:Ft}}function v0(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,x){return p?new OffscreenCanvas(P,x):er("canvas")}function v(P,x,B){let Y=1;const J=we(P);if((J.width>B||J.height>B)&&(Y=B/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const X=Math.floor(Y*J.width),wt=Math.floor(Y*J.height);u===void 0&&(u=g(X,wt));const lt=x?g(X,wt):u;return lt.width=X,lt.height=wt,lt.getContext("2d").drawImage(P,0,0,X,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+X+"x"+wt+")."),lt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),P;return P}function m(P){return P.generateMipmaps}function f(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,x,B,Y,J=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let X=x;if(x===i.RED&&(B===i.FLOAT&&(X=i.R32F),B===i.HALF_FLOAT&&(X=i.R16F),B===i.UNSIGNED_BYTE&&(X=i.R8)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.R8UI),B===i.UNSIGNED_SHORT&&(X=i.R16UI),B===i.UNSIGNED_INT&&(X=i.R32UI),B===i.BYTE&&(X=i.R8I),B===i.SHORT&&(X=i.R16I),B===i.INT&&(X=i.R32I)),x===i.RG&&(B===i.FLOAT&&(X=i.RG32F),B===i.HALF_FLOAT&&(X=i.RG16F),B===i.UNSIGNED_BYTE&&(X=i.RG8)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RG8UI),B===i.UNSIGNED_SHORT&&(X=i.RG16UI),B===i.UNSIGNED_INT&&(X=i.RG32UI),B===i.BYTE&&(X=i.RG8I),B===i.SHORT&&(X=i.RG16I),B===i.INT&&(X=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RGB8UI),B===i.UNSIGNED_SHORT&&(X=i.RGB16UI),B===i.UNSIGNED_INT&&(X=i.RGB32UI),B===i.BYTE&&(X=i.RGB8I),B===i.SHORT&&(X=i.RGB16I),B===i.INT&&(X=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),B===i.UNSIGNED_INT&&(X=i.RGBA32UI),B===i.BYTE&&(X=i.RGBA8I),B===i.SHORT&&(X=i.RGBA16I),B===i.INT&&(X=i.RGBA32I)),x===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),x===i.RGBA){const wt=J?Qs:Kt.getTransfer(Y);B===i.FLOAT&&(X=i.RGBA32F),B===i.HALF_FLOAT&&(X=i.RGBA16F),B===i.UNSIGNED_BYTE&&(X=wt===re?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(P,x){let B;return P?x===null||x===ti||x===as?B=i.DEPTH24_STENCIL8:x===mn?B=i.DEPTH32F_STENCIL8:x===rs&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ti||x===as?B=i.DEPTH_COMPONENT24:x===mn?B=i.DEPTH_COMPONENT32F:x===rs&&(B=i.DEPTH_COMPONENT16),B}function C(P,x){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Je&&P.minFilter!==pn?Math.log2(Math.max(x.width,x.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?x.mipmaps.length:1}function A(P){const x=P.target;x.removeEventListener("dispose",A),D(x),x.isVideoTexture&&h.delete(x)}function R(P){const x=P.target;x.removeEventListener("dispose",R),y(x)}function D(P){const x=n.get(P);if(x.__webglInit===void 0)return;const B=P.source,Y=d.get(B);if(Y){const J=Y[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(P),Object.keys(Y).length===0&&d.delete(B)}n.remove(P)}function w(P){const x=n.get(P);i.deleteTexture(x.__webglTexture);const B=P.source,Y=d.get(B);delete Y[x.__cacheKey],a.memory.textures--}function y(P){const x=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let J=0;J<x.__webglFramebuffer[Y].length;J++)i.deleteFramebuffer(x.__webglFramebuffer[Y][J]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const B=P.textures;for(let Y=0,J=B.length;Y<J;Y++){const X=n.get(B[Y]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(B[Y])}n.remove(P)}let I=0;function k(){I=0}function O(){const P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function V(P){const x=[];return x.push(P.wrapS),x.push(P.wrapT),x.push(P.wrapR||0),x.push(P.magFilter),x.push(P.minFilter),x.push(P.anisotropy),x.push(P.internalFormat),x.push(P.format),x.push(P.type),x.push(P.generateMipmaps),x.push(P.premultiplyAlpha),x.push(P.flipY),x.push(P.unpackAlignment),x.push(P.colorSpace),x.join()}function q(P,x){const B=n.get(P);if(P.isVideoTexture&&Ct(P),P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){const Y=P.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Et(B,P,x);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function W(P,x){const B=n.get(P);if(P.version>0&&B.__version!==P.version){Et(B,P,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function j(P,x){const B=n.get(P);if(P.version>0&&B.__version!==P.version){Et(B,P,x);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function z(P,x){const B=n.get(P);if(P.version>0&&B.__version!==P.version){dt(B,P,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}const rt={[ua]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[da]:i.MIRRORED_REPEAT},ut={[Je]:i.NEAREST,[mh]:i.NEAREST_MIPMAP_NEAREST,[ps]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[vr]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},St={[xh]:i.NEVER,[Eh]:i.ALWAYS,[yh]:i.LESS,[dc]:i.LEQUAL,[Mh]:i.EQUAL,[bh]:i.GEQUAL,[Sh]:i.GREATER,[wh]:i.NOTEQUAL};function Bt(P,x){if(x.type===mn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===pn||x.magFilter===vr||x.magFilter===ps||x.magFilter===Zn||x.minFilter===pn||x.minFilter===vr||x.minFilter===ps||x.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,rt[x.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,rt[x.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,rt[x.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ut[x.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ut[x.minFilter]),x.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,St[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Je||x.minFilter!==ps&&x.minFilter!==Zn||x.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Yt(P,x){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,x.addEventListener("dispose",A));const Y=x.source;let J=d.get(Y);J===void 0&&(J={},d.set(Y,J));const X=V(x);if(X!==P.__cacheKey){J[X]===void 0&&(J[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),J[X].usedTimes++;const wt=J[P.__cacheKey];wt!==void 0&&(J[P.__cacheKey].usedTimes--,wt.usedTimes===0&&w(x)),P.__cacheKey=X,P.__webglTexture=J[X].texture}return B}function $(P,x,B){return Math.floor(Math.floor(P/B)/x)}function it(P,x,B,Y){const X=P.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,B,Y,x.data);else{X.sort((Q,pt)=>Q.start-pt.start);let wt=0;for(let Q=1;Q<X.length;Q++){const pt=X[wt],It=X[Q],Dt=pt.start+pt.count,at=$(It.start,x.width,4),Ft=$(pt.start,x.width,4);It.start<=Dt+1&&at===Ft&&$(It.start+It.count-1,x.width,4)===at?pt.count=Math.max(pt.count,It.start+It.count-pt.start):(++wt,X[wt]=It)}X.length=wt+1;const lt=i.getParameter(i.UNPACK_ROW_LENGTH),xt=i.getParameter(i.UNPACK_SKIP_PIXELS),bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Q=0,pt=X.length;Q<pt;Q++){const It=X[Q],Dt=Math.floor(It.start/4),at=Math.ceil(It.count/4),Ft=Dt%x.width,U=Math.floor(Dt/x.width),ct=at,tt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,Ft,U,ct,tt,B,Y,x.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,lt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function Et(P,x,B){let Y=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=i.TEXTURE_3D);const J=Yt(P,x),X=x.source;e.bindTexture(Y,P.__webglTexture,i.TEXTURE0+B);const wt=n.get(X);if(X.version!==wt.__version||J===!0){e.activeTexture(i.TEXTURE0+B);const lt=Kt.getPrimaries(Kt.workingColorSpace),xt=x.colorSpace===Fn?null:Kt.getPrimaries(x.colorSpace),bt=x.colorSpace===Fn||lt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Q=v(x.image,!1,s.maxTextureSize);Q=kt(x,Q);const pt=r.convert(x.format,x.colorSpace),It=r.convert(x.type);let Dt=S(x.internalFormat,pt,It,x.colorSpace,x.isVideoTexture);Bt(Y,x);let at;const Ft=x.mipmaps,U=x.isVideoTexture!==!0,ct=wt.__version===void 0||J===!0,tt=X.dataReady,gt=C(x,Q);if(x.isDepthTexture)Dt=_(x.format===ls,x.type),ct&&(U?e.texStorage2D(i.TEXTURE_2D,1,Dt,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,Dt,Q.width,Q.height,0,pt,It,null));else if(x.isDataTexture)if(Ft.length>0){U&&ct&&e.texStorage2D(i.TEXTURE_2D,gt,Dt,Ft[0].width,Ft[0].height);for(let et=0,K=Ft.length;et<K;et++)at=Ft[et],U?tt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,at.width,at.height,pt,It,at.data):e.texImage2D(i.TEXTURE_2D,et,Dt,at.width,at.height,0,pt,It,at.data);x.generateMipmaps=!1}else U?(ct&&e.texStorage2D(i.TEXTURE_2D,gt,Dt,Q.width,Q.height),tt&&it(x,Q,pt,It)):e.texImage2D(i.TEXTURE_2D,0,Dt,Q.width,Q.height,0,pt,It,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){U&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Dt,Ft[0].width,Ft[0].height,Q.depth);for(let et=0,K=Ft.length;et<K;et++)if(at=Ft[et],x.format!==cn)if(pt!==null)if(U){if(tt)if(x.layerUpdates.size>0){const vt=el(at.width,at.height,x.format,x.type);for(const Ot of x.layerUpdates){const ce=at.data.subarray(Ot*vt/at.data.BYTES_PER_ELEMENT,(Ot+1)*vt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Ot,at.width,at.height,1,pt,ce)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,at.width,at.height,Q.depth,pt,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,Dt,at.width,at.height,Q.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,at.width,at.height,Q.depth,pt,It,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,Dt,at.width,at.height,Q.depth,0,pt,It,at.data)}else{U&&ct&&e.texStorage2D(i.TEXTURE_2D,gt,Dt,Ft[0].width,Ft[0].height);for(let et=0,K=Ft.length;et<K;et++)at=Ft[et],x.format!==cn?pt!==null?U?tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,at.width,at.height,pt,at.data):e.compressedTexImage2D(i.TEXTURE_2D,et,Dt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?tt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,at.width,at.height,pt,It,at.data):e.texImage2D(i.TEXTURE_2D,et,Dt,at.width,at.height,0,pt,It,at.data)}else if(x.isDataArrayTexture)if(U){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Dt,Q.width,Q.height,Q.depth),tt)if(x.layerUpdates.size>0){const et=el(Q.width,Q.height,x.format,x.type);for(const K of x.layerUpdates){const vt=Q.data.subarray(K*et/Q.data.BYTES_PER_ELEMENT,(K+1)*et/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,Q.width,Q.height,1,pt,It,vt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pt,It,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,Q.width,Q.height,Q.depth,0,pt,It,Q.data);else if(x.isData3DTexture)U?(ct&&e.texStorage3D(i.TEXTURE_3D,gt,Dt,Q.width,Q.height,Q.depth),tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pt,It,Q.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,Q.width,Q.height,Q.depth,0,pt,It,Q.data);else if(x.isFramebufferTexture){if(ct)if(U)e.texStorage2D(i.TEXTURE_2D,gt,Dt,Q.width,Q.height);else{let et=Q.width,K=Q.height;for(let vt=0;vt<gt;vt++)e.texImage2D(i.TEXTURE_2D,vt,Dt,et,K,0,pt,It,null),et>>=1,K>>=1}}else if(Ft.length>0){if(U&&ct){const et=we(Ft[0]);e.texStorage2D(i.TEXTURE_2D,gt,Dt,et.width,et.height)}for(let et=0,K=Ft.length;et<K;et++)at=Ft[et],U?tt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,pt,It,at):e.texImage2D(i.TEXTURE_2D,et,Dt,pt,It,at);x.generateMipmaps=!1}else if(U){if(ct){const et=we(Q);e.texStorage2D(i.TEXTURE_2D,gt,Dt,et.width,et.height)}tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,It,Q)}else e.texImage2D(i.TEXTURE_2D,0,Dt,pt,It,Q);m(x)&&f(Y),wt.__version=X.version,x.onUpdate&&x.onUpdate(x)}P.__version=x.version}function dt(P,x,B){if(x.image.length!==6)return;const Y=Yt(P,x),J=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+B);const X=n.get(J);if(J.version!==X.__version||Y===!0){e.activeTexture(i.TEXTURE0+B);const wt=Kt.getPrimaries(Kt.workingColorSpace),lt=x.colorSpace===Fn?null:Kt.getPrimaries(x.colorSpace),xt=x.colorSpace===Fn||wt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const bt=x.isCompressedTexture||x.image[0].isCompressedTexture,Q=x.image[0]&&x.image[0].isDataTexture,pt=[];for(let K=0;K<6;K++)!bt&&!Q?pt[K]=v(x.image[K],!0,s.maxCubemapSize):pt[K]=Q?x.image[K].image:x.image[K],pt[K]=kt(x,pt[K]);const It=pt[0],Dt=r.convert(x.format,x.colorSpace),at=r.convert(x.type),Ft=S(x.internalFormat,Dt,at,x.colorSpace),U=x.isVideoTexture!==!0,ct=X.__version===void 0||Y===!0,tt=J.dataReady;let gt=C(x,It);Bt(i.TEXTURE_CUBE_MAP,x);let et;if(bt){U&&ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Ft,It.width,It.height);for(let K=0;K<6;K++){et=pt[K].mipmaps;for(let vt=0;vt<et.length;vt++){const Ot=et[vt];x.format!==cn?Dt!==null?U?tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt,0,0,Ot.width,Ot.height,Dt,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt,Ft,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt,0,0,Ot.width,Ot.height,Dt,at,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt,Ft,Ot.width,Ot.height,0,Dt,at,Ot.data)}}}else{if(et=x.mipmaps,U&&ct){et.length>0&&gt++;const K=we(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Ft,K.width,K.height)}for(let K=0;K<6;K++)if(Q){U?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,pt[K].width,pt[K].height,Dt,at,pt[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ft,pt[K].width,pt[K].height,0,Dt,at,pt[K].data);for(let vt=0;vt<et.length;vt++){const ce=et[vt].image[K].image;U?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt+1,0,0,ce.width,ce.height,Dt,at,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt+1,Ft,ce.width,ce.height,0,Dt,at,ce.data)}}else{U?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Dt,at,pt[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ft,Dt,at,pt[K]);for(let vt=0;vt<et.length;vt++){const Ot=et[vt];U?tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt+1,0,0,Dt,at,Ot.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,vt+1,Ft,Dt,at,Ot.image[K])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),X.__version=J.version,x.onUpdate&&x.onUpdate(x)}P.__version=x.version}function Tt(P,x,B,Y,J,X){const wt=r.convert(B.format,B.colorSpace),lt=r.convert(B.type),xt=S(B.internalFormat,wt,lt,B.colorSpace),bt=n.get(x),Q=n.get(B);if(Q.__renderTarget=x,!bt.__hasExternalTextures){const pt=Math.max(1,x.width>>X),It=Math.max(1,x.height>>X);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,X,xt,pt,It,x.depth,0,wt,lt,null):e.texImage2D(J,X,xt,pt,It,0,wt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Jt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,J,Q.__webglTexture,0,Mt(x)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,J,Q.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(P,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,P),x.depthBuffer){const Y=x.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,X=_(x.stencilBuffer,J),wt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=Mt(x);Jt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,X,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,X,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,X,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,P)}else{const Y=x.textures;for(let J=0;J<Y.length;J++){const X=Y[J],wt=r.convert(X.format,X.colorSpace),lt=r.convert(X.type),xt=S(X.internalFormat,wt,lt,X.colorSpace),bt=Mt(x);B&&Jt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,xt,x.width,x.height):Jt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,xt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,xt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(P,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),q(x.depthTexture,0);const J=Y.__webglTexture,X=Mt(x);if(x.depthTexture.format===os)Jt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(x.depthTexture.format===ls)Jt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function fe(P){const x=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==P.depthTexture){const Y=P.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){const J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=Y}if(P.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");const Y=P.texture.mipmaps;Y&&Y.length>0?Lt(x.__webglFramebuffer[0],P):Lt(x.__webglFramebuffer,P)}else if(B){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=i.createRenderbuffer(),Qt(x.__webglDepthbuffer[Y],P,!1);else{const J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,X)}}else{const Y=P.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Qt(x.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(P,x,B){const Y=n.get(P);x!==void 0&&Tt(Y.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&fe(P)}function te(P){const x=P.texture,B=n.get(P),Y=n.get(x);P.addEventListener("dispose",R);const J=P.textures,X=P.isWebGLCubeRenderTarget===!0,wt=J.length>1;if(wt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=x.version,a.memory.textures++),X){B.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[lt]=[];for(let xt=0;xt<x.mipmaps.length;xt++)B.__webglFramebuffer[lt][xt]=i.createFramebuffer()}else B.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let lt=0;lt<x.mipmaps.length;lt++)B.__webglFramebuffer[lt]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(wt)for(let lt=0,xt=J.length;lt<xt;lt++){const bt=n.get(J[lt]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Jt(P)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let lt=0;lt<J.length;lt++){const xt=J[lt];B.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[lt]);const bt=r.convert(xt.format,xt.colorSpace),Q=r.convert(xt.type),pt=S(xt.internalFormat,bt,Q,xt.colorSpace,P.isXRRenderTarget===!0),It=Mt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,pt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,B.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Qt(B.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,x);for(let lt=0;lt<6;lt++)if(x.mipmaps&&x.mipmaps.length>0)for(let xt=0;xt<x.mipmaps.length;xt++)Tt(B.__webglFramebuffer[lt][xt],P,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,xt);else Tt(B.__webglFramebuffer[lt],P,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(x)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let lt=0,xt=J.length;lt<xt;lt++){const bt=J[lt],Q=n.get(bt);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture),Bt(i.TEXTURE_2D,bt),Tt(B.__webglFramebuffer,P,bt,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,0),m(bt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,Y.__webglTexture),Bt(lt,x),x.mipmaps&&x.mipmaps.length>0)for(let xt=0;xt<x.mipmaps.length;xt++)Tt(B.__webglFramebuffer[xt],P,x,i.COLOR_ATTACHMENT0,lt,xt);else Tt(B.__webglFramebuffer,P,x,i.COLOR_ATTACHMENT0,lt,0);m(x)&&f(lt),e.unbindTexture()}P.depthBuffer&&fe(P)}function L(P){const x=P.textures;for(let B=0,Y=x.length;B<Y;B++){const J=x[B];if(m(J)){const X=M(P),wt=n.get(J).__webglTexture;e.bindTexture(X,wt),f(X),e.unbindTexture()}}}const Fe=[],ee=[];function le(P){if(P.samples>0){if(Jt(P)===!1){const x=P.textures,B=P.width,Y=P.height;let J=i.COLOR_BUFFER_BIT;const X=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(P),lt=x.length>1;if(lt)for(let bt=0;bt<x.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);const xt=P.texture.mipmaps;xt&&xt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let bt=0;bt<x.length;bt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);const Q=n.get(x[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,B,Y,0,0,B,Y,J,i.NEAREST),l===!0&&(Fe.length=0,ee.length=0,Fe.push(i.COLOR_ATTACHMENT0+bt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Fe.push(X),ee.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let bt=0;bt<x.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[bt]);const Q=n.get(x[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const x=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Mt(P){return Math.min(s.maxSamples,P.samples)}function Jt(P){const x=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ct(P){const x=a.render.frame;h.get(P)!==x&&(h.set(P,x),P.update())}function kt(P,x){const B=P.colorSpace,Y=P.format,J=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==Pi&&B!==Fn&&(Kt.getTransfer(B)===re?(Y!==cn||J!==vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function we(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=j,this.setTextureCube=z,this.rebindTextures=pe,this.setupRenderTarget=te,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Jt}function _0(i,t){function e(n,s=Fn){let r;const a=Kt.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ac)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sc)return i.BYTE;if(n===rc)return i.SHORT;if(n===rs)return i.UNSIGNED_SHORT;if(n===Ya)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===oc)return i.ALPHA;if(n===lc)return i.RGB;if(n===cn)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===Ja)return i.RED;if(n===Za)return i.RED_INTEGER;if(n===cc)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===to)return i.RGBA_INTEGER;if(n===$s||n===qs||n===Ys||n===Ks)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$s)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$s)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ys)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fa||n===pa||n===ma||n===ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===va||n===_a||n===xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===va||n===_a)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ya||n===Ma||n===Sa||n===wa||n===ba||n===Ea||n===Ta||n===Aa||n===Ca||n===Ra||n===Pa||n===Da||n===Ia||n===La)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ya)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ma)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ba)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ea)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ta)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Aa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ra)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Da)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ia)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===La)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===js||n===Ua||n===Na)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===js)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ua)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Na)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hc||n===Fa||n===Oa||n===Ba)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===js)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const x0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y0=`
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

}`;class M0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ve({vertexShader:x0,fragmentShader:y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new st(new Gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class S0 extends Fi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const v=new M0,m=e.getContextAttributes();let f=null,M=null;const S=[],_=[],C=new ft;let A=null;const R=new We;R.viewport=new ae;const D=new We;D.viewport=new ae;const w=[R,D],y=new Gu;let I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let it=S[$];return it===void 0&&(it=new Br,S[$]=it),it.getTargetRaySpace()},this.getControllerGrip=function($){let it=S[$];return it===void 0&&(it=new Br,S[$]=it),it.getGripSpace()},this.getHand=function($){let it=S[$];return it===void 0&&(it=new Br,S[$]=it),it.getHandSpace()};function O($){const it=_.indexOf($.inputSource);if(it===-1)return;const Et=S[it];Et!==void 0&&(Et.update($.inputSource,$.frame,c||a),Et.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",q);for(let $=0;$<S.length;$++){const it=_[$];it!==null&&(_[$]=null,S[$].disconnect(it))}I=null,k=null,v.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,M=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,dt=null,Tt=null;m.depth&&(Tt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=m.stencil?ls:os,dt=m.stencil?as:ti);const Qt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Qt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new hn(d.textureWidth,d.textureHeight,{format:cn,type:vn,depthTexture:new bc(d.textureWidth,d.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new hn(p.framebufferWidth,p.framebufferHeight,{format:cn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q($){for(let it=0;it<$.removed.length;it++){const Et=$.removed[it],dt=_.indexOf(Et);dt>=0&&(_[dt]=null,S[dt].disconnect(Et))}for(let it=0;it<$.added.length;it++){const Et=$.added[it];let dt=_.indexOf(Et);if(dt===-1){for(let Qt=0;Qt<S.length;Qt++)if(Qt>=_.length){_.push(Et),dt=Qt;break}else if(_[Qt]===null){_[Qt]=Et,dt=Qt;break}if(dt===-1)break}const Tt=S[dt];Tt&&Tt.connect(Et)}}const W=new E,j=new E;function z($,it,Et){W.setFromMatrixPosition(it.matrixWorld),j.setFromMatrixPosition(Et.matrixWorld);const dt=W.distanceTo(j),Tt=it.projectionMatrix.elements,Qt=Et.projectionMatrix.elements,Lt=Tt[14]/(Tt[10]-1),fe=Tt[14]/(Tt[10]+1),pe=(Tt[9]+1)/Tt[5],te=(Tt[9]-1)/Tt[5],L=(Tt[8]-1)/Tt[0],Fe=(Qt[8]+1)/Qt[0],ee=Lt*L,le=Lt*Fe,Mt=dt/(-L+Fe),Jt=Mt*-L;if(it.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Jt),$.translateZ(Mt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Tt[10]===-1)$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Ct=Lt+Mt,kt=fe+Mt,we=ee-Jt,P=le+(dt-Jt),x=pe*fe/kt*Ct,B=te*fe/kt*Ct;$.projectionMatrix.makePerspective(we,P,x,B,Ct,kt),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function rt($,it){it===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(it.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let it=$.near,Et=$.far;v.texture!==null&&(v.depthNear>0&&(it=v.depthNear),v.depthFar>0&&(Et=v.depthFar)),y.near=D.near=R.near=it,y.far=D.far=R.far=Et,(I!==y.near||k!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,k=y.far),R.layers.mask=$.layers.mask|2,D.layers.mask=$.layers.mask|4,y.layers.mask=R.layers.mask|D.layers.mask;const dt=$.parent,Tt=y.cameras;rt(y,dt);for(let Qt=0;Qt<Tt.length;Qt++)rt(Tt[Qt],dt);Tt.length===2?z(y,R,D):y.projectionMatrix.copy(R.projectionMatrix),ut($,y,dt)};function ut($,it,Et){Et===null?$.matrix.copy(it.matrixWorld):($.matrix.copy(Et.matrixWorld),$.matrix.invert(),$.matrix.multiply(it.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Di*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let St=null;function Bt($,it){if(h=it.getViewerPose(c||a),g=it,h!==null){const Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let dt=!1;Et.length!==y.cameras.length&&(y.cameras.length=0,dt=!0);for(let Lt=0;Lt<Et.length;Lt++){const fe=Et[Lt];let pe=null;if(p!==null)pe=p.getViewport(fe);else{const L=u.getViewSubImage(d,fe);pe=L.viewport,Lt===0&&(t.setRenderTargetTextures(M,L.colorTexture,L.depthStencilTexture),t.setRenderTarget(M))}let te=w[Lt];te===void 0&&(te=new We,te.layers.enable(Lt),te.viewport=new ae,w[Lt]=te),te.matrix.fromArray(fe.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(fe.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(pe.x,pe.y,pe.width,pe.height),Lt===0&&(y.matrix.copy(te.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),dt===!0&&y.cameras.push(te)}const Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const Lt=u.getDepthInformation(Et[0]);Lt&&Lt.isValid&&Lt.texture&&v.init(t,Lt,s.renderState)}}for(let Et=0;Et<S.length;Et++){const dt=_[Et],Tt=S[Et];dt!==null&&Tt!==void 0&&Tt.update(dt,it,c||a)}St&&St($,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}const Yt=new Rc;Yt.setAnimationLoop(Bt),this.setAnimationLoop=function($){St=$},this.dispose=function(){}}}const $n=new en,w0=new jt;function b0(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,yc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,S,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,M,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Se&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Se&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=t.get(f),S=M.envMap,_=M.envMapRotation;S&&(m.envMap.value=S,$n.copy(_),$n.x*=-1,$n.y*=-1,$n.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),m.envMapRotation.value.setFromMatrix4(w0.makeRotationFromEuler($n)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=S*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Se&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function E0(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){const _=S.program;n.uniformBlockBinding(M,_)}function c(M,S){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));const C=S.program;n.updateUBOMapping(M,C);const A=t.render.frame;r[M.id]!==A&&(d(M),r[M.id]=A)}function h(M){const S=u();M.__bindingPointIndex=S;const _=i.createBuffer(),C=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,_),_}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const S=s[M.id],_=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,R=_.length;A<R;A++){const D=Array.isArray(_[A])?_[A]:[_[A]];for(let w=0,y=D.length;w<y;w++){const I=D[w];if(p(I,A,w,C)===!0){const k=I.__offset,O=Array.isArray(I.value)?I.value:[I.value];let V=0;for(let q=0;q<O.length;q++){const W=O[q],j=v(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,k+V,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,V),V+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,S,_,C){const A=M.value,R=S+"_"+_;if(C[R]===void 0)return typeof A=="number"||typeof A=="boolean"?C[R]=A:C[R]=A.clone(),!0;{const D=C[R];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return C[R]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function g(M){const S=M.uniforms;let _=0;const C=16;for(let R=0,D=S.length;R<D;R++){const w=Array.isArray(S[R])?S[R]:[S[R]];for(let y=0,I=w.length;y<I;y++){const k=w[y],O=Array.isArray(k.value)?k.value:[k.value];for(let V=0,q=O.length;V<q;V++){const W=O[V],j=v(W),z=_%C,rt=z%j.boundary,ut=z+rt;_+=rt,ut!==0&&C-ut<j.storage&&(_+=C-ut),k.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=j.storage}}}const A=_%C;return A>0&&(_+=C-A),M.__size=_,M.__cache={},this}function v(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){const S=M.target;S.removeEventListener("dispose",m);const _=a.indexOf(S.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class T0{constructor(t={}){const{canvas:e=Gh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let C=!1;this._outputColorSpace=je;let A=0,R=0,D=null,w=-1,y=null;const I=new ae,k=new ae;let O=null;const V=new Z(0);let q=0,W=e.width,j=e.height,z=1,rt=null,ut=null;const St=new ae(0,0,W,j),Bt=new ae(0,0,W,j);let Yt=!1;const $=new io;let it=!1,Et=!1;const dt=new jt,Tt=new jt,Qt=new E,Lt=new ae,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pe=!1;function te(){return D===null?z:1}let L=n;function Fe(b,N){return e.getContext(b,N)}try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$a}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",et,!1),e.addEventListener("webglcontextcreationerror",K,!1),L===null){const N="webgl2";if(L=Fe(N,b),L===null)throw Fe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ee,le,Mt,Jt,Ct,kt,we,P,x,B,Y,J,X,wt,lt,xt,bt,Q,pt,It,Dt,at,Ft,U;function ct(){ee=new Fp(L),ee.init(),at=new _0(L,ee),le=new Rp(L,ee,t,at),Mt=new g0(L,ee),le.reverseDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),Jt=new zp(L),Ct=new i0,kt=new v0(L,ee,Mt,Ct,le,at,Jt),we=new Dp(_),P=new Np(_),x=new Wu(L),Ft=new Ap(L,x),B=new Op(L,x,Jt,Ft),Y=new Hp(L,B,x,Jt),pt=new kp(L,le,kt),xt=new Pp(Ct),J=new n0(_,we,P,ee,le,Ft,xt),X=new b0(_,Ct),wt=new r0,lt=new u0(ee),Q=new Tp(_,we,P,Mt,Y,p,l),bt=new p0(_,Y,le),U=new E0(L,Jt,le,Mt),It=new Cp(L,ee,Jt),Dt=new Bp(L,ee,Jt),Jt.programs=J.programs,_.capabilities=le,_.extensions=ee,_.properties=Ct,_.renderLists=wt,_.shadowMap=bt,_.state=Mt,_.info=Jt}ct();const tt=new S0(_,L);this.xr=tt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const b=ee.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ee.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(b){b!==void 0&&(z=b,this.setSize(W,j,!1))},this.getSize=function(b){return b.set(W,j)},this.setSize=function(b,N,H=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,j=N,e.width=Math.floor(b*z),e.height=Math.floor(N*z),H===!0&&(e.style.width=b+"px",e.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(W*z,j*z).floor()},this.setDrawingBufferSize=function(b,N,H){W=b,j=N,z=H,e.width=Math.floor(b*H),e.height=Math.floor(N*H),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(St)},this.setViewport=function(b,N,H,G){b.isVector4?St.set(b.x,b.y,b.z,b.w):St.set(b,N,H,G),Mt.viewport(I.copy(St).multiplyScalar(z).round())},this.getScissor=function(b){return b.copy(Bt)},this.setScissor=function(b,N,H,G){b.isVector4?Bt.set(b.x,b.y,b.z,b.w):Bt.set(b,N,H,G),Mt.scissor(k.copy(Bt).multiplyScalar(z).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(b){Mt.setScissorTest(Yt=b)},this.setOpaqueSort=function(b){rt=b},this.setTransparentSort=function(b){ut=b},this.getClearColor=function(b){return b.copy(Q.getClearColor())},this.setClearColor=function(){Q.setClearColor(...arguments)},this.getClearAlpha=function(){return Q.getClearAlpha()},this.setClearAlpha=function(){Q.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,H=!0){let G=0;if(b){let F=!1;if(D!==null){const nt=D.texture.format;F=nt===to||nt===Qa||nt===Za}if(F){const nt=D.texture.type,ht=nt===vn||nt===ti||nt===rs||nt===as||nt===Ka||nt===ja,_t=Q.getClearColor(),mt=Q.getClearAlpha(),Ut=_t.r,Nt=_t.g,At=_t.b;ht?(g[0]=Ut,g[1]=Nt,g[2]=At,g[3]=mt,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=Ut,v[1]=Nt,v[2]=At,v[3]=mt,L.clearBufferiv(L.COLOR,0,v))}else G|=L.COLOR_BUFFER_BIT}N&&(G|=L.DEPTH_BUFFER_BIT),H&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",et,!1),e.removeEventListener("webglcontextcreationerror",K,!1),Q.dispose(),wt.dispose(),lt.dispose(),Ct.dispose(),we.dispose(),P.dispose(),Y.dispose(),Ft.dispose(),U.dispose(),J.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",mo),tt.removeEventListener("sessionend",go),zn.stop()};function gt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function et(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const b=Jt.autoReset,N=bt.enabled,H=bt.autoUpdate,G=bt.needsUpdate,F=bt.type;ct(),Jt.autoReset=b,bt.enabled=N,bt.autoUpdate=H,bt.needsUpdate=G,bt.type=F}function K(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function vt(b){const N=b.target;N.removeEventListener("dispose",vt),Ot(N)}function Ot(b){ce(b),Ct.remove(b)}function ce(b){const N=Ct.get(b).programs;N!==void 0&&(N.forEach(function(H){J.releaseProgram(H)}),b.isShaderMaterial&&J.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,H,G,F,nt){N===null&&(N=fe);const ht=F.isMesh&&F.matrixWorld.determinant()<0,_t=kc(b,N,H,G,F);Mt.setMaterial(G,ht);let mt=H.index,Ut=1;if(G.wireframe===!0){if(mt=B.getWireframeAttribute(H),mt===void 0)return;Ut=2}const Nt=H.drawRange,At=H.attributes.position;let $t=Nt.start*Ut,se=(Nt.start+Nt.count)*Ut;nt!==null&&($t=Math.max($t,nt.start*Ut),se=Math.min(se,(nt.start+nt.count)*Ut)),mt!==null?($t=Math.max($t,0),se=Math.min(se,mt.count)):At!=null&&($t=Math.max($t,0),se=Math.min(se,At.count));const me=se-$t;if(me<0||me===1/0)return;Ft.setup(F,G,_t,H,mt);let _e,Zt=It;if(mt!==null&&(_e=x.get(mt),Zt=Dt,Zt.setIndex(_e)),F.isMesh)G.wireframe===!0?(Mt.setLineWidth(G.wireframeLinewidth*te()),Zt.setMode(L.LINES)):Zt.setMode(L.TRIANGLES);else if(F.isLine){let Rt=G.linewidth;Rt===void 0&&(Rt=1),Mt.setLineWidth(Rt*te()),F.isLineSegments?Zt.setMode(L.LINES):F.isLineLoop?Zt.setMode(L.LINE_LOOP):Zt.setMode(L.LINE_STRIP)}else F.isPoints?Zt.setMode(L.POINTS):F.isSprite&&Zt.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ei("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Zt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))Zt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Rt=F._multiDrawStarts,Re=F._multiDrawCounts,ne=F._multiDrawCount,sn=mt?x.get(mt).bytesPerElement:1,ai=Ct.get(G).currentProgram.getUniforms();for(let $e=0;$e<ne;$e++)ai.setValue(L,"_gl_DrawID",$e),Zt.render(Rt[$e]/sn,Re[$e])}else if(F.isInstancedMesh)Zt.renderInstances($t,me,F.count);else if(H.isInstancedBufferGeometry){const Rt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Re=Math.min(H.instanceCount,Rt);Zt.renderInstances($t,me,Re)}else Zt.render($t,me)};function ie(b,N,H){b.transparent===!0&&b.side===Ue&&b.forceSinglePass===!1?(b.side=Se,b.needsUpdate=!0,fs(b,N,H),b.side=Bn,b.needsUpdate=!0,fs(b,N,H),b.side=Ue):fs(b,N,H)}this.compile=function(b,N,H=null){H===null&&(H=b),f=lt.get(H),f.init(N),S.push(f),H.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),b!==H&&b.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();const G=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const nt=F.material;if(nt)if(Array.isArray(nt))for(let ht=0;ht<nt.length;ht++){const _t=nt[ht];ie(_t,H,F),G.add(_t)}else ie(nt,H,F),G.add(nt)}),f=S.pop(),G},this.compileAsync=function(b,N,H=null){const G=this.compile(b,N,H);return new Promise(F=>{function nt(){if(G.forEach(function(ht){Ct.get(ht).currentProgram.isReady()&&G.delete(ht)}),G.size===0){F(b);return}setTimeout(nt,10)}ee.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let nn=null;function _n(b){nn&&nn(b)}function mo(){zn.stop()}function go(){zn.start()}const zn=new Rc;zn.setAnimationLoop(_n),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(b){nn=b,tt.setAnimationLoop(b),b===null?zn.stop():zn.start()},tt.addEventListener("sessionstart",mo),tt.addEventListener("sessionend",go),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(N),N=tt.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,N,D),f=lt.get(b,S.length),f.init(N),S.push(f),Tt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$.setFromProjectionMatrix(Tt),Et=this.localClippingEnabled,it=xt.init(this.clippingPlanes,Et),m=wt.get(b,M.length),m.init(),M.push(m),tt.enabled===!0&&tt.isPresenting===!0){const nt=_.xr.getDepthSensingMesh();nt!==null&&mr(nt,N,-1/0,_.sortObjects)}mr(b,N,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(rt,ut),pe=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,pe&&Q.addToRenderList(m,b),this.info.render.frame++,it===!0&&xt.beginShadows();const H=f.state.shadowsArray;bt.render(H,b,N),it===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,F=m.transmissive;if(f.setupLights(),N.isArrayCamera){const nt=N.cameras;if(F.length>0)for(let ht=0,_t=nt.length;ht<_t;ht++){const mt=nt[ht];_o(G,F,b,mt)}pe&&Q.render(b);for(let ht=0,_t=nt.length;ht<_t;ht++){const mt=nt[ht];vo(m,b,mt,mt.viewport)}}else F.length>0&&_o(G,F,b,N),pe&&Q.render(b),vo(m,b,N);D!==null&&R===0&&(kt.updateMultisampleRenderTarget(D),kt.updateRenderTargetMipmap(D)),b.isScene===!0&&b.onAfterRender(_,b,N),Ft.resetDefaultState(),w=-1,y=null,S.pop(),S.length>0?(f=S[S.length-1],it===!0&&xt.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function mr(b,N,H,G){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||$.intersectsSprite(b)){G&&Lt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Tt);const ht=Y.update(b),_t=b.material;_t.visible&&m.push(b,ht,_t,H,Lt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||$.intersectsObject(b))){const ht=Y.update(b),_t=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Lt.copy(b.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Lt.copy(ht.boundingSphere.center)),Lt.applyMatrix4(b.matrixWorld).applyMatrix4(Tt)),Array.isArray(_t)){const mt=ht.groups;for(let Ut=0,Nt=mt.length;Ut<Nt;Ut++){const At=mt[Ut],$t=_t[At.materialIndex];$t&&$t.visible&&m.push(b,ht,$t,H,Lt.z,At)}}else _t.visible&&m.push(b,ht,_t,H,Lt.z,null)}}const nt=b.children;for(let ht=0,_t=nt.length;ht<_t;ht++)mr(nt[ht],N,H,G)}function vo(b,N,H,G){const F=b.opaque,nt=b.transmissive,ht=b.transparent;f.setupLightsView(H),it===!0&&xt.setGlobalState(_.clippingPlanes,H),G&&Mt.viewport(I.copy(G)),F.length>0&&ds(F,N,H),nt.length>0&&ds(nt,N,H),ht.length>0&&ds(ht,N,H),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function _o(b,N,H,G){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new hn(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?An:vn,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));const nt=f.state.transmissionRenderTarget[G.id],ht=G.viewport||I;nt.setSize(ht.z*_.transmissionResolutionScale,ht.w*_.transmissionResolutionScale);const _t=_.getRenderTarget();_.setRenderTarget(nt),_.getClearColor(V),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),pe&&Q.render(H);const mt=_.toneMapping;_.toneMapping=On;const Ut=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),it===!0&&xt.setGlobalState(_.clippingPlanes,G),ds(b,H,G),kt.updateMultisampleRenderTarget(nt),kt.updateRenderTargetMipmap(nt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let At=0,$t=N.length;At<$t;At++){const se=N[At],me=se.object,_e=se.geometry,Zt=se.material,Rt=se.group;if(Zt.side===Ue&&me.layers.test(G.layers)){const Re=Zt.side;Zt.side=Se,Zt.needsUpdate=!0,xo(me,H,G,_e,Zt,Rt),Zt.side=Re,Zt.needsUpdate=!0,Nt=!0}}Nt===!0&&(kt.updateMultisampleRenderTarget(nt),kt.updateRenderTargetMipmap(nt))}_.setRenderTarget(_t),_.setClearColor(V,q),Ut!==void 0&&(G.viewport=Ut),_.toneMapping=mt}function ds(b,N,H){const G=N.isScene===!0?N.overrideMaterial:null;for(let F=0,nt=b.length;F<nt;F++){const ht=b[F],_t=ht.object,mt=ht.geometry,Ut=ht.group;let Nt=ht.material;Nt.allowOverride===!0&&G!==null&&(Nt=G),_t.layers.test(H.layers)&&xo(_t,N,H,mt,Nt,Ut)}}function xo(b,N,H,G,F,nt){b.onBeforeRender(_,N,H,G,F,nt),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(_,N,H,G,b,nt),F.transparent===!0&&F.side===Ue&&F.forceSinglePass===!1?(F.side=Se,F.needsUpdate=!0,_.renderBufferDirect(H,N,G,F,b,nt),F.side=Bn,F.needsUpdate=!0,_.renderBufferDirect(H,N,G,F,b,nt),F.side=Ue):_.renderBufferDirect(H,N,G,F,b,nt),b.onAfterRender(_,N,H,G,F,nt)}function fs(b,N,H){N.isScene!==!0&&(N=fe);const G=Ct.get(b),F=f.state.lights,nt=f.state.shadowsArray,ht=F.state.version,_t=J.getParameters(b,F.state,nt,N,H),mt=J.getProgramCacheKey(_t);let Ut=G.programs;G.environment=b.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(b.isMeshStandardMaterial?P:we).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ut===void 0&&(b.addEventListener("dispose",vt),Ut=new Map,G.programs=Ut);let Nt=Ut.get(mt);if(Nt!==void 0){if(G.currentProgram===Nt&&G.lightsStateVersion===ht)return Mo(b,_t),Nt}else _t.uniforms=J.getUniforms(b),b.onBeforeCompile(_t,_),Nt=J.acquireProgram(_t,mt),Ut.set(mt,Nt),G.uniforms=_t.uniforms;const At=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(At.clippingPlanes=xt.uniform),Mo(b,_t),G.needsLights=Gc(b),G.lightsStateVersion=ht,G.needsLights&&(At.ambientLightColor.value=F.state.ambient,At.lightProbe.value=F.state.probe,At.directionalLights.value=F.state.directional,At.directionalLightShadows.value=F.state.directionalShadow,At.spotLights.value=F.state.spot,At.spotLightShadows.value=F.state.spotShadow,At.rectAreaLights.value=F.state.rectArea,At.ltc_1.value=F.state.rectAreaLTC1,At.ltc_2.value=F.state.rectAreaLTC2,At.pointLights.value=F.state.point,At.pointLightShadows.value=F.state.pointShadow,At.hemisphereLights.value=F.state.hemi,At.directionalShadowMap.value=F.state.directionalShadowMap,At.directionalShadowMatrix.value=F.state.directionalShadowMatrix,At.spotShadowMap.value=F.state.spotShadowMap,At.spotLightMatrix.value=F.state.spotLightMatrix,At.spotLightMap.value=F.state.spotLightMap,At.pointShadowMap.value=F.state.pointShadowMap,At.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Nt,G.uniformsList=null,Nt}function yo(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=Js.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Mo(b,N){const H=Ct.get(b);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function kc(b,N,H,G,F){N.isScene!==!0&&(N=fe),kt.resetTextureUnits();const nt=N.fog,ht=G.isMeshStandardMaterial?N.environment:null,_t=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Pi,mt=(G.isMeshStandardMaterial?P:we).get(G.envMap||ht),Ut=G.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Nt=!!H.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),At=!!H.morphAttributes.position,$t=!!H.morphAttributes.normal,se=!!H.morphAttributes.color;let me=On;G.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(me=_.toneMapping);const _e=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Zt=_e!==void 0?_e.length:0,Rt=Ct.get(G),Re=f.state.lights;if(it===!0&&(Et===!0||b!==y)){const Oe=b===y&&G.id===w;xt.setState(G,b,Oe)}let ne=!1;G.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Re.state.version||Rt.outputColorSpace!==_t||F.isBatchedMesh&&Rt.batching===!1||!F.isBatchedMesh&&Rt.batching===!0||F.isBatchedMesh&&Rt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Rt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Rt.instancing===!1||!F.isInstancedMesh&&Rt.instancing===!0||F.isSkinnedMesh&&Rt.skinning===!1||!F.isSkinnedMesh&&Rt.skinning===!0||F.isInstancedMesh&&Rt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Rt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Rt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Rt.instancingMorph===!1&&F.morphTexture!==null||Rt.envMap!==mt||G.fog===!0&&Rt.fog!==nt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==xt.numPlanes||Rt.numIntersection!==xt.numIntersection)||Rt.vertexAlphas!==Ut||Rt.vertexTangents!==Nt||Rt.morphTargets!==At||Rt.morphNormals!==$t||Rt.morphColors!==se||Rt.toneMapping!==me||Rt.morphTargetsCount!==Zt)&&(ne=!0):(ne=!0,Rt.__version=G.version);let sn=Rt.currentProgram;ne===!0&&(sn=fs(G,N,F));let ai=!1,$e=!1,Xi=!1;const he=sn.getUniforms(),Ze=Rt.uniforms;if(Mt.useProgram(sn.program)&&(ai=!0,$e=!0,Xi=!0),G.id!==w&&(w=G.id,$e=!0),ai||y!==b){Mt.buffers.depth.getReversed()?(dt.copy(b.projectionMatrix),Wh(dt),Xh(dt),he.setValue(L,"projectionMatrix",dt)):he.setValue(L,"projectionMatrix",b.projectionMatrix),he.setValue(L,"viewMatrix",b.matrixWorldInverse);const He=he.map.cameraPosition;He!==void 0&&He.setValue(L,Qt.setFromMatrixPosition(b.matrixWorld)),le.logarithmicDepthBuffer&&he.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&he.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,$e=!0,Xi=!0)}if(F.isSkinnedMesh){he.setOptional(L,F,"bindMatrix"),he.setOptional(L,F,"bindMatrixInverse");const Oe=F.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),he.setValue(L,"boneTexture",Oe.boneTexture,kt))}F.isBatchedMesh&&(he.setOptional(L,F,"batchingTexture"),he.setValue(L,"batchingTexture",F._matricesTexture,kt),he.setOptional(L,F,"batchingIdTexture"),he.setValue(L,"batchingIdTexture",F._indirectTexture,kt),he.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&he.setValue(L,"batchingColorTexture",F._colorsTexture,kt));const Qe=H.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&pt.update(F,H,sn),($e||Rt.receiveShadow!==F.receiveShadow)&&(Rt.receiveShadow=F.receiveShadow,he.setValue(L,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Ze.envMap.value=mt,Ze.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(Ze.envMapIntensity.value=N.environmentIntensity),$e&&(he.setValue(L,"toneMappingExposure",_.toneMappingExposure),Rt.needsLights&&Hc(Ze,Xi),nt&&G.fog===!0&&X.refreshFogUniforms(Ze,nt),X.refreshMaterialUniforms(Ze,G,z,j,f.state.transmissionRenderTarget[b.id]),Js.upload(L,yo(Rt),Ze,kt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Js.upload(L,yo(Rt),Ze,kt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&he.setValue(L,"center",F.center),he.setValue(L,"modelViewMatrix",F.modelViewMatrix),he.setValue(L,"normalMatrix",F.normalMatrix),he.setValue(L,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Oe=G.uniformsGroups;for(let He=0,gr=Oe.length;He<gr;He++){const kn=Oe[He];U.update(kn,sn),U.bind(kn,sn)}}return sn}function Hc(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Gc(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,N,H){const G=Ct.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ct.get(b.texture).__webglTexture=N,Ct.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:H,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){const H=Ct.get(b);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0};const Vc=L.createFramebuffer();this.setRenderTarget=function(b,N=0,H=0){D=b,A=N,R=H;let G=!0,F=null,nt=!1,ht=!1;if(b){const mt=Ct.get(b);if(mt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(mt.__webglFramebuffer===void 0)kt.setupRenderTarget(b);else if(mt.__hasExternalTextures)kt.rebindTextures(b,Ct.get(b.texture).__webglTexture,Ct.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const At=b.depthTexture;if(mt.__boundDepthTexture!==At){if(At!==null&&Ct.has(At)&&(b.width!==At.image.width||b.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(b)}}const Ut=b.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(ht=!0);const Nt=Ct.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Nt[N])?F=Nt[N][H]:F=Nt[N],nt=!0):b.samples>0&&kt.useMultisampledRTT(b)===!1?F=Ct.get(b).__webglMultisampledFramebuffer:Array.isArray(Nt)?F=Nt[H]:F=Nt,I.copy(b.viewport),k.copy(b.scissor),O=b.scissorTest}else I.copy(St).multiplyScalar(z).floor(),k.copy(Bt).multiplyScalar(z).floor(),O=Yt;if(H!==0&&(F=Vc),Mt.bindFramebuffer(L.FRAMEBUFFER,F)&&G&&Mt.drawBuffers(b,F),Mt.viewport(I),Mt.scissor(k),Mt.setScissorTest(O),nt){const mt=Ct.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,mt.__webglTexture,H)}else if(ht){const mt=Ct.get(b.texture),Ut=N;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,mt.__webglTexture,H,Ut)}else if(b!==null&&H!==0){const mt=Ct.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,mt.__webglTexture,H)}w=-1},this.readRenderTargetPixels=function(b,N,H,G,F,nt,ht,_t=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=Ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ht!==void 0&&(mt=mt[ht]),mt){Mt.bindFramebuffer(L.FRAMEBUFFER,mt);try{const Ut=b.textures[_t],Nt=Ut.format,At=Ut.type;if(!le.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(At)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-G&&H>=0&&H<=b.height-F&&(b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_t),L.readPixels(N,H,G,F,at.convert(Nt),at.convert(At),nt))}finally{const Ut=D!==null?Ct.get(D).__webglFramebuffer:null;Mt.bindFramebuffer(L.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(b,N,H,G,F,nt,ht,_t=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=Ct.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ht!==void 0&&(mt=mt[ht]),mt)if(N>=0&&N<=b.width-G&&H>=0&&H<=b.height-F){Mt.bindFramebuffer(L.FRAMEBUFFER,mt);const Ut=b.textures[_t],Nt=Ut.format,At=Ut.type;if(!le.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(At))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $t=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,$t),L.bufferData(L.PIXEL_PACK_BUFFER,nt.byteLength,L.STREAM_READ),b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+_t),L.readPixels(N,H,G,F,at.convert(Nt),at.convert(At),0);const se=D!==null?Ct.get(D).__webglFramebuffer:null;Mt.bindFramebuffer(L.FRAMEBUFFER,se);const me=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Vh(L,me,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,$t),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,nt),L.deleteBuffer($t),L.deleteSync(me),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,H=0){const G=Math.pow(2,-H),F=Math.floor(b.image.width*G),nt=Math.floor(b.image.height*G),ht=N!==null?N.x:0,_t=N!==null?N.y:0;kt.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,ht,_t,F,nt),Mt.unbindTexture()};const Wc=L.createFramebuffer(),Xc=L.createFramebuffer();this.copyTextureToTexture=function(b,N,H=null,G=null,F=0,nt=null){nt===null&&(F!==0?(Ei("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=F,F=0):nt=0);let ht,_t,mt,Ut,Nt,At,$t,se,me;const _e=b.isCompressedTexture?b.mipmaps[nt]:b.image;if(H!==null)ht=H.max.x-H.min.x,_t=H.max.y-H.min.y,mt=H.isBox3?H.max.z-H.min.z:1,Ut=H.min.x,Nt=H.min.y,At=H.isBox3?H.min.z:0;else{const Qe=Math.pow(2,-F);ht=Math.floor(_e.width*Qe),_t=Math.floor(_e.height*Qe),b.isDataArrayTexture?mt=_e.depth:b.isData3DTexture?mt=Math.floor(_e.depth*Qe):mt=1,Ut=0,Nt=0,At=0}G!==null?($t=G.x,se=G.y,me=G.z):($t=0,se=0,me=0);const Zt=at.convert(N.format),Rt=at.convert(N.type);let Re;N.isData3DTexture?(kt.setTexture3D(N,0),Re=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(kt.setTexture2DArray(N,0),Re=L.TEXTURE_2D_ARRAY):(kt.setTexture2D(N,0),Re=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);const ne=L.getParameter(L.UNPACK_ROW_LENGTH),sn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ai=L.getParameter(L.UNPACK_SKIP_PIXELS),$e=L.getParameter(L.UNPACK_SKIP_ROWS),Xi=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,_e.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_e.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ut),L.pixelStorei(L.UNPACK_SKIP_ROWS,Nt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,At);const he=b.isDataArrayTexture||b.isData3DTexture,Ze=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){const Qe=Ct.get(b),Oe=Ct.get(N),He=Ct.get(Qe.__renderTarget),gr=Ct.get(Oe.__renderTarget);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,He.__webglFramebuffer),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,gr.__webglFramebuffer);for(let kn=0;kn<mt;kn++)he&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ct.get(b).__webglTexture,F,At+kn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ct.get(N).__webglTexture,nt,me+kn)),L.blitFramebuffer(Ut,Nt,ht,_t,$t,se,ht,_t,L.DEPTH_BUFFER_BIT,L.NEAREST);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(F!==0||b.isRenderTargetTexture||Ct.has(b)){const Qe=Ct.get(b),Oe=Ct.get(N);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,Wc),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Xc);for(let He=0;He<mt;He++)he?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qe.__webglTexture,F,At+He):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Qe.__webglTexture,F),Ze?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Oe.__webglTexture,nt,me+He):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Oe.__webglTexture,nt),F!==0?L.blitFramebuffer(Ut,Nt,ht,_t,$t,se,ht,_t,L.COLOR_BUFFER_BIT,L.NEAREST):Ze?L.copyTexSubImage3D(Re,nt,$t,se,me+He,Ut,Nt,ht,_t):L.copyTexSubImage2D(Re,nt,$t,se,Ut,Nt,ht,_t);Mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ze?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(Re,nt,$t,se,me,ht,_t,mt,Zt,Rt,_e.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Re,nt,$t,se,me,ht,_t,mt,Zt,_e.data):L.texSubImage3D(Re,nt,$t,se,me,ht,_t,mt,Zt,Rt,_e):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,nt,$t,se,ht,_t,Zt,Rt,_e.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,nt,$t,se,_e.width,_e.height,Zt,_e.data):L.texSubImage2D(L.TEXTURE_2D,nt,$t,se,ht,_t,Zt,Rt,_e);L.pixelStorei(L.UNPACK_ROW_LENGTH,ne),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,sn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ai),L.pixelStorei(L.UNPACK_SKIP_ROWS,$e),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xi),nt===0&&N.generateMipmaps&&L.generateMipmap(Re),Mt.unbindTexture()},this.copyTextureToTexture3D=function(b,N,H=null,G=null,F=0){return Ei('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,N,H,G,F)},this.initRenderTarget=function(b){Ct.get(b).__webglFramebuffer===void 0&&kt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?kt.setTextureCube(b,0):b.isData3DTexture?kt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?kt.setTexture2DArray(b,0):kt.setTexture2D(b,0),Mt.unbindTexture()},this.resetState=function(){A=0,R=0,D=null,Mt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}const Zs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Wi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const A0=new co(-1,1,1,-1,0,1);class C0 extends de{constructor(){super(),this.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Gt([0,2,0,0,2,0],2))}}const R0=new C0;class uo{constructor(t){this._mesh=new st(R0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,A0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class P0 extends Wi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ve?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=cs.clone(t.uniforms),this.material=new ve({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new uo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Tl extends Wi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class D0 extends Wi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class I0{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ft);this._width=n.width,this._height=n.height,e=new hn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:An}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new P0(Zs),this.copyPass.material.blending=Tn,this.clock=new Cc}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Tl!==void 0&&(a instanceof Tl?n=!0:a instanceof D0&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ft);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class L0 extends Wi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Z}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const U0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Z(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ui extends Wi{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ft(t.x,t.y):new ft(256,256),this.clearColor=new Z(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new hn(r,a,{type:An}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new hn(r,a,{type:An});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new hn(r,a,{type:An});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=U0;this.highPassUniforms=cs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ve({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ft(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=cs.clone(Zs.uniforms),this.blendMaterial=new ve({uniforms:this.copyUniforms,vertexShader:Zs.vertexShader,fragmentShader:Zs.fragmentShader,blending:Xe,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Z,this._oldClearAlpha=1,this._basic=new Ne,this._fsQuad=new uo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ft(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ui.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ui.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ve({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ft(.5,.5)},direction:{value:new ft(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new ve({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Ui.BlurDirectionX=new ft(1,0);Ui.BlurDirectionY=new ft(0,1);const zs={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class N0 extends Wi{constructor(){super(),this.uniforms=cs.clone(zs.uniforms),this.material=new Uu({name:zs.name,uniforms:this.uniforms,vertexShader:zs.vertexShader,fragmentShader:zs.fragmentShader}),this._fsQuad=new uo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Kt.getTransfer(this._outputColorSpace)===re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Jl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ql?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===qa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ec?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===nc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===tc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class F0{constructor(t){this.keys=new Set,this.pressed=new Set,this.yawDelta=0,this.pitchDelta=0,this.dragging=!1,this.lookPointerId=null,this.pointerX=0,this.pointerY=0,this.moveX=0,this.moveY=0,this.virtualKeys=new Set,this.joystickPointerId=null,window.addEventListener("keydown",e=>{this.keys.has(e.code)||this.pressed.add(e.code),this.keys.add(e.code),["Tab","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)&&e.preventDefault()}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("blur",()=>this.keys.clear()),t.addEventListener("pointerdown",e=>{var n;e.pointerType!=="mouse"&&e.clientX<window.innerWidth*.42||(this.dragging=!0,this.lookPointerId=e.pointerId,this.pointerX=e.clientX,this.pointerY=e.clientY,(n=t.setPointerCapture)==null||n.call(t,e.pointerId),e.pointerType!=="mouse"&&e.preventDefault())}),t.addEventListener("pointerup",e=>{e.pointerId===this.lookPointerId&&(this.dragging=!1,this.lookPointerId=null)}),t.addEventListener("pointercancel",e=>{e.pointerId===this.lookPointerId&&(this.dragging=!1,this.lookPointerId=null)}),t.addEventListener("pointermove",e=>{if(!this.dragging||e.pointerId!==this.lookPointerId)return;const n=e.clientX-this.pointerX,s=e.clientY-this.pointerY;this.pointerX=e.clientX,this.pointerY=e.clientY,this.yawDelta-=n*.003,this.pitchDelta-=s*.002,e.pointerType!=="mouse"&&e.preventDefault()},{passive:!1}),this.bindMobileControls()}down(...t){return t.some(e=>this.keys.has(e)||this.virtualKeys.has(e))}consume(t){const e=this.pressed.has(t);return this.pressed.delete(t),e}endFrame(){this.pressed.clear(),this.yawDelta*=.45,this.pitchDelta*=.45}bindMobileControls(){const t=document.querySelector("#mobile-joystick"),e=document.querySelector("#mobile-joystick-knob");if(!t||!e)return;const n=r=>{const a=t.getBoundingClientRect(),o=a.width*.31;let l=r.clientX-(a.left+a.width/2),c=r.clientY-(a.top+a.height/2);const h=Math.hypot(l,c);h>o&&(l=l/h*o,c=c/h*o),this.moveX=l/o,this.moveY=-c/o,e.style.transform=`translate(${l}px, ${c}px)`},s=r=>{r.pointerId===this.joystickPointerId&&(this.joystickPointerId=null,this.moveX=0,this.moveY=0,e.style.transform="translate(0, 0)")};t.addEventListener("pointerdown",r=>{var a;this.joystickPointerId=r.pointerId,(a=t.setPointerCapture)==null||a.call(t,r.pointerId),n(r),r.preventDefault()}),t.addEventListener("pointermove",r=>{r.pointerId===this.joystickPointerId&&(n(r),r.preventDefault())},{passive:!1}),t.addEventListener("pointerup",s),t.addEventListener("pointercancel",s),document.querySelectorAll("[data-input-code]").forEach(r=>{const a=l=>{var h;const c=r.dataset.inputCode;c&&(this.virtualKeys.has(c)||this.pressed.add(c),this.virtualKeys.add(c),r.classList.add("pressed"),(h=r.setPointerCapture)==null||h.call(r,l.pointerId),l.preventDefault())},o=l=>{const c=r.dataset.inputCode;c&&this.virtualKeys.delete(c),r.classList.remove("pressed"),l.preventDefault()};r.addEventListener("pointerdown",a),r.addEventListener("pointerup",o),r.addEventListener("pointercancel",o),r.addEventListener("lostpointercapture",o)})}}const Al={rocky:[0,2,5,7,10],ice:[0,2,7,9],jungle:[0,4,7,9,11],ocean:[0,2,5,7,9],crystal:[0,4,7,9,14],desert:[0,2,7,9],toxic:[0,1,6,8,10],gas:[0,5,7,10],rogue:[0,2,5,9],space:[0,2,7,9,11]},ks={rocky:48,ice:50,jungle:48,ocean:46,crystal:50,desert:45,toxic:47,gas:43,rogue:41,space:45};class O0{constructor(){this.ctx=null,this.master=null,this.music=null,this.muted=!1,this.phraseTimer=null,this.noteTimers=[],this.step=0,this.mood="space",this.padVoices=[]}async start(){this.ctx||(this.ctx=new(window.AudioContext||window.webkitAudioContext),this.master=this.ctx.createGain(),this.master.gain.value=.48,this.master.connect(this.ctx.destination),this.music=this.ctx.createGain(),this.music.gain.value=.19,this.music.connect(this.master),this.wash=this.ctx.createBiquadFilter(),this.wash.type="lowpass",this.wash.frequency.value=1050,this.wash.Q.value=.55,this.reverb=this.ctx.createConvolver(),this.reverb.buffer=this.createReverbImpulse(4.8,2.6),this.reverbGain=this.ctx.createGain(),this.reverbGain.gain.value=.42,this.dryGain=this.ctx.createGain(),this.dryGain.gain.value=.72,this.wash.connect(this.dryGain).connect(this.music),this.wash.connect(this.reverb).connect(this.reverbGain).connect(this.music),[0,7,12].forEach((t,e)=>this.createPadVoice(t,e)),this.retunePads(),this.scheduleNextPhrase(1.8),await this.ctx.resume())}createReverbImpulse(t,e){const n=Math.floor(this.ctx.sampleRate*t),s=this.ctx.createBuffer(2,n,this.ctx.sampleRate);for(let r=0;r<2;r+=1){const a=s.getChannelData(r);for(let o=0;o<n;o+=1){const l=Math.pow(1-o/n,e);a[o]=(this.unit(o*2+r*7919)*2-1)*l*(r?.86:1)}}return s}createPadVoice(t,e){const n=this.ctx.createOscillator(),s=this.ctx.createGain(),r=this.ctx.createBiquadFilter();n.type=e===1?"triangle":"sine",n.detune.value=(e-1)*5,r.type="lowpass",r.frequency.value=520+e*120,s.gain.value=e===0?.012:.008,n.connect(r).connect(s).connect(this.wash),n.start(),this.padVoices.push({oscillator:n,gain:s,interval:t})}scheduleNextPhrase(t){window.clearTimeout(this.phraseTimer),this.phraseTimer=window.setTimeout(()=>{if(!this.ctx)return;this.muted||this.playPhrase();const e=5.8+this.unit(this.step+41)*8.5;this.scheduleNextPhrase(e)},t*1e3)}playPhrase(){const t=Al[this.mood]||Al.space,e=ks[this.mood]||ks.space,n=2+Math.floor(this.unit(this.step+3)*4),s=.78+this.unit(this.step+7)*.72,r=this.ctx.currentTime+.08;for(let a=0;a<n;a+=1){const o=this.step+a*3,l=t[Math.floor(this.unit(o+11)*t.length)],c=this.unit(o+19)>.78?12:0,h=e+12+l+c;this.playSoftKey(h,r+a*s,4.4+this.unit(o)*2.6),a===0&&this.unit(o+29)>.48&&this.playSoftKey(e+t[0],r+.04,6.8,.32)}this.step+=n+1}playSoftKey(t,e,n,s=1){const r=this.ctx.createGain(),a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(2100,e),a.frequency.exponentialRampToValueAtTime(520,e+Math.min(3.4,n*.7)),r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(.042*s,e+.028),r.gain.exponentialRampToValueAtTime(.018*s,e+.42),r.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(a).connect(this.wash),[{ratio:1,type:"triangle",gain:1},{ratio:2,type:"sine",gain:.2},{ratio:3,type:"sine",gain:.07}].forEach(o=>{const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=o.type,l.frequency.value=this.midi(t)*o.ratio,l.detune.value=(this.unit(t*o.ratio+this.step)-.5)*3,c.gain.value=o.gain,l.connect(c).connect(r),l.start(e),l.stop(e+n+.1)})}setMood(t){if(this.mood=t||"space",!this.ctx)return;const e=t==="toxic"?680:t==="crystal"?1450:t==="rogue"?540:1050;this.wash.frequency.setTargetAtTime(e,this.ctx.currentTime,3.5),this.retunePads()}retunePads(){if(!this.ctx)return;const t=ks[this.mood]||ks.space,e=this.ctx.currentTime;this.padVoices.forEach(n=>{n.oscillator.frequency.setTargetAtTime(this.midi(t+n.interval),e,3.8)})}sound(t){if(!this.ctx||this.muted)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.connect(s).connect(this.master);const r={scan:[440,880,.7,"sine"],land:[180,70,1.7,"triangle"],return:[90,360,1.4,"sine"],discovery:[523,1046,1.2,"sine"],boost:[80,130,.3,"sawtooth"]},[a,o,l,c]=r[t]||r.scan;n.type=c,n.frequency.setValueAtTime(a,e),n.frequency.exponentialRampToValueAtTime(o,e+l),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(t==="boost"?.05:.14,e+.03),s.gain.exponentialRampToValueAtTime(1e-4,e+l),n.start(e),n.stop(e+l+.05)}toggleMute(){return this.muted=!this.muted,this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:.48,this.ctx.currentTime,.08),this.muted}midi(t){return 440*2**((t-69)/12)}unit(t){const e=Math.sin(t*91.173+18.73)*43758.5453;return e-Math.floor(e)}}function fr(i){let t=2166136261;for(let e=0;e<String(i).length;e+=1)t^=String(i).charCodeAt(e),t=Math.imul(t,16777619);return t+=t<<13,t^=t>>>7,t+=t<<3,t^=t>>>17,t+=t<<5,t>>>0}function B0(i){let t=i>>>0;return()=>{t+=1831565813;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ue(...i){return B0(fr(i.join("|")))}const Pt=(i,t)=>t[Math.floor(i()*t.length)],T=(i,t,e)=>t+(e-t)*i(),yt=(i,t,e)=>Math.floor(T(i,t,e+1)),De=(i,t)=>i()<t;function Si(i,t,e=0){let n=0,s=.55,r=1;for(let a=0;a<5;a+=1)n+=s*z0(i*r,t*r,e+a*101),r*=2.03,s*=.48;return n}function z0(i,t,e){const n=Math.floor(i),s=Math.floor(t),r=Cl(i-n),a=Cl(t-s),o=Hs(n,s,e),l=Hs(n+1,s,e),c=Hs(n,s+1,e),h=Hs(n+1,s+1,e);return Jr(Jr(o,l,r),Jr(c,h,r),a)*2-1}function Hs(i,t,e){let n=Math.imul(i,374761393)+Math.imul(t,668265263)+Math.imul(e,69069);return n=(n^n>>>13)>>>0,(Math.imul(n,1274126177)>>>0)/4294967295}const Cl=i=>i*i*(3-2*i),Jr=(i,t,e)=>i+(t-i)*e,k0=["Ae","Ny","Tha","Oru","Vela","Cyr","Ily","Ke","Sola","Mira","Elo","Zha","Astra","Lumi","Oph","Caeli","Yva","Tess","Rho","Uma","Prax","Sere","Noct","Auri","Xan","Bel","Iona","Khe","Vey","Quin","Sael","Dara","Eris","Fae","Gala","Hyra","Juno","Lyss","Myr","Novi","Pavo","Rhea"],H0=["rel","mora","thos","voss","peria","oris","ara","yune","eon","allis","quor","tari","dara","elis","fane","gora","hyss","ion","jura","kora","lume","myra","neth","opal","phex","rune","syl","teth","ulon","vare","wynd","xera","yara","zeth","cael","dris"],G0=[" Prime"," Bloom"," Reach"," Haven"," Drift","-7","-9"," II"," V"," Minor",""," Verge"," Crown"," Deep"," Echo"," Sanctuary"," Ascendant"," III"," IV"," IX","-12"," Obscura"," Meridian"," Garden"," Wake"," Cradle"," Terminus"," Song"," Expanse"," Hollow"," Tide"," Aurora"," Rest"],V0=["Glass","Amber","Velvet","Orryx","Moon","Prism","Silk","Echo","Moss","Halo","Lattice","Quiet","Aether","Azure","Cinder","Dawn","Dusk","Ember","Frost","Glimmer","Honey","Ivory","Jade","Kelp","Lilac","Morrow","Nimbus","Opal","Pearl","Quartz","Rune","Saffron","Tidal","Umber","Viridian","Willow","Xeno","Yellow","Zephyr","Aurora","Brass","Coral","Dream","Elder","Flint","Ghost","Hollow","Indigo"],W0=["wing","loom","spore","ribbon","crystal","hush","seed","tide","lantern","stone","vapor","crown","bloom","coil","drum","eye","fin","gill","heart","iris","jaw","kite","leaf","mantle","needle","orbit","plume","quill","root","shell","thorn","umbra","veil","whorl","yarn","zenith","bell","carapace","dew","feather","glyph","horn","isle","knell","marrow","net","pod","ray"],X0=[" Drifters"," Walkers"," Floaters"," Singers"," Hoppers"," Weavers"," Motes"," Grazers"," Dancers"," Keepers"," Pilgrims"," Heralds"," Burrowers"," Gliders"," Crawlers"," Gardeners"," Swimmers"," Climbers"," Watchers"," Dreamers"," Sculptors"," Tenders"," Skaters"," Leapers"," Choirs"," Colonies"," Wanderers"," Needlers"," Shapers"," Lanterns"," Sailors"," Roamers"," Whistlers"," Architects"," Foragers"," Orbiters"];function $0(i){return`${Pt(i,k0)}${Pt(i,H0)}${Pt(i,G0)}`}function q0(i){return`${Pt(i,V0)}${Pt(i,W0)}${Pt(i,X0)}`}const fo=i=>`data:image/svg+xml;charset=utf-8,${encodeURIComponent(i)}`,us=(i,t)=>/^#[0-9a-f]{6}$/i.test(i||"")?i:t;function Rl(i){const t=ue(i.seed,"portrait"),e=(i.colors||["#37506f","#623f78","#a7f3dc"]).map((o,l)=>us(o,["#37506f","#623f78","#a7f3dc"][l])),n=`p${fr(i.seed).toString(16)}`,s=Array.from({length:9},(o,l)=>{const c=Math.round(62+t()*116),h=Math.round(35+t()*130),u=Math.round(5+t()*24);return`<circle cx="${c}" cy="${h}" r="${u}" fill="${e[(l+1)%3]}" opacity="${(.12+t()*.28).toFixed(2)}"/>`}).join(""),r=Array.from({length:i.type==="gas"?8:4},(o,l)=>{const c=54+l*17+t()*4;return`<path d="M45 ${c} Q120 ${c-13+t()*22} 195 ${c+t()*5}" stroke="${e[l%3]}" stroke-width="${4+t()*7}" opacity=".22" fill="none"/>`}).join(""),a=i.rings?`<ellipse cx="120" cy="110" rx="105" ry="29" fill="none" stroke="${e[2]}" stroke-width="7" opacity=".55" transform="rotate(-12 120 110)"/>
       <ellipse cx="120" cy="110" rx="116" ry="34" fill="none" stroke="${e[0]}" stroke-width="2" opacity=".45" transform="rotate(-12 120 110)"/>`:"";return fo(`
    <svg xmlns="http://www.w3.org/2000/svg" width="480" height="360" viewBox="0 0 240 180">
      <defs>
        <radialGradient id="${n}" cx="38%" cy="30%">
          <stop offset="0" stop-color="${e[2]}"/>
          <stop offset=".48" stop-color="${e[0]}"/>
          <stop offset="1" stop-color="${e[1]}"/>
        </radialGradient>
        <filter id="${n}g"><feGaussianBlur stdDeviation="5"/></filter>
        <clipPath id="${n}c"><circle cx="120" cy="92" r="66"/></clipPath>
      </defs>
      <rect width="240" height="180" fill="#050716"/>
      ${Array.from({length:22},()=>`<circle cx="${t()*240}" cy="${t()*180}" r="${t()*1.2}" fill="#fff" opacity="${.25+t()*.7}"/>`).join("")}
      <circle cx="120" cy="92" r="73" fill="${i.atmosphere||e[2]}" opacity=".28" filter="url(#${n}g)"/>
      ${a}
      <circle cx="120" cy="92" r="66" fill="url(#${n})"/>
      <g clip-path="url(#${n}c)">${i.type==="gas"?r:s}</g>
      <circle cx="96" cy="69" r="20" fill="#fff" opacity=".12"/>
    </svg>
  `)}function Pl(i){const t=ue(i.seed,"portrait"),e=us(i.colorA,"#8fffe1"),n=us(i.colorB,"#a996ff"),s=i.archetype||i.bodyType||"orb light being",r=`s${fr(i.seed).toString(16)}`,a=Y0(s,e,n,t);return fo(`
    <svg xmlns="http://www.w3.org/2000/svg" width="480" height="360" viewBox="0 0 240 180">
      <defs>
        <radialGradient id="${r}b"><stop stop-color="${n}" stop-opacity=".25"/><stop offset="1" stop-color="#050716" stop-opacity="0"/></radialGradient>
        <filter id="${r}g"><feGaussianBlur stdDeviation="4"/></filter>
      </defs>
      <rect width="240" height="180" fill="#050716"/>
      <circle cx="120" cy="90" r="90" fill="url(#${r}b)"/>
      ${Array.from({length:16},()=>`<circle cx="${t()*240}" cy="${t()*180}" r="${t()}" fill="${t()>.5?e:n}" opacity=".45"/>`).join("")}
      <g opacity=".35" filter="url(#${r}g)">${a}</g>
      <g>${a}</g>
      <path d="M35 151 Q120 141 205 151" stroke="${e}" stroke-width="1" opacity=".25" fill="none"/>
    </svg>
  `)}function Dl(i){const t=ue(i.seed,"portrait"),e=(i.colors||["#243758","#8fffe1","#a996ff"]).map((o,l)=>us(o,["#243758","#8fffe1","#a996ff"][l])),n=us(i.atmosphere,e[2]),s=`c${fr(i.seed).toString(16)}`,r=Array.from({length:7},(o,l)=>{const c=36+l*28+t()*10,h=24+t()*46,u=11+t()*13;return`${l%3===0?`<path d="M${c-u} 142 L${c} ${142-h-15} L${c+u} 142Z" fill="${e[l%3]}" opacity=".8"/>`:`<rect x="${c-u/2}" y="${142-h}" width="${u}" height="${h}" rx="${l%2?u/2:2}" fill="${e[l%3]}" opacity=".78"/>`}<circle cx="${c}" cy="${136-h}" r="2.2" fill="#fff" opacity=".9"/>`}).join(""),a=Array.from({length:4},(o,l)=>{const c=84+l*24+t()*8;return`<circle cx="${c}" cy="133" r="3.5" fill="${n}"/><path d="M${c} 137 L${c} 151 M${c} 141 L${c-5} 146 M${c} 141 L${c+5} 146" stroke="${n}" stroke-width="2" stroke-linecap="round"/>`}).join("");return fo(`
    <svg xmlns="http://www.w3.org/2000/svg" width="480" height="360" viewBox="0 0 240 180">
      <defs>
        <linearGradient id="${s}sky" x2="0" y2="1"><stop stop-color="#050716"/><stop offset="1" stop-color="${e[0]}" stop-opacity=".58"/></linearGradient>
        <radialGradient id="${s}glow"><stop stop-color="${n}" stop-opacity=".38"/><stop offset="1" stop-color="${n}" stop-opacity="0"/></radialGradient>
        <filter id="${s}blur"><feGaussianBlur stdDeviation="5"/></filter>
      </defs>
      <rect width="240" height="180" fill="url(#${s}sky)"/>
      ${Array.from({length:18},()=>`<circle cx="${t()*240}" cy="${t()*110}" r="${t()}" fill="#fff" opacity=".5"/>`).join("")}
      <circle cx="120" cy="117" r="84" fill="url(#${s}glow)" filter="url(#${s}blur)"/>
      <path d="M0 145 Q55 128 112 144 T240 140 V180 H0Z" fill="${e[1]}" opacity=".42"/>
      <g opacity=".35" filter="url(#${s}blur)">${r}</g>
      ${r}
      <ellipse cx="120" cy="121" rx="42" ry="12" fill="none" stroke="${n}" stroke-width="2" opacity=".55"/>
      ${a}
    </svg>
  `)}function Y0(i,t,e,n){const s=`<circle cx="120" cy="84" r="4" fill="#fff"/><circle cx="121" cy="84" r="2" fill="${e}"/>`,r=(a,o=31)=>Array.from({length:a},(l,c)=>{const h=c/a*Math.PI*2,u=120+Math.cos(h)*o,d=102+Math.sin(h)*o*.35;return`<path d="M${120+Math.cos(h)*20} ${101+Math.sin(h)*8} Q${u} ${d+10} ${u+Math.cos(h)*9} ${d+26}" stroke="${e}" stroke-width="4" stroke-linecap="round" fill="none"/>`}).join("");return i.includes("jelly")||i.includes("medusa")?`<path d="M79 92 Q82 45 120 43 Q158 45 161 92 Q143 104 79 92" fill="${t}" opacity=".82"/>${Array.from({length:7},(a,o)=>`<path d="M${88+o*11} 91 Q${82+o*14} 124 ${91+o*10} 145" stroke="${e}" stroke-width="3" fill="none"/>`).join("")}${s}`:i.includes("worm")||i.includes("serpent")||i.includes("ribbon")||i.includes("coil")?`<path d="M42 112 C70 48 96 145 126 79 C153 20 173 146 205 68" stroke="${t}" stroke-width="18" stroke-linecap="round" fill="none"/><circle cx="202" cy="68" r="13" fill="${e}"/>`:i.includes("wing")||i.includes("manta")||i.includes("kite")||i.includes("ray")?`<path d="M116 91 Q71 40 39 69 Q68 99 108 112 L120 139 L132 112 Q172 99 201 69 Q169 40 124 91Z" fill="${t}" opacity=".82"/><path d="M120 65 L120 129" stroke="${e}" stroke-width="5"/>${s}`:i.includes("plant")||i.includes("fungal")||i.includes("flower")||i.includes("reed")?`<path d="M113 145 Q105 103 119 73 Q132 106 126 145Z" fill="${t}"/>${Array.from({length:7},(a,o)=>{const l=o/7*Math.PI*2;return`<ellipse cx="${120+Math.cos(l)*27}" cy="${70+Math.sin(l)*18}" rx="12" ry="25" fill="${o%2?t:e}" transform="rotate(${l*57} ${120+Math.cos(l)*27} ${70+Math.sin(l)*18})"/>`}).join("")}<circle cx="120" cy="70" r="15" fill="${e}"/>`:i.includes("shell")||i.includes("snail")||i.includes("spiral")?`<ellipse cx="127" cy="108" rx="66" ry="29" fill="${t}"/><circle cx="112" cy="85" r="42" fill="${e}"/><path d="M112 58 C146 60 147 108 110 109 C81 109 78 73 105 71 C126 70 129 94 111 96" stroke="${t}" stroke-width="6" fill="none"/><circle cx="182" cy="91" r="5" fill="#fff"/>`:i.includes("orb")||i.includes("light")||i.includes("star")?`<circle cx="120" cy="90" r="39" fill="${t}"/><ellipse cx="120" cy="90" rx="69" ry="22" fill="none" stroke="${e}" stroke-width="4" transform="rotate(-18 120 90)"/><ellipse cx="120" cy="90" rx="69" ry="22" fill="none" stroke="${e}" stroke-width="2" transform="rotate(57 120 90)"/>${s}`:i.includes("colony")||i.includes("mote")||i.includes("swarm")?Array.from({length:15},(a,o)=>`<circle cx="${72+n()*96}" cy="${48+n()*86}" r="${4+n()*12}" fill="${o%2?t:e}" opacity="${.55+n()*.4}"/>`).join(""):`<ellipse cx="120" cy="91" rx="42" ry="31" fill="${t}"/><path d="M91 72 L77 43 L108 66 M149 72 L163 43 L132 66" fill="${e}"/>${r(i.includes("insect")||i.includes("crab")?8:6)}${s}`}const Zr=()=>({planets:{},species:{},settlements:{},version:3});class K0{constructor(t){this.seed=t,this.key=`endless-star-garden:${t}`,this.data=this.load()}load(){try{return this.migrate(JSON.parse(localStorage.getItem(this.key))||Zr())}catch{return Zr()}}migrate(t){const e={planets:t.planets||{},species:t.species||{},settlements:t.settlements||{},version:3};for(const n of Object.values(e.planets))n.characteristics||(n.characteristics={}),n.image||(n.image=Rl({seed:n.id,colors:n.colors,atmosphere:n.atmosphereColor,rings:n.characteristics.rings,type:n.type}));for(const n of Object.values(e.species))n.characteristics||(n.characteristics={}),n.image||(n.image=Pl({seed:n.id,bodyType:n.bodyType,archetype:n.bodyType,colorA:n.colorA,colorB:n.colorB}));for(const n of Object.values(e.settlements))n.characteristics||(n.characteristics={}),n.image||(n.image=Dl(n));return e}discoverPlanet(t){const e=!this.data.planets[t.id];return this.data.planets[t.id]={id:t.id,seed:t.seed,name:t.name,type:t.type,typeLabel:t.typeLabel,description:t.scan,species:t.species.map(n=>n.name),colors:t.colors,atmosphereColor:t.atmosphere,image:Rl(t),characteristics:{classification:t.typeLabel,meanTemperature:`${t.temperature}°C`,gravity:`${t.gravity} g`,radius:`${Math.round(t.radius)} survey units`,atmosphere:t.atmosphereComposition,weather:t.weather,planetComposition:t.composition||"Unresolved",primaryResources:t.resources,surfaceHazard:t.hazard,dayLength:`${t.dayLength} standard hours`,estimatedAge:`${t.age} billion years`,starSystem:t.starSystem?`${t.starSystem} · ${t.star.typeLabel}`:"None · Unbound",parentStar:t.star?`${t.star.name} · ${t.star.typeLabel}`:"None",orbitalDistance:t.orbitDistance?`${Math.round(t.orbitDistance)} survey units`:"Unbound drift",stellarIrradiance:`${(t.stellarIrradiance??1).toFixed(2)} garden light`,waterCoverage:`${t.waterCoverage}%`,rings:t.rings?"Present":"None",moons:String(t.moons),biosignatures:String(t.species.length),structuredSignals:t.settlement?"Unconfirmed surface source":"None detected"}},this.save(),e}discoverSpecies(t,e){const n=`${e.id}:${t.id}`,s=!this.data.species[n],r=`#${t.colorA.getHexString()}`,a=`#${t.colorB.getHexString()}`;return this.data.species[n]={id:n,seed:t.seed,name:t.name,bodyType:t.bodyType,description:t.description,rarity:t.rarity,planet:e.name,colorA:r,colorB:a,image:Pl({...t,colorA:r,colorB:a}),characteristics:{archetype:t.bodyType,rarity:t.rarity,observedSize:`${t.size.toFixed(2)} explorer units`,habitat:t.habitat,locomotion:t.movement,diet:t.diet,communication:t.communication,temperament:t.temperament,socialStructure:t.social,defensiveResponse:t.defense,surfaceTexture:t.texture,primarySense:t.primarySense,symmetry:t.symmetry,appendages:String(t.appendages),estimatedLifespan:`${t.lifespan} local years`,homeworld:e.name}},this.save(),s}discoverSettlement(t,e){const n=!this.data.settlements[t.id];return this.data.settlements[t.id]={id:t.id,seed:t.seed,name:t.name,planet:e.name,language:t.language,rarity:t.rarity,description:t.description,phrase:t.phrases[0],translation:t.translation,structures:t.structures,inhabitants:t.inhabitants,colors:t.colors,atmosphere:t.atmosphere,image:Dl(t),characteristics:{classification:"Peaceful humanoid settlement",rarity:t.rarity,homeworld:e.name,cultureLanguage:t.language,observedPopulation:`${t.inhabitants} inhabitants in survey range`,architecture:t.structures.join(", "),disposition:"Mysterious, peaceful, observant",translationConfidence:"Low",recordedPhrase:t.phrases[0]}},this.save(),n}counts(){return{planets:Object.keys(this.data.planets).length,species:Object.keys(this.data.species).length,settlements:Object.keys(this.data.settlements).length}}save(){const t=JSON.stringify(this.data,(e,n)=>e==="image"?void 0:n);localStorage.setItem(this.key,t)}clear(){localStorage.removeItem(this.key),this.data=Zr()}}const j0=["floating jelly","crystal-legged insect","plant-animal hybrid","orb light being","hopping stone","winged seed","ribbon worm","tripod grazer","spiral shell crawler","manta glider","fungal tower walker","lantern crab","feathered serpent","geometric mote colony","six-finned swimmer","burrowing flower","magnetic ring beast","glass antler runner","balloon medusa","walking coral","star-backed tortoise","needle swarm","rooted sky kite","prismatic snail"],J0=["gentle orbiting","tidal drifting","curious hopping","slow grazing","harmonic flocking","solitary hovering","spiral swimming","magnetic skating","rhythmic burrowing","windborne gliding","three-beat walking","elastic bounding","sideways scuttling","undulating flight","rolling migration","root-assisted climbing","short-range blinking","thermal soaring","synchronized pulsing","sand-sailing","reef crawling","electrostatic levitation","moonward stretching","stop-motion stalking"],Z0=["crystal valleys","warm shallows","high fungal groves","magnetic plains","shadow dunes","polar lightfields","basalt labyrinths","floating kelp forests","storm mesas","opal salt flats","subglacial caverns","amber marshes","singing canyons","cloud reefs","tidal caves","radioactive gardens","obsidian coasts","low-gravity plateaus","silica forests","methane deltas","aurora steppes","living ruins","thermal vents","perpetual twilight belts"],Q0=["soft color changes","subsonic pulses","electrostatic song","perfumed spores","reflected starlight","ground-borne drumming","polarized flashes","magnetic glyphs","harmonic wingbeats","bioluminescent punctuation","shared dreaming","crystal resonance","thermal signatures","ribbon-like gestures","radio chirps","pheromone geometry","echo-location chords","shifting skin mosaics","gravity ripples","clicking shell plates","ultraviolet calligraphy","root-network impulses","ionized vapor rings","synchronized shadows"],tg=["mineral salts","airborne spores","stellar radiation","thermal plankton","silica moss","electrical storms","ferrous pebbles","floating pollen","methane algae","moonlight","crystal lichen","volcanic aerosols","magnetic dust","tidal microorganisms","decaying sky reeds","charged ice","subsurface fungi","solar nectar","atmospheric ions","opal bacteria","other creatures' shed light","radioactive roots","cloud coral","nothing measurable"],eg=["unhurried","curious","ritualistic","shy","playful","watchful","communal","solitary","migratory","territorial only at dusk","drawn to music","indifferent to visitors","protective of young","easily startled","patient","mischievous","highly social","dreamlike","methodical","weather-sensitive","nocturnal","sun-seeking","nomadic","eerily calm"],ng=["solitary individuals","bonded pairs","small family knots","vast seasonal herds","temporary feeding circles","distributed colonies","matriarchal clusters","wandering choirs","nested symbiotic groups","age-ranked caravans","fluid swarms","territorial mosaics","three-member pods","interplanetary migratory flocks","root-linked communes","nursery reefs","loosely connected drifters","moon-cycle gatherings","storm-following bands","silent processions","spiral formations","mutualistic gardens","cooperative burrows","unknown social structures"],ig=["instant camouflage","a harmless light burst","crystal armor","burrowing beneath the surface","releasing decoy spores","forming a defensive ring","reflecting predators' silhouettes","brief magnetic repulsion","inflating into a larger shape","shedding brittle outer plates","ultrasonic disorientation","freezing in place","coordinated swarm patterns","toxic-tasting pigments","rolling downhill","vanishing into local fog","static arcs","thorn deployment","warning harmonics","rapid color inversion","false eye patterns","a cloud of glittering scales","thermal masking","no observed defense"],sg=["velvet skin","faceted crystal","porous stone","translucent membrane","woven fibers","metallic scales","mossy plates","liquid glass","opal shell","feather-like leaves","ceramic armor","gelatinous tissue","braided roots","silica fur","iridescent film","basalt hide","frosted cartilage","amber chitin","cloudlike vapor","mirror-polished bone","paper-thin wings","luminous bark","magnetic dust","pearl nodules"],rg=["magnetic north","infrared weather","electrical fields","distant vibrations","polarized light","chemical trails","stellar position","gravity gradients","ultraviolet patterns","subsurface water","radio emissions","air pressure","crystal resonance","living heat","moon phase","nearby dreams","mineral density","wind direction","planetary rotation","echoes through stone","bioluminescent signals","static charge","solar flares","unknown dimensions"],ag=new Set(["floating jelly","orb light being","winged seed","ribbon worm","manta glider","feathered serpent","geometric mote colony","balloon medusa","needle swarm","rooted sky kite","magnetic ring beast"]),og=new Set(["hopping stone","burrowing flower","star-backed tortoise"]);function lg(i,t){const e=[];for(let n=0;n<t;n+=1){const s=ue(i,"species",n),r=Pt(s,j0),a=s(),o=a>.965?"mythic":a>.82?"rare":a>.48?"uncommon":"common",l=new Z().setHSL(s(),T(s,.45,.92),T(s,.42,.68)),c=new Z().setHSL((s()+T(s,.12,.42))%1,T(s,.5,.98),T(s,.5,.78)),h=Pt(s,J0),u=Pt(s,Z0),d=Pt(s,Q0),p=Pt(s,tg),g=Pt(s,eg),v=Pt(s,ng),m=Pt(s,ig),f=Pt(s,sg),M=Pt(s,rg),S=T(s,.55,2.35),_=yt(s,3,o==="mythic"?900:260),C=yt(s,2,14),A=Pt(s,["bilateral","radial","triangular","spiral","asymmetric","fractal"]);e.push({id:`${i}-species-${n}`,seed:`${i}:species:${n}`,name:q0(s),bodyType:r,archetype:r,rarity:o,size:S,movement:h,habitat:u,communication:d,diet:p,temperament:g,social:v,defense:m,texture:f,primarySense:M,lifespan:_,appendages:C,symmetry:A,colorA:l,colorB:c,description:`${Ll(o)} ${r}s with ${f} and ${A} symmetry. They inhabit ${u}, moving by ${h} while feeding on ${p}. ${Ll(g)} by nature, they gather as ${v} and communicate through ${d}. Their primary sense detects ${M}; when threatened they rely on ${m}.`})}return e}function cg(i,t=0){const e=ue(i.seed,t,"body"),n=new oe;n.userData.species=i,n.userData.baseY=0,n.userData.phase=e()*Math.PI*2,n.userData.speed=T(e,.25,.75),n.userData.radius=T(e,2,8);const s=new Ce({color:i.colorA,emissive:i.colorB,emissiveIntensity:.24,roughness:i.texture.includes("glass")||i.texture.includes("crystal")?.2:.48,metalness:i.texture.includes("metal")||i.texture.includes("mirror")?.62:.08,transparent:i.texture.includes("translucent")||i.bodyType.includes("jelly"),opacity:i.bodyType.includes("jelly")?.76:.92}),r=new Ce({color:i.colorB,emissive:i.colorB,emissiveIntensity:.82,roughness:.24,metalness:.18,side:Ue});return hg(n,i,e,s,r),n.scale.setScalar(i.size),n.userData.collisionRadius=Math.max(1.2,i.size*1.55),n}function hg(i,t,e,n,s){switch(t.bodyType){case"floating jelly":case"balloon medusa":ug(i,e,n,s,t.bodyType==="balloon medusa");break;case"crystal-legged insect":case"lantern crab":dg(i,e,n,s,t.bodyType==="lantern crab");break;case"plant-animal hybrid":case"fungal tower walker":case"walking coral":fg(i,e,n,s,t.bodyType);break;case"orb light being":case"magnetic ring beast":Il(i,e,n,s,t.bodyType==="magnetic ring beast");break;case"hopping stone":case"star-backed tortoise":pg(i,e,n,s,t.bodyType==="star-backed tortoise");break;case"winged seed":case"manta glider":case"rooted sky kite":mg(i,e,n,s,t.bodyType);break;case"ribbon worm":case"feathered serpent":gg(i,e,n,s,t.bodyType==="feathered serpent");break;case"tripod grazer":case"glass antler runner":vg(i,e,n,s,t.bodyType==="glass antler runner");break;case"spiral shell crawler":case"prismatic snail":_g(i,e,n,s,t.bodyType==="prismatic snail");break;case"geometric mote colony":case"needle swarm":xg(i,e,n,s,t.bodyType==="needle swarm");break;case"six-finned swimmer":yg(i,e,n,s);break;case"burrowing flower":Mg(i,e,n,s);break;default:Il(i,e,n,s,!1)}}function ug(i,t,e,n,s){const r=new st(new Xt(s?1.25:1.45,14,10,0,Math.PI*2,0,Math.PI*.64),e);r.scale.y=s?1.35:.72,r.position.y=s?.8:0,i.add(r);const a=yt(t,s?3:5,s?5:9);for(let o=0;o<a;o+=1){const l=(o-(a-1)/2)*.27,c=new Hi([new E(l,-.15,0),new E(l*.8,-1.25,Math.sin(o)*.3),new E(l*1.25,-2.6,Math.cos(o)*.55)]);i.add(new st(new ri(c,8,s?.035:.05,5,!1),n))}}function dg(i,t,e,n,s){const r=new st(s?new Xt(1.2,10,7):new cr(1.1,0),e);r.scale.set(s?1.45:1,s?.55:1,s?1:1.1),i.add(r);const a=s?8:6;for(let o=0;o<a;o+=1){const l=o/a*Math.PI*2,c=new st(new ye(.12,s?2.4:2.05,5),n);c.position.set(Math.cos(l)*1.15,-.8,Math.sin(l)*1.15),c.rotation.z=Math.cos(l)*.65,c.rotation.x=Math.sin(l)*.65,i.add(c)}s&&[-1,1].forEach(o=>{const l=new st(new Xt(.38,8,6),n);l.position.set(o*1.45,.35,-.3),i.add(l)})}function fg(i,t,e,n,s){const r=s==="fungal tower walker"?4.8:3.4,a=new st(new be(.38,.72,r,s==="walking coral"?5:7),e);a.position.y=r*.42,i.add(a);const o=s==="walking coral"?8:yt(t,4,7);for(let l=0;l<o;l+=1){const c=l/o*Math.PI*2,h=new st(s==="fungal tower walker"?new Xt(.75,9,6):new ye(.34,2.1,5),n);h.position.set(Math.cos(c)*.65,r*.92+Math.sin(l)*.35,Math.sin(c)*.65),h.rotation.z=Math.cos(c)*.85,h.rotation.x=Math.sin(c)*.85,i.add(h)}for(let l=0;l<3;l+=1){const c=new st(new ye(.15,1.8,5),e),h=l/3*Math.PI*2;c.position.set(Math.cos(h)*.45,-.65,Math.sin(h)*.45),c.rotation.z=Math.cos(h)*.35,i.add(c)}}function Il(i,t,e,n,s){i.add(new st(new si(s?.85:1.15,s?1:2),s?e:n));const r=s?3:1;for(let a=0;a<r;a+=1){const o=new st(new gn(1.45+a*.34,.045+a*.015,5,40),new Ne({color:a%2?e.color:n.color,transparent:!0,opacity:.72}));o.rotation.set(a*.7,a*.55,a*.4),i.add(o)}}function pg(i,t,e,n,s){const r=new st(s?new hs(1.35,0):new hs(1.2,0),e);r.scale.set(s?1.25:1,s?.55:.8,s?1.55:1),i.add(r);const a=s?4:2;for(let o=0;o<a;o+=1){const l=new st(new Xt(.34,8,6),n);l.position.set((o%2?1:-1)*.72,-.72,s?o<2?-.72:.72:0),i.add(l)}if(s)for(let o=0;o<5;o+=1){const l=new st(new ye(.23,1.25,5),n);l.position.set(Math.cos(o*1.25)*.7,.85,Math.sin(o*1.25)*.7),i.add(l)}}function mg(i,t,e,n,s){const r=new st(new or(.38,s==="manta glider"?2.2:1.5,5,9),e);if(r.rotation.z=Math.PI/2,i.add(r),[-1,1].forEach(a=>{const o=s==="rooted sky kite"?new ye(1.5,3.4,3):new lr(s==="manta glider"?1.75:1.25,s==="manta glider"?18:12),l=new st(o,n);l.scale.set(s==="manta glider"?1.6:1.2,s==="manta glider"?.58:.45,1),l.position.x=a*(s==="manta glider"?1.6:1.2),l.rotation.y=a*.45,s==="rooted sky kite"&&(l.rotation.z=a*Math.PI/2),i.add(l)}),s==="rooted sky kite"){const a=new st(new be(.04,.12,4.5,5),e);a.position.y=-2.2,i.add(a)}}function gg(i,t,e,n,s){const r=[];for(let a=0;a<9;a+=1)r.push(new E((a-4)*.72,Math.sin(a*1.3)*.48,Math.cos(a)*.42));i.add(new st(new ri(new Hi(r),36,.31,8,!1),e));for(let a=1;a<r.length;a+=s?1:2){const o=new st(s?new ye(.22,1.25,3):new Xt(.18,7,5),n);o.position.copy(r[a]).add(new E(0,.35,0)),o.rotation.z=Math.PI/2,i.add(o)}}function vg(i,t,e,n,s){const r=new st(new Xt(1.05,10,7),e);r.scale.set(1.45,.72,.9),r.position.y=1.65,i.add(r);const a=s?4:3;for(let l=0;l<a;l+=1){const c=l/a*Math.PI*2,h=new st(new be(.1,.2,2.8,5),n);h.position.set(Math.cos(c)*.75,.25,Math.sin(c)*.55),i.add(h)}const o=new st(new Xt(.48,9,6),n);o.position.set(0,2.25,-1.15),i.add(o),s&&[-1,1].forEach(l=>{const c=new st(new ye(.09,2.3,5),n);c.position.set(l*.38,3.25,-1.15),c.rotation.z=l*.3,i.add(c)})}function _g(i,t,e,n,s){const r=new st(new or(.45,2.8,5,9),e);r.rotation.z=Math.PI/2,r.position.y=-.55,i.add(r);const a=new st(s?new si(1.25,1):new gn(.78,.38,8,20),n);a.position.set(.35,.4,0),a.rotation.y=Math.PI/2,i.add(a),[-1,1].forEach(o=>{const l=new st(new be(.035,.055,1.25,5),n);l.position.set(-1.3,.35,o*.25),l.rotation.z=.7,i.add(l)})}function xg(i,t,e,n,s){const r=s?yt(t,13,22):yt(t,8,15);for(let a=0;a<r;a+=1){const o=new st(s?new ye(.08,T(t,.8,1.8),4):new ao(T(t,.16,.42)),a%2?e:n);o.position.set(T(t,-1.7,1.7),T(t,-1.3,1.3),T(t,-1.3,1.3)),o.rotation.set(t()*3,t()*3,t()*3),i.add(o)}}function yg(i,t,e,n){const s=new st(new Xt(1.15,12,8),e);s.scale.set(1.8,.7,.72),i.add(s);for(let r=0;r<6;r+=1){const a=r/6*Math.PI*2,o=new st(new ye(.48,1.8,3),n);o.position.set(Math.cos(a)*.45,Math.sin(a)*.75,0),o.rotation.z=-a+Math.PI/2,i.add(o)}}function Mg(i,t,e,n){const s=new st(new Xt(.8,10,7),e);s.position.y=.15,i.add(s);const r=yt(t,6,10);for(let a=0;a<r;a+=1){const o=a/r*Math.PI*2,l=new st(new ye(.28,1.8,4),n);l.position.set(Math.cos(o)*.75,.85,Math.sin(o)*.75),l.rotation.z=Math.cos(o)*.85,l.rotation.x=Math.sin(o)*.85,i.add(l)}}function Sg(i,t,e,n){const{species:s,phase:r,speed:a,baseY:o}=i.userData;i.rotation.y+=e*a*.45;const l=Math.sin(t*a+r);if(ag.has(s.bodyType)?(i.position.y=o+4+l*1.5,i.position.x+=Math.cos(t*a+r)*e*.42,i.position.z+=Math.sin(t*a*.7+r)*e*.42):og.has(s.bodyType)?i.position.y=o+Math.max(0,Math.sin(t*2.2*a+r))*1.8:i.position.y=o+Math.sin(t*a+r)*.18,n&&i.position.distanceTo(n)<13){const c=i.position.clone().sub(n).setY(0);c.lengthSq()>.001&&i.position.addScaledVector(c.normalize(),e*2)}}const Ll=i=>i.charAt(0).toUpperCase()+i.slice(1),wg={jungle:.14,ocean:.11,crystal:.09,toxic:.035,rocky:.025,desert:.018,ice:.012,gas:0},bg=["glowing huts","crystal towers","ring shrines","antenna totems","floating lanterns","small bridges","signal stones"],Eg=["Vel","Oru","Thael","Iri","Soma","Kora","Nemi","Aru","Lun","Veya","Cael","Mira"],Tg=["Enclave","Hearth","Concord","Sanctum","Gathering","Terrace","Choir","Haven","Circle","Reach"],Ag=["Cant","Tongue","Chorus","Speech","Whisper","Resonance"],Cg=["A peaceful constellation of dwellings arranged around a communal light.","A compact settlement whose architecture follows the planet's magnetic lines.","A quiet habitation built to preserve the surrounding terrain rather than dominate it.","A ceremonial village of luminous structures and carefully placed signal stones.","A small inhabited refuge where technology and local crystal growth have become inseparable."],Rg=["Its inhabitants exchange gifts of polished mineral and answer visitors with patient light-signals.","No weapons are visible; public spaces appear devoted to music, navigation, and shared meals.","The settlement's lanterns repeat fragments of speech as slowly shifting color.","Residents maintain a respectful distance while several antennae quietly study the explorer.","Bridges and shrines are aligned toward a star that is not visible from the current hemisphere."],Pg=["Translation uncertain: a greeting, followed by a request to move gently.","Translation uncertain: the speaker may be offering shelter or asking about the stars.","Translation uncertain: repeated references to light, memory, and safe passage.","Translation uncertain: likely a peaceful acknowledgement of the visitor.","Translation uncertain: the phrase appears to welcome a traveler returning from darkness."],Dg=["","v","l","s","th","r","n","m","k","h","sh","y","z","d","f"],Ig=["a","e","i","o","u","ae","ia","ou","ei"],Lg=["","","","n","l","r","m","s","th","k"];function Va(i,t=!1){if(i.type==="gas")return null;const e=ue(i.seed,"humanoid-settlement-v1"),n=wg[i.type]||.01;if(!t&&!De(e,n))return null;const r=`${Nc(ir(e,2,3))} ${Pt(e,Ag)}`,a=`${Pt(e,Eg)}${ir(e,1,2)} ${Pt(e,Tg)}`,o=yt(e,3,5),l=[...bg],c=[];for(;c.length<o&&l.length;)c.push(l.splice(Math.floor(e()*l.length),1)[0]);const h=Array.from({length:5},()=>zg(e)),u=De(e,.12)?"exceptional":"rare",d=`${Pt(e,Cg)} ${Pt(e,Rg)}`;return{id:`${i.id}:settlement`,seed:`${i.seed}:settlement`,name:a,planet:i.name,language:r,rarity:u,structures:c,inhabitants:yt(e,2,4),phrases:h,translation:Pt(e,Pg),description:d,colors:i.colors,atmosphere:i.atmosphere}}function Ug({settlement:i,planet:t,heightAt:e,waterLevel:n=-1/0}){if(!i)return null;const s=ue(i.seed,"surface-layout"),r=new oe;r.name=i.name,r.userData.settlement=i;const a=Fg(s,e,n),o=e(a.x,a.z);r.position.set(a.x,o,a.z);const l=new Z(t.colors[2]),c=new Z(t.atmosphere),h=new Z(t.colors[1]).multiplyScalar(.34),u={shell:new Ce({color:h,emissive:l,emissiveIntensity:.18,roughness:.54,metalness:.28}),glow:new Ce({color:c,emissive:c,emissiveIntensity:1.25,roughness:.22,metalness:.12}),glass:new Nu({color:l,emissive:c,emissiveIntensity:.48,transparent:!0,opacity:.72,roughness:.15,metalness:.2})},d=[];i.structures.forEach((v,m)=>{const f=m/i.structures.length*Math.PI*2+T(s,-.22,.22),M=T(s,8,17),S=Math.cos(f)*M,_=Math.sin(f)*M,C=e(a.x+S,a.z+_)-o,A=Og(v,s,u);A.position.set(S,C,_),A.rotation.y=-f+T(s,-.3,.3),r.add(A),A.userData.collisionRadius&&d.push({object:A,radius:A.userData.collisionRadius})});const p=[];for(let v=0;v<i.inhabitants;v+=1){const m=Bg(s,u,i),f=v/i.inhabitants*Math.PI*2+s(),M=T(s,3.5,9);m.userData.wander={phase:f,radius:M,speed:T(s,.08,.18),sway:T(s,.15,.42)},Uc(m,r,a,e,f,M),r.add(m),p.push(m)}const g=new ei(c,1.4,78,2);return g.position.set(0,7,0),r.add(g),{root:r,settlement:i,inhabitants:p,obstacles:d,exclusionZone:{x:a.x,z:a.z,radius:31},heightAt:e,center:a}}function Ng(i,t){if(!i)return;const{root:e,inhabitants:n,heightAt:s,center:r}=i;for(const a of n){const o=a.userData.wander,l=o.phase+t*o.speed,c=o.radius+Math.sin(t*.21+o.phase)*1.4;Uc(a,e,r,s,l,c),a.rotation.y=-l+Math.PI/2,a.rotation.z=Math.sin(t*1.25+o.phase)*.025,a.userData.arms.forEach((h,u)=>{h.rotation.z=(u?-1:1)*(.28+Math.sin(t*1.1+o.phase)*o.sway)}),a.userData.head.position.y=3.15+Math.sin(t*1.7+o.phase)*.06}}function Fg(i,t,e){let n=null,s={x:88,z:0,y:t(88,0)};for(let r=0;r<18;r+=1){const a=i()*Math.PI*2,o=T(i,72,128),l=Math.cos(a)*o,c=Math.sin(a)*o,h=t(l,c);if(h>s.y&&(s={x:l,z:c,y:h}),h<=e+4)continue;if(n={x:l,z:c},Math.max(Math.abs(t(l+12,c)-h),Math.abs(t(l-12,c)-h),Math.abs(t(l,c+12)-h),Math.abs(t(l,c-12)-h))<8)return n}return n||{x:s.x,z:s.z}}function Og(i,t,e){const n=new oe;if(i==="glowing huts")Pe(n,new be(3.2,4.2,4.8,7),e.shell,[0,2.4,0]),Pe(n,new ye(4.7,2.8,7),e.glass,[0,6.1,0]),Pe(n,new gn(2.5,.14,6,22),e.glow,[0,4.3,0],[Math.PI/2,0,0]),n.userData.collisionRadius=4.4;else if(i==="crystal towers"){const s=yt(t,2,4);for(let r=0;r<s;r+=1){const a=T(t,7,15);Pe(n,new ye(T(t,.8,1.8),a,5),r%2?e.glass:e.glow,[T(t,-2.5,2.5),a/2,T(t,-2.5,2.5)],[T(t,-.08,.08),t()*Math.PI,T(t,-.08,.08)])}n.userData.collisionRadius=3.8}else if(i==="ring shrines")Pe(n,new be(2.8,3.5,.8,10),e.shell,[0,.4,0]),Pe(n,new gn(4.5,.28,8,32),e.glow,[0,5.2,0]),Pe(n,new Xt(.75,10,8),e.glass,[0,5.2,0]),n.userData.collisionRadius=3.6;else if(i==="antenna totems")Pe(n,new be(.36,.8,10,6),e.shell,[0,5,0]),Pe(n,new gn(2.1,.16,6,24),e.glow,[0,8,0],[Math.PI/2,0,0]),Pe(n,new Xt(.48,9,7),e.glass,[0,10.4,0]),n.userData.collisionRadius=1.4;else if(i==="floating lanterns")for(let s=0;s<4;s+=1){const r=s/4*Math.PI*2;Pe(n,new cr(T(t,.6,1.1),0),e.glow,[Math.cos(r)*3.2,4.5+s*.9,Math.sin(r)*3.2])}else if(i==="small bridges")Pe(n,new ii(10,.6,2.4),e.shell,[0,1.2,0],[0,0,T(t,-.08,.08)]),Pe(n,new be(.12,.12,10,5),e.glow,[0,2,-1.1],[0,0,Math.PI/2]),Pe(n,new be(.12,.12,10,5),e.glow,[0,2,1.1],[0,0,Math.PI/2]),n.userData.collisionRadius=4.8;else{for(let s=0;s<5;s+=1){const r=s/5*Math.PI*2,a=T(t,1.8,4.8);Pe(n,new hs(T(t,.45,.9),0),s===0?e.glow:e.shell,[Math.cos(r)*3.1,a,Math.sin(r)*3.1])}n.userData.collisionRadius=2.8}return n}function Bg(i,t,e){const n=new oe;n.userData.settlement=e,n.userData.collisionRadius=.65;const s=De(i,.5)?t.glow:t.glass;Pe(n,new be(.42,.7,2.1,6),s,[0,1.75,0]);const r=Pe(n,new si(.58,1),t.glow,[0,3.15,0]),a=[Gs(n,t.glass,[-.43,2.35,0],[-1.05,1.45,0],.14),Gs(n,t.glass,[.43,2.35,0],[1.05,1.45,0],.14)];return Gs(n,t.shell,[-.28,.9,0],[-.42,0,0],.18),Gs(n,t.shell,[.28,.9,0],[.42,0,0],.18),n.userData.head=r,n.userData.arms=a,n.scale.setScalar(T(i,.82,1.12)),n}function Gs(i,t,e,n,s){const r=new E(...e),a=new E(...n),o=a.clone().sub(r),l=new st(new be(s,s,o.length(),5),t);return l.position.copy(r).add(a).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new E(0,1,0),o.normalize()),i.add(l),l}function Uc(i,t,e,n,s,r){const a=Math.cos(s)*r,o=Math.sin(s)*r,l=n(e.x+a,e.z+o)-t.position.y;i.position.set(a,l,o)}function Pe(i,t,e,n,s=[0,0,0]){const r=new st(t,e);return r.position.set(...n),r.rotation.set(...s),i.add(r),r}function zg(i){const t=yt(i,3,6),e=Array.from({length:t},()=>ir(i,1,3));if(t>3&&De(i,.28)){const n=yt(i,1,t-2);e[n]=`${e[n]}-${ir(i,1,2)}`}return e[0]=Nc(e[0]),`${e.join(" ")}${De(i,.16)?"?":"."}`}function ir(i,t,e){const n=yt(i,t,e);let s="";for(let r=0;r<n;r+=1)s+=`${Pt(i,Dg)}${Pt(i,Ig)}${Pt(i,Lg)}`;return s.replace(/([aeiou])\1+/g,"$1")}function Nc(i){return i.charAt(0).toUpperCase()+i.slice(1)}const Wa={rocky:{label:"Rocky World",colors:["#8f6757","#3a2427","#d7a76e"],atmosphere:"#d7a58c",words:["tectonic choirs","iron mesas","fossilized lightning"]},ice:{label:"Ice World",colors:["#c9f4ff","#487fab","#eafcff"],atmosphere:"#8be7ff",words:["glass glaciers","blue crevasses","cryovolcanic mist"]},jungle:{label:"Jungle World",colors:["#1c563b","#77d44e","#d4ff80"],atmosphere:"#78ffad",words:["canopy oceans","walking forests","pollen auroras"]},ocean:{label:"Ocean World",colors:["#083b63","#1693a5","#8fffe1"],atmosphere:"#4fe9ff",words:["endless tides","luminous reefs","storm pearls"]},crystal:{label:"Crystal World",colors:["#37246b","#a164ff","#f2b8ff"],atmosphere:"#d091ff",words:["singing geodes","prismatic fields","quartz storms"]},desert:{label:"Desert World",colors:["#8f431f","#d98c3c","#ffd086"],atmosphere:"#ffb05e",words:["migrating dunes","opal salt flats","buried gardens"]},toxic:{label:"Toxic Glow World",colors:["#172e25","#53df45","#d2ff35"],atmosphere:"#8eff4c",words:["acid rainbows","phosphor swamps","volatile bloom"]},gas:{label:"Gas Giant",colors:["#6b407c","#d886ad","#ffc98f"],atmosphere:"#f2a9ff",words:["silken storms","floating seas","diamond weather"]},rogue:{label:"Rogue Planet",colors:["#111728","#27324c","#7082a6"],atmosphere:"#61718d",words:["starless glaciers","wandering night plains","frozen impact gardens"]}},kg=["nitrogen-oxygen","argon mist","carbon dioxide","methane haze","neon-xenon","ammonia vapor","water-rich clouds","sulfur aerosols","helium-hydrogen","chlorine traces","ionized oxygen","silicate vapor","nitrogen-methane","ozone-rich air","phosphine clouds","hydrogen sulfide","krypton fog","sodium vapor","dense steam","thin carbon monoxide","organic tholins","magnesium dust","electrically charged haze","unknown noble gases"],Hg=["slow auroral tides","electrical monsoons","diamond sleet","glass rain","perpetual calm","spiraling superstorms","warm mineral rain","cryovolcanic snow","magnetic dust fronts","luminous fog banks","seasonal vapor oceans","high-altitude lightning","opal hail","pollen cyclones","thermal updraft rivers","acidic drizzle","singing wind","tidal cloud walls","shadow frost","plasma squalls","methane rain","silica flurries","rainbow turbulence","unmeasured weather"],Gg=["iron and basalt","water ice","rare silicates","living polymers","piezoelectric crystal","helium-3","organic aerosols","superconductive minerals","phosphorescent salts","dense carbon","liquid hydrocarbons","magnetic ore","opal deposits","geothermal energy","metallic hydrogen","ammonia ice","silica fiber","bioactive clay","sulfur compounds","radioactive glass","floating kelp","crystal spores","ancient ceramics","unclassified matter"],Vg=["minimal","violent magnetic storms","corrosive air","extreme cold","extreme heat","high radiation","unstable ground","electrical fauna","toxic pollen","tidal flooding","crystal eruptions","low visibility","micro-meteor activity","gravity shear","acidic oceans","rapid weather shifts","thin atmosphere","spore saturation","volcanic lightning","hallucinogenic aerosols","moving terrain","orbital debris","unknown temporal effects","none detected"],Ul={rocky:["silicate rock","iron-rich crust","carbon-heavy geology","mineral glass"],ice:["frozen volatiles","methane ice","water ice over silicate rock","ammonia-rich cryogenic crust"],jungle:["organic sediment","silicate rock beneath living soil","iron-rich crust with deep aquifers","carbon-heavy geology"],ocean:["oceanic crust","mineral-rich basalt beneath global water","organic sediment","hydrated silicate mantle"],crystal:["crystalline mantle","mineral glass","piezoelectric silicates","rare-earth crystal lattice"],desert:["silicate rock","iron-rich crust","mineral glass","carbon-heavy geology"],toxic:["toxic mineral deposits","sulfur-rich silicate rock","heavy-metal crust","volatile mineral glass"],gas:["hydrogen-helium envelope","metallic hydrogen depths","ammonia cloud strata","carbon-rich compressed atmosphere"],rogue:["methane ice","frozen volatiles","carbon-heavy geology","iron-rich crust beneath starless ice"]};function Nl(i,t,e,n,s,r=!1,a=null){const o=`${i}:${t}:${e}:${n}:planet:${s}`,l=ue(o),c=!!(a!=null&&a.rogue),h=c?null:(a==null?void 0:a.star)||null,u=c?null:(a==null?void 0:a.orbitDistance)||3900,d=h?u/h.habitableOrbit:1,p=c?.018:qt.clamp(1/Math.pow(d,2.22),.035,1.8),g=Math.round(qt.clamp(20+(1/Math.max(.42,d)-1)*165+T(l,-14,14),-185,165)),v=c?Math.round(T(l,-168,-72)):r?Math.round(T(l,18,29)):g,m=c?"rogue":r?"jungle":$g(l,v),f=Wa[m],M=m==="gas"?T(l,1100,1480):T(l,620,980),S=m==="gas"||c?yt(l,0,1):yt(l,1,3),_=lg(o,S),C=Pt(l,f.words),A=Pt(l,kg),R=Pt(l,Hg),D=Pt(l,Gg),w=Pt(l,Vg),y=T(l,4,180).toFixed(1),I=T(l,.3,11.8).toFixed(2),k=m==="ocean"?yt(l,72,99):m==="ice"?yt(l,30,88):m==="jungle"?yt(l,32,72):c?yt(l,0,18):yt(l,0,68),O=m==="gas"||De(l,.26),V=m==="gas"?yt(l,1,3):yt(l,0,2),q=ue(o,"moons"),W=[];let j=O?M*2.35:M*1.72;for(let Yt=0;Yt<V;Yt+=1){const $=T(q,M*.06,M*.15),it=j+$+M*T(q,.36,.72);W.push({radius:$,orbit:it,phase:q()*Math.PI*2,tilt:T(q,-.45,.45),speed:T(q,.018,.062),colorIndex:Yt%3}),j=it+$}const z=O?M*2.08:M*1.08,rt=W.reduce((Yt,$)=>Math.max(Yt,$.orbit+$.radius),0),ut=Math.max(z,rt,M*1.12),St=Pt(l,Ul[m]||Ul.rocky);h&&`${h.name}`;const Bt={id:`planet:${t}:${e}:${n}:${s}`,seed:o,name:r?"Aurelia Bloom":$0(l),isHome:r,type:m,typeLabel:f.label,radius:M,chunk:{x:t,y:e,z:n},localX:0,localY:0,localZ:0,rotationSpeed:T(l,.007,.025)*(De(l,.15)?-1:1),colors:f.colors,atmosphere:f.atmosphere,rings:O,moons:V,moonSpecs:W,systemRadius:ut,species:_,scan:`${f.label} with ${C} beneath ${A} skies. ${Xg(R)} dominates the climate. ${h?`Its ${u.toFixed(0)}-unit orbit around ${h.name} produces an estimated mean temperature of ${v}°C. `:c?"No parent star is detected; the world drifts through interstellar night. ":""}Planet Composition: ${St}. Atmospheric models suggest ${S?`${S} stable biosignature${S>1?"s":""}`:"no confirmed surface biosphere"}.`,temperature:v,orbitDistance:u,stellarIrradiance:p,composition:St,starSystem:h?h.name:null,isRogue:c,star:h?{id:h.id,name:h.name,type:h.type,typeLabel:h.typeLabel,spectralClass:h.spectralClass,color:h.color,luminosity:h.luminosity}:null,gravity:T(l,.35,2.3).toFixed(2),atmosphereComposition:A,weather:R,resources:D,hazard:w,dayLength:y,age:I,waterCoverage:k};return Bt.settlement=c?null:Va(Bt),Bt}function Fl(i){const t=new oe;t.userData.planet=i,t.userData.moonMeshes=[];const e=i.colors.map(l=>new Z(l)),n=ue(i.seed,"shader")()*1e3%100,s=new Xt(i.radius,48,32),r=new ve({uniforms:{time:{value:0},colorA:{value:e[0]},colorB:{value:e[1]},colorC:{value:e[2]},seed:{value:n},gas:{value:i.type==="gas"?1:0},crystal:{value:i.type==="crystal"?1:0},toxic:{value:i.type==="toxic"?1:0},reveal:{value:1}},vertexShader:`
      varying vec3 vNormalW;
      varying vec3 vPosition;
      uniform float seed;
      uniform float crystal;
      void main() {
        vNormalW = normalize(normalMatrix * normal);
        vec3 p = position;
        float ridges = sin(p.x * .035 + seed) * sin(p.y * .028 - seed) * sin(p.z * .033);
        p += normal * ridges * (1.8 + crystal * 3.2);
        vPosition = p;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vNormalW;
      varying vec3 vPosition;
      uniform vec3 colorA;
      uniform vec3 colorB;
      uniform vec3 colorC;
      uniform float time;
      uniform float seed;
      uniform float gas;
      uniform float crystal;
      uniform float toxic;
      uniform float reveal;
      float pattern(vec3 p) {
        float a = sin(p.x * .052 + sin(p.z * .031 + seed));
        float b = sin(p.y * (.045 + gas * .045) + seed + sin(p.x * .017));
        float c = sin((p.x + p.y + p.z) * .022 - seed);
        return (a + b + c) / 3.0 * .5 + .5;
      }
      void main() {
        float n = pattern(vPosition);
        float bands = sin(vPosition.y * (.07 + gas * .11) + seed) * .5 + .5;
        n = mix(n, bands, gas * .78);
        vec3 color = mix(colorA, colorB, smoothstep(.18, .72, n));
        color = mix(color, colorC, smoothstep(.72, .96, n));
        float fresnel = pow(1.0 - max(dot(normalize(vNormalW), vec3(0.,0.,1.)), 0.0), 2.0);
        color += colorC * fresnel * .12;
        color += toxic * colorC * (sin(time * 1.4 + n * 10.0) * .03 + .05);
        color += crystal * pow(max(dot(vNormalW, normalize(vec3(.3,.8,.4))), 0.0), 8.0) * colorC;
        gl_FragColor = vec4(color, reveal);
      }
    `,transparent:!0}),a=new st(s,r);r.userData.opaqueAfterReveal=!0,a.userData.shader=r,t.add(a);const o=new st(new Xt(i.radius*1.075,32,24),new ve({uniforms:{glowColor:{value:new Z(i.atmosphere)},reveal:{value:1}},vertexShader:`
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying vec3 vNormal;
        uniform vec3 glowColor;
        uniform float reveal;
        void main() {
          float intensity = pow(max(0.0, 0.68 - dot(vNormal, vec3(0, 0, 1.0))), 2.3);
          gl_FragColor = vec4(glowColor, intensity * .75 * reveal);
        }
      `,blending:Xe,side:Se,transparent:!0,depthWrite:!1}));if(t.add(o),i.rings){const l=new st(new hr(i.radius*1.38,i.radius*2.05,96,5),new ve({uniforms:{inner:{value:e[1]},outer:{value:e[2]},reveal:{value:1}},vertexShader:`
          varying vec2 vUv;
          void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
        `,fragmentShader:`
          varying vec2 vUv;
          uniform vec3 inner;
          uniform vec3 outer;
          uniform float reveal;
          void main() {
            float radius = length(vUv - vec2(.5)) * 2.0;
            float stripes = .28 + .5 * abs(sin(radius * 90.0));
            float fade = smoothstep(.67, .72, radius) * (1.0 - smoothstep(.96, 1.0, radius));
            gl_FragColor = vec4(mix(inner, outer, radius), stripes * fade * .6 * reveal);
          }
        `,transparent:!0,side:Ue,depthWrite:!1}));l.rotation.x=Math.PI/2+.18,l.rotation.z=n*.04,t.add(l)}for(const l of i.moonSpecs){const c=new oe;c.rotation.y=l.phase,c.rotation.z=l.tilt;const h=new st(new si(l.radius,2),new Ce({color:e[l.colorIndex],roughness:.9}));h.position.x=l.orbit,c.add(h),c.userData.orbitSpeed=l.speed,t.add(c),t.userData.moonMeshes.push({mesh:h,radius:l.radius})}return t}function Wg(i,t,e){i.rotation.y+=i.userData.planet.rotationSpeed*e,i.children.forEach(n=>{n.userData.shader&&(n.userData.shader.uniforms.time.value=t),n.userData.orbitSpeed&&(n.rotation.y+=n.userData.orbitSpeed*e)})}const Xg=i=>i.charAt(0).toUpperCase()+i.slice(1);function $g(i,t){return i()<.17?"gas":t>=95?Pt(i,["desert","desert","toxic","rocky"]):t>=48?Pt(i,["desert","toxic","rocky","crystal"]):t>=-8?Pt(i,["jungle","jungle","ocean","ocean","rocky","crystal","desert","toxic"]):t>=-52?Pt(i,["ice","ice","rocky","crystal","ocean"]):Pt(i,["ice","ice","ice","rocky","crystal"])}const Fc=[{key:"red-dwarf",label:"Red Dwarf",spectralClass:"M",colors:["#ff6b45","#ffb06b","#7d1c18"],radius:[360,500],luminosity:[.3,.55],weight:4},{key:"yellow-dwarf",label:"Yellow Dwarf",spectralClass:"G",colors:["#ffe0a0","#fff4d2","#ff9e54"],radius:[500,690],luminosity:[.82,1.18],weight:5},{key:"white-star",label:"White Main-Sequence Star",spectralClass:"A",colors:["#d9f2ff","#ffffff","#81b9ff"],radius:[610,790],luminosity:[1.45,2.15],weight:2},{key:"red-giant",label:"Red Giant",spectralClass:"K III",colors:["#ff744f","#ffc080","#8f211e"],radius:[900,1220],luminosity:[2.2,3.35],weight:1},{key:"white-dwarf",label:"White Dwarf",spectralClass:"DA",colors:["#effcff","#ffffff","#86c8ff"],radius:[185,255],luminosity:[.2,.4],weight:1}],qg=Fc.flatMap(i=>Array.from({length:i.weight},()=>i)),Yg=["Aster","Cinder","Vel","Ilyr","Sola","Orun","Cael","Nacre","Thae","Vesper"],Kg=["Helion","Vigil","Crown","Beacon","Ember","Choir","Lantern","Heart","Eye","Dawn"];function jg(i,t,e,n,s=!1){const r=`${i}:${t}:${e}:${n}:star`,a=ue(r),o=s?Fc.find(h=>h.key==="yellow-dwarf"):Pt(a,qg),l=T(a,...o.luminosity),c=T(a,...o.radius);return{id:`star:${t}:${e}:${n}`,seed:r,name:s?"Aurelia Sol":`${Pt(a,Yg)} ${Pt(a,Kg)}`,type:o.key,typeLabel:o.label,spectralClass:o.spectralClass,colors:o.colors,color:o.colors[0],radius:c,luminosity:l,habitableOrbit:3900*Math.sqrt(l),rotationSpeed:T(a,.004,.012),pulseSpeed:T(a,.35,.75),scan:`${o.label}, spectral class ${o.spectralClass}. Its estimated luminosity is ${l.toFixed(2)} solar garden units.`}}function Jg(i,t,e=!1){if(e)return 4;const n={"red-dwarf":[2,4],"yellow-dwarf":[3,5],"white-star":[3,5],"red-giant":[4,6],"white-dwarf":[1,3]},[s,r]=n[i.type]||[2,4],a=t(),o=Math.pow(a,.72);return s+Math.min(r-s,Math.floor(o*(r-s+1)))}function Zg(i){const t=new oe;t.name=i.name,t.userData.star=i;const e=i.colors.map(c=>new Z(c)),n=new st(new Xt(i.radius*.985,32,22),new Ne({color:e[0]}));t.add(n);const s=new ve({uniforms:{time:{value:0},colorA:{value:e[0]},colorB:{value:e[1]},colorC:{value:e[2]},seed:{value:ue(i.seed,"surface")()*20},pulseSpeed:{value:i.pulseSpeed},reveal:{value:1}},vertexShader:`
      varying vec3 vPosition;
      varying vec3 vNormalW;
      void main() {
        vPosition = position;
        vNormalW = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float time;
      uniform float seed;
      uniform float pulseSpeed;
      uniform float reveal;
      uniform vec3 colorA;
      uniform vec3 colorB;
      uniform vec3 colorC;
      varying vec3 vPosition;
      varying vec3 vNormalW;
      void main() {
        float cells = sin(vPosition.x * .014 + seed + sin(vPosition.y * .009))
          + sin(vPosition.y * .017 - seed + sin(vPosition.z * .011))
          + sin(vPosition.z * .013 + time * pulseSpeed);
        float pattern = cells / 6.0 + .5;
        float pulse = .96 + sin(time * pulseSpeed * .7 + seed) * .04;
        float rim = pow(1.0 - max(dot(normalize(vNormalW), vec3(0., 0., 1.)), 0.0), 2.0);
        vec3 color = mix(colorC, colorA, smoothstep(.15, .72, pattern));
        color = mix(color, colorB, smoothstep(.7, .95, pattern));
        color = color * pulse + colorB * rim * .24;
        gl_FragColor = vec4(color, reveal);
      }
    `,transparent:!0});s.userData.opaqueAfterReveal=!0;const r=new st(new Xt(i.radius,36,24),s);r.userData.starShader=s,t.add(r);const a=new Ne({color:i.color,transparent:!0,opacity:.12,blending:Xe,side:Se,depthWrite:!1}),o=new st(new Xt(i.radius*1.2,24,16),a);t.add(o);const l=new st(new Xt(i.radius*1.48,20,14),new Ne({color:e[1],transparent:!0,opacity:.035,blending:Xe,side:Se,depthWrite:!1}));return t.add(l),t}function Qg(i,t,e){i.rotation.y+=i.userData.star.rotationSpeed*e,i.traverse(n=>{n.userData.starShader&&(n.userData.starShader.uniforms.time.value=t)})}function sr(i){i.traverse(t=>{var e,n;(n=(e=t.geometry)==null?void 0:e.dispose)==null||n.call(e),Array.isArray(t.material)?t.material.forEach(Ol):Ol(t.material)}),i.removeFromParent()}function Ol(i){var t;if(i){for(const e of Object.values(i))e!=null&&e.isTexture&&e.dispose();(t=i.dispose)==null||t.call(i)}}const dn=42e3,Ke=dn/2,Bl=36,Vs=220;class tv{constructor(t,e){this.scene=t,this.seed=e,this.chunks=new Map,this.planets=[],this.stars=[],this.scannables=[],this.colliders=[],this.currentChunk={x:Number.NaN,y:Number.NaN,z:Number.NaN},this.lastPlayerPosition=null,this.activeKeys=new Set,this.preloadKeys=new Set,this.queuedKeys=new Set,this.generationQueue=[],this.generationCooldown=0,this.listsDirty=!1,this.stats={activeChunks:0,loadedChunks:0,queuedChunks:0,preloadedChunks:0,lastGenerationMs:0},this.shared=this.createSharedMaterials()}createSharedMaterials(){return{ruin:new Ce({color:2369601,emissive:5727146,emissiveIntensity:.18,metalness:.72,roughness:.28}),crystal:new Ce({color:8809215,emissive:8084735,emissiveIntensity:.75,metalness:.25,roughness:.2})}}chunkFromPosition(t){return{x:Math.floor((t.x+Ke)/dn),y:Math.floor((t.y+Ke)/dn),z:Math.floor((t.z+Ke)/dn)}}update(t,e,n){const s=this.chunkFromPosition(t);(s.x!==this.currentChunk.x||s.y!==this.currentChunk.y||s.z!==this.currentChunk.z)&&(this.currentChunk=s,this.scheduleActiveChunks(this.chunks.size===0));const r=this.lastPlayerPosition?t.clone().sub(this.lastPlayerPosition):new E;this.schedulePreload(t,r),this.lastPlayerPosition=t.clone(),this.processGenerationQueue(n);for(const a of this.chunks.values())this.updateChunkReveal(a,n),a.nebulaMaterials.forEach(o=>{o.uniforms.time.value=e}),a.stars.forEach(o=>Qg(o,e,n)),a.planets.forEach(o=>{const l=o.userData.orbit,c=o.userData.drift;c?ev(o.position,c,e):l&&(l.angle=l.phase+e*l.speed,zl(o.position,l)),Wg(o,e,n)}),a.animated.forEach((o,l)=>{o.rotation.y+=n*(.035+l*.007),o.position.y=o.userData.baseY+Math.sin(e*.5+o.userData.phase)*o.userData.floatAmount});this.listsDirty&&(this.rebuildObjectLists(),this.listsDirty=!1),this.updateStats()}scheduleActiveChunks(t=!1){const e=new Set;for(let n=-1;n<=1;n+=1)for(let s=-1;s<=1;s+=1)for(let r=-1;r<=1;r+=1){const a=this.currentChunk.x+r,o=this.currentChunk.y+n,l=this.currentChunk.z+s,c=this.chunkKey(a,o,l);e.add(c),t&&r===0&&n===0&&s===0?this.chunks.has(c)||(this.createChunk(a,o,l),this.generationCooldown=.05):this.queueChunk(a,o,l,0)}this.activeKeys=e,this.trimChunks()}schedulePreload(t,e){if(!Number.isFinite(this.currentChunk.x)||e.lengthSq()<1e-4)return;const n=new E(this.currentChunk.x*dn,this.currentChunk.y*dn,this.currentChunk.z*dn),s=t.clone().sub(n).multiplyScalar(1/Ke),r=[];Math.abs(s.x)>.5&&Math.sign(e.x)===Math.sign(s.x)&&r.push({axis:"x",sign:Math.sign(s.x)}),Math.abs(s.y)>.5&&Math.sign(e.y)===Math.sign(s.y)&&r.push({axis:"y",sign:Math.sign(s.y)}),Math.abs(s.z)>.5&&Math.sign(e.z)===Math.sign(s.z)&&r.push({axis:"z",sign:Math.sign(s.z)});const a=new Set;for(const o of r)for(let l=-1;l<=1;l+=1)for(let c=-1;c<=1;c+=1){const h={...this.currentChunk};h[o.axis]+=o.sign*2;const u=["x","y","z"].filter(p=>p!==o.axis);h[u[0]]+=l,h[u[1]]+=c;const d=this.chunkKey(h.x,h.y,h.z);a.add(d),this.queueChunk(h.x,h.y,h.z,1)}this.preloadKeys=a,this.pruneGenerationQueue(),this.trimChunks()}pruneGenerationQueue(){this.generationQueue=this.generationQueue.filter(t=>this.activeKeys.has(t.key)||this.preloadKeys.has(t.key)),this.queuedKeys=new Set(this.generationQueue.map(t=>t.key))}queueChunk(t,e,n,s){const r=this.chunkKey(t,e,n);if(!this.chunks.has(r)){if(this.queuedKeys.has(r)){const a=this.generationQueue.find(o=>o.key===r);a&&(a.priority=Math.min(a.priority,s))}else this.queuedKeys.add(r),this.generationQueue.push({key:r,x:t,y:e,z:n,priority:s});this.generationQueue.sort((a,o)=>a.priority-o.priority||kl(a,this.currentChunk)-kl(o,this.currentChunk))}}processGenerationQueue(t){if(this.generationCooldown=Math.max(0,this.generationCooldown-t),!(this.generationCooldown>0))for(;this.generationQueue.length;){const e=this.generationQueue.shift();if(this.queuedKeys.delete(e.key),!this.activeKeys.has(e.key)&&!this.preloadKeys.has(e.key))continue;const n=typeof performance<"u"?performance.now():Date.now();this.createChunk(e.x,e.y,e.z);const s=typeof performance<"u"?performance.now():Date.now();this.stats.lastGenerationMs=s-n,this.generationCooldown=this.stats.lastGenerationMs>8?.045:.018;break}}trimChunks(){for(const[t,e]of this.chunks)!this.activeKeys.has(t)&&!this.preloadKeys.has(t)&&this.removeChunk(t,e)}updateStats(){this.stats.activeChunks=[...this.activeKeys].filter(t=>this.chunks.has(t)).length,this.stats.loadedChunks=this.chunks.size,this.stats.queuedChunks=this.generationQueue.length,this.stats.preloadedChunks=[...this.preloadKeys].filter(t=>this.chunks.has(t)).length}chunkKey(t,e,n){return`${t},${e},${n}`}createChunk(t,e,n){const s=this.chunkKey(t,e,n),r=ue(this.seed,"chunk",t,e,n),a=new oe;a.name=`Chunk ${s}`,a.position.set(t*dn,e*dn,n*dn);const o={key:s,coords:{x:t,y:e,z:n},group:a,stars:[],planets:[],animated:[],scannables:[],colliders:[],reserved:[],revealAge:0,revealDelay:T(r,.04,.32),revealDuration:T(r,1.75,2.5),revealMaterials:[],revealLights:[],nebulaMaterials:[],revealed:!1};this.createStarField(a,r),this.createNebula(a,r,o);const l=t===0&&e===0&&n===0,c=l||De(r,.48);if(c){const h=jg(this.seed,t,e,n,l),u=Jg(h,r,l);this.createStellarSystem(a,o,r,t,e,n,u,l,h)}De(r,c?.025:.1)&&this.createRoguePlanet(a,o,r,t,e,n),this.createGardenStructures(a,o,r),De(r,.09)&&this.createAnomaly(a,o,r,t,e,n),this.createAsteroids(a,o,r),this.prepareChunkReveal(o),this.scene.add(a),this.chunks.set(s,o),this.listsDirty=!0}createStellarSystem(t,e,n,s,r,a,o,l,c){const h=l?new E(4300,0,-1500):new E(T(n,-420,420),T(n,-360,360),T(n,-420,420));if(!this.positionFitsChunk(h,c.radius*1.48))return;e.reserved.push({position:h.clone(),radius:c.radius*1.32});const u=Zg(c);u.position.copy(h),t.add(u),e.stars.push(u),e.scannables.push(u),e.colliders.push({object:u,radius:c.radius*1.06,label:c.name,kind:"star"});let d=c.radius*1.4;for(let p=0;p<o;p+=1){const g=l&&p===0,v=g?4300:Math.max(d+720,c.radius+2900+p*3350+T(n,-240,240)),m=Nl(this.seed,s,r,a,p,g,{star:c,orbitDistance:v}),f=m.systemRadius+90,M=Math.max(v,d+f+260);if(Math.max(Math.abs(h.x),Math.abs(h.y),Math.abs(h.z))+M+f>Ke-Vs)continue;let _=g?Math.PI:n()*Math.PI*2;const C=g?0:T(n,-.34,.34);let A=null;for(let D=0;D<Bl;D+=1){const w={center:h,radius:M,angle:_,inclination:C},y=zl(new E,w);if(this.positionFitsChunk(y,f)&&this.isPositionSafe(e.reserved,y,f)){A=y;break}_+=Math.PI*(3-Math.sqrt(5))}if(!A)continue;m.orbitDistance=M,m.localX=A.x,m.localY=A.y,m.localZ=A.z,e.reserved.push({position:A.clone(),radius:f});const R=Fl(m);R.position.copy(A),R.userData.orbit={center:h.clone(),radius:M,angle:_,phase:_,inclination:C,speed:T(n,16e-5,46e-5)/Math.sqrt(Math.max(1,M/4e3))},t.add(R),e.planets.push(R),e.scannables.push(R),e.colliders.push({object:R,radius:m.radius+8,label:m.name,kind:"planet"});for(const D of R.userData.moonMeshes)e.colliders.push({object:D.mesh,radius:D.radius+4,label:`${m.name} moon`,kind:"moon"});d=M+f}}createRoguePlanet(t,e,n,s,r,a){const o=Nl(this.seed,s,r,a,90,!1,{rogue:!0}),l=T(n,260,720),c=o.systemRadius+l+120,h=this.findSafePlacement(e,n,c);if(!h)return;const u=Fl(o);u.position.copy(h);const d=new E(T(n,-1,1),T(n,-.55,.55),T(n,-1,1)).normalize(),p=new E().crossVectors(d,new E(.21,1,-.34)).normalize();u.userData.drift={origin:h.clone(),axisA:d,axisB:p,radiusA:l,radiusB:l*T(n,.38,.72),speed:T(n,.004,.009),phase:n()*Math.PI*2},t.add(u),e.planets.push(u),e.scannables.push(u),e.colliders.push({object:u,radius:o.radius+8,label:`${o.name} · unbound`,kind:"rogue-planet"})}findSafePlacement(t,e,n,s=null){if(s)return!this.positionFitsChunk(s,n)||!this.isPositionSafe(t.reserved,s,n)?null:(t.reserved.push({position:s.clone(),radius:n}),s.clone());const r=Ke-n-Vs;if(r<=0)return null;for(let a=0;a<Bl;a+=1){const o=new E(T(e,-r,r),T(e,-r,r),T(e,-r,r));if(this.isPositionSafe(t.reserved,o,n))return t.reserved.push({position:o.clone(),radius:n}),o}return null}positionFitsChunk(t,e){const n=Ke-e-Vs;return Math.abs(t.x)<=n&&Math.abs(t.y)<=n&&Math.abs(t.z)<=n}isPositionSafe(t,e,n){return t.every(s=>e.distanceToSquared(s.position)>=(n+s.radius+Vs)**2)}createStarField(t,e){const s=new Float32Array(525),r=new Float32Array(175*3),a=[new Z("#ffffff"),new Z("#89dfff"),new Z("#b8a1ff"),new Z("#ffd2a3")];for(let c=0;c<175;c+=1){s[c*3]=T(e,-Ke,Ke),s[c*3+1]=T(e,-Ke,Ke),s[c*3+2]=T(e,-Ke,Ke);const h=Pt(e,a);r.set([h.r,h.g,h.b],c*3)}const o=new de;o.setAttribute("position",new ge(s,3)),o.setAttribute("color",new ge(r,3));const l=new so({size:3,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.82,depthWrite:!1,blending:Xe});t.add(new nr(o,l))}createNebula(t,e,n){if(!De(e,.48))return;const s=156,r=new Float32Array(s*3),a=new Float32Array(s*3),o=new Float32Array(s),l=new Float32Array(s),c=new E(T(e,-7200,7200),T(e,-7200,7200),T(e,-7200,7200)),h=new Z().setHSL(e(),.7,.55);for(let p=0;p<s;p+=1){const g=Math.pow(e(),.62),v=e()*Math.PI*2;r[p*3]=c.x+Math.cos(v)*g*T(e,1800,3900),r[p*3+1]=c.y+T(e,-1,1)*g*T(e,900,2100),r[p*3+2]=c.z+Math.sin(v)*g*T(e,1800,3900);const m=h.clone().offsetHSL(T(e,-.1,.1),T(e,-.08,.08),T(e,-.18,.16));a.set([m.r,m.g,m.b],p*3),o[p]=T(e,620,1380)*(1.2-g*.3),l[p]=e()*Math.PI*2}const u=new de;u.setAttribute("position",new ge(r,3)),u.setAttribute("color",new ge(a,3)),u.setAttribute("cloudSize",new ge(o,1)),u.setAttribute("phase",new ge(l,1));const d=new ve({uniforms:{time:{value:0},reveal:{value:1},opacity:{value:.048}},vertexShader:`
        attribute vec3 color;
        attribute float cloudSize;
        attribute float phase;
        uniform float time;
        varying vec3 vColor;
        varying float vPulse;
        void main() {
          vec3 p = position;
          p.y += sin(time * .035 + phase) * 12.0;
          vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
          float pulse = .92 + sin(time * .08 + phase) * .08;
          gl_PointSize = cloudSize * pulse * clamp(480.0 / max(1.0, -mvPosition.z), .28, 2.2);
          gl_Position = projectionMatrix * mvPosition;
          vColor = color;
          vPulse = pulse;
        }
      `,fragmentShader:`
        uniform float reveal;
        uniform float opacity;
        varying vec3 vColor;
        varying float vPulse;
        void main() {
          vec2 p = gl_PointCoord - .5;
          float distanceToCenter = length(p);
          float softCloud = 1.0 - smoothstep(.12, .5, distanceToCenter);
          float wisps = .78 + sin((p.x + p.y) * 18.0) * .1 + sin(p.x * 31.0 - p.y * 17.0) * .07;
          float alpha = softCloud * softCloud * wisps * opacity * reveal * vPulse;
          if (alpha < .002) discard;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,transparent:!0,depthWrite:!1,blending:Xe});t.add(new nr(u,d)),n.nebulaMaterials.push(d)}createAsteroids(t,e,n){if(!De(n,.28))return;const s=T(n,330,500),r=this.findSafePlacement(e,n,s+45);if(!r)return;const a=yt(n,9,21),o=new si(1,1),l=new Ce({color:3421251,roughness:.9,metalness:.12}),c=new Li(o,l,a),h=new jt,u=new un,d=new E,p=e.group.position;for(let g=0;g<a;g+=1){const v=n()*Math.PI*2,m=T(n,-.62,.62),f=T(n,s*.28,s),M=T(n,4,20),S=r.clone().add(new E(Math.cos(v)*Math.cos(m)*f,Math.sin(m)*f*.72,Math.sin(v)*Math.cos(m)*f));u.setFromEuler(new en(n()*3,n()*3,n()*3)),d.setScalar(M),h.compose(S,u,d),c.setMatrixAt(g,h),e.colliders.push({position:S.clone().add(p),radius:M*.82,label:"asteroid",kind:"asteroid"})}c.instanceMatrix.needsUpdate=!0,t.add(c)}createGardenStructures(t,e,n){if(De(n,.17)){const s=this.findSafePlacement(e,n,58);if(s){const r=new oe;r.position.copy(s);for(let a=0;a<yt(n,4,9);a+=1){const o=new st(new ye(T(n,2,6),T(n,14,44),5),this.shared.crystal.clone());o.position.set(T(n,-25,25),T(n,-18,18),T(n,-25,25)),o.rotation.set(n(),n(),n()),r.add(o)}this.registerAnimated(e,r,T(n,1,5),n()*Math.PI*2),e.colliders.push({object:r,radius:34,label:"crystal formation",kind:"structure"}),t.add(r)}}if(De(n,.14)){const s=this.findSafePlacement(e,n,72);if(s){const r=new oe;r.position.copy(s);const a=yt(n,2,4);for(let o=0;o<a;o+=1){const l=new st(new gn(20+o*11,1.7,6,26,Math.PI*1.4),this.shared.ruin.clone());l.rotation.set(n()*Math.PI,n()*Math.PI,n()*Math.PI),r.add(l)}this.registerAnimated(e,r,T(n,.5,3),n()*Math.PI*2),e.colliders.push({object:r,radius:48,label:"alien ruin",kind:"structure"}),t.add(r)}}if(De(n,.15)){const s=this.findSafePlacement(e,n,52);if(s){const r=new oe;r.position.copy(s);for(let a=0;a<yt(n,3,6);a+=1){const o=new st(new Xt(T(n,2,5),9,6),new Ce({color:new Z().setHSL(n(),.75,.6),emissive:new Z().setHSL(n(),.8,.4),emissiveIntensity:.7}));o.scale.y=T(n,1.5,3.2),o.position.set(T(n,-22,22),T(n,-22,22),T(n,-22,22)),r.add(o)}this.registerAnimated(e,r,T(n,7,20),n()*Math.PI*2),e.colliders.push({object:r,radius:30,label:"floating life colony",kind:"life"}),t.add(r)}}}registerAnimated(t,e,n,s){e.userData.baseY=e.position.y,e.userData.phase=s,e.userData.floatAmount=n,t.animated.push(e)}createAnomaly(t,e,n,s,r,a){const o=this.findSafePlacement(e,n,92);if(!o)return;const l=new oe,c=new Z().setHSL(n(),.85,.62);l.add(new st(new oo(22,1.4,80,9,2,5),new Ne({color:c,transparent:!0,opacity:.82,blending:Xe}))),l.add(new ei(c,5,190,2)),l.position.copy(o),l.userData.baseY=l.position.y,l.userData.phase=n()*Math.PI*2,l.userData.floatAmount=8,l.userData.anomaly={id:`anomaly:${s}:${r}:${a}`,name:Pt(n,["Quiet Singularity","Violet Memory","Lattice Door","Unfinished Star","Chronicle Bloom"]),scan:Pt(n,["A folded pocket of spacetime emitting a chord with no measurable source.","The anomaly appears to remember every vessel that has not yet arrived.","Crystalline geometry is assembling itself from vacuum fluctuations."])},e.animated.push(l),e.scannables.push(l),e.colliders.push({object:l,radius:42,label:l.userData.anomaly.name,kind:"anomaly"}),t.add(l)}prepareChunkReveal(t){const e=new Map;t.group.traverse(n=>{var r;n.isLight&&(t.revealLights.push({light:n,intensity:n.intensity}),n.intensity=0);const s=Array.isArray(n.material)?n.material:[n.material];for(const a of s)if(!(!a||e.has(a.uuid)))if((r=a.uniforms)!=null&&r.reveal)a.uniforms.reveal.value=0,e.set(a.uuid,{material:a,shader:!0});else{const o={material:a,shader:!1,opacity:a.opacity,transparent:a.transparent,depthWrite:a.depthWrite};a.transparent=!0,a.opacity=0,e.set(a.uuid,o)}}),t.revealMaterials=[...e.values()]}updateChunkReveal(t,e){if(t.revealed)return;t.revealAge+=e;const n=qt.clamp((t.revealAge-t.revealDelay)/t.revealDuration,0,1),s=n*n*(3-2*n);for(const r of t.revealMaterials)r.shader?r.material.uniforms.reveal.value=s:r.material.opacity=r.opacity*s;for(const r of t.revealLights)r.light.intensity=r.intensity*s;if(!(n<1)){for(const r of t.revealMaterials)r.shader?(r.material.uniforms.reveal.value=1,r.material.userData.opaqueAfterReveal&&(r.material.transparent=!1,r.material.needsUpdate=!0)):(r.material.opacity=r.opacity,r.material.transparent=r.transparent,r.material.depthWrite=r.depthWrite,r.material.needsUpdate=!0);for(const r of t.revealLights)r.light.intensity=r.intensity;t.revealMaterials.length=0,t.revealLights.length=0,t.revealed=!0}}removeChunk(t,e){e.stars.length=0,e.planets.length=0,e.scannables.length=0,e.colliders.length=0,e.reserved.length=0,e.revealMaterials.length=0,e.revealLights.length=0,e.nebulaMaterials.length=0,sr(e.group),this.chunks.delete(t),this.listsDirty=!0}rebuildObjectLists(){this.planets=[],this.stars=[],this.scannables=[],this.colliders=[];for(const t of this.chunks.values())this.stars.push(...t.stars),this.planets.push(...t.planets),this.scannables.push(...t.scannables),this.colliders.push(...t.colliders)}resolveCollision(t,e,n=5){const s=new E;let r=null;for(const a of this.colliders){a.object?a.object.getWorldPosition(s):s.copy(a.position);const o=a.radius+n,l=t.distanceToSquared(s);if(l>=o*o)continue;const c=Math.sqrt(Math.max(l,1e-4)),h=t.clone().sub(s);h.lengthSq()<1e-4?h.set(0,1,0):h.multiplyScalar(1/c),t.copy(s).addScaledVector(h,o+.15);const u=e.dot(h);u<0&&e.addScaledVector(h,-u*1.15),r=a}return r}nearest(t,e=1/0,n=!1){let s=null,r=e;const a=n?this.planets:this.scannables,o=new E;return a.forEach(l=>{var u,d;l.getWorldPosition(o);const c=((u=l.userData.planet)==null?void 0:u.radius)||((d=l.userData.star)==null?void 0:d.radius)||0,h=Math.max(0,o.distanceTo(t)-c);h<r&&(r=h,s={object:l,distance:h,worldPosition:o.clone()})}),s}dispose(){for(const[t,e]of this.chunks)this.removeChunk(t,e);this.generationQueue.length=0,this.queuedKeys.clear(),this.activeKeys.clear(),this.preloadKeys.clear(),Object.values(this.shared).forEach(t=>t.dispose())}}function zl(i,t){const e=Math.cos(t.angle),n=Math.sin(t.angle);return i.set(t.center.x+e*t.radius,t.center.y+n*Math.sin(t.inclination)*t.radius,t.center.z+n*Math.cos(t.inclination)*t.radius),i}function ev(i,t,e){const n=t.phase+e*t.speed;return i.copy(t.origin).addScaledVector(t.axisA,Math.cos(n)*t.radiusA).addScaledVector(t.axisB,Math.sin(n)*t.radiusB),i}function kl(i,t){return Math.max(Math.abs(i.x-t.x),Math.abs(i.y-t.y),Math.abs(i.z-t.z))}function nv(){const i=new oe;i.name="Wayfarer";const t=new Ce({color:14279919,metalness:.72,roughness:.28,emissive:1384755,emissiveIntensity:.3,side:Ue}),e=new Ce({color:1185574,metalness:.85,roughness:.22}),n=new Ne({color:8388577,blending:Xe}),s=new st(new ye(2.3,10,5),t);s.rotation.x=-Math.PI/2,i.add(s);const r=new st(new Xt(1.5,12,8),e);r.scale.set(1,.55,1.7),r.position.set(0,.75,-1),i.add(r),[-1,1].forEach(o=>{const l=new st(new de,t),c=new Float32Array([0,0,1.5,o*6.5,0,3.6,o*2.2,0,-2.8]);l.geometry.setAttribute("position",new ge(c,3)),l.geometry.computeVertexNormals(),i.add(l);const h=new st(new Xt(.42,8,6),n);h.position.set(o*2.05,0,4.1),h.scale.z=2.4,i.add(h)});const a=new ei(6488032,3,45,2);return a.position.z=4,i.add(a),i.userData.engineLight=a,i.scale.setScalar(.72),i}class iv{constructor(t,e,n){this.ship=t,this.camera=e,this.input=n,this.velocity=new E,this.yaw=Math.PI,this.pitch=0,this.speed=0,this.verticalSpeed=0,this.boosting=!1,this.cameraTarget=new E}update(t,e){this.yaw+=this.input.yawDelta,this.pitch=qt.clamp(this.pitch+this.input.pitchDelta,-.72,.72);const n=(this.input.down("KeyA","ArrowLeft")?1:0)-(this.input.down("KeyD","ArrowRight")?1:0),s=qt.clamp(n-this.input.moveX,-1,1);this.yaw+=s*t*.92;const r=(this.input.down("KeyW","ArrowUp")?1:0)-(this.input.down("KeyS","ArrowDown")?1:0),a=qt.clamp(r+this.input.moveY,-1,1),o=(this.input.down("Space")?1:0)-(this.input.down("ControlLeft","ControlRight")?1:0);this.boosting=this.input.down("ShiftLeft","ShiftRight")&&a>0;const l=this.boosting?2800:900,c=a*l;this.speed=qt.damp(this.speed,c,a?2.2:1.35,t);const h=o*(this.boosting?1200:620);this.verticalSpeed=qt.damp(this.verticalSpeed,h,4.2,t);const u=new E(Math.sin(this.yaw),Math.sin(this.pitch),Math.cos(this.yaw)).normalize();this.velocity.copy(u).multiplyScalar(this.speed),this.velocity.y+=this.verticalSpeed,this.ship.position.addScaledVector(this.velocity,t),this.lastCollision=(e==null?void 0:e(this.ship.position,this.velocity))||null,this.lastCollision&&(this.speed*=-.16),this.ship.rotation.set(-this.pitch*.55,this.yaw,s*.25,"YXZ");const d=u.clone().multiplyScalar(-72).add(new E(0,24,0)),p=this.ship.position.clone().add(d);this.camera.position.lerp(p,1-Math.exp(-t*4.2)),this.cameraTarget.copy(this.ship.position).addScaledVector(u,110),this.camera.lookAt(this.cameraTarget),this.camera.fov=qt.damp(this.camera.fov,this.boosting?69:58,4,t),this.camera.updateProjectionMatrix(),this.ship.userData.engineLight.intensity=this.boosting?8:Math.abs(this.speed)>5?4:2}}const Hl={jungle:{strength:[.42,.78],speed:[.42,.7],gust:[.28,.52],turbulence:[.16,.3]},ocean:{strength:[.58,.94],speed:[.52,.86],gust:[.32,.58],turbulence:[.12,.24]},crystal:{strength:[.3,.64],speed:[.3,.58],gust:[.2,.4],turbulence:[.08,.2]},toxic:{strength:[.36,.74],speed:[.34,.68],gust:[.3,.62],turbulence:[.2,.38]},desert:{strength:[.62,1],speed:[.58,.96],gust:[.36,.7],turbulence:[.18,.34]},rocky:{strength:[.38,.8],speed:[.38,.72],gust:[.25,.5],turbulence:[.14,.3]},ice:{strength:[.68,1],speed:[.65,1],gust:[.42,.78],turbulence:[.12,.28]},rogue:{strength:[.42,.82],speed:[.32,.7],gust:[.3,.6],turbulence:[.1,.24]}};function sv(i){const t=ue(i.seed,"surface-wind-v1"),e=Hl[i.type]||Hl.rocky,n=t()*Math.PI*2;return{baseStrength:T(t,...e.strength),speed:T(t,...e.speed),gustiness:T(t,...e.gust),turbulence:T(t,...e.turbulence),phase:t()*Math.PI*2,baseAngle:n,direction:new ft(Math.cos(n),Math.sin(n)),strength:0,gust:0}}function Gl(i,t){const e=Math.sin(t*i.speed*.21+i.phase),n=Math.sin(t*i.speed*.73+i.phase*1.7),s=Math.sin(t*i.speed*1.61+i.phase*.43);i.gust=qt.clamp(.5+e*.24+n*.17+s*.09,0,1),i.strength=i.baseStrength*(.68+i.gustiness*i.gust*.64);const r=i.baseAngle+e*i.turbulence+n*i.turbulence*.28;return i.direction.set(Math.cos(r),Math.sin(r)),i}function rv(i,t,e={}){const n=new oe;n.name=`${i.name} celestial sky`;const s=qt.clamp(i.stellarIrradiance??1,.015,1.55),r=i.isRogue||i.type==="rogue",a=new Z(i.colors[1]).multiplyScalar(r?.008:.012+s*.06),o=new Z(i.atmosphere).multiplyScalar(r?.018:.04+s*.24),l=new Z(i.colors[0]).multiplyScalar(r?.012:.025+s*.1),c=new st(new Xt(1380,36,20),new ve({uniforms:{zenith:{value:a},horizon:{value:o},lower:{value:l}},vertexShader:`
        varying vec3 vDirection;
        void main() {
          vDirection = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 zenith;
        uniform vec3 horizon;
        uniform vec3 lower;
        varying vec3 vDirection;
        void main() {
          float height = clamp(vDirection.y * .5 + .5, 0.0, 1.0);
          vec3 color = mix(lower, horizon, smoothstep(.18, .5, height));
          color = mix(color, zenith, smoothstep(.5, .94, height));
          float haze = 1.0 - smoothstep(.38, .63, abs(vDirection.y));
          color += horizon * haze * .2;
          gl_FragColor = vec4(color, 1.0);
        }
      `,side:Se,depthWrite:!1,fog:!1}));n.add(c);const h=i.type==="jungle"||i.type==="toxic"?420:620,u=new Float32Array(h*3),d=new Float32Array(h*3),p=[new Z("#ffffff"),new Z(i.atmosphere),new Z(i.colors[2])];for(let f=0;f<h;f+=1){const M=t()*Math.PI*2,S=T(t,.08,.98),_=Math.sqrt(1-S*S),C=1080;u[f*3]=Math.cos(M)*_*C,u[f*3+1]=S*C,u[f*3+2]=Math.sin(M)*_*C;const A=p[f%p.length];d.set([A.r,A.g,A.b],f*3)}const g=new de;g.setAttribute("position",new ge(u,3)),g.setAttribute("color",new ge(d,3)),n.add(new nr(g,new so({size:2.4,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1,fog:!1})));const v=[];e.star&&v.push(e.star),(i.moonSpecs||[]).forEach((f,M)=>{const S=f.phase+M*1.37;v.push({direction:new E(Math.cos(S),.32+Math.abs(Math.sin(f.tilt+S))*.54,Math.sin(S)),size:qt.clamp(22+f.radius*.62,22,46),colors:[i.colors[(M+1)%3],i.colors[(M+2)%3]],atmosphere:i.atmosphere,rings:!1})});for(const f of e.nearby||[])v.push(f);return!v.length&&!r&&v.push({direction:new E(-.58,.5,-.74),size:34,colors:[i.colors[2],i.colors[0]],atmosphere:i.atmosphere,rings:De(t,.18)}),v.slice(0,5).forEach((f,M)=>{const S=f.direction.clone().normalize();S.y=Math.max(.16,Math.abs(S.y)),S.normalize();const _=760+M*45,C=f.kind==="star"?av(f):ov(f,t);C.position.copy(S.multiplyScalar(_)),C.lookAt(0,0,0),n.add(C)}),n}function av(i){var r,a;const t=new oe,e=i.size,n=new Z(((r=i.colors)==null?void 0:r[0])||"#ffe0a0"),s=new Z(((a=i.colors)==null?void 0:a[1])||"#fff7d8");return t.add(new st(new Xt(e,24,16),new Ne({color:n,fog:!1}))),t.add(new st(new Xt(e*1.22,20,14),new Ne({color:s,transparent:!0,opacity:.2,blending:Xe,side:Se,depthWrite:!1,fog:!1}))),t.add(new ei(n,2.8,420)),t}function ov(i,t){var l,c;const e=new oe,n=i.size,s=new Z(((l=i.colors)==null?void 0:l[0])||"#9fb8ff"),r=new Z(((c=i.colors)==null?void 0:c[1])||"#d6a8ff"),a=new st(new Xt(n,24,16),new ve({uniforms:{colorA:{value:s},colorB:{value:r},atmosphere:{value:new Z(i.atmosphere||"#b7efff")},seed:{value:t()*20}},vertexShader:`
        varying vec3 vNormal;
        varying vec3 vPosition;
        void main() {
          vNormal = normal;
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 colorA;
        uniform vec3 colorB;
        uniform vec3 atmosphere;
        uniform float seed;
        varying vec3 vNormal;
        varying vec3 vPosition;
        void main() {
          float bands = sin(vPosition.y * .14 + sin(vPosition.x * .07 + seed) * 1.7);
          float light = max(dot(normalize(vNormal), normalize(vec3(-.4, .7, .5))), 0.0);
          float rim = pow(1.0 - max(dot(normalize(vNormal), vec3(0, 0, 1)), 0.0), 2.0);
          vec3 color = mix(colorA, colorB, bands * .5 + .5);
          color *= .55 + light * .7;
          color += atmosphere * rim * .3;
          gl_FragColor = vec4(color, 1.0);
        }
      `,fog:!1}));e.add(a);const o=new st(new Xt(n*1.12,20,14),new Ne({color:i.atmosphere||"#b7efff",transparent:!0,opacity:.11,blending:Xe,side:Se,depthWrite:!1,fog:!1}));if(e.add(o),i.rings){const h=new st(new hr(n*1.35,n*2.05,64),new Ne({color:r,transparent:!0,opacity:.42,side:Ue,depthWrite:!1,fog:!1}));h.rotation.x=Math.PI/2+.28,e.add(h)}return e}function lv(i,t,e){const n=new Gi(t+2,t+2,1,1);n.rotateX(-Math.PI/2);const s=i.type==="toxic",r=s?new Z("#ff7b24"):i.type==="jungle"||i.type==="lush"?new Z("#30b7c1").lerp(new Z(i.atmosphere),.08):i.type==="ocean"?new Z("#2ea7db").lerp(new Z(i.atmosphere),.08):new Z(i.atmosphere).lerp(new Z(i.colors[2]),.2),a=new Ce({color:r,emissive:s?new Z("#7a2108"):r.clone().multiplyScalar(.1),emissiveIntensity:s?.3:.08,transparent:!0,opacity:s?.5:.46,roughness:.82,metalness:0,depthWrite:!1,side:Ue}),o=new st(n,a);return o.name=s?"static toxic water":"static planetary water",o.position.y=e,{mesh:o,material:a}}function cv(i,t){const e=ue(i.seed,"surface-weather-v1"),n=new oe;n.name=`${i.name} weather`;const s=[];i.type==="ice"&&(s.push(Qi(e,{kind:"snow",count:yt(e,1050,1450),color:new Z("#e9fbff"),size:2.7,fallSpeed:T(e,10,18),extent:180,height:130,opacity:T(e,.62,.82)},t)),s.push(Qi(e,{kind:"snow",count:yt(e,520,780),color:new Z("#bcecff"),size:1.25,fallSpeed:T(e,18,29),extent:145,height:105,opacity:T(e,.34,.52)},t))),i.type==="rogue"&&s.push(Qi(e,{kind:"snow",count:yt(e,360,620),color:new Z("#a9bdd8"),size:1.45,fallSpeed:T(e,5,11),extent:165,height:115,opacity:T(e,.26,.44)},t)),i.type==="crystal"&&s.push(Qi(e,{kind:"crystal",count:yt(e,90,145),color:new Z(i.atmosphere),size:5.2,fallSpeed:-T(e,.8,2.2),extent:170,height:130,opacity:T(e,.48,.72)},t)),i.type==="jungle"&&De(e,.43)&&s.push(Qi(e,{kind:"rain",count:yt(e,360,540),color:new Z(i.atmosphere).lerp(new Z("#dffcff"),.65),size:2.2,fallSpeed:T(e,42,66),extent:145,height:120,opacity:T(e,.24,.42)},t));for(const r of s)n.add(r.points);return{root:n,systems:s}}function Qi(i,t,e){const n=new Float32Array(t.count*3),s=new Float32Array(t.count),r=new Float32Array(t.count);for(let l=0;l<t.count;l+=1)n[l*3]=T(i,-t.extent,t.extent),n[l*3+1]=T(i,0,t.height),n[l*3+2]=T(i,-t.extent,t.extent),s[l]=i(),r[l]=T(i,.65,1.4);const a=new de;a.setAttribute("position",new ge(n,3)),a.setAttribute("seed",new ge(s,1)),a.setAttribute("particleSize",new ge(r,1));const o=new ve({uniforms:{time:{value:0},windDirection:{value:e.direction.clone()},windStrength:{value:e.strength},color:{value:t.color},extent:{value:t.extent},height:{value:t.height},fallSpeed:{value:t.fallSpeed},baseSize:{value:t.size},opacity:{value:t.opacity},kind:{value:t.kind==="rain"?1:t.kind==="crystal"?2:0}},vertexShader:`
      attribute float seed;
      attribute float particleSize;
      uniform float time;
      uniform vec2 windDirection;
      uniform float windStrength;
      uniform float extent;
      uniform float height;
      uniform float fallSpeed;
      uniform float baseSize;
      uniform int kind;
      varying float vSeed;
      varying float vKind;
      void main() {
        vec3 p = position;
        float drift = time * (7.0 + windStrength * 13.0);
        p.x = mod(p.x + windDirection.x * drift + extent, extent * 2.0) - extent;
        p.z = mod(p.z + windDirection.y * drift + sin(time * .7 + seed * 18.0) * 3.0 + extent, extent * 2.0) - extent;
        if (kind == 2) {
          p.y = mod(p.y + time * abs(fallSpeed) + seed * 17.0, height);
          p.x += sin(time * .55 + seed * 20.0) * 6.0;
        } else {
          p.y = mod(p.y - time * fallSpeed + height, height);
        }
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        float perspective = clamp(130.0 / max(1.0, -mvPosition.z), .65, 2.8);
        gl_PointSize = baseSize * particleSize * perspective * (kind == 1 ? 1.45 : 1.0);
        gl_Position = projectionMatrix * mvPosition;
        vSeed = seed;
        vKind = float(kind);
      }
    `,fragmentShader:`
      uniform vec3 color;
      uniform float opacity;
      varying float vSeed;
      varying float vKind;
      void main() {
        vec2 p = gl_PointCoord - .5;
        float alpha;
        if (vKind > .5 && vKind < 1.5) {
          alpha = (1.0 - smoothstep(.08, .5, abs(p.x))) * (1.0 - smoothstep(.03, .52, abs(p.y)));
        } else if (vKind > 1.5) {
          float diamond = abs(p.x) + abs(p.y);
          alpha = 1.0 - smoothstep(.18, .52, diamond);
        } else {
          alpha = 1.0 - smoothstep(.12, .5, length(p));
        }
        gl_FragColor = vec4(color, alpha * opacity * (.72 + vSeed * .28));
      }
    `,transparent:!0,depthWrite:!1,blending:t.kind==="crystal"?Xe:Qn});return{points:new nr(a,o),material:o,config:t}}function hv(i,t,e,n){if(i){i.root.position.set(n.x,n.y-12,n.z);for(const s of i.systems)s.material.uniforms.time.value=e,s.material.uniforms.windDirection.value.copy(t.direction),s.material.uniforms.windStrength.value=t.strength}}const uv=["glow reeds","orb tree","canopy tree","crystal cactus","helix spiral","fan coral","umbrella mushrooms","halo flower","needle spires","antler plant","jelly fronds","ribbon grass","pod blossoms","bulb clusters","star fronds","floating leaves"],Vl={jungle:{features:[105,138],groundCover:[3900,5200],clusters:[13,18],glowDots:[90,145],showcase:22,weights:["canopy tree","canopy tree","canopy tree","orb tree","canopy tree","umbrella mushrooms","halo flower","antler plant","ribbon grass","pod blossoms","bulb clusters","star fronds","floating leaves","helix spiral"]},ocean:{features:[52,72],groundCover:[520,820],clusters:[8,12],glowDots:[60,100],showcase:14,weights:["fan coral","jelly fronds","ribbon grass","glow reeds","umbrella mushrooms","floating leaves","star fronds","bulb clusters"]},crystal:{features:[44,62],groundCover:[360,620],clusters:[7,10],glowDots:[65,105],showcase:11,weights:["crystal cactus","needle spires","halo flower","helix spiral","bulb clusters","star fronds","glow reeds"]},toxic:{features:[62,84],groundCover:[2500,3600],clusters:[8,12],glowDots:[80,125],showcase:15,weights:["glow reeds","jelly fronds","orb tree","halo flower","bulb clusters","pod blossoms","floating leaves","ribbon grass","helix spiral"]},lush:{features:[92,124],groundCover:[3600,4800],clusters:[10,14],glowDots:[75,115],showcase:18,weights:uv},desert:{features:[20,34],groundCover:[70,130],clusters:[3,5],glowDots:[8,20],showcase:3,weights:["crystal cactus","needle spires","antler plant","pod blossoms","bulb clusters","helix spiral"]},rocky:{features:[24,40],groundCover:[90,170],clusters:[4,6],glowDots:[10,24],showcase:4,weights:["needle spires","crystal cactus","antler plant","bulb clusters","star fronds","glow reeds"]},ice:{features:[22,36],groundCover:[80,155],clusters:[3,6],glowDots:[20,42],showcase:4,weights:["crystal cactus","needle spires","glow reeds","halo flower","fan coral","helix spiral"]},barren:{features:[8,15],groundCover:[12,28],clusters:[2,4],glowDots:[4,12],showcase:2,weights:["needle spires","crystal cactus","bulb clusters"]},gas:{features:[0,0],groundCover:[0,0],clusters:[0,0],glowDots:[0,0],showcase:0,weights:[]}},dv=["Aurora","Velvet","Moonlit","Prismatic","Whispering","Opaline","Astral","Tidal","Luminous","Dreaming","Amber","Celadon","Violet","Silver","Echoing","Gossamer","Singing","Radiant","Nightglass","Solar","Mirage","Halo","Frost","Ember"],fv=["Bloom","Crown","Garden","Frond","Choir","Lantern","Spire","Reed","Coral","Veil","Bough","Lattice","Orchid","Thicket","Bell","Plume","Fan","Spiral","Pod","Star","Canopy","Tendril","Pearl","Branch"],pv=["stores atmospheric charge for the surrounding root network","filters mineral dust into edible crystal sugars","anchors loose soil with a web of translucent roots","releases warm spores when the local moon rises","guides migrating lifeforms with polarized light","condenses airborne moisture into glowing droplets","turns geothermal vibration into slow pulses of light","shelters microscopic grazers beneath its luminous canopy","absorbs harmful radiation and re-emits it as harmless color","synchronizes its growth with nearby magnetic storms","exchanges nutrients through an underground fungal lattice","marks seasonal water paths with bioluminescent pollen"],mv=["Its glow strengthens when approached but produces no measurable heat.","Each branch follows a different mathematical sequence.","The specimen appears dormant until exposed to music.","Fine motes drift around it in a stable miniature weather system.","Its outer tissue is soft, while the interior rings like glass.","The organism slowly rotates to face the brightest star.","Its root tips rearrange nearby stones into protective circles.","Pigments migrate through the structure in visible tidal waves.","The oldest growth rings contain traces of ancient atmospheric chemistry.","It shares electrical impulses with every similar plant in the valley.","Tiny lights along its surface blink in repeating prime-number patterns.","The local soil is measurably cooler beneath its canopy."],gv=["common","common","uncommon","uncommon","rare","mythic"];function vv({planet:i,heightAt:t,surfaceSize:e=2200,exclusionZones:n=[],wind:s,fieldKey:r="primary",featureScale:a=1,groundCoverScale:o=1,glowScale:l=1,showcaseCount:c,placementFilter:h}){const u=ue(i.seed,"flora-field-v3",r),d=Vl[i.type]||Vl.rocky,p=new oe;p.name=`${i.name} flora field`;const g=xv(i,s),v=[],m=[],f=[],M=new Map,S={},_=Ws(d.clusters,Math.max(.22,Math.sqrt(a))),C=Mv(u,_,e,t,n,h),A=Ws(d.features,a),R=yt(u,A[0],A[1]),D=c??Math.min(R,Math.round(d.showcase*a));let w=0;for(let V=0;V<R;V+=1){const q=Sv(u,V,D,C,e,t,n,h);if(!q)continue;const W=V<D?d.weights[V%d.weights.length]:Pt(u,d.weights),j=ue(i.seed,"flora-specimen",V,W);S[W]=(S[W]||0)+1;const z=wv(W,j,g);z.group.position.set(q.x,q.y,q.z),z.group.rotation.y=j()*Math.PI*2,z.group.userData.baseRotation=z.group.rotation.y;const rt=T(j,z.minScale,z.maxScale)*(V===0?1.15:1);z.group.scale.setScalar(rt),z.group.userData.flora=Gv(i,W,j,z,rt,V,r),w+=1;const ut=V===0||V%Math.max(5,Math.floor(R/8))===0;z.animated||ut?p.add(z.group):Wv(z.group,M),z.animated&&f.push(z.group),z.collisionRadius>0&&(z.group.parent||p.add(z.group),m.push({object:z.group,radius:z.collisionRadius*rt})),ut&&v.push(z.group)}const y=Xv(p,M),I=Ws(d.groundCover,o),k=Ws(d.glowDots,l),O=kv(p,u,I,g,C,t,e,n);return Hv(p,u,k,g,C,t,e,n),{root:p,scannables:v,obstacles:m,animated:f,windUniforms:g.windUniforms,stats:{profile:i.type,featureCount:w,groundCover:O,archetypes:d.weights,archetypeCounts:S,batches:y}}}function _v(i,t,e,n){n&&e&&(n.time.value=t,n.direction.value.copy(e.direction),n.strength.value=e.strength,n.gust.value=e.gust);for(const s of i){const{animationKind:r,phase:a=0,baseRotation:o=0}=s.userData,l=(e==null?void 0:e.strength)||.35;if(r==="float"){s.rotation.y=o+Math.sin(t*(.16+l*.08)+a)*(.07+l*.08);for(const c of s.children)c.userData.floatBaseY!==void 0&&(c.position.y=c.userData.floatBaseY+Math.sin(t*c.userData.floatSpeed+c.userData.floatPhase)*c.userData.floatAmount*(.8+l*.35))}else r==="spiral"?s.rotation.y=o+Math.sin(t*(.18+l*.08)+a)*(.08+l*.08):s.rotation.z=Math.sin(t*(.22+l*.14)+a)*(.008+l*.018)}}function xv(i,t){const e={stem:new be(.12,.18,1,6),branch:new be(.075,.11,1,6),bulb:new Xt(.5,9,7),tinyBulb:new Xt(.13,7,5),crystal:new ye(.42,2.4,5),petal:new ye(.34,1.5,5),leaf:new Xt(.55,8,5),cap:new Xt(1,12,7,0,Math.PI*2,0,Math.PI*.5),halo:new gn(1,.055,5,30),fan:new lr(1,12,0,Math.PI),blade:new ye(.1,1.8,3),tendril:$v(),ribbon:qv(),helix:Yv()},n=new Z(i.colors[0]),s=new Z(i.colors[2]),r=new Z(i.atmosphere),a=Qr(n,.19,.56),o=Qr(s,-.16,.63),l=Qr(r,.11,.72),c=n.clone().lerp(new Z("#173f4a"),.62),h=i.type==="jungle"||i.type==="lush"?n.clone().lerp(new Z("#55b96b"),.62):i.type==="toxic"?n.clone().lerp(new Z("#78d94f"),.58):a.clone().multiplyScalar(.82),u={time:{value:0},direction:{value:(t==null?void 0:t.direction.clone())||new ft(1,0)},strength:{value:(t==null?void 0:t.strength)||.4},gust:{value:(t==null?void 0:t.gust)||.4},speed:{value:(t==null?void 0:t.speed)||.5}},d=(g,v,m,f=.58,M=.03,S=.7)=>{const _=new Ce({color:g,emissive:v,emissiveIntensity:m,roughness:f,metalness:M,side:Ue});return yv(_,u,S),_},p={stem:d(c,r,.08,.76,.03,.42),grass:d(h,o,.08,.76,.01,1.38),leafA:d(a,o,.14,.62,.03,1.15),leafB:d(o,a,.18,.55,.03,1.3),petal:d(s.clone().lerp(o,.55),l,.26,.38,.03,.95),crystal:d(r.clone().lerp(s,.35),o,.48,.18,.34,.1),glow:d(l,l,.68,.22,.03,.72),softGlow:d(a.clone().lerp(l,.45),l,.32,.36,.03,.86),dark:d(c.clone().multiplyScalar(.45),r,.04,.86,.03,.05)};return{geometries:e,materials:p,windUniforms:u}}function yv(i,t,e){i.userData.windResponse=e,i.onBeforeCompile=n=>{n.uniforms.windTime=t.time,n.uniforms.windDirection=t.direction,n.uniforms.windStrength=t.strength,n.uniforms.windGust=t.gust,n.uniforms.windSpeed=t.speed,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      uniform float windTime;
      uniform vec2 windDirection;
      uniform float windStrength;
      uniform float windGust;
      uniform float windSpeed;`),n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vec2 windWorld = (modelMatrix * vec4(position, 1.0)).xz;
      #ifdef USE_INSTANCING
        windWorld += instanceMatrix[3].xz;
      #endif
      float windHeight = clamp(position.y + .8, 0.0, 2.4);
      float windPhase = dot(windWorld, vec2(.017, .013)) + windTime * (.65 + windSpeed);
      float windWave = sin(windPhase) + sin(windPhase * 1.87 + 1.6) * .32;
      float windBend = windStrength * ${e.toFixed(3)} * windHeight * (.12 + windGust * .12);
      transformed.x += windDirection.x * windWave * windBend;
      transformed.z += windDirection.y * windWave * windBend;`)},i.customProgramCacheKey=()=>`flora-wind-${e.toFixed(3)}`}function Qr(i,t,e){const n=i.clone(),s={};return n.getHSL(s),n.setHSL((s.h+t+1)%1,Math.max(.55,s.s),e),n}function Ws(i,t){return t<=0?[0,0]:[Math.max(0,Math.round(i[0]*t)),Math.max(0,Math.round(i[1]*t))]}function Mv(i,t,e,n,s,r){const a=yt(i,t[0],t[1]),o=[];for(let l=0;l<a;l+=1){const c=l<Math.min(3,a),h=c?T(i,-1.05,1.05):i()*Math.PI*2,u=c?T(i,42,125):T(i,e*.12,e*.43),d=c?Math.sin(h)*u:Math.cos(h)*u,p=c?Math.cos(h)*u:Math.sin(h)*u;if(po(d,p,s,18))continue;const g=n(d,p);r&&!r(d,p,g)||o.push({x:d,z:p,y:g,radius:c?T(i,24,58):T(i,34,95)})}return o}function Sv(i,t,e,n,s,r,a,o){if(!n.length)return null;let l,c;if(t<e){const p=e<=1?.5:t/(e-1),g=qt.lerp(-1,1,p)+T(i,-.12,.12),v=27+t%4*15+T(i,-3,5);l=Math.sin(g)*v,c=Math.cos(g)*v}else{const p=Pt(i,n),g=i()*Math.PI*2,v=Math.sqrt(i())*p.radius;l=p.x+Math.cos(g)*v,c=p.z+Math.sin(g)*v}const h=s*.46;if(l=qt.clamp(l,-h,h),c=qt.clamp(c,-h,h),Math.hypot(l,c)<17||po(l,c,a,4))return null;const u=r(l,c);return o&&!o(l,c,u)||Math.max(Math.abs(r(l+2.5,c)-u),Math.abs(r(l,c+2.5)-u))>5.5?null:{x:l,y:u,z:c}}function wv(i,t,e){const n=new oe,s={group:n,rng:t,...e},a={"glow reeds":Ev,"orb tree":Tv,"canopy tree":bv,"crystal cactus":Av,"helix spiral":Cv,"fan coral":Rv,"umbrella mushrooms":Pv,"halo flower":Dv,"needle spires":Iv,"antler plant":Lv,"jelly fronds":Uv,"ribbon grass":Nv,"pod blossoms":Fv,"bulb clusters":Ov,"star fronds":Bv,"floating leaves":zv}[i](s);return n.userData.phase=t()*Math.PI*2,n.userData.baseRotation=n.rotation.y,n.userData.animationKind=a.animationKind||"sway",{group:n,minScale:a.minScale||.72,maxScale:a.maxScale||1.65,collisionRadius:a.collisionRadius??1.2,estimatedHeight:a.estimatedHeight||6,animated:a.animated===!0}}function bv({group:i,rng:t,geometries:e,materials:n}){const s=T(t,17,34),r=T(t,4.6,7.8);Wt(i,e.stem,n.stem,[0,s/2,0],[r,s,r],[T(t,-.025,.025),t()*Math.PI,T(t,-.05,.05)]);const a=yt(t,4,7);for(let o=0;o<a;o+=1){const l=o/a*Math.PI*2+T(t,-.32,.32),c=new E(0,s*T(t,.52,.76),0),h=T(t,4.8,9.8),u=new E(Math.cos(l)*h,s*T(t,.72,1.02),Math.sin(l)*h);Ni(i,e.branch,n.stem,c,u,T(t,2.8,4.7));const d=o%3===0?n.softGlow:o%2?n.leafA:n.leafB,p=Wt(i,e.bulb,d,[u.x,u.y+T(t,.3,1.6),u.z],[T(t,3.4,6.4),T(t,1.8,4.1),T(t,3.4,6.4)]);p.rotation.y=t()*Math.PI,o%2===0&&Wt(i,e.halo,n.glow,[u.x,u.y+T(t,1,3),u.z],[T(t,1.1,2.1),T(t,1.1,2.1),T(t,1.1,2.1)],[Math.PI/2+T(t,-.25,.25),0,0])}return{collisionRadius:T(t,1.4,2.4),estimatedHeight:s+5,minScale:.78,maxScale:1.38}}function Ev({group:i,rng:t,geometries:e,materials:n}){const s=yt(t,5,10);for(let r=0;r<s;r+=1){const a=T(t,3.6,8.5),o=T(t,-1.5,1.5),l=T(t,-1.1,1.1);Wt(i,e.stem,n.stem,[o,a/2,l],[T(t,.65,1.15),a,T(t,.65,1.15)],[0,0,T(t,-.13,.13)]),Wt(i,e.bulb,n.glow,[o,a+.28,l],[.34,T(t,.7,1.25),.34])}return pr(i,t,e,n),{collisionRadius:0,estimatedHeight:8.8,minScale:.65,maxScale:1.45}}function Tv({group:i,rng:t,geometries:e,materials:n}){const s=T(t,4.2,7.8);Wt(i,e.stem,n.stem,[0,s/2,0],[1.9,s,1.9]);const r=yt(t,4,7);for(let a=0;a<r;a+=1){const o=a/r*Math.PI*2+T(t,-.3,.3),l=new E(0,s*T(t,.45,.78),0),c=new E(Math.cos(o)*T(t,1.4,3.1),s*T(t,.72,1.05),Math.sin(o)*T(t,1.4,3.1));Ni(i,e.branch,n.stem,l,c,T(t,1.2,1.9)),Wt(i,e.bulb,a%3===0?n.glow:n.softGlow,[c.x,c.y,c.z],[T(t,.8,1.5),T(t,.8,1.5),T(t,.8,1.5)])}return{collisionRadius:1.35,estimatedHeight:s+1.3,minScale:.78,maxScale:1.5}}function Av({group:i,rng:t,geometries:e,materials:n}){const s=yt(t,4,8);for(let r=0;r<s;r+=1){const a=T(t,3.2,r===0?9.2:6.7),o=r===0?0:T(t,-1.8,1.8),l=r===0?0:T(t,-1.5,1.5);Wt(i,e.crystal,n.crystal,[o,a/2,l],[T(t,.65,1.35),a/2.4,T(t,.65,1.35)],[0,T(t,0,Math.PI),T(t,-.22,.22)]),r>0&&t()>.42&&Wt(i,e.bulb,n.petal,[o,a+.1,l],[.32,.48,.32])}return pr(i,t,e,n),{collisionRadius:1.45,estimatedHeight:9,minScale:.72,maxScale:1.55}}function Cv({group:i,rng:t,geometries:e,materials:n}){const s=Wt(i,e.helix,n.petal,[0,.15,0],[T(t,.8,1.4),T(t,.9,1.45),T(t,.8,1.4)]);s.rotation.y=t()*Math.PI*2;const r=yt(t,4,8);for(let a=0;a<r;a+=1){const o=a/Math.max(1,r-1),l=o*Math.PI*5.5,c=1.15*(1-o*.38);Wt(i,e.tinyBulb,n.glow,[Math.cos(l)*c,.7+o*7.2,Math.sin(l)*c],[1,1,1])}return pr(i,t,e,n),{collisionRadius:.9,estimatedHeight:8,minScale:.72,maxScale:1.45,animationKind:"spiral"}}function Rv({group:i,rng:t,geometries:e,materials:n}){const s=yt(t,2,5);for(let r=0;r<s;r+=1){const a=T(t,1.8,3.7),o=T(t,3,6.5),l=Wt(i,e.fan,r%2?n.petal:n.leafB,[T(t,-1.5,1.5),o*.47,T(t,-.35,.35)],[a,o,.6],[0,T(t,-.4,.4),T(t,-.18,.18)]);l.rotation.x=-.12;const c=yt(t,3,6);for(let h=0;h<c;h+=1){const u=new E(l.position.x,.08,l.position.z+.04),d=(h/Math.max(1,c-1)-.5)*a*1.55,p=new E(l.position.x+d,o*T(t,.72,1),l.position.z+.12);Ni(i,e.branch,n.softGlow,u,p,.34),Wt(i,e.tinyBulb,n.glow,[p.x,p.y,p.z],[.65,.65,.65])}}return{collisionRadius:.75,estimatedHeight:6.5,minScale:.72,maxScale:1.35}}function Pv({group:i,rng:t,geometries:e,materials:n}){const s=yt(t,2,5);for(let r=0;r<s;r+=1){const a=T(t,2.4,r===0?7:5),o=r===0?0:T(t,-2.3,2.3),l=T(t,-1.2,1.2);Wt(i,e.stem,n.stem,[o,a/2,l],[T(t,1,1.6),a,T(t,1,1.6)],[0,0,T(t,-.08,.08)]),Wt(i,e.cap,r%2?n.leafA:n.softGlow,[o,a,l],[T(t,1.35,2.3),T(t,.55,.9),T(t,1.35,2.3)]);for(let c=0;c<4;c+=1){const h=c/4*Math.PI*2;Wt(i,e.tinyBulb,n.glow,[o+Math.cos(h)*1.15,a-.05,l+Math.sin(h)*1.15],[.45,.45,.45])}}return{collisionRadius:1.1,estimatedHeight:7,minScale:.68,maxScale:1.38}}function Dv({group:i,rng:t,geometries:e,materials:n}){const s=T(t,3.6,6.2);Wt(i,e.stem,n.stem,[0,s/2,0],[1.15,s,1.15]);const r=yt(t,5,8);for(let o=0;o<r;o+=1){const l=o/r*Math.PI*2;Wt(i,e.petal,o%2?n.petal:n.leafB,[Math.cos(l)*.62,s-.22,Math.sin(l)*.62],[.82,1.15,.82],[Math.sin(l)*.65,0,-Math.cos(l)*.65])}Wt(i,e.bulb,n.softGlow,[0,s+.15,0],[.68,.68,.68]);const a=yt(t,1,3);for(let o=0;o<a;o+=1){const l=Wt(i,e.halo,n.glow,[0,s+1.1+o*.28,0],[1.2+o*.45,1.2+o*.45,1.2+o*.45]);l.rotation.x=Math.PI/2+T(t,-.15,.15)}return{collisionRadius:.55,estimatedHeight:s+1.8,minScale:.72,maxScale:1.4,animationKind:"spiral"}}function Iv({group:i,rng:t,geometries:e,materials:n}){const s=yt(t,4,10);for(let r=0;r<s;r+=1){const a=T(t,2.2,r===0?8.8:6.2);Wt(i,e.crystal,r%3===0?n.glow:n.crystal,[T(t,-1.8,1.8),a/2,T(t,-1.25,1.25)],[T(t,.28,.58),a/2.4,T(t,.28,.58)],[0,t()*Math.PI,T(t,-.12,.12)])}return pr(i,t,e,n),{collisionRadius:1.15,estimatedHeight:8.8,minScale:.66,maxScale:1.45}}function Lv({group:i,rng:t,geometries:e,materials:n}){const s=T(t,4.8,8);Wt(i,e.stem,n.stem,[0,s*.34,0],[1.65,s*.68,1.65]);const r=[];[new E(-1.2,s*.63,0),new E(1.2,s*.63,0)].forEach(o=>{Ni(i,e.branch,n.stem,new E(0,s*.45,0),o,1.7),r.push(o)});for(const o of[...r])[-1,1].forEach(l=>{const c=o.clone().add(new E(l*T(t,.65,1.35),T(t,1.4,2.6),T(t,-.35,.35)));Ni(i,e.branch,n.stem,o,c,1.05),Wt(i,e.tinyBulb,n.glow,[c.x,c.y,c.z],[.9,.9,.9])});return{collisionRadius:1.05,estimatedHeight:s+2,minScale:.72,maxScale:1.45}}function Uv({group:i,rng:t,geometries:e,materials:n}){const s=yt(t,1,3);for(let r=0;r<s;r+=1){const a=T(t,3.7,7.5),o=T(t,-1.6,1.6),l=T(t,-.8,.8);Wt(i,e.stem,n.stem,[o,a*.42,l],[.72,a*.84,.72]),Wt(i,e.cap,n.softGlow,[o,a,l],[T(t,1.05,1.7),.75,T(t,1.05,1.7)]);for(let c=0;c<yt(t,3,6);c+=1){const h=Wt(i,e.tendril,c%2?n.petal:n.glow,[o+(c-2)*.23,a-2.8,l],[.72,T(t,.7,1.25),.72],[0,t()*Math.PI,0]);h.userData.floatBaseY=h.position.y}}return{collisionRadius:.45,estimatedHeight:7.5,minScale:.68,maxScale:1.35}}function Nv({group:i,rng:t,geometries:e,materials:n}){const s=yt(t,7,14);for(let r=0;r<s;r+=1)Wt(i,e.ribbon,r%3===0?n.petal:r%2?n.leafA:n.leafB,[T(t,-1.8,1.8),0,T(t,-1,1)],[T(t,.55,1),T(t,.65,1.45),T(t,.55,1)],[0,t()*Math.PI*2,T(t,-.12,.12)]),t()>.55&&Wt(i,e.tinyBulb,n.glow,[T(t,-1.4,1.4),T(t,3,6.4),T(t,-.7,.7)],[.7,.7,.7]);return{collisionRadius:0,estimatedHeight:6.4,minScale:.62,maxScale:1.32}}function Fv({group:i,rng:t,geometries:e,materials:n}){const s=yt(t,2,5);for(let r=0;r<s;r+=1){const a=T(t,2.8,7),o=T(t,-1.45,1.45),l=T(t,-.75,.75);Wt(i,e.stem,n.stem,[o,a/2,l],[.7,a,.7],[0,0,T(t,-.2,.2)]),Wt(i,e.bulb,r%2?n.petal:n.softGlow,[o,a+.35,l],[T(t,.58,.95),T(t,1.1,1.75),T(t,.58,.95)]);for(let c=0;c<3;c+=1){const h=c/3*Math.PI*2;Wt(i,e.petal,n.leafB,[o+Math.cos(h)*.52,a-.45,l+Math.sin(h)*.52],[.38,.65,.38],[Math.sin(h)*.7,0,-Math.cos(h)*.7])}}return{collisionRadius:.35,estimatedHeight:7.5,minScale:.68,maxScale:1.4}}function Ov({group:i,rng:t,geometries:e,materials:n}){const s=yt(t,5,10);for(let r=0;r<s;r+=1){const a=T(t,2.1,6.4),o=t()*Math.PI*2,l=T(t,.2,1.55),c=Math.cos(o)*l,h=Math.sin(o)*l;Wt(i,e.stem,n.stem,[c,a/2,h],[.55,a,.55],[0,0,Math.cos(o)*.12]),Wt(i,e.bulb,r%3===0?n.glow:n.softGlow,[c,a+.25,h],[T(t,.38,.65),T(t,.65,1.1),T(t,.38,.65)])}return{collisionRadius:0,estimatedHeight:6.8,minScale:.65,maxScale:1.38}}function Bv({group:i,rng:t,geometries:e,materials:n}){const s=yt(t,2,4);for(let r=0;r<s;r+=1){const a=T(t,3.2,7.2),o=T(t,-1.35,1.35),l=T(t,-.65,.65);Wt(i,e.stem,n.stem,[o,a/2,l],[.72,a,.72]);const c=yt(t,7,11);for(let h=0;h<c;h+=1){const u=h/c*Math.PI*2;Wt(i,e.petal,h%2?n.leafA:n.petal,[o+Math.cos(u)*.65,a+Math.sin(u)*.65,l],[.42,T(t,.85,1.35),.42],[0,0,-u+Math.PI/2])}Wt(i,e.tinyBulb,n.glow,[o,a,l+.12],[1.15,1.15,1.15])}return{collisionRadius:.35,estimatedHeight:7.5,minScale:.68,maxScale:1.42}}function zv({group:i,rng:t,geometries:e,materials:n}){const s=T(t,3.2,5.8);Wt(i,e.stem,n.stem,[0,s*.4,0],[.95,s*.8,.95]);const r=yt(t,5,9);for(let a=0;a<r;a+=1){const o=a/r*Math.PI*2+T(t,-.25,.25),l=T(t,1.2,3.4),c=s+T(t,-.4,3.1),h=new E(Math.cos(o)*l,c-.45,Math.sin(o)*l);Ni(i,e.branch,n.stem,new E(0,s*.55,0),h,.52);const u=Wt(i,e.leaf,a%2?n.leafA:n.leafB,[h.x,c,h.z],[T(t,1,1.85),.18,T(t,.65,1.25)],[0,o+T(t,-.4,.4),T(t,-.12,.12)]);u.userData.floatBaseY=u.position.y,u.userData.floatPhase=t()*Math.PI*2,u.userData.floatSpeed=T(t,.35,.65),u.userData.floatAmount=T(t,.08,.24)}return i.userData.animationKind="float",{collisionRadius:.85,estimatedHeight:s+3,minScale:.72,maxScale:1.35,animationKind:"float",animated:!0}}function kv(i,t,e,n,s,r,a,o){const l=yt(t,e[0],e[1]);if(!l)return i.add(new oe),0;const c=new Li(n.geometries.blade,n.materials.grass,l);c.name="instanced alien ground cover",c.frustumCulled=!0;const h=new jt,u=new un,d=new E,p=n.materials.grass.color.clone();for(let g=0;g<l;g+=1){const v=Oc(t,s,a,r,o,l>2e3?.68:.18);u.setFromEuler(new en(0,t()*Math.PI*2,T(t,-.18,.18)));const m=T(t,.65,2.3);d.set(T(t,.55,1.3),m,T(t,.55,1.3)),h.compose(new E(v.x,v.y+m*.9,v.z),u,d),c.setMatrixAt(g,h),c.setColorAt(g,p.clone().offsetHSL(T(t,-.035,.035),T(t,-.08,.08),T(t,-.08,.1)))}return c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),i.add(c),l}function Hv(i,t,e,n,s,r,a,o){const l=yt(t,e[0],e[1]);if(!l){i.add(new oe);return}const c=new Li(n.geometries.tinyBulb,n.materials.glow,l);c.name="instanced bioluminescent ground motes";const h=new jt,u=new un,d=new E;for(let p=0;p<l;p+=1){const g=Oc(t,s,a,r,o),v=T(t,.28,.75);d.setScalar(v),h.compose(new E(g.x,g.y+T(t,.12,.8),g.z),u.identity(),d),c.setMatrixAt(p,h)}c.instanceMatrix.needsUpdate=!0,i.add(c)}function Oc(i,t,e,n,s,r=.18){let a=0,o=0;for(let l=0;l<8;l+=1){const c=t.length&&i()>r?Pt(i,t):null;if(c){const h=i()*Math.PI*2,u=Math.sqrt(i())*c.radius*T(i,.72,1.35);a=c.x+Math.cos(h)*u,o=c.z+Math.sin(h)*u}else a=T(i,-e*.44,e*.44),o=T(i,-e*.44,e*.44);if(!po(a,o,s,1.5))break}return{x:a,y:n(a,o),z:o}}function po(i,t,e,n=0){return e.some(s=>Math.hypot(i-s.x,t-s.z)<s.radius+n)}function Gv(i,t,e,n,s,r,a){const o=Pt(e,gv),l=`${Pt(e,dv)} ${Pt(e,Vv(t))}`,c=Math.round(T(e,18,98)),h=(n.estimatedHeight*s).toFixed(1),u=Pt(e,pv),d=Pt(e,mv);return{id:`${i.seed}:flora:${a}:${r}`,name:l,archetype:t,rarity:o,height:h,glow:c,ecologicalRole:u,description:`${Kv(o)} ${t} standing approximately ${h} explorer units high. It ${u}. ${d}`,tags:[t,o,`${c}% bioluminescence`]}}function Vv(i){return{"glow reeds":["Glow Reeds","Lantern Reeds","Lightstems","Reed Choir"],"orb tree":["Orb Tree","Pearl Bough","Moon Crown","Sphere Canopy"],"canopy tree":["Canopy Tree","Sky Bough","Lantern Crown","Cloudroot Tree"],"crystal cactus":["Crystal Cactus","Prism Thorn","Quartz Garden","Glass Cactus"],"helix spiral":["Helix Spiral","Spiral Vine","Coil Bloom","Twilight Helix"],"fan coral":["Fan Coral","Veil Fan","Radiant Coral","Silk Fan"],"umbrella mushrooms":["Umbrella Grove","Mooncaps","Halo Caps","Glass Mushrooms"],"halo flower":["Halo Flower","Ring Bloom","Orbit Orchid","Crown Flower"],"needle spires":["Needle Spires","Glass Needles","Sky Pins","Prism Spires"],"antler plant":["Antler Plant","Light Antlers","Branch Crown","Starlit Bough"],"jelly fronds":["Jelly Fronds","Medusa Garden","Drift Bells","Tidal Fronds"],"ribbon grass":["Ribbon Grass","Silkgrass","Dream Ribbons","Gossamer Grass"],"pod blossoms":["Pod Blossoms","Pearl Pods","Sleeping Bells","Velvet Pods"],"bulb clusters":["Bulb Cluster","Lantern Cluster","Glow Bulbs","Light Pearls"],"star fronds":["Star Fronds","Astral Stars","Night Stars","Radiant Fronds"],"floating leaves":["Floating Leaves","Sky Lilies","Hoverleaf Canopy","Tidal Leaves"]}[i]||fv}function Wv(i,t){i.updateMatrixWorld(!0);const e=[];i.traverse(n=>{n.isMesh&&e.push(n)});for(const n of e){const s=`${n.geometry.uuid}:${n.material.uuid}`;t.has(s)||t.set(s,{geometry:n.geometry,material:n.material,matrices:[]}),t.get(s).matrices.push(n.matrixWorld.clone()),n.removeFromParent()}}function Xv(i,t){for(const[e,n]of t){const s=new Li(n.geometry,n.material,n.matrices.length);s.name=`batched flora ${e}`,n.matrices.forEach((r,a)=>s.setMatrixAt(a,r)),s.instanceMatrix.setUsage(za),s.instanceMatrix.needsUpdate=!0,s.frustumCulled=!0,i.add(s)}return t.size}function Wt(i,t,e,n,s,r=[0,0,0]){const a=new st(t,e);return a.position.set(...n),a.scale.set(...s),a.rotation.set(...r),i.add(a),a}function Ni(i,t,e,n,s,r=1){const a=s.clone().sub(n),o=a.length(),l=new st(t,e);return l.position.copy(n).add(s).multiplyScalar(.5),l.scale.set(r,o,r),l.quaternion.setFromUnitVectors(new E(0,1,0),a.normalize()),i.add(l),l}function pr(i,t,e,n){for(let s=0;s<yt(t,3,7);s+=1)Wt(i,e.bulb,n.dark,[T(t,-1.8,1.8),T(t,.05,.3),T(t,-1.3,1.3)],[T(t,.22,.55),T(t,.12,.26),T(t,.22,.55)])}function $v(){const i=new Hi([new E(0,2.6,0),new E(.25,1.8,.1),new E(-.2,.9,-.1),new E(.1,0,0)]);return new ri(i,9,.045,5,!1)}function qv(){const i=new Hi([new E(0,0,0),new E(.35,1.5,.1),new E(-.25,3.1,-.12),new E(.4,4.8,0)]);return new ri(i,11,.13,4,!1)}function Yv(){const i=[];for(let t=0;t<=28;t+=1){const e=t/28,n=1.25*(1-e*.35),s=e*Math.PI*6;i.push(new E(Math.cos(s)*n,e*8,Math.sin(s)*n))}return new ri(new Hi(i),42,.16,6,!1)}const Kv=i=>i.charAt(0).toUpperCase()+i.slice(1),Ve=560,jv=9,Xa=64,Bc=Ve/Xa,Ge=Ve/2,Wl={jungle:[9e3,12e3],lush:[8200,10800],toxic:[5e3,7e3],ocean:[2800,4200],rocky:[620,980],crystal:[440,760],ice:[0,0],rogue:[0,0],desert:[140,300],barren:[60,150]},Xl=[720,1180];class Jv{constructor({scene:t,planet:e,heightAt:n,wind:s,exclusionZones:r=[]}){this.scene=t,this.planet=e,this.heightAt=n,this.wind=s,this.exclusionZones=r,this.chunks=new Map,this.currentChunk={x:Number.NaN,z:Number.NaN},this.lastPlayerPosition=null,this.activeKeys=new Set,this.preloadKeys=new Set,this.queuedKeys=new Set,this.generationQueue=[],this.generationCooldown=0,this.listsDirty=!1,this.water=zc(e),this.waterSurface=this.water.enabled?lv(this.planet,Ve*3+12,this.water.level):null,this.waterSurface&&(this.waterSurface.mesh.renderOrder=-1,this.scene.add(this.waterSurface.mesh)),this.stats={activeChunks:0,loadedChunks:0,queuedChunks:0,preloadedChunks:0,lastGenerationMs:0,grassInstances:0,frozenCoverInstances:0,floraFeatures:0}}update(t,e,n){var l;const s=this.chunkFromPosition(t);(s.x!==this.currentChunk.x||s.z!==this.currentChunk.z)&&(this.currentChunk=s,this.scheduleActiveChunks(this.chunks.size===0),this.waterSurface&&(this.waterSurface.mesh.position.x=s.x*Ve,this.waterSurface.mesh.position.z=s.z*Ve));const r=this.lastPlayerPosition?t.x-this.lastPlayerPosition.x:0,a=this.lastPlayerPosition?t.z-this.lastPlayerPosition.z:0;this.schedulePreload(t,r,a),this.lastPlayerPosition=t.clone(),this.processGenerationQueue(n);for(const c of this.chunks.values()){if(this.updateReveal(c,n),(l=c.grass)!=null&&l.material.userData.grassUniforms){const h=c.grass.material.userData.grassUniforms;h.time.value=e,h.direction.value.copy(this.wind.direction),h.strength.value=this.wind.strength,h.gust.value=this.wind.gust}_v(c.animated,e,this.wind,c.windUniforms)}const o=this.listsDirty;return this.listsDirty&&(this.recalculateStats(),this.listsDirty=!1),this.updateStreamingStats(),o}chunkFromPosition(t){return{x:Math.floor((t.x+Ge)/Ve),z:Math.floor((t.z+Ge)/Ve)}}scheduleActiveChunks(t=!1){const e=new Set;for(let n=-1;n<=1;n+=1)for(let s=-1;s<=1;s+=1){const r=this.currentChunk.x+s,a=this.currentChunk.z+n,o=`${r},${a}`;e.add(o),t&&s===0&&n===0?this.chunks.has(o)||(this.createChunk(r,a),this.generationCooldown=.05):this.queueChunk(r,a,0)}this.activeKeys=e,this.trimChunks()}schedulePreload(t,e,n){if(!Number.isFinite(this.currentChunk.x)||e*e+n*n<1e-4)return;const s=this.currentChunk.x*Ve,r=this.currentChunk.z*Ve,a=(t.x-s)/Ge,o=(t.z-r)/Ge,l=new Set;if(Math.abs(a)>.46&&Math.sign(e)===Math.sign(a)){const c=this.currentChunk.x+Math.sign(a)*2;for(let h=-1;h<=1;h+=1){const u=this.currentChunk.z+h;l.add(`${c},${u}`),this.queueChunk(c,u,1)}}if(Math.abs(o)>.46&&Math.sign(n)===Math.sign(o)){const c=this.currentChunk.z+Math.sign(o)*2;for(let h=-1;h<=1;h+=1){const u=this.currentChunk.x+h;l.add(`${u},${c}`),this.queueChunk(u,c,1)}}this.preloadKeys=l,this.pruneGenerationQueue(),this.trimChunks()}pruneGenerationQueue(){this.generationQueue=this.generationQueue.filter(t=>this.activeKeys.has(t.key)||this.preloadKeys.has(t.key)),this.queuedKeys=new Set(this.generationQueue.map(t=>t.key))}queueChunk(t,e,n){const s=`${t},${e}`;if(!this.chunks.has(s)){if(this.queuedKeys.has(s)){const r=this.generationQueue.find(a=>a.key===s);r&&(r.priority=Math.min(r.priority,n))}else this.queuedKeys.add(s),this.generationQueue.push({key:s,x:t,z:e,priority:n});this.generationQueue.sort((r,a)=>r.priority-a.priority||Math.max(Math.abs(r.x-this.currentChunk.x),Math.abs(r.z-this.currentChunk.z))-Math.max(Math.abs(a.x-this.currentChunk.x),Math.abs(a.z-this.currentChunk.z)))}}processGenerationQueue(t){if(this.generationCooldown=Math.max(0,this.generationCooldown-t),!(this.generationCooldown>0))for(;this.generationQueue.length;){const e=this.generationQueue.shift();if(this.queuedKeys.delete(e.key),!this.activeKeys.has(e.key)&&!this.preloadKeys.has(e.key))continue;const n=typeof performance<"u"?performance.now():Date.now();this.createChunk(e.x,e.z);const s=typeof performance<"u"?performance.now():Date.now();this.stats.lastGenerationMs=s-n,this.generationCooldown=this.stats.lastGenerationMs>8?.05:.02;break}}trimChunks(){for(const[t,e]of this.chunks)!this.activeKeys.has(t)&&!this.preloadKeys.has(t)&&this.removeChunk(t,e)}updateStreamingStats(){this.stats.activeChunks=[...this.activeKeys].filter(t=>this.chunks.has(t)).length,this.stats.loadedChunks=this.chunks.size,this.stats.queuedChunks=this.generationQueue.length,this.stats.preloadedChunks=[...this.preloadKeys].filter(t=>this.chunks.has(t)).length}createChunk(t,e){const n=`${t},${e}`,s=t*Ve,r=e*Ve,a=ue(this.planet.seed,"surface-chunk-v1",t,e),o=new oe;o.name=`Surface chunk ${n}`,o.position.set(s,0,r);const l=this.createTerrain(s,r);o.add(l);const c=this.exclusionZones.filter(m=>Math.abs(m.x-s)<Ge+m.radius&&Math.abs(m.z-r)<Ge+m.radius).map(m=>({x:m.x-s,z:m.z-r,radius:m.radius})),h=this.createDenseGrass(t,e,s,r,c);h&&o.add(h.mesh);const u=this.createFrozenGroundCover(t,e,s,r,c);u&&o.add(u.mesh);const d=this.planet.type==="jungle"||this.planet.type==="lush"?.115:.13,p=vv({planet:this.planet,heightAt:(m,f)=>this.heightAt(s+m,r+f),surfaceSize:Ve,exclusionZones:c,wind:this.wind,fieldKey:n,featureScale:d,groundCoverScale:0,glowScale:.16,showcaseCount:t===0&&e===0?4:0,placementFilter:(m,f,M)=>this.isDryGround(M)&&this.isTraversable(s+m,r+f,M)});o.add(p.root);const g=Math.max(Math.abs(t-this.currentChunk.x),Math.abs(e-this.currentChunk.z)),v={key:n,coords:{x:t,z:e},root:o,terrain:l,grass:h,frozenCover:u,scannables:p.scannables,obstacles:p.obstacles,animated:p.animated,windUniforms:p.windUniforms,floraStats:p.stats,revealAge:0,revealDelay:T(a,.06,.2)+g*.18,revealDuration:T(a,1.9,2.65)+g*.42,revealMaterials:[],revealed:!1};this.prepareReveal(v),this.scene.add(o),this.chunks.set(n,v),this.listsDirty=!0}createTerrain(t,e){const n=new Gi(Ve,Ve,Xa,Xa);n.rotateX(-Math.PI/2);const s=n.attributes.position,r=[],a=[],o=new Z(this.planet.colors[1]).multiplyScalar(.3),l=new Z(this.planet.colors[0]).multiplyScalar(.62),c=new Z(this.planet.colors[2]).multiplyScalar(.76);for(let d=0;d<s.count;d+=1){const p=s.getX(d),g=s.getZ(d),v=t+p,m=e+g,f=this.heightAt(v,m);s.setY(d,f);const M=qt.clamp((f+70)/175,0,1),S=M<.55?o.clone().lerp(l,M/.55):l.clone().lerp(c,(M-.55)/.45),_=Math.sin(v*.008+m*.006)*.018;S.offsetHSL(_,0,_*.8),r.push(S.r,S.g,S.b);const C=this.terrainNormalAt(v,m);a.push(C.x,C.y,C.z)}n.setAttribute("color",new Gt(r,3)),n.setAttribute("normal",new Gt(a,3));const h=new Ce({vertexColors:!0,roughness:this.planet.type==="crystal"?.28:.9,metalness:this.planet.type==="crystal"?.42:.03}),u=new st(n,h);return u.name="streamed surface terrain",u}createDenseGrass(t,e,n,s,r){const a=Wl[this.planet.type]||Wl.rocky,o=ue(this.planet.seed,"dense-surface-grass-v1",t,e),l=yt(o,a[0],a[1]);if(!l)return null;const c=Zv(ue(this.planet.seed,"grass-geometry")),h=Qv(this.planet,this.wind),u=new Li(c,h,l);u.name="dense instanced surface grass",u.frustumCulled=!0;const d=new jt,p=new un,g=new E,v=new E;let m=0;for(let f=0;f<l*4&&m<l;f+=1){const M=T(o,-Ge,Ge),S=T(o,-Ge,Ge);if($l(M,S,r,2))continue;const _=n+M,C=s+S,A=this.heightAt(_,C);if(!this.isDryGround(A)||!this.isTraversable(_,C,A))continue;const R=this.terrainNormalAt(_,C);p.setFromUnitVectors(Xs,R),p.multiply(ql.setFromAxisAngle(Xs,o()*Math.PI*2));const D=T(o,.58,this.planet.type==="jungle"?1.38:1.12),w=T(o,.92,this.planet.type==="jungle"?1.62:1.42);g.set(w,D,w),v.set(M,A-.045,S),d.compose(v,p,g),u.setMatrixAt(m,d),m+=1}return u.count=m,u.instanceMatrix.needsUpdate=!0,{mesh:u,material:h,count:m}}createFrozenGroundCover(t,e,n,s,r){if(this.planet.type!=="ice"&&this.planet.type!=="rogue")return null;const a=ue(this.planet.seed,"frozen-ground-cover-v1",t,e),o=yt(a,Xl[0],Xl[1]),l=new ye(.28,1.05,4);l.translate(0,.52,0);const c=new Ce({color:14678271,emissive:6666712,emissiveIntensity:.1,roughness:.72,metalness:.08,transparent:!0,opacity:.82}),h=new Li(l,c,o);h.name="instanced frost shards";const u=new jt,d=new un,p=new E,g=new E;let v=0;for(let m=0;m<o*5&&v<o;m+=1){const f=T(a,-Ge,Ge),M=T(a,-Ge,Ge);if($l(f,M,r,2))continue;const S=n+f,_=s+M,C=this.heightAt(S,_);if(!this.isTraversable(S,_,C))continue;const A=this.terrainNormalAt(S,_);d.setFromUnitVectors(Xs,A),d.multiply(ql.setFromAxisAngle(Xs,a()*Math.PI*2)),p.set(T(a,.28,.82),T(a,.18,.78),T(a,.28,.82)),g.set(f,C-.035,M),u.compose(g,d,p),h.setMatrixAt(v,u),v+=1}return h.count=v,h.instanceMatrix.needsUpdate=!0,{mesh:h,material:c,count:v}}terrainNormalAt(t,e){const n=Bc*.32;return e_.set(this.heightAt(t-n,e)-this.heightAt(t+n,e),n*2,this.heightAt(t,e-n)-this.heightAt(t,e+n)).normalize().clone()}isDryGround(t){return!this.water.enabled||t>this.water.level+.65}isTraversable(t,e,n){return Math.max(Math.abs(this.heightAt(t+2.5,e)-n),Math.abs(this.heightAt(t,e+2.5)-n))<4.8}prepareReveal(t){const e=new Map;t.root.traverse(n=>{const s=Array.isArray(n.material)?n.material:[n.material];for(const r of s){if(!r||e.has(r.uuid))continue;const a={material:r,opacity:r.opacity,transparent:r.transparent,depthWrite:r.depthWrite};r.transparent=!0,r.opacity=0,r.needsUpdate=!0,e.set(r.uuid,a)}}),t.revealMaterials=[...e.values()]}updateReveal(t,e){if(t.revealed)return;t.revealAge+=e;const n=qt.clamp((t.revealAge-t.revealDelay)/t.revealDuration,0,1),s=n*n*(3-2*n);for(const r of t.revealMaterials)r.material.opacity=r.opacity*s;if(!(n<1)){for(const r of t.revealMaterials)r.material.opacity=r.opacity,r.material.transparent=r.transparent,r.material.depthWrite=r.depthWrite,r.material.needsUpdate=!0;t.revealMaterials.length=0,t.revealed=!0}}removeChunk(t,e){e.scannables.length=0,e.obstacles.length=0,e.animated.length=0,e.revealMaterials.length=0,sr(e.root),this.chunks.delete(t),this.listsDirty=!0}getScannables(){return[...this.chunks.values()].flatMap(t=>t.scannables)}getObstacles(){return[...this.chunks.values()].flatMap(t=>t.obstacles)}recalculateStats(){this.stats.grassInstances=[...this.chunks.values()].reduce((t,e)=>{var n;return t+(((n=e.grass)==null?void 0:n.count)||0)},0),this.stats.frozenCoverInstances=[...this.chunks.values()].reduce((t,e)=>{var n;return t+(((n=e.frozenCover)==null?void 0:n.count)||0)},0),this.stats.floraFeatures=[...this.chunks.values()].reduce((t,e)=>t+e.floraStats.featureCount,0)}dispose(){for(const[t,e]of this.chunks)this.removeChunk(t,e);this.generationQueue.length=0,this.queuedKeys.clear(),this.activeKeys.clear(),this.preloadKeys.clear(),this.waterSurface&&(sr(this.waterSurface.mesh),this.waterSurface=null)}}function zc(i){const t=Number(i.waterCoverage??(i.type==="ocean"?84:i.type==="jungle"?38:i.type==="toxic"?24:0));return i.type==="ice"||i.type==="desert"||i.type==="rogue"?{enabled:!1,level:-1/0}:i.type==="ocean"?{enabled:!0,level:5+t*.025}:i.type==="jungle"||i.type==="lush"?{enabled:!0,level:-4+t*.065}:i.type==="toxic"&&t>=12?{enabled:!0,level:-12+t*.08}:(i.type==="rocky"||i.type==="crystal")&&t>=56?{enabled:!0,level:-18+t*.08}:{enabled:!1,level:-1/0}}function Zv(i){const t=[],e=[];for(let r=0;r<11;r+=1){const a=r/11*Math.PI*2+T(i,-.3,.3),o=T(i,.16,.62),l=Math.cos(a)*o,c=Math.sin(a)*o,h=T(i,.045,.095),u=T(i,.58,1.18),d=T(i,.12,.42),p=Math.cos(a+Math.PI/2)*h,g=Math.sin(a+Math.PI/2)*h,v=l+Math.cos(a)*d,m=c+Math.sin(a)*d;t.push(l-p,0,c-g,l+p,0,c+g,v,u,m);const f=new E(-Math.sin(a),.35,Math.cos(a)).normalize();for(let M=0;M<3;M+=1)e.push(f.x,f.y,f.z)}const s=new de;return s.setAttribute("position",new Gt(t,3)),s.setAttribute("normal",new Gt(e,3)),s}function Qv(i,t){const e=new Ne({color:t_(i),side:Ue}),n={time:{value:0},direction:{value:t.direction.clone()},strength:{value:t.strength},gust:{value:t.gust}};return e.userData.grassUniforms=n,e.onBeforeCompile=s=>{s.uniforms.grassTime=n.time,s.uniforms.grassWindDirection=n.direction,s.uniforms.grassWindStrength=n.strength,s.uniforms.grassWindGust=n.gust,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
      uniform float grassTime;
      uniform vec2 grassWindDirection;
      uniform float grassWindStrength;
      uniform float grassWindGust;`),s.vertexShader=s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vec2 grassWorld = (modelMatrix * instanceMatrix * vec4(position, 1.0)).xz;
      float grassHeight = clamp(position.y, 0.0, 1.4);
      float grassWave = sin(dot(grassWorld, vec2(.052, .038)) + grassTime * 1.25)
        + sin(dot(grassWorld, vec2(-.027, .061)) + grassTime * .72) * .34;
      float grassBend = grassHeight * grassHeight * grassWindStrength * (.18 + grassWindGust * .16);
      transformed.x += grassWindDirection.x * grassWave * grassBend;
      transformed.z += grassWindDirection.y * grassWave * grassBend;`)},e.customProgramCacheKey=()=>"dense-grass-v1",e}function t_(i){const t=new Z(i.colors[0]);return i.type==="jungle"||i.type==="lush"?t.clone().lerp(new Z(i.colors[1]),.1).multiplyScalar(.72):i.type==="toxic"?t.clone().lerp(new Z(i.colors[1]),.12).multiplyScalar(.74):i.type==="ocean"?t.clone().lerp(new Z(i.colors[2]),.08).multiplyScalar(.78):t.clone().lerp(new Z(i.colors[2]),.08).multiplyScalar(.7)}function $l(i,t,e,n=0){return e.some(s=>Math.hypot(i-s.x,t-s.z)<s.radius+n)}const Xs=new E(0,1,0),e_=new E,ql=new un,Yl={jungle:{broad:58,ridge:22,mountain:45,detail:7,broadFreq:.00165,ridgeFreq:.0042,mountainFreq:72e-5},ocean:{broad:26,ridge:12,mountain:34,detail:4,broadFreq:.00145,ridgeFreq:.0038,mountainFreq:62e-5},crystal:{broad:72,ridge:52,mountain:88,detail:10,broadFreq:.0019,ridgeFreq:.0054,mountainFreq:76e-5},toxic:{broad:48,ridge:28,mountain:52,detail:8,broadFreq:.0017,ridgeFreq:.0048,mountainFreq:7e-4},desert:{broad:46,ridge:18,mountain:66,detail:6,broadFreq:.00125,ridgeFreq:.0032,mountainFreq:56e-5},rocky:{broad:70,ridge:45,mountain:92,detail:11,broadFreq:.0018,ridgeFreq:.005,mountainFreq:68e-5},ice:{broad:54,ridge:36,mountain:74,detail:7,broadFreq:.00155,ridgeFreq:.0044,mountainFreq:62e-5},rogue:{broad:68,ridge:42,mountain:88,detail:8,broadFreq:.00148,ridgeFreq:.0046,mountainFreq:58e-5}};class n_{constructor(t,e,n,s={}){this.planet=t,this.camera=e,this.input=n,this.celestialContext=s,this.stellarIrradiance=qt.clamp(t.stellarIrradiance??1,.015,1.6),this.wind=sv(t),Gl(this.wind,0),this.scene=new wc;const r=t.isRogue||t.type==="rogue";this.scene.background=new Z(t.colors[1]).multiplyScalar(r?.012:.024+this.stellarIrradiance*.06);const a=r?.00135:t.type==="jungle"?.00118:t.type==="ocean"?.00108:98e-5;this.baseFogDensity=a*qt.lerp(1.24,.9,Math.min(1,this.stellarIrradiance)),this.scene.fog=new ar(this.scene.background.clone().lerp(new Z(t.atmosphere),.19),this.baseFogDensity),this.rng=ue(t.seed,"surface"),this.noiseSeed=Math.floor(this.rng()*1e5),this.waterProfile=zc(t),this.creatures=[],this.staticScannables=[],this.staticObstacles=[],this.scannables=[],this.obstacles=[],this.floraStats=null,this.settlementSystem=null,this.weather=null,this.surfaceChunks=null,this.activeChunkLimit=jv,this.yaw=0,this.pitch=-.08,this.speed=0,this.time=0,this.buildLighting(),this.buildSky(),this.buildWeather(),this.buildSettlement(),this.buildCreatures(),this.drone=this.buildDrone(),this.scene.add(this.drone);const o=this.findLandingPoint();this.drone.position.set(o.x,o.y+3.2,o.z),this.surfaceChunks=new Jv({scene:this.scene,planet:this.planet,heightAt:(l,c)=>this.heightAt(l,c),wind:this.wind,exclusionZones:this.settlementSystem?[this.settlementSystem.exclusionZone]:[]}),this.surfaceChunks.update(this.drone.position,0,0),this.rebuildInteractionLists(),this.floraStats=this.surfaceChunks.stats,this.camera.position.copy(this.drone.position).add(new E(0,7,14))}buildLighting(){var r;const t=this.planet.isRogue||this.planet.type==="rogue",e=qt.clamp(this.stellarIrradiance,.015,1.45);if(this.scene.add(new Ac(this.planet.atmosphere,this.planet.colors[1],(t?.035:.1)+e*.72)),this.planet.star&&((r=this.celestialContext.star)!=null&&r.direction)){const a=this.planet.star.color,o=new Ha(a,.035+e*1.9),l=this.celestialContext.star.direction.clone();l.y=Math.abs(l.y)+.28,o.position.copy(l.normalize().multiplyScalar(620)),o.castShadow=!1,this.scene.add(o)}const n=new ei(this.planet.atmosphere,(t?.035:.12)+e*.72,940);n.position.set(460,105,-580),this.scene.add(n);const s=new Ha(this.planet.colors[2],(t?.025:.06)+e*.2);s.position.set(220,90,320),this.scene.add(s)}buildSky(){this.sky=rv(this.planet,ue(this.planet.seed,"surface-sky"),this.celestialContext),this.scene.add(this.sky)}heightAt(t,e){const n=Bc,s=Math.floor(t/n),r=Math.floor(e/n),a=s*n,o=r*n,l=(t-a)/n,c=(e-o)/n,h=this.rawHeightAt(a,o),u=this.rawHeightAt(a,o+n),d=this.rawHeightAt(a+n,o+n),p=this.rawHeightAt(a+n,o);return l+c<=1?h+(p-h)*l+(u-h)*c:d+(u-d)*(1-l)+(p-d)*(1-c)}rawHeightAt(t,e){const n=Yl[this.planet.type]||Yl.rocky,s=Si(t*n.broadFreq,e*n.broadFreq,this.noiseSeed)*n.broad,r=1-Math.abs(Si(t*n.ridgeFreq,e*n.ridgeFreq,this.noiseSeed+113)),a=(Math.pow(r,3.2)-.28)*n.ridge,o=Si(t*n.mountainFreq,e*n.mountainFreq,this.noiseSeed+431),l=Math.pow(Math.max(0,o-.12),2.15)*n.mountain*4.4,c=Si(t*.012,e*.012,this.noiseSeed+77)*n.detail,h=-Math.pow(Math.max(0,-Si(t*.0011,e*.0011,this.noiseSeed+907)-.18),2)*n.broad*1.15,u=this.planet.type==="desert"?(Math.sin(t*.017+Si(t*.002,e*.002,this.noiseSeed+51)*4)+Math.sin(e*.011))*3.8:0,d=s+a+l+c+h+u,p=this.planet.type==="crystal"?.24:this.planet.type==="rocky"?.16:this.planet.type==="desert"?.1:0,g=this.planet.type==="crystal"?16:22,v=Math.round(d/g)*g;return qt.lerp(d,v,p)}buildWeather(){this.weather=cv(this.planet,this.wind),this.scene.add(this.weather.root)}buildSettlement(){this.settlementSystem=Ug({settlement:this.planet.settlement,planet:this.planet,heightAt:(t,e)=>this.heightAt(t,e),waterLevel:this.waterProfile.enabled?this.waterProfile.level:-1/0}),this.settlementSystem&&(this.scene.add(this.settlementSystem.root),this.staticScannables.push(this.settlementSystem.root,...this.settlementSystem.inhabitants),this.staticObstacles.push(...this.settlementSystem.obstacles))}buildCreatures(){this.planet.species.forEach((t,e)=>{const n=yt(this.rng,2,t.rarity==="mythic"?2:4);for(let s=0;s<n;s+=1){const r=cg(t,s),a=e===0&&s===0;let o=a?Math.PI/2:this.rng()*Math.PI*2,l=a?24:T(this.rng,40+e*25,190+e*45),c=Math.cos(o)*l,h=Math.sin(o)*l;if(this.settlementSystem){const d=this.settlementSystem.exclusionZone;for(let p=0;p<8&&Math.hypot(c-d.x,h-d.z)<d.radius+8;p+=1)o=this.rng()*Math.PI*2,l=T(this.rng,45,230),c=Math.cos(o)*l,h=Math.sin(o)*l}const u=this.heightAt(c,h);this.waterProfile.enabled&&u<=this.waterProfile.level+1.5||(r.position.set(c,u,h),r.userData.baseY=u,this.scene.add(r),this.creatures.push(r),this.staticScannables.push(r))}})}findLandingPoint(){const t=ue(this.planet.seed,"landing-site-v2");for(let n=0;n<48;n+=1){const s=n<8?n/8*Math.PI*2:t()*Math.PI*2,r=n===0?0:T(t,24,190),a=Math.cos(s)*r,o=Math.sin(s)*r,l=this.heightAt(a,o);if(this.waterProfile.enabled&&l<=this.waterProfile.level+3)continue;if(Math.max(Math.abs(this.heightAt(a+3,o)-l),Math.abs(this.heightAt(a,o+3)-l))<5)return{x:a,y:l,z:o}}const e=this.heightAt(0,0);return{x:0,y:Math.max(e,this.waterProfile.level+3),z:0}}buildDrone(){const t=new oe,e=new Ce({color:2638419,metalness:.48,roughness:.52,emissive:132617,emissiveIntensity:.04}),n=new Ce({color:1054759,metalness:.88,roughness:.2}),s=new Ne({color:1602924}),r=new Ne({color:8519648,blending:Xe}),a=new st(new Xt(1.15,16,10),e);a.scale.set(1.25,.62,1.45),t.add(a);const o=new st(new Xt(.38,12,8),n);o.position.set(0,.08,1.32),o.scale.set(1.25,.75,.45),t.add(o);const l=new st(new Xt(.17,10,7),r);l.position.set(0,.1,1.58),t.add(l);const c=[];[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([v,m])=>{const f=new st(new be(.08,.12,2.25,6),n);f.rotation.z=Math.PI/2,f.rotation.y=Math.atan2(m,v),f.position.set(v*1.18,-.05,m*1.18),t.add(f);const M=new oe;M.position.set(v*2.05,0,m*2.05);const S=new st(new be(.34,.42,.42,10),e);S.rotation.x=Math.PI/2,M.add(S);const _=new st(new gn(.72,.055,5,30),s);_.rotation.x=Math.PI/2,M.add(_);const C=new st(new ii(1.15,.035,.09),s);C.position.y=.04,M.add(C),c.push(C),t.add(M)});const h=new st(new be(.025,.045,1.15,5),n);h.position.set(0,1.05,-.2),t.add(h);const u=new st(new Xt(.09,8,6),r);u.position.set(0,1.65,-.2),t.add(u),[-.72,.72].forEach(v=>{const m=new st(new ye(.18,.8,8),s);m.position.set(v,-.72,-.2),m.rotation.z=Math.PI,t.add(m)});const d=new ei(8519648,this.stellarIrradiance<.62?82:.45,42,1.18);d.position.set(0,-.8,2.8),t.add(d);const p=new xe;p.position.set(0,-3.5,34),t.add(p);const g=new zu(13172724,this.stellarIrradiance<.62?118:0,138,.5,.84,.92);return g.position.set(0,.12,1.72),g.target=p,g.castShadow=!1,t.add(g),t.userData.rotors=c,t.userData.lens=l,t.userData.flashlightFill=d,t.userData.flashlight=g,t.userData.flashlightEnabled=this.stellarIrradiance<.62,t}update(t){this.time+=t,Gl(this.wind,this.time),this.scene.fog.density=this.baseFogDensity*(.96+this.wind.gust*.12),this.input.consume("KeyF")&&(this.drone.userData.flashlightEnabled=!this.drone.userData.flashlightEnabled);const e=this.drone.userData.flashlightEnabled?qt.lerp(84,158,1-Math.min(1,this.stellarIrradiance)):0;this.drone.userData.flashlight.intensity=qt.damp(this.drone.userData.flashlight.intensity,e,8,t),this.drone.userData.flashlightFill.intensity=qt.damp(this.drone.userData.flashlightFill.intensity,this.drone.userData.flashlightEnabled?qt.lerp(66,104,1-Math.min(1,this.stellarIrradiance)):.45,8,t),this.yaw+=this.input.yawDelta,this.pitch=qt.clamp(this.pitch+this.input.pitchDelta,-.35,.4);const n=(this.input.down("ArrowLeft")?1:0)-(this.input.down("ArrowRight")?1:0);this.yaw+=n*t*1.25;const s=(this.input.down("KeyW","ArrowUp")?1:0)-(this.input.down("KeyS","ArrowDown")?1:0),r=(this.input.down("KeyD")?1:0)-(this.input.down("KeyA")?1:0),a=qt.clamp(s+this.input.moveY,-1,1),o=qt.clamp(r+this.input.moveX,-1,1),l=this.input.down("ShiftLeft","ShiftRight"),c=Math.hypot(a,o)*(l?55:24);this.speed=qt.damp(this.speed,c,6,t);const h=new E(Math.sin(this.yaw),0,Math.cos(this.yaw)),u=new E(-h.z,0,h.x),d=h.multiplyScalar(a).addScaledVector(u,o);d.lengthSq()&&d.normalize();const p=this.drone.position.clone();this.drone.position.addScaledVector(d,this.speed*t),this.surfaceChunks.update(this.drone.position,this.time,t)&&this.rebuildInteractionLists(),this.lastCollision=this.resolveObstacleCollisions(p);const v=this.heightAt(this.drone.position.x,this.drone.position.z);this.drone.position.y=qt.damp(this.drone.position.y,v+3.2+Math.sin(this.time*2.2)*.25,8,t),d.lengthSq()&&(this.drone.rotation.y=Math.atan2(d.x,d.z)),this.drone.userData.rotors.forEach((M,S)=>{M.rotation.y+=t*(l?28:16)*(S%2?-1:1)}),this.drone.userData.lens.scale.setScalar(1+Math.sin(this.time*3)*.08),this.sky.position.copy(this.drone.position),this.creatures.forEach(M=>Sg(M,this.time,t,this.drone.position)),Ng(this.settlementSystem,this.time),hv(this.weather,this.wind,this.time,this.drone.position),this.floraStats=this.surfaceChunks.stats;const m=new E(Math.sin(this.yaw),Math.sin(this.pitch),Math.cos(this.yaw)).normalize(),f=this.drone.position.clone().addScaledVector(m,-16).add(new E(0,7,0));this.camera.position.lerp(f,1-Math.exp(-t*5)),this.camera.lookAt(this.drone.position.clone().addScaledVector(m,26).add(new E(0,4.5,0))),this.camera.fov=qt.damp(this.camera.fov,l?64:58,4,t),this.camera.updateProjectionMatrix()}nearest(t=26){let e=null,n=t;const s=new E;return this.scannables.forEach(r=>{r.getWorldPosition(s);const a=s.distanceTo(this.drone.position);a<n&&(e={object:r,distance:a},n=a)}),e}rebuildInteractionLists(){this.scannables=[...this.staticScannables,...this.surfaceChunks.getScannables()],this.obstacles=[...this.staticObstacles,...this.surfaceChunks.getObstacles()]}nearestSettlement(t=44){if(!this.settlementSystem)return null;const e=new E;let n=null,s=t;for(const r of[this.settlementSystem.root,...this.settlementSystem.inhabitants]){r.getWorldPosition(e);const a=e.distanceTo(this.drone.position);a<s&&(n={object:r,distance:a,settlement:this.settlementSystem.settlement},s=a)}return n}resolveObstacleCollisions(t){let n=null;const s=new E;for(const r of this.obstacles){r.object.getWorldPosition(s);const a=this.drone.position.x-s.x,o=this.drone.position.z-s.z,l=2.15+r.radius,c=a*a+o*o;if(!(c>=l*l)){if(c<.001)this.drone.position.x=t.x,this.drone.position.z=t.z;else{const h=Math.sqrt(c);this.drone.position.x=s.x+a/h*(l+.05),this.drone.position.z=s.z+o/h*(l+.05)}this.speed*=.24,n=r}}for(const r of this.creatures){const a=this.drone.position.x-r.position.x,o=this.drone.position.z-r.position.z,l=2.15+(r.userData.collisionRadius||1.5),c=a*a+o*o;if(!(c>=l*l)){if(c<.001)this.drone.position.x=t.x,this.drone.position.z=t.z;else{const h=Math.sqrt(c);this.drone.position.x=r.position.x+a/h*(l+.05),this.drone.position.z=r.position.z+o/h*(l+.05)}this.speed*=.35,n=r}}return n}dispose(){var t;(t=this.surfaceChunks)==null||t.dispose(),sr(this.scene),this.creatures.length=0,this.staticScannables.length=0,this.staticObstacles.length=0,this.scannables.length=0,this.obstacles.length=0,this.settlementSystem=null}}class i_{constructor(){this.title=document.querySelector("#title-screen"),this.seedInput=document.querySelector("#seed-input"),this.hud=document.querySelector("#hud"),this.locationName=document.querySelector("#location-name"),this.locationSubtitle=document.querySelector("#location-subtitle"),this.nearby=document.querySelector("#nearby-prompt"),this.nearbyKind=document.querySelector("#nearby-kind"),this.nearbyName=document.querySelector("#nearby-name"),this.landKey=document.querySelector("#land-key"),this.landLabel=document.querySelector("#land-label"),this.speedValue=document.querySelector("#speed-value"),this.log=document.querySelector("#space-index"),this.help=document.querySelector("#help-panel"),this.scan=document.querySelector("#scan-card"),this.transition=document.querySelector("#transition"),this.debug=document.querySelector("#debug-panel"),this.radar=document.querySelector("#radar"),this.radarBlips=document.querySelector("#radar-blips"),this.speedMeter=document.querySelector("#speed-meter"),this.crosshair=document.querySelector("#crosshair"),this.footer=document.querySelector(".footer-hints"),this.mobileControls=document.querySelector("#mobile-controls"),this.mobileContextAction=document.querySelector("#mobile-context-action"),this.alienSubtitle=document.querySelector("#alien-subtitle"),this.currentTab="planets",this.selectedIndexId=null,this.scanTimer=null,this.store=null,document.querySelector("#random-seed").addEventListener("click",()=>{const t=["VELVET","LUMINOUS","QUIET","AMBER","PRISM","ORCHID","HALO","TIDAL"],e=["GARDEN","VOYAGE","NEBULA","BLOOM","HORIZON","ARCHIVE","DREAM","LATTICE"];this.seedInput.value=`${t[Math.floor(Math.random()*t.length)]}-${e[Math.floor(Math.random()*e.length)]}-${Math.floor(Math.random()*999)}`}),document.querySelector("#start-button").addEventListener("click",()=>{var t;(t=this.onStart)==null||t.call(this,this.seedInput.value.trim()||"LUMINOUS-GARDEN")}),document.querySelector("#log-button").addEventListener("click",()=>this.toggleLog()),document.querySelector("#help-button").addEventListener("click",()=>this.toggleHelp()),document.querySelector("#mute-button").addEventListener("click",()=>{var t;return(t=this.onMute)==null?void 0:t.call(this)}),document.querySelector("#fullscreen-button").addEventListener("click",()=>this.toggleFullscreen()),document.querySelector("#mobile-log-button").addEventListener("click",()=>this.toggleLog()),document.querySelector("#mobile-help-button").addEventListener("click",()=>this.toggleHelp()),document.querySelector("#mobile-mute-button").addEventListener("click",()=>{var t;return(t=this.onMute)==null?void 0:t.call(this)}),document.querySelector("#mobile-fullscreen-button").addEventListener("click",()=>this.toggleFullscreen()),document.addEventListener("fullscreenchange",()=>{var t;this.updateFullscreenButtons(),(t=this.onFullscreenChange)==null||t.call(this)}),document.addEventListener("webkitfullscreenchange",()=>{var t;this.updateFullscreenButtons(),(t=this.onFullscreenChange)==null||t.call(this)}),document.querySelector("#clear-save").addEventListener("click",()=>{var t;window.confirm("Clear every scanned record for this universe seed?")&&((t=this.onClear)==null||t.call(this))}),document.querySelectorAll("[data-close]").forEach(t=>{t.addEventListener("click",()=>{t.dataset.close==="log"&&this.log.classList.add("hidden"),t.dataset.close==="help"&&this.help.classList.add("hidden")})}),document.querySelectorAll("[data-tab]").forEach(t=>{t.addEventListener("click",()=>{document.querySelectorAll("[data-tab]").forEach(e=>e.classList.remove("active")),t.classList.add("active"),this.currentTab=t.dataset.tab,this.selectedIndexId=null,this.renderIndex()})})}start(t,e){this.store=e,this.title.classList.remove("visible"),window.setTimeout(()=>this.title.classList.add("hidden"),850),this.hud.classList.remove("hidden"),this.toast(`Expedition ${t} initialized`),this.updateIndexCounts()}setMode(t,e=null){const n=t==="surface";this.mobileControls.classList.toggle("surface",n),this.mobileContextAction.dataset.inputCode=n?"KeyR":"KeyL",this.mobileContextAction.querySelector("span").textContent=n?"RETURN":"LAND",this.mobileContextAction.querySelector("i").textContent=n?"↥":"↧",this.radar.classList.toggle("hidden",n),this.speedMeter.classList.toggle("hidden",n),this.crosshair.classList.toggle("hidden",n),n?(this.locationName.textContent=e.name,this.locationSubtitle.textContent=`${e.typeLabel} · surface field site`,this.footer.innerHTML="<span><kbd>WASD</kbd> HOVER</span><span><kbd>F</kbd> LIGHT</span><span><kbd>E</kbd> SCAN</span><span><kbd>R</kbd> RETURN</span>"):this.footer.innerHTML="<span><kbd>WASD</kbd> MOVE</span><span><kbd>SHIFT</kbd> BOOST</span><span><kbd>H</kbd> HELP</span>",this.renderHelp(t)}setLocation(t,e){this.locationName.textContent=t,this.locationSubtitle.textContent=e}setSpeed(t){this.speedValue.textContent=Math.round(Math.abs(t))}setNearby(t){if(!t){this.nearby.classList.add("hidden");return}this.nearby.classList.remove("hidden"),this.nearbyKind.textContent=t.kind,this.nearbyName.textContent=t.name,this.landKey.classList.toggle("hidden",!t.land),this.landLabel.classList.toggle("hidden",!t.land)}setRadar(t,e){this.radarBlips.replaceChildren(),t.slice(0,12).forEach(n=>{var h,u;const s=n.worldPosition,r=s.x-e.x,a=s.z-e.z,o=48/9e3,l=document.createElement("i");l.className="radar-blip",l.style.left=`${61+Math.max(-50,Math.min(50,r*o))}px`,l.style.top=`${61+Math.max(-50,Math.min(50,a*o))}px`;const c=((h=n.planet)==null?void 0:h.atmosphere)||((u=n.star)==null?void 0:u.color)||"#ffffff";l.style.background=c,l.style.boxShadow=`0 0 7px ${c}`,this.radarBlips.append(l)})}toggleLog(){this.help.classList.add("hidden"),this.log.classList.toggle("hidden"),this.log.classList.contains("hidden")||this.renderIndex()}toggleHelp(){this.log.classList.add("hidden"),this.help.classList.toggle("hidden")}closePanels(){this.log.classList.add("hidden"),this.help.classList.add("hidden")}isPanelOpen(){return!this.log.classList.contains("hidden")||!this.help.classList.contains("hidden")}renderHelp(t="space"){document.querySelector("#help-title").textContent=t==="surface"?"Surface fieldwork":"Piloting";const e=t==="surface"?[["WASD","Hover across terrain"],["Mouse drag / arrows","Look around"],["Shift","Quick glide"],["F","Toggle drone flashlight"],["E","Scan nearby life or flora"],["R","Return to ship"],["J / Tab","Space Index"],["M","Mute music"]]:[["W / S","Forward and reverse thrust"],["A / D","Turn ship"],["Mouse drag","Free look and steer"],["Space / Ctrl","Rise and descend"],["Shift","Starlight boost"],["E","Scan nearby object"],["L","Land when close"],["J / Tab","Space Index"],["`","Debug telemetry"],["M","Mute music"]];e.push(["Touch","Left joystick moves; drag the right side to look"]),document.querySelector("#help-content").innerHTML=e.map(([n,s])=>`<div class="control-row"><b>${n}</b><span>${s}</span></div>`).join("")}showAlienSubtitle(t,e){document.querySelector("#alien-speaker").textContent=`${t.language} · TRANSLATION PENDING`,document.querySelector("#alien-speech").textContent=e,this.alienSubtitle.classList.remove("hidden")}hideAlienSubtitle(){this.alienSubtitle.classList.add("hidden")}showScan({title:t,body:e,tags:n=[]}){window.clearTimeout(this.scanTimer),document.querySelector("#scan-title").textContent=t,document.querySelector("#scan-body").textContent=e,document.querySelector("#scan-tags").innerHTML=n.map(s=>`<span>${s}</span>`).join(""),this.scan.classList.remove("hidden"),this.scanTimer=window.setTimeout(()=>this.scan.classList.add("hidden"),6500)}async showTransition(t,e){document.querySelector("#transition-text").textContent=t,this.transition.classList.remove("hidden"),requestAnimationFrame(()=>this.transition.classList.add("visible")),await this.wait(800),e(),await this.wait(650),this.transition.classList.remove("visible"),await this.wait(800),this.transition.classList.add("hidden")}renderIndex(){if(!this.store)return;const{planets:t,species:e,settlements:n}=this.store.data;document.querySelector("#planet-total").textContent=Object.keys(t).length,document.querySelector("#species-total").textContent=Object.keys(e).length,document.querySelector("#settlement-total").textContent=Object.keys(n).length;const s=this.currentTab==="planets"?t:this.currentTab==="species"?e:n,r=Object.values(s).reverse(),a=document.querySelector("#index-entries");if(!r.length){const o=this.currentTab==="planets"?"worlds":this.currentTab==="species"?"lifeforms":"settlements";a.innerHTML=`<div class="empty-log">No ${o} indexed yet.<br />Scan discoveries to preserve them here.</div>`,this.renderIndexDetail(null);return}(!this.selectedIndexId||!r.some(o=>o.id===this.selectedIndexId))&&(this.selectedIndexId=r[0].id),a.innerHTML=r.map(o=>{var c;const l=this.currentTab==="planets"?`${o.type} · ${((c=o.characteristics)==null?void 0:c.starSystem)||"system unresolved"} · ${o.species.length} biosignature${o.species.length===1?"":"s"}`:this.currentTab==="species"?`${o.rarity} · ${o.bodyType} · ${o.planet}`:`${o.rarity} · ${o.language} · ${o.planet}`;return`<button class="index-card ${o.id===this.selectedIndexId?"active":""}" data-index-id="${o.id}">
        <img src="${o.image}" alt="" />
        <span><strong>${o.name}</strong><small>${l}</small></span>
      </button>`}).join(""),a.querySelectorAll("[data-index-id]").forEach(o=>{o.addEventListener("click",()=>{this.selectedIndexId=o.dataset.indexId,this.renderIndex()})}),this.renderIndexDetail(r.find(o=>o.id===this.selectedIndexId))}renderIndexDetail(t){var s;const e=document.querySelector("#index-detail");if(!t){e.innerHTML='<div class="empty-index-detail"><span>◎</span><p>Select a scanned record to inspect its complete survey data.</p></div>';return}const n=Object.entries(t.characteristics||{});e.innerHTML=`
      <div class="index-hero">
        <img src="${t.image}" alt="Procedural survey portrait of ${t.name}" />
        <div class="index-hero-shade"></div>
        <div class="index-title">
          <span>${this.currentTab==="planets"?t.typeLabel||t.type:this.currentTab==="species"?`${t.rarity} lifeform`:`${t.rarity} humanoid settlement`}</span>
          <h3>${t.name}</h3>
          ${this.currentTab!=="planets"?`<small>FIRST RECORDED ON ${t.planet}</small>`:""}
        </div>
      </div>
      <div class="index-record">
        <p class="index-description">${t.description}</p>
        <div class="characteristic-grid">
          ${n.map(([r,a])=>`
            <div><span>${s_(r)}</span><strong>${a}</strong></div>
          `).join("")}
        </div>
        ${(s=t.species)!=null&&s.length?`
          <div class="associated-species">
            <span>REGISTERED BIOSIGNATURES</span>
            <p>${t.species.join(" · ")}</p>
          </div>
        `:""}
        ${t.phrase?`
          <div class="associated-species">
            <span>RECORDED LANGUAGE SAMPLE · ${t.language}</span>
            <p>“${t.phrase}”<br />${t.translation}</p>
          </div>
        `:""}
      </div>
    `}updateIndexCounts(){if(!this.store)return;const t=this.store.counts();document.querySelector("#planet-total").textContent=t.planets,document.querySelector("#species-total").textContent=t.species,document.querySelector("#settlement-total").textContent=t.settlements}toggleDebug(){this.debug.classList.toggle("hidden")}async toggleFullscreen(){const t=document.documentElement,e=document.fullscreenElement||document.webkitFullscreenElement;try{if(e){const n=document.exitFullscreen||document.webkitExitFullscreen;n&&await n.call(document)}else{const n=t.requestFullscreen||t.webkitRequestFullscreen;if(!n){this.toast("Fullscreen is not supported by this browser");return}await n.call(t,{navigationUI:"hide"})}}catch{this.toast("Fullscreen could not be opened")}}updateFullscreenButtons(){const t=!!(document.fullscreenElement||document.webkitFullscreenElement);for(const e of["#fullscreen-button","#mobile-fullscreen-button"]){const n=document.querySelector(e);n&&(n.textContent=t?"×":"⛶",n.setAttribute("aria-label",t?"Exit fullscreen":"Enter fullscreen"))}}updateDebug({chunk:t,activeChunks:e,chunkLimit:n=27,loadedChunks:s=e,queuedChunks:r=0,lastGenerationMs:a=0,fps:o,seed:l,mode:c}){const h=t.y===null||t.y===void 0?`${t.x}, ${t.z}`:`${t.x}, ${t.y}, ${t.z}`;this.debug.innerHTML=`MODE ${c.toUpperCase()}<br>CHUNK ${h}<br>ACTIVE ${e} / ${n}<br>LOADED ${s} · QUEUED ${r}<br>LAST GEN ${a.toFixed(1)} ms<br>FPS ${o}<br>SEED ${l}`}setMuted(t){document.querySelector("#mute-button").textContent=t?"×":"♫",document.querySelector("#mobile-mute-button").textContent=t?"×":"♫",this.toast(t?"Sound garden muted":"Sound garden awakened")}toast(t){const e=document.createElement("div");e.className="toast",e.textContent=t,document.querySelector("#toast-container").append(e),window.setTimeout(()=>e.remove(),3200)}wait(t){return new Promise(e=>window.setTimeout(e,t))}}function s_(i){return i.replace(/([A-Z])/g," $1").replace(/^./,t=>t.toUpperCase())}class r_{constructor(){this.canvas=document.querySelector("#game-canvas"),this.renderer=new T0({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.6)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=qa,this.renderer.toneMappingExposure=1.12,this.renderer.outputColorSpace=je,this.camera=new We(58,window.innerWidth/window.innerHeight,.1,9e4),this.scene=this.createSpaceScene(),this.input=new F0(this.canvas),this.audio=new O0,this.ui=new i_,this.clock=new Cc,this.started=!1,this.transitioning=!1,this.mode="space",this.surface=null,this.frameTimes=[],this.lastBoostSound=0,this.lastRadarUpdate=-1,this.lastDebugUpdate=-1,this.lastCollisionNotice=-10,this.activeSettlementSpeechId=null,this.seed="",this.composer=new I0(this.renderer),this.renderPass=new L0(this.scene,this.camera),this.composer.addPass(this.renderPass),this.bloom=new Ui(new ft(window.innerWidth,window.innerHeight),.85,.7,.72),this.composer.addPass(this.bloom),this.composer.addPass(new N0),this.ui.onStart=n=>this.start(n),this.ui.onMute=()=>this.ui.setMuted(this.audio.toggleMute()),this.ui.onFullscreenChange=()=>window.setTimeout(()=>this.resize(),60),this.ui.onClear=()=>{this.store.clear(),this.ui.renderIndex(),this.ui.updateIndexCounts(),this.ui.toast("Space Index cleared")},window.addEventListener("resize",()=>this.resize()),this.animate();const t=new URLSearchParams(window.location.search).get("smoke"),e=new URLSearchParams(window.location.search).get("biome");t&&window.setTimeout(async()=>{if(await this.start("AUTOMATED-SMOKE-TEST",!0),t==="space-settled")for(let n=0;n<240;n+=1)this.universe.update(this.ship.position,n/60,1/60);if(t==="space-star"){const n=this.universe.stars.find(s=>s.userData.star.id==="star:0:0:0");if(n){const s=new E;n.getWorldPosition(s),this.ship.position.copy(s).add(new E(0,30,n.userData.star.radius+920)),this.flight.yaw=Math.PI,this.flight.speed=0,this.camera.position.copy(this.ship.position).add(new E(0,24,72)),this.camera.lookAt(s);for(let r=0;r<240;r+=1)this.universe.update(this.ship.position,r/60,1/60)}}if(t==="surface"||t==="surface-grass"||t==="surface-water"||t==="surface-dark"||t==="surface-rogue"||t==="surface-settlement"){const n=this.universe.planets.find(s=>s.userData.planet.isHome);if(n){const s=t==="surface-grass"?"jungle":t==="surface-water"?"ocean":t==="surface-dark"?"ice":t==="surface-rogue"?"rogue":e;if(s&&Wa[s]){const r=Wa[s];Object.assign(n.userData.planet,{type:s,typeLabel:r.label,colors:r.colors,atmosphere:r.atmosphere,waterCoverage:s==="ocean"?88:s==="jungle"?46:s==="toxic"?34:n.userData.planet.waterCoverage,temperature:t==="surface-dark"?-82:t==="surface-rogue"?-128:n.userData.planet.temperature,isRogue:t==="surface-rogue",star:t==="surface-rogue"?null:n.userData.planet.star,starSystem:t==="surface-rogue"?null:n.userData.planet.starSystem,stellarIrradiance:t==="surface-rogue"?.018:t==="surface-dark"?.22:n.userData.planet.stellarIrradiance})}if(t==="surface-settlement"&&(n.userData.planet.settlement=Va(n.userData.planet,!0)),await this.land(n.userData.planet),t==="surface-grass"||t==="surface-water"||t==="surface-dark"||t==="surface-rogue")for(let r=0;r<180;r+=1)this.surface.update(1/60);if(t==="surface-settlement"&&this.surface.settlementSystem){const r=this.surface.settlementSystem.root.position;this.surface.drone.position.set(r.x,this.surface.heightAt(r.x,r.z)+3.2,r.z+24)}}}else if(t==="index"||t==="index-species"||t==="index-settlement"){const n=this.universe.planets.find(s=>s.userData.planet.isHome);if(n){if(this.store.discoverPlanet(n.userData.planet),n.userData.planet.species.forEach(s=>this.store.discoverSpecies(s,n.userData.planet)),t==="index-settlement"){const s=Va(n.userData.planet,!0);this.store.discoverSettlement(s,n.userData.planet)}this.ui.updateIndexCounts(),this.ui.toggleLog(),t==="index-species"&&document.querySelector('[data-tab="species"]').click(),t==="index-settlement"&&document.querySelector('[data-tab="settlements"]').click()}}},40)}createSpaceScene(){const t=new wc;t.background=new Z(131851),t.fog=new ar(197645,11e-6),t.add(new Ac(8886741,592148,1.45));const e=new Ha(16771023,2.8);e.position.set(-600,800,400),t.add(e);const n=new ei(7032319,6,2400,1.3);return n.position.set(900,120,-900),t.add(n),t}async start(t,e=!1){this.started||(this.started=!0,this.seed=t,e||await this.audio.start(),this.store=new K0(t),this.universe=new tv(this.scene,t),this.ship=nv(),this.ship.position.set(0,20,0),this.scene.add(this.ship),this.flight=new iv(this.ship,this.camera,this.input),this.camera.position.set(0,34,42),this.universe.update(this.ship.position,0,0),this.ui.start(t,this.store),this.ui.setMode("space"),this.audio.setMood("space"))}update(t,e){this.handleGlobalInput(),!(!this.started||this.transitioning||this.ui.isPanelOpen())&&(this.mode==="space"?(this.flight.update(t,(n,s)=>this.universe.resolveCollision(n,s,5)),this.universe.update(this.ship.position,e,t),this.flight.lastCollision&&e-this.lastCollisionNotice>1.4&&(this.lastCollisionNotice=e,this.ui.toast(`Proximity shield: ${this.flight.lastCollision.label}`)),this.updateSpaceUI(e),this.flight.boosting&&e-this.lastBoostSound>1.25&&(this.audio.sound("boost"),this.lastBoostSound=e),this.input.consume("KeyE")&&this.scanSpace(),this.input.consume("KeyL")&&this.tryLand()):(this.surface.update(t),this.surface.lastCollision&&e-this.lastCollisionNotice>1.4&&(this.lastCollisionNotice=e,this.ui.toast("Drone proximity field engaged")),this.updateSurfaceUI(),this.input.consume("KeyE")&&this.scanSurface(),this.input.consume("KeyR")&&this.returnToSpace()))}handleGlobalInput(){this.started&&((this.input.consume("KeyJ")||this.input.consume("Tab"))&&this.ui.toggleLog(),this.input.consume("KeyH")&&this.ui.toggleHelp(),this.input.consume("KeyM")&&this.ui.setMuted(this.audio.toggleMute()),this.input.consume("Backquote")&&this.ui.toggleDebug(),this.input.consume("Escape")&&this.ui.closePanels())}updateSpaceUI(t){const e=this.universe.nearest(this.ship.position,360);if(e){const s=e.object.userData.planet,r=e.object.userData.star,a=e.object.userData.anomaly;this.ui.setNearby({kind:s?s.typeLabel.toUpperCase():r?r.typeLabel.toUpperCase():"RARE ANOMALY",name:s?s.name:r?r.name:a.name,land:!!(s&&e.distance<105)})}else this.ui.setNearby(null);const n=this.universe.currentChunk;this.ui.setLocation(`The ${this.regionName(n.x,n.y,n.z)} Expanse`,`sector ${n.x}, ${n.y}, ${n.z} · three-dimensional drift`),this.ui.setSpeed(this.flight.speed),t-this.lastRadarUpdate>.16&&(this.lastRadarUpdate=t,this.ui.setRadar(this.universe.scannables.map(s=>{const r=new E;return s.getWorldPosition(r),{worldPosition:r,planet:s.userData.planet,star:s.userData.star}}),this.ship.position))}updateSurfaceUI(){const t=this.surface.nearest(),e=this.surface.nearestSettlement();if(e?this.activeSettlementSpeechId!==e.settlement.id&&(this.activeSettlementSpeechId=e.settlement.id,this.ui.showAlienSubtitle(e.settlement,e.settlement.phrases[0])):this.activeSettlementSpeechId&&(this.activeSettlementSpeechId=null,this.ui.hideAlienSubtitle()),!t){this.ui.setNearby(null);return}const n=t.object.userData.species,s=t.object.userData.flora,r=t.object.userData.settlement;this.ui.setNearby({kind:r?`${r.rarity.toUpperCase()} HUMANOID SIGNAL`:n?`${n.rarity.toUpperCase()} LIFEFORM`:"LOCAL FLORA",name:(r==null?void 0:r.name)||(n==null?void 0:n.name)||(s==null?void 0:s.name),land:!1})}scanSpace(){const t=this.universe.nearest(this.ship.position,320);if(!t){this.ui.toast("No coherent signal within scanner range");return}const e=t.object.userData.planet,n=t.object.userData.star,s=t.object.userData.anomaly;if(this.audio.sound("scan"),e){const r=this.store.discoverPlanet(e);this.ui.showScan({title:e.name,body:e.scan,tags:[e.typeLabel,e.starSystem?`${e.starSystem} system`:"unbound",`${e.temperature}°C`,e.composition]}),r&&(this.audio.sound("discovery"),this.ui.toast("New world preserved in the Space Index")),this.ui.updateIndexCounts()}else n?this.ui.showScan({title:n.name,body:n.scan,tags:[n.typeLabel,`class ${n.spectralClass}`,`${n.luminosity.toFixed(2)} luminosity`]}):this.ui.showScan({title:s.name,body:s.scan,tags:["rare anomaly","unresolved","nonlocal"]})}tryLand(){const t=this.universe.nearest(this.ship.position,110,!0);if(!t){this.ui.toast("Move closer to a planetary atmosphere");return}const e=t.object.userData.planet;if(e.type==="gas"){this.ui.toast("No stable surface found. Orbital scan only.");return}this.land(e)}async land(t){if(this.transitioning)return;this.transitioning=!0;const e=this.surfaceCelestialContext(t);this.audio.sound("land"),await this.ui.showTransition(`Descending to ${t.name}`,()=>{this.surface=new n_(t,this.camera,this.input,e),this.mode="surface",this.ship.visible=!1,this.renderPass.scene=this.surface.scene,this.renderer.toneMappingExposure=qt.clamp(.42+(t.stellarIrradiance??1)*.24,t.isRogue?.4:.46,.84),this.bloom.strength=.38,this.ui.setMode("surface",t),this.ui.setNearby(null),this.audio.setMood(t.type)}),this.transitioning=!1}surfaceCelestialContext(t){const e=this.universe.planets.find(o=>o.userData.planet.id===t.id);if(!e)return{nearby:[]};const n=new E;e.getWorldPosition(n);const s=this.universe.planets.filter(o=>o!==e).map(o=>{const l=o.userData.planet,c=new E;o.getWorldPosition(c);const h=c.clone().sub(n),u=Math.max(1,h.length());return h.normalize(),h.y=Math.abs(h.y)*.55+.2,{distance:u,direction:h,size:qt.clamp(l.radius/u*720,17,62),colors:l.colors,atmosphere:l.atmosphere,rings:l.rings}}).sort((o,l)=>o.distance-l.distance).slice(0,3),r=this.universe.stars.find(o=>{var l;return o.userData.star.id===((l=t.star)==null?void 0:l.id)});let a=null;if(r){const o=new E;r.getWorldPosition(o);const l=o.sub(n),c=Math.max(1,l.length()),h=r.userData.star;a={kind:"star",distance:c,direction:l.normalize(),size:qt.clamp(h.radius/c*720,42,108),colors:h.colors,atmosphere:h.color,star:h}}return{nearby:s,star:a}}scanSurface(){const t=this.surface.nearest(27);if(!t){this.ui.toast("Move closer to a lifeform or unusual flora");return}const e=t.object.userData.species,n=t.object.userData.flora,s=t.object.userData.settlement;if(this.audio.sound("scan"),s){const r=this.store.discoverSettlement(s,this.surface.planet);this.ui.showAlienSubtitle(s,s.phrases[1]||s.phrases[0]),this.ui.showScan({title:s.name,body:`${s.description} “${s.phrases[1]||s.phrases[0]}” ${s.translation}`,tags:[s.rarity,s.language,`${s.inhabitants} inhabitants`]}),r&&(this.audio.sound("discovery"),this.ui.toast("Humanoid settlement preserved in the Space Index")),this.ui.updateIndexCounts()}else if(e){const r=this.store.discoverSpecies(e,this.surface.planet);this.ui.showScan({title:e.name,body:e.description,tags:[e.rarity,e.bodyType,e.habitat]}),r&&(this.audio.sound("discovery"),this.ui.toast("New lifeform preserved in the Space Index")),this.ui.updateIndexCounts()}else this.ui.showScan({title:n.name,body:n.description,tags:n.tags||[n.archetype||"flora",n.rarity||this.surface.planet.type,"local specimen"]})}async returnToSpace(){this.transitioning||(this.transitioning=!0,this.audio.sound("return"),await this.ui.showTransition("Returning to orbital silence",()=>{this.surface.dispose(),this.surface=null,this.activeSettlementSpeechId=null,this.ui.hideAlienSubtitle(),this.mode="space",this.ship.visible=!0,this.renderPass.scene=this.scene,this.renderer.toneMappingExposure=1.12,this.bloom.strength=.85,this.camera.position.copy(this.ship.position).add(new E(0,20,40)),this.ui.setMode("space"),this.audio.setMood("space")}),this.transitioning=!1)}regionName(t,e,n){const s=["Luminous","Velvet","Quiet","Orchid","Prismatic","Tidal","Amber","Singing","Hollow","Celadon"],r=Math.abs((t*17+e*23+n*31+this.seed.length*7)%s.length);return s[r]}resize(){const t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.composer.setSize(t,e)}animate(){requestAnimationFrame(()=>this.animate());const t=Math.min(this.clock.getDelta(),.05),e=this.clock.elapsedTime;this.update(t,e);const n=performance.now();for(this.frameTimes.push(n);this.frameTimes.length&&this.frameTimes[0]<n-1e3;)this.frameTimes.shift();if(this.started&&e-this.lastDebugUpdate>.25){this.lastDebugUpdate=e;const s=this.mode==="surface"&&this.surface,r=s?this.surface.surfaceChunks.stats:this.universe.stats;this.ui.updateDebug({chunk:s?{...this.surface.surfaceChunks.currentChunk,y:null}:this.universe.currentChunk,activeChunks:r.activeChunks,chunkLimit:s?this.surface.activeChunkLimit:27,loadedChunks:r.loadedChunks,queuedChunks:r.queuedChunks,lastGenerationMs:r.lastGenerationMs,fps:this.frameTimes.length,seed:this.seed,mode:this.mode})}this.composer.render(),this.input.endFrame()}}new r_;
