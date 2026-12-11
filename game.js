var mh="170";var Dp=0,Ju=1,Np=2;var yf=1,gh=2,oi=3,Sn=0,Ot=1,Ut=2,Xn=0,Oi=1,Qt=2,Qu=3,ed=4,Up=5,rs=100,Op=101,kp=102,Fp=103,Bp=104,zp=200,Hp=201,Vp=202,Gp=203,nc=204,ic=205,Wp=206,Xp=207,qp=208,Yp=209,$p=210,Kp=211,Zp=212,jp=213,Jp=214,sc=0,rc=1,ac=2,Ys=3,oc=4,lc=5,cc=6,hc=7,vf=0,Qp=1,em=2,ki=0,xh=1,_h=2,yh=3,aa=4,tm=5,vh=6,Mh=7,td="attached",nm="detached",Mf=300,$s=301,Ks=302,Yr=303,uc=304,Do=306,qn=1e3,On=1001,$r=1002,Kt=1003,bh=1004;var zs=1005;var Ct=1006,Gr=1007;var kn=1008;var ui=1009,bf=1010,Sf=1011,Kr=1012,Sh=1013,os=1014,Jt=1015,zt=1016,wh=1017,Eh=1018,Zs=1020,wf=35902,Ef=1021,Tf=1022,bn=1023,Af=1024,Rf=1025,Ws=1026,js=1027,Th=1028,Ah=1029,Cf=1030,Rh=1031;var Ch=1033,eo=33776,to=33777,no=33778,io=33779,dc=35840,fc=35841,pc=35842,mc=35843,gc=36196,xc=37492,_c=37496,yc=37808,vc=37809,Mc=37810,bc=37811,Sc=37812,wc=37813,Ec=37814,Tc=37815,Ac=37816,Rc=37817,Cc=37818,Ic=37819,Pc=37820,Lc=37821,so=36492,Dc=36494,Nc=36495,If=36283,Uc=36284,Oc=36285,kc=36286,Ih=2200,No=2201,im=2202,Js=2300,Qs=2301,Sl=2302,Hs=2400,Vs=2401,ro=2402,Ph=2500,sm=2501,Pf=0,Uo=1,oa=2,rm=3200,am=3201;var Lf=0,om=1,Di="",dt="srgb",Ht="srgb-linear",Oo="linear",nt="srgb";var Ms=7680;var nd=519,lm=512,cm=513,hm=514,Df=515,um=516,dm=517,fm=518,pm=519,Fc=35044,ds=35048;var id="300 es",ci=2e3,ao=2001,di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sd=1234567,Wr=Math.PI/180,er=180/Math.PI;function Fn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[r&255]+Yt[r>>8&255]+Yt[r>>16&255]+Yt[r>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function Vt(r,e,t){return Math.max(e,Math.min(t,r))}function Lh(r,e){return(r%e+e)%e}function mm(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function gm(r,e,t){return r!==e?(t-r)/(e-r):0}function Xr(r,e,t){return(1-t)*r+t*e}function xm(r,e,t,n){return Xr(r,e,1-Math.exp(-t*n))}function _m(r,e=1){return e-Math.abs(Lh(r,e*2)-e)}function ym(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function vm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Mm(r,e){return r+Math.floor(Math.random()*(e-r+1))}function bm(r,e){return r+Math.random()*(e-r)}function Sm(r){return r*(.5-Math.random())}function wm(r){r!==void 0&&(sd=r);let e=sd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Em(r){return r*Wr}function Tm(r){return r*er}function Am(r){return(r&r-1)===0&&r!==0}function Rm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Cm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Im(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),f=s((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*g,l*f,o*c);break;case"YXY":r.set(l*f,o*h,l*g,o*c);break;case"ZYZ":r.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Un(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function rt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var ko={DEG2RAD:Wr,RAD2DEG:er,generateUUID:Fn,clamp:Vt,euclideanModulo:Lh,mapLinear:mm,inverseLerp:gm,lerp:Xr,damp:xm,pingpong:_m,smoothstep:ym,smootherstep:vm,randInt:Mm,randFloat:bm,randFloatSpread:Sm,seededRandom:wm,degToRad:Em,radToDeg:Tm,isPowerOfTwo:Am,ceilPowerOfTwo:Rm,floorPowerOfTwo:Cm,setQuaternionFromProperEuler:Im,normalize:rt,denormalize:Un},ye=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Be=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],M=i[1],v=i[4],_=i[7],P=i[2],E=i[5],R=i[8];return s[0]=a*x+o*M+l*P,s[3]=a*m+o*v+l*E,s[6]=a*p+o*_+l*R,s[1]=c*x+h*M+u*P,s[4]=c*m+h*v+u*E,s[7]=c*p+h*_+u*R,s[2]=d*x+f*M+g*P,s[5]=d*m+f*v+g*E,s[8]=d*p+f*_+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*s-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(wl.makeScale(e,t)),this}rotate(e){return this.premultiply(wl.makeRotation(-e)),this}translate(e,t){return this.premultiply(wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wl=new Be;function Nf(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Zr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Pm(){let r=Zr("canvas");return r.style.display="block",r}var rd={};function Hr(r){r in rd||(rd[r]=!0,console.warn(r))}function Lm(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Dm(r){let e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Nm(r){let e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ve={enabled:!0,workingColorSpace:Ht,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===nt&&(r.r=hi(r.r),r.g=hi(r.g),r.b=hi(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===nt&&(r.r=Xs(r.r),r.g=Xs(r.g),r.b=Xs(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Di?Oo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function hi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Xs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ad=[.64,.33,.3,.6,.15,.06],od=[.2126,.7152,.0722],ld=[.3127,.329],cd=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hd=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ve.define({[Ht]:{primaries:ad,whitePoint:ld,transfer:Oo,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:od,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:ad,whitePoint:ld,transfer:nt,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:od,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}});var bs,Bc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{bs===void 0&&(bs=Zr("canvas")),bs.width=e.width,bs.height=e.height;let n=bs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=bs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=hi(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hi(t[n]/255)*255):t[n]=hi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Um=0,oo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Fn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(El(i[a].image)):s.push(El(i[a]))}else s=El(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function El(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Bc.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Om=0,kt=class r extends di{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=On,i=On,s=Ct,a=kn,o=bn,l=ui,c=r.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Fn(),this.name="",this.source=new oo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qn:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case $r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qn:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case $r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Mf;kt.DEFAULT_ANISOTROPY=1;var Qe=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(f+1)/2,P=(p+1)/2,E=(h+d)/4,R=(u+x)/4,A=(g+m)/4;return v>_&&v>P?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=E/n,s=R/n):_>P?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=E/i,s=A/i):P<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(P),n=R/s,i=A/s),this.set(n,i,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zc=class extends di{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new kt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new oo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gt=class extends zc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lo=class extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hc=class extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],f=s[a+1],g=s[a+2],x=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*x,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let P=Math.sqrt(v),E=Math.atan2(P,p*M);m=Math.sin(m*E)/P,o=Math.sin(o*E)/P}let _=o*M;if(l=l*m+d*_,c=c*m+f*_,h=h*m+g*_,u=u*m+x*_,m===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ud.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ud.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tl.copy(this).projectOnVector(e),this.sub(Tl)}reflect(e){return this.sub(Tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tl=new I,ud=new bt,Ft=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(s,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ir),Ea.subVectors(this.max,Ir),Ss.subVectors(e.a,Ir),ws.subVectors(e.b,Ir),Es.subVectors(e.c,Ir),Ai.subVectors(ws,Ss),Ri.subVectors(Es,ws),Ji.subVectors(Ss,Es);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Ji.z,Ji.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Ji.z,0,-Ji.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Ji.y,Ji.x,0];return!Al(t,Ss,ws,Es,Ea)||(t=[1,0,0,0,1,0,0,0,1],!Al(t,Ss,ws,Es,Ea))?!1:(Ta.crossVectors(Ai,Ri),t=[Ta.x,Ta.y,Ta.z],Al(t,Ss,ws,Es,Ea))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ti=[new I,new I,new I,new I,new I,new I,new I,new I],Pn=new I,wa=new Ft,Ss=new I,ws=new I,Es=new I,Ai=new I,Ri=new I,Ji=new I,Ir=new I,Ea=new I,Ta=new I,Qi=new I;function Al(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Qi.fromArray(r,s);let o=i.x*Math.abs(Qi.x)+i.y*Math.abs(Qi.y)+i.z*Math.abs(Qi.z),l=e.dot(Qi),c=t.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var km=new Ft,Pr=new I,Rl=new I,fn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):km.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);let t=Pr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Pr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(Rl)),this.expandByPoint(Pr.copy(e.center).sub(Rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ni=new I,Cl=new I,Aa=new I,Ci=new I,Il=new I,Ra=new I,Pl=new I,ls=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Cl.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(Cl);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Aa),o=Ci.dot(this.direction),l=-Ci.dot(Aa),c=Ci.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Cl).addScaledVector(Aa,d),f}intersectSphere(e,t){ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),i=ni.dot(ni)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,i,s){Il.subVectors(t,e),Ra.subVectors(n,e),Pl.crossVectors(Il,Ra);let a=this.direction.dot(Pl),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ci.subVectors(this.origin,e);let l=o*this.direction.dot(Ra.crossVectors(Ci,Ra));if(l<0)return null;let c=o*this.direction.dot(Il.cross(Ci));if(c<0||l+c>a)return null;let h=-o*Ci.dot(Pl);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class r{constructor(e,t,n,i,s,a,o,l,c,h,u,d,f,g,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,u,d,f,g,x,m)}set(e,t,n,i,s,a,o,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ts.setFromMatrixColumn(e,0).length(),s=1/Ts.setFromMatrixColumn(e,1).length(),a=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fm,e,Bm)}lookAt(e,t,n){let i=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),Ii.crossVectors(n,un),Ii.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Ii.crossVectors(n,un)),Ii.normalize(),Ca.crossVectors(un,Ii),i[0]=Ii.x,i[4]=Ca.x,i[8]=un.x,i[1]=Ii.y,i[5]=Ca.y,i[9]=un.y,i[2]=Ii.z,i[6]=Ca.z,i[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],v=n[7],_=n[11],P=n[15],E=i[0],R=i[4],A=i[8],S=i[12],y=i[1],C=i[5],F=i[9],k=i[13],O=i[2],G=i[6],B=i[10],J=i[14],W=i[3],ne=i[7],se=i[11],Te=i[15];return s[0]=a*E+o*y+l*O+c*W,s[4]=a*R+o*C+l*G+c*ne,s[8]=a*A+o*F+l*B+c*se,s[12]=a*S+o*k+l*J+c*Te,s[1]=h*E+u*y+d*O+f*W,s[5]=h*R+u*C+d*G+f*ne,s[9]=h*A+u*F+d*B+f*se,s[13]=h*S+u*k+d*J+f*Te,s[2]=g*E+x*y+m*O+p*W,s[6]=g*R+x*C+m*G+p*ne,s[10]=g*A+x*F+m*B+p*se,s[14]=g*S+x*k+m*J+p*Te,s[3]=M*E+v*y+_*O+P*W,s[7]=M*R+v*C+_*G+P*ne,s[11]=M*A+v*F+_*B+P*se,s[15]=M*S+v*k+_*J+P*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*f-n*l*f)+x*(+t*l*f-t*c*d+s*a*d-i*a*f+i*c*h-s*l*h)+m*(+t*c*u-t*o*f-s*a*u+n*a*f+s*o*h-n*c*h)+p*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],M=u*m*c-x*d*c+x*l*f-o*m*f-u*l*p+o*d*p,v=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,_=h*x*c-g*u*c+g*o*f-a*x*f-h*o*p+a*u*p,P=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,E=t*M+n*v+i*_+s*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=M*R,e[1]=(x*d*s-u*m*s-x*i*f+n*m*f+u*i*p-n*d*p)*R,e[2]=(o*m*s-x*l*s+x*i*c-n*m*c-o*i*p+n*l*p)*R,e[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*f-n*l*f)*R,e[4]=v*R,e[5]=(h*m*s-g*d*s+g*i*f-t*m*f-h*i*p+t*d*p)*R,e[6]=(g*l*s-a*m*s-g*i*c+t*m*c+a*i*p-t*l*p)*R,e[7]=(a*d*s-h*l*s+h*i*c-t*d*c-a*i*f+t*l*f)*R,e[8]=_*R,e[9]=(g*u*s-h*x*s-g*n*f+t*x*f+h*n*p-t*u*p)*R,e[10]=(a*x*s-g*o*s+g*n*c-t*x*c-a*n*p+t*o*p)*R,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*f-t*o*f)*R,e[12]=P*R,e[13]=(h*x*i-g*u*i+g*n*d-t*x*d-h*n*m+t*u*m)*R,e[14]=(g*o*i-a*x*i-g*n*l+t*x*l+a*n*m-t*o*m)*R,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,g=s*u,x=a*h,m=a*u,p=o*u,M=l*c,v=l*h,_=l*u,P=n.x,E=n.y,R=n.z;return i[0]=(1-(x+p))*P,i[1]=(f+_)*P,i[2]=(g-v)*P,i[3]=0,i[4]=(f-_)*E,i[5]=(1-(d+p))*E,i[6]=(m+M)*E,i[7]=0,i[8]=(g+v)*R,i[9]=(m-M)*R,i[10]=(1-(d+x))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Ts.set(i[0],i[1],i[2]).length(),a=Ts.set(i[4],i[5],i[6]).length(),o=Ts.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Ln.copy(this);let c=1/s,h=1/a,u=1/o;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,t.setFromRotationMatrix(Ln),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=ci){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(o===ci)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===ao)f=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=ci){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-s),d=(t+e)*c,f=(n+i)*h,g,x;if(o===ci)g=(a+s)*u,x=-2*u;else if(o===ao)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ts=new I,Ln=new Pe,Fm=new I(0,0,0),Bm=new I(1,1,1),Ii=new I,Ca=new I,un=new I,dd=new Pe,fd=new bt,wn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fd.setFromEuler(this),this.setFromQuaternion(fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zm=0,pd=new I,As=new bt,ii=new Pe,Ia=new I,Lr=new I,Hm=new I,Vm=new bt,md=new I(1,0,0),gd=new I(0,1,0),xd=new I(0,0,1),_d={type:"added"},Gm={type:"removed"},Rs={type:"childadded",child:null},Ll={type:"childremoved",child:null},ft=class r extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new I,t=new wn,n=new bt,i=new I(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Be}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(md,e)}rotateY(e){return this.rotateOnAxis(gd,e)}rotateZ(e){return this.rotateOnAxis(xd,e)}translateOnAxis(e,t){return pd.copy(e).applyQuaternion(this.quaternion),this.position.add(pd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(md,e)}translateY(e){return this.translateOnAxis(gd,e)}translateZ(e){return this.translateOnAxis(xd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ia.copy(e):Ia.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(Lr,Ia,this.up):ii.lookAt(Ia,Lr,this.up),this.quaternion.setFromRotationMatrix(ii),i&&(ii.extractRotation(i.matrixWorld),As.setFromRotationMatrix(ii),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_d),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gm),Ll.child=e,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_d),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,Hm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Vm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ft.DEFAULT_UP=new I(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new I,si=new I,Dl=new I,ri=new I,Cs=new I,Is=new I,yd=new I,Nl=new I,Ul=new I,Ol=new I,kl=new Qe,Fl=new Qe,Bl=new Qe,Ni=class r{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Dn.subVectors(e,t),i.cross(Dn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Dn.subVectors(i,t),si.subVectors(n,t),Dl.subVectors(e,t);let a=Dn.dot(Dn),o=Dn.dot(si),l=Dn.dot(Dl),c=si.dot(si),h=si.dot(Dl),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return kl.setScalar(0),Fl.setScalar(0),Bl.setScalar(0),kl.fromBufferAttribute(e,t),Fl.fromBufferAttribute(e,n),Bl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(kl,s.x),a.addScaledVector(Fl,s.y),a.addScaledVector(Bl,s.z),a}static isFrontFacing(e,t,n,i){return Dn.subVectors(n,t),si.subVectors(e,t),Dn.cross(si).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Dn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Cs.subVectors(i,n),Is.subVectors(s,n),Nl.subVectors(e,n);let l=Cs.dot(Nl),c=Is.dot(Nl);if(l<=0&&c<=0)return t.copy(n);Ul.subVectors(e,i);let h=Cs.dot(Ul),u=Is.dot(Ul);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Cs,a);Ol.subVectors(e,s);let f=Cs.dot(Ol),g=Is.dot(Ol);if(g>=0&&f<=g)return t.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Is,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return yd.subVectors(s,i),o=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(yd,o);let p=1/(m+x+d);return a=x*p,o=d*p,t.copy(n).addScaledVector(Cs,a).addScaledVector(Is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function zl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ve.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ve.workingColorSpace){if(e=Lh(e,1),t=Vt(t,0,1),n=Vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=zl(a,s,e+1/3),this.g=zl(a,s,e),this.b=zl(a,s,e-1/3)}return Ve.toWorkingColorSpace(this,i),this}setStyle(e,t=dt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=Uf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return Ve.fromWorkingColorSpace($t.copy(this),e),Math.round(Vt($t.r*255,0,255))*65536+Math.round(Vt($t.g*255,0,255))*256+Math.round(Vt($t.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.fromWorkingColorSpace($t.copy(this),t);let n=$t.r,i=$t.g,s=$t.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ve.workingColorSpace){return Ve.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=dt){Ve.fromWorkingColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,i=$t.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(Pa);let n=Xr(Pi.h,Pa.h,t),i=Xr(Pi.s,Pa.s,t),s=Xr(Pi.l,Pa.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new pe;pe.NAMES=Uf;var Wm=0,on=class extends di{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Fn(),this.name="",this.blending=Oi,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(n.blending=this.blending),this.side!==Sn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==nc&&(n.blendSrc=this.blendSrc),this.blendDst!==ic&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},it=class extends on{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=vf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},li=Xm();function Xm(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function qm(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Vt(r,-65504,65504),li.floatView[0]=r;let e=li.uint32View[0],t=e>>23&511;return li.baseTable[t]+((e&8388607)>>li.shiftTable[t])}function Ym(r){let e=r>>10;return li.uint32View[0]=li.mantissaTable[li.offsetTable[e]+(r&1023)]+li.exponentTable[e],li.floatView[0]}var la={toHalfFloat:qm,fromHalfFloat:Ym},Rt=new I,La=new ye,at=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fc,this.updateRanges=[],this.gpuType=Jt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)La.fromBufferAttribute(this,t),La.applyMatrix3(e),this.setXY(t,La.x,La.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Un(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Un(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Un(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),s=rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fc&&(e.usage=this.usage),e}};var co=class extends at{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ho=class extends at{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends at{constructor(e,t,n){super(new Float32Array(e),t,n)}},$m=0,Mn=new Pe,Hl=new ft,Ps=new I,dn=new Ft,Dr=new Ft,Nt=new I,_t=class r extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nf(e)?ho:co)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Be().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return Hl.lookAt(e),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(n,3))}else{for(let n=0,i=t.count;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ft);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(dn.min,Dr.min),dn.expandByPoint(Nt),Nt.addVectors(dn.max,Dr.max),dn.expandByPoint(Nt)):(dn.expandByPoint(Dr.min),dn.expandByPoint(Dr.max))}dn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Nt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Nt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Nt.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(e,c),Nt.add(Ps)),i=Math.max(i,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new at(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new I,l[A]=new I;let c=new I,h=new I,u=new I,d=new ye,f=new ye,g=new ye,x=new I,m=new I;function p(A,S,y){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),d.fromBufferAttribute(s,A),f.fromBufferAttribute(s,S),g.fromBufferAttribute(s,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),o[A].add(x),o[S].add(x),o[y].add(x),l[A].add(m),l[S].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,S=M.length;A<S;++A){let y=M[A],C=y.start,F=y.count;for(let k=C,O=C+F;k<O;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let v=new I,_=new I,P=new I,E=new I;function R(A){P.fromBufferAttribute(i,A),E.copy(P);let S=o[A];v.copy(S),v.sub(P.multiplyScalar(P.dot(S))).normalize(),_.crossVectors(E,S);let C=_.dot(l[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,C)}for(let A=0,S=M.length;A<S;++A){let y=M[A],C=y.start,F=y.count;for(let k=C,O=C+F;k<O;k+=3)R(e.getX(k+0)),R(e.getX(k+1)),R(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new at(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new I,s=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new at(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vd=new Pe,es=new ls,Da=new fn,Md=new I,Na=new I,Ua=new I,Oa=new I,Vl=new I,ka=new I,bd=new I,Fa=new I,_e=class extends ft{constructor(e=new _t,t=new it){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){ka.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Vl.fromBufferAttribute(u,e),a?ka.addScaledVector(Vl,h):ka.addScaledVector(Vl.sub(t),h))}t.add(ka)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),es.copy(e.ray).recast(e.near),!(Da.containsPoint(es.origin)===!1&&(es.intersectSphere(Da,Md)===null||es.origin.distanceToSquared(Md)>(e.far-e.near)**2))&&(vd.copy(s).invert(),es.copy(e.ray).applyMatrix4(vd),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,P=v;_<P;_+=3){let E=o.getX(_),R=o.getX(_+1),A=o.getX(_+2);i=Ba(this,p,e,n,c,h,u,E,R,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);i=Ba(this,a,e,n,c,h,u,M,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,P=v;_<P;_+=3){let E=_,R=_+1,A=_+2;i=Ba(this,p,e,n,c,h,u,E,R,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=m,v=m+1,_=m+2;i=Ba(this,a,e,n,c,h,u,M,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Km(r,e,t,n,i,s,a,o){let l;if(e.side===Ot?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===Sn,o),l===null)return null;Fa.copy(o),Fa.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Fa);return c<t.near||c>t.far?null:{distance:c,point:Fa.clone(),object:r}}function Ba(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,Na),r.getVertexPosition(l,Ua),r.getVertexPosition(c,Oa);let h=Km(r,e,t,n,Na,Ua,Oa,bd);if(h){let u=new I;Ni.getBarycoord(bd,Na,Ua,Oa,u),i&&(h.uv=Ni.getInterpolatedAttribute(i,o,l,c,u,new ye)),s&&(h.uv1=Ni.getInterpolatedAttribute(s,o,l,c,u,new ye)),a&&(h.normal=Ni.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};Ni.getNormal(Na,Ua,Oa,d.normal),h.face=d,h.barycoord=u}return h}var en=class r extends _t{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(u,2));function g(x,m,p,M,v,_,P,E,R,A,S){let y=_/R,C=P/A,F=_/2,k=P/2,O=E/2,G=R+1,B=A+1,J=0,W=0,ne=new I;for(let se=0;se<B;se++){let Te=se*C-k;for(let Le=0;Le<G;Le++){let Ge=Le*y-F;ne[x]=Ge*M,ne[m]=Te*v,ne[p]=O,c.push(ne.x,ne.y,ne.z),ne[x]=0,ne[m]=0,ne[p]=E>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(Le/R),u.push(1-se/A),J+=1}}for(let se=0;se<A;se++)for(let Te=0;Te<R;Te++){let Le=d+Te+G*se,Ge=d+Te+G*(se+1),q=d+(Te+1)+G*(se+1),te=d+(Te+1)+G*se;l.push(Le,Ge,te),l.push(Ge,q,te),W+=6}o.addGroup(f,W,S),f+=W,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function tr(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function jt(r){let e={};for(let t=0;t<r.length;t++){let n=tr(r[t]);for(let i in n)e[i]=n[i]}return e}function Zm(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Of(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ve.workingColorSpace}var Wi={clone:tr,merge:jt},jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,St=class extends on{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jm,this.fragmentShader=Jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=Zm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},uo=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new I,Sd=new ye,wd=new ye,Pt=class extends uo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Sd,wd),t.subVectors(wd,Sd)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ls=-90,Ds=1,Vc=class extends ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Pt(Ls,Ds,e,t);i.layers=this.layers,this.add(i);let s=new Pt(Ls,Ds,e,t);s.layers=this.layers,this.add(s);let a=new Pt(Ls,Ds,e,t);a.layers=this.layers,this.add(a);let o=new Pt(Ls,Ds,e,t);o.layers=this.layers,this.add(o);let l=new Pt(Ls,Ds,e,t);l.layers=this.layers,this.add(l);let c=new Pt(Ls,Ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},fo=class extends kt{constructor(e,t,n,i,s,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:$s,super(e,t,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gc=class extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new fo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ct}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new en(5,5,5),s=new St({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ot,blending:Xn});s.uniforms.tEquirect.value=t;let a=new _e(i,s),o=t.minFilter;return t.minFilter===kn&&(t.minFilter=Ct),new Vc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},Gl=new I,Qm=new I,e0=new Be,Nn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Gl.subVectors(n,t).cross(Qm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Gl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||e0.getNormalMatrix(e),i=this.coplanarPoint(Gl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new fn,za=new I,Jr=class{constructor(e=new Nn,t=new Nn,n=new Nn,i=new Nn,s=new Nn,a=new Nn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci){let n=this.planes,i=e.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],x=i[10],m=i[11],p=i[12],M=i[13],v=i[14],_=i[15];if(n[0].setComponents(l-s,d-c,m-f,_-p).normalize(),n[1].setComponents(l+s,d+c,m+f,_+p).normalize(),n[2].setComponents(l+a,d+h,m+g,_+M).normalize(),n[3].setComponents(l-a,d-h,m-g,_-M).normalize(),n[4].setComponents(l-o,d-u,m-x,_-v).normalize(),t===ci)n[5].setComponents(l+o,d+u,m+x,_+v).normalize();else if(t===ao)n[5].setComponents(o,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(za.x=i.normal.x>0?e.max.x:e.min.x,za.y=i.normal.y>0?e.max.y:e.min.y,za.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kf(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function t0(r){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var Bt=class r extends _t{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*d-a;for(let v=0;v<c;v++){let _=v*u-s;g.push(_,-M,0),x.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let v=M+c*p,_=M+c*(p+1),P=M+1+c*(p+1),E=M+1+c*p;f.push(v,_,E),f.push(_,P,E)}this.setIndex(f),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},n0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i0=`#ifdef USE_ALPHAHASH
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
#endif`,s0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l0=`#ifdef USE_AOMAP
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
#endif`,c0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h0=`#ifdef USE_BATCHING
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
#endif`,u0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,f0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m0=`#ifdef USE_IRIDESCENCE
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
#endif`,g0=`#ifdef USE_BUMPMAP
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,E0=`#define PI 3.141592653589793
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
} // validated`,T0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,A0=`vec3 transformedNormal = objectNormal;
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
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L0="gl_FragColor = linearToOutputTexel( gl_FragColor );",D0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G0=`#ifdef USE_GRADIENTMAP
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
}`,W0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y0=`uniform bool receiveShadow;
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
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,K0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q0=`PhysicalMaterial material;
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
#endif`,eg=`struct PhysicalMaterial {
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
}`,tg=`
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ug=`#if defined( USE_POINTS_UV )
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
#endif`,dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`#ifdef USE_MORPHTARGETS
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
#endif`,_g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wg=`#ifdef USE_NORMALMAP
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
#endif`,Eg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zg=`float getShadowMask() {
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
}`,Hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,Xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nx=`uniform sampler2D t2D;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`#include <common>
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
}`,lx=`#if DEPTH_PACKING == 3200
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
}`,cx=`#define DISTANCE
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
}`,hx=`#define DISTANCE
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`uniform float scale;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 diffuse;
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
}`,xx=`#define LAMBERT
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
}`,_x=`#define LAMBERT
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
}`,yx=`#define MATCAP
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
}`,vx=`#define MATCAP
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
}`,Mx=`#define NORMAL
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
}`,bx=`#define NORMAL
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
}`,Sx=`#define PHONG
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
}`,wx=`#define PHONG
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
}`,Ex=`#define STANDARD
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
}`,Tx=`#define STANDARD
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
}`,Ax=`#define TOON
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
}`,Rx=`#define TOON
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
}`,Cx=`uniform float size;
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
}`,Ix=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Lx=`uniform vec3 color;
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
}`,Dx=`uniform float rotation;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:n0,alphahash_pars_fragment:i0,alphamap_fragment:s0,alphamap_pars_fragment:r0,alphatest_fragment:a0,alphatest_pars_fragment:o0,aomap_fragment:l0,aomap_pars_fragment:c0,batching_pars_vertex:h0,batching_vertex:u0,begin_vertex:d0,beginnormal_vertex:f0,bsdfs:p0,iridescence_fragment:m0,bumpmap_pars_fragment:g0,clipping_planes_fragment:x0,clipping_planes_pars_fragment:_0,clipping_planes_pars_vertex:y0,clipping_planes_vertex:v0,color_fragment:M0,color_pars_fragment:b0,color_pars_vertex:S0,color_vertex:w0,common:E0,cube_uv_reflection_fragment:T0,defaultnormal_vertex:A0,displacementmap_pars_vertex:R0,displacementmap_vertex:C0,emissivemap_fragment:I0,emissivemap_pars_fragment:P0,colorspace_fragment:L0,colorspace_pars_fragment:D0,envmap_fragment:N0,envmap_common_pars_fragment:U0,envmap_pars_fragment:O0,envmap_pars_vertex:k0,envmap_physical_pars_fragment:$0,envmap_vertex:F0,fog_vertex:B0,fog_pars_vertex:z0,fog_fragment:H0,fog_pars_fragment:V0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:W0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:q0,lights_pars_begin:Y0,lights_toon_fragment:K0,lights_toon_pars_fragment:Z0,lights_phong_fragment:j0,lights_phong_pars_fragment:J0,lights_physical_fragment:Q0,lights_physical_pars_fragment:eg,lights_fragment_begin:tg,lights_fragment_maps:ng,lights_fragment_end:ig,logdepthbuf_fragment:sg,logdepthbuf_pars_fragment:rg,logdepthbuf_pars_vertex:ag,logdepthbuf_vertex:og,map_fragment:lg,map_pars_fragment:cg,map_particle_fragment:hg,map_particle_pars_fragment:ug,metalnessmap_fragment:dg,metalnessmap_pars_fragment:fg,morphinstance_vertex:pg,morphcolor_vertex:mg,morphnormal_vertex:gg,morphtarget_pars_vertex:xg,morphtarget_vertex:_g,normal_fragment_begin:yg,normal_fragment_maps:vg,normal_pars_fragment:Mg,normal_pars_vertex:bg,normal_vertex:Sg,normalmap_pars_fragment:wg,clearcoat_normal_fragment_begin:Eg,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:Ag,iridescence_pars_fragment:Rg,opaque_fragment:Cg,packing:Ig,premultiplied_alpha_fragment:Pg,project_vertex:Lg,dithering_fragment:Dg,dithering_pars_fragment:Ng,roughnessmap_fragment:Ug,roughnessmap_pars_fragment:Og,shadowmap_pars_fragment:kg,shadowmap_pars_vertex:Fg,shadowmap_vertex:Bg,shadowmask_pars_fragment:zg,skinbase_vertex:Hg,skinning_pars_vertex:Vg,skinning_vertex:Gg,skinnormal_vertex:Wg,specularmap_fragment:Xg,specularmap_pars_fragment:qg,tonemapping_fragment:Yg,tonemapping_pars_fragment:$g,transmission_fragment:Kg,transmission_pars_fragment:Zg,uv_pars_fragment:jg,uv_pars_vertex:Jg,uv_vertex:Qg,worldpos_vertex:ex,background_vert:tx,background_frag:nx,backgroundCube_vert:ix,backgroundCube_frag:sx,cube_vert:rx,cube_frag:ax,depth_vert:ox,depth_frag:lx,distanceRGBA_vert:cx,distanceRGBA_frag:hx,equirect_vert:ux,equirect_frag:dx,linedashed_vert:fx,linedashed_frag:px,meshbasic_vert:mx,meshbasic_frag:gx,meshlambert_vert:xx,meshlambert_frag:_x,meshmatcap_vert:yx,meshmatcap_frag:vx,meshnormal_vert:Mx,meshnormal_frag:bx,meshphong_vert:Sx,meshphong_frag:wx,meshphysical_vert:Ex,meshphysical_frag:Tx,meshtoon_vert:Ax,meshtoon_frag:Rx,points_vert:Cx,points_frag:Ix,shadow_vert:Px,shadow_frag:Lx,sprite_vert:Dx,sprite_frag:Nx},ie={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Wn={basic:{uniforms:jt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:jt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new pe(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:jt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:jt([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:jt([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new pe(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:jt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:jt([ie.points,ie.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:jt([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:jt([ie.common,ie.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:jt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:jt([ie.sprite,ie.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:jt([ie.common,ie.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:jt([ie.lights,ie.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Wn.physical={uniforms:jt([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Ha={r:0,b:0,g:0},ns=new wn,Ux=new Pe;function Ox(r,e,t,n,i,s,a){let o=new pe(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function x(M){let v=!1,_=g(M);_===null?p(o,l):_&&_.isColor&&(p(_,1),v=!0);let P=r.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(M,v){let _=g(v);_&&(_.isCubeTexture||_.mapping===Do)?(h===void 0&&(h=new _e(new en(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:tr(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ns.copy(v.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(ns)),h.material.toneMapped=Ve.getTransfer(_.colorSpace)!==nt,(u!==_||d!==_.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=r.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new _e(new Bt(2,2),new St({name:"BackgroundMaterial",uniforms:tr(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ve.getTransfer(_.colorSpace)!==nt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(Ha,Of(r)),n.buffers.color.setClear(Ha.r,Ha.g,Ha.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:x,addToRenderList:m}}function kx(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,a=!1;function o(y,C,F,k,O){let G=!1,B=u(k,F,C);s!==B&&(s=B,c(s.object)),G=f(y,k,F,O),G&&g(y,k,F,O),O!==null&&e.update(O,r.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,_(y,C,F,k),O!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return r.createVertexArray()}function c(y){return r.bindVertexArray(y)}function h(y){return r.deleteVertexArray(y)}function u(y,C,F){let k=F.wireframe===!0,O=n[y.id];O===void 0&&(O={},n[y.id]=O);let G=O[C.id];G===void 0&&(G={},O[C.id]=G);let B=G[k];return B===void 0&&(B=d(l()),G[k]=B),B}function d(y){let C=[],F=[],k=[];for(let O=0;O<t;O++)C[O]=0,F[O]=0,k[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:k,object:y,attributes:{},index:null}}function f(y,C,F,k){let O=s.attributes,G=C.attributes,B=0,J=F.getAttributes();for(let W in J)if(J[W].location>=0){let se=O[W],Te=G[W];if(Te===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(Te=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(Te=y.instanceColor)),se===void 0||se.attribute!==Te||Te&&se.data!==Te.data)return!0;B++}return s.attributesNum!==B||s.index!==k}function g(y,C,F,k){let O={},G=C.attributes,B=0,J=F.getAttributes();for(let W in J)if(J[W].location>=0){let se=G[W];se===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(se=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(se=y.instanceColor));let Te={};Te.attribute=se,se&&se.data&&(Te.data=se.data),O[W]=Te,B++}s.attributes=O,s.attributesNum=B,s.index=k}function x(){let y=s.newAttributes;for(let C=0,F=y.length;C<F;C++)y[C]=0}function m(y){p(y,0)}function p(y,C){let F=s.newAttributes,k=s.enabledAttributes,O=s.attributeDivisors;F[y]=1,k[y]===0&&(r.enableVertexAttribArray(y),k[y]=1),O[y]!==C&&(r.vertexAttribDivisor(y,C),O[y]=C)}function M(){let y=s.newAttributes,C=s.enabledAttributes;for(let F=0,k=C.length;F<k;F++)C[F]!==y[F]&&(r.disableVertexAttribArray(F),C[F]=0)}function v(y,C,F,k,O,G,B){B===!0?r.vertexAttribIPointer(y,C,F,O,G):r.vertexAttribPointer(y,C,F,k,O,G)}function _(y,C,F,k){x();let O=k.attributes,G=F.getAttributes(),B=C.defaultAttributeValues;for(let J in G){let W=G[J];if(W.location>=0){let ne=O[J];if(ne===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(ne=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(ne=y.instanceColor)),ne!==void 0){let se=ne.normalized,Te=ne.itemSize,Le=e.get(ne);if(Le===void 0)continue;let Ge=Le.buffer,q=Le.type,te=Le.bytesPerElement,Se=q===r.INT||q===r.UNSIGNED_INT||ne.gpuType===Sh;if(ne.isInterleavedBufferAttribute){let ae=ne.data,De=ae.stride,Oe=ne.offset;if(ae.isInstancedInterleavedBuffer){for(let We=0;We<W.locationSize;We++)p(W.location+We,ae.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let We=0;We<W.locationSize;We++)m(W.location+We);r.bindBuffer(r.ARRAY_BUFFER,Ge);for(let We=0;We<W.locationSize;We++)v(W.location+We,Te/W.locationSize,q,se,De*te,(Oe+Te/W.locationSize*We)*te,Se)}else{if(ne.isInstancedBufferAttribute){for(let ae=0;ae<W.locationSize;ae++)p(W.location+ae,ne.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ae=0;ae<W.locationSize;ae++)m(W.location+ae);r.bindBuffer(r.ARRAY_BUFFER,Ge);for(let ae=0;ae<W.locationSize;ae++)v(W.location+ae,Te/W.locationSize,q,se,Te*te,Te/W.locationSize*ae*te,Se)}}else if(B!==void 0){let se=B[J];if(se!==void 0)switch(se.length){case 2:r.vertexAttrib2fv(W.location,se);break;case 3:r.vertexAttrib3fv(W.location,se);break;case 4:r.vertexAttrib4fv(W.location,se);break;default:r.vertexAttrib1fv(W.location,se)}}}}M()}function P(){A();for(let y in n){let C=n[y];for(let F in C){let k=C[F];for(let O in k)h(k[O].object),delete k[O];delete C[F]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let F in C){let k=C[F];for(let O in k)h(k[O].object),delete k[O];delete C[F]}delete n[y.id]}function R(y){for(let C in n){let F=n[C];if(F[y.id]===void 0)continue;let k=F[y.id];for(let O in k)h(k[O].object),delete k[O];delete F[y.id]}}function A(){S(),a=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Fx(r,e,t){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Bx(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(R){return!(R!==bn&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let A=R===zt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ui&&n.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Jt&&!A)}function l(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),v=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,E=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:P,maxSamples:E}}function zx(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Nn,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{let M=s?0:n,v=M*4,_=p.clippingState||null;l.value=_,_=h(g,d,v,f);for(let P=0;P!==v;++P)_[P]=t[P];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)a.copy(u[v]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Hx(r){let e=new WeakMap;function t(a,o){return o===Yr?a.mapping=$s:o===uc&&(a.mapping=Ks),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Yr||o===uc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Gc(l.height);return c.fromEquirectangularTexture(r,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Fi=class extends uo{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gs=4,Ed=[.125,.215,.35,.446,.526,.582],as=20,Wl=new Fi,Td=new pe,Xl=null,ql=0,Yl=0,$l=!1,ss=(1+Math.sqrt(5))/2,Ns=1/ss,Ad=[new I(-ss,Ns,0),new I(ss,Ns,0),new I(-Ns,0,ss),new I(Ns,0,ss),new I(0,ss,-Ns),new I(0,ss,Ns),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],nr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),$l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xl,ql,Yl),this._renderer.xr.enabled=$l,e.scissorTest=!1,Va(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===Ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),$l=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ct,minFilter:Ct,generateMipmaps:!1,type:zt,format:bn,colorSpace:Ht,depthBuffer:!1},i=Rd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vx(s)),this._blurMaterial=Gx(s,e,t)}return i}_compileMaterial(e){let t=new _e(this._lodPlanes[0],e);this._renderer.compile(t,Wl)}_sceneToCubeUV(e,t,n,i){let o=new Pt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Td),h.toneMapping=ki,h.autoClear=!1;let f=new it({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1}),g=new _e(new en,f),x=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy(Td),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let v=this._cubeSize;Va(i,M*v,p>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===$s||e.mapping===Ks;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Id()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cd());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new _e(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Va(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Wl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ad[(i-s-1)%Ad.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new _e(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*as-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):as;m>as&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${as}`);let p=[],M=0;for(let R=0;R<as;++R){let A=R/x,S=Math.exp(-A*A/2);p.push(S),R===0?M+=S:R<m&&(M+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let _=this._sizeLods[i],P=3*_*(i>v-Gs?i-v+Gs:0),E=4*(this._cubeSize-_);Va(t,P,E,3*_,2*_),l.setRenderTarget(t),l.render(u,Wl)}};function Vx(r){let e=[],t=[],n=[],i=r,s=r-Gs+1+Ed.length;for(let a=0;a<s;a++){let o=Math.pow(2,i);t.push(o);let l=1/o;a>r-Gs?l=Ed[a-r+Gs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*f),v=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let E=0;E<f;E++){let R=E%3*2/3-1,A=E>2?0:-1,S=[R,A,0,R+2/3,A,0,R+2/3,A+1,0,R,A,0,R+2/3,A+1,0,R,A+1,0];M.set(S,x*g*E),v.set(d,m*g*E);let y=[E,E,E,E,E,E];_.set(y,p*g*E)}let P=new _t;P.setAttribute("position",new at(M,x)),P.setAttribute("uv",new at(v,m)),P.setAttribute("faceIndex",new at(_,p)),e.push(P),i>Gs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Rd(r,e,t){let n=new Gt(r,e,t);return n.texture.mapping=Do,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Va(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Gx(r,e,t){let n=new Float32Array(as),i=new I(0,1,0);return new St({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Cd(){return new St({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Id(){return new St({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Dh(){return`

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
	`}function Wx(r){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Yr||l===uc,h=l===$s||l===Ks;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new nr(r)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new nr(r)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Xx(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Hr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function qx(r,e,t,n){let i={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}d.removeEventListener("dispose",a),delete i[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],r.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],r.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let v=0,_=M.length;v<_;v+=3){let P=M[v+0],E=M[v+1],R=M[v+2];d.push(P,E,E,R,R,P)}}else if(g!==void 0){let M=g.array;x=g.version;for(let v=0,_=M.length/3-1;v<_;v+=3){let P=v+0,E=v+1,R=v+2;d.push(P,E,E,R,R,P)}}else return;let m=new(Nf(d)?ho:co)(d,1);m.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Yx(r,e,t){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*a),t.update(f,n,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*x[M];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function $x(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Kx(r,e,t){let n=new WeakMap,i=new Qe;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let S=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=o.attributes.position.count*v,P=1;_>e.maxTextureSize&&(P=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*P*4*u),R=new lo(E,_,P,u);R.type=Jt,R.needsUpdate=!0;let A=v*4;for(let y=0;y<u;y++){let C=m[y],F=p[y],k=M[y],O=_*P*4*y;for(let G=0;G<C.count;G++){let B=G*A;f===!0&&(i.fromBufferAttribute(C,G),E[O+B+0]=i.x,E[O+B+1]=i.y,E[O+B+2]=i.z,E[O+B+3]=0),g===!0&&(i.fromBufferAttribute(F,G),E[O+B+4]=i.x,E[O+B+5]=i.y,E[O+B+6]=i.z,E[O+B+7]=0),x===!0&&(i.fromBufferAttribute(k,G),E[O+B+8]=i.x,E[O+B+9]=i.y,E[O+B+10]=i.z,E[O+B+11]=k.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new ye(_,P)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Zx(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var po=class extends kt{constructor(e,t,n,i,s,a,o,l,c,h=Ws){if(h!==Ws&&h!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ws&&(n=os),n===void 0&&h===js&&(n=Zs),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Kt,this.minFilter=l!==void 0?l:Kt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ff=new kt,Pd=new po(1,1),Bf=new lo,zf=new Hc,Hf=new fo,Ld=[],Dd=[],Nd=new Float32Array(16),Ud=new Float32Array(9),Od=new Float32Array(4);function pr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Ld[i];if(s===void 0&&(s=new Float32Array(i),Ld[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Lt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Dt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Fo(r,e){let t=Dd[e];t===void 0&&(t=new Int32Array(e),Dd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function jx(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Jx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;r.uniform2fv(this.addr,e),Dt(t,e)}}function Qx(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;r.uniform3fv(this.addr,e),Dt(t,e)}}function e_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;r.uniform4fv(this.addr,e),Dt(t,e)}}function t_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Od.set(n),r.uniformMatrix2fv(this.addr,!1,Od),Dt(t,n)}}function n_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Ud.set(n),r.uniformMatrix3fv(this.addr,!1,Ud),Dt(t,n)}}function i_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Nd.set(n),r.uniformMatrix4fv(this.addr,!1,Nd),Dt(t,n)}}function s_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function r_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;r.uniform2iv(this.addr,e),Dt(t,e)}}function a_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;r.uniform3iv(this.addr,e),Dt(t,e)}}function o_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;r.uniform4iv(this.addr,e),Dt(t,e)}}function l_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function c_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;r.uniform2uiv(this.addr,e),Dt(t,e)}}function h_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;r.uniform3uiv(this.addr,e),Dt(t,e)}}function u_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;r.uniform4uiv(this.addr,e),Dt(t,e)}}function d_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Pd.compareFunction=Df,s=Pd):s=Ff,t.setTexture2D(e||s,i)}function f_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||zf,i)}function p_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Hf,i)}function m_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Bf,i)}function g_(r){switch(r){case 5126:return jx;case 35664:return Jx;case 35665:return Qx;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function x_(r,e){r.uniform1fv(this.addr,e)}function __(r,e){let t=pr(e,this.size,2);r.uniform2fv(this.addr,t)}function y_(r,e){let t=pr(e,this.size,3);r.uniform3fv(this.addr,t)}function v_(r,e){let t=pr(e,this.size,4);r.uniform4fv(this.addr,t)}function M_(r,e){let t=pr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function b_(r,e){let t=pr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function S_(r,e){let t=pr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function w_(r,e){r.uniform1iv(this.addr,e)}function E_(r,e){r.uniform2iv(this.addr,e)}function T_(r,e){r.uniform3iv(this.addr,e)}function A_(r,e){r.uniform4iv(this.addr,e)}function R_(r,e){r.uniform1uiv(this.addr,e)}function C_(r,e){r.uniform2uiv(this.addr,e)}function I_(r,e){r.uniform3uiv(this.addr,e)}function P_(r,e){r.uniform4uiv(this.addr,e)}function L_(r,e,t){let n=this.cache,i=e.length,s=Fo(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),Dt(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Ff,s[a])}function D_(r,e,t){let n=this.cache,i=e.length,s=Fo(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),Dt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||zf,s[a])}function N_(r,e,t){let n=this.cache,i=e.length,s=Fo(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),Dt(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Hf,s[a])}function U_(r,e,t){let n=this.cache,i=e.length,s=Fo(t,i);Lt(n,s)||(r.uniform1iv(this.addr,s),Dt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Bf,s[a])}function O_(r){switch(r){case 5126:return x_;case 35664:return __;case 35665:return y_;case 35666:return v_;case 35674:return M_;case 35675:return b_;case 35676:return S_;case 5124:case 35670:return w_;case 35667:case 35671:return E_;case 35668:case 35672:return T_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return C_;case 36295:return I_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return U_}}var Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g_(t.type)}},Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=O_(t.type)}},qc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Kl=/(\w+)(\])?(\[|\.)?/g;function kd(r,e){r.seq.push(e),r.map[e.id]=e}function k_(r,e,t){let n=r.name,i=n.length;for(Kl.lastIndex=0;;){let s=Kl.exec(n),a=Kl.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){kd(t,c===void 0?new Wc(o,r,e):new Xc(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new qc(o),kd(t,u)),t=u}}}var qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);k_(s,a,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Fd(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var F_=37297,B_=0;function z_(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Bd=new Be;function H_(r){Ve._getMatrix(Bd,Ve.workingColorSpace,r);let e=`mat3( ${Bd.elements.map(t=>t.toFixed(4))} )`;switch(Ve.getTransfer(r)){case Oo:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function zd(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+z_(r.getShaderSource(e),a)}else return i}function V_(r,e){let t=H_(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function G_(r,e){let t;switch(e){case xh:t="Linear";break;case _h:t="Reinhard";break;case yh:t="Cineon";break;case aa:t="ACESFilmic";break;case vh:t="AgX";break;case Mh:t="Neutral";break;case tm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ga=new I;function W_(){Ve.getLuminanceCoefficients(Ga);let r=Ga.x.toFixed(4),e=Ga.y.toFixed(4),t=Ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function q_(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Y_(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function Vr(r){return r!==""}function Hd(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vd(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(r){return r.replace($_,Z_)}var K_=new Map;function Z_(r,e){let t=He[e];if(t===void 0){let n=K_.get(e);if(n!==void 0)t=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yc(t)}var j_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gd(r){return r.replace(j_,J_)}function J_(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Wd(r){let e=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Q_(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===yf?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===gh?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function ey(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case $s:case Ks:e="ENVMAP_TYPE_CUBE";break;case Do:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ty(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Ks:e="ENVMAP_MODE_REFRACTION";break}return e}function ny(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case vf:e="ENVMAP_BLENDING_MULTIPLY";break;case Qp:e="ENVMAP_BLENDING_MIX";break;case em:e="ENVMAP_BLENDING_ADD";break}return e}function iy(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function sy(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Q_(t),c=ey(t),h=ty(t),u=ny(t),d=iy(t),f=X_(t),g=q_(s),x=i.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vr).join(`
`),p.length>0&&(p+=`
`)):(m=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),p=[Wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?He.tonemapping_pars_fragment:"",t.toneMapping!==ki?G_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,V_("linearToOutputTexel",t.outputColorSpace),W_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vr).join(`
`)),a=Yc(a),a=Hd(a,t),a=Vd(a,t),o=Yc(o),o=Hd(o,t),o=Vd(o,t),a=Gd(a),o=Gd(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===id?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=M+m+a,_=M+p+o,P=Fd(i,i.VERTEX_SHADER,v),E=Fd(i,i.FRAGMENT_SHADER,_);i.attachShader(x,P),i.attachShader(x,E),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function R(C){if(r.debug.checkShaderErrors){let F=i.getProgramInfoLog(x).trim(),k=i.getShaderInfoLog(P).trim(),O=i.getShaderInfoLog(E).trim(),G=!0,B=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,P,E);else{let J=zd(i,P,"vertex"),W=zd(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+J+`
`+W)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(k===""||O==="")&&(B=!1);B&&(C.diagnostics={runnable:G,programLog:F,vertexShader:{log:k,prefix:m},fragmentShader:{log:O,prefix:p}})}i.deleteShader(P),i.deleteShader(E),A=new qs(i,x),S=Y_(i,x)}let A;this.getUniforms=function(){return A===void 0&&R(this),A};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,F_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=B_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=E,this}var ry=0,$c=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kc(e),t.set(e,n)),n}},Kc=class{constructor(e){this.id=ry++,this.code=e,this.usedTimes=0}};function ay(r,e,t,n,i,s,a){let o=new jr,l=new $c,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,C,F,k){let O=F.fog,G=k.geometry,B=S.isMeshStandardMaterial?F.environment:null,J=(S.isMeshStandardMaterial?t:e).get(S.envMap||B),W=J&&J.mapping===Do?J.image.height:null,ne=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let se=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Te=se!==void 0?se.length:0,Le=0;G.morphAttributes.position!==void 0&&(Le=1),G.morphAttributes.normal!==void 0&&(Le=2),G.morphAttributes.color!==void 0&&(Le=3);let Ge,q,te,Se;if(ne){let st=Wn[ne];Ge=st.vertexShader,q=st.fragmentShader}else Ge=S.vertexShader,q=S.fragmentShader,l.update(S),te=l.getVertexShaderID(S),Se=l.getFragmentShaderID(S);let ae=r.getRenderTarget(),De=r.state.buffers.depth.getReversed(),Oe=k.isInstancedMesh===!0,We=k.isBatchedMesh===!0,Mt=!!S.map,Ze=!!S.matcap,At=!!J,U=!!S.aoMap,yn=!!S.lightMap,Ye=!!S.bumpMap,$e=!!S.normalMap,Ce=!!S.displacementMap,mt=!!S.emissiveMap,Re=!!S.metalnessMap,T=!!S.roughnessMap,b=S.anisotropy>0,z=S.clearcoat>0,$=S.dispersion>0,j=S.iridescence>0,Y=S.sheen>0,we=S.transmission>0,oe=b&&!!S.anisotropyMap,me=z&&!!S.clearcoatMap,je=z&&!!S.clearcoatNormalMap,Q=z&&!!S.clearcoatRoughnessMap,ge=j&&!!S.iridescenceMap,Ie=j&&!!S.iridescenceThicknessMap,Ne=Y&&!!S.sheenColorMap,xe=Y&&!!S.sheenRoughnessMap,Ke=!!S.specularMap,ze=!!S.specularColorMap,ht=!!S.specularIntensityMap,L=we&&!!S.transmissionMap,re=we&&!!S.thicknessMap,X=!!S.gradientMap,K=!!S.alphaMap,de=S.alphaTest>0,he=!!S.alphaHash,ke=!!S.extensions,Et=ki;S.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Et=r.toneMapping);let qt={shaderID:ne,shaderType:S.type,shaderName:S.name,vertexShader:Ge,fragmentShader:q,defines:S.defines,customVertexShaderID:te,customFragmentShaderID:Se,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:We,batchingColor:We&&k._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&k.instanceColor!==null,instancingMorph:Oe&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ae===null?r.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Ht,alphaToCoverage:!!S.alphaToCoverage,map:Mt,matcap:Ze,envMap:At,envMapMode:At&&J.mapping,envMapCubeUVHeight:W,aoMap:U,lightMap:yn,bumpMap:Ye,normalMap:$e,displacementMap:d&&Ce,emissiveMap:mt,normalMapObjectSpace:$e&&S.normalMapType===om,normalMapTangentSpace:$e&&S.normalMapType===Lf,metalnessMap:Re,roughnessMap:T,anisotropy:b,anisotropyMap:oe,clearcoat:z,clearcoatMap:me,clearcoatNormalMap:je,clearcoatRoughnessMap:Q,dispersion:$,iridescence:j,iridescenceMap:ge,iridescenceThicknessMap:Ie,sheen:Y,sheenColorMap:Ne,sheenRoughnessMap:xe,specularMap:Ke,specularColorMap:ze,specularIntensityMap:ht,transmission:we,transmissionMap:L,thicknessMap:re,gradientMap:X,opaque:S.transparent===!1&&S.blending===Oi&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:de,alphaHash:he,combine:S.combine,mapUv:Mt&&x(S.map.channel),aoMapUv:U&&x(S.aoMap.channel),lightMapUv:yn&&x(S.lightMap.channel),bumpMapUv:Ye&&x(S.bumpMap.channel),normalMapUv:$e&&x(S.normalMap.channel),displacementMapUv:Ce&&x(S.displacementMap.channel),emissiveMapUv:mt&&x(S.emissiveMap.channel),metalnessMapUv:Re&&x(S.metalnessMap.channel),roughnessMapUv:T&&x(S.roughnessMap.channel),anisotropyMapUv:oe&&x(S.anisotropyMap.channel),clearcoatMapUv:me&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:je&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:xe&&x(S.sheenRoughnessMap.channel),specularMapUv:Ke&&x(S.specularMap.channel),specularColorMapUv:ze&&x(S.specularColorMap.channel),specularIntensityMapUv:ht&&x(S.specularIntensityMap.channel),transmissionMapUv:L&&x(S.transmissionMap.channel),thicknessMapUv:re&&x(S.thicknessMap.channel),alphaMapUv:K&&x(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&($e||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(Mt||K),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:De,skinning:k.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Le,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:Et,decodeVideoTexture:Mt&&S.map.isVideoTexture===!0&&Ve.getTransfer(S.map.colorSpace)===nt,decodeVideoTextureEmissive:mt&&S.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(S.emissiveMap.colorSpace)===nt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ut,flipSided:S.side===Ot,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ke&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&S.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function p(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(M(y,S),v(y,S),y.push(r.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function M(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function v(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let y=g[S.type],C;if(y){let F=Wn[y];C=Wi.clone(F.uniforms)}else C=S.uniforms;return C}function P(S,y){let C;for(let F=0,k=h.length;F<k;F++){let O=h[F];if(O.cacheKey===y){C=O,++C.usedTimes;break}}return C===void 0&&(C=new sy(r,y,S,s),h.push(C)),C}function E(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:P,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:A}}function oy(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function ly(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Xd(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function qd(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,g,x,m){let p=r[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},r[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function o(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||ly),n.length>1&&n.sort(d||Xd),i.length>1&&i.sort(d||Xd)}function h(){for(let u=e,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function cy(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new qd,r.set(n,[a])):i>=s.length?(a=new qd,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function hy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new pe};break;case"SpotLight":t={position:new I,direction:new I,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":t={color:new pe,position:new I,halfWidth:new I,halfHeight:new I};break}return r[e.id]=t,t}}}function uy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var dy=0;function fy(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function py(r){let e=new hy,t=uy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let i=new I,s=new Pe,a=new Pe;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,v=0,_=0,P=0,E=0,R=0;c.sort(fy);for(let S=0,y=c.length;S<y;S++){let C=c[S],F=C.color,k=C.intensity,O=C.distance,G=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=F.r*k,u+=F.g*k,d+=F.b*k;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],k);R++}else if(C.isDirectionalLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,W=t.get(C);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=C.shadow.matrix,M++}n.directional[f]=B,f++}else if(C.isSpotLight){let B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(F).multiplyScalar(k),B.distance=O,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[x]=B;let J=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,J.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[x]=J.matrix,C.castShadow){let W=t.get(C);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=G,_++}x++}else if(C.isRectAreaLight){let B=e.get(C);B.color.copy(F).multiplyScalar(k),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=B,m++}else if(C.isPointLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let J=C.shadow,W=t.get(C);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=C.shadow.matrix,v++}n.point[g]=B,g++}else if(C.isHemisphereLight){let B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(k),B.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[p]=B,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ie.LTC_FLOAT_1,n.rectAreaLTC2=ie.LTC_FLOAT_2):(n.rectAreaLTC1=ie.LTC_HALF_1,n.rectAreaLTC2=ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==v||A.numSpotShadows!==_||A.numSpotMaps!==P||A.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,A.directionalLength=f,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=v,A.numSpotShadows=_,A.numSpotMaps=P,A.numLightProbes=R,n.version=dy++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let v=c[p];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(v.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(v.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Yd(r){let e=new py(r),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function my(r){let e=new WeakMap;function t(i,s=0){let a=e.get(i),o;return a===void 0?(o=new Yd(r),e.set(i,[o])):s>=a.length?(o=new Yd(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zc=class extends on{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=rm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jc=class extends on{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xy=`uniform sampler2D shadow_pass;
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
}`;function _y(r,e,t){let n=new Jr,i=new ye,s=new ye,a=new Qe,o=new Zc({depthPacking:am}),l=new jc,c={},h=t.maxTextureSize,u={[Sn]:Ot,[Ot]:Sn,[Ut]:Ut},d=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:gy,fragmentShader:xy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new _t;g.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new _e(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yf;let p=this.type;this.render=function(E,R,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=r.getRenderTarget(),y=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),F=r.state;F.setBlending(Xn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=p!==oi&&this.type===oi,O=p===oi&&this.type!==oi;for(let G=0,B=E.length;G<B;G++){let J=E[G],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let ne=W.getFrameExtents();if(i.multiply(ne),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/ne.x),i.x=s.x*ne.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/ne.y),i.y=s.y*ne.y,W.mapSize.y=s.y)),W.map===null||k===!0||O===!0){let Te=this.type!==oi?{minFilter:Kt,magFilter:Kt}:{};W.map!==null&&W.map.dispose(),W.map=new Gt(i.x,i.y,Te),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();let se=W.getViewportCount();for(let Te=0;Te<se;Te++){let Le=W.getViewport(Te);a.set(s.x*Le.x,s.y*Le.y,s.x*Le.z,s.y*Le.w),F.viewport(a),W.updateMatrices(J,Te),n=W.getFrustum(),_(R,A,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===oi&&M(W,A),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(S,y,C)};function M(E,R){let A=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Gt(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(R,null,A,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(R,null,A,f,x,null)}function v(E,R,A,S){let y=null,C=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)y=C;else if(y=A.isPointLight===!0?l:o,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let F=y.uuid,k=R.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let G=O[k];G===void 0&&(G=y.clone(),O[k]=G,R.addEventListener("dispose",P)),y=G}if(y.visible=R.visible,y.wireframe=R.wireframe,S===oi?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let F=r.properties.get(y);F.light=A}return y}function _(E,R,A,S,y){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===oi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let k=e.update(E),O=E.material;if(Array.isArray(O)){let G=k.groups;for(let B=0,J=G.length;B<J;B++){let W=G[B],ne=O[W.materialIndex];if(ne&&ne.visible){let se=v(E,ne,S,y);E.onBeforeShadow(r,E,R,A,k,se,W),r.renderBufferDirect(A,null,k,se,E,W),E.onAfterShadow(r,E,R,A,k,se,W)}}}else if(O.visible){let G=v(E,O,S,y);E.onBeforeShadow(r,E,R,A,k,G,null),r.renderBufferDirect(A,null,k,G,E,null),E.onAfterShadow(r,E,R,A,k,G,null)}}let F=E.children;for(let k=0,O=F.length;k<O;k++)_(F[k],R,A,S,y)}function P(E){E.target.removeEventListener("dispose",P);for(let A in c){let S=c[A],y=E.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var yy={[sc]:rc,[ac]:cc,[oc]:hc,[Ys]:lc,[rc]:sc,[cc]:ac,[hc]:oc,[lc]:Ys};function vy(r,e){function t(){let L=!1,re=new Qe,X=null,K=new Qe(0,0,0,0);return{setMask:function(de){X!==de&&!L&&(r.colorMask(de,de,de,de),X=de)},setLocked:function(de){L=de},setClear:function(de,he,ke,Et,qt){qt===!0&&(de*=Et,he*=Et,ke*=Et),re.set(de,he,ke,Et),K.equals(re)===!1&&(r.clearColor(de,he,ke,Et),K.copy(re))},reset:function(){L=!1,X=null,K.set(-1,0,0,0)}}}function n(){let L=!1,re=!1,X=null,K=null,de=null;return{setReversed:function(he){if(re!==he){let ke=e.get("EXT_clip_control");re?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);let Et=de;de=null,this.setClear(Et)}re=he},getReversed:function(){return re},setTest:function(he){he?ae(r.DEPTH_TEST):De(r.DEPTH_TEST)},setMask:function(he){X!==he&&!L&&(r.depthMask(he),X=he)},setFunc:function(he){if(re&&(he=yy[he]),K!==he){switch(he){case sc:r.depthFunc(r.NEVER);break;case rc:r.depthFunc(r.ALWAYS);break;case ac:r.depthFunc(r.LESS);break;case Ys:r.depthFunc(r.LEQUAL);break;case oc:r.depthFunc(r.EQUAL);break;case lc:r.depthFunc(r.GEQUAL);break;case cc:r.depthFunc(r.GREATER);break;case hc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}K=he}},setLocked:function(he){L=he},setClear:function(he){de!==he&&(re&&(he=1-he),r.clearDepth(he),de=he)},reset:function(){L=!1,X=null,K=null,de=null,re=!1}}}function i(){let L=!1,re=null,X=null,K=null,de=null,he=null,ke=null,Et=null,qt=null;return{setTest:function(st){L||(st?ae(r.STENCIL_TEST):De(r.STENCIL_TEST))},setMask:function(st){re!==st&&!L&&(r.stencilMask(st),re=st)},setFunc:function(st,Cn,Qn){(X!==st||K!==Cn||de!==Qn)&&(r.stencilFunc(st,Cn,Qn),X=st,K=Cn,de=Qn)},setOp:function(st,Cn,Qn){(he!==st||ke!==Cn||Et!==Qn)&&(r.stencilOp(st,Cn,Qn),he=st,ke=Cn,Et=Qn)},setLocked:function(st){L=st},setClear:function(st){qt!==st&&(r.clearStencil(st),qt=st)},reset:function(){L=!1,re=null,X=null,K=null,de=null,he=null,ke=null,Et=null,qt=null}}}let s=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,v=null,_=null,P=null,E=null,R=new pe(0,0,0),A=0,S=!1,y=null,C=null,F=null,k=null,O=null,G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=J>=2);let ne=null,se={},Te=r.getParameter(r.SCISSOR_BOX),Le=r.getParameter(r.VIEWPORT),Ge=new Qe().fromArray(Te),q=new Qe().fromArray(Le);function te(L,re,X,K){let de=new Uint8Array(4),he=r.createTexture();r.bindTexture(L,he),r.texParameteri(L,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(L,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ke=0;ke<X;ke++)L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?r.texImage3D(re,0,r.RGBA,1,1,K,0,r.RGBA,r.UNSIGNED_BYTE,de):r.texImage2D(re+ke,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,de);return he}let Se={};Se[r.TEXTURE_2D]=te(r.TEXTURE_2D,r.TEXTURE_2D,1),Se[r.TEXTURE_CUBE_MAP]=te(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[r.TEXTURE_2D_ARRAY]=te(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Se[r.TEXTURE_3D]=te(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(r.DEPTH_TEST),a.setFunc(Ys),Ye(!1),$e(Ju),ae(r.CULL_FACE),U(Xn);function ae(L){h[L]!==!0&&(r.enable(L),h[L]=!0)}function De(L){h[L]!==!1&&(r.disable(L),h[L]=!1)}function Oe(L,re){return u[L]!==re?(r.bindFramebuffer(L,re),u[L]=re,L===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=re),L===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=re),!0):!1}function We(L,re){let X=f,K=!1;if(L){X=d.get(re),X===void 0&&(X=[],d.set(re,X));let de=L.textures;if(X.length!==de.length||X[0]!==r.COLOR_ATTACHMENT0){for(let he=0,ke=de.length;he<ke;he++)X[he]=r.COLOR_ATTACHMENT0+he;X.length=de.length,K=!0}}else X[0]!==r.BACK&&(X[0]=r.BACK,K=!0);K&&r.drawBuffers(X)}function Mt(L){return g!==L?(r.useProgram(L),g=L,!0):!1}let Ze={[rs]:r.FUNC_ADD,[Op]:r.FUNC_SUBTRACT,[kp]:r.FUNC_REVERSE_SUBTRACT};Ze[Fp]=r.MIN,Ze[Bp]=r.MAX;let At={[zp]:r.ZERO,[Hp]:r.ONE,[Vp]:r.SRC_COLOR,[nc]:r.SRC_ALPHA,[$p]:r.SRC_ALPHA_SATURATE,[qp]:r.DST_COLOR,[Wp]:r.DST_ALPHA,[Gp]:r.ONE_MINUS_SRC_COLOR,[ic]:r.ONE_MINUS_SRC_ALPHA,[Yp]:r.ONE_MINUS_DST_COLOR,[Xp]:r.ONE_MINUS_DST_ALPHA,[Kp]:r.CONSTANT_COLOR,[Zp]:r.ONE_MINUS_CONSTANT_COLOR,[jp]:r.CONSTANT_ALPHA,[Jp]:r.ONE_MINUS_CONSTANT_ALPHA};function U(L,re,X,K,de,he,ke,Et,qt,st){if(L===Xn){x===!0&&(De(r.BLEND),x=!1);return}if(x===!1&&(ae(r.BLEND),x=!0),L!==Up){if(L!==m||st!==S){if((p!==rs||_!==rs)&&(r.blendEquation(r.FUNC_ADD),p=rs,_=rs),st)switch(L){case Oi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Qt:r.blendFunc(r.ONE,r.ONE);break;case Qu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ed:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Oi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Qt:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Qu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ed:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,v=null,P=null,E=null,R.set(0,0,0),A=0,m=L,S=st}return}de=de||re,he=he||X,ke=ke||K,(re!==p||de!==_)&&(r.blendEquationSeparate(Ze[re],Ze[de]),p=re,_=de),(X!==M||K!==v||he!==P||ke!==E)&&(r.blendFuncSeparate(At[X],At[K],At[he],At[ke]),M=X,v=K,P=he,E=ke),(Et.equals(R)===!1||qt!==A)&&(r.blendColor(Et.r,Et.g,Et.b,qt),R.copy(Et),A=qt),m=L,S=!1}function yn(L,re){L.side===Ut?De(r.CULL_FACE):ae(r.CULL_FACE);let X=L.side===Ot;re&&(X=!X),Ye(X),L.blending===Oi&&L.transparent===!1?U(Xn):U(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);let K=L.stencilWrite;o.setTest(K),K&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),mt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ae(r.SAMPLE_ALPHA_TO_COVERAGE):De(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(L){y!==L&&(L?r.frontFace(r.CW):r.frontFace(r.CCW),y=L)}function $e(L){L!==Dp?(ae(r.CULL_FACE),L!==C&&(L===Ju?r.cullFace(r.BACK):L===Np?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):De(r.CULL_FACE),C=L}function Ce(L){L!==F&&(B&&r.lineWidth(L),F=L)}function mt(L,re,X){L?(ae(r.POLYGON_OFFSET_FILL),(k!==re||O!==X)&&(r.polygonOffset(re,X),k=re,O=X)):De(r.POLYGON_OFFSET_FILL)}function Re(L){L?ae(r.SCISSOR_TEST):De(r.SCISSOR_TEST)}function T(L){L===void 0&&(L=r.TEXTURE0+G-1),ne!==L&&(r.activeTexture(L),ne=L)}function b(L,re,X){X===void 0&&(ne===null?X=r.TEXTURE0+G-1:X=ne);let K=se[X];K===void 0&&(K={type:void 0,texture:void 0},se[X]=K),(K.type!==L||K.texture!==re)&&(ne!==X&&(r.activeTexture(X),ne=X),r.bindTexture(L,re||Se[L]),K.type=L,K.texture=re)}function z(){let L=se[ne];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function $(){try{r.compressedTexImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{r.compressedTexImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{r.texSubImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{r.texSubImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function oe(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function je(){try{r.texStorage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{r.texStorage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ge(){try{r.texImage2D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ie(){try{r.texImage3D.apply(r,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ne(L){Ge.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),Ge.copy(L))}function xe(L){q.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),q.copy(L))}function Ke(L,re){let X=c.get(re);X===void 0&&(X=new WeakMap,c.set(re,X));let K=X.get(L);K===void 0&&(K=r.getUniformBlockIndex(re,L.name),X.set(L,K))}function ze(L,re){let K=c.get(re).get(L);l.get(re)!==K&&(r.uniformBlockBinding(re,K,L.__bindingPointIndex),l.set(re,K))}function ht(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},ne=null,se={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,v=null,_=null,P=null,E=null,R=new pe(0,0,0),A=0,S=!1,y=null,C=null,F=null,k=null,O=null,Ge.set(0,0,r.canvas.width,r.canvas.height),q.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ae,disable:De,bindFramebuffer:Oe,drawBuffers:We,useProgram:Mt,setBlending:U,setMaterial:yn,setFlipSided:Ye,setCullFace:$e,setLineWidth:Ce,setPolygonOffset:mt,setScissorTest:Re,activeTexture:T,bindTexture:b,unbindTexture:z,compressedTexImage2D:$,compressedTexImage3D:j,texImage2D:ge,texImage3D:Ie,updateUBOMapping:Ke,uniformBlockBinding:ze,texStorage2D:je,texStorage3D:Q,texSubImage2D:Y,texSubImage3D:we,compressedTexSubImage2D:oe,compressedTexSubImage3D:me,scissor:Ne,viewport:xe,reset:ht}}function $d(r,e,t,n){let i=My(n);switch(t){case Ef:return r*e;case Af:return r*e;case Rf:return r*e*2;case Th:return r*e/i.components*i.byteLength;case Ah:return r*e/i.components*i.byteLength;case Cf:return r*e*2/i.components*i.byteLength;case Rh:return r*e*2/i.components*i.byteLength;case Tf:return r*e*3/i.components*i.byteLength;case bn:return r*e*4/i.components*i.byteLength;case Ch:return r*e*4/i.components*i.byteLength;case eo:case to:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case no:case io:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case fc:case mc:return Math.max(r,16)*Math.max(e,8)/4;case dc:case pc:return Math.max(r,8)*Math.max(e,8)/2;case gc:case xc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case _c:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case vc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case bc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case wc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Ic:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Pc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case so:case Dc:case Nc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case If:case Uc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Oc:case kc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function My(r){switch(r){case ui:case bf:return{byteLength:1,components:1};case Kr:case Sf:case zt:return{byteLength:2,components:1};case wh:case Eh:return{byteLength:2,components:4};case os:case Sh:case Jt:return{byteLength:4,components:1};case wf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function by(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,b){return f?new OffscreenCanvas(T,b):Zr("canvas")}function x(T,b,z){let $=1,j=Re(T);if((j.width>z||j.height>z)&&($=z/Math.max(j.width,j.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Y=Math.floor($*j.width),we=Math.floor($*j.height);u===void 0&&(u=g(Y,we));let oe=b?g(Y,we):u;return oe.width=Y,oe.height=we,oe.getContext("2d").drawImage(T,0,0,Y,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+we+")."),oe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){r.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?r.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(T,b,z,$,j=!1){if(T!==null){if(r[T]!==void 0)return r[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=b;if(b===r.RED&&(z===r.FLOAT&&(Y=r.R32F),z===r.HALF_FLOAT&&(Y=r.R16F),z===r.UNSIGNED_BYTE&&(Y=r.R8)),b===r.RED_INTEGER&&(z===r.UNSIGNED_BYTE&&(Y=r.R8UI),z===r.UNSIGNED_SHORT&&(Y=r.R16UI),z===r.UNSIGNED_INT&&(Y=r.R32UI),z===r.BYTE&&(Y=r.R8I),z===r.SHORT&&(Y=r.R16I),z===r.INT&&(Y=r.R32I)),b===r.RG&&(z===r.FLOAT&&(Y=r.RG32F),z===r.HALF_FLOAT&&(Y=r.RG16F),z===r.UNSIGNED_BYTE&&(Y=r.RG8)),b===r.RG_INTEGER&&(z===r.UNSIGNED_BYTE&&(Y=r.RG8UI),z===r.UNSIGNED_SHORT&&(Y=r.RG16UI),z===r.UNSIGNED_INT&&(Y=r.RG32UI),z===r.BYTE&&(Y=r.RG8I),z===r.SHORT&&(Y=r.RG16I),z===r.INT&&(Y=r.RG32I)),b===r.RGB_INTEGER&&(z===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),z===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),z===r.UNSIGNED_INT&&(Y=r.RGB32UI),z===r.BYTE&&(Y=r.RGB8I),z===r.SHORT&&(Y=r.RGB16I),z===r.INT&&(Y=r.RGB32I)),b===r.RGBA_INTEGER&&(z===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),z===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),z===r.UNSIGNED_INT&&(Y=r.RGBA32UI),z===r.BYTE&&(Y=r.RGBA8I),z===r.SHORT&&(Y=r.RGBA16I),z===r.INT&&(Y=r.RGBA32I)),b===r.RGB&&z===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),b===r.RGBA){let we=j?Oo:Ve.getTransfer($);z===r.FLOAT&&(Y=r.RGBA32F),z===r.HALF_FLOAT&&(Y=r.RGBA16F),z===r.UNSIGNED_BYTE&&(Y=we===nt?r.SRGB8_ALPHA8:r.RGBA8),z===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),z===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(T,b){let z;return T?b===null||b===os||b===Zs?z=r.DEPTH24_STENCIL8:b===Jt?z=r.DEPTH32F_STENCIL8:b===Kr&&(z=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===os||b===Zs?z=r.DEPTH_COMPONENT24:b===Jt?z=r.DEPTH_COMPONENT32F:b===Kr&&(z=r.DEPTH_COMPONENT16),z}function P(T,b){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Kt&&T.minFilter!==Ct?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function E(T){let b=T.target;b.removeEventListener("dispose",E),A(b),b.isVideoTexture&&h.delete(b)}function R(T){let b=T.target;b.removeEventListener("dispose",R),y(b)}function A(T){let b=n.get(T);if(b.__webglInit===void 0)return;let z=T.source,$=d.get(z);if($){let j=$[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(T),Object.keys($).length===0&&d.delete(z)}n.remove(T)}function S(T){let b=n.get(T);r.deleteTexture(b.__webglTexture);let z=T.source,$=d.get(z);delete $[b.__cacheKey],a.memory.textures--}function y(T){let b=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let j=0;j<b.__webglFramebuffer[$].length;j++)r.deleteFramebuffer(b.__webglFramebuffer[$][j]);else r.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)r.deleteFramebuffer(b.__webglFramebuffer[$]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let z=T.textures;for(let $=0,j=z.length;$<j;$++){let Y=n.get(z[$]);Y.__webglTexture&&(r.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(z[$])}n.remove(T)}let C=0;function F(){C=0}function k(){let T=C;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),C+=1,T}function O(T){let b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function G(T,b){let z=n.get(T);if(T.isVideoTexture&&Ce(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){let $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(z,T,b);return}}t.bindTexture(r.TEXTURE_2D,z.__webglTexture,r.TEXTURE0+b)}function B(T,b){let z=n.get(T);if(T.version>0&&z.__version!==T.version){q(z,T,b);return}t.bindTexture(r.TEXTURE_2D_ARRAY,z.__webglTexture,r.TEXTURE0+b)}function J(T,b){let z=n.get(T);if(T.version>0&&z.__version!==T.version){q(z,T,b);return}t.bindTexture(r.TEXTURE_3D,z.__webglTexture,r.TEXTURE0+b)}function W(T,b){let z=n.get(T);if(T.version>0&&z.__version!==T.version){te(z,T,b);return}t.bindTexture(r.TEXTURE_CUBE_MAP,z.__webglTexture,r.TEXTURE0+b)}let ne={[qn]:r.REPEAT,[On]:r.CLAMP_TO_EDGE,[$r]:r.MIRRORED_REPEAT},se={[Kt]:r.NEAREST,[bh]:r.NEAREST_MIPMAP_NEAREST,[zs]:r.NEAREST_MIPMAP_LINEAR,[Ct]:r.LINEAR,[Gr]:r.LINEAR_MIPMAP_NEAREST,[kn]:r.LINEAR_MIPMAP_LINEAR},Te={[lm]:r.NEVER,[pm]:r.ALWAYS,[cm]:r.LESS,[Df]:r.LEQUAL,[hm]:r.EQUAL,[fm]:r.GEQUAL,[um]:r.GREATER,[dm]:r.NOTEQUAL};function Le(T,b){if(b.type===Jt&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Ct||b.magFilter===Gr||b.magFilter===zs||b.magFilter===kn||b.minFilter===Ct||b.minFilter===Gr||b.minFilter===zs||b.minFilter===kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(T,r.TEXTURE_WRAP_S,ne[b.wrapS]),r.texParameteri(T,r.TEXTURE_WRAP_T,ne[b.wrapT]),(T===r.TEXTURE_3D||T===r.TEXTURE_2D_ARRAY)&&r.texParameteri(T,r.TEXTURE_WRAP_R,ne[b.wrapR]),r.texParameteri(T,r.TEXTURE_MAG_FILTER,se[b.magFilter]),r.texParameteri(T,r.TEXTURE_MIN_FILTER,se[b.minFilter]),b.compareFunction&&(r.texParameteri(T,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(T,r.TEXTURE_COMPARE_FUNC,Te[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Kt||b.minFilter!==zs&&b.minFilter!==kn||b.type===Jt&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");r.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ge(T,b){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",E));let $=b.source,j=d.get($);j===void 0&&(j={},d.set($,j));let Y=O(b);if(Y!==T.__cacheKey){j[Y]===void 0&&(j[Y]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[Y].usedTimes++;let we=j[T.__cacheKey];we!==void 0&&(j[T.__cacheKey].usedTimes--,we.usedTimes===0&&S(b)),T.__cacheKey=Y,T.__webglTexture=j[Y].texture}return z}function q(T,b,z){let $=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=r.TEXTURE_3D);let j=Ge(T,b),Y=b.source;t.bindTexture($,T.__webglTexture,r.TEXTURE0+z);let we=n.get(Y);if(Y.version!==we.__version||j===!0){t.activeTexture(r.TEXTURE0+z);let oe=Ve.getPrimaries(Ve.workingColorSpace),me=b.colorSpace===Di?null:Ve.getPrimaries(b.colorSpace),je=b.colorSpace===Di||oe===me?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let Q=x(b.image,!1,i.maxTextureSize);Q=mt(b,Q);let ge=s.convert(b.format,b.colorSpace),Ie=s.convert(b.type),Ne=v(b.internalFormat,ge,Ie,b.colorSpace,b.isVideoTexture);Le($,b);let xe,Ke=b.mipmaps,ze=b.isVideoTexture!==!0,ht=we.__version===void 0||j===!0,L=Y.dataReady,re=P(b,Q);if(b.isDepthTexture)Ne=_(b.format===js,b.type),ht&&(ze?t.texStorage2D(r.TEXTURE_2D,1,Ne,Q.width,Q.height):t.texImage2D(r.TEXTURE_2D,0,Ne,Q.width,Q.height,0,ge,Ie,null));else if(b.isDataTexture)if(Ke.length>0){ze&&ht&&t.texStorage2D(r.TEXTURE_2D,re,Ne,Ke[0].width,Ke[0].height);for(let X=0,K=Ke.length;X<K;X++)xe=Ke[X],ze?L&&t.texSubImage2D(r.TEXTURE_2D,X,0,0,xe.width,xe.height,ge,Ie,xe.data):t.texImage2D(r.TEXTURE_2D,X,Ne,xe.width,xe.height,0,ge,Ie,xe.data);b.generateMipmaps=!1}else ze?(ht&&t.texStorage2D(r.TEXTURE_2D,re,Ne,Q.width,Q.height),L&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Q.width,Q.height,ge,Ie,Q.data)):t.texImage2D(r.TEXTURE_2D,0,Ne,Q.width,Q.height,0,ge,Ie,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ze&&ht&&t.texStorage3D(r.TEXTURE_2D_ARRAY,re,Ne,Ke[0].width,Ke[0].height,Q.depth);for(let X=0,K=Ke.length;X<K;X++)if(xe=Ke[X],b.format!==bn)if(ge!==null)if(ze){if(L)if(b.layerUpdates.size>0){let de=$d(xe.width,xe.height,b.format,b.type);for(let he of b.layerUpdates){let ke=xe.data.subarray(he*de/xe.data.BYTES_PER_ELEMENT,(he+1)*de/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,he,xe.width,xe.height,1,ge,ke)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,xe.width,xe.height,Q.depth,ge,xe.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,X,Ne,xe.width,xe.height,Q.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ze?L&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,X,0,0,0,xe.width,xe.height,Q.depth,ge,Ie,xe.data):t.texImage3D(r.TEXTURE_2D_ARRAY,X,Ne,xe.width,xe.height,Q.depth,0,ge,Ie,xe.data)}else{ze&&ht&&t.texStorage2D(r.TEXTURE_2D,re,Ne,Ke[0].width,Ke[0].height);for(let X=0,K=Ke.length;X<K;X++)xe=Ke[X],b.format!==bn?ge!==null?ze?L&&t.compressedTexSubImage2D(r.TEXTURE_2D,X,0,0,xe.width,xe.height,ge,xe.data):t.compressedTexImage2D(r.TEXTURE_2D,X,Ne,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ze?L&&t.texSubImage2D(r.TEXTURE_2D,X,0,0,xe.width,xe.height,ge,Ie,xe.data):t.texImage2D(r.TEXTURE_2D,X,Ne,xe.width,xe.height,0,ge,Ie,xe.data)}else if(b.isDataArrayTexture)if(ze){if(ht&&t.texStorage3D(r.TEXTURE_2D_ARRAY,re,Ne,Q.width,Q.height,Q.depth),L)if(b.layerUpdates.size>0){let X=$d(Q.width,Q.height,b.format,b.type);for(let K of b.layerUpdates){let de=Q.data.subarray(K*X/Q.data.BYTES_PER_ELEMENT,(K+1)*X/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,K,Q.width,Q.height,1,ge,Ie,de)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ge,Ie,Q.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ne,Q.width,Q.height,Q.depth,0,ge,Ie,Q.data);else if(b.isData3DTexture)ze?(ht&&t.texStorage3D(r.TEXTURE_3D,re,Ne,Q.width,Q.height,Q.depth),L&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ge,Ie,Q.data)):t.texImage3D(r.TEXTURE_3D,0,Ne,Q.width,Q.height,Q.depth,0,ge,Ie,Q.data);else if(b.isFramebufferTexture){if(ht)if(ze)t.texStorage2D(r.TEXTURE_2D,re,Ne,Q.width,Q.height);else{let X=Q.width,K=Q.height;for(let de=0;de<re;de++)t.texImage2D(r.TEXTURE_2D,de,Ne,X,K,0,ge,Ie,null),X>>=1,K>>=1}}else if(Ke.length>0){if(ze&&ht){let X=Re(Ke[0]);t.texStorage2D(r.TEXTURE_2D,re,Ne,X.width,X.height)}for(let X=0,K=Ke.length;X<K;X++)xe=Ke[X],ze?L&&t.texSubImage2D(r.TEXTURE_2D,X,0,0,ge,Ie,xe):t.texImage2D(r.TEXTURE_2D,X,Ne,ge,Ie,xe);b.generateMipmaps=!1}else if(ze){if(ht){let X=Re(Q);t.texStorage2D(r.TEXTURE_2D,re,Ne,X.width,X.height)}L&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ge,Ie,Q)}else t.texImage2D(r.TEXTURE_2D,0,Ne,ge,Ie,Q);m(b)&&p($),we.__version=Y.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function te(T,b,z){if(b.image.length!==6)return;let $=Ge(T,b),j=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,T.__webglTexture,r.TEXTURE0+z);let Y=n.get(j);if(j.version!==Y.__version||$===!0){t.activeTexture(r.TEXTURE0+z);let we=Ve.getPrimaries(Ve.workingColorSpace),oe=b.colorSpace===Di?null:Ve.getPrimaries(b.colorSpace),me=b.colorSpace===Di||we===oe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let je=b.isCompressedTexture||b.image[0].isCompressedTexture,Q=b.image[0]&&b.image[0].isDataTexture,ge=[];for(let K=0;K<6;K++)!je&&!Q?ge[K]=x(b.image[K],!0,i.maxCubemapSize):ge[K]=Q?b.image[K].image:b.image[K],ge[K]=mt(b,ge[K]);let Ie=ge[0],Ne=s.convert(b.format,b.colorSpace),xe=s.convert(b.type),Ke=v(b.internalFormat,Ne,xe,b.colorSpace),ze=b.isVideoTexture!==!0,ht=Y.__version===void 0||$===!0,L=j.dataReady,re=P(b,Ie);Le(r.TEXTURE_CUBE_MAP,b);let X;if(je){ze&&ht&&t.texStorage2D(r.TEXTURE_CUBE_MAP,re,Ke,Ie.width,Ie.height);for(let K=0;K<6;K++){X=ge[K].mipmaps;for(let de=0;de<X.length;de++){let he=X[de];b.format!==bn?Ne!==null?ze?L&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,0,0,he.width,he.height,Ne,he.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,Ke,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?L&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,0,0,he.width,he.height,Ne,xe,he.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,de,Ke,he.width,he.height,0,Ne,xe,he.data)}}}else{if(X=b.mipmaps,ze&&ht){X.length>0&&re++;let K=Re(ge[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,re,Ke,K.width,K.height)}for(let K=0;K<6;K++)if(Q){ze?L&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ge[K].width,ge[K].height,Ne,xe,ge[K].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ke,ge[K].width,ge[K].height,0,Ne,xe,ge[K].data);for(let de=0;de<X.length;de++){let ke=X[de].image[K].image;ze?L&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,0,0,ke.width,ke.height,Ne,xe,ke.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,Ke,ke.width,ke.height,0,Ne,xe,ke.data)}}else{ze?L&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ne,xe,ge[K]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ke,Ne,xe,ge[K]);for(let de=0;de<X.length;de++){let he=X[de];ze?L&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,0,0,Ne,xe,he.image[K]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,de+1,Ke,Ne,xe,he.image[K])}}}m(b)&&p(r.TEXTURE_CUBE_MAP),Y.__version=j.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function Se(T,b,z,$,j,Y){let we=s.convert(z.format,z.colorSpace),oe=s.convert(z.type),me=v(z.internalFormat,we,oe,z.colorSpace),je=n.get(b),Q=n.get(z);if(Q.__renderTarget=b,!je.__hasExternalTextures){let ge=Math.max(1,b.width>>Y),Ie=Math.max(1,b.height>>Y);j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?t.texImage3D(j,Y,me,ge,Ie,b.depth,0,we,oe,null):t.texImage2D(j,Y,me,ge,Ie,0,we,oe,null)}t.bindFramebuffer(r.FRAMEBUFFER,T),$e(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,j,Q.__webglTexture,0,Ye(b)):(j===r.TEXTURE_2D||j>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,j,Q.__webglTexture,Y),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ae(T,b,z){if(r.bindRenderbuffer(r.RENDERBUFFER,T),b.depthBuffer){let $=b.depthTexture,j=$&&$.isDepthTexture?$.type:null,Y=_(b.stencilBuffer,j),we=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,oe=Ye(b);$e(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,oe,Y,b.width,b.height):z?r.renderbufferStorageMultisample(r.RENDERBUFFER,oe,Y,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,Y,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,we,r.RENDERBUFFER,T)}else{let $=b.textures;for(let j=0;j<$.length;j++){let Y=$[j],we=s.convert(Y.format,Y.colorSpace),oe=s.convert(Y.type),me=v(Y.internalFormat,we,oe,Y.colorSpace),je=Ye(b);z&&$e(b)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,je,me,b.width,b.height):$e(b)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,je,me,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,me,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function De(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(b.depthTexture);$.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);let j=$.__webglTexture,Y=Ye(b);if(b.depthTexture.format===Ws)$e(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0);else if(b.depthTexture.format===js)$e(b)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Oe(T){let b=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){let $=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",j)};$.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=$}if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");De(b.__webglFramebuffer,T)}else if(z){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=r.createRenderbuffer(),ae(b.__webglDepthbuffer[$],T,!1);else{let j=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=b.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),ae(b.__webglDepthbuffer,T,!1);else{let $=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,j)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function We(T,b,z){let $=n.get(T);b!==void 0&&Se($.__webglFramebuffer,T,T.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),z!==void 0&&Oe(T)}function Mt(T){let b=T.texture,z=n.get(T),$=n.get(b);T.addEventListener("dispose",R);let j=T.textures,Y=T.isWebGLCubeRenderTarget===!0,we=j.length>1;if(we||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=b.version,a.memory.textures++),Y){z.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[oe]=[];for(let me=0;me<b.mipmaps.length;me++)z.__webglFramebuffer[oe][me]=r.createFramebuffer()}else z.__webglFramebuffer[oe]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let oe=0;oe<b.mipmaps.length;oe++)z.__webglFramebuffer[oe]=r.createFramebuffer()}else z.__webglFramebuffer=r.createFramebuffer();if(we)for(let oe=0,me=j.length;oe<me;oe++){let je=n.get(j[oe]);je.__webglTexture===void 0&&(je.__webglTexture=r.createTexture(),a.memory.textures++)}if(T.samples>0&&$e(T)===!1){z.__webglMultisampledFramebuffer=r.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let oe=0;oe<j.length;oe++){let me=j[oe];z.__webglColorRenderbuffer[oe]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,z.__webglColorRenderbuffer[oe]);let je=s.convert(me.format,me.colorSpace),Q=s.convert(me.type),ge=v(me.internalFormat,je,Q,me.colorSpace,T.isXRRenderTarget===!0),Ie=Ye(T);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ie,ge,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+oe,r.RENDERBUFFER,z.__webglColorRenderbuffer[oe])}r.bindRenderbuffer(r.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=r.createRenderbuffer(),ae(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Y){t.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),Le(r.TEXTURE_CUBE_MAP,b);for(let oe=0;oe<6;oe++)if(b.mipmaps&&b.mipmaps.length>0)for(let me=0;me<b.mipmaps.length;me++)Se(z.__webglFramebuffer[oe][me],T,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,me);else Se(z.__webglFramebuffer[oe],T,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(b)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let oe=0,me=j.length;oe<me;oe++){let je=j[oe],Q=n.get(je);t.bindTexture(r.TEXTURE_2D,Q.__webglTexture),Le(r.TEXTURE_2D,je),Se(z.__webglFramebuffer,T,je,r.COLOR_ATTACHMENT0+oe,r.TEXTURE_2D,0),m(je)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let oe=r.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(oe=T.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(oe,$.__webglTexture),Le(oe,b),b.mipmaps&&b.mipmaps.length>0)for(let me=0;me<b.mipmaps.length;me++)Se(z.__webglFramebuffer[me],T,b,r.COLOR_ATTACHMENT0,oe,me);else Se(z.__webglFramebuffer,T,b,r.COLOR_ATTACHMENT0,oe,0);m(b)&&p(oe),t.unbindTexture()}T.depthBuffer&&Oe(T)}function Ze(T){let b=T.textures;for(let z=0,$=b.length;z<$;z++){let j=b[z];if(m(j)){let Y=M(T),we=n.get(j).__webglTexture;t.bindTexture(Y,we),p(Y),t.unbindTexture()}}}let At=[],U=[];function yn(T){if(T.samples>0){if($e(T)===!1){let b=T.textures,z=T.width,$=T.height,j=r.COLOR_BUFFER_BIT,Y=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,we=n.get(T),oe=b.length>1;if(oe)for(let me=0;me<b.length;me++)t.bindFramebuffer(r.FRAMEBUFFER,we.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,we.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let me=0;me<b.length;me++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=r.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=r.STENCIL_BUFFER_BIT)),oe){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,we.__webglColorRenderbuffer[me]);let je=n.get(b[me]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,je,0)}r.blitFramebuffer(0,0,z,$,0,0,z,$,j,r.NEAREST),l===!0&&(At.length=0,U.length=0,At.push(r.COLOR_ATTACHMENT0+me),T.depthBuffer&&T.resolveDepthBuffer===!1&&(At.push(Y),U.push(Y),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,U)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,At))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),oe)for(let me=0;me<b.length;me++){t.bindFramebuffer(r.FRAMEBUFFER,we.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,we.__webglColorRenderbuffer[me]);let je=n.get(b[me]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,we.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,je,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let b=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Ye(T){return Math.min(i.maxSamples,T.samples)}function $e(T){let b=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ce(T){let b=a.render.frame;h.get(T)!==b&&(h.set(T,b),T.update())}function mt(T,b){let z=T.colorSpace,$=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==Ht&&z!==Di&&(Ve.getTransfer(z)===nt?($!==bn||j!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function Re(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.setTexture2D=G,this.setTexture2DArray=B,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=We,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=yn,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=$e}function Sy(r,e){function t(n,i=Di){let s,a=Ve.getTransfer(i);if(n===ui)return r.UNSIGNED_BYTE;if(n===wh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Eh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===wf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===bf)return r.BYTE;if(n===Sf)return r.SHORT;if(n===Kr)return r.UNSIGNED_SHORT;if(n===Sh)return r.INT;if(n===os)return r.UNSIGNED_INT;if(n===Jt)return r.FLOAT;if(n===zt)return r.HALF_FLOAT;if(n===Ef)return r.ALPHA;if(n===Tf)return r.RGB;if(n===bn)return r.RGBA;if(n===Af)return r.LUMINANCE;if(n===Rf)return r.LUMINANCE_ALPHA;if(n===Ws)return r.DEPTH_COMPONENT;if(n===js)return r.DEPTH_STENCIL;if(n===Th)return r.RED;if(n===Ah)return r.RED_INTEGER;if(n===Cf)return r.RG;if(n===Rh)return r.RG_INTEGER;if(n===Ch)return r.RGBA_INTEGER;if(n===eo||n===to||n===no||n===io)if(a===nt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===eo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===eo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dc||n===fc||n===pc||n===mc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===dc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===xc||n===_c)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===gc||n===xc)return a===nt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===_c)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yc||n===vc||n===Mc||n===bc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===yc)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vc)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mc)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bc)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wc)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rc)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cc)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ic)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pc)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lc)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===so||n===Dc||n===Nc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===so)return a===nt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===If||n===Uc||n===Oc||n===kc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===so)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Uc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var Jc=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},yt=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},wy={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wy)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ty=`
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

}`,Qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new kt,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new St({vertexShader:Ey,fragmentShader:Ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _e(new Bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eh=class extends di{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new Qc,m=t.getContextAttributes(),p=null,M=null,v=[],_=[],P=new ye,E=null,R=new Pt;R.viewport=new Qe;let A=new Pt;A.viewport=new Qe;let S=[R,A],y=new Jc,C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let te=v[q];return te===void 0&&(te=new qr,v[q]=te),te.getTargetRaySpace()},this.getControllerGrip=function(q){let te=v[q];return te===void 0&&(te=new qr,v[q]=te),te.getGripSpace()},this.getHand=function(q){let te=v[q];return te===void 0&&(te=new qr,v[q]=te),te.getHandSpace()};function k(q){let te=_.indexOf(q.inputSource);if(te===-1)return;let Se=v[te];Se!==void 0&&(Se.update(q.inputSource,q.frame,c||a),Se.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",G);for(let q=0;q<v.length;q++){let te=_[q];te!==null&&(_[q]=null,v[q].disconnect(te))}C=null,F=null,x.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,M=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",O),i.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(P),i.renderState.layers===void 0){let te={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,te),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Gt(f.framebufferWidth,f.framebufferHeight,{format:bn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let te=null,Se=null,ae=null;m.depth&&(ae=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=m.stencil?js:Ws,Se=m.stencil?Zs:os);let De={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(De),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Gt(d.textureWidth,d.textureHeight,{format:bn,type:ui,depthTexture:new po(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ge.setContext(i),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(q){for(let te=0;te<q.removed.length;te++){let Se=q.removed[te],ae=_.indexOf(Se);ae>=0&&(_[ae]=null,v[ae].disconnect(Se))}for(let te=0;te<q.added.length;te++){let Se=q.added[te],ae=_.indexOf(Se);if(ae===-1){for(let Oe=0;Oe<v.length;Oe++)if(Oe>=_.length){_.push(Se),ae=Oe;break}else if(_[Oe]===null){_[Oe]=Se,ae=Oe;break}if(ae===-1)break}let De=v[ae];De&&De.connect(Se)}}let B=new I,J=new I;function W(q,te,Se){B.setFromMatrixPosition(te.matrixWorld),J.setFromMatrixPosition(Se.matrixWorld);let ae=B.distanceTo(J),De=te.projectionMatrix.elements,Oe=Se.projectionMatrix.elements,We=De[14]/(De[10]-1),Mt=De[14]/(De[10]+1),Ze=(De[9]+1)/De[5],At=(De[9]-1)/De[5],U=(De[8]-1)/De[0],yn=(Oe[8]+1)/Oe[0],Ye=We*U,$e=We*yn,Ce=ae/(-U+yn),mt=Ce*-U;if(te.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(mt),q.translateZ(Ce),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),De[10]===-1)q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Re=We+Ce,T=Mt+Ce,b=Ye-mt,z=$e+(ae-mt),$=Ze*Mt/T*Re,j=At*Mt/T*Re;q.projectionMatrix.makePerspective(b,z,$,j,Re,T),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ne(q,te){te===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(te.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let te=q.near,Se=q.far;x.texture!==null&&(x.depthNear>0&&(te=x.depthNear),x.depthFar>0&&(Se=x.depthFar)),y.near=A.near=R.near=te,y.far=A.far=R.far=Se,(C!==y.near||F!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,F=y.far),R.layers.mask=q.layers.mask|2,A.layers.mask=q.layers.mask|4,y.layers.mask=R.layers.mask|A.layers.mask;let ae=q.parent,De=y.cameras;ne(y,ae);for(let Oe=0;Oe<De.length;Oe++)ne(De[Oe],ae);De.length===2?W(y,R,A):y.projectionMatrix.copy(R.projectionMatrix),se(q,y,ae)};function se(q,te,Se){Se===null?q.matrix.copy(te.matrixWorld):(q.matrix.copy(Se.matrixWorld),q.matrix.invert(),q.matrix.multiply(te.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(te.projectionMatrix),q.projectionMatrixInverse.copy(te.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=er*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let Te=null;function Le(q,te){if(h=te.getViewerPose(c||a),g=te,h!==null){let Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ae=!1;Se.length!==y.cameras.length&&(y.cameras.length=0,ae=!0);for(let Oe=0;Oe<Se.length;Oe++){let We=Se[Oe],Mt=null;if(f!==null)Mt=f.getViewport(We);else{let At=u.getViewSubImage(d,We);Mt=At.viewport,Oe===0&&(e.setRenderTargetTextures(M,At.colorTexture,d.ignoreDepthValues?void 0:At.depthStencilTexture),e.setRenderTarget(M))}let Ze=S[Oe];Ze===void 0&&(Ze=new Pt,Ze.layers.enable(Oe),Ze.viewport=new Qe,S[Oe]=Ze),Ze.matrix.fromArray(We.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(We.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Oe===0&&(y.matrix.copy(Ze.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ae===!0&&y.cameras.push(Ze)}let De=i.enabledFeatures;if(De&&De.includes("depth-sensing")){let Oe=u.getDepthInformation(Se[0]);Oe&&Oe.isValid&&Oe.texture&&x.init(e,Oe,i.renderState)}}for(let Se=0;Se<v.length;Se++){let ae=_[Se],De=v[Se];ae!==null&&De!==void 0&&De.update(ae,te,c||a)}Te&&Te(q,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let Ge=new kf;Ge.setAnimationLoop(Le),this.setAnimationLoop=function(q){Te=q},this.dispose=function(){}}},is=new wn,Ay=new Pe;function Ry(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Of(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ot&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ot&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),v=M.envMap,_=M.envMapRotation;v&&(m.envMap.value=v,is.copy(_),is.x*=-1,is.y*=-1,is.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),m.envMapRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(is)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ot&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Cy(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let _=v.program;n.uniformBlockBinding(M,_)}function c(M,v){let _=i[M.id];_===void 0&&(g(M),_=h(M),i[M.id]=_,M.addEventListener("dispose",m));let P=v.program;n.updateUBOMapping(M,P);let E=e.render.frame;s[M.id]!==E&&(d(M),s[M.id]=E)}function h(M){let v=u();M.__bindingPointIndex=v;let _=r.createBuffer(),P=M.__size,E=M.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,P,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,_),_}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let v=i[M.id],_=M.uniforms,P=M.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let E=0,R=_.length;E<R;E++){let A=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,y=A.length;S<y;S++){let C=A[S];if(f(C,E,S,P)===!0){let F=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],O=0;for(let G=0;G<k.length;G++){let B=k[G],J=x(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,F+O,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,O),O+=J.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,C.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(M,v,_,P){let E=M.value,R=v+"_"+_;if(P[R]===void 0)return typeof E=="number"||typeof E=="boolean"?P[R]=E:P[R]=E.clone(),!0;{let A=P[R];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return P[R]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(M){let v=M.uniforms,_=0,P=16;for(let R=0,A=v.length;R<A;R++){let S=Array.isArray(v[R])?v[R]:[v[R]];for(let y=0,C=S.length;y<C;y++){let F=S[y],k=Array.isArray(F.value)?F.value:[F.value];for(let O=0,G=k.length;O<G;O++){let B=k[O],J=x(B),W=_%P,ne=W%J.boundary,se=W+ne;_+=ne,se!==0&&P-se<J.storage&&(_+=P-se),F.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=J.storage}}}let E=_%P;return E>0&&(_+=P-E),M.__size=_,M.__cache={},this}function x(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function p(){for(let M in i)r.deleteBuffer(i[M]);a=[],i={},s={}}return{bind:l,update:c,dispose:p}}var mo=class{constructor(e={}){let{canvas:t=Pm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dt,this.toneMapping=ki,this.toneMappingExposure=1;let _=this,P=!1,E=0,R=0,A=null,S=-1,y=null,C=new Qe,F=new Qe,k=null,O=new pe(0),G=0,B=t.width,J=t.height,W=1,ne=null,se=null,Te=new Qe(0,0,B,J),Le=new Qe(0,0,B,J),Ge=!1,q=new Jr,te=!1,Se=!1,ae=new Pe,De=new Pe,Oe=new I,We=new Qe,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function At(){return A===null?W:1}let U=n;function yn(w,D){return t.getContext(w,D)}try{let w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${mh}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",he,!1),U===null){let D="webgl2";if(U=yn(D,w),U===null)throw yn(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ye,$e,Ce,mt,Re,T,b,z,$,j,Y,we,oe,me,je,Q,ge,Ie,Ne,xe,Ke,ze,ht,L;function re(){Ye=new Xx(U),Ye.init(),ze=new Sy(U,Ye),$e=new Bx(U,Ye,e,ze),Ce=new vy(U,Ye),$e.reverseDepthBuffer&&d&&Ce.buffers.depth.setReversed(!0),mt=new $x(U),Re=new oy,T=new by(U,Ye,Ce,Re,$e,ze,mt),b=new Hx(_),z=new Wx(_),$=new t0(U),ht=new kx(U,$),j=new qx(U,$,mt,ht),Y=new Zx(U,j,$,mt),Ne=new Kx(U,$e,T),Q=new zx(Re),we=new ay(_,b,z,Ye,$e,ht,Q),oe=new Ry(_,Re),me=new cy,je=new my(Ye),Ie=new Ox(_,b,z,Ce,Y,f,l),ge=new _y(_,Y,$e),L=new Cy(U,mt,$e,Ce),xe=new Fx(U,Ye,mt),Ke=new Yx(U,Ye,mt),mt.programs=we.programs,_.capabilities=$e,_.extensions=Ye,_.properties=Re,_.renderLists=me,_.shadowMap=ge,_.state=Ce,_.info=mt}re();let X=new eh(_,U);this.xr=X,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=Ye.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ye.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(B,J,!1))},this.getSize=function(w){return w.set(B,J)},this.setSize=function(w,D,H=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,J=D,t.width=Math.floor(w*W),t.height=Math.floor(D*W),H===!0&&(t.style.width=w+"px",t.style.height=D+"px"),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(B*W,J*W).floor()},this.setDrawingBufferSize=function(w,D,H){B=w,J=D,W=H,t.width=Math.floor(w*H),t.height=Math.floor(D*H),this.setViewport(0,0,w,D)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(Te)},this.setViewport=function(w,D,H,V){w.isVector4?Te.set(w.x,w.y,w.z,w.w):Te.set(w,D,H,V),Ce.viewport(C.copy(Te).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(Le)},this.setScissor=function(w,D,H,V){w.isVector4?Le.set(w.x,w.y,w.z,w.w):Le.set(w,D,H,V),Ce.scissor(F.copy(Le).multiplyScalar(W).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(w){Ce.setScissorTest(Ge=w)},this.setOpaqueSort=function(w){ne=w},this.setTransparentSort=function(w){se=w},this.getClearColor=function(w){return w.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(w=!0,D=!0,H=!0){let V=0;if(w){let N=!1;if(A!==null){let ee=A.texture.format;N=ee===Ch||ee===Rh||ee===Ah}if(N){let ee=A.texture.type,ue=ee===ui||ee===os||ee===Kr||ee===Zs||ee===wh||ee===Eh,ve=Ie.getClearColor(),Me=Ie.getClearAlpha(),Ue=ve.r,Fe=ve.g,be=ve.b;ue?(g[0]=Ue,g[1]=Fe,g[2]=be,g[3]=Me,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Ue,x[1]=Fe,x[2]=be,x[3]=Me,U.clearBufferiv(U.COLOR,0,x))}else V|=U.COLOR_BUFFER_BIT}D&&(V|=U.DEPTH_BUFFER_BIT),H&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",he,!1),me.dispose(),je.dispose(),Re.dispose(),b.dispose(),z.dispose(),Y.dispose(),ht.dispose(),L.dispose(),we.dispose(),X.dispose(),X.removeEventListener("sessionstart",Wu),X.removeEventListener("sessionend",Xu),ji.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let w=mt.autoReset,D=ge.enabled,H=ge.autoUpdate,V=ge.needsUpdate,N=ge.type;re(),mt.autoReset=w,ge.enabled=D,ge.autoUpdate=H,ge.needsUpdate=V,ge.type=N}function he(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ke(w){let D=w.target;D.removeEventListener("dispose",ke),Et(D)}function Et(w){qt(w),Re.remove(w)}function qt(w){let D=Re.get(w).programs;D!==void 0&&(D.forEach(function(H){we.releaseProgram(H)}),w.isShaderMaterial&&we.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,H,V,N,ee){D===null&&(D=Mt);let ue=N.isMesh&&N.matrixWorld.determinant()<0,ve=Ip(w,D,H,V,N);Ce.setMaterial(V,ue);let Me=H.index,Ue=1;if(V.wireframe===!0){if(Me=j.getWireframeAttribute(H),Me===void 0)return;Ue=2}let Fe=H.drawRange,be=H.attributes.position,Je=Fe.start*Ue,ut=(Fe.start+Fe.count)*Ue;ee!==null&&(Je=Math.max(Je,ee.start*Ue),ut=Math.min(ut,(ee.start+ee.count)*Ue)),Me!==null?(Je=Math.max(Je,0),ut=Math.min(ut,Me.count)):be!=null&&(Je=Math.max(Je,0),ut=Math.min(ut,be.count));let gt=ut-Je;if(gt<0||gt===1/0)return;ht.setup(N,V,ve,H,Me);let an,et=xe;if(Me!==null&&(an=$.get(Me),et=Ke,et.setIndex(an)),N.isMesh)V.wireframe===!0?(Ce.setLineWidth(V.wireframeLinewidth*At()),et.setMode(U.LINES)):et.setMode(U.TRIANGLES);else if(N.isLine){let Ee=V.linewidth;Ee===void 0&&(Ee=1),Ce.setLineWidth(Ee*At()),N.isLineSegments?et.setMode(U.LINES):N.isLineLoop?et.setMode(U.LINE_LOOP):et.setMode(U.LINE_STRIP)}else N.isPoints?et.setMode(U.POINTS):N.isSprite&&et.setMode(U.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)et.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))et.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Ee=N._multiDrawStarts,ei=N._multiDrawCounts,tt=N._multiDrawCount,In=Me?$.get(Me).bytesPerElement:1,vs=Re.get(V).currentProgram.getUniforms();for(let hn=0;hn<tt;hn++)vs.setValue(U,"_gl_DrawID",hn),et.render(Ee[hn]/In,ei[hn])}else if(N.isInstancedMesh)et.renderInstances(Je,gt,N.count);else if(H.isInstancedBufferGeometry){let Ee=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ei=Math.min(H.instanceCount,Ee);et.renderInstances(Je,gt,ei)}else et.render(Je,gt)};function st(w,D,H){w.transparent===!0&&w.side===Ut&&w.forceSinglePass===!1?(w.side=Ot,w.needsUpdate=!0,Sa(w,D,H),w.side=Sn,w.needsUpdate=!0,Sa(w,D,H),w.side=Ut):Sa(w,D,H)}this.compile=function(w,D,H=null){H===null&&(H=w),p=je.get(H),p.init(D),v.push(p),H.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),w!==H&&w.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let V=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ee=N.material;if(ee)if(Array.isArray(ee))for(let ue=0;ue<ee.length;ue++){let ve=ee[ue];st(ve,H,N),V.add(ve)}else st(ee,H,N),V.add(ee)}),v.pop(),p=null,V},this.compileAsync=function(w,D,H=null){let V=this.compile(w,D,H);return new Promise(N=>{function ee(){if(V.forEach(function(ue){Re.get(ue).currentProgram.isReady()&&V.delete(ue)}),V.size===0){N(w);return}setTimeout(ee,10)}Ye.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Cn=null;function Qn(w){Cn&&Cn(w)}function Wu(){ji.stop()}function Xu(){ji.start()}let ji=new kf;ji.setAnimationLoop(Qn),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(w){Cn=w,X.setAnimationLoop(w),w===null?ji.stop():ji.start()},X.addEventListener("sessionstart",Wu),X.addEventListener("sessionend",Xu),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(D),D=X.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,D,A),p=je.get(w,v.length),p.init(D),v.push(p),De.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),q.setFromProjectionMatrix(De),Se=this.localClippingEnabled,te=Q.init(this.clippingPlanes,Se),m=me.get(w,M.length),m.init(),M.push(m),X.enabled===!0&&X.isPresenting===!0){let ee=_.xr.getDepthSensingMesh();ee!==null&&bl(ee,D,-1/0,_.sortObjects)}bl(w,D,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ne,se),Ze=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Ze&&Ie.addToRenderList(m,w),this.info.render.frame++,te===!0&&Q.beginShadows();let H=p.state.shadowsArray;ge.render(H,w,D),te===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,N=m.transmissive;if(p.setupLights(),D.isArrayCamera){let ee=D.cameras;if(N.length>0)for(let ue=0,ve=ee.length;ue<ve;ue++){let Me=ee[ue];Yu(V,N,w,Me)}Ze&&Ie.render(w);for(let ue=0,ve=ee.length;ue<ve;ue++){let Me=ee[ue];qu(m,w,Me,Me.viewport)}}else N.length>0&&Yu(V,N,w,D),Ze&&Ie.render(w),qu(m,w,D);A!==null&&(T.updateMultisampleRenderTarget(A),T.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(_,w,D),ht.resetDefaultState(),S=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],te===!0&&Q.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function bl(w,D,H,V){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||q.intersectsSprite(w)){V&&We.setFromMatrixPosition(w.matrixWorld).applyMatrix4(De);let ue=Y.update(w),ve=w.material;ve.visible&&m.push(w,ue,ve,H,We.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||q.intersectsObject(w))){let ue=Y.update(w),ve=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),We.copy(w.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),We.copy(ue.boundingSphere.center)),We.applyMatrix4(w.matrixWorld).applyMatrix4(De)),Array.isArray(ve)){let Me=ue.groups;for(let Ue=0,Fe=Me.length;Ue<Fe;Ue++){let be=Me[Ue],Je=ve[be.materialIndex];Je&&Je.visible&&m.push(w,ue,Je,H,We.z,be)}}else ve.visible&&m.push(w,ue,ve,H,We.z,null)}}let ee=w.children;for(let ue=0,ve=ee.length;ue<ve;ue++)bl(ee[ue],D,H,V)}function qu(w,D,H,V){let N=w.opaque,ee=w.transmissive,ue=w.transparent;p.setupLightsView(H),te===!0&&Q.setGlobalState(_.clippingPlanes,H),V&&Ce.viewport(C.copy(V)),N.length>0&&ba(N,D,H),ee.length>0&&ba(ee,D,H),ue.length>0&&ba(ue,D,H),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Yu(w,D,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new Gt(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?zt:ui,minFilter:kn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ve.workingColorSpace}));let ee=p.state.transmissionRenderTarget[V.id],ue=V.viewport||C;ee.setSize(ue.z,ue.w);let ve=_.getRenderTarget();_.setRenderTarget(ee),_.getClearColor(O),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),Ze&&Ie.render(H);let Me=_.toneMapping;_.toneMapping=ki;let Ue=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),te===!0&&Q.setGlobalState(_.clippingPlanes,V),ba(w,H,V),T.updateMultisampleRenderTarget(ee),T.updateRenderTargetMipmap(ee),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let be=0,Je=D.length;be<Je;be++){let ut=D[be],gt=ut.object,an=ut.geometry,et=ut.material,Ee=ut.group;if(et.side===Ut&&gt.layers.test(V.layers)){let ei=et.side;et.side=Ot,et.needsUpdate=!0,$u(gt,H,V,an,et,Ee),et.side=ei,et.needsUpdate=!0,Fe=!0}}Fe===!0&&(T.updateMultisampleRenderTarget(ee),T.updateRenderTargetMipmap(ee))}_.setRenderTarget(ve),_.setClearColor(O,G),Ue!==void 0&&(V.viewport=Ue),_.toneMapping=Me}function ba(w,D,H){let V=D.isScene===!0?D.overrideMaterial:null;for(let N=0,ee=w.length;N<ee;N++){let ue=w[N],ve=ue.object,Me=ue.geometry,Ue=V===null?ue.material:V,Fe=ue.group;ve.layers.test(H.layers)&&$u(ve,D,H,Me,Ue,Fe)}}function $u(w,D,H,V,N,ee){w.onBeforeRender(_,D,H,V,N,ee),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(_,D,H,V,w,ee),N.transparent===!0&&N.side===Ut&&N.forceSinglePass===!1?(N.side=Ot,N.needsUpdate=!0,_.renderBufferDirect(H,D,V,N,w,ee),N.side=Sn,N.needsUpdate=!0,_.renderBufferDirect(H,D,V,N,w,ee),N.side=Ut):_.renderBufferDirect(H,D,V,N,w,ee),w.onAfterRender(_,D,H,V,N,ee)}function Sa(w,D,H){D.isScene!==!0&&(D=Mt);let V=Re.get(w),N=p.state.lights,ee=p.state.shadowsArray,ue=N.state.version,ve=we.getParameters(w,N.state,ee,D,H),Me=we.getProgramCacheKey(ve),Ue=V.programs;V.environment=w.isMeshStandardMaterial?D.environment:null,V.fog=D.fog,V.envMap=(w.isMeshStandardMaterial?z:b).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Ue===void 0&&(w.addEventListener("dispose",ke),Ue=new Map,V.programs=Ue);let Fe=Ue.get(Me);if(Fe!==void 0){if(V.currentProgram===Fe&&V.lightsStateVersion===ue)return Zu(w,ve),Fe}else ve.uniforms=we.getUniforms(w),w.onBeforeCompile(ve,_),Fe=we.acquireProgram(ve,Me),Ue.set(Me,Fe),V.uniforms=ve.uniforms;let be=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(be.clippingPlanes=Q.uniform),Zu(w,ve),V.needsLights=Lp(w),V.lightsStateVersion=ue,V.needsLights&&(be.ambientLightColor.value=N.state.ambient,be.lightProbe.value=N.state.probe,be.directionalLights.value=N.state.directional,be.directionalLightShadows.value=N.state.directionalShadow,be.spotLights.value=N.state.spot,be.spotLightShadows.value=N.state.spotShadow,be.rectAreaLights.value=N.state.rectArea,be.ltc_1.value=N.state.rectAreaLTC1,be.ltc_2.value=N.state.rectAreaLTC2,be.pointLights.value=N.state.point,be.pointLightShadows.value=N.state.pointShadow,be.hemisphereLights.value=N.state.hemi,be.directionalShadowMap.value=N.state.directionalShadowMap,be.directionalShadowMatrix.value=N.state.directionalShadowMatrix,be.spotShadowMap.value=N.state.spotShadowMap,be.spotLightMatrix.value=N.state.spotLightMatrix,be.spotLightMap.value=N.state.spotLightMap,be.pointShadowMap.value=N.state.pointShadowMap,be.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Fe,V.uniformsList=null,Fe}function Ku(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=qs.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function Zu(w,D){let H=Re.get(w);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.batchingColor=D.batchingColor,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.instancingMorph=D.instancingMorph,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function Ip(w,D,H,V,N){D.isScene!==!0&&(D=Mt),T.resetTextureUnits();let ee=D.fog,ue=V.isMeshStandardMaterial?D.environment:null,ve=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ht,Me=(V.isMeshStandardMaterial?z:b).get(V.envMap||ue),Ue=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Fe=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),be=!!H.morphAttributes.position,Je=!!H.morphAttributes.normal,ut=!!H.morphAttributes.color,gt=ki;V.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(gt=_.toneMapping);let an=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,et=an!==void 0?an.length:0,Ee=Re.get(V),ei=p.state.lights;if(te===!0&&(Se===!0||w!==y)){let vn=w===y&&V.id===S;Q.setState(V,w,vn)}let tt=!1;V.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==ei.state.version||Ee.outputColorSpace!==ve||N.isBatchedMesh&&Ee.batching===!1||!N.isBatchedMesh&&Ee.batching===!0||N.isBatchedMesh&&Ee.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ee.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ee.instancing===!1||!N.isInstancedMesh&&Ee.instancing===!0||N.isSkinnedMesh&&Ee.skinning===!1||!N.isSkinnedMesh&&Ee.skinning===!0||N.isInstancedMesh&&Ee.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ee.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ee.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ee.instancingMorph===!1&&N.morphTexture!==null||Ee.envMap!==Me||V.fog===!0&&Ee.fog!==ee||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==Q.numPlanes||Ee.numIntersection!==Q.numIntersection)||Ee.vertexAlphas!==Ue||Ee.vertexTangents!==Fe||Ee.morphTargets!==be||Ee.morphNormals!==Je||Ee.morphColors!==ut||Ee.toneMapping!==gt||Ee.morphTargetsCount!==et)&&(tt=!0):(tt=!0,Ee.__version=V.version);let In=Ee.currentProgram;tt===!0&&(In=Sa(V,D,N));let vs=!1,hn=!1,Rr=!1,xt=In.getUniforms(),Gn=Ee.uniforms;if(Ce.useProgram(In.program)&&(vs=!0,hn=!0,Rr=!0),V.id!==S&&(S=V.id,hn=!0),vs||y!==w){Ce.buffers.depth.getReversed()?(ae.copy(w.projectionMatrix),Dm(ae),Nm(ae),xt.setValue(U,"projectionMatrix",ae)):xt.setValue(U,"projectionMatrix",w.projectionMatrix),xt.setValue(U,"viewMatrix",w.matrixWorldInverse);let Ei=xt.map.cameraPosition;Ei!==void 0&&Ei.setValue(U,Oe.setFromMatrixPosition(w.matrixWorld)),$e.logarithmicDepthBuffer&&xt.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&xt.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),y!==w&&(y=w,hn=!0,Rr=!0)}if(N.isSkinnedMesh){xt.setOptional(U,N,"bindMatrix"),xt.setOptional(U,N,"bindMatrixInverse");let vn=N.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),xt.setValue(U,"boneTexture",vn.boneTexture,T))}N.isBatchedMesh&&(xt.setOptional(U,N,"batchingTexture"),xt.setValue(U,"batchingTexture",N._matricesTexture,T),xt.setOptional(U,N,"batchingIdTexture"),xt.setValue(U,"batchingIdTexture",N._indirectTexture,T),xt.setOptional(U,N,"batchingColorTexture"),N._colorsTexture!==null&&xt.setValue(U,"batchingColorTexture",N._colorsTexture,T));let Cr=H.morphAttributes;if((Cr.position!==void 0||Cr.normal!==void 0||Cr.color!==void 0)&&Ne.update(N,H,In),(hn||Ee.receiveShadow!==N.receiveShadow)&&(Ee.receiveShadow=N.receiveShadow,xt.setValue(U,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Gn.envMap.value=Me,Gn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&D.environment!==null&&(Gn.envMapIntensity.value=D.environmentIntensity),hn&&(xt.setValue(U,"toneMappingExposure",_.toneMappingExposure),Ee.needsLights&&Pp(Gn,Rr),ee&&V.fog===!0&&oe.refreshFogUniforms(Gn,ee),oe.refreshMaterialUniforms(Gn,V,W,J,p.state.transmissionRenderTarget[w.id]),qs.upload(U,Ku(Ee),Gn,T)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(qs.upload(U,Ku(Ee),Gn,T),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&xt.setValue(U,"center",N.center),xt.setValue(U,"modelViewMatrix",N.modelViewMatrix),xt.setValue(U,"normalMatrix",N.normalMatrix),xt.setValue(U,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let vn=V.uniformsGroups;for(let Ei=0,Ti=vn.length;Ei<Ti;Ei++){let ju=vn[Ei];L.update(ju,In),L.bind(ju,In)}}return In}function Pp(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function Lp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,D,H){Re.get(w.texture).__webglTexture=D,Re.get(w.depthTexture).__webglTexture=H;let V=Re.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,D){let H=Re.get(w);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,H=0){A=w,E=D,R=H;let V=!0,N=null,ee=!1,ue=!1;if(w){let Me=Re.get(w);if(Me.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(U.FRAMEBUFFER,null),V=!1;else if(Me.__webglFramebuffer===void 0)T.setupRenderTarget(w);else if(Me.__hasExternalTextures)T.rebindTextures(w,Re.get(w.texture).__webglTexture,Re.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let be=w.depthTexture;if(Me.__boundDepthTexture!==be){if(be!==null&&Re.has(be)&&(w.width!==be.image.width||w.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(w)}}let Ue=w.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(ue=!0);let Fe=Re.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Fe[D])?N=Fe[D][H]:N=Fe[D],ee=!0):w.samples>0&&T.useMultisampledRTT(w)===!1?N=Re.get(w).__webglMultisampledFramebuffer:Array.isArray(Fe)?N=Fe[H]:N=Fe,C.copy(w.viewport),F.copy(w.scissor),k=w.scissorTest}else C.copy(Te).multiplyScalar(W).floor(),F.copy(Le).multiplyScalar(W).floor(),k=Ge;if(Ce.bindFramebuffer(U.FRAMEBUFFER,N)&&V&&Ce.drawBuffers(w,N),Ce.viewport(C),Ce.scissor(F),Ce.setScissorTest(k),ee){let Me=Re.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,Me.__webglTexture,H)}else if(ue){let Me=Re.get(w.texture),Ue=D||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Me.__webglTexture,H||0,Ue)}S=-1},this.readRenderTargetPixels=function(w,D,H,V,N,ee,ue){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ue!==void 0&&(ve=ve[ue]),ve){Ce.bindFramebuffer(U.FRAMEBUFFER,ve);try{let Me=w.texture,Ue=Me.format,Fe=Me.type;if(!$e.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$e.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-V&&H>=0&&H<=w.height-N&&U.readPixels(D,H,V,N,ze.convert(Ue),ze.convert(Fe),ee)}finally{let Me=A!==null?Re.get(A).__webglFramebuffer:null;Ce.bindFramebuffer(U.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(w,D,H,V,N,ee,ue){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Re.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ue!==void 0&&(ve=ve[ue]),ve){let Me=w.texture,Ue=Me.format,Fe=Me.type;if(!$e.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$e.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=w.width-V&&H>=0&&H<=w.height-N){Ce.bindFramebuffer(U.FRAMEBUFFER,ve);let be=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,be),U.bufferData(U.PIXEL_PACK_BUFFER,ee.byteLength,U.STREAM_READ),U.readPixels(D,H,V,N,ze.convert(Ue),ze.convert(Fe),0);let Je=A!==null?Re.get(A).__webglFramebuffer:null;Ce.bindFramebuffer(U.FRAMEBUFFER,Je);let ut=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Lm(U,ut,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,be),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ee),U.deleteBuffer(be),U.deleteSync(ut),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,D=null,H=0){w.isTexture!==!0&&(Hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,w=arguments[1]);let V=Math.pow(2,-H),N=Math.floor(w.image.width*V),ee=Math.floor(w.image.height*V),ue=D!==null?D.x:0,ve=D!==null?D.y:0;T.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,H,0,0,ue,ve,N,ee),Ce.unbindTexture()},this.copyTextureToTexture=function(w,D,H=null,V=null,N=0){w.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],D=arguments[2],N=arguments[3]||0,H=null);let ee,ue,ve,Me,Ue,Fe,be,Je,ut,gt=w.isCompressedTexture?w.mipmaps[N]:w.image;H!==null?(ee=H.max.x-H.min.x,ue=H.max.y-H.min.y,ve=H.isBox3?H.max.z-H.min.z:1,Me=H.min.x,Ue=H.min.y,Fe=H.isBox3?H.min.z:0):(ee=gt.width,ue=gt.height,ve=gt.depth||1,Me=0,Ue=0,Fe=0),V!==null?(be=V.x,Je=V.y,ut=V.z):(be=0,Je=0,ut=0);let an=ze.convert(D.format),et=ze.convert(D.type),Ee;D.isData3DTexture?(T.setTexture3D(D,0),Ee=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(T.setTexture2DArray(D,0),Ee=U.TEXTURE_2D_ARRAY):(T.setTexture2D(D,0),Ee=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let ei=U.getParameter(U.UNPACK_ROW_LENGTH),tt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),In=U.getParameter(U.UNPACK_SKIP_PIXELS),vs=U.getParameter(U.UNPACK_SKIP_ROWS),hn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,gt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,gt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Me),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ue),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Fe);let Rr=w.isDataArrayTexture||w.isData3DTexture,xt=D.isDataArrayTexture||D.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Gn=Re.get(w),Cr=Re.get(D),vn=Re.get(Gn.__renderTarget),Ei=Re.get(Cr.__renderTarget);Ce.bindFramebuffer(U.READ_FRAMEBUFFER,vn.__webglFramebuffer),Ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let Ti=0;Ti<ve;Ti++)Rr&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Re.get(w).__webglTexture,N,Fe+Ti),w.isDepthTexture?(xt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Re.get(D).__webglTexture,N,ut+Ti),U.blitFramebuffer(Me,Ue,ee,ue,be,Je,ee,ue,U.DEPTH_BUFFER_BIT,U.NEAREST)):xt?U.copyTexSubImage3D(Ee,N,be,Je,ut+Ti,Me,Ue,ee,ue):U.copyTexSubImage2D(Ee,N,be,Je,ut+Ti,Me,Ue,ee,ue);Ce.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else xt?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Ee,N,be,Je,ut,ee,ue,ve,an,et,gt.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Ee,N,be,Je,ut,ee,ue,ve,an,gt.data):U.texSubImage3D(Ee,N,be,Je,ut,ee,ue,ve,an,et,gt):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,N,be,Je,ee,ue,an,et,gt.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,N,be,Je,gt.width,gt.height,an,gt.data):U.texSubImage2D(U.TEXTURE_2D,N,be,Je,ee,ue,an,et,gt);U.pixelStorei(U.UNPACK_ROW_LENGTH,ei),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,tt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,In),U.pixelStorei(U.UNPACK_SKIP_ROWS,vs),U.pixelStorei(U.UNPACK_SKIP_IMAGES,hn),N===0&&D.generateMipmaps&&U.generateMipmap(Ee),Ce.unbindTexture()},this.copyTextureToTexture3D=function(w,D,H=null,V=null,N=0){return w.isTexture!==!0&&(Hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,w=arguments[2],D=arguments[3],N=arguments[4]||0),Hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,D,H,V,N)},this.initRenderTarget=function(w){Re.get(w).__webglFramebuffer===void 0&&T.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),Ce.unbindTexture()},this.resetState=function(){E=0,R=0,A=null,Ce.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ve._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ve._getUnpackColorSpace()}};var go=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new pe(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ir=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},sr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fc,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Zt=new I,cs=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Un(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Un(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Un(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Un(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),i=rt(i,this.array),s=rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new at(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},rr=class extends on{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Us,Nr=new I,Os=new I,ks=new I,Fs=new ye,Ur=new ye,Vf=new Pe,Wa=new I,Or=new I,Xa=new I,Kd=new ye,Zl=new ye,Zd=new ye,Qr=class extends ft{constructor(e=new rr){if(super(),this.isSprite=!0,this.type="Sprite",Us===void 0){Us=new _t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sr(t,5);Us.setIndex([0,1,2,0,2,3]),Us.setAttribute("position",new cs(n,3,0,!1)),Us.setAttribute("uv",new cs(n,2,3,!1))}this.geometry=Us,this.material=e,this.center=new ye(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),Vf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-ks.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;qa(Wa.set(-.5,-.5,0),ks,a,Os,i,s),qa(Or.set(.5,-.5,0),ks,a,Os,i,s),qa(Xa.set(.5,.5,0),ks,a,Os,i,s),Kd.set(0,0),Zl.set(1,0),Zd.set(1,1);let o=e.ray.intersectTriangle(Wa,Or,Xa,!1,Nr);if(o===null&&(qa(Or.set(-.5,.5,0),ks,a,Os,i,s),Zl.set(0,1),o=e.ray.intersectTriangle(Wa,Xa,Or,!1,Nr),o===null))return;let l=e.ray.origin.distanceTo(Nr);l<e.near||l>e.far||t.push({distance:l,point:Nr.clone(),uv:Ni.getInterpolation(Nr,Wa,Or,Xa,Kd,Zl,Zd,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function qa(r,e,t,n,i,s){Fs.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Ur.x=s*Fs.x-i*Fs.y,Ur.y=i*Fs.x+s*Fs.y):Ur.copy(Fs),r.copy(e),r.x+=Ur.x,r.y+=Ur.y,r.applyMatrix4(Vf)}var jd=new I,Jd=new Qe,Qd=new Qe,Iy=new I,ef=new Pe,Ya=new I,jl=new fn,tf=new Pe,Jl=new ls,xo=class extends _e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=td,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ft),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ya),this.boundingBox.expandByPoint(Ya)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ya),this.boundingSphere.expandByPoint(Ya)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jl.copy(this.boundingSphere),jl.applyMatrix4(i),e.ray.intersectsSphere(jl)!==!1&&(tf.copy(i).invert(),Jl.copy(e.ray).applyMatrix4(tf),!(this.boundingBox!==null&&Jl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Jl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Qe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===td?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===nm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Jd.fromBufferAttribute(i.attributes.skinIndex,e),Qd.fromBufferAttribute(i.attributes.skinWeight,e),jd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Qd.getComponent(s);if(a!==0){let o=Jd.getComponent(s);ef.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Iy.copy(jd).applyMatrix4(ef),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ea=class extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},ta=class extends kt{constructor(e=null,t=1,n=1,i,s,a,o,l,c=Kt,h=Kt,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nf=new Pe,Py=new Pe,_o=class r{constructor(e=[],t=[]){this.uuid=Fn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Pe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Py;nf.multiplyMatrices(o,t[s]),nf.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ta(t,e,e,bn,Jt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new ea),this.bones.push(a),this.boneInverses.push(new Pe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},fi=class extends at{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Bs=new Pe,sf=new Pe,$a=[],rf=new Ft,Ly=new Pe,kr=new _e,Fr=new fn,pi=class extends _e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ly)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ft),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bs),rf.copy(e.boundingBox).applyMatrix4(Bs),this.boundingBox.union(rf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bs),Fr.copy(e.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),e.ray.intersectsSphere(Fr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Bs),sf.multiplyMatrices(n,Bs),kr.matrixWorld=sf,kr.raycast(e,$a);for(let a=0,o=$a.length;a<o;a++){let l=$a[a];l.instanceId=s,l.object=this,t.push(l)}$a.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ta(new Float32Array(i*this.count),i,this.count,Th,Jt));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var na=class extends on{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yo=new I,vo=new I,af=new Pe,Br=new ls,Ka=new fn,Ql=new I,of=new I,ar=class extends ft{constructor(e=new _t,t=new na){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)yo.fromBufferAttribute(t,i-1),vo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=yo.distanceTo(vo);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(i),Ka.radius+=s,e.ray.intersectsSphere(Ka)===!1)return;af.copy(i).invert(),Br.copy(e.ray).applyMatrix4(af);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),M=h.getX(x+1),v=Za(this,e,Br,l,p,M);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=Za(this,e,Br,l,x,m);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=Za(this,e,Br,l,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=Za(this,e,Br,l,g-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Za(r,e,t,n,i,s){let a=r.geometry.attributes.position;if(yo.fromBufferAttribute(a,i),vo.fromBufferAttribute(a,s),t.distanceSqToSegment(yo,vo,Ql,of)>n)return;Ql.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(Ql);if(!(l<e.near||l>e.far))return{distance:l,point:of.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}var lf=new I,cf=new I,Mo=class extends ar{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)lf.fromBufferAttribute(t,i),cf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+lf.distanceTo(cf);e.setAttribute("lineDistance",new ct(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},bo=class extends ar{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ia=class extends on{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hf=new Pe,th=new ls,ja=new fn,Ja=new I,or=class extends ft{constructor(e=new _t,t=new ia){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(i),ja.radius+=s,e.ray.intersectsSphere(ja)===!1)return;hf.copy(i).invert(),th.copy(e.ray).applyMatrix4(hf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);Ja.fromBufferAttribute(u,m),uf(Ja,m,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,x=f;g<x;g++)Ja.fromBufferAttribute(u,g),uf(Ja,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function uf(r,e,t,n,i,s,a){let o=th.distanceSqToPoint(r);if(o<t){let l=new I;th.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Bn=class extends kt{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hs=class r extends _t{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new I,h=new ye;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},sa=class r extends _t{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;M(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ct(u,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(f,2));function M(){let _=new I,P=new I,E=0,R=(t-e)/n;for(let A=0;A<=s;A++){let S=[],y=A/s,C=y*(t-e)+e;for(let F=0;F<=i;F++){let k=F/i,O=k*l+o,G=Math.sin(O),B=Math.cos(O);P.x=C*G,P.y=-y*n+m,P.z=C*B,u.push(P.x,P.y,P.z),_.set(G,R,B).normalize(),d.push(_.x,_.y,_.z),f.push(k,1-y),S.push(g++)}x.push(S)}for(let A=0;A<i;A++)for(let S=0;S<s;S++){let y=x[S][A],C=x[S+1][A],F=x[S+1][A+1],k=x[S][A+1];(e>0||S!==0)&&(h.push(y,C,k),E+=3),(t>0||S!==s-1)&&(h.push(C,F,k),E+=3)}c.addGroup(p,E,0),p+=E}function v(_){let P=g,E=new ye,R=new I,A=0,S=_===!0?e:t,y=_===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let C=g;for(let F=0;F<=i;F++){let O=F/i*l+o,G=Math.cos(O),B=Math.sin(O);R.x=S*B,R.y=m*y,R.z=S*G,u.push(R.x,R.y,R.z),d.push(0,y,0),E.x=G*.5+.5,E.y=B*.5*y+.5,f.push(E.x,E.y),g++}for(let F=0;F<i;F++){let k=P+F,O=C+F;_===!0?h.push(O,O+1,k):h.push(O+1,O,k),A+=3}c.addGroup(p,A,_===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var So=class r extends _t{constructor(e=.5,t=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/i,f=new I,g=new ye;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=s+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let M=p+m,v=M,_=M+n+1,P=M+n+2,E=M+1;o.push(v,_,E),o.push(_,P,E)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var us=class r extends _t{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],v=p/n,_=0;p===0&&a===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let P=0;P<=t;P++){let E=P/t;u.x=-e*Math.cos(i+E*s)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(i+E*s)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(E+_,1-v),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let v=h[p][M+1],_=h[p][M],P=h[p+1][M],E=h[p+1][M+1];(p!==0||a>0)&&f.push(v,_,E),(p!==n-1||l<Math.PI)&&f.push(_,P,E)}this.setIndex(f),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wo=class extends St{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},vt=class extends on{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lf,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pn=class extends vt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Qa(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Dy(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Ny(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function df(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function Gf(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var Bi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nh=class extends Bi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hs,endingEnd:Hs}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vs:s=e,o=2*t-n;break;case ro:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vs:a=e,l=2*n-t;break;case ro:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let P=0;P!==o;++P)s[P]=p*a[h+P]+M*a[c+P]+v*a[l+P]+_*a[u+P];return s}},Eo=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},ih=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},En=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qa(t,this.TimeBufferType),this.values=Qa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qa(e.times,Array),values:Qa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Js:t=this.InterpolantFactoryMethodDiscrete;break;case Qs:t=this.InterpolantFactoryMethodLinear;break;case Sl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Js;case this.InterpolantFactoryMethodLinear:return Qs;case this.InterpolantFactoryMethodSmooth:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Dy(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Sl,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Qs;var zi=class extends En{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Js;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends En{};To.prototype.ValueTypeName="color";var mi=class extends En{};mi.prototype.ValueTypeName="number";var sh=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)bt.slerpFlat(s,0,a,c-o,a,c,l);return s}},gi=class extends En{InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}};gi.prototype.ValueTypeName="quaternion";gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends En{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Js;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends En{};xi.prototype.ValueTypeName="vector";var lr=class{constructor(e="",t=-1,n=[],i=Ph){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Fn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Oy(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=n.length;s!==a;++s)t.push(En.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=Ny(l);l=df(l,1,h),c=df(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new mi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,x){if(f.length!==0){let m=[],p=[];Gf(f,m,p,g),m.length!==0&&x.push(new u(d,m,p))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let M=0;M!==d[g].morphTargets.length;++M){let v=d[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new mi(".morphTargetInfluence["+x+"]",m,p))}l=f.length*a}else{let f=".bones["+t[u].name+"]";n(xi,f+".position",d,"pos",i),n(gi,f+".quaternion",d,"rot",i),n(xi,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Uy(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mi;case"vector":case"vector2":case"vector3":case"vector4":return xi;case"color":return To;case"quaternion":return gi;case"bool":case"boolean":return zi;case"string":return Hi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Oy(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Uy(r.type);if(r.times===void 0){let t=[],n=[];Gf(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Ui={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},rh=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},ky=new rh,Yn=class{constructor(e){this.manager=e!==void 0?e:ky,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Yn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ai={},ah=class extends Error{constructor(e,t){super(e),this.response=t}},cr=class extends Yn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Ui.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(ai[e]!==void 0){ai[e].push({onLoad:t,onProgress:n,onError:i});return}ai[e]=[],ai[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ai[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){M();function M(){u.read().then(({done:v,value:_})=>{if(v)p.close();else{x+=_.byteLength;let P=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let E=0,R=h.length;E<R;E++){let A=h[E];A.onProgress&&A.onProgress(P)}p.enqueue(_),M()}},v=>{p.error(v)})}}});return new Response(m)}else throw new ah(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Ui.add(e,c);let h=ai[e];delete ai[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=ai[e];if(h===void 0)throw this.manager.itemError(e),c;delete ai[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var oh=class extends Yn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ui.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;let o=Zr("img");function l(){h(),Ui.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Ao=class extends Yn{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new ta,o=new cr(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(l){let c;try{c=s.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:On,a.wrapT=c.wrapT!==void 0?c.wrapT:On,a.magFilter=c.magFilter!==void 0?c.magFilter:Ct,a.minFilter=c.minFilter!==void 0?c.minFilter:Ct,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=kn),c.mipmapCount===1&&(a.minFilter=Ct),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,t&&t(a,c)},n,i),a}},hr=class extends Yn{constructor(e){super(e)}load(e,t,n,i){let s=new kt,a=new oh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},ur=class extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ro=class extends ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ec=new Pe,ff=new I,pf=new I,ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jr,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(ff),pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pf),t.updateMatrixWorld(),ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lh=class extends ra{constructor(){super(new Pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=er*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Co=class extends ur{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new lh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},mf=new Pe,zr=new I,tc=new I,ch=class extends ra{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ye(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),zr.setFromMatrixPosition(e.matrixWorld),n.position.copy(zr),tc.copy(n.position),tc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(tc),n.updateMatrixWorld(),i.makeTranslation(-zr.x,-zr.y,-zr.z),mf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mf)}},Vi=class extends ur{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ch}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},hh=class extends ra{constructor(){super(new Fi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dr=class extends ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new hh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Gi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Io=class extends Yn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ui.get(e);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ui.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ui.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Ui.add(e,l),s.manager.itemStart(e)}};var Po=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=gf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function gf(){return performance.now()}var uh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,a;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,a=i;s!==a;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){bt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let a=this._workIndex*s;bt.multiplyQuaternionsFlat(e,a,e,t,e,n),bt.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,s){let a=1-i;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},Nh="\\[\\]\\.:\\/",Fy=new RegExp("["+Nh+"]","g"),Uh="[^"+Nh+"]",By="[^"+Nh.replace("\\.","")+"]",zy=/((?:WC+[\/:])*)/.source.replace("WC",Uh),Hy=/(WCOD+)?/.source.replace("WCOD",By),Vy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uh),Gy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uh),Wy=new RegExp("^"+zy+Hy+Vy+Gy+"$"),Xy=["material","materials","bones","map"],dh=class{constructor(e,t,n){let i=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fy,"")}static parseTrackName(e){let t=Wy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Xy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=dh;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fh=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,a=s.length,o=new Array(a),l={endingStart:Hs,endingEnd:Hs};for(let c=0;c!==a;++c){let h=s[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=No,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,s=e._clip.duration,a=s/i,o=i/s;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case sm:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Ph:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,a=n===im;if(e===0)return s===-1?i:a&&(s&1)===1?t-i:i;if(n===Ih){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Vs,i.endingEnd=Vs):(e?i.endingStart=this.zeroSlopeAtStart?Vs:Hs:i.endingStart=ro,t?i.endingEnd=this.zeroSlopeAtEnd?Vs:Hs:i.endingEnd=ro)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}},qy=new Float32Array(1),fr=class extends di{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){let d=i[u],f=d.name,g=h[f];if(g!==void 0)++g.referenceCount,a[u]=g;else{if(g=a[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;g=new uh(lt.create(n,f,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),a[u]=g}o[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Eo(new Float32Array(2),new Float32Array(2),1,qy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,a=typeof e=="string"?lr.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Ph),l!==void 0){let u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new fh(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,s),h}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?lr.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let a in s){let o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var xf=new Pe,Lo=class{constructor(e,t,n=0,i=1/0){this.ray=new ls(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xf),this}intersectObject(e,t=!0,n=[]){return ph(e,this,n,t),n.sort(_f),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)ph(e[i],this,n,t);return n.sort(_f),n}};function _f(r,e){return r.distance-e.distance}function ph(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)ph(s[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mh);var Bo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var mn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Yy=new Fi(-1,1,1,-1,0,1),Oh=class extends _t{constructor(){super(),this.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ct([0,2,0,0,2,0],2))}},$y=new Oh,Xi=class{constructor(e){this._mesh=new _e($y,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Yy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var mr=class extends mn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof St?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Wi.clone(e.uniforms),this.material=new St({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Xi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ha=class extends mn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},zo=class extends mn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ho=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ye);this._width=n.width,this._height=n.height,t=new Gt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new mr(Bo),this.copyPass.material.blending=Xn,this.clock=new Po}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ha!==void 0&&(a instanceof ha?n=!0:a instanceof zo&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ye);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Vo=class extends mn{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pe}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var Wf={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var gr=class r extends mn{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ye(e.x,e.y):new ye(256,256),this.clearColor=new pe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Gt(s,a,{type:zt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Gt(s,a,{type:zt});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Gt(s,a,{type:zt});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}let o=Wf;this.highPassUniforms=Wi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new St({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ye(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Bo;this.copyUniforms=Wi.clone(h.uniforms),this.blendMaterial=new St({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Qt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new pe,this.oldClearAlpha=1,this.basic=new it,this.fsQuad=new Xi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new ye(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new St({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ye(.5,.5)},direction:{value:new ye(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new St({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};gr.BlurDirectionX=new ye(1,0);gr.BlurDirectionY=new ye(0,1);var Xf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Go=class extends mn{constructor(){super();let e=Xf;this.uniforms=Wi.clone(e.uniforms),this.material=new wo({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Xi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ve.getTransfer(this._outputColorSpace)===nt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_h?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===yh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===aa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var kh=Math.PI*2,$n=(r,e,t)=>r<e?e:r>t?t:r;function _i(r,e){let t=(e-r)%kh;return t>Math.PI&&(t-=kh),t<-Math.PI&&(t+=kh),t}var xr=(r,e,t,n)=>r+(e-r)*(1-Math.exp(-t*n)),zn=(r,e,t,n)=>r+_i(r,e)*(1-Math.exp(-t*n));function fs(r){let e=r>>>0;return function(){e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ua=(()=>{try{return window.matchMedia&&matchMedia("(pointer:coarse)").matches||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)}catch{return!1}})();function Kn(){let r=new Date,e=String(r.getMonth()+1).padStart(2,"0"),t=String(r.getDate()).padStart(2,"0");return`${r.getFullYear()}-${e}-${t}`}function Yf(r,e){if(!r||!e)return 99;let t=r.split("-").map(Number),n=e.split("-").map(Number),i=new Date(t[0],t[1]-1,t[2]),s=new Date(n[0],n[1]-1,n[2]);return Math.round((s-i)/864e5)}function qi(r){return r=Math.floor(r),Math.floor(r/60)+":"+String(r%60).padStart(2,"0")}function gn(r){return Math.floor(r).toLocaleString("en-US")}var qf="talon_exfil_save_v1",Fh=()=>({coins:250,xp:0,weapons:{m4:0},weapon:"m4",skins:["talon"],skin:"talon",tracers:["standard"],tracer:"standard",stars:{},best:{wave:0,score:0},daily:{last:"",streak:0},dailyOp:{day:"",done:!1},challenges:{day:"",list:[]},stats:{kills:0,missions:0,extracts:0,grenadeKills:0,deaths:0},settings:{quality:"auto",sfx:.8,music:.4,shake:!0,aimAssist:!0},lastTheater:0,seenIntro:!1}),Bh={data:Fh(),load(){let r=null;try{r=JSON.parse(localStorage.getItem(qf)||"null")}catch{r=null}let e=Fh();if(r&&typeof r=="object"){for(let t in e)if(r[t]===void 0||r[t]===null)r[t]=e[t];else if(e[t]&&typeof e[t]=="object"&&!Array.isArray(e[t]))for(let n in e[t])r[t][n]===void 0&&(r[t][n]=e[t][n]);this.data=r}else this.data=e;return this.data},save(){try{localStorage.setItem(qf,JSON.stringify(this.data))}catch{}},reset(){this.data=Fh(),this.save()}};var Wo=class{constructor(){this.ctx=null,this.sfxVol=.8,this.musicVol=.45,this.last={},this.musicTimer=null,this.step=0,this.nextT=0,this.intensity=0,this.muted=!1}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{let a=window.AudioContext||window.webkitAudioContext;if(!a)return;this.ctx=new a}catch{this.ctx=null;return}let e=this.ctx;this.master=e.createGain(),this.master.gain.value=1;let t=e.createDynamicsCompressor();t.threshold.value=-12,t.ratio.value=5,t.attack.value=.003,t.release.value=.2,this.master.connect(t),t.connect(e.destination),this.sfx=e.createGain(),this.sfx.gain.value=this.sfxVol,this.sfx.connect(this.master),this.mus=e.createGain(),this.mus.gain.value=this.musicVol*.32,this.mus.connect(this.master);let n=Math.floor(e.sampleRate*1.6),i=e.createBuffer(1,n,e.sampleRate),s=i.getChannelData(0);for(let a=0;a<n;a++)s[a]=Math.random()*2-1;this.noiseBuf=i,this.samples={};for(let a of["shot","reload","pump"])fetch("sfx/"+a+".mp3").then(o=>o.arrayBuffer()).then(o=>e.decodeAudioData(o)).then(o=>{this.samples[a]=o}).catch(()=>{})}sample(e,t,n,i,s,a){let o=this.samples[e];if(!o)return!1;let l=this.ctx,c=l.createBufferSource();c.buffer=o,c.playbackRate.value=i;let h=l.createGain();h.gain.value=n;let u=c;if(a){let d=l.createBiquadFilter();d.type="lowpass",d.frequency.value=a,c.connect(d),u=d}return u.connect(h),h.connect(s),c.start(t),!0}heli(e,t=1){if(!this.ctx)return;let n=this.ctx;if(e&&!this.heliN){let i=n.createBufferSource();i.buffer=this.noiseBuf,i.loop=!0;let s=n.createBiquadFilter();s.type="lowpass",s.frequency.value=420,s.Q.value=2;let a=n.createGain();a.gain.value=0;let o=n.createOscillator();o.frequency.value=17;let l=n.createGain();l.gain.value=.25,o.connect(l),l.connect(a.gain),i.connect(s),s.connect(a),a.connect(this.sfx),i.start(),o.start(),this.heliN={s:i,g:a,lfo:o}}if(this.heliN)if(e)this.heliN.g.gain.setTargetAtTime(.35*t,n.currentTime,.2);else{let i=this.heliN;this.heliN=null,i.g.gain.setTargetAtTime(0,n.currentTime,.3),setTimeout(()=>{try{i.s.stop(),i.lfo.stop()}catch{}},1500)}}setVolumes(e,t){this.sfxVol=e,this.musicVol=t,this.ctx&&(this.sfx.gain.value=e,this.mus.gain.value=t*.32)}setMuted(e){this.muted=e,this.ctx&&(this.master.gain.value=e?0:1)}env(e,t,n,i,s){i=Math.max(i,2e-4),e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(i,t+n),e.gain.exponentialRampToValueAtTime(1e-4,t+n+s)}noise(e,t,n,i,s,a,o,l){let c=this.ctx,h=c.createBufferSource();h.buffer=this.noiseBuf;let u=c.createBiquadFilter();u.type=n,u.frequency.setValueAtTime(i,e),u.frequency.exponentialRampToValueAtTime(Math.max(s,20),e+t),u.Q.value=a;let d=c.createGain();this.env(d,e,.004,o,t),h.connect(u),u.connect(d),d.connect(l),h.start(e,Math.random()*.4),h.stop(e+t+.05)}tone(e,t,n,i,s,a,o,l=.004){let c=this.ctx,h=c.createOscillator();h.type=n,h.frequency.setValueAtTime(i,e),s!==i&&h.frequency.exponentialRampToValueAtTime(Math.max(s,20),e+l+t);let u=c.createGain();this.env(u,e,l,a,t),h.connect(u),u.connect(o),h.start(e),h.stop(e+l+t+.05)}play(e,t=1,n=1){if(!this.ctx||this.sfxVol<=0||this.ctx.state!=="running")return;let i=this.ctx.currentTime,s={rifle:.045,smg:.035,lmg:.045,pistol:.04,carbine:.04,eshot:.05,shoot:.05,hit:.035,pickup:.03,boom:.06,coin:.04,zap:.08,missile:.07,flame:.12,tree:.08,metal:.08,laser:.06}[e]||.02;if(this.last[e]&&i-this.last[e]<s)return;this.last[e]=i;let a=this.sfx,o=i+.004,l=t,c=n;switch(e){case"rifle":this.sample("shot",o,.55*l,.95+Math.random()*.1,a)||this.noise(o,.16,"lowpass",3200,300,.8,.5*l,a),this.tone(o,.09,"sine",140,50,.4*l,a);break;case"smg":this.sample("shot",o,.4*l,1.25+Math.random()*.1,a,5200)||this.noise(o,.1,"bandpass",2600,700,1.2,.4*l,a);break;case"heavyshot":this.sample("shot",o,.7*l,.78+Math.random()*.05,a)||this.noise(o,.25,"lowpass",2400,200,.8,.6*l,a),this.tone(o,.16,"sine",110,38,.6*l,a);break;case"shotgun":this.sample("shot",o,.75*l,.7,a),this.noise(o,.3,"lowpass",2e3,160,.7,.7*l,a),this.tone(o,.2,"sine",120,36,.7*l,a),setTimeout(()=>this.sample("pump",this.ctx.currentTime,.5*l,1.1,a),260);break;case"pistol":this.sample("shot",o,.45*l,1.12+Math.random()*.08,a,6e3)||this.noise(o,.09,"bandpass",3e3,800,1.1,.4*l,a),this.tone(o,.06,"sine",180,70,.25*l,a);break;case"lmg":this.sample("shot",o,.62*l,.86+Math.random()*.08,a)||this.noise(o,.2,"lowpass",2600,220,.8,.55*l,a),this.tone(o,.12,"sine",120,42,.5*l,a);break;case"carbine":this.sample("shot",o,.52*l,1.04+Math.random()*.06,a)||this.noise(o,.14,"lowpass",3400,300,.9,.5*l,a),this.tone(o,.08,"sine",150,55,.35*l,a);break;case"autoshotgun":this.sample("shot",o,.8*l,.78,a),this.noise(o,.26,"lowpass",2300,180,.7,.65*l,a),this.tone(o,.18,"sine",110,34,.65*l,a);break;case"fifty":this.sample("shot",o,1*l,.52,a),this.noise(o,.8,"lowpass",2200,80,.5,.7*l,a),this.tone(o,.45,"sine",70,22,1*l,a),setTimeout(()=>this.sample("pump",this.ctx.currentTime,.4*l,.8,a),650);break;case"dmr":this.sample("shot",o,.85*l,.68,a),this.noise(o,.5,"lowpass",3e3,120,.6,.45*l,a),this.tone(o,.3,"sine",90,30,.8*l,a);break;case"rpg":this.noise(o,.6,"bandpass",500,2400,1,.6*l,a),this.tone(o,.25,"sine",80,40,.6*l,a);break;case"eshot":this.sample("shot",o,.22*l,.85+Math.random()*.15,a,2400)||this.noise(o,.12,"lowpass",1800,300,.8,.25*l,a);break;case"reload":this.sample("reload",o,.55*l,1.15,a)||(this.tone(o,.04,"square",400,300,.1*l,a),this.tone(o+.4,.05,"square",700,500,.1*l,a));break;case"empty":this.tone(o,.03,"square",1200,900,.08*l,a);break;case"throw":this.noise(o,.18,"bandpass",900,2200,1.4,.18*l,a);break;case"beep":this.tone(o,.06,"sine",1500,1500,.14*l,a);break;case"radio":this.noise(o,.12,"bandpass",2400,1800,3,.18*l,a),this.tone(o+.1,.08,"square",900,900,.06*l,a),this.tone(o+.2,.08,"square",1200,1200,.06*l,a);break;case"capture":[523,784,1047].forEach((h,u)=>this.tone(o+u*.09,.3,"triangle",h,h,.22*l,a));break;case"shoot":this.noise(o,.22,"lowpass",2600,260,.8,.55*l,a),this.tone(o,.2,"sine",160*c,42*c,.75*l,a),this.tone(o,.06,"square",420*c,120*c,.12*l,a);break;case"smallshot":this.noise(o,.08,"bandpass",3200,900,1.5,.25*l,a),this.tone(o,.06,"square",900*c,300*c,.06*l,a);break;case"boom":this.noise(o,.85,"lowpass",1800,70,.6,.95*l,a),this.tone(o,.6,"sine",95*c,28,.9*l,a);break;case"bigboom":this.noise(o,1.6,"lowpass",2400,50,.5,1*l,a),this.tone(o,1.1,"sine",72,22,1*l,a),this.noise(o+.05,.4,"highpass",3e3,800,.7,.3*l,a);break;case"hit":this.noise(o,.06,"bandpass",3200,1400,2,.28*l,a),this.tone(o,.05,"square",760*c,330*c,.07*l,a);break;case"metal":this.tone(o,.2,"square",190,80,.25*l,a),this.noise(o,.18,"bandpass",1800,600,3,.4*l,a);break;case"pickup":this.tone(o,.07,"sine",880*c,1400*c,.16*l,a);break;case"coin":this.tone(o,.05,"square",1320,1320,.08*l,a),this.tone(o+.06,.09,"square",1760,1760,.08*l,a);break;case"levelup":[523,659,784,1047,1319].forEach((h,u)=>this.tone(o+u*.065,.22,"triangle",h,h,.24*l,a));break;case"pick":[784,1175].forEach((h,u)=>this.tone(o+u*.07,.25,"triangle",h,h*1.01,.22*l,a)),this.noise(o,.5,"highpass",4e3,9e3,.5,.08*l,a);break;case"zap":this.noise(o,.2,"bandpass",4200,1300,4,.35*l,a),this.tone(o,.14,"sawtooth",1400,260,.08*l,a);break;case"laser":this.tone(o,.12,"sawtooth",1600*c,500*c,.06*l,a);break;case"missile":this.noise(o,.4,"bandpass",600,2600,1.3,.28*l,a);break;case"click":this.tone(o,.04,"sine",620,940,.15*l,a);break;case"hurt":this.tone(o,.16,"square",220,90,.18*l,a),this.noise(o,.12,"lowpass",1200,300,1,.3*l,a);break;case"tree":this.noise(o,.35,"lowpass",1100,200,.8,.28*l,a),this.tone(o,.25,"triangle",140,60,.18*l,a);break;case"alarm":for(let h=0;h<4;h++)this.tone(o+h*.42,.18,"square",440,440,.12*l,a),this.tone(o+h*.42+.2,.18,"square",330,330,.12*l,a);break;case"wave":[392,523,659].forEach((h,u)=>this.tone(o+u*.1,.4,"triangle",h,h,.2*l,a));break;case"power":[440,554,659,880,1109].forEach((h,u)=>this.tone(o+u*.05,.2,"sine",h,h,.2*l,a));break;case"jet":this.noise(o,2.2,"bandpass",260,1900,.9,.42*l,a);break;case"combo":this.tone(o,.12,"triangle",660*c,990*c,.14*l,a);break;case"buy":[660,880,1320].forEach((h,u)=>this.tone(o+u*.06,.12,"square",h,h,.08*l,a));break;case"deny":this.tone(o,.18,"square",180,140,.12*l,a);break;case"flame":this.noise(o,.16,"bandpass",500,900,.8,.22*l,a);break;case"mine":this.tone(o,.04,"sine",1800,1800,.07*l,a);break;default:break}}startMusic(e=0){this.intensity=e,!(!this.ctx||this.musicTimer)&&(this.nextT=this.ctx.currentTime+.1,this.step=0,this.musicTimer=setInterval(()=>this.sched(),25))}stopMusic(){this.musicTimer&&(clearInterval(this.musicTimer),this.musicTimer=null)}sched(){let e=this.ctx;if(!e||e.state!=="running")return;let t=60/124/4;for(;this.nextT<e.currentTime+.12;)this.note(this.step,this.nextT),this.nextT+=t,this.step=(this.step+1)%64}note(e,t){if(this.musicVol<=0)return;let n=this.mus,i=this.intensity,s=e%16,a=Math.floor(e/16),l=[55,43.65,65.41,49][a];if((i>0||a%2===1)&&(s===0||s===8||i>1&&s===10)&&this.tone(t,.22,"sine",150,42,.9,n),i>0&&(s===4||s===12)&&(this.noise(t,.16,"bandpass",1900,1200,.8,.45,n),this.tone(t,.08,"triangle",220,140,.2,n)),s%2===0&&this.noise(t,.035,"highpass",7500,7e3,.7,i>0?.13:.07,n),i>1&&s%2===1&&this.noise(t,.025,"highpass",9e3,9e3,.7,.06,n),[0,3,6,8,11,14].includes(s)){let c=s===14?l*1.5:s===11?l*2:l,h=this.ctx.createOscillator();h.type="sawtooth",h.frequency.value=c;let u=this.ctx.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(i>0?1100:700,t),u.frequency.exponentialRampToValueAtTime(180,t+.18),u.Q.value=6;let d=this.ctx.createGain();this.env(d,t,.005,.32,.18),h.connect(u),u.connect(d),d.connect(n),h.start(t),h.stop(t+.25)}i>0&&s===0&&a%2===0&&[l*4,l*4.76,l*6,l*5.34].forEach((h,u)=>this.tone(t+u*.24,.2,"square",h,h,.045,n))}};function Xo(r){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");if(r==="soft"){let i=t.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.25,"rgba(255,255,255,0.75)"),i.addColorStop(.6,"rgba(255,255,255,0.18)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,128,128)}else if(r==="smoke"){for(let s=0;s<26;s++){let a=64+(Math.random()-.5)*50,o=64+(Math.random()-.5)*50,l=18+Math.random()*26,c=t.createRadialGradient(a,o,0,a,o,l);c.addColorStop(0,"rgba(255,255,255,0.32)"),c.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=c,t.fillRect(0,0,128,128)}let i=t.createRadialGradient(64,64,30,64,64,64);i.addColorStop(0,"rgba(0,0,0,0)"),i.addColorStop(1,"rgba(0,0,0,1)"),t.globalCompositeOperation="destination-out",t.fillStyle=i,t.fillRect(0,0,128,128)}else if(r==="scorch"){let i=t.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,"rgba(10,8,6,0.85)"),i.addColorStop(.55,"rgba(20,16,12,0.55)"),i.addColorStop(1,"rgba(20,16,12,0)"),t.fillStyle=i,t.fillRect(0,0,128,128);for(let s=0;s<14;s++){t.strokeStyle="rgba(0,0,0,0.35)",t.lineWidth=2+Math.random()*3,t.beginPath(),t.moveTo(64,64);let a=Math.random()*6.28,o=40+Math.random()*22;t.lineTo(64+Math.cos(a)*o,64+Math.sin(a)*o),t.stroke()}}else if(r==="ring"){let i=t.createRadialGradient(64,64,40,64,64,64);i.addColorStop(0,"rgba(255,255,255,0)"),i.addColorStop(.75,"rgba(255,255,255,0.9)"),i.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=i,t.fillRect(0,0,128,128)}let n=new Bn(e);return n.colorSpace=dt,n}var Ky=`attribute float size; attribute vec4 col; attribute float rot; varying vec4 vC; varying float vR; uniform float scale;
void main(){ vC = col; vR = rot; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * scale / -mv.z; gl_Position = projectionMatrix * mv; }`,Zy=`uniform sampler2D map; varying vec4 vC; varying float vR;
void main(){ vec2 p = gl_PointCoord - 0.5; float c = cos(vR), s = sin(vR); p = vec2(c*p.x - s*p.y, s*p.x + c*p.y) + 0.5; vec4 t = texture2D(map, p); gl_FragColor = vec4(vC.rgb * t.rgb, vC.a * t.a); if (gl_FragColor.a < 0.004) discard; }`,qo=class{constructor(e,t,n,i){this.n=t,this.i=0,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t),this.rot=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.max=new Float32Array(t),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.c0=new Float32Array(t*4),this.grav=new Float32Array(t),this.drag=new Float32Array(t),this.vr=new Float32Array(t),this.alive=0;let s=new _t;s.setAttribute("position",new at(this.pos,3).setUsage(ds)),s.setAttribute("col",new at(this.col,4).setUsage(ds)),s.setAttribute("size",new at(this.size,1).setUsage(ds)),s.setAttribute("rot",new at(this.rot,1).setUsage(ds)),this.mat=new St({uniforms:{map:{value:n},scale:{value:600}},vertexShader:Ky,fragmentShader:Zy,transparent:!0,depthWrite:!1,blending:i?Qt:Oi}),this.pts=new or(s,this.mat),this.pts.frustumCulled=!1,this.pts.renderOrder=i?3:2,e.add(this.pts),this.g=s}spawn(e,t,n,i,s,a,o,l,c,h,u,d,f,g=0,x=0){let m=this.i;this.i=(this.i+1)%this.n,this.pos[m*3]=e,this.pos[m*3+1]=t,this.pos[m*3+2]=n,this.vel[m*3]=i,this.vel[m*3+1]=s,this.vel[m*3+2]=a,this.life[m]=o,this.max[m]=o,this.s0[m]=l,this.s1[m]=c,this.c0[m*4]=h,this.c0[m*4+1]=u,this.c0[m*4+2]=d,this.c0[m*4+3]=f,this.grav[m]=g,this.drag[m]=x,this.rot[m]=Math.random()*6.28,this.vr[m]=(Math.random()-.5)*1.5}update(e){let t=this.pos,n=this.vel,i=this.col;for(let s=0;s<this.n;s++){if(this.life[s]<=0){i[s*4+3]!==0&&(i[s*4+3]=0,this.size[s]=0);continue}this.life[s]-=e;let a=1-Math.max(this.life[s],0)/this.max[s],o=Math.exp(-this.drag[s]*e);n[s*3]*=o,n[s*3+1]=n[s*3+1]*o-this.grav[s]*e,n[s*3+2]*=o,t[s*3]+=n[s*3]*e,t[s*3+1]+=n[s*3+1]*e,t[s*3+2]+=n[s*3+2]*e,t[s*3+1]<.03&&this.grav[s]>0&&(t[s*3+1]=.03,n[s*3+1]*=-.3,n[s*3]*=.6,n[s*3+2]*=.6),this.size[s]=this.s0[s]+(this.s1[s]-this.s0[s])*a,this.rot[s]+=this.vr[s]*e;let l=a<.1?a/.1:1-(a-.1)/.9;i[s*4]=this.c0[s*4],i[s*4+1]=this.c0[s*4+1],i[s*4+2]=this.c0[s*4+2],i[s*4+3]=this.c0[s*4+3]*Math.max(l,0)}for(let s of["position","col","size","rot"])this.g.attributes[s].needsUpdate=!0}},Yo=class{constructor(e,t){this.scene=e,this.camera=t,this.shakeOn=!0,this.trauma=0,this.quality="high",this.add=new qo(e,1400,Xo("soft"),!0),this.smk=new qo(e,700,Xo("smoke"),!1);let n=new en(1,1,1);n.translate(0,0,-.5),this.trMat=new it({color:16777215,blending:Qt,transparent:!0,depthWrite:!1,toneMapped:!1}),this.tr=new pi(n,this.trMat,160),this.tr.instanceMatrix.setUsage(ds),this.tr.frustumCulled=!1,this.tr.renderOrder=4,this.tr.instanceColor=new fi(new Float32Array(160*3),3),e.add(this.tr),this.trList=[],this.trI=0,this.ringTex=Xo("ring"),this.rings=[];let i=Xo("scorch");this.scorch=[];for(let a=0;a<24;a++){let o=new _e(new Bt(1,1),new it({map:i,transparent:!0,depthWrite:!1,opacity:0}));o.rotation.x=-Math.PI/2,o.position.y=.03,o.visible=!1,o.renderOrder=1,e.add(o),this.scorch.push({m:o,t:0})}this.scI=0;for(let a=0;a<10;a++){let o=new _e(new Bt(1,1),new it({map:this.ringTex,transparent:!0,depthWrite:!1,blending:Qt,toneMapped:!1}));o.rotation.x=-Math.PI/2,o.visible=!1,e.add(o),this.rings.push({m:o,t:0,d:1,s:1})}this.lights=[];for(let a=0;a<3;a++){let o=new Vi(16755285,0,14,2);o.castShadow=!1,e.add(o),this.lights.push({l:o,t:0,i0:0})}this.lI=0;let s=new en(.22,.14,.18);this.deb=new pi(s,new vt({color:3814448,roughness:.9}),120),this.deb.instanceMatrix.setUsage(ds),this.deb.frustumCulled=!1,this.deb.castShadow=!0,e.add(this.deb),this.debL=[];for(let a=0;a<120;a++)this.debL.push({t:0,x:0,y:-50,z:0,vx:0,vy:0,vz:0,r:0,s:1});this.debI=0,this._m=new Pe,this._q=new bt,this._s=new I,this._p=new I,this._e=new wn,this.emitters=[]}setViewport(e,t){let n=e/(2*Math.tan(t*Math.PI/360));this.add.mat.uniforms.scale.value=n,this.smk.mat.uniforms.scale.value=n}shake(e){this.shakeOn&&(this.trauma=Math.min(1,this.trauma+e))}flash(e,t,n,i,s,a=.12){let o=this.lights[this.lI];this.lI=(this.lI+1)%this.lights.length,o.l.position.set(e,t,n),o.l.color.setHex(i),o.l.intensity=s,o.i0=s,o.t=a,o.d=a}muzzle(e,t,n,i,s,a,o=1){let[l,c,h]=a;this.add.spawn(e,t,n,i*2,0,s*2,.06,1.1*o,.5*o,l*2.2,c*2,h*1.6,1),this.add.spawn(e+i*.25,t,n+s*.25,i*6,0,s*6,.05,.7*o,.2,l*2,c*1.8,h*1.2,.9),Math.random()<.5&&this.smk.spawn(e,t,n,i*1.5+(Math.random()-.5),.6,s*1.5,.6,.5,1.4,.8,.8,.8,.25)}tracer(e,t,n,i,s,a,o,l=.07,c=.06,h=0){let u=this.trList[this.trI]||{};this.trList[this.trI]=u,u.idx=this.trI,this.trI=(this.trI+1)%160,Object.assign(u,{x:e,y:t,z:n,dx:i,dz:s,len:a,col:o,w:l,t:c,d:c,speed:h})}impact(e,t,n,i,s,a="dust"){let o=this.quality==="low"?3:6;for(let l=0;l<o;l++)this.add.spawn(e,t,n,i*4+(Math.random()-.5)*6,Math.random()*5,s*4+(Math.random()-.5)*6,.18+Math.random()*.12,.18,.05,3,2.2,1.1,1,14,2);if(a==="dust"&&this.smk.spawn(e,t,n,i*1.2,.8,s*1.2,.7,.4,1.5,.75,.7,.62,.45),a==="flesh")for(let l=0;l<3;l++)this.smk.spawn(e,t,n,(Math.random()-.5)*2,Math.random()*1.5,(Math.random()-.5)*2,.4,.3,.8,.45,.08,.06,.5);a==="metal"&&this.add.spawn(e,t,n,0,0,0,.07,.9,.3,2.5,2.2,1.6,1)}ring(e,t,n,i=.5,s=16760944){let a=this.rings.find(o=>o.t<=0)||this.rings[0];a.m.visible=!0,a.m.position.set(e,.08,t),a.t=i,a.d=i,a.s=n,a.m.material.color.setHex(s)}decal(e,t,n){let i=this.scorch[this.scI];this.scI=(this.scI+1)%this.scorch.length,i.m.visible=!0,i.m.position.set(e,.025+this.scI*8e-4,t),i.m.scale.set(n,n,1),i.m.rotation.z=Math.random()*6.28,i.t=18,i.m.material.opacity=.9}explosion(e,t,n=1,i=.6){let s=this.quality==="low"?.5:1;this.flash(e,i+1.5,t,16751168,60*n,.35),this.add.spawn(e,i+.5,t,0,0,0,.16,6*n,9*n,3,2.5,1.8,1);for(let a=0;a<22*s;a++){let o=Math.random()*6.28,l=(2+Math.random()*7)*n;this.add.spawn(e,i+Math.random()*n,t,Math.cos(o)*l,1+Math.random()*5*n,Math.sin(o)*l,.35+Math.random()*.35,2.2*n,.6*n,2.6,1.1+Math.random()*.6,.3,1,-1.5,3)}for(let a=0;a<26*s;a++){let o=Math.random()*6.28,l=Math.random()*14*n;this.add.spawn(e,i,t,Math.cos(o)*l,3+Math.random()*10,Math.sin(o)*l,.5+Math.random()*.6,.22,.08,3,2,.9,1,18,1.2)}for(let a=0;a<14*s;a++){let o=Math.random()*6.28,l=(.8+Math.random()*3)*n,c=.22+Math.random()*.18;this.smk.spawn(e+Math.cos(o)*n,i+.5,t+Math.sin(o)*n,Math.cos(o)*l,1.5+Math.random()*2.5,Math.sin(o)*l,1.6+Math.random()*1.4,2.5*n,7*n,c,c*.95,c*.9,.75,-.3,1.2)}for(let a=0;a<8*s;a++){let o=this.debL[this.debI];this.debI=(this.debI+1)%this.debL.length;let l=Math.random()*6.28,c=3+Math.random()*6;Object.assign(o,{t:2.5,x:e,y:i+.5,z:t,vx:Math.cos(l)*c,vy:6+Math.random()*7,vz:Math.sin(l)*c,r:Math.random()*6,s:.6+Math.random()*1.4})}this.ring(e,t,9*n,.45),this.decal(e,t,4.5*n),this.shake(.45*Math.min(n,1.6))}emitter(e,t,n,i,s=10){let a={x:e,y:t,z:n,kind:i,rate:s,acc:0,on:!0};return this.emitters.push(a),a}clearEmitters(){this.emitters.length=0}update(e,t){this.add.update(e),this.smk.update(e);for(let l of this.emitters)if(l.on)for(l.acc+=e*l.rate;l.acc>1;)l.acc-=1,l.kind==="green"?this.smk.spawn(l.x+(Math.random()-.5)*.4,l.y,l.z+(Math.random()-.5)*.4,(Math.random()-.5)*.8+.6,2.2+Math.random(),(Math.random()-.5)*.8,3.2,.8,4.5,.35,.95,.45,.6,-.2,.4):l.kind==="fire"?(this.add.spawn(l.x+(Math.random()-.5),l.y,l.z+(Math.random()-.5),0,2+Math.random()*2,0,.5,1.6,.4,2.4,1,.25,.9),Math.random()<.5&&this.smk.spawn(l.x,l.y+1,l.z,.4,2,0,2.6,1.2,5,.18,.17,.16,.55,-.2,.3)):l.kind==="spark"&&this.add.spawn(l.x,l.y,l.z,(Math.random()-.5)*4,3+Math.random()*3,(Math.random()-.5)*4,.5,.15,.05,3,2.4,1.2,1,12,1);let n=this._m,i=this._q,s=this._s,a=this._p,o=0;for(let l of this.trList){if(!l||l.t<=0){l&&(s.set(0,0,0),n.makeScale(0,0,0),this.tr.setMatrixAt(l.idx,n));continue}l.t-=e,l.speed&&(l.x+=l.dx*l.speed*e,l.z+=l.dz*l.speed*e);let c=Math.max(l.t/l.d,0);a.set(l.x,l.y,l.z),i.setFromEuler(this._e.set(0,Math.atan2(-l.dx,-l.dz),0)),s.set(l.w*(.6+.4*c),l.w*.6,l.len),n.compose(a,i,s),this.tr.setMatrixAt(l.idx,n),this.tr.instanceColor.setXYZ(l.idx,l.col[0]*3*c,l.col[1]*3*c,l.col[2]*3*c),o++}this.tr.instanceMatrix.needsUpdate=!0,this.tr.instanceColor.needsUpdate=!0;for(let l of this.rings){if(l.t<=0){l.m.visible=!1;continue}l.t-=e;let c=1-l.t/l.d,h=l.s*(.2+.8*Math.sqrt(c));l.m.scale.set(h,h,1),l.m.material.opacity=1-c}for(let l of this.scorch)l.t<=0||(l.t-=e,l.t<3&&(l.m.material.opacity=.9*l.t/3),l.t<=0&&(l.m.visible=!1));for(let l of this.lights){if(l.t<=0){l.l.intensity=0;continue}l.t-=e,l.l.intensity=l.i0*Math.max(l.t/l.d,0)}for(let l=0;l<this.debL.length;l++){let c=this.debL[l];if(c.t<=0){c.y!==-50&&(c.y=-50,n.makeScale(0,0,0),this.deb.setMatrixAt(l,n));continue}c.t-=e,c.vy-=22*e,c.x+=c.vx*e,c.y+=c.vy*e,c.z+=c.vz*e,c.r+=e*8,c.y<.07&&(c.y=.07,c.vy*=-.35,c.vx*=.6,c.vz*=.6),a.set(c.x,c.y,c.z),i.setFromEuler(this._e.set(c.r,c.r*.7,0)),s.set(c.s,c.s,c.s),n.compose(a,i,s),this.deb.setMatrixAt(l,n)}this.deb.instanceMatrix.needsUpdate=!0,this.trauma=Math.max(0,this.trauma-e*1.6)}shakeOffset(e){let t=this.trauma*this.trauma*.9;return[Math.sin(e*47)*t,Math.sin(e*39+1)*t*.6,Math.sin(e*53+2)*t]}};var Wt=[{id:"m4",name:"M4 CARBINE",cls:"ASSAULT RIFLE",model:"w_ar_west",price:0,rank:1,dmg:26,rpm:620,mag:30,reload:1.6,spread:.045,speed:85,range:34,pellets:1,snd:"rifle",kick:.25},{id:"smg",name:"VECTOR SMG",cls:"SUBMACHINE GUN",model:"w_smg_west",price:900,rank:2,dmg:17,rpm:940,mag:36,reload:1.3,spread:.08,speed:80,range:25,pellets:1,snd:"smg",kick:.15,move:1.08},{id:"ak",name:"AK-74 ASSAULT",cls:"ASSAULT RIFLE",model:"w_akm",price:1800,rank:3,dmg:36,rpm:560,mag:30,reload:1.9,spread:.055,speed:88,range:36,pellets:1,snd:"heavyshot",kick:.35},{id:"shotgun",name:"BREACHER 12G",cls:"SHOTGUN",model:"w_shotgun_pump",price:2600,rank:4,dmg:19,rpm:85,mag:7,reload:2.3,spread:.2,speed:70,range:15,pellets:8,snd:"shotgun",kick:.9},{id:"br",name:"G3 BATTLE RIFLE",cls:"BATTLE RIFLE",model:"w_ar_east",price:3800,rank:6,dmg:52,rpm:430,mag:20,reload:2,spread:.035,speed:95,range:42,pellets:1,snd:"heavyshot",kick:.5,pierce:1},{id:"dmr",name:"SVD MARKSMAN",cls:"MARKSMAN RIFLE",model:"w_sniper_east",price:5200,rank:8,dmg:120,rpm:80,mag:8,reload:2.4,spread:.008,speed:130,range:60,pellets:1,snd:"dmr",kick:1,pierce:3},{id:"rpg",name:"RPG-7 LAUNCHER",cls:"EXPLOSIVE",model:"bazooka",price:7500,rank:10,dmg:170,rpm:50,mag:1,reload:2.2,spread:.01,speed:40,range:45,pellets:1,snd:"rpg",kick:1.2,blast:5},{id:"p226",tier:0,name:"P226 SIDEARM",cls:"PISTOL",model:"w_pistol_west",price:600,rank:1,dmg:32,rpm:380,mag:15,reload:1.1,spread:.03,speed:85,range:26,pellets:1,snd:"pistol",kick:.2,move:1.12,flash:.7},{id:"mp5",tier:1,name:"MP5 SUBMACHINE GUN",cls:"SUBMACHINE GUN",model:"w_mp5",price:1300,rank:2,dmg:20,rpm:800,mag:30,reload:1.4,spread:.06,speed:82,range:27,pellets:1,snd:"smg",kick:.14,move:1.1,flash:.85},{id:"mdr",tier:2,name:"MDR BULLPUP",cls:"ASSAULT RIFLE",model:"w_mdr",price:2200,rank:3,dmg:30,rpm:700,mag:30,reload:1.8,spread:.04,speed:90,range:36,pellets:1,snd:"rifle",kick:.28,flash:1},{id:"m21",tier:5,name:"M21 EBR",cls:"DESIGNATED MARKSMAN",model:"w_m21",price:4200,rank:6,dmg:72,rpm:240,mag:12,reload:2.1,spread:.015,speed:115,range:50,pellets:1,snd:"dmr",kick:.7,pierce:2,flash:1.3},{id:"m27",tier:5,name:"M27 AUTO RIFLE",cls:"LIGHT MACHINE GUN",model:"w_rifle_west",price:4600,rank:7,dmg:28,rpm:750,mag:75,reload:3.4,spread:.07,speed:88,range:38,pellets:1,snd:"lmg",kick:.3,move:.88,flash:1.25},{id:"m4sbr",tier:1,name:"M4 SBR CARBINE",cls:"COMPACT CARBINE",model:"w_m4sbr",price:1600,rank:2,dmg:24,rpm:720,mag:30,reload:1.4,spread:.05,speed:84,range:30,pellets:1,snd:"carbine",kick:.2,move:1.06,flash:.9},{id:"m1014",tier:3,name:"M1014 TACTICAL",cls:"SEMI-AUTO SHOTGUN",model:"w_sg_tac",price:3400,rank:5,dmg:15,rpm:210,mag:8,reload:2.6,spread:.18,speed:72,range:16,pellets:7,snd:"autoshotgun",kick:.7,flash:1.35},{id:"m95",tier:6,name:"M95 .50 ANTI-MATERIEL",cls:"HEAVY SNIPER",model:"w_m95",price:8200,rank:9,dmg:260,rpm:42,mag:5,reload:3,spread:.004,speed:150,range:70,pellets:1,snd:"fifty",kick:1.4,move:.85,pierce:4,flash:1.8}],jy=[400,900,1800],zh=(r,e)=>Math.round(jy[e]*(1+(r.tier??Wt.indexOf(r))*.25)),Ko=(r,e)=>({dmg:r.dmg*(1+.15*e),mag:Math.round(r.mag*(1+.15*e)),reload:r.reload*(1-.1*e),rpm:r.rpm*(1+.05*e)}),yi=[{id:"talon",name:"TALON",desc:"Standard issue night-blue kit",price:0,body:2899548,dark:1448223,metal:.25},{id:"desert",name:"SANDSTORM",desc:"Desert ops tan camo",price:700,body:11901546,dark:4865064,metal:.15},{id:"arctic",name:"WHITEOUT",desc:"Arctic recon whites",price:1200,body:15002094,dark:5990002,metal:.15},{id:"jungle",name:"VIPER",desc:"Jungle green raider",price:1600,body:4153133,dark:1976854,metal:.15},{id:"crimson",name:"CRIMSON",desc:"Red-line assault unit",price:2400,body:9313565,dark:1709076,metal:.3},{id:"ghost",name:"GHOST",desc:"Matte black special forces",price:3200,body:1908516,dark:658189,metal:.4,visor:2293708},{id:"ranger",name:"RANGER",desc:"Woodland camo assault operator. Perk: +10% max health",price:2e3,body:5662782,dark:2238490,metal:.15,camo:[4543535,8417354,2897186,9674854],perk:{hp:1.1},perkTxt:"+10% MAX HEALTH"},{id:"scorpion",name:"SCORPION",desc:"Desert digital camo breacher. Perk: 15% faster reload",price:2800,body:12756600,dark:5916208,metal:.15,camo:[9072200,14205850,6179378,11046758],perk:{reload:.85},perkTxt:"15% FASTER RELOAD"},{id:"urban",name:"URBAN WOLF",desc:"Urban grey camo infiltrator. Perk: 40% faster crawl, harder to spot",price:3600,body:8093832,dark:2764083,metal:.2,camo:[4869975,11778239,3356220,8028297],perk:{crawl:1.4},perkTxt:"40% FASTER CRAWL"},{id:"gold",name:"GOLD ELITE",desc:"Polished gold armor plating",price:9e3,body:14263595,dark:3811856,metal:.95,rough:.25,visor:16769162}],ps=[{id:"standard",name:"STANDARD",price:0,color:[1,.82,.38]},{id:"incendiary",name:"INCENDIARY",price:600,color:[1,.38,.12]},{id:"cobalt",name:"COBALT",price:1100,color:[.35,.65,1]},{id:"venom",name:"VENOM",price:1500,color:[.45,1,.35]},{id:"royal",name:"ROYAL GOLD",price:3e3,color:[1,.86,.2],big:!0}],Kf={rifle:{name:"Rifleman",hp:70,speed:3.3,range:21,dmg:7,burst:3,gap:1.5,rof:.12,spread:.08,color:9140821,dark:3879462,weapon:"w_akm",coins:10,xp:10,scale:1},shotgun:{name:"Breacher",hp:95,speed:4.3,range:8,dmg:5,pellets:5,burst:1,gap:1.4,rof:.1,spread:.25,color:5662010,dark:2435864,weapon:"w_shotgun_pump",coins:14,xp:14,scale:1.02},sniper:{name:"Marksman",hp:55,speed:2.6,range:36,dmg:28,burst:1,gap:3.4,rof:.1,spread:0,color:7040867,dark:2763815,weapon:"w_sniper_east",coins:18,xp:18,scale:1,laser:1.1},heavy:{name:"Heavy Gunner",hp:320,speed:2.3,range:18,dmg:6,burst:14,gap:1.8,rof:.08,spread:.12,color:3026739,dark:8000532,weapon:"w_ar_east",coins:35,xp:35,scale:1.22,armor:.25},rocket:{name:"Rocketeer",hp:90,speed:2.8,range:26,dmg:30,burst:1,gap:3.8,rof:.1,spread:.02,color:4930091,dark:2037521,weapon:"bazooka",coins:22,xp:22,scale:1.05,rocket:!0}},Tn=[{id:"harbor",name:"PORT KESSEL",sub:"Harbor container terminal",stars:0,ground:"concrete",sky:[9421823,14479359],sun:16773590,sunI:3,hemi:[14216447,7301725,1.25],fog:12113130,exp:1.05,bth:1.8,tint:[1,1.01,1.03]},{id:"desert",name:"AL-RASHID",sub:"Desert militia outpost",stars:12,ground:"sand",sky:[10931698,16770749],sun:16769712,sunI:3.3,hemi:[16773336,10123858,1.2],fog:15324852,exp:1,bth:2,tint:[1.04,1,.95]},{id:"alpine",name:"KRAKEN RIDGE",sub:"Alpine missile base",stars:30,ground:"snow",sky:[10274026,15660799],sun:16774890,sunI:2.1,hemi:[14674680,7109262,.95],fog:13622506,exp:.84,bth:2.4,tint:[.98,1,1.04]},{id:"jungle",name:"VIPER BASIN",sub:"Jungle river outpost",stars:6,ground:"grass",sky:[9422576,15004646],sun:16774104,sunI:3.1,hemi:[15136480,7240274,1.3],fog:13032648,exp:1.02,bth:1.9,tint:[.99,1.03,.98]},{id:"city",name:"IRON DISTRICT",sub:"Night city under curfew",stars:10,night:!0,ground:"asphalt",sky:[1318973,4018296],sun:12899583,sunI:1.7,hemi:[13227775,4869984,1.7],fog:2503245,exp:1.08,bth:1.15,tint:[.97,1,1.06]}],_r={elim:{name:"ELIMINATION",icon:"crosshair",brief:"Neutralize every hostile in the area of operations."},sabotage:{name:"SABOTAGE",icon:"bomb",brief:"Plant charges on the enemy targets before the clock runs out."},rescue:{name:"HOSTAGE RESCUE",icon:"person",brief:"Locate the captive agent and escort her to the extraction zone."},capture:{name:"CAPTURE ZONES",icon:"flag",brief:"Seize and hold every control point while the enemy counter-attacks."},armor:{name:"ARMOR HUNT",icon:"tank",brief:"An enemy battle tank guards the base. Destroy it."}},Jy=[["DEAD CALM","IRON CRANE","BLACK TIDE","SALT LINE","RUSTED KEEL","HARBOR LIGHTS","DEEP WATER","STEEL ANCHOR"],["SANDCASTLE","RED MIRAGE","DUST DEVIL","BURNING OASIS","SCORPION","DRY RIVER","HIGH NOON","DESERT KING"],["WHITE FANG","COLD FRONT","AVALANCHE","FROZEN SKY","GLACIER","ICEBREAKER","SILENT PEAK","KRAKEN"],["GREEN HELL","VIPER NEST","SILENT RIVER","CANOPY","MONSOON","JAGUAR"],["NIGHT SHIFT","NEON GHOST","LAST TRAIN","BLACKOUT","CURFEW","STEEL STREETS"]],Qy=["elim","rescue","sabotage","capture","elim","armor"],ev={3:5,4:9},tv=["elim","sabotage","rescue","capture","elim","armor"],nv=["elim","sabotage","rescue","capture","elim","sabotage","capture","armor"],tn=[];for(let r=0;r<5;r++)for(let e=0;e<(r>=3?6:8);e++){let t=tn.length,n=r>=3?ev[r]+e:t,i=1+n*.11,s=r===3?tv[e]:r===4?Qy[e]:nv[e],a=["rifle"];n>=1&&a.push("shotgun"),n>=3&&a.push("sniper"),n>=5&&a.push("heavy"),n>=9&&a.push("rocket"),tn.push({n:t,t:r,i:e,id:`${r}-${e}`,name:Jy[r][e],obj:s,diff:i,types:a,seed:1e3+t*77,count:Math.min(9+Math.floor(n*.55),22),targets:s==="sabotage"?Math.min(3+Math.floor(n/8),5):s==="capture"?3:0,time:s==="sabotage"?150+Math.floor(n/8)*15:s==="capture"?240:0,par:110+n*4,reward:120+n*30,exfil:45})}var $o=["RECRUIT","PRIVATE","CORPORAL","SERGEANT","STAFF SGT","LIEUTENANT","CAPTAIN","MAJOR","COLONEL","COMMANDER","GENERAL","LEGEND"],$f=r=>Math.round(200*Math.pow(r,1.45));function ms(r){let e=1,t=$f(1),n=r;for(;n>=t&&e<99;)n-=t,e++,t=$f(e);return{r:e,title:$o[Math.min(e-1,$o.length-1)]+(e>$o.length?" "+(e-$o.length+1):""),cur:n,need:t}}var Hh=[100,150,200,300,400,500,1e3],Vh=[{id:"kills",text:"Eliminate {n} hostiles",n:[30,50,80],reward:[150,250,400]},{id:"extracts",text:"Extract from {n} missions",n:[2,3,5],reward:[200,300,500]},{id:"grenade",text:"Get {n} grenade kills",n:[3,6,10],reward:[150,250,400]},{id:"stars",text:"Earn {n} new stars",n:[2,4,6],reward:[200,300,450]},{id:"waves",text:"Survive wave {n} in Last Stand",n:[4,6,8],reward:[200,350,500]},{id:"strikes",text:"Call in {n} air strikes",n:[2,4,6],reward:[150,250,350]}],Gh=[{id:"heavy",name:"HEAVY RESISTANCE",desc:"Twice the heavy gunners"},{id:"snipers",name:"SNIPER ALLEY",desc:"Marksmen everywhere"},{id:"blitz",name:"BLITZ",desc:"Everyone moves 25% faster"},{id:"explosive",name:"EXPLOSIVE",desc:"Grenades recharge fast, barrels everywhere"}];var Zo=class extends ir{constructor(){super();let e=new en;e.deleteAttribute("uv");let t=new vt({side:Ot}),n=new vt,i=new Vi(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new _e(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new _e(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new _e(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new _e(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new _e(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new _e(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new _e(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new _e(e,yr(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new _e(e,yr(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new _e(e,yr(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new _e(e,yr(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new _e(e,yr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new _e(e,yr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function yr(r){let e=new it;return e.color.setScalar(r),e}var jo=class extends Ao{constructor(e){super(e),this.type=zt}parse(e){let a=function(A,S){switch(A){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(S||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(S||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(S||""))}},h=`
`,u=function(A,S,y){S=S||1024;let F=A.pos,k=-1,O=0,G="",B=String.fromCharCode.apply(null,new Uint16Array(A.subarray(F,F+128)));for(;0>(k=B.indexOf(h))&&O<S&&F<A.byteLength;)G+=B,O+=B.length,F+=128,B+=String.fromCharCode.apply(null,new Uint16Array(A.subarray(F,F+128)));return-1<k?(y!==!1&&(A.pos+=O+k+1),G+B.slice(0,k)):!1},d=function(A){let S=/^#\?(\S+)/,y=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,C=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,F=/^\s*FORMAT=(\S+)\s*$/,k=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,O={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},G,B;for((A.pos>=A.byteLength||!(G=u(A)))&&a(1,"no header found"),(B=G.match(S))||a(3,"bad initial token"),O.valid|=1,O.programtype=B[1],O.string+=G+`
`;G=u(A),G!==!1;){if(O.string+=G+`
`,G.charAt(0)==="#"){O.comments+=G+`
`;continue}if((B=G.match(y))&&(O.gamma=parseFloat(B[1])),(B=G.match(C))&&(O.exposure=parseFloat(B[1])),(B=G.match(F))&&(O.valid|=2,O.format=B[1]),(B=G.match(k))&&(O.valid|=4,O.height=parseInt(B[1],10),O.width=parseInt(B[2],10)),O.valid&2&&O.valid&4)break}return O.valid&2||a(3,"missing format specifier"),O.valid&4||a(3,"missing image size specifier"),O},f=function(A,S,y){let C=S;if(C<8||C>32767||A[0]!==2||A[1]!==2||A[2]&128)return new Uint8Array(A);C!==(A[2]<<8|A[3])&&a(3,"wrong scanline width");let F=new Uint8Array(4*S*y);F.length||a(4,"unable to allocate buffer space");let k=0,O=0,G=4*C,B=new Uint8Array(4),J=new Uint8Array(G),W=y;for(;W>0&&O<A.byteLength;){O+4>A.byteLength&&a(1),B[0]=A[O++],B[1]=A[O++],B[2]=A[O++],B[3]=A[O++],(B[0]!=2||B[1]!=2||(B[2]<<8|B[3])!=C)&&a(3,"bad rgbe scanline format");let ne=0,se;for(;ne<G&&O<A.byteLength;){se=A[O++];let Le=se>128;if(Le&&(se-=128),(se===0||ne+se>G)&&a(3,"bad scanline data"),Le){let Ge=A[O++];for(let q=0;q<se;q++)J[ne++]=Ge}else J.set(A.subarray(O,O+se),ne),ne+=se,O+=se}let Te=C;for(let Le=0;Le<Te;Le++){let Ge=0;F[k]=J[Le+Ge],Ge+=C,F[k+1]=J[Le+Ge],Ge+=C,F[k+2]=J[Le+Ge],Ge+=C,F[k+3]=J[Le+Ge],k+=4}W--}return F},g=function(A,S,y,C){let F=A[S+3],k=Math.pow(2,F-128)/255;y[C+0]=A[S+0]*k,y[C+1]=A[S+1]*k,y[C+2]=A[S+2]*k,y[C+3]=1},x=function(A,S,y,C){let F=A[S+3],k=Math.pow(2,F-128)/255;y[C+0]=la.toHalfFloat(Math.min(A[S+0]*k,65504)),y[C+1]=la.toHalfFloat(Math.min(A[S+1]*k,65504)),y[C+2]=la.toHalfFloat(Math.min(A[S+2]*k,65504)),y[C+3]=la.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=d(m),M=p.width,v=p.height,_=f(m.subarray(m.pos),M,v),P,E,R;switch(this.type){case Jt:R=_.length/4;let A=new Float32Array(R*4);for(let y=0;y<R;y++)g(_,y*4,A,y*4);P=A,E=Jt;break;case zt:R=_.length/4;let S=new Uint16Array(R*4);for(let y=0;y<R;y++)x(_,y*4,S,y*4);P=S,E=zt;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:M,height:v,data:P,header:p.string,gamma:p.gamma,exposure:p.exposure,type:E}}setDataType(e){return this.type=e,this}load(e,t,n,i){function s(a,o){switch(a.type){case Jt:case zt:a.colorSpace=Ht,a.minFilter=Ct,a.magFilter=Ct,a.generateMipmaps=!1,a.flipY=!0;break}t&&t(a,o)}return super.load(e,s,n,i)}};function jf(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new _t,c=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Zf(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let g=Zf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Zf(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new at(a,t,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let x=h.getComponent(d,g);o.setComponent(d+u,g,x)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function Wh(r,e){if(e===Pf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===oa||e===Uo){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===oa)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var Jo=class extends Yn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new uu(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Gi.extractUrlBase(e);a=Gi.resolveURL(c,this.path)}else a=Gi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new cr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===np){try{a[Xe.KHR_BINARY_GLTF]=new du(e)}catch(u){i&&i(u);return}s=JSON.parse(a[Xe.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new yu(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case Xe.KHR_MATERIALS_UNLIT:a[u]=new Kh;break;case Xe.KHR_DRACO_MESH_COMPRESSION:a[u]=new fu(s,this.dracoLoader);break;case Xe.KHR_TEXTURE_TRANSFORM:a[u]=new pu;break;case Xe.KHR_MESH_QUANTIZATION:a[u]=new mu;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function iv(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var Xe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},$h=class{constructor(e){this.parser=e,this.name=Xe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new pe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Ht);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new dr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Vi(h),c.distance=u;break;case"spot":c=new Co(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,vi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Kh=class{constructor(){this.name=Xe.KHR_MATERIALS_UNLIT}getMaterialType(){return it}extendParams(e,t,n){let i=[];e.color=new pe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ht),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,dt))}return Promise.all(i)}},Zh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},jh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ye(o,o)}return Promise.all(s)}},Jh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Qh=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},eu=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new pe(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Ht)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,dt)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},tu=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},nu=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new pe().setRGB(o[0],o[1],o[2],Ht),Promise.all(s)}},iu=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},su=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new pe().setRGB(o[0],o[1],o[2],Ht),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,dt)),Promise.all(s)}},ru=class{constructor(e){this.parser=e,this.name=Xe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},au=class{constructor(e){this.parser=e,this.name=Xe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},ou=class{constructor(e){this.parser=e,this.name=Xe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},lu=class{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},cu=class{constructor(e){this.parser=e,this.name=Xe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},hu=class{constructor(e){this.name=Xe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},uu=class{constructor(e){this.name=Xe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==An.TRIANGLES&&c.mode!==An.TRIANGLE_STRIP&&c.mode!==An.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let x=new Pe,m=new I,p=new bt,M=new I(1,1,1),v=new pi(g.geometry,g.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&M.fromBufferAttribute(l.SCALE,_),v.setMatrixAt(_,x.compose(m,p,M));for(let _ in l)if(_==="_COLOR_0"){let P=l[_];v.instanceColor=new fi(P.array,P.itemSize,P.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);ft.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},np="glTF",da=12,Jf={JSON:1313821514,BIN:5130562},du=class{constructor(e){this.name=Xe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,da),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==np)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-da,s=new DataView(e,da),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===Jf.JSON){let c=new Uint8Array(e,da+a,o);this.content=n.decode(c)}else if(l===Jf.BIN){let c=da+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},fu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Xe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=xu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=xu[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=vr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(f)},o,c,Ht,d)})})}},pu=class{constructor(){this.name=Xe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},mu=class{constructor(){this.name=Xe.KHR_MESH_QUANTIZATION}},Qo=class extends Bi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,x=g-c,m=-2*f+3*d,p=f-d,M=1-m,v=p-d+u;for(let _=0;_!==o;_++){let P=a[x+_+o],E=a[x+_+l]*h,R=a[g+_+o],A=a[g+_]*h;s[_]=M*P+v*E+m*R+p*A}return s}},sv=new bt,gu=class extends Qo{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return sv.fromArray(s).normalize().toArray(s),s}},An={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},vr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qf={9728:Kt,9729:Ct,9984:bh,9985:Gr,9986:zs,9987:kn},ep={33071:On,33648:$r,10497:qn},Xh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Yi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rv={CUBICSPLINE:void 0,LINEAR:Qs,STEP:Js},qh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function av(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new vt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Sn})),r.DefaultMaterial}function gs(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function vi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ov(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function lv(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function cv(r){let e,t=r.extensions&&r.extensions[Xe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Yh(t.attributes):e=r.indices+":"+Yh(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+Yh(r.targets[n]);return e}function Yh(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function _u(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hv(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var uv=new Pe,yu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new iv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?this.textureLoader=new hr(this.options.manager):this.textureLoader=new Io(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new cr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return gs(s,o,i),vi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Xe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(Gi.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Xh[i.type],o=vr[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new at(c,a,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=Xh[i.type],c=vr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(f&&f!==u){let p=Math.floor(d/f),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(M);v||(x=new c(o,p*f,i.count*f/h),v=new sr(x,f/h),t.cache.add(M,v)),m=new cs(v,l,d%f/h,g)}else o===null?x=new c(i.count*l):x=new c(o,d,i.count*l),m=new at(x,l,g);if(i.sparse!==void 0){let p=Xh.SCALAR,M=vr[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,P=new M(a[1],v,i.sparse.count*p),E=new c(a[2],_,i.sparse.count*l);o!==null&&(m=new at(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,A=P.length;R<A;R++){let S=P[R];if(m.setX(S,E[R*l]),l>=2&&m.setY(S,E[R*l+1]),l>=3&&m.setZ(S,E[R*l+2]),l>=4&&m.setW(S,E[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(s.samplers||{})[a.sampler]||{};return h.magFilter=Qf[d.magFilter]||Ct,h.minFilter=Qf[d.minFilter]||kn,h.wrapS=ep[d.wrapS]||qn,h.wrapT=ep[d.wrapT]||qn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Kt&&h.minFilter!==Ct,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new kt(x);m.needsUpdate=!0,d(m)}),t.load(Gi.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),vi(u,a),u.userData.mimeType=a.mimeType||hv(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Xe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Xe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[Xe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ia,on.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new na,on.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return vt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},l=s.extensions||{},c=[];if(l[Xe.KHR_MATERIALS_UNLIT]){let u=i[Xe.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,s,t))}else{let u=s.pbrMetallicRoughness||{};if(o.color=new pe(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Ht),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,dt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=Ut);let h=s.alphaMode||qh.OPAQUE;if(h===qh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===qh.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==it&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new ye(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;o.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&a!==it&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==it){let u=s.emissiveFactor;o.emissive=new pe().setRGB(u[0],u[1],u[2],Ht)}return s.emissiveTexture!==void 0&&a!==it&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,dt)),Promise.all(c).then(function(){let u=new a(o);return s.name&&(u.name=s.name),vi(u,s),t.associations.set(u,{materials:e}),s.extensions&&gs(i,u,s),u})}createUniqueName(e){let t=lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[Xe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return tp(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=cv(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[Xe.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=tp(new _t,c,t),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?av(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let x=h[f],m=a[f],p,M=c[f];if(m.mode===An.TRIANGLES||m.mode===An.TRIANGLE_STRIP||m.mode===An.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new xo(x,M):new _e(x,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===An.TRIANGLE_STRIP?p.geometry=Wh(p.geometry,Uo):m.mode===An.TRIANGLE_FAN&&(p.geometry=Wh(p.geometry,oa));else if(m.mode===An.LINES)p=new Mo(x,M);else if(m.mode===An.LINE_STRIP)p=new ar(x,M);else if(m.mode===An.LINE_LOOP)p=new bo(x,M);else if(m.mode===An.POINTS)p=new or(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&lv(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),vi(p,s),m.extensions&&gs(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return s.extensions&&gs(i,u[0],s),u[0];let d=new yt;s.extensions&&gs(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Pt(ko.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Fi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),vi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Pe;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new _o(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],x=f.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,M=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",M)),c.push(g),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let M=0,v=d.length;M<v;M++){let _=d[M],P=f[M],E=g[M],R=x[M],A=m[M];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let S=n._createAnimationTracks(_,P,E,R,A);if(S)for(let y=0;y<S.length;y++)p.push(S[y])}return new lr(s,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,uv)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new ea:c.length>1?h=new yt:c.length===1?h=c[0]:h=new ft,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=a),vi(h,s),s.extensions&&gs(n,h,s),s.matrix!==void 0){let u=new Pe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new yt;n.name&&(s.name=i.createUniqueName(n.name)),vi(s,n),n.extensions&&gs(t,s,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof on||d instanceof kt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,l=[];Yi[s.path]===Yi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Yi[s.path]){case Yi.weights:c=mi;break;case Yi.rotation:c=gi;break;case Yi.position:case Yi.scale:c=xi;break;default:switch(n.itemSize){case 1:c=mi;break;case 2:case 3:default:c=xi;break}break}let h=i.interpolation!==void 0?rv[i.interpolation]:Qs,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+Yi[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=_u(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof gi?gu:Qo;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function dv(r,e,t){let n=e.attributes,i=new Ft;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){let h=_u(vr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new I,l=new I;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=_u(vr[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new fn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function tp(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in n){let o=xu[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return Ve.workingColorSpace!==Ht&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ve.workingColorSpace}" not supported.`),vi(r,e),dv(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ov(r,e.targets,t):r})}function vu(r){let e=new Map,t=new Map,n=r.clone();return ip(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,a=e.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function ip(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)ip(r.children[n],e.children[n],t)}var rl={soldier_real:{char:!0,real:!0,h:1.82},agent_real:{char:!0,real:!0,h:1.7},tank:{len:7.2,rotY:Math.PI/2,anim:!0},heli:{len:13,rotY:0},heli2:{len:13.5,rotor:!0},humvee:{len:4.8,rotY:Math.PI/2},jeep:{len:4.4},sam:{len:3.6},guardtower:{h:6.2},tent:{len:7},dish:{h:2.8},generator:{len:2.4},radiotower:{h:16},palm:{h:6.5},palm2:{h:7.5},rock:{len:1.6},rocklarge:{len:6},pines:{h:3.2},metalfence:{len:4},barrierL:{len:4},barrier1:{len:2},stonewall:{len:3},streetlight:{h:6},bush:{len:2},expbarrel:{len:2.2},barrel:{h:1.25},barrel_explosive:{h:1.25},building_a:{len:9},building_big:{len:9.5},townhouse:{len:14},container_a:{len:6.1},container_green:{len:6.1},container_red:{len:6.1},container_small:{len:3.2},crate1:{h:1.1},crate2:{h:1.1},sandbags:{len:3.2},sandbags_small:{len:1.8},flag:{h:3.4},bomb:{len:.6},w_ar_west:{len:.78,rotY:Math.PI},w_ar_east:{len:.82,rotY:Math.PI},w_akm:{len:.8,rotY:Math.PI/2},w_smg_west:{len:.6,rotY:Math.PI},w_shotgun_pump:{len:.78,rotY:Math.PI},w_sniper_east:{len:1.05,rotY:Math.PI},bazooka:{len:1.05,rotY:Math.PI},w_pistol_west:{len:.27,rotY:Math.PI},w_mp5:{len:.6,rotY:-Math.PI/2},w_mdr:{len:.74,rotY:Math.PI},w_m21:{len:1,rotY:Math.PI},w_rifle_west:{len:.98,rotY:Math.PI},w_m95:{len:1.3,rotY:-Math.PI/2},w_sg_tac:{len:.96,rotY:-Math.PI/2},w_m4sbr:{len:.68,rotY:-Math.PI/2}},BM=Object.keys(rl),qe={models:{},anims:{},tex:{}},ma=new Set;function pv(r,e){let t=rl[r]||{};if(t.real){let c=new yt,h=new yt,u=new yt;h.name="tilt",u.name="piv",c.add(h),h.add(u),u.add(e),e.rotation.y=Math.PI,e.updateMatrixWorld(!0);let d=new Ft().setFromObject(e),f=d.getSize(new I);e.scale.multiplyScalar(t.h/f.y),e.updateMatrixWorld(!0);let g=new Ft().setFromObject(e);return e.position.y-=g.min.y,c.userData.real=!0,c}if(t.char)return e;t.rotor&&(e=mv(e));let n=new yt;n.add(e),t.rotY&&(e.rotation.y=t.rotY),e.updateMatrixWorld(!0);let i=new Ft().setFromObject(e),s=i.getSize(new I),a=1;t.len?a=t.len/Math.max(s.x,s.z):t.h&&(a=t.h/s.y),e.scale.multiplyScalar(a),e.updateMatrixWorld(!0),i=new Ft().setFromObject(e);let o=i.getCenter(new I);e.position.x-=o.x,e.position.z-=o.z,e.position.y-=i.min.y,(r.startsWith("w_")||r==="bazooka")&&(e.position.y-=(i.max.y-i.min.y)*.5),n.updateMatrixWorld(!0);let l=new Ft().setFromObject(n);return n.userData.size=l.getSize(new I),n.traverse(c=>{if(c.isMesh){r==="tent"&&c.geometry&&(c.geometry=c.geometry.clone(),c.geometry.computeVertexNormals());for(let h of Array.isArray(c.material)?c.material:[c.material])!h.isMeshStandardMaterial||h.userData.pbr||(h.userData.pbr=1,r.startsWith("w_")||r==="bazooka"?(h.metalness=Math.max(h.metalness,.55),h.roughness=.42):/container|humvee|jeep|tank|sam|generator|heli|barrel|streetlight|metalfence|radiotower|dish/.test(r)?(h.metalness=Math.max(h.metalness,.35),h.roughness=Math.min(Math.max(h.roughness,.45),.62)):(h.metalness=Math.min(h.metalness,.1),h.roughness=Math.max(h.roughness,.78)),r==="tent"&&h.color&&(h.side=Ut,h.userData.ds=1,h.color.r*.3+h.color.g*.59+h.color.b*.11<.12&&h.color.setRGB(.36,.33,.24)))}}),!t.anim&&!t.rotor?gv(n):(n.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),n)}function mv(r){let e=null;if(r.updateMatrixWorld(!0),r.traverse(o=>{o.isMesh&&!e&&(e=o)}),!e)return r;let t=e.geometry.clone();t.applyMatrix4(e.matrixWorld),t.index&&(t=t.toNonIndexed());let n=t.attributes.position,i=Object.keys(t.attributes),s={body:[],main:[],tail:[]};for(let o=0;o<n.count;o+=3){let l=0,c=0,h=0;for(let u=0;u<3;u++)l+=n.getX(o+u),c+=n.getY(o+u),h+=n.getZ(o+u);l/=3,c/=3,h/=3,s[c>2.64?"main":h<-5.6&&l>.15&&c>1.5?"tail":"body"].push(o)}let a=new yt;for(let[o,l]of Object.entries(s)){if(!l.length)continue;let c=new _t;for(let f of i){let g=t.attributes[f],x=g.itemSize,m=new g.array.constructor(l.length*3*x);l.forEach((p,M)=>{m.set(g.array.subarray(p*x,(p+3)*x),M*3*x)}),c.setAttribute(f,new at(m,x,g.normalized))}c.computeBoundingBox();let h=c.boundingBox.getCenter(new I),u=new _e(c,e.material);if(u.castShadow=!0,u.receiveShadow=o==="body",o==="body"){a.add(u);continue}o==="main"&&(h.y=c.boundingBox.min.y),c.translate(-h.x,-h.y,-h.z);let d=new yt;d.name=o==="main"?"rotorMain":"rotorTail",d.position.copy(h),d.add(u),a.add(d)}return a}function gv(r){r.updateMatrixWorld(!0);let e=new Map;r.traverse(n=>{if(!n.isMesh)return;let i=Array.isArray(n.material)?n.material:[n.material],s=n.geometry.clone();for(let a of Object.keys(s.attributes))["position","normal","uv"].includes(a)||s.deleteAttribute(a);if(s.attributes.normal||s.computeVertexNormals(),s.applyMatrix4(n.matrixWorld),s.index&&(s=s.toNonIndexed()),s.attributes.uv||s.setAttribute("uv",new at(new Float32Array(s.attributes.position.count*2),2)),i.length>1&&s.groups.length)for(let a of s.groups){let o=new _t;for(let c of["position","normal","uv"]){let h=s.attributes[c];o.setAttribute(c,new at(h.array.slice(a.start*h.itemSize,(a.start+a.count)*h.itemSize),h.itemSize))}let l=i[a.materialIndex];e.has(l)||e.set(l,[]),e.get(l).push(o)}else{let a=i[0];e.has(a)||e.set(a,[]),e.get(a).push(s)}});let t=new yt;t.userData.size=r.userData.size;for(let[n,i]of e){let s=i.length===1?i[0]:jf(i,!1);n.side=n.userData.ds?Ut:Sn,n.map&&(n.map.anisotropy=4);let a=new _e(s,n);a.castShadow=!0,a.receiveShadow=!0,t.add(a)}return t}var xv=new Jo,_v=new hr,Mu=new Map,yv=r=>!rl[r]||!!qe.models[r],Ru=r=>r.every(yv);function vv(){!qe.anims.agent_real&&qe.anims.soldier_real&&qe.models.agent_real&&(qe.anims.agent_real=qe.anims.soldier_real.filter(r=>r.name!=="TPose").map(r=>{let e=r.clone();return e.tracks=e.tracks.filter(t=>!t.name.startsWith("mixamorigHips.")),e}))}function Mi(r,e){let t=[...new Set(r)].filter(i=>rl[i]),n=0;return t.length?Promise.all(t.map(i=>{if(qe.models[i])return n++,Promise.resolve();let s=Mu.get(i);return s||(s=xv.loadAsync("models/"+i+".glb").then(a=>{qe.models[i]=pv(i,a.scene),qe.anims[i]=a.animations,vv()}).catch(a=>{throw Mu.delete(i),a}),Mu.set(i,s)),s.then(()=>{n++,e&&e(n/t.length)})})):Promise.resolve()}async function up(){if(qe.tex.hdr===void 0)try{qe.tex.hdr=await new jo().loadAsync("tex/sky.hdr")}catch{qe.tex.hdr=null}}var sp=r=>new Promise(e=>_v.load(r,t=>e(t),void 0,()=>e(null)));async function ga(r){await Promise.all([...new Set(r)].filter(e=>!qe.tex[e]).map(async e=>{let t=await sp("tex/"+e+".jpg");t&&(t.wrapS=t.wrapT=qn,t.colorSpace=dt,t.anisotropy=8);let n=await sp("tex/"+e+"_n.jpg");n&&(n.wrapS=n.wrapT=qn),qe.tex[e]={map:t,normal:n}}))}function xn(r){if(ma.add(r),!qe.models[r])return console.error("model not loaded: "+r),Mi([r]),new yt;let e=qe.models[r],t=!1;e.traverse(i=>{i.isSkinnedMesh&&(t=!0)});let n=t?vu(e):e.clone(!0);return t&&n.traverse(i=>{i.isSkinnedMesh&&(i.frustumCulled=!1)}),n.userData.size=e.userData.size,n}var sl=class{constructor(e){this.scene=e,this.groups=new Map,this.meshes=[]}add(e,t,n,i,s=0,a=1,o=a){ma.add(e);let l=this.groups.get(e);l||(l=[],this.groups.set(e,l));let c=new Pe().compose(new I(t,n,i),new bt().setFromAxisAngle(new I(0,1,0),s),new I(a,o,a));l.push(c)}build(){for(let[e,t]of this.groups){let n=qe.models[e];if(!n){console.error("model not loaded: "+e),Mi([e]);continue}n.updateMatrixWorld(!0),n.traverse(i=>{if(!i.isMesh)return;let s=new pi(i.geometry,i.material,t.length),a=i.matrixWorld,o=new Pe;t.forEach((l,c)=>{o.multiplyMatrices(l,a),s.setMatrixAt(c,o)}),s.castShadow=!0,s.receiveShadow=!0,s.computeBoundingSphere(),s.frustumCulled=!0,this.scene.add(s),this.meshes.push(s)})}}dispose(){for(let e of this.meshes)this.scene.remove(e),e.dispose();this.meshes=[],this.groups.clear()}},br=new Map;function Mv(r,e,t){if(br.has(r))return br.get(r);let n={};return e.traverse(i=>{if(!i.isMesh)return;let s=i.material;if(n[s.name])return;let a=s.clone();(s.name==="Swat"||s.name==="Soldier"||s.name==="Grey")&&(t.body!=null&&a.color.setHex(t.body),a.metalness=t.metal??.2,a.roughness=t.rough??.6),(s.name==="Swat_Black"||s.name==="Black")&&(t.dark!=null&&a.color.setHex(t.dark),a.metalness=Math.min(.6,(t.metal??.2)+.1),a.roughness=.5),s.name==="Visor"&&t.visor!=null&&(a.emissive=new pe(t.visor),a.emissiveIntensity=.9),t.metal>.8&&(a.envMapIntensity=1.6),n[s.name]=a}),br.set(r,n),n}var bu={swat:"soldier_real",soldier_ccby:"agent_real"},bv={Idle_Gun:["Idle",1,0],Idle_Neutral:["Idle",1,0],Idle_Gun_Shoot:["Idle",1,0],Idle:["Idle",1,0],Walk:["Walk",1,0],Run:["Run",1,0],Run_Shoot:["Run",1,0],Run_Back:["Run",-.85,0],Run_Left:["Run",1,1.25],Run_Right:["Run",1,-1.25]};function Sv(r,e,t){let n=r.image,i=Math.min(2048,n.width||1024),s=Math.min(2048,n.height||1024),a=document.createElement("canvas");a.width=i,a.height=s;let o=a.getContext("2d");o.drawImage(n,0,0,i,s);let l=t,c=()=>(l=l*16807%2147483647)/2147483647,h=document.createElement("canvas");h.width=i,h.height=s;let u=h.getContext("2d");u.fillStyle="#"+e[3].toString(16).padStart(6,"0"),u.fillRect(0,0,i,s);for(let f=0;f<3;f++){u.fillStyle="#"+e[f].toString(16).padStart(6,"0");for(let g=0;g<70;g++){let x=c()*i,m=c()*s,p=(.025+c()*.05)*i;u.beginPath();for(let M=0;M<9;M++){let v=M/9*6.283,_=p*(.6+c()*.7);u.lineTo(x+Math.cos(v)*_*1.4,m+Math.sin(v)*_)}u.closePath(),u.fill()}}o.globalCompositeOperation="multiply",o.globalAlpha=.85,o.drawImage(h,0,0),o.globalCompositeOperation="source-over",o.globalAlpha=1;let d=new Bn(a);return d.flipY=r.flipY,d.colorSpace=r.colorSpace,d.wrapS=r.wrapS,d.wrapT=r.wrapT,d.anisotropy=4,d}function wv(r,e,t){if(br.has(r))return br.get(r);let n={};return e.traverse(i=>{if(!i.isMesh||n[i.material.name])return;let s=i.material,a=s.clone();if(/visor/i.test(s.name))t.visor!=null&&(a.emissive=new pe(t.visor),a.emissiveIntensity=.9);else if(t.body!=null){let o=new pe(t.body),c=.8/Math.max(.12,o.r*.3+o.g*.59+o.b*.11),h=u=>Math.min(1.15,.5*Math.min(1.25,u*c)+.5*.78);if(a.color.setRGB(h(o.r),h(o.g),h(o.b)),t.metal>.8&&(a.color.set(t.body),a.metalness=.85,a.roughness=.3,a.envMapIntensity=1.6),t.camo&&s.map&&s.map.image)try{a.map=Sv(s.map,t.camo,1+r.length*977),a.color.setRGB(1.12,1.12,1.12)}catch{}}a.roughness!=null&&!(t.metal>.8)&&(a.roughness=.75,a.metalness=.05),n[s.name]=a}),br.set(r,n),n}var rp=new bt,Su=new bt,ap=new bt,Ev=new I(0,1,0);function op(r,e){r.parent.getWorldQuaternion(Su),ap.setFromAxisAngle(Ev,e),rp.copy(Su).invert().multiply(ap).multiply(Su),r.quaternion.premultiply(rp),r.updateMatrixWorld(!0)}function Tv(r,e){let t=r.tilt;if(t){if(r.twist+=(r.twistT-r.twist)*Math.min(1,e*12),Math.abs(r.twist)>.01&&r.rb.hips){r.root.updateMatrixWorld(!0),op(r.rb.hips,r.twist);for(let n of r.rb.spine)op(n,-r.twist/r.rb.spine.length)}if(r.fx==="death"){r.fxT+=e;let n=Math.min(1,r.fxT/.55),i=n*n*(3-2*n);t.rotation.x=-Math.PI/2*i,t.position.y=.14*i}else if(r.fx==="roll"){r.fxT+=e;let n=Math.min(1,r.fxT/.42);r.piv.position.y=-.55,t.position.y=.55+Math.sin(n*Math.PI)*.15,t.rotation.x=n*Math.PI*2,n>=1&&(r.fx=null,t.rotation.x=0,t.position.y=0,r.piv.position.y=0)}if(!r.fx){let n=r.prone||0;if(n>.002){if(r.legs)for(let[s,a]of r.legs)s.quaternion.slerp(a,Math.min(1,n)*.85);let i=n*Math.PI*.485;t.rotation.x=i,t.position.z=-.86*Math.sin(i),t.position.y=.17*Math.sin(i)}else(t.rotation.x!==0||t.position.z!==0)&&(t.rotation.x=0,t.position.z=0,t.position.y=0)}}}function xa(r,e,t,n){if(bu[r]&&qe.models[bu[r]]&&(r=bu[r]),ma.add(r),!qe.models[r])throw new Error("model not loaded: "+r);let i=qe.models[r],s=!!i.userData.real,a=vu(i),o=s?wv(r+":"+e,i,t||{}):Mv(r+":"+e,i,t||{}),l=null;a.traverse(f=>{f.isMesh&&(f.material=o[f.material.name]||f.material,f.castShadow=!0,f.receiveShadow=!1,f.frustumCulled=!1),f.isBone&&f.name==="Wrist.R"&&(l=f)});let c=new fr(a),h={};for(let f of qe.anims[r]){let g=f.name.split("|").pop();h[g]=c.clipAction(f)}let u=new yt;a.add(u);let d={root:a,mixer:c,actions:h,cur:null,wrist:l,gun:null,holder:u,real:s};if(s){d.tilt=a.getObjectByName("tilt"),d.piv=a.getObjectByName("piv"),d.twist=0,d.twistT=0,d.fx=null,d.fxT=0;let f={};a.traverse(x=>{x.isBone&&(f[x.name]=x)}),d.rb={hips:f.mixamorigHips,spine:[f.mixamorigSpine,f.mixamorigSpine1,f.mixamorigSpine2].filter(Boolean)},d.legs=["mixamorigLeftUpLeg","mixamorigLeftLeg","mixamorigRightUpLeg","mixamorigRightLeg","mixamorigLeftFoot","mixamorigRightFoot"].map(x=>f[x]).filter(Boolean).map(x=>[x,x.quaternion.clone()]);let g=c.update.bind(c);c.update=x=>{let m=g(x);return Tv(d,x),m}}return n&&Av(d,n),d}function Av(r,e){if(r.gun&&(r.holder.remove(r.gun),r.gun=null),!e)return;let t=xn(e);r.gun=t,r.gunName=e,r.holder.add(t);let n=(qe.models[e].userData.size||{z:.8}).z;r.gunLen=n,r.muzzle=new ft,r.muzzle.position.set(0,.04,n*.5),t.add(r.muzzle)}var fa=new bt,wu=new bt,Eu=new I,zM=new I,HM=new I,Tu=new I,Au=new I;function lp(r,e,t){r.getWorldPosition(Eu),Tu.subVectors(e,Eu).normalize(),Au.subVectors(t,Eu).normalize(),!(Tu.lengthSq()<1e-6||Au.lengthSq()<1e-6)&&(fa.setFromUnitVectors(Tu,Au),r.getWorldQuaternion(wu),wu.premultiply(fa),r.parent.getWorldQuaternion(fa),fa.invert(),r.quaternion.copy(fa.multiply(wu)),r.updateMatrixWorld(!0))}var pa=new I,el=new I,tl=new I,cp=new I,xs=new I,Mr=new I;function hp(r,e,t,n,i){r.getWorldPosition(pa),e.getWorldPosition(el),t.getWorldPosition(tl);let s=pa.distanceTo(el),a=el.distanceTo(tl);Mr.subVectors(n,pa);let o=Mr.length();if(o<1e-4)return;Mr.divideScalar(o),o=Math.min(o,(s+a)*.999);let l=ko.clamp((s*s+o*o-a*a)/(2*s*o),-1,1),c=Math.sqrt(1-l*l);xs.subVectors(i,pa),xs.addScaledVector(Mr,-xs.dot(Mr)),xs.lengthSq()<1e-6&&xs.set(0,-1,0),xs.normalize(),cp.copy(pa).addScaledVector(Mr,s*l).addScaledVector(xs,s*c),lp(r,el,cp),t.getWorldPosition(tl),lp(e,tl,n)}function Rv(r){if(r.b)return r.b;let e={};return r.root.traverse(t=>{t.isBone&&(e[t.name]=t)}),r.b=r.real?{uR:e.mixamorigRightArm,lR:e.mixamorigRightForeArm,wR:e.mixamorigRightHand,uL:e.mixamorigLeftArm,lL:e.mixamorigLeftForeArm,wL:e.mixamorigLeftHand,chest:e.mixamorigSpine2}:{uR:e.UpperArmR,lR:e.LowerArmR,wR:e.WristR,uL:e.UpperArmL,lL:e.LowerArmL,wL:e.WristL,chest:e.Chest},r.b}var VM=new I,nl=new I,il=new I;function _s(r,e=0,t=!1,n=0){if(!r.gun||(r.gun.visible=!t,t))return;let i=Rv(r);if(!i.wR||!i.wL)return;let s=r.gunLen||.8,a=r.gunName==="bazooka",o=a?-.16:-.07,l=(a?1.42:1.2)-(r.real?.06:0),c=.24+(r.real?.08:0)-n*.06,h=r.prone||0,u=l+(.3-l)*h,d=c+(.86-c)*h;r.holder.position.set(o,u,d+s*.12),r.holder.rotation.set(-e,0,0),r.root.updateMatrixWorld(!0),r.holder.localToWorld(nl.set(0,-.06,-s*.18)),r.root.localToWorld(il.set(-.55,.6-.6*h,-.2+.7*h)),hp(i.uR,i.lR,i.wR,nl,il),r.holder.localToWorld(nl.set(.01,-.04,s*.2)),r.root.localToWorld(il.set(.55,.55-.55*h,-.1+.7*h)),hp(i.uL,i.lL,i.wL,nl,il)}function Xt(r,e,t=.15,n=1,i=!1){if(r.pBlend&&!((r.prone||0)>.4&&/Run|Walk/.test(e))&&(r.pBlend=!1,r.actions.Idle.setEffectiveWeight(1),r.actions.Walk.setEffectiveWeight(1),r.actions.Walk.stop(),r.actions.Idle.stop(),r.cur=null),r.real&&(r.prone||0)>.4&&e!=="Death"&&e!=="Roll"){if(/Run|Walk/.test(e)){let o=r.actions.Idle,l=r.actions.Walk;if(o&&l){r.pBlend||(r.cur&&r.cur!==o&&r.cur!==l&&r.cur.stop(),o.reset().play(),l.reset().play(),r.cur=l,r.pBlend=!0),o.setEffectiveWeight(.62),l.setEffectiveWeight(.38),l.timeScale=.6*Math.sign(n||1),r.twistT=0;return}e="Walk",n=.55*Math.sign(n||1)}else e="Idle";r.twistT=0,i=!1,r.fx==="death"&&(r.fx=null);let a=r.actions[e];if(!a)return;if(r.cur===a){a.timeScale=n;return}a.reset(),a.timeScale=n,a.enabled=!0,a.setLoop(No,1/0),a.play(),r.cur&&r.cur.crossFadeTo(a,t,!1),r.cur=a;return}if(r.real){if(e==="Death")r.fx!=="death"&&(r.fx="death",r.fxT=0,r.twistT=0),e="Idle";else if(e==="Roll")r.fx!=="roll"&&(r.fx="roll",r.fxT=0),e="Run",r.twistT=0;else{r.fx==="death"&&(r.fx=null,r.tilt.rotation.x=0,r.tilt.position.y=0);let a=bv[e];a&&(e=a[0],n*=a[1],r.twistT=a[2])}i=!1}let s=r.actions[e];if(s){if(r.cur===s){s.timeScale=n;return}s.reset(),s.timeScale=n,s.enabled=!0,i?(s.setLoop(Ih,1),s.clampWhenFinished=!0):s.setLoop(No,1/0),s.play(),r.cur&&r.cur.crossFadeTo(s,t,!1),r.cur=s}}var Ae=46,Hn=.5,ys=Math.ceil(Ae*2/Hn);var ot=Ae*2,al=class{constructor(e,t){this.scene=e,this.renderer=t,this.root=new yt,e.add(this.root),this.solid=new Uint8Array(ys*ys),this.walk=new Uint8Array(ys*ys),this.nav=new Uint8Array(ot*ot),this.flow=new Int16Array(ot*ot),this.dist=new Uint16Array(ot*ot),this.flowT=null;let n=new nr(t);this.env=n.fromScene(new Zo,.04).texture,e.environment=this.env,e.environmentIntensity=.45,this.pm=n,this.skyMat=new St({side:Ot,depthWrite:!1,fog:!1,uniforms:{top:{value:new pe},hor:{value:new pe}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 hor; varying vec3 vP; void main(){ float h = clamp(vP.y*1.4,0.0,1.0); gl_FragColor = vec4(mix(hor, top, pow(h,0.6)),1.0); }"}),this.sky=new _e(new us(400,24,12),this.skyMat),e.add(this.sky),this.hemi=new Ro(16777215,7829350,1.2),e.add(this.hemi),this.sun=new dr(16777215,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let i=this.sun.shadow.camera;i.left=-34,i.right=34,i.top=34,i.bottom=-34,i.near=1,i.far=120,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.03,e.add(this.sun),e.add(this.sun.target),this.sunOff=new I(-22,48,16),this.inst=null,this.dyn=[]}useHDR(e){e&&(e.mapping=Yr,this.env=this.pm.fromEquirectangular(e).texture,this.scene.environment=this.env,this.scene.environmentIntensity=.55)}setShadowQuality(e){this.sun.castShadow=e!=="low";let t=e==="high"?2048:1024;this.sun.shadow.mapSize.x!==t&&(this.sun.shadow.mapSize.set(t,t),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null))}clear(){this.inst&&this.inst.dispose(),this.inst=null;for(let e of[...this.root.children])this.root.remove(e),e.traverse(t=>{t.isMesh&&t.userData.own&&t.geometry.dispose()});this.solid.fill(0),this.walk.fill(0),this.nav.fill(0),this.dyn.length=0,this.flowT=null}fi(e,t){let n=Math.floor((e+Ae)/Hn),i=Math.floor((t+Ae)/Hn);return n<0||i<0||n>=ys||i>=ys?-1:i*ys+n}box(e,t,n,i,s,a=3){let o=Math.cos(s),l=Math.sin(s),c=Math.hypot(n,i)+.6;for(let h=e-c;h<=e+c;h+=Hn)for(let u=t-c;u<=t+c;u+=Hn){let d=Math.floor((h+Ae)/Hn)*Hn-Ae+Hn/2,f=Math.floor((u+Ae)/Hn)*Hn-Ae+Hn/2,g=d-e,x=f-t,m=g*o-x*l,p=g*l+x*o,M=this.fi(d,f);M<0||(Math.abs(m)<=n&&Math.abs(p)<=i?(a>=1&&(this.solid[M]=1),this.walk[M]=1):Math.abs(m)<=n+.45&&Math.abs(p)<=i+.45&&(this.walk[M]=Math.max(this.walk[M],2)))}}circle(e,t,n,i=3){this.box(e,t,n*.8,n*.8,0,i)}blocked(e,t){if(Math.abs(e)>Ae-.6||Math.abs(t)>Ae-.6)return!0;let n=this.fi(e,t);return n<0||this.walk[n]===1}blockedR(e,t,n=.4){if(this.blocked(e,t))return!0;for(let i=0;i<8;i++){let s=i/8*Math.PI*2;if(this.blocked(e+Math.cos(s)*n,t+Math.sin(s)*n))return!0}return!1}ray(e,t,n,i){let s=n-e,a=i-t,o=Math.hypot(s,a);if(o<1e-4)return 1;let l=Math.ceil(o/.25);for(let c=1;c<=l;c++){let h=c/l,u=e+s*h,d=t+a*h;if(Math.abs(u)>Ae+2||Math.abs(d)>Ae+2)return h;let f=this.fi(u,d);if(f>=0&&this.solid[f])return Math.max(0,h-.5/l)}return 1}los(e,t,n,i){return this.ray(e,t,n,i)>=.999}buildNav(){for(let e=0;e<ot;e++)for(let t=0;t<ot;t++){let n=-Ae+t+.5,i=-Ae+e+.5,s=0;for(let[a,o]of[[0,0],[-.3,-.3],[.3,.3],[-.3,.3],[.3,-.3]]){let l=this.fi(n+a,i+o);if(l<0||this.walk[l]){s=1;break}}(t===0||e===0||t===ot-1||e===ot-1)&&(s=1),this.nav[e*ot+t]=s}}computeFlow(e,t){let n=Math.max(0,Math.min(ot-1,Math.floor(e+Ae))),i=Math.max(0,Math.min(ot-1,Math.floor(t+Ae)));this.dist.fill(65535);let s=this.q||(this.q=new Int32Array(ot*ot)),a=0,o=0,l=i*ot+n;for(this.dist[l]=0,s[o++]=l;a<o;){let c=s[a++],h=c%ot,u=c/ot|0,d=this.dist[c]+1;for(let f=-1;f<=1;f++)for(let g=-1;g<=1;g++){if(!g&&!f)continue;let x=h+g,m=u+f;if(x<0||m<0||x>=ot||m>=ot)continue;let p=m*ot+x;this.nav[p]||this.dist[p]<=d||g&&f&&(this.nav[u*ot+x]||this.nav[m*ot+h])||(this.dist[p]=d,s[o++]=p)}}this.flowT=[e,t]}flowDir(e,t,n){let i=Math.floor(e+Ae),s=Math.floor(t+Ae);if(i<0||s<0||i>=ot||s>=ot)return n[0]=-e,n[1]=-t,n;let a=this.dist[s*ot+i],o=0,l=0;for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){let d=i+u,f=s+h;if(d<0||f<0||d>=ot||f>=ot)continue;let g=this.dist[f*ot+d];g<a&&(a=g,o=u,l=h)}!o&&!l?this.flowT?(n[0]=this.flowT[0]-e,n[1]=this.flowT[1]-t):(n[0]=0,n[1]=0):(n[0]=i+o+.5-Ae-e,n[1]=s+l+.5-Ae-t);let c=Math.hypot(n[0],n[1])||1;return n[0]/=c,n[1]/=c,n}openSpot(e,t=[],n=0,i=200,s=4){for(let a=0;a<i;a++){let o=(e()*2-1)*(Ae-s),l=(e()*2-1)*(Ae-s);if(!this.blockedR(o,l,1.4)&&!t.some(c=>Math.hypot(c[0]-o,c[1]-l)<(c[2]??n)))return[o,l]}return[0,0]}build(e,t,n={}){this.clear();let i=Tn[e];this.T=i;let s=fs(t);this.rng=s,this.skyMat.uniforms.top.value.setHex(i.sky[0]),this.skyMat.uniforms.hor.value.setHex(i.sky[1]),this.scene.fog=new go(i.fog,75,180),this.hemi.color.setHex(i.hemi[0]),this.hemi.groundColor.setHex(i.hemi[1]),this.hemi.intensity=i.hemi[2],this.sun.color.setHex(i.sun),this.sun.intensity=i.sunI;let a=this.inst=new sl(this.root),o=qe.tex[i.ground]||{},l=new vt({color:16777215,roughness:.95,metalness:0});o.map&&(l.map=o.map.clone(),l.map.needsUpdate=!0,l.map.repeat.set(36,36)),o.normal&&(l.normalMap=o.normal.clone(),l.normalMap.needsUpdate=!0,l.normalMap.repeat.set(36,36),l.normalScale.set(.8,.8)),i.ground==="sand"&&l.color.setRGB(1.2,1.12,1),i.ground==="concrete"&&l.color.setRGB(1.18,1.18,1.16),i.ground==="snow"&&l.color.setRGB(1.12,1.14,1.18),i.id==="city"&&(l.color.setHex(8751768),l.map&&l.map.repeat.set(30,30),l.normalMap&&l.normalMap.repeat.set(30,30)),i.ground==="grass"&&(l.color.setRGB(1,1.2,.86),l.map&&l.map.repeat.set(44,44),l.normalMap&&l.normalMap.repeat.set(44,44));let c=new _e(new Bt(260,260),l);c.rotation.x=-Math.PI/2,c.receiveShadow=!0,c.userData.own=!0,this.root.add(c);let h=i.id==="jungle",u=i.id==="city",d=(h?qe.tex.dirt:qe.tex.asphalt)||{},f=(E,R,A,S,y)=>{let C=new vt({color:h?15787212:i.ground==="snow"?13159634:13684944,roughness:.92});d.map&&(C.map=d.map.clone(),C.map.needsUpdate=!0,C.map.repeat.set(A/6,S/6)),d.normal&&(C.normalMap=d.normal.clone(),C.normalMap.needsUpdate=!0,C.normalMap.repeat.set(A/6,S/6),C.normalScale.set(.6,.6));let F=new _e(new Bt(A,S),C);if(F.rotation.x=-Math.PI/2,F.rotation.z=y,F.position.set(E,.012,R),F.receiveShadow=!0,F.userData.own=!0,this.root.add(F),h)return;let k=new it({color:15913818});for(let O=-S/2+2;O<S/2-1;O+=6){let G=new _e(new Bt(.25,2.6),k);G.rotation.x=-Math.PI/2,G.rotation.z=y;let B=Math.cos(y),J=Math.sin(y);G.position.set(E+J*O,.02,R+B*O),G.userData.own=!0,this.root.add(G)}};i.id!=="desert"?(f(0,0,8,140,0),f(0,0,8,140,Math.PI/2)):f(0,0,7,140,0);let g=i.id==="harbor"||u?"barrierL":i.id==="desert"||h?"stonewall":"metalfence",x=i.id==="desert"||h?3:4;for(let E=-Ae;E<Ae;E+=x)for(let[R,A,S]of[[E+x/2,-Ae-.4,0],[E+x/2,Ae+.4,0],[-Ae-.4,E+x/2,Math.PI/2],[Ae+.4,E+x/2,Math.PI/2]])a.add(g,R,0,A,S,1,i.id==="desert"||h?3:1);let m=u?["townhouse","building_big","building_a","townhouse","container_a"]:h?["palm","palm2","pines","rocklarge","palm","bush","guardtower"]:i.id==="harbor"?["container_red","container_green","container_a","building_big","townhouse"]:i.id==="desert"?["palm","palm2","rocklarge","building_a","tent"]:["pines","rocklarge","pines","container_a","radiotower"];for(let E=0;E<70;E++){let R=s()*Math.PI*2,A=Ae+6+s()*26,S=Math.cos(R)*A*1.1,y=Math.sin(R)*A*1.1;if(Math.max(Math.abs(S),Math.abs(y))<Ae+4)continue;let C=m[Math.floor(s()*m.length)],F=C==="pines"?2.2+s():C.startsWith("palm")&&h?1.2+s()*.5:C==="bush"?2+s():1+s()*.3;C==="radiotower"&&s()<.7||a.add(C,S,0,y,Math.floor(s()*4)*Math.PI/2+(C.startsWith("palm")||C==="pines"||C==="rocklarge"?s()*6:0),F)}if(h){let E=new _e(new Bt(400,40),new vt({color:4165530,roughness:.12,metalness:.25}));E.rotation.x=-Math.PI/2,E.position.set(0,-.25,Ae+24),E.userData.own=!0,this.root.add(E)}if(i.id==="harbor"){let E=new _e(new Bt(400,120),new vt({color:3112880,roughness:.15,metalness:.2}));E.rotation.x=-Math.PI/2,E.position.set(0,-.3,-Ae-66),E.userData.own=!0,this.root.add(E);let R=new _e(new en(400,1,2),new vt({color:9077624}));R.position.set(0,-.2,-Ae-6.5),R.userData.own=!0,this.root.add(R)}let p=12,M=Math.floor(Ae*2/p),v=[],_=n.startCenter?[Math.floor(M/2),Math.floor(M/2)]:[Math.floor(s()*2)?0:M-1,Math.floor(s()*M)];for(let E=0;E<M;E++)for(let R=0;R<M;R++){let A=-Ae+p*(R+.5),S=-Ae+p*(E+.5),y=Math.abs(R-_[0])+Math.abs(E-_[1])===0,C=i.id!=="desert"&&(Math.abs(A)<6||Math.abs(S)<6)||i.id==="desert"&&Math.abs(A)<6;if(v.push({cx:A,cz:S,bi:R,bj:E,isStart:y,onRoad:C}),y||n.clearCenter&&Math.hypot(A,S)<14)continue;let F=u?.6:3,k=A+(s()-.5)*F,O=S+(s()-.5)*F;if(C){s()<.5&&this.cluster(a,"roadside",k,O,s,i);continue}if(s()<(u?.08:.14))continue;let G=u?["cityblock","cityblock","cityblock","cityblock","vehicle","barriers","crates","sandbags","barricade"]:h?["jungle","jungle","jungle","tent","tower","sandbags","rocks","crates","vehicle","camp"]:i.id==="harbor"?["containers","containers","stack","crates","sandbags","barriers","warehouse"]:i.id==="desert"?["house","house","sandbags","palms","rocks","tent","crates","vehicle","tower"]:["containers","pines","rocks","fence","crates","sandbags","tent","tower","vehicle"];this.cluster(a,G[Math.floor(s()*G.length)],k,O,s,i)}if(i.id!=="desert"&&!h&&!u)for(let E=-Ae+8;E<Ae;E+=16)a.add("streetlight",4.6,0,E,Math.PI,1),a.add("streetlight",E,0,-4.6,-Math.PI/2,1);u&&this.nightCity(a,s,v),a.build(),this.buildNav();let P=v.find(E=>E.isStart);return this.start=n.startCenter?[0,0]:[P.cx,P.cz],this.blocks=v,this}nightCity(e,t,n){if(!this._glow){let l=document.createElement("canvas");l.width=l.height=128;let c=l.getContext("2d"),h=c.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,"rgba(255,255,255,1)"),h.addColorStop(.35,"rgba(255,255,255,.45)"),h.addColorStop(1,"rgba(255,255,255,0)"),c.fillStyle=h,c.fillRect(0,0,128,128),this._glow=new Bn(l),this._glow.colorSpace=dt,this._pool=new Bt(1,1),this._sign=new Bt(1,1)}let i=(l,c,h,u,d=.55)=>{let f=new _e(this._pool,new it({map:this._glow,color:u,transparent:!0,opacity:d,blending:Qt,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.set(l,.03,c),f.scale.set(h,h,1),f.renderOrder=1,this.root.add(f)};for(let l=-Ae+6;l<Ae;l+=12)for(let[c,h,u]of[[4.6,l,Math.PI],[-4.6,l+6,0],[l,-4.6,-Math.PI/2],[l+6,4.6,Math.PI/2]]){if(Math.abs(c)<5.5&&Math.abs(h)<5.5&&Math.abs(c)+Math.abs(h)<7)continue;e.add("streetlight",c,0,h,u,1);let d=Math.abs(Math.abs(c)-4.6)<.01;i(d?c*.65:c,d?h:h*.65,9,16767392,.5);let f=new Qr(this._lampMat||(this._lampMat=new rr({map:this._glow,color:16769712,transparent:!0,blending:Qt,depthWrite:!1})));f.position.set(c,5.9,h),f.scale.set(2.2,2.2,1),this.root.add(f)}let s=[[2.2,.35,1.9],[.3,1.9,2.2],[2.4,1.3,.25],[.4,2.2,.9],[2.3,.3,.4]];for(let l of this.signs||[]){let c=s[Math.floor(t()*s.length)],h=new _e(this._sign,new it({color:new pe(c[0],c[1],c[2]),toneMapped:!1,side:Ut}));h.position.set(l.x,l.y,l.z),h.rotation.y=l.ry,h.scale.set(l.w,.85,1),this.root.add(h);let u=new pe(Math.min(1,c[0]/2.4),Math.min(1,c[1]/2.4),Math.min(1,c[2]/2.4));i(l.x+Math.sin(l.ry)*2.2,l.z+Math.cos(l.ry)*2.2,7,u,.4)}let a=new _e(new hs(9,32),new it({color:15922431,fog:!1}));a.position.set(-140,150,-220),a.lookAt(0,0,0),a.userData.own=!0,this.root.add(a);let o=new Qr(new rr({map:this._glow,color:10466559,transparent:!0,opacity:.6,blending:Qt,depthWrite:!1,fog:!1}));o.position.copy(a.position),o.scale.set(70,70,1),this.root.add(o),this.signs=[]}cluster(e,t,n,i,s,a){let l=Math.floor(s()*4)*Math.PI/2,c=Math.cos(l),h=Math.sin(l),u=(g,x)=>[n+g*c+x*h,i-g*h+x*c],d=(g,x,m,p=0,M=0,v=0,_=3,P=1,E=0)=>{let[R,A]=u(x,m);e.add(g,R,E,A,l+p,P),M&&this.box(R,A,M,v,l+p,_)},f=["container_red","container_green","container_a"];switch(t){case"containers":{let g=2+Math.floor(s()*2);for(let x=0;x<g;x++)d(f[Math.floor(s()*3)],0,(x-(g-1)/2)*2.7,0,3.05,1.28,2.6);s()<.6&&d("crate1",4.2,0,s(),.55,.55,1.1);break}case"stack":{d(f[Math.floor(s()*3)],0,0,0,3.05,1.28,2.6),d(f[Math.floor(s()*3)],0,0,.05,0,0,0,1,2.6),d("container_small",0,3.2,Math.PI/2,1.6,1.25,2.6),d("barrel",3.8,-1,0),this.circle(...u(3.8,-1),.45);break}case"crates":{for(let g=0;g<4;g++){let x=(s()-.5)*3.5,m=(s()-.5)*3.5;d(s()<.5?"crate1":"crate2",x,m,s(),.55,.55,1.1)}d("crate1",0,0,.3,.55,.55,1.1,1,0),d("crate2",0,0,.7,0,0,0,1,1.1);break}case"sandbags":{d("sandbags",0,-1.6,0,1.6,.4,1.2),d("sandbags",-1.8,0,Math.PI/2,1.6,.4,1.2),d("sandbags",1.8,0,Math.PI/2,1.6,.4,1.2),d("crate2",0,1.2,0,.55,.55,1.1);break}case"barriers":{for(let g=-1;g<=1;g++)d("barrierL",g*4.1,0,0,2,.35,3.1);d("barrier1",0,3,0,.95,.33,.6);break}case"warehouse":{{let g=s()<.5;d(g?"building_big":"building_a",0,0,0,g?4.7:4.5,g?4.4:3.7,6)}break}case"house":{let g=s()<.5;d(g?"building_big":"building_a",0,0,0,g?4.7:4.5,g?4.4:3.7,6),s()<.6&&d("sandbags",0,5.6,0,1.6,.4,1.2);break}case"palms":{for(let g=0;g<3;g++){let x=(s()-.5)*7,m=(s()-.5)*7;d(s()<.5?"palm":"palm2",x,m,s()*6,.35,.35,3)}d("rock",0,0,s()*6,.7,.7,1.4);break}case"rocks":{d("rocklarge",0,0,s()*6,2.3,2.3,3,.8+s()*.3),d("rock",3.6,1.5,s()*6,.7,.7,1.4);break}case"tent":{d("tent",0,0,0,3.4,1.6,2.4),d("crate1",4.5,0,.4,.55,.55,1.1),d("generator",-4.6,1,0,1.1,.5,1.3);break}case"vehicle":{d(s()<.5?"humvee":"jeep",0,0,0,1.2,2.3,2),d("sandbags_small",3,0,Math.PI/2,.9,.35,1.1);break}case"tower":{d("guardtower",0,0,0,1.1,1.1,4),d("sandbags",0,2.6,0,1.6,.4,1.2),this.dyn.push({kind:"tower",x:n,z:i});break}case"pines":{for(let g=0;g<3;g++){let x=(s()-.5)*8,m=(s()-.5)*8;d("pines",x,m,s()*6,0,0,0,.85+s()*.3),this.circle(...u(x,m),.6)}break}case"fence":{d("metalfence",-2,0,0,2,.12,2.9),d("metalfence",2,0,0,2,.12,2.9),d("container_small",0,2.4,0,1.6,1.25,2.6);break}case"cityblock":{let g=s(),x=g<.4?"building_a":g<.8?"building_big":"townhouse",m=x==="townhouse"?5.2:x==="building_big"?4.7:4.5,p=x==="townhouse"?3.6:x==="building_big"?4.4:3.7;if(d(x,0,0,0,m,p,7,x==="townhouse"?.75:1),s()<.85){let[M,v]=u((s()-.5)*m,p+.4);(this.signs||(this.signs=[])).push({x:M,z:v,y:2.9+s()*.8,ry:l,w:2.8+s()*1.6})}s()<.5&&d("container_small",m-1,p+1.6,0,1.6,1.25,2.6,.8);break}case"barricade":{d("barrierL",-2.1,0,0,2,.35,3.1),d("barrier1",2.2,.6,.3,.95,.33,.6),d("sandbags_small",0,1.6,0,.9,.35,1.1),d("expbarrel",3.2,-1.2,0);break}case"jungle":{for(let g=0;g<2;g++){let x=(s()-.5)*8,m=(s()-.5)*8;d(s()<.5?"palm":"palm2",x,m,s()*6,.35,.35,3,.85+s()*.25)}for(let g=0;g<3;g++){let x=(s()-.5)*7,m=(s()-.5)*7;d("bush",x,m,s()*6,0,0,0,1+s()*.6)}d("rocklarge",2.5,-2,s()*6,1.3,1.3,2.2,.5+s()*.15);break}case"camp":{d("tent",0,0,0,3.4,1.6,2.4),d("sandbags",0,3.4,0,1.6,.4,1.2),d("crate1",-4.2,1.2,.3,.55,.55,1.1),d("barrel",4.2,1.5,0),this.circle(...u(4.2,1.5),.45),d("palm",-4,-3,s()*6,.35,.35,3,.95);break}case"roadside":{s()<.5?d("barrier1",0,0,s()<.5?0:Math.PI/2,.95,.33,.6):d("expbarrel",0,0,s()*6);break}default:break}}update(e,t,n,i){this.sun.position.set(n+this.sunOff.x,this.sunOff.y,i+this.sunOff.z),this.sun.target.position.set(n,0,i),this.sun.target.updateMatrixWorld()}};var Z=r=>document.getElementById(r),dp={elim:"i-cross",sabotage:"i-bomb",rescue:"i-person",capture:"i-flag",armor:"i-tank",survival:"i-shield"},Cv=["menu","modes","campaign","brief","armory","daily","settings","credits"],Iv=r=>`<svg viewBox="0 0 24 24"><use href="#i-star" fill="${r?"url(#gg)":"rgba(255,255,255,.18)"}"/></svg>`,Cu=r=>{let e=2166136261;for(let t of r)e^=t.charCodeAt(0),e=Math.imul(e,16777619);return e>>>0},ol=class{constructor(e,t){this.save=e,this.audio=t,this.cur="splash",this.actions={},this.thTab=0,this.armTab="w",this.armSel=null,this.adOk=!1,this.adCd=0,this.trial=null,this.skinTrial=null,this.touch=ua,document.body.classList.toggle("touch",this.touch);try{document.body.classList.toggle("touchdev",window.matchMedia&&matchMedia("(pointer:coarse)").matches||"ontouchstart"in window||navigator.maxTouchPoints>0)}catch{}this.lastHud={},this.feedN=0,this.ensureDaily(),this.bind()}get S(){return this.save.data}show(e){document.querySelectorAll(".scr").forEach(t=>t.classList.toggle("show",t.id===e)),this.cur=e,Z("topbar").classList.toggle("hide",!Cv.includes(e)||e==="settings"||e==="credits"),this.refreshTop(),this.onScreen&&this.onScreen(e)}hideScreens(){document.querySelectorAll(".scr").forEach(e=>e.classList.remove("show")),this.cur="none",Z("topbar").classList.add("hide")}setLoad(e,t){Z("loadbar").firstElementChild.style.width=Math.round(e*100)+"%",t&&(Z("loadtxt").textContent=t)}click(){this.audio.init(),this.audio.play("click")}refreshTop(){Z("coinTxt").textContent=gn(this.S.coins);let e=ms(this.S.xp);Z("rkName").textContent=`${e.r} \xB7 ${e.title}`,Z("rkXp").style.width=Math.round(e.cur/e.need*100)+"%",Z("dailyDot").classList.toggle("hide",!this.dailyState().can)}totalStars(){return Object.values(this.S.stars).reduce((e,t)=>e+t,0)}bind(){let e=(i,s)=>Z(i).addEventListener("click",a=>{this.click(),s(a)});e("bPlay",()=>this.openModes()),e("bArmory",()=>this.openArmory("menu")),e("bDaily",()=>this.openDaily()),e("dailyOpCard",()=>this.startDaily()),e("bSettings",()=>this.openSettings(this.cur)),e("mCamp",()=>this.openCampaign()),e("mSurv",()=>this.actions.startMission({mode:"survival",mission:{...tn[0],t:this.S.lastTheater||0,seed:999,obj:"survival",name:"LAST STAND",exfil:0,time:0,diff:1,types:["rifle"]}})),e("mDaily",()=>this.startDaily()),document.querySelectorAll("[data-back]").forEach(i=>i.addEventListener("click",()=>{this.click();let s=i.dataset.back;s==="campaign"?this.openCampaign():s==="modes"?this.openModes():s==="settings"?this.openSettings(this.setBack):this.openMenu()})),e("bfGo",()=>this.actions.startMission({mode:"campaign",mission:this.briefM})),e("bfArm",()=>this.openArmory("brief")),e("armBack",()=>{this.armBack==="brief"?this.openBrief(this.briefM):this.armBack==="fail"?this.show("fail"):this.openMenu()}),document.querySelectorAll("#armTabs .tab").forEach(i=>i.addEventListener("click",()=>{this.click(),this.armTab=i.dataset.t,this.armSel=null,this.renderArmory()})),e("bClaim",()=>this.claimDaily()),e("bAdCoins",()=>this.adCoins()),e("bSetBack",()=>{this.setBack==="pause"?this.show("pause"):this.openMenu()}),e("bCredits",()=>this.show("credits")),e("bResume",()=>this.actions.resume()),e("bRestart",()=>this.actions.restart()),e("bQuit",()=>this.actions.quit()),e("bPSet",()=>this.openSettings("pause")),e("pauseBtn",()=>this.actions.pause()),e("rsNext",()=>this.actions.next()),e("rsRetry",()=>this.actions.restart()),e("rsMenu",()=>this.actions.toMenu()),e("rsDouble",()=>this.actions.doubleReward()),e("flRetry",()=>this.actions.restart()),e("flMenu",()=>this.actions.toMenu()),e("flArm",()=>this.openArmory("fail")),e("flRevive",()=>this.actions.revive());let t=this.S.settings,n=(i,s,a)=>{let o=Z(i),l=()=>o.querySelectorAll("span").forEach(c=>c.classList.toggle("on",a(c.dataset.v)===t[s]));o.querySelectorAll("span").forEach(c=>c.addEventListener("click",()=>{this.click(),t[s]=a(c.dataset.v),this.save.save(),l(),this.actions.settings&&this.actions.settings()})),l()};n("sQual","quality",i=>i),n("sShake","shake",i=>i==="1"),n("sAim","aimAssist",i=>i==="1"),Z("sSfx").value=t.sfx,Z("sMus").value=t.music,Z("sSfx").addEventListener("input",i=>{t.sfx=+i.target.value,this.save.save(),this.actions.settings&&this.actions.settings()}),Z("sMus").addEventListener("input",i=>{t.music=+i.target.value,this.save.save(),this.actions.settings&&this.actions.settings()})}openMenu(){this.show("menu"),this.actions.menuView&&this.actions.menuView("menu");let e=this.dailyOp();Z("dOpName").textContent="OP "+e.m.name,Z("dOpMod").textContent=e.mod.name+" \xB7 "+(this.S.dailyOp.day===Kn()&&this.S.dailyOp.done?"COMPLETED":"x2 REWARD")}openModes(){let e=this.totalStars();Z("mCampMeta").textContent=`\u2605 ${e} / ${tn.length*3}`,Z("mSurvMeta").textContent=`BEST WAVE ${this.S.best.wave}`;let t=this.dailyOp();Z("mDailyMeta").textContent=`${t.mod.name}${this.S.dailyOp.day===Kn()&&this.S.dailyOp.done?" \xB7 DONE":""}`,this.show("modes")}openSettings(e){this.setBack=e==="pause"?"pause":"menu",this.renderCredits(),this.show("settings")}renderCredits(){this.credDone||(this.credDone=!0,fetch("CREDITS.json").then(e=>e.json()).then(e=>{Z("credList").innerHTML='<p style="margin-bottom:8px">Game design, code &amp; art direction: Q\u0259dir Bayramov.</p>'+e.map(t=>`<div>${t.title} \u2014 ${t.author} (${t.licence})</div>`).join("")+'<p style="margin-top:8px">Fonts: Black Ops One, Rajdhani (SIL Open Font License). Engine: three.js (MIT). Textures: Poly Haven (CC0). Sounds: OpenGameArt (CC0).</p>'}).catch(()=>{}))}unlocked(e){if(e===0)return!0;let t=tn[e];return this.totalStars()<Tn[t.t].stars?!1:(this.S.stars[tn[e-1].id]||0)>0||t.i===0&&this.totalStars()>=Tn[t.t].stars}openCampaign(){this.thTab=this.S.lastTheater||0,this.renderCampaign(),this.show("campaign")}renderCampaign(){let e=Tn[this.thTab],t=this.totalStars();Z("thName").textContent=e.name,Z("thSub").textContent=e.sub,Z("thTabs").innerHTML=Tn.map((s,a)=>`<div class="tab ${a===this.thTab?"on":""} ${t<s.stars?"lock":""}" data-i="${a}">${t<s.stars?'<svg style="width:12px;height:12px;fill:#ccc"><use href="#i-lock"/></svg> ':""}${s.name}${t<s.stars?` \xB7 \u2605${s.stars}`:""}</div>`).join(""),Z("thTabs").querySelectorAll(".tab").forEach(s=>s.addEventListener("click",()=>{this.click(),this.thTab=+s.dataset.i,this.renderCampaign()}));let n=tn.filter(s=>s.t===this.thTab),i=!1;Z("mGrid").innerHTML=n.map(s=>{let a=this.S.stars[s.id]||0,o=this.unlocked(s.n),l=o?"":"locked";return o&&!a&&!i&&(l+=" next",i=!0),`<div class="mnode panel ${l}" data-n="${s.n}"><div class="n">MISSION ${s.i+1}</div><div class="nm metal">${s.name}</div><div class="ob"><svg><use href="#${dp[s.obj]}"/></svg>${_r[s.obj].name}</div><div class="stars">${[0,1,2].map(c=>Iv(c<a)).join("")}</div></div>`}).join(""),Z("mGrid").querySelectorAll(".mnode").forEach(s=>s.addEventListener("click",()=>{this.click(),this.openBrief(tn[+s.dataset.n])}))}openBrief(e){this.briefM=e;let t=Tn[e.t];Z("bfTheater").textContent=`${t.name} \xB7 MISSION ${e.i+1}`,Z("bfName").textContent="OP "+e.name,Z("bfObj").textContent=_r[e.obj].name,Z("bfIcon").setAttribute("href","#"+dp[e.obj]),Z("bfText").textContent=_r[e.obj].brief+" Then reach the extraction chopper before it leaves.",Z("bfReward").innerHTML=`<span class="coin" style="vertical-align:-2px"></span> ${e.reward}+`,Z("bfPar").textContent=qi(e.par);let n=Wt.find(i=>i.id===(this.trial||this.S.weapon));Z("bfLoad").textContent=(n?n.name:"")+(this.trial?" (TRIAL)":""),this.show("brief")}dailyOp(){let e=Kn(),t=fs(Cu(e)),n=tn.filter(a=>a.n>=2&&a.n<20),i=n[Math.floor(t()*n.length)],s=Gh[Math.floor(t()*Gh.length)];return{m:{...i,id:"daily",reward:i.reward*2,seed:Cu(e)%1e5},mod:s}}startDaily(){let e=this.dailyOp();this.actions.startMission({mode:"daily",mission:e.m,mod:e.mod,seed:e.m.seed})}dailyState(){let e=this.S.daily,t=Kn(),n=Yf(e.last,t);return{can:e.last!==t,streak:n===1||n===0?e.streak:0}}ensureDaily(){let e=this.S.challenges,t=Kn();if(e.day!==t){let n=fs(Cu("c"+t)),i=Vh.slice(),s=[];for(let a=0;a<3;a++){let o=i.splice(Math.floor(n()*i.length),1)[0],l=Math.floor(n()*3);s.push({id:o.id,n:o.n[l],reward:o.reward[l],prog:0,claimed:!1})}this.S.challenges={day:t,list:s},this.save.save()}}chalProgress(e,t,n="add"){this.ensureDaily();for(let i of this.S.challenges.list)i.id!==e||i.claimed||(i.prog=n==="max"?Math.max(i.prog,t):i.prog+t)}openDaily(){this.ensureDaily(),this.renderDaily(),this.show("daily")}renderDaily(){let e=this.dailyState(),t=e.can?e.streak%7:(this.S.daily.streak-1+7)%7;Z("days").innerHTML=Hh.map((n,i)=>`<div class="day ${i<t||!e.can&&i===t?"got":""} ${e.can&&i===t?"now":""}"><div style="font-size:12px;color:#8fa1b4">DAY ${i+1}</div><div style="display:flex;align-items:center;justify-content:center;gap:4px"><span class="coin"></span>${n}</div></div>`).join(""),Z("bClaim").disabled=!e.can,Z("bClaim").textContent=e.can?"CLAIM":"COME BACK TOMORROW",Z("bAdCoins").disabled=!this.adOk||this.adCd>performance.now(),Z("bAdCoins").innerHTML='FREE <span class="coin" style="margin:0 3px"></span>150',Z("chals").innerHTML=this.S.challenges.list.map((n,i)=>{let s=Vh.find(o=>o.id===n.id),a=n.prog>=n.n;return`<div class="chal"><div class="tx">${s.text.replace("{n}",n.n)}<div class="pb"><i style="width:${Math.min(100,n.prog/n.n*100)}%"></i></div></div><div style="font-weight:700;color:#ffd77a;display:flex;align-items:center;gap:4px"><span class="coin"></span>${n.reward}</div><button class="btn small ${a&&!n.claimed?"":"dark"}" data-c="${i}" ${a&&!n.claimed?"":"disabled"}>${n.claimed?"DONE":a?"CLAIM":Math.min(n.prog,n.n)+"/"+n.n}</button></div>`}).join(""),Z("chals").querySelectorAll("button").forEach(n=>n.addEventListener("click",()=>{let i=this.S.challenges.list[+n.dataset.c];i.prog>=i.n&&!i.claimed&&(i.claimed=!0,this.S.coins+=i.reward,this.save.save(),this.audio.play("buy"),this.renderDaily(),this.refreshTop())}))}claimDaily(){let e=this.dailyState();if(!e.can)return;let t=Hh[e.streak%7];this.S.coins+=t,this.S.daily={last:Kn(),streak:e.streak+1},this.save.save(),this.audio.play("levelup"),this.renderDaily(),this.refreshTop()}async adCoins(){if(!this.adOk)return;await this.actions.ad("rewarded")?(this.S.coins+=150,this.save.save(),this.audio.play("buy"),this.adCd=performance.now()+18e4):this.toast("AD NOT AVAILABLE","red"),this.renderDaily(),this.refreshTop(),this.cur==="armory"&&this.renderArmory()}openArmory(e){this.armBack=e,this.armSel=null,this.renderArmory(),this.show("armory")}renderArmory(){document.querySelectorAll("#armTabs .tab").forEach(i=>i.classList.toggle("on",i.dataset.t===this.armTab));let e=this.S,t=ms(e.xp).r,n;this.armTab==="w"?n=Wt.map(i=>({id:i.id,name:i.name,price:i.price,owned:e.weapons[i.id]!==void 0,eq:e.weapon===i.id,lock:t<i.rank,sub:i.cls})):this.armTab==="s"?n=yi.map(i=>({id:i.id,name:i.name,price:i.price,owned:e.skins.includes(i.id),eq:e.skin===i.id,sw:`linear-gradient(90deg,#${i.body.toString(16).padStart(6,"0")} 0 60%,#${i.dark.toString(16).padStart(6,"0")} 60%)`})):n=ps.map(i=>({id:i.id,name:i.name,price:i.price,owned:e.tracers.includes(i.id),eq:e.tracer===i.id,sw:`linear-gradient(90deg,transparent,rgb(${i.color.map(s=>Math.round(s*255)).join(",")}),transparent)`})),this.armSel||(this.armSel=(n.find(i=>i.eq)||n[0]).id),Z("armList").innerHTML=n.map(i=>`<div class="item ${i.id===this.armSel?"sel":""}" data-id="${i.id}">${i.eq?'<span class="eq">EQUIPPED</span>':""}<div class="nm">${i.name}</div>${i.sw?`<div class="sw" style="background:${i.sw}"></div>`:`<div style="font-size:12px;color:#8fa1b4;letter-spacing:.1em">${i.sub}</div>`}<div class="pr">${i.owned?'<span style="color:#9fb0c2">OWNED</span>':i.lock?'<svg style="width:14px;height:14px;fill:#9fb0c2"><use href="#i-lock"/></svg><span style="color:#9fb0c2">RANK '+Wt.find(s=>s.id===i.id).rank+"</span>":`<span class="coin"></span>${gn(i.price)}`}</div></div>`).join(""),Z("armList").querySelectorAll(".item").forEach(i=>i.addEventListener("click",()=>{this.click(),this.armSel=i.dataset.id,this.renderArmory()})),this.renderDet(n.find(i=>i.id===this.armSel))}renderDet(e){let t=this.S,n=Z("armDet"),i=`<div class="sub">${this.armTab==="w"?"WEAPON":this.armTab==="s"?"OPERATOR":"TRACER ROUNDS"}</div><h2 class="title gold" style="font-size:clamp(24px,4vmin,40px)">${e.name}</h2>`,s="";if(this.armTab==="w"){let h=Wt.find(g=>g.id===e.id),u=t.weapons[h.id]||0,d=Ko(h,u),f=[["DAMAGE",Math.min(1,d.dmg*h.pellets/170)],["FIRE RATE",Math.min(1,d.rpm/950)],["RANGE",Math.min(1,h.range/60)],["MAGAZINE",Math.min(1,d.mag/40)],["HANDLING",Math.min(1,(h.move||1)*(1-h.kick*.5))]];if(i+=`<div style="color:#9fb0c2;font-weight:700;letter-spacing:.15em">${h.cls}</div><div class="statl">${f.map(([g,x])=>`<span>${g}</span><div class="bar"><i style="width:${Math.round(x*100)}%"></i></div>`).join("")}</div>`,e.owned&&(i+=`<div style="display:flex;align-items:center;gap:10px;font-weight:700;letter-spacing:.15em;color:#9fb0c2">UPGRADES <div class="upg">${[0,1,2].map(g=>`<i class="${g<u?"on":""}"></i>`).join("")}</div></div>`),!e.owned)e.lock?s+=`<button class="btn" disabled>RANK ${h.rank} REQUIRED</button>`:s+=`<button class="btn" id="aBuy" ${t.coins<h.price?"disabled":""}>BUY <span class="coin" style="margin:0 4px"></span>${gn(h.price)}</button>`,s+=`<button class="btn dark ad" id="aTry" ${this.adOk?"":"disabled"}>${this.trial===h.id?"TRIAL READY":"TRY 1 MISSION"}</button>`;else if(e.eq||(s+='<button class="btn" id="aEq">EQUIP</button>'),u<3){let g=zh(h,u);s+=`<button class="btn ${e.eq?"":"dark"}" id="aUp" ${t.coins<g?"disabled":""}>UPGRADE <span class="coin" style="margin:0 4px"></span>${gn(g)}</button>`}else s+='<div style="color:#ffd77a;font-weight:700;letter-spacing:.2em">FULLY UPGRADED</div>'}else if(this.armTab==="s"){let h=yi.find(u=>u.id===e.id);i+=`<p style="color:#c9d4df">${h.desc}</p>`+(h.perkTxt?`<div style="color:#ffd77a;font-weight:700;letter-spacing:.15em">PERK \xB7 ${h.perkTxt}</div>`:""),s+=e.owned?e.eq?'<div style="color:#5dff8f;font-weight:700;letter-spacing:.2em">EQUIPPED</div>':'<button class="btn" id="aEq">EQUIP</button>':`<button class="btn" id="aBuy" ${t.coins<h.price?"disabled":""}>BUY <span class="coin" style="margin:0 4px"></span>${gn(h.price)}</button>`,!e.owned&&h.perk&&(s+=`<button class="btn dark ad" id="aTryS" ${this.adOk?"":"disabled"}>${this.skinTrial===h.id?"TRIAL READY":"TRY 1 MISSION"}</button>`)}else{let h=ps.find(u=>u.id===e.id);i+=`<div style="height:14px;background:linear-gradient(90deg,transparent,rgb(${h.color.map(u=>Math.round(u*255)).join(",")}),transparent);box-shadow:0 0 20px rgb(${h.color.map(u=>Math.round(u*255)).join(",")})"></div><p style="color:#c9d4df">Custom tracer rounds for every weapon${h.big?", with heavier glowing bolts":""}.</p>`,s+=e.owned?e.eq?'<div style="color:#5dff8f;font-weight:700;letter-spacing:.2em">EQUIPPED</div>':'<button class="btn" id="aEq">EQUIP</button>':`<button class="btn" id="aBuy" ${t.coins<h.price?"disabled":""}>BUY <span class="coin" style="margin:0 4px"></span>${gn(h.price)}</button>`}i+=`<div class="btnrow" style="justify-content:flex-start;margin-top:auto">${s}</div><button class="btn dark small ad" id="aFree" ${this.adOk&&this.adCd<performance.now()?"":"disabled"} style="align-self:flex-start">FREE <span class="coin" style="margin:0 4px"></span>150</button>`,n.innerHTML=i;let a=(h,u)=>{let d=document.getElementById(h);d&&d.addEventListener("click",()=>u())};a("aBuy",()=>this.buy(e)),a("aEq",()=>this.equip(e)),a("aUp",()=>this.upgrade(e)),a("aFree",()=>this.adCoins()),a("aTryS",async()=>{if(!this.adOk)return;await this.actions.ad("rewarded")&&(this.skinTrial=e.id,this.toast("TRIAL OPERATOR READY FOR NEXT MISSION","gold")),this.renderArmory()}),a("aTry",async()=>{if(!this.adOk)return;await this.actions.ad("rewarded")&&(this.trial=e.id,this.toast("TRIAL WEAPON READY FOR NEXT MISSION","gold")),this.renderArmory()});let o=this.S,l=this.armTab==="s"?e.id:o.skin,c=this.armTab==="w"?e.id:o.weapon;this.actions.preview&&this.actions.preview(l,Wt.find(h=>h.id===c).model)}buy(e){let t=this.S;if(this.armTab==="w"){let n=Wt.find(i=>i.id===e.id);if(t.coins<n.price)return;t.coins-=n.price,t.weapons[n.id]=0,t.weapon=n.id}else if(this.armTab==="s"){let n=yi.find(i=>i.id===e.id);if(t.coins<n.price)return;t.coins-=n.price,t.skins.push(n.id),t.skin=n.id}else{let n=ps.find(i=>i.id===e.id);if(t.coins<n.price)return;t.coins-=n.price,t.tracers.push(n.id),t.tracer=n.id}this.save.save(),this.audio.play("buy"),this.renderArmory(),this.refreshTop()}equip(e){let t=this.S;this.armTab==="w"?t.weapon=e.id:this.armTab==="s"?t.skin=e.id:t.tracer=e.id,this.save.save(),this.audio.play("pick"),this.renderArmory()}upgrade(e){let t=this.S,n=Wt.find(a=>a.id===e.id),i=t.weapons[n.id]||0;if(i>=3)return;let s=zh(n,i);t.coins<s||(t.coins-=s,t.weapons[n.id]=i+1,this.save.save(),this.audio.play("levelup"),this.renderArmory(),this.refreshTop())}hudOn(e){Z("hud").classList.toggle("hide",!e),Z("touch").classList.toggle("hide",!e||!this.touch),Z("xh").style.display=e?"block":"none",Z("ind").classList.toggle("hide",!e)}missionCard(e){let t=e.m,n=Z("card");n.classList.remove("on"),n.offsetWidth,Z("cd1").textContent=e.mode==="survival"?"CRASH SITE":e.mode==="daily"?"DAILY OPERATION":Tn[t.t].name+" \xB7 OPERATION",Z("cd2").textContent=e.mode==="survival"?"LAST STAND":t.name,Z("cd3").textContent=e.mode==="survival"?"HOLD THE LINE":_r[t.obj].name+(e.mod?" \xB7 "+e.mod.name:""),n.classList.add("on")}objectiveBanner(e){this.toast(e.objective==="survival"?"SURVIVE AS LONG AS YOU CAN":_r[e.objective].brief.toUpperCase().replace(/\.$/,""),"gold")}exfilBanner(e){this.toast("OBJECTIVE COMPLETE","green"),setTimeout(()=>this.toast("EXFIL CHOPPER INBOUND \u2014 REACH THE GREEN SMOKE","green"),700)}waveBanner(e){let t=Z("card");t.classList.remove("on"),t.offsetWidth,Z("cd1").textContent="INCOMING",Z("cd2").textContent="WAVE "+e,Z("cd3").textContent="HOLD THE CRASH SITE",t.classList.add("on")}toast(e,t="gold"){let n={gold:"#ffc93c",green:"#5dff8f",blue:"#53b6ff",red:"#ff4a3a"}[t]||"#ffc93c",i=document.createElement("div");i.textContent=e,i.style.borderColor=n,i.style.color=n;let s=Z("toast");for(s.appendChild(i);s.children.length>3;)s.removeChild(s.firstChild);setTimeout(()=>i.remove(),2300)}killfeed(e,t,n){let i=Z("feed"),s=document.createElement("div");for(s.innerHTML=`${t==="grenade"?"GRENADE ":t==="strike"?"AIR STRIKE ":t==="explosive"?"EXPLOSIVE ":""}<span style="color:#ff8a6a">${e.toUpperCase()}</span> ELIMINATED`,i.appendChild(s);i.children.length>4;)i.removeChild(i.firstChild);if(setTimeout(()=>s.remove(),3e3),n>=2){let a=Z("combo");a.textContent=["","","DOUBLE KILL","TRIPLE KILL","MULTI KILL","RAMPAGE","UNSTOPPABLE"][Math.min(n,6)]+(n>6?" x"+n:""),a.classList.remove("pop"),a.offsetWidth,a.classList.add("pop"),this.audio.play("combo",1,1+n*.08)}}hitmarker(e){let t=Z("hm");t.classList.toggle("kill",e),t.classList.remove("on"),t.offsetWidth,t.classList.add("on"),this.audio.play("hit",e?1:.5)}dmgNum(e,t,n,i,s){if(!this.project)return;let a=this.project(e,t,n);if(!a)return;let o=document.createElement("span");o.textContent=Math.round(i),s&&(o.className="c"),o.style.left=a[0]+(Math.random()-.5)*20+"px",o.style.top=a[1]+"px";let l=Z("dmg");l.appendChild(o),l.children.length>24&&l.removeChild(l.firstChild),setTimeout(()=>o.remove(),800)}hurt(){let e=Z("hurt");e.style.transition="none",e.style.opacity="1",e.offsetWidth,e.style.transition="opacity .5s",e.style.opacity="0"}hud(e){let t=e.p,n=this.lastHud;if(!t)return;let i=Math.max(0,t.hp/t.maxHp);n.hp!==Math.round(i*200)&&(n.hp=Math.round(i*200),Z("hpBar").style.width=i*100+"%",Z("hpLag").style.width=i*100+"%",Z("hpBar").classList.toggle("low",i<.35),Z("hpTxt").textContent=Math.ceil(t.hp),Z("vig").style.boxShadow=`inset 0 0 ${i<.35?180:120}px rgba(255,0,0,${i<.35?.45*(1-i/.35):0})`);let s=`${t.ammo}|${t.L.st.mag}|${t.reloadT>0}`;n.am!==s&&(n.am=s,Z("ammoTxt").innerHTML=`${t.ammo} <small>/ ${t.L.st.mag}</small>`,Z("rlTxt").classList.toggle("hide",!(t.reloadT>0)),Z("wName").textContent=t.L.w.name+(this.trialActive?" \xB7 TRIAL":""));let a=e.coinsRun;n.c!==a&&(n.c=a,Z("hudCoinTxt").textContent=gn(a));let o="",l="",c="",h=!1,u=e.phase==="exfil";if(u)o="EXFIL",l="REACH THE CHOPPER",c=qi(e.timer),h=e.timer<10;else switch(e.objective){case"elim":o="ELIMINATE HOSTILES",l=`${e.alive??"-"} LEFT`;break;case"sabotage":o="SABOTAGE TARGETS",l=`${e.targetsLeft??e.targets.length} LEFT`,c=qi(e.timer),h=e.timer<20;break;case"capture":o="CAPTURE ZONES",l=`${e.zonesLeft??3} LEFT`,c=qi(e.timer),h=e.timer<20;break;case"rescue":o="RESCUE THE AGENT",l="FIND HER";break;case"armor":o="DESTROY THE TANK",l=e.tank?Math.ceil(e.tank.hp/e.tank.maxHp*100)+"% ARMOR":"";break;case"survival":o=e.spawnQ>0||(e.alive||0)>0?"WAVE "+e.wave:"NEXT WAVE",l=`${e.kills} KILLS`;break;default:break}let d=o+l+c+h+u;n.o!==d&&(n.o=d,Z("o1").textContent=o,Z("o2").textContent=l,Z("oTm").textContent=c,Z("oTm").classList.toggle("warn",h),Z("objp").classList.toggle("exfil",u));let f=Math.max(0,t.gCd/.8),g=Math.max(0,t.rollCd/1.1),x=`${t.grenades}|${f.toFixed(1)}|${g.toFixed(1)}|${t.strike.toFixed(2)}`;if(n.ab!==x){n.ab=x;for(let[m,p]of[["abG","abGc"],["tbG","tbGc"]])Z(p).textContent=t.grenades,Z(m).querySelector(".cd").style.setProperty("--p",(t.grenades?f*100:100)+"%");for(let m of["abR","tbR"])Z(m).querySelector(".cd").style.setProperty("--p",g*100+"%");for(let m of["abS","tbS"])Z(m).querySelector(".cd").style.setProperty("--p",(1-t.strike)*100+"%"),Z(m).classList.toggle("ready",t.strike>=1)}}indicators(e,t,n,i){let s=Z("ind"),a=e.markers();for(this.pool=this.pool||[];this.pool.length<a.length;){let m=document.createElement("div");m.className="mk",m.innerHTML='<div class="d"><svg><use href="#i-cross"/></svg></div><span></span><div class="pb"><i></i></div><div class="ar"></div>',s.appendChild(m),this.pool.push(m)}let o={lz:"#5dff8f",target:"#ff5a44",zone:"#ffc93c",hostage:"#ffd77a",tank:"#ff5a44"},l={lz:"i-heli",target:"i-bomb",zone:"i-flag",hostage:"i-person",tank:"i-tank"};for(let m=0;m<this.pool.length;m++){let p=this.pool[m];if(m>=a.length){p.style.display="none";continue}let M=a[m],v=t(M.x,M.y,M.z);p.style.display="flex",p.style.color=o[M.kind];let _=p.querySelector("use");_.getAttribute("href")!=="#"+l[M.kind]&&_.setAttribute("href","#"+l[M.kind]);let P=Math.round(Math.hypot(M.x-e.p.x,M.z-e.p.z));p.children[1].textContent=M.label+" "+P+"m";let E=p.children[2];E.style.display=M.prog!==void 0?"block":"none",M.prog!==void 0&&(E.firstChild.style.width=Math.round(M.prog*100)+"%");let R=46,A=v[0],S=v[1],y=!v[2]||A<R||S<R+40||A>n-R||S>i-R,C=p.children[3];if(y){let F=n/2,k=i/2,O=A-F,G=S-k;v[2]||(O=-O,G=-G);let B=Math.min((n/2-R)/Math.abs(O||.001),(i/2-R-30)/Math.abs(G||.001));A=F+O*B,S=k+G*B,C.style.display="block";let J=Math.atan2(G,O);C.style.transform=`translate(${Math.cos(J)*30}px,${Math.sin(J)*30}px) rotate(${J+Math.PI/2}rad)`,C.style.left="9px",C.style.top="10px"}else C.style.display="none";p.style.left=A+"px",p.style.top=S+"px",p.classList.toggle("off",y)}let c=Z("mini"),h=c.getContext("2d"),u=c.width,d=u/(Ae*2);if(h.clearRect(0,0,u,u),h.fillStyle="rgba(20,30,40,.55)",h.fillRect(0,0,u,u),!this.miniBg||this.miniBgFor!==e.world){this.miniBgFor=e.world;let m=document.createElement("canvas");m.width=m.height=u;let p=m.getContext("2d");p.fillStyle="rgba(200,210,220,.5)";let M=Ae*2/.5;for(let v=0;v<M;v+=2)for(let _=0;_<M;_+=2)e.world.solid[v*M+_]&&p.fillRect(_*.5*d,v*.5*d,1.6,1.6);this.miniBg=m}h.drawImage(this.miniBg,0,0);let f=(m,p)=>[(m+Ae)*d,(p+Ae)*d];h.fillStyle="#ff4a3a";for(let m of e.enemies){if(m.dead||m.st!=="combat"&&Math.hypot(m.x-e.p.x,m.z-e.p.z)>26)continue;let[p,M]=f(m.x,m.z);h.fillRect(p-2,M-2,4,4)}for(let m of a){let[p,M]=f(m.x,m.z);h.fillStyle=o[m.kind],h.beginPath(),h.arc(p,M,4.5,0,6.29),h.fill()}let[g,x]=f(e.p.x,e.p.z);h.save(),h.translate(g,x),h.rotate(-e.p.aim+Math.PI),h.fillStyle="#53d6ff",h.beginPath(),h.moveTo(0,-6),h.lineTo(4.5,5),h.lineTo(-4.5,5),h.closePath(),h.fill(),h.restore()}showResult(e,t){Z("rsSub").textContent=e.mode==="daily"?"DAILY OP COMPLETE":"MISSION COMPLETE",Z("rsTitle").textContent="EXTRACTED";let n=Z("rsStars").querySelectorAll("svg");n.forEach(i=>i.classList.remove("on")),Z("rsStars").style.display=e.mode==="campaign"?"flex":"none",t.stars.forEach((i,s)=>{i&&setTimeout(()=>{n[s].classList.add("on"),this.audio.play("pick",1)},450+s*380)}),Z("rsList").innerHTML=t.lines.map(([i,s])=>`<div><span>${i}</span><span>${s}</span></div>`).join(""),Z("rsDouble").classList.toggle("hide",!this.adOk),Z("rsDouble").disabled=!1,Z("rsDouble").innerHTML=`DOUBLE REWARD (+${t.total})`,Z("rsNext").classList.toggle("hide",e.mode!=="campaign"||e.mission.n>=tn.length-1),this.show("result"),this.refreshTop()}showFail(e,t,n){let i={kia:["K.I.A.","You were taken down."],time:["OUT OF TIME","The operation window closed."],exfil:["MISSED EXFIL","The chopper had to leave without you."],hostage:["AGENT LOST","The agent did not survive."]}[e.reason]||["MISSION FAILED",""];e.mode==="survival"?(Z("flSub").textContent="LAST STAND OVER",Z("flTitle").textContent="WAVE "+e.wave,Z("flText").textContent=e.wave>t.prevBest?"NEW BEST WAVE!":"Best wave: "+t.prevBest):(Z("flSub").textContent="MISSION FAILED",Z("flTitle").textContent=i[0],Z("flText").textContent=i[1]),Z("flRevive").classList.toggle("hide",!n),Z("flRevive").innerHTML="REVIVE AND CONTINUE",Z("flList").innerHTML=t.lines.map(([s,a])=>`<div><span>${s}</span><span>${a}</span></div>`).join(""),this.show("fail"),this.refreshTop()}};var bi=[0,0],Pv=new vt({color:16762938,metalness:1,roughness:.22,emissive:6963712,emissiveIntensity:.6});function Lv(){let r=document.createElement("canvas");r.width=r.height=64;let e=r.getContext("2d");e.fillStyle="#f4f4f2",e.fillRect(0,0,64,64),e.fillStyle="#d42a2a",e.fillRect(24,10,16,44),e.fillRect(10,24,44,16),e.strokeStyle="#999",e.lineWidth=3,e.strokeRect(1,1,62,62);let t=new Bn(r);return t.colorSpace=dt,t}function _a(r){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.strokeStyle=r,t.lineWidth=10,t.beginPath(),t.arc(128,128,118,0,6.29),t.stroke(),t.setLineDash([18,14]),t.lineWidth=5,t.beginPath(),t.arc(128,128,100,0,6.29),t.stroke();let n=t.createRadialGradient(128,128,30,128,128,128);return n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(1,r.replace("1)","0.25)")),t.fillStyle=n,t.beginPath(),t.arc(128,128,120,0,6.29),t.fill(),new Bn(e)}var Dv=[2,5,10,13,18,21,26,31,33];function fp(r,e,t){let n=t||r.userData;n.rm&&(n.rm.rotation.y+=e*26),n.rt&&(n.rt.rotation.x+=e*38)}var ll=class{constructor(e){Object.assign(this,e),this.world=new al(this.scene,this.renderer),this.state="menu",this.time=0,this.slowT=0,this.ents=new yt,this.scene.add(this.ents),this.enemies=[],this.bullets=[],this.grenades=[],this.pickups=[],this.targets=[],this.zones=[],this.barrels=[],this.strikes=[],this.shells=[],this.coinGeo=new sa(.32,.32,.07,18),this.coinGeo.rotateX(Math.PI/2),this.medMat=new vt({map:Lv(),roughness:.6}),this.medGeo=new en(.6,.4,.6),this.zoneTex={blue:_a("rgba(80,170,255,1)"),red:_a("rgba(255,80,60,1)"),green:_a("rgba(90,255,140,1)"),gold:_a("rgba(255,200,80,1)")},this.laserMat=new it({color:16722474,transparent:!0,opacity:.7,blending:Qt,depthWrite:!1,toneMapped:!1}),this.laserGeo=new en(.04,.04,1),this.laserGeo.translate(0,0,.5),this.warnTex=_a("rgba(255,60,40,1)"),this.camMode="follow",this.cam={x:0,z:0,h:1}}clearEnts(){for(let e of[...this.ents.children])this.ents.remove(e);this.enemies.length=0,this.bullets.length=0,this.grenades.length=0,this.pickups.length=0,this.targets.length=0,this.zones.length=0,this.barrels.length=0,this.strikes.length=0,this.shells.length=0,this.fx.clearEmitters(),this.tank=null,this.gunship=null,this.gsT=-1,this.hostage=null,this.heli=null,this.lz=null,this.wreck=null,this.audio.heli(!1)}loadout(){let e=this.save.data,t=Wt.find(a=>a.id===e.weapon)||Wt[0],n=e.weapons[t.id]||0,i=yi.find(a=>a.id===e.skin)||yi[0],s=ps.find(a=>a.id===e.tracer)||ps[0];return{w:t,lvl:n,st:Ko(t,n),skin:i,tr:s}}makePlayer(e,t){let n=this.loadout(),i=xa("swat","op_"+n.skin.id,n.skin,n.w.model);this.ents.add(i.root);let s={x:e,z:t,y:0,vx:0,vz:0,yaw:0,aim:0,hp:Math.round(100*(n.skin.perk&&n.skin.perk.hp||1)),maxHp:Math.round(100*(n.skin.perk&&n.skin.perk.hp||1)),alive:!0,ch:i,L:n,ammo:n.st.mag,reloadT:0,cd:0,grenades:3,gCd:0,strike:0,rollT:0,rollCd:0,rx:0,rz:0,hurtT:0,regenT:0,recoil:0,moving:!1,firing:!1,inHeli:!1,prone:!1,pk:0};return Xt(i,"Idle_Gun",0),this.addXray(i),s}addXray(e){this._xray||(this._xray=new it({color:7327999,transparent:!0,opacity:.5,depthWrite:!1,depthTest:!1,toneMapped:!1}));let t=[];e.root.traverse(n=>{n.isSkinnedMesh&&t.push(n)}),e.xray=[];for(let n of t){let i=n.clone();i.material=this._xray,i.renderOrder=50,i.castShadow=!1,i.receiveShadow=!1,i.frustumCulled=!1,i.visible=!1,n.parent.add(i),e.xray.push(i)}}updXray(){let e=this.p;if(!e||!e.ch.xray)return;let t=this.camera.position,n=!1;if(e.alive&&!e.inHeli&&this.state==="play"){let i=t.x-e.x,s=t.y-1.2,a=t.z-e.z;for(let o=.03;o<1&&!(1.2+s*o>3.4);o+=.015){let c=this.world.fi(e.x+i*o,e.z+a*o);if(c>=0&&this.world.solid[c]){n=!0;break}}}for(let i of e.ch.xray)i.visible=n}showcase(e=0){this.clearEnts(),this.world.build(e,4242,{startCenter:!0,clearCenter:!0}),this.mode="menu",this.p=this.makePlayer(0,0),this.p.yaw=.5,this.p.aim=.5;let t=xn("heli");t.position.set(-7.5,0,-3),t.rotation.y=.9,this.ents.add(t),window.__coverHeli2&&qe.models.heli2&&(this.ents.remove(t),t=xn("heli2"),t.position.set(-7.5,0,-3),t.rotation.y=.9,this.ents.add(t)),this.heliMenu=t,this.addRotor(t);let n=new _e(new hs(9,40),new vt({color:5593439,roughness:.8}));n.rotation.x=-Math.PI/2,n.position.set(-6,.015,-2),n.receiveShadow=!0,this.ents.add(n);let i=new _e(new So(5.2,5.8,40),new it({color:16765770}));i.rotation.x=-Math.PI/2,i.position.set(-6,.02,-2),this.ents.add(i);for(let[s,a,o,l]of[["sandbags",3.5,-2.5,.4],["crate1",2.6,1.8,.2],["crate2",3.4,2.3,.7],["barrel",-1.5,4.5,0],["container_red",6,-9,1.2]]){let c=xn(s);c.position.set(a,0,o),c.rotation.y=l,this.ents.add(c)}this.camMode="menu",this.state="menu"}addRotor(e){let t=e.userData.size,n=new _e(new hs(6.2,32),new it({color:1118481,transparent:!0,opacity:.16,depthWrite:!1,side:Ut}));n.rotation.x=-Math.PI/2,n.position.y=t.y*.93,e.add(n),e.userData.rotor=n;let i=e.getObjectByName("rotorMain"),s=e.getObjectByName("rotorTail");i&&(e.userData.rm=i,e.userData.rt=s,n.position.y=i.getWorldPosition(new I).y-e.position.y+.05,n.scale.setScalar(1.05))}setPreview(e,t){if(!this.p||this.mode!=="menu")return;if(t&&!qe.models[t]){Mi([t]).then(()=>this.setPreview(e,t)).catch(()=>{});return}let n=yi.find(s=>s.id===e)||yi[0];this.ents.remove(this.p.ch.root);let i=xa("swat","op_"+n.id,n,t);this.ents.add(i.root),this.p.ch=i,Xt(i,"Idle_Gun",0)}idle(e){this.time+=e;let t=this.p;t&&(t.ch.root.position.set(t.x,0,t.z),t.ch.root.rotation.y=.5+Math.sin(this.time*.4)*.15,t.ch.mixer.update(e),_s(t.ch,0),this.heliMenu&&this.heliMenu.userData.rotor&&(this.heliMenu.userData.rotor.rotation.z+=e*2),this.world.update(e,this.time,0,0))}start(e){this.cfg=e,this.clearEnts();let t=e.mission;this.m=t,this.mode=e.mode,this.mod=e.mod||null;let n=e.seed||t.seed,i=this.rng=fs(n+7),s=e.mode==="survival";this.world.build(t.t,n,{startCenter:s,clearCenter:s});let[a,o]=this.world.start;this.p=this.makePlayer(a,o),this.time=0,this.kills=0,this.coinsRun=0,this.xpRun=0,this.revived=!1,this.reviveUsed=!1,this.phase="op",this.objDone=!1,this.endReason="",this.combo=0,this.comboT=0,this.wave=0,this.waveT=0,this.spawnQ=0,this.spawnT=0,this.stats={grenadeKills:0,strikes:0,dmgTaken:0},this.timeLimit=t.time||0,this.timer=this.timeLimit,this.diff=t.diff*(e.mode==="daily"?1.1:1),this.objective=s?"survival":t.obj,this.spawnAvoid=[[a,o,24]];let l=t.types.slice();this.mod&&this.mod.id==="heavy"&&l.push("heavy","heavy"),this.mod&&this.mod.id==="snipers"&&l.push("sniper","sniper","sniper"),this.types=l;let c=6+Math.floor(i()*4)+(this.mod&&this.mod.id==="explosive"?8:0);for(let h=0;h<c;h++){let[u,d]=this.world.openSpot(i,[[a,o,8]]);this.addBarrel(u,d)}s?this.setupSurvival():this.setupObjective(i),this.gunship=null,this.gsT=e.mode==="campaign"&&Dv.includes(t.n)&&qe.models.heli2?22:-1,this.state="intro",this.introT=0,this.camMode="intro",this.heli=this.makeHeli(a-30,o-18,22),this.heli.st="insert",this.heli.tx=a,this.heli.tz=o,this.p.y=9,this.p.ch.root.visible=!1,this.audio.heli(!0,1),this.ui.missionCard(this)}makeHeli(e,t,n){let i=xn(qe.models.heli2?"heli2":"heli");return i.position.set(e,n,t),this.ents.add(i),this.addRotor(i),{g:i,x:e,y:n,z:t,yaw:0,st:"idle",t:0}}addBarrel(e,t){let n=xn("barrel_explosive");n.position.set(e,0,t),n.rotation.y=Math.random()*6,this.ents.add(n),this.barrels.push({x:e,z:t,hp:40,g:n,dead:!1}),this.world.circle(e,t,.5,1.2)}spawnEnemy(e,t,n,i={}){let s=Kf[e];if(!s)return null;let a=xa("swat","en_"+e,{body:s.color,dark:s.dark,metal:.15,visor:e==="heavy"?16724770:void 0},s.weapon);a.root.scale.setScalar(s.scale),this.ents.add(a.root);let o=1+(this.diff-1)*.55,l={type:e,d:s,x:t,z:n,y:i.y||0,yaw:Math.random()*6.28,hp:s.hp*o,maxHp:s.hp*o,ch:a,st:i.alert?"combat":"idle",home:[t,n],burst:0,cd:1+Math.random()*1.5,mvT:0,mx:0,mz:0,strafe:Math.random()<.5?1:-1,dead:!1,deadT:0,laserT:0,hitT:0,tower:!!i.tower,speedK:(this.mod&&this.mod.id==="blitz"?1.25:1)*(.92+Math.random()*.16),guard:i.guard||null};return Xt(a,"Idle_Gun",0),a.mixer.update(Math.random()),this.enemies.push(l),l}group(e,t,n,i,s={}){for(let a=0;a<n;a++)for(let o=0;o<20;o++){let l=i()*6.28,c=1.5+i()*4,h=e+Math.cos(l)*c,u=t+Math.sin(l)*c;if(!this.world.blockedR(h,u,.6)&&Math.abs(h)<Ae-2&&Math.abs(u)<Ae-2){this.spawnEnemy(this.pickType(i),h,u,s);break}}}pickType(e){let t=this.types;return e()<.45?"rifle":t[Math.floor(e()*t.length)]}setupObjective(e){let t=this.m,n=this.world,[i,s]=n.start,a=[[i,s,26]],o=t.count;if(t.obj==="sabotage"){let c=["sam","generator","dish","sam","generator"];for(let h=0;h<t.targets;h++){let[u,d]=n.openSpot(e,a.concat(this.targets.map(p=>[p.x,p.z,22])),0,300,6),f=c[h%c.length],g=xn(f);g.position.set(u,0,d),g.rotation.y=e()*6,this.ents.add(g);let x=f==="sam"?1.9:1.3;n.circle(u,d,x,2);let m=this.zoneRing(u,d,3.2,"red");this.targets.push({x:u,z:d,kind:f,g,rad:x,plant:0,planted:!1,boomT:0,done:!1,ring:m,hp:1}),this.group(u,d,2+(e()<.5?1:0),e),o-=3}}else if(t.obj==="capture")for(let c=0;c<3;c++){let[h,u]=n.openSpot(e,a.concat(this.zones.map(g=>[g.x,g.z,24])),0,300,7),d=this.zoneRing(h,u,5,"red"),f=xn("flag");f.position.set(h,0,u),this.ents.add(f),this.zones.push({x:h,z:u,r:5,prog:0,owner:"enemy",ring:d,flag:f,label:"ABC"[c]}),this.group(h,u,2,e),o-=2}else if(t.obj==="rescue"){let[c,h]=n.openSpot(e,[[i,s,50]],0,400,6),u=xa("soldier_ccby","hostage",{},null);this.ents.add(u.root),Xt(u,"Idle_Neutral",0),this.hostage={ch:u,x:c,z:h,hp:160,maxHp:160,follow:!1,yaw:0};let d=this.zoneRing(c,h,2.6,"gold");this.hostage.ring=d,this.group(c,h,4,e),o-=4}else if(t.obj==="armor"){let[c,h]=n.openSpot(e,[[i,s,45]],0,400,10);this.spawnTank(c,h),this.group(c,h,3,e),o-=3}let l=0;for(;o>0&&l++<40;){let c=Math.min(o,2+Math.floor(e()*2)),[h,u]=n.openSpot(e,a.concat(this.enemies.map(d=>[d.x,d.z,9])),0,200,4);this.group(h,u,c,e),o-=c}for(let c of n.dyn)c.kind==="tower"&&this.types.includes("sniper")&&Math.hypot(c.x-i,c.z-s)>24&&this.spawnEnemy("sniper",c.x,c.z,{y:3.9,tower:!0});this.totalEnemies=this.enemies.length}zoneRing(e,t,n,i){let s=new _e(new Bt(n*2,n*2),new it({map:this.zoneTex[i],transparent:!0,depthWrite:!1,toneMapped:!1}));return s.rotation.x=-Math.PI/2,s.position.set(e,.05,t),s.renderOrder=2,this.ents.add(s),s}setZoneCol(e,t){e.material.map=this.zoneTex[t],e.material.needsUpdate=!0}spawnTank(e,t){let n=xn("tank");n.position.set(e,0,t),this.ents.add(n);let i=null;n.traverse(c=>{c.name==="Tank_Turret"&&(i=c)});let s=new fr(n),a=(qe.anims.tank||[]).find(c=>/Forward/.test(c.name)),o=a?s.clipAction(a):null;o&&o.play();let l=2400*(1+(this.diff-1)*.6);this.tank={g:n,turret:i,mixer:s,act:o,x:e,z:t,yaw:0,tYaw:0,hp:l,maxHp:l,cd:3,mg:2,dead:!1,r:3.2}}setupSurvival(){let e=xn("heli");e.position.set(0,0,0),e.rotation.set(.12,.6,.32),this.ents.add(e),this.wreck=e,e.traverse(t=>{t.isMesh&&(t.material=t.material.clone(),t.material.color.multiplyScalar(.45))}),this.world.box(0,0,2,5.5,-.6,3),this.world.buildNav(),this.fx.emitter(1.5,2.2,-1,"fire",14),this.fx.emitter(-1.5,1,2.5,"fire",8),this.p.x=0,this.p.z=6.5,this.world.start=[0,6.5];for(let[t,n]of[[4,4],[-5,-3],[5,-5],[-4,6]]){let i=xn("sandbags");i.position.set(t*1.6,0,n*1.6),i.rotation.y=Math.atan2(t,n),this.ents.add(i),this.world.box(t*1.6,n*1.6,1.6,.4,Math.atan2(t,n),1.2)}this.world.buildNav(),this.wave=0,this.waveT=3,this.totalEnemies=0}update(e,t){this.time+=e,this.slowT>0&&(this.slowT-=e/Math.max(this.slowScale,.01),e*=this.slowScale);let n=this.p,i=this.world;this.state==="intro"?this.updIntro(e):this.state==="play"?(this.updPlayer(e,t),this.updXray(),this.updObjective(e)):this.state==="outro"&&(this.updOutro(e),this.updXray()),this.updEnemies(e),this.updTank(e),this.updBullets(e),this.updGrenades(e),this.updStrikes(e),this.updPickups(e),this.updHostage(e),this.updHeli(e),this.updGunship(e),this.flowAcc=(this.flowAcc||0)-e,this.flowAcc<=0&&(this.flowAcc=.35,i.computeFlow(n.x,n.z)),this.comboT>0&&(this.comboT-=e,this.comboT<=0&&(this.combo=0));for(let s of this.zones)s.ring.rotation.z+=e*.3;for(let s of this.targets)s.ring&&(s.ring.rotation.z-=e*.5);if(this.lzRing){this.lzRing.rotation.z+=e*.6;let s=1+Math.sin(this.time*4)*.04;this.lzRing.scale.set(s,s,1)}i.update(e,this.time,n.x,n.z)}updIntro(e){let t=this.p,n=this.heli;this.introT+=e,this.introT>2.2&&!t.ch.root.visible&&(t.ch.root.visible=!0),t.ch.root.visible&&(t.y=Math.max(0,t.y-e*6.5),this.rope||(this.rope=new _e(new sa(.03,.03,1,5),new vt({color:2236962})),this.ents.add(this.rope)),this.rope.visible=!0,this.rope.scale.y=Math.max(.01,n.y-t.y-1.2),this.rope.position.set(t.x,t.y+1.6+this.rope.scale.y/2,t.z)),t.ch.root.position.set(t.x,t.y,t.z),t.ch.root.rotation.y=t.yaw,t.ch.mixer.update(e),Xt(t.ch,t.y>.05?"Idle_Neutral":"Idle_Gun",.2),_s(t.ch,0,t.y>.05),t.y<=0&&this.introT>3&&(this.state="play",this.camMode="follow",this.rope&&(this.rope.visible=!1),n.st="leave",this.ui.objectiveBanner(this),this.audio.play("radio"),this.ui.hudOn(!0))}updPlayer(e,t){let n=this.p,i=this.world;if(!n.alive){n.ch.mixer.update(e);return}let s=n.L.st,a=n.L.w;t.aimActive?n.aim=Math.atan2(t.ax,t.az):Math.hypot(t.mx,t.mz)>.2&&(n.aim=zn(n.aim,Math.atan2(t.mx,t.mz),10,e));let o=t.fire;if((t.touch||this.save.data.settings.aimAssist)&&(t.fire||t.autoAim)){let d=null,f=1e9;for(let g of this.enemies){if(g.dead)continue;let x=g.x-n.x,m=g.z-n.z,p=Math.hypot(x,m);if(p>a.range)continue;let M=Math.abs(_i(n.aim,Math.atan2(x,m)));if(M>(t.touch?.45:.18)||!i.los(n.x,n.z,g.x,g.z))continue;let v=p+M*30;v<f&&(f=v,d=g)}if(!d&&this.tank&&!this.tank.dead){let g=this.tank.x-n.x,x=this.tank.z-n.z;Math.abs(_i(n.aim,Math.atan2(g,x)))<.4&&Math.hypot(g,x)<a.range+4&&(d=this.tank)}if(!d&&this.gunship&&!this.gunship.dead){let g=this.gunship,x=g.x-n.x,m=g.z-n.z;Math.abs(_i(n.aim,Math.atan2(x,m)))<.45&&Math.hypot(x,m)<a.range+6&&(d=g)}d&&(n.aim=zn(n.aim,Math.atan2(d.x-n.x,d.z-n.z),t.touch?14:8,e))}if(n.rollCd-=e,n.gCd-=e,n.hurtT-=e,t.prone&&(t.prone=!1,n.rollT<=0&&(n.prone=!n.prone,this.audio.play("throw",.35))),t.roll&&n.prone&&(t.roll=!1,n.prone=!1),n.pk+=((n.prone?1:0)-n.pk)*Math.min(1,e*7),n.ch.prone=n.pk,t.roll&&n.rollCd<=0){let d=t.mx,f=t.mz;Math.hypot(d,f)<.2&&(d=Math.sin(n.aim),f=Math.cos(n.aim));let g=Math.hypot(d,f);n.rx=d/g,n.rz=f/g,n.rollT=.5,n.rollCd=1.1,Xt(n.ch,"Roll",.05,1.5,!0),this.audio.play("throw",.6)}t.roll=!1;let l=n.L.skin.perk&&n.L.skin.perk.crawl||1,c=6.2*(a.move||1)*(1-n.pk+n.pk*.34*l),h,u;if(n.rollT>0)n.rollT-=e,h=n.rx*11,u=n.rz*11;else{let d=Math.min(1,Math.hypot(t.mx,t.mz)),f=d>.05?c:0,g=Math.atan2(t.mx,t.mz);h=d>.05?Math.sin(g)*f*d:0,u=d>.05?Math.cos(g)*f*d:0}if(n.vx=h,n.vz=u,this.moveCirc(n,h*e,u*e,.42),n.moving=Math.hypot(h,u)>.5,n.cd-=e,n.recoil=Math.max(0,n.recoil-e*6),n.reloadT>0&&(n.reloadT-=e,n.reloadT<=0&&(n.ammo=s.mag)),(t.reload&&n.ammo<s.mag&&n.reloadT<=0||n.ammo<=0&&n.reloadT<=0)&&(n.reloadT=s.reload*(n.L.skin.perk&&n.L.skin.perk.reload||1),this.audio.play("reload")),t.reload=!1,n.firing=!1,o&&n.rollT<=0&&n.reloadT<=0&&n.ammo>0&&n.cd<=0&&(this.playerShoot(),n.firing=!0),o?n.fireHold=.25:n.fireHold=(n.fireHold||0)-e,t.grenade&&n.gCd<=0&&n.grenades>0&&n.rollT<=0&&this.throwGrenade(t),t.grenade=!1,t.strike&&n.strike>=1&&this.callStrike(t),t.strike=!1,n.regenT-=e,n.regenT<=0&&n.hp<n.maxHp&&(n.hp=Math.min(n.maxHp,n.hp+6*e)),n.yaw=n.rollT>0?Math.atan2(n.rx,n.rz):n.aim,n.rollT<=0)if(n.moving){let d=_i(n.aim,Math.atan2(h,u)),f=Math.abs(d)<.8?"Run":Math.abs(d)>2.3?"Run_Back":d>0?"Run_Left":"Run_Right";Xt(n.ch,f,.14,1.05)}else Xt(n.ch,n.fireHold>0?"Idle_Gun_Shoot":"Idle_Gun",.18);n.ch.root.position.set(n.x,n.y,n.z),n.ch.root.rotation.y=n.yaw,n.ch.mixer.update(e),_s(n.ch,0,n.rollT>.05,n.recoil)}moveCirc(e,t,n,i){let s=this.world,a=Math.max(1,Math.ceil(Math.hypot(t,n)/.25));for(let o=0;o<a;o++){let l=t/a,c=n/a;s.blockedR(e.x+l,e.z,i)||(e.x+=l),s.blockedR(e.x,e.z+c,i)||(e.z+=c)}}muzzlePos(e,t){return e.muzzle?e.muzzle.getWorldPosition(t):t.set(0,1.2,0),t}playerShoot(){let e=this.p,t=e.L.w,n=e.L.st,i=e.L.tr;e.cd=60/n.rpm,e.ammo--,e.recoil=Math.min(1,e.recoil+t.kick*.6);let s=this.muzzlePos(e.ch,this._mp||(this._mp=new I)),a=Math.sin(e.aim),o=Math.cos(e.aim);this.fx.muzzle(s.x,s.y,s.z,a,o,i.color,t.flash||(t.pellets>1?1.5:t.blast?1.8:1)),this.fx.flash(s.x,s.y,s.z,16760944,6,.05);let l=t.spread*(e.moving?1.25:1)*(e.prone?.55:1);for(let c=0;c<t.pellets;c++){let h=e.aim+(Math.random()-.5)*2*l;this.bullets.push({x:s.x,z:s.z,y:s.y,vx:Math.sin(h)*t.speed,vz:Math.cos(h)*t.speed,dmg:n.dmg,own:"p",life:t.range/t.speed,col:i.color,pierce:t.pierce||0,blast:t.blast||0,rocket:!!t.blast,hit:null,w:i.big?.12:.08})}this.audio.play(t.snd,1),this.fx.shake(t.kick*.12),this.noise(e.x,e.z,26)}noise(e,t,n){for(let i of this.enemies)!i.dead&&i.st!=="combat"&&Math.hypot(i.x-e,i.z-t)<n&&(i.st="combat",i.cd=Math.max(i.cd,.6))}throwGrenade(e){let t=this.p;t.grenades--,t.gCd=.8;let n=10;e.aimDist&&(n=$n(e.aimDist,3,14));let i=Math.sin(t.aim),s=Math.cos(t.aim),a=.9,o=new _e(new us(.14,10,8),new vt({color:4016682,roughness:.5,metalness:.4}));o.castShadow=!0,this.ents.add(o),this.grenades.push({x:t.x+i*.6,y:1.5,z:t.z+s*.6,vx:i*n/a,vy:6.5,vz:s*n/a,t:1.6,g:o}),this.audio.play("throw"),Xt(t.ch,"Idle_Gun_Shoot",.05)}callStrike(e){let t=this.p;t.strike=0,this.stats.strikes++;let n=t.x+Math.sin(t.aim)*12,i=t.z+Math.cos(t.aim)*12,s=1e9;for(let c of this.enemies){if(c.dead)continue;let h=Math.hypot(c.x-t.x,c.z-t.z);h>6&&h<30&&h<s&&(s=h,n=c.x,i=c.z)}this.tank&&!this.tank.dead&&Math.hypot(this.tank.x-t.x,this.tank.z-t.z)<32&&(n=this.tank.x,i=this.tank.z);let a=t.aim+Math.PI/2,o=Math.sin(a),l=Math.cos(a);for(let c=-3;c<=3;c++)this.strikes.push({x:n+o*c*3.2+(Math.random()-.5),z:i+l*c*3.2+(Math.random()-.5),t:1.4+(c+3)*.12,warn:this.warnAt(n+o*c*3.2,i+l*c*3.2,2.4)});this.audio.play("jet"),this.audio.play("radio"),this.ui.toast("AIR STRIKE INBOUND","gold");for(let c=0;c<2;c++)this.fx.tracer(n-o*60+c*2,18,i-l*60,o,l,6,[1,.9,.6],.5,1.8,70)}warnAt(e,t,n){let i=new _e(new Bt(n*2,n*2),new it({map:this.warnTex,transparent:!0,depthWrite:!1,blending:Qt,toneMapped:!1}));return i.rotation.x=-Math.PI/2,i.position.set(e,.06,t),this.ents.add(i),i}updEnemies(e){let t=this.p,n=this.world,i=this.state==="play";for(let s=this.enemies.length-1;s>=0;s--){let a=this.enemies[s],o=a.d;if(a.dead){a.deadT+=e,a.ch.mixer.update(e),a.deadT>3.5&&(a.ch.root.position.y-=e*.6,a.deadT>5&&(this.ents.remove(a.ch.root),this.enemies.splice(s,1)));continue}let l=t.x-a.x,c=t.z-a.z,h=Math.hypot(l,c);a.losT=(a.losT||0)-e,a.losT<=0&&(a.losT=.2+Math.random()*.1,a.los=t.alive&&!t.inHeli&&h<48&&n.los(a.x,a.z,t.x,t.z)),a.st!=="combat"&&i&&t.alive&&(h<(t.prone?t.L.skin.perk&&t.L.skin.perk.crawl?10:12:20)&&a.los||h<(t.prone?4:7))&&(a.st="combat",a.cd=.7+Math.random()*.5,this.noise(a.x,a.z,12));let u=0,d=0,f=a.yaw,g=o.speed*a.speedK;if(a.st==="combat"&&i&&t.alive&&!t.inHeli){f=Math.atan2(l,c);let M=o.range*.65;a.tower||(!a.los||h>o.range*.95?(n.flowDir(a.x,a.z,bi),u=bi[0],d=bi[1]):h<M*.45?(u=-l/h,d=-c/h):(a.mvT-=e,a.mvT<=0&&(a.mvT=1+Math.random()*1.6,a.strafe=Math.random()<.5?1:-1,a.pause=Math.random()<.35),a.pause||(u=-c/h*a.strafe*.7,d=l/h*a.strafe*.7))),a.cd-=e;let v=Math.abs(_i(a.yaw,f))<.35;o.laser?(a.los&&h<o.range?(a.laserT+=e,a.laser||(a.laser=new _e(this.laserGeo,this.laserMat),this.ents.add(a.laser)),a.laser.visible=!0):(a.laserT=Math.max(0,a.laserT-e*2),a.laser&&(a.laser.visible=!1)),a.laserT>=o.laser&&a.cd<=0&&(a.laserT=0,a.cd=o.gap,this.enemyShoot(a,f,95),a.laser&&(a.laser.visible=!1))):a.los&&h<o.range&&v&&(a.burst<=0&&a.cd<=0&&(a.burst=o.burst),a.burst>0&&a.cd<=0&&(a.burst--,a.cd=a.burst>0?o.rof:o.gap*(.8+Math.random()*.5),this.enemyShoot(a,f,o.rocket?17:30)))}else if(a.st!=="combat"){if(a.mvT-=e,a.mvT<=0){a.mvT=2+Math.random()*3;let M=Math.random()*6.28;a.wx=a.home[0]+Math.cos(M)*4,a.wz=a.home[1]+Math.sin(M)*4,a.pause=Math.random()<.4}if(!a.pause&&a.wx!==void 0&&!a.tower){let M=a.wx-a.x,v=a.wz-a.z,_=Math.hypot(M,v);_>.5&&(u=M/_*.4,d=v/_*.4,f=Math.atan2(M,v))}a.laser&&(a.laser.visible=!1)}else a.laser&&(a.laser.visible=!1);for(let M of this.enemies){if(M===a||M.dead)continue;let v=a.x-M.x,_=a.z-M.z,P=v*v+_*_;if(P<1.4&&P>1e-4){let E=(1.4-P)*.8;u+=v*E,d+=_*E}}let x=Math.hypot(u,d),m=x>.1;if(m){let M=Math.min(1,x);this.moveCirc(a,u/x*M*g*e,d/x*M*g*e,.38)}a.yaw=zn(a.yaw,f,8,e);let p=Math.abs(l)>26||Math.abs(c)>22;if(m){let M=_i(a.yaw,Math.atan2(u,d));Xt(a.ch,a.st==="combat"?Math.abs(M)<.8?"Run":Math.abs(M)>2.3?"Run_Back":M>0?"Run_Left":"Run_Right":"Walk",.2,a.st==="combat"?1:.9)}else Xt(a.ch,"Idle_Gun",.25);if(a.ch.root.position.set(a.x,a.y,a.z),a.ch.root.rotation.y=a.yaw,a.animAcc=(a.animAcc||0)+e,(!p||a.animAcc>.1)&&(a.ch.mixer.update(a.animAcc),a.animAcc=0,p||_s(a.ch,0,!1,a.recoil||0)),a.recoil=Math.max(0,(a.recoil||0)-e*6),a.laser&&a.laser.visible){let M=this.muzzlePos(a.ch,this._lp||(this._lp=new I)),v=n.ray(M.x,M.z,t.x,t.z)*h;a.laser.position.copy(M),a.laser.rotation.set(0,Math.atan2(t.x-M.x,t.z-M.z),0),a.laser.scale.set(1+a.laserT,1+a.laserT,v)}}}enemyShoot(e,t,n){let i=e.d,s=this.muzzlePos(e.ch,this._emp||(this._emp=new I)),a=i.pellets||1,o=1+(this.diff-1)*.45;for(let l=0;l<a;l++){let c=t+(Math.random()-.5)*2*i.spread;this.bullets.push({x:s.x,z:s.z,y:s.y,vx:Math.sin(c)*n,vz:Math.cos(c)*n,dmg:i.dmg*o,own:"e",life:i.range*1.3/n,col:[1,.35,.2],pierce:0,blast:i.rocket?3.2:0,rocket:!!i.rocket,w:i.rocket?.16:.07})}e.recoil=.6,this.fx.muzzle(s.x,s.y,s.z,Math.sin(t),Math.cos(t),[1,.7,.35],i.rocket?1.6:.8),this.audio.play(i.rocket?"rpg":"eshot",Math.max(.25,1-Math.hypot(e.x-this.p.x,e.z-this.p.z)/40))}damageEnemy(e,t,n="bullet",i,s){e.dead||(e.d.armor&&n==="bullet"&&(t*=1-e.d.armor),e.hp-=t,e.st="combat",this.noise(e.x,e.z,10),this.ui.dmgNum(e.x,2.1*e.d.scale+e.y,e.z,t,n!=="bullet"),e.hp<=0?this.killEnemy(e,n,i,s):this.ui.hitmarker(!1))}killEnemy(e,t,n,i){e.dead=!0,e.deadT=0,Xt(e.ch,"Death",.1,1,!0),_s(e.ch,0,!0),e.laser&&(e.laser.visible=!1),e.tower&&(e.fallV=0),this.kills++,this.save.data.stats.kills++,t==="grenade"&&this.stats.grenadeKills++,this.combo++,this.comboT=3;let s=Math.round(e.d.coins*(1+this.combo*.1));this.dropCoins(e.x,e.z,s),this.xpRun+=e.d.xp,this.p.strike=Math.min(1,this.p.strike+.12),(Math.random()<.13||this.p.hp<40&&Math.random()<.3)&&this.addPickup("med",e.x+.6,e.z),Math.random()<.08&&this.p.grenades<3&&this.addPickup("nade",e.x-.6,e.z),this.ui.hitmarker(!0),this.ui.killfeed(e.d.name,t,this.combo),this.audio.play("hit",1.2)}dropCoins(e,t,n){let i=Math.min(5,Math.max(1,Math.round(n/8))),s=Math.round(n/i);for(let a=0;a<i;a++){let o=Math.random()*6.28,l=Math.random()*1.2;this.addPickup("coin",e+Math.cos(o)*l,t+Math.sin(o)*l,s)}}addPickup(e,t,n,i=0){let s;e==="coin"?s=new _e(this.coinGeo,Pv):e==="med"?s=new _e(this.medGeo,this.medMat):s=new _e(new us(.2,10,8),new vt({color:4016682,metalness:.4,roughness:.5,emissive:2241297})),s.position.set(t,.6,n),s.castShadow=!0,this.ents.add(s),this.pickups.push({kind:e,x:t,z:n,val:i,g:s,t:0,vy:4+Math.random()*2,y:.6})}updPickups(e){let t=this.p;for(let n=this.pickups.length-1;n>=0;n--){let i=this.pickups[n];i.t+=e,i.vy!==0&&(i.vy-=18*e,i.y+=i.vy*e,i.y<.55&&(i.y=.55,i.vy=0));let s=Math.hypot(t.x-i.x,t.z-i.z),a=i.kind==="coin"?6:2.2;if(t.alive&&s<a&&i.t>.4){let o=14*e;i.x+=(t.x-i.x)/s*Math.min(s,o),i.z+=(t.z-i.z)/s*Math.min(s,o)}if(i.g.position.set(i.x,i.y+Math.sin(i.t*4)*.08,i.z),i.g.rotation.y+=e*3,s<.8&&t.alive){if(i.kind==="coin")this.coinsRun+=i.val,this.audio.play("coin",.7);else if(i.kind==="med"){if(t.hp>=t.maxHp)continue;t.hp=Math.min(t.maxHp,t.hp+35),this.audio.play("pickup"),this.ui.toast("+35 HEALTH","green")}else{if(t.grenades>=4)continue;t.grenades++,this.audio.play("pickup"),this.ui.toast("+1 GRENADE","gold")}this.ents.remove(i.g),this.pickups.splice(n,1)}else i.t>25&&(this.ents.remove(i.g),this.pickups.splice(n,1))}}updBullets(e){let t=this.world,n=this.p;for(let i=this.bullets.length-1;i>=0;i--){let s=this.bullets[i],a=s.x+s.vx*e,o=s.z+s.vz*e;s.life-=e;let l=Math.hypot(s.vx,s.vz),c=s.vx/l,h=s.vz/l,u=t.ray(s.x,s.z,a,o),d=u<1,f=s.x+(a-s.x)*u,g=s.z+(o-s.z)*u,x=Math.hypot(f-s.x,g-s.z),m=(v,_,P)=>{let E=v-s.x,R=_-s.z,A=$n(E*c+R*h,0,x),S=s.x+c*A-v,y=s.z+h*A-_;return S*S+y*y<P*P?A:-1},p=!1;if(s.own==="p"){for(let v of this.enemies){if(v.dead||s.hit&&s.hit.includes(v))continue;let _=m(v.x,v.z,.6*v.d.scale);if(_<0)continue;let P=s.x+c*_,E=s.z+h*_;if(s.blast){this.blast(P,E,s.blast,s.dmg,"p"),p=!0;break}if(this.fx.impact(P,1.2,E,-c,-h,"flesh"),this.damageEnemy(v,s.dmg,"bullet",s.x,s.z),s.pierce>0)s.pierce--,(s.hit||(s.hit=[])).push(v),s.dmg*=.75;else{p=!0;break}}if(!p&&this.tank&&!this.tank.dead){let v=m(this.tank.x,this.tank.z,this.tank.r);if(v>=0){let _=s.x+c*v,P=s.z+h*v;s.blast?this.blast(_,P,s.blast,s.dmg,"p"):(this.fx.impact(_,1.4,P,-c,-h,"metal"),this.damageTank(s.dmg*.6),this.audio.play("metal",.5)),p=!0}}if(!p&&this.gunship&&!this.gunship.dead){let v=this.gunship,_=m(v.x,v.z,v.r);if(_>=0){let P=s.x+c*_,E=s.z+h*_;s.blast?(this.fx.explosion(P,E,.8,v.y),this.damageGunship(s.dmg*1.2)):(this.fx.impact(P,v.y,E,-c,-h,"metal"),this.damageGunship(s.dmg*.8),this.audio.play("metal",.3)),p=!0}}if(!p)for(let v of this.targets){if(v.done)continue;let _=m(v.x,v.z,v.rad);if(_>=0){let P=s.x+c*_,E=s.z+h*_;this.fx.impact(P,1.2,E,-c,-h,"metal"),s.blast&&this.blast(P,E,s.blast,s.dmg,"p"),p=!0;break}}}else{if(s.pr===void 0&&(s.pr=Math.random()),n.alive&&!n.inHeli&&!(n.rollT>.12)&&!(n.prone&&s.pr<.4)){let v=m(n.x,n.z,n.prone?.36:.5);if(v>=0){let _=s.x+c*v,P=s.z+h*v;s.blast?this.blast(_,P,s.blast,s.dmg,"e"):(this.hurtPlayer(s.dmg,s.x,s.z),this.fx.impact(_,1.2,P,-c,-h,"flesh")),p=!0}}if(!p&&this.hostage&&this.hostage.follow){let v=this.hostage;m(v.x,v.z,.45)>=0&&Math.random()<.5&&(v.hp-=s.dmg*.5,p=!0,this.fx.impact(v.x,1.2,v.z,-c,-h,"flesh"))}}if(!p)for(let v of this.barrels){if(v.dead)continue;let _=m(v.x,v.z,.55);if(_>=0){v.hp-=s.own==="p"?s.dmg:s.dmg*.5,this.fx.impact(s.x+c*_,.8,s.z+h*_,-c,-h,"metal"),v.hp<=0&&this.blowBarrel(v,s.own),s.blast&&this.blast(s.x+c*_,s.z+h*_,s.blast,s.dmg,s.own),p=!0;break}}let M=Math.min(x+.5,s.rocket?.9:3.2);if(s.rocket&&(this.fx.smk.spawn(s.x,s.y,s.z,(Math.random()-.5)*.4,.4,(Math.random()-.5)*.4,1,.5,1.8,.8,.8,.8,.5),this.fx.add.spawn(s.x,s.y,s.z,0,0,0,.08,1,.4,2.5,1.4,.5,1)),this.fx.tracer(f,s.y,g,c,h,M,s.col,s.w,.03),p){this.bullets.splice(i,1);continue}if(d||s.life<=0){d?s.blast?this.blast(f,g,s.blast,s.dmg,s.own):this.fx.impact(f,s.y,g,-c,-h,"dust"):s.blast&&this.blast(a,o,s.blast,s.dmg,s.own),this.bullets.splice(i,1);continue}s.x=a,s.z=o}}blast(e,t,n,i,s,a="explosive"){this.fx.explosion(e,t,n/4.5),this.audio.play(n>4?"bigboom":"boom",1);let o=this.p;for(let l of this.enemies){if(l.dead)continue;let c=Math.hypot(l.x-e,l.z-t);c<n&&this.damageEnemy(l,i*(1-c/n*.6),s==="p"&&a==="grenade"?"grenade":"explosive")}if(this.tank&&!this.tank.dead&&s==="p"&&Math.hypot(this.tank.x-e,this.tank.z-t)<n+3&&this.damageTank(i*1.6),o.alive&&!o.inHeli){let l=Math.hypot(o.x-e,o.z-t);l<n&&this.hurtPlayer((s==="p"?i*.18:i)*(1-l/n*.6),e,t)}for(let l of this.barrels)!l.dead&&Math.hypot(l.x-e,l.z-t)<n&&(l.hp=0,setTimeout(()=>this.blowBarrel(l,s),120));this.hostage&&Math.hypot(this.hostage.x-e,this.hostage.z-t)<n&&s==="e"&&(this.hostage.hp-=i*.4)}blowBarrel(e,t){e.dead||(e.dead=!0,this.ents.remove(e.g),this.blast(e.x,e.z,5,150,t==="e"?"e":"p"))}hurtPlayer(e,t,n){let i=this.p;!i.alive||this.state!=="play"||(i.hp-=e,i.regenT=4,i.hurtT=.3,this.stats.dmgTaken+=e,this.ui.hurt(Math.atan2(t-i.x,n-i.z)),this.audio.play("hurt",.8),this.fx.shake(.12),i.hp<=0&&(i.hp=0,i.alive=!1,Xt(i.ch,"Death",.1,1,!0),_s(i.ch,0,!0),this.slow(.35,1.2),this.end(!1,"kia")))}slow(e,t){this.slowScale=e,this.slowT=t}updGrenades(e){let t=this.world;for(let n=this.grenades.length-1;n>=0;n--){let i=this.grenades[n];i.t-=e,i.vy-=16*e;let s=i.x+i.vx*e,a=i.z+i.vz*e;t.blocked(s,i.z)&&i.y<3?i.vx*=-.4:i.x=s,t.blocked(i.x,a)&&i.y<3?i.vz*=-.4:i.z=a,i.y+=i.vy*e,i.y<.15&&(i.y=.15,i.vy*=-.35,i.vx*=.6,i.vz*=.6),i.g.position.set(i.x,i.y,i.z),Math.floor(i.t*6)!==Math.floor((i.t+e)*6)&&this.fx.add.spawn(i.x,i.y+.2,i.z,0,0,0,.1,.6,.3,3,.4,.3,1),i.t<=0&&(this.ents.remove(i.g),this.grenades.splice(n,1),this.blast(i.x,i.z,5.2,190,"p","grenade"))}}updStrikes(e){for(let t=this.strikes.length-1;t>=0;t--){let n=this.strikes[t];n.t-=e,n.warn&&(n.warn.material.opacity=.5+Math.sin(this.time*20)*.4),n.t<=0&&(n.warn&&this.ents.remove(n.warn),this.strikes.splice(t,1),this.blast(n.x,n.z,5.5,260,"p","strike"))}for(let t=this.shells.length-1;t>=0;t--){let n=this.shells[t];n.t-=e,n.warn.material.opacity=.4+Math.sin(this.time*18)*.35;let i=1-n.t/n.d;n.warn.scale.setScalar(.4+.6*i),n.t<=0&&(this.ents.remove(n.warn),this.shells.splice(t,1),this.blast(n.x,n.z,4.2,n.dmg,"e"))}}spawnGunship(){let e=this.p,t=Math.random()*6.283,n=xn("heli2");this.ents.add(n),n.traverse(s=>{if(s.isMesh){s.material=s.material.clone();let a=s.material;a.color.multiplyScalar(.9),a.color.r*=1.06,a.emissive&&(a.emissive.setRGB(.55,.55,.55),a.map&&(a.emissiveMap=a.map))}});let i=900*(1+(this.diff-1)*.5);this.gunship={g:n,rm:n.getObjectByName("rotorMain"),rt:n.getObjectByName("rotorTail"),x:e.x+Math.sin(t)*45,z:e.z+Math.cos(t)*45,y:16,yaw:0,ang:t,hp:i,maxHp:i,cd:4,burst:0,mg:0,dead:!1,r:3.6,spin:0,vy:0},this.audio.heli(!0,.7),this.ui.toast("ENEMY GUNSHIP INBOUND","red")}damageGunship(e){let t=this.gunship;!t||t.dead||(t.hp-=e,this.ui.dmgNum(t.x,t.y+1.5,t.z,e,!0),t.hp<=0&&(t.dead=!0,t.vy=0,t.vx=Math.sin(t.yaw)*4,t.vz=Math.cos(t.yaw)*4,this.fx.explosion(t.x,t.z,1.5,t.y),this.audio.play("bigboom",1),this.slow(.3,1),this.ui.toast("GUNSHIP DOWN  +300","gold"),this.coinsRun+=300,this.xpRun+=250,this.kills++,this.audio.heli(this.heli&&this.heli.st!=="gone"&&this.heli.g.visible,1)))}updGunship(e){this.gsT>0&&this.state==="play"&&this.phase==="op"&&(this.gsT-=e,this.gsT<=0&&this.spawnGunship());let t=this.gunship;if(!t)return;let n=this.p;if(fp(t.g,e,t),t.dead){t.y>.4&&(t.vy-=9.8*e,t.y=Math.max(.4,t.y+t.vy*e),t.spin+=e*4,t.x+=t.vx*e,t.z+=t.vz*e,this.fx.smk.spawn(t.x,t.y+1,t.z,0,1.2,0,1.4,1.2,3.2,.25,.25,.25,.7),t.y<=.4&&(this.fx.explosion(t.x,t.z,2.2),this.audio.play("bigboom",1),this.fx.emitter(t.x,1.6,t.z,"fire",14),this.blast(t.x,t.z,5,0,"p"),t.g.traverse(h=>{h.isMesh&&(h.material.color.multiplyScalar(.35),h.material.emissive&&h.material.emissive.setRGB(.04,.04,.04))}))),t.g.position.set(t.x,t.y,t.z),t.g.rotation.set(.25,t.yaw+t.spin,.35);return}t.ang+=e*.3;let i=13,s=n.x+Math.sin(t.ang)*i,a=n.z+Math.cos(t.ang)*i;t.x+=(s-t.x)*Math.min(1,e*.7),t.z+=(a-t.z)*Math.min(1,e*.7),t.y+=(8.5-t.y)*Math.min(1,e*.6);let o=n.x-t.x,l=n.z-t.z,c=Math.hypot(o,l);if(t.yaw=zn(t.yaw,Math.atan2(o,l),2,e),t.g.position.set(t.x,t.y+Math.sin(this.time*1.7)*.3,t.z),t.g.rotation.set(.14,t.yaw,Math.sin(this.time*.9)*.08),!(this.state!=="play"||!n.alive||n.inHeli)){if(t.cd-=e,t.cd<=0&&c<34){t.cd=7-Math.min(2,(this.diff-1)*1.2);let h={x:n.x+n.vx*.8,z:n.z+n.vz*.8,t:1.6,d:1.6,dmg:24*(1+(this.diff-1)*.4)};h.warn=this.warnAt(h.x,h.z,4.2),this.shells.push(h),this.fx.muzzle(t.x+Math.sin(t.yaw)*3,t.y-.8,t.z+Math.cos(t.yaw)*3,Math.sin(t.yaw),Math.cos(t.yaw),[1,.6,.3],2),t.burst=10,t.mg=2}if(t.burst>0&&(t.mg-=e,t.mg<=0)){t.mg=.1,t.burst--;let h=Math.atan2(o,l)+(Math.random()-.5)*.2;this.bullets.push({x:t.x+Math.sin(h)*3,z:t.z+Math.cos(h)*3,y:1.9,vx:Math.sin(h)*30,vz:Math.cos(h)*30,dmg:4,own:"e",life:1.4,col:[1,.35,.2],pierce:0,blast:0,w:.07}),this.fx.muzzle(t.x+Math.sin(t.yaw)*3.2,t.y-1,t.z+Math.cos(t.yaw)*3.2,Math.sin(h),Math.cos(h),[1,.5,.25],1.4),this.audio.play("eshot",.5)}}}damageTank(e){let t=this.tank;!t||t.dead||(t.hp-=e,this.ui.dmgNum(t.x,3.8,t.z,e,!0),t.hp<=0&&(t.dead=!0,this.blast(t.x,t.z,7,0,"p"),this.fx.explosion(t.x+1,t.z-1,1.6),this.fx.emitter(t.x,1.8,t.z,"fire",16),this.slow(.3,1),this.ui.toast("TANK DESTROYED","gold"),t.g.traverse(n=>{n.isMesh&&(n.material=n.material.clone(),n.material.color.multiplyScalar(.3))}),this.dropCoins(t.x,t.z,250),this.xpRun+=200,this.kills++))}updTank(e){let t=this.tank;if(!t)return;let n=this.p;if(t.mixer&&t.mixer.update(t.dead?0:e),t.dead)return;let i=n.x-t.x,s=n.z-t.z,a=Math.hypot(i,s);if(this.state==="play"&&n.alive&&a<42){if(a>14){this.world.flowDir(t.x,t.z,bi);let c=Math.atan2(bi[0],bi[1]);t.yaw=zn(t.yaw,c,1.2,e);let h=2.2*e,u=t.x+Math.sin(t.yaw)*h,d=t.z+Math.cos(t.yaw)*h;this.world.blockedR(u,d,1.2)||(t.x=u,t.z=d),t.act&&(t.act.paused=!1)}else t.act&&(t.act.paused=!0);if(t.cd-=e,t.mg-=e,t.cd<=0){t.cd=3.2-Math.min(1.2,(this.diff-1)*.6);let c={x:n.x+n.vx*.6,z:n.z+n.vz*.6,t:1.15,d:1.15,dmg:34*(1+(this.diff-1)*.4)};c.warn=this.warnAt(c.x,c.z,4.2),this.shells.push(c),this.audio.play("boom",.6);let h=t.yaw+t.tYaw;this.fx.muzzle(t.x+Math.sin(h)*4.5,2.2,t.z+Math.cos(h)*4.5,Math.sin(h),Math.cos(h),[1,.7,.4],3),this.fx.shake(.15)}if(t.mg<=0&&a<22&&this.world.los(t.x,t.z,n.x,n.z)){t.mg=.11,t.burst=(t.burst||0)+1,t.burst>10&&(t.burst=0,t.mg=2.2);let c=Math.atan2(i,s)+(Math.random()-.5)*.14;this.bullets.push({x:t.x+Math.sin(c)*2,z:t.z+Math.cos(c)*2,y:1.9,vx:Math.sin(c)*30,vz:Math.cos(c)*30,dmg:5,own:"e",life:1,col:[1,.35,.2],pierce:0,blast:0,w:.07}),this.audio.play("eshot",.6)}}let l=Math.atan2(i,s)-t.yaw;t.tYaw=t.tYaw+_i(t.tYaw,l)*Math.min(1,e*2),t.g.position.set(t.x,0,t.z),t.g.rotation.y=t.yaw,t.turret&&(t.turret.rotation.y=t.baseTurret===void 0?(t.baseTurret=t.turret.rotation.y)+t.tYaw:t.baseTurret+t.tYaw)}updHostage(e){let t=this.hostage;if(!t)return;let n=this.p,i=Math.hypot(n.x-t.x,n.z-t.z);!t.follow&&this.state==="play"&&i<2.6&&(t.follow=!0,this.ents.remove(t.ring),this.ui.toast("AGENT SECURED \u2014 GET HER TO EXFIL","gold"),this.audio.play("capture"),this.completeObjective());let s=!1;if(t.follow&&!n.inHeli){let a=this.phase==="exfil"&&this.lz&&Math.hypot(n.x-this.lz.x,n.z-this.lz.z)<6?this.lz.x:n.x,o=this.phase==="exfil"&&this.lz&&Math.hypot(n.x-this.lz.x,n.z-this.lz.z)<6?this.lz.z:n.z,l=Math.hypot(a-t.x,o-t.z);if(l>2.2){this.world.flowDir(t.x,t.z,bi);let c=this.world.flowT&&Math.hypot(this.world.flowT[0]-a,this.world.flowT[1]-o)<2,h=c?bi[0]:(a-t.x)/l,u=c?bi[1]:(o-t.z)/l,d=Math.min(6.4,l*2.2)*e;this.moveCirc(t,h*d,u*d,.35),t.yaw=zn(t.yaw,Math.atan2(h,u),10,e),s=!0}}Xt(t.ch,s?"Run":t.follow?"Idle":"Idle_Neutral",.2),t.ch.root.position.set(t.x,0,t.z),t.ch.root.rotation.y=t.yaw,t.ch.mixer.update(e),t.hp<=0&&this.state==="play"&&(Xt(t.ch,"Death",.1,1,!0),this.end(!1,"hostage"))}updObjective(e){let t=this.p;if(this.timeLimit&&this.phase==="op"&&(this.timer-=e,this.timer<=0)){this.timer=0,this.end(!1,"time");return}let n=this.enemies.filter(i=>!i.dead).length;switch(this.alive=n,this.objective){case"elim":this.phase==="op"&&n===0&&(this.slow(.3,.9),this.completeObjective());break;case"armor":this.phase==="op"&&this.tank&&this.tank.dead&&this.completeObjective();break;case"sabotage":{let i=0;for(let s of this.targets){if(s.done)continue;i++;let a=Math.hypot(t.x-s.x,t.z-s.z);s.planted?(s.boomT-=e,Math.floor(s.boomT*4)!==Math.floor((s.boomT+e)*4)&&this.audio.play("beep",.9),s.boomT<=0&&(s.done=!0,this.ents.remove(s.ring),this.blast(s.x,s.z,6.5,220,"p"),this.fx.explosion(s.x+1,s.z+1,1.4),this.fx.emitter(s.x,1,s.z,"fire",9),s.g.traverse(o=>{o.isMesh&&(o.material=o.material.clone(),o.material.color.multiplyScalar(.25))}),s.g.rotation.z=.25,s.g.position.y=-.4,this.ui.toast("TARGET DESTROYED","gold"),this.xpRun+=40,this.dropCoins(s.x,s.z+3,40))):a<s.rad+2.2&&t.alive?(s.plant+=e,Math.floor(s.plant*5)!==Math.floor((s.plant-e)*5)&&this.audio.play("beep",.6),s.plant>=1.5&&(s.planted=!0,s.boomT=3,this.ui.toast("CHARGE PLANTED","gold"),this.audio.play("beep",1))):s.plant=Math.max(0,s.plant-e*.5)}this.targetsLeft=i,this.phase==="op"&&i===0&&this.completeObjective();break}case"capture":{let i=0;for(let s of this.zones){if(s.owner==="player")continue;i++;let a=t.alive&&Math.hypot(t.x-s.x,t.z-s.z)<s.r,o=this.enemies.some(l=>!l.dead&&Math.hypot(l.x-s.x,l.z-s.z)<s.r);a&&!o?(s.prog+=e/6,Math.floor(s.prog*10)!==Math.floor((s.prog-e/6)*10)&&this.audio.play("beep",.4)):a||(s.prog=Math.max(0,s.prog-e/20)),s.prog>=1&&(s.owner="player",this.setZoneCol(s.ring,"blue"),this.audio.play("capture"),this.ui.toast(`ZONE ${s.label} CAPTURED`,"blue"),this.xpRun+=50,s.flag.traverse(l=>{l.isMesh&&/flag|cloth|red/i.test(l.material.name+l.name)&&(l.material=l.material.clone(),l.material.color.setHex(3112447))}),this.reinforce(3,s.x,s.z))}this.zonesLeft=i,this.phase==="op"&&i===0&&this.completeObjective();break}case"survival":this.updSurvival(e);break;default:break}if(this.phase==="exfil"){this.timer-=e,this.spawnT-=e,this.spawnT<=0&&this.enemies.filter(s=>!s.dead).length<7&&(this.spawnT=7-Math.min(3,this.diff),this.reinforce(2));let i=this.heli;if(i&&i.st==="wait"){let s=Math.hypot(t.x-this.lz.x,t.z-this.lz.z)<5.2&&t.alive,a=!this.hostage||Math.hypot(this.hostage.x-this.lz.x,this.hostage.z-this.lz.z)<6.5;if(s&&a){this.extract();return}}this.timer<=0&&this.state==="play"&&(this.timer=0,this.end(!1,"exfil"))}}completeObjective(){if(this.phase!=="op")return;this.phase="exfil",this.objDone=!0,this.opTime=this.time;let e=this.p,t=null,n=-1;for(let s=0;s<40;s++){let[a,o]=this.world.openSpot(this.rng,[],0,50,8),l=Math.hypot(a-e.x,o-e.z);l>n&&l<62&&!this.world.blockedR(a,o,5)&&(n=l,t=[a,o])}t||(t=this.world.openSpot(this.rng,[[e.x,e.z,25]])),this.lz={x:t[0],z:t[1]},this.timer=this.m.exfil+Math.round(n/6),this.spawnT=3,this.lzRing=this.zoneRing(this.lz.x,this.lz.z,5.2,"green"),this.fx.emitter(this.lz.x+3,.3,this.lz.z+2.5,"green",9);let i=this.heli||this.makeHeli(this.lz.x-60,this.lz.z-40,26);this.heli=i,i.g.visible=!0,i.x=this.lz.x-60,i.z=this.lz.z-40,i.y=26,i.st="land",i.tx=this.lz.x-4.5,i.tz=this.lz.z,this.audio.heli(!0,.6),this.ui.exfilBanner(this),this.audio.play("radio")}reinforce(e,t,n){let i=this.p;for(let s=0;s<e;s++){let a,o,l=!1;for(let c=0;c<40&&!l;c++){if(t!==void 0){let h=Math.random()*6.28,u=16+Math.random()*10;a=t+Math.cos(h)*u,o=n+Math.sin(h)*u}else{let h=Math.floor(Math.random()*4),u=(Math.random()*2-1)*(Ae-4);[a,o]=h===0?[u,-Ae+3]:h===1?[u,Ae-3]:h===2?[-Ae+3,u]:[Ae-3,u]}l=Math.abs(a)<Ae-2&&Math.abs(o)<Ae-2&&!this.world.blockedR(a,o,.6)&&Math.hypot(a-i.x,o-i.z)>15}l&&this.spawnEnemy(this.pickType(Math.random),a,o,{alert:!0})}}updSurvival(e){let t=this.enemies.filter(n=>!n.dead).length;if(this.spawnQ>0)this.spawnT-=e,this.spawnT<=0&&t<9&&(this.spawnT=Math.max(.6,1.8-this.wave*.08),this.spawnQ--,this.reinforce(1));else if(t===0&&(this.waveT<=0&&this.wave>0&&(this.waveT=5,this.ui.toast(`WAVE ${this.wave} CLEARED`,"gold"),this.audio.play("wave"),this.xpRun+=30+this.wave*10,this.dropSupply()),this.waveT-=e,this.waveT<=0)){this.wave++,this.spawnQ=4+this.wave*2,this.spawnT=.5,this.diff=1+this.wave*.12,this.ui.waveBanner(this.wave),this.audio.play("alarm",.6);let n=["rifle"];this.wave>=2&&n.push("shotgun"),this.wave>=3&&n.push("sniper"),this.wave>=4&&n.push("heavy"),this.wave>=6&&n.push("rocket"),this.types=n}}dropSupply(){let e=this.p;this.addPickup("med",e.x+2,e.z+1),this.addPickup("nade",e.x-2,e.z+1)}extract(){let e=this.p;e.inHeli=!0,e.prone=!1,e.pk=0,e.ch.prone=0,this.state="outro",this.outT=0,this.camMode="outro",this.ui.hudOn(!1),e.ch.root.visible=!1,this.hostage&&(this.hostage.ch.root.visible=!1),this.heli.st="lift",this.audio.play("capture"),this.ents.remove(this.lzRing),this.lzRing=null;for(let t of this.enemies)t.dead||(t.st="idle")}updOutro(e){this.outT+=e,this.outT>3.2&&!this.ended&&this.end(!0,"extracted")}updHeli(e){let t=this.heli;if(t){if(t.t+=e,t.g.userData.rotor&&(t.g.userData.rotor.rotation.z+=e*30),fp(t.g,e),t.g.visible&&t.y<10&&t.st!=="leave"&&t.st!=="gone"){for(let n=0;n<2;n++)if(Math.random()<.7*(1-t.y/10)){let i=Math.random()*6.283,s=2.5+Math.random()*4;this.fx.impact(t.x+Math.sin(i)*s,.15,t.z+Math.cos(i)*s,Math.sin(i),Math.cos(i),"dust")}}if(t.st==="insert"){let n=t.tx-t.x,i=t.tz-t.z,s=Math.hypot(n,i);if(s>.3){let a=Math.min(s,Math.max(4,s*1.6))*e;t.x+=n/s*a,t.z+=i/s*a,t.yaw=zn(t.yaw,Math.atan2(n,i),3,e)}t.y+=(9-t.y)*Math.min(1,e*1.5)}else if(t.st==="leave")t.x+=Math.sin(t.yaw)*22*e,t.z+=Math.cos(t.yaw)*22*e,t.y+=e*5,t.y>40&&(t.st="gone",t.g.visible=!1,this.audio.heli(!1));else if(t.st==="land"){let n=t.tx-t.x,i=t.tz-t.z,s=Math.hypot(n,i);if(s>.3){let o=Math.min(s,Math.max(5,s*1.2))*e;t.x+=n/s*o,t.z+=i/s*o,t.yaw=zn(t.yaw,Math.atan2(n,i),3,e)}let a=s<6?.05:14;t.y+=(a-t.y)*Math.min(1,e*1.2),s<.5&&t.y<.3&&(t.st="wait",this.ui.toast("CHOPPER ON THE GROUND \u2014 GET IN!","green"))}else t.st==="lift"&&(t.y+=e*(2+t.y*.8),t.x+=Math.sin(t.yaw)*t.y*.8*e,t.z+=Math.cos(t.yaw)*t.y*.8*e);t.g.position.set(t.x,t.y+(t.st==="wait"?0:Math.sin(t.t*2)*.15),t.z),t.g.rotation.set(t.st==="insert"||t.st==="land"?.08:t.st==="lift"?-.1:0,t.yaw,0)}}end(e,t){if(this.ended&&this.endedFor===this.cfg)return;this.ended=!0,this.endedFor=this.cfg,this.endReason=t,this.state=e?"won":"over",this.ui.hudOn(!1),this.audio.heli(!1);let n={win:e,reason:t,kills:this.kills,coins:this.coinsRun,xp:this.xpRun,time:this.time,hp:this.p.hp/this.p.maxHp,mode:this.mode,mission:this.m,wave:this.wave};this.mode==="survival"&&(n.win=!1),this.onFinish&&this.onFinish(n),setTimeout(()=>this.onEnd&&this.onEnd(n),e?200:1600)}revive(){let e=this.p;e.alive=!0,e.hp=e.maxHp,this.state="play",this.ended=!1,this.revived=!0,e.rollT=0,e.regenT=0,this.timeLimit&&this.timer<30&&this.phase==="op"&&(this.timer=30),this.phase==="exfil"&&this.timer<25&&(this.timer=25);for(let t of this.enemies)!t.dead&&Math.hypot(t.x-e.x,t.z-e.z)<9&&this.damageEnemy(t,9999,"explosive");this.fx.ring(e.x,e.z,14,.6,6737151),Xt(e.ch,"Idle_Gun",.1),this.ui.hudOn(!0),this.ui.toast("BACK IN THE FIGHT","blue")}markers(){let e=[];if(this.phase==="exfil"&&this.lz)e.push({x:this.lz.x,z:this.lz.z,y:2,kind:"lz",label:"EXFIL"});else{for(let t of this.targets)t.done||e.push({x:t.x,z:t.z,y:3,kind:"target",label:t.planted?Math.ceil(t.boomT)+"s":"PLANT",prog:t.planted?1:t.plant/1.5});for(let t of this.zones)t.owner!=="player"&&e.push({x:t.x,z:t.z,y:4,kind:"zone",label:t.label,prog:t.prog});this.hostage&&!this.hostage.follow&&e.push({x:this.hostage.x,z:this.hostage.z,y:2.4,kind:"hostage",label:"AGENT"}),this.gunship&&!this.gunship.dead&&this.gunship.hp<this.gunship.maxHp&&e.push({x:this.gunship.x,z:this.gunship.z,y:this.gunship.y+2.5,kind:"tank",label:"GUNSHIP",prog:this.gunship.hp/this.gunship.maxHp,bar:!0}),this.tank&&!this.tank.dead&&e.push({x:this.tank.x,z:this.tank.z,y:4,kind:"tank",label:"TANK",prog:this.tank.hp/this.tank.maxHp,bar:!0})}return e}};var pp=[["barrel","barrier1","barrierL","building_a","building_big","container_a","container_green","container_red","container_small","crate1","crate2","expbarrel","heli","sandbags","soldier_real","streetlight","townhouse","w_ar_west"],["barrel","barrier1","building_a","building_big","container_red","crate1","crate2","expbarrel","generator","guardtower","heli","humvee","jeep","palm","palm2","rock","rocklarge","sandbags","sandbags_small","soldier_real","stonewall","tent","w_ar_west"],["barrel","barrier1","container_a","container_green","container_red","container_small","crate1","crate2","expbarrel","generator","guardtower","heli","humvee","metalfence","pines","radiotower","rock","rocklarge","sandbags","sandbags_small","soldier_real","streetlight","tent","w_ar_west"],["barrel","barrier1","bush","container_red","crate1","crate2","expbarrel","generator","guardtower","heli","humvee","jeep","palm","palm2","pines","rock","rocklarge","sandbags","sandbags_small","soldier_real","stonewall","tent","w_ar_west"],["barrel","barrier1","barrierL","building_a","building_big","container_a","container_red","container_small","crate1","crate2","expbarrel","heli","humvee","sandbags","sandbags_small","soldier_real","streetlight","townhouse","w_ar_west"]],cl=[["barrel","barrel_explosive","barrier1","barrierL","building_a","building_big","container_a","container_green","container_red","container_small","crate1","crate2","expbarrel","generator","heli","sandbags","soldier_real","streetlight","townhouse"],["barrel","barrel_explosive","barrier1","barrierL","building_a","building_big","container_a","container_green","container_red","container_small","crate1","crate2","expbarrel","generator","guardtower","heli","humvee","jeep","palm","palm2","rock","rocklarge","sandbags","sandbags_small","soldier_real","stonewall","streetlight","tent","townhouse"],["barrel","barrel_explosive","barrier1","barrierL","building_a","building_big","container_a","container_green","container_red","container_small","crate1","crate2","expbarrel","generator","guardtower","heli","humvee","jeep","metalfence","palm","palm2","pines","radiotower","rock","rocklarge","sandbags","sandbags_small","soldier_real","stonewall","streetlight","tent","townhouse"],["barrel","barrel_explosive","barrier1","barrierL","building_a","building_big","bush","container_a","container_green","container_red","container_small","crate1","crate2","expbarrel","generator","guardtower","heli","humvee","jeep","metalfence","palm","palm2","pines","radiotower","rock","rocklarge","sandbags","sandbags_small","soldier_real","stonewall","streetlight","tent","townhouse"],["barrel","barrel_explosive","barrier1","barrierL","building_a","building_big","bush","container_a","container_green","container_red","container_small","crate1","crate2","expbarrel","generator","guardtower","heli","humvee","jeep","metalfence","palm","palm2","pines","radiotower","rock","rocklarge","sandbags","sandbags_small","soldier_real","stonewall","streetlight","tent","townhouse"]],Iu={rescue:["agent_real"],armor:["tank"],capture:["flag"],sabotage:["dish","sam","generator"]};var Nv={uniforms:{tDiffuse:{value:null},sat:{value:1.12},vig:{value:.28},tint:{value:new I(1,1,1)},con:{value:1.06}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float sat; uniform float vig; uniform float con; uniform vec3 tint; varying vec2 vUv;
  void main(){ vec4 c = texture2D(tDiffuse, vUv); float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
    c.rgb = max(mix(vec3(l), c.rgb, sat), 0.0) * tint; c.rgb = (c.rgb - 0.5) * con + 0.5; vec2 d = vUv - 0.5; c.rgb *= 1.0 - dot(d, d) * vig * 2.0; gl_FragColor = vec4(max(c.rgb, 0.0), c.a); }`};Bh.load();var It=Bh,wi=It.data.settings,Tt=new Wo;Tt.setVolumes(wi.sfx,wi.music);var _p=()=>wi.quality!=="auto"?wi.quality:ua?"medium":"high",Zn=_p(),Ki=document.getElementById("c"),cn=new mo({canvas:Ki,antialias:!1,powerPreference:"high-performance",stencil:!1});cn.toneMapping=aa;cn.toneMappingExposure=1.05;cn.shadowMap.enabled=!0;cn.shadowMap.type=gh;var wr=new ir,pt=new Pt(52,innerWidth/innerHeight,.12,600);pt.position.set(0,22,14);var Zi=new Yo(wr,pt);Zi.shakeOn=wi.shake;var fe=new ol(It,Tt),ce=new ll({scene:wr,camera:pt,fx:Zi,audio:Tt,ui:fe,save:It,renderer:cn}),sn=null,ml=null,gl=null;function Uv(){if(sn&&(sn.dispose(),sn=null),Zn==="low")return;let r=cn.getDrawingBufferSize(new ye),e=new Gt(r.x,r.y,{type:zt,samples:Zn==="high"?4:0});sn=new Ho(cn,e),sn.addPass(new Vo(wr,pt)),ml=new gr(new ye(r.x/2,r.y/2),Zn==="high"?.5:.38,.4,1.8),sn.addPass(ml),gl=new mr(Nv),sn.addPass(gl),sn.addPass(new Go),yl()}function yl(){let r=ce.world.T;gl&&r&&gl.uniforms.tint.value.set(...r.tint),r&&(cn.toneMappingExposure=r.exp),r&&ml&&(ml.threshold=r.bth||1.2)}var Er={snap:!1,snapPos:!1},yp=window.matchMedia("(pointer:coarse)");function Vn(){let r=window.visualViewport;return Math.max(1,Math.round(r&&r.width?r.width:innerWidth))}function Jn(){let r=window.visualViewport;return Math.max(1,Math.round(r&&r.height?r.height:innerHeight))}var Bu="";function Ov(r){return r>=1.3?52:r<=.55?66:52+(1.3-r)/.75*14}function Tr(){let r=Vn(),e=Jn(),t=Math.min(window.devicePixelRatio||1,2);Bu=r+"x"+e,cn.setPixelRatio(t),cn.setSize(r,e,!1),pt.aspect=r/e,pt.fov=Ov(r/e),pt.updateProjectionMatrix(),sn&&(sn.setPixelRatio(t),sn.setSize(r,e)),Zi.setViewport(e*t,pt.fov),kv(!0),typeof gp=="function"&&gp()}function vp(){Tr();for(let r of[120,350,800])setTimeout(()=>{Bu!==Vn()+"x"+Jn()&&Tr()},r)}function zu(){Zi.quality=Zn,ce.world.setShadowQuality(Zn),Uv(),Tr()}addEventListener("resize",Tr);addEventListener("orientationchange",vp);window.visualViewport&&window.visualViewport.addEventListener("resize",Tr);screen.orientation&&screen.orientation.addEventListener&&screen.orientation.addEventListener("change",vp);setInterval(()=>{Bu!==Vn()+"x"+Jn()&&Tr()},500);var rn={ok:!1,api:null,load(){return new Promise(r=>{let e=!1,t=()=>{e||(e=!0,r())};try{let n=document.createElement("script");n.src="https://sdk.crazygames.com/crazygames-sdk-v3.js",n.async=!0,n.onload=async()=>{try{let i=window.CrazyGames&&window.CrazyGames.SDK;i&&(await i.init(),this.api=i,i.environment!=="disabled"&&(this.ok=!0))}catch{this.ok=!1}t()},n.onerror=t,document.head.appendChild(n),setTimeout(t,4e3)}catch{t()}})},g(r){try{this.api&&this.api.game&&this.api.game[r]&&this.api.game[r]()}catch{}},ad(r){return new Promise(e=>{if(!this.ok){e(!1);return}try{this.api.ad.requestAd(r,{adStarted:()=>{Tt.setMuted(!0)},adFinished:()=>{Tt.setMuted(!1),e(!0)},adError:()=>{Tt.setMuted(!1),e(!1)}})}catch{Tt.setMuted(!1),e(!1)}})}},xl=!1;function Hu(){xl||(xl=!0,rn.g("gameplayStart"))}function vl(){xl&&(xl=!1,rn.g("gameplayStop"))}var Rn={},wt={mx:0,mz:0,ax:0,az:1,aimActive:!1,fire:!1,roll:!1,grenade:!1,strike:!1,reload:!1,touch:ua,aimDist:0},jn={x:Vn()/2,y:Jn()/2,down:!1,inside:!1},Eb=new Lo,Tb=new Nn(new I(0,1,0),-1.2),Ab=new I,Rb=new ye;addEventListener("keydown",r=>{Rn[r.code]=!0,Tt.init(),(r.code==="Escape"||r.code==="KeyP")&&(ce.state==="play"?Ar():ce.state==="paused"&&fe.cur==="pause"&&Vu()),ce.state==="play"&&((r.code==="Space"||r.code==="ShiftLeft")&&(wt.roll=!0),(r.code==="KeyG"||r.code==="KeyE")&&(wt.grenade=!0),(r.code==="KeyQ"||r.code==="KeyF")&&(wt.strike=!0),r.code==="KeyR"&&(wt.reload=!0),(r.code==="KeyC"||r.code==="ControlLeft"||r.code==="ControlRight")&&(wt.prone=!0)),["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(r.code)&&r.preventDefault()});addEventListener("keyup",r=>{Rn[r.code]=!1});addEventListener("blur",()=>{for(let r in Rn)Rn[r]=!1;jn.down=!1,ce.state==="play"&&Ar()});document.addEventListener("visibilitychange",()=>{document.hidden&&ce.state==="play"&&Ar()});addEventListener("contextmenu",r=>r.preventDefault());var ln={L:{id:null,bx:0,by:0,x:0,y:0,el:document.getElementById("stickL"),rest:[0,0]},R:{id:null,bx:0,by:0,x:0,y:0,el:document.getElementById("stickR"),rest:[0,0]}},$i={G:document.getElementById("tbG"),R:document.getElementById("tbR"),S:document.getElementById("tbS"),L:document.getElementById("tbL"),P:document.getElementById("tbP")},_n=60,ya=null;function kv(r){let e=Vn(),t=Jn(),n=Math.min(e,t),i=t>e;_n=$n(n*.11,50,85),r&&ya!==null&&ya!==i&&Gu(),ya!==null&&ya!==i&&(Er.snap=!0,Er.snapPos=!0),ya=i;let s=Math.max(16,Math.min(e,t)*.045),a=Math.max(22,t*(i?.05:.07));ln.L.rest=[Math.max(_n+s,i?0:e*.12),t-_n-a],ln.R.rest=[e-Math.max(_n+s,i?0:e*.12),t-_n-a];for(let f of["L","R"]){let g=ln[f];g.id===null&&(g.bx=g.rest[0],g.by=g.rest[1],Ma(g))}let[o,l]=ln.R.rest,c=$n(n*.095,50,74),h=_n+c*(i?.8:.85),u=(f,g)=>{let x=$n(o+Math.cos(g)*h-c/2,6,e-c-6),m=$n(l+Math.sin(g)*h-c/2,6,t-c-6);f.style.left=x+"px",f.style.top=m+"px"},d=[.98,1.17,1.36,1.55,1.74];u($i.P,Math.PI*d[0]),u($i.R,Math.PI*d[1]),u($i.G,Math.PI*d[2]),u($i.S,Math.PI*d[3]),u($i.L,Math.PI*d[4])}function Ma(r){r.el.style.left=r.bx+"px",r.el.style.top=r.by+"px",r.el.firstElementChild.style.transform=`translate(${r.x*_n*.55}px,${r.y*_n*.55}px)`}for(let[r,e]of Object.entries($i)){e.addEventListener("pointerdown",t=>{t.stopPropagation(),t.preventDefault(),Tt.init(),e.classList.add("act"),r==="G"&&(wt.grenade=!0),r==="R"&&(wt.roll=!0),r==="S"&&(wt.strike=!0),r==="L"&&(wt.reload=!0),r==="P"&&(wt.prone=!0)});for(let t of["pointerup","pointercancel","pointerleave"])e.addEventListener(t,()=>e.classList.remove("act"))}var le={yaw:0,pitch:.2,d:4.4,lookId:null,lx:0,ly:0,fireId:null,locked:!1,hadLock:!1,px:0,py:0,pz:0,init:!1},Fv=.0062,Bv=.0024;function mp(r,e,t){le.yaw-=r*t,le.pitch=$n(le.pitch+e*t*.8,-.1,.6)}function Mp(){try{if(!fe.touch&&document.pointerLockElement!==Ki&&Ki.requestPointerLock){let r=Ki.requestPointerLock();r&&r.catch&&r.catch(()=>{})}}catch{}}document.addEventListener("pointerlockchange",()=>{le.locked=document.pointerLockElement===Ki,le.locked?le.hadLock=!0:(jn.down=!1,le.hadLock&&ce.state==="play"&&Ar())});document.addEventListener("pointerlockerror",()=>{le.locked=!1});addEventListener("pointerdown",r=>{if(Tt.init(),!Tt.musicTimer&&ce.state==="menu"&&Tt.startMusic(0),r.pointerType==="mouse"){r.target===Ki&&(ce.state==="play"&&!le.locked&&Mp(),jn.down=r.button===0,r.button===2&&ce.state==="play"&&(wt.grenade=!0));return}if(wt.touch=!0,fe.touch||(fe.touch=!0,document.body.classList.add("touch"),ce.state==="play"&&fe.hudOn(!0)),Sp(),ce.state!=="play"||r.target!==Ki)return;if(r.clientX<Vn()*.42){let n=ln.L;if(n.id!==null)return;n.id=r.pointerId,n.bx=r.clientX,n.by=r.clientY,n.x=0,n.y=0,Ma(n);return}let[e,t]=ln.R.rest;Math.hypot(r.clientX-e,r.clientY-t)<_n*1.25&&le.fireId===null&&(le.fireId=r.pointerId,ln.R.el.classList.add("act")),le.lookId===null&&(le.lookId=r.pointerId,le.lx=r.clientX,le.ly=r.clientY)});addEventListener("pointermove",r=>{if(r.pointerType==="mouse"){jn.x=r.clientX,jn.y=r.clientY,jn.inside=!0,le.locked&&ce.state==="play"&&mp(r.movementX||0,r.movementY||0,Bv);return}r.pointerId===le.lookId&&(mp(r.clientX-le.lx,r.clientY-le.ly,Fv),le.lx=r.clientX,le.ly=r.clientY);let e=ln.L.id===r.pointerId?ln.L:null;if(!e)return;let t=(r.clientX-e.bx)/_n,n=(r.clientY-e.by)/_n,i=Math.hypot(t,n);i>1&&(e.bx+=t/i*(i-1)*_n,e.by+=n/i*(i-1)*_n,t/=i,n/=i),e.x=t,e.y=n,Ma(e)});var bp=r=>{if(r.pointerType==="mouse"){r.button===0&&(jn.down=!1);return}r.pointerId===le.lookId&&(le.lookId=null),r.pointerId===le.fireId&&(le.fireId=null,ln.R.el.classList.remove("act"));let e=ln.L;e.id===r.pointerId&&(e.id=null,e.x=0,e.y=0,e.bx=e.rest[0],e.by=e.rest[1],Ma(e))};addEventListener("pointerup",bp);addEventListener("pointercancel",bp);Ki.addEventListener("mouseleave",()=>{jn.inside=!1});var nn=new I;function zv(){if(window.__bot){let d=window.__bot();if(d){Object.assign(wt,d);return}}let r=0,e=0;(Rn.KeyW||Rn.ArrowUp)&&(e-=1),(Rn.KeyS||Rn.ArrowDown)&&(e+=1),(Rn.KeyA||Rn.ArrowLeft)&&(r-=1),(Rn.KeyD||Rn.ArrowRight)&&(r+=1);let t=Math.hypot(r,e);t>0&&(r/=t,e/=t);let n=ln.L;n.id!==null&&Math.hypot(n.x,n.y)>.12&&(r=n.x,e=n.y);let i=Math.sin(le.yaw),s=Math.cos(le.yaw);wt.mx=i*-e+-s*r,wt.mz=s*-e+i*r,wt.fire=le.fireId!==null||jn.down&&(le.locked||!fe.touch);let a=ce.p;if(wt.aimActive=!1,!a)return;pt.getWorldDirection(nn);let o=pt.position,l=Math.hypot(nn.x,nn.z)||1,c=nn.x/l,h=nn.z/l,u=60;for(let d of ce.enemies){if(d.dead)continue;let f=d.x-o.x,g=1.1-o.y,x=d.z-o.z,m=f*nn.x+g*nn.y+x*nn.z;if(m<1||m>u)continue;let p=f-nn.x*m,M=g-nn.y*m,v=x-nn.z*m;p*p+M*M+v*v<.9*.9*(1+m/25)&&(u=m,c=d.x-a.x,h=d.z-a.z)}if(u===60){let d=o.x+nn.x/l*25,f=o.z+nn.z/l*25;c=d-a.x,h=f-a.z}wt.ax=c,wt.az=h,wt.aimActive=!0,wt.aimDist=nn.y<-.02?$n((1-o.y)/nn.y*l,4,18):18}function Sp(){try{screen.orientation&&screen.orientation.lock&&document.fullscreenElement&&screen.orientation.lock("landscape").catch(()=>{})}catch{}}document.addEventListener("fullscreenchange",Sp);var Hv=document.getElementById("rot"),Pu=!1;function gp(){let r=(fe.touch||yp.matches)&&Jn()>Vn();Hv.classList.toggle("show",r),r&&ce.state==="play"?(Ar(),Pu=!0):!r&&Pu&&(Pu=!1,ce.state==="paused"&&fe.cur==="pause"&&Vu())}var Lu={x:0,z:0,lx:0,lz:0,h:14.5,back:10,t:0},Sr=new I;function Vv(){let r=Vn()/Jn(),e=fe.touch||yp.matches?10:8.5,t=r>=1.6?e:r<=.55?16:e+(1.6-r)/1.05*(16-e);return{hh:t,hw:t*r,k:t/Math.tan(pt.fov*Math.PI/360)/17.6}}function Gv(r){if(Lu.t+=r,window.__camHold){window.__camHold(pt,r);return}let e=ce.p,t=Vv(),n=t.k;if(ce.camMode==="menu"){let c=fe.cur==="armory",h=Lu.t*.08,u=c?1.6:2.6,d=3,f=c?5.4:7.2;pt.position.set(u+Math.sin(h)*.6,d,f),Sr.set(c?-.9:-1.6,1.15,0),pt.lookAt(Sr);return}if(!e)return;window.__bot&&window.__botOn!==!1&&(le.yaw=zn(le.yaw,e.aim,6,r),le.pitch=xr(le.pitch,.2,3,r)),$i.P&&$i.P.classList.toggle("on",!!e.prone);let i=document.getElementById("abP");i&&i.classList.toggle("on",!!e.prone);let s=Wv(e,r);if(ce.camMode==="intro"){let c=Math.min(1,ce.introT/3.2),h=c*c*(3-2*c),u=(1-h)*.9+le.yaw+Math.PI,d=e.x+Math.sin(u)*26,f=30,g=e.z+Math.cos(u)*26;pt.position.set(d+(s.cx-d)*h,f+(s.cy-f)*h,g+(s.cz-g)*h),Sr.set(e.x+(s.tx-e.x)*h,s.ty*h,e.z+(s.tz-e.z)*h),pt.lookAt(Sr);return}if(ce.camMode==="outro"&&ce.heli){let c=ce.heli,h=ce.outT||0;pt.position.set(c.x+9-h*1.2,c.y+10+h*1.6,c.z+13),pt.lookAt(c.x,c.y+.5,c.z);return}let[a,o,l]=Zi.shakeOffset(Lu.t);pt.position.set(s.cx+a*.25,s.cy+o*.25,s.cz+l*.25),Sr.set(s.tx,s.ty,s.tz),pt.lookAt(Sr)}var Si=new I;function Wv(r,e){let t=Math.cos(le.pitch),n=Math.sin(le.pitch),i=Math.sin(le.yaw),s=Math.cos(le.yaw);Si.set(i*t,-n,s*t);let a=ce.world,o=(r.y||0)+1.65-.85*(r.pk||0),l=.72,c=-s,h=i,u=a.ray(r.x,r.z,r.x+c*(l+.3),r.z+h*(l+.3));u<1&&(l=Math.max(0,(l+.3)*u-.3));let d=r.x+c*l,f=r.z+h*l;(Er.snapPos||!le.init)&&(le.px=d,le.pz=f,le.py=o,le.init=!0,Er.snapPos=!1),le.px=xr(le.px,d,14,e),le.pz=xr(le.pz,f,14,e),le.py=xr(le.py,o,10,e);let g=Vn()<Jn()?5.4:4.4,x=a.ray(le.px,le.pz,le.px-Si.x*(g+.4),le.pz-Si.z*(g+.4)),m=x<1?Math.max(1.25,(g+.4)*x-.45):g;le.d=m<le.d?m:xr(le.d,m,3,e);let p=le.px-Si.x*le.d,M=le.pz-Si.z*le.d,v=Math.max(.5,le.py-Si.y*le.d+Math.max(0,g-le.d)*.4);return{cx:p,cy:v,cz:M,tx:le.px+Si.x*12,ty:le.py+Si.y*12,tz:le.pz+Si.z*12}}var hl=new I;function wp(r,e,t){return hl.set(r,e,t).project(pt),hl.z>1?[0,0,!1]:[(hl.x*.5+.5)*Vn(),(-hl.y*.5+.5)*Jn(),!0]}fe.project=(r,e,t)=>{let n=wp(r,e,t);return n[2]?n:null};var Ou=null,ku=0,va=null,Ep=["w_akm","w_shotgun_pump","w_sniper_east","w_ar_east","bazooka"],_l=r=>(Wt.find(e=>e.id===r)||Wt[0]).model,Ml=r=>{let e=Tn[r]||Tn[0];return[e.ground,e.id==="jungle"?"dirt":"asphalt"]},Xv=r=>[...pp[r],"soldier_real","heli",_l(It.data.weapon)];function Tp(r){let e=r.mission&&r.mission.t||0,t=r.mission&&r.mission.obj;return[...cl[e],...Iu[t]||[],"soldier_real","heli","heli2","barrel_explosive",...Ep,_l(It.data.weapon),...fe.trial?[_l(fe.trial)]:[]]}var ul=!1;function pl(r){if(ul)return;let e=Tp(r),t=Ml(r.mission&&r.mission.t||0);if(Ru(e)&&t.every(i=>qe.tex[i])){xp(r);return}ul=!0,fe.hideScreens(),fe.setLoad(.02,"Deploying");let n=document.getElementById("splash");n.classList.add("show"),Promise.all([Mi(e,i=>fe.setLoad(.05+i*.9,"Deploying")),ga(t)]).then(()=>{ul=!1,n.classList.remove("show"),xp(r)}).catch(i=>{console.error(i),ul=!1,n.classList.remove("show"),fe.openMenu(),fe.toast("CONNECTION ERROR - TRY AGAIN","red")})}async function Ap(){let r=It.data.lastTheater||0,e=[r,...[0,1,2,3,4].filter(i=>i!==r)],t=[_l(It.data.weapon),...Ep,"heli2",...cl[r],...Object.values(Iu).flat(),...e.flatMap(i=>cl[i]),...Wt.map(i=>i.model)],n=[...new Set(t)].filter(i=>!qe.models[i]);for(let i=0;i<n.length;i+=3){for(;["play","intro","outro"].includes(ce.state);)await new Promise(s=>setTimeout(s,2e3));try{await Mi(n.slice(i,i+3))}catch{}await new Promise(s=>setTimeout(s,60))}for(let i of e)try{await ga(Ml(i))}catch{}}function xp(r){fe.hideScreens(),Ou=r;let e=It.data;r.mission&&r.mode==="campaign"&&(e.lastTheater=r.mission.t),It.save();let t=e.weapon,n=e.skin;fe.trialActive=!1,fe.trial&&(e.weapon=fe.trial,fe.trialActive=!0),fe.skinTrial&&(e.skin=fe.skinTrial),ce.ended=!1,ce.start(r),ce.p.L.trialReal=t,fe.trial&&(e.weapon=t,fe.trial=null),fe.skinTrial&&(e.skin=n,fe.skinTrial=null),yl(),Tt.startMusic(1),Tt.intensity=1,Hu(),Er.snap=!0,Er.snapPos=!0,le.yaw=ce.p.aim,le.pitch=.2,le.d=4.4,!fe.touch&&!le.locked&&setTimeout(()=>{ce.state==="play"&&!le.locked&&fe.toast("CLICK TO AIM  \xB7  MOUSE TO LOOK","gold")},3600)}function Ar(){ce.state==="play"&&(ce.state="paused",fe.show("pause"),vl(),Tt.intensity=0,Gu())}function Vu(){ce.state==="paused"&&(fe.hideScreens(),ce.state="play",Mp(),Hu(),Tt.intensity=1)}function Gu(){for(let r of[ln.L,ln.R])r.id=null,r.x=0,r.y=0,r.bx=r.rest[0],r.by=r.rest[1],Ma(r);jn.down=!1}function Du(){vl(),Tt.intensity=0,ce.showcase(It.data.lastTheater||0),yl(),fe.hudOn(!1),fe.openMenu()}async function Nu(){rn.ok&&ku>=2&&(ku=0,await rn.ad("midgame"))}ce.onFinish=()=>vl();ce.onEnd=r=>{vl(),Tt.intensity=0,ku++,Gu();let e=It.data,t=[],n=0,i=0;if(r.win&&r.mode!=="survival"){let s=r.mission,a=Math.max(0,ce.time-3.2),o=[!0,a<=s.par,r.hp>=.5&&!ce.revived],l=o.filter(Boolean).length,c=s.id==="daily"?0:e.stars[s.id]||0,h=r.mode==="daily"&&!(e.dailyOp.day===Kn()&&e.dailyOp.done),u=s.reward+l*40;r.mode==="daily"&&(u=h?u+300:Math.round(u*.5)),n=r.coins+u,i=r.xp+120+l*40,t.push(["HOSTILES",r.kills],["TIME",qi(a)+(o[1]?"":" (PAR "+qi(s.par)+")")],["CASH COLLECTED",gn(r.coins)],["MISSION PAY",gn(u)],["XP","+"+i]),s.id!=="daily"&&l>c&&(e.stars[s.id]=l,fe.chalProgress("stars",l-c)),r.mode==="daily"&&(e.dailyOp={day:Kn(),done:!0}),e.stats.extracts++,fe.chalProgress("extracts",1),Rp(n,i,r),va={total:n,done:!1},l===3&&rn.g("happytime"),fe.showResult(r,{stars:o,lines:t,total:n})}else{let s=e.best.wave;r.mode==="survival"?(n=r.coins+r.wave*40,i=r.xp+r.wave*30,r.wave>e.best.wave&&(e.best.wave=r.wave),fe.chalProgress("waves",r.wave,"max"),t.push(["WAVE REACHED",r.wave],["HOSTILES",r.kills],["CASH",gn(n)],["XP","+"+i])):(n=r.coins,i=Math.round(r.xp*.5),t.push(["HOSTILES",r.kills],["CASH KEPT",gn(n)],["XP","+"+i])),e.stats.deaths++;let a=rn.ok&&!ce.revived&&(r.reason==="kia"||r.reason==="time"||r.reason==="exfil");ce.pendingFail={total:n,xp:i,r},fe.showFail(r,{lines:t,prevBest:s},a)}};function Rp(r,e,t){let n=It.data,i=ms(n.xp).r;n.coins+=r,n.xp+=e,fe.chalProgress("kills",t.kills),fe.chalProgress("grenade",ce.stats.grenadeKills),fe.chalProgress("strikes",ce.stats.strikes),n.stats.missions++,It.save(),ms(n.xp).r>i&&setTimeout(()=>{fe.toast("PROMOTED: "+ms(n.xp).title,"gold"),Tt.play("levelup")},900)}function dl(){if(ce.pendingFail){let r=ce.pendingFail;ce.pendingFail=null,Rp(r.total,r.xp,r.r)}}fe.actions={startMission:r=>{dl(),pl(r)},pause:Ar,resume:Vu,restart:async()=>{dl(),fe.hideScreens(),await Nu(),pl(Ou)},quit:()=>{ce.state="over",ce.pendingFail={total:ce.coinsRun,xp:0,r:{kills:ce.kills}},dl(),Du()},toMenu:async()=>{dl(),fe.hideScreens(),await Nu(),Du()},next:async()=>{let r=Ou.mission.n+1;fe.hideScreens(),await Nu(),r<tn.length&&fe.unlocked(r)?pl({mode:"campaign",mission:tn[r]}):(Du(),fe.openCampaign())},doubleReward:async()=>{if(!va||va.done)return;await rn.ad("rewarded")?(va.done=!0,It.data.coins+=va.total,It.save(),fe.refreshTop(),document.getElementById("rsDouble").disabled=!0,document.getElementById("rsDouble").textContent="REWARD DOUBLED",Tt.play("buy")):fe.toast("AD NOT AVAILABLE","red")},revive:async()=>{await rn.ad("rewarded")?(ce.pendingFail=null,fe.hideScreens(),ce.revive(),Hu(),Tt.intensity=1):fe.toast("AD NOT AVAILABLE","red")},ad:r=>rn.ad(r),preview:(r,e)=>ce.setPreview(r,e),menuView:()=>{ce.mode!=="menu"&&ce.showcase(It.data.lastTheater||0)},settings:()=>{Tt.setVolumes(wi.sfx,wi.music),Zi.shakeOn=wi.shake;let r=_p();r!==Zn&&(Zn=r,zu())}};fe.onScreen=r=>{if(["menu","armory"].includes(r)&&ce.mode==="menu"){let e=It.data;r==="menu"&&ce.setPreview(e.skin,Wt.find(t=>t.id===e.weapon).model)}};var Fu=performance.now(),fl=0,Uu=0;function Cp(r){requestAnimationFrame(Cp);let e=(r-Fu)/1e3;Fu=r,e>.1&&(e=.1),e<=0&&(e=.001),zv();let t=ce.state;t==="play"||t==="intro"||t==="outro"?(ce.update(e,wt),fe.hud(ce)):t==="menu"?ce.idle(e):(t==="over"||t==="won")&&ce.update(e*.6,{mx:0,mz:0,fire:!1});let n=t==="paused";if(Zi.update(n?0:e*(ce.slowT>0?ce.slowScale:1),pt),Gv(n?0:e),(t==="play"||t==="intro")&&fe.indicators(ce,wp,Vn(),Jn()),sn?sn.render(e):cn.render(wr,pt),t==="play"&&wi.quality==="auto"&&(fl+=e,Uu++,fl>4)){let i=Uu/fl;fl=0,Uu=0,i<38&&Zn!=="low"&&(Zn=Zn==="high"?"medium":"low",zu())}window.__fps=(window.__fps||60)*.95+1/e*.05}var qv=()=>new Promise(r=>requestAnimationFrame(()=>r()));async function Yv(){rn.g("loadingStart");let r=rn.load().then(()=>rn.g("loadingStart"));fe.setLoad(.05,"Loading assets");let e=It.data.lastTheater||0;await Promise.all([Mi(Xv(e),t=>fe.setLoad(.05+t*.6,"Loading assets")),ga(Ml(e)),up()]),ce.world.useHDR(qe.tex.hdr),fe.setLoad(.8,"Building the battlefield"),await qv(),zu(),ce.showcase(It.data.lastTheater||0),yl();try{cn.compile(wr,pt)}catch{}sn?sn.render(.016):cn.render(wr,pt),fe.setLoad(.95,"Briefing"),await Promise.race([r,new Promise(t=>setTimeout(t,2500))]),fe.adOk=rn.ok,rn.g("loadingStop"),fe.setLoad(1,"Ready"),await new Promise(t=>setTimeout(t,350)),fe.openMenu(),requestAnimationFrame(t=>{Fu=t,Cp(t)}),window.__noPrefetch||setTimeout(()=>Ap().catch(()=>{}),1200)}Yv().catch(r=>{let e=document.getElementById("err");e&&(e.style.display="block",e.textContent="Error: "+(r&&r.stack||r)),console.error(r)});window.__talon={USED:ma,A:qe,modelsReady:Ru,prefetch:Ap,ensure:r=>Promise.all([Mi(Tp({mission:{t:r}})),ga(Ml(r))]),game:ce,ui:fe,fx:Zi,input:wt,sdk:rn,save:It,camera:pt,renderer:cn,startMission:pl,MISSIONS:tn};
