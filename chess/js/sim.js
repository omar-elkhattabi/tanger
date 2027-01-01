(()=>{globalThis.document||={getElementById:()=>null,createElement:()=>({getContext:()=>null,style:{}}),createElementNS:()=>({style:{}}),querySelectorAll:()=>[],body:{dataset:{}},addEventListener(){},baseURI:""};globalThis.Image||=class{decode(){return Promise.resolve()}};globalThis.innerWidth||=400;globalThis.innerHeight||=800;globalThis.window||=globalThis;globalThis.localStorage||={getItem:()=>null,setItem(){}};var zs=0,Ho=1,Zt=2;var Yr=1;var $r=100;var Kr=204,Is=205;var jr=0,Zr=1,Jr=2,Di=3,Qr=4,eo=5,to=6,no=7,rl=0;var io="attached",ol="detached",Bo=300;var Ui=1e3,mi=1001,so=1002,Ls=1003;var Qs=1006;var al=1008;var ll=1009;var er=1015;var Wi=1023;var Fi=2300,Ds=2301,cs=2302,ro=2400,oo=2401,ao=2402;var cl=0;var Oo="",ze="srgb",Vo="srgb-linear",Go="linear",Us="srgb";var pn=7680;var lo=519;var co=35044;var An=2e3,Fs=2001,Cn=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Me=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ho=1234567,Wo=Math.PI/180,qo=180/Math.PI;function Jt(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Me[t&255]+Me[t>>8&255]+Me[t>>16&255]+Me[t>>24&255]+"-"+Me[e&255]+Me[e>>8&255]+"-"+Me[e>>16&15|64]+Me[e>>24&255]+"-"+Me[n&63|128]+Me[n>>8&255]+"-"+Me[n>>16&255]+Me[n>>24&255]+Me[i&255]+Me[i>>8&255]+Me[i>>16&255]+Me[i>>24&255]).toLowerCase()}function Re(t,e,n){return Math.max(e,Math.min(n,t))}function tr(t,e){return(t%e+e)%e}function hl(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function ul(t,e,n){return t!==e?(n-t)/(e-t):0}function Gn(t,e,n){return(1-n)*t+n*e}function dl(t,e,n,i){return Gn(t,e,1-Math.exp(-n*i))}function fl(t,e=1){return e-Math.abs(tr(t,e*2)-e)}function pl(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function ml(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function gl(t,e){return t+Math.floor(Math.random()*(e-t+1))}function xl(t,e){return t+Math.random()*(e-t)}function yl(t){return t*(.5-Math.random())}function vl(t){t!==void 0&&(ho=t);let e=ho+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wl(t){return t*Wo}function bl(t){return t*qo}function _l(t){return(t&t-1)===0&&t!==0}function Ml(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Sl(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function El(t,e,n,i,s){let r=Math.cos,o=Math.sin,a=r(n/2),l=o(n/2),u=r((e+i)/2),h=o((e+i)/2),c=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),p=o((i-e)/2);switch(s){case"XYX":t.set(a*h,l*c,l*f,a*u);break;case"YZY":t.set(l*f,a*h,l*c,a*u);break;case"ZXZ":t.set(l*c,l*f,a*h,a*u);break;case"XZX":t.set(a*h,l*p,l*d,a*u);break;case"YXY":t.set(l*d,a*h,l*p,a*u);break;case"ZYZ":t.set(l*p,l*d,a*h,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Tn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Ae(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Yn={DEG2RAD:Wo,RAD2DEG:qo,generateUUID:Jt,clamp:Re,euclideanModulo:tr,mapLinear:hl,inverseLerp:ul,lerp:Gn,damp:dl,pingpong:fl,smoothstep:pl,smootherstep:ml,randInt:gl,randFloat:xl,randFloatSpread:yl,seededRandom:vl,degToRad:wl,radToDeg:bl,isPowerOfTwo:_l,ceilPowerOfTwo:Ml,floorPowerOfTwo:Sl,setQuaternionFromProperEuler:El,normalize:Ae,denormalize:Tn},fe=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Re(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},X=class t{constructor(e,n,i,s,r,o,a,l,u){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,a,l,u)}set(e,n,i,s,r,o,a,l,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],h=i[4],c=i[7],f=i[2],d=i[5],p=i[8],y=s[0],v=s[3],m=s[6],w=s[1],_=s[4],x=s[7],M=s[2],g=s[5],T=s[8];return r[0]=o*y+a*w+l*M,r[3]=o*v+a*_+l*g,r[6]=o*m+a*x+l*T,r[1]=u*y+h*w+c*M,r[4]=u*v+h*_+c*g,r[7]=u*m+h*x+c*T,r[2]=f*y+d*w+p*M,r[5]=f*v+d*_+p*g,r[8]=f*m+d*x+p*T,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],u=e[7],h=e[8];return n*o*h-n*a*u-i*r*h+i*a*l+s*r*u-s*o*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],u=e[7],h=e[8],c=h*o-a*u,f=a*l-h*r,d=u*r-o*l,p=n*c+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=c*y,e[1]=(s*u-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=f*y,e[4]=(h*n-s*l)*y,e[5]=(s*r-a*n)*y,e[6]=d*y,e[7]=(i*l-u*n)*y,e[8]=(o*n-i*r)*y,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,o,a){let l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-s*u,s*l,-s*(-u*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(hs.makeScale(e,n)),this}rotate(e){return this.premultiply(hs.makeRotation(-e)),this}translate(e,n){return this.premultiply(hs.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hs=new X;function Tl(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function uo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}var We={enabled:!0,workingColorSpace:Vo,spaces:{},convert:function(t,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===Us&&(t.r=vt(t.r),t.g=vt(t.g),t.b=vt(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Us&&(t.r=Rn(t.r),t.g=Rn(t.g),t.b=Rn(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===Oo?Go:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function vt(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Rn(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var fo=[.64,.33,.3,.6,.15,.06],po=[.2126,.7152,.0722],mo=[.3127,.329],go=new X().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xo=new X().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);We.define({[Vo]:{primaries:fo,whitePoint:mo,transfer:Go,toXYZ:go,fromXYZ:xo,luminanceCoefficients:po,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:fo,whitePoint:mo,transfer:Us,toXYZ:go,fromXYZ:xo,luminanceCoefficients:po,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}});var mn,Ns=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mn===void 0&&(mn=uo("canvas")),mn.width=e.width,mn.height=e.height;let i=mn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=mn}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=uo("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vt(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(vt(n[i]/255)*255):n[i]=vt(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Al=0,Hs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Al++}),this.uuid=Jt(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(us(s[o].image)):r.push(us(s[o]))}else r=us(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function us(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Ns.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rl=0,kt=class t extends Cn{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=mi,s=mi,r=Qs,o=al,a=Wi,l=ll,u=t.DEFAULT_ANISOTROPY,h=Oo){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rl++}),this.uuid=Jt(),this.name="",this.source=new Hs(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new X,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ui:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case so:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ui:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case so:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Bo;kt.DEFAULT_ANISOTROPY=1;var ve=class t{constructor(e=0,n=0,i=0,s=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,u=l[0],h=l[4],c=l[8],f=l[1],d=l[5],p=l[9],y=l[2],v=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(c-y)<.01&&Math.abs(p-v)<.01){if(Math.abs(h+f)<.1&&Math.abs(c+y)<.1&&Math.abs(p+v)<.1&&Math.abs(u+d+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(u+1)/2,x=(d+1)/2,M=(m+1)/2,g=(h+f)/4,T=(c+y)/4,P=(p+v)/4;return _>x&&_>M?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=g/i,r=T/i):x>M?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=g/s,r=P/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=T/r,s=P/r),this.set(i,s,r,n),this}let w=Math.sqrt((v-p)*(v-p)+(c-y)*(c-y)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(v-p)/w,this.y=(c-y)/w,this.z=(f-h)/w,this.w=Math.acos((u+d+m-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var re=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,o,a){let l=i[s+0],u=i[s+1],h=i[s+2],c=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(a===0){e[n+0]=l,e[n+1]=u,e[n+2]=h,e[n+3]=c;return}if(a===1){e[n+0]=f,e[n+1]=d,e[n+2]=p,e[n+3]=y;return}if(c!==y||l!==f||u!==d||h!==p){let v=1-a,m=l*f+u*d+h*p+c*y,w=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let M=Math.sqrt(_),g=Math.atan2(M,m*w);v=Math.sin(v*g)/M,a=Math.sin(a*g)/M}let x=a*w;if(l=l*v+f*x,u=u*v+d*x,h=h*v+p*x,c=c*v+y*x,v===1-a){let M=1/Math.sqrt(l*l+u*u+h*h+c*c);l*=M,u*=M,h*=M,c*=M}}e[n]=l,e[n+1]=u,e[n+2]=h,e[n+3]=c}static multiplyQuaternionsFlat(e,n,i,s,r,o){let a=i[s],l=i[s+1],u=i[s+2],h=i[s+3],c=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[n]=a*p+h*c+l*d-u*f,e[n+1]=l*p+h*f+u*c-a*d,e[n+2]=u*p+h*d+a*f-l*c,e[n+3]=h*p-a*c-l*f-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),h=a(s/2),c=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*c+u*d*p,this._y=u*d*c-f*h*p,this._z=u*h*p+f*d*c,this._w=u*h*c-f*d*p;break;case"YXZ":this._x=f*h*c+u*d*p,this._y=u*d*c-f*h*p,this._z=u*h*p-f*d*c,this._w=u*h*c+f*d*p;break;case"ZXY":this._x=f*h*c-u*d*p,this._y=u*d*c+f*h*p,this._z=u*h*p+f*d*c,this._w=u*h*c-f*d*p;break;case"ZYX":this._x=f*h*c-u*d*p,this._y=u*d*c+f*h*p,this._z=u*h*p-f*d*c,this._w=u*h*c+f*d*p;break;case"YZX":this._x=f*h*c+u*d*p,this._y=u*d*c+f*h*p,this._z=u*h*p-f*d*c,this._w=u*h*c-f*d*p;break;case"XZY":this._x=f*h*c-u*d*p,this._y=u*d*c-f*h*p,this._z=u*h*p+f*d*c,this._w=u*h*c+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],l=n[9],u=n[2],h=n[6],c=n[10],f=i+a+c;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-u)*d,this._z=(o-s)*d}else if(i>a&&i>c){let d=2*Math.sqrt(1+i-a-c);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+u)/d}else if(a>c){let d=2*Math.sqrt(1+a-i-c);this._w=(r-u)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+c-i-a);this._w=(o-s)/d,this._x=(r+u)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Re(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,o=e._w,a=n._x,l=n._y,u=n._z,h=n._w;return this._x=i*h+o*a+s*u-r*l,this._y=s*h+o*l+r*a-i*u,this._z=r*h+o*u+i*l-s*a,this._w=o*h-i*a-s*l-r*u,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-n;return this._w=d*o+n*this._w,this._x=d*i+n*this._x,this._y=d*s+n*this._y,this._z=d*r+n*this._z,this.normalize(),this}let u=Math.sqrt(l),h=Math.atan2(u,a),c=Math.sin((1-n)*h)/u,f=Math.sin(n*h)/u;return this._w=o*c+this._w*f,this._x=i*c+this._x*f,this._y=s*c+this._y*f,this._z=r*c+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},E=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(yo.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(yo.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*s-a*i),h=2*(a*n-r*s),c=2*(r*i-o*n);return this.x=n+l*u+o*c-a*h,this.y=i+l*h+a*u-r*c,this.z=s+l*c+r*h-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,o=n.x,a=n.y,l=n.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ds.copy(this).projectOnVector(e),this.sub(ds)}reflect(e){return this.sub(ds.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Re(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ds=new E,yo=new re,Pt=class{constructor(e=new E(1/0,1/0,1/0),n=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Je.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Je.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Je.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Je):Je.fromBufferAttribute(r,o),Je.applyMatrix4(e.matrixWorld),this.expandByPoint(Je);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gi.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gi.copy(i.boundingBox)),gi.applyMatrix4(e.matrixWorld),this.union(gi)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Je),Je.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hn),xi.subVectors(this.max,Hn),gn.subVectors(e.a,Hn),xn.subVectors(e.b,Hn),yn.subVectors(e.c,Hn),St.subVectors(xn,gn),Et.subVectors(yn,xn),Vt.subVectors(gn,yn);let n=[0,-St.z,St.y,0,-Et.z,Et.y,0,-Vt.z,Vt.y,St.z,0,-St.x,Et.z,0,-Et.x,Vt.z,0,-Vt.x,-St.y,St.x,0,-Et.y,Et.x,0,-Vt.y,Vt.x,0];return!fs(n,gn,xn,yn,xi)||(n=[1,0,0,0,1,0,0,0,1],!fs(n,gn,xn,yn,xi))?!1:(yi.crossVectors(St,Et),n=[yi.x,yi.y,yi.z],fs(n,gn,xn,yn,xi))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Je).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Je).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},pt=[new E,new E,new E,new E,new E,new E,new E,new E],Je=new E,gi=new Pt,gn=new E,xn=new E,yn=new E,St=new E,Et=new E,Vt=new E,Hn=new E,xi=new E,yi=new E,Gt=new E;function fs(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){Gt.fromArray(t,r);let a=s.x*Math.abs(Gt.x)+s.y*Math.abs(Gt.y)+s.z*Math.abs(Gt.z),l=e.dot(Gt),u=n.dot(Gt),h=i.dot(Gt);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>a)return!1}return!0}var Cl=new Pt,Bn=new E,ps=new E,Xe=class{constructor(e=new E,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):Cl.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bn.subVectors(e,this.center);let n=Bn.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Bn,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ps.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bn.copy(e.center).add(ps)),this.expandByPoint(Bn.copy(e.center).sub(ps))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},mt=new E,ms=new E,vi=new E,Tt=new E,gs=new E,wi=new E,xs=new E,Wn=class{constructor(e=new E,n=new E(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mt)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=mt.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(mt.copy(this.origin).addScaledVector(this.direction,n),mt.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){ms.copy(e).add(n).multiplyScalar(.5),vi.copy(n).sub(e).normalize(),Tt.copy(this.origin).sub(ms);let r=e.distanceTo(n)*.5,o=-this.direction.dot(vi),a=Tt.dot(this.direction),l=-Tt.dot(vi),u=Tt.lengthSq(),h=Math.abs(1-o*o),c,f,d,p;if(h>0)if(c=o*l-a,f=o*a-l,p=r*h,c>=0)if(f>=-p)if(f<=p){let y=1/h;c*=y,f*=y,d=c*(c+o*f+2*a)+f*(o*c+f+2*l)+u}else f=r,c=Math.max(0,-(o*f+a)),d=-c*c+f*(f+2*l)+u;else f=-r,c=Math.max(0,-(o*f+a)),d=-c*c+f*(f+2*l)+u;else f<=-p?(c=Math.max(0,-(-o*r+a)),f=c>0?-r:Math.min(Math.max(-r,-l),r),d=-c*c+f*(f+2*l)+u):f<=p?(c=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+u):(c=Math.max(0,-(o*r+a)),f=c>0?r:Math.min(Math.max(-r,-l),r),d=-c*c+f*(f+2*l)+u);else f=o>0?-r:r,c=Math.max(0,-(o*f+a)),d=-c*c+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(ms).addScaledVector(vi,f),d}intersectSphere(e,n){mt.subVectors(e.center,this.origin);let i=mt.dot(this.direction),s=mt.dot(mt)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,o,a,l,u=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,s=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,s=(e.min.x-f.x)*u),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),c>=0?(a=(e.min.z-f.z)*c,l=(e.max.z-f.z)*c):(a=(e.max.z-f.z)*c,l=(e.min.z-f.z)*c),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,mt)!==null}intersectTriangle(e,n,i,s,r){gs.subVectors(n,e),wi.subVectors(i,e),xs.crossVectors(gs,wi);let o=this.direction.dot(xs),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Tt.subVectors(this.origin,e);let l=a*this.direction.dot(wi.crossVectors(Tt,wi));if(l<0)return null;let u=a*this.direction.dot(gs.cross(Tt));if(u<0||l+u>o)return null;let h=-a*Tt.dot(xs);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},V=class t{constructor(e,n,i,s,r,o,a,l,u,h,c,f,d,p,y,v){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,a,l,u,h,c,f,d,p,y,v)}set(e,n,i,s,r,o,a,l,u,h,c,f,d,p,y,v){let m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=u,m[6]=h,m[10]=c,m[14]=f,m[3]=d,m[7]=p,m[11]=y,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,s=1/vn.setFromMatrixColumn(e,0).length(),r=1/vn.setFromMatrixColumn(e,1).length(),o=1/vn.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*c,p=a*h,y=a*c;n[0]=l*h,n[4]=-l*c,n[8]=u,n[1]=d+p*u,n[5]=f-y*u,n[9]=-a*l,n[2]=y-f*u,n[6]=p+d*u,n[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*c,p=u*h,y=u*c;n[0]=f+y*a,n[4]=p*a-d,n[8]=o*u,n[1]=o*c,n[5]=o*h,n[9]=-a,n[2]=d*a-p,n[6]=y+f*a,n[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*c,p=u*h,y=u*c;n[0]=f-y*a,n[4]=-o*c,n[8]=p+d*a,n[1]=d+p*a,n[5]=o*h,n[9]=y-f*a,n[2]=-o*u,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*c,p=a*h,y=a*c;n[0]=l*h,n[4]=p*u-d,n[8]=f*u+y,n[1]=l*c,n[5]=y*u+f,n[9]=d*u-p,n[2]=-u,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*u,p=a*l,y=a*u;n[0]=l*h,n[4]=y-f*c,n[8]=p*c+d,n[1]=c,n[5]=o*h,n[9]=-a*h,n[2]=-u*h,n[6]=d*c+p,n[10]=f-y*c}else if(e.order==="XZY"){let f=o*l,d=o*u,p=a*l,y=a*u;n[0]=l*h,n[4]=-c,n[8]=u*h,n[1]=f*c+y,n[5]=o*h,n[9]=d*c-p,n[2]=p*c-d,n[6]=a*h,n[10]=y*c+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kl,e,Pl)}lookAt(e,n,i){let s=this.elements;return He.subVectors(e,n),He.lengthSq()===0&&(He.z=1),He.normalize(),At.crossVectors(i,He),At.lengthSq()===0&&(Math.abs(i.z)===1?He.x+=1e-4:He.z+=1e-4,He.normalize(),At.crossVectors(i,He)),At.normalize(),bi.crossVectors(He,At),s[0]=At.x,s[4]=bi.x,s[8]=He.x,s[1]=At.y,s[5]=bi.y,s[9]=He.y,s[2]=At.z,s[6]=bi.z,s[10]=He.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],h=i[1],c=i[5],f=i[9],d=i[13],p=i[2],y=i[6],v=i[10],m=i[14],w=i[3],_=i[7],x=i[11],M=i[15],g=s[0],T=s[4],P=s[8],L=s[12],D=s[1],F=s[5],B=s[9],j=s[13],Ne=s[2],fn=s[6],Ot=s[10],hi=s[14],ui=s[3],di=s[7],fi=s[11],pi=s[15];return r[0]=o*g+a*D+l*Ne+u*ui,r[4]=o*T+a*F+l*fn+u*di,r[8]=o*P+a*B+l*Ot+u*fi,r[12]=o*L+a*j+l*hi+u*pi,r[1]=h*g+c*D+f*Ne+d*ui,r[5]=h*T+c*F+f*fn+d*di,r[9]=h*P+c*B+f*Ot+d*fi,r[13]=h*L+c*j+f*hi+d*pi,r[2]=p*g+y*D+v*Ne+m*ui,r[6]=p*T+y*F+v*fn+m*di,r[10]=p*P+y*B+v*Ot+m*fi,r[14]=p*L+y*j+v*hi+m*pi,r[3]=w*g+_*D+x*Ne+M*ui,r[7]=w*T+_*F+x*fn+M*di,r[11]=w*P+_*B+x*Ot+M*fi,r[15]=w*L+_*j+x*hi+M*pi,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],u=e[13],h=e[2],c=e[6],f=e[10],d=e[14],p=e[3],y=e[7],v=e[11],m=e[15];return p*(+r*l*c-s*u*c-r*a*f+i*u*f+s*a*d-i*l*d)+y*(+n*l*d-n*u*f+r*o*f-s*o*d+s*u*h-r*l*h)+v*(+n*u*c-n*a*d-r*o*c+i*o*d+r*a*h-i*u*h)+m*(-s*a*h-n*l*c+n*a*f+s*o*c-i*o*f+i*l*h)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],u=e[7],h=e[8],c=e[9],f=e[10],d=e[11],p=e[12],y=e[13],v=e[14],m=e[15],w=c*v*u-y*f*u+y*l*d-a*v*d-c*l*m+a*f*m,_=p*f*u-h*v*u-p*l*d+o*v*d+h*l*m-o*f*m,x=h*y*u-p*c*u+p*a*d-o*y*d-h*a*m+o*c*m,M=p*c*l-h*y*l-p*a*f+o*y*f+h*a*v-o*c*v,g=n*w+i*_+s*x+r*M;if(g===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/g;return e[0]=w*T,e[1]=(y*f*r-c*v*r-y*s*d+i*v*d+c*s*m-i*f*m)*T,e[2]=(a*v*r-y*l*r+y*s*u-i*v*u-a*s*m+i*l*m)*T,e[3]=(c*l*r-a*f*r-c*s*u+i*f*u+a*s*d-i*l*d)*T,e[4]=_*T,e[5]=(h*v*r-p*f*r+p*s*d-n*v*d-h*s*m+n*f*m)*T,e[6]=(p*l*r-o*v*r-p*s*u+n*v*u+o*s*m-n*l*m)*T,e[7]=(o*f*r-h*l*r+h*s*u-n*f*u-o*s*d+n*l*d)*T,e[8]=x*T,e[9]=(p*c*r-h*y*r-p*i*d+n*y*d+h*i*m-n*c*m)*T,e[10]=(o*y*r-p*a*r+p*i*u-n*y*u-o*i*m+n*a*m)*T,e[11]=(h*a*r-o*c*r-h*i*u+n*c*u+o*i*d-n*a*d)*T,e[12]=M*T,e[13]=(h*y*s-p*c*s+p*i*f-n*y*f-h*i*v+n*c*v)*T,e[14]=(p*a*s-o*y*s-p*i*l+n*y*l+o*i*v-n*a*v)*T,e[15]=(o*c*s-h*a*s+h*i*l-n*c*l-o*i*f+n*a*f)*T,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,o=e.x,a=e.y,l=e.z,u=r*o,h=r*a;return this.set(u*o+i,u*a-s*l,u*l+s*a,0,u*a+s*l,h*a+i,h*l-s*o,0,u*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,o=n._y,a=n._z,l=n._w,u=r+r,h=o+o,c=a+a,f=r*u,d=r*h,p=r*c,y=o*h,v=o*c,m=a*c,w=l*u,_=l*h,x=l*c,M=i.x,g=i.y,T=i.z;return s[0]=(1-(y+m))*M,s[1]=(d+x)*M,s[2]=(p-_)*M,s[3]=0,s[4]=(d-x)*g,s[5]=(1-(f+m))*g,s[6]=(v+w)*g,s[7]=0,s[8]=(p+_)*T,s[9]=(v-w)*T,s[10]=(1-(f+y))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements,r=vn.set(s[0],s[1],s[2]).length(),o=vn.set(s[4],s[5],s[6]).length(),a=vn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Qe.copy(this);let u=1/r,h=1/o,c=1/a;return Qe.elements[0]*=u,Qe.elements[1]*=u,Qe.elements[2]*=u,Qe.elements[4]*=h,Qe.elements[5]*=h,Qe.elements[6]*=h,Qe.elements[8]*=c,Qe.elements[9]*=c,Qe.elements[10]*=c,n.setFromRotationMatrix(Qe),i.x=r,i.y=o,i.z=a,this}makePerspective(e,n,i,s,r,o,a=An){let l=this.elements,u=2*r/(n-e),h=2*r/(i-s),c=(n+e)/(n-e),f=(i+s)/(i-s),d,p;if(a===An)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Fs)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,s,r,o,a=An){let l=this.elements,u=1/(n-e),h=1/(i-s),c=1/(o-r),f=(n+e)*u,d=(i+s)*h,p,y;if(a===An)p=(o+r)*c,y=-2*c;else if(a===Fs)p=r*c,y=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},vn=new E,Qe=new V,kl=new E(0,0,0),Pl=new E(1,1,1),At=new E,bi=new E,He=new E,vo=new V,wo=new re,Oe=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],u=s[5],h=s[9],c=s[2],f=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-c,d),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return vo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vo,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return wo.setFromEuler(this),this.setFromQuaternion(wo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oe.DEFAULT_ORDER="XYZ";var Ni=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zl=0,bo=new E,wn=new re,gt=new V,_i=new E,On=new E,Il=new E,Ll=new re,_o=new E(1,0,0),Mo=new E(0,1,0),So=new E(0,0,1),Eo={type:"added"},Dl={type:"removed"},bn={type:"childadded",child:null},ys={type:"childremoved",child:null},Ie=class t extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zl++}),this.uuid=Jt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new E,n=new Oe,i=new re,s=new E(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new V},normalMatrix:{value:new X}}),this.matrix=new V,this.matrixWorld=new V,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ni,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return wn.setFromAxisAngle(e,n),this.quaternion.multiply(wn),this}rotateOnWorldAxis(e,n){return wn.setFromAxisAngle(e,n),this.quaternion.premultiply(wn),this}rotateX(e){return this.rotateOnAxis(_o,e)}rotateY(e){return this.rotateOnAxis(Mo,e)}rotateZ(e){return this.rotateOnAxis(So,e)}translateOnAxis(e,n){return bo.copy(e).applyQuaternion(this.quaternion),this.position.add(bo.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(_o,e)}translateY(e){return this.translateOnAxis(Mo,e)}translateZ(e){return this.translateOnAxis(So,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gt.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?_i.copy(e):_i.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),On.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gt.lookAt(On,_i,this.up):gt.lookAt(_i,On,this.up),this.quaternion.setFromRotationMatrix(gt),s&&(gt.extractRotation(s.matrixWorld),wn.setFromRotationMatrix(gt),this.quaternion.premultiply(wn.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eo),bn.child=e,this.dispatchEvent(bn),bn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Dl),ys.child=e,this.dispatchEvent(ys),ys.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gt.multiply(e.parent.matrixWorld)),e.applyMatrix4(gt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eo),bn.child=e,this.dispatchEvent(bn),bn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(On,e,Il),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(On,Ll,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let c=l[u];r(e.shapes,c)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(n){let a=o(e.geometries),l=o(e.materials),u=o(e.textures),h=o(e.images),c=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),c.length>0&&(i.shapes=c),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let u in a){let h=a[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ie.DEFAULT_UP=new E(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var et=new E,xt=new E,vs=new E,yt=new E,_n=new E,Mn=new E,To=new E,ws=new E,bs=new E,_s=new E,Ms=new ve,Ss=new ve,Es=new ve,Yt=class t{constructor(e=new E,n=new E,i=new E){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),et.subVectors(e,n),s.cross(et);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){et.subVectors(s,n),xt.subVectors(i,n),vs.subVectors(e,n);let o=et.dot(et),a=et.dot(xt),l=et.dot(vs),u=xt.dot(xt),h=xt.dot(vs),c=o*u-a*a;if(c===0)return r.set(0,0,0),null;let f=1/c,d=(u*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,yt)===null?!1:yt.x>=0&&yt.y>=0&&yt.x+yt.y<=1}static getInterpolation(e,n,i,s,r,o,a,l){return this.getBarycoord(e,n,i,s,yt)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yt.x),l.addScaledVector(o,yt.y),l.addScaledVector(a,yt.z),l)}static getInterpolatedAttribute(e,n,i,s,r,o){return Ms.setScalar(0),Ss.setScalar(0),Es.setScalar(0),Ms.fromBufferAttribute(e,n),Ss.fromBufferAttribute(e,i),Es.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ms,r.x),o.addScaledVector(Ss,r.y),o.addScaledVector(Es,r.z),o}static isFrontFacing(e,n,i,s){return et.subVectors(i,n),xt.subVectors(e,n),et.cross(xt).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return et.subVectors(this.c,this.b),xt.subVectors(this.a,this.b),et.cross(xt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,o,a;_n.subVectors(s,i),Mn.subVectors(r,i),ws.subVectors(e,i);let l=_n.dot(ws),u=Mn.dot(ws);if(l<=0&&u<=0)return n.copy(i);bs.subVectors(e,s);let h=_n.dot(bs),c=Mn.dot(bs);if(h>=0&&c<=h)return n.copy(s);let f=l*c-h*u;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(_n,o);_s.subVectors(e,r);let d=_n.dot(_s),p=Mn.dot(_s);if(p>=0&&d<=p)return n.copy(r);let y=d*u-l*p;if(y<=0&&u>=0&&p<=0)return a=u/(u-p),n.copy(i).addScaledVector(Mn,a);let v=h*p-d*c;if(v<=0&&c-h>=0&&d-p>=0)return To.subVectors(r,s),a=(c-h)/(c-h+(d-p)),n.copy(s).addScaledVector(To,a);let m=1/(v+y+f);return o=y*m,a=f*m,n.copy(i).addScaledVector(_n,o).addScaledVector(Mn,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rt={h:0,s:0,l:0},Mi={h:0,s:0,l:0};function Ts(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var te=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.toWorkingColorSpace(this,n),this}setRGB(e,n,i,s=We.workingColorSpace){return this.r=e,this.g=n,this.b=i,We.toWorkingColorSpace(this,s),this}setHSL(e,n,i,s=We.workingColorSpace){if(e=tr(e,1),n=Re(n,0,1),i=Re(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=Ts(o,r,e+1/3),this.g=Ts(o,r,e),this.b=Ts(o,r,e-1/3)}return We.toWorkingColorSpace(this,s),this}setStyle(e,n=ze){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ze){let i=Xo[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vt(e.r),this.g=vt(e.g),this.b=vt(e.b),this}copyLinearToSRGB(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ze){return We.fromWorkingColorSpace(Se.copy(this),e),Math.round(Re(Se.r*255,0,255))*65536+Math.round(Re(Se.g*255,0,255))*256+Math.round(Re(Se.b*255,0,255))}getHexString(e=ze){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=We.workingColorSpace){We.fromWorkingColorSpace(Se.copy(this),n);let i=Se.r,s=Se.g,r=Se.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,u,h=(a+o)/2;if(a===o)l=0,u=0;else{let c=o-a;switch(u=h<=.5?c/(o+a):c/(2-o-a),o){case i:l=(s-r)/c+(s<r?6:0);break;case s:l=(r-i)/c+2;break;case r:l=(i-s)/c+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,n=We.workingColorSpace){return We.fromWorkingColorSpace(Se.copy(this),n),e.r=Se.r,e.g=Se.g,e.b=Se.b,e}getStyle(e=ze){We.fromWorkingColorSpace(Se.copy(this),e);let n=Se.r,i=Se.g,s=Se.b;return e!==ze?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Rt),this.setHSL(Rt.h+e,Rt.s+n,Rt.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Rt),e.getHSL(Mi);let i=Gn(Rt.h,Mi.h,n),s=Gn(Rt.s,Mi.s,n),r=Gn(Rt.l,Mi.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Se=new te;te.NAMES=Xo;var Ul=0,Hi=class extends Cn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ul++}),this.uuid=Jt(),this.name="",this.blending=Yr,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kr,this.blendDst=Is,this.blendEquation=$r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Di,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pn,this.stencilZFail=pn,this.stencilZPass=pn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Yr&&(i.blending=this.blending),this.side!==zs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Kr&&(i.blendSrc=this.blendSrc),this.blendDst!==Is&&(i.blendDst=this.blendDst),this.blendEquation!==$r&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Di&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==pn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==pn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(n){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Bi=class extends Hi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oe,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var he=new E,Si=new fe,qe=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=co,this.updateRanges=[],this.gpuType=er,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Si.fromBufferAttribute(this,n),Si.applyMatrix3(e),this.setXY(n,Si.x,Si.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)he.fromBufferAttribute(this,n),he.applyMatrix3(e),this.setXYZ(n,he.x,he.y,he.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)he.fromBufferAttribute(this,n),he.applyMatrix4(e),this.setXYZ(n,he.x,he.y,he.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)he.fromBufferAttribute(this,n),he.applyNormalMatrix(e),this.setXYZ(n,he.x,he.y,he.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)he.fromBufferAttribute(this,n),he.transformDirection(e),this.setXYZ(n,he.x,he.y,he.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Tn(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Ae(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Tn(n,this.array)),n}setX(e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Tn(n,this.array)),n}setY(e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Tn(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Tn(n,this.array)),n}setW(e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Ae(n,this.array),i=Ae(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=Ae(n,this.array),i=Ae(i,this.array),s=Ae(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=Ae(n,this.array),i=Ae(i,this.array),s=Ae(s,this.array),r=Ae(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==co&&(e.usage=this.usage),e}};var Bs=class extends qe{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var Os=class extends qe{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var kn=class extends qe{constructor(e,n,i){super(new Float32Array(e),n,i)}},Fl=0,Ge=new V,As=new Ie,Sn=new E,Be=new Pt,Vn=new Pt,ge=new E,zt=class t extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fl++}),this.uuid=Jt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tl(e)?Os:Bs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new X().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ge.makeRotationFromQuaternion(e),this.applyMatrix4(Ge),this}rotateX(e){return Ge.makeRotationX(e),this.applyMatrix4(Ge),this}rotateY(e){return Ge.makeRotationY(e),this.applyMatrix4(Ge),this}rotateZ(e){return Ge.makeRotationZ(e),this.applyMatrix4(Ge),this}translate(e,n,i){return Ge.makeTranslation(e,n,i),this.applyMatrix4(Ge),this}scale(e,n,i){return Ge.makeScale(e,n,i),this.applyMatrix4(Ge),this}lookAt(e){return As.lookAt(e),As.updateMatrix(),this.applyMatrix4(As.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sn).negate(),this.translate(Sn.x,Sn.y,Sn.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kn(i,3))}else{for(let i=0,s=n.count;i<s;i++){let r=e[i];n.setXYZ(i,r.x,r.y,r.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pt);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Be.setFromBufferAttribute(r),this.morphTargetsRelative?(ge.addVectors(this.boundingBox.min,Be.min),this.boundingBox.expandByPoint(ge),ge.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(ge)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xe);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){let i=this.boundingSphere.center;if(Be.setFromBufferAttribute(e),n)for(let r=0,o=n.length;r<o;r++){let a=n[r];Vn.setFromBufferAttribute(a),this.morphTargetsRelative?(ge.addVectors(Be.min,Vn.min),Be.expandByPoint(ge),ge.addVectors(Be.max,Vn.max),Be.expandByPoint(ge)):(Be.expandByPoint(Vn.min),Be.expandByPoint(Vn.max))}Be.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)ge.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ge));if(n)for(let r=0,o=n.length;r<o;r++){let a=n[r],l=this.morphTargetsRelative;for(let u=0,h=a.count;u<h;u++)ge.fromBufferAttribute(a,u),l&&(Sn.fromBufferAttribute(e,u),ge.add(Sn)),s=Math.max(s,i.distanceToSquared(ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new E,l[P]=new E;let u=new E,h=new E,c=new E,f=new fe,d=new fe,p=new fe,y=new E,v=new E;function m(P,L,D){u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,L),c.fromBufferAttribute(i,D),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,D),h.sub(u),c.sub(u),d.sub(f),p.sub(f);let F=1/(d.x*p.y-p.x*d.y);isFinite(F)&&(y.copy(h).multiplyScalar(p.y).addScaledVector(c,-d.y).multiplyScalar(F),v.copy(c).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(F),a[P].add(y),a[L].add(y),a[D].add(y),l[P].add(v),l[L].add(v),l[D].add(v))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let P=0,L=w.length;P<L;++P){let D=w[P],F=D.start,B=D.count;for(let j=F,Ne=F+B;j<Ne;j+=3)m(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let _=new E,x=new E,M=new E,g=new E;function T(P){M.fromBufferAttribute(s,P),g.copy(M);let L=a[P];_.copy(L),_.sub(M.multiplyScalar(M.dot(L))).normalize(),x.crossVectors(g,L);let F=x.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,F)}for(let P=0,L=w.length;P<L;++P){let D=w[P],F=D.start,B=D.count;for(let j=F,Ne=F+B;j<Ne;j+=3)T(e.getX(j+0)),T(e.getX(j+1)),T(e.getX(j+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qe(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new E,r=new E,o=new E,a=new E,l=new E,u=new E,h=new E,c=new E;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),y=e.getX(f+1),v=e.getX(f+2);s.fromBufferAttribute(n,p),r.fromBufferAttribute(n,y),o.fromBufferAttribute(n,v),h.subVectors(o,r),c.subVectors(s,r),h.cross(c),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,v),a.add(h),l.add(h),u.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let f=0,d=n.count;f<d;f+=3)s.fromBufferAttribute(n,f+0),r.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),h.subVectors(o,r),c.subVectors(s,r),h.cross(c),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)ge.fromBufferAttribute(e,n),ge.normalize(),e.setXYZ(n,ge.x,ge.y,ge.z)}toNonIndexed(){function e(a,l){let u=a.array,h=a.itemSize,c=a.normalized,f=new u.constructor(l.length*h),d=0,p=0;for(let y=0,v=l.length;y<v;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let m=0;m<h;m++)f[p++]=u[d++]}return new qe(f,h,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],u=e(l,i);n.setAttribute(a,u)}let r=this.morphAttributes;for(let a in r){let l=[],u=r[a];for(let h=0,c=u.length;h<c;h++){let f=u[h],d=e(f,i);l.push(d)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let u=o[a];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let u=i[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let c=0,f=u.length;c<f;c++){let d=u[c];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(n));let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(n))}let r=e.morphAttributes;for(let u in r){let h=[],c=r[u];for(let f=0,d=c.length;f<d;f++)h.push(c[f].clone(n));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let u=0,h=o.length;u<h;u++){let c=o[u];this.addGroup(c.start,c.count,c.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ao=new V,Wt=new Wn,Ei=new Xe,Ro=new E,Ti=new E,Ai=new E,Ri=new E,Rs=new E,Ci=new E,Co=new E,ki=new E,It=class extends Ie{constructor(e=new zt,n=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ci.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let h=a[l],c=r[l];h!==0&&(Rs.fromBufferAttribute(c,e),o?Ci.addScaledVector(Rs,h):Ci.addScaledVector(Rs.sub(n),h))}n.add(Ci)}return n}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ei.copy(i.boundingSphere),Ei.applyMatrix4(r),Wt.copy(e.ray).recast(e.near),!(Ei.containsPoint(Wt.origin)===!1&&(Wt.intersectSphere(Ei,Ro)===null||Wt.origin.distanceToSquared(Ro)>(e.far-e.near)**2))&&(Ao.copy(r).invert(),Wt.copy(e.ray).applyMatrix4(Ao),!(i.boundingBox!==null&&Wt.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Wt)))}_computeIntersections(e,n,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,c=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let v=f[p],m=o[v.materialIndex],w=Math.max(v.start,d.start),_=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let x=w,M=_;x<M;x+=3){let g=a.getX(x),T=a.getX(x+1),P=a.getX(x+2);s=Pi(this,m,e,i,u,h,c,g,T,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,n.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let v=p,m=y;v<m;v+=3){let w=a.getX(v),_=a.getX(v+1),x=a.getX(v+2);s=Pi(this,o,e,i,u,h,c,w,_,x),s&&(s.faceIndex=Math.floor(v/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=f.length;p<y;p++){let v=f[p],m=o[v.materialIndex],w=Math.max(v.start,d.start),_=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let x=w,M=_;x<M;x+=3){let g=x,T=x+1,P=x+2;s=Pi(this,m,e,i,u,h,c,g,T,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,n.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let v=p,m=y;v<m;v+=3){let w=v,_=v+1,x=v+2;s=Pi(this,o,e,i,u,h,c,w,_,x),s&&(s.faceIndex=Math.floor(v/3),n.push(s))}}}};function Nl(t,e,n,i,s,r,o,a){let l;if(e.side===Ho?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===zs,a),l===null)return null;ki.copy(a),ki.applyMatrix4(t.matrixWorld);let u=n.ray.origin.distanceTo(ki);return u<n.near||u>n.far?null:{distance:u,point:ki.clone(),object:t}}function Pi(t,e,n,i,s,r,o,a,l,u){t.getVertexPosition(a,Ti),t.getVertexPosition(l,Ai),t.getVertexPosition(u,Ri);let h=Nl(t,e,n,i,Ti,Ai,Ri,Co);if(h){let c=new E;Yt.getBarycoord(Co,Ti,Ai,Ri,c),s&&(h.uv=Yt.getInterpolatedAttribute(s,a,l,u,c,new fe)),r&&(h.uv1=Yt.getInterpolatedAttribute(r,a,l,u,c,new fe)),o&&(h.normal=Yt.getInterpolatedAttribute(o,a,l,u,c,new E),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c:u,normal:new E,materialIndex:0};Yt.getNormal(Ti,Ai,Ri,f.normal),h.face=f,h.barycoord=c}return h}function Hl(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function Pe(t){let e={};for(let n=0;n<t.length;n++){let i=Hl(t[n]);for(let s in i)e[s]=i[s]}return e}var Cs=new E,Bl=new E,Ol=new X,Ct=class{constructor(e=new E(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=Cs.subVectors(i,n).cross(Bl.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(Cs),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||Ol.getNormalMatrix(e),s=this.coplanarPoint(Cs).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qt=new Xe,zi=new E,Oi=class{constructor(e=new Ct,n=new Ct,i=new Ct,s=new Ct,r=new Ct,o=new Ct){this.planes=[e,n,i,s,r,o]}set(e,n,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=An){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],u=s[4],h=s[5],c=s[6],f=s[7],d=s[8],p=s[9],y=s[10],v=s[11],m=s[12],w=s[13],_=s[14],x=s[15];if(i[0].setComponents(l-r,f-u,v-d,x-m).normalize(),i[1].setComponents(l+r,f+u,v+d,x+m).normalize(),i[2].setComponents(l+o,f+h,v+p,x+w).normalize(),i[3].setComponents(l-o,f-h,v-p,x-w).normalize(),i[4].setComponents(l-a,f-c,v-y,x-_).normalize(),n===An)i[5].setComponents(l+a,f+c,v+y,x+_).normalize();else if(n===Fs)i[5].setComponents(a,c,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qt.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),qt.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qt)}intersectsSprite(e){return qt.center.set(0,0,0),qt.radius=.7071067811865476,qt.applyMatrix4(e.matrixWorld),this.intersectsSphere(qt)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(zi.x=s.normal.x>0?e.max.x:e.min.x,zi.y=s.normal.y>0?e.max.y:e.min.y,zi.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zi)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gl=`#ifdef USE_ALPHAHASH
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
#endif`,Wl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ql=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$l=`#ifdef USE_AOMAP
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
#endif`,Kl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jl=`#ifdef USE_BATCHING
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
#endif`,Zl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ql=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ec=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tc=`#ifdef USE_IRIDESCENCE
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
#endif`,nc=`#ifdef USE_BUMPMAP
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
#endif`,ic=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,oc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ac=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,uc=`#define PI 3.141592653589793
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
} // validated`,dc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fc=`vec3 transformedNormal = objectNormal;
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
#endif`,pc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yc="gl_FragColor = linearToOutputTexel( gl_FragColor );",vc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wc=`#ifdef USE_ENVMAP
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
#endif`,bc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_c=`#ifdef USE_ENVMAP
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
#endif`,Mc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sc=`#ifdef USE_ENVMAP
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
#endif`,Ec=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ac=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cc=`#ifdef USE_GRADIENTMAP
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
}`,kc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ic=`uniform bool receiveShadow;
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
#endif`,Lc=`#ifdef USE_ENVMAP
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
#endif`,Dc=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hc=`PhysicalMaterial material;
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
#endif`,Bc=`struct PhysicalMaterial {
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
}`,Oc=`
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
#endif`,Vc=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wc=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qc=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xc=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yc=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$c=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zc=`#if defined( USE_POINTS_UV )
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
#endif`,Jc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,th=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ih=`#ifdef USE_MORPHTARGETS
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
#endif`,sh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,oh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ah=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ch=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hh=`#ifdef USE_NORMALMAP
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
#endif`,uh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ph=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_h=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Th=`float getShadowMask() {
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
}`,Ah=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rh=`#ifdef USE_SKINNING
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
#endif`,Ch=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kh=`#ifdef USE_SKINNING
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
#endif`,Ph=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ih=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dh=`#ifdef USE_TRANSMISSION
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
#endif`,Uh=`#ifdef USE_TRANSMISSION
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
#endif`,Fh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Oh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vh=`uniform sampler2D t2D;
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
}`,Gh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wh=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yh=`#include <common>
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
}`,$h=`#if DEPTH_PACKING == 3200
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
}`,Kh=`#define DISTANCE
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
}`,jh=`#define DISTANCE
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
}`,Zh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qh=`uniform float scale;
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
}`,eu=`uniform vec3 diffuse;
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
}`,tu=`#include <common>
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
}`,nu=`uniform vec3 diffuse;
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
}`,iu=`#define LAMBERT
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
}`,su=`#define LAMBERT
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
}`,ru=`#define MATCAP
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
}`,ou=`#define MATCAP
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
}`,au=`#define NORMAL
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
}`,lu=`#define NORMAL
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
}`,cu=`#define PHONG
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
}`,hu=`#define PHONG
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
}`,uu=`#define STANDARD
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
}`,du=`#define STANDARD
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
}`,fu=`#define TOON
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
}`,pu=`#define TOON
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
}`,mu=`uniform float size;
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
}`,gu=`uniform vec3 diffuse;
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
}`,xu=`#include <common>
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
}`,yu=`uniform vec3 color;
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
}`,vu=`uniform float rotation;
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
}`,wu=`uniform vec3 diffuse;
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
}`,W={alphahash_fragment:Vl,alphahash_pars_fragment:Gl,alphamap_fragment:Wl,alphamap_pars_fragment:ql,alphatest_fragment:Xl,alphatest_pars_fragment:Yl,aomap_fragment:$l,aomap_pars_fragment:Kl,batching_pars_vertex:jl,batching_vertex:Zl,begin_vertex:Jl,beginnormal_vertex:Ql,bsdfs:ec,iridescence_fragment:tc,bumpmap_pars_fragment:nc,clipping_planes_fragment:ic,clipping_planes_pars_fragment:sc,clipping_planes_pars_vertex:rc,clipping_planes_vertex:oc,color_fragment:ac,color_pars_fragment:lc,color_pars_vertex:cc,color_vertex:hc,common:uc,cube_uv_reflection_fragment:dc,defaultnormal_vertex:fc,displacementmap_pars_vertex:pc,displacementmap_vertex:mc,emissivemap_fragment:gc,emissivemap_pars_fragment:xc,colorspace_fragment:yc,colorspace_pars_fragment:vc,envmap_fragment:wc,envmap_common_pars_fragment:bc,envmap_pars_fragment:_c,envmap_pars_vertex:Mc,envmap_physical_pars_fragment:Lc,envmap_vertex:Sc,fog_vertex:Ec,fog_pars_vertex:Tc,fog_fragment:Ac,fog_pars_fragment:Rc,gradientmap_pars_fragment:Cc,lightmap_pars_fragment:kc,lights_lambert_fragment:Pc,lights_lambert_pars_fragment:zc,lights_pars_begin:Ic,lights_toon_fragment:Dc,lights_toon_pars_fragment:Uc,lights_phong_fragment:Fc,lights_phong_pars_fragment:Nc,lights_physical_fragment:Hc,lights_physical_pars_fragment:Bc,lights_fragment_begin:Oc,lights_fragment_maps:Vc,lights_fragment_end:Gc,logdepthbuf_fragment:Wc,logdepthbuf_pars_fragment:qc,logdepthbuf_pars_vertex:Xc,logdepthbuf_vertex:Yc,map_fragment:$c,map_pars_fragment:Kc,map_particle_fragment:jc,map_particle_pars_fragment:Zc,metalnessmap_fragment:Jc,metalnessmap_pars_fragment:Qc,morphinstance_vertex:eh,morphcolor_vertex:th,morphnormal_vertex:nh,morphtarget_pars_vertex:ih,morphtarget_vertex:sh,normal_fragment_begin:rh,normal_fragment_maps:oh,normal_pars_fragment:ah,normal_pars_vertex:lh,normal_vertex:ch,normalmap_pars_fragment:hh,clearcoat_normal_fragment_begin:uh,clearcoat_normal_fragment_maps:dh,clearcoat_pars_fragment:fh,iridescence_pars_fragment:ph,opaque_fragment:mh,packing:gh,premultiplied_alpha_fragment:xh,project_vertex:yh,dithering_fragment:vh,dithering_pars_fragment:wh,roughnessmap_fragment:bh,roughnessmap_pars_fragment:_h,shadowmap_pars_fragment:Mh,shadowmap_pars_vertex:Sh,shadowmap_vertex:Eh,shadowmask_pars_fragment:Th,skinbase_vertex:Ah,skinning_pars_vertex:Rh,skinning_vertex:Ch,skinnormal_vertex:kh,specularmap_fragment:Ph,specularmap_pars_fragment:zh,tonemapping_fragment:Ih,tonemapping_pars_fragment:Lh,transmission_fragment:Dh,transmission_pars_fragment:Uh,uv_pars_fragment:Fh,uv_pars_vertex:Nh,uv_vertex:Hh,worldpos_vertex:Bh,background_vert:Oh,background_frag:Vh,backgroundCube_vert:Gh,backgroundCube_frag:Wh,cube_vert:qh,cube_frag:Xh,depth_vert:Yh,depth_frag:$h,distanceRGBA_vert:Kh,distanceRGBA_frag:jh,equirect_vert:Zh,equirect_frag:Jh,linedashed_vert:Qh,linedashed_frag:eu,meshbasic_vert:tu,meshbasic_frag:nu,meshlambert_vert:iu,meshlambert_frag:su,meshmatcap_vert:ru,meshmatcap_frag:ou,meshnormal_vert:au,meshnormal_frag:lu,meshphong_vert:cu,meshphong_frag:hu,meshphysical_vert:uu,meshphysical_frag:du,meshtoon_vert:fu,meshtoon_frag:pu,points_vert:mu,points_frag:gu,shadow_vert:xu,shadow_frag:yu,sprite_vert:vu,sprite_frag:wu},I={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new X}},envmap:{envMap:{value:null},envMapRotation:{value:new X},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new X}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new X}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new X},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new X},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new X},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new X}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new X}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new X}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0},uvTransform:{value:new X}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}}},ko={basic:{uniforms:Pe([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.fog]),vertexShader:W.meshbasic_vert,fragmentShader:W.meshbasic_frag},lambert:{uniforms:Pe([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.fog,I.lights,{emissive:{value:new te(0)}}]),vertexShader:W.meshlambert_vert,fragmentShader:W.meshlambert_frag},phong:{uniforms:Pe([I.common,I.specularmap,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.fog,I.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:W.meshphong_vert,fragmentShader:W.meshphong_frag},standard:{uniforms:Pe([I.common,I.envmap,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.roughnessmap,I.metalnessmap,I.fog,I.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag},toon:{uniforms:Pe([I.common,I.aomap,I.lightmap,I.emissivemap,I.bumpmap,I.normalmap,I.displacementmap,I.gradientmap,I.fog,I.lights,{emissive:{value:new te(0)}}]),vertexShader:W.meshtoon_vert,fragmentShader:W.meshtoon_frag},matcap:{uniforms:Pe([I.common,I.bumpmap,I.normalmap,I.displacementmap,I.fog,{matcap:{value:null}}]),vertexShader:W.meshmatcap_vert,fragmentShader:W.meshmatcap_frag},points:{uniforms:Pe([I.points,I.fog]),vertexShader:W.points_vert,fragmentShader:W.points_frag},dashed:{uniforms:Pe([I.common,I.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:W.linedashed_vert,fragmentShader:W.linedashed_frag},depth:{uniforms:Pe([I.common,I.displacementmap]),vertexShader:W.depth_vert,fragmentShader:W.depth_frag},normal:{uniforms:Pe([I.common,I.bumpmap,I.normalmap,I.displacementmap,{opacity:{value:1}}]),vertexShader:W.meshnormal_vert,fragmentShader:W.meshnormal_frag},sprite:{uniforms:Pe([I.sprite,I.fog]),vertexShader:W.sprite_vert,fragmentShader:W.sprite_frag},background:{uniforms:{uvTransform:{value:new X},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:W.background_vert,fragmentShader:W.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new X}},vertexShader:W.backgroundCube_vert,fragmentShader:W.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:W.cube_vert,fragmentShader:W.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:W.equirect_vert,fragmentShader:W.equirect_frag},distanceRGBA:{uniforms:Pe([I.common,I.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:W.distanceRGBA_vert,fragmentShader:W.distanceRGBA_frag},shadow:{uniforms:Pe([I.lights,I.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:W.shadow_vert,fragmentShader:W.shadow_frag}};ko.physical={uniforms:Pe([ko.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new X},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new X},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new X},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new X},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new X},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new X},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new X},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new X},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new X},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new X},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new X},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new X}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag};var Xt=(1+Math.sqrt(5))/2,En=1/Xt,dp=[new E(-Xt,En,0),new E(Xt,En,0),new E(-En,0,Xt),new E(En,0,Xt),new E(0,Xt,-En),new E(0,Xt,En),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];var fp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);var gp={[jr]:Zr,[Jr]:to,[Qr]:no,[Di]:eo,[Zr]:jr,[to]:Jr,[no]:Qr,[eo]:Di};var at=class extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Po=new E,zo=new ve,Io=new ve,bu=new E,Lo=new V,Ii=new E,ks=new Xe,Do=new V,Ps=new Wn,qn=class extends It{constructor(e,n){super(e,n),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=io,this.bindMatrix=new V,this.bindMatrixInverse=new V,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pt),this.boundingBox.makeEmpty();let n=e.getAttribute("position");for(let i=0;i<n.count;i++)this.getVertexPosition(i,Ii),this.boundingBox.expandByPoint(Ii)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xe),this.boundingSphere.makeEmpty();let n=e.getAttribute("position");for(let i=0;i<n.count;i++)this.getVertexPosition(i,Ii),this.boundingSphere.expandByPoint(Ii)}copy(e,n){return super.copy(e,n),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,n){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(s),e.ray.intersectsSphere(ks)!==!1&&(Do.copy(s).invert(),Ps.copy(e.ray).applyMatrix4(Do),!(this.boundingBox!==null&&Ps.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,n,Ps)))}getVertexPosition(e,n){return super.getVertexPosition(e,n),this.applyBoneTransform(e,n),n}bind(e,n){this.skeleton=e,n===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),n=this.matrixWorld),this.bindMatrix.copy(n),this.bindMatrixInverse.copy(n).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ve,n=this.geometry.attributes.skinWeight;for(let i=0,s=n.count;i<s;i++){e.fromBufferAttribute(n,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),n.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===io?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ol?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,n){let i=this.skeleton,s=this.geometry;zo.fromBufferAttribute(s.attributes.skinIndex,e),Io.fromBufferAttribute(s.attributes.skinWeight,e),Po.copy(n).applyMatrix4(this.bindMatrix),n.set(0,0,0);for(let r=0;r<4;r++){let o=Io.getComponent(r);if(o!==0){let a=zo.getComponent(r);Lo.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),n.addScaledVector(bu.copy(Po).applyMatrix4(Lo),o)}}return n.applyMatrix4(this.bindMatrixInverse)}},Pn=class extends Ie{constructor(){super(),this.isBone=!0,this.type="Bone"}},zn=class extends kt{constructor(e=null,n=1,i=1,s,r,o,a,l,u=Ls,h=Ls,c,f){super(null,o,a,l,u,h,s,r,c,f),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Uo=new V,_u=new V,Xn=class t{constructor(e=[],n=[]){this.uuid=Jt(),this.bones=e.slice(0),this.boneInverses=n,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,n=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),n.length===0)this.calculateInverses();else if(e.length!==n.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new V)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,n=this.bones.length;e<n;e++){let i=new V;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,n=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:_u;Uo.multiplyMatrices(a,n[r]),Uo.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new t(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let n=new Float32Array(e*e*4);n.set(this.boneMatrices);let i=new zn(n,e,e,Wi,er);return i.needsUpdate=!0,this.boneMatrices=n,this.boneTexture=i,this}getBoneByName(e){for(let n=0,i=this.bones.length;n<i;n++){let s=this.bones[n];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,n){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=n[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Pn),this.bones.push(o),this.boneInverses.push(new V().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let n=this.bones,i=this.boneInverses;for(let s=0,r=n.length;s<r;s++){let o=n[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}};var $t=class extends Hi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Li(t,e,n){return!t||!n&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Mu(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var In=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=n[++i],e<s)break e}o=n.length;break t}if(!(e>=r)){let a=n[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<n[a]?o=a:i=a+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)n[o]=i[r+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vs=class extends In{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ro,endingEnd:ro}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case oo:r=e,a=2*n-i;break;case ao:r=s.length-2,a=n+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case oo:o=e,l=2*i-n;break;case ao:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=n}let u=(i-n)*.5,h=this.valueSize;this._weightPrev=u/(n-a),this._weightNext=u/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,u=l-a,h=this._offsetPrev,c=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-n)/(s-n),y=p*p,v=y*p,m=-f*v+2*f*y-f*p,w=(1+f)*v+(-1.5-2*f)*y+(-.5+f)*p+1,_=(-1-d)*v+(1.5+d)*y+.5*p,x=d*v-d*y;for(let M=0;M!==a;++M)r[M]=m*o[h+M]+w*o[u+M]+_*o[l+M]+x*o[c+M];return r}},Gs=class extends In{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,u=l-a,h=(i-n)/(s-n),c=1-h;for(let f=0;f!==a;++f)r[f]=o[u+f]*c+o[l+f]*h;return r}},Ws=class extends In{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},tt=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Li(n,this.TimeBufferType),this.values=Li(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Li(e.times,Array),values:Li(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ws(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vs(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Fi:n=this.InterpolantFactoryMethodDiscrete;break;case Ds:n=this.InterpolantFactoryMethodLinear;break;case cs:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fi;case this.InterpolantFactoryMethodLinear:return Ds;case this.InterpolantFactoryMethodSmooth:return cs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e}return this}trim(e,n){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>n;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Mu(s))for(let a=0,l=s.length;a!==l;++a){let u=s[a];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===cs,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,u=e[a],h=e[a+1];if(u!==h&&(a!==1||u!==e[0]))if(s)l=!0;else{let c=a*i,f=c-i,d=c+i;for(let p=0;p!==i;++p){let y=n[c+p];if(y!==n[f+p]||y!==n[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let c=a*i,f=o*i;for(let d=0;d!==i;++d)n[f+d]=n[c+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,u=0;u!==i;++u)n[l+u]=n[a+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=n.slice(0,o*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,s}};tt.prototype.TimeBufferType=Float32Array;tt.prototype.ValueBufferType=Float32Array;tt.prototype.DefaultInterpolation=Ds;var Kt=class extends tt{constructor(e,n,i){super(e,n,i)}};Kt.prototype.ValueTypeName="bool";Kt.prototype.ValueBufferType=Array;Kt.prototype.DefaultInterpolation=Fi;Kt.prototype.InterpolantFactoryMethodLinear=void 0;Kt.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends tt{};qs.prototype.ValueTypeName="color";var Xs=class extends tt{};Xs.prototype.ValueTypeName="number";var Ys=class extends In{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(s-n),u=e*a;for(let h=u+a;u!==h;u+=4)re.slerpFlat(r,0,o,u-a,o,u,l);return r}},Vi=class extends tt{InterpolantFactoryMethodLinear(e){return new Ys(this.times,this.values,this.getValueSize(),e)}};Vi.prototype.ValueTypeName="quaternion";Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var jt=class extends tt{constructor(e,n,i){super(e,n,i)}};jt.prototype.ValueTypeName="string";jt.prototype.ValueBufferType=Array;jt.prototype.DefaultInterpolation=Fi;jt.prototype.InterpolantFactoryMethodLinear=void 0;jt.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends tt{};$s.prototype.ValueTypeName="vector";var Ks=class{constructor(e,n,i){let s=this,r=!1,o=0,a=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,c){return u.push(h,c),this},this.removeHandler=function(h){let c=u.indexOf(h);return c!==-1&&u.splice(c,2),this},this.getHandler=function(h){for(let c=0,f=u.length;c<f;c+=2){let d=u[c],p=u[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},Su=new Ks,js=class{constructor(e){this.manager=e!==void 0?e:Su,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};js.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr="\\[\\]\\.:\\/",Eu=new RegExp("["+nr+"]","g"),ir="[^"+nr+"]",Tu="[^"+nr.replace("\\.","")+"]",Au=/((?:WC+[\/:])*)/.source.replace("WC",ir),Ru=/(WCOD+)?/.source.replace("WCOD",Tu),Cu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ir),ku=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ir),Pu=new RegExp("^"+Au+Ru+Cu+ku+"$"),zu=["material","materials","bones","map"],Zs=class{constructor(e,n,i){let s=i||ie.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},ie=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Eu,"")}static parseTrackName(e){let n=Pu.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);zu.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let o=e[s];if(o===void 0){let u=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ie.Composite=Zs;ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray];ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xp=new Float32Array(1);var Fo=new V,Gi=class{constructor(e,n,i=0,s=1/0){this.ray=new Wn(e,n),this.near=i,this.far=s,this.camera=null,this.layers=new Ni,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Fo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fo),this}intersectObject(e,n=!0,i=[]){return Js(e,this,i,n),i.sort(No),i}intersectObjects(e,n=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Js(e[s],this,i,n);return i.sort(No),i}};function No(t,e){return t.distance-e.distance}function Js(t,e,n,i){let s=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(s=!1),s===!0&&i===!0){let r=t.children;for(let o=0,a=r.length;o<a;o++)Js(r[o],e,n,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ye={models:null,scen:null,clips:null,tex:{},mats:{},nat:{}},Lt=(t=0,e=0,n=0)=>new E(t,e,n),jn={time:{value:0},wind:{value:new E(.8,0,.5)}};var sr="vec3 fogTone(vec3 d){vec3 n=normalize(d);float s=max(dot(n,normalize(vec3(.30,.10,-.95))),0.);return mix(vec3(.43,.48,.54),vec3(.88,.75,.58),pow(s,2.)*.8)+vec3(.02,.03,.04)*smoothstep(-.1,.3,n.y);}";W.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFogP;
#endif`;W.fog_vertex=`#ifdef USE_FOG
{vec4 fp=vec4(transformed,1.);
#ifdef USE_INSTANCING
fp=instanceMatrix*fp;
#endif
vFogP=(modelMatrix*fp).xyz;}
#endif`;W.fog_pars_fragment=`#ifdef USE_FOG
uniform vec3 fogColor;uniform float fogDensity;varying vec3 vFogP;`+sr+`
#endif`;W.fog_fragment=`#ifdef USE_FOG
{vec3 fd=vFogP-cameraPosition;float fl=length(fd),fh=exp(-max(vFogP.y,0.)*.16);float fa=1.-exp(-fogDensity*fogDensity*fl*fl);float gm=smoothstep(40.,210.,length(vFogP.xz))*fh*.62*clamp(fogDensity/.0036,0.,1.);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogTone(fd),clamp(max(fa,gm),0.,1.));}
#endif`;var Du=[0,`{vec3 t=diffuseColor.rgb,k=vColor.rgb*vColor.rgb;k=mix(vec3(dot(k,vec3(.3,.59,.11))),k,mix(.60,1.,vColor.a))*mix(.86,1.,vColor.a);float au=smoothstep(.28,.46,t.r-t.b)*smoothstep(.10,.20,t.g),me=vColor.a,w=bn(vRest*5.)*.6+bn(vRest*19.)*.4,l=dot(k,vec3(.3,.59,.11));vec3 c=t*k*1.12;c=mix(c,c*vec3(.62,.60,.66)+vec3(.004),uDark);
c*=mix(.80+.36*w,.72+.50*w,me);c*=mix(.66+.60*bn(vRest*vec3(30.,4.5,30.)+bn(vRest*6.)*2.),1.,me);c=mix(c,vec3(.80,.52,.22)*(.55+.6*w),au);c=mix(c,vec3(.23,.17,.11)*(.4+.6*l),smoothstep(.42,.0,vRest.y)*(1.-me)*.45*w);c=max(c,vec3(.022,.016,.012)*(.35+1.3*bn(vRest*vec3(90.,22.,90.))));diffuseColor.rgb=c;sM=max(me*.94,au);sR=mix(.95-.10*w,.25+.24*w,sM);}`,"{float g=dot(diffuseColor.rgb,vec3(.333));vec3 k=vColor.rgb*vColor.rgb;diffuseColor.rgb=k*clamp(g*2.1,.12,1.25)*mix(vec3(1.06,.93,.88),vec3(1.),clamp(g*2.,0.,1.));sM=0.;sR=.52;}",`{float w=bn(vRest*3.)*.6+bn(vRest*11.)*.4,lg=smoothstep(.95,.18,vRest.y),lt=dot(uCap,vec3(.333));vec3 c=uCap*(.55+.55*w);
if(uBlk.a>.5){float hr=bn(vRest*vec3(70.,24.,16.));c*=.80+.34*hr;c=mix(c,c*vec3(.46,.42,.40),lg*.80);c=mix(c,vec3(.050,.040,.036),smoothstep(1.02,1.34,vRest.z)*smoothstep(1.64,1.34,vRest.y)*step(1.0,vRest.y)*.85);c=mix(c,vec3(.045),step(vRest.y,.085)*.9);
float dp=smoothstep(.50,.72,bn(vRest*13.+4.))*smoothstep(.70,1.1,vRest.y)*smoothstep(.9,-.2,vRest.z)*smoothstep(.12,.32,lt);c*=1.-dp*.30;c*=1.-.35*smoothstep(1.0,.72,vRest.y)*step(-1.,vRest.z);
vec2 q=vec2(abs(vRest.z+.06)-.40,.90-vRest.y);float e=max(q.x,q.y);if(e<0.){float bd=step(-.055,e)*step(e,-.022);vec3 k=uBlk.rgb;k=mix(vec3(dot(k,vec3(.3,.59,.11))),k,.62)*(.55+.55*bn(vRest*vec3(60.,60.,60.)));c=mix(k,vec3(.24,.16,.06)*(.6+.6*w),bd);}else c*=mix(.55,1.,smoothstep(0.,.05,e));}
diffuseColor.rgb*=c;sM=0.;sR=.62+.2*w;}`,"{vec3 t=diffuseColor.rgb;float g=dot(t,vec3(.333)),w=bn(vRest*4.);diffuseColor.rgb=uCap*clamp(g*2.3,.10,1.5)*(.78+.4*w)*mix(1.,.62,uDark);sM=0.;sR=.86;}",`{vec4 q=texture2D(roughnessMap,vMapUv);sR=clamp(q.g,.22,1.);sM=q.b;sA=q.r;vec3 t=diffuseColor.rgb;float l=dot(t,vec3(.3,.59,.11)),mx=max(t.r,max(t.g,t.b)),mn=min(t.r,min(t.g,t.b));
float ck=(1.-smoothstep(.15,.5,sM)),sk=smoothstep(.06,.16,t.r-t.b)*smoothstep(.0,.05,t.g-t.b)*(1.-smoothstep(.50,.72,(mx-mn)/max(mx,.01)))*smoothstep(.22,.40,l)*ck;
t=mix(t,t*vec3(.66,.60,.56),sk*.85);t*=mix(1.,.48,smoothstep(.25,.80,l)*ck*(1.-sk));float sa=(mx-mn)/max(mx,.01);t*=mix(1.,.34,smoothstep(.40,.80,sa)*smoothstep(.12,.50,mx)*ck*(1.-sk));t*=mix(1.,.86,ck);
float fw=1.-smoothstep(.12,.6,length(fwidth(vRest))*170.);if(fw>0.){vec3 w=vRest*340.;float wv=.5+.25*(sin(w.x+w.z)*sin(w.y)+sin(w.x*.5-w.y*.5+w.z*.5));t*=mix(1.,.80+.34*wv,fw*ck*(1.-sk)*.8);}
t*=mix(1.,.86+.26*(bn(vRest*7.)*.6+bn(vRest*23.)*.4),ck*(1.-sk));if(uTeam.a>0.){float far=smoothstep(12.,48.,length(vViewPosition)),bd=smoothstep(.62,.78,vRest.y)*(1.-smoothstep(1.46,1.56,vRest.y));float k=dot(t,vec3(.3,.59,.11));t=mix(t,uTeam.rgb*(.30+2.1*k),uTeam.a*mix(.10,1.,far)*bd*mix(1.,.45,1.-ck)*(1.-sk));}
t*=mix(vec3(.50,.40,.36),vec3(1.),smoothstep(0.,.85,sA));sR=mix(sR,max(sR,.62),ck*(1.-sk));sR=mix(sR,.50,sk);
diffuseColor.rgb=min(mix(t,t*vec3(.62,.60,.66),uDark*.6)*uCap,vec3(.80));}`,`{vec4 q=texture2D(roughnessMap,vMapUv);sR=clamp(q.g*.9,.34,1.);sM=0.;vec3 t=diffuseColor.rgb;float l=dot(t,vec3(.3,.59,.11));vec3 c=uCap*min(l,.62)*1.32;sR=mix(.16,sR,smoothstep(.015,.06,l));
vec2 b=vec2(abs(vRest.z+.09)-.36,.92-vRest.y);float e=max(b.x,b.y);if(e<0.&&abs(vRest.x)>.02){float bd=step(-.05,e)*step(e,-.02),wv=bn(vRest*vec3(90.,90.,90.));vec3 k=uBlk.rgb;k=mix(vec3(dot(k,vec3(.3,.59,.11))),k,.7)*(.45+.6*wv);float sd=step(abs(vRest.z+.07),.25)*step(1.16,vRest.y);k=mix(k,vec3(.075,.040,.022)*(.6+.8*bn(vRest*22.)),sd);c=mix(k,vec3(.24,.16,.06),bd*(1.-sd));sR=.85-.3*sd;}else c*=mix(.5,1.,smoothstep(0.,.05,e));diffuseColor.rgb=c;}`];function qi(t){t.userData.burn=t.userData.burn&&t.userData.fresh?t.userData.burn:{value:0};let e=t.userData.dark,n=t.userData.stone,i=t.userData.nat||0;return t.onBeforeCompile=s=>{s.uniforms.uBurn=t.userData.burn,s.uniforms.uVein={value:e?Ye.tex.m2_d:Ye.tex.m1_d},s.uniforms.uDark={value:e?1:0},s.uniforms.uBlk={value:t.userData.blk||new ve},s.uniforms.uTeam={value:t.userData.team||new ve(0,0,0,0)},s.uniforms.uCap={value:t.userData.cap||new te(1,1,1)},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest=position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRest; uniform float uBurn,uDark; uniform vec3 uCap; uniform vec4 uBlk,uTeam; uniform sampler2D uVein; float sM,sR,sA;
float bh(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.55);}
float bn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(bh(i),bh(i+vec3(1,0,0)),f.x),mix(bh(i+vec3(0,1,0)),bh(i+vec3(1,1,0)),f.x),f.y),mix(mix(bh(i+vec3(0,0,1)),bh(i+vec3(1,0,1)),f.x),mix(bh(i+vec3(0,1,1)),bh(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
float bE=0.;if(uBurn>0.){float q=bn(vRest*7.)*.6+bn(vRest*21.)*.4;float k=uBurn*1.25-q;if(k>.12)discard;bE=smoothstep(-.10,.12,k);}`).replace("#include <color_fragment>",i?Du[i]:n?`{vec3 t=diffuseColor.rgb;float au=smoothstep(.09,.24,t.r-t.b),st=smoothstep(.05,.13,t.b-t.r);float cv=clamp(dot(t,vec3(.333)),0.,1.);vec2 uv=vRest.xy*.62+vRest.zx*vec2(.37,.29);vec3 vn=texture2D(uVein,uv).rgb;
vec3 ms=uDark>.5?(vn*vec3(1.0,.90,.82)*1.1+vec3(.019,.018,.020)):(pow(vn,vec3(2.0))*vec3(1.28,1.20,1.06));ms*=uDark>.5?vec3(mix(.35,1.,smoothstep(.16,.72,cv))):mix(vec3(.50,.44,.38),vec3(1.),smoothstep(.12,.66,cv));
vec3 gd=mix(vec3(.86,.60,.30),vec3(.70,.46,.22),uDark)*(.45+.65*cv),sl=mix(vec3(.62,.62,.62),vec3(.20,.20,.21),uDark)*(.35+.9*cv);
diffuseColor.rgb=mix(mix(ms,gd,au),sl,st);sM=max(au,st);sR=mix(mix(.40,.20,uDark)+.22*(bn(vRest*9.)-.4),.27+.16*bn(vRest*30.),sM);if(uBlk.a>1.5){float ey=smoothstep(.035,.15,cv);diffuseColor.rgb*=mix(.07,1.,ey);sR=mix(.10,sR,ey);}}`:`sM=0.;sR=roughness;
#include <color_fragment>`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(sR,.08,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=max(sM,metalness);").replace("#include <aomap_fragment>",i===5?"{float k=sA*sA*(3.-2.*sA);reflectedLight.indirectDiffuse*=mix(.34,1.15,k);reflectedLight.indirectSpecular*=mix(.10,1.,k);reflectedLight.directDiffuse*=mix(.45,1.,k);reflectedLight.directSpecular*=mix(.15,1.,k);float rm=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.6)*k;reflectedLight.indirectDiffuse+=(diffuseColor.rgb*1.2+vec3(.10,.085,.06))*rm*.9;}":"#include <aomap_fragment>").replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(bE>0.){diffuseColor.rgb*=1.-bE*.95;totalEmissiveRadiance+=vec3(4.,1.45,.34)*smoothstep(.45,1.,bE);}`)},t.customProgramCacheKey=()=>"carved"+i+(n?1:0)+(t.vertexColors?1:0),t}var $n=new re,Yo=new re,Uu=new re,Fu=new re,$o=new Oe,nt={};{let t=(e,n,i)=>new re().setFromEuler(new Oe(e,n,i,"ZYX"));nt.LeftUpLeg=t(-1.02,.1,.52),nt.RightUpLeg=t(-1.02,-.1,-.52),nt.LeftLeg=t(1.12,0,-.32),nt.RightLeg=t(1.12,0,.32),nt.LeftFoot=t(-.28,.15,0),nt.RightFoot=t(-.28,-.15,0),nt.LeftToeBase=t(0,0,0),nt.RightToeBase=t(0,0,0),nt.Hips=t(-.04,0,0)}var en=class{constructor(e,n,i){let s=i&&i.m[e]||Ye.models[e],r=i?i.mats:Ye.mats[n];this.m=s,this.model=e,this.side=n,this.root=new at,this.root.scale.setScalar(s.scale),this.bones=s.bones.map(l=>{let u=new Pn;return u.name=l,u}),this.ix={},s.bones.forEach((l,u)=>this.ix[l]=u);let o=[];s.bones.forEach((l,u)=>{let h=s.par[u],c=s.j[u],f=this.bones[u];if(h<0)f.position.set(...c),this.root.add(f);else{let d=s.j[h];f.position.set(c[0]-d[0],c[1]-d[1],c[2]-d[2]),this.bones[h].add(f)}o.push(new V().makeTranslation(-c[0],-c[1],-c[2]))}),this.skel=new Xn(this.bones,o),this.meshes=[];let a=e==="horse";for(let l of s.parts){let u=new qn(l.geo,r[l.mat]||r.nc);u.bind(this.skel,new V),u.castShadow=!0,u.receiveShadow=!0,u.boundingSphere=new Xe(Lt(0,1,0),a?2.6:2.4),this.root.add(u),this.meshes.push(u)}this.base=Lt(...s.j[0]),this.cur=null,this.prev=null,this.mix=1,this.mixT=.25,this.speed=1,this.ride=!1,this.capes=a?null:[0,1,2].map(()=>({p:.1,r:0,vp:0,vr:0})),this.vel=Lt(),this.seed=Math.random()*100,this.nb=a?this.bones.length:22,this.tmp=Array.from({length:this.nb},()=>new re)}play(e,{fade:n=.25,speed:i=1,at:s=0,loop:r,hold:o=!0}={}){let a=Ye.clips[e];if(!a)throw new Error("clip "+e);return this.cur&&n>0?(this.prev=this.cur,this.mix=0,this.mixT=n):(this.prev=null,this.mix=1),this.cur={c:a,t:s*a.dur,speed:i,loop:r??a.loop,name:e},a.dur/i}get left(){let e=this.cur;return e?(e.c.dur-e.t)/e.speed:0}sample(e,n,i){let s=e.c,r=Math.min(e.t/s.dur,1)*(s.n-1),o=Math.min(r|0,s.n-2),a=r-o,l=s.Q,u=s.b*4;for(let f=0;f<s.b&&f<n.length;f++){let d=o*u+f*4,p=d+u;n[f].set(l[d]+(l[p]-l[d])*a,l[d+1]+(l[p+1]-l[d+1])*a,l[d+2]+(l[p+2]-l[d+2])*a,l[d+3]+(l[p+3]-l[d+3])*a).normalize()}let h=s.P,c=o*3;i.set(h[c]+(h[c+3]-h[c])*a,h[c+1]+(h[c+4]-h[c+1])*a,h[c+2]+(h[c+5]-h[c+2])*a)}update(e){let n=this.cur;if(!n)return;let i=l=>{l.t+=e*l.speed,l.loop?l.t=(l.t%l.c.dur+l.c.dur)%l.c.dur:l.t=Math.min(l.t,l.c.dur)};i(n);let s=this._p||(this._p=Lt()),r=this._pp||(this._pp=Lt());this.sample(n,this.tmp,s);let o=this.bones;if(this.prev){i(this.prev),this.mix=Math.min(1,this.mix+e/this.mixT);let l=this.mix*this.mix*(3-2*this.mix),u=this._o||(this._o=Array.from({length:this.nb},()=>new re));this.sample(this.prev,u,r);for(let h=0;h<this.nb;h++)o[h].quaternion.copy(u[h]).slerp(this.tmp[h],l);s.lerpVectors(r,s,l),this.mix>=1&&(this.prev=null)}else for(let l=0;l<this.nb;l++)o[l].quaternion.copy(this.tmp[l]);let a=this.model==="horse"?1:this.base.y;if(o[0].position.set(this.base.x+s.x*a,this.base.y+s.y*a,this.base.z+s.z*a),this.ride){for(let u in nt)o[this.ix[u]].quaternion.copy(nt[u]);o[0].position.copy(this.base),o[this.ix.Spine].quaternion.slerp($n.identity(),.55)}this.pose&&this.pose(o,this.ix,e),this.capes&&this.cloth(Math.min(e,.05))}cloth(e){let n=this.bones,i=this.ix,s=Uu.copy(n[i.Hips].quaternion).multiply(n[i.Spine].quaternion).multiply(n[i.Spine1].quaternion).multiply(n[i.Spine2].quaternion),r=Lt(0,1,0).applyQuaternion(s),o=Yn.clamp((n[0].position.y/this.base.y-.32)/.25,0,1)*Yn.clamp((r.y+.1)/.3,0,1),a=Math.max(0,Math.acos(Math.min(1,r.y))*(r.z>0?1:0)-.1),l=jn.time.value+this.seed,u=this.vel.z,h=this.vel.x,c=s,f=Math.atan2(2*(s.w*s.y+s.x*s.z),1-2*(s.y*s.y+s.x*s.x));for(let d=0;d<3;d++){let p=this.capes[d],y=Math.sin(l*1.3+d*.8)*.5+Math.sin(l*2.9+d*1.3)*.3,v=({king:.4,queen:.13,bishop:.15}[this.model]||.05)+d*.035+Math.min(u,6)*(.13+d*.055)+(.05+y*.055)*(1+d*.6),m=-h*.1+Math.sin(l*.9+d)*.03*(d+1);p.vp+=((v-p.p)*34-p.vp*6.5)*e,p.vr+=((m-p.r)*34-p.vr*6.5)*e,p.p=Yn.clamp(p.p+p.vp*e,0,1.35),p.r=Yn.clamp(p.r+p.vr*e,-.5,.5),$o.set(d?p.p:Math.max(p.p,a*.55),f,p.r,"YXZ"),$n.setFromEuler($o),Yo.copy(c).invert().multiply($n),n[22+d].quaternion.identity().slerp(Yo,o),c=d===0?Fu.copy($n):(this._cq||(this._cq=new re)).copy($n)}}burnMats(){let e=new Map;for(let n of this.meshes){let i=e.get(n.material);if(!i){let s=n.material;i=s.clone(),i.userData={dark:s.userData.dark,stone:s.userData.stone,nat:s.userData.nat,cap:s.userData.cap,blk:s.userData.blk},qi(i),e.set(s,i)}n.material=i}this.burnSet=[...e.values()]}setBurn(e){this.burnSet||this.burnMats();for(let n of this.burnSet)n.userData.burn.value=e;if(e>.55)for(let n of this.meshes)n.castShadow=!1}},Nu=new V,Kn=class{constructor(e,n){let i=Ye.steed;this.m=i,this.model="horse",this.side=e,this.root=new at,this.bones=Array.from({length:i.nb},()=>{let o=new Pn;return o.matrixAutoUpdate=!1,this.root.add(o),o}),this.skel=new Xn(this.bones,this.bones.map(()=>Nu.clone())),i.marble||={};let s=n?n.coat:i.marble[e]||=(()=>{let o=new $t({roughness:1,metalness:0,map:i.mat.map,normalMap:i.mat.normalMap,side:Zt});return o.normalScale.set(.8,-.8),o.userData.dark=e==="b",o.userData.stone=!0,o.userData.blk=new ve(0,0,0,2),qi(o)})(),r=new qn(i.parts[0].geo,s);r.geometry.setIndex(i.parts[0].lods[0]),r.bind(this.skel,new V),r.castShadow=r.receiveShadow=!0,r.boundingSphere=new Xe(Lt(0,1,0),2.6),this.root.add(r),this.meshes=[r],this.seat=new at,this.seat.position.set(0,i.seat,-.06),this.bones[i.sb].add(this.seat),this.cur=this.prev=null,this.mix=1,this.mixT=.25,this.vel=Lt(),this.now=new Float32Array(i.nb*12),this.was=new Float32Array(i.nb*12)}play(e,{fade:n=.25,speed:i=1,at:s=0}={}){let r=this.m.clips[e];if(!r)throw new Error("clip "+e);return this.cur&&n>0?(this.was.set(this.now),this.prev=!0,this.mix=0,this.mixT=n):(this.prev=null,this.mix=1),this.cur={c:r,t:s*r.d,speed:i,name:e},r.d/i}get left(){let e=this.cur;return e?(e.c.d-e.t)/e.speed:0}update(e){let n=this.cur;if(!n)return;let i=n.c,s=this.now,r=s.length;n.t+=e*n.speed,n.t=i.loop?n.t%i.d:Math.min(n.t,i.d);let o=i.loop?n.t/i.d*i.n:n.t/i.d*(i.n-1),a=Math.min(i.n-1,Math.floor(o)),l=i.loop?(a+1)%i.n:Math.min(a+1,i.n-1),u=o-a,h=a*r,c=l*r,f=1;this.prev&&(this.mix=Math.min(1,this.mix+e/this.mixT),f=this.mix*this.mix*(3-2*this.mix),this.mix>=1&&(this.prev=null));for(let y=0;y<r;y++){let v=i.M[h+y]*(1-u)+i.M[c+y]*u;s[y]=f<1?this.was[y]*(1-f)+v*f:v}let d=this.pose&&this.pose()||0,p=this.m.clips.h_kick.M;this.bones.forEach((y,v)=>{let m=v*12,w=_=>d?s[m+_]*(1-d)+p[m+_]*d:s[m+_];y.matrix.set(w(0),w(1),w(2),w(3),w(4),w(5),w(6),w(7),w(8),w(9),w(10),w(11),0,0,0,1),y.matrixWorldNeedsUpdate=!0})}};Kn.prototype.burnMats=en.prototype.burnMats;Kn.prototype.setBurn=en.prototype.setBurn;var Xi={ma:["Morocco","Saadian army","1578","#d8d2c6","#7a1420","#c98a5a","#e8dcc4"],es:["Spain","The Tercios","1580","#3a2114","#a3171d","#cdb07a","#e6cf96"],pt:["Portugal","Discoveries","1510","#5a3218","#1d5c33","#d8cdb4","#efe6d2"],fr:["France","The Musketeers","1628","#8d8880","#16308c","#d6cbb2","#efe8d8"],en:["England","Cr\xE9cy","1346","#5a3218","#e6e0d2","#a8a294","#c9c3b4"],sc:["Scotland","The Clans","1600","#2a1a12","#21406e","#7f7c76","#a19c92"],no:["Norway","The Vikings","870","#8a6440","#6b2a1c","#6f553c","#93704c"],ru:["Russia","The Tsardom","1550","#2a1a12","#8d1a24","#a8402e","#efe6d2"],it:["Italy","The Legions","AD 50","#e2dccf","#8c1518","#d9c6a4","#b85c3c"],gr:["Greece","The Hoplites","480 BC","#e2dccf","#1f4e8c","#e6dcc4","#c9a25a"],tr:["T\xFCrkiye","The Janissaries","1526","#8d8880","#1f6b3f","#b8a888","#4a7a86"],eg:["Egypt","The Mamluks","1260","#d8d2c6","#d6a02a","#d2b27c","#b0603c"],ir:["Iran","The Immortals","480 BC","#4a2a16","#a3306b","#c9a878","#2f8c9c"],in:["India","The Mughals","1576","#e2dccf","#e0701e","#b0543c","#efe2cc"],mn:["Mongolia","The Horde","1220","#7a5230","#8c2f2a","#8f6f4c","#d9cba8"],cn:["China","The Ming","1600","#3a2114","#a81a1c","#8f8a80","#a83a24"],de:["Germany","The Landsknechts","1525","#3a2114","#b8431a","#b9b2a2","#8f877a"],ml:["Mali","The Songhai","1591","#8a6440","#b8862a","#c08a55","#8a5a32"],jp:["Japan","The Samurai","1600","#2a1a12","#a81a1c","#e9e4d8","#3a3a40"],mx:["Mexico","The Aztecs","1500","#7a4a2a","#1f8a7a","#c9b08a","#a8402e"]};Xi.mx.foot=!0;var Ko=2.5,Bu=3/Ko;var Ep=14.2/Bu;var Le=(t=0,e=0,n=0)=>new E(t,e,n),Zo=()=>new re;var Vu=t=>t*t*(3-2*t),Ln=(t,e,n)=>t+(e-t)*n,$=(t,e,n={})=>({p:t,d:e,u:n.u||[0,1,0],r:n.r??0,l:n.l??null,tw:n.tw||0,lean:n.lean||0,w:n.w??1});function Jo(t,e,n){let i=(s,r)=>s.map((o,a)=>Ln(o,r[a],n));return{p:i(t.p,e.p),d:i(t.d,e.d),u:i(t.u,e.u),r:t.r===null||e.r===null?n<.5?t.r:e.r:Ln(t.r,e.r,n),l:t.l===null||e.l===null?n<.5?t.l:e.l:Ln(t.l,e.l,n),tw:Ln(t.tw,e.tw,n),lean:Ln(t.lean,e.lean,n),w:Ln(t.w,e.w,n)}}var lt=t=>e=>{if(e<=t[0][0])return t[0][1];for(let n=1;n<t.length;n++)if(e<t[n][0])return Jo(t[n-1][1],t[n][1],Vu((e-t[n-1][0])/(t[n][0]-t[n-1][0])));return t[t.length-1][1]},Gu=Math.sin,Ke=t=>()=>t,oe=(t,e=.01,n=2)=>i=>({...t,p:[t.p[0],t.p[1]+Gu(i*n)*e,t.p[2]]}),it={slope:$([.19,1.13,.13],[-.1,.86,-.5],{r:null,l:.3,u:[0,.5,.86]}),port:$([-.13,1.03,.27],[.62,.78,.05],{r:.02,l:-.4,u:[0,0,1]}),aim:$([-.115,1.425,.3],[.05,.01,1],{r:.03,l:-.42,tw:-.55,lean:.04}),ready:$([-.17,1.16,.2],[.12,.22,1],{r:.03,l:-.4,tw:-.4}),load:$([.05,.5,.36],[-.03,1,-.16],{r:null,l:-.42,u:[0,.1,1],lean:.1}),kick:$([-.13,1.455,.22],[.05,.15,1],{r:.03,l:-.42,tw:-.62,lean:-.05})},Ce={rest:$([-.31,1.22,.17],[0,1,.015],{u:[0,0,1],r:-.05}),walk:$([-.27,1.12,.2],[.05,1,-.1],{u:[0,0,1],r:-.12,l:.28}),run:$([-.24,1.08,.06],[.1,.42,1],{r:.1,l:-.42,tw:-.35}),low:$([-.2,1.17,-.1],[.07,.03,1],{r:.18,l:-.42,tw:-.62,lean:.1}),back:$([-.21,1.21,-.36],[.06,.02,1],{r:.18,l:-.55,tw:-.75,lean:.03}),out:$([-.12,1.22,.46],[.04,.02,1],{r:.22,l:-.26,tw:-.1,lean:.24}),slant:$([-.22,1.24,.02],[.05,.85,1],{r:.16,l:-.4,tw:-.45})},Ee={rest:$([-.31,1.16,.17],[0,1,.02],{u:[0,0,1],r:-.05}),walk:$([-.21,1.06,.2],[.18,1,-.08],{u:[0,0,1],r:-.04,l:-.4}),run:$([-.16,1.02,.2],[.4,.8,.55],{r:.1,l:-.4,tw:-.3}),low:$([-.22,1.1,.06],[.1,.42,1],{r:.22,l:-.36,tw:-.55,lean:.08}),up:$([-.17,1.62,-.02],[.1,.72,-.7],{r:.26,l:-.22,tw:-.5,lean:-.1}),hit:$([-.04,1.18,.42],[.02,-.1,1],{r:.28,l:-.26,tw:.05,lean:.3}),thr:$([-.12,1.2,.4],[.04,.08,1],{r:.26,l:-.3,tw:-.1,lean:.22})},ke={rest:$([-.33,1.14,.16],[0,1,.02],{u:[0,0,1]}),walk:$([-.3,1.08,.18],[0,1,.16],{u:[0,0,1]}),run:$([-.34,1.1,.02],[.03,.4,1],{tw:-.2}),low:$([-.32,1.24,-.04],[.08,.04,1],{tw:-.35,lean:.05}),back:$([-.36,1.5,-.22],[.12,-.02,1],{tw:-.6}),out:$([-.16,1.46,.52],[.02,-.1,1],{tw:.25,lean:.2})},Zn={back:$([-.4,1.62,-.34],[.1,.24,1],{tw:-.85,lean:-.12}),out:$([-.17,1.66,.5],[.02,.06,1],{tw:.35,lean:.26}),gone:$([-.1,1.2,.42],[0,-.4,1],{tw:.45,lean:.3,w:0}),draw:$([-.33,1.1,.12],[0,1,.1],{w:0})},$e={rest:$([-.35,1.18,.2],[0,1,.05],{u:[0,0,1]}),run:$([-.33,1.14,.16],[.04,.75,.62],{}),couch:$([-.27,1.2,.02],[.07,-.09,1],{r:.06,lean:.22,tw:-.12}),thr:$([-.24,1.32,.3],[.05,-.32,1],{r:.06,lean:.3,tw:.1})},Dt={rest:$([.3,1.06,.26],[.75,0,.66],{r:null,l:0}),hold:$([.4,1.46,.44],[.55,.1,.84],{r:.3,l:0,tw:.1}),drawn:$([.42,1.5,.46],[.55,.12,.84],{r:.52,l:0,tw:-.3}),sent:$([.43,1.5,.47],[.55,.12,.84],{r:.72,l:0,tw:-.42})},jo=lt([[0,Dt.rest],[.45,Dt.hold],[1.15,Dt.drawn],[1.45,Dt.drawn],[1.56,Dt.sent],[2.2,Dt.rest]]),Z="hand",ee="hip",Yi="back",U="no",tn=(t,e)=>({impact:["impact",0,0,t,0,e],death:["death",0,0,"drop",0,e],death2:["death2",0,0,"drop",0,e],death3:["death3",0,0,"drop",0,e]});var $i={gun:{idle:["nidle",6,1,oe(it.slope),.8,ee],walk:["walk",0,1,oe(it.slope,.012,11.6),.8,ee],run:["run",0,1,oe(it.port,.02,15),.6,ee],ready:["nidle",6,1,oe(it.ready,.006),.85,ee],aim:["nidle",1.1,0,lt([[0,it.ready],[.6,it.aim]]),.9,ee],fire:["nidle",1,0,lt([[0,it.aim],[.07,it.kick],[.45,it.aim],[1,it.ready]]),.9,ee],load:["nidle",3.48,1,Ke(it.load),.8,ee],slash:["slash",0,0,Yi,0,Z],attack2:["attack2",0,0,Yi,0,Z],cheer:["cheer",0,1,Yi,0,Z],...tn(Yi,ee)},pike:{idle:["nidle",6,1,Ke(Ce.rest),.8,U],walk:["walk",0,1,oe(Ce.walk,.012,11.6),.75,U],run:["run",0,1,oe(Ce.run,.02,15),.5,U],level:["nidle",6,1,oe(Ce.low,.008,2.4),.8,U],slant:["nidle",6,1,oe(Ce.slant,.008,2),.8,U],lwalk:["walk",0,1,oe(Ce.low,.014,11.6),.7,U],swalk:["walk",0,1,oe(Ce.slant,.014,11.6),.7,U],thrust:["nidle",1.15,0,lt([[0,Ce.low],[.32,Ce.back],[.55,Ce.out],[.72,Ce.out],[1.15,Ce.low]]),.8,U],cheer:["cheer",0,1,Ke(Ce.rest),.4,U],...tn(Ke(Ce.low),U)},pole:{idle:["nidle",6,1,Ke(Ee.rest),.8,U],walk:["walk",0,1,oe(Ee.walk,.012,11.6),.75,U],run:["run",0,1,oe(Ee.run,.02,15),.5,U],level:["nidle",6,1,oe(Ee.low,.01,2.4),.8,U],lwalk:["walk",0,1,oe(Ee.low,.014,11.6),.7,U],chop:["nidle",1.25,0,lt([[0,Ee.low],[.42,Ee.up],[.62,Ee.hit],[.82,Ee.hit],[1.25,Ee.low]]),.7,U],thrust:["nidle",1.05,0,lt([[0,Ee.low],[.28,Ce.back],[.5,Ee.thr],[.65,Ee.thr],[1.05,Ee.low]]),.8,U],cheer:["cheer",0,1,Ke(Ee.rest),.4,U],...tn(Ke(Ee.low),U)},spear:{idle:["nidle",6,1,Ke(ke.rest),.8,U],walk:["walk",0,1,oe(ke.walk,.012,11.6),.6,U],run:["run",0,1,oe(ke.run,.02,15),.5,U],level:["idle",0,1,oe(ke.low,.008,2.4),.4,U],lwalk:["walk",0,1,oe(ke.low,.014,11.6),.6,U],thrust:["idle",1.05,0,lt([[0,ke.low],[.32,ke.back],[.52,ke.out],[.68,ke.out],[1.05,ke.low]]),.5,U],cheer:["cheer",0,1,Z,0,U],...tn(Ke(ke.low),U)},jav:{idle:["nidle",6,1,Ke(ke.rest),.8,ee],walk:["walk",0,1,oe(ke.walk,.012,11.6),.6,ee],run:["run",0,1,oe(ke.run,.02,15),.5,ee],throw:["idle",1.5,0,lt([[0,ke.rest],[.5,Zn.back],[.74,Zn.out],[.76,{...Zn.out,w:0}],[1,Zn.gone],[1.5,Zn.draw]]),.5,ee],slash:["slash",0,0,U,0,Z],attack2:["attack2",0,0,U,0,Z],level:["idle",0,1,U,0,Z],cheer:["cheer",0,1,U,0,Z],...tn(U,Z)},sword:{idle:["idle",0,1,U,.3,Z],walk:["walk",0,1,U,0,Z],run:["run",0,1,U,0,Z],slash:["slash",0,0,U,0,Z],attack2:["attack2",0,0,U,0,Z],cheer:["cheer",0,1,U,0,Z],...tn(U,Z)},bow:{idle:["nidle",6,1,"lhand",.6,ee],walk:["walk",0,1,"lhand",.4,ee],run:["run",0,1,"lhand",0,ee],draw:["draw",0,0,"lhand",0,ee],aim:["aim",0,1,"lhand",0,ee],slash:["slash",0,0,"lhand",0,Z],cheer:["cheer",0,1,"lhand",0,Z],...tn("lhand",ee)},king:{idle:["gsidle",0,1,U,0,Z],walk:["gswalk",0,1,U,0,Z],run:["run",0,1,U,0,Z],slash:["gsattack",0,0,U,0,Z],impact:["impact",0,0,U,0,Z],death:["gsdeath",0,0,U,0,Z],cheer:["cheer",0,1,U,0,Z]}};$i.longbow=$i.bow;var rr=(t,e,n,i,s=[])=>[["idle","h_idle","idle",0,1,t,.5,ee],["run","h_gallop","idle",0,1,e,.5,ee],["walk","h_gallop","idle",0,1,e,.5,ee],["slash","h_idle","slash",1.5,0,U,0,Z],["charge","h_gallop","idle",1.2,0,n,.7,ee],["rear","h_rear","slash",1.7,0,U,0,Z],["death","h_fall","death3",1.7,0,U,0,ee],["cheer","h_rear","cheer",1.8,0,U,0,Z],...s],Wu=rr(U,U,U).map(t=>(t=t.slice(),t[7]=Z,t[0]==="charge"&&(t[2]="slash",t[3]=1.5,t[6]=0),t)),Qo={sabre:Wu,lance:rr(Ke($e.rest),oe($e.run,.02,10),lt([[0,$e.couch],[.35,$e.couch],[.6,$e.thr],[1.2,$e.couch]]),0,[["couch","h_gallop","idle",0,1,oe($e.couch,.015,10),.7,ee],["thrust","h_idle","idle",1.1,0,lt([[0,$e.run],[.35,{...$e.couch,p:[-.32,1.36,-.12]}],[.55,$e.thr],[.7,$e.thr],[1.1,$e.run]]),.6,ee]]),harch:rr(Ke(Dt.rest),oe(Dt.rest,.015,10),U,0,[["shoot","h_idle","idle",2.2,0,jo,.8,ee],["rshoot","h_gallop","idle",2.4,0,jo,.8,ee]]).map(t=>(t[0]==="charge"&&(t[2]="slash",t[3]=1.5,t[7]=Z,t[6]=0),t))},Rp=Le(),Cp=Le(),kp=Le(),Pp=Le(),zp=Le(),Ip=Le(),Lp=Zo(),Dp=Zo(),Up=new V,Fp=new V,Np=new V,Hp=new Oe;var qu={level:Le(0,1.2,.4),lwalk:Le(0,1.19,.39),thrust:Le(.1,1.2,.36),throw:Le(.12,1.18,.4),run:Le(.1,1.12,.3)},Xu={Left:Le(.27,.86,.06),Right:Le(-.27,.86,.06)},Yu=Le(0,-.2,1);var nn=(t=0,e=0,n=0)=>new E(t,e,n);var tm=new V,nm=new V,im=new V,sm=new V,rm=new V().makeScale(0,0,0);var om=(t=>{let e=new V,n=nn(.1,-.62,-.78).normalize(),i=nn(1,.1,0),s=nn().crossVectors(n,i).normalize();return i.crossVectors(s,n),e.makeBasis(i,s,n).setPosition(t),e})(nn(.205,1.01,.1)),am=(()=>{let t=nn(-.52,.84,.05).normalize(),e=nn(0,0,-1),n=nn().crossVectors(e,t).normalize();return e.crossVectors(t,n),new V().makeBasis(n,e,t).setPosition(.1,1.13,-.19)})();var ra=()=>new V,mm=ra(),gm=ra();var Ki=(t,e,n,i="XYZ")=>new re().setFromEuler(new Oe(t,e,n,i)),zm={a:Ki(0,0,1.18).premultiply(Ki(-.22,0,0)),f:Ki(0,1.42,0),h:Ki(0,0,0)};var Im=new E;var Lm=new Ie;var Jn={ma:["1549 to 1603. Sultan of Morocco for twenty-five years.","He came to the throne on the day of Wadi al-Makhazin in 1578, where his brother the sultan died. People called him al-Dhahabi, the Golden. In 1591 his army crossed the Sahara and beat the Songhai at Tondibi. He built the Badi palace in Marrakesh.",'Probably him: "Sharif, King of Fez and Morocco", engraving by Andr\xE9 Thevet, 1584'],es:["1507 to 1582. The most feared Spanish general of his age.","He won at M\xFChlberg in 1547 for Charles V, and ruled the Netherlands with an iron hand from 1567. At seventy-two he was called back to take Portugal, and did it in a few weeks in 1580.","Painted by Antonis Mor, 1557"],pt:["About 1453 to 1515. Governor of Portuguese India.","He took Goa in 1510, Malacca in 1511 and Hormuz in 1515, which gave Portugal hold of the spice routes. He died on his ship within sight of Goa.","Portrait from Goa, 16th century"],fr:["1579 to 1646. Marshal of France from 1622.","A favourite at the court of Henri IV, he fought for Louis XIII at the siege of La Rochelle. Cardinal Richelieu locked him in the Bastille for twelve years, where he wrote his memoirs.","Portrait at the Ch\xE2teau de Beauregard, 17th century"],en:["About 1312 to 1360. William de Bohun, Constable of the English army.","He fought at sea at Sluys in 1340, won at Morlaix in 1342, and was one of the commanders beside Edward III at Cr\xE9cy in 1346.","No portrait of him survives. These are arms of his time"],sc:["Died 1604. Chief of the MacGregors of Glenstrae.","He beat the Colquhouns at Glen Fruin in February 1603. The Crown answered by banning the very name MacGregor, and he was hanged in Edinburgh the next year.","No portrait of him survives. These are arms of his people"],no:["9th century. Uncle of King Harald Fairhair.","Harald became king at about ten years old, and Guthorm led his army for him. What we know comes from the sagas, written some three hundred years later.","No portrait of him survives. These are arms of his time"],ru:["Died 1565. Prince Alexander Gorbaty-Shuisky.","The leading Russian general at the taking of Kazan in 1552. Ivan the Terrible had him executed in 1565.","Ivan the Terrible gives him his command. Miniature from the 1560s"],it:["Died AD 52. Roman governor of Britain.","He beat the British leader Caratacus in the hills of Wales and sent him to Rome in chains. Tacitus says he died in Britain, worn out by the war.","No portrait of him survives. These are arms of Rome"],gr:["About 524 to 459 BC. General and statesman of Athens.","He talked Athens into building a fleet, and with it beat the Persians at Salamis in 480 BC. The Athenians later drove him out, and he ended his life governing a city for the Persian king.","Roman bust after a Greek original, Ostia"],tr:["About 1495 to 1536. Grand Vizier to Suleiman.","Taken as a slave when young, he became the Sultan\u2019s closest friend. He commanded at Moh\xE1cs in 1526 and at the siege of Vienna in 1529. Suleiman had him put to death in 1536.","Engraving, 16th century"],eg:["About 1223 to 1277. Sultan of Egypt and Syria.","Sold as a slave when young, he rose through the Mamluk guard. He led the vanguard that beat the Mongols at Ain Jalut in 1260, took the throne that same year, and ruled for seventeen.","Thought to show him: from a Mamluk brass basin, about 1330"],ir:["5th century BC. Commander of the Immortals.","He led the ten thousand royal guards of King Xerxes. Herodotus tells how he took them over the mountain by night, behind the Spartans at Thermopylae in 480 BC.","No portrait of him survives. This is a Persian guard from Persepolis"],in:["1550 to 1614. Raja of Amber, general of Akbar.","He commanded the Mughal army at Haldighati in 1576, and later governed Kabul and Bengal. He was one of the highest-ranking men in the empire.","Mughal portrait, about 1590"],mn:["About 1175 to 1248. General of Genghis Khan and \xD6gedei.","He rode around the Caspian Sea with twenty thousand men between 1220 and 1223, and planned the invasion of Hungary in 1241. Few commanders in history covered more ground.","Chinese drawing, 16th century"],cn:["Died 1619. General of the Ming.","He fought the Japanese in Korea in the 1590s, and crushed the revolt at Bozhou in 1600. He was killed at Sarhu, fighting the Manchus. Stories say his great blade weighed more than any other man could swing.","No portrait of him that we could find. These are arms of his army"],de:["1473 to 1528. Called the father of the Landsknechts.","He won at Bicocca in 1522 and at Pavia in 1525, where the King of France was captured. In 1527 his unpaid men turned on him, and the shock ended his career.","Painted by Christoph Amberger"],ml:["16th century. Prince and commander of the Songhai.","Brother of Askia Ishaq II. After the defeat at Tondibi in 1591 the army chose him as ruler, and he was killed soon after while in Moroccan hands.","No portrait of him survives. These are arms from his part of the world"],jp:["1548 to 1610. General of Tokugawa Ieyasu.","They said he fought in more than fifty battles and was never wounded. He was known for his antler helmet and his spear, Tonbokiri. He fought at Sekigahara in 1600.","Portrait from the early 17th century"],mx:["Died in the early 1500s. Prince and general of Tenochtitlan.","Elder brother of Moctezuma II. He was passed over for the throne, and was killed in war against Huexotzinco.","No portrait of him survives. These are arms of his people"]};var H=(t,e,n,i,s,r,o,a={})=>({n:t,d:e,at:n,won:i,t:s,g:r,land:{town:!1,fort:!1,...o},...a}),R=(t,e,n,i,s=1,r=0)=>({k:"hill",x:t,z:e,r:n,h:i,l:s,a:r}),xe=(t,e,n,i,s,r=1,o=0)=>({k:"mesa",x:t,z:e,r:n,h:i,ramp:s,l:r,a:o}),Te=(t,e,n,i,s)=>({k:"ridge",p:t,w:e,h:n,gaps:i,flat:s}),or=(t,e,n,i,s)=>({k:"step",x:t,z:e,n,w:i,h:s}),la={"ma-pt":H("Wadi al-Makhazin","4 August 1578","near Ksar el-Kebir, Morocco","ma","A hot, open plain with rivers at the Portuguese back. When their line broke there was nowhere to go. Two kings and a pretender died that day.",{ma:"abd",pt:"sebastian"},{river:!0,riverAt:[[-130,-66],[-30,-80],[40,-72],[130,-84]],bridge:26,s:[R(-62,54,32,9),R(66,30,26,6),R(50,-46,22,4)],woods:[[-64,-50,12],[70,62,12]],look:{dry:.75,rough:.5,trees:.5,far:30}}),"ma-ml":H("Tondibi","13 March 1591","on the Niger, north of Gao","ma","Sandy ground beside the Niger. The Songhai drove a thousand cattle at the Moroccan guns, and the noise sent the herd back into their own men.",{ma:"judar",ml:"ishaq"},{sea:{n:[-1,0],at:66},s:[R(54,-30,26,6),R(60,44,24,5)],woods:[[66,6,10]],look:{sand:.85,dune:5,grass:.28,trees:.3,rough:.5,far:16}}),"ma-es":H("Zallaqa","23 October 1086","north of Badajoz, Spain","ma","The Almoravids from Morocco came to help the emirs of Spain. Yusuf let the Castilians wear themselves out on his front ranks, then went round and hit their camp.",{ma:"tashfin",es:"alfonso"},{river:!0,riverAt:[[-130,6],[-40,-6],[50,4],[130,-4]],s:[R(-44,46,30,10),R(48,-48,32,11),R(54,52,22,6),R(-60,-50,22,6)],woods:[[-66,20,13],[66,-18,13],[30,70,11]],look:{dry:.45,rough:.7,far:30}},{m:["ma","es"]}),"ma-tr":H("Wadi al-Laban","spring of 1558","in the hills north of Fes",null,"The Ottomans of Algiers marched on Fes, and the Sultan met them in the hills by this river. The sources do not agree on who won, but the Ottomans turned back.",{ma:"ghalib",tr:"hasan"},{river:!0,riverAt:[[-130,-8],[-50,8],[30,-6],[130,10]],s:[xe(-34,46,23,15,0,1.4),R(46,52,30,17),xe(36,-46,22,14,Math.PI,1.4),R(-52,-50,30,16),Te([[86,-100],[78,0],[90,100]],24,24)],look:{dry:.5,far:60}}),"ma-fr":H("Isly","14 August 1844","near Oujda, Morocco","fr","Dry open country by the river Isly. Morocco had sheltered the emir Abd el-Kader, and France crossed the border. The horsemen charged the French squares again and again, and could not break them.",{ma:"muh4",fr:"bugeaud"},{river:!0,riverAt:[[-130,-26],[-40,-16],[40,-30],[130,-18]],s:[R(-30,48,34,12,1.5),R(52,40,26,10),{k:"ravine",p:[[60,-130],[44,-40],[66,20],[60,130]],w:9,h:7,gaps:[[52,4,9],[58,70,10]]},R(-56,-56,26,8)],woods:[[-70,8,10]],look:{dry:.9,sand:.2,grass:.5,trees:.25,far:36}},{m:["ma","fr"]}),"ma-en":H("Jew\u2019s Hill, Tangier","4 May 1664","outside Tangier, Morocco","ma","England held Tangier. Its governor led 500 men across the river to clear the woods on this hill, and Ghailan was waiting with thousands. About thirty of the English came back.",{ma:"ghailan",en:"teviot"},{river:!0,riverAt:[[-130,-22],[-40,-12],[40,-24],[130,-14]],bridge:!1,s:[xe(0,42,27,17,0,1.7),R(-58,40,24,13),R(60,34,24,13),{k:"ravine",p:[[-34,10],[-38,44],[-30,90]],w:8,h:7,gaps:[[-36,58,8]]},R(-40,-52,26,8),R(50,-54,24,9)],woods:[[-22,22,13],[26,20,14],[0,58,13],[-60,24,13],[62,18,13]],look:{dry:.25,far:30}},{m:["en"]}),"es-fr":H("Rocroi","19 May 1643","in the Ardennes, France","fr","Flat ground closed in by woods and marsh, with one way through. The French horse went right round, and the last Spanish squares stood alone against the guns.",{es:"melo",fr:"conde"},{s:[R(-20,-48,36,7,1.6),R(28,44,32,5,1.5)],marsh:[[-62,18,20],[66,-26,18]],woods:[[-66,-36,18],[-70,56,17],[68,30,19],[72,66,16],[64,-62,16],[-38,2,9]],look:{rough:.45,far:18}}),"es-pt":H("Alcantara","25 August 1580","by the walls of Lisbon","es","The stream of Alcantara in its steep little valley, one bridge, and the Tagus on the side. Alba held them at the bridge and sent men across higher up.",{pt:"antonio"},{river:!0,riverAt:[[-130,4],[-40,-4],[40,3],[130,-2]],bridge:30,sea:{n:[1,0],at:72},s:[xe(-10,42,24,13,0,2.2),xe(6,-42,24,14,Math.PI,2.2),R(-70,30,24,15),R(-70,-34,24,15)],town:[46,-66],look:{dry:.6,far:30}}),"es-mx":H("Otumba","7 July 1520","east of Mexico City",null,"The high plain of Otumba. The Spaniards were worn out and far fewer, running from Tenochtitlan. Cortes later said he won it by riding down the man who carried the great standard. Historians doubt that.",{es:"cortes",mx:"mat"},{s:[R(-56,-40,30,15),R(60,-50,28,18),R(58,50,24,10),xe(-34,46,15,8,0)],look:{dry:.65,grass:.7,trees:.5,rough:.6,far:78}}),"es-en":H("Najera","3 April 1367","in La Rioja, Spain","en","An open plain with a river and one narrow bridge behind the Castilians. The Black Prince marched in the dark and came out from behind a hill where nobody was looking.",{es:"henry2",en:"prince"},{river:!0,riverAt:[[-130,78],[-20,84],[40,76],[130,84]],bridge:-12,s:[xe(-40,-48,25,15,Math.PI,1.5),R(58,-40,26,9),R(-66,34,22,8),Te([[88,-100],[84,100]],20,15)],town:[54,62],look:{dry:.3,rough:.5,far:44}},{m:["es"]}),"es-de":H("Muhlberg","24 April 1547","on the Elbe, Saxony","es","Thick fog on the Elbe. A few Spanish soldiers swam the river, and the army crossed before the Saxons understood what was happening.",{de:"saxony"},{river:!0,riverAt:[[-130,14],[-40,6],[40,16],[130,8]],bridge:!1,s:[R(50,-50,26,6),R(-50,50,26,5)],woods:[[-58,-56,18],[-24,-68,18],[14,-70,18],[52,-66,18],[76,-34,16],[-76,-22,15],[66,56,13]],look:{gloom:.85,rough:.4,far:14}}),"en-fr":H("Crecy","26 August 1346","in Picardy, France","en","The English stood on a slope by a windmill, with pits dug in front of them. The French came uphill through the mud, charge after charge, into the arrows.",{en:"edward3",fr:"philip6"},{s:[Te([[-110,50],[0,40],[110,52]],40,15,null,.34),R(40,-56,32,6)],woods:[[-70,30,17],[-74,62,16],[-58,78,15],[72,70,16],[-70,-50,13]],lone:[16,62],marsh:[[14,-8,13]],look:{rough:.5,gloom:.35,far:18}},{works:{w:[["pit",-16,12],["pit",12,14]]},m:["fr"]}),"en-sc":H("Bannockburn","24 June 1314","below Stirling, Scotland","sc","The English camped on the wet ground between the burns. Bruce came out of the wood on the slope and pushed them back into the bog, where their horse could not turn.",{en:"edward2",sc:"bruce"},{river:!0,riverAt:[[-130,62],[-40,74],[40,66],[130,78]],bridge:!1,s:[or(0,-44,[0,-1],30,15),R(-60,-20,22,7)],marsh:[[-52,30,21],[54,38,22],[6,50,11]],woods:[[-46,-62,18],[-8,-74,17],[34,-66,18],[70,-50,16],[-76,-40,15]],look:{rough:.4,far:46}},{works:{b:[["pit",-34,-6],["pit",34,-8]]},m:["sc","en"]}),"en-no":H("Stamford Bridge","25 September 1066","east of York, England","en","One narrow bridge over the Derwent. The story says a single Viking with an axe held it alone against the whole English army.",{en:"harold",no:"hardrada"},{river:!0,riverAt:[[-130,10],[-40,2],[40,12],[130,2]],bridge:2,s:[R(-36,-44,34,8,1.5),R(50,-50,26,6),R(44,48,30,5)],woods:[[-70,44,14],[72,30,14],[74,-24,13]],look:{rough:.5,far:18}},{m:["en","no"]}),"sc-no":H("Largs","2 October 1263","on the Firth of Clyde, Scotland",null,"A storm drove Norwegian ships ashore. The crews fought on the beach and round a mound above it while the Scots came down from the hills. Both sides said they had won.",{sc:"stewart",no:"haakon"},{sea:{n:[0,-1],at:74},s:[Te([[-110,92],[0,84],[110,94]],42,26,null,.2),xe(-8,-34,15,9,0,1.3),R(58,34,26,13),R(-62,30,24,11)],look:{rough:.6,gloom:.6,trees:.35,far:44}},{m:["sc","no"]}),"it-gr":H("Cynoscephalae","197 BC","in the hills of Thessaly","it","Hills in thick fog. Both armies stumbled on each other at the top. The phalanx was deadly downhill and came apart on the broken ground.",{it:"flamininus",gr:"philip5"},{s:[Te([[-100,10],[-36,-4],[30,8],[100,-6]],30,17,[[-8,2,9]],.16),R(-46,48,26,11),R(44,46,24,9),R(-40,-52,26,12),R(48,-50,26,11)],look:{gloom:.95,dry:.45,trees:.5,far:52}},{m:["it","gr"]}),"it-ir":H("Carrhae","53 BC","in the desert of Upper Mesopotamia","ir","Flat desert with nothing to hide behind. The Parthians rode round the legions all day and never ran short of arrows, because camels kept bringing more.",{it:"crassus",ir:"surena"},{s:[R(-60,-52,30,5),R(62,48,30,5)],woods:[],look:{sand:1,dune:4,grass:.06,trees:0,rough:.35,far:12}},{m:["ir"]}),"it-de":H("The Teutoburg Forest","September, AD 9","in Lower Saxony, Germany","de","Three legions strung out on a path between a wooded hill and a bog, in the rain. Arminius had served with Rome, and knew exactly how they marched.",{it:"varus",de:"arminius"},{s:[Te([[46,-110],[40,-20],[52,40],[46,110]],30,19),R(-20,-50,24,8)],marsh:[[-54,24,22],[-58,-26,21],[-34,62,13]],woods:[[22,-30,16],[44,6,17],[34,44,16],[62,-40,18],[66,40,18],[-4,-62,17],[34,-70,17],[-34,-66,15],[70,2,16],[10,76,14],[-76,52,14],[-12,26,10],[-10,-18,9]],look:{gloom:.9,rough:.6,trees:1.6,far:20}},{works:{b:[["wall",8,-12,29,-14]]},m:["de"]}),"it-eg":H("The Nile","early 47 BC","in the Nile delta, Egypt","it","Young Ptolemy camped on high ground with the Nile on one side and a marsh on the other. Caesar\u2019s men found a way round, and the king drowned trying to get away.",{it:"caesar",eg:"ptolemy"},{river:!0,riverAt:[[-130,10],[-40,2],[40,8],[130,4]],bridge:!1,sea:{n:[1,0],at:68},s:[xe(4,-46,26,14,Math.PI,1.5)],marsh:[[-56,-42,21],[-50,44,14]],look:{dry:.4,sand:.45,grass:.8,trees:.6,rough:.4,far:8}},{m:["eg"]}),"it-sc":H("Mons Graupius","AD 83 or 84","somewhere in the north of Scotland","it","The Caledonians stood in tiers up the side of a hill, chariots on the flat below. Nobody knows today which hill it was.",{it:"agricola",sc:"calgacus"},{s:[or(0,-40,[0,-1],34,24),R(-40,-28,24,8),R(44,-30,24,8),R(-60,50,26,8)],woods:[[-74,20,13],[76,24,13]],look:{dry:.4,rough:.6,trees:.6,gloom:.45,far:66}},{m:["sc"]}),"it-en":H("Boudica\u2019s last battle","AD 60 or 61","somewhere in the Midlands, Britain","it","The Romans chose a narrow place with a wood behind them, so that numbers would not count. The Britons parked their wagons at the back and were trapped against them.",{it:"paulinus",en:"boudica"},{s:[Te([[-52,8],[-44,50],[-50,112]],24,19),Te([[52,8],[44,50],[50,112]],24,19),R(0,-66,40,6,1.6)],woods:[[-22,78,16],[4,84,17],[30,78,16],[-70,-40,13],[72,-44,13]],look:{rough:.45,far:20}},{m:["en"]}),"it-fr":H("Alesia","September, 52 BC","in Burgundy, France","it","Vercingetorix held the flat top of a hill. Caesar shut him in with miles of ditches, walls, stakes and hidden pits, and built a second ring facing outwards.",{it:"caesar",fr:"vercingetorix"},{s:[xe(0,-58,34,20,Math.PI,1.9),R(-66,40,28,14),R(66,46,28,15)],river:!0,riverAt:[[-130,-6],[-40,-14],[40,-8],[130,-16]],bridge:!1,woods:[[-72,70,14],[74,72,14]],look:{rough:.5,far:40}},{works:{w:[["wall",-34,18,-13,17],["wall",13,17,34,18],["stakes",-10,13,10,13],["pit",-22,7],["pit",22,7]]},m:["fr"]}),"gr-ir":H("Marathon","490 BC","on the coast of Attica, Greece","gr","A plain between the mountains and the sea, with a great marsh at one end. The Athenians ran at the Persians, and the wings closed on the middle.",{gr:"miltiades",ir:"datis"},{sea:{n:[0,-1],at:78},marsh:[[56,-42,23]],s:[Te([[-110,92],[-20,86],[110,96]],38,28,[[8,88,12]],.2),R(-64,44,28,17),R(-74,-20,20,14)],woods:[[30,52,11],[-30,50,11]],look:{dry:.55,rough:.4,far:50}}),"gr-tr":H("Manzikert","26 August 1071","north of Lake Van, Anatolia","tr","Wide steppe with mountains all round. The Seljuk horsemen gave way all day, and when the Byzantine army turned for its camp at dusk they closed the circle.",{gr:"romanos",tr:"alparslan"},{s:[R(-60,-44,30,14),R(60,-52,32,17),R(64,44,26,11),R(-56,52,24,8)],look:{dry:.85,grass:.7,trees:.08,rough:.6,far:84}},{m:["gr","tr"]}),"gr-in":H("The Hydaspes","May 326 BC","on the Jhelum, now in Pakistan","gr","The rains had swollen the river and the ground was mud. Alexander got across in a storm at night, upstream, and fought with the water behind him.",{gr:"alexander",in:"porus"},{river:!0,riverAt:[[-130,78],[-40,70],[40,80],[130,72]],bridge:!1,s:[R(-58,-40,28,7),R(60,-30,24,5),R(-50,40,20,4)],marsh:[[46,30,14],[-22,-6,10]],woods:[[-70,20,15],[72,50,14],[70,-60,15],[-66,-70,14]],look:{gloom:.75,rough:.4,trees:1.2,far:14}},{m:["gr","in"]}),"ir-tr":H("Chaldiran","23 August 1514","in the far north-west of Iran","tr","A plain under bare mountains. The Ottomans chained their wagons together in front of the cannon. The Safavids had almost no guns, and rode straight at them.",{ir:"ismail",tr:"selim"},{s:[R(-64,40,30,16),R(62,46,30,15),R(-60,-52,28,13),R(66,-44,28,14),R(0,-62,34,7,1.6)],look:{dry:.85,grass:.6,trees:.05,rough:.5,far:86}},{works:{b:[["wall",-24,-30,-4,-30],["wall",3,-30,23,-30]]},m:["ir"]}),"ir-eg":H("Pelusium","525 BC","at the eastern mouth of the Nile","ir","Desert on one side, the sea and the marshes of the delta on the other. A late story says the Persians drove cats in front of them, because no Egyptian would hurt one.",{ir:"cambyses",eg:"psamtik"},{sea:{n:[-1,0],at:68},marsh:[[-34,-56,17],[30,-68,15]],s:[R(56,30,28,7),R(60,-40,26,6)],woods:[[6,-76,10]],look:{sand:.9,dune:6,grass:.25,trees:.3,rough:.4,far:10}},{m:["eg"]}),"ir-in":H("Karnal","24 February 1739","north of Delhi, India","ir","A broad plain beside a canal. The Mughals sat in a camp behind a mud wall and trenches. Nader Shah drew them out of it a few at a time.",{ir:"nader",in:"muhshah"},{river:!0,riverAt:[[-130,-80],[0,-82],[130,-80]],bridge:20,s:[R(-62,40,28,5),R(60,52,26,5)],town:[60,-48],woods:[[-60,-10,14],[-72,-56,14],[66,6,12]],look:{dry:.5,rough:.35,far:8}},{works:{b:[["wall",-34,-26,-13,-26],["wall",8,-26,29,-26]]},m:["ir"]}),"ir-mn":H("Parwan","September 1221","north of Kabul, Afghanistan","ir","A narrow rocky valley, bad for horses. Jalal al-Din made his riders get down and shoot on foot. It was one of the few times the Mongols lost.",{ir:"jalal",mn:"qutuqu"},{s:[Te([[58,-110],[46,-30],[54,30],[60,110]],28,30,[[50,2,10]]),Te([[-60,-110],[-50,-24],[-46,34],[-62,110]],28,32,[[-48,6,10]]),xe(8,8,10,7,.6),xe(-16,-24,8,6,2)],look:{dry:.8,grass:.5,trees:.2,far:96}},{m:["ir"]}),"tr-eg":H("Marj Dabiq","24 August 1516","north of Aleppo, Syria","tr","A flat meadow in the August heat, with a fog of dust between the armies. One wing of the Mamluks left in the middle of it, and people called it treason.",{tr:"selim",eg:"ghuri"},{s:[R(-60,-46,28,7),R(62,44,28,7),R(60,-52,24,5)],woods:[[-70,30,11]],look:{dry:1,sand:.25,grass:.6,trees:.2,rough:.4,far:18}},{m:["eg"]}),"tr-de":H("Saint Gotthard","1 August 1664","on the Raab, Hungary","de","The Ottomans crossed the Raab at a bend, and part of the army was still on the other bank when the Emperor\u2019s men pushed the rest back into the water.",{tr:"fazil",de:"montecuccoli"},{river:!0,riverAt:[[-130,30],[-60,22],[-10,-4],[40,18],[130,28]],bridge:-6,s:[R(-44,-54,30,8),R(50,-52,30,9),R(56,62,24,7)],woods:[[-66,-18,16],[66,-14,16],[-30,-72,15],[72,60,14],[-72,62,14]],look:{rough:.5,gloom:.25,far:24}},{m:["tr","de"]}),"tr-ru":H("Molodi","29 July to 2 August 1572","south of Moscow","ru","The Crimean khan, with Janissaries beside him, was a day from Moscow. The Russians put a wall of wagons on a hill behind a little river and would not move.",{tr:"devlet",ru:"vorotynsky"},{river:!0,riverAt:[[-130,-6],[-40,0],[40,-8],[130,0]],bridge:!1,s:[xe(0,-44,25,11,Math.PI,1.7),R(-60,46,26,5)],woods:[[-64,-50,18],[66,-46,18],[-72,14,16],[72,24,16],[-50,74,15],[44,-76,15]],look:{rough:.5,trees:1.4,far:12}},{works:{b:[["wall",-24,-27,-4,-26],["wall",4,-26,24,-27]]}}),"tr-fr":H("Nicopolis","25 September 1396","on the Danube, Bulgaria","tr","A slope with a ravine at the bottom and rows of sharp stakes near the top. The French knights would not wait for the others. They got through the stakes, mostly on foot, and found the Sultan behind the hill.",{tr:"bayezid",fr:"nevers"},{s:[or(0,30,[0,1],32,19),{k:"ravine",p:[[-130,-14],[-40,-6],[40,-14],[130,-6]],w:11,h:7,gaps:[[-16,-8,9],[34,-13,9]]}],sea:{n:[0,-1],at:88},woods:[[-66,50,17],[68,54,17],[-74,14,13]],look:{dry:.3,rough:.5,far:30}},{works:{w:[["stakes",-32,17,-12,15],["stakes",-9,15,11,15],["stakes",14,15,34,17]]},m:["tr","fr"]}),"tr-mn":H("Kose Dag","26 June 1243","in the mountains of eastern Anatolia","mn","The Seljuk sultan had a strong place in the mountains and left it. His vanguard went down through a steep ravine, and the Mongols caught it on the far side.",{tr:"kaykhusraw",mn:"baiju"},{s:[{k:"ravine",p:[[-130,6],[-40,-4],[30,4],[130,-4]],w:14,h:13,gaps:[[0,0,9],[54,2,9]]},R(-54,54,34,26),R(58,56,32,24),R(-62,-50,30,20),R(64,-54,30,22),xe(0,48,18,8,0,1.4)],look:{dry:.5,trees:.4,far:100}},{m:["tr"]}),"eg-mn":H("Ain Jalut","3 September 1260","in the Jezreel Valley, Galilee","eg","A valley under the slopes of Gilboa. Baybars rode out with a few men, ran, and brought the Mongols into the hills where the rest of the Mamluks were waiting.",{eg:"qutuz",mn:"kitbuqa"},{s:[Te([[-110,60],[-50,62],[-28,92]],34,24),Te([[110,56],[52,60],[30,92]],34,24),Te([[84,-100],[78,0]],26,22),R(-60,-50,30,11)],woods:[[-36,40,13],[38,38,13],[-70,0,10]],look:{dry:.8,trees:.4,rough:.5,far:44}}),"eg-fr":H("Mansurah","February 1250","in the Nile delta, Egypt","eg","A canal between the two camps. A local man sold the French the secret of a ford. The king\u2019s brother crossed first, did not wait, and was killed in the streets of the town.",{fr:"louis9"},{river:!0,riverAt:[[-130,-6],[-40,-2],[40,-8],[130,-2]],bridge:!1,town:[44,44],s:[R(-56,-44,24,4)],marsh:[[-58,40,16],[60,-48,15]],woods:[[-36,66,12],[-70,-20,12],[30,-66,12]],look:{dry:.25,sand:.3,rough:.3,far:6}},{m:["fr"]}),"ru-de":H("The Battle on the Ice","5 April 1242","on Lake Peipus","ru","The crusaders charged in a wedge, and Alexander let them through and closed in from the sides. The chronicles put it on the frozen lake. Later writers doubt how much of it was on the ice.",{ru:"nevsky",de:"hermann"},{ice:{z:-8,w:46},s:[R(-56,64,26,7),R(58,68,26,8),R(0,-84,40,5,1.6)],woods:[[-50,76,15],[30,80,15],[70,62,15],[-66,-74,14],[56,-78,14]],look:{snow:1,grass:.35,gloom:.7,rough:.25,trees:.8,far:8}},{m:["ru","de"]}),"ru-mn":H("The Kalka","31 May 1223","on the steppe north of the Sea of Azov","mn","The Mongols had been running for nine days. At this river they turned round. The princes of Rus had chased them in a long line, and crossed without waiting for each other.",{ru:"mstislav"},{river:!0,riverAt:[[-130,12],[-40,4],[40,14],[130,4]],bridge:!1,s:[xe(-40,46,19,13,.4,1.3),R(54,-44,32,8),R(-50,-50,30,7)],look:{dry:.6,trees:.08,rough:.7,far:12}},{m:["ru"]}),"mn-cn":H("Tumu","1 September 1449","north-west of Beijing","mn","The Ming army camped by a post station with no water, and the Mongols held the river. When the thirsty men broke ranks to drink, the riders came in. The Emperor was taken alive.",{mn:"esen",cn:"yingzong"},{s:[R(-58,-40,32,20),R(60,-46,32,22),R(0,-62,30,9,1.5),R(-54,52,28,14),R(60,54,26,12)],town:[34,-46],look:{dry:.9,grass:.7,trees:.25,far:76}},{m:["cn"]}),"mn-jp":H("Hakata Bay","November 1274","on the coast of Kyushu, Japan",null,"Kublai Khan\u2019s fleet landed here. The samurai rode up to fight one at a time and were met with drums, clouds of arrows and bombs that exploded. By morning the ships were gone.",{mn:"hongdagu",jp:"kagesuke"},{sea:{n:[0,1],at:80},s:[xe(-28,-44,21,14,Math.PI,1.4),R(44,-52,30,16),R(-66,-10,22,11),R(66,6,20,10)],woods:[[-20,46,11],[26,44,11],[60,-30,14],[-60,-50,14],[8,-72,13]],look:{gloom:.55,rough:.5,far:44}},{m:["jp","mn"]}),"cn-jp":H("Byeokjegwan","27 January 1593","north of Seoul, Korea","jp","A narrow muddy valley in winter. The Ming horsemen ran ahead of their guns, and the Japanese came down on them from the hills with muskets.",{cn:"lirusong",jp:"takakage"},{s:[Te([[-58,-110],[-46,-20],[-54,110]],26,18,[[-50,8,10]]),Te([[58,-110],[48,10],[56,110]],26,19,[[50,-14,10]]),xe(-6,-44,17,11,Math.PI,1.5)],marsh:[[2,12,15],[-16,-12,9]],look:{snow:.55,gloom:.6,grass:.6,trees:.8,far:52}}),"in-mn":H("Kili","late 1299","outside Delhi, India",null,"The Yamuna on one side and thorn bush on the other. One Delhi general chased the Mongols too far and was cut off. Two days later the Mongols left.",{in:"alauddin",mn:"qutlugh"},{sea:{n:[1,0],at:70},s:[R(-40,50,28,6),R(20,-56,30,5)],woods:[[-68,-50,15],[-72,-16,15],[-66,20,15],[-74,54,14]],look:{dry:.85,sand:.15,trees:.9,rough:.4,far:8}},{m:["in"]}),"in-pt":H("The ford of Cochin","March to July 1504","in Kerala, India","pt","A tidal ford with about a hundred and fifty Portuguese and their friends on one bank and an army of tens of thousands on the other. Pacheco filled the water with sharp stakes.",{in:"zamorin",pt:"pacheco"},{river:!0,riverAt:[[-130,4],[-40,-3],[40,5],[130,-3]],bridge:!1,s:[R(-50,-50,26,4)],marsh:[[-46,30,14],[52,-30,14]],woods:[[-60,54,17],[-24,66,16],[20,62,17],[60,52,17],[-66,-46,15],[30,-70,15],[70,-64,15]],look:{rough:.25,trees:1.5,far:6}},{works:{b:[["stakes",-24,-12,-4,-12],["stakes",4,-12,24,-12]]},m:["in"]}),"fr-de":H("Bouvines","27 July 1214","near Lille, France","fr","A Sunday, on a flat plain. The French had half crossed their bridge when the Emperor attacked, and turned round to fight with the river behind them.",{fr:"philip2",de:"otto4"},{river:!0,riverAt:[[-130,84],[-20,78],[40,86],[130,80]],bridge:4,marsh:[[-54,62,16],[58,60,15]],s:[R(0,20,44,5,1.6),R(50,-52,26,4)],woods:[[-70,-44,14],[72,-20,13],[-74,14,12]],look:{dry:.35,rough:.35,far:8}},{m:["fr","de"]}),"fr-no":H("Chartres","20 July 911","on the Eure, France","fr","Rollo and his Vikings had the town shut in when the Franks came to break the siege. Soon after, the king gave Rollo the land that became Normandy.",{fr:"robert1",no:"rollo"},{river:!0,riverAt:[[-130,-30],[-40,-20],[40,-32],[130,-22]],fort:[-46,46],town:[50,54],s:[xe(-46,46,26,9,0,1.2),R(50,-58,28,8)],woods:[[-70,-50,15],[72,10,13],[-20,-72,13]],look:{rough:.5,far:14}},{m:["fr","no"]})},lr={abd:["Abd al-Malik","Sultan of Morocco","Died 1578. Sultan for two years.","He had fought beside the Ottomans and knew their way of war. He was dying when the battle began, gave his orders from a litter, and did not live to see it won. His brother Ahmad was sultan that evening."],sebastian:["Sebastian","King of Portugal","1554 to 1578. King from the age of three.","He had dreamed of a crusade in Morocco since he was a boy. He disappeared in this battle at twenty-four, and for centuries people in Portugal said he would come back."],judar:["Judar Pasha","Commander of the Moroccan army","Died about 1605. Born in southern Spain.","Taken as a boy and raised in the Sultan\u2019s service. He led a few thousand men across the Sahara, four months on the road, and broke the Songhai empire in a day."],ishaq:["Askia Ishaq II","Ruler of the Songhai","Ruled 1588 to 1591.","He came out of a civil war onto the throne. After Tondibi he offered gold and slaves for peace, and his own army put him aside."],tashfin:["Yusuf ibn Tashfin","Emir of the Almoravids","Died 1106. He built up Marrakesh.","He ruled from the Sahara to Algiers, and was an old man when he crossed to Spain. Within a few years most of Muslim Spain was his as well."],alfonso:["Alfonso VI","King of Leon and Castile","About 1040 to 1109.","He took Toledo in 1085, and that is why the emirs called Yusuf. He was wounded in this battle and got away with a few hundred riders. El Cid had been his man."],ghalib:["Abdallah al-Ghalib","Sultan of Morocco","1517 to 1574. Sultan from 1557.","The Ottomans had had his father killed the year before. He kept Morocco out of their hands, and he rebuilt the Ben Youssef madrasa in Marrakesh."],hasan:["Hasan Pasha","Governor of Algiers","About 1517 to 1572.","Son of Hayreddin Barbarossa. He governed Algiers for the Ottomans three times, and later fought at the siege of Malta and at Lepanto."],muh4:["Muhammad ibn Abd al-Rahman","The Sultan\u2019s son","1803 to 1873. Later Sultan Muhammad IV.","He commanded for his father. After this defeat he set about building a modern army for Morocco."],bugeaud:["Thomas Bugeaud","Marshal of France","1784 to 1849. Governor of Algeria.","A veteran of Napoleon\u2019s war in Spain. His way of war in Algeria, burning crops and villages, was harsh even to people of his own time. The King made him Duke of Isly."],ghailan:["Khadir Ghailan","Lord of the north-west","Died 1673.","He held the country around Tangier, Asilah and Ksar el-Kebir when Morocco had no single ruler, and he pressed the English in Tangier for years."],teviot:["The Earl of Teviot","Governor of Tangier","Andrew Rutherford. Died 1664.","A Scot who had served the King of France for many years. He built a ring of forts round Tangier. He was killed on this hill."],melo:["Francisco de Melo","Governor of the Spanish Netherlands","1597 to 1651. A Portuguese in Spanish service.","He had beaten the French at Honnecourt the year before. At Rocroi he waited for more men to come, and they came too late."],conde:["The Duke of Enghien","Later the Great Conde","1621 to 1686. He was twenty-one.","This was his first great battle. The King of France had died five days before, and Louis XIV was four years old. He fought for another thirty years."],antonio:["Antonio, Prior of Crato","Claimed the crown of Portugal","1531 to 1595.","Grandson of a king, and proclaimed king himself that summer. He had been taken prisoner at Wadi al-Makhazin two years before. He spent the rest of his life asking France and England for help."],cortes:["Hernan Cortes","Captain of the Spaniards","About 1485 to 1547.","A week before he had lost most of his men getting out of Tenochtitlan. He went back the next year with thousands of Tlaxcalan allies and destroyed the city."],mat:["The Cihuacoatl","Commander of the Aztec army","Killed at Otumba, 1520.","The second man of the empire after the ruler. Spanish accounts say the army stopped fighting when he fell and his standard was lost. Later historians doubt it."],henry2:["Henry of Trastamara","King of Castile","1334 to 1379.","He had taken the throne from his half-brother Pedro, who came back with the English. Henry lost here and fled. Two years later he killed Pedro with his own hand."],prince:["The Black Prince","Edward of Woodstock","1330 to 1376. Son of Edward III.","He fought at Crecy at sixteen and took the King of France prisoner at Poitiers. He came back from Spain ill and never got well."],saxony:["John Frederick of Saxony","Elector, leader of the Protestants","1503 to 1554.","A very large man, called the Magnanimous. He was taken on the field with a cut across the face, and lost his title and half his land."],edward3:["Edward III","King of England","1312 to 1377. King for fifty years.","He watched from the windmill. When they asked him to help his son, he is said to have answered: let the boy win his spurs."],philip6:["Philip VI","King of France","1293 to 1350.","First king of the house of Valois. He could not hold his knights back that evening. Two horses were killed under him and an arrow hit him in the jaw."],edward2:["Edward II","King of England","1284 to 1327.","He inherited his father\u2019s war with Scotland. He had to be led off this field by the reins. His wife and her lover took his throne thirteen years later."],bruce:["Robert the Bruce","King of Scots","1274 to 1329.","The day before the battle an English knight charged him alone. He stood in his stirrups and split the man\u2019s head, then complained that he had broken a good axe."],harold:["Harold Godwinson","King of England","About 1022 to 1066.","He marched his men from London to York in four days. Three weeks after this victory he was dead at Hastings, at the other end of the country."],hardrada:["Harald Hardrada","King of Norway","About 1015 to 1066.","As a young man he served in the guard of the emperor in Constantinople and came home rich. An arrow in the throat killed him here. Many call him the last great Viking."],stewart:["Alexander Stewart","High Steward of Scotland","About 1214 to 1283.","Alexander of Dundonald. Later stories put him in command at Largs. The Stewart kings of Scotland came from his family."],haakon:["Haakon IV","King of Norway","1204 to 1263.","He ruled Norway for forty-six years and brought a great fleet to keep the Hebrides. He fell ill on the way home and died in Orkney that winter."],flamininus:["Titus Quinctius Flamininus","Consul of Rome","About 229 to 174 BC.","He was about thirty and spoke fluent Greek. The year after this battle he told the crowd at the Isthmian Games that the Greeks were free."],philip5:["Philip V","King of Macedon","238 to 179 BC.","He had sided with Hannibal against Rome. After this battle he kept his kingdom but lost Greece."],crassus:["Marcus Crassus","The richest man in Rome","About 115 to 53 BC.","He had put down Spartacus, and wanted a victory like those of Caesar and Pompey. His son was killed in this battle, and he was killed soon after while trying to make terms."],surena:["Surena","General of the Parthians","About 84 to 52 BC.","Not yet thirty. He is said to have travelled with a thousand camels for his baggage. His king was so afraid of his fame that he had him put to death."],varus:["Publius Quinctilius Varus","Roman governor of Germany","About 46 BC to AD 9.","He trusted Arminius and would not hear the warnings. When all was lost he fell on his sword. Augustus is said to have cried: Varus, give me back my legions."],arminius:["Arminius","Chief of the Cherusci","About 18 BC to AD 21.","He grew up among Romans, served in their army and was a Roman knight. He was murdered by his own relatives at about thirty-seven."],caesar:["Julius Caesar","General of Rome","100 to 44 BC.","He conquered Gaul in eight years and then the whole Roman world. He wrote his own accounts of his wars, and they are still read in schools."],ptolemy:["Ptolemy XIII","King of Egypt","About 62 to 47 BC.","Brother and rival of Cleopatra, and still in his teens. His boat turned over in the Nile as he fled from this battle."],agricola:["Gnaeus Julius Agricola","Roman governor of Britain","AD 40 to 93.","What we know of him comes from a book by his son-in-law, the historian Tacitus. The Emperor called him home soon after this victory."],calgacus:["Calgacus","Chief of the Caledonians","1st century.","We know him only from Tacitus, who gives him a famous speech before the battle: they make a desert and call it peace."],paulinus:["Gaius Suetonius Paulinus","Roman governor of Britain","1st century.","He had been the first Roman to cross the Atlas mountains in Morocco. He let London burn rather than fight on bad ground."],boudica:["Boudica","Queen of the Iceni","Died AD 60 or 61.","The Romans took her kingdom, flogged her and assaulted her daughters. She burned Colchester, London and St Albans before this battle."],vercingetorix:["Vercingetorix","Chief of the Gauls","About 80 to 46 BC.","He got the tribes of Gaul to fight together for once. When food ran out he rode down and laid his arms in front of Caesar. He was put to death in Rome six years later."],miltiades:["Miltiades","General of Athens","About 550 to 489 BC.","He had once served the Persian king and knew how his army fought. A year after his great day the Athenians put him on trial, and he died in prison of a wound."],datis:["Datis","Commander of the Persians","Late 6th and early 5th century BC.","A Mede, and an admiral of King Darius. He brought the army across the islands by ship, burned Eretria and landed at Marathon."],romanos:["Romanos IV Diogenes","Emperor of Byzantium","Emperor 1068 to 1071.","He was taken prisoner, and the Sultan treated him with honour and let him go. His own people blinded him, and he died of it."],alparslan:["Alp Arslan","Sultan of the Seljuks","1029 to 1072.","His name means heroic lion. He had wanted to fight in Egypt, and turned back when he heard the Emperor was coming. A prisoner stabbed him the next year."],alexander:["Alexander the Great","King of Macedon","356 to 323 BC.","He had beaten Persia and marched to India by the age of thirty. His horse Bucephalus died after this battle. Soon his men would go no further."],porus:["Porus","King in the Punjab","Died about 317 BC.","A very tall man who fought from his elephant to the end. Asked how he wished to be treated, he said: like a king. Alexander gave him back his land."],ismail:["Shah Ismail","First of the Safavids","1487 to 1524.","He became shah at fourteen and made Iran a Shia country. He also wrote poetry. He had never lost a battle before this one, and never led an army again."],selim:["Selim the Grim","Ottoman Sultan","1470 to 1520. Sultan for eight years.","In those eight years he took Syria, Egypt and the holy cities, and made the empire more than half as big again. He was the father of Suleiman."],cambyses:["Cambyses II","King of Persia","King 530 to 522 BC.","Son of Cyrus the Great. He added Egypt to the empire. Herodotus says he went mad there, but the stones of Egypt show him honouring its customs."],psamtik:["Psamtik III","Pharaoh of Egypt","King for six months, 526 to 525 BC.","His father died just before the Persians came. He was the last of his house."],nader:["Nader Shah","Shah of Iran","1688 to 1747.","The son of a poor herdsman, and one of the great generals of his century. He took the Peacock Throne home from Delhi. He grew cruel, and his own officers killed him."],muhshah:["Muhammad Shah","Mughal Emperor","1702 to 1748.","A lover of music and painting. He surrendered after this battle and rode into Delhi beside Nader. The massacre that followed broke the empire."],jalal:["Jalal al-Din","The last Khwarazmshah","Died 1231.","He had lost his father\u2019s empire and fought on. Weeks after Parwan, with Genghis Khan himself behind him, he jumped his horse off a cliff into the Indus and swam across."],qutuqu:["Shigi Qutuqu","General of Genghis Khan","About 1180 to 1260.","A foundling brought up in Genghis Khan\u2019s own household. He was the Mongols\u2019 chief judge. Genghis took him over the ground after this defeat and showed him his mistakes."],ghuri:["Qansuh al-Ghuri","Mamluk Sultan of Egypt","About 1441 to 1516.","He built a great deal in Cairo and was past seventy when he rode out. He died on this field, and his body was never found."],fazil:["Koprulu Fazil Ahmed","Grand Vizier","1635 to 1676.","Son of a grand vizier, and in charge of the empire at twenty-six. He lost this battle and still got good terms. He took Crete five years later."],montecuccoli:["Raimondo Montecuccoli","General of the Emperor","1609 to 1680. Born near Modena.","He wrote books on war that were read for a hundred years. He said war needs three things: money, money and money."],devlet:["Devlet Giray","Khan of Crimea","1512 to 1577.","He had burned Moscow the year before and came back to take it all. He had given out the Russian towns to his nobles in advance."],vorotynsky:["Mikhail Vorotynsky","Russian commander","About 1510 to 1573.","He saved Moscow at Molodi. The next year Ivan the Terrible had him tortured, and he died of it."],bayezid:["Bayezid the Thunderbolt","Ottoman Sultan","About 1360 to 1403.","He got his name from the speed of his marches. Six years after this victory Timur took him prisoner at Ankara."],nevers:["John of Nevers","Later John the Fearless","1371 to 1419.","He was twenty-five and had been given the command because of his father, the Duke of Burgundy. He was taken prisoner and sold back for a fortune."],kaykhusraw:["Kaykhusraw II","Seljuk Sultan of Rum","Sultan 1237 to 1246.","He was young and listened to the young men around him. After this battle the Seljuks paid tribute to the Mongols."],baiju:["Baiju Noyan","Mongol commander","Died about 1258.","He commanded for the Great Khan in Iran and the Caucasus. He later took part in the capture of Baghdad."],qutuz:["Qutuz","Mamluk Sultan of Egypt","Sultan 1259 to 1260.","He killed the envoys who told him to surrender. In the worst moment of the battle he threw his helmet off so his men could see him. He was murdered on the way home, and Baybars took the throne."],kitbuqa:["Kitbuqa","Mongol commander in Syria","Died 1260.","A Christian of the Naiman people. Hulagu had gone home with most of the army and left him with what remained. He was captured and killed after the battle."],louis9:["Louis IX","King of France","1214 to 1270. Saint Louis.","He was taken prisoner two months after this battle and paid a king\u2019s ransom. He died on another crusade, in Tunis."],nevsky:["Alexander Nevsky","Prince of Novgorod","1221 to 1263.","He was twenty when he fought here. He had beaten the Swedes on the Neva two years before, which gave him his name."],hermann:["Hermann of Dorpat","Prince-bishop of Dorpat","1163 to 1248.","A bishop who ruled the land west of the lake and brought the knights of the Livonian Order with him."],mstislav:["Mstislav the Bold","Prince of Halych","Died 1228.","The best soldier among the princes of Rus. He crossed the river without telling the others. He got back over the Dnieper and cut the boats loose behind him."],esen:["Esen Taishi","Leader of the Oirats","Died 1455.","He brought the Mongols together again for a few years. He offered the Emperor for ransom, but Beijing had already chosen a new one."],yingzong:["The Zhengtong Emperor","Emperor of China","1427 to 1464.","He was twenty-one and listened to the eunuch Wang Zhen, who led the army into this. The Mongols let him go after a year, and he later won back his throne."],hongdagu:["Hong Dagu","A commander of the fleet","1244 to 1291.","A Korean in Mongol service. He had built the great ships that carried the army, and he was one of three who led it."],kagesuke:["Shoni Kagesuke","Commander of the defence","1246 to 1285.","He was twenty-eight. Japanese accounts say he shot one of the enemy commanders off his horse. He fought the Mongols again in 1281."],lirusong:["Li Rusong","General of the Ming","1549 to 1598.","He had just taken Pyongyang back. He rode into the valley with his horse guards and nearly lost his life there."],takakage:["Kobayakawa Takakage","Daimyo from western Japan","1533 to 1597.","The third son of the great Mori Motonari, and one of the wisest heads in Hideyoshi\u2019s army. He was nearly sixty."],alauddin:["Alauddin Khalji","Sultan of Delhi","About 1266 to 1316.","He had killed his uncle to take the throne. He stopped the Mongols again and again, and conquered most of southern India."],qutlugh:["Qutlugh Khwaja","Mongol prince","Died soon after 1299.","A son of Duwa, the khan of Central Asia. He marched straight for Delhi and did not stop to plunder. He died on the way home."],zamorin:["The Zamorin","Ruler of Calicut","Ruled around 1500.","The title of the kings of Calicut, the richest port on the coast. His name is not certain. He wanted to punish Cochin for taking in the Portuguese."],pacheco:["Duarte Pacheco Pereira","Captain at Cochin","About 1460 to 1533.","A sailor, soldier and mapmaker. The poet Camoes called him the Portuguese Achilles. He came home a hero and died poor."],philip2:["Philip Augustus","King of France","1165 to 1223.","He made France a great kingdom. In this battle he was pulled off his horse, and his armour saved him."],otto4:["Otto IV","Holy Roman Emperor","1175 to 1218.","Nephew of Richard the Lionheart. He fled from this field and lost his crown."],robert1:["Robert, Marquis of Neustria","Later King of France","About 866 to 923.","The grandfather of Hugh Capet, whose family ruled France for eight hundred years."],rollo:["Rollo","Leader of the Vikings","Died about 930.","The sagas say he was so big that no horse could carry him. William the Conqueror was his descendant."]},Ju={"ma-pt":"ma","ma-ml":"ml","ma-es":"es","ma-tr":"ma","ma-fr":"ma","ma-en":"ma","es-fr":"fr","es-pt":"pt","es-mx":"mx","es-en":"es","es-de":"de","en-fr":"fr","en-sc":"sc","en-no":"en","sc-no":"sc","it-gr":"gr","it-ir":"ir","it-de":"de","it-eg":"eg","it-sc":"sc","it-en":"en","it-fr":"fr","gr-ir":"gr","gr-tr":"tr","gr-in":"in","ir-tr":"ir","ir-eg":"eg","ir-in":"in","ir-mn":"ir","tr-eg":"tr","tr-de":"de","tr-ru":"ru","tr-fr":"fr","tr-mn":"tr","eg-mn":"eg","eg-fr":"eg","ru-de":"ru","ru-mn":"ru","mn-cn":"cn","mn-jp":"jp","cn-jp":"jp","in-mn":"in","in-pt":"in","fr-de":"fr","fr-no":"fr"},ar=(t,e)=>Math.abs(t)>30?Math.sign(t)*(30+(Math.abs(t)-30)*e):t;for(let t in la){let e=la[t],n=e.land;e.who=Ju[t];for(let i of["woods","marsh"])n[i]&&(n[i]=n[i].map(([s,r,o])=>[ar(s,i==="marsh"?.4:.72),r,o]));for(let i of n.s)i.x!==void 0&&(i.x=ar(i.x,.74));n.sea&&n.sea.n[0]&&(n.sea={...n.sea,at:50}),n.town&&(n.town=[ar(n.town[0],.8),n.town[1]])}var Qn={sebastian:"Picture: Crist\xF3v\xE3o de Morais, Public domain, Wikimedia Commons.",tashfin:"Picture: Numism\xE1tica Pliego, CC BY-SA 3.0, Wikimedia Commons.",alfonso:"Picture: Public domain, Wikimedia Commons.",muh4:"Picture: Public domain, Wikimedia Commons.",bugeaud:"Picture: Charles-Philippe Larivi\xE8re, Public domain, Wikimedia Commons.",melo:"Picture: Rijksmuseum, CC0, Wikimedia Commons.",conde:"Picture: Justus van Egmont, Public domain, Wikimedia Commons.",antonio:"Picture: Christiaan Hagen, Public domain, Wikimedia Commons.",cortes:"Picture: Public domain, Wikimedia Commons.",henry2:"Picture: Jaume Serra, Public domain, Wikimedia Commons.",prince:"Picture: Josep Renalias, CC BY-SA 2.5, Wikimedia Commons.",saxony:"Picture: Lucas Cranach the Elder, Public domain, Wikimedia Commons.",edward3:"Picture: William Bruges, Public domain, Wikimedia Commons.",philip6:"Picture: Public domain, Wikimedia Commons.",edward2:"Picture: Tilman2007, CC BY-SA 4.0, Wikimedia Commons.",bruce:"Picture: National Museums Liverpool Heather Beeton, 2020-03-24 09:1, CC BY-SA 4.0, Wikimedia Commons.",harold:"Picture: Public domain, Wikimedia Commons.",hardrada:"Picture: Zeichner: C. I. Schive, Lithograf Bucher in Bergen, Public domain, Wikimedia Commons.",stewart:"Picture: Celtus, CC BY-SA 3.0, Wikimedia Commons.",haakon:"Picture: Drawing by Hakon Thorsen (d. before 1924), Public domain, Wikimedia Commons.",flamininus:"Picture: Michael J. taylor, CC BY-SA 3.0, Wikimedia Commons.",philip5:"Picture: Livioandronico2013, CC BY-SA 4.0, Wikimedia Commons.",crassus:"Picture: Sergey Sosnovskiy, CC BY-SA 4.0, Wikimedia Commons.",varus:"Picture: Public domain, Wikimedia Commons.",arminius:"Picture: Daniel Schwen, Public domain, Wikimedia Commons.",caesar:"Picture: \xC1ngel M. Felic\xEDsimo from M\xE9rida, Espa\xF1a, Public domain, Wikimedia Commons.",ptolemy:"Picture: Tangopaso, Public domain, Wikimedia Commons.",agricola:"Picture: Ad Meskens, CC BY-SA 3.0, Wikimedia Commons.",calgacus:"Picture: Public domain, Wikimedia Commons.",paulinus:"Picture: Ad Meskens, CC BY-SA 3.0, Wikimedia Commons.",boudica:"Picture: John Opie, Public domain, Wikimedia Commons.",vercingetorix:"Picture: Public domain, Wikimedia Commons.",miltiades:"Picture: Petar Milo\u0161evi\u0107, CC BY-SA 4.0, Wikimedia Commons.",romanos:"Picture: CNG coins, CC BY-SA 3.0, Wikimedia Commons.",alparslan:"Picture: Hafiz-i Abru, Public domain, Wikimedia Commons.",alexander:"Picture: Public domain, Wikimedia Commons.",porus:"Picture: User PHGCOM, CC0, Wikimedia Commons.",ismail:"Picture: Kam\u0101l ud-D\u012Bn Behz\u0101d, Public domain, Wikimedia Commons.",selim:"Picture: Na\u1E33\u1E33\u0101\u015F \u02BFOs\u0320m\u0101n, Public domain, Wikimedia Commons.",cambyses:"Picture: Jona Lendering, Public domain, Wikimedia Commons.",nader:"Picture: Public domain, Wikimedia Commons.",muhshah:"Picture: Nidha Mal, Public domain, Wikimedia Commons.",ghuri:"Picture: Florentine painter Cristofano dell'Altissimo, 16th century, Public domain, Wikimedia Commons.",montecuccoli:"Picture: Elias Grie\xDFler (1622-1682), Public domain, Wikimedia Commons.",devlet:"Picture: Matrak\xE7\u0131 Nasuh, Public domain, Wikimedia Commons.",bayezid:"Picture: Public domain, Wikimedia Commons.",nevers:"Picture: Public domain, Wikimedia Commons.",louis9:"Picture: Public domain, Wikimedia Commons.",nevsky:"Picture: Collective of Kremlin Armory artists, Public domain, Wikimedia Commons.",mstislav:"Picture: Public domain, Wikimedia Commons.",yingzong:"Picture: Public domain, Wikimedia Commons.",lirusong:"Picture: Public domain, Wikimedia Commons.",alauddin:"Picture: Public domain, Wikimedia Commons.",pacheco:"Picture: Public domain, Wikimedia Commons.",philip2:"Picture: Public domain, Wikimedia Commons.",otto4:"Picture: Otto Posse (1847-1921), Public domain, Wikimedia Commons.",rollo:"Picture: Public domain, Wikimedia Commons.",robert1:"Picture: Public domain, Wikimedia Commons."};var ca=t=>(e,n,i=.45)=>{for(let s of t){let r=e-s.x,o=n-s.z;if(r*r+o*o>(s.r+i)*(s.r+i))continue;let a=r*s.c-o*s.n,l=r*s.n+o*s.c,u=s.hw+i-Math.abs(a),h=s.hd+i-Math.abs(l);if(u<=0||h<=0)continue;let c=u<h?Math.sign(a||1)*(s.hw+i):a,f=u<h?l:Math.sign(l||1)*(s.hd+i);return{x:s.x+c*s.c+f*s.n,z:s.z-c*s.n+f*s.c,o:s,side:u<h?1:0,u:a,w:l}}return null},J=92,Q=100;var nd={value:new ve(0,0,0,0)};var rs=(t=0,e=0,n=0)=>new E(t,e,n),q=t=>document.getElementById(t),C=(t,e)=>t+Math.random()*(e-t),N=(t,e,n)=>Math.min(n,Math.max(e,t)),Fe=t=>Math.atan2(Math.sin(t),Math.cos(t)),S=Math.hypot;var id=t=>t.nm,ti=t=>t.p===6?"King":t.nm.toLowerCase(),sd=null,ne;var A,ai={},z=[],Mt=[],ut=[],ts=[],Y="off",rd=[],le=1,b=0;var os,od,ad=1,ha=!1,ln={},br,ct=[];var li={w:0,b:0},k="w",O=null,Ur=null;var Ve=[],cr=0,ld={},Ht=t=>t==="w"?"b":"w",un=t=>t.side===k||t.scout||Y==="over"||Y==="plan"&&!O&&t.sc_&&!t.gone||!(t.hidden||t.dark||O&&Y==="plan"&&!Xr);var cd={x:0,z:50,z0:0,yaw:0,tp:.3,tw:0},rn={...cd},ua=340,hd=8.5;var ud=()=>innerWidth<innerHeight,hr=t=>ua*Math.pow(hd/ua,t)*(ud()?1:.8);var Un=0;var Ig=new Gi;var Da=t=>t.pow?5.4:8.4;function as(t,e=t.men.length){if(t.siege){let d=[],p=t.gunN||1;for(let y=0;y<e;y++){let v=y%p,m=y/p|0;d.push([(v-(p-1)/2)*Da(t)+[-1.25,1.25,-1.1,1.1,0][m%5]*(t.pow?1:1.75),[.1,.1,-1.6,-1.6,-2.4][m%5]*(t.pow?1:1.7)-(m>4?1.4:0),m>1?1:0])}return d}let n=t.T.gap,i=t.form,s=e>1&&t.men[0]?.lead?1:0,r=e>3?1:0,o=e-s-r,a=[],l=i==="loose"?1.9:1,u=[];if(i==="square"){let d=Math.ceil(Math.sqrt(o));for(let p=o;p>0;p-=d)u.push(Math.min(d,p))}else if(i==="wedge"){let d=o,p=s?2:1;for(;d>0;)u.push(Math.min(p,d)),d-=p,p+=t.type==="horse"?2:1}else{let d=t.type==="horse"?3:t.type==="bow"?o>26?3:2:t.type==="guard"?3:o>40?5:o>22?4:3,p=Math.ceil(o/d);for(let y=o;y>0;y-=p)u.push(Math.min(p,y))}let h=n*(i==="square"?1.05:i==="wedge"?1.1:l),c=n*(i==="wedge"?.95:i==="square"?1.05:1.1*l),f=(u.length-1)/2*c;return s&&a.push([0,f+Math.max(1.15,c)]),u.forEach((d,p)=>{for(let y=0;y<d;y++)a.push([(y-(d-1)/2)*h,f-p*c,p])}),r&&a.push([0,-f-Math.max(1.05,c*.9)]),a}function _r(t,e,n,i){t.x=t.gx=e,t.z=t.gz=n,i!==void 0&&(t.yaw=t.gyaw=i);let s=as(t),r=Math.cos(t.yaw),o=Math.sin(t.yaw);t.men.forEach((a,l)=>{a.x=e+s[l][0]*r+s[l][1]*o+(a.jx||0),a.z=n-s[l][0]*o+s[l][1]*r+(a.jz||0),a.y=A.y(a.x,a.z),a.yaw=t.yaw})}function dd(t,e,n,i,s=22){if(!A.slopeAt)return[t,e];let[r,o]=pr(n),a=r/2,l=Math.max(3,o/2),u=[t,e],h=1e9;for(let c=0;c<=s&&!(c*.22>h);c+=3)for(let f=0;f<(c?12:1);f++){let d=t+Math.sin(f*.5236)*c,p=e+Math.cos(f*.5236)*c;if(Math.abs(d)>J-8||p*i<15||p*i>Q-8)continue;let y=1e9,v=-1e9;for(let w of[-1,-.5,0,.5,1])for(let _ of[-1,0,1]){let x=A.y(d+w*a,p+_*l);y=Math.min(y,x),v=Math.max(v,x)}let m=c*.22+Math.max(0,v-y-1.6)*1.6+(A.wet(d,p)?20:0);for(let w of z)w!==n&&w.side===n.side&&w.set_&&Math.abs(w.x-d)<(pr(w)[0]+r)/2+1.5&&Math.abs(w.z-p)<(pr(w)[1]+o)/2+2&&(m+=14);m<h&&(h=m,u=[d,p])}return u}function se(t,e,n,i,s){t.way=null,t.order="move",t.foe=null,t.feint=0;{let r=A.clear(N(e,-J,J),N(n,-Q,Q),3);t.gx=N(r?r.x:e,-J,J),t.gz=N(r?r.z:n,-Q,Q)}t.melee=!1,t.main=t.dash=null,t.run=!!i,t.gyaw=s??(S(e-t.x,n-t.z)>4?Math.atan2(e-t.x,n-t.z):t.yaw)}function ae(t,e,n,i){e&&e.of_&&(e=e.of_),t.way=null,t.siege&&(i=1,n=!1),t.main=t.dash=null,t.melee=i===2,t.only=i===1,t.order="attack",t.foe=e,t.feint=0,t.run=!!n}var ur=8;function Ua(t,e){if(!Nt(t))return;let n=e.foe!==void 0?z[e.foe]:null,i=t.main,s=i&&(i.foe?G(i.foe):!0);if(!(t.order!=="hold"&&t.order!=="attack"&&t.order!=="move")){{let r=n||e,o=S(r.x-t.x,r.z-t.z);if(o>t.T.range+2){if(n)ae(t,n,!0,1);else{let a=(t.T.range-5)/o;se(t,e.x+(t.x-e.x)*a,e.z+(t.z-e.z)*a,!0,Math.atan2(e.x-t.x,e.z-t.z)),t.then={x:e.x,z:e.z}}return}}t.order="hold",t.foe=null,t.melee=t.only=!1,t.gx=t.x,t.gz=t.z,n&&s&&i.foe!==n&&!e.stay?t.dash={foe:n,n:t.siege?1:2}:(t.main=n?{foe:n}:{x:e.x,z:e.z},t.dash=null),t.volley=Math.min(t.volley??-9,b-t.T.every*.75),t.gt&&(t.gt=t.gt.map((r,o)=>Math.min(r,b+1+o)))}}function Mr(t){let e=i=>i&&G(i)&&!be(i)&&S(i.x-t.x,i.z-t.z)<t.T.range+4;if(t.dash){if(t.dash.n>0&&e(t.dash.foe))return t.dash.foe;t.dash=null}let n=t.main;if(!n)return t.order==="attack"?t.foe:null;if(n.foe)return G(n.foe)?e(n.foe)?n.foe:null:(t.main=null,null);if(S(n.x-t.x,n.z-t.z)>t.T.range+4)return null;if(!n.t||b>n.t){n.t=b+.4;let i=[];if(cn(n.x,n.z,ur,s=>{s.r.side!==t.side&&!s.dead&&S(s.x-n.x,s.z-n.z)<ur&&i.push(s)}),!i.length)for(let s=0;s<6;s++){let r=C(0,6.28),o=Math.sqrt(Math.random())*ur*.8;i.push({x:n.x+Math.sin(r)*o,z:n.z+Math.cos(r)*o,vx:0,vz:0,bare:1})}n.men=i}return{x:n.x,z:n.z,men:n.men,morale:0,form:"line",place:1}}var Sr=t=>{t.dash&&t.dash.n--},Er=t=>t.T.every*(t.rapid?.55:1);var Nt=t=>t.ammo>0&&(t.type==="bow"||t.C==="harch");function Ue(t){t.way=null,t.main=t.dash=null,t.melee=!1,t.order="hold",t.foe=null,t.feint=0,t.gx=t.x,t.gz=t.z,t.gyaw=t.yaw}function fd(t){let e=null,n=1e9;for(let i of[...A.woods,...t.mt?[]:A.tall]){let s=S(i.x-t.x,i.z-t.z);s<n&&Math.abs(i.x)<J&&Math.abs(i.z)<Q&&(n=s,e=i)}if(e){let i=z.filter(s=>s!==t&&s.side===t.side&&S(s.gx-e.x,s.gz-e.z)<e.r*.7).length;se(t,e.x+(i?i%2?6:-6:0),e.z+(i?3:0),n<40,ye(t)?Math.atan2(ye(t).x-e.x,ye(t).z-e.z):t.yaw),t.order="hide"}return e}function pd(t){let e=ye(t),n=e?Math.atan2(t.x-e.x,t.z-e.z):t.yaw+Math.PI;t.order="feint",t.feint=b,t.run=!0,t.foe=null,t.gx=N(t.x+Math.sin(n)*40,-J,J),t.gz=N(t.z+Math.cos(n)*40,-Q,Q),t.gyaw=n+Math.PI;for(let i of t.men)i.foe=null}var G=t=>t.men.length>0&&t.order!=="rout"&&!t.gone,ye=(t,e)=>{let n=null,i=1e9;for(let s of z)if(s.side!==t.side&&G(s)&&(e||!be(s))){let r=S(s.x-t.x,s.z-t.z);r<i&&(i=r,n=s)}return n},Fa=(t,e,n)=>{let i=t.side==="w"?1:-1,s=e?Math.atan2(t.x-e.x,t.z-e.z):i>0?0:Math.PI,r=Math.sin(s),o=Math.cos(s)+i*.45,a=S(r,o)||1;return[N(t.x+r/a*n,-J+4,J-4),N(t.z+o/a*n,-Q+4,Q-4)]},md=t=>{let e=ye(t);return e?S(e.x-t.x,e.z-t.z):1e9};function gd(t,e){let n=z.filter(i=>i!==t&&i.side===t.side&&i.type==="foot"&&i.st==="attack"&&G(i)&&!i.busy&&i.order!=="rout").map(md).filter(i=>i<1e8).sort((i,s)=>i-s);return n.length<2?!1:(t.togT===void 0&&(t.togT=b),b-t.togT<40&&n[n.length>>1]-e>(t.mt?-4:9))}var Na=t=>Fr(t)&&t.order==="hold"&&t.st&&t.st!=="attack"&&t.post&&S(t.post.x-t.x,t.post.z-t.z)<8,xd=t=>{if(t.wn!==t.men.length){t.wn=t.men.length,t.wr=0;for(let e of as(t))t.wr=Math.max(t.wr,S(e[0],e[1]))}return t.wr},Fr=t=>t.side==="w"||!!O;function yd(t){if(t.order==="hide"&&t.spd<.3&&S(t.gx-t.x,t.gz-t.z)<3&&(t.order="hold",t.sneak=1,t.post={x:t.x,z:t.z,yaw:t.yaw}),t.order!=="hold"||t.busy||b<(t.stT||0))return;t.stT=b+.35;let e=ye(t),n=e?S(e.x-t.x,e.z-t.z):1e9,i=Nt(t),s=t.post||={x:t.x,z:t.z,yaw:t.gyaw};if(t.st==="attack"){if(t.siege&&!i)return;if(e&&n>36&&(!i||t.mt)&&t.type!=="guard"&&gd(t,n)){t.stT=b+.6;return}if(e)if(i&&!t.mt)n>t.T.range-1&&ae(t,e,!0,1);else{let c=e;if(t.mt){let f=z.filter(d=>d.side!==t.side&&G(d)&&un(d)).map(d=>[S(d.x-t.x,d.z-t.z)+(d.siege?-44:d.type==="bow"?-30:d.busy?-20:0)+(d.T.hz&&!d.busy?25:0),d]).sort((d,p)=>d[0]-p[0])[0];f&&n>9&&(c=f[1])}else if(n>14){let f=z.filter(d=>d.side!==t.side&&G(d)&&un(d)).sort((d,p)=>Math.abs(d.x-t.x)*1.3+Math.abs(d.z-t.z)-Math.abs(p.x-t.x)*1.3-Math.abs(p.z-t.z))[0];f&&(c=f)}ae(t,c,n<26,i?0:2)}else{let c=ye(t,!0);c&&!t.siege&&se(t,c.x+C(-14,14),c.z+C(-14,14),!1)}return}if(Fr(t)){S(s.x-t.x,s.z-t.z)>(t.busy?8:3.5)&&(t.post={x:t.x,z:t.z,yaw:t.yaw});return}if(t.st==="skirm"&&i){if(t.C==="harch"){n<95&&ae(t,e,!0,0);return}if(e&&n<(e.mt?32:20)){let[c,f]=Fa(t,e,25);S(c-t.x,f-t.z)>9&&(se(t,c,f,!0,Math.atan2(e.x-c,e.z-f)),t.post=null);return}if(e&&n>t.T.range-2){let c=t.T.range*.85/n;se(t,e.x+(t.x-e.x)*c,e.z+(t.z-e.z)*c,!1,Math.atan2(e.x-t.x,e.z-t.z)),t.post=null}return}let r=t.hidden&&t.sneak,o=t.rules.some(c=>c.when==="signal"&&!c.off),a=null;if(!r&&!o){let c=t.mt?40:t.type==="guard"?16:30;for(let f of z)if(f.side===t.side&&f!==t&&f.busy&&G(f)){let d=S(f.x-t.x,f.z-t.z);d<c&&(c=d,a=f)}}let l=()=>{let c=null,f=24;for(let d of z)if(d.side!==t.side&&G(d)&&d.busy&&!be(d)){let p=S(d.x-a.x,d.z-a.z);p<f&&(f=p,c=d)}return c};if(i&&!t.mt){!t.siege&&!t.keep&&a&&e&&n>t.T.range-1&&n<t.T.range+40&&(ae(t,e,!0,1),t.leash=1);return}if(t.siege||t.keep&&t.shoots)return;if(a&&!t.keep){let c=l();if(c&&S(c.x-s.x,c.z-s.z)<(t.mt?72:54)){ae(t,c,!0,i?0:2),t.leash=t.mt?2.2:1.7;return}}let u=ye(t,!0);(u?S(u.x-t.x,u.z-t.z):1e9)<(t.keep?11:r||o?14:t.type==="guard"?13:t.mt?34:25)?(ae(t,u,!0,i?0:2),t.leash=t.keep?.35:1):S(s.x-t.x,s.z-t.z)>3.5&&(se(t,s.x,s.z,!1,s.yaw),t.post=s)}var vd={start:"the battle begins",charge:"they charge us",near:"they come close",shot:"they shoot at us",flank:"they hit our side",half:"we lose half our men",run:"they run away",empty:"we run out of shots",king:"our King is attacked",signal:"I give the signal"},wd={tunnel:"Through the tunnel",way:"Follow the arrow",charge:"Charge",go:"Take a position",attack:"Attack",shoot:"Stand and shoot",back:"Fall back, then face them",square:"Form a square",hide:"Hide in the trees",feint:"Fake a retreat, then turn",king:"Go to the King"},bd={start:1,half:1,empty:1,signal:1};var ni={w:-99,b:-99};function _d(t,e){let n=ye(t),i=n?S(n.x-t.x,n.z-t.z):1e9;if(e==="start")return b<4;if(e==="signal")return b-ni[t.side]<1.2;if(e==="near")return i<(t.shoots?32:26)&&n;if(e==="half")return t.men.length<t.n0*.5;if(e==="empty")return t.shoots&&t.ammo<=0;if(e==="flank")return b-(t.flanked??-99)<1.5&&(n||!0);if(e==="shot")return b-(t.hitT??-99)<1.5&&(t.hitBy&&G(t.hitBy)&&!t.hitBy.hidden?t.hitBy:n||!0);if(e==="charge"){let s=null,r=1e9;for(let o of z){if(o.side===t.side||!G(o)||be(o))continue;let a=S(o.x-t.x,o.z-t.z);a>(o.mt?66:44)||a>=r||(o.order==="attack"&&o.foe===t&&!(o.shoots&&o.ammo>0&&!o.mt)||o.spd>o.T.walk*1.25&&Math.abs(Fe(Math.atan2(t.x-o.x,t.z-o.z)-o.yaw))<.4)&&(s=o,r=a)}return s}if(e==="run"){let s=null,r=60;for(let o of z)if(o.side!==t.side&&o.order==="rout"&&!o.gone&&o.men.length){let a=S(o.x-t.x,o.z-t.z);a<r&&(r=a,s=o)}return s}if(e==="king"){let s=z.find(r=>r.side===t.side&&r.type==="guard");return s&&G(s)&&(s.busy||b-(s.hitT??-99)<1.5)&&(ye(s)||!0)}return null}function Md(t,e){t.sneak=0,t.form==="square"&&(t.form="line");let n=e.p.map(s=>({x:s[0],z:s[1]})),i=e.foe!==void 0?z[e.foe]:null;if(t.st="hold",t.flee=e.flee?1:0,t.hit=e.hit?1:0,t.goFoe=i&&G(i)?i:null,t.goRun=e.run,!n.length){t.goFoe&&ae(t,t.goFoe,!0,Nt(t)&&!t.mt?1:2);return}Ha(t,n)}function Ha(t,e){let n=e[0],i=e[1]||t.goFoe&&{x:t.goFoe.x,z:t.goFoe.z},s=t.goFoe,r=!i,o=ye(t),a=r&&o&&S(o.x-n.x,o.z-n.z)<70&&t.shoots||r&&t.flee&&o?Math.atan2(o.x-n.x,o.z-n.z):i?Math.atan2(i.x-n.x,i.z-n.z):void 0;se(t,n.x,n.z,t.goRun||t.mt,a),t.way=e,t.goFoe=s,t.post=r?{x:t.gx,z:t.gz,yaw:t.gyaw}:null}function Sd(t){let e=t.goFoe&&G(t.goFoe)?t.goFoe:null,n=S(t.gx-t.x,t.gz-t.z);if(e&&!be(e)&&S(e.x-t.x,e.z-t.z)<(Nt(t)&&!t.mt?t.T.range-4:t.way.length>1?15:30)){ae(t,e,!0,Nt(t)&&!t.mt?1:2);return}t.way.length>1?n<(t.mt?7:4.5)&&Ha(t,t.way.slice(1)):n<(e?5:1)&&(t.way=null,t.flee=0,e?ae(t,e,!0,Nt(t)&&!t.mt?1:2):t.hit&&(t.hit=0,t.order="hold",t.st="attack",t.stT=0))}function Ed(t){if(t.side==="w"&&t.rules.length&&(Nr=b),!t.rules?.length||b<(t.rT||0))return;t.rT=b+.2;let e=b-(t.cmdT??-99)<3;for(let n of t.rules){let i=_d(t,n.when);if(n.off){if(bd[n.when])continue;i?n.clr=0:n.clr?b-n.clr>5&&b-n.t>9&&(n.off=0):n.clr=b;continue}if(i&&(!e||n.when==="signal")){Td(t,n,i===!0?null:i);return}}}function Td(t,e,n){t.sneak=e.do==="hide"?1:0,e.off=1,e.t=b,e.clr=0,t.then=null,t.cap=99,t.leash=0;let i=n||ye(t),s="";if(e.do==="way")e.when==="near"&&(t.fled_=b),Md(t,e),s=e.when==="start"?"":e.foe!==void 0?"Going in":"On the move";else if(e.do==="go")e.when==="near"&&(t.fled_=b),se(t,e.x,e.z,!0,i?Math.atan2(i.x-e.x,i.z-e.z):t.yaw),t.st="hold",t.post={x:t.gx,z:t.gz,yaw:t.gyaw},s="Taking position";else if(e.do==="attack"){let r=e.foe!==void 0&&z[e.foe]&&G(z[e.foe])?z[e.foe]:i;t.form==="square"&&(t.form="line"),t.st="attack",t.post=null,r&&r.order!=="rout"?ae(t,r,!0,Nt(t)?t.mt?0:1:2):r&&se(t,r.x,r.z,!0),s="Attacking"}else if(e.do==="tunnel")Nf(t),s="Into the tunnel";else if(e.do==="charge"){let r=n||ip(t);t.form==="square"&&(t.form="line"),t.st="hold",t.post=null,r&&ae(t,r,!0,2),s="Charging"}else if(e.do==="shoot")Ue(t),t.st="hold",t.post=null,i&&Nt(t)&&S(i.x-t.x,i.z-t.z)<t.T.range&&Ua(t,{foe:i.id}),s="Shooting";else if(e.do==="back"){let[r,o]=Fa(t,i,32);se(t,r,o,!0,i?Math.atan2(i.x-r,i.z-o):t.yaw),t.st==="attack"&&(t.st="hold"),t.post={x:t.gx,z:t.gz,yaw:t.gyaw},s="Falling back"}else if(e.do==="square")Ue(t),t.T.forms.includes("square")&&(t.form="square"),t.st="hold",t.post=null,s="Square";else if(e.do==="hide")fd(t),t.st="hold",t.post=null,s="Into cover";else if(e.do==="feint")pd(t),s="Fake retreat";else if(e.do==="king"){let r=z.find(o=>o.side===t.side&&o.type==="guard");if(r&&G(r)){let o=t.id%2?1:-1,a=r.x+Math.cos(r.yaw)*12*o,l=r.z-Math.sin(r.yaw)*12*o;se(t,a,l,!0,i?Math.atan2(i.x-a,i.z-l):r.yaw),t.st="hold",t.post={x:t.gx,z:t.gz,yaw:t.gyaw}}s="To the King"}t.side===k?(s&&ce(s,t),K("mail",t,.5,1)):O&&Ve.push(["r",t.id,t.rules.indexOf(e),s,t.st])}var Ad=t=>(t||[]).slice(0,6).filter(e=>e&&vd[e.when]&&wd[e.do]&&(e.do!=="go"||isFinite(e.x)&&isFinite(e.z))&&(e.do!=="way"||Array.isArray(e.p))).map(e=>({when:e.when,do:e.do,...e.do==="go"?{x:N(+e.x,-J+3,J-3),z:N(+e.z,-Q+3,Q-3)}:{},...e.do==="way"?{p:e.p.slice(0,24).map(n=>[N(+n[0]||0,-J+3,J-3),N(+n[1]||0,-Q+3,Q-3)]),run:e.run?1:0,...e.flee?{flee:1}:{},...e.hit?{hit:1}:{}}:{},...Number.isInteger(e.foe)?{foe:e.foe}:{},off:e.off?1:0,t:e.t||0}));var ot=!1,Bt=1,Rd=t=>{t.gx=t.x,t.gz=t.z,t.gyaw=t.yaw,t.order="hold",t.trig=null,t.post=null,t.cmdT=-99,t.stT=0;for(let e of t.rules)e.off=0},Cd=t=>t.siege||Bt===1?t.n0:Math.max(3,Math.round(t.n0/Bt));var kd=["p","c","up","mt","siege","elite","pow","j","C","wpn","id_","jv","id","i","side","type","T","form","x","z","yaw","n0","ammo","shoots","st","sneak","keep","wait","when","morale","gunN","role","fake","gone","dbl"];function Ba(t,e){let n={w:{},b:{}},i=z.map(s=>{let r={};for(let a of kd)r[a]=s[a];r.rules=Ad(s.rules);let o=t&&t.find(a=>a.id===s.id);s.side!==k&&!s.gone&&Y==="plan"&&(un(s)?s.fake&&!s.out_&&(r.fake=0):s.fake?r.gone=!0:s.gs&&([r.x,r.z,r.yaw]=s.gs),r.dbl=0),r.hid=s.side===k&&s.men.some(a=>a.real)?1:0,o&&Object.assign(r,{sneak:0,keep:!1,form:"line"},o),r.mk=[...new Map(s.men.map(a=>[a.kind,[a.kind,a.key,a.C,a.lead]])).values()];for(let a of s.men)n[s.side][a.key]||=Object.fromEntries(Object.entries(ai[s.side].kinds[a.key].c).map(([l,u])=>[l,{d:u.d,loop:u.loop}]));return r});return{sk:{w:_t.w?.sk,b:_t.b?.sk},works:[...Sa("w").map(s=>["w",...s]),...Sa("b",0,1).map(s=>["b",...s])],gold:{w:ue.w,b:50},chests:Object.fromEntries(Object.entries(dn).map(([s,r])=>[s,{x:r.x,z:r.z}])),nat:os,lvl:le,set:!!Ur,R:i,clips:n,trap:e||null}}function Oa(t,e){ot=!0,Bt=t.few||1,os=t.nat;for(let h of["w","b"])_t[h]=t.sk&&t.sk[h]?{sk:t.sk[h]}:null;le=t.lvl,Ur=t.set?{land:{}}:null,k="w",O=null,ne||={fx:{emit(){},dust(){},sparks(){}},play(){},camera:{position:{x:0,y:900,z:0}}};let n=(h,c)=>Math.min(e.H_-1,Math.max(0,c+Q+14|0))*e.W_+Math.min(e.W_-1,Math.max(0,h+J+14|0)),i=h=>(c,f)=>(e.b[n(c,f)]&h)>0;A={grid:e,y:(h,c)=>e.y[n(h,c)],wood:i(1),grass:i(2),wet:i(4),cover:i(8),dirt:i(16),clear:ca(e.walls),walls:e.walls,woods:e.woods,tall:e.tall,big:e.big,town:e.town,hill:e.hill,river:e.river,bridge:e.bridge,rd:()=>99},ai={w:{kinds:{}},b:{kinds:{}}};for(let h of["w","b"])for(let c in t.clips[h])ai[h].kinds[c]={c:t.clips[h][c]};z=[],Mt=[],ut=[],ts=[],ri.length=0,si.clear(),b=0,bt=null,Nr=-99,li={w:0,b:0},Y="fight",ni.w=ni.b=-99,Ga=0,Tr=1e9;for(let h of t.R){let c={...h,T:{...h.T},rules:h.rules.map(y=>({...y})),men:[],order:"hold",foe:null,run:!1,hidden:!1,seen:0,shot:-99,eng:-99,disorder:0,ambush:0,feint:0,spd:0,vn:0,post:null,first:null,gx:h.x,gz:h.z,gyaw:h.yaw},f=c.gone?0:Cd(c),d=h.mk.filter(y=>y[3]),p=h.mk.find(y=>!y[3])||h.mk[0];c.n0=f;for(let y=0;y<f;y++){let[v,m,w,_]=y<d.length?d[y]:p,x={r:c,k:y,kind:v,key:m,C:w,lead:_,x:0,y:0,z:0,yaw:c.yaw,vx:0,vz:0,hp:_?420:100*C(.85,1.15),clip:"idle",t:C(0,4),prev:null,pt:0,mix:1,sp:C(.92,1.08),sc:1,tint:1,cd:C(0,1.5),foe:null,look:C(0,.4),dead:0,busy:0,w:1};c.men.push(x),Mt.push(x)}z.push(c),c.id=z.length-1,_r(c,c.x,c.z,c.yaw),c.hidden=A.wood(c.x,c.z),c.cx=c.x,c.cz=c.z,c.sAt=-99,c.dark=!1,c.hid&&c.men[0]&&(c.men[0].real=1,c.men[0].hp=420),Rd(c)}ue={...t.gold},dn={};for(let h in t.chests)dn[h]={...t.chests[h],t:0,gone:0};Pr={},es={},De=[],an=[],Zi=Ji=Qi=0,me=[],Cf=0,A.y0=null;for(let[h,...c]of t.works||[])zf(h,...c);Gf(),ln={w:dt("w"),b:dt("b")},br=Qd();let s=0,r=0,o=z.some(h=>h.side==="w"&&h.rules.some(c=>c.when==="signal")),a=C(-2.5,5);for(let h=0;h<2600&&Y==="fight";h++){if(Ud(.1),ts.length=0,o&&!s&&h%5===0){let c=z.filter(v=>v.side==="b"&&G(v)&&!v.siege&&v.type!=="guard"),f=t.trap,d=0,p=0;for(let v of c)p+=v.men.length,(f?S(v.x-f.x,v.z-f.z)<f.r:z.some(m=>m.side==="w"&&G(m)&&S(m.x-v.x,m.z-v.z)<22))&&(d+=v.men.length);let y=z.some(v=>v.side==="w"&&v.busy&&!v.shoots&&G(v));y&&!r&&(r=b),y||(r=0),(d>p*.3||b>100||r&&b-r>6)&&(s=b+Math.max(.1,a))}if(s&&s>0&&b>s&&(ni.w=b,s=1e9),h===900)for(let c of z)c.side==="w"&&G(c)&&!c.keep&&c.type!=="guard"&&!c.siege&&(c.st="attack")}let l=dt("w")/ln.w,u=dt("b")/ln.b;return{win:Y==="over"?bt==="w"?1:0:l>u?1:0,a:l,b:u,T:b}}var da={};function ce(t,e,n){if(ot||Y==="fight"&&(ct.some(r=>r.e.textContent===t)||ct.length>1&&!/King/.test(t)))return;O&&k==="w"&&Y==="fight"&&Ve.push(["s",t,e.id,n?1:0]);let i=/break|King|Rall/.test(t)?t+e.id:t+n;if(performance.now()-(da[i]||-1e5)<7e3||ct.some(r=>r.r===e&&r.t<1.2&&!/King|break/.test(t)))return;da[i]=performance.now();for(let r=ct.length-1;r>=0;r--)ct[r].r===e&&(ct[r].e.remove(),ct.splice(r,1));let s=document.createElement("div");s.className="say"+(n?" bad":""),s.textContent=t,q("says").append(s),ct.push({e:s,r:e,t:0,w:s.offsetWidth/2+10}),ct.length>3&&ct.shift().e.remove()}var Lg=rs();var fa={};function K(t,e,n,i,s=.12){if(ot)return;O&&k==="w"&&e&&Ve.length<40&&Y!=="plan"&&Ve.push(["n",t,+e.x.toFixed(1),+e.z.toFixed(1),n,+(i||1).toFixed(2)]);let r=performance.now()/1e3;(fa[t]||0)>r||(fa[t]=r+s,ne.play(t,e&&rs(e.x,e.y??A.y(e.x,e.z),e.z),n,i))}function pe(t,e,n=.16,i=0){t.clip!==e&&(t.prev=t.clip,t.pt=t.t,t.clip=e,t.t=i,t.mix=n?0:1,t.fade=n)}var Fn={king:["idle","walk"],queen:["uidle","walk"],bishop:["uidle","swalk"]},dr={king:["slash"],queen:["slash"],bishop:["slash"],sword:["slash","slash","attack2"],gun:["slash","attack2"],jav:["slash","attack2"],bow:["slash"],longbow:["slash"],pike:["thrust"],spear:["thrust"],pole:["chop","chop","thrust"],lance:["thrust","thrust","slash"],sabre:["slash","rear"],harch:["slash"]},Va={pike:1,spear:1,pole:1},Pd=(t,e)=>{let n=ai[t.r.side].kinds[t.key].c;return(n[e]||n.slash)?.d||1};function zd(t,e){return Y==="over"&&bt===e.side?"cheer":Fn[t.kind]?Fn[t.kind][0]:Va[t.C]?e.rdy?t.C==="pike"&&(e.sl?.[t.i]?.[2]||0)>0&&!t.foe?"slant":"level":"idle":t.C==="gun"?e.aim&&!t.near&&!t.foe?b-(t.shotT??-99)<e.T.every*2-1.5?"load":"ready":"idle":t.C==="jav"&&e.rdy&&!e.jv&&e.type!=="bow"?"level":"idle"}function Id(t,e){return Fn[t.kind]?Fn[t.kind][1]:Va[t.C]&&e.rdy?t.C==="pike"&&(e.sl?.[t.i]?.[2]||0)>0?"swalk":"lwalk":"walk"}function ft(t,e,n,i){if(t.dead)return;t.hp-=e;let s=t.r;if(n&&n.r.shoots&&S(n.x-t.x,n.z-t.z)>6&&(s.hitT=b,s.hitBy=n.r),n&&n!==t&&S(n.x-t.x,n.z-t.z)<5&&(s.strT=b),t.hp>0){t.kind!=="mounted"&&t.busy<=0&&Math.random()<.5&&(pe(t,"impact",.08),t.busy=.45);return}Ld(t,i),n&&(n.r.morale=Math.min(n.r.T.mor,n.r.morale+.8),n.r.kills=(n.r.kills||0)+1)}function Ld(t,e){let n=t.r;if(t.dead=b,t.foe=null,pe(t,t.kind==="mounted"||t.kind==="king"?"death":Math.random()<.4?"death2":Math.random()<.5?"death3":"death",.12),ai[n.side].kinds[t.key].c[t.clip]||(t.clip="death"),n.men.splice(n.men.indexOf(t),1),Hr(),de.any&&hn(t.x,t.z)){let i=t.y;for(let s=0;s<22&&hn(t.x,t.z);s++){let r=A.y(t.x+.8,t.z)-A.y(t.x-.8,t.z),o=A.y(t.x,t.z+.8)-A.y(t.x,t.z-.8),a=S(r,o)||1;t.x-=r/a,t.z-=o/a}t.h=Math.max(.1,i-A.y(t.x,t.z)),t.vy=0}if(ts.push(t),n.fake||li[n.side]++,K("hurt",t,.4,C(.7,1.1),.25),Math.random()<.5&&K("mail",t,.5,C(.8,1.1),.3),ne.fx.dust({x:t.x,y:t.y,z:t.z},2,.6),e&&t.kind!=="mounted"){let i=Math.atan2(t.x-e.x,t.z-e.z),s=t.shove||0;t.vx=Math.sin(i)*(2.2+s*.8),t.vz=Math.cos(i)*(2.2+s*.8),s>2&&(t.vy=1.8+s*.62,t.h=.05)}if(n.morale-=50/n.n0*(b-n.flanked<4?1.5:1),t.kind==="king"&&n.dbl){n.dblK=1,n.side!==k&&an.push("The man in their crown was a double."),ce(n.side===k?"They killed the double":"That was not the King",n,n.side!==k);for(let i of z)i.side===n.side&&(i.morale-=6)}else if(Xa(t)){ce("The King has fallen",n,n.side===k);for(let i of z)i.side===n.side&&(i.morale-=45)}n.men.length||(n.gone=!0)}var ii=3,si=new Map,Dd=(t,e)=>(t/ii+200|0)*1e3+(e/ii+200|0);function cn(t,e,n,i){let s=Math.ceil(n/ii),r=t/ii+200|0,o=e/ii+200|0;for(let a=r-s;a<=r+s;a++)for(let l=o-s;l<=o+s;l++){let u=si.get(a*1e3+l);if(u)for(let h of u)i(h)}}function Ud(t){if(b+=t,O&&k==="b")return hp(t);si.clear();for(let e of z)for(let n of e.men){let i=Dd(n.x,n.z),s=si.get(i);s?s.push(n):si.set(i,[n])}if(Y==="fight"){for(let e of z)e.gone||Nd(e,t);br&&br(t),me.length&&Of(t),Ja(t),ja(t),Af(t),Ir(t)}for(let e of z)if(!e.gone&&!e.under){let n=0,i=0;for(let s of e.men)Wd(s,e,t),n+=s.x,i+=s.z}Y==="fight"&&Fd(t),Wa(t),Y==="fight"&&jd(),O&&(cr-=t,cr<=0&&(cr=.11,Ve.length&&(O.send({t:"ev",l:Ve}),Ve=[]),O.snap(cp())))}var pa=t=>t.men.length*t.T.atk*Math.sqrt(t.T.arm)*(.45+.55*N(t.morale/t.T.mor,0,1))*(t.disorder>0?.7:1)*(t.form==="square"?1.15:t.form==="loose"?.75:1);function Fd(t){for(let e of z){if(e.side!=="w"||!e.busy||e.order==="rout"||e.gone)continue;let n=null,i=13;for(let c of z)if(c.side==="b"&&c.busy&&c.order!=="rout"&&!c.gone){let f=S(c.cx-e.cx,c.cz-e.cz);f<i&&(i=f,n=c)}if(!n)continue;let s=n.cx-e.cx,r=n.cz-e.cz,o=S(s,r)||1,a=(A.y(e.cx,e.cz)-A.y(n.cx,n.cz))*.12,l=N(Math.log(pa(e)/Math.max(.1,pa(n)))*.55+a,-.6,.6)*(.7+.5*Math.sin(b*1.3+e.id)),u=s/o*l*t,h=r/o*l*t;for(let c of[e,n]){for(let f of c.men)f.x+=u,f.z+=h;c.x+=u,c.z+=h,c.order==="hold"&&(c.gx+=u,c.gz+=h)}if(Math.abs(l)>.22&&Math.random()<t*2){let c=l>0?n:e;c.morale-=.35}if(e.dT=(e.dT||0)-t,e.dT<0){e.dT=C(.25,.5);let c=e.men[Math.random()*e.men.length|0];c&&ne.fx.dust({x:(c.x+n.cx)/2,y:c.y,z:(c.z+n.cz)/2},2,1.5)}}}function Nd(t,e){let n=t.men.length;if(!n)return;if(t.under){t.busy=!1,t.aim=null;return}let i=0,s=0,r=0;for(let m of t.men)i+=m.x,s+=m.z,m.foe&&m.near&&r++;let o=i/n,a=s/n;t.cx=o,t.cz=a,r>n*.12&&(t.eng=b);let l=b-t.eng<1.2;t.busy=l,t.disorder=Math.max(0,t.disorder-e),t.wind=N((t.wind??100)+e*(_e(t.side,"march")?.5:1)*(l?-1.3:t.run&&t.spd>2.5?t.mt?-1.9:-3.2:t.spd>.5?.6:2.6),0,100);let u=A.wood(o,a)||!t.mt&&A.grass(o,a),h=1e9;for(let m of z)m.side!==t.side&&m.men.length&&(h=Math.min(h,S((m.cx??m.x)-o,(m.cz??m.z)-a)));t.rdy=h<(t.rdy?34:28)&&!t.hidden||l||t.form==="square";let c=t.hidden;if(t.cover=u,t.hidden=u&&t.order!=="rout"&&!l&&b-t.shot>7&&h>(_e(t.side,"guer")?7:13)&&!(t.run&&t.spd>2.5&&h<40),t.hidden=Vf(t),t.fake&&t.order!=="rout"&&Y==="fight"&&(h<(_e(t.side,"fox")?15:23)||n<t.n0*.84)){wf(t);return}if(c&&!t.hidden&&t.order==="attack"&&(t.ambush=b),c&&!t.hidden&&t.side!==k&&h<40&&Y==="fight"&&ce("Ambush",t,!0),t.trig&&t.order==="hold"&&h<46){let m=t.trig;carry(t,m),t.run=!0,t.side===k&&ce("Now",t),K("yell"+(1+Math.random()*4|0),t,.8,1)}l||(t.morale=Math.min(t.T.mor*(.55+.45*n/t.n0)+12,t.morale+e*1.6));let f=z.find(m=>m.side===t.side&&m.type==="guard");if(f&&f.men[0]?.kind==="king"&&S(f.x-t.x,f.z-t.z)<22&&(t.morale+=e*.9),t.order==="rout"){let m=t.side==="w"?1:-1;if(t.gx=t.x,t.gz=m*(Q+20),t.x=o,t.z=a,t.morale>48&&!t.fake&&h>26&&n>t.n0*.25&&(t.order="hold",t.x=o,t.z=a,Ue(t),t.disorder=6,ce("Rallied",t,t.side!==k)),Math.abs(a)>Q+8){t.gone=!0,t.fled=n;for(let w of t.men)w.out=!0}return}if(t.morale<18&&b>3){t.order="rout",t.run=!0,t.foe=null,t.feint=0;for(let m of t.men)m.foe=null,m.near=!1;ce(t.side===k?"Your men break":"They break",t,t.side===k),K("yell"+(1+Math.random()*4|0),t,.8,.9);for(let m of z)m.side===t.side&&m!==t&&S(m.x-t.x,m.z-t.z)<26&&(m.morale-=9);return}t.way&&t.order==="move"&&Sd(t);let d=t.gx,p=t.gz,y=t.gyaw,v=!0;if(t.leash&&t.order==="attack"&&!l&&t.post&&S(t.x-t.post.x,t.z-t.post.z)>36*t.leash&&Ue(t),t.order==="attack"){let m=t.foe,w=m&&G(m)&&be(m)&&m.last&&S(m.last.x-o,m.last.z-a)>13?m.last:null,_=w||m;if(!m||!G(m)||!w&&be(m)&&b-m.seen>4){let M=ye(t);M&&S(M.x-t.x,M.z-t.z)<34&&(!Fr(t)||t.st==="attack")?t.foe=M:(t.side===k&&t.st!=="attack"&&Y==="fight"&&ce(m&&G(m)&&be(m)?"Lost sight of them":"Waiting for orders",t),Ue(t),t.x=o,t.z=a,t.gx=o,t.gz=a);return}be(m)||(m.seen=b);let x=S(_.x-t.x,_.z-t.z);if(y=Math.atan2(_.x-t.x,_.z-t.z),t.only&&t.ammo<=0){Ue(t),ce(t.siege||t.C==="gun"?"Out of powder":"Out of arrows",t,t.side===k),t.dry=1;return}if(t.C==="harch"&&t.ammo>0&&!l&&!t.melee){let M=Math.atan2(t.x-m.x,t.z-m.z),g=x<21?.35:.62,T=27;d=N(m.x+Math.sin(M+g)*T,-J,J),p=N(m.z+Math.cos(M+g)*T,-Q,Q),t.run=!0}else t.type==="bow"&&t.ammo>0&&!t.melee&&!w&&x<t.T.range-5&&!l?(t.gx=t.x,t.gz=t.z,v=!1,t.gyaw=y):(d=_.x,p=_.z,t.C==="jav"&&b<(t.hold||0)&&(v=!1),x<(t.mt?34:t.C==="pike"||t.C==="jav"&&t.jv?0:17)&&(t.run||K("yell"+(1+Math.random()*4|0),t,.9,C(.85,1)),t.run=!0),(x<2.5||l)&&(v=!1));b-m.feint<9&&m.order==="feint"&&(t.disorder=8)}if(t.order==="feint"&&(S(t.gx-t.x,t.gz-t.z)<1.5||b-t.feint>11)){let w=ye(t);t.feint=0,w&&S(w.x-t.x,w.z-t.z)<45?(ae(t,w,!0),t.turned=b,ce("About turn",t,t.side!==k),K("yell1",t,1,1)):Ue(t)}if(v&&!(l&&t.order!=="feint"&&t.order!=="move")){l||([d,p]=Br(t,t.x,t.z,d,p));let m=d-t.x,w=p-t.z,_=S(m,w);if(_>.4){let x=Math.atan2(m,w),M=Fe(x-t.yaw),g=t.order!=="feint"&&_<6&&Math.abs(M)>1.8,T=(t.mt?1.5:1.1)*e;g||(t.yaw+=N(M,-T,T));let P=(A.y(t.x+m/_*2,t.z+w/_*2)-A.y(t.x,t.z))/2,L=t.lag||0,D=(t.run?t.T.run:Math.min(t.T.walk,t.cap||99))*(P>0?1-N(P*(t.mt||t.siege?1.5:1.15),0,t.siege?.86:.8):P<-.55?.55:1-P*.25)*(A.wood(t.x,t.z)?_e(t.side,"guer")?1:t.mt?.45:.8:A.wet(t.x,t.z)?t.mt?.5:.55:1)*(Math.abs(M)>.9&&!g?.25:1)*(L>4?.3:L>2.2?.65:1)*hf(t);t.spd+=(Math.min(D,_*1.6+.3)-t.spd)*Math.min(1,e*2),t.x+=m/_*t.spd*e,t.z+=w/_*t.spd*e}else{t.spd=0;let x=Fe(y-t.yaw);t.yaw+=N(x,-e*1.1,e*1.1),t.order==="move"&&Math.abs(x)<.1&&(t.order="hold")}}else{t.spd*=.9;let m=Fe(y-t.yaw);if(t.order==="attack"&&(t.yaw+=N(m,-e*.9,e*.9)),l){let w=o,_=a;if(Na(t)){let x=o-t.post.x,M=a-t.post.z,g=S(x,M);g>3&&(w=t.post.x+x/g*3,_=t.post.z+M/g*3)}t.x+=(w-t.x)*e*.8,t.z+=(_-t.z)*e*.8,t.order==="hold"&&(t.gx=t.x,t.gz=t.z)}}if(t.st){if(t.then&&t.order==="hold"){let m=t.then;t.then=null,Ua(t,m)}Ed(t),yd(t)}else if(t.order==="hold"&&!l&&t.type!=="bow"&&t.C!=="harch"){let m=ye(t,!0);m&&S(m.x-t.x,m.z-t.z)<(t.hidden?9:13)&&ae(t,m,!0)}if(t.C==="jav"&&t.type!=="bow"&&t.jv>0&&!l&&t.order!=="feint"&&t.order!=="hide"&&b-(t.jT||-9)>2.5){let m=t.order==="attack"?t.foe:ye(t,!0),w=m?S(m.x-t.x,m.z-t.z):99;if(w<t.T.range&&w>5){t.jv--,t.jT=b,t.hold=b+1.7,t.aim=m,t.gyaw=Math.atan2(m.x-t.x,m.z-t.z);for(let _ of t.men)_.draw=b+C(0,.45);K("yell"+(1+Math.random()*4|0),t,.8,.9)}}if(t.C==="harch"&&(t.aim=null,t.ammo>0&&!l&&t.order!=="hide")){let m=null,w=t.T.range;for(let x of z)if(x.side!==t.side&&!be(x)&&x.men.length&&x.order!=="rout"){let M=S(x.x-t.x,x.z-t.z);M<w&&(w=M,m=x)}let _=Mr(t);if(_&&(t.main||t.dash)&&(m=_),t.hidden&&(t.sneak||!t.st)&&t.order==="hold"&&h>26&&!t.main||(t.aim=m),t.aim&&b-(t.volley||-9)>Er(t)){t.volley=b,t.ammo--,Sr(t);for(let x of t.men)x.draw||(x.draw=b+C(0,1.6))}}if(t.siege)Bd(t,l);else if(t.type==="bow"&&t.ammo>0&&!l&&!t.melee&&t.spd<.4&&t.order!=="feint"&&t.order!=="hide"){let m=Mr(t);if(!m||S(m.x-t.x,m.z-t.z)>t.T.range+6){m=null;let w=t.T.range+N((A.y(t.x,t.z)-2)*1.5,0,10);for(let _ of z)if(_.side!==t.side&&!be(_)&&_.men.length&&_.order!=="rout"){let x=S(_.x-t.x,_.z-t.z);x<w&&!(_.busy&&x>24&&t.side===k&&!1)&&(w=x,m=_)}}if(t.hidden&&(t.sneak||!t.st)&&t.order==="hold"&&h>30&&!t.main&&!t.dash&&(m=null),t.aim=m,m){t.gyaw=Math.atan2(m.x-t.x,m.z-t.z);let w=Fe(t.gyaw-t.yaw);if(t.yaw+=N(w,-e*.8,e*.8),b-(t.volley||-9)>Er(t)){t.volley=b,t.ammo--,t.vn++,Sr(t);let _=t.C==="gun";for(let x of t.men)(!_||Fn[x.kind]||((t.sl?.[x.i]?.[2]||0)&1)!==(t.vn&1)||(t.sl?.[x.i]?.[2]||0)===1)&&(x.draw=b+(_?.05+.6*N(.5+(t.sl?.[x.i]?.[0]||0)*(t.vn&1?1:-1)/14,0,1)+C(0,.07):C(0,.5)))}}}else t.C!=="harch"&&!(t.C==="jav"&&b<(t.hold||0))&&(t.aim=null)}var Hd=(t,e)=>{let n=(e-((t.gunN||1)-1)/2)*Da(t),i=Math.cos(t.yaw),s=Math.sin(t.yaw);return[t.x+n*i,t.z-n*s]};function Bd(t,e){if(t.aim=null,e||t.ammo<=0||t.spd>.3||t.order==="rout")return;let n=Mr(t),i=n?S(n.x-t.x,n.z-t.z):1e9;if(!n||i>t.T.range+4||i<13){n=null;let r=1e9;for(let o of z)if(o.side!==t.side&&!be(o)&&o.men.length&&o.order!=="rout"){i=S(o.x-t.x,o.z-t.z);let a=i-o.men.length*1.2+(o.busy?40:0);i<t.T.range&&i>13&&a<r&&(r=a,n=o)}}if(!n||t.hidden&&(t.sneak||!t.st)&&t.order==="hold"&&!t.main)return;t.aim=n,t.gyaw=Math.atan2(n.x-t.x,n.z-t.z);let s=Fe(t.gyaw-t.yaw);if(t.yaw+=N(s,-.012,.012),!(Math.abs(s)>.12))for(let r=0;r<t.gunN;r++)t.gt||=Array.from({length:t.gunN},(o,a)=>b+C(.6,1.4)+a*1.3),!(b<t.gt[r]||t.men.length/Bt<r*3/Bt+1)&&(t.gt[r]=b+Er(t)*C(.9,1.15),t.ammo--,r===t.gunN-1&&Sr(t),Od(t,r,n))}function Od(t,e,n){let i=n.men;if(!i.length)return;let s=i[Math.random()*i.length|0],[r,o]=Hd(t,e),a=Math.atan2(s.x-r,s.z-o),l=S(s.x-r,s.z-o),u=(l*.035+.4)*(t.rapid?1.6:1),h=t.pow?l/62+.12:N(l/22,1.4,4.2),c=s.x+s.vx*h+C(-u,u),f=s.z+s.vz*h+C(-u,u),d=A.y(r,o)+(t.pow?1:4.6),p=A.y(c,f)+.3,y=r+Math.sin(a)*(t.pow?1.6:0),v=o+Math.cos(a)*(t.pow?1.6:0),m={x:y,y:d,z:v,vx:(c-y)/h,vz:(f-v)/h,vy:(p-d)/h+4.9*h,t:0,tt:h,side:t.side,by:null,k:t.pow?3:4,big:t.T.great};ut.push(m),t.shot=b,t.kick||=Array(t.gunN).fill(0),t.kick[e]=1,O&&k==="w"&&Ve.push(["a",...[y,d,v,m.vx,m.vy,m.vz,h].map(w=>+w.toFixed(2)),m.k,t.id,e]),Vd(m,a)}function Vd(t,e){if(t.k===3){let n=Math.sin(e),i=Math.cos(e),s=ne.fx;for(let r=0;r<5;r++)s.emit(1,{x:t.x+n*r*.4,y:t.y,z:t.z+i*r*.4,vx:n*7,vz:i*7,dr:4,life:C(.09,.17),s0:.7-r*.1,s1:1.4-r*.2,a:1.1,c:[5,2.7,1]});for(let r=0;r<9;r++)s.emit(0,{x:t.x+n*r*.45,y:t.y+C(-.1,.2),z:t.z+i*r*.45,vx:n*C(2,8)+.3,vy:C(.2,.8),vz:i*C(2,8)-.2,dr:2,life:C(4.5,9),s0:1.1,s1:C(6,11),a:C(.45,.68),c:[.8,.78,.74],w:C(-.2,.2)});K("boom",{x:t.x,z:t.z},1,C(.85,1.05),.08)}else K("swing1",{x:t.x,z:t.z},.9,.45,.1),K("slam",{x:t.x,z:t.z},.6,.7,.1)}function Gd(t){{let r=ne.fx,o=A.y(t.x,t.z),a=S(t.vx,t.vz)||1,l=t.vx/a,u=t.vz/a;for(let c=0;c<16;c++){let f=C(.3,1);r.emit(0,{x:t.x,y:o+.2,z:t.z,vx:l*C(0,5)+C(-2.4,2.4),vy:C(4,11)*f,vz:u*C(0,5)+C(-2.4,2.4),g:11,dr:.5,life:C(.8,1.5),s0:C(.35,.7),s1:C(1,2.2),a:C(.6,.9),c:c%3?[.27,.19,.11]:[.42,.32,.2]})}for(let c=0;c<9;c++)r.emit(0,{x:t.x+C(-.8,.8),y:o+.4,z:t.z+C(-.8,.8),vx:l*C(0,2)+C(-1.6,1.6),vy:C(.6,2.2),vz:u*C(0,2)+C(-1.6,1.6),dr:1.4,life:C(2.2,4.2),s0:1,s1:C(4,7),a:C(.25,.42),c:ef});let h=S(t.x-ne.camera.position.x,t.z-ne.camera.position.z);h<70&&(Un=Math.max(Un,.28*(1-h/70)))}if(K("slam",t,.9,t.k===3?1.1:.75,.05),O&&k==="b")return;let e=(t.k===3?1.9:2.9)*(t.big?1.45:1),n=S(t.vx,t.vz)||1,i=new Set,s=(r,o,a)=>cn(r,o,e,l=>{if(l.dead||l.r.side===t.side||i.has(l))return;let u=S(l.x-r,l.z-o);if(!(u>e)&&(i.add(l),!(Bt>1&&Math.random()>1.08/Bt))){if(l.r.mt||(l.shove=t.k===3?6:5),ft(l,(t.k===3?170:200)*a*(1-u/e*.55)*(A.cover(l.x,l.z)?.6:1)*(t.side==="b"&&!O?[.7,.9,1.05,1.15][le]:1),null,{x:t.x-t.vx,z:t.z-t.vz}),l.dead){let h=z.find(c=>c.siege&&c.side===t.side);h&&(h.kills=(h.kills||0)+1)}l.r.morale-=1.6,l.r.hitT=b,l.r.hitBy=z.find(h=>h.siege&&h.side===t.side&&G(h))}});if(s(t.x,t.z,1),t.k===3)for(let r=1;r<4;r++)s(t.x+t.vx/n*r*2,t.z+t.vz/n*r*2,1-r*.2);for(let r of z)r.side!==t.side&&!r.gone&&S(r.x-t.x,r.z-t.z)<8&&(r.morale-=2.2)}function Wd(t,e,n){t.t+=n*t.w,t.mix<1&&(t.mix=Math.min(1,t.mix+n/t.fade)),t.busy-=n,t.cd-=n,t.pt+=n;let i=e.T,s=e.order==="rout";if((!e.sl||e.slf!==e.form||e.sln!==e.men.length)&&(e.sl=as(e),e.slf=e.form,e.sln=e.men.length,e.men.forEach((v,m)=>v.i=m),e.reform=b),t.look-=n,Y==="fight"&&!s&&t.look<=0){t.look=C(.25,.5),t.foe&&(t.foe.dead||t.foe.r.gone)&&(t.foe=null);let v=e.order==="feint"||e.order==="move"&&!e.busy?b-(e.strT??-9)<1.5&&!e.flee?4.5:0:e.order==="attack"?e.C==="harch"&&e.ammo>0&&!e.busy?3:e.mt?12:9:e.busy?7:4.5,m=null,w=v,_=Na(e)?xd(e)+4.5:0;v&&!(e.type==="bow"&&e.ammo>0&&!e.busy&&e.order!=="attack"&&v>4.5)&&cn(t.x,t.z,v,x=>{if(x.r.side===e.side||x.dead||_&&S(x.x-e.post.x,x.z-e.post.z)>_)return;let M=S(x.x-t.x,x.z-t.z)+(x.n||0)*.9;x===t.foe&&(M-=.8),M<w&&!(M>2.5&&kr(t.x,t.z,x.x,x.z))&&(w=M,m=x)}),t.foe&&(t.foe.n=Math.max(0,(t.foe.n||0)-1)),t.foe=m,m&&(m.n=(m.n||0)+1)}let r=0,o=0,a=e.yaw,l=t.foe;t.near=!1;let u=e.sl[t.i]||[0,0],h=Math.cos(e.yaw),c=Math.sin(e.yaw),f=(e.run||e.busy||s?i.run:i.walk*1.35)*t.sp;if(s){let v=e.side==="w"?1:-1;r=Math.sin(t.k*7.3)*.5*f,o=v*f,a=Math.atan2(r,o)}else if(l){let v=l.x-t.x,m=l.z-t.z,w=S(v,m)||.01,_=Fn[t.kind]?1.3:l.r.mt?Math.max(i.reach,1.7):i.reach;if(a=Math.atan2(v,m),w>_){let x=Math.min(i.run*t.sp,w>5?99:1.2+(w-_)*2.2+(e.mt?3:0));r=v/w*x,o=m/w*x}!e.mt&&w>_+.4&&w<4.2&&b-(l.aT||-9)<.7&&b-(l.bT||-9)<.7&&l.a_!==t&&l.b_!==t&&(r=o=0,t.near=!0),w<_+.5&&(t.near=!0,l.a_===t||b-(l.aT||-9)>.7?(l.a_=t,l.aT=b):(l.b_===t||b-(l.bT||-9)>.7)&&(l.b_=t,l.bT=b),t.cd<=0&&t.busy<=0&&qd(t,l))}else{let[v,m]=lf(t,e,e.x+u[0]*h+u[1]*c+(t.jx||0),e.z-u[0]*c+u[1]*h+(t.jz||0)),w=A.clear(v,m,.55),_=(w?w.x:v)-t.x,x=(w?w.z:m)-t.z,M=S(_,x);if(t.off_=M,t.i===0&&(e.lag=0),e.lag=Math.max(e.lag||0,M),M>.12&&!(t.busy>0&&t.kind!=="mounted")){let g=Math.min(f*(M>2?1.25:1),M*2.4+e.spd*.9);r=_/M*g,o=x/M*g,S(r,o)>.9&&(M>.7||e.spd>.8)&&(a=Math.atan2(r,o))}else e.form==="square"&&(a=Math.atan2(v-e.x,m-e.z))}if(t.wp){let v=t.wp.x-t.x,m=t.wp.z-t.z,w=S(v,m),_=Math.max(S(r,o),1.4);w<.7||b>t.wp.t||l&&t.near||S(r,o)<.3?t.wp=null:(r=v/w*_,o=m/w*_,t.near||(a=Math.atan2(r,o)))}if(t.thru>b){let v=(t.thru-b)/1.25,m=Math.max(3.4,i.run*(.45+.55*v));r=Math.sin(t.td)*m,o=Math.cos(t.td)*m,a=t.td,cn(t.x+Math.sin(t.td)*1.1,t.z+Math.cos(t.td)*1.1,1.5,w=>{if(w.dead||w.r.side===e.side||t.tn<1||t.ts.has(w)||S(w.x-t.x-Math.sin(t.td)*1.1,w.z-t.z-Math.cos(t.td)*1.1)>1.5)return;if(t.ts.add(w),w.r.form==="square"||w.r.mt||w.r.T.hz&&Math.abs(Fe(t.td+Math.PI-w.yaw))<1){t.thru=0;return}t.tn--;let _=Math.sin(t.td),x=Math.cos(t.td),M=Math.sign((w.x-t.x)*x-(w.z-t.z)*_)||1;w.vx+=_*5+x*M*3.5,w.vz+=x*5-_*M*3.5,w.shove=6.5,w.r.morale-=.5,!w.lead&&Math.random()<.42&&ft(w,60,t,t),!w.dead&&w.busy<=0&&(pe(w,"impact",.06),w.busy=.6),ne.fx.dust(w,3,1)})}let d=e.mt?e.busy?1.95:1.35:e.busy?.98:.62;cn(t.x,t.z,d+.5,v=>{if(v===t||v.dead)return;let m=t.x-v.x,w=t.z-v.z,_=S(m,w)||.01,x=v.r.mt&&!e.mt?1:d;if(_<x){let M=(x-_)*(v.r.mt&&!e.mt?5:3);r+=m/_*M,o+=w/_*M}}),t.busy>0&&t.kind!=="mounted"&&(r*=.15,o*=.15);let p=Math.min(1,n*(e.mt?3:7));t.vx+=(r-t.vx)*p,t.vz+=(o-t.vz)*p;{let v=(A.wet(t.x,t.z)?.62:1)*(me.length?Df(t,e,S(t.vx,t.vz)):1),[m,w]=s?[t.vx*n*v,t.vz*n*v]:af(t,t.vx*n*v,t.vz*n*v);t.x+=m,t.z+=w}{let v=A.clear(t.x,t.z,.4);if(v){t.x=v.x,t.z=v.z;let m=S(r,o);if(!t.wp&&m>.7){let w=v.o,_=e.mt?1.5:.95,x=t.x+r/m*26,M=t.z+o/m*26,g=1e9;for(let[T,P]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let L=T*(w.hw+_),D=P*(w.hd+_),F=w.x+L*w.c+D*w.n,B=w.z-L*w.n+D*w.c,j=S(F-t.x,B-t.z),Ne=v.side?Math.sign(v.u)===T:0,fn=v.side?0:Math.sign(v.w)===P;if(j<1.1||!(Ne||fn))continue;let Ot=j+S(F-x,B-M);Ot<g&&(g=Ot,t.wp={x:F,z:B,t:b+7})}}}}t.y=A.y(t.x,t.z),t.yaw+=Fe(a-t.yaw)*Math.min(1,n*(e.mt?4:8)),!l&&!s&&e.spd<.25&&t.off_<.55&&S(t.vx,t.vz)<1.1&&(t.vx=t.vz=0);let y=S(t.vx,t.vz);if(t.v=y,t.go=t.go?y>.28:y>.62,t.draw&&b>t.draw){let v=e.aim&&!l&&!e.busy,m=b-t.draw,w=t.kind==="queen"?"bow":t.C||"none";w==="gun"&&v&&y<.6?(t.ds!==t.draw&&(t.ds=t.draw,pe(t,"aim",.2),t.busy=2,t.w=1),m>.92&&!t.sent&&(t.sent=1,pe(t,"fire",.03),Kd(t,e.aim),t.shotT=b),m>1.8&&(t.draw=0,t.sent=0)):w==="jav"&&v?(t.ds!==t.draw&&(t.ds=t.draw,pe(t,"throw",.15),t.busy=1.45,t.w=1),m>.74&&!t.sent&&(t.sent=1,fr(t,e.aim,t.r.wpn==="dart"?2:1)),m>1.45&&(t.draw=0,t.sent=0)):w==="harch"&&v?(t.ds!==t.draw&&(t.ds=t.draw,pe(t,y>1.5?"rshoot":"shoot",.2,0),t.busy=2.15,t.w=1),m>1.5&&!t.sent&&(t.sent=1,fr(t,e.aim)),m>2.15&&(t.draw=0,t.sent=0)):(w==="bow"||w==="longbow")&&v&&y<.6?(t.ds!==t.draw&&(t.ds=t.draw,pe(t,"draw",.2),t.busy=2.5),m>.95&&t.clip==="draw"&&pe(t,"aim",.2),m>1.7&&!t.sent&&(t.sent=1,fr(t,e.aim)),m>2.5&&(t.draw=0,t.sent=0)):(t.ds===t.draw&&(t.busy=Math.min(t.busy,0)),t.draw=0,t.sent=0)}(t.busy<=0||t.kind==="mounted"&&!t.near&&t.busy<=0)&&(t.w=1,t.kind==="mounted"?(t.go&&y>.9?(pe(t,t.C==="lance"&&e.run&&e.order==="attack"&&e.rdy?"couch":"run",.2),t.w=N(y/8,.55,1.15)):pe(t,"idle",.3),y>4&&(t.st=(t.st||C(0,.4))-n,t.st<0&&(t.st=.45,ne.fx.dust(t,y>7?2:1,y>7?1.15:.7),K("gallop",t,.5,1.05,1.3)))):t.go&&y>(t.clip==="run"?2.2:2.8)?(pe(t,"run",.16),t.w=N(y/3.4,.62,1.5)):t.go?(pe(t,Id(t,e),.2),t.w=N(y/1.45,.22,1.6)):pe(t,zd(t,e),.3))}var bt=null;function qd(t,e){let n=dr[t.kind]||dr[t.C]||dr.gun,i=t.r,s=t.v||0,r=(i.mt?N((s-4)/5,0,1)*1.8*(i.T.ch||1):s>2.8?.45:0)*(b-(i.turned||-99)<9?1.35:1),o=i.mt&&s>4?"charge":n[Math.random()*n.length|0],a=Math.min(1.5,Pd(t,o));pe(t,o,.1),t.busy=a*.92,t.w=1,t.cd=a+C(.4,1.5),o==="charge"&&b-(t.thru||-9)>5&&(t.thru=b+1.25,t.td=t.yaw,t.tn=Bt>1?1:3,t.ts=new Set),ri.push([b+(t.kind==="king"?.55:o==="chop"?.62:.5),t,e,r]),Math.random()<.5&&K("swing"+(1+Math.random()*2|0),t,.35,C(.8,1.2),.1)}var Nr=-99,ma=()=>b-Nr<50,ri=[],Tr=-99,Ga=0;function Xd(t,e,n){if(t.dead||e.dead||S(t.x-e.x,t.z-e.z)>Math.max(3,t.r.T.reach+1.1))return;let i=t.r,s=e.r,r=Math.abs(Fe(Math.atan2(t.x-e.x,t.z-e.z)-s.yaw)),o=s.form==="square",a=(.8+.2*(i.wind??100)/100)*i.T.atk/s.T.arm*(t.lead?1.7:1)*(A.wet(t.x,t.z)?.62:1)*(A.wet(e.x,e.z)?1.25:1),l=1;{let u=_e(i.side,"flank")?1.24:1;!o&&r>2.2?l=1.9*u:!o&&r>1.25&&(l=1.45*u)}if(a*=l,_e(s.side,"wall")&&s.order==="hold"&&!s.mt&&(a*=.76),_e(i.side,"storm")&&!i.mt&&i.order==="attack"&&(i.stS=i.stS&&b-i.stE<14?i.stS:b,i.stE=b,b-i.stS<9&&(a*=1.3)),s.mt&&(a*=i.T.hz||1),i.C==="pike"&&S(t.x-e.x,t.z-e.z)<1.5&&(a*=.6),i.type==="horse"&&s.T.hz&&r<1.1&&s.order!=="rout"&&(a*=1/s.T.hz,n/=s.T.hz),l>1.3&&(b-(s.flanked??-99)>12&&ce(l>1.6?"Struck from behind":"Flanked",s,s.side===k),s.flanked=b,s.morale-=.9*(l-.6)),i.type==="horse"&&(o?a*=.45:(s.type==="bow"||s.form==="loose")&&(a*=1.6),A.cover(e.x,e.z)&&(n*=.4),n>.5&&!o)){let u=Math.sin(t.yaw),h=Math.cos(t.yaw),c=s.T.hz&&r<1.1?.4:1;s.morale-=2.2,e.vx+=u*7*c,e.vz+=h*7*c,e.shove=5.5*c*Math.min(1.4,n);let f=0;cn(e.x,e.z,2.1,d=>{if(d===e||d.r.side===i.side||d.dead||f>3)return;f++;let p=d.x-t.x,y=d.z-t.z,v=S(p,y)||1;d.vx+=(u*3+p/v*3)*c,d.vz+=(h*3+y/v*3)*c,d.shove=3*c,d.busy<=0&&(pe(d,"impact",.06),d.busy=.5),!d.lead&&Math.random()<.22*c&&ft(d,34*n,t,t)}),K("slam",e,.9,C(.85,1.1),.12),ne.fx.dust(e,9,1.5),S(e.x-rn.x,e.z-rn.z)<26&&hr(rn.z0)<85&&(Un=Math.max(Un,.14),!O&&b-Tr>22&&(Tr=b,Ga=1.5)),hr(rn.z0)<60&&ne.fx.sparks({x:e.x,y:e.y+1.2,z:e.z},8,.8)}s.type==="horse"&&i.form==="square"&&(a*=1.6),i.form==="wedge"&&n>.3&&(a*=1.2),b-i.ambush<12&&(a*=_e(i.side,"guer")?1.7:1.35,s.shock!==i.ambush&&(s.shock=i.ambush,s.morale-=18,s.disorder=6,ce(i.side===k?"Ambush":"They were waiting",s,s.side===k))),s.disorder>0&&(a*=1.4),me.length&&Vr(e)<1&&(a*=.72),a*=1+N((t.y-e.y)*.1,-.15,.22),a*=1+n,s.order==="rout"&&(a*=1.7),i.side==="b"&&!O&&(a*=[.72,.9,1.04,1.4][le]*(s.st==="attack"||s.order==="attack"&&s.st!=="hold"?ma()?.7:.8:ma()?.74:1.8)),Math.random()<.62?(ft(e,15*a*C(.7,1.3),t,t),K("hit",e,.5,C(.8,1.1),.1)):(K("clash"+[1,3,5,7][Math.random()*4|0],e,.5,C(.85,1.15),.09),hr(rn.z0)<34&&ne.fx.sparks({x:(t.x+e.x)/2,y:e.y+1.3,z:(t.z+e.z)/2},5,.55)),n>.7&&ne.fx.dust(e,2,.7)}var ga=[27,19,22],Yd=[34,78,52];function fr(t,e,n=0){let i=e.men;if(!i.length)return;let s=i[Math.random()*i.length|0],r=S(s.x-t.x,s.z-t.z),o=r*(n===1?.05:.035)+(n?.25:.5)+(t.r.rapid?r*.03:0),a=r/ga[n]+.1,l=s.x+s.vx*a+C(-o,o),u=s.z+s.vz*a+C(-o,o),h=t.y+(t.r.mt?2.6:n?1.7:1.5),c=A.y(l,u)+.3,f=N(r/(ga[n]-3),.35,2.8);ut.length>260&&ut.shift(),O&&k==="w"&&Ve.push(["a",...[t.x,h,t.z,(l-t.x)/f,(c-h)/f+4.9*f,(u-t.z)/f,f].map(d=>+d.toFixed(2)),n]),ut.push({x:t.x,y:h,z:t.z,vx:(l-t.x)/f,vz:(u-t.z)/f,vy:(c-h)/f+4.9*f,t:0,tt:f,side:t.r.side,by:t,k:n}),t.r.shot=b,K(n?"swing"+(1+Math.random()*2|0):"bow",t,.5,n?C(.6,.8):C(.9,1.15),.07)}function $d(t,e,n,i){let s=Math.sin(i),r=Math.cos(i),o=t+s*1.35,a=n+r*1.35,l=e+1.42,u=ne.fx,h=S(t-ne.camera.position.x,n-ne.camera.position.z)<45;for(let c=0;c<3;c++)u.emit(1,{x:o+s*c*.22,y:l,z:a+r*c*.22,vx:s*5,vz:r*5,dr:4,life:C(.07,.13),s0:.3-c*.06,s1:.62-c*.12,a:1.1,c:[5,2.7,1]});u.emit(1,{x:t+s*.35,y:l+.06,z:n+r*.35,vy:.6,life:.12,s0:.14,s1:.26,a:.9,c:[4,2.2,.9]}),h&&u.sparks({x:o,y:l,z:a},5,.5);for(let c=0;c<3;c++)u.emit(0,{x:o+s*c*.35,y:l,z:a+r*c*.35,vx:s*C(1.6,4.2)+.25,vy:C(.1,.45),vz:r*C(1.6,4.2)-.15,dr:2.2,life:C(3.8,7),s0:.5+c*.15,s1:C(3.2,5.6),a:C(.42,.62),c:[.8,.78,.74],w:C(-.25,.25)});K("musket"+(1+Math.random()*3|0),{x:t,z:n},1,C(.86,1.14),.045)}function Kd(t,e){if(!e.men.length)return;let n=null,i=1e9;for(let o=0;o<5;o++){let a=e.men[Math.random()*e.men.length|0],l=S(a.x-t.x,a.z-t.z);l<i&&(i=l,n=a)}let s=Math.atan2(n.x-t.x,n.z-t.z);if($d(t.x,t.y,t.z,s),O&&k==="w"&&Ve.push(["g",+t.x.toFixed(1),+t.y.toFixed(1),+t.z.toFixed(1),+s.toFixed(2)]),t.r.shot=b,n.bare){ne.fx.dust({x:n.x,y:A.y(n.x,n.z),z:n.z},1,.4);return}let r=N(.56-i*.0098,.05,.5)*(t.r.rapid?.68:1)*(e.form==="loose"?.7:e.form==="square"?1.15:1)*(A.wood(n.x,n.z)?.5:A.cover(n.x,n.z)?.6:1)*Vr(n)*(t.r.side==="b"&&!O?[.7,.92,1.05,1.15][le]:1);e.morale-=.35,Math.random()<r?(ft(n,92/Math.sqrt(n.r.T.arm)*C(.75,1.25),t,t),e.morale-=.8,K("hit",n,.4,C(.8,1),.1),n.kind==="mounted"&&ne.fx.dust(n,2,.7)):Math.random()<.5&&ne.fx.dust({x:n.x+C(-1.5,1.5),y:n.y,z:n.z+C(-1.5,1.5)},1,.35)}function Wa(t){for(let e=ri.length-1;e>=0;e--)if(ri[e][0]<=b){let n=ri.splice(e,1)[0];Xd(n[1],n[2],n[3])}for(let e=ut.length-1;e>=0;e--){let n=ut[e];if(n.t+=t,n.stuck){n.t>n.stuck&&ut.splice(e,1);continue}if(n.x+=n.vx*t,n.z+=n.vz*t,n.vy-=9.8*t,n.y+=n.vy*t,n.t>=n.tt||n.y<A.y(n.x,n.z)){if(n.k>2){Gd(n),ut.splice(e,1);continue}if(O&&k==="b"){n.stuck=n.t+16,n.y=A.y(n.x,n.z)+.16;continue}let i=null,s=1.05;if(cn(n.x,n.z,1.4,r=>{if(r.r.side===n.side||r.dead)return;let o=S(r.x-n.x,r.z-n.z);o<s&&(s=o,i=r)}),i){let r=(A.wood(i.x,i.z)?.45:A.cover(i.x,i.z)?.55:1)*Vr(i);Math.random()<r&&(ft(i,Yd[n.k||0]/i.r.T.arm*C(.6,1.3)*(n.side==="b"&&!O?[.75,.95,1.05,1.15][le]:1),n.by,null),i.r.morale-=n.k?.9:.35,K("hit",i,n.k?.6:.35,n.k?.9:1.2,.12)),ut.splice(e,1)}else n.stuck=n.t+9,n.y=A.y(n.x,n.z)+.16,K("arrow",n,.3,C(.9,1.2),.15)}}}function dt(t){let e=0;for(let n of z)n.side===t&&!n.gone&&!n.fake&&n.order!=="rout"&&(e+=n.men.length);return e}var Dn=t=>Ur&&!Mt.some(e=>e.r.side===t&&Xa(e)&&!e.dead);function jd(){let t=dt("w"),e=dt("b"),n=Dn("w"),i=Dn("b");if(!(!n&&!i&&t>ln.w*.12&&e>ln.b*.12&&t&&e)){bt=n!==i?i?"w":"b":e<t?"w":"b",Y="over";for(let s of z)if(s.side!==bt&&!s.gone&&s.men.length)s.order="rout",s.run=!0;else if(s.side===bt){s.order="hold",s.foe=null;for(let r of s.men)r.foe=null}ad=1,K("yell2",{x:rn.x,y:2,z:rn.z},1,1),O&&k==="w"&&O.send({t:"end",won:bt,lost:li}),Jd()}}var xa=t=>t.p===6?"King":id(t).toLowerCase();function Zd(t){if(O&&k==="b")return"";let e=r=>z.filter(o=>o.side===r&&o.kills).sort((o,a)=>a.kills-o.kills)[0],n=e(k),i=e(t),s=[];if(Dn(k)&&!Dn(t)?s.push("Your King fell, and the army lost heart."):Dn(t)&&!Dn(k)?s.push("Their King fell, and his army ran."):s.push(bt===k?"They lost too many men to go on.":"You lost too many men to go on."),n&&s.push(`Your ${xa(n)} did the most: ${n.kills} of theirs.`),i&&s.push(`Their ${xa(i)} hurt you the most: ${i.kills} of yours.`),!O){for(let o of Ya(t))!o.out_&&!o.gone&&an.push(`Their ${o.mt?"horse":"foot"} ${Za(o.x)} was a false army.`);let r=cf(t);r&&!an.some(o=>/double/.test(o))&&an.push(`Their King was hiding among their ${ti(r)}.`)}return s.push(...an.slice(0,2)),s.join(" ")}function Jd(){if(ot)return;rp(!0);let t=Ht(k),e=A;setTimeout(()=>{Y==="over"&&A===e&&od(bt===k,[li[k],ln[k],li[t],ln[t],Zd(t)])},4200)}function Qd(){let t=()=>z.filter(f=>f.side==="b"&&G(f)),e=()=>z.filter(f=>f.side==="w"&&G(f)&&!f.outB&&$a(f)).map(uf),n=[3.2,2,1.2,.8][le],i=0,s=0,r=0,o=0,a=0,l=0,u=0,h=Math.random(),c=Math.random()<.5?-1:1;return f=>{if(i-=f,i>0)return;i=n;let d=t(),p=e();if(p.length&&(r=b),!d.length)return;let y=p.length?p.reduce((g,T)=>g+T.x,0)/p.length:0,v=p.length?p.reduce((g,T)=>g+T.z,0)/p.length:40,m=d.some(g=>g.type!=="bow"&&g.morale<g.T.mor*.85),w=d.some(g=>g.busy);!s&&(b>5-le||w||m||p.length&&Math.min(...p.map(g=>Math.min(...d.map(T=>S(T.x-g.x,T.z-g.z)))))<34)&&(s=b);let _=d.filter(g=>g.type==="foot"&&!g.wait&&!g.fake),x=p.length?Math.min(...p.map(g=>g.z)):40;s&&!o&&le>0&&p.length&&(o=b,u=Rf(p),l=N(x-36,-Q+8,20));let M=_.filter(g=>g.z>l-7).length;o&&!a&&(M>=_.length*.8||b-o>(Hr().any?30:13)||_.some(g=>g.busy)||x-Math.max(..._.map(g=>g.z),-99)<24)&&(a=b);for(let g of d){if(g.fake){s&&g.order==="hold"&&g.z<-20&&!g.fk&&(g.fk=1,se(g,g.x,Math.min(-16,g.z+16),!1,0));continue}if(g.busy&&g.type!=="horse")continue;let T=ye(g),P=T?S(T.x-g.x,T.z-g.z):99;if(g.hidden&&g.wait&&!(b-r>24)){(P<24||w&&(le>0||P<46)||b-s>26&&s)&&(g.wait=!1,T&&ae(g,T,!0));continue}if(T&&T.fled_&&b-T.fled_<5&&g.type==="foot"&&g.wary!==T.fled_&&(g.wary=T.fled_,Math.random()<[.05,.2,.35,.35][le]&&(Ue(g),g.waitT=b+C(5,11))),!(b<(g.waitT||0)&&!g.busy&&P>9)){if(T&&T.order==="feint"&&g.order==="attack"&&g.foe===T&&Math.random()<[.05,.15,.3,.35][le]){Ue(g);continue}if(g.C==="harch"&&g.ammo>0&&(s||b>10)){T&&!(g.order==="attack"&&g.foe&&G(g.foe))&&ae(g,T,!0);continue}if(g.type==="bow"){P<14&&le>0&&!g.siege?se(g,g.x,g.z-18,!0,0):g.siege&&g.ammo<=0||(g.ammo<=0&&s?T&&ae(g,T,!1):T&&P>g.T.range-7&&se(g,g.x*.9+T.x*.1,Math.min(g.z+12,T.z-g.T.range+10),!1,0));continue}if(g.type==="horse"){if(g.order==="attack"&&g.foe&&G(g.foe)&&!(le>1&&g.busy&&b-(g.chT||0)>9))continue;if(le>1&&g.busy&&b-(g.chT||0)>9){g.chT=b+6,se(g,g.x+(g.j%2?1:-1)*20,g.z-22,!0,0);continue}if(!s&&b<6)continue;if(le>0&&o&&b-a<(a?5:1e9)&&!g.busy&&P>26){let B=g.j%2?1:-1,j=B*40,Ne=l-4;g.order!=="move"&&S(j-g.x,Ne-g.z)>6&&se(g,j,Ne,!1,0);continue}if(g.order==="move"&&S(g.gx-g.x,g.gz-g.z)>6)continue;let L=g.j%2?1:-1;if(!g.went){g.went=1,se(g,y+L*36,v-12,!1);continue}let D=dn.w;if(D&&!D.gone&&le>0&&ue.w>=15&&b>16){if(g.raid&&S(D.x-g.x,D.z-g.z)<9&&D.t>0)continue;if(!g.raid&&Math.random()<.5&&!z.some(B=>B.side==="w"&&G(B)&&S(B.x-D.x,B.z-D.z)<24)){g.raid=1,se(g,D.x,D.z,!0,0);continue}}let F=p.filter(B=>B.form!=="square").sort((B,j)=>(B.siege?-44:B.type==="bow"?-30:B.busy?-20:0)+S(B.x-g.x,B.z-g.z)-((j.siege?-44:j.type==="bow"?-30:j.busy?-20:0)+S(j.x-g.x,j.z-g.z)))[0];F&&(g.chT=b,ae(g,F,!0));continue}if(!p.length&&g.type!=="foot"){if(g.order==="hold"&&!g.hidden+1&&s&&(g.type==="horse"||b-r>14)){let L=[...A.woods,...A.tall].filter(F=>Math.abs(F.x)<J-6),D=L[Math.random()*L.length|0];se(g,D.x,D.z,!1)}continue}if(g.type==="guard"){if(w&&b-s>16&&T&&P<40)ae(g,T,!1);else if(s&&P>32){let L=d.filter(D=>D.type==="foot");if(L.length){let D=L.reduce((B,j)=>B+j.z,0)/L.length,F=L.reduce((B,j)=>B+j.x,0)/L.length;S(F-g.x,D-16-g.z)>6&&se(g,F,D-16,!1,0)}}continue}if(s){if(le>0&&g.form==="line"&&p.some(L=>L.type==="horse"&&S(L.x-g.x,L.z-g.z)<24&&L.spd>5)){g.form="square",Ue(g),g.sqT=b;continue}if(g.form==="square")if(b-g.sqT>7)g.form="line";else continue;if(o&&!a&&P>22){g.order!=="move"&&g.z<l-5&&se(g,g.x+u,l,!1,0);continue}if(o&&a&&p.length){if(g.order!=="attack"||!g.foe||!G(g.foe)){let L=p.slice().sort((D,F)=>Math.abs(D.x-g.x)*1.3+Math.abs(D.z-g.z)-Math.abs(F.x-g.x)*1.3-Math.abs(F.z-g.z))[0];ae(g,L,!1)}continue}if(T&&P<30)g.order!=="attack"&&ae(g,T,!1);else if(T){let L=p.slice().sort((D,F)=>Math.abs(D.x-g.x)*.8+Math.abs(D.z-g.z)-Math.abs(F.x-g.x)*.8-Math.abs(F.z-g.z))[0]||T;se(g,g.x+(L.x-g.x)*.35,g.z+13,!1,0)}else if(g.order==="hold"){let L=[...A.woods,...A.tall].filter(F=>F.z>-20&&Math.abs(F.x)<J-6),D=L[(g.i+(g.srch=(g.srch||0)+1))%L.length];se(g,D.x,D.z,!1)}}}}}}var Dg=new Ie,Ug=rs();var pr=t=>{let e=as(t),n=9,i=-9,s=9,r=-9;for(let o of e)n=Math.min(n,o[0]),i=Math.max(i,o[0]),s=Math.min(s,o[1]),r=Math.max(r,o[1]);return[Math.max(2,i-n)+1,Math.max(1,r-s)+1]};var Fg=new Oi,Ng=new V,Hg=new Xe(rs(),2.2);var Bg=new V;var ef=[.66,.57,.42];var tf={ma:["Ahmad al-Mansur","Led the horse at Wadi al-Makhazin, 1578"],es:["The Duke of Alba","Won at Alc\xE2ntara, 1580"],pt:["Afonso de Albuquerque","Took Goa, 1510"],fr:["Marshal Bassompierre","At the siege of La Rochelle, 1628"],en:["The Earl of Northampton","Constable of the army at Cr\xE9cy, 1346"],sc:["Allaster MacGregor","Won at Glen Fruin, 1603"],no:["Guthorm","Commanded Harald Fairhair\u2019s army"],ru:["Alexander Gorbaty-Shuisky","General at Kazan, 1552"],it:["Ostorius Scapula","Beat Caratacus in Britain, AD 50"],gr:["Themistocles","General of Athens, 480 BC"],tr:["Ibrahim Pasha","Grand Vizier at Moh\xE1cs, 1526"],eg:["Baybars","Led the vanguard at Ain Jalut, 1260"],ir:["Hydarnes","Commanded the Immortals, 480 BC"],in:["Man Singh","Won at Haldighati, 1576"],mn:["Subutai","Rode west through Persia, 1220"],cn:["Liu Ting","General at Bozhou, 1600"],de:["Georg von Frundsberg","Won at Pavia, 1525"],ml:["Muhammad Gao","Commander under Askia Ishaq II, 1591"],jp:["Honda Tadakatsu","Fought at Sekigahara, 1600"],mx:["Macuilmalinatzin","General of Tenochtitlan, 1500"]},ns=[],we={},Ar="";var Rr=0,ci=t=>t&&t.n>=4?Math.round((t.w+1)/(t.n+2)*20)*5:null,nf=()=>z.filter(t=>t.side===k).map(t=>[t.x|0,t.z|0,t.yaw.toFixed(1),t.form,t.st,t.keep?1:0,t.sneak,JSON.stringify(t.rules)].join()).join(";")+"|"+Qa().map(t=>[t.k,t.x|0,t.z|0,t.x2|0,t.z2|0]).join();function sf(){if(!(O||Y!=="plan")){Rr++;for(let t of ns)t.busy=0;for(let t in qr){let e=Yf(t);e?we[t]={n:0,w:0,s:t+Rr,d:Ba(e.L,e.trap)}:delete we[t]}Ar="",rf();for(let t of ns)qa(t);tl()}}function rf(){if(O||Y==="off")return;let t=nf();if(t!==Ar){Ar=t,we.own={n:0,w:0,s:t,d:Ba(null,Xf)};for(let e of ns)e.busy||qa(e)}}function qa(t){if(t.dead||t.busy||Y!=="plan")return;let e=null,n=1e9;for(let i in we){let s=we[i],r=ns.filter(l=>l.busy===i).length,o=s.n+r;if(o>=(i==="own"?20:16))continue;let a=o+(i==="own"?o<6?-8:-2:0)+Math.random()*.5;a<n&&(n=a,e=i)}e&&(t.busy=e,t.s=we[e].s,t.postMessage({k:e,v:Rr,d:we[e].d}))}var Ze=4,ya=null,de=null;function Hr(){let t=A.grid||A;if(ya===t&&de.sp===(A.spans?.length||0))return de;ya=t;let e=2*(J+14),n=2*(Q+14),i=new Uint8Array(e*n),s=new Float32Array(e*n);for(let h=0;h<n;h++)for(let c=0;c<e;c++)s[h*e+c]=A.y(c-J-13.5,h-Q-13.5);for(let h=1;h<n-1;h++)for(let c=1;c<e-1;c++){let f=h*e+c;S(s[f+1]-s[f-1],s[f+e]-s[f-e])/2>1&&(i[f]=1)}let r=Math.ceil(e/Ze),o=Math.ceil(n/Ze),a=new Float32Array(r*o),l=new Uint8Array(r*o);for(let h=0;h<o;h++)for(let c=0;c<r;c++){let f=0,d=1e9,p=-1e9;for(let y=0;y<Ze;y++)for(let v=0;v<Ze;v++){let m=Math.min(n-1,h*Ze+y)*e+Math.min(e-1,c*Ze+v);f+=i[m],d=Math.min(d,s[m]),p=Math.max(p,s[m])}l[h*r+c]=f>2?1:0,a[h*r+c]=1+(p-d)*.55+(A.wet((c+.5)*Ze-J-14,(h+.5)*Ze-Q-14)?1.2:0)}let u=a.slice();for(let h=1;h<o-1;h++)for(let c=1;c<r-1;c++){let f=h*r+c;if(l[f]){u[f]=60;continue}let d=0;for(let p of[1,-1,r,-r,r+1,r-1,1-r,-1-r])d+=l[f+p];d&&(u[f]+=1.6)}return de={s:i,w:e,h:n,W_:r,H_:o,b:l,c:u,any:l.some(h=>h),sp:A.spans?.length||0}}var hn=(t,e)=>{let n=t+J+14|0,i=e+Q+14|0;return n<0||i<0||n>=de.w||i>=de.h?0:de.s[i*de.w+n]},Cr=(t,e)=>N((e+Q+14)/Ze|0,0,de.H_-1)*de.W_+N((t+J+14)/Ze|0,0,de.W_-1),va=(t,e,n,i)=>{let s=S(n-t,i-e),r=Math.ceil(s/2);for(let o=1;o<=r;o++)if(de.b[Cr(t+(n-t)*o/r,e+(i-e)*o/r)])return!1;return!0};function of(t,e,n,i){let{W_:s,H_:r,c:o}=de,a=s*r,l=Cr(t,e),u=Cr(n,i),h=new Float32Array(a).fill(1e9),c=new Int32Array(a).fill(-1),f=new Uint8Array(a),d=[[0,l]],p=u%s,y=u/s|0;h[l]=0;let v=_=>{let x=d.push(_)-1;for(;x;){let M=x-1>>1;if(d[M][0]<=d[x][0])break;[d[M],d[x]]=[d[x],d[M]],x=M}},m=()=>{let _=d[0],x=d.pop();if(d.length){d[0]=x;let M=0;for(;;){let g=M*2+1;if(g>=d.length||(g+1<d.length&&d[g+1][0]<d[g][0]&&g++,d[M][0]<=d[g][0]))break;[d[g],d[M]]=[d[M],d[g]],M=g}}return _};for(;d.length;){let[,_]=m();if(f[_])continue;if(f[_]=1,_===u)break;let x=_%s,M=_/s|0;for(let g=-1;g<=1;g++)for(let T=-1;T<=1;T++){if(!T&&!g)continue;let P=x+T,L=M+g;if(P<0||L<0||P>=s||L>=r)continue;let D=L*s+P,F=h[_]+o[D]*(T&&g?1.414:1);F<h[D]&&(h[D]=F,c[D]=_,v([F+S(P-p,L-y),D]))}}let w=[];for(let _=u;_!==-1&&_!==l;_=c[_])w.unshift([(_%s+.5)*Ze-J-14,((_/s|0)+.5)*Ze-Q-14]);return w.length&&(w[w.length-1]=[n,i]),w}function Br(t,e,n,i,s){if(Hr(),!de.any||S(i-e,s-n)<5)return[i,s];let r=t.pt_;if(r&&S(r.x-i,r.z-s)<5&&b<r.t&&S(r.sx-e,r.sz-n)<60){for(;r.L.length>1&&S(r.L[0][0]-e,r.L[0][1]-n)<4.5;)r.L.shift();if(r.L.length>1){let a=0;for(let l=Math.min(r.L.length-1,7);l>0;l--)if(va(e,n,...r.L[l])){a=l;break}a&&r.L.splice(0,a)}return r.L[0]||[i,s]}let o=va(e,n,i,s)?[[i,s]]:of(e,n,i,s);return t.pt_={x:i,z:s,sx:e,sz:n,t:b+(o.length>1?4:1),L:o.length?o:[[i,s]]},t.pt_.L[0]}function af(t,e,n){if(!de||!de.any)return[e,n];let i=S(e,n);if(i<1e-5)return[e,n];let s=t.x+e/i*1.1,r=t.z+n/i*1.1;if(hn(t.x,t.z)){let v=A.y(t.x+.8,t.z)-A.y(t.x-.8,t.z),m=A.y(t.x,t.z+.8)-A.y(t.x,t.z-.8),w=S(v,m)||1;return[e*.6-v/w*.11,n*.6-m/w*.11]}if(!hn(s,r))return t.ed=Math.max(0,(t.ed||0)-.02),[e,n];if(t.ed=(t.ed||0)+i,t.ed>30)return t.ed>40&&(t.ed=0),[e,n];let o=A.y(s+.8,r)-A.y(s-.8,r),a=A.y(s,r+.8)-A.y(s,r-.8),l=S(o,a)||1,u=o/l,h=a/l,c=e*-h+n*u,f=Math.sign(c)||(t.k%2?1:-1),d=Math.max(Math.abs(c),i*.7)*f,p=-h*d,y=u*d;return hn(t.x+p/i*1.1,t.z+y/i*1.1)?[0,0]:[p,y]}var kr=(t,e,n,i)=>{if(!de||!de.any)return!1;let s=S(n-t,i-e),r=Math.ceil(s/1.3),o=0;for(let a=1;a<=r;a++)if(hn(t+(n-t)*a/r,e+(i-e)*a/r)&&++o>1)return!0;return!1};function lf(t,e,n,i){if(!de||!de.any)return[n,i];if(b>(t.sT||0)){t.sT=b+.35+t.k%7*.06,t.sf=1;for(let o of[1,.66,.36,.12])if(t.sf=o,!hn(e.x+(n-e.x)*o,e.z+(i-e.z)*o)&&!kr(e.x,e.z,e.x+(n-e.x)*o,e.z+(i-e.z)*o))break;t.cut=kr(t.x,t.z,e.x+(n-e.x)*t.sf,e.z+(i-e.z)*t.sf)}let s=e.x+(n-e.x)*(t.sf??1),r=e.z+(i-e.z)*(t.sf??1);return t.cut?Br(t,t.x,t.z,s,r):[s,r]}var rt={scout:5,x0:15,x1:15,dbl:10,stakes:10,wall:10,pit:15,tower:15,fire:15,tunnel:25,mine:25,bridge:10,steady:20},sn={scout:["Scout","A rider goes to look at a place. He tells you who is there and what is buried there. They may catch him.","Touch where he should look."],x0:["False foot","Straw men, boys and flags. From afar it looks like a body of foot. They run if anyone comes close.","Touch where they should stand."],x1:["False horse","Boys on tired horses with too many flags. It pulls his men to the wrong side.","Touch where they should stand."],dbl:["King's double","Another man wears the crown. The real King hides among other men.","Touch the men he should hide with."]},_t={w:null,b:null},_e=(t,e)=>!!_t[t]&&_t[t].sk===e,oi=(t,e=k)=>t==="steady"?rt[t]:t==="scout"?_e(e,"eyes")?0:rt[t]:sn[t]?_e(e,"fox")?Math.ceil(rt[t]/2):rt[t]:_e(e,"dig")?Math.ceil(rt[t]/2):rt[t];var ue={w:100,b:100},wa=[],De=[],dn={},Pr={},on=null,Zi=0,Ji=0,Qi=0,an=[],es={},be=t=>t.hidden||t.dark,Xa=t=>t.real||t.kind==="king"&&!t.r.dbl,Ya=t=>z.filter(e=>e.side===t&&e.role&&e.role[0]==="x"),cf=t=>z.find(e=>e.side===t&&e.men.some(n=>n.real)),$a=t=>!be(t)||t.last&&b-t.last.t<30,hf=t=>.72+.28*(t.wind??100)/100,uf=t=>be(t)?Object.create(t,{x:{value:t.last.x},z:{value:t.last.z},of_:{value:t}}):t;var df=t=>t.mt?2.9:2.1;function Ka(t,e,n,i,s,r,o){let a=S(i-t,s-e),l=Math.min(12,Math.ceil(a/6)),u=A.y(t,e)+n,h=A.y(i,s)+r,c=0;for(let f=1;f<l;f++){let d=f/l,p=t+(i-t)*d,y=e+(s-e)*d;if(A.y(p,y)>u+(h-u)*d+.5||!o&&A.wood(p,y)&&++c>2)return!1}return!0}function ff(t,e){let n=t.cx??t.x,i=t.cz??t.z,s=e.cx??e.x,r=e.cz??e.z,o=S(s-n,r-i);if(o<18)return!0;let a=66+(_e(t.side,"eyes")?16:0)+N((A.y(n,i)-A.y(s,r))*2,-6,22)+(t.mt?6:0)+(t.tw?30:0)+(e.spd>4?12:0);return o<a&&Ka(n,i,df(t),s,r,e.mt?2.6:1.9,o<30)}var pf=t=>b-t.shot<2.6&&(t.pow||t.C==="gun");function ja(t){if(Zi-=t,!(Zi>0)){Zi=ot?.5:.25;for(let e of z){if(e.gone||!e.men.length||e.under)continue;let n=pf(e)||e.order==="rout";if(!n){for(let i of z)if(i.side!==e.side&&!i.gone&&i.men.length&&!i.under&&i.order!=="rout"&&ff(i,e)){n=!0;break}}if(!n){for(let i of De)if(i.side!==e.side&&!i.dead&&S(i.m.x-e.x,i.m.z-e.z)<36){n=!0;break}}n&&(e.sAt=b),e.dark=!n&&b-(e.sAt??-99)>1.6,be(e)||(e.last={x:e.cx??e.x,z:e.cz??e.z,yaw:e.yaw,n:e.men.length,t:b})}ot||Or()}}function mf(){if(O)return;let t=ls();for(let e of z)if(e.side!==k&&!e.gone){let n=!1;for(let i of[-36,0,36])if(S(e.x-i,e.z-15*t)<58&&Ka(i,15*t,2.6,e.x,e.z,2,!1)){n=!0;break}e.dark=!n,un(e)&&(e.last={x:e.x,z:e.z,yaw:e.yaw,n:e.men.length,t:0})}Or()}var gf=(t,e)=>{for(let n of De)if(n.side!==t.side&&!n.dead&&S(n.m.x-t.x,n.m.z-t.z)<e)return!0;return!1};var xf=null;function Or(){xf&&(Or.on=1)}var yf=()=>{if(Y==="over")return[dt(Ht(k)),""];let t=0,e="";for(let n of z)if(n.side!==k&&!n.gone&&n.order!=="rout"&&n.men.length){if(n.fake&&(n.out_||!n.last))continue;n.last||un(n)?t+=be(n)&&n.last?n.last.n:n.men.length:e="+"}return[t,O&&Y==="plan"?"+":e]};var vf=t=>ue[k]>=oi(t);function wf(t){t.order="rout",t.run=!0,t.foe=null,t.morale=0;for(let e of t.men)e.foe=null,e.near=!1;t.side!==k&&(t.out_=1,an.push(`Their ${t.mt?"horse":"foot"} ${Za(t.last?.x??t.x)} was a false army.`)),ce(t.side===k?"They saw through it":"A trick! Straw and flags",t,t.side===k)}var Za=t=>{let e=t*ls();return e<-14?"on the left":e>14?"on the right":"in the middle"};function bf(t,e){let n=t.side;return ue[n]<rt.steady||!G(t)||Y!=="fight"?!1:(ue[n]-=rt.steady,t.morale=Math.min(t.T.mor,Math.max(t.morale,30)+45),t.wind=Math.min(100,(t.wind??100)+25),t.paid=b,n===k&&(ce("Gold for everyone who stands",t),K("yell2",t,.7,1)),!0)}var zr=t=>Y==="fight"&&G(t)&&!t.fake&&t.morale<t.T.mor*.5;function _f(t,e,n){let i=z.find(l=>l.side===t&&l.mt&&l.men.length>1&&!l.fake)||z.find(l=>l.side===t&&l.men.length>1&&l.type==="foot"&&!l.fake)||z.find(l=>l.side===t&&l.men.length>1&&!l.fake);if(!i)return;let s=i.men[1],r=t==="w"?1:-1,o=z.find(l=>l.side===t&&l.type==="guard"&&G(l)),a={...s,x:o?o.x+7:7,z:o?o.z-7*r:50*r,clip:"run",prev:null,mix:1,foe:null,dead:0,busy:0,real:0,sc:1.06,r:{...i,side:t,mt:i.mt,id_:i.id_,men:[],scout:1}};a.y=A.y(a.x,a.z),De.push({side:t,m:a,x:e,z:n,go:1,t:0,q:0,hx:a.x,hz:a.z,met:new Set,got:[]})}var Mf=t=>t.out_?"a false army":t.type==="guard"?t.dblK?"a man in a crown who does not ride like a King":"the King":`${t.men.length} ${t.siege?`men with ${t.gunN} ${t.pow?"cannon":"trebuchets"}`:t.mt?"horse":t.type==="bow"?t.T.name.toLowerCase():"foot"}${A.wood(t.x,t.z)?" in the trees":""}`,Sf=t=>t.length>1?`${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`:t[0];function Ef(t){if(t.side!==k||t.told)return;t.told=1;let e=t.got.slice(0,4);on={t:e.length?`Your scout saw ${Sf(e)}.`:"Your scout found nobody there.",e:performance.now()+7e3}}function Ja(t){for(let e of De){if(e.dead)continue;let n=e.m,i=Y==="plan",s=n.kind==="mounted"?i?30:12.5:i?26:8,r=e.go?e.x:e.hx,o=e.go?e.z:e.hz,[a,l]=Br(e,n.x,n.z,r,o),u=S(r-n.x,o-n.z)<1.5?1:S(a-n.x,l-n.z);if(n.t+=t*n.w,n.pt+=t,n.mix<1&&(n.mix=Math.min(1,n.mix+t/n.fade)),e.stay>0)e.stay-=t,n.clip!=="idle"&&pe(n,"idle",.25),e.stay<=0&&(e.go=0,Ef(e));else if(u>1.5){n.clip!=="run"&&pe(n,"run",.2);let c=Math.atan2(a-n.x,l-n.z);n.yaw+=N(Fe(c-n.yaw),-t*5,t*5);let f=s*t*(A.wood(n.x,n.z)?.6:1);n.x+=(a-n.x)/u*Math.min(f,u),n.z+=(l-n.z)/u*Math.min(f,u);let d=A.clear(n.x,n.z,1.1);d&&(n.x=d.x,n.z=d.z),n.y=A.y(n.x,n.z)}else e.go?e.stay=i?1.1:12:e.dead=1;if(e.go&&(e.age=(e.age||0)+t)>26&&(e.stay||=1),e.t-=t,e.t>0||e.dead)continue;e.t=.2;for(let c of z){if(c.side===e.side||c.gone||!c.men.length||c.under)continue;let f=S(c.x-n.x,c.z-n.z);if(f<(A.wood(c.x,c.z)?_e(c.side,"guer")?9:20:36)&&(i?!c.sc_&&e.side===k&&(c.sc_=1,e.new_=1):(c.hidden=!1,c.sAt=b,c.dark=!1),c.last={x:c.x,z:c.z,yaw:c.yaw,n:c.men.length,t:b},!e.met.has(c)&&f<26&&(e.met.add(c),c.fake&&(_e(e.side,"eyes")||!_e(c.side,"fox")&&Math.random()<.5)&&(e.side===k?(c.out_=1,e.new_=1):c.outB=1),c.dbl&&e.side===k&&Math.random()<.5&&(c.dblK=1),e.got.push(Mf(c))),!c.fake&&Math.random()<(f<9?.1:f<32&&c.shoots&&!c.siege?.022:c.mt&&f<20?.025:0))){e.dead=1,pe(n,"death",.1),n.dead=b||.01,n.vx=n.vz=0,ts.push(n),e.side===k?on={t:"They killed your scout.",e:performance.now()+5e3}:ce("We caught their scout",{x:n.x,z:n.z,id:"sc",side:k}),K("hurt",n,.6,1);break}}if(e.side===k)for(let c of me)c.side!==k&&!c.kn&&(c.k==="pit"||c.k==="mine"||c.k==="tunnel"||c.k==="fire")&&S(c.x-n.x,c.z-n.z)<24&&(c.kn=1,el=1,e.got.push(c.k==="pit"?"hidden pits":c.k==="fire"?"brush laid to burn":"fresh digging"));let h=dn[Ht(e.side)];h&&e.side===k&&!h.kn&&S(h.x-n.x,h.z-n.z)<30&&(h.kn=1,e.got.push("their gold"))}if(Y==="plan"&&De.some(e=>e.new_)){for(let e of De)e.new_=0;mf(),sf()}for(let e=De.length-1;e>=0;e--)De[e].dead&&(De[e].m.dead&&De[e].side,De.splice(e,1))}function Tf(t,e){let n=dn[t],i=Ht(t);n.gone=1,ue[i]+=e,ue[t]=Math.max(0,ue[t]-e),ba[t]&&(ba[t].visible=!1);for(let s of z)s.fake||(s.morale=s.side===t?s.morale-10:Math.min(s.T.mor,s.morale+8));ce(t===k?"They took our gold":e?`We took their gold: ${e}`:"Their chest was empty",{x:n.x,z:n.z,id:"chest"+t,side:t},t===k),K("mail",n,.9,.8),O&&k==="w"&&Ve.push(["c",t,e])}function Af(t){if(Ji-=t,Ji>0)return;Ji=.2;let e=(i,s,r,o)=>z.some(a=>a.side===r&&G(a)&&!a.fake&&!a.siege&&!a.under&&S((a.cx??a.x)-i,(a.cz??a.z)-s)<o);for(let i of["w","b"]){let s=dn[i];!s||s.gone||(s.t=e(s.x,s.z,Ht(i),10)&&!e(s.x,s.z,i,14)?s.t+.2:Math.max(0,s.t-.1),s.t>3&&Tf(i,ue[i]))}let n=A.town;if(n&&n.r)for(let i of["w","b"])Pr[i]||(es[i]=e(n.x,n.z,i,n.r+2)&&!e(n.x,n.z,Ht(i),n.r+4)?(es[i]||0)+.2:0,es[i]>9&&(Pr[i]=1,ue[i]+=15,O&&k==="w"&&Ve.push(["v",i]),i===k&&ce("The village pays you 15 gold",{x:n.x,z:n.z,id:"town",side:i})))}var ba={};function Ir(t){if(!(O||ot&&!ue.b)&&(Qi-=t,!(Qi>0))){Qi=2;for(let e of z)if(e.side==="b"&&zr(e)&&e.morale<34&&le>0&&e.men.length>e.n0*.4&&b-(e.paid??-99)>30&&ue.b>=20){bf(e);break}if(!ot&&le>0&&ue.b>=5&&b>3&&b>(Ir.n||0)&&!De.some(e=>e.side==="b")){Ir.n=b+[0,45,32,24][le],ue.b-=oi("scout","b");let e=z.filter(s=>s.side==="w"&&G(s)&&be(s)),n=A.woods.filter(s=>s.z>0&&Math.abs(s.x)<74),i=e.length&&Math.random()<.5?e[Math.random()*e.length|0]:n.length?n[Math.random()*n.length|0]:{x:C(-40,40),z:34};_f("b",i.x,i.z-9)}}}var Rf=t=>{let e=0,n=0;for(let i of t)!i.siege&&i.type!=="guard"&&!i.outB&&(e+=i.men.length,n+=i.x*i.men.length);return e?N(n/e*.55,-24,24):0},_a={stakes:["Stakes","Sharpened poles. Horse that rides into them falls.","line"],wall:["Ditch and bank","Slows them down. Men behind it are hard to shoot.","line"],pit:["Hidden pits","The first body to walk in falls in. They cannot see them.","spot"],tunnel:["Tunnel","Foot soldiers go in here and come out there, behind them.","dig"],mine:["Mine","Dig under a place, then blow it up with them on it.","dig"],tower:["Watchtower","Shooters beside it reach 14 m further. It sees men hiding nearby.","spot"],fire:["Fire trap","Brush and pitch. Light it when they are in it.","line"],bridge:["Bridge","A way across the river or the ravine.","span"]},me=[],Cf=0,kf=7.5,Lr=9.5;var Qa=()=>me.filter(t=>t.side===k&&!t.old),Pf=t=>t!=="bridge"||A.river||A.ravine;function zf(t,e,n,i,s=n,r=i,o){let a=S(s-n,r-i),l={id:t+me.filter(u=>u.side===t).length,side:t,k:e,x:n,z:i,x2:s,z2:r,L:a,ux:a?(s-n)/a:1,uz:a?(r-i)/a:0,hn:me.length+1,used:0,dig:0,need:(5+a/2.3)*(_e(t,"dig")?.5:1),old:o?1:0};return me.push(l),e==="bridge"&&If(l),l}var Nn=(t,e,n)=>{let i=(e-t.x)*t.ux+(n-t.z)*t.uz,s=(e-t.x)*-t.uz+(n-t.z)*t.ux;return i>-1.2&&i<t.L+1.2?s:1e3};function If(t){if(!A.y0){A.y0=A.y,A.wet0=A.wet,A.spans=[];let e=(n,i)=>{for(let s of A.spans){let r=Nn(s,n,i);if(Math.abs(r)<3.1){let o=N(((n-s.x)*s.ux+(i-s.z)*s.uz)/s.L,0,1);return s.y1+(s.y2-s.y1)*o}}return null};A.y=(n,i)=>{let s=A.y0(n,i),r=e(n,i);return r===null?s:Math.max(s,r)},A.wet=(n,i)=>e(n,i)===null&&A.wet0(n,i)}t.y1=A.y0(t.x,t.z)+.25,t.y2=A.y0(t.x2,t.z2)+.25,A.spans.push(t)}var Lf=t=>["ma","es","pt","fr","ru","tr","in","cn","de","jp"].includes(os[t]);function Df(t,e,n){let i=1;for(let s of me)if(!(s.k!=="stakes"&&s.k!=="wall"||Math.abs(Nn(s,t.x,t.z))>2.2))if(s.k==="stakes")if(e.mt){if(i=Math.min(i,.3),n>3&&t.wk!==s.id&&(t.wk=s.id,e.morale-=1.5,e.disorder=Math.max(e.disorder,4),K("slam",t,.7,C(.8,1),.1),ne.fx.dust(t,4,1.2),Math.random()<.6)){let o={x:t.x,z:t.z,r:{shoots:!1}};ft(t,t.lead?60:130,null,null),s.kills=(s.kills||0)+1}}else i=Math.min(i,s.side===e.side?.8:.5);else i=Math.min(i,e.mt?.3:s.side===e.side?.7:.34);return i}var Vr=t=>{for(let e of me)if(e.k==="wall"&&e.side===t.r.side){let n=Nn(e,t.x,t.z);if(Math.abs(n)<6.5&&n*e.in>-.6)return .4}return 1},mr=(t,e,n)=>{let i=0;for(let s of Mt)!s.dead&&s.r.side===e&&(t.k==="fire"?Math.abs(Nn(t,s.x,s.z))<n:S(s.x-t.x2,s.z-t.z2)<n)&&i++;return i};function Ma(t){return t.used||t.need>t.dig&&(t.k==="mine"||t.k==="tunnel")?!1:(t.k==="mine"?(t.used=b||.01,t.rd=0,Uf(t)):t.k==="fire"&&(t.used=b||.01,K("fire2",{x:(t.x+t.x2)/2,z:(t.z+t.z2)/2},.8,.8)),Gr(t),!0)}var Gr=t=>{el=1,O&&k==="w"&&Ve.push(["w",t.id,+t.used.toFixed(1)])};function Uf(t){let e=Lf(t.side),n=t.x2,i=t.z2,s=e?Lr:Lr*.8,r=0;for(let o of Mt.slice()){if(o.dead)continue;let a=S(o.x-n,o.z-i);if(!(a>s)&&Math.random()<(a<s*.55?.85:.5)){let l=e?1:.2;o.shove=7*l,ft(o,o.lead?200:400,null,{x:n,z:i}),o.dead&&(o.vy=(4+Math.random()*6)*l,o.h=.1,r++)}}for(let o of z)if(G(o)){let a=S(o.x-n,o.z-i);a<s+8?(o.morale-=o.side===t.side?8:24,o.disorder=9):a<40&&o.side!==t.side&&(o.morale-=7)}Ff(t,e),ce(r?"The ground goes up":"Nobody on it",{x:n,z:i,id:"mine"+t.id,side:t.side},t.side!==k)}function Ff(t,e){if(ot)return;let n=t.x2,i=t.z2,s=A.y(n,i),r=ne.fx;e&&r.boom({x:n,y:s+.5,z:i},2.6);for(let o=0;o<(e?70:36);o++){let a=C(0,6.28),l=Math.sqrt(Math.random())*5;r.emit(0,{x:n+Math.sin(a)*l,y:s+.3,z:i+Math.cos(a)*l,vx:Math.sin(a)*C(1,6),vy:e?C(6,19):C(1,4),vz:Math.cos(a)*C(1,6),g:11,dr:.5,life:C(1.4,3.2),s0:C(.5,1.4),s1:C(1.5,4.5),a:C(.5,.85),c:Math.random()<.5?[.2,.15,.1]:[.38,.3,.21]})}for(let o=0;o<10;o++)r.smoke({x:n+C(-4,4),y:s+1,z:i+C(-4,4)},1.5,[.34,.29,.23]);Un=Math.max(Un,e?.9:.4),K("boom",{x:n,z:i},1,e?.7:.9),K("stone3",{x:n,z:i},.9,.7)}function Nf(t,e){e||=me.filter(n=>n.k==="tunnel"&&n.side===t.side).sort((n,i)=>S(n.x-t.x,n.z-t.z)-S(i.x-t.x,i.z-t.z))[0],!(!e||t.mt||t.siege)&&(Ue(t),se(t,e.x,e.z,!0),t.st="hold",t.tun=e.id)}var Hf=t=>me.find(e=>e.id===t);function Bf(t){let e=Hf(t.tun);if(!e){t.tun=void 0;return}if(t.under){if(b<t.under)return;let n=ye({...t,x:e.x2,z:e.z2}),i=n?Math.atan2(n.x-e.x2,n.z-e.z2):Math.atan2(e.ux,e.uz);t.under=0,t.tun=void 0,_r(t,e.x2,e.z2,i),t.cx=t.x,t.cz=t.z,t.hidden=!1,t.seen=b,t.ambush=b,Ue(t),t.post=null;for(let s=0;s<14;s++)ne.fx.dust({x:e.x2+C(-5,5),y:A.y(e.x2,e.z2),z:e.z2+C(-4,4)},4,1.8);K("yell3",t,1,1),ce(t.side===k?"Out of the ground":"They came up out of the ground",t,t.side!==k),e.used||(e.used=b,Gr(e)),n&&S(n.x-t.x,n.z-t.z)<42&&ae(t,n,!0,t.shoots&&!t.mt?1:2);return}if(t.order==="rout"||t.busy||t.order!=="move"&&S(t.x-e.x,t.z-e.z)>7){(t.order!=="hold"||S(t.x-e.x,t.z-e.z)>7)&&(t.tun=void 0);return}if(S(t.x-e.x,t.z-e.z)<6){if(e.dig<e.need){t.order==="move"&&Ue(t);return}for(let n=0;n<10;n++)ne.fx.dust({x:t.x+C(-5,5),y:A.y(t.x,t.z),z:t.z+C(-3,3)},3,1.3);t.under=b+2+e.L/9,Ue(t),_r(t,400+t.id*30,400,0),t.hidden=!0,t.cx=t.x,t.cz=t.z,t.post=null}}var gr=0,el=0;function Of(t){for(let e of me)(e.k==="tunnel"||e.k==="mine")&&e.dig<e.need&&(e.dig+=t,e.dig>=e.need&&e.side===k&&ce(e.k==="mine"?"The mine is ready":"The tunnel is ready",{x:e.x,z:e.z,id:"dig"+e.id,side:k}));for(let e of z)e.tun!==void 0&&!e.gone&&Bf(e);if(gr-=t,!(gr>0)){gr=.2;for(let e of me){let n=Ht(e.side);if(e.k==="pit"&&!e.used){let i=Mt.filter(s=>!s.dead&&s.r.side===n&&S(s.x-e.x,s.z-e.z)<kf);if(i.length>4){e.used=b,Gr(e);let s=Math.min(12,Math.ceil(i.length*.6));for(let o of i.sort(()=>Math.random()-.5)){if(!s--)break;ft(o,o.lead?120:400,null,null)}let r=new Set(i.map(o=>o.r));for(let o of r)o.morale-=15,o.disorder=9,o.spd=0;if(!ot)for(let o=0;o<12;o++)ne.fx.dust({x:e.x+C(-6,6),y:A.y(e.x,e.z),z:e.z+C(-6,6)},3,1.6);K("slam",e,1,.7),K("hurt",e,.8,.9),ce(n===k?"Our men fell into pits":"They fell into the pits",i[0].r,n===k)}}if(e.k==="fire"&&e.used&&b-e.used<24)for(let i of Mt)!i.dead&&Math.abs(Nn(e,i.x,i.z))<2.8&&(i.r.morale-=i.r.mt?.5:.22,Math.random()<.17&&ft(i,C(30,70),null,null));if(e.side==="b"&&!O&&!e.used&&e.k==="fire"&&mr(e,"w",3)>8&&Ma(e),ot&&e.side==="w"&&!e.used&&(e.k==="fire"?mr(e,"b",3)>9:e.k==="mine"&&e.dig>=e.need&&mr(e,"b",Lr)>11)&&Ma(e),e.k==="tower")for(let i of z)i.gone||(i.side===e.side?i.shoots&&i.r0===void 0&&S(i.x-e.x,i.z-e.z)<12?(i.r0=i.T.range,i.T.range+=14,i.tw=e.id):i.tw===e.id&&i.r0!==void 0&&S(i.x-e.x,i.z-e.z)>15&&(i.T.range=i.r0,i.r0=void 0):i.hidden&&!i.under&&S(i.x-e.x,i.z-e.z)<60&&(i.hidden=!1,i.seen=b))}}}var Vf=t=>{if(t.hidden&&!t.under){for(let e of me)if(e.k==="tower"&&e.side!==t.side&&S(t.x-e.x,t.z-e.z)<60)return!1;if(De.length&&gf(t,_e(t.side,"guer")?9:20))return!1}return t.hidden};function Gf(){for(let t of me)if(t.k==="wall"){let e=t.side==="w"?1:-1;t.in=Math.sign(t.ux*e)||(Nn(t,0,90*e)>0?1:-1)}}var Sa=(t,e,n)=>me.filter(i=>i.side===t&&!(e&&i.old)&&!(n&&!i.kn&&!i.old&&/pit|fire|mine|tunnel/.test(i.k))).map(i=>[i.k,i.x,i.z,i.x2,i.z2].map(s=>typeof s=="number"?+s.toFixed(2):s));var Ea=!1,st=null,Wf=null,qf=()=>8-Qa().length;var Ta="";var ls=()=>k==="b"?-1:1,ht=12;var Wr=()=>z.filter(t=>t.side===k&&G(t));var Ut=null;var Ft=!1;var je="start",Aa=!0,xr=!1,Xf=null,wt=null;var Ra=0;var yr=()=>Y==="fight"&&ni[k]<0&&Wr().some(t=>t.rules.some(e=>e.when==="signal"&&!e.off));var qr={lure:["Lure them in","Our middle waits out in front, then runs. When they chase it onto the marked ground, give the signal. Both sides close on them."],hill:["Hold the high ground","Guns on top, foot in front. Let them climb and tire. On your signal, everyone goes down at them."],horns:["Hit both sides","The middle holds them. The horse goes wide round both ends and strikes from the side. On your signal, the middle goes in too."],hidden:["Hide in the trees","The horse waits in the woods where they cannot see it. On your signal, it comes out behind them and the middle goes in."],river:["Stop them at the river","They are slow in the water. We stand on the bank and shoot them there. On your signal, everyone goes in."],feint:["Pretend to run","The horse rides up, turns and runs. If they chase it, they end up in front of our guns."],hammer:["One heavy side","Almost everyone on the right. We break their left, then roll up the rest."],smash:["Straight through","Everyone at their middle, now. Quick and bloody. It suits the stronger army."]},vr=(t,e,n,i)=>{let s=ls(),r=null,o=-1e9;for(let a=t;a<=e;a+=4)for(let l=n;l<=i;l+=4){let u=l*s;if(A.wood(a,u)||A.wet(a,u)||A.clear(a,u,8))continue;let h=A.y(a,u)-Math.abs(a)*.04-Math.abs(l-34)*.04;h>o&&(o=h,r={x:a,z:l})}return r||{x:0,z:40}};function Yf(t){let e=ls(),n={},i=[],s=e>0?Math.PI:0;for(let x of Wr())n[x.role]=x;let r=z.filter(x=>x.side!==k&&G(x)),o=r.length?r.reduce((x,M)=>x+M.z*e,0)/r.length:-34,a=["f0","f1","f2"].map(x=>n[x]).filter(Boolean),l=["h0","h1"].map(x=>n[x]).filter(Boolean),u=n.c,h=n.m,c=n.k,f=x=>x.role==="h1"||x.role==="f2"?1:-1,d=null,p=(x,M,g,T={})=>{if(!x)return;let P=N(M,-J+8,J-8),L=N(g,ht+3,Q-8)*e,D=A.clear(P,L,6);D&&(P=D.x,L=N(D.z*e,ht+3,Q-6)*e);for(let F of z)F.side===k&&(F.set_=0);for(let F of i){let B=z[F.id];B.sx=B.x,B.sz=B.z,B.x=F.x,B.z=F.z,B.set_=1}{let F=dd(P,L,x,e,15);P=F[0],L=F[1]}for(let F of i){let B=z[F.id];B.x=B.sx,B.z=B.sz}i.push({id:x.id,x:P,z:L,yaw:s,st:"hold",rules:[],keep:!1,sneak:0,...T})},y=(x,M,g)=>({when:x,do:"way",p:M.map(T=>[T[0],T[1]*e]),run:1,off:0,...g}),v=x=>({when:x,do:"attack",off:0}),m={keep:!0,rules:[{when:"start",do:"shoot",off:0}]},w=(x,M,g,T,P)=>x.forEach((L,D)=>p(L,M+(D-(x.length-1)/2)*T,g,P&&P(L,D))),_=(x,M)=>{u&&p(u,x,M,u.siege?m:{})};if(t==="lure"){if(a.length<2)return null;let x=vr(-22,22,32,50),M=a[a.length>>1],g=a.filter(P=>P!==M),T=Math.max(ht+4,x.z-30);_(x.x,x.z),p(h,x.x,x.z-8,m),p(M,x.x,T,{rules:[y("near",[[x.x+9,x.z-20],[x.x,x.z-14]],{flee:1})]}),d={x:x.x,z:(x.z-25)*e,r:19},g.forEach((P,L)=>p(P,x.x+(g.length>1?L?1:-1:1)*25,x.z-13,{rules:[v("signal")]})),l.forEach(P=>p(P,x.x+f(P)*44,x.z-6,{rules:[y("signal",[[x.x+f(P)*34,x.z-32],[x.x+f(P)*4,x.z-26]],{hit:1})]})),p(c,x.x,x.z+15)}else if(t==="hill"){let x=vr(-26,26,32,48);_(x.x,x.z),p(h,x.x,x.z-7,m),w(a,x.x,x.z-15,16,()=>({rules:[v("signal")]})),l.forEach(M=>p(M,x.x+f(M)*34,x.z-4,{rules:[v("signal")]})),p(c,x.x,x.z+14),d={x:x.x,z:(x.z-27)*e,r:19}}else if(t==="horns"){if(!l.length)return null;w(a,0,25,17,()=>({rules:[v("signal")]})),p(h,-9,36,m),_(11,39),l.forEach(x=>p(x,f(x)*40,22,{rules:[y("start",[[f(x)*54,0],[f(x)*46,o+6],[f(x)*14,o+2]],{hit:1})]})),p(c,0,48)}else if(t==="hidden"){let x=A.woods.filter(M=>M.z*e>2&&Math.abs(M.x)<J-10).sort((M,g)=>M.z*e-g.z*e).slice(0,2);if(!x.length||!l.length)return null;w(a,0,27,17,()=>({rules:[v("signal")]})),p(h,-9,38,m),_(11,41),d={x:0,z:16*e,r:21},l.forEach((M,g)=>{let T=x[g%x.length],P=x.length<2&&g?9:0;p(M,T.x+P,Math.max(T.z*e,ht+4),{sneak:1,keep:!0,rules:[y("signal",[[T.x*.6,6],[0,6]],{hit:1})]})}),p(c,0,50)}else if(t==="river"){if(!A.river)return null;let x=g=>{let T=-20;for(let P=-30;P<50;P++)A.wet(g,P*e)&&(T=P);return T},M=g=>Math.max(ht+3,x(g)+7);if(M(0)>48)return null;w(a,0,0,17,()=>({rules:[v("signal")]}));for(let g of i)g.z=M(g.x)*e;p(h,-10,M(-10)+11,m),_(11,M(11)+14),l.forEach(g=>p(g,f(g)*34,M(f(g)*34)+8,{rules:[v("signal")]})),p(c,0,M(0)+26)}else if(t==="feint"){if(!l.length||!l[0].mt)return null;let x=vr(-20,20,34,48);_(x.x,x.z),p(h,x.x,x.z-8,m),a.forEach((M,g)=>p(M,x.x+(g-(a.length-1)/2)*24,x.z-(a.length===3&&g===1?-9:9),{rules:[v("signal")]})),l.forEach((M,g)=>p(M,x.x+(l.length>1?f(M)*13:0),ht+6,{rules:[y("start",[[x.x+f(M)*11,-4]]),{when:"near",do:"feint",off:0},v("signal")]})),p(c,x.x,x.z+16),d={x:x.x,z:(x.z-24)*e,r:19}}else if(t==="hammer"){if(a.length<2)return null;let x=a[0],M=a.slice(1);p(x,-14,38,{rules:[v("signal")]}),_(-2,40),p(h,10,34,m),M.forEach((g,T)=>p(g,24+T*15,22+T*2,{rules:[v("start")]})),l.forEach((g,T)=>p(g,46-T*8,28+T*12,{rules:[y("start",[[56,4],[50-T*6,o+8],[26,o+4]],{hit:1})]})),p(c,6,52)}else if(t==="smash"){if(dt(k)<dt(Ht(k))*1.12)return null;w(a,0,ht+5,15,()=>({rules:[v("start")]})),p(h,-10,ht+16,{rules:[v("start")]}),_(12,40),l.forEach(x=>p(x,f(x)*11,ht+19,{rules:[y("start",[[f(x)*26,0],[f(x)*10,o+8]],{hit:1})]})),p(c,0,ht+32)}return i.length?{L:i,trap:d}:null}var Dr=t=>t.T.range+(t.siege||t.C==="harch"?0:N((A.y(t.x,t.z)-2)*1.5,0,10)),Ca=t=>z.filter(e=>e.side!==t.side&&G(e)&&un(e)&&S(e.x-t.x,e.z-t.z)<Dr(t));var Xr=null,ei=null,$f=t=>{let e=sd?.g?.[t],n=e&&lr[e],i=_t.w?.n===t?_t.w:_t.b?.n===t?_t.b:null;if(i){let r=[i.name,i.title];return r.img=i.img,r.sk=i.sk,r.life=[i.dates,i.life,i.pic],r}if(!n){let r=[...tf[t]];return r.img=`g/${t}.webp`,r.life=[Jn[t][0],Jn[t][1],Jn[t][2]+"."],r}let s=[n[0],n[1]];return s.img=Qn[e]?`r/${e}.webp`:`f/${t}.jpg`,s.life=[n[2],n[3],Qn[e]?Qn[e]:"We found no picture of him."],s};var Kf=()=>{let t=Object.keys(qr).filter(e=>we[e]);return t.length&&t.every(e=>ci(we[e])!==null)?t.sort((e,n)=>we[n].w/we[n].n-we[e].w/we[e].n)[0]:null};function tl(){if(Y!=="plan"||Xr)return;let t=O?null:Kf();for(let n of q("bplans").children){let i=n.dataset.k,s=O||i==="own"&&!wt?null:ci(we[i==="own"?"own":i]),r=i===wt&&i!=="own"?ci(we.own):null;n.setAttribute("aria-pressed",wt===i),n.lastChild.textContent=O||i==="own"&&wt!=="own"?"":(r??s)===null?"...":(r??s)+"%",n.classList.toggle("top",i===t)}let e=O?"Pick a plan, or draw your own. We cannot see how they will stand, so I cannot give you odds.":wt&&wt!=="own"?qr[wt][1]:wt==="own"?"Your own plan, then. Put your finger on any of our men and draw where they go.":t?`I would ${jf[t]}. But you decide.`:"I am weighing up the plans. Pick one, or draw your own.";q("bline").textContent!==e&&(q("bline").textContent=e)}var jf={lure:"lure them in",hill:"hold the high ground",horns:"hit them on both sides",hidden:"hide the horse in the trees",river:"stop them at the river",feint:"pretend to run",hammer:"put everything on one side",smash:"go straight through them"},nl={stay:"Stay here",charge:"Charge",back:"Fall back",feint:"Fake retreat",square:"Form a square",hide:"Hide in trees",tunnel:"Tunnel, then charge"},Zf={start:"Now",near:"When they come",signal:"On my signal",half:"If half fall",empty:"Out of shots"},is={near:"When they come close",signal:"On your signal",half:"If half of them fall",empty:"When out of shots"},Jf={stakes:"Stakes",wall:"Ditch",pit:"Pits",tunnel:"Tunnel",mine:"Mine",tower:"Tower",fire:"Fire",bridge:"Bridge"},Qf={line:"Draw it on the ground.",spot:"Touch the place.",dig:"Draw from your side to where it should come up.",span:"Touch where it should cross."},ss=t=>t.shoots&&!t.mt,ep=t=>t.some(e=>e.fake)?["stay"]:Object.keys(nl).filter(e=>e==="stay"?je==="start":e==="charge"?!t.some(n=>n.siege):e==="feint"?t.every(n=>n.mt):e==="square"?t.every(n=>n.type==="foot"&&n.T.forms.includes("square")):e==="hide"?!t.some(n=>n.siege||n.type==="guard"):e==="tunnel"?me.some(n=>n.k==="tunnel"&&n.side===k)&&!t.some(n=>n.siege||n.mt||n.type==="guard"):!0),ka=t=>["start","near","signal","half",...t.every(e=>e.shoots)?["empty"]:[]],Pa=t=>t.do==="way"?t.foe!==void 0&&z[t.foe]?`go for their ${ti(z[t.foe])}`:t.flee?"run back along the line":"follow the line":t.do==="attack"||t.do==="charge"?"charge":t.do==="back"?"fall back":t.do==="feint"?"fake a retreat":t.do==="square"?"form a square":t.do==="hide"?"hide in the trees":t.do==="tunnel"?"go through the tunnel and charge":t.do==="shoot"?"stand and shoot":"move";function tp(t){let e=t.rules.filter(r=>!r.off),n=e.find(r=>r.when==="start"),i=r=>r[0].toUpperCase()+r.slice(1),s=[Y==="plan"?n?`At the start: ${Pa(n)}`:ss(t)?"Staying here and shooting":"Staying here":i(il(t))];for(let r of e)is[r.when]&&s.push(`${is[r.when]}: ${Pa(r)}`);return s.join(". ")+"."}var np=(t,e)=>{let n=t.rules.find(i=>!i.off&&i.when===je);return je==="start"&&Y==="fight"?e==="stay"?t.order==="hold"&&!t.way&&t.form!=="square":e==="square"&&t.form==="square":e==="stay"?!n:!!n&&(n.do===e||e==="charge"&&n.do==="attack")};function ip(t){let e=null,n=1e9;for(let i of z)if(i.side!==t.side&&G(i)&&$a(i)&&!(t.side===k&&i.out_)){let s=S(i.x-t.x,i.z-t.z);t.mt?s+=(i.siege?-30:i.type==="bow"?-24:0)+((i.T.hz||1)>1.4&&!i.busy?26:0)-(i.busy?14:0):s+=Math.abs(i.x-t.x)*.4,s<n&&(n=s,e=i)}return e}var il=t=>t.fake?t.order==="rout"?"running away":t.order==="move"?"on the move":"pretending to be soldiers":t.under?"under the ground":t.tun!==void 0?"going to the tunnel":t.order==="rout"?"running away":t.busy?t.morale<40?"close to breaking":"in the fight":t.order==="attack"?t.only||ss(t)&&!t.melee?t.aim?"shooting":"moving up to shoot":"going in":t.way||t.order==="move"?"on the move":t.order==="feint"?"pretending to run":t.aim?"shooting":t.hidden?"hidden":t.form==="square"?"in a square":t.rules.some(e=>e.when==="signal"&&!e.off)&&Y==="fight"?"waiting for your signal":t.shoots&&t.ammo<=0?"out of shots":"holding their ground",sp=t=>t.siege?"Reaches far. Helpless up close.":t.mt?"Fast. Ride round their side. Keep away from pikes.":t.type==="bow"?"Best from a distance.":t.type==="guard"?"If the King falls, the army loses heart.":(t.T.hz||1)>1.4?"Stops horse.":"Strong up close. Weak against horse.",za="",wr=null;function rp(t){!wr&&window.ResizeObserver&&(wr=new ResizeObserver(()=>q("fhud").style.setProperty("--fb",q("bdock").offsetHeight+"px")),wr.observe(q("bdock")));let e=q("bdock");if(!e)return;let n=Y==="plan",i=rd.filter(G),s=ld[k]&&n?"wait":n?Xr?"talk":Ea?"build":i.length?"unit":Aa?"plan":"ready":Y==="fight"?i.length?"unit":"fight":"none",r=dt(k),[o,a]=yf(),l=ei&&performance.now()-ei.t<4500&&G(ei.r)?ei:ei=null,u=[s,n,r,o,i.map(d=>d.id+il(d)+d.men.length+d.form+JSON.stringify(d.rules.map(p=>[p.when,p.do,p.off,p.foe]))+(d.shoots?Ca(d).length:"")).join(),l&&l.r.id,yr(),Ft,je,Aa,xr,Ea,st,!!Wf,qf(),ue[k],on&&on.t,i.map(zr).join(),Ta,!!Ia,s==="ready"&&!O?ci(we.own):0,ha,Ut&&[!!Ut.foe,Ut.ord].join(),wt,Ra>0,La(),b<22].join("|");if(!t&&u===za)return;za=u;let h=q("fhud");if(h.dataset.phase=Y,h.dataset.duel=O?1:0,h.dataset.pen=Ut?1:0,h.dataset.m=s,e.dataset.m=s,q("bal").style.setProperty("--w",(r/Math.max(1,r+o)*100).toFixed(1)+"%"),q("nw").textContent=r,q("nb").textContent=o+a,q("fpause").dataset.on=ha?1:0,q("asig").hidden=!yr(),s==="unit"){let d=i.length===1?i[0]:null,p=i.find(m=>m.shoots),y=p?Ca(p).length:0;q("bun").innerHTML=`<b>${d?d.nm:i.length+" bodies of men"}<small>${i.reduce((m,w)=>m+w.men.length,0)} men</small></b><span>${d?tp(d):"They take the same order together."}${p&&d?` Reaches ${Math.round(Dr(p))} m${y?`, ${y} in range`:", nobody in range"}. ${p.ammo} shots left.`:""}${d&&!d.fake&&(d.wind??100)<45?" They are tired.":""}${d&&d.men.some(m=>m.real)?" The King is among them.":""}</span>`,ka(i).includes(je)||(je="start"),q("bwhen").innerHTML=ka(i).map(m=>`<button data-w="${m}" aria-pressed="${m===je}"${i.some(w=>w.rules.some(_=>!_.off&&_.when===m))?' data-has="1"':""}>${Zf[m]}</button>`).join("");let v=i.some(m=>m.rules.some(w=>!w.off&&w.when===je&&w.do==="way"));q("bverbs").innerHTML=(v?'<button data-v="forget">Cancel the line</button>':"")+ep(i).map(m=>`<button data-v="${m}" aria-pressed="${!(v&&m==="stay")&&i.every(w=>np(w,m))}">${m==="stay"&&i.every(ss)?"Stay and shoot":nl[m]}</button>`).join("")+(i.some(zr)?`<button data-v="steady"${ue[k]<rt.steady?" disabled":""}>Pay them to stand<small>${rt.steady}</small></button>`:"")}if(s==="build"&&(q("bwn").textContent=`${ue[k]} gold`,q("bwork").innerHTML=Object.keys(rt).filter(d=>d!=="steady"&&(d==="scout"?!O:sn[d]||Pf(d))).map(d=>{let p=d==="dbl"?z.some(y=>y.side===k&&y.dbl):d[0]==="x"&&Ya(k).some(y=>y.role===d&&!y.gone);return`<button data-k="${d}" aria-pressed="${st===d}"${p||!vf(d)?" disabled":""}>${sn[d]?sn[d][0]:Jf[d]}<small>${p?"Done":oi(d)||"Free"}</small></button>`}).join(""),q("bwt").textContent=Ta||on?.t||(st?sn[st]?`${sn[st][1]} ${sn[st][2]}`:`${_a[st][1]} ${Qf[_a[st][2]]}`:"He has the same gold as you. What you keep can steady your men in the fight, but he can steal it."),q("bundo").hidden=!wa.length),s==="ready"&&(q("bopen").innerHTML=`Gold<small>${ue[k]}</small>`),s==="fight"&&(q("bscout").innerHTML=st==="scout"?"Cancel":`Scout<small>${oi("scout")||"Free"}</small>`,q("bscout").disabled=ue[k]<oi("scout"),q("bscout").setAttribute("aria-pressed",st==="scout")),q("gface").hidden=!(s==="ready"||s==="fight"&&La()),q("gface").dataset.new=s==="fight"&&Ia&&!xr&&!Ft?1:0,q("gface").dataset.lead=Ft?1:0,q("gface").style.backgroundImage=`url(${$f(os[k]).img})`,s==="ready"){let d=O?null:ci(we.own);q("fgo").innerHTML="Begin"+(d===null?"":`<small>${d}% chance</small>`)}s==="plan"&&(tl(),q("fgo").textContent="Begin"),s==="wait"&&(q("bline").textContent="Waiting for your friend");let c=q("btip"),f=Y==="fight"&&st==="scout"?"Touch where he should look":on?on.t:l&&!un(l.r)?`<b>Their ${ti(l.r)}</b> were here ${Math.round(b-l.r.last.t)} seconds ago.`:l?`<b>Their ${ti(l.r)}</b> ${l.r.type==="foot"?l.r.T.name+", ":""}${l.r.men.length} men. ${l.r.shoots?`Reaches ${Math.round(Dr(l.r))} m.`:l.r.out_?"A false army.":l.r.dblK?"That is not the real King.":sp(l.r)}`:Ut?Ut.foe?`${je==="start"?"":is[je]+": "}${Ut.L.every(ss)?"Shoot at":"Attack"} their ${ti(Ut.foe)}`:je!=="start"?`${is[je]}: go here`:"":s==="ready"&&!wa.length&&!Wr().some(d=>d.rules.length)?"Tap any of your men to tell them what to do":Y==="fight"&&s==="fight"&&Ra<1&&!Ft&&b<22&&!yr()?"Tap your men to give them orders, or draw where they go":"";c.innerHTML=f,c.hidden=!f||xr||s==="build"||s==="plan"||s==="talk",q("ball").hidden=s!=="fight",q("lead").setAttribute("aria-pressed",Ft),q("lead").hidden=!!O,q("lead").textContent=Ft?"I take over":"You lead",q("take").hidden=!Ft,q("allat").hidden=q("allho").hidden=Ft}var Ia=null;var La=()=>document.body.dataset.gen!=="0";var op=["idle","walk","run","slash","attack2","impact","death","death2","death3","cheer","taunt","kneel","draw","aim","uidle","swalk","gsidle","gswalk","gsspin","gsattack","gsdeath","charge","rear","level","lwalk","thrust","chop","slant","ready","fire","load","throw","couch","shoot","rshoot"],ap=["hold","move","attack","feint","hide","rout"],lp=["line","loose","square","wedge"],ji=t=>N(Math.round(t*280),-32767,32767);function cp(){let t=new ArrayBuffer(4+z.length*12+Mt.length*8),e=new DataView(t);e.setFloat32(0,b);let n=4;for(let i of z)e.setInt16(n,ji(i.x)),e.setInt16(n+2,ji(i.z)),e.setInt16(n+4,Math.round(Fe(i.yaw)*1e4)),e.setUint8(n+6,lp.indexOf(i.form)),e.setUint8(n+7,ap.indexOf(i.order)),e.setUint8(n+8,N(i.morale,0,255)),e.setUint8(n+9,(i.hidden?1:0)|(i.busy?2:0)|(i.cover?4:0)|(i.gone?8:0)),e.setUint8(n+10,N(i.spd*20,0,255)),e.setUint8(n+11,i.wind??100),n+=12;for(let i of Mt)e.setInt16(n,ji(i.x)),e.setInt16(n+2,ji(i.z)),e.setInt8(n+4,Math.round(Fe(i.yaw)/Math.PI*127)),e.setUint8(n+5,(s=>s&31|(s&32?128:0))(Math.max(0,op.indexOf(i.clip)))|(i.dead?32:0)|(i.out?64:0)),e.setUint8(n+6,Math.round(i.t*30)&255),e.setUint8(n+7,N(Math.round(i.w*100),0,255)),n+=8;return t}function hp(t){let e=Math.min(1,t*9);for(let n of z)if(n.nx!==void 0){n.x+=(n.nx-n.x)*e,n.z+=(n.nz-n.z)*e,n.yaw+=Fe(n.nyaw-n.yaw)*e;for(let i of n.men)i.x+=(i.nx-i.x)*e,i.z+=(i.nz-i.z)*e,i.yaw+=Fe(i.nyaw-i.yaw)*e,i.y=A.y(i.x,i.z),i.t+=t*i.w,i.pt+=t,i.mix<1&&(i.mix=Math.min(1,i.mix+t/i.fade))}Wa(t),Ja(t),ja(t)}var sl=null;onmessage=t=>{let e=t.data;if(e.g&&(sl=e.g),!!e.d)try{let n=performance.now(),i=Oa(e.d,sl);postMessage({k:e.k,v:e.v,win:i.win,a:i.a,b:i.b,T:i.T,ms:performance.now()-n})}catch(n){postMessage({k:e.k,v:e.v,bad:String(n&&n.stack||n)})}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
