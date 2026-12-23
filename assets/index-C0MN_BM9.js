(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mc="170",qf=0,cu=1,$f=2,nd=1,Yf=2,Hn=3,fi=0,Ye=1,_n=2,Gn=0,Es=1,Fe=2,uu=3,hu=4,Kf=5,Ci=100,jf=101,Zf=102,Jf=103,Qf=104,tp=200,ep=201,np=202,ip=203,dl=204,fl=205,sp=206,rp=207,ap=208,op=209,lp=210,cp=211,up=212,hp=213,dp=214,pl=0,ml=1,gl=2,Cs=3,vl=4,_l=5,xl=6,Ml=7,id=0,fp=1,pp=2,Wn=0,sd=1,rd=2,ad=3,od=4,mp=5,ld=6,cd=7,ud=300,Rs=301,Ps=302,yl=303,Sl=304,uo=306,El=1e3,Li=1001,bl=1002,Ke=1003,gp=1004,Jr=1005,An=1006,Ao=1007,ci=1008,Yn=1009,hd=1010,dd=1011,Pr=1012,gc=1013,Ui=1014,Mn=1015,Xn=1016,vc=1017,_c=1018,Ls=1020,fd=35902,pd=1021,md=1022,hn=1023,gd=1024,vd=1025,bs=1026,Ds=1027,xc=1028,Mc=1029,_d=1030,yc=1031,Sc=1033,Na=33776,Oa=33777,ka=33778,Ba=33779,wl=35840,Tl=35841,Al=35842,Cl=35843,Rl=36196,Pl=37492,Ll=37496,Dl=37808,Ul=37809,Il=37810,Fl=37811,Nl=37812,Ol=37813,kl=37814,Bl=37815,zl=37816,Hl=37817,Vl=37818,Gl=37819,Wl=37820,Xl=37821,za=36492,ql=36494,$l=36495,xd=36283,Yl=36284,Kl=36285,jl=36286,vp=3200,_p=3201,xp=0,Mp=1,li="",en="srgb",qs="srgb-linear",ho="linear",ee="srgb",Gi=7680,du=519,yp=512,Sp=513,Ep=514,Md=515,bp=516,wp=517,Tp=518,Ap=519,Zl=35044,fu=35048,pu="300 es",Vn=2e3,Ya=2001;class $s{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let mu=1234567;const yr=Math.PI/180,Lr=180/Math.PI;function qn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function Ge(i,t,e){return Math.max(t,Math.min(e,i))}function Ec(i,t){return(i%t+t)%t}function Cp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Rp(i,t,e){return i!==t?(e-i)/(t-i):0}function Sr(i,t,e){return(1-e)*i+e*t}function Pp(i,t,e,n){return Sr(i,t,1-Math.exp(-e*n))}function Lp(i,t=1){return t-Math.abs(Ec(i,t*2)-t)}function Dp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Up(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ip(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Fp(i,t){return i+Math.random()*(t-i)}function Np(i){return i*(.5-Math.random())}function Op(i){i!==void 0&&(mu=i);let t=mu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kp(i){return i*yr}function Bp(i){return i*Lr}function zp(i){return(i&i-1)===0&&i!==0}function Hp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gp(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),d=r((t-n)/2),f=a((t-n)/2),m=r((n-t)/2),v=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*d,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*v,l*m,o*c);break;case"YXY":i.set(l*m,o*u,l*v,o*c);break;case"ZYZ":i.set(l*v,l*m,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const be={DEG2RAD:yr,RAD2DEG:Lr,generateUUID:qn,clamp:Ge,euclideanModulo:Ec,mapLinear:Cp,inverseLerp:Rp,lerp:Sr,damp:Pp,pingpong:Lp,smoothstep:Dp,smootherstep:Up,randInt:Ip,randFloat:Fp,randFloatSpread:Np,seededRandom:Op,degToRad:kp,radToDeg:Bp,isPowerOfTwo:zp,ceilPowerOfTwo:Hp,floorPowerOfTwo:Vp,setQuaternionFromProperEuler:Gp,normalize:ne,denormalize:xn};class Ct{constructor(t=0,e=0){Ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zt{constructor(t,e,n,s,r,a,o,l,c){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],m=n[5],v=n[8],g=s[0],p=s[3],h=s[6],b=s[1],M=s[4],y=s[7],D=s[2],R=s[5],w=s[8];return r[0]=a*g+o*b+l*D,r[3]=a*p+o*M+l*R,r[6]=a*h+o*y+l*w,r[1]=c*g+u*b+d*D,r[4]=c*p+u*M+d*R,r[7]=c*h+u*y+d*w,r[2]=f*g+m*b+v*D,r[5]=f*p+m*M+v*R,r[8]=f*h+m*y+v*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,f=o*l-u*r,m=c*r-a*l,v=e*d+n*f+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=d*g,t[1]=(s*c-u*n)*g,t[2]=(o*n-s*a)*g,t[3]=f*g,t[4]=(u*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=m*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Co.makeScale(t,e)),this}rotate(t){return this.premultiply(Co.makeRotation(-t)),this}translate(t,e){return this.premultiply(Co.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Co=new zt;function yd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ka(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wp(){const i=Ka("canvas");return i.style.display="block",i}const gu={};function _r(i){i in gu||(gu[i]=!0,console.warn(i))}function Xp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function qp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $p(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const jt={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ee&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ee&&(i.r=ws(i.r),i.g=ws(i.g),i.b=ws(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===li?ho:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const vu=[.64,.33,.3,.6,.15,.06],_u=[.2126,.7152,.0722],xu=[.3127,.329],Mu=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[qs]:{primaries:vu,whitePoint:xu,transfer:ho,toXYZ:Mu,fromXYZ:yu,luminanceCoefficients:_u,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:vu,whitePoint:xu,transfer:ee,toXYZ:Mu,fromXYZ:yu,luminanceCoefficients:_u,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});let Wi;class Yp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Wi===void 0&&(Wi=Ka("canvas")),Wi.width=t.width,Wi.height=t.height;const n=Wi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Wi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ka("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$n(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Kp=0;class Sd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=qn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ro(s[a].image)):r.push(Ro(s[a]))}else r=Ro(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let jp=0;class Ne extends $s{constructor(t=Ne.DEFAULT_IMAGE,e=Ne.DEFAULT_MAPPING,n=Li,s=Li,r=An,a=ci,o=hn,l=Yn,c=Ne.DEFAULT_ANISOTROPY,u=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=qn(),this.name="",this.source=new Sd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ud)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case El:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case El:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=ud;Ne.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,n=0,s=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],d=l[8],f=l[1],m=l[5],v=l[9],g=l[2],p=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-g)<.01&&Math.abs(v-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+g)<.1&&Math.abs(v+p)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,y=(m+1)/2,D=(h+1)/2,R=(u+f)/4,w=(d+g)/4,P=(v+p)/4;return M>y&&M>D?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=R/n,r=w/n):y>D?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=R/s,r=P/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=w/r,s=P/r),this.set(n,s,r,e),this}let b=Math.sqrt((p-v)*(p-v)+(d-g)*(d-g)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(p-v)/b,this.y=(d-g)/b,this.z=(f-u)/b,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zp extends $s{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ne(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Sd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sn extends Zp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ed extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jp extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3];const f=r[a+0],m=r[a+1],v=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=v,t[e+3]=g;return}if(d!==g||l!==f||c!==m||u!==v){let p=1-o;const h=l*f+c*m+u*v+d*g,b=h>=0?1:-1,M=1-h*h;if(M>Number.EPSILON){const D=Math.sqrt(M),R=Math.atan2(D,h*b);p=Math.sin(p*R)/D,o=Math.sin(o*R)/D}const y=o*b;if(l=l*p+f*y,c=c*p+m*y,u=u*p+v*y,d=d*p+g*y,p===1-o){const D=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=D,c*=D,u*=D,d*=D}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],f=r[a+1],m=r[a+2],v=r[a+3];return t[e]=o*v+u*d+l*m-c*f,t[e+1]=l*v+u*f+c*d-o*m,t[e+2]=c*v+u*m+o*f-l*d,t[e+3]=u*v-o*d-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),f=l(n/2),m=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*u*d+c*m*v,this._y=c*m*d-f*u*v,this._z=c*u*v+f*m*d,this._w=c*u*d-f*m*v;break;case"YXZ":this._x=f*u*d+c*m*v,this._y=c*m*d-f*u*v,this._z=c*u*v-f*m*d,this._w=c*u*d+f*m*v;break;case"ZXY":this._x=f*u*d-c*m*v,this._y=c*m*d+f*u*v,this._z=c*u*v+f*m*d,this._w=c*u*d-f*m*v;break;case"ZYX":this._x=f*u*d-c*m*v,this._y=c*m*d+f*u*v,this._z=c*u*v-f*m*d,this._w=c*u*d+f*m*v;break;case"YZX":this._x=f*u*d+c*m*v,this._y=c*m*d+f*u*v,this._z=c*u*v-f*m*d,this._w=c*u*d-f*m*v;break;case"XZY":this._x=f*u*d-c*m*v,this._y=c*m*d-f*u*v,this._z=c*u*v+f*m*d,this._w=c*u*d+f*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],f=n+o+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){const m=2*Math.sqrt(1+n-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){const m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,n=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Su.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Po.copy(this).projectOnVector(t),this.sub(Po)}reflect(t){return this.sub(Po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Po=new F,Su=new Hr;class Ni{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(er),ta.subVectors(this.max,er),Xi.subVectors(t.a,er),qi.subVectors(t.b,er),$i.subVectors(t.c,er),ti.subVectors(qi,Xi),ei.subVectors($i,qi),gi.subVectors(Xi,$i);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-gi.z,gi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,gi.z,0,-gi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-gi.y,gi.x,0];return!Lo(e,Xi,qi,$i,ta)||(e=[1,0,0,0,1,0,0,0,1],!Lo(e,Xi,qi,$i,ta))?!1:(ea.crossVectors(ti,ei),e=[ea.x,ea.y,ea.z],Lo(e,Xi,qi,$i,ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Un=[new F,new F,new F,new F,new F,new F,new F,new F],pn=new F,Qr=new Ni,Xi=new F,qi=new F,$i=new F,ti=new F,ei=new F,gi=new F,er=new F,ta=new F,ea=new F,vi=new F;function Lo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vi.fromArray(i,r);const o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=t.dot(vi),c=e.dot(vi),u=n.dot(vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Qp=new Ni,nr=new F,Do=new F;class pi{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Qp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);const e=nr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Do.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(Do)),this.expandByPoint(nr.copy(t.center).sub(Do))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const In=new F,Uo=new F,na=new F,ni=new F,Io=new F,ia=new F,Fo=new F;class fo{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uo.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(Uo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(na),o=ni.dot(this.direction),l=-ni.dot(na),c=ni.lengthSq(),u=Math.abs(1-a*a);let d,f,m,v;if(u>0)if(d=a*l-o,f=a*o-l,v=r*u,d>=0)if(f>=-v)if(f<=v){const g=1/u;d*=g,f*=g,m=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f<=-v?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=v?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Uo).addScaledVector(na,f),m}intersectSphere(t,e){In.subVectors(t.center,this.origin);const n=In.dot(this.direction),s=In.dot(In)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,r){Io.subVectors(e,t),ia.subVectors(n,t),Fo.crossVectors(Io,ia);let a=this.direction.dot(Fo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,t);const l=o*this.direction.dot(ia.crossVectors(ni,ia));if(l<0)return null;const c=o*this.direction.dot(Io.cross(ni));if(c<0||l+c>a)return null;const u=-o*ni.dot(Fo);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se{constructor(t,e,n,s,r,a,o,l,c,u,d,f,m,v,g,p){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,d,f,m,v,g,p)}set(t,e,n,s,r,a,o,l,c,u,d,f,m,v,g,p){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=m,h[7]=v,h[11]=g,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Yi.setFromMatrixColumn(t,0).length(),r=1/Yi.setFromMatrixColumn(t,1).length(),a=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=a*u,m=a*d,v=o*u,g=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=m+v*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=v+m*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*u,m=l*d,v=c*u,g=c*d;e[0]=f+g*o,e[4]=v*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=m*o-v,e[6]=g+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*u,m=l*d,v=c*u,g=c*d;e[0]=f-g*o,e[4]=-a*d,e[8]=v+m*o,e[1]=m+v*o,e[5]=a*u,e[9]=g-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*u,m=a*d,v=o*u,g=o*d;e[0]=l*u,e[4]=v*c-m,e[8]=f*c+g,e[1]=l*d,e[5]=g*c+f,e[9]=m*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,m=a*c,v=o*l,g=o*c;e[0]=l*u,e[4]=g-f*d,e[8]=v*d+m,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*d+v,e[10]=f-g*d}else if(t.order==="XZY"){const f=a*l,m=a*c,v=o*l,g=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=f*d+g,e[5]=a*u,e[9]=m*d-v,e[2]=v*d-m,e[6]=o*u,e[10]=g*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tm,t,em)}lookAt(t,e,n){const s=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),ii.crossVectors(n,Qe),ii.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),ii.crossVectors(n,Qe)),ii.normalize(),sa.crossVectors(Qe,ii),s[0]=ii.x,s[4]=sa.x,s[8]=Qe.x,s[1]=ii.y,s[5]=sa.y,s[9]=Qe.y,s[2]=ii.z,s[6]=sa.z,s[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],m=n[13],v=n[2],g=n[6],p=n[10],h=n[14],b=n[3],M=n[7],y=n[11],D=n[15],R=s[0],w=s[4],P=s[8],E=s[12],x=s[1],L=s[5],z=s[9],B=s[13],V=s[2],K=s[6],q=s[10],j=s[14],U=s[3],J=s[7],ht=s[11],pt=s[15];return r[0]=a*R+o*x+l*V+c*U,r[4]=a*w+o*L+l*K+c*J,r[8]=a*P+o*z+l*q+c*ht,r[12]=a*E+o*B+l*j+c*pt,r[1]=u*R+d*x+f*V+m*U,r[5]=u*w+d*L+f*K+m*J,r[9]=u*P+d*z+f*q+m*ht,r[13]=u*E+d*B+f*j+m*pt,r[2]=v*R+g*x+p*V+h*U,r[6]=v*w+g*L+p*K+h*J,r[10]=v*P+g*z+p*q+h*ht,r[14]=v*E+g*B+p*j+h*pt,r[3]=b*R+M*x+y*V+D*U,r[7]=b*w+M*L+y*K+D*J,r[11]=b*P+M*z+y*q+D*ht,r[15]=b*E+M*B+y*j+D*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],f=t[10],m=t[14],v=t[3],g=t[7],p=t[11],h=t[15];return v*(+r*l*d-s*c*d-r*o*f+n*c*f+s*o*m-n*l*m)+g*(+e*l*m-e*c*f+r*a*f-s*a*m+s*c*u-r*l*u)+p*(+e*c*d-e*o*m-r*a*d+n*a*m+r*o*u-n*c*u)+h*(-s*o*u-e*l*d+e*o*f+s*a*d-n*a*f+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],f=t[10],m=t[11],v=t[12],g=t[13],p=t[14],h=t[15],b=d*p*c-g*f*c+g*l*m-o*p*m-d*l*h+o*f*h,M=v*f*c-u*p*c-v*l*m+a*p*m+u*l*h-a*f*h,y=u*g*c-v*d*c+v*o*m-a*g*m-u*o*h+a*d*h,D=v*d*l-u*g*l-v*o*f+a*g*f+u*o*p-a*d*p,R=e*b+n*M+s*y+r*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/R;return t[0]=b*w,t[1]=(g*f*r-d*p*r-g*s*m+n*p*m+d*s*h-n*f*h)*w,t[2]=(o*p*r-g*l*r+g*s*c-n*p*c-o*s*h+n*l*h)*w,t[3]=(d*l*r-o*f*r-d*s*c+n*f*c+o*s*m-n*l*m)*w,t[4]=M*w,t[5]=(u*p*r-v*f*r+v*s*m-e*p*m-u*s*h+e*f*h)*w,t[6]=(v*l*r-a*p*r-v*s*c+e*p*c+a*s*h-e*l*h)*w,t[7]=(a*f*r-u*l*r+u*s*c-e*f*c-a*s*m+e*l*m)*w,t[8]=y*w,t[9]=(v*d*r-u*g*r-v*n*m+e*g*m+u*n*h-e*d*h)*w,t[10]=(a*g*r-v*o*r+v*n*c-e*g*c-a*n*h+e*o*h)*w,t[11]=(u*o*r-a*d*r-u*n*c+e*d*c+a*n*m-e*o*m)*w,t[12]=D*w,t[13]=(u*g*s-v*d*s+v*n*f-e*g*f-u*n*p+e*d*p)*w,t[14]=(v*o*s-a*g*s-v*n*l+e*g*l+a*n*p-e*o*p)*w,t[15]=(a*d*s-u*o*s+u*n*l-e*d*l-a*n*f+e*o*f)*w,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,f=r*c,m=r*u,v=r*d,g=a*u,p=a*d,h=o*d,b=l*c,M=l*u,y=l*d,D=n.x,R=n.y,w=n.z;return s[0]=(1-(g+h))*D,s[1]=(m+y)*D,s[2]=(v-M)*D,s[3]=0,s[4]=(m-y)*R,s[5]=(1-(f+h))*R,s[6]=(p+b)*R,s[7]=0,s[8]=(v+M)*w,s[9]=(p-b)*w,s[10]=(1-(f+g))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Yi.set(s[0],s[1],s[2]).length();const a=Yi.set(s[4],s[5],s[6]).length(),o=Yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mn.copy(this);const c=1/r,u=1/a,d=1/o;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=u,mn.elements[5]*=u,mn.elements[6]*=u,mn.elements[8]*=d,mn.elements[9]*=d,mn.elements[10]*=d,e.setFromRotationMatrix(mn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Vn){const l=this.elements,c=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let m,v;if(o===Vn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ya)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Vn){const l=this.elements,c=1/(e-t),u=1/(n-s),d=1/(a-r),f=(e+t)*c,m=(n+s)*u;let v,g;if(o===Vn)v=(a+r)*d,g=-2*d;else if(o===Ya)v=r*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Yi=new F,mn=new se,tm=new F(0,0,0),em=new F(1,1,1),ii=new F,sa=new F,Qe=new F,Eu=new se,bu=new Hr;class Kn{constructor(t=0,e=0,n=0,s=Kn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bu.setFromEuler(this),this.setFromQuaternion(bu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Kn.DEFAULT_ORDER="XYZ";class bc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let nm=0;const wu=new F,Ki=new Hr,Fn=new se,ra=new F,ir=new F,im=new F,sm=new Hr,Tu=new F(1,0,0),Au=new F(0,1,0),Cu=new F(0,0,1),Ru={type:"added"},rm={type:"removed"},ji={type:"childadded",child:null},No={type:"childremoved",child:null};class Oe extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Oe.DEFAULT_UP.clone();const t=new F,e=new Kn,n=new Hr,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new zt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=Oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(Tu,t)}rotateY(t){return this.rotateOnAxis(Au,t)}rotateZ(t){return this.rotateOnAxis(Cu,t)}translateOnAxis(t,e){return wu.copy(t).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tu,t)}translateY(t){return this.translateOnAxis(Au,t)}translateZ(t){return this.translateOnAxis(Cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ra.copy(t):ra.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(ir,ra,this.up):Fn.lookAt(ra,ir,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(Fn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ru),ji.child=t,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rm),No.child=t,this.dispatchEvent(No),No.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ru),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,im),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,sm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),m=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Oe.DEFAULT_UP=new F(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new F,Nn=new F,Oo=new F,On=new F,Zi=new F,Ji=new F,Pu=new F,ko=new F,Bo=new F,zo=new F,Ho=new pe,Vo=new pe,Go=new pe;class ln{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),Nn.subVectors(n,e),Oo.subVectors(t,e);const a=gn.dot(gn),o=gn.dot(Nn),l=gn.dot(Oo),c=Nn.dot(Nn),u=Nn.dot(Oo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,m=(c*l-o*u)*f,v=(a*u-o*l)*f;return r.set(1-m-v,v,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ho.setScalar(0),Vo.setScalar(0),Go.setScalar(0),Ho.fromBufferAttribute(t,e),Vo.fromBufferAttribute(t,n),Go.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ho,r.x),a.addScaledVector(Vo,r.y),a.addScaledVector(Go,r.z),a}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),Nn.subVectors(t,e),gn.cross(Nn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),gn.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ln.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Zi.subVectors(s,n),Ji.subVectors(r,n),ko.subVectors(t,n);const l=Zi.dot(ko),c=Ji.dot(ko);if(l<=0&&c<=0)return e.copy(n);Bo.subVectors(t,s);const u=Zi.dot(Bo),d=Ji.dot(Bo);if(u>=0&&d<=u)return e.copy(s);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(Zi,a);zo.subVectors(t,r);const m=Zi.dot(zo),v=Ji.dot(zo);if(v>=0&&m<=v)return e.copy(r);const g=m*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(Ji,o);const p=u*v-m*d;if(p<=0&&d-u>=0&&m-v>=0)return Pu.subVectors(r,s),o=(d-u)/(d-u+(m-v)),e.copy(s).addScaledVector(Pu,o);const h=1/(p+g+f);return a=g*h,o=f*h,e.copy(n).addScaledVector(Zi,a).addScaledVector(Ji,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},aa={h:0,s:0,l:0};function Wo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=Ec(t,1),e=Ge(e,0,1),n=Ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Wo(a,r,t+1/3),this.g=Wo(a,r,t),this.b=Wo(a,r,t-1/3)}return jt.toWorkingColorSpace(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){const n=bd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return jt.fromWorkingColorSpace(Ue.copy(this),t),Math.round(Ge(Ue.r*255,0,255))*65536+Math.round(Ge(Ue.g*255,0,255))*256+Math.round(Ge(Ue.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(Ue.copy(this),e);const n=Ue.r,s=Ue.g,r=Ue.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=en){jt.fromWorkingColorSpace(Ue.copy(this),t);const e=Ue.r,n=Ue.g,s=Ue.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(aa);const n=Sr(si.h,aa.h,e),s=Sr(si.s,aa.s,e),r=Sr(si.l,aa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new Ut;Ut.NAMES=bd;let am=0;class Oi extends $s{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=qn(),this.name="",this.blending=Es,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dl,this.blendDst=fl,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dl&&(n.blendSrc=this.blendSrc),this.blendDst!==fl&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==du&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class wc extends Oi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=id,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xe=new F,oa=new Ct;class Yt{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zl,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oa.fromBufferAttribute(this,e),oa.applyMatrix3(t),this.setXY(e,oa.x,oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zl&&(t.usage=this.usage),t}}class wd extends Yt{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Td extends Yt{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class je extends Yt{constructor(t,e,n){super(new Float32Array(t),e,n)}}let om=0;const an=new se,Xo=new Oe,Qi=new F,tn=new Ni,sr=new Ni,Ae=new F;class Se extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yd(t)?Td:wd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return Xo.lookAt(t),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(tn.min,sr.min),tn.expandByPoint(Ae),Ae.addVectors(tn.max,sr.max),tn.expandByPoint(Ae)):(tn.expandByPoint(sr.min),tn.expandByPoint(sr.max))}tn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ae.fromBufferAttribute(o,c),l&&(Qi.fromBufferAttribute(t,c),Ae.add(Qi)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new F,l[P]=new F;const c=new F,u=new F,d=new F,f=new Ct,m=new Ct,v=new Ct,g=new F,p=new F;function h(P,E,x){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,x),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,E),v.fromBufferAttribute(r,x),u.sub(c),d.sub(c),m.sub(f),v.sub(f);const L=1/(m.x*v.y-v.x*m.y);isFinite(L)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(L),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(L),o[P].add(g),o[E].add(g),o[x].add(g),l[P].add(p),l[E].add(p),l[x].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,E=b.length;P<E;++P){const x=b[P],L=x.start,z=x.count;for(let B=L,V=L+z;B<V;B+=3)h(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const M=new F,y=new F,D=new F,R=new F;function w(P){D.fromBufferAttribute(s,P),R.copy(D);const E=o[P];M.copy(E),M.sub(D.multiplyScalar(D.dot(E))).normalize(),y.crossVectors(R,E);const L=y.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,L)}for(let P=0,E=b.length;P<E;++P){const x=b[P],L=x.start,z=x.count;for(let B=L,V=L+z;B<V;B+=3)w(t.getX(B+0)),w(t.getX(B+1)),w(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,d=new F;if(t)for(let f=0,m=t.count;f<m;f+=3){const v=t.getX(f+0),g=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u);let m=0,v=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?m=l[g]*o.data.stride+o.offset:m=l[g]*u;for(let h=0;h<u;h++)f[v++]=c[m++]}return new Yt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const f=c[u],m=t(f,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const m=c[d];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],d=r[c];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lu=new se,_i=new fo,la=new pi,Du=new F,ca=new F,ua=new F,ha=new F,qo=new F,da=new F,Uu=new F,fa=new F;class Ie extends Oe{constructor(t=new Se,e=new wc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){da.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],d=r[l];u!==0&&(qo.fromBufferAttribute(d,t),a?da.addScaledVector(qo,u):da.addScaledVector(qo.sub(e),u))}e.add(da)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),_i.copy(t.ray).recast(t.near),!(la.containsPoint(_i.origin)===!1&&(_i.intersectSphere(la,Du)===null||_i.origin.distanceToSquared(Du)>(t.far-t.near)**2))&&(Lu.copy(r).invert(),_i.copy(t.ray).applyMatrix4(Lu),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,g=f.length;v<g;v++){const p=f[v],h=a[p.materialIndex],b=Math.max(p.start,m.start),M=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let y=b,D=M;y<D;y+=3){const R=o.getX(y),w=o.getX(y+1),P=o.getX(y+2);s=pa(this,h,t,n,c,u,d,R,w,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const v=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let p=v,h=g;p<h;p+=3){const b=o.getX(p),M=o.getX(p+1),y=o.getX(p+2);s=pa(this,a,t,n,c,u,d,b,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,g=f.length;v<g;v++){const p=f[v],h=a[p.materialIndex],b=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let y=b,D=M;y<D;y+=3){const R=y,w=y+1,P=y+2;s=pa(this,h,t,n,c,u,d,R,w,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const v=Math.max(0,m.start),g=Math.min(l.count,m.start+m.count);for(let p=v,h=g;p<h;p+=3){const b=p,M=p+1,y=p+2;s=pa(this,a,t,n,c,u,d,b,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function lm(i,t,e,n,s,r,a,o){let l;if(t.side===Ye?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===fi,o),l===null)return null;fa.copy(o),fa.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(fa);return c<e.near||c>e.far?null:{distance:c,point:fa.clone(),object:i}}function pa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ca),i.getVertexPosition(l,ua),i.getVertexPosition(c,ha);const u=lm(i,t,e,n,ca,ua,ha,Uu);if(u){const d=new F;ln.getBarycoord(Uu,ca,ua,ha,d),s&&(u.uv=ln.getInterpolatedAttribute(s,o,l,c,d,new Ct)),r&&(u.uv1=ln.getInterpolatedAttribute(r,o,l,c,d,new Ct)),a&&(u.normal=ln.getInterpolatedAttribute(a,o,l,c,d,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new F,materialIndex:0};ln.getNormal(ca,ua,ha,f.normal),u.face=f,u.barycoord=d}return u}class Vr extends Se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let f=0,m=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(d,2));function v(g,p,h,b,M,y,D,R,w,P,E){const x=y/w,L=D/P,z=y/2,B=D/2,V=R/2,K=w+1,q=P+1;let j=0,U=0;const J=new F;for(let ht=0;ht<q;ht++){const pt=ht*L-B;for(let Pt=0;Pt<K;Pt++){const Nt=Pt*x-z;J[g]=Nt*b,J[p]=pt*M,J[h]=V,c.push(J.x,J.y,J.z),J[g]=0,J[p]=0,J[h]=R>0?1:-1,u.push(J.x,J.y,J.z),d.push(Pt/w),d.push(1-ht/P),j+=1}}for(let ht=0;ht<P;ht++)for(let pt=0;pt<w;pt++){const Pt=f+pt+K*ht,Nt=f+pt+K*(ht+1),$=f+(pt+1)+K*(ht+1),Z=f+(pt+1)+K*ht;l.push(Pt,Nt,Z),l.push(Nt,$,Z),U+=6}o.addGroup(m,U,E),m+=U,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Us(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ze(i){const t={};for(let e=0;e<i.length;e++){const n=Us(i[e]);for(const s in n)t[s]=n[s]}return t}function cm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ad(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const Dr={clone:Us,merge:ze};var um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class le extends Oi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=um,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=cm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Cd extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Vn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new F,Iu=new Ct,Fu=new Ct;class qe extends Cd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,Fu),e.subVectors(Fu,Iu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(yr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ts=-90,es=1;class dm extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qe(ts,es,t,e);s.layers=this.layers,this.add(s);const r=new qe(ts,es,t,e);r.layers=this.layers,this.add(r);const a=new qe(ts,es,t,e);a.layers=this.layers,this.add(a);const o=new qe(ts,es,t,e);o.layers=this.layers,this.add(o);const l=new qe(ts,es,t,e);l.layers=this.layers,this.add(l);const c=new qe(ts,es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,f,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Rd extends Ne{constructor(t,e,n,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Rs,super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class fm extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Rd(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:An}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vr(5,5,5),r=new le({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Gn});r.uniforms.tEquirect.value=e;const a=new Ie(s,r),o=e.minFilter;return e.minFilter===ci&&(e.minFilter=An),new dm(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const $o=new F,pm=new F,mm=new zt;class Ti{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=$o.subVectors(n,e).cross(pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta($o),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||mm.getNormalMatrix(t),s=this.coplanarPoint($o).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new pi,ma=new F;class Pd{constructor(t=new Ti,e=new Ti,n=new Ti,s=new Ti,r=new Ti,a=new Ti){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],d=s[6],f=s[7],m=s[8],v=s[9],g=s[10],p=s[11],h=s[12],b=s[13],M=s[14],y=s[15];if(n[0].setComponents(l-r,f-c,p-m,y-h).normalize(),n[1].setComponents(l+r,f+c,p+m,y+h).normalize(),n[2].setComponents(l+a,f+u,p+v,y+b).normalize(),n[3].setComponents(l-a,f-u,p-v,y-b).normalize(),n[4].setComponents(l-o,f-d,p-g,y-M).normalize(),e===Vn)n[5].setComponents(l+o,f+d,p+g,y+M).normalize();else if(e===Ya)n[5].setComponents(o,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ma.x=s.normal.x>0?t.max.x:t.min.x,ma.y=s.normal.y>0?t.max.y:t.min.y,ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ld(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gm(i){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((m,v)=>m.start-v.start);let f=0;for(let m=1;m<d.length;m++){const v=d[f],g=d[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,d[f]=g)}d.length=f+1;for(let m=0,v=d.length;m<v;m++){const g=d[m];i.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Ys extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=t/o,f=e/l,m=[],v=[],g=[],p=[];for(let h=0;h<u;h++){const b=h*f-a;for(let M=0;M<c;M++){const y=M*d-r;v.push(y,-b,0),g.push(0,0,1),p.push(M/o),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let b=0;b<o;b++){const M=b+c*h,y=b+c*(h+1),D=b+1+c*(h+1),R=b+1+c*h;m.push(M,y,R),m.push(y,D,R)}this.setIndex(m),this.setAttribute("position",new je(v,3)),this.setAttribute("normal",new je(g,3)),this.setAttribute("uv",new je(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ys(t.width,t.height,t.widthSegments,t.heightSegments)}}var vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_m=`#ifdef USE_ALPHAHASH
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
#endif`,xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Em=`#ifdef USE_AOMAP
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
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wm=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pm=`#ifdef USE_IRIDESCENCE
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
#endif`,Lm=`#ifdef USE_BUMPMAP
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zm=`#define PI 3.141592653589793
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
} // validated`,Hm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$m="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Km=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sg=`#ifdef USE_GRADIENTMAP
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
}`,rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lg=`uniform bool receiveShadow;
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
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pg=`PhysicalMaterial material;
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
#endif`,mg=`struct PhysicalMaterial {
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
}`,gg=`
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
#endif`,vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tg=`#if defined( USE_POINTS_UV )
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
#endif`,Ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bg=`#ifdef USE_NORMALMAP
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
#endif`,zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e0=`float getShadowMask() {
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
}`,n0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,a0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const g0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v0=`uniform sampler2D t2D;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`#include <common>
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
}`,E0=`#if DEPTH_PACKING == 3200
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
}`,b0=`#define DISTANCE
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
}`,w0=`#define DISTANCE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`uniform float scale;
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
}`,R0=`uniform vec3 diffuse;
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
}`,P0=`#include <common>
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
}`,L0=`uniform vec3 diffuse;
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
}`,D0=`#define LAMBERT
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
}`,U0=`#define LAMBERT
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
}`,I0=`#define MATCAP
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
}`,F0=`#define MATCAP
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
}`,N0=`#define NORMAL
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
}`,O0=`#define NORMAL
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
}`,k0=`#define PHONG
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
}`,B0=`#define PHONG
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
}`,z0=`#define STANDARD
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
}`,H0=`#define STANDARD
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
}`,V0=`#define TOON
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
}`,G0=`#define TOON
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
}`,W0=`uniform float size;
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,$0=`uniform vec3 color;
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
}`,Y0=`uniform float rotation;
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
}`,K0=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:vm,alphahash_pars_fragment:_m,alphamap_fragment:xm,alphamap_pars_fragment:Mm,alphatest_fragment:ym,alphatest_pars_fragment:Sm,aomap_fragment:Em,aomap_pars_fragment:bm,batching_pars_vertex:wm,batching_vertex:Tm,begin_vertex:Am,beginnormal_vertex:Cm,bsdfs:Rm,iridescence_fragment:Pm,bumpmap_pars_fragment:Lm,clipping_planes_fragment:Dm,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Im,clipping_planes_vertex:Fm,color_fragment:Nm,color_pars_fragment:Om,color_pars_vertex:km,color_vertex:Bm,common:zm,cube_uv_reflection_fragment:Hm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Gm,displacementmap_vertex:Wm,emissivemap_fragment:Xm,emissivemap_pars_fragment:qm,colorspace_fragment:$m,colorspace_pars_fragment:Ym,envmap_fragment:Km,envmap_common_pars_fragment:jm,envmap_pars_fragment:Zm,envmap_pars_vertex:Jm,envmap_physical_pars_fragment:cg,envmap_vertex:Qm,fog_vertex:tg,fog_pars_vertex:eg,fog_fragment:ng,fog_pars_fragment:ig,gradientmap_pars_fragment:sg,lightmap_pars_fragment:rg,lights_lambert_fragment:ag,lights_lambert_pars_fragment:og,lights_pars_begin:lg,lights_toon_fragment:ug,lights_toon_pars_fragment:hg,lights_phong_fragment:dg,lights_phong_pars_fragment:fg,lights_physical_fragment:pg,lights_physical_pars_fragment:mg,lights_fragment_begin:gg,lights_fragment_maps:vg,lights_fragment_end:_g,logdepthbuf_fragment:xg,logdepthbuf_pars_fragment:Mg,logdepthbuf_pars_vertex:yg,logdepthbuf_vertex:Sg,map_fragment:Eg,map_pars_fragment:bg,map_particle_fragment:wg,map_particle_pars_fragment:Tg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:Cg,morphinstance_vertex:Rg,morphcolor_vertex:Pg,morphnormal_vertex:Lg,morphtarget_pars_vertex:Dg,morphtarget_vertex:Ug,normal_fragment_begin:Ig,normal_fragment_maps:Fg,normal_pars_fragment:Ng,normal_pars_vertex:Og,normal_vertex:kg,normalmap_pars_fragment:Bg,clearcoat_normal_fragment_begin:zg,clearcoat_normal_fragment_maps:Hg,clearcoat_pars_fragment:Vg,iridescence_pars_fragment:Gg,opaque_fragment:Wg,packing:Xg,premultiplied_alpha_fragment:qg,project_vertex:$g,dithering_fragment:Yg,dithering_pars_fragment:Kg,roughnessmap_fragment:jg,roughnessmap_pars_fragment:Zg,shadowmap_pars_fragment:Jg,shadowmap_pars_vertex:Qg,shadowmap_vertex:t0,shadowmask_pars_fragment:e0,skinbase_vertex:n0,skinning_pars_vertex:i0,skinning_vertex:s0,skinnormal_vertex:r0,specularmap_fragment:a0,specularmap_pars_fragment:o0,tonemapping_fragment:l0,tonemapping_pars_fragment:c0,transmission_fragment:u0,transmission_pars_fragment:h0,uv_pars_fragment:d0,uv_pars_vertex:f0,uv_vertex:p0,worldpos_vertex:m0,background_vert:g0,background_frag:v0,backgroundCube_vert:_0,backgroundCube_frag:x0,cube_vert:M0,cube_frag:y0,depth_vert:S0,depth_frag:E0,distanceRGBA_vert:b0,distanceRGBA_frag:w0,equirect_vert:T0,equirect_frag:A0,linedashed_vert:C0,linedashed_frag:R0,meshbasic_vert:P0,meshbasic_frag:L0,meshlambert_vert:D0,meshlambert_frag:U0,meshmatcap_vert:I0,meshmatcap_frag:F0,meshnormal_vert:N0,meshnormal_frag:O0,meshphong_vert:k0,meshphong_frag:B0,meshphysical_vert:z0,meshphysical_frag:H0,meshtoon_vert:V0,meshtoon_frag:G0,points_vert:W0,points_frag:X0,shadow_vert:q0,shadow_frag:$0,sprite_vert:Y0,sprite_frag:K0},dt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Tn={basic:{uniforms:ze([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:ze([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:ze([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:ze([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:ze([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:ze([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:ze([dt.points,dt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:ze([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:ze([dt.common,dt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:ze([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:ze([dt.sprite,dt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:ze([dt.common,dt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:ze([dt.lights,dt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Tn.physical={uniforms:ze([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const ga={r:0,b:0,g:0},Mi=new Kn,j0=new se;function Z0(i,t,e,n,s,r,a){const o=new Ut(0);let l=r===!0?0:1,c,u,d=null,f=0,m=null;function v(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function g(b){let M=!1;const y=v(b);y===null?h(o,l):y&&y.isColor&&(h(y,1),M=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(b,M){const y=v(M);y&&(y.isCubeTexture||y.mapping===uo)?(u===void 0&&(u=new Ie(new Vr(1,1,1),new le({name:"BackgroundCubeMaterial",uniforms:Us(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Mi.copy(M.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(j0.makeRotationFromEuler(Mi)),u.material.toneMapped=jt.getTransfer(y.colorSpace)!==ee,(d!==y||f!==y.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=y,f=y.version,m=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ie(new Ys(2,2),new le({name:"BackgroundMaterial",uniforms:Us(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=jt.getTransfer(y.colorSpace)!==ee,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||f!==y.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,f=y.version,m=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function h(b,M){b.getRGB(ga,Ad(i)),n.buffers.color.setClear(ga.r,ga.g,ga.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),l=M,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,h(o,l)},render:g,addToRenderList:p}}function J0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(x,L,z,B,V){let K=!1;const q=d(B,z,L);r!==q&&(r=q,c(r.object)),K=m(x,B,z,V),K&&v(x,B,z,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,y(x,L,z,B),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function d(x,L,z){const B=z.wireframe===!0;let V=n[x.id];V===void 0&&(V={},n[x.id]=V);let K=V[L.id];K===void 0&&(K={},V[L.id]=K);let q=K[B];return q===void 0&&(q=f(l()),K[B]=q),q}function f(x){const L=[],z=[],B=[];for(let V=0;V<e;V++)L[V]=0,z[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:B,object:x,attributes:{},index:null}}function m(x,L,z,B){const V=r.attributes,K=L.attributes;let q=0;const j=z.getAttributes();for(const U in j)if(j[U].location>=0){const ht=V[U];let pt=K[U];if(pt===void 0&&(U==="instanceMatrix"&&x.instanceMatrix&&(pt=x.instanceMatrix),U==="instanceColor"&&x.instanceColor&&(pt=x.instanceColor)),ht===void 0||ht.attribute!==pt||pt&&ht.data!==pt.data)return!0;q++}return r.attributesNum!==q||r.index!==B}function v(x,L,z,B){const V={},K=L.attributes;let q=0;const j=z.getAttributes();for(const U in j)if(j[U].location>=0){let ht=K[U];ht===void 0&&(U==="instanceMatrix"&&x.instanceMatrix&&(ht=x.instanceMatrix),U==="instanceColor"&&x.instanceColor&&(ht=x.instanceColor));const pt={};pt.attribute=ht,ht&&ht.data&&(pt.data=ht.data),V[U]=pt,q++}r.attributes=V,r.attributesNum=q,r.index=B}function g(){const x=r.newAttributes;for(let L=0,z=x.length;L<z;L++)x[L]=0}function p(x){h(x,0)}function h(x,L){const z=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;z[x]=1,B[x]===0&&(i.enableVertexAttribArray(x),B[x]=1),V[x]!==L&&(i.vertexAttribDivisor(x,L),V[x]=L)}function b(){const x=r.newAttributes,L=r.enabledAttributes;for(let z=0,B=L.length;z<B;z++)L[z]!==x[z]&&(i.disableVertexAttribArray(z),L[z]=0)}function M(x,L,z,B,V,K,q){q===!0?i.vertexAttribIPointer(x,L,z,V,K):i.vertexAttribPointer(x,L,z,B,V,K)}function y(x,L,z,B){g();const V=B.attributes,K=z.getAttributes(),q=L.defaultAttributeValues;for(const j in K){const U=K[j];if(U.location>=0){let J=V[j];if(J===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(J=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(J=x.instanceColor)),J!==void 0){const ht=J.normalized,pt=J.itemSize,Pt=t.get(J);if(Pt===void 0)continue;const Nt=Pt.buffer,$=Pt.type,Z=Pt.bytesPerElement,xt=$===i.INT||$===i.UNSIGNED_INT||J.gpuType===gc;if(J.isInterleavedBufferAttribute){const ct=J.data,At=ct.stride,Tt=J.offset;if(ct.isInstancedInterleavedBuffer){for(let It=0;It<U.locationSize;It++)h(U.location+It,ct.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let It=0;It<U.locationSize;It++)p(U.location+It);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let It=0;It<U.locationSize;It++)M(U.location+It,pt/U.locationSize,$,ht,At*Z,(Tt+pt/U.locationSize*It)*Z,xt)}else{if(J.isInstancedBufferAttribute){for(let ct=0;ct<U.locationSize;ct++)h(U.location+ct,J.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ct=0;ct<U.locationSize;ct++)p(U.location+ct);i.bindBuffer(i.ARRAY_BUFFER,Nt);for(let ct=0;ct<U.locationSize;ct++)M(U.location+ct,pt/U.locationSize,$,ht,pt*Z,pt/U.locationSize*ct*Z,xt)}}else if(q!==void 0){const ht=q[j];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(U.location,ht);break;case 3:i.vertexAttrib3fv(U.location,ht);break;case 4:i.vertexAttrib4fv(U.location,ht);break;default:i.vertexAttrib1fv(U.location,ht)}}}}b()}function D(){P();for(const x in n){const L=n[x];for(const z in L){const B=L[z];for(const V in B)u(B[V].object),delete B[V];delete L[z]}delete n[x]}}function R(x){if(n[x.id]===void 0)return;const L=n[x.id];for(const z in L){const B=L[z];for(const V in B)u(B[V].object),delete B[V];delete L[z]}delete n[x.id]}function w(x){for(const L in n){const z=n[L];if(z[x.id]===void 0)continue;const B=z[x.id];for(const V in B)u(B[V].object),delete B[V];delete z[x.id]}}function P(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:E,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:p,disableUnusedAttributes:b}}function Q0(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function o(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let m=0;for(let v=0;v<d;v++)m+=u[v];e.update(m,n,1)}function l(c,u,d,f){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<c.length;v++)a(c[v],u[v],f[v]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,d);let v=0;for(let g=0;g<d;g++)v+=u[g]*f[g];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function tv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==hn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const P=w===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Yn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Mn&&!P)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=v>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:D,maxSamples:R}}function ev(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Ti,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,m){const v=d.clippingPlanes,g=d.clipIntersection,p=d.clipShadows,h=i.get(d);if(!s||v===null||v.length===0||r&&!p)r?u(null):c();else{const b=r?0:n,M=b*4;let y=h.clippingState||null;l.value=y,y=u(v,f,M,m);for(let D=0;D!==M;++D)y[D]=e[D];h.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,f,m,v){const g=d!==null?d.length:0;let p=null;if(g!==0){if(p=l.value,v!==!0||p===null){const h=m+g*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<h)&&(p=new Float32Array(h));for(let M=0,y=m;M!==g;++M,y+=4)a.copy(d[M]).applyMatrix4(b,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function nv(i){let t=new WeakMap;function e(a,o){return o===yl?a.mapping=Rs:o===Sl&&(a.mapping=Ps),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===yl||o===Sl)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new fm(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Dd extends Cd{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const gs=4,Nu=[.125,.215,.35,.446,.526,.582],Ri=20,Yo=new Dd,Ou=new Ut;let Ko=null,jo=0,Zo=0,Jo=!1;const Ai=(1+Math.sqrt(5))/2,ns=1/Ai,ku=[new F(-Ai,ns,0),new F(Ai,ns,0),new F(-ns,0,Ai),new F(ns,0,Ai),new F(0,Ai,-ns),new F(0,Ai,ns),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)];class Bu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ko=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ko,jo,Zo),this._renderer.xr.enabled=Jo,t.scissorTest=!1,va(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ko=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),Jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:Xn,format:hn,colorSpace:qs,depthBuffer:!1},s=zu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iv(r)),this._blurMaterial=sv(r,t,e)}return s}_compileMaterial(t){const e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,Yo)}_sceneToCubeUV(t,e,n,s){const o=new qe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Ou),u.toneMapping=Wn,u.autoClear=!1;const m=new wc({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),v=new Ie(new Vr,m);let g=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(Ou),g=!0);for(let h=0;h<6;h++){const b=h%3;b===0?(o.up.set(0,l[h],0),o.lookAt(c[h],0,0)):b===1?(o.up.set(0,0,l[h]),o.lookAt(0,c[h],0)):(o.up.set(0,l[h],0),o.lookAt(0,0,c[h]));const M=this._cubeSize;va(s,b*M,h>2?M:0,M,M),u.setRenderTarget(s),g&&u.render(v,o),u.render(t,o)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Rs||t.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hu());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ie(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;va(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Yo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ku[(s-r-1)%ku.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Ie(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ri-1),g=r/v,p=isFinite(r)?1+Math.floor(u*g):Ri;p>Ri&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ri}`);const h=[];let b=0;for(let w=0;w<Ri;++w){const P=w/g,E=Math.exp(-P*P/2);h.push(E),w===0?b+=E:w<p&&(b+=2*E)}for(let w=0;w<h.length;w++)h[w]=h[w]/b;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:M}=this;f.dTheta.value=v,f.mipInt.value=M-n;const y=this._sizeLods[s],D=3*y*(s>M-gs?s-M+gs:0),R=4*(this._cubeSize-y);va(e,D,R,3*y,2*y),l.setRenderTarget(e),l.render(d,Yo)}}function iv(i){const t=[],e=[],n=[];let s=i;const r=i-gs+1+Nu.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-gs?l=Nu[a-i+gs-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,v=6,g=3,p=2,h=1,b=new Float32Array(g*v*m),M=new Float32Array(p*v*m),y=new Float32Array(h*v*m);for(let R=0;R<m;R++){const w=R%3*2/3-1,P=R>2?0:-1,E=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];b.set(E,g*v*R),M.set(f,p*v*R);const x=[R,R,R,R,R,R];y.set(x,h*v*R)}const D=new Se;D.setAttribute("position",new Yt(b,g)),D.setAttribute("uv",new Yt(M,p)),D.setAttribute("faceIndex",new Yt(y,h)),t.push(D),s>gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function zu(i,t,e){const n=new Sn(i,t,e);return n.texture.mapping=uo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function va(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function sv(i,t,e){const n=new Float32Array(Ri),s=new F(0,1,0);return new le({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Hu(){return new le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Vu(){return new le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Tc(){return`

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
	`}function rv(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===yl||l===Sl,u=l===Rs||l===Ps;if(c||u){let d=t.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Bu(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const m=o.image;return c&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new Bu(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function av(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&_r("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ov(i,t,e,n){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const v in f.attributes)t.remove(f.attributes[v]);for(const v in f.morphAttributes){const g=f.morphAttributes[v];for(let p=0,h=g.length;p<h;p++)t.remove(g[p])}f.removeEventListener("dispose",a),delete s[f.id];const m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const v in f)t.update(f[v],i.ARRAY_BUFFER);const m=d.morphAttributes;for(const v in m){const g=m[v];for(let p=0,h=g.length;p<h;p++)t.update(g[p],i.ARRAY_BUFFER)}}function c(d){const f=[],m=d.index,v=d.attributes.position;let g=0;if(m!==null){const b=m.array;g=m.version;for(let M=0,y=b.length;M<y;M+=3){const D=b[M+0],R=b[M+1],w=b[M+2];f.push(D,R,R,w,w,D)}}else if(v!==void 0){const b=v.array;g=v.version;for(let M=0,y=b.length/3-1;M<y;M+=3){const D=M+0,R=M+1,w=M+2;f.push(D,R,R,w,w,D)}}else return;const p=new(yd(f)?Td:wd)(f,1);p.version=g;const h=r.get(d);h&&t.remove(h),r.set(d,p)}function u(d){const f=r.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function lv(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*a),e.update(m,n,1)}function c(f,m,v){v!==0&&(i.drawElementsInstanced(n,m,r,f*a,v),e.update(m,n,v))}function u(f,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,v);let p=0;for(let h=0;h<v;h++)p+=m[h];e.update(p,n,1)}function d(f,m,v,g){if(v===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<f.length;h++)c(f[h]/a,m[h],g[h]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,g,0,v);let h=0;for(let b=0;b<v;b++)h+=m[b]*g[b];e.update(h,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function cv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function uv(i,t,e){const n=new WeakMap,s=new pe;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let E=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let M=0;m===!0&&(M=1),v===!0&&(M=2),g===!0&&(M=3);let y=o.attributes.position.count*M,D=1;y>t.maxTextureSize&&(D=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const R=new Float32Array(y*D*4*d),w=new Ed(R,y,D,d);w.type=Mn,w.needsUpdate=!0;const P=M*4;for(let x=0;x<d;x++){const L=p[x],z=h[x],B=b[x],V=y*D*4*x;for(let K=0;K<L.count;K++){const q=K*P;m===!0&&(s.fromBufferAttribute(L,K),R[V+q+0]=s.x,R[V+q+1]=s.y,R[V+q+2]=s.z,R[V+q+3]=0),v===!0&&(s.fromBufferAttribute(z,K),R[V+q+4]=s.x,R[V+q+5]=s.y,R[V+q+6]=s.z,R[V+q+7]=0),g===!0&&(s.fromBufferAttribute(B,K),R[V+q+8]=s.x,R[V+q+9]=s.y,R[V+q+10]=s.z,R[V+q+11]=B.itemSize===4?s.w:1)}}f={count:d,texture:w,size:new Ct(y,D)},n.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function hv(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Ud extends Ne{constructor(t,e,n,s,r,a,o,l,c,u=bs){if(u!==bs&&u!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===bs&&(n=Ui),n===void 0&&u===Ds&&(n=Ls),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ke,this.minFilter=l!==void 0?l:Ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Id=new Ne,Gu=new Ud(1,1),Fd=new Ed,Nd=new Jp,Od=new Rd,Wu=[],Xu=[],qu=new Float32Array(16),$u=new Float32Array(9),Yu=new Float32Array(4);function Ks(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Wu[s];if(r===void 0&&(r=new Float32Array(s),Wu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function po(i,t){let e=Xu[t];e===void 0&&(e=new Int32Array(t),Xu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function pv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function mv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function gv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;Yu.set(n),i.uniformMatrix2fv(this.addr,!1,Yu),Te(e,n)}}function vv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;$u.set(n),i.uniformMatrix3fv(this.addr,!1,$u),Te(e,n)}}function _v(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(we(e,n))return;qu.set(n),i.uniformMatrix4fv(this.addr,!1,qu),Te(e,n)}}function xv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Mv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function yv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function Sv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function Ev(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function wv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function Tv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function Av(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gu.compareFunction=Md,r=Gu):r=Id,e.setTexture2D(t||r,s)}function Cv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nd,s)}function Rv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Od,s)}function Pv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fd,s)}function Lv(i){switch(i){case 5126:return dv;case 35664:return fv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return vv;case 35676:return _v;case 5124:case 35670:return xv;case 35667:case 35671:return Mv;case 35668:case 35672:return yv;case 35669:case 35673:return Sv;case 5125:return Ev;case 36294:return bv;case 36295:return wv;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Pv}}function Dv(i,t){i.uniform1fv(this.addr,t)}function Uv(i,t){const e=Ks(t,this.size,2);i.uniform2fv(this.addr,e)}function Iv(i,t){const e=Ks(t,this.size,3);i.uniform3fv(this.addr,e)}function Fv(i,t){const e=Ks(t,this.size,4);i.uniform4fv(this.addr,e)}function Nv(i,t){const e=Ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ov(i,t){const e=Ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function kv(i,t){const e=Ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bv(i,t){i.uniform1iv(this.addr,t)}function zv(i,t){i.uniform2iv(this.addr,t)}function Hv(i,t){i.uniform3iv(this.addr,t)}function Vv(i,t){i.uniform4iv(this.addr,t)}function Gv(i,t){i.uniform1uiv(this.addr,t)}function Wv(i,t){i.uniform2uiv(this.addr,t)}function Xv(i,t){i.uniform3uiv(this.addr,t)}function qv(i,t){i.uniform4uiv(this.addr,t)}function $v(i,t,e){const n=this.cache,s=t.length,r=po(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Id,r[a])}function Yv(i,t,e){const n=this.cache,s=t.length,r=po(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Nd,r[a])}function Kv(i,t,e){const n=this.cache,s=t.length,r=po(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Od,r[a])}function jv(i,t,e){const n=this.cache,s=t.length,r=po(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Fd,r[a])}function Zv(i){switch(i){case 5126:return Dv;case 35664:return Uv;case 35665:return Iv;case 35666:return Fv;case 35674:return Nv;case 35675:return Ov;case 35676:return kv;case 5124:case 35670:return Bv;case 35667:case 35671:return zv;case 35668:case 35672:return Hv;case 35669:case 35673:return Vv;case 5125:return Gv;case 36294:return Wv;case 36295:return Xv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return jv}}class Jv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lv(e.type)}}class Qv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zv(e.type)}}class t_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Qo=/(\w+)(\])?(\[|\.)?/g;function Ku(i,t){i.seq.push(t),i.map[t.id]=t}function e_(i,t,e){const n=i.name,s=n.length;for(Qo.lastIndex=0;;){const r=Qo.exec(n),a=Qo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ku(e,c===void 0?new Jv(o,i,t):new Qv(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new t_(o),Ku(e,d)),e=d}}}class Ha{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);e_(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function ju(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const n_=37297;let i_=0;function s_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Zu=new zt;function r_(i){jt._getMatrix(Zu,jt.workingColorSpace,i);const t=`mat3( ${Zu.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case ho:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ju(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+s_(i.getShaderSource(t),a)}else return s}function a_(i,t){const e=r_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function o_(i,t){let e;switch(t){case sd:e="Linear";break;case rd:e="Reinhard";break;case ad:e="Cineon";break;case od:e="ACESFilmic";break;case ld:e="AgX";break;case cd:e="Neutral";break;case mp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _a=new F;function l_(){jt.getLuminanceCoefficients(_a);const i=_a.x.toFixed(4),t=_a.y.toFixed(4),e=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function u_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function h_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function xr(i){return i!==""}function Qu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function th(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const d_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(i){return i.replace(d_,p_)}const f_=new Map;function p_(i,t){let e=Vt[t];if(e===void 0){const n=f_.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Jl(e)}const m_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eh(i){return i.replace(m_,g_)}function g_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function v_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===nd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function __(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rs:case Ps:t="ENVMAP_TYPE_CUBE";break;case uo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function x_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ps:t="ENVMAP_MODE_REFRACTION";break}return t}function M_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case id:t="ENVMAP_BLENDING_MULTIPLY";break;case fp:t="ENVMAP_BLENDING_MIX";break;case pp:t="ENVMAP_BLENDING_ADD";break}return t}function y_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function S_(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=v_(e),c=__(e),u=x_(e),d=M_(e),f=y_(e),m=c_(e),v=u_(r),g=s.createProgram();let p,h,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(xr).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(xr).join(`
`),h.length>0&&(h+=`
`)):(p=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),h=[nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wn?"#define TONE_MAPPING":"",e.toneMapping!==Wn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Wn?o_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,a_("linearToOutputTexel",e.outputColorSpace),l_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xr).join(`
`)),a=Jl(a),a=Qu(a,e),a=th(a,e),o=Jl(o),o=Qu(o,e),o=th(o,e),a=eh(a),o=eh(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",e.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const M=b+p+a,y=b+h+o,D=ju(s,s.VERTEX_SHADER,M),R=ju(s,s.FRAGMENT_SHADER,y);s.attachShader(g,D),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(L){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(g).trim(),B=s.getShaderInfoLog(D).trim(),V=s.getShaderInfoLog(R).trim();let K=!0,q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,D,R);else{const j=Ju(s,D,"vertex"),U=Ju(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+j+`
`+U)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(B===""||V==="")&&(q=!1);q&&(L.diagnostics={runnable:K,programLog:z,vertexShader:{log:B,prefix:p},fragmentShader:{log:V,prefix:h}})}s.deleteShader(D),s.deleteShader(R),P=new Ha(s,g),E=h_(s,g)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(g,n_)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=D,this.fragmentShader=R,this}let E_=0;class b_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new w_(t),e.set(t,n)),n}}class w_{constructor(t){this.id=E_++,this.code=t,this.usedTimes=0}}function T_(i,t,e,n,s,r,a){const o=new bc,l=new b_,c=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return c.add(E),E===0?"uv":`uv${E}`}function p(E,x,L,z,B){const V=z.fog,K=B.geometry,q=E.isMeshStandardMaterial?z.environment:null,j=(E.isMeshStandardMaterial?e:t).get(E.envMap||q),U=j&&j.mapping===uo?j.image.height:null,J=v[E.type];E.precision!==null&&(m=s.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const ht=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,pt=ht!==void 0?ht.length:0;let Pt=0;K.morphAttributes.position!==void 0&&(Pt=1),K.morphAttributes.normal!==void 0&&(Pt=2),K.morphAttributes.color!==void 0&&(Pt=3);let Nt,$,Z,xt;if(J){const te=Tn[J];Nt=te.vertexShader,$=te.fragmentShader}else Nt=E.vertexShader,$=E.fragmentShader,l.update(E),Z=l.getVertexShaderID(E),xt=l.getFragmentShaderID(E);const ct=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Tt=B.isInstancedMesh===!0,It=B.isBatchedMesh===!0,ie=!!E.map,Wt=!!E.matcap,ce=!!j,I=!!E.aoMap,ve=!!E.lightMap,st=!!E.bumpMap,ot=!!E.normalMap,at=!!E.displacementMap,yt=!!E.emissiveMap,ft=!!E.metalnessMap,T=!!E.roughnessMap,_=E.anisotropy>0,H=E.clearcoat>0,Q=E.dispersion>0,nt=E.iridescence>0,A=E.sheen>0,W=E.transmission>0,tt=_&&!!E.anisotropyMap,et=H&&!!E.clearcoatMap,Dt=H&&!!E.clearcoatNormalMap,rt=H&&!!E.clearcoatRoughnessMap,lt=nt&&!!E.iridescenceMap,Rt=nt&&!!E.iridescenceThicknessMap,Lt=A&&!!E.sheenColorMap,Mt=A&&!!E.sheenRoughnessMap,Kt=!!E.specularMap,Ht=!!E.specularColorMap,re=!!E.specularIntensityMap,N=W&&!!E.transmissionMap,mt=W&&!!E.thicknessMap,Y=!!E.gradientMap,it=!!E.alphaMap,_t=E.alphaTest>0,gt=!!E.alphaHash,Ot=!!E.extensions;let ge=Wn;E.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ge=i.toneMapping);const Le={shaderID:J,shaderType:E.type,shaderName:E.name,vertexShader:Nt,fragmentShader:$,defines:E.defines,customVertexShaderID:Z,customFragmentShaderID:xt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:It,batchingColor:It&&B._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&B.instanceColor!==null,instancingMorph:Tt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:qs,alphaToCoverage:!!E.alphaToCoverage,map:ie,matcap:Wt,envMap:ce,envMapMode:ce&&j.mapping,envMapCubeUVHeight:U,aoMap:I,lightMap:ve,bumpMap:st,normalMap:ot,displacementMap:f&&at,emissiveMap:yt,normalMapObjectSpace:ot&&E.normalMapType===Mp,normalMapTangentSpace:ot&&E.normalMapType===xp,metalnessMap:ft,roughnessMap:T,anisotropy:_,anisotropyMap:tt,clearcoat:H,clearcoatMap:et,clearcoatNormalMap:Dt,clearcoatRoughnessMap:rt,dispersion:Q,iridescence:nt,iridescenceMap:lt,iridescenceThicknessMap:Rt,sheen:A,sheenColorMap:Lt,sheenRoughnessMap:Mt,specularMap:Kt,specularColorMap:Ht,specularIntensityMap:re,transmission:W,transmissionMap:N,thicknessMap:mt,gradientMap:Y,opaque:E.transparent===!1&&E.blending===Es&&E.alphaToCoverage===!1,alphaMap:it,alphaTest:_t,alphaHash:gt,combine:E.combine,mapUv:ie&&g(E.map.channel),aoMapUv:I&&g(E.aoMap.channel),lightMapUv:ve&&g(E.lightMap.channel),bumpMapUv:st&&g(E.bumpMap.channel),normalMapUv:ot&&g(E.normalMap.channel),displacementMapUv:at&&g(E.displacementMap.channel),emissiveMapUv:yt&&g(E.emissiveMap.channel),metalnessMapUv:ft&&g(E.metalnessMap.channel),roughnessMapUv:T&&g(E.roughnessMap.channel),anisotropyMapUv:tt&&g(E.anisotropyMap.channel),clearcoatMapUv:et&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:lt&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&g(E.sheenRoughnessMap.channel),specularMapUv:Kt&&g(E.specularMap.channel),specularColorMapUv:Ht&&g(E.specularColorMap.channel),specularIntensityMapUv:re&&g(E.specularIntensityMap.channel),transmissionMapUv:N&&g(E.transmissionMap.channel),thicknessMapUv:mt&&g(E.thicknessMap.channel),alphaMapUv:it&&g(E.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(ot||_),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!K.attributes.uv&&(ie||it),fog:!!V,useFog:E.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:At,skinning:B.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Pt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:ie&&E.map.isVideoTexture===!0&&jt.getTransfer(E.map.colorSpace)===ee,decodeVideoTextureEmissive:yt&&E.emissiveMap.isVideoTexture===!0&&jt.getTransfer(E.emissiveMap.colorSpace)===ee,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===_n,flipSided:E.side===Ye,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ot&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&E.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(E){const x=[];if(E.shaderID?x.push(E.shaderID):(x.push(E.customVertexShaderID),x.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)x.push(L),x.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(b(x,E),M(x,E),x.push(i.outputColorSpace)),x.push(E.customProgramCacheKey),x.join()}function b(E,x){E.push(x.precision),E.push(x.outputColorSpace),E.push(x.envMapMode),E.push(x.envMapCubeUVHeight),E.push(x.mapUv),E.push(x.alphaMapUv),E.push(x.lightMapUv),E.push(x.aoMapUv),E.push(x.bumpMapUv),E.push(x.normalMapUv),E.push(x.displacementMapUv),E.push(x.emissiveMapUv),E.push(x.metalnessMapUv),E.push(x.roughnessMapUv),E.push(x.anisotropyMapUv),E.push(x.clearcoatMapUv),E.push(x.clearcoatNormalMapUv),E.push(x.clearcoatRoughnessMapUv),E.push(x.iridescenceMapUv),E.push(x.iridescenceThicknessMapUv),E.push(x.sheenColorMapUv),E.push(x.sheenRoughnessMapUv),E.push(x.specularMapUv),E.push(x.specularColorMapUv),E.push(x.specularIntensityMapUv),E.push(x.transmissionMapUv),E.push(x.thicknessMapUv),E.push(x.combine),E.push(x.fogExp2),E.push(x.sizeAttenuation),E.push(x.morphTargetsCount),E.push(x.morphAttributeCount),E.push(x.numDirLights),E.push(x.numPointLights),E.push(x.numSpotLights),E.push(x.numSpotLightMaps),E.push(x.numHemiLights),E.push(x.numRectAreaLights),E.push(x.numDirLightShadows),E.push(x.numPointLightShadows),E.push(x.numSpotLightShadows),E.push(x.numSpotLightShadowsWithMaps),E.push(x.numLightProbes),E.push(x.shadowMapType),E.push(x.toneMapping),E.push(x.numClippingPlanes),E.push(x.numClipIntersection),E.push(x.depthPacking)}function M(E,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),E.push(o.mask)}function y(E){const x=v[E.type];let L;if(x){const z=Tn[x];L=Dr.clone(z.uniforms)}else L=E.uniforms;return L}function D(E,x){let L;for(let z=0,B=u.length;z<B;z++){const V=u[z];if(V.cacheKey===x){L=V,++L.usedTimes;break}}return L===void 0&&(L=new S_(i,x,E,r),u.push(L)),L}function R(E){if(--E.usedTimes===0){const x=u.indexOf(E);u[x]=u[u.length-1],u.pop(),E.destroy()}}function w(E){l.remove(E)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:y,acquireProgram:D,releaseProgram:R,releaseShaderCache:w,programs:u,dispose:P}}function A_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function C_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ih(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,m,v,g,p){let h=i[t];return h===void 0?(h={id:d.id,object:d,geometry:f,material:m,groupOrder:v,renderOrder:d.renderOrder,z:g,group:p},i[t]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=m,h.groupOrder=v,h.renderOrder=d.renderOrder,h.z=g,h.group=p),t++,h}function o(d,f,m,v,g,p){const h=a(d,f,m,v,g,p);m.transmission>0?n.push(h):m.transparent===!0?s.push(h):e.push(h)}function l(d,f,m,v,g,p){const h=a(d,f,m,v,g,p);m.transmission>0?n.unshift(h):m.transparent===!0?s.unshift(h):e.unshift(h)}function c(d,f){e.length>1&&e.sort(d||C_),n.length>1&&n.sort(f||ih),s.length>1&&s.sort(f||ih)}function u(){for(let d=t,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function R_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new sh,i.set(n,[a])):s>=r.length?(a=new sh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function P_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Ut};break;case"SpotLight":e={position:new F,direction:new F,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function L_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let D_=0;function U_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function I_(i){const t=new P_,e=L_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const s=new F,r=new se,a=new se;function o(c){let u=0,d=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let m=0,v=0,g=0,p=0,h=0,b=0,M=0,y=0,D=0,R=0,w=0;c.sort(U_);for(let E=0,x=c.length;E<x;E++){const L=c[E],z=L.color,B=L.intensity,V=L.distance,K=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=z.r*B,d+=z.g*B,f+=z.b*B;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],B);w++}else if(L.isDirectionalLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const j=L.shadow,U=e.get(L);U.shadowIntensity=j.intensity,U.shadowBias=j.bias,U.shadowNormalBias=j.normalBias,U.shadowRadius=j.radius,U.shadowMapSize=j.mapSize,n.directionalShadow[m]=U,n.directionalShadowMap[m]=K,n.directionalShadowMatrix[m]=L.shadow.matrix,b++}n.directional[m]=q,m++}else if(L.isSpotLight){const q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(z).multiplyScalar(B),q.distance=V,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[g]=q;const j=L.shadow;if(L.map&&(n.spotLightMap[D]=L.map,D++,j.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[g]=j.matrix,L.castShadow){const U=e.get(L);U.shadowIntensity=j.intensity,U.shadowBias=j.bias,U.shadowNormalBias=j.normalBias,U.shadowRadius=j.radius,U.shadowMapSize=j.mapSize,n.spotShadow[g]=U,n.spotShadowMap[g]=K,y++}g++}else if(L.isRectAreaLight){const q=t.get(L);q.color.copy(z).multiplyScalar(B),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=q,p++}else if(L.isPointLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const j=L.shadow,U=e.get(L);U.shadowIntensity=j.intensity,U.shadowBias=j.bias,U.shadowNormalBias=j.normalBias,U.shadowRadius=j.radius,U.shadowMapSize=j.mapSize,U.shadowCameraNear=j.camera.near,U.shadowCameraFar=j.camera.far,n.pointShadow[v]=U,n.pointShadowMap[v]=K,n.pointShadowMatrix[v]=L.shadow.matrix,M++}n.point[v]=q,v++}else if(L.isHemisphereLight){const q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(B),q.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[h]=q,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==m||P.pointLength!==v||P.spotLength!==g||P.rectAreaLength!==p||P.hemiLength!==h||P.numDirectionalShadows!==b||P.numPointShadows!==M||P.numSpotShadows!==y||P.numSpotMaps!==D||P.numLightProbes!==w)&&(n.directional.length=m,n.spot.length=g,n.rectArea.length=p,n.point.length=v,n.hemi.length=h,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+D-R,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,P.directionalLength=m,P.pointLength=v,P.spotLength=g,P.rectAreaLength=p,P.hemiLength=h,P.numDirectionalShadows=b,P.numPointShadows=M,P.numSpotShadows=y,P.numSpotMaps=D,P.numLightProbes=w,n.version=D_++)}function l(c,u){let d=0,f=0,m=0,v=0,g=0;const p=u.matrixWorldInverse;for(let h=0,b=c.length;h<b;h++){const M=c[h];if(M.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(M.isSpotLight){const y=n.spot[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),m++}else if(M.isRectAreaLight){const y=n.rectArea[v];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){const y=n.hemi[g];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function rh(i){const t=new I_(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function F_(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new rh(i),t.set(s,[o])):r>=a.length?(o=new rh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class N_ extends Oi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class O_ extends Oi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const k_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B_=`uniform sampler2D shadow_pass;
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
}`;function z_(i,t,e){let n=new Pd;const s=new Ct,r=new Ct,a=new pe,o=new N_({depthPacking:_p}),l=new O_,c={},u=e.maxTextureSize,d={[fi]:Ye,[Ye]:fi,[_n]:_n},f=new le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:k_,fragmentShader:B_}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const v=new Se;v.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ie(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nd;let h=this.type;this.render=function(R,w,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;const E=i.getRenderTarget(),x=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Gn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const B=h!==Hn&&this.type===Hn,V=h===Hn&&this.type!==Hn;for(let K=0,q=R.length;K<q;K++){const j=R[K],U=j.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const J=U.getFrameExtents();if(s.multiply(J),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,U.mapSize.y=r.y)),U.map===null||B===!0||V===!0){const pt=this.type!==Hn?{minFilter:Ke,magFilter:Ke}:{};U.map!==null&&U.map.dispose(),U.map=new Sn(s.x,s.y,pt),U.map.texture.name=j.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();const ht=U.getViewportCount();for(let pt=0;pt<ht;pt++){const Pt=U.getViewport(pt);a.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),z.viewport(a),U.updateMatrices(j,pt),n=U.getFrustum(),y(w,P,U.camera,j,this.type)}U.isPointLightShadow!==!0&&this.type===Hn&&b(U,P),U.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(E,x,L)};function b(R,w){const P=t.update(g);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Sn(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(w,null,P,f,g,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(w,null,P,m,g,null)}function M(R,w,P,E){let x=null;const L=P.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(L!==void 0)x=L;else if(x=P.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const z=x.uuid,B=w.uuid;let V=c[z];V===void 0&&(V={},c[z]=V);let K=V[B];K===void 0&&(K=x.clone(),V[B]=K,w.addEventListener("dispose",D)),x=K}if(x.visible=w.visible,x.wireframe=w.wireframe,E===Hn?x.side=w.shadowSide!==null?w.shadowSide:w.side:x.side=w.shadowSide!==null?w.shadowSide:d[w.side],x.alphaMap=w.alphaMap,x.alphaTest=w.alphaTest,x.map=w.map,x.clipShadows=w.clipShadows,x.clippingPlanes=w.clippingPlanes,x.clipIntersection=w.clipIntersection,x.displacementMap=w.displacementMap,x.displacementScale=w.displacementScale,x.displacementBias=w.displacementBias,x.wireframeLinewidth=w.wireframeLinewidth,x.linewidth=w.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const z=i.properties.get(x);z.light=P}return x}function y(R,w,P,E,x){if(R.visible===!1)return;if(R.layers.test(w.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&x===Hn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,R.matrixWorld);const B=t.update(R),V=R.material;if(Array.isArray(V)){const K=B.groups;for(let q=0,j=K.length;q<j;q++){const U=K[q],J=V[U.materialIndex];if(J&&J.visible){const ht=M(R,J,E,x);R.onBeforeShadow(i,R,w,P,B,ht,U),i.renderBufferDirect(P,null,B,ht,R,U),R.onAfterShadow(i,R,w,P,B,ht,U)}}}else if(V.visible){const K=M(R,V,E,x);R.onBeforeShadow(i,R,w,P,B,K,null),i.renderBufferDirect(P,null,B,K,R,null),R.onAfterShadow(i,R,w,P,B,K,null)}}const z=R.children;for(let B=0,V=z.length;B<V;B++)y(z[B],w,P,E,x)}function D(R){R.target.removeEventListener("dispose",D);for(const P in c){const E=c[P],x=R.target.uuid;x in E&&(E[x].dispose(),delete E[x])}}}const H_={[pl]:ml,[gl]:xl,[vl]:Ml,[Cs]:_l,[ml]:pl,[xl]:gl,[Ml]:vl,[_l]:Cs};function V_(i,t){function e(){let N=!1;const mt=new pe;let Y=null;const it=new pe(0,0,0,0);return{setMask:function(_t){Y!==_t&&!N&&(i.colorMask(_t,_t,_t,_t),Y=_t)},setLocked:function(_t){N=_t},setClear:function(_t,gt,Ot,ge,Le){Le===!0&&(_t*=ge,gt*=ge,Ot*=ge),mt.set(_t,gt,Ot,ge),it.equals(mt)===!1&&(i.clearColor(_t,gt,Ot,ge),it.copy(mt))},reset:function(){N=!1,Y=null,it.set(-1,0,0,0)}}}function n(){let N=!1,mt=!1,Y=null,it=null,_t=null;return{setReversed:function(gt){if(mt!==gt){const Ot=t.get("EXT_clip_control");mt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);const ge=_t;_t=null,this.setClear(ge)}mt=gt},getReversed:function(){return mt},setTest:function(gt){gt?ct(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(gt){Y!==gt&&!N&&(i.depthMask(gt),Y=gt)},setFunc:function(gt){if(mt&&(gt=H_[gt]),it!==gt){switch(gt){case pl:i.depthFunc(i.NEVER);break;case ml:i.depthFunc(i.ALWAYS);break;case gl:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case vl:i.depthFunc(i.EQUAL);break;case _l:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case Ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=gt}},setLocked:function(gt){N=gt},setClear:function(gt){_t!==gt&&(mt&&(gt=1-gt),i.clearDepth(gt),_t=gt)},reset:function(){N=!1,Y=null,it=null,_t=null,mt=!1}}}function s(){let N=!1,mt=null,Y=null,it=null,_t=null,gt=null,Ot=null,ge=null,Le=null;return{setTest:function(te){N||(te?ct(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(te){mt!==te&&!N&&(i.stencilMask(te),mt=te)},setFunc:function(te,dn,Ln){(Y!==te||it!==dn||_t!==Ln)&&(i.stencilFunc(te,dn,Ln),Y=te,it=dn,_t=Ln)},setOp:function(te,dn,Ln){(gt!==te||Ot!==dn||ge!==Ln)&&(i.stencilOp(te,dn,Ln),gt=te,Ot=dn,ge=Ln)},setLocked:function(te){N=te},setClear:function(te){Le!==te&&(i.clearStencil(te),Le=te)},reset:function(){N=!1,mt=null,Y=null,it=null,_t=null,gt=null,Ot=null,ge=null,Le=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},d={},f=new WeakMap,m=[],v=null,g=!1,p=null,h=null,b=null,M=null,y=null,D=null,R=null,w=new Ut(0,0,0),P=0,E=!1,x=null,L=null,z=null,B=null,V=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,j=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(U)[1]),q=j>=1):U.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),q=j>=2);let J=null,ht={};const pt=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),Nt=new pe().fromArray(pt),$=new pe().fromArray(Pt);function Z(N,mt,Y,it){const _t=new Uint8Array(4),gt=i.createTexture();i.bindTexture(N,gt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<Y;Ot++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(mt+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return gt}const xt={};xt[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(Cs),st(!1),ot(cu),ct(i.CULL_FACE),I(Gn);function ct(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function At(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Tt(N,mt){return d[N]!==mt?(i.bindFramebuffer(N,mt),d[N]=mt,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=mt),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function It(N,mt){let Y=m,it=!1;if(N){Y=f.get(mt),Y===void 0&&(Y=[],f.set(mt,Y));const _t=N.textures;if(Y.length!==_t.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Ot=_t.length;gt<Ot;gt++)Y[gt]=i.COLOR_ATTACHMENT0+gt;Y.length=_t.length,it=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,it=!0);it&&i.drawBuffers(Y)}function ie(N){return v!==N?(i.useProgram(N),v=N,!0):!1}const Wt={[Ci]:i.FUNC_ADD,[jf]:i.FUNC_SUBTRACT,[Zf]:i.FUNC_REVERSE_SUBTRACT};Wt[Jf]=i.MIN,Wt[Qf]=i.MAX;const ce={[tp]:i.ZERO,[ep]:i.ONE,[np]:i.SRC_COLOR,[dl]:i.SRC_ALPHA,[lp]:i.SRC_ALPHA_SATURATE,[ap]:i.DST_COLOR,[sp]:i.DST_ALPHA,[ip]:i.ONE_MINUS_SRC_COLOR,[fl]:i.ONE_MINUS_SRC_ALPHA,[op]:i.ONE_MINUS_DST_COLOR,[rp]:i.ONE_MINUS_DST_ALPHA,[cp]:i.CONSTANT_COLOR,[up]:i.ONE_MINUS_CONSTANT_COLOR,[hp]:i.CONSTANT_ALPHA,[dp]:i.ONE_MINUS_CONSTANT_ALPHA};function I(N,mt,Y,it,_t,gt,Ot,ge,Le,te){if(N===Gn){g===!0&&(At(i.BLEND),g=!1);return}if(g===!1&&(ct(i.BLEND),g=!0),N!==Kf){if(N!==p||te!==E){if((h!==Ci||y!==Ci)&&(i.blendEquation(i.FUNC_ADD),h=Ci,y=Ci),te)switch(N){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fe:i.blendFunc(i.ONE,i.ONE);break;case uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fe:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,M=null,D=null,R=null,w.set(0,0,0),P=0,p=N,E=te}return}_t=_t||mt,gt=gt||Y,Ot=Ot||it,(mt!==h||_t!==y)&&(i.blendEquationSeparate(Wt[mt],Wt[_t]),h=mt,y=_t),(Y!==b||it!==M||gt!==D||Ot!==R)&&(i.blendFuncSeparate(ce[Y],ce[it],ce[gt],ce[Ot]),b=Y,M=it,D=gt,R=Ot),(ge.equals(w)===!1||Le!==P)&&(i.blendColor(ge.r,ge.g,ge.b,Le),w.copy(ge),P=Le),p=N,E=!1}function ve(N,mt){N.side===_n?At(i.CULL_FACE):ct(i.CULL_FACE);let Y=N.side===Ye;mt&&(Y=!Y),st(Y),N.blending===Es&&N.transparent===!1?I(Gn):I(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const it=N.stencilWrite;o.setTest(it),it&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),yt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(N){x!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),x=N)}function ot(N){N!==qf?(ct(i.CULL_FACE),N!==L&&(N===cu?i.cullFace(i.BACK):N===$f?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),L=N}function at(N){N!==z&&(q&&i.lineWidth(N),z=N)}function yt(N,mt,Y){N?(ct(i.POLYGON_OFFSET_FILL),(B!==mt||V!==Y)&&(i.polygonOffset(mt,Y),B=mt,V=Y)):At(i.POLYGON_OFFSET_FILL)}function ft(N){N?ct(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function T(N){N===void 0&&(N=i.TEXTURE0+K-1),J!==N&&(i.activeTexture(N),J=N)}function _(N,mt,Y){Y===void 0&&(J===null?Y=i.TEXTURE0+K-1:Y=J);let it=ht[Y];it===void 0&&(it={type:void 0,texture:void 0},ht[Y]=it),(it.type!==N||it.texture!==mt)&&(J!==Y&&(i.activeTexture(Y),J=Y),i.bindTexture(N,mt||xt[N]),it.type=N,it.texture=mt)}function H(){const N=ht[J];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function A(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function W(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(N){Nt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Nt.copy(N))}function Mt(N){$.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),$.copy(N))}function Kt(N,mt){let Y=c.get(mt);Y===void 0&&(Y=new WeakMap,c.set(mt,Y));let it=Y.get(N);it===void 0&&(it=i.getUniformBlockIndex(mt,N.name),Y.set(N,it))}function Ht(N,mt){const it=c.get(mt).get(N);l.get(mt)!==it&&(i.uniformBlockBinding(mt,it,N.__bindingPointIndex),l.set(mt,it))}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},J=null,ht={},d={},f=new WeakMap,m=[],v=null,g=!1,p=null,h=null,b=null,M=null,y=null,D=null,R=null,w=new Ut(0,0,0),P=0,E=!1,x=null,L=null,z=null,B=null,V=null,Nt.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:At,bindFramebuffer:Tt,drawBuffers:It,useProgram:ie,setBlending:I,setMaterial:ve,setFlipSided:st,setCullFace:ot,setLineWidth:at,setPolygonOffset:yt,setScissorTest:ft,activeTexture:T,bindTexture:_,unbindTexture:H,compressedTexImage2D:Q,compressedTexImage3D:nt,texImage2D:lt,texImage3D:Rt,updateUBOMapping:Kt,uniformBlockBinding:Ht,texStorage2D:Dt,texStorage3D:rt,texSubImage2D:A,texSubImage3D:W,compressedTexSubImage2D:tt,compressedTexSubImage3D:et,scissor:Lt,viewport:Mt,reset:re}}function ah(i,t,e,n){const s=G_(n);switch(e){case pd:return i*t;case gd:return i*t;case vd:return i*t*2;case xc:return i*t/s.components*s.byteLength;case Mc:return i*t/s.components*s.byteLength;case _d:return i*t*2/s.components*s.byteLength;case yc:return i*t*2/s.components*s.byteLength;case md:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case Sc:return i*t*4/s.components*s.byteLength;case Na:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ka:case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:case Cl:return Math.max(i,16)*Math.max(t,8)/4;case wl:case Al:return Math.max(i,8)*Math.max(t,8)/2;case Rl:case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case za:case ql:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xd:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Kl:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function G_(i){switch(i){case Yn:case hd:return{byteLength:1,components:1};case Pr:case dd:case Xn:return{byteLength:2,components:1};case vc:case _c:return{byteLength:2,components:4};case Ui:case gc:case Mn:return{byteLength:4,components:1};case fd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function W_(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ct,u=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(T,_){return m?new OffscreenCanvas(T,_):Ka("canvas")}function g(T,_,H){let Q=1;const nt=ft(T);if((nt.width>H||nt.height>H)&&(Q=H/Math.max(nt.width,nt.height)),Q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const A=Math.floor(Q*nt.width),W=Math.floor(Q*nt.height);d===void 0&&(d=v(A,W));const tt=_?v(A,W):d;return tt.width=A,tt.height=W,tt.getContext("2d").drawImage(T,0,0,A,W),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+A+"x"+W+")."),tt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),T;return T}function p(T){return T.generateMipmaps}function h(T){i.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,_,H,Q,nt=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let A=_;if(_===i.RED&&(H===i.FLOAT&&(A=i.R32F),H===i.HALF_FLOAT&&(A=i.R16F),H===i.UNSIGNED_BYTE&&(A=i.R8)),_===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(A=i.R8UI),H===i.UNSIGNED_SHORT&&(A=i.R16UI),H===i.UNSIGNED_INT&&(A=i.R32UI),H===i.BYTE&&(A=i.R8I),H===i.SHORT&&(A=i.R16I),H===i.INT&&(A=i.R32I)),_===i.RG&&(H===i.FLOAT&&(A=i.RG32F),H===i.HALF_FLOAT&&(A=i.RG16F),H===i.UNSIGNED_BYTE&&(A=i.RG8)),_===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(A=i.RG8UI),H===i.UNSIGNED_SHORT&&(A=i.RG16UI),H===i.UNSIGNED_INT&&(A=i.RG32UI),H===i.BYTE&&(A=i.RG8I),H===i.SHORT&&(A=i.RG16I),H===i.INT&&(A=i.RG32I)),_===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(A=i.RGB8UI),H===i.UNSIGNED_SHORT&&(A=i.RGB16UI),H===i.UNSIGNED_INT&&(A=i.RGB32UI),H===i.BYTE&&(A=i.RGB8I),H===i.SHORT&&(A=i.RGB16I),H===i.INT&&(A=i.RGB32I)),_===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(A=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(A=i.RGBA16UI),H===i.UNSIGNED_INT&&(A=i.RGBA32UI),H===i.BYTE&&(A=i.RGBA8I),H===i.SHORT&&(A=i.RGBA16I),H===i.INT&&(A=i.RGBA32I)),_===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(A=i.RGB9_E5),_===i.RGBA){const W=nt?ho:jt.getTransfer(Q);H===i.FLOAT&&(A=i.RGBA32F),H===i.HALF_FLOAT&&(A=i.RGBA16F),H===i.UNSIGNED_BYTE&&(A=W===ee?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(A=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(A=i.RGB5_A1)}return(A===i.R16F||A===i.R32F||A===i.RG16F||A===i.RG32F||A===i.RGBA16F||A===i.RGBA32F)&&t.get("EXT_color_buffer_float"),A}function y(T,_){let H;return T?_===null||_===Ui||_===Ls?H=i.DEPTH24_STENCIL8:_===Mn?H=i.DEPTH32F_STENCIL8:_===Pr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ui||_===Ls?H=i.DEPTH_COMPONENT24:_===Mn?H=i.DEPTH_COMPONENT32F:_===Pr&&(H=i.DEPTH_COMPONENT16),H}function D(T,_){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ke&&T.minFilter!==An?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function R(T){const _=T.target;_.removeEventListener("dispose",R),P(_),_.isVideoTexture&&u.delete(_)}function w(T){const _=T.target;_.removeEventListener("dispose",w),x(_)}function P(T){const _=n.get(T);if(_.__webglInit===void 0)return;const H=T.source,Q=f.get(H);if(Q){const nt=Q[_.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&E(T),Object.keys(Q).length===0&&f.delete(H)}n.remove(T)}function E(T){const _=n.get(T);i.deleteTexture(_.__webglTexture);const H=T.source,Q=f.get(H);delete Q[_.__cacheKey],a.memory.textures--}function x(T){const _=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(_.__webglFramebuffer[Q]))for(let nt=0;nt<_.__webglFramebuffer[Q].length;nt++)i.deleteFramebuffer(_.__webglFramebuffer[Q][nt]);else i.deleteFramebuffer(_.__webglFramebuffer[Q]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Q])}else{if(Array.isArray(_.__webglFramebuffer))for(let Q=0;Q<_.__webglFramebuffer.length;Q++)i.deleteFramebuffer(_.__webglFramebuffer[Q]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Q=0;Q<_.__webglColorRenderbuffer.length;Q++)_.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Q]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const H=T.textures;for(let Q=0,nt=H.length;Q<nt;Q++){const A=n.get(H[Q]);A.__webglTexture&&(i.deleteTexture(A.__webglTexture),a.memory.textures--),n.remove(H[Q])}n.remove(T)}let L=0;function z(){L=0}function B(){const T=L;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),L+=1,T}function V(T){const _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function K(T,_){const H=n.get(T);if(T.isVideoTexture&&at(T),T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){const Q=T.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(H,T,_);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+_)}function q(T,_){const H=n.get(T);if(T.version>0&&H.__version!==T.version){$(H,T,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+_)}function j(T,_){const H=n.get(T);if(T.version>0&&H.__version!==T.version){$(H,T,_);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+_)}function U(T,_){const H=n.get(T);if(T.version>0&&H.__version!==T.version){Z(H,T,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+_)}const J={[El]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[bl]:i.MIRRORED_REPEAT},ht={[Ke]:i.NEAREST,[gp]:i.NEAREST_MIPMAP_NEAREST,[Jr]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Ao]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},pt={[yp]:i.NEVER,[Ap]:i.ALWAYS,[Sp]:i.LESS,[Md]:i.LEQUAL,[Ep]:i.EQUAL,[Tp]:i.GEQUAL,[bp]:i.GREATER,[wp]:i.NOTEQUAL};function Pt(T,_){if(_.type===Mn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===An||_.magFilter===Ao||_.magFilter===Jr||_.magFilter===ci||_.minFilter===An||_.minFilter===Ao||_.minFilter===Jr||_.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,J[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,J[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,J[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ht[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ht[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,pt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ke||_.minFilter!==Jr&&_.minFilter!==ci||_.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Nt(T,_){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",R));const Q=_.source;let nt=f.get(Q);nt===void 0&&(nt={},f.set(Q,nt));const A=V(_);if(A!==T.__cacheKey){nt[A]===void 0&&(nt[A]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),nt[A].usedTimes++;const W=nt[T.__cacheKey];W!==void 0&&(nt[T.__cacheKey].usedTimes--,W.usedTimes===0&&E(_)),T.__cacheKey=A,T.__webglTexture=nt[A].texture}return H}function $(T,_,H){let Q=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Q=i.TEXTURE_3D);const nt=Nt(T,_),A=_.source;e.bindTexture(Q,T.__webglTexture,i.TEXTURE0+H);const W=n.get(A);if(A.version!==W.__version||nt===!0){e.activeTexture(i.TEXTURE0+H);const tt=jt.getPrimaries(jt.workingColorSpace),et=_.colorSpace===li?null:jt.getPrimaries(_.colorSpace),Dt=_.colorSpace===li||tt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let rt=g(_.image,!1,s.maxTextureSize);rt=yt(_,rt);const lt=r.convert(_.format,_.colorSpace),Rt=r.convert(_.type);let Lt=M(_.internalFormat,lt,Rt,_.colorSpace,_.isVideoTexture);Pt(Q,_);let Mt;const Kt=_.mipmaps,Ht=_.isVideoTexture!==!0,re=W.__version===void 0||nt===!0,N=A.dataReady,mt=D(_,rt);if(_.isDepthTexture)Lt=y(_.format===Ds,_.type),re&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,Lt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Lt,rt.width,rt.height,0,lt,Rt,null));else if(_.isDataTexture)if(Kt.length>0){Ht&&re&&e.texStorage2D(i.TEXTURE_2D,mt,Lt,Kt[0].width,Kt[0].height);for(let Y=0,it=Kt.length;Y<it;Y++)Mt=Kt[Y],Ht?N&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Mt.width,Mt.height,lt,Rt,Mt.data):e.texImage2D(i.TEXTURE_2D,Y,Lt,Mt.width,Mt.height,0,lt,Rt,Mt.data);_.generateMipmaps=!1}else Ht?(re&&e.texStorage2D(i.TEXTURE_2D,mt,Lt,rt.width,rt.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,lt,Rt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Lt,rt.width,rt.height,0,lt,Rt,rt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ht&&re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Lt,Kt[0].width,Kt[0].height,rt.depth);for(let Y=0,it=Kt.length;Y<it;Y++)if(Mt=Kt[Y],_.format!==hn)if(lt!==null)if(Ht){if(N)if(_.layerUpdates.size>0){const _t=ah(Mt.width,Mt.height,_.format,_.type);for(const gt of _.layerUpdates){const Ot=Mt.data.subarray(gt*_t/Mt.data.BYTES_PER_ELEMENT,(gt+1)*_t/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,gt,Mt.width,Mt.height,1,lt,Ot)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Mt.width,Mt.height,rt.depth,lt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Lt,Mt.width,Mt.height,rt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Mt.width,Mt.height,rt.depth,lt,Rt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Lt,Mt.width,Mt.height,rt.depth,0,lt,Rt,Mt.data)}else{Ht&&re&&e.texStorage2D(i.TEXTURE_2D,mt,Lt,Kt[0].width,Kt[0].height);for(let Y=0,it=Kt.length;Y<it;Y++)Mt=Kt[Y],_.format!==hn?lt!==null?Ht?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Mt.width,Mt.height,lt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Lt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?N&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Mt.width,Mt.height,lt,Rt,Mt.data):e.texImage2D(i.TEXTURE_2D,Y,Lt,Mt.width,Mt.height,0,lt,Rt,Mt.data)}else if(_.isDataArrayTexture)if(Ht){if(re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Lt,rt.width,rt.height,rt.depth),N)if(_.layerUpdates.size>0){const Y=ah(rt.width,rt.height,_.format,_.type);for(const it of _.layerUpdates){const _t=rt.data.subarray(it*Y/rt.data.BYTES_PER_ELEMENT,(it+1)*Y/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,rt.width,rt.height,1,lt,Rt,_t)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,lt,Rt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,rt.width,rt.height,rt.depth,0,lt,Rt,rt.data);else if(_.isData3DTexture)Ht?(re&&e.texStorage3D(i.TEXTURE_3D,mt,Lt,rt.width,rt.height,rt.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,lt,Rt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,rt.width,rt.height,rt.depth,0,lt,Rt,rt.data);else if(_.isFramebufferTexture){if(re)if(Ht)e.texStorage2D(i.TEXTURE_2D,mt,Lt,rt.width,rt.height);else{let Y=rt.width,it=rt.height;for(let _t=0;_t<mt;_t++)e.texImage2D(i.TEXTURE_2D,_t,Lt,Y,it,0,lt,Rt,null),Y>>=1,it>>=1}}else if(Kt.length>0){if(Ht&&re){const Y=ft(Kt[0]);e.texStorage2D(i.TEXTURE_2D,mt,Lt,Y.width,Y.height)}for(let Y=0,it=Kt.length;Y<it;Y++)Mt=Kt[Y],Ht?N&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,lt,Rt,Mt):e.texImage2D(i.TEXTURE_2D,Y,Lt,lt,Rt,Mt);_.generateMipmaps=!1}else if(Ht){if(re){const Y=ft(rt);e.texStorage2D(i.TEXTURE_2D,mt,Lt,Y.width,Y.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,Rt,rt)}else e.texImage2D(i.TEXTURE_2D,0,Lt,lt,Rt,rt);p(_)&&h(Q),W.__version=A.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Z(T,_,H){if(_.image.length!==6)return;const Q=Nt(T,_),nt=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+H);const A=n.get(nt);if(nt.version!==A.__version||Q===!0){e.activeTexture(i.TEXTURE0+H);const W=jt.getPrimaries(jt.workingColorSpace),tt=_.colorSpace===li?null:jt.getPrimaries(_.colorSpace),et=_.colorSpace===li||W===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);const Dt=_.isCompressedTexture||_.image[0].isCompressedTexture,rt=_.image[0]&&_.image[0].isDataTexture,lt=[];for(let it=0;it<6;it++)!Dt&&!rt?lt[it]=g(_.image[it],!0,s.maxCubemapSize):lt[it]=rt?_.image[it].image:_.image[it],lt[it]=yt(_,lt[it]);const Rt=lt[0],Lt=r.convert(_.format,_.colorSpace),Mt=r.convert(_.type),Kt=M(_.internalFormat,Lt,Mt,_.colorSpace),Ht=_.isVideoTexture!==!0,re=A.__version===void 0||Q===!0,N=nt.dataReady;let mt=D(_,Rt);Pt(i.TEXTURE_CUBE_MAP,_);let Y;if(Dt){Ht&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Kt,Rt.width,Rt.height);for(let it=0;it<6;it++){Y=lt[it].mipmaps;for(let _t=0;_t<Y.length;_t++){const gt=Y[_t];_.format!==hn?Lt!==null?Ht?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,0,0,gt.width,gt.height,Lt,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,Kt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,0,0,gt.width,gt.height,Lt,Mt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,Kt,gt.width,gt.height,0,Lt,Mt,gt.data)}}}else{if(Y=_.mipmaps,Ht&&re){Y.length>0&&mt++;const it=ft(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Kt,it.width,it.height)}for(let it=0;it<6;it++)if(rt){Ht?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,lt[it].width,lt[it].height,Lt,Mt,lt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Kt,lt[it].width,lt[it].height,0,Lt,Mt,lt[it].data);for(let _t=0;_t<Y.length;_t++){const Ot=Y[_t].image[it].image;Ht?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,0,0,Ot.width,Ot.height,Lt,Mt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,Kt,Ot.width,Ot.height,0,Lt,Mt,Ot.data)}}else{Ht?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Lt,Mt,lt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Kt,Lt,Mt,lt[it]);for(let _t=0;_t<Y.length;_t++){const gt=Y[_t];Ht?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,0,0,Lt,Mt,gt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,Kt,Lt,Mt,gt.image[it])}}}p(_)&&h(i.TEXTURE_CUBE_MAP),A.__version=nt.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function xt(T,_,H,Q,nt,A){const W=r.convert(H.format,H.colorSpace),tt=r.convert(H.type),et=M(H.internalFormat,W,tt,H.colorSpace),Dt=n.get(_),rt=n.get(H);if(rt.__renderTarget=_,!Dt.__hasExternalTextures){const lt=Math.max(1,_.width>>A),Rt=Math.max(1,_.height>>A);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,A,et,lt,Rt,_.depth,0,W,tt,null):e.texImage2D(nt,A,et,lt,Rt,0,W,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),ot(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,nt,rt.__webglTexture,0,st(_)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,nt,rt.__webglTexture,A),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(T,_,H){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){const Q=_.depthTexture,nt=Q&&Q.isDepthTexture?Q.type:null,A=y(_.stencilBuffer,nt),W=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=st(_);ot(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,A,_.width,_.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,A,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,A,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,T)}else{const Q=_.textures;for(let nt=0;nt<Q.length;nt++){const A=Q[nt],W=r.convert(A.format,A.colorSpace),tt=r.convert(A.type),et=M(A.internalFormat,W,tt,A.colorSpace),Dt=st(_);H&&ot(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,et,_.width,_.height):ot(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,et,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,et,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(_.depthTexture);Q.__renderTarget=_,(!Q.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),K(_.depthTexture,0);const nt=Q.__webglTexture,A=st(_);if(_.depthTexture.format===bs)ot(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,A):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(_.depthTexture.format===Ds)ot(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,A):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Tt(T){const _=n.get(T),H=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){const Q=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Q){const nt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Q.removeEventListener("dispose",nt)};Q.addEventListener("dispose",nt),_.__depthDisposeCallback=nt}_.__boundDepthTexture=Q}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");At(_.__webglFramebuffer,T)}else if(H){_.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Q]),_.__webglDepthbuffer[Q]===void 0)_.__webglDepthbuffer[Q]=i.createRenderbuffer(),ct(_.__webglDepthbuffer[Q],T,!1);else{const nt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,A=_.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,A),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,A)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ct(_.__webglDepthbuffer,T,!1);else{const Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(T,_,H){const Q=n.get(T);_!==void 0&&xt(Q.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Tt(T)}function ie(T){const _=T.texture,H=n.get(T),Q=n.get(_);T.addEventListener("dispose",w);const nt=T.textures,A=T.isWebGLCubeRenderTarget===!0,W=nt.length>1;if(W||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=_.version,a.memory.textures++),A){H.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer[tt]=[];for(let et=0;et<_.mipmaps.length;et++)H.__webglFramebuffer[tt][et]=i.createFramebuffer()}else H.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer=[];for(let tt=0;tt<_.mipmaps.length;tt++)H.__webglFramebuffer[tt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(W)for(let tt=0,et=nt.length;tt<et;tt++){const Dt=n.get(nt[tt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ot(T)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let tt=0;tt<nt.length;tt++){const et=nt[tt];H.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[tt]);const Dt=r.convert(et.format,et.colorSpace),rt=r.convert(et.type),lt=M(et.internalFormat,Dt,rt,et.colorSpace,T.isXRRenderTarget===!0),Rt=st(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,lt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,H.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(H.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(A){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,_);for(let tt=0;tt<6;tt++)if(_.mipmaps&&_.mipmaps.length>0)for(let et=0;et<_.mipmaps.length;et++)xt(H.__webglFramebuffer[tt][et],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else xt(H.__webglFramebuffer[tt],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);p(_)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(W){for(let tt=0,et=nt.length;tt<et;tt++){const Dt=nt[tt],rt=n.get(Dt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),Pt(i.TEXTURE_2D,Dt),xt(H.__webglFramebuffer,T,Dt,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,0),p(Dt)&&h(i.TEXTURE_2D)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(tt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,Q.__webglTexture),Pt(tt,_),_.mipmaps&&_.mipmaps.length>0)for(let et=0;et<_.mipmaps.length;et++)xt(H.__webglFramebuffer[et],T,_,i.COLOR_ATTACHMENT0,tt,et);else xt(H.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,tt,0);p(_)&&h(tt),e.unbindTexture()}T.depthBuffer&&Tt(T)}function Wt(T){const _=T.textures;for(let H=0,Q=_.length;H<Q;H++){const nt=_[H];if(p(nt)){const A=b(T),W=n.get(nt).__webglTexture;e.bindTexture(A,W),h(A),e.unbindTexture()}}}const ce=[],I=[];function ve(T){if(T.samples>0){if(ot(T)===!1){const _=T.textures,H=T.width,Q=T.height;let nt=i.COLOR_BUFFER_BIT;const A=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=n.get(T),tt=_.length>1;if(tt)for(let et=0;et<_.length;et++)e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,W.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglFramebuffer);for(let et=0;et<_.length;et++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,W.__webglColorRenderbuffer[et]);const Dt=n.get(_[et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,H,Q,0,0,H,Q,nt,i.NEAREST),l===!0&&(ce.length=0,I.length=0,ce.push(i.COLOR_ATTACHMENT0+et),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ce.push(A),I.push(A),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let et=0;et<_.length;et++){e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,W.__webglColorRenderbuffer[et]);const Dt=n.get(_[et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function st(T){return Math.min(s.maxSamples,T.samples)}function ot(T){const _=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function at(T){const _=a.render.frame;u.get(T)!==_&&(u.set(T,_),T.update())}function yt(T,_){const H=T.colorSpace,Q=T.format,nt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==qs&&H!==li&&(jt.getTransfer(H)===ee?(Q!==hn||nt!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),_}function ft(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=z,this.setTexture2D=K,this.setTexture2DArray=q,this.setTexture3D=j,this.setTextureCube=U,this.rebindTextures=It,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=ot}function X_(i,t){function e(n,s=li){let r;const a=jt.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_c)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hd)return i.BYTE;if(n===dd)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===gc)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===Xn)return i.HALF_FLOAT;if(n===pd)return i.ALPHA;if(n===md)return i.RGB;if(n===hn)return i.RGBA;if(n===gd)return i.LUMINANCE;if(n===vd)return i.LUMINANCE_ALPHA;if(n===bs)return i.DEPTH_COMPONENT;if(n===Ds)return i.DEPTH_STENCIL;if(n===xc)return i.RED;if(n===Mc)return i.RED_INTEGER;if(n===_d)return i.RG;if(n===yc)return i.RG_INTEGER;if(n===Sc)return i.RGBA_INTEGER;if(n===Na||n===Oa||n===ka||n===Ba)if(a===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===Tl||n===Al||n===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Pl||n===Ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Pl)return a===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ll)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dl||n===Ul||n===Il||n===Fl||n===Nl||n===Ol||n===kl||n===Bl||n===zl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===za||n===ql||n===$l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===za)return a===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xd||n===Yl||n===Kl||n===jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===za)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class q_ extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class yn extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $_={type:"move"};class tl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const g of t.hand.values()){const p=e.getJointPose(g,n),h=this._getHandJoint(c,g);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,v=.005;c.inputState.pinching&&f>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K_=`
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

}`;class j_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ne,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new le({vertexShader:Y_,fragmentShader:K_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new Ys(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Z_ extends $s{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,m=null,v=null;const g=new j_,p=e.getContextAttributes();let h=null,b=null;const M=[],y=[],D=new Ct;let R=null;const w=new qe;w.viewport=new pe;const P=new qe;P.viewport=new pe;const E=[w,P],x=new q_;let L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Z=M[$];return Z===void 0&&(Z=new tl,M[$]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function($){let Z=M[$];return Z===void 0&&(Z=new tl,M[$]=Z),Z.getGripSpace()},this.getHand=function($){let Z=M[$];return Z===void 0&&(Z=new tl,M[$]=Z),Z.getHandSpace()};function B($){const Z=y.indexOf($.inputSource);if(Z===-1)return;const xt=M[Z];xt!==void 0&&(xt.update($.inputSource,$.frame,c||a),xt.dispatchEvent({type:$.type,data:$.inputSource}))}function V(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",K);for(let $=0;$<M.length;$++){const Z=y[$];Z!==null&&(y[$]=null,M[$].disconnect(Z))}L=null,z=null,g.reset(),t.setRenderTarget(h),m=null,f=null,d=null,s=null,b=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(h=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",V),s.addEventListener("inputsourceschange",K),p.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){const Z={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Sn(m.framebufferWidth,m.framebufferHeight,{format:hn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let Z=null,xt=null,ct=null;p.depth&&(ct=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=p.stencil?Ds:bs,xt=p.stencil?Ls:Ui);const At={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(At),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Sn(f.textureWidth,f.textureHeight,{format:hn,type:Yn,depthTexture:new Ud(f.textureWidth,f.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K($){for(let Z=0;Z<$.removed.length;Z++){const xt=$.removed[Z],ct=y.indexOf(xt);ct>=0&&(y[ct]=null,M[ct].disconnect(xt))}for(let Z=0;Z<$.added.length;Z++){const xt=$.added[Z];let ct=y.indexOf(xt);if(ct===-1){for(let Tt=0;Tt<M.length;Tt++)if(Tt>=y.length){y.push(xt),ct=Tt;break}else if(y[Tt]===null){y[Tt]=xt,ct=Tt;break}if(ct===-1)break}const At=M[ct];At&&At.connect(xt)}}const q=new F,j=new F;function U($,Z,xt){q.setFromMatrixPosition(Z.matrixWorld),j.setFromMatrixPosition(xt.matrixWorld);const ct=q.distanceTo(j),At=Z.projectionMatrix.elements,Tt=xt.projectionMatrix.elements,It=At[14]/(At[10]-1),ie=At[14]/(At[10]+1),Wt=(At[9]+1)/At[5],ce=(At[9]-1)/At[5],I=(At[8]-1)/At[0],ve=(Tt[8]+1)/Tt[0],st=It*I,ot=It*ve,at=ct/(-I+ve),yt=at*-I;if(Z.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(yt),$.translateZ(at),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),At[10]===-1)$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const ft=It+at,T=ie+at,_=st-yt,H=ot+(ct-yt),Q=Wt*ie/T*ft,nt=ce*ie/T*ft;$.projectionMatrix.makePerspective(_,H,Q,nt,ft,T),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function J($,Z){Z===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Z.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Z=$.near,xt=$.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),x.near=P.near=w.near=Z,x.far=P.far=w.far=xt,(L!==x.near||z!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),L=x.near,z=x.far),w.layers.mask=$.layers.mask|2,P.layers.mask=$.layers.mask|4,x.layers.mask=w.layers.mask|P.layers.mask;const ct=$.parent,At=x.cameras;J(x,ct);for(let Tt=0;Tt<At.length;Tt++)J(At[Tt],ct);At.length===2?U(x,w,P):x.projectionMatrix.copy(w.projectionMatrix),ht($,x,ct)};function ht($,Z,xt){xt===null?$.matrix.copy(Z.matrixWorld):($.matrix.copy(xt.matrixWorld),$.matrix.invert(),$.matrix.multiply(Z.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Lr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(x)};let pt=null;function Pt($,Z){if(u=Z.getViewerPose(c||a),v=Z,u!==null){const xt=u.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let ct=!1;xt.length!==x.cameras.length&&(x.cameras.length=0,ct=!0);for(let Tt=0;Tt<xt.length;Tt++){const It=xt[Tt];let ie=null;if(m!==null)ie=m.getViewport(It);else{const ce=d.getViewSubImage(f,It);ie=ce.viewport,Tt===0&&(t.setRenderTargetTextures(b,ce.colorTexture,f.ignoreDepthValues?void 0:ce.depthStencilTexture),t.setRenderTarget(b))}let Wt=E[Tt];Wt===void 0&&(Wt=new qe,Wt.layers.enable(Tt),Wt.viewport=new pe,E[Tt]=Wt),Wt.matrix.fromArray(It.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(It.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(ie.x,ie.y,ie.width,ie.height),Tt===0&&(x.matrix.copy(Wt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ct===!0&&x.cameras.push(Wt)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")){const Tt=d.getDepthInformation(xt[0]);Tt&&Tt.isValid&&Tt.texture&&g.init(t,Tt,s.renderState)}}for(let xt=0;xt<M.length;xt++){const ct=y[xt],At=M[xt];ct!==null&&At!==void 0&&At.update(ct,Z,c||a)}pt&&pt($,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),v=null}const Nt=new Ld;Nt.setAnimationLoop(Pt),this.setAnimationLoop=function($){pt=$},this.dispose=function(){}}}const yi=new Kn,J_=new se;function Q_(i,t){function e(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,Ad(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,b,M,y){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),d(p,h)):h.isMeshPhongMaterial?(r(p,h),u(p,h)):h.isMeshStandardMaterial?(r(p,h),f(p,h),h.isMeshPhysicalMaterial&&m(p,h,y)):h.isMeshMatcapMaterial?(r(p,h),v(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),g(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?l(p,h,b,M):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,e(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Ye&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,e(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Ye&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,e(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,e(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const b=t.get(h),M=b.envMap,y=b.envMapRotation;M&&(p.envMap.value=M,yi.copy(y),yi.x*=-1,yi.y*=-1,yi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),p.envMapRotation.value.setFromMatrix4(J_.makeRotationFromEuler(yi)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,b,M){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*b,p.scale.value=M*.5,h.map&&(p.map.value=h.map,e(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,b){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ye&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,h){h.matcap&&(p.matcap.value=h.matcap)}function g(p,h){const b=t.get(h).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tx(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){const y=M.program;n.uniformBlockBinding(b,y)}function c(b,M){let y=s[b.id];y===void 0&&(v(b),y=u(b),s[b.id]=y,b.addEventListener("dispose",p));const D=M.program;n.updateUBOMapping(b,D);const R=t.render.frame;r[b.id]!==R&&(f(b),r[b.id]=R)}function u(b){const M=d();b.__bindingPointIndex=M;const y=i.createBuffer(),D=b.__size,R=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,D,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const M=s[b.id],y=b.uniforms,D=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let R=0,w=y.length;R<w;R++){const P=Array.isArray(y[R])?y[R]:[y[R]];for(let E=0,x=P.length;E<x;E++){const L=P[E];if(m(L,R,E,D)===!0){const z=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let V=0;for(let K=0;K<B.length;K++){const q=B[K],j=g(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,z+V,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,V),V+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(b,M,y,D){const R=b.value,w=M+"_"+y;if(D[w]===void 0)return typeof R=="number"||typeof R=="boolean"?D[w]=R:D[w]=R.clone(),!0;{const P=D[w];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return D[w]=R,!0}else if(P.equals(R)===!1)return P.copy(R),!0}return!1}function v(b){const M=b.uniforms;let y=0;const D=16;for(let w=0,P=M.length;w<P;w++){const E=Array.isArray(M[w])?M[w]:[M[w]];for(let x=0,L=E.length;x<L;x++){const z=E[x],B=Array.isArray(z.value)?z.value:[z.value];for(let V=0,K=B.length;V<K;V++){const q=B[V],j=g(q),U=y%D,J=U%j.boundary,ht=U+J;y+=J,ht!==0&&D-ht<j.storage&&(y+=D-ht),z.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=j.storage}}}const R=y%D;return R>0&&(y+=D-R),b.__size=y,b.__cache={},this}function g(b){const M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function p(b){const M=b.target;M.removeEventListener("dispose",p);const y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function h(){for(const b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:h}}class ex{constructor(t={}){const{canvas:e=Wp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const v=new Uint32Array(4),g=new Int32Array(4);let p=null,h=null;const b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=Wn,this.toneMappingExposure=1;const y=this;let D=!1,R=0,w=0,P=null,E=-1,x=null;const L=new pe,z=new pe;let B=null;const V=new Ut(0);let K=0,q=e.width,j=e.height,U=1,J=null,ht=null;const pt=new pe(0,0,q,j),Pt=new pe(0,0,q,j);let Nt=!1;const $=new Pd;let Z=!1,xt=!1;const ct=new se,At=new se,Tt=new F,It=new pe,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function ce(){return P===null?U:1}let I=n;function ve(S,O){return e.getContext(S,O)}try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${mc}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",gt,!1),I===null){const O="webgl2";if(I=ve(O,S),I===null)throw ve(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let st,ot,at,yt,ft,T,_,H,Q,nt,A,W,tt,et,Dt,rt,lt,Rt,Lt,Mt,Kt,Ht,re,N;function mt(){st=new av(I),st.init(),Ht=new X_(I,st),ot=new tv(I,st,t,Ht),at=new V_(I,st),ot.reverseDepthBuffer&&f&&at.buffers.depth.setReversed(!0),yt=new cv(I),ft=new A_,T=new W_(I,st,at,ft,ot,Ht,yt),_=new nv(y),H=new rv(y),Q=new gm(I),re=new J0(I,Q),nt=new ov(I,Q,yt,re),A=new hv(I,nt,Q,yt),Lt=new uv(I,ot,T),rt=new ev(ft),W=new T_(y,_,H,st,ot,re,rt),tt=new Q_(y,ft),et=new R_,Dt=new F_(st),Rt=new Z0(y,_,H,at,A,m,l),lt=new z_(y,A,ot),N=new tx(I,yt,ot,at),Mt=new Q0(I,st,yt),Kt=new lv(I,st,yt),yt.programs=W.programs,y.capabilities=ot,y.extensions=st,y.properties=ft,y.renderLists=et,y.shadowMap=lt,y.state=at,y.info=yt}mt();const Y=new Z_(y,I);this.xr=Y,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const S=st.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=st.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(S){S!==void 0&&(U=S,this.setSize(q,j,!1))},this.getSize=function(S){return S.set(q,j)},this.setSize=function(S,O,G=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=S,j=O,e.width=Math.floor(S*U),e.height=Math.floor(O*U),G===!0&&(e.style.width=S+"px",e.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(q*U,j*U).floor()},this.setDrawingBufferSize=function(S,O,G){q=S,j=O,U=G,e.width=Math.floor(S*G),e.height=Math.floor(O*G),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(pt)},this.setViewport=function(S,O,G,X){S.isVector4?pt.set(S.x,S.y,S.z,S.w):pt.set(S,O,G,X),at.viewport(L.copy(pt).multiplyScalar(U).round())},this.getScissor=function(S){return S.copy(Pt)},this.setScissor=function(S,O,G,X){S.isVector4?Pt.set(S.x,S.y,S.z,S.w):Pt.set(S,O,G,X),at.scissor(z.copy(Pt).multiplyScalar(U).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(S){at.setScissorTest(Nt=S)},this.setOpaqueSort=function(S){J=S},this.setTransparentSort=function(S){ht=S},this.getClearColor=function(S){return S.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(S=!0,O=!0,G=!0){let X=0;if(S){let k=!1;if(P!==null){const ut=P.texture.format;k=ut===Sc||ut===yc||ut===Mc}if(k){const ut=P.texture.type,vt=ut===Yn||ut===Ui||ut===Pr||ut===Ls||ut===vc||ut===_c,St=Rt.getClearColor(),Et=Rt.getClearAlpha(),Ft=St.r,kt=St.g,bt=St.b;vt?(v[0]=Ft,v[1]=kt,v[2]=bt,v[3]=Et,I.clearBufferuiv(I.COLOR,0,v)):(g[0]=Ft,g[1]=kt,g[2]=bt,g[3]=Et,I.clearBufferiv(I.COLOR,0,g))}else X|=I.COLOR_BUFFER_BIT}O&&(X|=I.DEPTH_BUFFER_BIT),G&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),et.dispose(),Dt.dispose(),ft.dispose(),_.dispose(),H.dispose(),A.dispose(),re.dispose(),N.dispose(),W.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",eu),Y.removeEventListener("sessionend",nu),mi.stop()};function it(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const S=yt.autoReset,O=lt.enabled,G=lt.autoUpdate,X=lt.needsUpdate,k=lt.type;mt(),yt.autoReset=S,lt.enabled=O,lt.autoUpdate=G,lt.needsUpdate=X,lt.type=k}function gt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ot(S){const O=S.target;O.removeEventListener("dispose",Ot),ge(O)}function ge(S){Le(S),ft.remove(S)}function Le(S){const O=ft.get(S).programs;O!==void 0&&(O.forEach(function(G){W.releaseProgram(G)}),S.isShaderMaterial&&W.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,G,X,k,ut){O===null&&(O=ie);const vt=k.isMesh&&k.matrixWorld.determinant()<0,St=Gf(S,O,G,X,k);at.setMaterial(X,vt);let Et=G.index,Ft=1;if(X.wireframe===!0){if(Et=nt.getWireframeAttribute(G),Et===void 0)return;Ft=2}const kt=G.drawRange,bt=G.attributes.position;let Zt=kt.start*Ft,ae=(kt.start+kt.count)*Ft;ut!==null&&(Zt=Math.max(Zt,ut.start*Ft),ae=Math.min(ae,(ut.start+ut.count)*Ft)),Et!==null?(Zt=Math.max(Zt,0),ae=Math.min(ae,Et.count)):bt!=null&&(Zt=Math.max(Zt,0),ae=Math.min(ae,bt.count));const ue=ae-Zt;if(ue<0||ue===1/0)return;re.setup(k,X,St,G,Et);let We,Jt=Mt;if(Et!==null&&(We=Q.get(Et),Jt=Kt,Jt.setIndex(We)),k.isMesh)X.wireframe===!0?(at.setLineWidth(X.wireframeLinewidth*ce()),Jt.setMode(I.LINES)):Jt.setMode(I.TRIANGLES);else if(k.isLine){let wt=X.linewidth;wt===void 0&&(wt=1),at.setLineWidth(wt*ce()),k.isLineSegments?Jt.setMode(I.LINES):k.isLineLoop?Jt.setMode(I.LINE_LOOP):Jt.setMode(I.LINE_STRIP)}else k.isPoints?Jt.setMode(I.POINTS):k.isSprite&&Jt.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Jt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))Jt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const wt=k._multiDrawStarts,Dn=k._multiDrawCounts,Qt=k._multiDrawCount,fn=Et?Q.get(Et).bytesPerElement:1,Vi=ft.get(X).currentProgram.getUniforms();for(let Je=0;Je<Qt;Je++)Vi.setValue(I,"_gl_DrawID",Je),Jt.render(wt[Je]/fn,Dn[Je])}else if(k.isInstancedMesh)Jt.renderInstances(Zt,ue,k.count);else if(G.isInstancedBufferGeometry){const wt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Dn=Math.min(G.instanceCount,wt);Jt.renderInstances(Zt,ue,Dn)}else Jt.render(Zt,ue)};function te(S,O,G){S.transparent===!0&&S.side===_n&&S.forceSinglePass===!1?(S.side=Ye,S.needsUpdate=!0,Zr(S,O,G),S.side=fi,S.needsUpdate=!0,Zr(S,O,G),S.side=_n):Zr(S,O,G)}this.compile=function(S,O,G=null){G===null&&(G=S),h=Dt.get(G),h.init(O),M.push(h),G.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(h.pushLight(k),k.castShadow&&h.pushShadow(k))}),S!==G&&S.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(h.pushLight(k),k.castShadow&&h.pushShadow(k))}),h.setupLights();const X=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ut=k.material;if(ut)if(Array.isArray(ut))for(let vt=0;vt<ut.length;vt++){const St=ut[vt];te(St,G,k),X.add(St)}else te(ut,G,k),X.add(ut)}),M.pop(),h=null,X},this.compileAsync=function(S,O,G=null){const X=this.compile(S,O,G);return new Promise(k=>{function ut(){if(X.forEach(function(vt){ft.get(vt).currentProgram.isReady()&&X.delete(vt)}),X.size===0){k(S);return}setTimeout(ut,10)}st.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let dn=null;function Ln(S){dn&&dn(S)}function eu(){mi.stop()}function nu(){mi.start()}const mi=new Ld;mi.setAnimationLoop(Ln),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(S){dn=S,Y.setAnimationLoop(S),S===null?mi.stop():mi.start()},Y.addEventListener("sessionstart",eu),Y.addEventListener("sessionend",nu),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,O,P),h=Dt.get(S,M.length),h.init(O),M.push(h),At.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),$.setFromProjectionMatrix(At),xt=this.localClippingEnabled,Z=rt.init(this.clippingPlanes,xt),p=et.get(S,b.length),p.init(),b.push(p),Y.enabled===!0&&Y.isPresenting===!0){const ut=y.xr.getDepthSensingMesh();ut!==null&&To(ut,O,-1/0,y.sortObjects)}To(S,O,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(J,ht),Wt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Wt&&Rt.addToRenderList(p,S),this.info.render.frame++,Z===!0&&rt.beginShadows();const G=h.state.shadowsArray;lt.render(G,S,O),Z===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=p.opaque,k=p.transmissive;if(h.setupLights(),O.isArrayCamera){const ut=O.cameras;if(k.length>0)for(let vt=0,St=ut.length;vt<St;vt++){const Et=ut[vt];su(X,k,S,Et)}Wt&&Rt.render(S);for(let vt=0,St=ut.length;vt<St;vt++){const Et=ut[vt];iu(p,S,Et,Et.viewport)}}else k.length>0&&su(X,k,S,O),Wt&&Rt.render(S),iu(p,S,O);P!==null&&(T.updateMultisampleRenderTarget(P),T.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(y,S,O),re.resetDefaultState(),E=-1,x=null,M.pop(),M.length>0?(h=M[M.length-1],Z===!0&&rt.setGlobalState(y.clippingPlanes,h.state.camera)):h=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function To(S,O,G,X){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)h.pushLight(S),S.castShadow&&h.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||$.intersectsSprite(S)){X&&It.setFromMatrixPosition(S.matrixWorld).applyMatrix4(At);const vt=A.update(S),St=S.material;St.visible&&p.push(S,vt,St,G,It.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||$.intersectsObject(S))){const vt=A.update(S),St=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),It.copy(S.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),It.copy(vt.boundingSphere.center)),It.applyMatrix4(S.matrixWorld).applyMatrix4(At)),Array.isArray(St)){const Et=vt.groups;for(let Ft=0,kt=Et.length;Ft<kt;Ft++){const bt=Et[Ft],Zt=St[bt.materialIndex];Zt&&Zt.visible&&p.push(S,vt,Zt,G,It.z,bt)}}else St.visible&&p.push(S,vt,St,G,It.z,null)}}const ut=S.children;for(let vt=0,St=ut.length;vt<St;vt++)To(ut[vt],O,G,X)}function iu(S,O,G,X){const k=S.opaque,ut=S.transmissive,vt=S.transparent;h.setupLightsView(G),Z===!0&&rt.setGlobalState(y.clippingPlanes,G),X&&at.viewport(L.copy(X)),k.length>0&&jr(k,O,G),ut.length>0&&jr(ut,O,G),vt.length>0&&jr(vt,O,G),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function su(S,O,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[X.id]===void 0&&(h.state.transmissionRenderTarget[X.id]=new Sn(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Xn:Yn,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const ut=h.state.transmissionRenderTarget[X.id],vt=X.viewport||L;ut.setSize(vt.z,vt.w);const St=y.getRenderTarget();y.setRenderTarget(ut),y.getClearColor(V),K=y.getClearAlpha(),K<1&&y.setClearColor(16777215,.5),y.clear(),Wt&&Rt.render(G);const Et=y.toneMapping;y.toneMapping=Wn;const Ft=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),h.setupLightsView(X),Z===!0&&rt.setGlobalState(y.clippingPlanes,X),jr(S,G,X),T.updateMultisampleRenderTarget(ut),T.updateRenderTargetMipmap(ut),st.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let bt=0,Zt=O.length;bt<Zt;bt++){const ae=O[bt],ue=ae.object,We=ae.geometry,Jt=ae.material,wt=ae.group;if(Jt.side===_n&&ue.layers.test(X.layers)){const Dn=Jt.side;Jt.side=Ye,Jt.needsUpdate=!0,ru(ue,G,X,We,Jt,wt),Jt.side=Dn,Jt.needsUpdate=!0,kt=!0}}kt===!0&&(T.updateMultisampleRenderTarget(ut),T.updateRenderTargetMipmap(ut))}y.setRenderTarget(St),y.setClearColor(V,K),Ft!==void 0&&(X.viewport=Ft),y.toneMapping=Et}function jr(S,O,G){const X=O.isScene===!0?O.overrideMaterial:null;for(let k=0,ut=S.length;k<ut;k++){const vt=S[k],St=vt.object,Et=vt.geometry,Ft=X===null?vt.material:X,kt=vt.group;St.layers.test(G.layers)&&ru(St,O,G,Et,Ft,kt)}}function ru(S,O,G,X,k,ut){S.onBeforeRender(y,O,G,X,k,ut),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(y,O,G,X,S,ut),k.transparent===!0&&k.side===_n&&k.forceSinglePass===!1?(k.side=Ye,k.needsUpdate=!0,y.renderBufferDirect(G,O,X,k,S,ut),k.side=fi,k.needsUpdate=!0,y.renderBufferDirect(G,O,X,k,S,ut),k.side=_n):y.renderBufferDirect(G,O,X,k,S,ut),S.onAfterRender(y,O,G,X,k,ut)}function Zr(S,O,G){O.isScene!==!0&&(O=ie);const X=ft.get(S),k=h.state.lights,ut=h.state.shadowsArray,vt=k.state.version,St=W.getParameters(S,k.state,ut,O,G),Et=W.getProgramCacheKey(St);let Ft=X.programs;X.environment=S.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(S.isMeshStandardMaterial?H:_).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Ft===void 0&&(S.addEventListener("dispose",Ot),Ft=new Map,X.programs=Ft);let kt=Ft.get(Et);if(kt!==void 0){if(X.currentProgram===kt&&X.lightsStateVersion===vt)return ou(S,St),kt}else St.uniforms=W.getUniforms(S),S.onBeforeCompile(St,y),kt=W.acquireProgram(St,Et),Ft.set(Et,kt),X.uniforms=St.uniforms;const bt=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(bt.clippingPlanes=rt.uniform),ou(S,St),X.needsLights=Xf(S),X.lightsStateVersion=vt,X.needsLights&&(bt.ambientLightColor.value=k.state.ambient,bt.lightProbe.value=k.state.probe,bt.directionalLights.value=k.state.directional,bt.directionalLightShadows.value=k.state.directionalShadow,bt.spotLights.value=k.state.spot,bt.spotLightShadows.value=k.state.spotShadow,bt.rectAreaLights.value=k.state.rectArea,bt.ltc_1.value=k.state.rectAreaLTC1,bt.ltc_2.value=k.state.rectAreaLTC2,bt.pointLights.value=k.state.point,bt.pointLightShadows.value=k.state.pointShadow,bt.hemisphereLights.value=k.state.hemi,bt.directionalShadowMap.value=k.state.directionalShadowMap,bt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,bt.spotShadowMap.value=k.state.spotShadowMap,bt.spotLightMatrix.value=k.state.spotLightMatrix,bt.spotLightMap.value=k.state.spotLightMap,bt.pointShadowMap.value=k.state.pointShadowMap,bt.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=kt,X.uniformsList=null,kt}function au(S){if(S.uniformsList===null){const O=S.currentProgram.getUniforms();S.uniformsList=Ha.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function ou(S,O){const G=ft.get(S);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function Gf(S,O,G,X,k){O.isScene!==!0&&(O=ie),T.resetTextureUnits();const ut=O.fog,vt=X.isMeshStandardMaterial?O.environment:null,St=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:qs,Et=(X.isMeshStandardMaterial?H:_).get(X.envMap||vt),Ft=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,kt=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),bt=!!G.morphAttributes.position,Zt=!!G.morphAttributes.normal,ae=!!G.morphAttributes.color;let ue=Wn;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ue=y.toneMapping);const We=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Jt=We!==void 0?We.length:0,wt=ft.get(X),Dn=h.state.lights;if(Z===!0&&(xt===!0||S!==x)){const rn=S===x&&X.id===E;rt.setState(X,S,rn)}let Qt=!1;X.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==Dn.state.version||wt.outputColorSpace!==St||k.isBatchedMesh&&wt.batching===!1||!k.isBatchedMesh&&wt.batching===!0||k.isBatchedMesh&&wt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&wt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&wt.instancing===!1||!k.isInstancedMesh&&wt.instancing===!0||k.isSkinnedMesh&&wt.skinning===!1||!k.isSkinnedMesh&&wt.skinning===!0||k.isInstancedMesh&&wt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&wt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&wt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&wt.instancingMorph===!1&&k.morphTexture!==null||wt.envMap!==Et||X.fog===!0&&wt.fog!==ut||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==rt.numPlanes||wt.numIntersection!==rt.numIntersection)||wt.vertexAlphas!==Ft||wt.vertexTangents!==kt||wt.morphTargets!==bt||wt.morphNormals!==Zt||wt.morphColors!==ae||wt.toneMapping!==ue||wt.morphTargetsCount!==Jt)&&(Qt=!0):(Qt=!0,wt.__version=X.version);let fn=wt.currentProgram;Qt===!0&&(fn=Zr(X,O,k));let Vi=!1,Je=!1,Qs=!1;const he=fn.getUniforms(),bn=wt.uniforms;if(at.useProgram(fn.program)&&(Vi=!0,Je=!0,Qs=!0),X.id!==E&&(E=X.id,Je=!0),Vi||x!==S){at.buffers.depth.getReversed()?(ct.copy(S.projectionMatrix),qp(ct),$p(ct),he.setValue(I,"projectionMatrix",ct)):he.setValue(I,"projectionMatrix",S.projectionMatrix),he.setValue(I,"viewMatrix",S.matrixWorldInverse);const Jn=he.map.cameraPosition;Jn!==void 0&&Jn.setValue(I,Tt.setFromMatrixPosition(S.matrixWorld)),ot.logarithmicDepthBuffer&&he.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&he.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),x!==S&&(x=S,Je=!0,Qs=!0)}if(k.isSkinnedMesh){he.setOptional(I,k,"bindMatrix"),he.setOptional(I,k,"bindMatrixInverse");const rn=k.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),he.setValue(I,"boneTexture",rn.boneTexture,T))}k.isBatchedMesh&&(he.setOptional(I,k,"batchingTexture"),he.setValue(I,"batchingTexture",k._matricesTexture,T),he.setOptional(I,k,"batchingIdTexture"),he.setValue(I,"batchingIdTexture",k._indirectTexture,T),he.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&he.setValue(I,"batchingColorTexture",k._colorsTexture,T));const tr=G.morphAttributes;if((tr.position!==void 0||tr.normal!==void 0||tr.color!==void 0)&&Lt.update(k,G,fn),(Je||wt.receiveShadow!==k.receiveShadow)&&(wt.receiveShadow=k.receiveShadow,he.setValue(I,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(bn.envMap.value=Et,bn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(bn.envMapIntensity.value=O.environmentIntensity),Je&&(he.setValue(I,"toneMappingExposure",y.toneMappingExposure),wt.needsLights&&Wf(bn,Qs),ut&&X.fog===!0&&tt.refreshFogUniforms(bn,ut),tt.refreshMaterialUniforms(bn,X,U,j,h.state.transmissionRenderTarget[S.id]),Ha.upload(I,au(wt),bn,T)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ha.upload(I,au(wt),bn,T),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&he.setValue(I,"center",k.center),he.setValue(I,"modelViewMatrix",k.modelViewMatrix),he.setValue(I,"normalMatrix",k.normalMatrix),he.setValue(I,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const rn=X.uniformsGroups;for(let Jn=0,Qn=rn.length;Jn<Qn;Jn++){const lu=rn[Jn];N.update(lu,fn),N.bind(lu,fn)}}return fn}function Wf(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function Xf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,O,G){ft.get(S.texture).__webglTexture=O,ft.get(S.depthTexture).__webglTexture=G;const X=ft.get(S);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=G===void 0,X.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,O){const G=ft.get(S);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,G=0){P=S,R=O,w=G;let X=!0,k=null,ut=!1,vt=!1;if(S){const Et=ft.get(S);if(Et.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(Et.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(Et.__hasExternalTextures)T.rebindTextures(S,ft.get(S.texture).__webglTexture,ft.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const bt=S.depthTexture;if(Et.__boundDepthTexture!==bt){if(bt!==null&&ft.has(bt)&&(S.width!==bt.image.width||S.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}const Ft=S.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(vt=!0);const kt=ft.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(kt[O])?k=kt[O][G]:k=kt[O],ut=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?k=ft.get(S).__webglMultisampledFramebuffer:Array.isArray(kt)?k=kt[G]:k=kt,L.copy(S.viewport),z.copy(S.scissor),B=S.scissorTest}else L.copy(pt).multiplyScalar(U).floor(),z.copy(Pt).multiplyScalar(U).floor(),B=Nt;if(at.bindFramebuffer(I.FRAMEBUFFER,k)&&X&&at.drawBuffers(S,k),at.viewport(L),at.scissor(z),at.setScissorTest(B),ut){const Et=ft.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,Et.__webglTexture,G)}else if(vt){const Et=ft.get(S.texture),Ft=O||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Et.__webglTexture,G||0,Ft)}E=-1},this.readRenderTargetPixels=function(S,O,G,X,k,ut,vt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=ft.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St){at.bindFramebuffer(I.FRAMEBUFFER,St);try{const Et=S.texture,Ft=Et.format,kt=Et.type;if(!ot.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-X&&G>=0&&G<=S.height-k&&I.readPixels(O,G,X,k,Ht.convert(Ft),Ht.convert(kt),ut)}finally{const Et=P!==null?ft.get(P).__webglFramebuffer:null;at.bindFramebuffer(I.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(S,O,G,X,k,ut,vt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=ft.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St){const Et=S.texture,Ft=Et.format,kt=Et.type;if(!ot.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=S.width-X&&G>=0&&G<=S.height-k){at.bindFramebuffer(I.FRAMEBUFFER,St);const bt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,bt),I.bufferData(I.PIXEL_PACK_BUFFER,ut.byteLength,I.STREAM_READ),I.readPixels(O,G,X,k,Ht.convert(Ft),Ht.convert(kt),0);const Zt=P!==null?ft.get(P).__webglFramebuffer:null;at.bindFramebuffer(I.FRAMEBUFFER,Zt);const ae=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Xp(I,ae,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,bt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ut),I.deleteBuffer(bt),I.deleteSync(ae),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,O=null,G=0){S.isTexture!==!0&&(_r("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,S=arguments[1]);const X=Math.pow(2,-G),k=Math.floor(S.image.width*X),ut=Math.floor(S.image.height*X),vt=O!==null?O.x:0,St=O!==null?O.y:0;T.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,vt,St,k,ut),at.unbindTexture()},this.copyTextureToTexture=function(S,O,G=null,X=null,k=0){S.isTexture!==!0&&(_r("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,S=arguments[1],O=arguments[2],k=arguments[3]||0,G=null);let ut,vt,St,Et,Ft,kt,bt,Zt,ae;const ue=S.isCompressedTexture?S.mipmaps[k]:S.image;G!==null?(ut=G.max.x-G.min.x,vt=G.max.y-G.min.y,St=G.isBox3?G.max.z-G.min.z:1,Et=G.min.x,Ft=G.min.y,kt=G.isBox3?G.min.z:0):(ut=ue.width,vt=ue.height,St=ue.depth||1,Et=0,Ft=0,kt=0),X!==null?(bt=X.x,Zt=X.y,ae=X.z):(bt=0,Zt=0,ae=0);const We=Ht.convert(O.format),Jt=Ht.convert(O.type);let wt;O.isData3DTexture?(T.setTexture3D(O,0),wt=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(T.setTexture2DArray(O,0),wt=I.TEXTURE_2D_ARRAY):(T.setTexture2D(O,0),wt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);const Dn=I.getParameter(I.UNPACK_ROW_LENGTH),Qt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),fn=I.getParameter(I.UNPACK_SKIP_PIXELS),Vi=I.getParameter(I.UNPACK_SKIP_ROWS),Je=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ue.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ue.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Et),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ft),I.pixelStorei(I.UNPACK_SKIP_IMAGES,kt);const Qs=S.isDataArrayTexture||S.isData3DTexture,he=O.isDataArrayTexture||O.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const bn=ft.get(S),tr=ft.get(O),rn=ft.get(bn.__renderTarget),Jn=ft.get(tr.__renderTarget);at.bindFramebuffer(I.READ_FRAMEBUFFER,rn.__webglFramebuffer),at.bindFramebuffer(I.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let Qn=0;Qn<St;Qn++)Qs&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ft.get(S).__webglTexture,k,kt+Qn),S.isDepthTexture?(he&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ft.get(O).__webglTexture,k,ae+Qn),I.blitFramebuffer(Et,Ft,ut,vt,bt,Zt,ut,vt,I.DEPTH_BUFFER_BIT,I.NEAREST)):he?I.copyTexSubImage3D(wt,k,bt,Zt,ae+Qn,Et,Ft,ut,vt):I.copyTexSubImage2D(wt,k,bt,Zt,ae+Qn,Et,Ft,ut,vt);at.bindFramebuffer(I.READ_FRAMEBUFFER,null),at.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else he?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(wt,k,bt,Zt,ae,ut,vt,St,We,Jt,ue.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(wt,k,bt,Zt,ae,ut,vt,St,We,ue.data):I.texSubImage3D(wt,k,bt,Zt,ae,ut,vt,St,We,Jt,ue):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,k,bt,Zt,ut,vt,We,Jt,ue.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,k,bt,Zt,ue.width,ue.height,We,ue.data):I.texSubImage2D(I.TEXTURE_2D,k,bt,Zt,ut,vt,We,Jt,ue);I.pixelStorei(I.UNPACK_ROW_LENGTH,Dn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Qt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,fn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Vi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Je),k===0&&O.generateMipmaps&&I.generateMipmap(wt),at.unbindTexture()},this.copyTextureToTexture3D=function(S,O,G=null,X=null,k=0){return S.isTexture!==!0&&(_r("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,X=arguments[1]||null,S=arguments[2],O=arguments[3],k=arguments[4]||0),_r('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,O,G,X,k)},this.initRenderTarget=function(S){ft.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),at.unbindTexture()},this.resetState=function(){R=0,w=0,P=null,at.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}class mo extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class nx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zl,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ke=new F;class ja{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=xn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),n=ne(n,this.array),s=ne(s,this.array),r=ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Yt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ja(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ac extends Oi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let is;const rr=new F,ss=new F,rs=new F,as=new Ct,ar=new Ct,kd=new se,xa=new F,or=new F,Ma=new F,oh=new Ct,el=new Ct,lh=new Ct;class Bd extends Oe{constructor(t=new Ac){if(super(),this.isSprite=!0,this.type="Sprite",is===void 0){is=new Se;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new nx(e,5);is.setIndex([0,1,2,0,2,3]),is.setAttribute("position",new ja(n,3,0,!1)),is.setAttribute("uv",new ja(n,2,3,!1))}this.geometry=is,this.material=t,this.center=new Ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ss.setFromMatrixScale(this.matrixWorld),kd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ss.multiplyScalar(-rs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;ya(xa.set(-.5,-.5,0),rs,a,ss,s,r),ya(or.set(.5,-.5,0),rs,a,ss,s,r),ya(Ma.set(.5,.5,0),rs,a,ss,s,r),oh.set(0,0),el.set(1,0),lh.set(1,1);let o=t.ray.intersectTriangle(xa,or,Ma,!1,rr);if(o===null&&(ya(or.set(-.5,.5,0),rs,a,ss,s,r),el.set(0,1),o=t.ray.intersectTriangle(xa,Ma,or,!1,rr),o===null))return;const l=t.ray.origin.distanceTo(rr);l<t.near||l>t.far||e.push({distance:l,point:rr.clone(),uv:ln.getInterpolation(rr,xa,or,Ma,oh,el,lh,new Ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ya(i,t,e,n,s,r){as.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ar.x=r*as.x-s*as.y,ar.y=s*as.x+r*as.y):ar.copy(as),i.copy(t),i.x+=ar.x,i.y+=ar.y,i.applyMatrix4(kd)}class zd extends Ne{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ke,u=Ke,d,f){super(null,a,o,l,c,u,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Za extends Yt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const os=new se,ch=new se,Sa=[],uh=new Ni,ix=new se,lr=new Ie,cr=new pi;class sx extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Za(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ix)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),uh.copy(t.boundingBox).applyMatrix4(os),this.boundingBox.union(uh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),cr.copy(t.boundingSphere).applyMatrix4(os),this.boundingSphere.union(cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),t.ray.intersectsSphere(cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,os),ch.multiplyMatrices(n,os),lr.matrixWorld=ch,lr.raycast(t,Sa);for(let a=0,o=Sa.length;a<o;a++){const l=Sa[a];l.instanceId=r,l.object=this,e.push(l)}Sa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Za(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zd(new Float32Array(s*this.count),s,this.count,xc,Mn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class rx extends Oi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ja=new F,Qa=new F,hh=new se,ur=new fo,Ea=new pi,nl=new F,dh=new F;class ax extends Oe{constructor(t=new Se,e=new rx){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ja.fromBufferAttribute(e,s-1),Qa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ja.distanceTo(Qa);t.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,t.ray.intersectsSphere(Ea)===!1)return;hh.copy(s).invert(),ur.copy(t.ray).applyMatrix4(hh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const m=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let g=m,p=v-1;g<p;g+=c){const h=u.getX(g),b=u.getX(g+1),M=ba(this,t,ur,l,h,b);M&&e.push(M)}if(this.isLineLoop){const g=u.getX(v-1),p=u.getX(m),h=ba(this,t,ur,l,g,p);h&&e.push(h)}}else{const m=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let g=m,p=v-1;g<p;g+=c){const h=ba(this,t,ur,l,g,g+1);h&&e.push(h)}if(this.isLineLoop){const g=ba(this,t,ur,l,v-1,m);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ba(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(Ja.fromBufferAttribute(a,s),Qa.fromBufferAttribute(a,r),e.distanceSqToSegment(Ja,Qa,nl,dh)>n)return;nl.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(nl);if(!(l<t.near||l>t.far))return{distance:l,point:dh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const fh=new F,ph=new F;class ox extends ax{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)fh.fromBufferAttribute(e,s),ph.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+fh.distanceTo(ph);t.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class lx extends Oi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const mh=new se,Ql=new fo,wa=new pi,Ta=new F;class Gr extends Oe{constructor(t=new Se,e=new lx){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,t.ray.intersectsSphere(wa)===!1)return;mh.copy(s).invert(),Ql.copy(t.ray).applyMatrix4(mh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let v=f,g=m;v<g;v++){const p=c.getX(v);Ta.fromBufferAttribute(d,p),gh(Ta,p,l,s,t,e,this)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=f,g=m;v<g;v++)Ta.fromBufferAttribute(d,v),gh(Ta,v,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function gh(i,t,e,n,s,r,a){const o=Ql.distanceSqToPoint(i);if(o<e){const l=new F;Ql.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Hd extends Ne{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cc extends Se{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],d=[],f=[],m=[];let v=0;const g=[],p=n/2;let h=0;b(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new je(d,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(m,2));function b(){const y=new F,D=new F;let R=0;const w=(e-t)/n;for(let P=0;P<=r;P++){const E=[],x=P/r,L=x*(e-t)+t;for(let z=0;z<=s;z++){const B=z/s,V=B*l+o,K=Math.sin(V),q=Math.cos(V);D.x=L*K,D.y=-x*n+p,D.z=L*q,d.push(D.x,D.y,D.z),y.set(K,w,q).normalize(),f.push(y.x,y.y,y.z),m.push(B,1-x),E.push(v++)}g.push(E)}for(let P=0;P<s;P++)for(let E=0;E<r;E++){const x=g[E][P],L=g[E+1][P],z=g[E+1][P+1],B=g[E][P+1];(t>0||E!==0)&&(u.push(x,L,B),R+=3),(e>0||E!==r-1)&&(u.push(L,z,B),R+=3)}c.addGroup(h,R,0),h+=R}function M(y){const D=v,R=new Ct,w=new F;let P=0;const E=y===!0?t:e,x=y===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,p*x,0),f.push(0,x,0),m.push(.5,.5),v++;const L=v;for(let z=0;z<=s;z++){const V=z/s*l+o,K=Math.cos(V),q=Math.sin(V);w.x=E*q,w.y=p*x,w.z=E*K,d.push(w.x,w.y,w.z),f.push(0,x,0),R.x=K*.5+.5,R.y=q*.5*x+.5,m.push(R.x,R.y),v++}for(let z=0;z<s;z++){const B=D+z,V=L+z;y===!0?u.push(V,V+1,B):u.push(V+1,V,B),P+=3}c.addGroup(h,P,y===!0?1:2),h+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cx extends le{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Vd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=vh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function vh(){return performance.now()}const _h=new se;class Gd{constructor(t,e,n=0,s=1/0){this.ray=new fo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new bc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _h.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_h),this}intersectObject(t,e=!0,n=[]){return tc(t,this,n,e),n.sort(xh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)tc(t[s],this,n,e);return n.sort(xh),n}}function xh(i,t){return i.distance-t.distance}function tc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)tc(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mc);const Wd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class js{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ux=new Dd(-1,1,1,-1,0,1);class hx extends Se{constructor(){super(),this.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new je([0,2,0,0,2,0],2))}}const dx=new hx;class Rc{constructor(t){this._mesh=new Ie(dx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ux)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Xd extends js{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Dr.clone(t.uniforms),this.material=new le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Rc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Mh extends js{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class fx extends js{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class px{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Ct);this._width=n.width,this._height=n.height,e=new Sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xd(Wd),this.copyPass.material.blending=Gn,this.clock=new Vd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Mh!==void 0&&(a instanceof Mh?n=!0:a instanceof fx&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class go extends js{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ut}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const mx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Is extends js{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Ct(t.x,t.y):new Ct(256,256),this.clearColor=new Ut(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Sn(r,a,{type:Xn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new Sn(r,a,{type:Xn});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const m=new Sn(r,a,{type:Xn});m.texture.name="UnrealBloomPass.v"+d,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),a=Math.round(a/2)}const o=mx;this.highPassUniforms=Dr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new le({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Ct(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=Wd;this.copyUniforms=Dr.clone(u.uniforms),this.blendMaterial=new le({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Fe,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ut,this.oldClearAlpha=1,this.basic=new wc,this.fsQuad=new Rc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ct(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Is.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Is.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Ct(.5,.5)},direction:{value:new Ct(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Is.BlurDirectionX=new Ct(1,0);Is.BlurDirectionY=new Ct(0,1);const gx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class vx extends js{constructor(){super();const t=gx;this.uniforms=Dr.clone(t.uniforms),this.material=new cx({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Rc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},jt.getTransfer(this._outputColorSpace)===ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===sd?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===rd?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ad?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===od?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ld?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===cd&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const hi=-5.2,Fs=12.5,_x=.16,xx=.45,Mx=4.6,yx=3,Sx=0,qd=.6,$d=.42,Ii={value:8},Yd=`
  const float RISE = ${_x.toFixed(4)};
  const float OMEGA = ${xx.toFixed(4)};
  const float TWIST = ${Mx.toFixed(4)};
  const float KK = ${yx.toFixed(4)};
  const float ZQ = ${qd.toFixed(4)};
  uniform float uMouth;
  float funnelF(float t) { float a = 1.0 - t; return t + KK * (1.0 - a * a * a * a) / 4.0; }
  float funnelRadius(float t) { return 0.04 + 0.3 * t + uMouth * pow(t, 1.6); }
  // orbit speed for idea comets (faster near the tip)
  float funnelOmega(float t) { float a = 1.0 - t; return 0.7 + 2.2 * a * a; }
  vec3 funnelCenter(float t, float time) {
    // a curved horn: the upper body bends and flares out to the right, swaying slowly
    float m = uMouth / 8.0;
    float sway = (sin(time * 0.32 + t * 2.2) * 0.45 * t * m + sin(time * 0.85 + t * 5.0) * 0.1 * (1.0 - t));
    return vec3(
      ${$d.toFixed(3)} * uMouth * pow(t, 2.2) + sway,
      0.0,
      (0.6 * t * t + cos(time * 0.27 + t * 2.0) * 0.3 * t) * m
    );
  }
  vec3 palette(float t) {
    vec3 c = vec3(1.0);                                                // white-hot tip
    c = mix(c, vec3(1.0, 0.2, 0.55),  smoothstep(0.0, 0.035, t));     // pink
    c = mix(c, vec3(1.0, 0.06, 0.05), smoothstep(0.035, 0.08, t));    // red
    c = mix(c, vec3(1.0, 0.42, 0.0),  smoothstep(0.08, 0.14, t));     // orange
    c = mix(c, vec3(1.0, 0.9, 0.0),   smoothstep(0.14, 0.24, t));     // yellow
    c = mix(c, vec3(0.55, 1.0, 0.0),  smoothstep(0.24, 0.36, t));     // yellow-green
    c = mix(c, vec3(0.05, 1.0, 0.12), smoothstep(0.36, 0.48, t));     // green
    c = mix(c, vec3(0.0, 1.0, 0.6),   smoothstep(0.62, 0.74, t));     // green-cyan
    c = mix(c, vec3(0.0, 0.85, 1.0),  smoothstep(0.74, 0.86, t));     // cyan
    c = mix(c, vec3(0.1, 0.3, 1.0),   smoothstep(0.86, 1.0, t));      // blue
    return c;
  }
`;function Ex(i){return .04+.3*i+Ii.value*Math.pow(i,1.6)}function bx(i){const t=1-i;return .7+2.2*t*t}function vo(i,t,e){const n=Ii.value/8,s=Math.sin(t*.32+i*2.2)*.45*i*n+Math.sin(t*.85+i*5)*.1*(1-i);return e.x=$d*Ii.value*Math.pow(i,2.2)+s,e.y=0,e.z=(.6*i*i+Math.cos(t*.27+i*2)*.3*i)*n,e}const kn=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Bn=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];function Kd(i){let t=[1,1,1];return t=Bn(t,[1,.2,.55],kn(0,.035,i)),t=Bn(t,[1,.06,.05],kn(.035,.08,i)),t=Bn(t,[1,.42,0],kn(.08,.14,i)),t=Bn(t,[1,.9,0],kn(.14,.24,i)),t=Bn(t,[.55,1,0],kn(.24,.36,i)),t=Bn(t,[.05,1,.12],kn(.36,.48,i)),t=Bn(t,[0,1,.6],kn(.62,.74,i)),t=Bn(t,[0,.85,1],kn(.74,.86,i)),t=Bn(t,[.1,.3,1],kn(.86,1,i)),t}function to(i,t=1){const[e,n,s]=Kd(i),r=a=>Math.round(Math.min(255,(.2+.8*a)*255));return`rgba(${r(e)}, ${r(n)}, ${r(s)}, ${t})`}let ls=null;function Zs(){if(ls)return ls;const i=64,t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d"),n=e.createRadialGradient(i/2,i/2,0,i/2,i/2,i/2);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.18,"rgba(255,255,255,0.85)"),n.addColorStop(.45,"rgba(255,255,255,0.28)"),n.addColorStop(.75,"rgba(255,255,255,0.06)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,i,i),ls=new Hd(t),ls.minFilter=ci,ls.generateMipmaps=!0,ls}const Wr=`
  uniform sampler2D uSprite;
  float spriteMask() { return texture2D(uSprite, gl_PointCoord).a; }
  vec3 safeColor(vec3 c) { return clamp(c, 0.0, 32.0); }
`,Pi=12,il=24,wx=`
  uniform float uPhase;
  uniform float uTime;
  uniform float uTrailLen;
  uniform float uScale;
  uniform vec2  uRes;
  uniform float uWidth;
  uniform float uGrow;
  uniform float uPulse;
  uniform float uDensity;
  uniform float uSparkA;
  uniform float uRimA;
  uniform float uLinePx;
  uniform float uSparkScale;
  uniform float uFade;       // whole-tornado fade (cross-fades)
  uniform float uCount;      // brightness compensation when fewer particles are drawn
  uniform vec3  uCamVel;     // camera velocity (world units / s) for motion blur
  uniform float uBlur;       // motion blur exposure (s)
  uniform float uGain;       // extra brightness while the camera is inside the funnel
  // interaction (CSS px, origin at screen centre, y up)
  uniform float uInteract;
  uniform float uPx;         // device px per CSS px
  uniform vec2  uPointer;
  uniform float uPush;       // repulsion strength (spring driven: overshoots a little)
  uniform vec4  uWake[4];    // recent pointer path: xy position, zw velocity (decaying)
  uniform vec4  uShock[2];   // xy centre, z age (s), w strength

  attribute vec4 aData;      // x: angle, y: start height / spark phase, z: radius jitter, w: speed jitter
  attribute vec2 aRib;       // x: segment 0..SEG (0 = head), y: side -1 / +1
  attribute float aKind;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vSide;

  ${Yd}

  float hash(float n) { return fract(sin(n) * 43758.5453123); }

  float gShockGlow;

  // Screen-space displacement of a streak sample by the pointer:
  // repulsion around the cursor, a swirling wake behind fast moves, shockwaves.
  vec2 disturb(vec2 sp, float seed) {
    vec2 off = vec2(0.0);
    const float R = 120.0;
    vec2 d = sp - uPointer;
    float r2 = dot(d, d);
    off += d * inversesqrt(r2 + 1.0) * (0.5 * R) * exp(-r2 / (R * R)) * uPush;

    for (int i = 0; i < 4; i++) {
      vec4 w = uWake[i];
      vec2 dw = sp - w.xy;
      float fw = exp(-dot(dw, dw) / (170.0 * 170.0));
      float v = length(w.zw);
      off += w.zw * 0.05 * fw;                                   // dragged along
      float side = sign(w.z * dw.y - w.w * dw.x);                // counter-rotating pair
      off += vec2(-dw.y, dw.x) * side * min(v * 0.00018, 0.6) * fw;
    }

    for (int i = 0; i < 2; i++) {
      vec4 sh = uShock[i];
      if (sh.w <= 0.0) continue;
      vec2 ds = sp - sh.xy;
      float dist = length(ds) + 1e-3;
      const float SPEED = 1100.0;
      float ring = exp(-pow((dist - sh.z * SPEED) / 46.0, 2.0));
      float after = sh.z - dist / SPEED;                          // time since the ring passed
      float scatter = after > 0.0 ? (1.0 - exp(-after * 22.0)) * exp(-after * 3.2) : 0.0;
      float reach = exp(-dist / 700.0);
      float a = (hash(seed) - 0.5) * 1.4;
      vec2 dir = ds / dist;
      dir = vec2(dir.x * cos(a) - dir.y * sin(a), dir.x * sin(a) + dir.y * cos(a));
      off += dir * sh.w * reach * (ring * 26.0 + scatter * 90.0 * (0.4 + 0.6 * hash(seed * 1.7)));
      gShockGlow += ring * sh.w * reach * exp(-sh.z * 1.2);
    }
    float m = length(off);
    return m > 170.0 ? off * (170.0 / m) : off;
  }

  vec3 path(float back, out float tOut, out float vis) {
    float a0 = aData.x;
    float rj = aData.z;
    float sj = aData.w;
    float time = uTime - back;
    float grow = 1.0 + 0.1 * uGrow;
    vis = 1.0;

    if (aKind > 1.5 && aKind < 2.5) {
      // spark: ballistic burst from the tip, outward and downward
      float rate = 0.55 * sj;
      float sHead = fract(aData.y + uPhase * rate);
      float s = sHead - back * rate;
      vis = step(0.0, s) * smoothstep(0.0, 0.04, s) * pow(1.0 - clamp(s, 0.0, 1.0), 1.6);
      s = max(s, 0.0);
      float life = s / rate;                        // seconds since launch
      float elev = mix(-0.15, -1.1, hash(a0 * 3.1));  // mostly downward
      float spd = 2.2 + 3.2 * hash(a0 * 9.7 + rj);
      vec3 dir = normalize(vec3(cos(a0), elev, sin(a0) * 0.8));
      vec3 tip = funnelCenter(0.0, uTime) + vec3(0.0, ${hi.toFixed(3)}, 0.0);
      tOut = s;
      return tip + (dir * spd * life + vec3(0.0, -1.6 * life * life, 0.0)) * uSparkScale;
    }

    float P = uPhase - back;

    if (aKind > 2.5) {
      // rim: fast swirl around the mouth opening
      float t = 0.99 + 0.02 * rj;
      float ang = a0 + 0.75 * P * sj;
      float r = funnelRadius(t) * grow * (1.0 + 0.1 * rj + 0.03 * sin(ang * 3.0 + time));
      vec3 c = funnelCenter(t, time);
      float y = ${hi.toFixed(3)} + ${Fs.toFixed(3)} * t + 0.4 * sin(ang * 2.0 + a0 * 7.0 + time * 0.7) + 0.3 * rj;
      tOut = 1.0;
      return c + vec3(cos(ang) * r, y, sin(ang) * r * ZQ);
    }

    // body: stream down the horn on a steep helix. u runs uniformly; t = u^0.55
    // spends longer near the wide mouth (so it stays dense) and rushes down the tip.
    float u = fract(aData.y - RISE * 0.7 * P * (0.8 + 0.4 * hash(a0 * 13.1 + rj)));
    float t = pow(u, 0.55);
    float ang = a0 + OMEGA * P * sj + TWIST * funnelF(t);
    float r = funnelRadius(t) * grow * (1.0 + 0.12 * rj);
    vec3 c = funnelCenter(t, time);
    float y = ${hi.toFixed(3)} + ${Fs.toFixed(3)} * t;
    vis = smoothstep(0.0, 0.02, u) * (1.0 - smoothstep(0.93, 1.0, u));
    tOut = t;
    return c + vec3(cos(ang) * r, y, sin(ang) * r * ZQ);
  }

  void main() {
    float k = aRib.x / ${Pi.toFixed(1)};             // 0 head .. 1 tail
    float h1 = hash(aData.x * 7.31 + aData.z);
    float len = uTrailLen * (0.6 + 0.8 * h1);
    if (aKind > 1.5 && aKind < 2.5) len = 0.16;
    if (aKind > 2.5) len = uTrailLen * (0.5 + 0.9 * h1);
    float back = k * len;
    float eps = len / ${Pi.toFixed(1)} * 0.5;

    float t, vis, t2, vis2;
    vec3 p0 = path(back, t, vis);
    vec3 p1 = path(back + eps, t2, vis2);
    // camera motion blur: a trail sample from 'back' ago is drawn where it was
    // relative to the moving camera, so fast flight stretches streaks into speed lines
    float kb = back / max(len, 1e-4);
    p0 += uCamVel * (uBlur * kb);
    p1 += uCamVel * (uBlur * (kb + eps / max(len, 1e-4)));

    vec4 c0 = projectionMatrix * modelViewMatrix * vec4(p0, 1.0);
    vec4 c1 = projectionMatrix * modelViewMatrix * vec4(p1, 1.0);
    vSide = aRib.y;
    // at / behind the camera (during the dive): emit the true clip position with
    // no screen-space offset so the GPU clips the ribbon correctly, and fade out
    if (c0.w < 0.05 || c1.w < 0.05) {
      gl_Position = c0;
      vColor = vec3(0.0);
      vAlpha = 0.0;
      return;
    }
    float nearFade = smoothstep(0.15, 1.2, c0.w);
    vec2 s0 = c0.xy / c0.w * uRes * 0.5;
    vec2 s1 = c1.xy / c1.w * uRes * 0.5;

    // pointer / touch field, evaluated in CSS pixels on screen
    gShockGlow = 0.0;
    if (uInteract > 0.001) {
      float seed = aData.x * 13.7 + aData.z * 5.3 + aData.y;
      vec2 o0 = disturb(s0 / uPx, seed);
      float g0 = gShockGlow;
      vec2 o1 = disturb(s1 / uPx, seed);
      gShockGlow = g0 * uInteract;
      s0 += o0 * uPx * uInteract;
      s1 += o1 * uPx * uInteract;
      c0.xy = s0 / (uRes * 0.5) * c0.w;
    }

    vec2 dir = s0 - s1;
    // hide a segment that would bridge the wrap from the tip back to the mouth
    float jump = aKind < 1.5 ? step(0.4, abs(t - t2)) : 0.0;
    dir = length(dir) > 1e-4 ? normalize(dir) : vec2(1.0, 0.0);
    vec2 nrm = vec2(-dir.y, dir.x);

    float halfPx, thin;
    if (aKind > 1.5 && aKind < 2.5) {
      // sparks keep their world-space width
      float worldW = uSparkScale * uWidth * 1.3 * (0.6 + 0.8 * hash(aData.x * 3.7)) * pow(1.0 - k, 0.6);
      halfPx = worldW * uScale / max(c0.w, 0.1) * 0.5;
      thin = clamp(halfPx / 0.6, 0.0, 1.0);
      halfPx = max(halfPx, 0.6);
    } else {
      // hair-thin fibres: 1-2 px wide, tapering to the tail
      halfPx = uLinePx * (0.45 + 0.55 * hash(aData.x * 3.7)) * (0.35 + 0.65 * pow(1.0 - k, 0.7));
      if (aKind > 2.5) halfPx *= 1.4;
      thin = 1.0;
    }
    c0.xy += nrm * aRib.y * halfPx / (uRes * 0.5) * c0.w;
    gl_Position = c0;

    vec3 col;
    float intensity;
    float head = pow(1.0 - k, 6.0);
    if (aKind > 1.5 && aKind < 2.5) {
      float s = t;
      col = mix(vec3(1.0, 0.95, 0.8), vec3(1.0, 0.45, 0.05), smoothstep(0.0, 0.2, s));
      col = mix(col, vec3(1.0, 0.08, 0.25), smoothstep(0.2, 0.6, s));
      intensity = 3.0;
    } else if (aKind > 2.5) {
      col = mix(vec3(0.0, 0.85, 1.0), vec3(0.12, 0.35, 1.0), hash(aData.x * 5.1));
      col = mix(col, vec3(0.7, 0.95, 1.0), 0.25 * step(0.8, hash(aData.z * 3.3)));
      intensity = 3.2;
    } else {
      col = palette(t);
      // outer right edge of the flaring mouth glows blue
      vec3 pr = p0 - funnelCenter(t, uTime);
      float right = smoothstep(0.2, 1.0, pr.x / max(funnelRadius(t), 0.01));
      col = mix(col, vec3(0.1, 0.3, 1.0), right * smoothstep(0.62, 0.92, t));
      float hot = 1.0 - smoothstep(0.0, 0.06, t);
      intensity = 1.9 + 3.0 * hot;
      if (aKind > 0.5) intensity *= 0.8;
      // a few bright fibres among many dim ones gives the hair-like texture
      intensity *= 0.45 + 1.1 * pow(hash(aData.x * 17.3 + aData.z * 3.1), 2.0);
    }
    float glint = step(0.965, hash(aData.x * 91.7 + aData.y * 13.0));
    intensity *= 1.0 + head * (0.4 + 1.6 * glint);
    col = mix(col, vec3(1.0), head * (0.08 + 0.4 * glint));
    vColor = col * intensity * (1.0 + 0.45 * uGrow) * (1.0 + uPulse) * (1.0 + 3.5 * min(gShockGlow, 1.2));

    // thin rope near the tip collects far more streaks per pixel than the wide mouth
    float a;
    if (aKind > 2.5) a = uRimA;
    else if (aKind > 1.5) a = uSparkA;
    else a = uDensity * (0.25 + 0.75 * smoothstep(0.0, 0.3 * uMouth, funnelRadius(t)));
    float tail = pow(1.0 - k, 1.2);
    vAlpha = a * uCount * tail * thin * vis * vis2 * (1.0 - jump) * nearFade * uFade * uGain;
  }
`,Tx=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSide;
  void main() {
    float edge = 1.0 - vSide * vSide;
    gl_FragColor = vec4(clamp(vColor * vAlpha * edge, 0.0, 32.0), 1.0);
  }
`;function hr(){const i=1-Math.random(),t=Math.random();return Math.sqrt(-2*Math.log(i))*Math.cos(2*Math.PI*t)}const sl=i=>Math.max(-2.2,Math.min(2.2,i))/2.2;class Ax{constructor({count:t=16e3}={}){this.count=t,this.phase=0,this.spin=1,this.targetSpin=1,this.pulse=0;const e=Math.min(1600,Math.round(t*.067)),n=Math.round(t*.1),s=Math.round(t*.35),r=t-e-n-s,a=Array.from({length:il},(D,R)=>({a:R/il*Math.PI*2+(Math.random()-.5)*.3,rj:sl(hr())*.5,sj:.95+Math.random()*.1})),o=(Pi+1)*2,l=t*o,c=new Float32Array(l*4),u=new Float32Array(l*2),d=new Float32Array(l),f=new Uint32Array(t*Pi*6),m=new Uint8Array(t);m.fill(1);let v=0;for(let D=0;D<s;D++)m[v++]=0;v+=r;for(let D=0;D<n;D++)m[v++]=3;for(let D=0;D<e;D++)m[v++]=2;for(let D=t-1;D>0;D--){const R=Math.floor(Math.random()*(D+1)),w=m[D];m[D]=m[R],m[R]=w}let g=0,p=0,h=0;for(let D=0;D<t;D++){let R=m[D],w,P,E,x;if(R===0){const z=a[h++%il];w=z.a+hr()*.12,E=z.rj+hr()*.08,x=z.sj,P=Math.random()}else R===1?(w=Math.random()*Math.PI*2,E=sl(hr()),x=.9+Math.random()*.2,P=Math.random()):R===3?(w=Math.random()*Math.PI*2,E=sl(hr()),x=.8+Math.random()*.4,P=Math.random()):(w=Math.random()*Math.PI*2,E=Math.random(),x=.7+Math.random()*.6,P=Math.random());const L=g;for(let z=0;z<=Pi;z++)for(const B of[-1,1])c[g*4]=w,c[g*4+1]=P,c[g*4+2]=E,c[g*4+3]=x,u[g*2]=z,u[g*2+1]=B,d[g]=R,g++;for(let z=0;z<Pi;z++){const B=L+z*2,V=B+1,K=B+2,q=B+3;f.set([B,V,K,V,q,K],p),p+=6}}const b=new Se;b.setAttribute("position",new Yt(new Float32Array(l*3),3)),b.setAttribute("aData",new Yt(c,4)),b.setAttribute("aRib",new Yt(u,2)),b.setAttribute("aKind",new Yt(d,1)),b.setIndex(new Yt(f,1)),b.boundingSphere=new pi(new F,16),this.uniforms={uPhase:{value:0},uTime:{value:0},uTrailLen:{value:.8},uScale:{value:800},uRes:{value:new Ct(1,1)},uWidth:{value:.014},uGrow:{value:0},uPulse:{value:0},uDensity:{value:.06*Math.pow(24e3/t,.8)},uSparkA:{value:.1*Math.pow(1600/e,.6)},uRimA:{value:.022*Math.pow(2400/n,.8)},uLinePx:{value:.75},uSparkScale:{value:1},uFade:{value:1},uCount:{value:1},uCamVel:{value:new F},uBlur:{value:0},uGain:{value:1},uInteract:{value:0},uPx:{value:1},uPointer:{value:new Ct(1e5,1e5)},uPush:{value:0},uWake:{value:[0,1,2,3].map(()=>new pe(1e5,1e5,0,0))},uShock:{value:[0,1].map(()=>new pe(0,0,0,0))},uMouth:Ii},this.material=new le({uniforms:this.uniforms,vertexShader:wx,fragmentShader:Tx,transparent:!0,depthWrite:!1,depthTest:!1,blending:Fe}),this.geo=b,this.mesh=new Ie(b,this.material),this.mesh.frustumCulled=!1;const M=Zs(),y=(D,R)=>{const w=new Bd(new Ac({map:M,color:D,transparent:!0,depthTest:!1,depthWrite:!1,blending:Fe}));return w.scale.setScalar(R),w.renderOrder=4,w};this.core=y(new Ut(8,7.5,7),.32),this.coreVis=1,this.hover=0,this.halo=y(new Ut(1.3,.3,.45),1.1),this.group=new yn,this.group.rotation.x=Sx,this.group.add(this.mesh,this.halo,this.core),this._c=new F}setViewport(t,e,n,s=1){this.uniforms.uLinePx.value=.75*Math.max(1,s),this.uniforms.uPx.value=s,this.uniforms.uScale.value=t,this.uniforms.uRes.value.set(e,n)}setActiveFraction(t){t=Math.min(1,Math.max(.1,t)),this.activeFraction=t;const e=Math.round(this.count*t);this.geo.setDrawRange(0,e*Pi*6),this.uniforms.uCount.value=Math.pow(1/t,.8)}get activeCount(){return Math.round(this.count*(this.activeFraction??1))}set fade(t){this.uniforms.uFade.value=t}get fade(){return this.uniforms.uFade.value}setTipScale(t){this.tipScale=t,this.uniforms.uSparkScale.value=t}setGrow(t){this.uniforms.uGrow.value=t}get grow(){return this.uniforms.uGrow.value}flash(t=.6){this.pulse=Math.min(1.2,this.pulse+t)}update(t,e){this.spin+=(this.targetSpin-this.spin)*Math.min(1,t*2.5),this.phase+=t*this.spin,this.uniforms.uPhase.value=this.phase,this.uniforms.uTime.value=e,this.uniforms.uTrailLen.value=1.3/Math.max(1,Math.sqrt(this.spin)),this.pulse*=Math.exp(-t*3),this.uniforms.uPulse.value=this.pulse,vo(0,e,this._c),this._c.y=hi;const n=1+.08*Math.sin(e*23)+.05*Math.sin(e*37);this.core.position.copy(this._c),this.halo.position.copy(this._c);const s=this.tipScale||1,r=this.hover,a=this.uniforms.uFade.value*this.coreVis;this.core.material.opacity=a,this.halo.material.opacity=a;const o=1+.1*r;this.core.material.color.setRGB(8*o,7.5*o,7*o);const l=1+.4*r;this.halo.material.color.setRGB(1.3*l,.3*l,.45*l),this.core.scale.setScalar(s*.32*n*(1+this.pulse*.6)*(1+.3*r)),this.halo.scale.setScalar(s*1.1*(1+.1*Math.sin(e*3))*(1+this.pulse*.4)*(1+.2*r))}}const cs=30,Cx=.7,jd=.62,Zd=.6,Rx=`
  uniform float uPhase;
  uniform float uTime;
  uniform float uGrow;
  uniform float uScale;
  uniform float uSize;
  uniform float uTrailLen;

  attribute vec4 aIdea;    // x: angle, y: height t, z: birth time (uTime units), w: unused
  attribute float aTrail;

  varying vec3 vColor;
  varying float vAlpha;

  ${Yd}

  void main() {
    float a0 = aIdea.x;
    float t = aIdea.y;
    float birth = min(aIdea.z, 1.0e8);

    float back = aTrail * uTrailLen;
    float sampleTime = uTime - back;
    float tb = t + 0.015 * sin(sampleTime * 0.6 + a0 * 5.0);      // gentle bob
    float w = funnelOmega(t) * ${Zd.toFixed(3)};
    float angle = a0 + (uPhase - back) * w;

    float grow = 1.0 + 0.14 * uGrow;
    float r = funnelRadius(tb) * grow * ${jd.toFixed(3)};
    vec3 pos = funnelCenter(tb, sampleTime) + vec3(cos(angle) * r, ${hi.toFixed(3)} + ${Fs.toFixed(3)} * tb * grow, sin(angle) * r * ZQ);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    float head = pow(1.0 - aTrail, 5.0);
    gl_PointSize = uSize * (0.35 + 0.65 * (1.0 - aTrail) + 0.8 * head) * uScale / -mv.z;

    vec3 col = palette(t);
    vColor = mix(col, vec3(1.0), 0.1 + 0.35 * head) * (2.2 + 1.2 * head);

    // appear smoothly, and let the tail grow out from the head after birth
    float born = smoothstep(birth, birth + 0.3, uTime) * smoothstep(birth, birth + 0.25, sampleTime);
    vAlpha = born * pow(1.0 - aTrail, 1.3);
  }
`,Px=`
  ${Wr}
  uniform float uFade;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    gl_FragColor = vec4(safeColor(vColor * spriteMask() * vAlpha * uFade), 1.0);
  }
`;class Lx{constructor(){this.ideas=[],this.geo=new Se,this.uniforms={uPhase:{value:0},uTime:{value:0},uGrow:{value:0},uScale:{value:500},uSize:{value:.1},uMouth:Ii,uFade:{value:1},uTrailLen:{value:Cx},uSprite:{value:Zs()}},this.material=new le({uniforms:this.uniforms,vertexShader:Rx,fragmentShader:Px,transparent:!0,depthWrite:!1,depthTest:!1,blending:Fe}),this.points=new Gr(this.geo,this.material),this.points.frustumCulled=!1,this.points.renderOrder=2,this._center=new F,this.setIdeas([])}setIdeas(t,e=new Map){this.ideas=t.slice(-600);const n=this.ideas.length,s=Math.max(1,n*cs),r=new Float32Array(s*4),a=new Float32Array(s);let o=0;this.index=new Map,this.ideas.forEach((l,c)=>{this.index.set(l.id,c);const u=e.has(l.id)?e.get(l.id):-1e6,d=Number.isFinite(u)?u:1e8;for(let f=0;f<cs;f++,o++)r[o*4]=l.orbitA,r[o*4+1]=l.orbitT,r[o*4+2]=d,a[o]=f/cs}),this.geo.setAttribute("position",new Yt(new Float32Array(s*3),3)),this.geo.setAttribute("aIdea",new Yt(r,4)),this.geo.setAttribute("aTrail",new Yt(a,1)),this.geo.setDrawRange(0,n*cs)}setBirth(t,e){const n=this.index.get(t);if(n===void 0)return;const s=this.geo.getAttribute("aIdea");for(let r=0;r<cs;r++)s.array[(n*cs+r)*4+2]=e;s.needsUpdate=!0}positionAt(t,e,n,s,r){const a=t.orbitT+.015*Math.sin(n*.6+t.orbitA*5),o=bx(t.orbitT)*Zd,l=t.orbitA+e*o,c=1+.14*s,u=Ex(a)*c*jd;return vo(a,n,this._center),r.set(this._center.x+Math.cos(l)*u,hi+Fs*a*c,this._center.z+Math.sin(l)*u*qd)}update(t,e,n,s){this.uniforms.uPhase.value=t,this.uniforms.uTime.value=e,this.uniforms.uGrow.value=n,this.uniforms.uScale.value=s}}const Dx=1.45,us=70;function Ux(i,t){const e=i.length>48?i.slice(0,47)+"…":i,n='600 56px ui-sans-serif, -apple-system, "Segoe UI", Roboto, sans-serif',s=document.createElement("canvas"),r=s.getContext("2d");r.font=n;const a=Math.ceil(r.measureText(e).width)+80;s.width=Math.min(2048,a),s.height=120,r.font=n,r.textAlign="center",r.textBaseline="middle";const o=`rgb(${t.map(c=>Math.round(80+c*175)).join(",")})`;r.shadowColor=o,r.shadowBlur=24,r.fillStyle=o,r.fillText(e,s.width/2,60),r.shadowBlur=0,r.fillStyle="#fff",r.fillText(e,s.width/2,60);const l=new Hd(s);return l.colorSpace=en,{tex:l,aspect:s.width/s.height}}const Ix=`
  attribute float aAge;
  uniform float uScale;
  uniform float uSize;
  varying float vAge;
  void main() {
    vAge = aAge;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (1.0 - 0.8 * aAge) * uScale / -mv.z;
  }
`,Fx=`
  ${Wr}
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAge;
  void main() {
    float a = spriteMask() * pow(1.0 - vAge, 1.5) * uOpacity;
    vec3 c = mix(uColor, vec3(1.0), 0.5 * (1.0 - vAge));
    gl_FragColor = vec4(safeColor(c * a * 1.6), 1.0);
  }
`;class Nx{constructor({idea:t,start:e,onLand:n}){this.idea=t,this.start=e.clone(),this.onLand=n,this.age=0,this.done=!1,this.side=Math.random()<.5?-1:1;const s=Kd(t.orbitT);this.color=new Ut(s[0],s[1],s[2]);const{tex:r,aspect:a}=Ux(t.title,s);this.aspect=a,this.sprite=new Bd(new Ac({map:r,color:new Ut(.55,.55,.55),transparent:!0,depthTest:!1,depthWrite:!1,blending:Fe})),this.sprite.renderOrder=3,this.history=new Float32Array(us*3);for(let c=0;c<us;c++)this.history.set([e.x,e.y,e.z],c*3);const o=new Float32Array(us);for(let c=0;c<us;c++)o[c]=c/(us-1);const l=new Se;l.setAttribute("position",new Yt(this.history,3)),l.setAttribute("aAge",new Yt(o,1)),this.trail=new Gr(l,new le({uniforms:{uScale:{value:500},uSize:{value:.12},uColor:{value:this.color},uOpacity:{value:0},uSprite:{value:Zs()}},vertexShader:Ix,fragmentShader:Fx,transparent:!0,depthTest:!1,depthWrite:!1,blending:Fe})),this.trail.frustumCulled=!1,this.trail.renderOrder=3,this.group=new yn,this.group.add(this.trail,this.sprite),this.pos=new F,this.ctrl=new F}update(t,e,n){if(this.done)return;this.age+=t;const s=Math.min(1,this.age/Dx),r=s<.12?0:(()=>{const f=(s-.12)/.88;return f*f*(3-2*f)*.35+f*f*.65})();this.ctrl.set((this.start.x+e.x)/2+this.side*3.2,Math.max(this.start.y,e.y)+1.5,(this.start.z+e.z)/2+1.5);const a=(1-r)*(1-r),o=2*(1-r)*r,l=r*r;this.pos.set(a*this.start.x+o*this.ctrl.x+l*e.x,a*this.start.y+o*this.ctrl.y+l*e.y,a*this.start.z+o*this.ctrl.z+l*e.z);const c=Math.min(1,this.age/.18),u=(.22-.17*r)*(.7+.3*c);this.sprite.position.copy(this.pos),this.sprite.scale.set(u*this.aspect,u,1),this.sprite.material.opacity=c*(1-be.smoothstep(s,.35,.8)),this.history.copyWithin(3,0,(us-1)*3),this.history[0]=this.pos.x,this.history[1]=this.pos.y,this.history[2]=this.pos.z,this.trail.geometry.attributes.position.needsUpdate=!0;const d=this.trail.material.uniforms;d.uScale.value=n,d.uOpacity.value=be.smoothstep(s,.1,.3)*(1-be.smoothstep(s,.9,1)),s>=1&&this.finish()}finish(){this.done||(this.done=!0,this.onLand?.(this.idea))}dispose(){this.group.removeFromParent(),this.sprite.material.map.dispose(),this.sprite.material.dispose(),this.trail.geometry.dispose(),this.trail.material.dispose()}}const ec=-8,Jd=[{key:"ideas",label:"Ideas",x:-1.45,hueA:new Ut(0,.85,1),hueB:new Ut(.15,.3,1)},{key:"vault",label:"Learning Vault",x:1.45,hueA:new Ut(1,.75,.1),hueB:new Ut(1,.3,.05)}],Ox=`
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,kx=`
  uniform float uTime;
  uniform float uTravel;
  uniform float uFade;
  uniform float uFork;
  uniform float uSpeed;
  uniform float uOpen;
  varying vec3 vPos;
  const float TAU = 6.28318530718;

  float hash(float n) { return fract(sin(n) * 43758.5453123); }
  vec3 rainbow(float h) {
    return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  }

  void main() {
    float depth = -vPos.z;
    float ang = atan(vPos.y, vPos.x);
    float flow = depth + uTravel;

    // twist: fine spiral filaments wind around the tunnel and rotate over time
    float tw = ang + depth * 0.13 + uTime * 1.4;
    vec3 col = rainbow(fract(tw / TAU + flow * 0.012));
    float fil = pow(0.5 + 0.5 * sin(tw * 14.0 + flow * 1.1), 28.0);
    float fil2 = pow(0.5 + 0.5 * sin(tw * 9.0 - flow * 0.6 + 1.7), 40.0);
    float glow = pow(0.5 + 0.5 * sin(tw * 3.0 + flow * 0.4), 6.0);

    // speed lines: thin streaks in random lanes around the wall, tinted by lane
    float lanes = 160.0;
    float lane = floor((ang / TAU + 0.5) * lanes);
    float r = hash(lane * 1.37);
    float lx = abs(fract((ang / TAU + 0.5) * lanes) - 0.5) * 2.0;
    float streak = fract(flow * (0.04 + 0.05 * r) + r * 17.0);
    float line = step(0.45, r) * smoothstep(0.75, 1.0, streak) * (1.0 - smoothstep(0.0, 0.5, lx));
    vec3 lineCol = mix(vec3(1.0), rainbow(fract(r * 3.0 + uTime * 0.05)), 0.55);

    float intensity = 0.02 + 0.9 * fil + 0.6 * fil2 + 0.08 * glow;
    vec3 c = col * intensity + lineCol * line * (0.7 + 0.8 * uSpeed);

    // fade near the camera and into the distance
    float vis = smoothstep(0.0, 4.0, depth) * (1.0 - smoothstep(40.0, 80.0, depth));
    // at the fork the walls dissolve beyond the portals
    vis *= 1.0 - uFork * (0.7 + 0.3 * smoothstep(3.0, 7.0, depth));
    // opening: the far end (screen centre) appears first, then the walls rush outward.
    // 2.4/front is the reveal's radius on screen: grow it linearly with uOpen.
    float front = 2.4 / (0.05 + 1.25 * uOpen) - 1.0;
    vis *= smoothstep(front, front + 6.0, depth);
    gl_FragColor = vec4(c * vis * uFade, 1.0);
  }
`,Bx=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,zx=`
  uniform float uTime;
  uniform float uAlpha;
  uniform float uHover;
  uniform vec3 uColA;
  uniform vec3 uColB;
  varying vec2 vUv;
  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float a = atan(p.y, p.x);
    // glowing ring
    float ring = exp(-pow((r - 0.78) * 16.0, 2.0)) * (1.0 + 0.6 * uHover);
    // swirling arms inside
    float swirl = 0.5 + 0.5 * sin(a * 4.0 + r * 11.0 - uTime * 5.0);
    float inner = pow(swirl, 4.0) * smoothstep(0.8, 0.1, r) * 0.35;
    float core = exp(-r * r * 22.0) * (0.45 + 0.35 * uHover);
    float halo = exp(-pow((r - 0.78) * 4.0, 2.0)) * 0.12;
    vec3 c = mix(uColB, uColA, smoothstep(0.0, 0.8, r)) * (ring + inner + halo) + vec3(1.0) * core;
    float mask = 1.0 - smoothstep(0.95, 1.0, r);
    gl_FragColor = vec4(c * mask * uAlpha, 1.0);
  }
`,Hx=`
  uniform float uTravel;
  uniform float uSpeed;
  uniform float uOpen;
  attribute vec3 aSeed;     // x: angle, y: radius, z: offset
  attribute float aEnd;     // 0 head, 1 tail
  varying float vA;
  varying vec3 vCol;
  vec3 rainbow(float h) {
    return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  }
  void main() {
    float span = 70.0;
    float z = -span + mod(aSeed.z * span + uTravel * (0.6 + 0.4 * fract(aSeed.z * 7.0)), span + 4.0);
    float len = 0.6 + uSpeed * 5.0;
    z -= aEnd * len;
    vec3 pos = vec3(cos(aSeed.x) * aSeed.y, sin(aSeed.x) * aSeed.y, z);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    float front = 2.4 / (0.05 + 1.25 * uOpen) - 1.0;
    vA = (1.0 - aEnd) * smoothstep(-span, -span + 20.0, z) * (1.0 - smoothstep(-1.0, 2.0, z)) * smoothstep(front, front + 6.0, -z);
    vCol = mix(vec3(1.0), rainbow(fract(aSeed.x / 6.2831 + aSeed.z)), 0.5);
  }
`,Vx=`
  uniform float uFade;
  varying float vA;
  varying vec3 vCol;
  void main() { gl_FragColor = vec4(vCol * vA * uFade * 1.6, 1.0); }
`;class Gx{constructor({lines:t=500}={}){this.group=new yn,this.travel=0,this.speed=0,this.targetSpeed=0,this.tubeUniforms={uTime:{value:0},uTravel:{value:0},uFade:{value:0},uFork:{value:0},uSpeed:{value:0},uOpen:{value:1}};const e=new Cc(2.4,2.4,90,64,1,!0);e.rotateX(Math.PI/2),e.translate(0,0,-43),this.tube=new Ie(e,new le({uniforms:this.tubeUniforms,vertexShader:Ox,fragmentShader:kx,side:_n,transparent:!0,depthTest:!1,depthWrite:!1,blending:Fe})),this.tube.frustumCulled=!1,this.group.add(this.tube);const n=new Float32Array(t*2*3),s=new Float32Array(t*2);for(let a=0;a<t;a++){const o=Math.random()*Math.PI*2,l=.5+Math.random()*1.8,c=Math.random();for(let u=0;u<2;u++)n.set([o,l,c],(a*2+u)*3),s[a*2+u]=u}const r=new Se;r.setAttribute("position",new Yt(new Float32Array(t*2*3),3)),r.setAttribute("aSeed",new Yt(n,3)),r.setAttribute("aEnd",new Yt(s,1)),this.lineUniforms={uTravel:{value:0},uSpeed:{value:0},uFade:this.tubeUniforms.uFade,uOpen:this.tubeUniforms.uOpen},this.lines=new ox(r,new le({uniforms:this.lineUniforms,vertexShader:Hx,fragmentShader:Vx,transparent:!0,depthTest:!1,depthWrite:!1,blending:Fe})),this.lines.frustumCulled=!1,this.group.add(this.lines),this.portals=Jd.map(a=>{const o={uTime:this.tubeUniforms.uTime,uAlpha:{value:0},uHover:{value:0},uColA:{value:a.hueA},uColB:{value:a.hueB}},l=new Ie(new Ys(2.4,2.4),new le({uniforms:o,vertexShader:Bx,fragmentShader:zx,transparent:!0,depthTest:!1,depthWrite:!1,blending:Fe}));return l.position.set(a.x,0,ec),l.renderOrder=2,this.group.add(l),{...a,mesh:l,uniforms:o,hover:0,targetHover:0,baseScale:1,alpha:1}}),this.meshes=this.portals.map(a=>a.mesh),this.raycaster=new Gd,this.hits=[]}set open(t){this.tubeUniforms.uOpen.value=t}get open(){return this.tubeUniforms.uOpen.value}set fade(t){this.tubeUniforms.uFade.value=t}get fade(){return this.tubeUniforms.uFade.value}set fork(t){this.tubeUniforms.uFork.value=t}get fork(){return this.tubeUniforms.uFork.value}layout(t){const e=-ec,s=Math.tan(be.degToRad(62)/2)*e*t.aspect,r=Math.min(1.45,s*.5),a=Math.min(1,(r*2-.25)/2.4);for(const o of this.portals)o.mesh.position.x=Math.sign(o.x)*r,o.baseScale=a;return r}update(t,e,n){this.speed+=(this.targetSpeed-this.speed)*Math.min(1,t*3),this.travel+=this.speed*t;const s=Math.min(1,Math.abs(this.speed)/40);this.tubeUniforms.uTime.value=e,this.tubeUniforms.uTravel.value=this.travel,this.tubeUniforms.uSpeed.value=s,this.lineUniforms.uTravel.value=this.travel,this.lineUniforms.uSpeed.value=s;for(let r=0;r<this.portals.length;r++){const a=this.portals[r];a.hover+=(a.targetHover-a.hover)*Math.min(1,t*8),a.uniforms.uHover.value=a.hover,a.uniforms.uAlpha.value=this.fork*this.fade*a.alpha,a.mesh.quaternion.copy(n.quaternion);const o=1+.03*Math.sin(e*3+a.x);a.mesh.scale.setScalar((a.baseScale||1)*o*(1+.12*a.hover))}}pick(t,e){if(this.raycaster.setFromCamera(t,e),this.hits.length=0,this.raycaster.intersectObjects(this.meshes,!1,this.hits),!this.hits.length)return null;const n=this.hits[0].object;for(let s=0;s<this.portals.length;s++)if(this.portals[s].mesh===n)return this.portals[s].key;return null}}const Wx=`
  uniform float uTime;
  uniform float uScale;
  attribute vec4 aStar;     // xyz direction*radius, w: seed
  varying vec3 vCol;
  varying float vA;
  vec3 rainbow(float h) { return clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0); }
  void main() {
    vec3 p = aStar.xyz;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float tw = 0.65 + 0.35 * sin(uTime * (0.6 + aStar.w * 2.0) + aStar.w * 40.0);
    gl_PointSize = max(1.5, (0.04 + 0.1 * pow(fract(aStar.w * 13.0), 3.0)) * uScale / -mv.z);
    vCol = mix(vec3(1.0), rainbow(aStar.w), 0.45);
    vA = tw;
  }
`,Xx=`
  ${Wr}
  uniform float uFade;
  varying vec3 vCol;
  varying float vA;
  void main() {
    gl_FragColor = vec4(safeColor(vCol * spriteMask() * vA * uFade * 0.9), 1.0);
  }
`;class qx{constructor({count:t=2500}={}){const e=new Float32Array(t*4);for(let s=0;s<t;s++){const r=new F().randomDirection().multiplyScalar(15+Math.random()*45);e.set([r.x,r.y,r.z,Math.random()],s*4)}const n=new Se;n.setAttribute("position",new Yt(new Float32Array(t*3),3)),n.setAttribute("aStar",new Yt(e,4)),this.uniforms={uTime:{value:0},uScale:{value:500},uFade:{value:0},uSprite:{value:Zs()}},this.points=new Gr(n,new le({uniforms:this.uniforms,vertexShader:Wx,fragmentShader:Xx,transparent:!0,depthTest:!1,depthWrite:!1,blending:Fe})),this.points.frustumCulled=!1,this.group=new yn,this.group.add(this.points)}set fade(t){this.uniforms.uFade.value=t}get fade(){return this.uniforms.uFade.value}update(t,e,n){this.uniforms.uTime.value=e,this.uniforms.uScale.value=n,this.group.rotation.y+=t*.01,this.group.rotation.x=Math.sin(e*.05)*.05}}const $x=`
  uniform float uTime;
  uniform float uScale;
  attribute vec4 aDust;     // xyz base position, w seed
  varying vec3 vCol;
  varying float vA;
  void main() {
    float s = aDust.w;
    vec3 p = aDust.xyz;
    // slow swirl around the vortex axis plus a gentle drift upward
    float ang = uTime * (0.03 + 0.05 * fract(s * 7.0)) * (p.y > 0.0 ? 1.0 : 1.3);
    p.xz = mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * p.xz;
    p.y += mod(uTime * (0.05 + 0.12 * fract(s * 3.0)) + s * 20.0, 16.0) - 8.0;
    p.x += sin(uTime * 0.4 + s * 30.0) * 0.25;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp((0.012 + 0.016 * pow(fract(s * 13.0), 4.0)) * uScale / -mv.z, 1.0, 2.6);
    vCol = fract(s * 5.0) < 0.65 ? vec3(0.35, 1.0, 0.3) : vec3(0.8, 0.9, 0.85);
    float tw = 0.55 + 0.45 * sin(uTime * (1.0 + 2.0 * fract(s * 11.0)) + s * 50.0);
    vA = tw * smoothstep(0.5, 2.0, -mv.z) * (0.35 + 0.65 * fract(s * 17.0));
  }
`,Yx=`
  ${Wr}
  uniform float uFade;
  varying vec3 vCol;
  varying float vA;
  void main() {
    gl_FragColor = vec4(safeColor(vCol * spriteMask() * vA * uFade * 0.8), 1.0);
  }
`;class Kx{constructor({count:t=900}={}){const e=new Float32Array(t*4);for(let s=0;s<t;s++){const r=Math.random()<.12,a=r?3+Math.random()*6:2+Math.random()*12,o=Math.random()*Math.PI*2;e.set([Math.cos(o)*a+1,(Math.random()-.5)*18,Math.sin(o)*a+(r?5:0),Math.random()],s*4)}const n=new Se;n.setAttribute("position",new Yt(new Float32Array(t*3),3)),n.setAttribute("aDust",new Yt(e,4)),this.uniforms={uTime:{value:0},uScale:{value:800},uFade:{value:1},uSprite:{value:Zs()}},this.points=new Gr(n,new le({uniforms:this.uniforms,vertexShader:$x,fragmentShader:Yx,transparent:!0,depthTest:!1,depthWrite:!1,blending:Fe})),this.points.frustumCulled=!1}update(t,e){this.uniforms.uTime.value=t,this.uniforms.uScale.value=e}}const yh=4,Sh=2,jx=2.6;class Zx{constructor(t){this.u=t,this.present=!1,this.touching=!1,this.enabled=!1,this.x=1e5,this.y=1e5,this.sx=1e5,this.sy=1e5,this.px=0,this.py=0,this.vx=0,this.vy=0,this.fresh=!0,this.push=0,this.pushVel=0,this.level=0,this.wakeClock=0,this.calm=0}move(t,e){this.x=t-innerWidth/2,this.y=innerHeight/2-e,this.fresh&&(this.sx=this.px=this.x,this.sy=this.py=this.y,this.vx=this.vy=0,this.fresh=!1)}enter(){this.present=!0}leave(){this.present=!1,this.fresh=!0}shock(t,e){const n=this.u.uShock.value;let s=0;for(let r=1;r<Sh&&((n[r].w<=0||n[r].z>n[s].z)&&(s=r),!(n[s].w<=0));r++);n[s].set(t-innerWidth/2,innerHeight/2-e,0,1)}update(t){const e=this.u;this.level+=((this.enabled?1:0)-this.level)*Math.min(1,t*3);const n=Math.min(1,t*30);if(this.sx+=(this.x-this.sx)*n,this.sy+=(this.y-this.sy)*n,t>0){const v=(this.sx-this.px)/t,g=(this.sy-this.py)/t,p=Math.min(1,t*14);this.vx+=(v-this.vx)*p,this.vy+=(g-this.vy)*p}this.px=this.sx,this.py=this.sy,this.present||(this.vx*=Math.exp(-t*10),this.vy*=Math.exp(-t*10)),e.uPointer.value.set(this.sx,this.sy);const s=this.present&&this.enabled?1:0,r=70,a=2*Math.sqrt(r)*.42;this.pushVel+=(r*(s-this.push)-a*this.pushVel)*Math.min(t,1/30),this.push+=this.pushVel*Math.min(t,1/30),e.uPush.value=this.push*(1-this.calm);const o=e.uWake.value,l=Math.exp(-t*3.5);let c=0;for(let v=0;v<yh;v++)o[v].z*=l,o[v].w*=l,c=Math.max(c,Math.abs(o[v].z)+Math.abs(o[v].w));this.wakeClock+=t;const u=Math.hypot(this.vx,this.vy);if(this.present&&this.wakeClock>1/30&&u>120){this.wakeClock=0;for(let g=yh-1;g>0;g--)o[g].copy(o[g-1]);const v=Math.min(1,2600/u);o[0].set(this.sx,this.sy,this.vx*v,this.vy*v),c=Math.max(c,u)}const d=e.uShock.value;let f=!1;for(let v=0;v<Sh;v++)d[v].w<=0||(d[v].z+=t,d[v].z>jx?d[v].w=0:f=!0);const m=Math.abs(this.push)>.002||c>4||f;e.uInteract.value=m?this.level:0}}const Jx="idea-vortex",Qx=3;let Aa=null,Zn=!1;const ki={ideas:new Map,vault:new Map,vaultMeta:new Map,links:new Map,vaultLinks:new Map};function Bi(){return Aa||(Aa=new Promise((i,t)=>{let e;try{e=indexedDB.open(Jx,Qx)}catch(n){t(n);return}e.onupgradeneeded=()=>{const n=e.result;n.objectStoreNames.contains("ideas")||n.createObjectStore("ideas",{keyPath:"id"}),n.objectStoreNames.contains("vault")||n.createObjectStore("vault",{keyPath:"id"}),n.objectStoreNames.contains("vaultMeta")||n.createObjectStore("vaultMeta",{keyPath:"id"}),n.objectStoreNames.contains("links")||n.createObjectStore("links",{keyPath:"id"}),n.objectStoreNames.contains("vaultLinks")||n.createObjectStore("vaultLinks",{keyPath:"id"})},e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error),e.onblocked=()=>t(new Error("IndexedDB blocked"))}).catch(i=>(console.warn("IndexedDB unavailable, data will not persist",i),Zn=!0,null)),Aa)}function zi(i,t,e,n){return new Promise((s,r)=>{const a=i.transaction(t,e),o=n(a.objectStore(t));a.oncomplete=()=>s(o?o.result:void 0),a.onerror=()=>r(a.error),a.onabort=()=>r(a.error)})}let Eh=!1;function Qd(){if(!Eh){Eh=!0;try{navigator.storage?.persist?.().catch(()=>{})}catch{}}}async function Ns(i){const t=await Bi();return Zn?[...ki[i].values()].map(e=>structuredClone(e)):await zi(t,i,"readonly",e=>e.getAll())||[]}async function _o(i,t){const e=await Bi();return Zn?structuredClone(ki[i].get(t)):zi(e,i,"readonly",n=>n.get(t))}async function Js(i,t){const e=await Bi();if(Zn){ki[i].set(t.id,structuredClone(t));return}await zi(e,i,"readwrite",n=>n.put(t)),Qd()}async function eo(i,t){const e=await Bi();if(Zn){t.forEach(n=>ki[i].set(n.id,structuredClone(n)));return}await zi(e,i,"readwrite",n=>(t.forEach(s=>n.put(s)),null)),Qd()}async function Pc(i,t){if(!t.length)return;const e=await Bi();if(Zn){t.forEach(n=>ki[i].delete(n));return}await zi(e,i,"readwrite",n=>(t.forEach(s=>n.delete(s)),null))}async function Lc(i,t){const e=await Bi();if(Zn){ki[i].delete(t);return}await zi(e,i,"readwrite",n=>n.delete(t))}async function Er(i){const t=await Bi();if(Zn){ki[i].clear();return}await zi(t,i,"readwrite",e=>e.clear())}function tM(){return!Zn}function Dc(){return crypto.randomUUID?crypto.randomUUID():[...crypto.getRandomValues(new Uint8Array(16))].map(t=>t.toString(16).padStart(2,"0")).join("")}const eM=()=>Ns("ideas"),tf=i=>Js("ideas",i),nM=i=>Lc("ideas",i);function iM(i){const t=Date.now();return{id:Dc(),title:i.trim().slice(0,200),notes:"",pinned:!1,createdAt:t,updatedAt:t,orbitT:.12+Math.random()*.8,orbitA:Math.random()*Math.PI*2}}let Cn=[];const nc=new Set,xo=()=>nc.forEach(i=>i(Cn)),Mo=i=>(nc.add(i),()=>nc.delete(i)),Fi=()=>Cn;async function sM(){return Cn=(await eM()).sort((i,t)=>i.createdAt-t.createdAt),xo(),Cn}async function rM(i){const t=iM(i);return Cn=[...Cn,t],await tf(t),xo(),t}async function bh(i,t){Object.assign(i,t,{updatedAt:Date.now()}),Cn=[...Cn],await tf(i),xo()}async function aM(i){Cn=Cn.filter(t=>t.id!==i),await nM(i),xo()}function C(i,t={},...e){const n=document.createElement(i);for(const[s,r]of Object.entries(t||{}))if(!(r==null||r===!1))if(s==="class")n.className=r;else if(s==="text")n.textContent=r;else if(s==="html")n.innerHTML=r;else if(s==="style"&&typeof r=="object")for(const[a,o]of Object.entries(r))a.startsWith("--")?n.style.setProperty(a,o):n.style[a]=o;else s.startsWith("on")&&typeof r=="function"?n.addEventListener(s.slice(2),r):s==="dataset"?Object.assign(n.dataset,r):n.setAttribute(s,r===!0?"":r);for(const s of e.flat())s==null||s===!1||n.append(s instanceof Node?s:document.createTextNode(String(s)));return n}const oM=(i,t=document)=>t.querySelector(i);function qt(i){const t={back:"M15 5l-7 7 7 7",search:"M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm9 16-4.35-4.35",pin:"M9 4h6l-1 6 3 3H7l3-3-1-6zM12 13v7",trash:"M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13",lock:"M7 11V8a5 5 0 0 1 10 0v3M6 11h12v10H6z",plus:"M12 5v14M5 12h14",close:"M6 6l12 12M18 6 6 18",more:"M5 12h.01M12 12h.01M19 12h.01",list:"M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",timeline:"M6 3v18M6 7h3M6 12h3M6 17h3M12 7h8M12 12h6M12 17h7",link:"M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1",sound:"M5 9v6h4l5 4V5L9 9H5zM17 9a4 4 0 0 1 0 6",mute:"M5 9v6h4l5 4V5L9 9H5zM17 9l4 6M21 9l-4 6",arrow:"M5 12h14M13 6l6 6-6 6",download:"M12 4v11M7 10l5 5 5-5M5 20h14",upload:"M12 20V9M7 14l5-5 5 5M5 4h14",key:"M14 10a4 4 0 1 0-4 4l1 0 2 2h2v2h2v2h3v-3l-6-6z",graph:"M4 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0M10 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M8 7h8M7 8.8l4 7.4M17 8.8l-4 7.4",cards:"M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",check:"M5 12.5l4.5 4.5L19 7.5"},e="http://www.w3.org/2000/svg",n=document.createElementNS(e,"svg");n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("aria-hidden","true"),n.setAttribute("class","ico"),i==="more"&&(n.style.strokeWidth="3.4");const s=document.createElementNS(e,"path");return s.setAttribute("d",t[i]||""),n.append(s),n}let wh;function Ve(i,t=""){let e=oM("#toast");e||(e=C("div",{id:"toast",role:"status","aria-live":"polite"}),document.body.append(e)),e.textContent=i,e.className=`toast show ${t}`,clearTimeout(wh),wh=setTimeout(()=>{e.className="toast"},2600)}function Va({title:i,message:t,fields:e=[],confirm:n="OK",danger:s=!1,validate:r}){return new Promise(a=>{const o=document.activeElement,l=e.map(h=>C("input",{class:"field",name:h.name,type:h.type||"text",placeholder:h.placeholder||"",autocomplete:h.autocomplete||"off","aria-label":h.label||h.placeholder,maxlength:h.maxlength,value:h.value})),c=e.map((h,b)=>h.suggestions?C("div",{class:"dialog-chips"},h.suggestions.map(M=>C("button",{class:"chip",type:"button",text:M,onclick:()=>{l[b].value=M,l[b].focus()}}))):null),u=C("p",{class:"dialog-error",role:"alert"}),d=C("button",{class:`btn ${s?"danger":"primary"}`,type:"submit",text:n}),f=C("button",{class:"btn ghost",type:"button",text:"Cancel"}),m=C("form",{class:"dialog",role:"dialog","aria-modal":"true","aria-label":i},C("h2",{text:i}),t?C("p",{class:"dialog-msg",text:t}):null,...e.map((h,b)=>C("label",{class:"dialog-field"},h.label?C("span",{text:h.label}):null,l[b],c[b])),u,C("div",{class:"dialog-actions"},f,d)),v=C("div",{class:"dialog-wrap"},m),g=h=>{v.classList.remove("show"),setTimeout(()=>v.remove(),200),document.removeEventListener("keydown",p,!0),o?.focus?.(),a(h)},p=h=>{h.key==="Escape"&&(h.stopPropagation(),g(null))};f.addEventListener("click",()=>g(null)),v.addEventListener("pointerdown",h=>{h.target===v&&g(null)}),m.addEventListener("submit",async h=>{h.preventDefault();const b=Object.fromEntries(l.map(M=>[M.name,M.value]));if(r){const M=await r(b);if(M){u.textContent=M;return}}g(b)}),document.addEventListener("keydown",p,!0),document.body.append(v),requestAnimationFrame(()=>{v.classList.add("show");const h=l[0]||d;h.focus(),h.select?.()})})}function Di(i,t={month:"short",day:"numeric",year:"numeric"}){return new Date(i).toLocaleDateString(void 0,t)}function rl(i){const[t,e,n]=(i||"").split("-").map(Number);return t?new Date(t,(e||1)-1,n||1):new Date}function ef(i,t){let e;const n=(...s)=>{clearTimeout(e),e=setTimeout(()=>i(...s),t)};return n.flush=(...s)=>{clearTimeout(e),i(...s)},n.cancel=()=>clearTimeout(e),n}let Si=null,br=null,vs=!1;try{vs=localStorage.getItem("iv-sound")==="1"}catch{}function Uc(){if(!vs)return null;if(!Si){const i=window.AudioContext||window.webkitAudioContext;if(!i)return null;Si=new i,br=Si.createGain(),br.gain.value=.5,br.connect(Si.destination)}return Si.state==="suspended"&&Si.resume().catch(()=>{}),Si}function lM(i,t){const e=i.createBuffer(1,Math.ceil(i.sampleRate*t),i.sampleRate),n=e.getChannelData(0);for(let r=0;r<n.length;r++)n[r]=Math.random()*2-1;const s=i.createBufferSource();return s.buffer=e,s}function al({dur:i=1,from:t=300,to:e=3e3,q:n=4,gain:s=.3,attack:r=.1}){const a=Uc();if(!a)return;const o=a.currentTime,l=lM(a,i),c=a.createBiquadFilter();c.type="bandpass",c.Q.value=n,c.frequency.setValueAtTime(t,o),c.frequency.exponentialRampToValueAtTime(e,o+i);const u=a.createGain();u.gain.setValueAtTime(1e-4,o),u.gain.exponentialRampToValueAtTime(s,o+r),u.gain.exponentialRampToValueAtTime(1e-4,o+i),l.connect(c).connect(u).connect(br),l.start(o),l.stop(o+i)}function Ei({freq:i=440,to:t,dur:e=.3,type:n="sine",gain:s=.15,delay:r=0}){const a=Uc();if(!a)return;const o=a.currentTime+r,l=a.createOscillator();l.type=n,l.frequency.setValueAtTime(i,o),t&&l.frequency.exponentialRampToValueAtTime(t,o+e);const c=a.createGain();c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(s,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c).connect(br),l.start(o),l.stop(o+e+.05)}const me={get enabled(){return vs},set enabled(i){vs=!!i;try{localStorage.setItem("iv-sound",vs?"1":"0")}catch{}vs&&Uc()},tap(){Ei({freq:880,to:660,dur:.08,gain:.05,type:"triangle"})},whoosh(){al({dur:1.3,from:400,to:2400,q:2.5,gain:.25,attack:.25})},land(){Ei({freq:1046,dur:.6,gain:.07}),Ei({freq:1568,dur:.8,gain:.04,delay:.06})},dive(){al({dur:2.2,from:150,to:4e3,q:1.5,gain:.35,attack:.9}),Ei({freq:55,to:220,dur:1.6,type:"sawtooth",gain:.05})},portal(){al({dur:1.1,from:2500,to:200,q:3,gain:.25,attack:.1}),Ei({freq:392,to:784,dur:.6,gain:.05})},unlock(){[523,659,784].forEach((i,t)=>Ei({freq:i,dur:.5,gain:.06,delay:t*.07}))},error(){Ei({freq:196,to:150,dur:.25,type:"square",gain:.04})}},Ur=6e5,no=new TextEncoder,cM=new TextDecoder;function io(i){const t=i instanceof Uint8Array?i:new Uint8Array(i);let e="";for(let n=0;n<t.length;n+=32768)e+=String.fromCharCode(...t.subarray(n,n+32768));return btoa(e)}function ic(i){const t=atob(i),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function Ic(i){return crypto.getRandomValues(new Uint8Array(i))}function uM(){return!!(globalThis.crypto&&crypto.subtle)}async function Fc(i,t,e=Ur){const n=await crypto.subtle.importKey("raw",no.encode(i.normalize("NFKC")),"PBKDF2",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt:t,iterations:e,hash:"SHA-256"},n,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function di(i,t,e){const n=Ic(12),s=await crypto.subtle.encrypt({name:"AES-GCM",iv:n,additionalData:no.encode(e)},i,no.encode(JSON.stringify(t)));return{iv:io(n),ct:io(s)}}async function Ir(i,{iv:t,ct:e},n){const s=await crypto.subtle.decrypt({name:"AES-GCM",iv:ic(t),additionalData:no.encode(n)},i,ic(e));return JSON.parse(cM.decode(s))}const Nc="idea-vortex:verifier",Oc="idea-vortex-vault",nf="idea-vortex-vault",Fr=i=>`link:${i}`;let Re=null,sn=new Map,Ze=new Map,_s=0,kc=0;const sc=new Set,Rn=()=>sc.forEach(i=>i()),Bc=i=>(sc.add(i),()=>sc.delete(i)),Pe=()=>!!Re,Ga=()=>[...sn.values()],zc=i=>sn.get(i),Hc=()=>[...Ze.values()];async function Nr(){return!!await _o("vaultMeta","meta")}function hM(){return Math.max(0,kc-Date.now())}async function dM(i){const t=Ic(16),e=await Fc(i,t,Ur),n=await di(e,{check:Oc,createdAt:Date.now()},Nc);await Js("vaultMeta",{id:"meta",version:1,kdf:{name:"PBKDF2",hash:"SHA-256",iterations:Ur,salt:io(t)},verifier:n}),Re=e,sn=new Map,Ze=new Map,_s=0,Rn()}async function Vc(i,t){const e=await Fc(t,ic(i.kdf.salt),i.kdf.iterations);try{if((await Ir(e,i.verifier,Nc)).check!==Oc)throw new Error}catch{const n=new Error("Wrong passcode");throw n.code="WRONG_PASSCODE",n}return e}async function fM(i){const t=hM();if(t>0){const o=new Error(`Too many attempts. Try again in ${Math.ceil(t/1e3)}s.`);throw o.code="THROTTLED",o}const e=await _o("vaultMeta","meta");if(!e)throw new Error("No vault");let n;try{n=await Vc(e,i)}catch(o){throw _s++,_s>=3&&(kc=Date.now()+Math.min(6e4,2e3*2**(_s-3))),o}_s=0;const s=await Ns("vault"),r=new Map;for(const o of s)try{r.set(o.id,await Ir(n,o,o.id))}catch{console.warn("Skipping unreadable vault record",o.id)}const a=new Map;for(const o of await Ns("vaultLinks"))try{const l=await Ir(n,o,Fr(o.id));l&&l.id===o.id&&a.set(o.id,l)}catch{console.warn("Skipping unreadable vault link",o.id)}Re=n,sn=r,Ze=a,Rn()}function pM(){Re=null,sn=new Map,Ze=new Map,Rn()}function mM(){const i=Date.now(),t=new Date,e=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`;return{id:Dc(),title:"",notes:"",tags:[],links:[],date:e,createdAt:i,updatedAt:i}}async function Th(i){if(!Re)throw new Error("Vault is locked");const t=Re,e=sn;i.updatedAt=Date.now();const n=await di(t,i,i.id);await Js("vault",{id:i.id,...n}),sn===e&&Re===t&&(sn.set(i.id,i),Rn())}async function gM(i){if(!Re)throw new Error("Vault is locked");await Lc("vault",i),sn.delete(i);const t=`v:${i}`,e=[...Ze.values()].filter(n=>n.a===t||n.b===t).map(n=>n.id);await Pc("vaultLinks",e),e.forEach(n=>Ze.delete(n)),Rn()}async function vM(i){if(!Re)throw new Error("Vault is locked");const t=Re,e=Ze,n=await di(t,i,Fr(i.id));await Js("vaultLinks",{id:i.id,...n}),Ze===e&&Re===t&&(Ze.set(i.id,i),Rn())}async function Gc(i){if(!Re)throw new Error("Vault is locked");await Pc("vaultLinks",i),i.forEach(t=>Ze.delete(t)),Rn()}async function _M(i,t){if(!Re)throw new Error("Vault is locked");const e=await _o("vaultMeta","meta");await Vc(e,i);const n=Ic(16),s=await Fc(t,n,Ur),r=await di(s,{check:Oc,createdAt:Date.now()},Nc),a=[];for(const l of sn.values())a.push({id:l.id,...await di(s,l,l.id)});const o=[];for(const l of Ze.values())o.push({id:l.id,...await di(s,l,Fr(l.id))});await Er("vault"),await eo("vault",a),await Er("vaultLinks"),await eo("vaultLinks",o),await Js("vaultMeta",{id:"meta",version:1,kdf:{name:"PBKDF2",hash:"SHA-256",iterations:Ur,salt:io(n)},verifier:r}),Re=s,Rn()}async function xM(){const i=await _o("vaultMeta","meta"),t=await Ns("vault"),e=await Ns("vaultLinks");return{format:nf,version:2,exportedAt:new Date().toISOString(),kdf:i.kdf,verifier:i.verifier,entries:t.map(({id:n,iv:s,ct:r})=>({id:n,iv:s,ct:r})),links:e.map(({id:n,iv:s,ct:r})=>({id:n,iv:s,ct:r}))}}function MM(i){let t;try{t=JSON.parse(i)}catch{throw new Error("This is not a valid .vault file.")}if(t?.format!==nf||!t.kdf?.salt||!t.verifier||!Array.isArray(t.entries))throw new Error("This is not a valid .vault file.");if(t.links!==void 0&&!Array.isArray(t.links))throw new Error("This is not a valid .vault file.");if(t.kdf.name!=="PBKDF2"||t.kdf.hash!=="SHA-256"||!(t.kdf.iterations>=1e5))throw new Error("Unsupported backup encryption settings.");return t}async function yM(i,t){if(!Re)throw new Error("Vault is locked");const e=await Vc(i,t);let n=0,s=0,r=0;const a=[];for(const l of i.entries){let c;try{c=await Ir(e,l,l.id)}catch{r++;continue}if(!c||c.id!==l.id){r++;continue}const u=sn.get(c.id);if(u&&u.updatedAt>=c.updatedAt){r++;continue}u?s++:n++,sn.set(c.id,c),a.push({id:c.id,...await di(Re,c,c.id)})}await eo("vault",a);const o=[];for(const l of i.links||[]){let c;try{c=await Ir(e,l,Fr(l.id))}catch{continue}if(!c||c.id!==l.id)continue;const u=Ze.get(c.id);u&&(u.updatedAt||0)>=(c.updatedAt||0)||(Ze.set(c.id,c),o.push({id:c.id,...await di(Re,c,Fr(c.id))}))}return await eo("vaultLinks",o),Rn(),{added:n,updated:s,skipped:r,links:o.length}}async function SM(){await Er("vault"),await Er("vaultLinks"),await Er("vaultMeta"),Re=null,sn=new Map,Ze=new Map,_s=0,kc=0,Rn()}const Or=i=>`i:${i}`,wr=i=>`v:${i}`,Os=i=>i.charCodeAt(0)===118,rc=i=>i.slice(2),sf=["related","inspired by","uses","builds on","part of"];let ks=new Map,rf=!1;const ac=new Set,Xr=()=>{Tr=null,ac.forEach(i=>i())},qr=i=>(ac.add(i),()=>ac.delete(i));let Ah=null,Ch=new Map;function af(i){const t=Fi();return t!==Ah&&(Ah=t,Ch=new Map(t.map(e=>[e.id,e]))),Ch.get(i)}function ui(i){if(!i||i.length<3)return null;const t=rc(i);if(Os(i)){const n=Pe()?zc(t):null;return n?{key:i,kind:"learning",id:t,title:n.title||"Untitled",item:n}:null}const e=af(t);return e?{key:i,kind:"idea",id:t,title:e.title||"Untitled",item:e}:null}function Wc(){const i=Fi().map(t=>({key:Or(t.id),kind:"idea",id:t.id,title:t.title||"Untitled",item:t}));if(Pe())for(const t of Ga())i.push({key:wr(t.id),kind:"learning",id:t.id,title:t.title||"Untitled",item:t});return i}let Tr=null,Rh=null;function yo(){if(Tr&&Rh===Fi())return Tr;const i=[];for(const t of ks.values())ui(t.a)&&ui(t.b)&&i.push(t);if(Pe())for(const t of Hc())ui(t.a)&&ui(t.b)&&i.push(t);return Rh=Fi(),Tr=i,i}function of(i){const t=[];for(const e of yo()){if(e.a!==i&&e.b!==i)continue;const n=e.a===i?e.b:e.a;t.push({link:e,other:n,entry:ui(n),outgoing:e.a===i})}return t.sort((e,n)=>n.link.createdAt-e.link.createdAt)}function lf(i){let t=0;for(const e of yo())(e.a===i||e.b===i)&&t++;return t}function cf(i,t){for(const e of yo())if(e.a===i&&e.b===t||e.a===t&&e.b===i)return e;return null}const oc=i=>String(i||"").trim().replace(/\s+/g," ").slice(0,40);async function uf(i){Os(i.a)||Os(i.b)?await vM(i):(ks.set(i.id,i),await Js("links",i),Xr())}async function hf(i,t,e=""){if(!i||!t||i===t)return null;if(!ui(i)||!ui(t))throw new Error("That entry is not available");const n=cf(i,t);if(n)return e&&oc(e)!==n.label&&await df(n,e),n;const s=Date.now(),r={id:Dc(),a:i,b:t,label:oc(e),createdAt:s,updatedAt:s};return await uf(r),r}async function df(i,t){const e={...i,label:oc(t),updatedAt:Date.now()};return await uf(e),e}async function ff(i){Os(i.a)||Os(i.b)?await Gc([i.id]):(ks.delete(i.id),await Lc("links",i.id),Xr())}async function EM(i){const t=Or(i),e=[...ks.values()].filter(n=>n.a===t||n.b===t).map(n=>n.id);if(e.forEach(n=>ks.delete(n)),await Pc("links",e),Pe()){const n=Hc().filter(s=>s.a===t||s.b===t).map(s=>s.id);n.length&&await Gc(n)}Xr()}async function bM(){ks=new Map((await Ns("links")).map(i=>[i.id,i])),Xr()}async function wM(){if(!rf||!Pe())return;const i=Hc().filter(t=>[t.a,t.b].some(e=>Os(e)?!zc(rc(e)):!af(rc(e)))).map(t=>t.id);i.length&&await Gc(i)}let Ph=!1;Bc(()=>{const i=Pe();i&&!Ph&&wM().catch(t=>console.warn(t)),Ph=i,Xr()});Mo(()=>{rf=!0,Tr=null});const pf=new Map,Xc=[];function mf(i,t,e){pf.set(i,e),Xc.push(t)}const lc=()=>Xc.some(i=>i.isOpen);function So(){let i=!1;for(const t of Xc)t.isOpen&&(t.close(),i=!0);return i}function qc(i){const t=pf.get(i[0]);if(!t)return!1;if(So())setTimeout(()=>t(i.slice(2)),160);else return t(i.slice(2));return!0}const so={idea:"Idea",learning:"Learning"},Ca=i=>(i||"").toLowerCase();function gf(i,{learnings:t=!0}={}){return Wc().filter(e=>e.key!==i&&(t||e.kind==="idea")).sort((e,n)=>(n.item.updatedAt||0)-(e.item.updatedAt||0))}function vf(i,t,e){const n=Ca(t.trim());if(!n)return i.slice(0,e);const s=[],r=[];for(const a of i){const o=Ca(a.title);if(o.startsWith(n)?s.push(a):(o.includes(n)||(a.kind==="idea"?Ca(a.item.notes):Ca(a.item.notes)+" "+(a.item.tags||[]).join(" ")).includes(n))&&r.push(a),s.length>=e)break}return s.concat(r).slice(0,e)}async function TM(i){const t=await Va({title:"Connection label",message:"Optional. Describes how these two relate.",fields:[{name:"label",placeholder:"e.g. inspired by",value:i.label||"",maxlength:40,suggestions:sf}],confirm:"Save"});t&&await df(i,t.label)}function _f({getKey:i,ensureSaved:t,kind:e}){const n=C("span",{class:"conn-n"}),s=C("button",{class:"btn ghost small",type:"button"},qt("plus"),C("span",{text:"Connect"})),r=C("ul",{class:"conn-list"}),a=C("p",{class:"conn-note",text:"No connections yet. Use Connect, or type [[ in the notes."}),o=C("p",{class:"conn-note",hidden:!0},qt("lock"),C("span",{text:" Connections to learnings are hidden while the vault is locked."})),l=C("section",{class:"conn","aria-label":"Connections"},C("div",{class:"conn-head"},C("span",{class:"conn-title",text:"Connected to"}),n,C("span",{class:"spacer"}),s),r,a,o);let c=!1,u=!1;s.addEventListener("click",async()=>{await t?.(),AM(i())});function d({link:m,other:v,entry:g,outgoing:p}){const h=C("button",{class:"conn-go",type:"button",title:`Open “${g.title}”`},C("span",{class:`conn-dot ${g.kind}`}),C("span",{class:"conn-name",text:g.title}),C("span",{class:"conn-kind",text:so[g.kind]}));h.addEventListener("click",()=>{me.tap(),qc(v)});const b=C("button",{class:`conn-label${m.label?"":" blank"}`,type:"button",title:m.label?"Edit label":"Add a label",text:m.label?`${p?"":"← "}${m.label}`:"+ label"});b.addEventListener("click",()=>TM(m));const M=C("button",{class:"icon-btn small conn-rm",type:"button","aria-label":`Remove connection to ${g.title}`,title:"Remove connection"},qt("close"));return M.addEventListener("click",async()=>{await ff(m),Ve("Connection removed")}),C("li",{class:"conn-row"},h,b,M)}function f(){if(!c)return;const m=i(),v=m?of(m).filter(g=>g.entry):[];n.textContent=v.length?String(v.length):"",r.replaceChildren(...v.map(d)),a.hidden=v.length>0,o.hidden=!(e==="idea"&&u&&!Pe())}return qr(f),{el:l,async show(){c=!0,f(),u=await Nr().catch(()=>!1),f()},hide(){c=!1,r.replaceChildren()}}}let xs=null;const Lh=()=>!!xs;function xf(){xs?.()}function AM(i){if(xs)return;const t=ui(i);if(!t)return;let e="";const n=C("input",{class:"search-input",type:"search",placeholder:"Search ideas and learnings","aria-label":"Search entries to connect",autocomplete:"off",enterkeyhint:"search"}),s=C("input",{class:"label-input",type:"text",placeholder:"custom","aria-label":"Custom label",maxlength:40,autocomplete:"off"}),r=[C("button",{class:"chip active",type:"button",text:"none",dataset:{v:""}}),...sf.map(b=>C("button",{class:"chip",type:"button",text:b,dataset:{v:b}}))],a=C("ul",{class:"pick-list",role:"listbox","aria-label":"Entries"}),o=C("p",{class:"conn-note",hidden:!0},qt("lock"),C("span",{text:" Unlock the Learning Vault to connect learnings too."})),l=C("button",{class:"btn primary",type:"button",text:"Done"}),c=C("button",{class:"icon-btn",type:"button","aria-label":"Close"},qt("close")),u=C("div",{class:"picker",role:"dialog","aria-modal":"true","aria-label":"Connect"},C("div",{class:"picker-head"},C("div",{},C("h2",{text:"Connect"}),C("p",{class:"ed-meta",text:`Link “${t.title}” to other entries. Links work both ways.`})),c),C("label",{class:"search"},qt("search"),n),C("div",{class:"pick-labels",role:"group","aria-label":"Label for new connections"},C("span",{class:"ed-label",text:"Label"}),...r,s),a,o,C("div",{class:"sheet-actions"},C("span",{class:"spacer"}),l)),d=C("div",{class:"picker-wrap"},u),f=(b,M=!1)=>{e=b,r.forEach(y=>y.classList.toggle("active",!M&&y.dataset.v===b)),M||(s.value="")};r.forEach(b=>b.addEventListener("click",()=>f(b.dataset.v))),s.addEventListener("input",()=>f(s.value.trim(),!0));function m(){const b=gf(i,{learnings:!0}),M=vf(b,n.value,80);a.replaceChildren(...M.map(y=>{const D=cf(i,y.key),R=C("button",{class:`pick${D?" on":""}`,type:"button",role:"option","aria-selected":String(!!D)},C("span",{class:`conn-dot ${y.kind}`}),C("span",{class:"pick-text"},C("span",{class:"conn-name",text:y.title}),C("span",{class:"conn-kind",text:D?.label?`${so[y.kind]} · ${D.label}`:so[y.kind]})),C("span",{class:"pick-check"},qt("check")));return R.addEventListener("click",async()=>{try{D?await ff(D):(await hf(i,y.key,e),me.tap())}catch(w){Ve(w.message,"error")}}),C("li",{},R)})),M.length||a.append(C("li",{class:"pick-empty",text:b.length?"Nothing matches.":"Nothing to connect yet."})),o.hidden=Pe(),o.hidden||Nr().then(y=>{o.hidden=!y||Pe()})}const v=qr(m);n.addEventListener("input",m);const g=document.activeElement,p=()=>{xs&&(xs=null,v(),document.removeEventListener("keydown",h,!0),d.classList.remove("show"),setTimeout(()=>d.remove(),220),g?.focus?.({preventScroll:!0}))},h=b=>{b.key==="Escape"&&(b.stopPropagation(),b.preventDefault(),p())};l.addEventListener("click",p),c.addEventListener("click",p),d.addEventListener("pointerdown",b=>{b.target===d&&p()}),document.addEventListener("keydown",h,!0),xs=p,m(),document.body.append(d),requestAnimationFrame(()=>{d.classList.add("show"),matchMedia("(pointer: coarse)").matches||n.focus()})}let bi=null;function CM(i,t){const e=getComputedStyle(i);bi||(bi=C("div",{"aria-hidden":"true"}),Object.assign(bi.style,{position:"fixed",top:"0",left:"-9999px",visibility:"hidden",whiteSpace:"pre-wrap",overflowWrap:"break-word",wordWrap:"break-word"}),document.body.append(bi));for(const l of["boxSizing","width","paddingTop","paddingRight","paddingBottom","paddingLeft","borderTopWidth","borderRightWidth","borderBottomWidth","borderLeftWidth","borderStyle","fontFamily","fontSize","fontWeight","fontStyle","lineHeight","letterSpacing","wordSpacing","textTransform","textIndent","tabSize"])bi.style[l]=e[l];bi.textContent=i.value.slice(0,t);const n=C("span",{text:"​"});bi.append(n);const s=i.getBoundingClientRect(),r=parseFloat(e.lineHeight)||parseFloat(e.fontSize)*1.4,a=s.left+n.offsetLeft-i.scrollLeft,o=s.top+n.offsetTop-i.scrollTop;return{x:a,top:o,bottom:o+r,inside:o+r>s.top&&o<s.bottom}}function Mf(i,{getKey:t,ensureSaved:e,allowLearnings:n}){const s=C("ul",{class:"mention-list",role:"listbox","aria-label":"Link an entry"}),r=C("p",{class:"mention-hint"}),a=C("div",{class:"mention",hidden:!0},s,r);document.body.append(a);let o=[],l=0,c=-1;const u=()=>{a.hidden||(a.hidden=!0,c=-1,i.setAttribute("aria-expanded","false"))};i.setAttribute("aria-autocomplete","list"),i.setAttribute("aria-expanded","false");function d(){const g=i.selectionStart;if(g!==i.selectionEnd)return null;const p=i.value.slice(Math.max(0,g-80),g).match(/\[\[([^[\]\n]{0,60})$/);return p?{q:p[1],from:g-p[0].length,caret:g}:null}function f(){const g=d();if(!g){u();return}const p=n();o=vf(gf(t(),{learnings:p}),g.q,7),c=g.from,l=Math.min(l,Math.max(0,o.length-1)),s.replaceChildren(...o.map((h,b)=>{const M=C("li",{class:`mention-item${b===l?" sel":""}`,role:"option","aria-selected":String(b===l)},C("span",{class:`conn-dot ${h.kind}`}),C("span",{class:"conn-name",text:h.title}),C("span",{class:"conn-kind",text:so[h.kind]}));return M.addEventListener("pointerdown",y=>{y.preventDefault(),v(b)}),M})),o.length||s.append(C("li",{class:"mention-empty",text:g.q?`No entry matches “${g.q}”`:"Nothing to link yet"})),r.textContent=p?"↑↓ to choose · Enter to link":"Ideas only here: link learnings with Connect, which keeps them encrypted.",a.hidden=!1,i.setAttribute("aria-expanded","true"),m(g.from)}function m(g){const p=CM(i,g);if(!p.inside){u();return}const h=window.visualViewport?.height||innerHeight,b=Math.min(340,innerWidth-16);a.style.width=`${b}px`;const M=Math.max(8,Math.min(innerWidth-b-8,p.x-12)),y=a.offsetHeight,D=p.bottom+6+y>h-8?Math.max(8,p.top-y-6):p.bottom+6;a.style.transform=`translate(${Math.round(M)}px, ${Math.round(D)}px)`}async function v(g){const p=o[g];if(!p||c<0)return;const h=i.selectionStart,b=p.title.replace(/\]\]/g,"] ]").replace(/\n/g," "),M=i.value.slice(h),y=`[[${b}]]${M.startsWith(" ")?"":" "}`;i.value=i.value.slice(0,c)+y+M;const D=c+y.length;i.setSelectionRange(D,D),u(),i.dispatchEvent(new Event("input",{bubbles:!0}));try{await e?.(),await hf(t(),p.key,""),me.tap()}catch(R){Ve(R.message,"error")}}return i.addEventListener("input",f),i.addEventListener("click",f),i.addEventListener("keyup",g=>{(g.key==="ArrowLeft"||g.key==="ArrowRight"||g.key==="Home"||g.key==="End")&&f()}),i.addEventListener("blur",()=>setTimeout(u,120)),i.addEventListener("scroll",()=>{!a.hidden&&c>=0&&m(c)}),i.addEventListener("keydown",g=>{if(!a.hidden)if(g.key==="ArrowDown"||g.key==="ArrowUp"){if(g.preventDefault(),!o.length)return;l=(l+(g.key==="ArrowDown"?1:o.length-1))%o.length,s.querySelectorAll(".mention-item").forEach((p,h)=>{p.classList.toggle("sel",h===l),p.setAttribute("aria-selected",String(h===l))})}else(g.key==="Enter"||g.key==="Tab")&&o.length?(g.preventDefault(),v(l)):g.key==="Escape"&&(g.preventDefault(),g.stopPropagation(),u())}),{hide:u}}function RM({onBack:i,onMap:t}){const e=C("input",{class:"search-input",type:"search",placeholder:"Search ideas","aria-label":"Search ideas",autocomplete:"off",enterkeyhint:"search"}),n=C("span",{class:"count"}),s=C("button",{class:"icon-btn",type:"button","aria-label":"Brain map",title:"Brain map (M)"},qt("graph")),r=C("button",{class:"icon-btn","aria-label":"Back to the vortex",title:"Back (Esc)"},qt("back")),a=C("div",{class:"cards"}),o=C("main",{class:"space-scroll"},a),l=C("section",{id:"ideas",class:"screen ideas-screen",hidden:!0,"aria-label":"Idea space"},C("header",{class:"topbar"},r,C("label",{class:"search"},qt("search"),e),n,s),o);s.addEventListener("click",()=>t()),r.addEventListener("click",()=>i()),e.addEventListener("input",()=>d());const c=PM();document.body.append(c.el);function u(f,m){const v=to(f.orbitT),g=lf(Or(f.id)),p=C("button",{class:`card${f.pinned?" pinned":""}`,style:{"--c":v,"--glow":to(f.orbitT,.28),"--d":`${m%24*35}ms`,"--fd":`${5+m*1.7%4}s`,"--fo":`${-(m*.73)%5}s`},"aria-label":`${f.title}${f.pinned?", pinned":""}`},C("span",{class:"card-head"},C("span",{class:"dot"}),C("span",{class:"card-date",text:Di(f.createdAt,{month:"short",day:"numeric"})}),g?C("span",{class:"card-conns",title:`${g} connection${g===1?"":"s"}`},qt("graph"),C("span",{text:String(g)})):null,f.pinned?C("span",{class:"pin-flag",title:"Pinned"},qt("pin")):null),C("span",{class:"card-title",text:f.title||"Untitled"}),f.notes?C("span",{class:"card-notes",text:f.notes}):null);return p.addEventListener("click",()=>{me.tap(),c.open(f)}),p}function d(){const f=e.value.trim().toLowerCase(),m=Fi(),v=m.filter(b=>!f||b.title.toLowerCase().includes(f)||b.notes.toLowerCase().includes(f)).sort((b,M)=>M.createdAt-b.createdAt),g=v.filter(b=>b.pinned),p=v.filter(b=>!b.pinned);n.textContent=f?`${v.length} of ${m.length}`:`${m.length} idea${m.length===1?"":"s"}`,a.replaceChildren();let h=0;if(!m.length){a.append(C("div",{class:"empty"},C("p",{class:"empty-title",text:"No ideas yet"}),C("p",{text:"Go back and drop one into the vortex."})));return}if(!v.length){a.append(C("div",{class:"empty"},C("p",{class:"empty-title",text:"Nothing matches"}),C("p",{text:`No idea contains “${e.value.trim()}”.`})));return}g.length&&(a.append(C("h2",{class:"section-label",text:"Pinned"})),a.append(C("div",{class:"card-grid"},g.map(b=>u(b,h++))))),p.length&&(g.length&&a.append(C("h2",{class:"section-label",text:"All ideas"})),a.append(C("div",{class:"card-grid"},p.map(b=>u(b,h++)))))}return Mo(()=>{l.hidden||d()}),qr(()=>{!l.hidden&&!l.classList.contains("leaving")&&d()}),{el:l,show(){d(),l.hidden=!1,o.scrollTop=0,l.classList.remove("leaving"),requestAnimationFrame(()=>l.classList.add("show"))},hide(){c.close(),l.classList.add("leaving"),l.classList.remove("show"),setTimeout(()=>{l.hidden=!0,l.classList.remove("leaving")},450)},get editing(){return c.isOpen},closeEditor(){c.close()}}}function PM(){let i=null;const t=C("textarea",{class:"ed-title",rows:1,placeholder:"Idea title","aria-label":"Title",maxlength:200}),e=C("textarea",{class:"ed-notes",placeholder:"Add notes…","aria-label":"Notes"}),n=C("p",{class:"ed-meta"}),s=_f({getKey:()=>i?Or(i.id):null,kind:"idea"}),r=C("button",{class:"btn ghost toggle",type:"button","aria-pressed":"false"},qt("pin"),C("span",{text:"Pin"})),a=C("button",{class:"btn ghost danger-text",type:"button"},qt("trash"),C("span",{text:"Delete"})),o=C("button",{class:"btn primary",type:"button",text:"Done"}),l=C("button",{class:"icon-btn",type:"button","aria-label":"Close"},qt("close")),c=C("div",{class:"sheet",role:"dialog","aria-modal":"true","aria-label":"Edit idea"},C("div",{class:"sheet-head"},n,l),t,e,s.el,C("div",{class:"sheet-actions"},r,a,C("span",{class:"spacer"}),o)),u=C("div",{class:"sheet-wrap",hidden:!0},c),d=ef(async()=>{i&&await bh(i,{title:t.value.trim()||"Untitled",notes:e.value})},350),f=()=>{t.style.height="auto",t.style.height=`${t.scrollHeight}px`};t.addEventListener("input",()=>{f(),d()}),t.addEventListener("keydown",p=>{p.key==="Enter"&&(p.preventDefault(),e.focus())}),e.addEventListener("input",d),Mf(e,{getKey:()=>i?Or(i.id):null,allowLearnings:()=>!1}),r.addEventListener("click",async()=>{await bh(i,{pinned:!i.pinned}),r.setAttribute("aria-pressed",String(i.pinned)),r.querySelector("span").textContent=i.pinned?"Pinned":"Pin",me.tap()});let m;a.addEventListener("click",async()=>{if(!a.classList.contains("confirm")){a.classList.add("confirm"),a.querySelector("span").textContent="Tap again to delete",m=setTimeout(v,3e3);return}const p=i.id;d.cancel?.(),i=null,g.close(),await aM(p),await EM(p),Ve("Idea deleted")});const v=()=>{clearTimeout(m),a.classList.remove("confirm"),a.querySelector("span").textContent="Delete"};o.addEventListener("click",()=>g.close()),l.addEventListener("click",()=>g.close()),u.addEventListener("pointerdown",p=>{p.target===u&&g.close()}),u.addEventListener("keydown",p=>{p.key==="Escape"&&(p.stopPropagation(),g.close())});const g={el:u,isOpen:!1,open(p){i=p,v(),t.value=p.title,e.value=p.notes||"",n.textContent=`Created ${Di(p.createdAt)}${p.updatedAt-p.createdAt>6e4?` · edited ${Di(p.updatedAt)}`:""}`,r.setAttribute("aria-pressed",String(!!p.pinned)),r.querySelector("span").textContent=p.pinned?"Pinned":"Pin",c.style.setProperty("--c",to(p.orbitT)),c.style.setProperty("--glow",to(p.orbitT,.25)),u.hidden=!1,g.isOpen=!0,s.show(),requestAnimationFrame(()=>{u.classList.add("show"),f()}),matchMedia("(pointer: coarse)").matches||setTimeout(()=>t.focus({preventScroll:!0}),60)},close(){g.isOpen&&(i&&d.flush(),s.hide(),g.isOpen=!1,u.classList.remove("show"),setTimeout(()=>{g.isOpen||(u.hidden=!0)},250))}};return mf("i",g,p=>{const h=Fi().find(b=>b.id===p);return h?(g.open(h),!0):!1}),g}function yf(i){return String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function LM(i){const t=i.trim();return/^(https?:\/\/|mailto:)/i.test(t)?t:null}function hs(i){const t=[];let e=i.replace(/`([^`]+)`/g,(s,r)=>(t.push(r),`\0${t.length-1}\0`));const n=[];return e=e.replace(/\[\[([^[\]\n\u0000]{1,200})\]\]/g,(s,r)=>(n.push(r),`${n.length-1}`)),e=e.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(s,r,a)=>{const o=LM(a.replace(/&amp;/g,"&"));return o?`<a href="${yf(o)}" target="_blank" rel="noopener noreferrer">${r}</a>`:s}),e=e.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g,(s,r,a)=>`${r}<a href="${a}" target="_blank" rel="noopener noreferrer">${a}</a>`),e=e.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>"),e=e.replace(/(^|[^*])\*([^*\s][^*]*)\*/g,"$1<em>$2</em>"),e=e.replace(/(^|[^\w])_([^_\s][^_]*)_(?=[^\w]|$)/g,"$1<em>$2</em>"),e=e.replace(/~~([^~]+)~~/g,"<del>$1</del>"),e=e.replace(/\u0000(\d+)\u0000/g,(s,r)=>`<code>${t[+r]}</code>`),e=e.replace(/\u0001(\d+)\u0001/g,(s,r)=>`<a class="wikilink" role="link" tabindex="0" data-title="${n[+r]}">${n[+r]}</a>`),e}function DM(i){const t=yf(i||"").replace(/\r\n?/g,`
`).split(`
`),e=[];let n=0;for(;n<t.length;){const s=t[n];if(/^```/.test(s)){const o=[];for(n++;n<t.length&&!/^```/.test(t[n]);)o.push(t[n++]);n++,e.push(`<pre><code>${o.join(`
`)}</code></pre>`);continue}if(/^\s*$/.test(s)){n++;continue}let r;if(r=s.match(/^(#{1,4})\s+(.*)$/)){const o=Math.min(4,r[1].length+1);e.push(`<h${o}>${hs(r[2])}</h${o}>`),n++;continue}if(/^\s*([-*_])\s*\1\s*\1[\s\-*_]*$/.test(s)){e.push("<hr>"),n++;continue}if(/^&gt;\s?/.test(s)){const o=[];for(;n<t.length&&/^&gt;\s?/.test(t[n]);)o.push(t[n++].replace(/^&gt;\s?/,""));e.push(`<blockquote>${hs(o.join(" "))}</blockquote>`);continue}if(/^\s*[-*+]\s+/.test(s)){const o=[];for(;n<t.length&&/^\s*[-*+]\s+/.test(t[n]);){const l=t[n++].replace(/^\s*[-*+]\s+/,""),c=l.match(/^\[( |x)\]\s+(.*)$/i);o.push(c?`<li class="task${c[1]!==" "?" done":""}">${hs(c[2])}</li>`:`<li>${hs(l)}</li>`)}e.push(`<ul>${o.join("")}</ul>`);continue}if(/^\s*\d+[.)]\s+/.test(s)){const o=[];for(;n<t.length&&/^\s*\d+[.)]\s+/.test(t[n]);)o.push(`<li>${hs(t[n++].replace(/^\s*\d+[.)]\s+/,""))}</li>`);e.push(`<ol>${o.join("")}</ol>`);continue}const a=[];for(;n<t.length&&t[n].trim()&&!/^(#{1,4}\s|```|&gt;|\s*[-*+]\s|\s*\d+[.)]\s)/.test(t[n]);)a.push(t[n++]);a.length||a.push(t[n++]),e.push(`<p>${hs(a.join("<br>"))}</p>`)}return e.join("")}function UM(i,t=160){const e=(i||"").replace(/```[\s\S]*?```/g," ").replace(/\[\[([^\]\n]+)\]\]/g,"$1").replace(/\[([^\]]+)\]\([^)]+\)/g,"$1").replace(/[#>*_`~-]+/g," ").replace(/\s+/g," ").trim();return e.length>t?e.slice(0,t-1)+"…":e}const IM=300*1e3,dr=6;function FM({onBack:i,onMap:t}){let e="list";try{e=localStorage.getItem("iv-vault-view")||"list"}catch{}let n=null,s=Date.now();const r=NM(),a=C("h1",{class:"lock-title"}),o=C("p",{class:"lock-msg"}),l=C("input",{class:"field pass",type:"password","aria-label":"Passcode",placeholder:"Passcode",autocomplete:"current-password",enterkeyhint:"go"}),c=C("input",{class:"field pass",type:"password","aria-label":"Confirm passcode",placeholder:"Confirm passcode",autocomplete:"new-password",enterkeyhint:"go",hidden:!0}),u=C("p",{class:"lock-err",role:"alert"}),d=C("button",{class:"btn primary wide",type:"submit"}),f=C("button",{class:"link-btn",type:"button",text:"Forgot passcode?"}),m=C("form",{class:"lock-form",autocomplete:"on"},a,o,l,c,u,d,f),v=C("button",{class:"icon-btn lock-back",type:"button","aria-label":"Back to the vortex"},qt("back")),g=C("div",{class:"lock"},v,C("div",{class:"lock-inner"},r,m));let p=!1;v.addEventListener("click",()=>i());async function h(){if(u.textContent="",r.classList.remove("error","working","open"),!uM()){a.textContent="Secure context required",o.textContent="The Learning Vault needs Web Crypto, which browsers only allow over HTTPS or on localhost.",l.hidden=c.hidden=d.hidden=f.hidden=!0;return}p=!await Nr(),l.value=c.value="",l.hidden=d.hidden=!1,c.hidden=!p,f.hidden=p,l.autocomplete=p?"new-password":"current-password",a.textContent=p?"Create your vault":"Learning Vault",o.textContent=p?`Choose a passcode (at least ${dr} characters). It encrypts everything on this device and can't be recovered.`:"Enter your passcode to unlock.",tM()||(o.textContent+=" Storage is unavailable here, so entries last only until you close this page."),d.textContent=p?"Create vault":"Unlock"}m.addEventListener("submit",async st=>{if(st.preventDefault(),r.classList.contains("working"))return;u.textContent="";const ot=l.value;if(p){if(ot.length<dr)return b(`Use at least ${dr} characters.`);if(ot!==c.value)return b("Passcodes don’t match.")}else if(!ot)return b("Enter your passcode.");r.classList.add("working"),d.disabled=!0;try{p?await dM(ot):await fM(ot),l.value=c.value="",me.unlock(),r.classList.remove("working"),r.classList.add("open"),s=Date.now(),setTimeout(()=>At(),650)}catch(at){r.classList.remove("working"),b(at.code==="WRONG_PASSCODE"?"Wrong passcode.":at.message),l.select()}finally{d.disabled=!1}});function b(st){u.textContent=st,me.error(),r.classList.remove("error"),r.offsetWidth,r.classList.add("error")}f.addEventListener("click",async()=>{await Va({title:"Erase vault?",message:"Your passcode can’t be recovered: it is never stored. Erasing deletes every vault entry on this device permanently, so you can start over. Type ERASE to confirm.",fields:[{name:"confirm",placeholder:"ERASE"}],confirm:"Erase vault",danger:!0,validate:ot=>ot.confirm.trim()==="ERASE"?"":"Type ERASE to confirm."})&&(await SM(),Ve("Vault erased"),h())});const M=C("input",{class:"search-input",type:"search",placeholder:"Search the vault","aria-label":"Search vault",autocomplete:"off",enterkeyhint:"search"}),y=C("button",{class:"icon-btn",type:"button","aria-label":"Back to the vortex",title:"Back"},qt("back")),D=C("button",{class:"icon-btn",type:"button","aria-label":"Brain map",title:"Brain map (M)"},qt("graph")),R=C("button",{class:"icon-btn",type:"button","aria-label":"Lock vault",title:"Lock"},qt("lock")),w=C("button",{class:"icon-btn",type:"button","aria-label":"More","aria-haspopup":"menu","aria-expanded":"false"},qt("more")),P=C("input",{type:"file",accept:".vault,application/json",hidden:!0}),E=C("div",{class:"menu",role:"menu",hidden:!0},J("download","Export encrypted backup",ce),J("upload","Import backup…",()=>P.click()),J("key","Change passcode…",ve),J("lock","Lock now",()=>It())),x=C("button",{class:"seg",type:"button","aria-pressed":"true"},qt("list"),C("span",{text:"List"})),L=C("button",{class:"seg",type:"button","aria-pressed":"false"},qt("timeline"),C("span",{text:"Timeline"})),z=C("button",{class:"btn primary",type:"button"},qt("plus"),C("span",{text:"New entry"})),B=C("div",{class:"tag-row",role:"toolbar","aria-label":"Filter by tag"}),V=C("div",{class:"vault-body"}),K=C("main",{class:"space-scroll vault-scroll"},C("div",{class:"vault-wrap"},C("div",{class:"vault-tools"},C("div",{class:"segmented",role:"group","aria-label":"View"},x,L),C("span",{class:"spacer"}),z),B,V)),q=C("div",{class:"vault-content",hidden:!0},C("header",{class:"topbar"},y,C("label",{class:"search"},qt("search"),M),D,R,C("div",{class:"menu-anchor"},w,E)),K,P),j=OM();document.body.append(j.el);const U=C("section",{id:"vault",class:"screen vault-screen",hidden:!0,"aria-label":"Learning Vault"},g,q);function J(st,ot,at){const yt=C("button",{class:"menu-item",role:"menuitem",type:"button"},qt(st),C("span",{text:ot}));return yt.addEventListener("click",()=>{ht(),at()}),yt}const ht=()=>{E.hidden=!0,w.setAttribute("aria-expanded","false")};w.addEventListener("click",st=>{st.stopPropagation(),E.hidden=!E.hidden,w.setAttribute("aria-expanded",String(!E.hidden))}),document.addEventListener("pointerdown",st=>{!E.hidden&&!E.contains(st.target)&&st.target!==w&&ht()}),y.addEventListener("click",()=>i()),D.addEventListener("click",()=>t()),R.addEventListener("click",()=>It()),M.addEventListener("input",()=>ct()),x.addEventListener("click",()=>pt("list")),L.addEventListener("click",()=>pt("timeline")),z.addEventListener("click",()=>j.open(mM(),!0)),P.addEventListener("change",I);function pt(st){e=st;try{localStorage.setItem("iv-vault-view",st)}catch{}ct()}function Pt(){const st=M.value.trim().toLowerCase();return Ga().filter(ot=>n&&!ot.tags.includes(n)?!1:st?[ot.title,ot.notes,ot.tags.join(" "),ot.links.join(" ")].some(at=>(at||"").toLowerCase().includes(st)):!0).sort((ot,at)=>(at.date||"").localeCompare(ot.date||"")||at.updatedAt-ot.updatedAt)}function Nt(){const st=new Map;if(Ga().forEach(at=>at.tags.forEach(yt=>st.set(yt,(st.get(yt)||0)+1))),n&&!st.has(n)&&(n=null),B.replaceChildren(),!st.size){B.hidden=!0;return}B.hidden=!1;const ot=(at,yt,ft)=>{const T=n===yt,_=C("button",{class:`chip${T?" active":""}`,type:"button","aria-pressed":String(T)},C("span",{text:at}),ft!==void 0?C("span",{class:"chip-n",text:String(ft)}):null);return _.addEventListener("click",()=>{n=T?null:yt,ct()}),_};B.append(ot("All",null)),[...st.entries()].sort((at,yt)=>yt[1]-at[1]||at[0].localeCompare(yt[0])).forEach(([at,yt])=>B.append(ot(`#${at}`,at,yt)))}function $(st){const ot=lf(wr(st.id)),at=C("button",{class:"entry",type:"button"},C("span",{class:"entry-top"},C("span",{class:"entry-title",text:st.title||"Untitled"}),C("span",{class:"entry-date",text:Di(rl(st.date))})),st.notes?C("span",{class:"entry-notes",text:UM(st.notes)}):null,st.tags.length||st.links.length||ot?C("span",{class:"entry-meta"},...st.tags.map(yt=>C("span",{class:"tag",text:`#${yt}`})),st.links.length?C("span",{class:"entry-links",title:"Web links"},qt("link"),C("span",{text:String(st.links.length)})):null,ot?C("span",{class:"entry-links",title:"Connections"},qt("graph"),C("span",{text:String(ot)})):null):null);return at.addEventListener("click",()=>j.open(st,!1)),at}function Z(st){const ot=new Date(st.getFullYear(),st.getMonth(),st.getDate()),at=(ot.getDay()+6)%7;return ot.setDate(ot.getDate()-at),ot}function xt(st){const ot=new Date(st);ot.setDate(ot.getDate()+6);const at=Z(new Date),yt=Math.round((at-st)/(7*864e5));return{range:`${Di(st,{month:"short",day:"numeric"})} – ${Di(ot,{month:st.getMonth()===ot.getMonth()?void 0:"short",day:"numeric"})}${st.getFullYear()!==new Date().getFullYear()?`, ${st.getFullYear()}`:""}`,rel:yt===0?"This week":yt===1?"Last week":""}}function ct(){x.setAttribute("aria-pressed",String(e==="list")),L.setAttribute("aria-pressed",String(e==="timeline")),Nt();const st=Pt();if(V.replaceChildren(),!Ga().length){V.append(C("div",{class:"empty"},C("p",{class:"empty-title",text:"Your vault is empty"}),C("p",{text:"Capture what you learn: notes in Markdown, tags and links, all encrypted on this device."})));return}if(!st.length){V.append(C("div",{class:"empty"},C("p",{class:"empty-title",text:"No matching entries"})));return}if(e==="list"){V.append(C("div",{class:"entry-list"},st.map($)));return}const ot=new Map;for(const yt of st){const ft=Z(rl(yt.date)),T=ft.getTime();ot.has(T)||ot.set(T,{start:ft,items:[]}),ot.get(T).items.push(yt)}const at=C("div",{class:"timeline"});[...ot.values()].sort((yt,ft)=>ft.start-yt.start).forEach(yt=>{const{range:ft,rel:T}=xt(yt.start);at.append(C("section",{class:"week"},C("h2",{class:"week-head"},C("span",{class:"week-range",text:ft}),T?C("span",{class:"week-rel",text:T}):null,C("span",{class:"week-n",text:`${yt.items.length} ${yt.items.length===1?"entry":"entries"}`})),C("ol",{class:"week-items"},yt.items.map(_=>{const H=rl(_.date);return C("li",{class:"tl-item"},C("span",{class:"tl-day"},C("span",{class:"tl-dow",text:H.toLocaleDateString(void 0,{weekday:"short"})}),C("span",{class:"tl-num",text:String(H.getDate())})),C("span",{class:"tl-dot","aria-hidden":"true"}),$(_))}))))}),V.append(at)}Bc(()=>{Pe()&&!q.hidden&&ct()}),qr(()=>{Pe()&&!q.hidden&&!U.hidden&&ct()});function At(){g.classList.add("gone"),q.hidden=!1,ct(),requestAnimationFrame(()=>q.classList.add("show"))}function Tt(){j.close(!0),ht(),q.classList.remove("show"),q.hidden=!0,g.classList.remove("gone"),V.replaceChildren(),B.replaceChildren(),M.value="",n=null,h()}function It(st){j.flush(),pM(),Tt(),st&&Ve(st)}const ie=()=>{s=Date.now()};["pointerdown","keydown","input","wheel","touchstart","scroll"].forEach(st=>document.addEventListener(st,ie,{passive:!0,capture:!0}));const Wt=()=>{Pe()&&Date.now()-s>IM&&It("Vault locked after 5 minutes of inactivity")};setInterval(Wt,5e3),document.addEventListener("visibilitychange",()=>{document.hidden||Wt()});async function ce(){try{const st=await xM(),ot=new Blob([JSON.stringify(st)],{type:"application/json"}),at=new Date,yt=`learning-vault-${at.getFullYear()}-${String(at.getMonth()+1).padStart(2,"0")}-${String(at.getDate()).padStart(2,"0")}.vault`,ft=C("a",{href:URL.createObjectURL(ot),download:yt});document.body.append(ft),ft.click(),setTimeout(()=>{URL.revokeObjectURL(ft.href),ft.remove()},1e3),Ve(`Exported ${st.entries.length} encrypted ${st.entries.length===1?"entry":"entries"}`)}catch(st){console.error(st),Ve("Export failed","error")}}async function I(){const st=P.files[0];if(P.value="",!st)return;let ot;try{ot=MM(await st.text())}catch(ft){Ve(ft.message,"error");return}let at;await Va({title:"Import backup",message:`“${st.name}” holds ${ot.entries.length} encrypted ${ot.entries.length===1?"entry":"entries"}. Enter the passcode that was used when it was exported.`,fields:[{name:"pass",type:"password",placeholder:"Backup passcode",autocomplete:"off"}],confirm:"Decrypt & import",validate:async ft=>{try{return at=await yM(ot,ft.pass),""}catch(T){return T.code==="WRONG_PASSCODE"?"Wrong passcode for this backup.":T.message}}})&&at&&Ve(`Imported ${at.added} new, ${at.updated} updated${at.skipped?`, ${at.skipped} unchanged`:""}${at.links?`, ${at.links} connections`:""}`)}async function ve(){await Va({title:"Change passcode",message:"Every entry is re-encrypted with a key from the new passcode. Backups exported earlier keep their old passcode.",fields:[{name:"current",type:"password",placeholder:"Current passcode",autocomplete:"current-password"},{name:"next",type:"password",placeholder:"New passcode",autocomplete:"new-password"},{name:"confirm",type:"password",placeholder:"Confirm new passcode",autocomplete:"new-password"}],confirm:"Change passcode",validate:async ot=>{if(ot.next.length<dr)return`Use at least ${dr} characters.`;if(ot.next!==ot.confirm)return"New passcodes don’t match.";try{return await _M(ot.current,ot.next),""}catch(at){return at.code==="WRONG_PASSCODE"?"Current passcode is wrong.":at.message}}})&&Ve("Passcode changed")}return{el:U,show(){U.hidden=!1,s=Date.now(),Pe()?(g.classList.add("gone"),At()):Tt(),requestAnimationFrame(()=>U.classList.add("show")),setTimeout(()=>{!Pe()&&!l.hidden&&l.focus({preventScroll:!0})},500)},hide(){j.close(),ht(),U.classList.remove("show"),U.classList.add("leaving"),setTimeout(()=>{U.hidden=!0,U.classList.remove("leaving")},450)},get editing(){return j.isOpen||!E.hidden},closeEditor(){E.hidden?j.close():ht()}}}function NM(){const t=document.createElementNS("http://www.w3.org/2000/svg","svg");return t.setAttribute("viewBox","0 0 200 200"),t.setAttribute("class","rings"),t.setAttribute("aria-hidden","true"),t.innerHTML=`
    <defs>
      <linearGradient id="rg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff6a1a"/></linearGradient>
      <linearGradient id="rg2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a1a"/><stop offset="1" stop-color="#ff3d2e"/></linearGradient>
      <filter id="rglow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <g filter="url(#rglow)" fill="none" stroke-linecap="round">
      <circle class="ring r1" cx="100" cy="100" r="88" stroke="url(#rg1)" stroke-width="2.5" stroke-dasharray="120 18 40 18 160 20"/>
      <circle class="ring r2" cx="100" cy="100" r="70" stroke="url(#rg2)" stroke-width="3" stroke-dasharray="70 14 30 14 90 12 50 14"/>
      <circle class="ring r3" cx="100" cy="100" r="52" stroke="url(#rg1)" stroke-width="2" stroke-dasharray="40 10 80 10 30 10 60 12"/>
      <g class="keyhole"><circle cx="100" cy="94" r="9" fill="url(#rg1)" stroke="none"/><path d="M94 100 L106 100 L103 116 L97 116 Z" fill="url(#rg1)" stroke="none"/></g>
    </g>`,t}function OM(){let i=null,t=!1,e=!1;const n=C("textarea",{class:"ed-title",rows:1,placeholder:"Title","aria-label":"Title",maxlength:300}),s=C("input",{class:"field date",type:"date","aria-label":"Date"}),r=C("span",{class:"tag-edit-list"}),a=C("input",{class:"tag-input",type:"text",placeholder:"Add tag","aria-label":"Add tag",autocomplete:"off",enterkeyhint:"done"}),o=C("div",{class:"tag-edit"},r,a),l=C("ul",{class:"link-list"}),c=C("input",{class:"field",type:"url",placeholder:"https://…","aria-label":"Add link",inputmode:"url",autocomplete:"off",enterkeyhint:"done"}),u=C("button",{class:"btn ghost",type:"button",text:"Add"}),d=C("button",{class:"seg",type:"button","aria-pressed":"true",text:"Write"}),f=C("button",{class:"seg",type:"button","aria-pressed":"false",text:"Preview"}),m=C("textarea",{class:"ed-notes md",placeholder:"Notes in Markdown: **bold**, _italic_, - lists, `code`, [links](https://…)","aria-label":"Notes (Markdown)"}),v=C("div",{class:"md-preview",hidden:!0}),g=C("button",{class:"btn ghost danger-text",type:"button"},qt("trash"),C("span",{text:"Delete"})),p=C("button",{class:"btn primary",type:"button",text:"Done"}),h=C("button",{class:"icon-btn",type:"button","aria-label":"Close"},qt("close")),b=C("span",{class:"ed-meta"}),M=_f({getKey:()=>i?wr(i.id):null,ensureSaved:P,kind:"learning"}),y=C("div",{class:"sheet vault-sheet",role:"dialog","aria-modal":"true","aria-label":"Vault entry"},C("div",{class:"sheet-head"},b,h),n,C("div",{class:"ed-row"},C("label",{class:"ed-label",text:"Date"}),s),C("div",{class:"ed-row"},C("label",{class:"ed-label",text:"Tags"}),o),C("div",{class:"ed-row top"},C("label",{class:"ed-label",text:"Links"}),C("div",{class:"links"},l,C("div",{class:"link-add"},c,u))),C("div",{class:"ed-notes-head"},C("div",{class:"segmented small",role:"group","aria-label":"Notes mode"},d,f)),m,v,M.el,C("div",{class:"sheet-actions"},g,C("span",{class:"spacer"}),p)),D=C("div",{class:"sheet-wrap",hidden:!0},y),R=ef(async()=>{if(!(!i||!e)){e=!1;try{await Th(i),t&&(t=!1,g.querySelector("span").textContent="Delete"),b.textContent="Saved · encrypted"}catch(U){b.textContent="Not saved",console.error(U)}}},500),w=()=>{e=!0,b.textContent="Saving…",R()};async function P(){!i||!t&&!e||(R.cancel(),e=!1,await Th(i),t&&(t=!1,g.querySelector("span").textContent="Delete"),b.textContent="Saved · encrypted")}const E=()=>{n.style.height="auto",n.style.height=`${n.scrollHeight}px`};n.addEventListener("input",()=>{i.title=n.value.trim(),E(),w()}),n.addEventListener("keydown",U=>{U.key==="Enter"&&(U.preventDefault(),m.focus())}),s.addEventListener("change",()=>{s.value&&(i.date=s.value,w())}),m.addEventListener("input",()=>{i.notes=m.value,w()}),Mf(m,{getKey:()=>i?wr(i.id):null,ensureSaved:P,allowLearnings:()=>!0}),v.addEventListener("click",U=>{const J=U.target.closest(".wikilink");if(!J||!i)return;const ht=(J.dataset.title||"").trim().toLowerCase(),pt=of(wr(i.id)).find(Nt=>Nt.entry&&Nt.entry.title.toLowerCase()===ht),Pt=pt?null:Wc().find(Nt=>Nt.title.toLowerCase()===ht);pt||Pt?qc(pt?pt.other:Pt.key):Ve(`No entry called “${J.dataset.title}”`)});function x(){r.replaceChildren(...i.tags.map(U=>{const J=C("button",{class:"tag removable",type:"button","aria-label":`Remove tag ${U}`},C("span",{text:`#${U}`}),qt("close"));return J.addEventListener("click",()=>{i.tags=i.tags.filter(ht=>ht!==U),x(),w()}),J}))}function L(U){const J=U.trim().replace(/^#/,"").replace(/\s+/g,"-").toLowerCase().slice(0,40);J&&!i.tags.includes(J)&&(i.tags=[...i.tags,J],x(),w())}a.addEventListener("keydown",U=>{U.key==="Enter"||U.key===","?(U.preventDefault(),L(a.value),a.value=""):U.key==="Backspace"&&!a.value&&i.tags.length&&(i.tags=i.tags.slice(0,-1),x(),w())}),a.addEventListener("input",()=>{a.value.includes(",")&&(a.value.split(",").slice(0,-1).forEach(L),a.value=a.value.split(",").pop())}),a.addEventListener("blur",()=>{a.value.trim()&&(L(a.value),a.value="")}),o.addEventListener("click",U=>{U.target===o&&a.focus()});function z(){l.replaceChildren(...i.links.map(U=>{const J=C("button",{class:"icon-btn small",type:"button","aria-label":`Remove link ${U}`},qt("close"));J.addEventListener("click",()=>{i.links=i.links.filter(pt=>pt!==U),z(),w()});let ht=U;try{const pt=new URL(U);ht=pt.hostname.replace(/^www\./,"")+(pt.pathname.length>1?pt.pathname:"")}catch{}return C("li",{},qt("link"),C("a",{href:U,target:"_blank",rel:"noopener noreferrer",text:ht,title:U}),J)}))}function B(){let U=c.value.trim();if(U){/^https?:\/\//i.test(U)||(U=`https://${U}`);try{const J=new URL(U);if(!/^https?:$/.test(J.protocol))throw 0}catch{Ve("That doesn’t look like a web link","error");return}i.links.includes(U)||(i.links=[...i.links,U],z(),w()),c.value=""}}u.addEventListener("click",B),c.addEventListener("keydown",U=>{U.key==="Enter"&&(U.preventDefault(),B())});function V(U){d.setAttribute("aria-pressed",String(!U)),f.setAttribute("aria-pressed",String(U)),m.hidden=U,v.hidden=!U,U&&(v.innerHTML=DM(m.value)||'<p class="muted">Nothing to preview yet.</p>')}d.addEventListener("click",()=>V(!1)),f.addEventListener("click",()=>V(!0));let K;const q=()=>{clearTimeout(K),g.classList.remove("confirm"),g.querySelector("span").textContent="Delete"};g.addEventListener("click",async()=>{if(t){i=null,j.close(!0);return}if(!g.classList.contains("confirm")){g.classList.add("confirm"),g.querySelector("span").textContent="Tap again to delete",K=setTimeout(q,3e3);return}const U=i.id;i=null,j.close(!0),await gM(U),Ve("Entry deleted")}),p.addEventListener("click",()=>j.close()),h.addEventListener("click",()=>j.close()),D.addEventListener("pointerdown",U=>{U.target===D&&j.close()}),D.addEventListener("keydown",U=>{U.key==="Escape"&&(U.stopPropagation(),j.close())});const j={el:D,isOpen:!1,open(U,J){i=structuredClone(U),t=J,e=!1,q(),n.value=i.title,s.value=i.date,m.value=i.notes,a.value=c.value="",x(),z(),V(!J&&!!i.notes),b.textContent=J?"New entry":`Edited ${Di(i.updatedAt)}`,g.querySelector("span").textContent=J?"Discard":"Delete",D.hidden=!1,j.isOpen=!0,M.show(),requestAnimationFrame(()=>{D.classList.add("show"),E()}),J&&setTimeout(()=>n.focus({preventScroll:!0}),60)},flush(){i&&e&&R.flush()},close(U=!1){if(j.isOpen){if(!U&&i){a.value.trim()&&(L(a.value),a.value="");const J=!i.title&&!i.notes&&!i.tags.length&&!i.links.length;!(t&&J)&&e&&R.flush()}i=null,M.hide(),j.isOpen=!1,D.classList.remove("show"),setTimeout(()=>{j.isOpen||(D.hidden=!0)},250)}}};return mf("v",j,U=>{const J=Pe()&&zc(U);return J?(j.open(J,!1),!0):!1}),j}const kM=.81,BM=-36,zM=26,HM=.035,VM=.42,Sf=.002,GM=1-Math.pow(Sf,1/320),WM=24;class XM{constructor(){this.n=0,this.m=0,this.cap=0,this.alpha=0,this.ensure(64),this.edges=new Int32Array(0),this.ebias=new Float32Array(0),this.estr=new Float32Array(0),this.deg=new Int32Array(64)}ensure(t){if(t<=this.cap)return;const e=Math.max(64,1<<Math.ceil(Math.log2(t))),n=(r,a,o=Float32Array)=>{const l=new o(a);return r&&l.set(r.subarray(0,Math.min(r.length,a))),l};this.pos=n(this.pos,e*3),this.vel=n(this.vel,e*3),this.deg=n(this.deg,e,Int32Array);const s=e*6+64;this.cellCap=s,this.cx=new Float32Array(s),this.cy=new Float32Array(s),this.cz=new Float32Array(s),this.hs=new Float32Array(s),this.sx=new Float32Array(s),this.sy=new Float32Array(s),this.sz=new Float32Array(s),this.mass=new Float32Array(s),this.point=new Int32Array(s),this.child=new Int32Array(s*8),this.stack=new Int32Array(s),this.cap=e}setGraph(t,e){this.ensure(t),this.n=t,this.m=e.length/2,this.edges=e;const n=this.deg;n.fill(0,0,t);for(let s=0;s<e.length;s++)n[e[s]]++;this.ebias=new Float32Array(this.m),this.estr=new Float32Array(this.m);for(let s=0;s<this.m;s++){const r=e[s*2],a=e[s*2+1];this.ebias[s]=n[r]/(n[r]+n[a]),this.estr[s]=1/Math.min(n[r],n[a])}}reheat(t=.6){this.alpha=Math.max(this.alpha,t)}get active(){return this.alpha>Sf}run(t){if(!this.active||this.n===0)return this.alpha=0,0;const e=performance.now();let n=0;do this.tick(),n++;while(this.active&&performance.now()-e<t);return n}tick(){const{n:t,pos:e,vel:n}=this,s=this.alpha+=(0-this.alpha)*GM;this.links(s),this.charge(s);const r=HM*s,a=1-VM;for(let o=0,l=0;o<t;o++,l+=3)n[l]-=e[l]*r,n[l+1]-=e[l+1]*r,n[l+2]-=e[l+2]*r,n[l]*=a,n[l+1]*=a,n[l+2]*=a,e[l]+=n[l],e[l+1]+=n[l+1],e[l+2]+=n[l+2]}links(t){const{edges:e,ebias:n,estr:s,pos:r,vel:a,m:o}=this;for(let l=0;l<o;l++){const c=e[l*2]*3,u=e[l*2+1]*3;let d=r[u]+a[u]-r[c]-a[c],f=r[u+1]+a[u+1]-r[c+1]-a[c+1],m=r[u+2]+a[u+2]-r[c+2]-a[c+2],v=Math.sqrt(d*d+f*f+m*m)||.001;v=(v-zM)/v*t*s[l],d*=v,f*=v,m*=v;const g=n[l];a[u]-=d*g,a[u+1]-=f*g,a[u+2]-=m*g,a[c]+=d*(1-g),a[c+1]+=f*(1-g),a[c+2]+=m*(1-g)}}build(){const{n:t,pos:e}=this;let n=1/0,s=1/0,r=1/0,a=-1/0,o=-1/0,l=-1/0;for(let c=0;c<t*3;c+=3){const u=e[c],d=e[c+1],f=e[c+2];u<n&&(n=u),u>a&&(a=u),d<s&&(s=d),d>o&&(o=d),f<r&&(r=f),f>l&&(l=f)}this.ncell=0,this.newCell((n+a)/2,(s+o)/2,(r+l)/2,Math.max(a-n,o-s,l-r)/2+.001);for(let c=0;c<t;c++)this.insert(c)}newCell(t,e,n,s){const r=this.ncell++;return this.cx[r]=t,this.cy[r]=e,this.cz[r]=n,this.hs[r]=s,this.sx[r]=0,this.sy[r]=0,this.sz[r]=0,this.mass[r]=0,this.point[r]=-1,this.child.fill(-1,r*8,r*8+8),r}childOf(t,e,n,s){const r=(e>=this.cx[t]?1:0)|(n>=this.cy[t]?2:0)|(s>=this.cz[t]?4:0);let a=this.child[t*8+r];if(a<0){const o=this.hs[t]/2;a=this.newCell(this.cx[t]+(r&1?o:-o),this.cy[t]+(r&2?o:-o),this.cz[t]+(r&4?o:-o),o),this.child[t*8+r]=a}return a}insert(t){const{pos:e}=this,n=e[t*3],s=e[t*3+1],r=e[t*3+2];let a=0;for(let o=0;;o++){this.mass[a]+=1,this.sx[a]+=n,this.sy[a]+=s,this.sz[a]+=r;const l=this.point[a];if(l===-2){a=this.childOf(a,n,s,r);continue}if(l===-1){this.point[a]=t;return}if(o>=WM||this.ncell+16>this.cellCap)return;this.point[a]=-2;const c=l*3,u=this.childOf(a,e[c],e[c+1],e[c+2]);this.mass[u]=1,this.sx[u]=e[c],this.sy[u]=e[c+1],this.sz[u]=e[c+2],this.point[u]=l,a=this.childOf(a,n,s,r)}}charge(t){const{n:e,pos:n,vel:s,stack:r,mass:a,point:o,child:l,hs:c,sx:u,sy:d,sz:f}=this;if(e<2)return;this.build();const m=BM*t;for(let v=0;v<e;v++){const g=v*3,p=n[g],h=n[g+1],b=n[g+2];let M=0,y=0,D=0,R=0;for(r[R++]=0;R>0;){const w=r[--R],P=a[w];if(P===0)continue;const E=o[w];if(E===v&&P===1)continue;let x=u[w]/P-p,L=d[w]/P-h,z=f[w]/P-b,B=x*x+L*L+z*z;const V=c[w]*2;if(E===-2&&V*V/kM>=B){const q=w*8;for(let j=0;j<8;j++){const U=l[q+j];U>=0&&(r[R++]=U)}continue}if(E===v)continue;B<1e-6&&(x=(Math.random()-.5)*.01,L=(Math.random()-.5)*.01,z=(Math.random()-.5)*.01,B=x*x+L*L+z*z),B<1&&(B=Math.sqrt(B));const K=m*P/B;M+=x*K,y+=L*K,D+=z*K}s[g]+=M,s[g+1]+=y,s[g+2]+=D}}radius(){const{n:t,pos:e}=this;if(!t)return 1;let n=0;for(let s=0;s<t*3;s+=3)n+=e[s]*e[s]+e[s+1]*e[s+1]+e[s+2]*e[s+2];return Math.sqrt(n/t)*1.45+1}}const ds=6,Ar=64,ol=new Ut("#4fd8ff"),ll=new Ut("#ffb347"),$c=`
  uniform sampler2D uPos;
  uniform float uTime;
  uniform float uFocus;
  uniform float uDim;
  uniform float uReveal;
  uniform float uFade;
  uniform vec3 uIdea;
  uniform vec3 uLearn;
  uniform vec2 uView;         // viewport, CSS px
  uniform vec2 uGain;         // brightness for big graphs (x: nodes, y: threads): additive glow piles up
  uniform float uPxRatio;
  // the curve every thread follows (and every pulse rides on)
  vec3 threadPoint(vec3 pa, vec3 pb, float t, float seed) {
    vec3 d = pb - pa;
    float len = length(d);
    vec3 dir = d / max(len, 1e-4);
    vec3 side = normalize(cross(dir, abs(dir.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
    vec3 side2 = cross(dir, side);
    float ang = seed * 6.2831;
    return mix(pa, pb, t) + (side * cos(ang) + side2 * sin(ang)) * sin(3.14159 * t) * len * 0.12;
  }
  // pulse position along a thread at time t (same in the ribbon and the sprite)
  float pulseSpeed(float seed, float hi) { return (0.16 + 0.2 * fract(seed * 7.31)) * (1.0 + 1.2 * hi); }
  float pulseT(float seed, float hi) {
    float ph = fract(uTime * pulseSpeed(seed, hi) + seed * 9.7);
    return seed > 0.5 ? ph : 1.0 - ph;
  }
  float growAt() { return clamp((uReveal - 0.35) / 0.55, 0.0, 1.0); }
  vec4 nodeData(float i) {
    return texelFetch(uPos, ivec2(int(mod(i, ${Ar}.0)), int(floor(i / ${Ar}.0))), 0);
  }
  // gentle floating, in world units (the same formula runs in JS for picking)
  vec3 drift(float seed, float t) {
    return 0.07 * vec3(sin(t * 0.41 + seed * 6.283), sin(t * 0.33 + seed * 12.17), sin(t * 0.37 + seed * 4.71));
  }
  vec3 worldPos(float i, out float kind, out float seed) {
    vec4 d = nodeData(i);
    kind = floor(d.w);
    seed = fract(d.w);
    return (modelMatrix * vec4(d.xyz, 1.0)).xyz + drift(seed, uTime);
  }
`,qM=`
  ${$c}
  uniform float uPx;          // pixels per world unit at distance 1
  attribute vec4 aNode;       // index, size, reveal order (0 centre .. 1 edge), degree
  attribute float aHi;        // 1 = neighbour of the focused node
  varying vec2 vUv;
  varying vec3 vCol;
  varying float vA;
  varying float vHot;
  void main() {
    float kind, seed;
    vec3 wp = worldPos(aNode.x, kind, seed);
    float isFocus = abs(aNode.x - uFocus) < 0.5 ? 1.0 : 0.0;
    float rv = smoothstep(aNode.z * 0.75, aNode.z * 0.75 + 0.25, uReveal);
    vec4 mv = viewMatrix * vec4(wp, 1.0);
    float size = aNode.y * (1.0 + 0.45 * isFocus) * (0.35 + 0.65 * rv);
    size = max(size, 7.0 * -mv.z / uPx) * 2.2;               // core never under ~7 px; quad holds the glow
    mv.xy += position.xy * size;
    gl_Position = projectionMatrix * mv;
    vUv = position.xy * 2.0;
    vCol = kind > 0.5 ? uLearn : uIdea;
    float lit = max(aHi, isFocus);
    vA = rv * uFade * mix(1.0, mix(0.16, 1.0, lit), uDim) * mix(uGain.x, 1.0, lit * uDim);
    vHot = isFocus * uDim + 0.25 * min(aNode.w, 6.0) / 6.0;
  }
`,$M=`
  varying vec2 vUv;
  varying vec3 vCol;
  varying float vA;
  varying float vHot;
  void main() {
    float d = length(vUv);
    if (d > 1.0) discard;
    float r = d * 2.2;                                       // 1.0 = the node's own radius
    float core = smoothstep(0.42, 0.16, r);
    float body = smoothstep(1.0, 0.55, r) * 0.55;
    float ring = smoothstep(0.08, 0.0, abs(r - 0.72)) * 0.3;
    float halo = exp(-r * r * 1.1) * 0.42 * (1.0 + vHot) * (1.0 - d);
    vec3 c = vCol * (body + ring + halo) + mix(vCol, vec3(1.0), 0.6) * core * (0.9 + 0.7 * vHot);
    gl_FragColor = vec4(min(c * vA, vec3(1.6)), 1.0);
  }
`,YM=`
  ${$c}
  attribute vec2 aEnds;       // node indices
  attribute vec2 aSeg;        // t at the other end of this segment, side (-1 / +1)
  // position.x: t along the thread (0..1), position.y: per-link seed
  varying float vT;
  varying float vSeed;
  varying float vSide;
  varying vec3 vCol;
  varying float vA;
  varying float vHi;
  void main() {
    float ka, sa, kb, sb;
    vec3 pa = worldPos(aEnds.x, ka, sa);
    vec3 pb = worldPos(aEnds.y, kb, sb);
    float t = position.x;
    float seed = position.y;
    float hi = (abs(aEnds.x - uFocus) < 0.5 || abs(aEnds.y - uFocus) < 0.5) ? 1.0 : 0.0;
    mat4 vp = projectionMatrix * viewMatrix;
    vec4 c0 = vp * vec4(threadPoint(pa, pb, t, seed), 1.0);
    vec4 c1 = vp * vec4(threadPoint(pa, pb, aSeg.x, seed), 1.0);
    // expand into a ribbon in screen space (perpendicular to the segment)
    vec2 s0 = c0.xy / max(c0.w, 1e-3) * uView;
    vec2 s1 = c1.xy / max(c1.w, 1e-3) * uView;
    vec2 dir = (s1 - s0) * sign(aSeg.x - t);
    dir = length(dir) > 1e-4 ? normalize(dir) : vec2(1.0, 0.0);
    float width = 1.6 + 1.4 * hi * uDim;              // half-width, CSS px
    c0.xy += vec2(-dir.y, dir.x) * aSeg.y * width / uView * c0.w;
    gl_Position = c0;
    if (c0.w < 0.05 || c1.w < 0.05) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);   // behind the camera
    vT = t;
    vSeed = seed;
    vSide = aSeg.y;
    vCol = mix(ka > 0.5 ? uLearn : uIdea, kb > 0.5 ? uLearn : uIdea, t);
    vHi = hi * uDim;
    vA = uFade * mix(1.0, mix(0.045, 1.0, hi), uDim) * mix(uGain.y, 1.0, hi * uDim);
  }
`,KM=`
  uniform float uTime;
  uniform float uReveal;
  varying float vT;
  varying float vSeed;
  varying float vSide;
  varying vec3 vCol;
  varying float vA;
  varying float vHi;
  float pulseSpeed(float seed, float hi) { return (0.16 + 0.2 * fract(seed * 7.31)) * (1.0 + 1.2 * hi); }
  void main() {
    // threads grow from one end to the other during the fly-in
    if (vT > clamp((uReveal - 0.35) / 0.55, 0.0, 1.0)) discard;
    // a light pulse travels along every thread (direction alternates by seed)
    float ph = fract(uTime * pulseSpeed(vSeed, vHi) + vSeed * 9.7);
    float t = vSeed > 0.5 ? vT : 1.0 - vT;
    float x = (t - ph) * 9.0;
    float pulse = exp(-x * x);
    float edge = 1.0 - vSide * vSide;                // soft glow across the ribbon
    float base = 0.2 + 0.4 * vHi;
    vec3 c = vCol * (base + pulse * (0.7 + 0.9 * vHi));
    gl_FragColor = vec4(c * vA * edge, 1.0);
  }
`,jM=`
  ${$c}
  attribute vec2 aEnds;
  // position.x: per-link seed
  varying vec3 vCol;
  varying float vA;
  void main() {
    float ka, sa, kb, sb;
    vec3 pa = worldPos(aEnds.x, ka, sa);
    vec3 pb = worldPos(aEnds.y, kb, sb);
    float seed = position.x;
    float hi = (abs(aEnds.x - uFocus) < 0.5 || abs(aEnds.y - uFocus) < 0.5) ? 1.0 : 0.0;
    float t = pulseT(seed, hi * uDim);
    vec4 mv = viewMatrix * vec4(threadPoint(pa, pb, t, seed), 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (9.0 + 7.0 * hi * uDim) * uPxRatio;
    vCol = mix(mix(ka > 0.5 ? uLearn : uIdea, kb > 0.5 ? uLearn : uIdea, t), vec3(1.0), 0.35);
    float ends = smoothstep(0.0, 0.12, t) * smoothstep(1.0, 0.88, t);   // fade out at the nodes
    vA = uFade * ends * step(t, growAt()) * mix(1.0, mix(0.05, 1.0, hi), uDim) * mix(uGain.y, 1.0, hi * uDim) * (mv.z < -0.05 ? 1.0 : 0.0);
  }
`,ZM=`
  ${Wr}
  varying vec3 vCol;
  varying float vA;
  void main() {
    gl_FragColor = vec4(safeColor(vCol * spriteMask() * vA * 0.9), 1.0);
  }
`;function fr(i){let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return(t>>>0)%1e5/1e5}class JM{constructor(){this.group=new yn,this.graph=new yn,this.group.add(this.graph),this.layout=new XM,this.keys=[],this.index=new Map,this.nodes=[],this.adj=[],this.n=0,this.focus=-1,this.dimTarget=0,this.scale=1,this.targetRadius=4,this.spin=0,this.time=0,this.gen=0,this.simActive=!1,this.posDirty=!1,this.worker=null;try{this.worker=new Worker(new URL(""+new URL("layout.worker-C1aJZByD.js",import.meta.url).href,import.meta.url),{type:"module"}),this.worker.onmessage=t=>this.onWorker(t.data),this.worker.onerror=t=>{console.warn("Layout worker failed, using the main thread",t.message),this.worker=null,this.simActive=!0,this.layout.reheat(.5)}}catch{this.worker=null}this.uniforms={uPos:{value:null},uTime:{value:0},uFocus:{value:-1},uDim:{value:0},uReveal:{value:0},uFade:{value:0},uPx:{value:800},uView:{value:new Ct(800,600)},uPxRatio:{value:1},uGain:{value:new Ct(1,1)},uSprite:{value:Zs()},uIdea:{value:new F(ol.r,ol.g,ol.b)},uLearn:{value:new F(ll.r,ll.g,ll.b)}},this.texCap=0,this.nodeMat=new le({uniforms:this.uniforms,vertexShader:qM,fragmentShader:$M,transparent:!0,depthTest:!1,depthWrite:!1,blending:Fe}),this.lineMat=new le({uniforms:this.uniforms,vertexShader:YM,fragmentShader:KM,transparent:!0,depthTest:!1,depthWrite:!1,blending:Fe,side:_n}),this.pulseMat=new le({uniforms:this.uniforms,vertexShader:jM,fragmentShader:ZM,transparent:!0,depthTest:!1,depthWrite:!1,blending:Fe}),this.pulses=null,this.nodeMesh=null,this.lines=null,this.ensureCapacity(256),this.v=new F,this.w=new F}ensureCapacity(t){if(t<=this.texCap)return;const e=Math.max(256,1<<Math.ceil(Math.log2(t))),n=Math.ceil(e/Ar),s=new Float32Array(Ar*n*4);this.texData&&s.set(this.texData.subarray(0,Math.min(this.texData.length,s.length))),this.texData=s,this.tex?.dispose(),this.tex=new zd(s,Ar,n,hn,Mn),this.tex.minFilter=this.tex.magFilter=Ke,this.tex.generateMipmaps=!1,this.tex.needsUpdate=!0,this.uniforms.uPos.value=this.tex,this.nodeMesh&&(this.graph.remove(this.nodeMesh),this.nodeMesh.geometry.dispose(),this.nodeMesh.dispose());const r=new Ys(1,1);this.aNode=new Za(new Float32Array(e*4),4),this.aHi=new Za(new Float32Array(e),1),this.aNode.setUsage(fu),this.aHi.setUsage(fu),r.setAttribute("aNode",this.aNode),r.setAttribute("aHi",this.aHi),this.nodeMesh=new sx(r,this.nodeMat,e),this.nodeMesh.count=0,this.nodeMesh.frustumCulled=!1,this.nodeMesh.renderOrder=2,this.graph.add(this.nodeMesh),this.texCap=e}buildLines(t,e){const n=t.length/2,s=n*ds*4;this.lines&&(this.graph.remove(this.lines),this.lines.geometry.dispose()),this.pulses&&(this.graph.remove(this.pulses),this.pulses.geometry.dispose());const r=new Float32Array(Math.max(1,s)*3),a=new Float32Array(Math.max(1,s)*2),o=new Float32Array(Math.max(1,s)*2),l=new Uint32Array(Math.max(1,n*ds*6)),c=new Float32Array(Math.max(1,n)*3),u=new Float32Array(Math.max(1,n)*2);let d=0,f=0;for(let g=0;g<n;g++){const p=t[g*2],h=t[g*2+1],b=fr(`${e[p]}|${e[h]}`);c[g*3]=b,u[g*2]=p,u[g*2+1]=h;for(let M=0;M<ds;M++){const y=M/ds,D=(M+1)/ds,R=d;for(let w=0;w<4;w++){const P=w>>1;r[d*3]=P?D:y,r[d*3+1]=b,a[d*2]=p,a[d*2+1]=h,o[d*2]=P?y:D,o[d*2+1]=w&1?1:-1,d++}l[f++]=R,l[f++]=R+2,l[f++]=R+1,l[f++]=R+1,l[f++]=R+2,l[f++]=R+3}}const m=new Se;m.setAttribute("position",new Yt(r,3)),m.setAttribute("aEnds",new Yt(a,2)),m.setAttribute("aSeg",new Yt(o,2)),m.setIndex(new Yt(l,1)),m.setDrawRange(0,n*ds*6),this.lines=new Ie(m,this.lineMat),this.lines.frustumCulled=!1,this.lines.renderOrder=1,this.graph.add(this.lines);const v=new Se;v.setAttribute("position",new Yt(c,3)),v.setAttribute("aEnds",new Yt(u,2)),v.setDrawRange(0,n),this.pulses=new Gr(v,this.pulseMat),this.pulses.frustumCulled=!1,this.pulses.renderOrder=3,this.graph.add(this.pulses)}setData(t,e){const n=this.layout,s=this.index,r=n.pos.slice(0,this.n*3),a=t.length,o=new Map;t.forEach((M,y)=>o.set(M.key,y));const l=[],c=t.map(()=>[]);for(const M of e){const y=o.get(M.a),D=o.get(M.b);y===void 0||D===void 0||y===D||(l.push(y,D),c[y].push(D),c[D].push(y))}const u=new Int32Array(l);n.setGraph(a,u),this.ensureCapacity(a);const d=n.pos,f=n.vel,m=12*Math.cbrt(Math.max(1,a)),v=new Uint8Array(a);let g=0;for(let M=0;M<a;M++){const y=s.get(t[M].key);y!==void 0&&(d[M*3]=r[y*3],d[M*3+1]=r[y*3+1],d[M*3+2]=r[y*3+2],v[M]=1),f[M*3]=f[M*3+1]=f[M*3+2]=0}for(let M=0;M<a;M++){if(v[M])continue;g++;const y=c[M].find(P=>v[P]),D=fr(t[M].key),R=fr(t[M].key+"#"),w=fr("#"+t[M].key);if(y!==void 0)d[M*3]=d[y*3]+(D-.5)*20,d[M*3+1]=d[y*3+1]+(R-.5)*20,d[M*3+2]=d[y*3+2]+(w-.5)*20;else{const P=m*Math.cbrt(D*.9+.1),E=R*Math.PI*2,x=Math.acos(2*w-1);d[M*3]=P*Math.sin(x)*Math.cos(E),d[M*3+1]=P*Math.cos(x),d[M*3+2]=P*Math.sin(x)*Math.sin(E)}v[M]=1}this.n=a,this.keys=t.map(M=>M.key),this.nodes=t,this.index=o,this.adj=c,this.edgeCount=u.length/2;const p=this.aNode.array;this.targetRadius=Math.min(7,Math.max(2.6,1.55*Math.cbrt(a)));const h=Math.min(1,Math.max(.5,this.targetRadius/Math.cbrt(Math.max(1,a))/1.1));this.uniforms.uGain.value.set(Math.min(1,Math.max(.35,Math.sqrt(150/Math.max(1,a)))),Math.min(1,Math.max(.25,Math.sqrt(160/Math.max(1,u.length/2)))));for(let M=0;M<a;M++){const y=c[M].length;p[M*4]=M,p[M*4+1]=h*.16*Math.min(3.4,1+.55*Math.sqrt(y)),p[M*4+2]=0,p[M*4+3]=y;const D=t[M].kind==="learning"?1:0;this.texData[M*4+3]=D+Math.min(.999,fr(t[M].key+"s"))}this.aNode.needsUpdate=!0,this.nodeMesh.count=a,this.buildLines(u,t.map(M=>M.key)),this.order(),this.writePositions(),this.focus>=a&&(this.focus=-1),this.setFocus(this.focus);const b=g>0||!s.size?1:.35;this.gen++,this.simActive=a>0,this.worker?(this.layout.alpha=0,this.worker.postMessage({type:"graph",gen:this.gen,n:a,edges:u.slice(),pos:n.pos.slice(0,a*3),alpha:b})):n.reheat(b),s.size||(this.scale=this.targetRadius/n.radius())}onWorker(t){t.type==="pos"&&(t.gen===this.gen&&t.buf.length>=this.n*3&&(this.layout.pos.set(t.buf.subarray(0,this.n*3)),this.posDirty=!0,this.simActive=t.active),this.worker?.postMessage({type:"return",gen:t.gen,buf:t.buf},[t.buf.buffer]))}order(){const{n:t}=this,e=this.layout.pos;let n=1e-6;for(let r=0;r<t;r++)n=Math.max(n,Math.hypot(e[r*3],e[r*3+1],e[r*3+2]));const s=this.aNode.array;for(let r=0;r<t;r++)s[r*4+2]=Math.hypot(e[r*3],e[r*3+1],e[r*3+2])/n;this.aNode.needsUpdate=!0}writePositions(){const{n:t}=this,e=this.layout.pos,n=this.texData;for(let s=0;s<t;s++)n[s*4]=e[s*3],n[s*4+1]=e[s*3+1],n[s*4+2]=e[s*3+2];this.tex.needsUpdate=!0}setFocus(t){this.focus=t,this.uniforms.uFocus.value=t;const e=this.aHi.array;if(e.fill(0,0,this.n),t>=0){e[t]=1;for(const n of this.adj[t])e[n]=1}this.aHi.needsUpdate=!0,this.dimTarget=t>=0?1:0}set reveal(t){this.uniforms.uReveal.value=t}get reveal(){return this.uniforms.uReveal.value}set fade(t){this.uniforms.uFade.value=t}get fade(){return this.uniforms.uFade.value}update(t,e,n,s,r,a,o){this.time=e;const l=this.uniforms;l.uTime.value=e,l.uPx.value=n,l.uView.value.set(r/2,a/2),l.uPxRatio.value=o,l.uDim.value+=(this.dimTarget-l.uDim.value)*Math.min(1,t*6),!this.worker&&this.layout.active&&(this.layout.run(s),this.posDirty=!0,this.simActive=this.layout.active),this.posDirty&&(this.posDirty=!1,this.writePositions());const c=this.targetRadius/this.layout.radius();this.scale+=(c-this.scale)*Math.min(1,t*2.5),this.graph.scale.setScalar(this.scale),this.graph.rotation.y+=this.spin*t,this.group.updateMatrixWorld()}nodeWorld(t,e){const n=this.layout.pos;e.set(n[t*3],n[t*3+1],n[t*3+2]).applyMatrix4(this.graph.matrixWorld);const s=this.texData[t*4+3]%1,r=this.time;return e.x+=.07*Math.sin(r*.41+s*6.283),e.y+=.07*Math.sin(r*.33+s*12.17),e.z+=.07*Math.sin(r*.37+s*4.71),e}nodeSize(t){return this.aNode.array[t*4+1]}pick(t,e,n,s,r,a=10){let o=-1,l=1/0;const c=this.v,u=1/Math.tan(be.degToRad(n.fov)/2);for(let d=0;d<this.n;d++){this.nodeWorld(d,c),c.applyMatrix4(n.matrixWorldInverse);const f=-c.z;if(f<=.05)continue;const m=c.x/f*u*(r/2)+s/2,v=-(c.y/f)*u*(r/2)+r/2,g=Math.max(7,this.nodeSize(d)*u*(r/2)/f)*.5+a,p=Math.hypot(m-t,v-e);p<g&&p-g*.25<l&&(l=p-g*.25,o=d)}return o}screenOf(t,e,n,s,r){return this.nodeWorld(t,r).project(e),r.x=(r.x+1)/2*n,r.y=(1-r.y)/2*s,r}}const pr=9,Dh=matchMedia("(pointer: coarse)").matches,QM=be.smoothstep,ty=i=>1-(1-Math.min(1,Math.max(0,i)))**3,Uh=i=>i<=0?0:i>=1?1:i*i*(3-2*i),ey=i=>Math.atan2(Math.sin(i),Math.cos(i)),Wa=50;function ny({canvas:i,camera:t,onBack:e}){const n=new JM;n.group.visible=!1;const s=C("button",{class:"icon-btn",type:"button","aria-label":"Back to cards",title:"Back to cards (Esc)"},qt("back")),r=C("input",{class:"search-input",type:"search",placeholder:"Find in map","aria-label":"Find a node",autocomplete:"off",enterkeyhint:"go"}),a=C("ul",{class:"map-results",role:"listbox",hidden:!0}),o=C("div",{class:"map-search"},C("label",{class:"search"},qt("search"),r),a),l=C("span",{class:"count"}),c=C("span",{class:"legend-lock",hidden:!0},qt("lock"),C("span",{text:"Learnings hidden: vault locked"})),u=C("div",{class:"map-legend"},C("span",{class:"legend-item"},C("span",{class:"conn-dot idea"}),"Ideas"),C("span",{class:"legend-item"},C("span",{class:"conn-dot learning"}),"Learnings"),c),d=C("p",{class:"map-hint",text:Dh?"Drag to rotate · pinch to zoom · tap a node to open it":"Drag to rotate · scroll to zoom · click a node to open it"}),f=C("div",{class:"map-empty",hidden:!0},C("p",{class:"empty-title",text:"Nothing to map yet"}),C("p",{text:"Every idea and learning becomes a node here. Connect them from a card, or type [[ in its notes."})),m=C("div",{class:"map-labels","aria-hidden":"true"}),v=[];for(let A=0;A<pr;A++){const W=C("span",{class:`map-label${A===0?" main":""}`});W._x=NaN,W._y=NaN,W._node=-1,W._on=!1,m.append(W),v.push(W)}const g=C("section",{id:"map",class:"map-ui",hidden:!0,"aria-label":"Brain map"},C("header",{class:"topbar"},s,o,l),m,f,C("footer",{class:"map-foot"},u,d));s.addEventListener("click",()=>e());let p=!0,h=0,b=!1;const M=()=>{h||(p=!0)};qr(M),Mo(M);function y(A){let W=12345;const tt=()=>(W=W*1103515245+12345&2147483647)/2147483647,et=[];for(let lt=0;lt<A;lt++)et.push({key:`${tt()<.7?"i":"v"}:demo${lt}`,title:`Demo node ${lt+1}`});et.forEach(lt=>{lt.kind=lt.key[0]==="v"?"learning":"idea"});const Dt=[],rt=Math.max(1,Math.round(A/40));for(let lt=1;lt<A;lt++){const Rt=lt%rt,Lt=Math.floor(tt()*lt);Dt.push({a:et[lt].key,b:et[(Lt-Lt%rt+Rt)%lt].key}),tt()<.5&&Dt.push({a:et[lt].key,b:et[Math.floor(tt()*lt)].key})}return{nodes:et,links:Dt}}function D(){p=!1;let A,W;h?{nodes:A,links:W}=y(h):(A=Wc().map(et=>({key:et.key,kind:et.kind,title:et.title})),W=yo()),n.setData(A,W),R=A.map(et=>et.title);const tt=A.filter(et=>et.kind==="idea").length;l.textContent=`${tt} idea${tt===1?"":"s"} · ${A.length-tt} learning${A.length-tt===1?"":"s"} · ${n.edgeCount} connection${n.edgeCount===1?"":"s"}`,f.hidden=A.length>0,c.hidden=h||!(b&&!Pe()),J=ht?n.index.get(ht)??-1:-1,J<0&&(ht=null),U=-1,Pt(!0);for(const et of v)et._node=-2}let R=[];const w={yaw:0,pitch:.2,dist:20,tx:0,ty:0,tz:0},P={yaw:0,pitch:.2,dist:20,tx:0,ty:0,tz:0};let E=0,x=0,L=0,z=-1,B=20;const V=new F,K=new F;function q(){const A=be.degToRad(Wa)/2,W=Math.atan(Math.tan(A)*t.aspect);return n.targetRadius/Math.sin(Math.min(A,W))*1.08+1.5}function j(){const A=Math.cos(w.pitch);t.position.set(w.tx+w.dist*A*Math.sin(w.yaw),w.ty+w.dist*Math.sin(w.pitch),w.tz+w.dist*A*Math.cos(w.yaw)),t.up.set(0,1,0),t.lookAt(w.tx,w.ty,w.tz),t.updateMatrixWorld()}let U=-1,J=-1,ht=null,pt=-2;function Pt(A=!1){const W=U>=0?U:J;W===pt&&!A||(pt=W,n.setFocus(W),i.style.cursor=U>=0?"pointer":"")}function Nt(A,W){J=A,ht=A>=0?n.keys[A]:null,Pt(),W&&A>=0?(z=A,P.dist=Math.max(4,Math.min(B*.45,w.dist))):A>=0?z=-1:(z=-1,P.tx=P.ty=P.tz=0,P.dist=Math.max(P.dist,B*.8))}const $=new Map;let Z=null,xt=0,ct=!1;i.addEventListener("pointerdown",A=>{ct&&(i.setPointerCapture?.(A.pointerId),$.set(A.pointerId,{x:A.clientX,y:A.clientY}),L=performance.now(),d.classList.add("gone"),$.size===1?Z={x:A.clientX,y:A.clientY,sx:A.clientX,sy:A.clientY,moved:!1,t:performance.now()}:(Z=null,xt=It()),E=x=0)}),i.addEventListener("pointermove",A=>{if(!ct)return;if(!$.has(A.pointerId)){A.pointerType==="mouse"&&(Tt.x=A.clientX,Tt.y=A.clientY,Tt.on=!0);return}if($.get(A.pointerId).x=A.clientX,$.get(A.pointerId).y=A.clientY,L=performance.now(),$.size>=2){const et=It();xt>0&&et>0&&(P.dist=ie(P.dist*(xt/et))),xt=et;return}if(!Z)return;const W=A.clientX-Z.x,tt=A.clientY-Z.y;if(!Z.moved&&Math.hypot(A.clientX-Z.sx,A.clientY-Z.sy)>(A.pointerType==="touch"?8:4)&&(Z.moved=!0),Z.moved){const et=3.2/Math.max(320,Math.min(innerWidth,innerHeight));P.yaw-=W*et,P.pitch=Wt(P.pitch+tt*et),w.yaw=P.yaw,w.pitch=P.pitch;const Dt=performance.now(),rt=Math.max(8,Dt-Z.t)/1e3;E=-W*et/rt,x=tt*et/rt,Z.t=Dt,U=-1,Pt()}Z.x=A.clientX,Z.y=A.clientY,A.pointerType==="mouse"&&(Tt.x=A.clientX,Tt.y=A.clientY)});const At=A=>{if($.has(A.pointerId)){if($.delete(A.pointerId),$.size===1){const[W]=$.values();Z={x:W.x,y:W.y,sx:W.x,sy:W.y,moved:!0,t:performance.now()},xt=0;return}$.size===0&&Z&&!Z.moved&&A.type==="pointerup"&&ce(A.clientX,A.clientY),Z?.moved&&performance.now()-Z.t>80&&(E=x=0),Z=null,xt=0}};i.addEventListener("pointerup",At),i.addEventListener("pointercancel",At),i.addEventListener("pointerleave",A=>{A.pointerType==="mouse"&&(Tt.on=!1,U=-1,Pt())}),i.addEventListener("wheel",A=>{if(!ct)return;A.preventDefault(),L=performance.now(),d.classList.add("gone");const W=A.deltaMode===1?A.deltaY*16:A.deltaY;P.dist=ie(P.dist*Math.exp(W*.0014))},{passive:!1});const Tt={x:0,y:0,on:!1},It=()=>{const[A,W]=$.values();return A&&W?Math.hypot(A.x-W.x,A.y-W.y):0},ie=A=>Math.min(B*2.6,Math.max(1.6,A)),Wt=A=>Math.min(1.35,Math.max(-1.35,A));function ce(A,W){const tt=n.pick(A,W,t,innerWidth,innerHeight,Dh?14:8);if(tt<0){Nt(-1);return}Nt(tt,!1),me.tap(),h||qc(n.keys[tt])}let I=[],ve=0;function st(){const A=r.value.trim().toLowerCase();if(!A){a.hidden=!0,I=[];return}I=[];for(let W=0;W<R.length&&I.length<8;W++)R[W].toLowerCase().includes(A)&&I.push(W);I.sort((W,tt)=>(R[W].toLowerCase().startsWith(A)?0:1)-(R[tt].toLowerCase().startsWith(A)?0:1)),ve=0,a.replaceChildren(...I.map((W,tt)=>{const et=C("li",{class:`map-result${tt===ve?" sel":""}`,role:"option"},C("span",{class:`conn-dot ${n.nodes[W].kind}`}),C("span",{class:"conn-name",text:R[W]}),C("span",{class:"conn-kind",text:`${n.adj[W].length} link${n.adj[W].length===1?"":"s"}`}));return et.addEventListener("pointerdown",Dt=>{Dt.preventDefault(),ot(W)}),et})),I.length||a.append(C("li",{class:"mention-empty",text:"No node matches"})),a.hidden=!1}function ot(A){Nt(A,!0),a.hidden=!0,r.blur(),me.tap()}r.addEventListener("input",st),r.addEventListener("focus",st),r.addEventListener("blur",()=>setTimeout(()=>{a.hidden=!0},120)),r.addEventListener("keydown",A=>{if(A.key==="ArrowDown"||A.key==="ArrowUp"){if(A.preventDefault(),!I.length)return;ve=(ve+(A.key==="ArrowDown"?1:I.length-1))%I.length,a.querySelectorAll(".map-result").forEach((W,tt)=>W.classList.toggle("sel",tt===ve))}else A.key==="Enter"?(A.preventDefault(),I.length&&ot(I[ve])):A.key==="Escape"&&(A.stopPropagation(),r.value?(r.value="",st(),Nt(-1)):r.blur())});function at(A,W,tt,et,Dt){if(W<0){A._on&&(A._on=!1,A.classList.remove("on"));return}A._node!==W&&(A._node=W,A.textContent=R[W]||"",A.classList.toggle("learning",n.nodes[W].kind==="learning")),A._on||(A._on=!0,A.classList.add("on"));const rt=Math.round(tt),lt=Math.round(et+(Dt?14:10));(rt!==A._x||lt!==A._y)&&(A._x=rt,A._y=lt,A.style.transform=`translate(-50%, 0) translate(${rt}px, ${lt}px)`)}const yt=new Float32Array(pr),ft=new Float32Array(pr);function T(A,W,tt){for(let et=0;et<tt;et++)if(Math.abs(yt[et]-A)<120&&Math.abs(ft[et]-W)<26)return!1;return!0}function _(){const A=pt;let W=0;if(A>=0&&n.fade>.5){n.screenOf(A,t,innerWidth,innerHeight,V),V.z<1&&(yt[W]=V.x,ft[W]=V.y+4,at(v[W++],A,V.x,V.y,!0));const tt=n.adj[A];for(let et=0;et<tt.length&&W<pr;et++)n.screenOf(tt[et],t,innerWidth,innerHeight,K),!(K.z>=1||!T(K.x,K.y,W))&&(yt[W]=K.x,ft[W]=K.y,at(v[W++],tt[et],K.x,K.y,!1))}for(let tt=W;tt<pr;tt++)at(v[tt],-1)}let H=0;const Q={map:n,el:g,get group(){return n.group},get active(){return ct},get demo(){return h},setDemo(A){h=A|0,p=!0},async enter(){b=await Nr().catch(()=>!1),(p||!n.n)&&D(),c.hidden=h||!(b&&!Pe()),B=q(),Nt(-1),z=-1,H=B*3.4,Object.assign(w,{yaw:0,pitch:0,dist:H,tx:0,ty:0,tz:0}),Object.assign(P,{yaw:.55,pitch:.22,dist:B,tx:0,ty:0,tz:0}),E=x=0,n.group.visible=!0,n.reveal=0,n.fade=1,r.value="",a.hidden=!0,d.classList.remove("gone"),g.hidden=!1,g.classList.remove("show"),j()},showUI(){ct=!0,L=performance.now(),requestAnimationFrame(()=>g.classList.add("show")),setTimeout(()=>d.classList.add("gone"),6e3)},flyIn(A){const W=ty(A);w.dist=be.lerp(H,P.dist,W),w.yaw=P.yaw*W,w.pitch=P.pitch*W,n.reveal=Math.min(1,Uh(A*1.3+.04)),j()},beginExit(){ct=!1,g.classList.remove("show"),Nt(-1),U=-1,Pt();for(const A of v)at(A,-1);i.style.cursor="",nt={...w,yaw:ey(w.yaw)}},flyOut(A){const W=Uh(A);w.dist=be.lerp(nt.dist,B*3.4,W*W),w.yaw=nt.yaw*(1-W),w.pitch=nt.pitch*(1-W),w.tx=nt.tx*(1-W),w.ty=nt.ty*(1-W),w.tz=nt.tz*(1-W),n.fade=1-QM(A,.1,.85),j()},finishExit(){n.group.visible=!1,g.hidden=!0,$.clear(),Z=null},update(A,W,tt,et,Dt=1){if(p&&D(),ct){if(!Z&&$.size===0){P.yaw+=E*A,P.pitch=Wt(P.pitch+x*A);const lt=Math.exp(-A*4);E*=lt,x*=lt,performance.now()-L>3500&&pt<0&&(P.yaw+=A*.06)}z>=0&&z<n.n&&(n.nodeWorld(z,V),P.tx=V.x,P.ty=V.y,P.tz=V.z);const rt=1-Math.exp(-A*5);if(w.yaw+=(P.yaw-w.yaw)*Math.min(1,rt*2.4),w.pitch+=(P.pitch-w.pitch)*Math.min(1,rt*2.4),w.dist+=(P.dist-w.dist)*rt,w.tx+=(P.tx-w.tx)*rt,w.ty+=(P.ty-w.ty)*rt,w.tz+=(P.tz-w.tz)*rt,j(),Tt.on&&!Z&&$.size===0&&!lc()){const lt=n.pick(Tt.x,Tt.y,t,innerWidth,innerHeight,6);lt!==U&&(U=lt,Pt())}}n.update(A,W,tt,et,innerWidth,innerHeight,Dt),ct&&_()}};let nt=w;return Bc(()=>{M(),Nr().then(A=>{b=A})}),Q}function iy(){window.addEventListener("load",()=>{try{"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(c=>{c.active&&c.update().catch(()=>{})}).catch(c=>console.warn("SW registration failed",c))}catch(c){console.warn("Service worker unavailable",c)}});const i=document.getElementById("install"),t=document.getElementById("ios-hint");if(matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0){document.documentElement.classList.add("standalone");return}const n=()=>{i.hidden=!1,requestAnimationFrame(()=>i.classList.add("show"))},s=()=>{i.classList.remove("show"),setTimeout(()=>{i.hidden=!0,i.disabled=!1},300)},r=navigator.userAgent;if((/iPhone|iPad|iPod/.test(r)||r.includes("Macintosh")&&navigator.maxTouchPoints>1)&&/Safari/.test(r)&&!/CriOS|FxiOS|EdgiOS|OPiOS/.test(r)){n(),i.addEventListener("click",()=>{t.hidden=!t.hidden}),document.getElementById("ios-hint-close").addEventListener("click",()=>{t.hidden=!0});return}let l=null;window.addEventListener("beforeinstallprompt",c=>{c.preventDefault(),l=c,n()}),i.addEventListener("click",async()=>{l&&(i.disabled=!0,l.prompt(),await l.userChoice,l=null,s())}),window.addEventListener("appinstalled",s)}const jn=new URLSearchParams(location.search),Hi=matchMedia("(pointer: coarse)").matches||Math.min(screen.width,screen.height)<700,sy=matchMedia("(prefers-reduced-motion: reduce)").matches,Pn=i=>document.querySelector(i),Ms=i=>i<=0?0:i>=1?1:i*i*(3-2*i),cl=i=>Math.min(1,Math.max(0,i))**2.2,Ih=i=>1-(1-Math.min(1,Math.max(0,i)))**3,ul=i=>i<0?0:i>1?1:i,_e=be.smoothstep,on=be.lerp,Bs=Pn("#scene"),zs=new ex({canvas:Bs,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});zs.setClearColor(0,1);zs.toneMapping=Wn;const ry=Hi?1.5:2,Ef=Math.min(window.devicePixelRatio||1,ry);let nn=Number(jn.get("dpr"))||Ef;const ay=jn.has("dpr"),oe=new qe(50,1,.05,200),Xt=new qe(78,1,.05,200),cc=new qe(62,1,.05,200),bf=new mo,wf=new mo,$t=new Ax({count:Number(jn.get("n"))||(Hi?12e3:24e3)}),Hs=new Lx;bf.add($t.group);const Yc=new mo,Vs=new yn;Vs.add(Hs.points);Yc.add(Vs);const Kc=new Kx({count:Hi?350:600});Yc.add(Kc.points);const Bt=new Gx({lines:Hi?300:500}),Ee=new qx({count:Hi?1500:2500});wf.add(Ee.group,Bt.group);const En=new px(zs),Tf=new go(bf,oe),kr=new go(wf,Xt);kr.clear=!1;kr.enabled=!1;En.addPass(Tf);En.addPass(kr);const cn=new Is(new Ct(256,256),1.1,0,.35);cn.compositeMaterial.uniforms.bloomFactors.value=[1,.5,.2,.06,0];let uc=.5;const oy=cn.setSize.bind(cn);cn.setSize=(i,t)=>oy(Math.max(4,Math.round(i*uc*2)),Math.max(4,Math.round(t*uc*2)));const mr=1.1;jn.has("nobloom")||En.addPass(cn);const jc=new go(Yc,oe);jc.clear=!1;En.addPass(jc);const Af=new mo,Eo=new go(Af,Xt);Eo.clear=!1;Eo.enabled=!1;En.addPass(Eo);En.addPass(new Xd({uniforms:{tDiffuse:{value:null},uFloor:{value:.03}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float uFloor; varying vec2 vUv; void main(){ vec4 c = texture2D(tDiffuse, vUv); gl_FragColor = vec4(max(c.rgb - uFloor, 0.0) / (1.0 - uFloor), 1.0); }"}));En.addPass(new vx);const ro=[NaN,NaN],Fh=[NaN,NaN];let Cf=14,Cr=800;const $r=36;let ao=$r,oo=500;function Zc(i){if(Math.abs(i-oe.fov)<1e-4&&ao===i)return;ao=i,oe.fov=i,oe.updateProjectionMatrix();const t=window.innerHeight*nn;Cr=t/(2*Math.tan(be.degToRad(i)/2)),$t.setViewport(Cr,window.innerWidth*nn,t,nn)}function vn(i){Math.abs(i-Xt.fov)<1e-4||(Xt.fov=i,Xt.updateProjectionMatrix(),oo=window.innerHeight*nn/(2*Math.tan(be.degToRad(i)/2)))}function Jc(){const i=window.innerWidth,t=window.innerHeight;zs.setPixelRatio(nn),zs.setSize(i,t,!1),En.setPixelRatio(nn),En.setSize(i,t),cn.resolution.set(Math.round(i*nn*.5),Math.round(t*nn*.5)),oe.aspect=i/t,Xt.aspect=i/t,Xt.updateProjectionMatrix(),cc.aspect=i/t,cc.updateProjectionMatrix(),ro[0]=ro[1]=NaN,oo=t*nn/(2*Math.tan(be.degToRad(Xt.fov)/2));const e=be.degToRad($r),n=19;Cf=n/2/Math.tan(e/2);const s=n*oe.aspect,r=be.smoothstep(oe.aspect,.6,1.3),a=be.clamp(s*be.lerp(.62,.38,r),3.6,10);Ii.value=a-.34;const o=Math.tan(be.degToRad(25)),l=2*o*Math.max(8.8/2/o,5.4/2/(o*oe.aspect));$t.setTipScale(n/l);const c=ao;ao=-1,Zc(c),Bt.layout(Xt)}window.addEventListener("resize",Jc);Jc();const Ce={x:0,y:0,tx:0,ty:0,ndc:new Ct},ye=new Zx($t.uniforms);window.addEventListener("pointermove",i=>{Ce.tx=i.clientX/window.innerWidth*2-1,Ce.ty=i.clientY/window.innerHeight*2-1,Ce.ndc.set(Ce.tx,-Ce.ty),(i.pointerType!=="touch"||ye.touching)&&(ye.move(i.clientX,i.clientY),ye.enter())},{passive:!0});window.addEventListener("pointerdown",i=>{i.pointerType==="touch"&&(ye.touching=!0,ye.leave()),ye.move(i.clientX,i.clientY),ye.enter(),i.target===Bs&&Gt==="home"&&(ye.shock(i.clientX,i.clientY),$t.flash(.25),me.tap())},{passive:!0});const Rf=i=>{i.pointerType==="touch"&&(ye.touching=!1,ye.leave())};window.addEventListener("pointerup",Rf,{passive:!0});window.addEventListener("pointercancel",Rf,{passive:!0});document.documentElement.addEventListener("pointerleave",i=>{i.pointerType!=="touch"&&ye.leave()});window.addEventListener("blur",()=>{ye.touching=!1,ye.leave()});Pn("#home");const ly=Pn("#drop"),ys=Pn("#drop-input"),cy=Pn("#enter"),Nh=Pn("#enter-count"),Pf=Pn("#fork"),fs=Jd.map(i=>{const t=document.createElement("button");return t.className=`fork-btn ${i.key}`,t.type="button",t.textContent=i.label,t.addEventListener("click",()=>Br(i.key)),t.addEventListener("pointerenter",()=>{fc=i.key}),t.addEventListener("pointerleave",()=>{fc=null}),Pf.append(t),t}),Gs=RM({onBack:()=>Kr(),onMap:()=>bo()}),Ws=FM({onBack:()=>Kr(),onMap:()=>bo()}),$e=ny({canvas:Bs,camera:Xt,onBack:()=>zr()});Af.add($e.group);document.body.append(Gs.el,Ws.el,$e.el);jn.has("graph")&&$e.setDemo(Math.min(2e4,Number(jn.get("graph"))||1200));const Xa=Pn("#sound");function Lf(){Xa.replaceChildren(qt(me.enabled?"sound":"mute")),Xa.setAttribute("aria-pressed",String(me.enabled)),Xa.setAttribute("aria-label",me.enabled?"Sound on":"Sound off")}Xa.addEventListener("click",()=>{me.enabled=!me.enabled,Lf(),me.tap()});Lf();if(window.visualViewport){const i=window.visualViewport,t=()=>{const e=Math.max(0,window.innerHeight-i.height-i.offsetTop);document.documentElement.style.setProperty("--kb",`${e}px`)};i.addEventListener("resize",t),i.addEventListener("scroll",t)}const hc=new Map;let Oh="";const Ts=[];let Me=0;function Qc(i=!1){const t=Fi(),e=t.map(s=>s.id).join(",");(e!==Oh||i)&&(Oh=e,Hs.setIdeas(t,hc));const n=t.length;$t.setGrow(Math.min(1,Math.log1p(n)/Math.log1p(60))),Nh.textContent=n?String(n):"",Nh.hidden=!n}Mo(()=>Qc());const qa=new F,dc=new F,kh=new Gd;ly.addEventListener("submit",async i=>{i.preventDefault();const t=ys.value.trim();if(!t||Gt!=="home")return;ys.value="";let e;try{e=await rM(t)}catch(o){console.error(o),Ve("Could not save that idea","error");return}hc.set(e.id,1e8),Qc(!0);const n=ys.getBoundingClientRect(),s=new Ct((n.left+n.width/2)/innerWidth*2-1,-((n.top-110)/innerHeight*2-1));kh.setFromCamera(s,oe);const r=kh.ray.at(6.5,qa.clone());Vs.worldToLocal(r);const a=new Nx({idea:e,start:r,onLand:o=>{hc.delete(o.id),Hs.setBirth(o.id,Me),$t.flash(.45),me.land()}});Vs.add(a.group),Ts.push(a),me.whoosh(),ys.focus({preventScroll:!0})});function uy(){for(const i of Ts)i.finish(),i.dispose();Ts.length=0}let Gt="home",fe=0,ps=null,fc=null;const pc=new F,hy=1.3,dy=1.1,fy=.9,py=2.3,my=1.6,gy=1;let Df="ideas",Rr=!1;const oi=new F,lo=new F(.45,-2.6,0),Ra=new F,Ss=new F,Bh=new F,ai=new F,Pa=new F,zh=new F,Hh=new F,La=new F,hl=new F,vy=new Set(["home","tunnel","fork","ideas","vault","map"]);let Yr=1,gr=0,Vh=0;function un(i){Gt=i,fe=0,Yr=.8,document.body.dataset.mode=i}function Gh(i){return vo(0,Me,i),i.y=hi,$t.group.localToWorld(i)}function Uf(){const i=Math.sin(Me*.3)*.15,t=-.6;lo.set(.08*Ii.value,t,0),oi.set(lo.x+Ce.x*1.2,t+1.4+i-Ce.y*.8,Cf)}const wn=2.5,Wh=.12,zn=1.05,Da=1.22,Xh=.06,qh=.12,de={fov:$r,shake:0,roll:0,blur:0,gain:1};function Ua(i,t){return vo(Math.max(0,i),Me,t),t.y=hi+Fs*i,$t.group.localToWorld(t)}function $h(i){Uf(),Ua(Da,ai);const t=zn-Wh,e=wn-zn;if(i<zn){const n=ul((i-Wh)/t),s=n*n*(3-2*n)+qh*(n*n*n-n*n);Pa.set(on(oi.x,ai.x,.5),ai.y+3.5,on(oi.z,ai.z,.7));const r=(1-s)*(1-s),a=2*(1-s)*s,o=s*s;oe.position.set(r*oi.x+a*Pa.x+o*ai.x,r*oi.y+a*Pa.y+o*ai.y,r*oi.z+a*Pa.z+o*ai.z),Ua(Da-.3,Ss),Ss.lerpVectors(lo,Ss,Ms(n)),de.fov=on($r,52,Ms(n)),de.shake=.0015*Math.sin(Math.PI*n),de.roll=0,de.blur=0}else{const n=ul((i-zn)/e),s=oi.distanceTo(ai)*1.15,r=(Da-Xh)*Fs*1.08,a=ul(qh*s/t*(e/r)),o=a*n+(1-a)*n*n*(.6+.4*n),l=on(Da,Xh,o);Ua(l,oe.position),Ua(l-.28,Ss),de.fov=on(52,88,n*n),de.shake=.0015+.009*n*n,de.roll=1.1*n**2.5,de.blur=.1*_e(n,.1,.6),de.gain=1+2.2*_e(i,zn-.2,zn+.5)*_e(l,.12,.55)}i<zn&&(de.gain=1+2.2*_e(i,zn-.2,zn+.5))}function Yh(){Bh.subVectors(Ss,oe.position).normalize();const i=_e(-Bh.y,.35,.97);oe.up.set(0,1-i,-i).normalize(),oe.lookAt(Ss),de.roll&&oe.rotateZ(de.roll),de.shake&&(oe.rotateX(de.shake*(Math.sin(Me*37.1)*.6+Math.sin(Me*23.7+1.3)*.4)),oe.rotateY(de.shake*(Math.sin(Me*31.3+2.1)*.6+Math.sin(Me*19.9)*.4))),Zc(de.fov)}function _y(){Bt.group.visible||(Bt.group.visible=!0,Bt.fork=0,Bt.speed=Bt.targetSpeed=48,Ee.fade=0,Xt.position.set(0,0,0))}cy.addEventListener("click",()=>If());function If(){Gt==="home"&&(uy(),ys.blur(),un("dive"),me.dive())}function Br(i){Gt!=="fork"&&Gt!=="tunnel"||(ps=Bt.portals.find(t=>t.key===i),pc.copy(Xt.position),un("steer"),me.portal())}function Kr(){if(Gt==="ideas")Gs.hide();else if(Gt==="vault")Ws.hide();else if(Gt!=="fork"&&Gt!=="tunnel")return;un("back"),me.dive(),history.state?.iv&&history.back()}async function bo(){Gt!=="ideas"&&Gt!=="vault"||Rr||(Rr=!0,Df=Gt,xf(),So(),Gt==="ideas"?Gs.hide():Ws.hide(),history.pushState({iv:"map"},""),me.portal(),un("mapIn"),await $e.enter(),Rr=!1,fe=0)}function zr(i=!1){Gt!=="map"&&Gt!=="mapIn"||(xf(),So(),$e.beginExit(),un("mapOut"),me.dive(),!i&&history.state?.iv==="map"&&history.back())}window.addEventListener("popstate",()=>{Gt==="map"||Gt==="mapIn"?zr(!0):(Gt==="ideas"||Gt==="vault")&&Kr()});window.addEventListener("keydown",i=>{const t=/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)||document.activeElement?.isContentEditable;if(i.key==="Escape"){if(Lh())return;if(lc()){So();return}if(Gt==="map"||Gt==="mapIn"){t?document.activeElement.blur():zr();return}Gt==="ideas"&&Gs.editing?Gs.closeEditor():Gt==="vault"&&Ws.editing?Ws.closeEditor():["ideas","vault","fork","tunnel"].includes(Gt)?Kr():Gt==="home"&&t&&ys.blur();return}if(!t&&(i.key==="f"||i.key==="F")&&!i.ctrlKey&&!i.metaKey&&!i.altKey){Of();return}if(!t&&(i.key==="m"||i.key==="M")&&!i.ctrlKey&&!i.metaKey&&!i.altKey&&!lc()&&!Lh()&&!document.querySelector(".dialog-wrap")){Gt==="ideas"||Gt==="vault"?bo():Gt==="map"&&zr();return}(Gt==="fork"||Gt==="tunnel")&&((i.key==="ArrowLeft"||i.key==="1")&&Br("ideas"),(i.key==="ArrowRight"||i.key==="2")&&Br("vault"))});const Kh=new Ct;Bs.addEventListener("click",i=>{if(Gt!=="fork")return;Kh.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1);const t=Bt.pick(Kh,Xt);t&&Br(t)});function xy(i){history.pushState({iv:i},""),Ff(i)}function Ff(i){un(i),i==="ideas"?Gs.show():Ws.show()}let Be=!0,Xe=!1;const jh=[0,0];let Zh=!1;function My(i){fe+=i,Yr-=i,Ce.x+=(Ce.tx-Ce.x)*Math.min(1,i*2),Ce.y+=(Ce.ty-Ce.y)*Math.min(1,i*2),ye.enabled=Gt==="home";let t=0;switch(Gt){case"home":{Uf(),oe.up.set(0,1,0),oe.position.copy(oi),oe.lookAt(lo),Zc($r),de.blur=0,de.gain=1,$t.fade=1,cn.strength=mr,Be=!0,Xe=!1,Gh(Ra),hl.copy(Ra).project(oe);const n=Math.hypot(ye.sx-hl.x*innerWidth/2,ye.sy-hl.y*innerHeight/2);t=ye.present?1-_e(n,60,220):0,$t.targetSpin=1+.6*gr;break}case"dive":{$t.targetSpin=1+5*_e(fe,0,1.3),$h(fe),Yh(),Be=!0,fe>wn-.8&&(_y(),Xe=!0),$t.fade=1-_e(fe,wn-.45,wn),Bt.fade=_e(fe,wn-.65,wn-.1),Bt.open=.55*_e(fe,wn-.65,wn),Xt.position.set(0,0,0),Xt.rotation.set(0,0,de.roll),vn(de.fov),cn.strength=mr*(1-.3*_e(fe,1.4,2.3)),fe>=wn&&(Vh=de.roll,$t.fade=0,Be=!1,un("tunnel"));break}case"tunnel":{const n=fe/hy,s=Ms(n);Be=!1,Xe=!0,Bt.fade=1,Bt.open=Math.min(1,Bt.open+i*1.3),fe>.5&&(Bt.targetSpeed=5),Bt.fork=_e(n,.45,1),cn.strength=mr*(.7+.3*s);const r=.009*(1-s);Xt.position.set(Math.sin(Me*1.3)*.05,Math.cos(Me*1.1)*.05,0),Xt.rotation.set(r*Math.sin(Me*37.1),r*Math.sin(Me*31.3+2.1),Vh*(1-s)+Math.sin(fe*.8)*.08*s),vn(on(88,62,s)),n>=1&&un("fork");break}case"fork":{Be=!1,Xe=!0,cn.strength=mr,Xt.position.set(Ce.x*.25,-Ce.y*.18,0),Xt.rotation.set(0,0,0),vn(62);const n=fc||(Hi?null:Bt.pick(Ce.ndc,Xt));Bs.style.cursor=n?"pointer":"";for(let s=0;s<Bt.portals.length;s++){const r=Bt.portals[s];r.targetHover=r.key===n?1:0}break}case"steer":{const n=fe/dy,s=Ms(Math.min(1,n*1.3));Xt.position.set(on(pc.x,ps.mesh.position.x,s),on(pc.y,0,s),on(0,ec+.6,cl(n))),Xt.rotation.set(0,0,0),Ee.group.position.copy(Xt.position),vn(62+18*Math.sin(Math.PI*Math.min(1,n))),Bt.targetSpeed=30;for(let r=0;r<Bt.portals.length;r++){const a=Bt.portals[r];a.targetHover=a===ps?1:0,a.alpha=a===ps?1-_e(n,.72,1):1-_e(n,0,.45)}if(Bt.fade=1-_e(n,.45,1),Ee.fade=_e(n,.35,1)*(ps.key==="vault"?.55:1),n>=1){Bt.group.visible=!1,Bt.fade=0;for(let r=0;r<Bt.portals.length;r++)Bt.portals[r].alpha=1;Xt.position.set(0,0,0),Ee.group.position.set(0,0,0),vn(62),Bs.style.cursor="",xy(ps.key)}break}case"ideas":case"vault":{Be=!1,Xe=!0;{const n=Gt==="vault"?.55:1;Ee.fade+=Math.sign(n-Ee.fade)*Math.min(Math.abs(n-Ee.fade),i*1.2)}Xt.position.set(0,0,0),Xt.rotation.set(-Ce.y*.04,-Ce.x*.06,0);break}case"mapIn":{const n=Rr?0:Math.min(1,fe/my);Be=!1,Xe=!0,Rr||(vn(on(62,Wa,Ih(n))+9*Math.sin(Math.PI*n)),$e.flyIn(n)),Ee.group.position.copy(Xt.position),Ee.fade+=(.75-Ee.fade)*Math.min(1,i*3),n>=1&&(un("map"),$e.showUI());break}case"map":{Be=!1,Xe=!0,vn(Wa),Ee.group.position.copy(Xt.position),Ee.fade+=(.75-Ee.fade)*Math.min(1,i*3);break}case"mapOut":{const n=Math.min(1,fe/gy);Be=!1,Xe=!0,$e.flyOut(n),vn(on(Wa,62,Ms(n))+6*Math.sin(Math.PI*n)),Ee.group.position.copy(Xt.position),n>=1&&($e.finishExit(),Xt.position.set(0,0,0),Xt.rotation.set(0,0,0),Ee.group.position.set(0,0,0),vn(62),Ff(Df));break}case"back":{const n=fe/fy;Be=!1,Xe=!0,Bt.group.visible=!0,Bt.fork=0,Bt.fade=Ms(Math.min(1,n*3)),Bt.open=Ih(n),Bt.targetSpeed=50,Ee.fade=Math.max(0,Ee.fade-i*2.5),Xt.position.set(0,0,0),Xt.rotation.set(0,0,1.1*cl(n)),vn(on(62,88,cl(n))),n>=1&&($t.spin=6,$t.targetSpin=1,un("emerge"));break}case"emerge":{const n=Math.min(1,fe/py);$t.targetSpin=1,$h(wn*(1-n)),Yh(),Be=!0,$t.fade=_e(fe,0,.5),Bt.fade=1-_e(fe,0,.5),Bt.open=1-_e(fe,0,.5),Xt.rotation.set(0,0,de.roll),vn(de.fov),Xe=Bt.fade>.001,Xe||(Bt.group.visible=!1),cn.strength=mr*(.7+.3*_e(fe,.3,1)),n>=1&&un("home");break}}gr+=(t-gr)*Math.min(1,i*4),ye.calm=.95*gr,ye.update(i),$t.hover=gr,Gh(Ra),$t.coreVis=_e(oe.position.distanceTo(Ra),.9,4.5),i>0&&(La.subVectors(oe.position,zh).divideScalar(i),La.lengthSq()>14400&&La.set(0,0,0),Hh.lerp(La,Math.min(1,i*15))),zh.copy(oe.position),$t.uniforms.uCamVel.value.copy(Hh),$t.uniforms.uBlur.value=de.blur,$t.uniforms.uGain.value=de.gain,Kc.uniforms.uFade.value=$t.fade,Hs.uniforms.uFade.value=$t.fade,Tf.enabled=Be,jc.enabled=Be,kr.enabled=Xe,kr.clear=!Be,Eo.enabled=Xe&&$e.group.visible;const e=Gt==="fork"||Gt==="tunnel"&&Bt.fork>.6;if(e!==Zh&&(Zh=e,Pf.classList.toggle("show",e),e))for(let n=0;n<fs.length;n++)jh[n]=fs[n].offsetWidth/2+10;if(e){const n=Gt==="fork"?Xt:cc;for(let s=0;s<Bt.portals.length;s++){const r=Bt.portals[s];qa.copy(r.mesh.position).add(dc.set(0,-1.3*r.baseScale,0)).project(n);const a=jh[s],o=Math.round(Math.min(innerWidth-a,Math.max(a,(qa.x+1)/2*innerWidth))),l=Math.round((1-qa.y)/2*innerHeight);(o!==ro[s]||l!==Fh[s])&&(ro[s]=o,Fh[s]=l,fs[s].style.transform=`translate(-50%, 0) translate(${o}px, ${l}px)`);const c=r.targetHover>0;c!==fs[s]._hov&&(fs[s]._hov=c,fs[s].classList.toggle("hover",c))}}}const wo=[{n:.35,dpr:.55,bloom:.25},{n:.45,dpr:.65,bloom:.3},{n:.6,dpr:.75,bloom:.35},{n:.75,dpr:.85,bloom:.4},{n:1,dpr:.92,bloom:.5},{n:1,dpr:1,bloom:.5}],Xs=wo.length-1,Nf=jn.has("q");let He=Nf?Math.max(0,Math.min(Xs,Number(jn.get("q"))|0)):Xs;const Jh=new Float64Array(wo.length),Qh=new Float64Array(wo.length).fill(10);let vr=-1,td=0,ed=0,$a=0,Mr=0,Ia=0,wi=0,ms=60,tu=0;const Fa=[60,75,90,100,120,144,165,240];function co(i){He=i;const t=wo[i];$t.setActiveFraction(t.n),uc=t.bloom,ay||(nn=Math.max(.6,Ef*t.dpr)),Jc(),Yr=.6}const As=Pn("#fps");As.hidden=!jn.has("fps");function Of(){As.hidden=!As.hidden,As.hidden||kf()}function kf(){As.textContent=`${tu.toFixed(0)} fps · ${ms} Hz · Q${He}/${Xs} · ${($t.activeCount/1e3).toFixed(1)}k · dpr ${nn.toFixed(2)}`}{const i=Pn(".brand");let t=0,e=0;i?.addEventListener("pointerdown",()=>{const n=performance.now();t=n-e<450?t+1:1,e=n,t>=3&&(t=0,Of())})}function yy(i){if($a++,Mr+=i,Mr<.5)return;const t=$a/Mr;$a=0,Mr=0,tu=t;for(let r=Fa.length-1;r>=0;r--)if(t>Fa[r]*.94){Fa[r]>ms&&(ms=Fa[r]);break}if(As.hidden||kf(),Nf||Yr>0||!vy.has(Gt)||document.hidden){Ia=wi=0;return}const e=performance.now()/1e3,n=Math.min(60,ms)*.95;if(t<n){wi=0,++Ia>=2&&He>0&&(vr===He&&(Qh[He]*=2,Jh[He]=e+Qh[He]),vr=-1,Ia=0,ed=e+3,co(Math.max(0,He-(t<40?2:1))));return}if(Ia=0,vr>=0&&e-td>4&&(vr=-1),He>=Xs||e<ed||e<Jh[He+1]){wi=0;return}wi++,(ms>70&&t>Math.max(72,ms*.8)&&wi>=2||wi>=12)&&(wi=0,vr=He+1,td=e,co(He+1))}const Bf=new Vd;let zf=!1;function Hf(i){if(Me+=i,My(i),Be){Vs.position.copy($t.group.position),Vs.quaternion.copy($t.group.quaternion),$t.update(i,Me),Kc.update(Me,Cr),Hs.update($t.phase,Me,$t.grow,Cr);for(let t=Ts.length-1;t>=0;t--){const e=Ts[t];Hs.positionAt(e.idea,$t.phase,Me,$t.grow,dc),e.update(i,dc,Cr),e.done&&(e.dispose(),Ts.splice(t,1))}}Xe&&(Bt.update(i,Me,Xt),Ee.update(i,Me,oo),$e.group.visible&&$e.update(i,Me,oo/nn,Hi?2.5:4,nn))}function Vf(){requestAnimationFrame(Vf);const i=Bf.getDelta();zf||(Hf(Math.min(i,1/20)),En.render(),yy(i))}document.addEventListener("visibilitychange",()=>{document.hidden||(Bf.getDelta(),$a=0,Mr=0)});un("home");Yr=1.5;He!==Xs&&co(He);sM().then(()=>Qc(!0)).catch(i=>console.error(i));bM().catch(i=>console.error(i));requestAnimationFrame(Vf);iy();sy&&document.documentElement.classList.add("reduce-motion");window.__vortex={tornado:$t,bloom:cn,renderer:zs,wormhole:Bt,interaction:ye,camera:oe,vcam:Xt,get mode(){return Gt},get mt(){return fe},get quality(){return He},get fps(){return tu},setQuality:i=>co(Math.max(0,Math.min(Xs,i))),pause(i=!0){zf=i},step(i,t=60){const e=Math.max(1,Math.round(i*t));for(let n=0;n<e;n++)Hf(1/t);En.render()},startDive:If,choose:Br,goHome:Kr,enterMap:bo,exitMap:zr,mapView:$e,mapDemo(i){$e.setDemo(i)}};
